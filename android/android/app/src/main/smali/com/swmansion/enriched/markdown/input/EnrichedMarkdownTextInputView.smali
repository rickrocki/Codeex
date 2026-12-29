.class public final Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;
.super Lo8;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$Companion;

.field private static final TAG:Ljava/lang/String;


# instance fields
.field private autoFocusRequested:Z

.field private final autoLinkDetector:Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;

.field private baseHintColor:Ljava/lang/Integer;

.field private final blockCoordinator:Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;

.field private final blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

.field private bodySizeBeforeHeadingOverridePx:Ljava/lang/Float;

.field private final clipboardCoordinator:Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;

.field private final contextMenu:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

.field private detectScrollMovement:Z

.field private final detectorPipeline:Lcom/swmansion/enriched/markdown/input/detection/DetectorPipeline;

.field private final editPipeline:Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;

.field private final editPipelineHost:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$editPipelineHost$1;

.field private final editSession:Lcom/swmansion/enriched/markdown/input/editing/EditSession;

.field private emitMarkdown:Z

.field private final eventEmitter:Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

.field private fontFamilyValue:Ljava/lang/String;

.field private fontWeightValue:I

.field private final formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

.field private formattingDirty:Z

.field private final formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

.field private inputMethodManager:Landroid/view/inputmethod/InputMethodManager;

.field private isComponentReady:Z

.field private lastEmittedSelectionEnd:I

.field private lastEmittedSelectionStart:I

.field private lastProcessedText:Ljava/lang/String;

.field private final layoutManager:Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;

.field private final linkCoordinator:Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;

.field private markdownShortcuts:Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;

.field private final mentionCoordinator:Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;

.field private pendingAutoFocusKeyboard:Z

.field private final pendingStyleRemovals:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Lcom/swmansion/enriched/markdown/input/model/StyleType;",
            ">;"
        }
    .end annotation
.end field

.field private final pendingStyles:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Lcom/swmansion/enriched/markdown/input/model/StyleType;",
            ">;"
        }
    .end annotation
.end field

.field private preEditSelectionEnd:I

.field private preEditSelectionStart:I

.field private scrollEnabled:Z

.field private stateWrapper:Lcom/facebook/react/uimanager/StateWrapper;

.field private styledHint:Ljava/lang/CharSequence;

.field private styledHintLineHeight:F

.field private final textAttributes:Lcom/facebook/react/views/text/TextAttributes;

.field private textWatcher:Lcom/swmansion/enriched/markdown/input/editing/MarkdownTextWatcher;

.field private typefaceDirty:Z

.field private userHint:Ljava/lang/CharSequence;

.field private zwspAnchorCount:I


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->Companion:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$Companion;

    .line 8
    .line 9
    const-string v0, "EnrichedMarkdownTextInputView"

    .line 10
    .line 11
    sput-object v0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->TAG:Ljava/lang/String;

    .line 12
    .line 13
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;)V
    .locals 11

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    invoke-direct {p0, p1, v0}, Lo8;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;)V

    .line 6
    .line 7
    .line 8
    const/4 p1, -0x1

    .line 9
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->lastEmittedSelectionStart:I

    .line 10
    .line 11
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->lastEmittedSelectionEnd:I

    .line 12
    .line 13
    new-instance v1, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 14
    .line 15
    invoke-direct {v1}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;-><init>()V

    .line 16
    .line 17
    .line 18
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 19
    .line 20
    new-instance v2, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 21
    .line 22
    invoke-direct {v2}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;-><init>()V

    .line 23
    .line 24
    .line 25
    iput-object v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 26
    .line 27
    new-instance v3, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 28
    .line 29
    invoke-virtual {p0}, Landroid/view/View;->getResources()Landroid/content/res/Resources;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    invoke-virtual {v0}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    iget v0, v0, Landroid/util/DisplayMetrics;->density:F

    .line 38
    .line 39
    invoke-direct {v3, v0}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;-><init>(F)V

    .line 40
    .line 41
    .line 42
    iput-object v3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 43
    .line 44
    new-instance v0, Ljava/util/LinkedHashSet;

    .line 45
    .line 46
    invoke-direct {v0}, Ljava/util/LinkedHashSet;-><init>()V

    .line 47
    .line 48
    .line 49
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pendingStyles:Ljava/util/Set;

    .line 50
    .line 51
    new-instance v0, Ljava/util/LinkedHashSet;

    .line 52
    .line 53
    invoke-direct {v0}, Ljava/util/LinkedHashSet;-><init>()V

    .line 54
    .line 55
    .line 56
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pendingStyleRemovals:Ljava/util/Set;

    .line 57
    .line 58
    new-instance v0, Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 59
    .line 60
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;-><init>()V

    .line 61
    .line 62
    .line 63
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->editSession:Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 64
    .line 65
    new-instance v0, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;

    .line 66
    .line 67
    invoke-direct {v0, v2}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;-><init>(Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;)V

    .line 68
    .line 69
    .line 70
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockCoordinator:Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;

    .line 71
    .line 72
    const-string v0, ""

    .line 73
    .line 74
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->lastProcessedText:Ljava/lang/String;

    .line 75
    .line 76
    new-instance v0, Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;

    .line 77
    .line 78
    invoke-direct {v0, p0}, Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;-><init>(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 79
    .line 80
    .line 81
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->layoutManager:Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;

    .line 82
    .line 83
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->fontWeightValue:I

    .line 84
    .line 85
    new-instance p1, Lcom/facebook/react/views/text/TextAttributes;

    .line 86
    .line 87
    invoke-direct {p1}, Lcom/facebook/react/views/text/TextAttributes;-><init>()V

    .line 88
    .line 89
    .line 90
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->textAttributes:Lcom/facebook/react/views/text/TextAttributes;

    .line 91
    .line 92
    new-instance p1, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 93
    .line 94
    invoke-direct {p1, p0}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;-><init>(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 95
    .line 96
    .line 97
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->contextMenu:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 98
    .line 99
    new-instance v5, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 100
    .line 101
    invoke-direct {v5, p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;-><init>(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 102
    .line 103
    .line 104
    iput-object v5, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->eventEmitter:Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 105
    .line 106
    new-instance p1, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;

    .line 107
    .line 108
    invoke-direct {p1, v1}, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;-><init>(Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;)V

    .line 109
    .line 110
    .line 111
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->autoLinkDetector:Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;

    .line 112
    .line 113
    new-instance v4, Lcom/swmansion/enriched/markdown/input/detection/DetectorPipeline;

    .line 114
    .line 115
    invoke-direct {v4}, Lcom/swmansion/enriched/markdown/input/detection/DetectorPipeline;-><init>()V

    .line 116
    .line 117
    .line 118
    iput-object v4, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->detectorPipeline:Lcom/swmansion/enriched/markdown/input/detection/DetectorPipeline;

    .line 119
    .line 120
    new-instance v0, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;

    .line 121
    .line 122
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;-><init>(Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;)V

    .line 123
    .line 124
    .line 125
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->mentionCoordinator:Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;

    .line 126
    .line 127
    new-instance v0, Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;

    .line 128
    .line 129
    invoke-direct {v0, v1, p1}, Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;-><init>(Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;)V

    .line 130
    .line 131
    .line 132
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->linkCoordinator:Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;

    .line 133
    .line 134
    new-instance v6, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$editPipelineHost$1;

    .line 135
    .line 136
    invoke-direct {v6, p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$editPipelineHost$1;-><init>(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 137
    .line 138
    .line 139
    iput-object v6, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->editPipelineHost:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$editPipelineHost$1;

    .line 140
    .line 141
    new-instance v0, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;

    .line 142
    .line 143
    invoke-direct/range {v0 .. v6}, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;-><init>(Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;Lcom/swmansion/enriched/markdown/input/detection/DetectorPipeline;Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;)V

    .line 144
    .line 145
    .line 146
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->editPipeline:Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;

    .line 147
    .line 148
    const/4 p1, 0x1

    .line 149
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->scrollEnabled:Z

    .line 150
    .line 151
    new-instance v5, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;

    .line 152
    .line 153
    const/4 v9, 0x7

    .line 154
    const/4 v10, 0x0

    .line 155
    const/4 v6, 0x0

    .line 156
    const/4 v7, 0x0

    .line 157
    const/4 v8, 0x0

    .line 158
    invoke-direct/range {v5 .. v10}, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;-><init>(ZZZILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 159
    .line 160
    .line 161
    iput-object v5, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->markdownShortcuts:Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;

    .line 162
    .line 163
    new-instance v0, Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;

    .line 164
    .line 165
    invoke-direct {v0, v1, v2, v4, v3}, Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;-><init>(Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;Lcom/swmansion/enriched/markdown/input/detection/DetectorPipeline;Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;)V

    .line 166
    .line 167
    .line 168
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->clipboardCoordinator:Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;

    .line 169
    .line 170
    const/high16 v0, 0x7fc00000    # Float.NaN

    .line 171
    .line 172
    iput v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->styledHintLineHeight:F

    .line 173
    .line 174
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setupDetectorPipeline()V

    .line 175
    .line 176
    .line 177
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->prepareComponent()V

    .line 178
    .line 179
    .line 180
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->isComponentReady:Z

    .line 181
    .line 182
    return-void
.end method

.method public static synthetic a(Lsy0;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->runAsATransaction$lambda$0(Lsy0;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$adjustStoresForEdit(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;III)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->adjustStoresForEdit(III)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$applyFormattingAndEmit(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->applyFormattingAndEmit()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$dispatchMentionEvents(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/util/List;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->dispatchMentionEvents(Ljava/util/List;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$dispatchMentionUpdate(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->dispatchMentionUpdate()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$emitSelectionIfChanged(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->emitSelectionIfChanged()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$forceScrollToSelection(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->forceScrollToSelection()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getDetectorPipeline$p(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)Lcom/swmansion/enriched/markdown/input/detection/DetectorPipeline;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->detectorPipeline:Lcom/swmansion/enriched/markdown/input/detection/DetectorPipeline;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getLinkCoordinator$p(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->linkCoordinator:Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getMentionCoordinator$p(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->mentionCoordinator:Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$setLastProcessedText$p(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->lastProcessedText:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$syncCursorSizeWithBlock(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->syncCursorSizeWithBlock()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$syncEmptyListAnchor(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;ZLjava/lang/Integer;)Z
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->syncEmptyListAnchor(ZLjava/lang/Integer;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final synthetic access$syncHintVisibility$default(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;ZILjava/lang/Object;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->syncHintVisibility$default(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;ZILjava/lang/Object;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final adjustStoresForEdit(III)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 2
    .line 3
    invoke-virtual {v0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->adjustForEdit(III)V

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 7
    .line 8
    invoke-virtual {v0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->adjustForEdit(III)V

    .line 9
    .line 10
    .line 11
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->editPipeline:Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;

    .line 12
    .line 13
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->pruneOrphanedAnchors$com_dsh_mobile_react_native_enriched_markdown_release()V

    .line 14
    .line 15
    .line 16
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    if-eqz p1, :cond_0

    .line 21
    .line 22
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 23
    .line 24
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->normalizeToLineBounds(Ljava/lang/CharSequence;)V

    .line 25
    .line 26
    .line 27
    :cond_0
    return-void
.end method

.method private static final afterUpdateTransaction$lambda$0(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 1

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->requestFocus()Z

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    goto :goto_0

    .line 15
    :cond_0
    const/4 v0, 0x0

    .line 16
    :goto_0
    invoke-virtual {p0, v0}, Landroid/widget/EditText;->setSelection(I)V

    .line 17
    .line 18
    .line 19
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->showAutoFocusKeyboardIfPending()V

    .line 20
    .line 21
    .line 22
    return-void
.end method

.method private final applyFormattingAndEmit()V
    .locals 1

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->applyFormatting()V

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->forceScrollToSelection()V

    .line 5
    .line 6
    .line 7
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->emitMarkdown:Z

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->eventEmitter:Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 12
    .line 13
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitChangeMarkdown()V

    .line 14
    .line 15
    .line 16
    :cond_0
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->eventEmitter:Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 17
    .line 18
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitState()V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method public static synthetic b(Landroid/text/Editable;Lnc2;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->syncEmptyListAnchor$lambda$0$0(Landroid/text/Editable;Lnc2;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final blockOnParagraphAt(I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;
    .locals 1

    .line 1
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x0

    .line 8
    return-object p0

    .line 9
    :cond_0
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockCoordinator:Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;

    .line 10
    .line 11
    invoke-virtual {p0, v0, p1}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->blockAtPosition(Ljava/lang/CharSequence;I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method

.method public static synthetic c(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->afterUpdateTransaction$lambda$0(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final changeListDepthBy(I)V
    .locals 6

    .line 1
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 2
    .line 3
    .line 4
    move-result-object v1

    .line 5
    if-eqz v1, :cond_0

    .line 6
    .line 7
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockCoordinator:Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;

    .line 8
    .line 9
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 10
    .line 11
    .line 12
    move-result v2

    .line 13
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 14
    .line 15
    .line 16
    move-result v3

    .line 17
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 18
    .line 19
    .line 20
    move-result v4

    .line 21
    move v5, p1

    .line 22
    invoke-virtual/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->changeDepth(Landroid/text/Editable;IIII)Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator$DepthChangeResult;

    .line 23
    .line 24
    .line 25
    move-result-object p1

    .line 26
    sget-object v0, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator$DepthChangeResult;->NO_OP:Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator$DepthChangeResult;

    .line 27
    .line 28
    if-ne p1, v0, :cond_1

    .line 29
    .line 30
    :cond_0
    return-void

    .line 31
    :cond_1
    const/4 p1, 0x0

    .line 32
    const/4 v0, 0x2

    .line 33
    const/4 v1, 0x0

    .line 34
    invoke-static {p0, p1, v1, v0, v1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->syncEmptyListAnchor$default(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;ZLjava/lang/Integer;ILjava/lang/Object;)Z

    .line 35
    .line 36
    .line 37
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->applyFormattingAndEmit()V

    .line 38
    .line 39
    .line 40
    return-void
.end method

.method public static synthetic d(IIILjava/lang/String;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->onAfterTextChanged$lambda$0(IIILjava/lang/String;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final dispatchMentionEvents(Ljava/util/List;)V
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "+",
            "Lcom/swmansion/enriched/markdown/input/editing/MentionEvent;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_3

    .line 10
    .line 11
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    check-cast v0, Lcom/swmansion/enriched/markdown/input/editing/MentionEvent;

    .line 16
    .line 17
    instance-of v1, v0, Lcom/swmansion/enriched/markdown/input/editing/MentionEvent$Start;

    .line 18
    .line 19
    if-eqz v1, :cond_0

    .line 20
    .line 21
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->eventEmitter:Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 22
    .line 23
    check-cast v0, Lcom/swmansion/enriched/markdown/input/editing/MentionEvent$Start;

    .line 24
    .line 25
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/editing/MentionEvent$Start;->getIndicator()Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    invoke-virtual {v1, v0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitStartMention(Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    goto :goto_0

    .line 33
    :cond_0
    instance-of v1, v0, Lcom/swmansion/enriched/markdown/input/editing/MentionEvent$Change;

    .line 34
    .line 35
    if-eqz v1, :cond_1

    .line 36
    .line 37
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->eventEmitter:Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 38
    .line 39
    check-cast v0, Lcom/swmansion/enriched/markdown/input/editing/MentionEvent$Change;

    .line 40
    .line 41
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/editing/MentionEvent$Change;->getIndicator()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v2

    .line 45
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/editing/MentionEvent$Change;->getText()Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object v0

    .line 49
    invoke-virtual {v1, v2, v0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitChangeMention(Ljava/lang/String;Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    goto :goto_0

    .line 53
    :cond_1
    instance-of v1, v0, Lcom/swmansion/enriched/markdown/input/editing/MentionEvent$End;

    .line 54
    .line 55
    if-eqz v1, :cond_2

    .line 56
    .line 57
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->eventEmitter:Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 58
    .line 59
    check-cast v0, Lcom/swmansion/enriched/markdown/input/editing/MentionEvent$End;

    .line 60
    .line 61
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/editing/MentionEvent$End;->getIndicator()Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object v0

    .line 65
    invoke-virtual {v1, v0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitEndMention(Ljava/lang/String;)V

    .line 66
    .line 67
    .line 68
    goto :goto_0

    .line 69
    :cond_2
    invoke-static {v0}, Loy3;->c(Ljava/lang/Object;)V

    .line 70
    .line 71
    .line 72
    const/4 p0, 0x0

    .line 73
    throw p0

    .line 74
    :cond_3
    return-void
.end method

.method private final dispatchMentionUpdate()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->mentionCoordinator:Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;

    .line 2
    .line 3
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    invoke-virtual {v1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    goto :goto_0

    .line 14
    :cond_0
    const/4 v1, 0x0

    .line 15
    :goto_0
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 16
    .line 17
    .line 18
    move-result v2

    .line 19
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 20
    .line 21
    .line 22
    move-result v3

    .line 23
    invoke-virtual {v0, v1, v2, v3}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->update(Ljava/lang/String;II)Ljava/util/List;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->dispatchMentionEvents(Ljava/util/List;)V

    .line 28
    .line 29
    .line 30
    return-void
.end method

.method public static synthetic e(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Landroid/view/View;Z)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->prepareComponent$lambda$0(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Landroid/view/View;Z)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final emitSelectionIfChanged()V
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->isComponentReady:Z

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->lastEmittedSelectionStart:I

    .line 14
    .line 15
    if-ne v0, v2, :cond_0

    .line 16
    .line 17
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->lastEmittedSelectionEnd:I

    .line 18
    .line 19
    if-eq v1, v2, :cond_1

    .line 20
    .line 21
    :cond_0
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->eventEmitter:Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 22
    .line 23
    invoke-virtual {v2, v0, v1}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitSelection(II)Z

    .line 24
    .line 25
    .line 26
    move-result v2

    .line 27
    if-eqz v2, :cond_1

    .line 28
    .line 29
    iput v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->lastEmittedSelectionStart:I

    .line 30
    .line 31
    iput v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->lastEmittedSelectionEnd:I

    .line 32
    .line 33
    :cond_1
    return-void
.end method

.method public static synthetic f(Landroid/text/Editable;I)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->insertEmptyListAnchor$lambda$0(Landroid/text/Editable;I)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final forceScrollToSelection()V
    .locals 7

    .line 1
    invoke-virtual {p0}, Landroid/widget/TextView;->getLayout()Landroid/text/Layout;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    if-lez v1, :cond_0

    .line 12
    .line 13
    invoke-virtual {v0, v1}, Landroid/text/Layout;->getLineForOffset(I)I

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    invoke-virtual {v0, v1}, Landroid/text/Layout;->getLineTop(I)I

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    invoke-virtual {v0, v1}, Landroid/text/Layout;->getLineBottom(I)I

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 26
    .line 27
    .line 28
    move-result v3

    .line 29
    invoke-virtual {p0}, Landroid/view/View;->getPaddingTop()I

    .line 30
    .line 31
    .line 32
    move-result v4

    .line 33
    sub-int/2addr v3, v4

    .line 34
    invoke-virtual {p0}, Landroid/view/View;->getPaddingBottom()I

    .line 35
    .line 36
    .line 37
    move-result v4

    .line 38
    sub-int/2addr v3, v4

    .line 39
    if-gtz v3, :cond_1

    .line 40
    .line 41
    :cond_0
    return-void

    .line 42
    :cond_1
    invoke-virtual {p0}, Landroid/view/View;->getScrollY()I

    .line 43
    .line 44
    .line 45
    move-result v4

    .line 46
    invoke-virtual {p0}, Landroid/view/View;->getScrollY()I

    .line 47
    .line 48
    .line 49
    move-result v5

    .line 50
    add-int/2addr v5, v3

    .line 51
    invoke-virtual {p0}, Landroid/view/View;->getScrollY()I

    .line 52
    .line 53
    .line 54
    move-result v6

    .line 55
    if-lt v2, v4, :cond_3

    .line 56
    .line 57
    if-le v1, v5, :cond_2

    .line 58
    .line 59
    sub-int v2, v1, v3

    .line 60
    .line 61
    goto :goto_0

    .line 62
    :cond_2
    move v2, v6

    .line 63
    :cond_3
    :goto_0
    invoke-virtual {v0}, Landroid/text/Layout;->getHeight()I

    .line 64
    .line 65
    .line 66
    move-result v0

    .line 67
    sub-int/2addr v0, v3

    .line 68
    const/4 v1, 0x0

    .line 69
    if-gez v0, :cond_4

    .line 70
    .line 71
    move v0, v1

    .line 72
    :cond_4
    invoke-static {v2, v1, v0}, Lhw3;->c(III)I

    .line 73
    .line 74
    .line 75
    move-result v0

    .line 76
    invoke-virtual {p0}, Landroid/view/View;->getScrollX()I

    .line 77
    .line 78
    .line 79
    move-result v1

    .line 80
    invoke-virtual {p0, v1, v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->scrollTo(II)V

    .line 81
    .line 82
    .line 83
    return-void
.end method

.method public static synthetic g(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;Ljava/lang/String;II)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setupDetectorPipeline$lambda$0(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;Ljava/lang/String;II)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic h(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->onAttachedToWindow$lambda$0(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final handleListKey(ILandroid/view/KeyEvent;)Z
    .locals 6

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->listBlockAtCursor()Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const/4 v1, 0x0

    .line 6
    if-nez v0, :cond_0

    .line 7
    .line 8
    return v1

    .line 9
    :cond_0
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getLevel()I

    .line 10
    .line 11
    .line 12
    move-result v2

    .line 13
    const/16 v3, 0x3d

    .line 14
    .line 15
    const/4 v4, 0x1

    .line 16
    if-eq p1, v3, :cond_5

    .line 17
    .line 18
    const/16 p2, 0x43

    .line 19
    .line 20
    if-ne p1, p2, :cond_4

    .line 21
    .line 22
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 23
    .line 24
    .line 25
    move-result p1

    .line 26
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 27
    .line 28
    .line 29
    move-result p2

    .line 30
    if-ne p1, p2, :cond_4

    .line 31
    .line 32
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 33
    .line 34
    .line 35
    move-result-object p1

    .line 36
    if-nez p1, :cond_1

    .line 37
    .line 38
    return v1

    .line 39
    :cond_1
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockCoordinator:Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;

    .line 40
    .line 41
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 42
    .line 43
    .line 44
    move-result v3

    .line 45
    invoke-virtual {p2, p1, v3}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->lineStartOf(Ljava/lang/CharSequence;I)I

    .line 46
    .line 47
    .line 48
    move-result p2

    .line 49
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockCoordinator:Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;

    .line 50
    .line 51
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 52
    .line 53
    .line 54
    move-result v5

    .line 55
    invoke-virtual {v3, p1, v5}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->lineEndOf(Ljava/lang/CharSequence;I)I

    .line 56
    .line 57
    .line 58
    move-result v3

    .line 59
    invoke-interface {p1, p2, v3}, Ljava/lang/CharSequence;->subSequence(II)Ljava/lang/CharSequence;

    .line 60
    .line 61
    .line 62
    move-result-object p1

    .line 63
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 64
    .line 65
    .line 66
    move-result-object p1

    .line 67
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 68
    .line 69
    .line 70
    move-result v3

    .line 71
    if-eq v3, p2, :cond_2

    .line 72
    .line 73
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 74
    .line 75
    .line 76
    move-result p2

    .line 77
    if-eqz p2, :cond_2

    .line 78
    .line 79
    const-string p2, "\u200b"

    .line 80
    .line 81
    invoke-static {p1, p2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 82
    .line 83
    .line 84
    move-result p1

    .line 85
    if-eqz p1, :cond_4

    .line 86
    .line 87
    :cond_2
    if-lez v2, :cond_3

    .line 88
    .line 89
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->outdentList()V

    .line 90
    .line 91
    .line 92
    goto :goto_0

    .line 93
    :cond_3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 94
    .line 95
    .line 96
    move-result-object p1

    .line 97
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->toggleListType(Lcom/swmansion/enriched/markdown/input/model/BlockType;)V

    .line 98
    .line 99
    .line 100
    :goto_0
    return v4

    .line 101
    :cond_4
    return v1

    .line 102
    :cond_5
    if-eqz p2, :cond_6

    .line 103
    .line 104
    invoke-virtual {p2}, Landroid/view/KeyEvent;->isShiftPressed()Z

    .line 105
    .line 106
    .line 107
    move-result p1

    .line 108
    if-ne p1, v4, :cond_6

    .line 109
    .line 110
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->outdentList()V

    .line 111
    .line 112
    .line 113
    goto :goto_1

    .line 114
    :cond_6
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->indentList()V

    .line 115
    .line 116
    .line 117
    :goto_1
    return v4
.end method

.method public static synthetic i(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setValueFromJS$lambda$0(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final insertEmptyListAnchor(Landroid/text/Editable;I)Z
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockCoordinator:Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;

    .line 2
    .line 3
    invoke-virtual {v0, p1, p2}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->lineEndOf(Ljava/lang/CharSequence;I)I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    if-ne v0, p2, :cond_0

    .line 9
    .line 10
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockCoordinator:Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;

    .line 11
    .line 12
    invoke-virtual {v0, p2}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->listBlockAtLineStart(I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    if-nez v0, :cond_1

    .line 17
    .line 18
    :cond_0
    return v1

    .line 19
    :cond_1
    new-instance v0, Lbn0;

    .line 20
    .line 21
    const/4 v2, 0x0

    .line 22
    invoke-direct {v0, p1, p2, v2}, Lbn0;-><init>(Ljava/lang/Object;IB)V

    .line 23
    .line 24
    .line 25
    invoke-virtual {p0, v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->runAsATransaction(Lsy0;)V

    .line 26
    .line 27
    .line 28
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 29
    .line 30
    const/4 v2, 0x1

    .line 31
    invoke-virtual {v0, p2, v1, v2}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->adjustForEdit(III)V

    .line 32
    .line 33
    .line 34
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 35
    .line 36
    invoke-virtual {v0, p2, v1, v2}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->adjustForEdit(III)V

    .line 37
    .line 38
    .line 39
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 40
    .line 41
    invoke-virtual {p2, p1}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->normalizeToLineBounds(Ljava/lang/CharSequence;)V

    .line 42
    .line 43
    .line 44
    iget p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->zwspAnchorCount:I

    .line 45
    .line 46
    add-int/2addr p1, v2

    .line 47
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->zwspAnchorCount:I

    .line 48
    .line 49
    return v2
.end method

.method private static final insertEmptyListAnchor$lambda$0(Landroid/text/Editable;I)Ln13;
    .locals 1

    .line 1
    const-string v0, "\u200b"

    .line 2
    .line 3
    invoke-interface {p0, p1, v0}, Landroid/text/Editable;->insert(ILjava/lang/CharSequence;)Landroid/text/Editable;

    .line 4
    .line 5
    .line 6
    sget-object p0, Ln13;->a:Ln13;

    .line 7
    .line 8
    return-object p0
.end method

.method public static synthetic j(Ljava/lang/Integer;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Landroid/text/Editable;Z)Z
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->syncEmptyListAnchor$lambda$0(Ljava/lang/Integer;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Landroid/text/Editable;Z)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final listBlockAtCursor()Lcom/swmansion/enriched/markdown/input/model/BlockRange;
    .locals 2

    .line 1
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x0

    .line 8
    return-object p0

    .line 9
    :cond_0
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockCoordinator:Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;

    .line 10
    .line 11
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    invoke-virtual {v1, v0, p0}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->listBlockAtPosition(Ljava/lang/CharSequence;I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0
.end method

.method private final listBlockStartingAt(I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockCoordinator:Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->listBlockAtLineStart(I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method private static final onAfterTextChanged$lambda$0(IIILjava/lang/String;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)Ln13;
    .locals 9

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/editing/EditContext;

    .line 2
    .line 3
    iget v5, p4, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->preEditSelectionStart:I

    .line 4
    .line 5
    iget v6, p4, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->preEditSelectionEnd:I

    .line 6
    .line 7
    iget-object v1, p4, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pendingStyles:Ljava/util/Set;

    .line 8
    .line 9
    invoke-static {v1}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 10
    .line 11
    .line 12
    move-result-object v7

    .line 13
    iget-object v1, p4, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pendingStyleRemovals:Ljava/util/Set;

    .line 14
    .line 15
    invoke-static {v1}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 16
    .line 17
    .line 18
    move-result-object v8

    .line 19
    move v1, p0

    .line 20
    move v2, p1

    .line 21
    move v3, p2

    .line 22
    move-object v4, p3

    .line 23
    invoke-direct/range {v0 .. v8}, Lcom/swmansion/enriched/markdown/input/editing/EditContext;-><init>(IIILjava/lang/String;IILjava/util/Set;Ljava/util/Set;)V

    .line 24
    .line 25
    .line 26
    iget-object p0, p4, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->editPipeline:Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;

    .line 27
    .line 28
    invoke-virtual {p0, v0}, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->processTextChange(Lcom/swmansion/enriched/markdown/input/editing/EditContext;)V

    .line 29
    .line 30
    .line 31
    iget-object p0, p4, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->layoutManager:Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;

    .line 32
    .line 33
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;->invalidateLayout()V

    .line 34
    .line 35
    .line 36
    iget-object p0, p4, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->editSession:Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 37
    .line 38
    const/4 p1, 0x0

    .line 39
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->setTextChanging(Z)V

    .line 40
    .line 41
    .line 42
    iget-object p0, p4, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->editSession:Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 43
    .line 44
    const/4 p1, 0x1

    .line 45
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->setDidTextChangeRecently(Z)V

    .line 46
    .line 47
    .line 48
    invoke-virtual {p4}, Lo8;->getText()Landroid/text/Editable;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    if-eqz p0, :cond_0

    .line 53
    .line 54
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    if-eqz p0, :cond_0

    .line 59
    .line 60
    move-object p3, p0

    .line 61
    goto :goto_0

    .line 62
    :cond_0
    move-object p3, v4

    .line 63
    :goto_0
    iput-object p3, p4, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->lastProcessedText:Ljava/lang/String;

    .line 64
    .line 65
    sget-object p0, Ln13;->a:Ln13;

    .line 66
    .line 67
    return-object p0
.end method

.method private static final onAttachedToWindow$lambda$0(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)Ln13;
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-virtual {p0, v0}, Landroid/widget/TextView;->setTextIsSelectable(Z)V

    .line 3
    .line 4
    .line 5
    sget-object p0, Ln13;->a:Ln13;

    .line 6
    .line 7
    return-object p0
.end method

.method private final plainTextFromClipboard()Ljava/lang/String;
    .locals 3

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, "clipboard"

    .line 6
    .line 7
    invoke-virtual {v0, v1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    instance-of v1, v0, Landroid/content/ClipboardManager;

    .line 12
    .line 13
    const/4 v2, 0x0

    .line 14
    if-eqz v1, :cond_0

    .line 15
    .line 16
    check-cast v0, Landroid/content/ClipboardManager;

    .line 17
    .line 18
    goto :goto_0

    .line 19
    :cond_0
    move-object v0, v2

    .line 20
    :goto_0
    if-nez v0, :cond_1

    .line 21
    .line 22
    return-object v2

    .line 23
    :cond_1
    invoke-virtual {v0}, Landroid/content/ClipboardManager;->getPrimaryClip()Landroid/content/ClipData;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    if-eqz v0, :cond_3

    .line 28
    .line 29
    invoke-virtual {v0}, Landroid/content/ClipData;->getItemCount()I

    .line 30
    .line 31
    .line 32
    move-result v1

    .line 33
    if-gtz v1, :cond_2

    .line 34
    .line 35
    move-object v0, v2

    .line 36
    :cond_2
    if-eqz v0, :cond_3

    .line 37
    .line 38
    const/4 v1, 0x0

    .line 39
    invoke-virtual {v0, v1}, Landroid/content/ClipData;->getItemAt(I)Landroid/content/ClipData$Item;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    if-eqz v0, :cond_3

    .line 44
    .line 45
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    invoke-virtual {v0, p0}, Landroid/content/ClipData$Item;->coerceToText(Landroid/content/Context;)Ljava/lang/CharSequence;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    if-eqz p0, :cond_3

    .line 54
    .line 55
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object p0

    .line 59
    if-eqz p0, :cond_3

    .line 60
    .line 61
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 62
    .line 63
    .line 64
    move-result v0

    .line 65
    if-lez v0, :cond_3

    .line 66
    .line 67
    return-object p0

    .line 68
    :cond_3
    return-object v2
.end method

.method private final prepareComponent()V
    .locals 5

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-virtual {p0, v0}, Landroid/widget/TextView;->setSingleLine(Z)V

    .line 3
    .line 4
    .line 5
    invoke-virtual {p0, v0}, Landroid/view/View;->setHorizontalScrollBarEnabled(Z)V

    .line 6
    .line 7
    .line 8
    const/4 v1, 0x1

    .line 9
    invoke-virtual {p0, v1}, Landroid/view/View;->setVerticalScrollBarEnabled(Z)V

    .line 10
    .line 11
    .line 12
    const v2, 0x2c001

    .line 13
    .line 14
    .line 15
    invoke-virtual {p0, v2}, Landroid/widget/TextView;->setInputType(I)V

    .line 16
    .line 17
    .line 18
    const v2, 0x800033

    .line 19
    .line 20
    .line 21
    invoke-virtual {p0, v2}, Landroid/widget/TextView;->setGravity(I)V

    .line 22
    .line 23
    .line 24
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 25
    .line 26
    const/16 v3, 0x1d

    .line 27
    .line 28
    if-lt v2, v3, :cond_0

    .line 29
    .line 30
    invoke-virtual {p0, v1}, Landroid/widget/TextView;->setBreakStrategy(I)V

    .line 31
    .line 32
    .line 33
    :cond_0
    new-instance v1, Lcom/swmansion/enriched/markdown/input/editing/MarkdownEditableFactory;

    .line 34
    .line 35
    invoke-direct {v1, p0}, Lcom/swmansion/enriched/markdown/input/editing/MarkdownEditableFactory;-><init>(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 36
    .line 37
    .line 38
    invoke-virtual {p0, v1}, Landroid/widget/TextView;->setEditableFactory(Landroid/text/Editable$Factory;)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {p0, v0, v0, v0, v0}, Landroid/view/View;->setPadding(IIII)V

    .line 42
    .line 43
    .line 44
    const/4 v1, 0x0

    .line 45
    const/high16 v2, 0x3f800000    # 1.0f

    .line 46
    .line 47
    invoke-virtual {p0, v1, v2}, Landroid/widget/TextView;->setLineSpacing(FF)V

    .line 48
    .line 49
    .line 50
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->textAttributes:Lcom/facebook/react/views/text/TextAttributes;

    .line 51
    .line 52
    invoke-virtual {p0}, Landroid/widget/TextView;->getTextSize()F

    .line 53
    .line 54
    .line 55
    move-result v2

    .line 56
    invoke-virtual {p0}, Landroid/view/View;->getResources()Landroid/content/res/Resources;

    .line 57
    .line 58
    .line 59
    move-result-object v3

    .line 60
    invoke-virtual {v3}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 61
    .line 62
    .line 63
    move-result-object v3

    .line 64
    iget v3, v3, Landroid/util/DisplayMetrics;->density:F

    .line 65
    .line 66
    invoke-virtual {p0}, Landroid/view/View;->getResources()Landroid/content/res/Resources;

    .line 67
    .line 68
    .line 69
    move-result-object v4

    .line 70
    invoke-virtual {v4}, Landroid/content/res/Resources;->getConfiguration()Landroid/content/res/Configuration;

    .line 71
    .line 72
    .line 73
    move-result-object v4

    .line 74
    iget v4, v4, Landroid/content/res/Configuration;->fontScale:F

    .line 75
    .line 76
    mul-float/2addr v3, v4

    .line 77
    div-float/2addr v2, v3

    .line 78
    invoke-virtual {v1, v2}, Lcom/facebook/react/views/text/TextAttributes;->setFontSize(F)V

    .line 79
    .line 80
    .line 81
    const/4 v1, 0x0

    .line 82
    invoke-virtual {p0, v1}, Landroid/view/View;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 83
    .line 84
    .line 85
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 86
    .line 87
    .line 88
    move-result-object v0

    .line 89
    invoke-static {p0, v0}, Lcom/facebook/react/uimanager/BackgroundStyleApplicator;->setBackgroundColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 90
    .line 91
    .line 92
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->contextMenu:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 93
    .line 94
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->install()V

    .line 95
    .line 96
    .line 97
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 98
    .line 99
    .line 100
    move-result-object v0

    .line 101
    const-string v2, "input_method"

    .line 102
    .line 103
    invoke-virtual {v0, v2}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 104
    .line 105
    .line 106
    move-result-object v0

    .line 107
    instance-of v2, v0, Landroid/view/inputmethod/InputMethodManager;

    .line 108
    .line 109
    if-eqz v2, :cond_1

    .line 110
    .line 111
    move-object v1, v0

    .line 112
    check-cast v1, Landroid/view/inputmethod/InputMethodManager;

    .line 113
    .line 114
    :cond_1
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->inputMethodManager:Landroid/view/inputmethod/InputMethodManager;

    .line 115
    .line 116
    new-instance v0, Ldn0;

    .line 117
    .line 118
    invoke-direct {v0, p0}, Ldn0;-><init>(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 119
    .line 120
    .line 121
    invoke-virtual {p0, v0}, Landroid/view/View;->setOnFocusChangeListener(Landroid/view/View$OnFocusChangeListener;)V

    .line 122
    .line 123
    .line 124
    return-void
.end method

.method private static final prepareComponent$lambda$0(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Landroid/view/View;Z)V
    .locals 0

    .line 1
    if-eqz p2, :cond_0

    .line 2
    .line 3
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->eventEmitter:Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 4
    .line 5
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitFocus()V

    .line 6
    .line 7
    .line 8
    return-void

    .line 9
    :cond_0
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->eventEmitter:Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 10
    .line 11
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitBlur()V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method private final replaceTextInRange(IILjava/lang/String;Lkotlin/jvm/functions/Function1;)V
    .locals 9
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(II",
            "Ljava/lang/String;",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 2
    .line 3
    .line 4
    move-result-object v1

    .line 5
    if-nez v1, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getEditSession()Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 9
    .line 10
    .line 11
    move-result-object v7

    .line 12
    sget-object v8, Lcom/swmansion/enriched/markdown/input/editing/EditPhase;->Processing:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 13
    .line 14
    new-instance v0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;

    .line 15
    .line 16
    move-object v5, p0

    .line 17
    move v2, p1

    .line 18
    move v3, p2

    .line 19
    move-object v4, p3

    .line 20
    move-object v6, p4

    .line 21
    invoke-direct/range {v0 .. v6}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;-><init>(Landroid/text/Editable;IILjava/lang/String;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lkotlin/jvm/functions/Function1;)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {v7, v8, v0}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->scoped(Lcom/swmansion/enriched/markdown/input/editing/EditPhase;Lsy0;)Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    const/4 p0, 0x1

    .line 28
    const/4 p1, 0x0

    .line 29
    const/4 p2, 0x0

    .line 30
    invoke-static {v5, p2, p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$syncHintVisibility$default(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;ZILjava/lang/Object;)V

    .line 31
    .line 32
    .line 33
    invoke-static {v5}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$emitSelectionIfChanged(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 34
    .line 35
    .line 36
    return-void
.end method

.method public static synthetic replaceTextInRange$default(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;IILjava/lang/String;Lkotlin/jvm/functions/Function1;ILjava/lang/Object;)V
    .locals 7

    .line 1
    and-int/lit8 p5, p5, 0x8

    .line 2
    .line 3
    if-eqz p5, :cond_0

    .line 4
    .line 5
    sget-object p4, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$1;->INSTANCE:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$1;

    .line 6
    .line 7
    :cond_0
    move-object v6, p4

    .line 8
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    if-nez v1, :cond_1

    .line 13
    .line 14
    return-void

    .line 15
    :cond_1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getEditSession()Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 16
    .line 17
    .line 18
    move-result-object p4

    .line 19
    sget-object p5, Lcom/swmansion/enriched/markdown/input/editing/EditPhase;->Processing:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 20
    .line 21
    new-instance v0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;

    .line 22
    .line 23
    move-object v5, p0

    .line 24
    move v2, p1

    .line 25
    move v3, p2

    .line 26
    move-object v4, p3

    .line 27
    invoke-direct/range {v0 .. v6}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$replaceTextInRange$2;-><init>(Landroid/text/Editable;IILjava/lang/String;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lkotlin/jvm/functions/Function1;)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {p4, p5, v0}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->scoped(Lcom/swmansion/enriched/markdown/input/editing/EditPhase;Lsy0;)Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    const/4 p0, 0x1

    .line 34
    const/4 p1, 0x0

    .line 35
    const/4 p2, 0x0

    .line 36
    invoke-static {v5, p2, p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$syncHintVisibility$default(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;ZILjava/lang/Object;)V

    .line 37
    .line 38
    .line 39
    invoke-static {v5}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$emitSelectionIfChanged(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 40
    .line 41
    .line 42
    return-void
.end method

.method private static final runAsATransaction$lambda$0(Lsy0;)Ln13;
    .locals 0

    .line 1
    invoke-interface {p0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    sget-object p0, Ln13;->a:Ln13;

    .line 5
    .line 6
    return-object p0
.end method

.method private final seedPendingStylesFromSelection(II)V
    .locals 2

    .line 1
    if-eq p1, p2, :cond_1

    .line 2
    .line 3
    invoke-static {}, Lcom/swmansion/enriched/markdown/input/model/StyleType;->getEntries()Lkotlin/enums/EnumEntries;

    .line 4
    .line 5
    .line 6
    move-result-object p2

    .line 7
    invoke-interface {p2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 8
    .line 9
    .line 10
    move-result-object p2

    .line 11
    :cond_0
    :goto_0
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-eqz v0, :cond_1

    .line 16
    .line 17
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    check-cast v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 22
    .line 23
    sget-object v1, Lcom/swmansion/enriched/markdown/input/model/StyleType;->LINK:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 24
    .line 25
    if-eq v0, v1, :cond_0

    .line 26
    .line 27
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 28
    .line 29
    invoke-virtual {v1, v0, p1}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->isStyleActive(Lcom/swmansion/enriched/markdown/input/model/StyleType;I)Z

    .line 30
    .line 31
    .line 32
    move-result v1

    .line 33
    if-eqz v1, :cond_0

    .line 34
    .line 35
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pendingStyles:Ljava/util/Set;

    .line 36
    .line 37
    invoke-interface {v1, v0}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    goto :goto_0

    .line 41
    :cond_1
    return-void
.end method

.method private static final setValueFromJS$lambda$0(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;)Ln13;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->clearAll()V

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 7
    .line 8
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;->getFormattingRanges()Ljava/util/List;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    invoke-virtual {v0, v1}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->setRanges(Ljava/util/List;)V

    .line 13
    .line 14
    .line 15
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 16
    .line 17
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;->getBlockRanges()Ljava/util/List;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    invoke-virtual {v0, v1}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->setRanges(Ljava/util/List;)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;->getPlainText()Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object p1

    .line 28
    invoke-virtual {p0, p1}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 29
    .line 30
    .line 31
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 32
    .line 33
    .line 34
    move-result-object p1

    .line 35
    const/4 v0, 0x0

    .line 36
    if-eqz p1, :cond_0

    .line 37
    .line 38
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 39
    .line 40
    .line 41
    move-result p1

    .line 42
    goto :goto_0

    .line 43
    :cond_0
    move p1, v0

    .line 44
    :goto_0
    invoke-virtual {p0, p1}, Landroid/widget/EditText;->setSelection(I)V

    .line 45
    .line 46
    .line 47
    iput v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->zwspAnchorCount:I

    .line 48
    .line 49
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->applyFormatting()V

    .line 50
    .line 51
    .line 52
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->forceScrollToSelection()V

    .line 53
    .line 54
    .line 55
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 56
    .line 57
    .line 58
    move-result-object p1

    .line 59
    if-eqz p1, :cond_1

    .line 60
    .line 61
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object p1

    .line 65
    if-nez p1, :cond_2

    .line 66
    .line 67
    :cond_1
    const-string p1, ""

    .line 68
    .line 69
    :cond_2
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->lastProcessedText:Ljava/lang/String;

    .line 70
    .line 71
    sget-object p0, Ln13;->a:Ln13;

    .line 72
    .line 73
    return-object p0
.end method

.method private final setupDetectorPipeline()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->autoLinkDetector:Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;

    .line 2
    .line 3
    new-instance v1, Len0;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v1, p0, v2}, Len0;-><init>(Ljava/lang/Object;B)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v0, v1}, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->setOnLinkDetected(Lhz0;)V

    .line 10
    .line 11
    .line 12
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->detectorPipeline:Lcom/swmansion/enriched/markdown/input/detection/DetectorPipeline;

    .line 13
    .line 14
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->autoLinkDetector:Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;

    .line 15
    .line 16
    invoke-virtual {v0, p0}, Lcom/swmansion/enriched/markdown/input/detection/DetectorPipeline;->addDetector(Lcom/swmansion/enriched/markdown/input/detection/TextDetector;)V

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method private static final setupDetectorPipeline$lambda$0(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;Ljava/lang/String;II)Ln13;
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
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->eventEmitter:Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 8
    .line 9
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitLinkDetected(Ljava/lang/String;Ljava/lang/String;II)V

    .line 10
    .line 11
    .line 12
    sget-object p0, Ln13;->a:Ln13;

    .line 13
    .line 14
    return-object p0
.end method

.method private final showAutoFocusKeyboardIfPending()V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pendingAutoFocusKeyboard:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/view/View;->hasWindowFocus()Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    const/4 v0, 0x0

    .line 12
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pendingAutoFocusKeyboard:Z

    .line 13
    .line 14
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->inputMethodManager:Landroid/view/inputmethod/InputMethodManager;

    .line 15
    .line 16
    if-eqz v1, :cond_0

    .line 17
    .line 18
    invoke-virtual {v1, p0, v0}, Landroid/view/inputmethod/InputMethodManager;->showSoftInput(Landroid/view/View;I)Z

    .line 19
    .line 20
    .line 21
    :cond_0
    return-void
.end method

.method private final syncCursorSizeWithBlock()V
    .locals 5

    .line 1
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_3

    .line 6
    .line 7
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    invoke-direct {p0, v1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockOnParagraphAt(I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    const/4 v2, 0x0

    .line 16
    if-eqz v1, :cond_1

    .line 17
    .line 18
    sget-object v3, Lcom/swmansion/enriched/markdown/input/model/BlockType;->Companion:Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;

    .line 19
    .line 20
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;->getHEADINGS()Ljava/util/List;

    .line 21
    .line 22
    .line 23
    move-result-object v3

    .line 24
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 25
    .line 26
    .line 27
    move-result-object v4

    .line 28
    invoke-interface {v3, v4}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    move-result v3

    .line 32
    if-eqz v3, :cond_1

    .line 33
    .line 34
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 35
    .line 36
    .line 37
    move-result v0

    .line 38
    if-nez v0, :cond_1

    .line 39
    .line 40
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 41
    .line 42
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getLevel()I

    .line 43
    .line 44
    .line 45
    move-result v1

    .line 46
    invoke-virtual {v0, v1}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->resolveHeadingFontSizePx(I)Ljava/lang/Float;

    .line 47
    .line 48
    .line 49
    move-result-object v0

    .line 50
    if-eqz v0, :cond_3

    .line 51
    .line 52
    invoke-virtual {v0}, Ljava/lang/Float;->floatValue()F

    .line 53
    .line 54
    .line 55
    move-result v0

    .line 56
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->bodySizeBeforeHeadingOverridePx:Ljava/lang/Float;

    .line 57
    .line 58
    if-nez v1, :cond_0

    .line 59
    .line 60
    invoke-virtual {p0}, Landroid/widget/TextView;->getPaint()Landroid/text/TextPaint;

    .line 61
    .line 62
    .line 63
    move-result-object v1

    .line 64
    invoke-virtual {v1}, Landroid/graphics/Paint;->getTextSize()F

    .line 65
    .line 66
    .line 67
    move-result v1

    .line 68
    invoke-static {v1}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 69
    .line 70
    .line 71
    move-result-object v1

    .line 72
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->bodySizeBeforeHeadingOverridePx:Ljava/lang/Float;

    .line 73
    .line 74
    invoke-virtual {p0}, Landroid/widget/TextView;->getCurrentHintTextColor()I

    .line 75
    .line 76
    .line 77
    move-result v1

    .line 78
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 79
    .line 80
    .line 81
    move-result-object v1

    .line 82
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->baseHintColor:Ljava/lang/Integer;

    .line 83
    .line 84
    invoke-virtual {p0, v2}, Landroid/widget/TextView;->setHintTextColor(I)V

    .line 85
    .line 86
    .line 87
    :cond_0
    invoke-virtual {p0}, Landroid/widget/TextView;->getPaint()Landroid/text/TextPaint;

    .line 88
    .line 89
    .line 90
    move-result-object v1

    .line 91
    invoke-virtual {v1}, Landroid/graphics/Paint;->getTextSize()F

    .line 92
    .line 93
    .line 94
    move-result v1

    .line 95
    cmpg-float v1, v1, v0

    .line 96
    .line 97
    if-eqz v1, :cond_3

    .line 98
    .line 99
    invoke-virtual {p0, v2, v0}, Landroid/widget/TextView;->setTextSize(IF)V

    .line 100
    .line 101
    .line 102
    return-void

    .line 103
    :cond_1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->bodySizeBeforeHeadingOverridePx:Ljava/lang/Float;

    .line 104
    .line 105
    if-eqz v0, :cond_3

    .line 106
    .line 107
    invoke-virtual {v0}, Ljava/lang/Number;->floatValue()F

    .line 108
    .line 109
    .line 110
    move-result v0

    .line 111
    invoke-virtual {p0, v2, v0}, Landroid/widget/TextView;->setTextSize(IF)V

    .line 112
    .line 113
    .line 114
    const/4 v0, 0x0

    .line 115
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->bodySizeBeforeHeadingOverridePx:Ljava/lang/Float;

    .line 116
    .line 117
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->baseHintColor:Ljava/lang/Integer;

    .line 118
    .line 119
    if-eqz v1, :cond_2

    .line 120
    .line 121
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 122
    .line 123
    .line 124
    move-result v1

    .line 125
    invoke-virtual {p0, v1}, Landroid/widget/TextView;->setHintTextColor(I)V

    .line 126
    .line 127
    .line 128
    :cond_2
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->baseHintColor:Ljava/lang/Integer;

    .line 129
    .line 130
    :cond_3
    return-void
.end method

.method private final syncEmptyListAnchor(ZLjava/lang/Integer;)Z
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->editSession:Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->getShouldSuppressAnchorSync()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    if-nez v0, :cond_1

    .line 14
    .line 15
    :cond_0
    const/4 p0, 0x0

    .line 16
    return p0

    .line 17
    :cond_1
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->editSession:Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 18
    .line 19
    sget-object v2, Lcom/swmansion/enriched/markdown/input/editing/EditPhase;->ManagingAnchors:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 20
    .line 21
    new-instance v3, Lfn0;

    .line 22
    .line 23
    invoke-direct {v3, p2, p0, v0, p1}, Lfn0;-><init>(Ljava/lang/Integer;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Landroid/text/Editable;Z)V

    .line 24
    .line 25
    .line 26
    invoke-virtual {v1, v2, v3}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->scoped(Lcom/swmansion/enriched/markdown/input/editing/EditPhase;Lsy0;)Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    check-cast p0, Ljava/lang/Boolean;

    .line 31
    .line 32
    invoke-virtual {p0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 33
    .line 34
    .line 35
    move-result p0

    .line 36
    return p0
.end method

.method public static synthetic syncEmptyListAnchor$default(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;ZLjava/lang/Integer;ILjava/lang/Object;)Z
    .locals 0

    .line 1
    and-int/lit8 p4, p3, 0x1

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    const/4 p1, 0x1

    .line 6
    :cond_0
    and-int/lit8 p3, p3, 0x2

    .line 7
    .line 8
    if-eqz p3, :cond_1

    .line 9
    .line 10
    const/4 p2, 0x0

    .line 11
    :cond_1
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->syncEmptyListAnchor(ZLjava/lang/Integer;)Z

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    return p0
.end method

.method private static final syncEmptyListAnchor$lambda$0(Ljava/lang/Integer;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Landroid/text/Editable;Z)Z
    .locals 8

    .line 1
    const/4 v0, 0x0

    .line 2
    const/4 v1, 0x1

    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    invoke-direct {p1, p2, p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->insertEmptyListAnchor(Landroid/text/Editable;I)Z

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    if-eqz p0, :cond_0

    .line 14
    .line 15
    move p0, v1

    .line 16
    goto :goto_0

    .line 17
    :cond_0
    move p0, v0

    .line 18
    :goto_0
    iget v2, p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->zwspAnchorCount:I

    .line 19
    .line 20
    if-lez v2, :cond_4

    .line 21
    .line 22
    new-instance v2, Lnc2;

    .line 23
    .line 24
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 25
    .line 26
    .line 27
    invoke-interface {p2}, Ljava/lang/CharSequence;->length()I

    .line 28
    .line 29
    .line 30
    move-result v3

    .line 31
    sub-int/2addr v3, v1

    .line 32
    iput v3, v2, Lnc2;->W:I

    .line 33
    .line 34
    move v3, v0

    .line 35
    :goto_1
    iget v4, v2, Lnc2;->W:I

    .line 36
    .line 37
    if-ltz v4, :cond_3

    .line 38
    .line 39
    invoke-interface {p2, v4}, Ljava/lang/CharSequence;->charAt(I)C

    .line 40
    .line 41
    .line 42
    move-result v4

    .line 43
    const/16 v5, 0x200b

    .line 44
    .line 45
    if-ne v4, v5, :cond_2

    .line 46
    .line 47
    iget-object v4, p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockCoordinator:Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;

    .line 48
    .line 49
    iget v6, v2, Lnc2;->W:I

    .line 50
    .line 51
    invoke-virtual {v4, p2, v6}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->lineStartOf(Ljava/lang/CharSequence;I)I

    .line 52
    .line 53
    .line 54
    move-result v4

    .line 55
    iget-object v6, p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockCoordinator:Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;

    .line 56
    .line 57
    iget v7, v2, Lnc2;->W:I

    .line 58
    .line 59
    invoke-virtual {v6, p2, v7}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->lineEndOf(Ljava/lang/CharSequence;I)I

    .line 60
    .line 61
    .line 62
    move-result v6

    .line 63
    sub-int/2addr v6, v4

    .line 64
    if-ne v6, v1, :cond_1

    .line 65
    .line 66
    invoke-interface {p2, v4}, Ljava/lang/CharSequence;->charAt(I)C

    .line 67
    .line 68
    .line 69
    move-result v6

    .line 70
    if-ne v6, v5, :cond_1

    .line 71
    .line 72
    iget-object v5, p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockCoordinator:Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;

    .line 73
    .line 74
    invoke-virtual {v5, v4}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->listBlockAtLineStart(I)Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 75
    .line 76
    .line 77
    move-result-object v4

    .line 78
    if-eqz v4, :cond_1

    .line 79
    .line 80
    add-int/lit8 v3, v3, 0x1

    .line 81
    .line 82
    goto :goto_2

    .line 83
    :cond_1
    new-instance p0, Lr2;

    .line 84
    .line 85
    const/4 v4, 0x5

    .line 86
    invoke-direct {p0, p2, v2, v4}, Lr2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 87
    .line 88
    .line 89
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->runAsATransaction(Lsy0;)V

    .line 90
    .line 91
    .line 92
    iget-object p0, p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 93
    .line 94
    iget v4, v2, Lnc2;->W:I

    .line 95
    .line 96
    invoke-virtual {p0, v4, v1, v0}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->adjustForEdit(III)V

    .line 97
    .line 98
    .line 99
    iget-object p0, p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 100
    .line 101
    iget v4, v2, Lnc2;->W:I

    .line 102
    .line 103
    invoke-virtual {p0, v4, v1, v0}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->adjustForEdit(III)V

    .line 104
    .line 105
    .line 106
    move p0, v1

    .line 107
    :cond_2
    :goto_2
    iget v4, v2, Lnc2;->W:I

    .line 108
    .line 109
    add-int/lit8 v4, v4, -0x1

    .line 110
    .line 111
    iput v4, v2, Lnc2;->W:I

    .line 112
    .line 113
    goto :goto_1

    .line 114
    :cond_3
    iput v3, p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->zwspAnchorCount:I

    .line 115
    .line 116
    :cond_4
    invoke-virtual {p1}, Landroid/widget/TextView;->getSelectionStart()I

    .line 117
    .line 118
    .line 119
    move-result v2

    .line 120
    invoke-virtual {p1}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 121
    .line 122
    .line 123
    move-result v3

    .line 124
    if-ne v2, v3, :cond_5

    .line 125
    .line 126
    iget-object v2, p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockCoordinator:Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;

    .line 127
    .line 128
    invoke-virtual {p1}, Landroid/widget/TextView;->getSelectionStart()I

    .line 129
    .line 130
    .line 131
    move-result v3

    .line 132
    invoke-virtual {v2, p2, v3}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->lineStartOf(Ljava/lang/CharSequence;I)I

    .line 133
    .line 134
    .line 135
    move-result v2

    .line 136
    invoke-direct {p1, p2, v2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->insertEmptyListAnchor(Landroid/text/Editable;I)Z

    .line 137
    .line 138
    .line 139
    move-result v3

    .line 140
    if-eqz v3, :cond_5

    .line 141
    .line 142
    add-int/2addr v2, v1

    .line 143
    invoke-virtual {p1, v2}, Landroid/widget/EditText;->setSelection(I)V

    .line 144
    .line 145
    .line 146
    move p0, v1

    .line 147
    :cond_5
    if-eqz p0, :cond_7

    .line 148
    .line 149
    iget-object v2, p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 150
    .line 151
    invoke-virtual {v2, p2}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->normalizeToLineBounds(Ljava/lang/CharSequence;)V

    .line 152
    .line 153
    .line 154
    if-eqz p3, :cond_6

    .line 155
    .line 156
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->applyFormatting()V

    .line 157
    .line 158
    .line 159
    :cond_6
    invoke-virtual {p2}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 160
    .line 161
    .line 162
    move-result-object p2

    .line 163
    iput-object p2, p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->lastProcessedText:Ljava/lang/String;

    .line 164
    .line 165
    iget-boolean p2, p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->emitMarkdown:Z

    .line 166
    .line 167
    if-eqz p2, :cond_7

    .line 168
    .line 169
    iget-object p2, p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->eventEmitter:Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 170
    .line 171
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitChangeMarkdown()V

    .line 172
    .line 173
    .line 174
    :cond_7
    const/4 p2, 0x0

    .line 175
    invoke-static {p1, v0, v1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->syncHintVisibility$default(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;ZILjava/lang/Object;)V

    .line 176
    .line 177
    .line 178
    return p0
.end method

.method private static final syncEmptyListAnchor$lambda$0$0(Landroid/text/Editable;Lnc2;)Ln13;
    .locals 1

    .line 1
    iget p1, p1, Lnc2;->W:I

    .line 2
    .line 3
    add-int/lit8 v0, p1, 0x1

    .line 4
    .line 5
    invoke-interface {p0, p1, v0}, Landroid/text/Editable;->delete(II)Landroid/text/Editable;

    .line 6
    .line 7
    .line 8
    sget-object p0, Ln13;->a:Ln13;

    .line 9
    .line 10
    return-object p0
.end method

.method private final syncHintVisibility(Z)V
    .locals 5

    .line 1
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const/4 v1, 0x0

    .line 6
    if-eqz v0, :cond_1

    .line 7
    .line 8
    move v2, v1

    .line 9
    :goto_0
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 10
    .line 11
    .line 12
    move-result v3

    .line 13
    if-ge v2, v3, :cond_1

    .line 14
    .line 15
    invoke-interface {v0, v2}, Ljava/lang/CharSequence;->charAt(I)C

    .line 16
    .line 17
    .line 18
    move-result v3

    .line 19
    const/16 v4, 0x200b

    .line 20
    .line 21
    if-eq v3, v4, :cond_0

    .line 22
    .line 23
    const/4 v1, 0x1

    .line 24
    goto :goto_1

    .line 25
    :cond_0
    add-int/lit8 v2, v2, 0x1

    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_1
    :goto_1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 29
    .line 30
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->getAllRanges()Ljava/util/List;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 35
    .line 36
    .line 37
    move-result v0

    .line 38
    if-nez v1, :cond_2

    .line 39
    .line 40
    if-eqz v0, :cond_2

    .line 41
    .line 42
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->styledHint:Ljava/lang/CharSequence;

    .line 43
    .line 44
    goto :goto_2

    .line 45
    :cond_2
    const-string v0, ""

    .line 46
    .line 47
    :goto_2
    if-nez p1, :cond_5

    .line 48
    .line 49
    invoke-virtual {p0}, Landroid/widget/TextView;->getHint()Ljava/lang/CharSequence;

    .line 50
    .line 51
    .line 52
    move-result-object p1

    .line 53
    const/4 v1, 0x0

    .line 54
    if-eqz p1, :cond_3

    .line 55
    .line 56
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object p1

    .line 60
    goto :goto_3

    .line 61
    :cond_3
    move-object p1, v1

    .line 62
    :goto_3
    if-eqz v0, :cond_4

    .line 63
    .line 64
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object v1

    .line 68
    :cond_4
    invoke-static {p1, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 69
    .line 70
    .line 71
    move-result p1

    .line 72
    if-eqz p1, :cond_5

    .line 73
    .line 74
    return-void

    .line 75
    :cond_5
    invoke-virtual {p0, v0}, Landroid/widget/TextView;->setHint(Ljava/lang/CharSequence;)V

    .line 76
    .line 77
    .line 78
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->layoutManager:Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;

    .line 79
    .line 80
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;->invalidateLayout()V

    .line 81
    .line 82
    .line 83
    return-void
.end method

.method public static synthetic syncHintVisibility$default(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;ZILjava/lang/Object;)V
    .locals 0

    .line 1
    and-int/lit8 p2, p2, 0x1

    .line 2
    .line 3
    if-eqz p2, :cond_0

    .line 4
    .line 5
    const/4 p1, 0x0

    .line 6
    :cond_0
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->syncHintVisibility(Z)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method private final toggleBlockType(Lcom/swmansion/enriched/markdown/input/model/BlockType;I)V
    .locals 6

    .line 1
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 2
    .line 3
    .line 4
    move-result-object v1

    .line 5
    if-nez v1, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    const/4 v2, 0x0

    .line 13
    invoke-interface {v1}, Ljava/lang/CharSequence;->length()I

    .line 14
    .line 15
    .line 16
    move-result v3

    .line 17
    invoke-static {v0, v2, v3}, Lhw3;->c(III)I

    .line 18
    .line 19
    .line 20
    move-result v4

    .line 21
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 22
    .line 23
    .line 24
    move-result v0

    .line 25
    invoke-interface {v1}, Ljava/lang/CharSequence;->length()I

    .line 26
    .line 27
    .line 28
    move-result v2

    .line 29
    invoke-static {v0, v4, v2}, Lhw3;->c(III)I

    .line 30
    .line 31
    .line 32
    move-result v5

    .line 33
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockCoordinator:Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;

    .line 34
    .line 35
    move-object v2, p1

    .line 36
    move v3, p2

    .line 37
    invoke-virtual/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->toggleBlock(Landroid/text/Editable;Lcom/swmansion/enriched/markdown/input/model/BlockType;III)Z

    .line 38
    .line 39
    .line 40
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->syncCursorSizeWithBlock()V

    .line 41
    .line 42
    .line 43
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->applyFormattingAndEmit()V

    .line 44
    .line 45
    .line 46
    return-void
.end method

.method private final toggleListType(Lcom/swmansion/enriched/markdown/input/model/BlockType;)V
    .locals 6

    .line 1
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 2
    .line 3
    .line 4
    move-result-object v1

    .line 5
    if-nez v1, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockCoordinator:Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;

    .line 9
    .line 10
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 11
    .line 12
    .line 13
    move-result v3

    .line 14
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 15
    .line 16
    .line 17
    move-result v4

    .line 18
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 19
    .line 20
    .line 21
    move-result v5

    .line 22
    move-object v2, p1

    .line 23
    invoke-virtual/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->toggleList(Landroid/text/Editable;Lcom/swmansion/enriched/markdown/input/model/BlockType;III)Z

    .line 24
    .line 25
    .line 26
    const/4 p1, 0x0

    .line 27
    const/4 v0, 0x2

    .line 28
    const/4 v1, 0x0

    .line 29
    invoke-static {p0, p1, v1, v0, v1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->syncEmptyListAnchor$default(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;ZLjava/lang/Integer;ILjava/lang/Object;)Z

    .line 30
    .line 31
    .line 32
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->applyFormattingAndEmit()V

    .line 33
    .line 34
    .line 35
    return-void
.end method

.method private final updateMinimumFontMetrics()V
    .locals 4

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v1, 0x23

    .line 4
    .line 5
    if-lt v0, v1, :cond_2

    .line 6
    .line 7
    new-instance v0, Landroid/text/TextPaint;

    .line 8
    .line 9
    invoke-virtual {p0}, Landroid/widget/TextView;->getPaint()Landroid/text/TextPaint;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    invoke-direct {v0, v1}, Landroid/text/TextPaint;-><init>(Landroid/graphics/Paint;)V

    .line 14
    .line 15
    .line 16
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->bodySizeBeforeHeadingOverridePx:Ljava/lang/Float;

    .line 17
    .line 18
    if-eqz v1, :cond_0

    .line 19
    .line 20
    invoke-virtual {v1}, Ljava/lang/Number;->floatValue()F

    .line 21
    .line 22
    .line 23
    move-result v1

    .line 24
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 25
    .line 26
    .line 27
    :cond_0
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->textAttributes:Lcom/facebook/react/views/text/TextAttributes;

    .line 28
    .line 29
    invoke-static {v0, v1}, Lcom/swmansion/enriched/markdown/input/spans/InputLineHeightSpanKt;->bodyLineMinimumFontMetrics(Landroid/graphics/Paint;Lcom/facebook/react/views/text/TextAttributes;)Landroid/graphics/Paint$FontMetrics;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    invoke-static {p0}, Lb7;->a(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)Landroid/graphics/Paint$FontMetrics;

    .line 34
    .line 35
    .line 36
    move-result-object v1

    .line 37
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    move-result v2

    .line 41
    if-nez v2, :cond_2

    .line 42
    .line 43
    if-eqz v0, :cond_1

    .line 44
    .line 45
    if-eqz v1, :cond_1

    .line 46
    .line 47
    iget v2, v0, Landroid/graphics/Paint$FontMetrics;->top:F

    .line 48
    .line 49
    iget v3, v1, Landroid/graphics/Paint$FontMetrics;->top:F

    .line 50
    .line 51
    cmpg-float v2, v2, v3

    .line 52
    .line 53
    if-nez v2, :cond_1

    .line 54
    .line 55
    iget v2, v0, Landroid/graphics/Paint$FontMetrics;->ascent:F

    .line 56
    .line 57
    iget v3, v1, Landroid/graphics/Paint$FontMetrics;->ascent:F

    .line 58
    .line 59
    cmpg-float v2, v2, v3

    .line 60
    .line 61
    if-nez v2, :cond_1

    .line 62
    .line 63
    iget v2, v0, Landroid/graphics/Paint$FontMetrics;->descent:F

    .line 64
    .line 65
    iget v3, v1, Landroid/graphics/Paint$FontMetrics;->descent:F

    .line 66
    .line 67
    cmpg-float v2, v2, v3

    .line 68
    .line 69
    if-nez v2, :cond_1

    .line 70
    .line 71
    iget v2, v0, Landroid/graphics/Paint$FontMetrics;->bottom:F

    .line 72
    .line 73
    iget v1, v1, Landroid/graphics/Paint$FontMetrics;->bottom:F

    .line 74
    .line 75
    cmpg-float v1, v2, v1

    .line 76
    .line 77
    if-eqz v1, :cond_2

    .line 78
    .line 79
    :cond_1
    invoke-static {p0, v0}, Lb7;->o(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Landroid/graphics/Paint$FontMetrics;)V

    .line 80
    .line 81
    .line 82
    invoke-virtual {p0}, Landroid/widget/TextView;->getBreakStrategy()I

    .line 83
    .line 84
    .line 85
    move-result v0

    .line 86
    invoke-virtual {p0, v0}, Landroid/widget/TextView;->setBreakStrategy(I)V

    .line 87
    .line 88
    .line 89
    :cond_2
    return-void
.end method

.method private final updateStyledHint(Z)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->textAttributes:Lcom/facebook/react/views/text/TextAttributes;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/facebook/react/views/text/TextAttributes;->getEffectiveLineHeight()F

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez p1, :cond_0

    .line 8
    .line 9
    iget p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->styledHintLineHeight:F

    .line 10
    .line 11
    invoke-static {v0, p1}, Ljava/lang/Float;->compare(FF)I

    .line 12
    .line 13
    .line 14
    move-result p1

    .line 15
    if-nez p1, :cond_0

    .line 16
    .line 17
    return-void

    .line 18
    :cond_0
    iput v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->styledHintLineHeight:F

    .line 19
    .line 20
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->userHint:Ljava/lang/CharSequence;

    .line 21
    .line 22
    if-eqz p1, :cond_1

    .line 23
    .line 24
    new-instance v0, Landroid/text/SpannableString;

    .line 25
    .line 26
    invoke-direct {v0, p1}, Landroid/text/SpannableString;-><init>(Ljava/lang/CharSequence;)V

    .line 27
    .line 28
    .line 29
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->textAttributes:Lcom/facebook/react/views/text/TextAttributes;

    .line 30
    .line 31
    invoke-static {v0, p1}, Lcom/swmansion/enriched/markdown/input/spans/InputLineHeightSpanKt;->applyBodyLineHeightSpan(Landroid/text/Spannable;Lcom/facebook/react/views/text/TextAttributes;)V

    .line 32
    .line 33
    .line 34
    goto :goto_0

    .line 35
    :cond_1
    const/4 v0, 0x0

    .line 36
    :goto_0
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->styledHint:Ljava/lang/CharSequence;

    .line 37
    .line 38
    const/4 p1, 0x1

    .line 39
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->syncHintVisibility(Z)V

    .line 40
    .line 41
    .line 42
    return-void
.end method

.method public static synthetic updateStyledHint$default(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;ZILjava/lang/Object;)V
    .locals 0

    .line 1
    and-int/lit8 p2, p2, 0x1

    .line 2
    .line 3
    if-eqz p2, :cond_0

    .line 4
    .line 5
    const/4 p1, 0x0

    .line 6
    :cond_0
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->updateStyledHint(Z)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method private final updateTypeface()Z
    .locals 5

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->typefaceDirty:Z

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    return v1

    .line 7
    :cond_0
    iput-boolean v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->typefaceDirty:Z

    .line 8
    .line 9
    invoke-virtual {p0}, Landroid/widget/TextView;->getTypeface()Landroid/graphics/Typeface;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->fontWeightValue:I

    .line 14
    .line 15
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->fontFamilyValue:Ljava/lang/String;

    .line 16
    .line 17
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 18
    .line 19
    .line 20
    move-result-object v3

    .line 21
    invoke-virtual {v3}, Landroid/content/Context;->getAssets()Landroid/content/res/AssetManager;

    .line 22
    .line 23
    .line 24
    move-result-object v3

    .line 25
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    const/4 v4, -0x1

    .line 29
    invoke-static {v0, v4, v1, v2, v3}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->applyStyles(Landroid/graphics/Typeface;IILjava/lang/String;Landroid/content/res/AssetManager;)Landroid/graphics/Typeface;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    invoke-virtual {p0, v0}, Landroid/widget/TextView;->setTypeface(Landroid/graphics/Typeface;)V

    .line 34
    .line 35
    .line 36
    invoke-virtual {p0}, Landroid/widget/TextView;->getPaint()Landroid/text/TextPaint;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    invoke-virtual {p0, v0}, Landroid/graphics/Paint;->setTypeface(Landroid/graphics/Typeface;)Landroid/graphics/Typeface;

    .line 41
    .line 42
    .line 43
    const/4 p0, 0x1

    .line 44
    return p0
.end method


# virtual methods
.method public final afterUpdateTransaction()V
    .locals 2

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->updateTypeface()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formattingDirty:Z

    .line 6
    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->applyFormatting()V

    .line 10
    .line 11
    .line 12
    goto :goto_0

    .line 13
    :cond_0
    if-eqz v0, :cond_1

    .line 14
    .line 15
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->layoutManager:Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;

    .line 16
    .line 17
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;->invalidateLayout()V

    .line 18
    .line 19
    .line 20
    :cond_1
    :goto_0
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->autoFocusRequested:Z

    .line 21
    .line 22
    if-eqz v0, :cond_2

    .line 23
    .line 24
    const/4 v0, 0x0

    .line 25
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->autoFocusRequested:Z

    .line 26
    .line 27
    const/4 v0, 0x1

    .line 28
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pendingAutoFocusKeyboard:Z

    .line 29
    .line 30
    new-instance v0, Lm6;

    .line 31
    .line 32
    const/16 v1, 0x1a

    .line 33
    .line 34
    invoke-direct {v0, p0, v1}, Lm6;-><init>(Ljava/lang/Object;B)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {p0, v0}, Landroid/view/View;->post(Ljava/lang/Runnable;)Z

    .line 38
    .line 39
    .line 40
    :cond_2
    return-void
.end method

.method public final allFormattingRangesForSerialization()Ljava/util/List;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/FormattingRange;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->clipboardCoordinator:Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;

    .line 2
    .line 3
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {v0, p0}, Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;->allRangesForSerialization(Landroid/text/Editable;)Ljava/util/List;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method

.method public final applyFormatting()V
    .locals 4

    .line 1
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    const/4 v1, 0x0

    .line 9
    iput-boolean v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formattingDirty:Z

    .line 10
    .line 11
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 12
    .line 13
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->textAttributes:Lcom/facebook/react/views/text/TextAttributes;

    .line 14
    .line 15
    invoke-static {v3}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputViewKt;->copy(Lcom/facebook/react/views/text/TextAttributes;)Lcom/facebook/react/views/text/TextAttributes;

    .line 16
    .line 17
    .line 18
    move-result-object v3

    .line 19
    invoke-virtual {v2, v3}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->setBodyTextAttributes(Lcom/facebook/react/views/text/TextAttributes;)V

    .line 20
    .line 21
    .line 22
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 23
    .line 24
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 25
    .line 26
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->getAllRanges()Ljava/util/List;

    .line 27
    .line 28
    .line 29
    move-result-object v3

    .line 30
    invoke-virtual {v2, v0, v3}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->applyFormatting(Landroid/text/Spannable;Ljava/util/List;)V

    .line 31
    .line 32
    .line 33
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 34
    .line 35
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 36
    .line 37
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;->getAllRanges()Ljava/util/List;

    .line 38
    .line 39
    .line 40
    move-result-object v3

    .line 41
    invoke-virtual {v2, v0, v3}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->applyBlockFormatting(Landroid/text/Spannable;Ljava/util/List;)V

    .line 42
    .line 43
    .line 44
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->textAttributes:Lcom/facebook/react/views/text/TextAttributes;

    .line 45
    .line 46
    invoke-static {v0, v2}, Lcom/swmansion/enriched/markdown/input/spans/InputLineHeightSpanKt;->applyBodyLineHeightSpan(Landroid/text/Spannable;Lcom/facebook/react/views/text/TextAttributes;)V

    .line 47
    .line 48
    .line 49
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->updateMinimumFontMetrics()V

    .line 50
    .line 51
    .line 52
    const/4 v0, 0x1

    .line 53
    const/4 v2, 0x0

    .line 54
    invoke-static {p0, v1, v0, v2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->updateStyledHint$default(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;ZILjava/lang/Object;)V

    .line 55
    .line 56
    .line 57
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->layoutManager:Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;

    .line 58
    .line 59
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;->invalidateLayout()V

    .line 60
    .line 61
    .line 62
    return-void
.end method

.method public final applyStyleToRange(Lcom/swmansion/enriched/markdown/input/model/StyleType;II)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    if-ge p2, p3, :cond_0

    .line 5
    .line 6
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 7
    .line 8
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->getHandlers()Ljava/util/Map;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    invoke-interface {v0, p1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    check-cast v0, Lcom/swmansion/enriched/markdown/input/styles/StyleHandler;

    .line 17
    .line 18
    if-nez v0, :cond_1

    .line 19
    .line 20
    :cond_0
    return-void

    .line 21
    :cond_1
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 22
    .line 23
    invoke-interface {v0}, Lcom/swmansion/enriched/markdown/input/styles/StyleHandler;->getMergingConfig()Lcom/swmansion/enriched/markdown/input/styles/StyleMergingConfig;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/styles/StyleMergingConfig;->getConflictingStyles()Ljava/util/Set;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    invoke-virtual {v1, p1, p2, p3, v0}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->toggleStyle(Lcom/swmansion/enriched/markdown/input/model/StyleType;IILjava/util/Set;)Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore$ToggleResult;

    .line 32
    .line 33
    .line 34
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->applyFormattingAndEmit()V

    .line 35
    .line 36
    .line 37
    return-void
.end method

.method public final attachTextWatcher(Landroid/text/Editable;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->textWatcher:Lcom/swmansion/enriched/markdown/input/editing/MarkdownTextWatcher;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-interface {p1, v0}, Landroid/text/Spannable;->removeSpan(Ljava/lang/Object;)V

    .line 9
    .line 10
    .line 11
    :cond_0
    new-instance p1, Lcom/swmansion/enriched/markdown/input/editing/MarkdownTextWatcher;

    .line 12
    .line 13
    invoke-direct {p1, p0}, Lcom/swmansion/enriched/markdown/input/editing/MarkdownTextWatcher;-><init>(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->textWatcher:Lcom/swmansion/enriched/markdown/input/editing/MarkdownTextWatcher;

    .line 17
    .line 18
    invoke-virtual {p0, p1}, Landroid/widget/TextView;->addTextChangedListener(Landroid/text/TextWatcher;)V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method public canScrollHorizontally(I)Z
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->scrollEnabled:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-super {p0, p1}, Landroid/view/View;->canScrollHorizontally(I)Z

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    const/4 p0, 0x1

    .line 12
    return p0

    .line 13
    :cond_0
    const/4 p0, 0x0

    .line 14
    return p0
.end method

.method public canScrollVertically(I)Z
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->scrollEnabled:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-super {p0, p1}, Landroid/view/View;->canScrollVertically(I)Z

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    const/4 p0, 0x1

    .line 12
    return p0

    .line 13
    :cond_0
    const/4 p0, 0x0

    .line 14
    return p0
.end method

.method public clearFocus()V
    .locals 2

    .line 1
    invoke-super {p0}, Landroid/view/View;->clearFocus()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->inputMethodManager:Landroid/view/inputmethod/InputMethodManager;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-virtual {p0}, Landroid/view/View;->getWindowToken()Landroid/os/IBinder;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    const/4 v1, 0x0

    .line 13
    invoke-virtual {v0, p0, v1}, Landroid/view/inputmethod/InputMethodManager;->hideSoftInputFromWindow(Landroid/os/IBinder;I)Z

    .line 14
    .line 15
    .line 16
    :cond_0
    return-void
.end method

.method public final copyToClipboard()V
    .locals 3

    .line 1
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_1

    .line 6
    .line 7
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    if-eqz v1, :cond_1

    .line 12
    .line 13
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    const-string v2, "clipboard"

    .line 18
    .line 19
    invoke-virtual {v1, v2}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object v1

    .line 23
    instance-of v2, v1, Landroid/content/ClipboardManager;

    .line 24
    .line 25
    if-eqz v2, :cond_0

    .line 26
    .line 27
    check-cast v1, Landroid/content/ClipboardManager;

    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_0
    const/4 v1, 0x0

    .line 31
    :goto_0
    if-eqz v1, :cond_1

    .line 32
    .line 33
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->clipboardCoordinator:Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;

    .line 34
    .line 35
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object v2

    .line 39
    invoke-virtual {p0, v2, v0}, Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;->serializeFullDocument(Ljava/lang/String;Landroid/text/Editable;)Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    sget-object v2, Lcom/swmansion/enriched/markdown/input/MarkdownClipboard;->INSTANCE:Lcom/swmansion/enriched/markdown/input/MarkdownClipboard;

    .line 44
    .line 45
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object v0

    .line 49
    invoke-virtual {v2, p0, v0}, Lcom/swmansion/enriched/markdown/input/MarkdownClipboard;->newMarkdownClip(Ljava/lang/String;Ljava/lang/String;)Landroid/content/ClipData;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    invoke-virtual {v1, p0}, Landroid/content/ClipboardManager;->setPrimaryClip(Landroid/content/ClipData;)V

    .line 54
    .line 55
    .line 56
    :cond_1
    return-void
.end method

.method public final deleteLinkBeforeCursor()Z
    .locals 13

    .line 1
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    const/4 v2, 0x0

    .line 10
    if-ne v0, v1, :cond_3

    .line 11
    .line 12
    if-lez v0, :cond_3

    .line 13
    .line 14
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    if-nez v1, :cond_0

    .line 19
    .line 20
    return v2

    .line 21
    :cond_0
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->linkCoordinator:Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;

    .line 22
    .line 23
    invoke-virtual {v1, v0}, Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;->linkRangeForDeletion(I)Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 24
    .line 25
    .line 26
    move-result-object v10

    .line 27
    if-nez v10, :cond_1

    .line 28
    .line 29
    return v2

    .line 30
    :cond_1
    invoke-virtual {v10}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getStart()I

    .line 31
    .line 32
    .line 33
    move-result v5

    .line 34
    invoke-virtual {v10}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 35
    .line 36
    .line 37
    move-result v6

    .line 38
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 39
    .line 40
    .line 41
    move-result-object v4

    .line 42
    const/4 v0, 0x1

    .line 43
    const/4 v1, 0x0

    .line 44
    if-nez v4, :cond_2

    .line 45
    .line 46
    move-object v8, p0

    .line 47
    goto :goto_0

    .line 48
    :cond_2
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getEditSession()Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 49
    .line 50
    .line 51
    move-result-object v11

    .line 52
    sget-object v12, Lcom/swmansion/enriched/markdown/input/editing/EditPhase;->Processing:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 53
    .line 54
    new-instance v3, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;

    .line 55
    .line 56
    const-string v7, ""

    .line 57
    .line 58
    move-object v9, p0

    .line 59
    move-object v8, p0

    .line 60
    invoke-direct/range {v3 .. v10}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$deleteLinkBeforeCursor$$inlined$replaceTextInRange$1;-><init>(Landroid/text/Editable;IILjava/lang/String;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/swmansion/enriched/markdown/input/model/FormattingRange;)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {v11, v12, v3}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->scoped(Lcom/swmansion/enriched/markdown/input/editing/EditPhase;Lsy0;)Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    invoke-static {v8, v2, v0, v1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$syncHintVisibility$default(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;ZILjava/lang/Object;)V

    .line 67
    .line 68
    .line 69
    invoke-static {v8}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$emitSelectionIfChanged(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 70
    .line 71
    .line 72
    :goto_0
    iget-object p0, v8, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->mentionCoordinator:Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;

    .line 73
    .line 74
    const/4 v3, 0x3

    .line 75
    invoke-static {p0, v2, v1, v3, v1}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->clear$default(Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;ZLjava/lang/String;ILjava/lang/Object;)Ljava/util/List;

    .line 76
    .line 77
    .line 78
    move-result-object p0

    .line 79
    invoke-direct {v8, p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->dispatchMentionEvents(Ljava/util/List;)V

    .line 80
    .line 81
    .line 82
    return v0

    .line 83
    :cond_3
    return v2
.end method

.method public final dismissActiveMention()V
    .locals 3

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->mentionCoordinator:Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    const/4 v1, 0x2

    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-static {p0, v2, v0, v1, v0}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->clear$default(Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;ZLjava/lang/String;ILjava/lang/Object;)Ljava/util/List;

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final getAutoFocusRequested()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->autoFocusRequested:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getBlockCoordinator()Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockCoordinator:Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBlockStore()Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockStore:Lcom/swmansion/enriched/markdown/input/formatting/BlockStore;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getContextMenu()Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->contextMenu:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEditPipeline()Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->editPipeline:Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEditSession()Lcom/swmansion/enriched/markdown/input/editing/EditSession;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->editSession:Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEmitMarkdown()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->emitMarkdown:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getEventEmitter()Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->eventEmitter:Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getFormatter()Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getFormattingStore()Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLayoutManager()Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->layoutManager:Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMarkdownShortcuts()Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->markdownShortcuts:Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPendingStyleRemovals()Ljava/util/Set;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Set<",
            "Lcom/swmansion/enriched/markdown/input/model/StyleType;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pendingStyleRemovals:Ljava/util/Set;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPendingStyles()Ljava/util/Set;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Set<",
            "Lcom/swmansion/enriched/markdown/input/model/StyleType;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pendingStyles:Ljava/util/Set;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getScrollEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->scrollEnabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getStateWrapper()Lcom/facebook/react/uimanager/StateWrapper;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->stateWrapper:Lcom/facebook/react/uimanager/StateWrapper;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTextAttributes$com_dsh_mobile_react_native_enriched_markdown_release()Lcom/facebook/react/views/text/TextAttributes;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->textAttributes:Lcom/facebook/react/views/text/TextAttributes;

    .line 2
    .line 3
    return-object p0
.end method

.method public final headingLevelAtCursor()I
    .locals 2

    .line 1
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x0

    .line 8
    return p0

    .line 9
    :cond_0
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockCoordinator:Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;

    .line 10
    .line 11
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    invoke-virtual {v1, v0, p0}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->headingLevelAtPosition(Ljava/lang/CharSequence;I)I

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    return p0
.end method

.method public final indentList()V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->changeListDepthBy(I)V

    .line 3
    .line 4
    .line 5
    return-void
.end method

.method public final insertLinkAtCursor(Ljava/lang/String;Ljava/lang/String;)V
    .locals 12

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 8
    .line 9
    .line 10
    move-result v2

    .line 11
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 12
    .line 13
    .line 14
    move-result v3

    .line 15
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    add-int v9, v0, v2

    .line 20
    .line 21
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    if-nez v1, :cond_0

    .line 26
    .line 27
    return-void

    .line 28
    :cond_0
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getEditSession()Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 29
    .line 30
    .line 31
    move-result-object v10

    .line 32
    sget-object v11, Lcom/swmansion/enriched/markdown/input/editing/EditPhase;->Processing:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 33
    .line 34
    new-instance v0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertLinkAtCursor$$inlined$replaceTextInRange$1;

    .line 35
    .line 36
    move-object v6, p0

    .line 37
    move v8, v2

    .line 38
    move-object v5, p0

    .line 39
    move-object v4, p1

    .line 40
    move-object v7, p2

    .line 41
    invoke-direct/range {v0 .. v9}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertLinkAtCursor$$inlined$replaceTextInRange$1;-><init>(Landroid/text/Editable;IILjava/lang/String;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;II)V

    .line 42
    .line 43
    .line 44
    invoke-virtual {v10, v11, v0}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->scoped(Lcom/swmansion/enriched/markdown/input/editing/EditPhase;Lsy0;)Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    const/4 p0, 0x1

    .line 48
    const/4 p1, 0x0

    .line 49
    const/4 p2, 0x0

    .line 50
    invoke-static {v5, p2, p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$syncHintVisibility$default(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;ZILjava/lang/Object;)V

    .line 51
    .line 52
    .line 53
    invoke-static {v5}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$emitSelectionIfChanged(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 54
    .line 55
    .line 56
    return-void
.end method

.method public final insertMention(Ljava/lang/String;Ljava/lang/String;)V
    .locals 13

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-eqz v0, :cond_1

    .line 12
    .line 13
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->mentionCoordinator:Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;

    .line 14
    .line 15
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->getCurrentIndicator()Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v11

    .line 19
    if-eqz v11, :cond_1

    .line 20
    .line 21
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->mentionCoordinator:Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;

    .line 22
    .line 23
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->getCurrentStart()I

    .line 24
    .line 25
    .line 26
    move-result v3

    .line 27
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->mentionCoordinator:Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;

    .line 28
    .line 29
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->getCurrentEnd()I

    .line 30
    .line 31
    .line 32
    move-result v4

    .line 33
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    if-eqz v0, :cond_1

    .line 38
    .line 39
    if-ltz v3, :cond_1

    .line 40
    .line 41
    if-lt v4, v3, :cond_1

    .line 42
    .line 43
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 44
    .line 45
    .line 46
    move-result v1

    .line 47
    if-gt v4, v1, :cond_1

    .line 48
    .line 49
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 50
    .line 51
    .line 52
    move-result v1

    .line 53
    if-ge v4, v1, :cond_0

    .line 54
    .line 55
    invoke-interface {v0, v4}, Ljava/lang/CharSequence;->charAt(I)C

    .line 56
    .line 57
    .line 58
    move-result v0

    .line 59
    invoke-static {v0}, Lcy3;->c(C)Z

    .line 60
    .line 61
    .line 62
    move-result v0

    .line 63
    if-eqz v0, :cond_0

    .line 64
    .line 65
    move-object v5, p1

    .line 66
    goto :goto_0

    .line 67
    :cond_0
    const-string v0, " "

    .line 68
    .line 69
    invoke-virtual {p1, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 70
    .line 71
    .line 72
    move-result-object v0

    .line 73
    move-object v5, v0

    .line 74
    :goto_0
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 75
    .line 76
    .line 77
    move-result p1

    .line 78
    add-int v10, p1, v3

    .line 79
    .line 80
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 81
    .line 82
    .line 83
    move-result-object v2

    .line 84
    if-eqz v2, :cond_1

    .line 85
    .line 86
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getEditSession()Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 87
    .line 88
    .line 89
    move-result-object p1

    .line 90
    sget-object v0, Lcom/swmansion/enriched/markdown/input/editing/EditPhase;->Processing:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 91
    .line 92
    new-instance v1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;

    .line 93
    .line 94
    move-object v7, p0

    .line 95
    move v9, v3

    .line 96
    move-object v12, v5

    .line 97
    move-object v6, p0

    .line 98
    move-object v8, p2

    .line 99
    invoke-direct/range {v1 .. v12}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$insertMention$$inlined$replaceTextInRange$1;-><init>(Landroid/text/Editable;IILjava/lang/String;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;IILjava/lang/String;Ljava/lang/String;)V

    .line 100
    .line 101
    .line 102
    invoke-virtual {p1, v0, v1}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->scoped(Lcom/swmansion/enriched/markdown/input/editing/EditPhase;Lsy0;)Ljava/lang/Object;

    .line 103
    .line 104
    .line 105
    const/4 p0, 0x1

    .line 106
    const/4 p1, 0x0

    .line 107
    const/4 p2, 0x0

    .line 108
    invoke-static {v6, p2, p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$syncHintVisibility$default(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;ZILjava/lang/Object;)V

    .line 109
    .line 110
    .line 111
    invoke-static {v6}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$emitSelectionIfChanged(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 112
    .line 113
    .line 114
    :cond_1
    return-void
.end method

.method public final insertTextAtCursor(Ljava/lang/String;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-nez v0, :cond_0

    .line 9
    .line 10
    return-void

    .line 11
    :cond_0
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pasteMarkdown(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public isLayoutRequested()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final linkForSelection(II)Lcom/swmansion/enriched/markdown/input/model/FormattingRange;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->linkCoordinator:Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;->linkForSelection(II)Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final listStateAtCursor(Lcom/swmansion/enriched/markdown/input/model/BlockType;)Li12;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/swmansion/enriched/markdown/input/model/BlockType;",
            ")",
            "Li12;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    if-nez v0, :cond_0

    .line 9
    .line 10
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 11
    .line 12
    const/4 p1, 0x0

    .line 13
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 14
    .line 15
    .line 16
    move-result-object p1

    .line 17
    new-instance v0, Li12;

    .line 18
    .line 19
    invoke-direct {v0, p0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 20
    .line 21
    .line 22
    return-object v0

    .line 23
    :cond_0
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->blockCoordinator:Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;

    .line 24
    .line 25
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 26
    .line 27
    .line 28
    move-result p0

    .line 29
    invoke-virtual {v1, v0, p0, p1}, Lcom/swmansion/enriched/markdown/input/editing/BlockEditCoordinator;->listStateAtPosition(Ljava/lang/CharSequence;ILcom/swmansion/enriched/markdown/input/model/BlockType;)Li12;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    return-object p0
.end method

.method public final markdownForSelectedRange()Ljava/lang/String;
    .locals 4

    .line 1
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->clipboardCoordinator:Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;

    .line 14
    .line 15
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 16
    .line 17
    .line 18
    move-result v2

    .line 19
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 20
    .line 21
    .line 22
    move-result v3

    .line 23
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    invoke-virtual {v1, v0, v2, v3, p0}, Lcom/swmansion/enriched/markdown/input/editing/ClipboardCoordinator;->serializeSelectedRange(Ljava/lang/String;IILandroid/text/Editable;)Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    return-object p0

    .line 32
    :cond_0
    const/4 p0, 0x0

    .line 33
    return-object p0
.end method

.method public final onAfterTextChanged(III)V
    .locals 8

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->editSession:Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->getPhase()Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    sget-object v1, Lcom/swmansion/enriched/markdown/input/editing/EditPhase;->Idle:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 8
    .line 9
    if-ne v0, v1, :cond_1

    .line 10
    .line 11
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    if-eqz v0, :cond_0

    .line 16
    .line 17
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    if-eqz v0, :cond_0

    .line 22
    .line 23
    :goto_0
    move-object v5, v0

    .line 24
    goto :goto_1

    .line 25
    :cond_0
    const-string v0, ""

    .line 26
    .line 27
    goto :goto_0

    .line 28
    :goto_1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->lastProcessedText:Ljava/lang/String;

    .line 29
    .line 30
    invoke-virtual {v5, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    if-eqz v0, :cond_2

    .line 35
    .line 36
    :cond_1
    return-void

    .line 37
    :cond_2
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->editSession:Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 38
    .line 39
    sget-object v7, Lcom/swmansion/enriched/markdown/input/editing/EditPhase;->Processing:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 40
    .line 41
    new-instance v1, Lcn0;

    .line 42
    .line 43
    move-object v6, p0

    .line 44
    move v2, p1

    .line 45
    move v3, p2

    .line 46
    move v4, p3

    .line 47
    invoke-direct/range {v1 .. v6}, Lcn0;-><init>(IIILjava/lang/String;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 48
    .line 49
    .line 50
    invoke-virtual {v0, v7, v1}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->scoped(Lcom/swmansion/enriched/markdown/input/editing/EditPhase;Lsy0;)Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    invoke-direct {v6}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->emitSelectionIfChanged()V

    .line 54
    .line 55
    .line 56
    return-void
.end method

.method public onAttachedToWindow()V
    .locals 2

    .line 1
    invoke-super {p0}, Landroid/view/View;->onAttachedToWindow()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lia;

    .line 5
    .line 6
    const/16 v1, 0xe

    .line 7
    .line 8
    invoke-direct {v0, p0, v1}, Lia;-><init>(Ljava/lang/Object;B)V

    .line 9
    .line 10
    .line 11
    invoke-virtual {p0, v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->runAsATransaction(Lsy0;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public final onBeforeTextChanged()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->editSession:Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->getPhase()Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    sget-object v1, Lcom/swmansion/enriched/markdown/input/editing/EditPhase;->Idle:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 8
    .line 9
    if-eq v0, v1, :cond_0

    .line 10
    .line 11
    return-void

    .line 12
    :cond_0
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->editSession:Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 13
    .line 14
    const/4 v1, 0x1

    .line 15
    invoke-virtual {v0, v1}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->setTextChanging(Z)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iput v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->preEditSelectionStart:I

    .line 23
    .line 24
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iput v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->preEditSelectionEnd:I

    .line 29
    .line 30
    return-void
.end method

.method public onCreateInputConnection(Landroid/view/inputmethod/EditorInfo;)Landroid/view/inputmethod/InputConnection;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-super {p0, p1}, Lo8;->onCreateInputConnection(Landroid/view/inputmethod/EditorInfo;)Landroid/view/inputmethod/InputConnection;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    if-nez p1, :cond_0

    .line 9
    .line 10
    const/4 p0, 0x0

    .line 11
    return-object p0

    .line 12
    :cond_0
    new-instance v0, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;

    .line 13
    .line 14
    invoke-direct {v0, p1, p0}, Lcom/swmansion/enriched/markdown/input/editing/InputConnectionWrapper;-><init>(Landroid/view/inputmethod/InputConnection;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 15
    .line 16
    .line 17
    return-object v0
.end method

.method public onKeyDown(ILandroid/view/KeyEvent;)Z
    .locals 3

    .line 1
    const/16 v0, 0x3d

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    if-ne p1, v0, :cond_4

    .line 5
    .line 6
    if-eqz p2, :cond_0

    .line 7
    .line 8
    invoke-virtual {p2}, Landroid/view/KeyEvent;->hasNoModifiers()Z

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    if-eqz v0, :cond_4

    .line 13
    .line 14
    :cond_0
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->eventEmitter:Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 15
    .line 16
    const-string p2, "Tab"

    .line 17
    .line 18
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitKeyPress(Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 22
    .line 23
    .line 24
    move-result p1

    .line 25
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 26
    .line 27
    .line 28
    move-result p2

    .line 29
    invoke-static {p1, p2}, Ljava/lang/Math;->min(II)I

    .line 30
    .line 31
    .line 32
    move-result p1

    .line 33
    const/4 p2, 0x0

    .line 34
    if-gez p1, :cond_1

    .line 35
    .line 36
    move p1, p2

    .line 37
    :cond_1
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 38
    .line 39
    .line 40
    move-result v0

    .line 41
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 42
    .line 43
    .line 44
    move-result v2

    .line 45
    invoke-static {v0, v2}, Ljava/lang/Math;->max(II)I

    .line 46
    .line 47
    .line 48
    move-result v0

    .line 49
    if-ltz v0, :cond_2

    .line 50
    .line 51
    move p2, v0

    .line 52
    :cond_2
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    if-eqz p0, :cond_3

    .line 57
    .line 58
    const-string v0, "\t"

    .line 59
    .line 60
    invoke-interface {p0, p1, p2, v0}, Landroid/text/Editable;->replace(IILjava/lang/CharSequence;)Landroid/text/Editable;

    .line 61
    .line 62
    .line 63
    :cond_3
    return v1

    .line 64
    :cond_4
    const/16 v0, 0x43

    .line 65
    .line 66
    if-ne p1, v0, :cond_5

    .line 67
    .line 68
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->deleteLinkBeforeCursor()Z

    .line 69
    .line 70
    .line 71
    move-result v0

    .line 72
    if-eqz v0, :cond_5

    .line 73
    .line 74
    return v1

    .line 75
    :cond_5
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->handleListKey(ILandroid/view/KeyEvent;)Z

    .line 76
    .line 77
    .line 78
    move-result v0

    .line 79
    if-eqz v0, :cond_6

    .line 80
    .line 81
    return v1

    .line 82
    :cond_6
    invoke-super {p0, p1, p2}, Landroid/view/View;->onKeyDown(ILandroid/view/KeyEvent;)Z

    .line 83
    .line 84
    .line 85
    move-result p0

    .line 86
    return p0
.end method

.method public onLayout(ZIIII)V
    .locals 0

    .line 1
    invoke-super/range {p0 .. p5}, Landroid/view/View;->onLayout(ZIIII)V

    .line 2
    .line 3
    .line 4
    sget-object p1, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;

    .line 5
    .line 6
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 7
    .line 8
    .line 9
    move-result p2

    .line 10
    sub-int/2addr p5, p3

    .line 11
    invoke-virtual {p0}, Landroid/view/View;->getPaddingTop()I

    .line 12
    .line 13
    .line 14
    move-result p3

    .line 15
    sub-int/2addr p5, p3

    .line 16
    invoke-virtual {p0}, Landroid/view/View;->getPaddingBottom()I

    .line 17
    .line 18
    .line 19
    move-result p0

    .line 20
    sub-int/2addr p5, p0

    .line 21
    int-to-float p0, p5

    .line 22
    invoke-virtual {p1, p2, p0}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->onLaidOut(IF)V

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method public onSelectionChanged(II)V
    .locals 2

    .line 1
    invoke-super {p0, p1, p2}, Landroid/widget/TextView;->onSelectionChanged(II)V

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->isComponentReady:Z

    .line 5
    .line 6
    if-eqz v0, :cond_4

    .line 7
    .line 8
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->editSession:Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 9
    .line 10
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->getShouldSuppressTextWatcher()Z

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-nez v0, :cond_4

    .line 15
    .line 16
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->editSession:Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 17
    .line 18
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->isTextChanging()Z

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    const/4 v1, 0x0

    .line 23
    if-nez v0, :cond_2

    .line 24
    .line 25
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 26
    .line 27
    invoke-virtual {v0, p1, p2}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->selectionAdjustedForAtomicLinks(II)Li12;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    if-eqz v0, :cond_0

    .line 32
    .line 33
    iget-object p1, v0, Li12;->W:Ljava/lang/Object;

    .line 34
    .line 35
    check-cast p1, Ljava/lang/Number;

    .line 36
    .line 37
    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    .line 38
    .line 39
    .line 40
    move-result p1

    .line 41
    iget-object p2, v0, Li12;->X:Ljava/lang/Object;

    .line 42
    .line 43
    check-cast p2, Ljava/lang/Number;

    .line 44
    .line 45
    invoke-virtual {p2}, Ljava/lang/Number;->intValue()I

    .line 46
    .line 47
    .line 48
    move-result p2

    .line 49
    invoke-virtual {p0, p1, p2}, Landroid/widget/EditText;->setSelection(II)V

    .line 50
    .line 51
    .line 52
    return-void

    .line 53
    :cond_0
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->editSession:Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 54
    .line 55
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->getDidTextChangeRecently()Z

    .line 56
    .line 57
    .line 58
    move-result v0

    .line 59
    if-eqz v0, :cond_1

    .line 60
    .line 61
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->editSession:Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 62
    .line 63
    invoke-virtual {p1, v1}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->setDidTextChangeRecently(Z)V

    .line 64
    .line 65
    .line 66
    goto :goto_0

    .line 67
    :cond_1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pendingStyles:Ljava/util/Set;

    .line 68
    .line 69
    invoke-interface {v0}, Ljava/util/Set;->clear()V

    .line 70
    .line 71
    .line 72
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pendingStyleRemovals:Ljava/util/Set;

    .line 73
    .line 74
    invoke-interface {v0}, Ljava/util/Set;->clear()V

    .line 75
    .line 76
    .line 77
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->seedPendingStylesFromSelection(II)V

    .line 78
    .line 79
    .line 80
    :cond_2
    :goto_0
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->editSession:Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 81
    .line 82
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->isTextChanging()Z

    .line 83
    .line 84
    .line 85
    move-result p1

    .line 86
    if-nez p1, :cond_3

    .line 87
    .line 88
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->editSession:Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 89
    .line 90
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->getPhase()Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 91
    .line 92
    .line 93
    move-result-object p1

    .line 94
    sget-object p2, Lcom/swmansion/enriched/markdown/input/editing/EditPhase;->Idle:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 95
    .line 96
    if-ne p1, p2, :cond_3

    .line 97
    .line 98
    const/4 p1, 0x3

    .line 99
    const/4 p2, 0x0

    .line 100
    invoke-static {p0, v1, p2, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->syncEmptyListAnchor$default(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;ZLjava/lang/Integer;ILjava/lang/Object;)Z

    .line 101
    .line 102
    .line 103
    :cond_3
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->emitSelectionIfChanged()V

    .line 104
    .line 105
    .line 106
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->dispatchMentionUpdate()V

    .line 107
    .line 108
    .line 109
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->eventEmitter:Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 110
    .line 111
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitState()V

    .line 112
    .line 113
    .line 114
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->eventEmitter:Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 115
    .line 116
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitCaretRectChangeIfNeeded()V

    .line 117
    .line 118
    .line 119
    :cond_4
    return-void
.end method

.method public onTextContextMenuItem(I)Z
    .locals 4

    .line 1
    const v0, 0x1020022

    .line 2
    .line 3
    .line 4
    if-ne p1, v0, :cond_1

    .line 5
    .line 6
    sget-object v0, Lcom/swmansion/enriched/markdown/input/MarkdownClipboard;->INSTANCE:Lcom/swmansion/enriched/markdown/input/MarkdownClipboard;

    .line 7
    .line 8
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    invoke-virtual {v0, v1}, Lcom/swmansion/enriched/markdown/input/MarkdownClipboard;->markdownFromClipboard(Landroid/content/Context;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    const/4 v1, 0x1

    .line 20
    if-eqz v0, :cond_0

    .line 21
    .line 22
    invoke-virtual {p0, v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pasteMarkdown(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    return v1

    .line 26
    :cond_0
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->plainTextFromClipboard()Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    if-eqz v0, :cond_1

    .line 31
    .line 32
    invoke-virtual {p0, v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pasteMarkdown(Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    return v1

    .line 36
    :cond_1
    packed-switch p1, :pswitch_data_0

    .line 37
    .line 38
    .line 39
    invoke-super {p0, p1}, Lo8;->onTextContextMenuItem(I)Z

    .line 40
    .line 41
    .line 42
    move-result p0

    .line 43
    return p0

    .line 44
    :pswitch_0
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 45
    .line 46
    .line 47
    move-result v0

    .line 48
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 49
    .line 50
    .line 51
    move-result v1

    .line 52
    const/4 v2, 0x0

    .line 53
    if-ge v0, v1, :cond_2

    .line 54
    .line 55
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 56
    .line 57
    .line 58
    move-result-object v3

    .line 59
    if-eqz v3, :cond_2

    .line 60
    .line 61
    invoke-interface {v3, v0, v1}, Ljava/lang/CharSequence;->subSequence(II)Ljava/lang/CharSequence;

    .line 62
    .line 63
    .line 64
    move-result-object v0

    .line 65
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object v0

    .line 69
    goto :goto_0

    .line 70
    :cond_2
    move-object v0, v2

    .line 71
    :goto_0
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->markdownForSelectedRange()Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object v1

    .line 75
    invoke-super {p0, p1}, Lo8;->onTextContextMenuItem(I)Z

    .line 76
    .line 77
    .line 78
    move-result p1

    .line 79
    if-eqz p1, :cond_4

    .line 80
    .line 81
    if-eqz v1, :cond_4

    .line 82
    .line 83
    if-eqz v0, :cond_4

    .line 84
    .line 85
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 86
    .line 87
    .line 88
    move-result-object p0

    .line 89
    const-string v3, "clipboard"

    .line 90
    .line 91
    invoke-virtual {p0, v3}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 92
    .line 93
    .line 94
    move-result-object p0

    .line 95
    instance-of v3, p0, Landroid/content/ClipboardManager;

    .line 96
    .line 97
    if-eqz v3, :cond_3

    .line 98
    .line 99
    move-object v2, p0

    .line 100
    check-cast v2, Landroid/content/ClipboardManager;

    .line 101
    .line 102
    :cond_3
    if-eqz v2, :cond_4

    .line 103
    .line 104
    sget-object p0, Lcom/swmansion/enriched/markdown/input/MarkdownClipboard;->INSTANCE:Lcom/swmansion/enriched/markdown/input/MarkdownClipboard;

    .line 105
    .line 106
    invoke-virtual {p0, v1, v0}, Lcom/swmansion/enriched/markdown/input/MarkdownClipboard;->newMarkdownClip(Ljava/lang/String;Ljava/lang/String;)Landroid/content/ClipData;

    .line 107
    .line 108
    .line 109
    move-result-object p0

    .line 110
    invoke-virtual {v2, p0}, Landroid/content/ClipboardManager;->setPrimaryClip(Landroid/content/ClipData;)V

    .line 111
    .line 112
    .line 113
    :cond_4
    return p1

    .line 114
    nop

    .line 115
    :pswitch_data_0
    .packed-switch 0x1020020
        :pswitch_0
        :pswitch_0
    .end packed-switch
.end method

.method public onTouchEvent(Landroid/view/MotionEvent;)Z
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getAction()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    const/4 v1, 0x1

    .line 9
    if-eqz v0, :cond_1

    .line 10
    .line 11
    const/4 v2, 0x2

    .line 12
    if-ne v0, v2, :cond_2

    .line 13
    .line 14
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->detectScrollMovement:Z

    .line 15
    .line 16
    if-eqz v0, :cond_2

    .line 17
    .line 18
    const/4 v0, -0x1

    .line 19
    invoke-virtual {p0, v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->canScrollVertically(I)Z

    .line 20
    .line 21
    .line 22
    move-result v2

    .line 23
    const/4 v3, 0x0

    .line 24
    if-nez v2, :cond_0

    .line 25
    .line 26
    invoke-virtual {p0, v1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->canScrollVertically(I)Z

    .line 27
    .line 28
    .line 29
    move-result v2

    .line 30
    if-nez v2, :cond_0

    .line 31
    .line 32
    invoke-virtual {p0, v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->canScrollHorizontally(I)Z

    .line 33
    .line 34
    .line 35
    move-result v0

    .line 36
    if-nez v0, :cond_0

    .line 37
    .line 38
    invoke-virtual {p0, v1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->canScrollHorizontally(I)Z

    .line 39
    .line 40
    .line 41
    move-result v0

    .line 42
    if-nez v0, :cond_0

    .line 43
    .line 44
    invoke-virtual {p0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 45
    .line 46
    .line 47
    move-result-object v0

    .line 48
    if-eqz v0, :cond_0

    .line 49
    .line 50
    invoke-interface {v0, v3}, Landroid/view/ViewParent;->requestDisallowInterceptTouchEvent(Z)V

    .line 51
    .line 52
    .line 53
    :cond_0
    iput-boolean v3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->detectScrollMovement:Z

    .line 54
    .line 55
    goto :goto_0

    .line 56
    :cond_1
    iput-boolean v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->detectScrollMovement:Z

    .line 57
    .line 58
    invoke-virtual {p0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 59
    .line 60
    .line 61
    move-result-object v0

    .line 62
    if-eqz v0, :cond_2

    .line 63
    .line 64
    invoke-interface {v0, v1}, Landroid/view/ViewParent;->requestDisallowInterceptTouchEvent(Z)V

    .line 65
    .line 66
    .line 67
    :cond_2
    :goto_0
    invoke-super {p0, p1}, Landroid/view/View;->onTouchEvent(Landroid/view/MotionEvent;)Z

    .line 68
    .line 69
    .line 70
    move-result p0

    .line 71
    return p0
.end method

.method public onWindowFocusChanged(Z)V
    .locals 0

    .line 1
    invoke-super {p0, p1}, Landroid/view/View;->onWindowFocusChanged(Z)V

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->showAutoFocusKeyboardIfPending()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public final outdentList()V
    .locals 1

    .line 1
    const/4 v0, -0x1

    .line 2
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->changeListDepthBy(I)V

    .line 3
    .line 4
    .line 5
    return-void
.end method

.method public final pasteMarkdown(Ljava/lang/String;)V
    .locals 19

    .line 1
    move-object/from16 v0, p1

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual/range {p0 .. p0}, Lo8;->getText()Landroid/text/Editable;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    if-eqz v1, :cond_5

    .line 11
    .line 12
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    const/4 v3, 0x0

    .line 17
    move v4, v3

    .line 18
    :goto_0
    const/16 v5, 0xa

    .line 19
    .line 20
    if-ge v4, v2, :cond_1

    .line 21
    .line 22
    invoke-virtual {v0, v4}, Ljava/lang/String;->charAt(I)C

    .line 23
    .line 24
    .line 25
    move-result v6

    .line 26
    if-ne v6, v5, :cond_0

    .line 27
    .line 28
    add-int/lit8 v4, v4, 0x1

    .line 29
    .line 30
    goto :goto_0

    .line 31
    :cond_0
    invoke-virtual {v0, v3, v4}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v2

    .line 35
    goto :goto_1

    .line 36
    :cond_1
    move-object v2, v0

    .line 37
    :goto_1
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 38
    .line 39
    .line 40
    move-result v4

    .line 41
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    .line 42
    .line 43
    .line 44
    move-result v6

    .line 45
    const/4 v7, 0x1

    .line 46
    if-le v4, v6, :cond_4

    .line 47
    .line 48
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 49
    .line 50
    .line 51
    move-result v4

    .line 52
    sub-int/2addr v4, v7

    .line 53
    :goto_2
    const/4 v6, -0x1

    .line 54
    if-ge v6, v4, :cond_3

    .line 55
    .line 56
    invoke-virtual {v0, v4}, Ljava/lang/String;->charAt(I)C

    .line 57
    .line 58
    .line 59
    move-result v6

    .line 60
    if-ne v6, v5, :cond_2

    .line 61
    .line 62
    add-int/lit8 v4, v4, -0x1

    .line 63
    .line 64
    goto :goto_2

    .line 65
    :cond_2
    add-int/2addr v4, v7

    .line 66
    invoke-virtual {v0, v4}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 67
    .line 68
    .line 69
    move-result-object v4

    .line 70
    goto :goto_3

    .line 71
    :cond_3
    move-object v4, v0

    .line 72
    goto :goto_3

    .line 73
    :cond_4
    const-string v4, ""

    .line 74
    .line 75
    :goto_3
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    .line 76
    .line 77
    .line 78
    move-result v5

    .line 79
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 80
    .line 81
    .line 82
    move-result v6

    .line 83
    invoke-virtual {v4}, Ljava/lang/String;->length()I

    .line 84
    .line 85
    .line 86
    move-result v8

    .line 87
    sub-int/2addr v6, v8

    .line 88
    invoke-virtual {v0, v5, v6}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 89
    .line 90
    .line 91
    move-result-object v0

    .line 92
    sget-object v5, Lcom/swmansion/enriched/markdown/input/formatting/InputParser;->INSTANCE:Lcom/swmansion/enriched/markdown/input/formatting/InputParser;

    .line 93
    .line 94
    invoke-virtual {v5, v0}, Lcom/swmansion/enriched/markdown/input/formatting/InputParser;->parseToPlainTextAndRanges(Ljava/lang/String;)Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;

    .line 95
    .line 96
    .line 97
    move-result-object v14

    .line 98
    invoke-virtual/range {p0 .. p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 99
    .line 100
    .line 101
    move-result v0

    .line 102
    invoke-interface {v1}, Ljava/lang/CharSequence;->length()I

    .line 103
    .line 104
    .line 105
    move-result v5

    .line 106
    invoke-static {v0, v3, v5}, Lhw3;->c(III)I

    .line 107
    .line 108
    .line 109
    move-result v10

    .line 110
    invoke-virtual/range {p0 .. p0}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 111
    .line 112
    .line 113
    move-result v0

    .line 114
    invoke-interface {v1}, Ljava/lang/CharSequence;->length()I

    .line 115
    .line 116
    .line 117
    move-result v1

    .line 118
    invoke-static {v0, v10, v1}, Lhw3;->c(III)I

    .line 119
    .line 120
    .line 121
    move-result v11

    .line 122
    invoke-virtual {v14}, Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;->getPlainText()Ljava/lang/String;

    .line 123
    .line 124
    .line 125
    move-result-object v0

    .line 126
    invoke-static {v2, v0, v4}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 127
    .line 128
    .line 129
    move-result-object v12

    .line 130
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    .line 131
    .line 132
    .line 133
    move-result v0

    .line 134
    add-int v16, v0, v10

    .line 135
    .line 136
    invoke-virtual/range {p0 .. p0}, Lo8;->getText()Landroid/text/Editable;

    .line 137
    .line 138
    .line 139
    move-result-object v9

    .line 140
    if-nez v9, :cond_6

    .line 141
    .line 142
    :cond_5
    return-void

    .line 143
    :cond_6
    invoke-virtual/range {p0 .. p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getEditSession()Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 144
    .line 145
    .line 146
    move-result-object v0

    .line 147
    sget-object v1, Lcom/swmansion/enriched/markdown/input/editing/EditPhase;->Processing:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 148
    .line 149
    new-instance v8, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;

    .line 150
    .line 151
    move-object/from16 v15, p0

    .line 152
    .line 153
    move/from16 v17, v10

    .line 154
    .line 155
    move-object/from16 v18, v12

    .line 156
    .line 157
    move-object/from16 v13, p0

    .line 158
    .line 159
    invoke-direct/range {v8 .. v18}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$pasteMarkdown$$inlined$replaceTextInRange$1;-><init>(Landroid/text/Editable;IILjava/lang/String;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;IILjava/lang/String;)V

    .line 160
    .line 161
    .line 162
    invoke-virtual {v0, v1, v8}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->scoped(Lcom/swmansion/enriched/markdown/input/editing/EditPhase;Lsy0;)Ljava/lang/Object;

    .line 163
    .line 164
    .line 165
    const/4 v0, 0x0

    .line 166
    invoke-static {v13, v3, v7, v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$syncHintVisibility$default(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;ZILjava/lang/Object;)V

    .line 167
    .line 168
    .line 169
    invoke-static {v13}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$emitSelectionIfChanged(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 170
    .line 171
    .line 172
    return-void
.end method

.method public performClick()Z
    .locals 0

    .line 1
    invoke-super {p0}, Landroid/view/View;->performClick()Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public performLongClick()Z
    .locals 4

    .line 1
    :try_start_0
    invoke-super {p0}, Landroid/view/View;->performLongClick()Z

    .line 2
    .line 3
    .line 4
    move-result p0
    :try_end_0
    .catch Ljava/lang/NullPointerException; {:try_start_0 .. :try_end_0} :catch_0

    .line 5
    return p0

    .line 6
    :catch_0
    move-exception p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Throwable;->getStackTrace()[Ljava/lang/StackTraceElement;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    array-length v1, v0

    .line 15
    const/4 v2, 0x0

    .line 16
    if-nez v1, :cond_0

    .line 17
    .line 18
    const/4 v0, 0x0

    .line 19
    goto :goto_0

    .line 20
    :cond_0
    aget-object v0, v0, v2

    .line 21
    .line 22
    :goto_0
    if-eqz v0, :cond_1

    .line 23
    .line 24
    invoke-virtual {v0}, Ljava/lang/StackTraceElement;->getClassName()Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    const-string v3, "android.widget.Editor"

    .line 32
    .line 33
    invoke-static {v1, v3, v2}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 34
    .line 35
    .line 36
    move-result v1

    .line 37
    if-eqz v1, :cond_1

    .line 38
    .line 39
    invoke-virtual {v0}, Ljava/lang/StackTraceElement;->getMethodName()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    const-string v1, "performLongClick"

    .line 44
    .line 45
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 46
    .line 47
    .line 48
    move-result v0

    .line 49
    if-eqz v0, :cond_1

    .line 50
    .line 51
    sget-object v0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->TAG:Ljava/lang/String;

    .line 52
    .line 53
    const-string v1, "Absorbed framework NPE in performLongClick (issue #728)"

    .line 54
    .line 55
    invoke-static {v0, v1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 56
    .line 57
    .line 58
    const/4 p0, 0x1

    .line 59
    return p0

    .line 60
    :cond_1
    throw p0
.end method

.method public final removeLinkAtCursor()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->linkCoordinator:Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 8
    .line 9
    .line 10
    move-result v2

    .line 11
    invoke-virtual {v0, v1, v2}, Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;->removeLink(II)Z

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-nez v0, :cond_0

    .line 16
    .line 17
    return-void

    .line 18
    :cond_0
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->applyFormattingAndEmit()V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method public final requestFocusProgrammatically()Z
    .locals 3

    .line 1
    const/16 v0, 0x82

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-virtual {p0, v0, v1}, Landroid/view/View;->requestFocus(ILandroid/graphics/Rect;)Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    invoke-virtual {p0}, Landroid/view/View;->isInTouchMode()Z

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    if-eqz v1, :cond_0

    .line 13
    .line 14
    invoke-virtual {p0}, Landroid/widget/TextView;->getShowSoftInputOnFocus()Z

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    if-eqz v1, :cond_0

    .line 19
    .line 20
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->inputMethodManager:Landroid/view/inputmethod/InputMethodManager;

    .line 21
    .line 22
    if-eqz v1, :cond_0

    .line 23
    .line 24
    const/4 v2, 0x0

    .line 25
    invoke-virtual {v1, p0, v2}, Landroid/view/inputmethod/InputMethodManager;->showSoftInput(Landroid/view/View;I)Z

    .line 26
    .line 27
    .line 28
    :cond_0
    return v0
.end method

.method public final runAsATransaction(Lsy0;)V
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lsy0;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->editSession:Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 5
    .line 6
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->getPhase()Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    sget-object v1, Lcom/swmansion/enriched/markdown/input/editing/EditPhase;->Idle:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 11
    .line 12
    if-eq v0, v1, :cond_0

    .line 13
    .line 14
    invoke-interface {p1}, Lsy0;->invoke()Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :cond_0
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->editSession:Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 19
    .line 20
    sget-object v0, Lcom/swmansion/enriched/markdown/input/editing/EditPhase;->Processing:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 21
    .line 22
    new-instance v1, Lia;

    .line 23
    .line 24
    const/16 v2, 0xd

    .line 25
    .line 26
    invoke-direct {v1, p1, v2}, Lia;-><init>(Ljava/lang/Object;B)V

    .line 27
    .line 28
    .line 29
    invoke-virtual {p0, v0, v1}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->scoped(Lcom/swmansion/enriched/markdown/input/editing/EditPhase;Lsy0;)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    return-void
.end method

.method public scrollTo(II)V
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->scrollEnabled:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    invoke-virtual {p0}, Landroid/widget/TextView;->getLayout()Landroid/text/Layout;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    if-eqz v0, :cond_1

    .line 11
    .line 12
    invoke-virtual {v0}, Landroid/text/Layout;->getHeight()I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    goto :goto_0

    .line 21
    :cond_1
    const/4 v0, 0x0

    .line 22
    :goto_0
    sget-object v1, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;

    .line 23
    .line 24
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 25
    .line 26
    .line 27
    move-result v2

    .line 28
    invoke-virtual {v1, v2}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->getMaxHeight(I)Ljava/lang/Float;

    .line 29
    .line 30
    .line 31
    move-result-object v1

    .line 32
    if-eqz v0, :cond_2

    .line 33
    .line 34
    if-eqz v1, :cond_2

    .line 35
    .line 36
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    int-to-float v0, v0

    .line 41
    invoke-virtual {v1}, Ljava/lang/Float;->floatValue()F

    .line 42
    .line 43
    .line 44
    move-result v1

    .line 45
    cmpg-float v0, v0, v1

    .line 46
    .line 47
    if-gtz v0, :cond_2

    .line 48
    .line 49
    const/4 p2, 0x0

    .line 50
    :cond_2
    invoke-super {p0, p1, p2}, Landroid/view/View;->scrollTo(II)V

    .line 51
    .line 52
    .line 53
    return-void
.end method

.method public final setAutoCapitalize(Ljava/lang/String;)V
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/input/AutoCapitalizeUtils;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/input/AutoCapitalizeUtils;

    .line 2
    .line 3
    invoke-virtual {v0, p0, p1}, Lcom/swmansion/enriched/markdown/utils/input/AutoCapitalizeUtils;->apply(Landroid/widget/EditText;Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final setAutoFocusRequested(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->autoFocusRequested:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setAutoLinkStyle(Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->autoLinkDetector:Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;

    .line 5
    .line 6
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->setStyle(Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public setBackgroundColor(I)V
    .locals 0

    .line 1
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    invoke-static {p0, p1}, Lcom/facebook/react/uimanager/BackgroundStyleApplicator;->setBackgroundColor(Landroid/view/View;Ljava/lang/Integer;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final setColorFromProps(Ljava/lang/Integer;)V
    .locals 0

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 4
    .line 5
    .line 6
    move-result p1

    .line 7
    goto :goto_0

    .line 8
    :cond_0
    const/high16 p1, -0x1000000

    .line 9
    .line 10
    :goto_0
    invoke-virtual {p0, p1}, Landroid/widget/TextView;->setTextColor(I)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public final setContextMenuItems(Ljava/util/List;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->contextMenu:Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 5
    .line 6
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->setContextMenuItems(Ljava/util/List;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final setCursorColorFromProps(Ljava/lang/Integer;)V
    .locals 3

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v1, 0x1d

    .line 4
    .line 5
    if-lt v0, v1, :cond_1

    .line 6
    .line 7
    invoke-virtual {p0}, Landroid/widget/EditText;->getTextCursorDrawable()Landroid/graphics/drawable/Drawable;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    if-eqz v0, :cond_1

    .line 12
    .line 13
    if-eqz p1, :cond_0

    .line 14
    .line 15
    invoke-static {}, Lmj;->m()V

    .line 16
    .line 17
    .line 18
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 19
    .line 20
    .line 21
    move-result p1

    .line 22
    sget-object v1, Landroid/graphics/BlendMode;->SRC_IN:Landroid/graphics/BlendMode;

    .line 23
    .line 24
    new-instance v2, Landroid/graphics/BlendModeColorFilter;

    .line 25
    .line 26
    invoke-direct {v2, p1, v1}, Landroid/graphics/BlendModeColorFilter;-><init>(ILandroid/graphics/BlendMode;)V

    .line 27
    .line 28
    .line 29
    invoke-virtual {v0, v2}, Landroid/graphics/drawable/Drawable;->setColorFilter(Landroid/graphics/ColorFilter;)V

    .line 30
    .line 31
    .line 32
    goto :goto_0

    .line 33
    :cond_0
    invoke-virtual {v0}, Landroid/graphics/drawable/Drawable;->clearColorFilter()V

    .line 34
    .line 35
    .line 36
    :goto_0
    invoke-virtual {p0, v0}, Landroid/widget/EditText;->setTextCursorDrawable(Landroid/graphics/drawable/Drawable;)V

    .line 37
    .line 38
    .line 39
    :cond_1
    return-void
.end method

.method public final setEmitMarkdown(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->emitMarkdown:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setFontFamily(Ljava/lang/String;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->fontFamilyValue:Ljava/lang/String;

    .line 2
    .line 3
    invoke-static {p1, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->fontFamilyValue:Ljava/lang/String;

    .line 10
    .line 11
    const/4 p1, 0x1

    .line 12
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->typefaceDirty:Z

    .line 13
    .line 14
    :cond_0
    return-void
.end method

.method public final setFontSizeFromProps(F)V
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    cmpg-float v1, p1, v0

    .line 3
    .line 4
    if-gtz v1, :cond_0

    .line 5
    .line 6
    return-void

    .line 7
    :cond_0
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->textAttributes:Lcom/facebook/react/views/text/TextAttributes;

    .line 8
    .line 9
    invoke-virtual {v1, p1}, Lcom/facebook/react/views/text/TextAttributes;->setFontSize(F)V

    .line 10
    .line 11
    .line 12
    const/4 v1, 0x2

    .line 13
    const/4 v2, 0x0

    .line 14
    invoke-static {p1, v0, v1, v2}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromSP$default(FFILjava/lang/Object;)F

    .line 15
    .line 16
    .line 17
    move-result p1

    .line 18
    float-to-double v0, p1

    .line 19
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 20
    .line 21
    .line 22
    move-result-wide v0

    .line 23
    double-to-float p1, v0

    .line 24
    const/4 v0, 0x0

    .line 25
    invoke-virtual {p0, v0, p1}, Landroid/widget/TextView;->setTextSize(IF)V

    .line 26
    .line 27
    .line 28
    const/4 p1, 0x1

    .line 29
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formattingDirty:Z

    .line 30
    .line 31
    return-void
.end method

.method public final setFontWeight(Ljava/lang/String;)V
    .locals 1

    .line 1
    invoke-static {p1}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->parseFontWeight(Ljava/lang/String;)I

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    iget v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->fontWeightValue:I

    .line 6
    .line 7
    if-eq p1, v0, :cond_0

    .line 8
    .line 9
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->fontWeightValue:I

    .line 10
    .line 11
    const/4 p1, 0x1

    .line 12
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->typefaceDirty:Z

    .line 13
    .line 14
    :cond_0
    return-void
.end method

.method public final setLineHeightFromProps(F)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->textAttributes:Lcom/facebook/react/views/text/TextAttributes;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    cmpl-float v1, p1, v1

    .line 5
    .line 6
    if-gtz v1, :cond_0

    .line 7
    .line 8
    const/high16 p1, 0x7fc00000    # Float.NaN

    .line 9
    .line 10
    :cond_0
    invoke-virtual {v0, p1}, Lcom/facebook/react/views/text/TextAttributes;->setLineHeight(F)V

    .line 11
    .line 12
    .line 13
    const/4 p1, 0x1

    .line 14
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formattingDirty:Z

    .line 15
    .line 16
    return-void
.end method

.method public final setLinkForRange(Ljava/lang/String;II)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->linkCoordinator:Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;

    .line 5
    .line 6
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    invoke-virtual {v0, p1, p2, p3, v1}, Lcom/swmansion/enriched/markdown/input/editing/LinkCoordinator;->setLinkUrl(Ljava/lang/String;IILandroid/text/Spannable;)Z

    .line 11
    .line 12
    .line 13
    move-result p1

    .line 14
    if-nez p1, :cond_0

    .line 15
    .line 16
    return-void

    .line 17
    :cond_0
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->applyFormattingAndEmit()V

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method public final setLinkForSelection(Ljava/lang/String;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    invoke-virtual {p0, p1, v0, v1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setLinkForRange(Ljava/lang/String;II)V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public final setLinkRegex(Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->autoLinkDetector:Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;

    .line 5
    .line 6
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->setRegexConfig(Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final setMarkdownShortcuts(Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->markdownShortcuts:Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;

    .line 5
    .line 6
    return-void
.end method

.method public final setMarkdownStyleFromProps(Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setAutoLinkStyle(Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;)V

    .line 5
    .line 6
    .line 7
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 8
    .line 9
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->updateStyle(Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;)Z

    .line 10
    .line 11
    .line 12
    move-result p1

    .line 13
    if-eqz p1, :cond_0

    .line 14
    .line 15
    const/4 p1, 0x1

    .line 16
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formattingDirty:Z

    .line 17
    .line 18
    :cond_0
    return-void
.end method

.method public final setMentionIndicators(Ljava/util/List;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->mentionCoordinator:Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;

    .line 5
    .line 6
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->setIndicators(Ljava/util/List;)Ljava/util/List;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->dispatchMentionEvents(Ljava/util/List;)V

    .line 11
    .line 12
    .line 13
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->dispatchMentionUpdate()V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public final setScrollEnabled(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->scrollEnabled:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setStateWrapper(Lcom/facebook/react/uimanager/StateWrapper;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->stateWrapper:Lcom/facebook/react/uimanager/StateWrapper;

    .line 2
    .line 3
    return-void
.end method

.method public final setUserHint(Ljava/lang/CharSequence;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->userHint:Ljava/lang/CharSequence;

    .line 2
    .line 3
    const/4 p1, 0x1

    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->updateStyledHint(Z)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public final setValueFromJS(Ljava/lang/String;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/swmansion/enriched/markdown/input/formatting/InputParser;->INSTANCE:Lcom/swmansion/enriched/markdown/input/formatting/InputParser;

    .line 5
    .line 6
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/input/formatting/InputParser;->parseToPlainTextAndRanges(Ljava/lang/String;)Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->editSession:Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 11
    .line 12
    sget-object v1, Lcom/swmansion/enriched/markdown/input/editing/EditPhase;->Importing:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 13
    .line 14
    new-instance v2, Lr2;

    .line 15
    .line 16
    const/4 v3, 0x6

    .line 17
    invoke-direct {v2, p0, p1, v3}, Lr2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {v0, v1, v2}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->scoped(Lcom/swmansion/enriched/markdown/input/editing/EditPhase;Lsy0;)Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    const/4 p1, 0x1

    .line 24
    const/4 v0, 0x0

    .line 25
    const/4 v1, 0x0

    .line 26
    invoke-static {p0, v1, p1, v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->syncHintVisibility$default(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;ZILjava/lang/Object;)V

    .line 27
    .line 28
    .line 29
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->emitSelectionIfChanged()V

    .line 30
    .line 31
    .line 32
    return-void
.end method

.method public final startMention(Ljava/lang/String;)V
    .locals 11

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->mentionCoordinator:Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;

    .line 11
    .line 12
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/input/editing/MentionCoordinator;->containsIndicator(Ljava/lang/String;)Z

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    if-nez v0, :cond_1

    .line 17
    .line 18
    :cond_0
    return-void

    .line 19
    :cond_1
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 20
    .line 21
    .line 22
    move-result v3

    .line 23
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 24
    .line 25
    .line 26
    move-result v4

    .line 27
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 28
    .line 29
    .line 30
    move-result-object v2

    .line 31
    if-nez v2, :cond_2

    .line 32
    .line 33
    move-object v6, p0

    .line 34
    goto :goto_0

    .line 35
    :cond_2
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getEditSession()Lcom/swmansion/enriched/markdown/input/editing/EditSession;

    .line 36
    .line 37
    .line 38
    move-result-object v0

    .line 39
    sget-object v10, Lcom/swmansion/enriched/markdown/input/editing/EditPhase;->Processing:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 40
    .line 41
    new-instance v1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;

    .line 42
    .line 43
    move-object v7, p0

    .line 44
    move v8, v3

    .line 45
    move-object v9, p1

    .line 46
    move-object v6, p0

    .line 47
    move-object v5, p1

    .line 48
    invoke-direct/range {v1 .. v9}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$startMention$$inlined$replaceTextInRange$1;-><init>(Landroid/text/Editable;IILjava/lang/String;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;ILjava/lang/String;)V

    .line 49
    .line 50
    .line 51
    invoke-virtual {v0, v10, v1}, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->scoped(Lcom/swmansion/enriched/markdown/input/editing/EditPhase;Lsy0;)Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    const/4 p0, 0x1

    .line 55
    const/4 p1, 0x0

    .line 56
    const/4 v0, 0x0

    .line 57
    invoke-static {v6, v0, p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$syncHintVisibility$default(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;ZILjava/lang/Object;)V

    .line 58
    .line 59
    .line 60
    invoke-static {v6}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$emitSelectionIfChanged(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 61
    .line 62
    .line 63
    :goto_0
    invoke-direct {v6}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->dispatchMentionUpdate()V

    .line 64
    .line 65
    .line 66
    return-void
.end method

.method public final toggleHeading(I)V
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/BlockType;->Companion:Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;->forHeadingLevel(I)Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    invoke-direct {p0, v0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->toggleBlockType(Lcom/swmansion/enriched/markdown/input/model/BlockType;I)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public final toggleInlineStyle(Lcom/swmansion/enriched/markdown/input/model/StyleType;)V
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formatter:Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 5
    .line 6
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->getHandlers()Ljava/util/Map;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    invoke-interface {v0, p1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    check-cast v0, Lcom/swmansion/enriched/markdown/input/styles/StyleHandler;

    .line 15
    .line 16
    if-eqz v0, :cond_0

    .line 17
    .line 18
    invoke-interface {v0}, Lcom/swmansion/enriched/markdown/input/styles/StyleHandler;->getMergingConfig()Lcom/swmansion/enriched/markdown/input/styles/StyleMergingConfig;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 23
    .line 24
    .line 25
    move-result v1

    .line 26
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 27
    .line 28
    .line 29
    move-result v2

    .line 30
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 31
    .line 32
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/styles/StyleMergingConfig;->getBlockingStyles()Ljava/util/Set;

    .line 33
    .line 34
    .line 35
    move-result-object v4

    .line 36
    invoke-virtual {v3, p1, v1, v4}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->isToggleBlocked(Lcom/swmansion/enriched/markdown/input/model/StyleType;ILjava/util/Set;)Z

    .line 37
    .line 38
    .line 39
    move-result v3

    .line 40
    if-eqz v3, :cond_1

    .line 41
    .line 42
    :cond_0
    return-void

    .line 43
    :cond_1
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 44
    .line 45
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/styles/StyleMergingConfig;->getConflictingStyles()Ljava/util/Set;

    .line 46
    .line 47
    .line 48
    move-result-object v0

    .line 49
    invoke-virtual {v3, p1, v1, v2, v0}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->toggleStyle(Lcom/swmansion/enriched/markdown/input/model/StyleType;IILjava/util/Set;)Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore$ToggleResult;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    if-ne v1, v2, :cond_5

    .line 54
    .line 55
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pendingStyleRemovals:Ljava/util/Set;

    .line 56
    .line 57
    invoke-interface {v1, p1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 58
    .line 59
    .line 60
    move-result v1

    .line 61
    if-eqz v1, :cond_2

    .line 62
    .line 63
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pendingStyleRemovals:Ljava/util/Set;

    .line 64
    .line 65
    invoke-interface {v0, p1}, Ljava/util/Set;->remove(Ljava/lang/Object;)Z

    .line 66
    .line 67
    .line 68
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pendingStyles:Ljava/util/Set;

    .line 69
    .line 70
    invoke-interface {v0, p1}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 71
    .line 72
    .line 73
    goto :goto_0

    .line 74
    :cond_2
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pendingStyles:Ljava/util/Set;

    .line 75
    .line 76
    invoke-interface {v1, p1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 77
    .line 78
    .line 79
    move-result v1

    .line 80
    if-eqz v1, :cond_3

    .line 81
    .line 82
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pendingStyles:Ljava/util/Set;

    .line 83
    .line 84
    invoke-interface {v0, p1}, Ljava/util/Set;->remove(Ljava/lang/Object;)Z

    .line 85
    .line 86
    .line 87
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pendingStyleRemovals:Ljava/util/Set;

    .line 88
    .line 89
    invoke-interface {v0, p1}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 90
    .line 91
    .line 92
    goto :goto_0

    .line 93
    :cond_3
    sget-object v1, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore$ToggleResult;->WAS_ACTIVE:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore$ToggleResult;

    .line 94
    .line 95
    if-ne v0, v1, :cond_4

    .line 96
    .line 97
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pendingStyleRemovals:Ljava/util/Set;

    .line 98
    .line 99
    invoke-interface {v0, p1}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 100
    .line 101
    .line 102
    goto :goto_0

    .line 103
    :cond_4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pendingStyles:Ljava/util/Set;

    .line 104
    .line 105
    invoke-interface {v0, p1}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 106
    .line 107
    .line 108
    :goto_0
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->eventEmitter:Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 109
    .line 110
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitState()V

    .line 111
    .line 112
    .line 113
    return-void

    .line 114
    :cond_5
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->applyFormattingAndEmit()V

    .line 115
    .line 116
    .line 117
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pendingStyles:Ljava/util/Set;

    .line 118
    .line 119
    invoke-interface {p1}, Ljava/util/Set;->clear()V

    .line 120
    .line 121
    .line 122
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->pendingStyleRemovals:Ljava/util/Set;

    .line 123
    .line 124
    invoke-interface {p1}, Ljava/util/Set;->clear()V

    .line 125
    .line 126
    .line 127
    invoke-direct {p0, v1, v2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->seedPendingStylesFromSelection(II)V

    .line 128
    .line 129
    .line 130
    return-void
.end method

.method public final toggleOrderedList()V
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/BlockType;->ORDERED_LIST_ITEM:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 2
    .line 3
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->toggleListType(Lcom/swmansion/enriched/markdown/input/model/BlockType;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final toggleUnorderedList()V
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/BlockType;->UNORDERED_LIST_ITEM:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 2
    .line 3
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->toggleListType(Lcom/swmansion/enriched/markdown/input/model/BlockType;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method
