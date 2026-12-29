.class public final Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;
.super Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/spoiler/SpoilerCapable;
.implements Lcom/swmansion/enriched/markdown/utils/text/view/ImagePressHost;
.implements Lcom/swmansion/enriched/markdown/utils/text/view/TextPressHost;
.implements Lcom/swmansion/enriched/markdown/utils/text/view/CodeBlockPressHost;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/EnrichedMarkdownText$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/EnrichedMarkdownText$Companion;

.field private static final TAG:Ljava/lang/String; = "EnrichedMarkdownMeasure"


# instance fields
.field private allowFontScaling:Z

.field private allowTrailingMargin:Z

.field private applyingContentBoxInset:Z

.field private baseHorizontalPaddingLeft:I

.field private baseHorizontalPaddingRight:I

.field private final checkboxTouchHelper:Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;

.field private codeBlockPressEnabled:Z

.field private contextMenuItemTexts:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private currentMarkdown:Ljava/lang/String;

.field private currentRenderId:J

.field private final executor:Ljava/util/concurrent/ExecutorService;

.field private fadeAnimator:Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;

.field private imagePressEnabled:Z

.field private imageRequestHeaders:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private inlineCodeLinkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

.field private isGFM:Z

.field private lastKnownFontScale:F

.field private final latexErrorReporter:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

.field private final layoutManager:Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextLayoutManager;

.field private linkPillContent:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/swmansion/enriched/markdown/styles/LinkPillContent;",
            ">;"
        }
    .end annotation
.end field

.field private linkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

.field private final mainHandler:Landroid/os/Handler;

.field private markdownStyle:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

.field private markdownStyleMap:Lcom/facebook/react/bridge/ReadableMap;

.field private maxFontSizeMultiplier:F

.field private md4cFlags:Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

.field private mdEllipsizeMode:Ljava/lang/String;

.field private mdNumberOfLines:I

.field private mdSelectable:Z

.field private onContextMenuItemPressCallback:Lhz0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lhz0;"
        }
    .end annotation
.end field

.field private onLatexErrorCallback:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

.field private onLinkLongPressCallback:Lkotlin/jvm/functions/Function1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation
.end field

.field private onLinkPressCallback:Lkotlin/jvm/functions/Function1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation
.end field

.field private final parser:Lcom/swmansion/enriched/markdown/parser/Parser;

.field private pendingStyledText:Ljava/lang/CharSequence;

.field private previousTextLength:I

.field private final renderer:Lcom/swmansion/enriched/markdown/renderer/Renderer;

.field private final reportedLatexErrors:Ljava/util/HashSet;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/HashSet<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private selectionColor:Ljava/lang/Integer;

.field private selectionHandleColor:Ljava/lang/Integer;

.field private selectionMenuConfig:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

.field private final spacingClearPaint:Landroid/graphics/Paint;

.field private spoilerOverlay:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

.field private spoilerOverlayDrawer:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;

.field private stateWrapper:Lcom/facebook/react/uimanager/StateWrapper;

.field private streamingAnimation:Z

.field private textPressEnabled:Z


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->Companion:Lcom/swmansion/enriched/markdown/EnrichedMarkdownText$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;)V
    .locals 6

    .line 181
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const/4 v4, 0x6

    const/4 v5, 0x0

    const/4 v2, 0x0

    const/4 v3, 0x0

    move-object v0, p0

    move-object v1, p1

    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;IILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Landroid/util/AttributeSet;)V
    .locals 6

    .line 180
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const/4 v4, 0x4

    const/4 v5, 0x0

    const/4 v3, 0x0

    move-object v0, p0

    move-object v1, p1

    move-object v2, p2

    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;IILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Landroid/util/AttributeSet;I)V
    .locals 12

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;I)V

    .line 5
    .line 6
    .line 7
    sget-object p2, Lcom/swmansion/enriched/markdown/parser/Parser;->Companion:Lcom/swmansion/enriched/markdown/parser/Parser$Companion;

    .line 8
    .line 9
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/parser/Parser$Companion;->getShared()Lcom/swmansion/enriched/markdown/parser/Parser;

    .line 10
    .line 11
    .line 12
    move-result-object p2

    .line 13
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->parser:Lcom/swmansion/enriched/markdown/parser/Parser;

    .line 14
    .line 15
    new-instance p2, Lcom/swmansion/enriched/markdown/renderer/Renderer;

    .line 16
    .line 17
    invoke-direct {p2}, Lcom/swmansion/enriched/markdown/renderer/Renderer;-><init>()V

    .line 18
    .line 19
    .line 20
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->renderer:Lcom/swmansion/enriched/markdown/renderer/Renderer;

    .line 21
    .line 22
    new-instance p2, Ljava/util/HashSet;

    .line 23
    .line 24
    invoke-direct {p2}, Ljava/util/HashSet;-><init>()V

    .line 25
    .line 26
    .line 27
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->reportedLatexErrors:Ljava/util/HashSet;

    .line 28
    .line 29
    new-instance p2, Lwm0;

    .line 30
    .line 31
    const/4 p3, 0x0

    .line 32
    invoke-direct {p2, p0, p3}, Lwm0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;B)V

    .line 33
    .line 34
    .line 35
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->latexErrorReporter:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    .line 36
    .line 37
    new-instance p2, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;

    .line 38
    .line 39
    invoke-direct {p2, p0}, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;-><init>(Landroid/widget/TextView;)V

    .line 40
    .line 41
    .line 42
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->checkboxTouchHelper:Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;

    .line 43
    .line 44
    new-instance p2, Landroid/os/Handler;

    .line 45
    .line 46
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 47
    .line 48
    .line 49
    move-result-object v0

    .line 50
    invoke-direct {p2, v0}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 51
    .line 52
    .line 53
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->mainHandler:Landroid/os/Handler;

    .line 54
    .line 55
    invoke-static {}, Ljava/util/concurrent/Executors;->newSingleThreadExecutor()Ljava/util/concurrent/ExecutorService;

    .line 56
    .line 57
    .line 58
    move-result-object p2

    .line 59
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->executor:Ljava/util/concurrent/ExecutorService;

    .line 60
    .line 61
    new-instance p2, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextLayoutManager;

    .line 62
    .line 63
    invoke-direct {p2, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextLayoutManager;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;)V

    .line 64
    .line 65
    .line 66
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->layoutManager:Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextLayoutManager;

    .line 67
    .line 68
    sget-object p2, Lvk0;->W:Lvk0;

    .line 69
    .line 70
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->contextMenuItemTexts:Ljava/util/List;

    .line 71
    .line 72
    const-string p2, ""

    .line 73
    .line 74
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->currentMarkdown:Ljava/lang/String;

    .line 75
    .line 76
    sget-object p2, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->Companion:Lcom/swmansion/enriched/markdown/parser/Md4cFlags$Companion;

    .line 77
    .line 78
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/parser/Md4cFlags$Companion;->getDEFAULT()Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 79
    .line 80
    .line 81
    move-result-object p2

    .line 82
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->md4cFlags:Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 83
    .line 84
    invoke-virtual {p1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 85
    .line 86
    .line 87
    move-result-object p1

    .line 88
    invoke-virtual {p1}, Landroid/content/res/Resources;->getConfiguration()Landroid/content/res/Configuration;

    .line 89
    .line 90
    .line 91
    move-result-object p1

    .line 92
    iget p1, p1, Landroid/content/res/Configuration;->fontScale:F

    .line 93
    .line 94
    iput p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->lastKnownFontScale:F

    .line 95
    .line 96
    const/4 p1, 0x1

    .line 97
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->allowFontScaling:Z

    .line 98
    .line 99
    sget-object p2, Lwk0;->W:Lwk0;

    .line 100
    .line 101
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->imageRequestHeaders:Ljava/util/Map;

    .line 102
    .line 103
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->linkPillContent:Ljava/util/Map;

    .line 104
    .line 105
    sget-object p2, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;->PARTICLES:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 106
    .line 107
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->spoilerOverlay:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 108
    .line 109
    const-string p2, "tail"

    .line 110
    .line 111
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->mdEllipsizeMode:Ljava/lang/String;

    .line 112
    .line 113
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->mdSelectable:Z

    .line 114
    .line 115
    new-instance p2, Landroid/graphics/Paint;

    .line 116
    .line 117
    invoke-direct {p2}, Landroid/graphics/Paint;-><init>()V

    .line 118
    .line 119
    .line 120
    new-instance v0, Landroid/graphics/PorterDuffXfermode;

    .line 121
    .line 122
    sget-object v1, Landroid/graphics/PorterDuff$Mode;->CLEAR:Landroid/graphics/PorterDuff$Mode;

    .line 123
    .line 124
    invoke-direct {v0, v1}, Landroid/graphics/PorterDuffXfermode;-><init>(Landroid/graphics/PorterDuff$Mode;)V

    .line 125
    .line 126
    .line 127
    invoke-virtual {p2, v0}, Landroid/graphics/Paint;->setXfermode(Landroid/graphics/Xfermode;)Landroid/graphics/Xfermode;

    .line 128
    .line 129
    .line 130
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->spacingClearPaint:Landroid/graphics/Paint;

    .line 131
    .line 132
    new-instance v2, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 133
    .line 134
    const/16 v10, 0x7f

    .line 135
    .line 136
    const/4 v11, 0x0

    .line 137
    const/4 v3, 0x0

    .line 138
    const/4 v4, 0x0

    .line 139
    const/4 v5, 0x0

    .line 140
    const/4 v6, 0x0

    .line 141
    const/4 v7, 0x0

    .line 142
    const/4 v8, 0x0

    .line 143
    const/4 v9, 0x0

    .line 144
    invoke-direct/range {v2 .. v11}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;-><init>(ZZLjava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 145
    .line 146
    .line 147
    iput-object v2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->selectionMenuConfig:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 148
    .line 149
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/utils/text/view/TextViewSetupKt;->setupAsMarkdownTextView(Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;)V

    .line 150
    .line 151
    .line 152
    new-instance p2, Lxm0;

    .line 153
    .line 154
    invoke-direct {p2, p0, p3}, Lxm0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;B)V

    .line 155
    .line 156
    .line 157
    new-instance v0, Lxm0;

    .line 158
    .line 159
    invoke-direct {v0, p0, p1}, Lxm0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;B)V

    .line 160
    .line 161
    .line 162
    new-instance v1, Lym0;

    .line 163
    .line 164
    invoke-direct {v1, p0, p3}, Lym0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;B)V

    .line 165
    .line 166
    .line 167
    new-instance p3, Lym0;

    .line 168
    .line 169
    invoke-direct {p3, p0, p1}, Lym0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;B)V

    .line 170
    .line 171
    .line 172
    invoke-static {p0, p2, v0, v1, p3}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt;->createSelectionActionModeCallback(Landroid/widget/TextView;Lsy0;Lsy0;Lhz0;Lhz0;)Landroid/view/ActionMode$Callback;

    .line 173
    .line 174
    .line 175
    move-result-object p1

    .line 176
    invoke-virtual {p0, p1}, Lx9;->setCustomSelectionActionModeCallback(Landroid/view/ActionMode$Callback;)V

    .line 177
    .line 178
    .line 179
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

    .line 182
    :cond_1
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;I)V

    return-void
.end method

.method private static final _init_$lambda$0(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;)Ljava/util/List;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->contextMenuItemTexts:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method private static final _init_$lambda$1(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;)Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->selectionMenuConfig:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method private static final _init_$lambda$2(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Ljava/lang/String;II)Ln13;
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
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->onContextMenuItemPressCallback:Lhz0;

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

.method private static final _init_$lambda$3(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;II)Ln13;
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

.method private final applyContentBoxInset(I)V
    .locals 3

    .line 1
    invoke-static {p1}, Landroid/view/View$MeasureSpec;->getMode(I)I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/high16 v1, 0x40000000    # 2.0f

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-ne v0, v1, :cond_0

    .line 9
    .line 10
    sget-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/MeasurementStore;

    .line 11
    .line 12
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    invoke-virtual {v0, v1}, Lcom/swmansion/enriched/markdown/MeasurementStore;->contentBoxWidthPx(I)Ljava/lang/Float;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    if-eqz v0, :cond_0

    .line 21
    .line 22
    invoke-virtual {v0}, Ljava/lang/Number;->floatValue()F

    .line 23
    .line 24
    .line 25
    move-result v0

    .line 26
    float-to-double v0, v0

    .line 27
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 28
    .line 29
    .line 30
    move-result-wide v0

    .line 31
    double-to-float v0, v0

    .line 32
    float-to-int v0, v0

    .line 33
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 38
    .line 39
    .line 40
    move-result v1

    .line 41
    if-lez v1, :cond_0

    .line 42
    .line 43
    move-object v2, v0

    .line 44
    :cond_0
    invoke-static {p1}, Landroid/view/View$MeasureSpec;->getSize(I)I

    .line 45
    .line 46
    .line 47
    move-result p1

    .line 48
    if-eqz v2, :cond_2

    .line 49
    .line 50
    if-lez p1, :cond_2

    .line 51
    .line 52
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 53
    .line 54
    .line 55
    move-result v0

    .line 56
    sub-int v0, p1, v0

    .line 57
    .line 58
    const/4 v1, 0x0

    .line 59
    invoke-static {v0, v1, p1}, Lhw3;->c(III)I

    .line 60
    .line 61
    .line 62
    move-result p1

    .line 63
    iget v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->baseHorizontalPaddingLeft:I

    .line 64
    .line 65
    const/4 v2, 0x1

    .line 66
    invoke-direct {p0, v2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->resolvedBorderPx(Z)I

    .line 67
    .line 68
    .line 69
    move-result v2

    .line 70
    add-int/2addr v0, v2

    .line 71
    invoke-static {v0, v1, p1}, Lhw3;->c(III)I

    .line 72
    .line 73
    .line 74
    move-result v0

    .line 75
    sub-int/2addr p1, v0

    .line 76
    if-ltz p1, :cond_1

    .line 77
    .line 78
    move v1, p1

    .line 79
    :cond_1
    invoke-direct {p0, v0, v1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setHorizontalPadding(II)V

    .line 80
    .line 81
    .line 82
    return-void

    .line 83
    :cond_2
    iget p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->baseHorizontalPaddingLeft:I

    .line 84
    .line 85
    iget v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->baseHorizontalPaddingRight:I

    .line 86
    .line 87
    invoke-direct {p0, p1, v0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setHorizontalPadding(II)V

    .line 88
    .line 89
    .line 90
    return-void
.end method

.method private final applyInteractivity()V
    .locals 1

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->mdNumberOfLines:I

    .line 2
    .line 3
    if-lez v0, :cond_1

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/widget/TextView;->isTextSelectable()Z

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
    invoke-virtual {p0, v0}, Landroid/widget/TextView;->setTextIsSelectable(Z)V

    .line 13
    .line 14
    .line 15
    :cond_0
    const/4 v0, 0x0

    .line 16
    invoke-virtual {p0, v0}, Landroid/widget/TextView;->setMovementMethod(Landroid/text/method/MovementMethod;)V

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    :cond_1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->mdSelectable:Z

    .line 21
    .line 22
    invoke-static {p0, v0}, Lcom/swmansion/enriched/markdown/utils/text/view/TextViewSetupKt;->applySelectableState(Lx9;Z)V

    .line 23
    .line 24
    .line 25
    invoke-virtual {p0}, Landroid/widget/TextView;->getMovementMethod()Landroid/text/method/MovementMethod;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    instance-of v0, v0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;

    .line 30
    .line 31
    if-nez v0, :cond_2

    .line 32
    .line 33
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->Companion:Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod$Companion;

    .line 34
    .line 35
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod$Companion;->createInstance()Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;

    .line 36
    .line 37
    .line 38
    move-result-object v0

    .line 39
    invoke-virtual {p0, v0}, Landroid/widget/TextView;->setMovementMethod(Landroid/text/method/MovementMethod;)V

    .line 40
    .line 41
    .line 42
    :cond_2
    return-void
.end method

.method private final applyLineLimitToView()V
    .locals 2

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->mdNumberOfLines:I

    .line 2
    .line 3
    if-lez v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0, v0}, Landroid/widget/TextView;->setMaxLines(I)V

    .line 6
    .line 7
    .line 8
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/common/EllipsizeUtils;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/EllipsizeUtils;

    .line 9
    .line 10
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->mdEllipsizeMode:Ljava/lang/String;

    .line 11
    .line 12
    invoke-virtual {v0, v1}, Lcom/swmansion/enriched/markdown/utils/common/EllipsizeUtils;->resolveTruncateAt(Ljava/lang/String;)Landroid/text/TextUtils$TruncateAt;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    invoke-virtual {p0, v0}, Landroid/widget/TextView;->setEllipsize(Landroid/text/TextUtils$TruncateAt;)V

    .line 17
    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    const v0, 0x7fffffff

    .line 21
    .line 22
    .line 23
    invoke-virtual {p0, v0}, Landroid/widget/TextView;->setMaxLines(I)V

    .line 24
    .line 25
    .line 26
    const/4 v0, 0x0

    .line 27
    invoke-virtual {p0, v0}, Landroid/widget/TextView;->setEllipsize(Landroid/text/TextUtils$TruncateAt;)V

    .line 28
    .line 29
    .line 30
    :goto_0
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->applyInteractivity()V

    .line 31
    .line 32
    .line 33
    return-void
.end method

.method private final applyRenderedText(Ljava/lang/CharSequence;)V
    .locals 5

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->previousTextLength:I

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->markdownStyle:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 4
    .line 5
    if-eqz v1, :cond_0

    .line 6
    .line 7
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getParagraphStyle()Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    if-eqz v1, :cond_0

    .line 12
    .line 13
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->getFontSize()F

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    const/4 v2, 0x0

    .line 18
    invoke-virtual {p0, v2, v1}, Lx9;->setTextSize(IF)V

    .line 19
    .line 20
    .line 21
    :cond_0
    invoke-virtual {p0, p1}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 22
    .line 23
    .line 24
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->applyInteractivity()V

    .line 25
    .line 26
    .line 27
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->renderer:Lcom/swmansion/enriched/markdown/renderer/Renderer;

    .line 28
    .line 29
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/renderer/Renderer;->getCollectedImageSpans()Ljava/util/List;

    .line 30
    .line 31
    .line 32
    move-result-object v1

    .line 33
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 34
    .line 35
    .line 36
    move-result-object v1

    .line 37
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 38
    .line 39
    .line 40
    move-result v2

    .line 41
    if-eqz v2, :cond_1

    .line 42
    .line 43
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    move-result-object v2

    .line 47
    check-cast v2, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 48
    .line 49
    const/4 v3, 0x2

    .line 50
    const/4 v4, 0x0

    .line 51
    invoke-static {v2, p0, v4, v3, v4}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->registerTextView$default(Lcom/swmansion/enriched/markdown/spans/ImageSpan;Landroid/widget/TextView;Lsy0;ILjava/lang/Object;)V

    .line 52
    .line 53
    .line 54
    goto :goto_0

    .line 55
    :cond_1
    sget-object v1, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->Companion:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer$Companion;

    .line 56
    .line 57
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->getSpoilerOverlayDrawer()Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;

    .line 58
    .line 59
    .line 60
    move-result-object v2

    .line 61
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->spoilerOverlay:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 62
    .line 63
    invoke-virtual {v1, p0, p1, v2, v3}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer$Companion;->setupIfNeeded(Landroid/widget/TextView;Ljava/lang/CharSequence;Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;)Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;

    .line 64
    .line 65
    .line 66
    move-result-object v1

    .line 67
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->spoilerOverlayDrawer:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;

    .line 68
    .line 69
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->layoutManager:Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextLayoutManager;

    .line 70
    .line 71
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextLayoutManager;->invalidateLayout()V

    .line 72
    .line 73
    .line 74
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;->getAccessibilityHelper()Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;

    .line 75
    .line 76
    .line 77
    move-result-object v1

    .line 78
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->invalidateAccessibilityItems()V

    .line 79
    .line 80
    .line 81
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->streamingAnimation:Z

    .line 82
    .line 83
    if-eqz v1, :cond_4

    .line 84
    .line 85
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->fadeAnimator:Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;

    .line 86
    .line 87
    if-nez v1, :cond_2

    .line 88
    .line 89
    new-instance v1, Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;

    .line 90
    .line 91
    invoke-direct {v1, p0}, Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;-><init>(Landroid/widget/TextView;)V

    .line 92
    .line 93
    .line 94
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->fadeAnimator:Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;

    .line 95
    .line 96
    :cond_2
    if-eqz v1, :cond_3

    .line 97
    .line 98
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 99
    .line 100
    .line 101
    move-result v2

    .line 102
    invoke-virtual {v1, v0, v2}, Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;->animate(II)V

    .line 103
    .line 104
    .line 105
    :cond_3
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 106
    .line 107
    .line 108
    move-result p1

    .line 109
    iput p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->previousTextLength:I

    .line 110
    .line 111
    :cond_4
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->selectionColor:Ljava/lang/Integer;

    .line 112
    .line 113
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->selectionHandleColor:Ljava/lang/Integer;

    .line 114
    .line 115
    invoke-static {p0, p1, v0}, Lcom/swmansion/enriched/markdown/utils/text/view/TextSelectionColorsKt;->applySelectionColors(Landroid/widget/TextView;Ljava/lang/Integer;Ljava/lang/Integer;)V

    .line 116
    .line 117
    .line 118
    return-void
.end method

.method public static synthetic d(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;)Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->_init_$lambda$1(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;)Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic e(JLcom/swmansion/enriched/markdown/EnrichedMarkdownText;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->scheduleRender$lambda$0$2(JLcom/swmansion/enriched/markdown/EnrichedMarkdownText;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic f(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;II)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->_init_$lambda$3(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;II)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic g(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;)Ljava/util/List;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->_init_$lambda$0(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;)Ljava/util/List;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final glyphBand(IIILandroid/text/TextPaint;)Li12;
    .locals 7
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(III",
            "Landroid/text/TextPaint;",
            ")",
            "Li12;"
        }
    .end annotation

    .line 1
    invoke-virtual {p0}, Lx9;->getText()Ljava/lang/CharSequence;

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
    return-object v1

    .line 9
    :cond_0
    invoke-interface {v0, p2, p3}, Ljava/lang/CharSequence;->subSequence(II)Ljava/lang/CharSequence;

    .line 10
    .line 11
    .line 12
    move-result-object v2

    .line 13
    invoke-static {v2}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 14
    .line 15
    .line 16
    move-result v2

    .line 17
    if-eqz v2, :cond_1

    .line 18
    .line 19
    return-object v1

    .line 20
    :cond_1
    invoke-virtual {p0}, Landroid/widget/TextView;->getLayout()Landroid/text/Layout;

    .line 21
    .line 22
    .line 23
    move-result-object v2

    .line 24
    if-nez v2, :cond_2

    .line 25
    .line 26
    return-object v1

    .line 27
    :cond_2
    invoke-virtual {p0}, Landroid/widget/TextView;->getPaint()Landroid/text/TextPaint;

    .line 28
    .line 29
    .line 30
    move-result-object v3

    .line 31
    invoke-virtual {p4, v3}, Landroid/text/TextPaint;->set(Landroid/text/TextPaint;)V

    .line 32
    .line 33
    .line 34
    instance-of v3, v0, Landroid/text/Spanned;

    .line 35
    .line 36
    if-eqz v3, :cond_3

    .line 37
    .line 38
    move-object v1, v0

    .line 39
    check-cast v1, Landroid/text/Spanned;

    .line 40
    .line 41
    :cond_3
    if-eqz v1, :cond_5

    .line 42
    .line 43
    const-class v0, Landroid/text/style/MetricAffectingSpan;

    .line 44
    .line 45
    invoke-interface {v1, p2, p3, v0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    move-result-object v0

    .line 49
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 50
    .line 51
    .line 52
    check-cast v0, [Landroid/text/style/MetricAffectingSpan;

    .line 53
    .line 54
    array-length v3, v0

    .line 55
    const/4 v4, 0x0

    .line 56
    move v5, v4

    .line 57
    :goto_0
    if-ge v5, v3, :cond_4

    .line 58
    .line 59
    aget-object v6, v0, v5

    .line 60
    .line 61
    invoke-virtual {v6, p4}, Landroid/text/style/MetricAffectingSpan;->updateMeasureState(Landroid/text/TextPaint;)V

    .line 62
    .line 63
    .line 64
    add-int/lit8 v5, v5, 0x1

    .line 65
    .line 66
    goto :goto_0

    .line 67
    :cond_4
    const-class v0, Landroid/text/style/CharacterStyle;

    .line 68
    .line 69
    invoke-interface {v1, p2, p3, v0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 70
    .line 71
    .line 72
    move-result-object p2

    .line 73
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 74
    .line 75
    .line 76
    check-cast p2, [Landroid/text/style/CharacterStyle;

    .line 77
    .line 78
    array-length p3, p2

    .line 79
    :goto_1
    if-ge v4, p3, :cond_5

    .line 80
    .line 81
    aget-object v0, p2, v4

    .line 82
    .line 83
    invoke-virtual {v0, p4}, Landroid/text/style/CharacterStyle;->updateDrawState(Landroid/text/TextPaint;)V

    .line 84
    .line 85
    .line 86
    add-int/lit8 v4, v4, 0x1

    .line 87
    .line 88
    goto :goto_1

    .line 89
    :cond_5
    invoke-virtual {p4}, Landroid/graphics/Paint;->getFontMetricsInt()Landroid/graphics/Paint$FontMetricsInt;

    .line 90
    .line 91
    .line 92
    move-result-object p2

    .line 93
    invoke-virtual {v2, p1}, Landroid/text/Layout;->getLineBaseline(I)I

    .line 94
    .line 95
    .line 96
    move-result p1

    .line 97
    int-to-float p1, p1

    .line 98
    invoke-virtual {p0}, Landroid/widget/TextView;->getTotalPaddingTop()I

    .line 99
    .line 100
    .line 101
    move-result p0

    .line 102
    int-to-float p0, p0

    .line 103
    add-float/2addr p1, p0

    .line 104
    iget p0, p2, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 105
    .line 106
    int-to-float p0, p0

    .line 107
    add-float/2addr p0, p1

    .line 108
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 109
    .line 110
    .line 111
    move-result-object p0

    .line 112
    iget p2, p2, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 113
    .line 114
    int-to-float p2, p2

    .line 115
    add-float/2addr p1, p2

    .line 116
    invoke-static {p1}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 117
    .line 118
    .line 119
    move-result-object p1

    .line 120
    new-instance p2, Li12;

    .line 121
    .line 122
    invoke-direct {p2, p0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 123
    .line 124
    .line 125
    return-object p2
.end method

.method public static synthetic h(JLcom/swmansion/enriched/markdown/EnrichedMarkdownText;Landroid/text/SpannableStringBuilder;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->scheduleRender$lambda$0$1(JLcom/swmansion/enriched/markdown/EnrichedMarkdownText;Landroid/text/SpannableStringBuilder;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic i(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Ljava/lang/String;Z)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->latexErrorReporter$lambda$0(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Ljava/lang/String;Z)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic j(JLcom/swmansion/enriched/markdown/EnrichedMarkdownText;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->scheduleRender$lambda$0$0$0(JLcom/swmansion/enriched/markdown/EnrichedMarkdownText;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic k(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Ljava/lang/String;II)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->_init_$lambda$2(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Ljava/lang/String;II)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic l(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/styles/StyleConfig;J)V
    .locals 0

    .line 1
    invoke-static/range {p0 .. p6}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->scheduleRender$lambda$0(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/styles/StyleConfig;J)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final latexErrorReporter$lambda$0(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Ljava/lang/String;Z)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    if-eqz p3, :cond_0

    .line 5
    .line 6
    const-string v0, "B "

    .line 7
    .line 8
    goto :goto_0

    .line 9
    :cond_0
    const-string v0, "I "

    .line 10
    .line 11
    :goto_0
    invoke-virtual {v0, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->reportedLatexErrors:Ljava/util/HashSet;

    .line 16
    .line 17
    invoke-virtual {v1, v0}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    if-eqz v0, :cond_1

    .line 22
    .line 23
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->onLatexErrorCallback:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    .line 24
    .line 25
    if-eqz p0, :cond_1

    .line 26
    .line 27
    invoke-interface {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;->report(Ljava/lang/String;Ljava/lang/String;Z)V

    .line 28
    .line 29
    .line 30
    :cond_1
    return-void
.end method

.method private final recreateStyleConfig()V
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->markdownStyleMap:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    new-instance v1, Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 6
    .line 7
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    iget-boolean v3, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->allowFontScaling:Z

    .line 15
    .line 16
    iget v4, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->maxFontSizeMultiplier:F

    .line 17
    .line 18
    invoke-direct {v1, v0, v2, v3, v4}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;-><init>(Lcom/facebook/react/bridge/ReadableMap;Landroid/content/Context;ZF)V

    .line 19
    .line 20
    .line 21
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->imageRequestHeaders:Ljava/util/Map;

    .line 22
    .line 23
    invoke-virtual {v1, v0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->setImageRequestHeaders(Ljava/util/Map;)V

    .line 24
    .line 25
    .line 26
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->linkPillContent:Ljava/util/Map;

    .line 27
    .line 28
    invoke-virtual {v1, v0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->setLinkPillContent(Ljava/util/Map;)V

    .line 29
    .line 30
    .line 31
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->markdownStyle:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 32
    .line 33
    invoke-direct {p0, v1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->updateJustificationMode(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)V

    .line 34
    .line 35
    .line 36
    :cond_0
    return-void
.end method

.method private final resolvedBorderPx(Z)I
    .locals 3

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getLayoutDirection()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    const/4 v2, 0x1

    .line 7
    if-eq v0, v2, :cond_0

    .line 8
    .line 9
    move v2, v1

    .line 10
    :cond_0
    if-eqz p1, :cond_1

    .line 11
    .line 12
    sget-object v0, Lcom/facebook/react/uimanager/style/LogicalEdge;->LEFT:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 13
    .line 14
    goto :goto_0

    .line 15
    :cond_1
    sget-object v0, Lcom/facebook/react/uimanager/style/LogicalEdge;->RIGHT:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 16
    .line 17
    :goto_0
    if-eq p1, v2, :cond_2

    .line 18
    .line 19
    sget-object p1, Lcom/facebook/react/uimanager/style/LogicalEdge;->START:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 20
    .line 21
    goto :goto_1

    .line 22
    :cond_2
    sget-object p1, Lcom/facebook/react/uimanager/style/LogicalEdge;->END:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 23
    .line 24
    :goto_1
    invoke-static {p0, v0}, Lcom/facebook/react/uimanager/BackgroundStyleApplicator;->getBorderWidth(Landroid/view/View;Lcom/facebook/react/uimanager/style/LogicalEdge;)Ljava/lang/Float;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    if-eqz v0, :cond_3

    .line 29
    .line 30
    invoke-virtual {v0}, Ljava/lang/Float;->floatValue()F

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    goto :goto_2

    .line 35
    :cond_3
    invoke-static {p0, p1}, Lcom/facebook/react/uimanager/BackgroundStyleApplicator;->getBorderWidth(Landroid/view/View;Lcom/facebook/react/uimanager/style/LogicalEdge;)Ljava/lang/Float;

    .line 36
    .line 37
    .line 38
    move-result-object p1

    .line 39
    if-eqz p1, :cond_4

    .line 40
    .line 41
    invoke-virtual {p1}, Ljava/lang/Float;->floatValue()F

    .line 42
    .line 43
    .line 44
    move-result p0

    .line 45
    goto :goto_2

    .line 46
    :cond_4
    sget-object p1, Lcom/facebook/react/uimanager/style/LogicalEdge;->ALL:Lcom/facebook/react/uimanager/style/LogicalEdge;

    .line 47
    .line 48
    invoke-static {p0, p1}, Lcom/facebook/react/uimanager/BackgroundStyleApplicator;->getBorderWidth(Landroid/view/View;Lcom/facebook/react/uimanager/style/LogicalEdge;)Ljava/lang/Float;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    if-eqz p0, :cond_6

    .line 53
    .line 54
    invoke-virtual {p0}, Ljava/lang/Float;->floatValue()F

    .line 55
    .line 56
    .line 57
    move-result p0

    .line 58
    :goto_2
    invoke-static {p0}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(F)F

    .line 59
    .line 60
    .line 61
    move-result p0

    .line 62
    invoke-static {p0}, Lhj3;->b(F)I

    .line 63
    .line 64
    .line 65
    move-result p0

    .line 66
    if-gez p0, :cond_5

    .line 67
    .line 68
    return v1

    .line 69
    :cond_5
    return p0

    .line 70
    :cond_6
    return v1
.end method

.method private final scheduleRender()V
    .locals 9

    .line 1
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->markdownStyle:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 2
    .line 3
    if-eqz v5, :cond_0

    .line 4
    .line 5
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->currentMarkdown:Ljava/lang/String;

    .line 6
    .line 7
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-nez v0, :cond_1

    .line 12
    .line 13
    :cond_0
    return-void

    .line 14
    :cond_1
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->linkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 15
    .line 16
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->inlineCodeLinkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 17
    .line 18
    iget-wide v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->currentRenderId:J

    .line 19
    .line 20
    const-wide/16 v6, 0x1

    .line 21
    .line 22
    add-long/2addr v6, v0

    .line 23
    iput-wide v6, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->currentRenderId:J

    .line 24
    .line 25
    iget-object v8, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->executor:Ljava/util/concurrent/ExecutorService;

    .line 26
    .line 27
    new-instance v0, Lzm0;

    .line 28
    .line 29
    move-object v1, p0

    .line 30
    invoke-direct/range {v0 .. v7}, Lzm0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/styles/StyleConfig;J)V

    .line 31
    .line 32
    .line 33
    invoke-interface {v8, v0}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 34
    .line 35
    .line 36
    return-void
.end method

.method private static final scheduleRender$lambda$0(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/styles/StyleConfig;J)V
    .locals 13

    .line 1
    move-wide/from16 v1, p5

    .line 2
    .line 3
    :try_start_0
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->parser:Lcom/swmansion/enriched/markdown/parser/Parser;

    .line 4
    .line 5
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->md4cFlags:Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 6
    .line 7
    iget-boolean v6, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->isGFM:Z

    .line 8
    .line 9
    const/16 v11, 0x60

    .line 10
    .line 11
    const/4 v12, 0x0

    .line 12
    const/4 v9, 0x0

    .line 13
    const/4 v10, 0x0

    .line 14
    move-object v4, p1

    .line 15
    move-object v7, p2

    .line 16
    move-object/from16 v8, p3

    .line 17
    .line 18
    invoke-static/range {v3 .. v12}, Lcom/swmansion/enriched/markdown/parser/Parser;->parseMarkdown$default(Lcom/swmansion/enriched/markdown/parser/Parser;Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/Md4cFlags;ZLcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Ljava/util/Set;ZILjava/lang/Object;)Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    if-nez p1, :cond_0

    .line 23
    .line 24
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->mainHandler:Landroid/os/Handler;

    .line 25
    .line 26
    new-instance p2, Lan0;

    .line 27
    .line 28
    const/4 v0, 0x0

    .line 29
    invoke-direct {p2, v1, v2, p0, v0}, Lan0;-><init>(JLcom/swmansion/enriched/markdown/EnrichedMarkdownText;B)V

    .line 30
    .line 31
    .line 32
    invoke-virtual {p1, p2}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 33
    .line 34
    .line 35
    return-void

    .line 36
    :cond_0
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->renderer:Lcom/swmansion/enriched/markdown/renderer/Renderer;

    .line 37
    .line 38
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 39
    .line 40
    .line 41
    move-result-object v0

    .line 42
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 43
    .line 44
    .line 45
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->latexErrorReporter:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    .line 46
    .line 47
    move-object/from16 v4, p4

    .line 48
    .line 49
    invoke-virtual {p2, v4, v0, v3}, Lcom/swmansion/enriched/markdown/renderer/Renderer;->configure(Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;)V

    .line 50
    .line 51
    .line 52
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->renderer:Lcom/swmansion/enriched/markdown/renderer/Renderer;

    .line 53
    .line 54
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->onLinkPressCallback:Lkotlin/jvm/functions/Function1;

    .line 55
    .line 56
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->onLinkLongPressCallback:Lkotlin/jvm/functions/Function1;

    .line 57
    .line 58
    invoke-virtual {p2, p1, v0, v3}, Lcom/swmansion/enriched/markdown/renderer/Renderer;->renderDocument(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;)Landroid/text/SpannableStringBuilder;

    .line 59
    .line 60
    .line 61
    move-result-object p1

    .line 62
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->mainHandler:Landroid/os/Handler;

    .line 63
    .line 64
    new-instance v0, Lmq;

    .line 65
    .line 66
    invoke-direct {v0, v1, v2, p0, p1}, Lmq;-><init>(JLcom/swmansion/enriched/markdown/EnrichedMarkdownText;Landroid/text/SpannableStringBuilder;)V

    .line 67
    .line 68
    .line 69
    invoke-virtual {p2, v0}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 70
    .line 71
    .line 72
    return-void

    .line 73
    :catch_0
    move-exception v0

    .line 74
    move-object p1, v0

    .line 75
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 76
    .line 77
    .line 78
    move-result-object p2

    .line 79
    new-instance v0, Ljava/lang/StringBuilder;

    .line 80
    .line 81
    const-string v3, "Render failed: "

    .line 82
    .line 83
    invoke-direct {v0, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 84
    .line 85
    .line 86
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 87
    .line 88
    .line 89
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 90
    .line 91
    .line 92
    move-result-object p2

    .line 93
    const-string v0, "EnrichedMarkdownMeasure"

    .line 94
    .line 95
    invoke-static {v0, p2, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 96
    .line 97
    .line 98
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->mainHandler:Landroid/os/Handler;

    .line 99
    .line 100
    new-instance p2, Lan0;

    .line 101
    .line 102
    const/4 v0, 0x1

    .line 103
    invoke-direct {p2, v1, v2, p0, v0}, Lan0;-><init>(JLcom/swmansion/enriched/markdown/EnrichedMarkdownText;B)V

    .line 104
    .line 105
    .line 106
    invoke-virtual {p1, p2}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 107
    .line 108
    .line 109
    return-void
.end method

.method private static final scheduleRender$lambda$0$0$0(JLcom/swmansion/enriched/markdown/EnrichedMarkdownText;)V
    .locals 2

    .line 1
    iget-wide v0, p2, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->currentRenderId:J

    .line 2
    .line 3
    cmp-long p0, p0, v0

    .line 4
    .line 5
    if-nez p0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p2}, Landroid/view/View;->isAttachedToWindow()Z

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    const-string p0, ""

    .line 14
    .line 15
    invoke-virtual {p2, p0}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 16
    .line 17
    .line 18
    :cond_0
    return-void
.end method

.method private static final scheduleRender$lambda$0$1(JLcom/swmansion/enriched/markdown/EnrichedMarkdownText;Landroid/text/SpannableStringBuilder;)V
    .locals 2

    .line 1
    iget-wide v0, p2, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->currentRenderId:J

    .line 2
    .line 3
    cmp-long p0, p0, v0

    .line 4
    .line 5
    if-nez p0, :cond_1

    .line 6
    .line 7
    invoke-virtual {p2}, Landroid/view/View;->isAttachedToWindow()Z

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    invoke-direct {p2, p3}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->applyRenderedText(Ljava/lang/CharSequence;)V

    .line 14
    .line 15
    .line 16
    return-void

    .line 17
    :cond_0
    iput-object p3, p2, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->pendingStyledText:Ljava/lang/CharSequence;

    .line 18
    .line 19
    :cond_1
    return-void
.end method

.method private static final scheduleRender$lambda$0$2(JLcom/swmansion/enriched/markdown/EnrichedMarkdownText;)V
    .locals 2

    .line 1
    iget-wide v0, p2, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->currentRenderId:J

    .line 2
    .line 3
    cmp-long p0, p0, v0

    .line 4
    .line 5
    if-nez p0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p2}, Landroid/view/View;->isAttachedToWindow()Z

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    const-string p0, ""

    .line 14
    .line 15
    invoke-virtual {p2, p0}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 16
    .line 17
    .line 18
    :cond_0
    return-void
.end method

.method private final scheduleRenderIfNeeded()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->currentMarkdown:Ljava/lang/String;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-lez v0, :cond_0

    .line 8
    .line 9
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->scheduleRender()V

    .line 10
    .line 11
    .line 12
    :cond_0
    return-void
.end method

.method private final selectionClearRects()Ljava/util/List;
    .locals 12
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Landroid/graphics/RectF;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p0}, Lx9;->getText()Ljava/lang/CharSequence;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    instance-of v1, v0, Landroid/text/Spanned;

    .line 6
    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    check-cast v0, Landroid/text/Spanned;

    .line 10
    .line 11
    goto :goto_0

    .line 12
    :cond_0
    const/4 v0, 0x0

    .line 13
    :goto_0
    sget-object v1, Lvk0;->W:Lvk0;

    .line 14
    .line 15
    if-nez v0, :cond_1

    .line 16
    .line 17
    return-object v1

    .line 18
    :cond_1
    invoke-virtual {p0}, Landroid/widget/TextView;->getLayout()Landroid/text/Layout;

    .line 19
    .line 20
    .line 21
    move-result-object v2

    .line 22
    if-nez v2, :cond_2

    .line 23
    .line 24
    return-object v1

    .line 25
    :cond_2
    invoke-static {v0}, Landroid/text/Selection;->getSelectionStart(Ljava/lang/CharSequence;)I

    .line 26
    .line 27
    .line 28
    move-result v3

    .line 29
    invoke-static {v0}, Landroid/text/Selection;->getSelectionEnd(Ljava/lang/CharSequence;)I

    .line 30
    .line 31
    .line 32
    move-result v0

    .line 33
    if-ltz v3, :cond_6

    .line 34
    .line 35
    if-le v0, v3, :cond_6

    .line 36
    .line 37
    new-instance v1, Ljava/util/ArrayList;

    .line 38
    .line 39
    const/16 v4, 0x8

    .line 40
    .line 41
    invoke-direct {v1, v4}, Ljava/util/ArrayList;-><init>(I)V

    .line 42
    .line 43
    .line 44
    new-instance v4, Landroid/text/TextPaint;

    .line 45
    .line 46
    invoke-virtual {p0}, Landroid/widget/TextView;->getPaint()Landroid/text/TextPaint;

    .line 47
    .line 48
    .line 49
    move-result-object v5

    .line 50
    invoke-direct {v4, v5}, Landroid/text/TextPaint;-><init>(Landroid/graphics/Paint;)V

    .line 51
    .line 52
    .line 53
    invoke-virtual {v2, v3}, Landroid/text/Layout;->getLineForOffset(I)I

    .line 54
    .line 55
    .line 56
    move-result v3

    .line 57
    add-int/lit8 v0, v0, -0x1

    .line 58
    .line 59
    invoke-virtual {v2, v0}, Landroid/text/Layout;->getLineForOffset(I)I

    .line 60
    .line 61
    .line 62
    move-result v0

    .line 63
    if-gt v3, v0, :cond_6

    .line 64
    .line 65
    :goto_1
    if-ltz v3, :cond_5

    .line 66
    .line 67
    invoke-virtual {v2}, Landroid/text/Layout;->getLineCount()I

    .line 68
    .line 69
    .line 70
    move-result v5

    .line 71
    if-ge v3, v5, :cond_5

    .line 72
    .line 73
    invoke-virtual {v2, v3}, Landroid/text/Layout;->getLineTop(I)I

    .line 74
    .line 75
    .line 76
    move-result v5

    .line 77
    int-to-float v5, v5

    .line 78
    invoke-virtual {p0}, Landroid/widget/TextView;->getTotalPaddingTop()I

    .line 79
    .line 80
    .line 81
    move-result v6

    .line 82
    int-to-float v6, v6

    .line 83
    add-float/2addr v5, v6

    .line 84
    invoke-virtual {v2, v3}, Landroid/text/Layout;->getLineBottom(I)I

    .line 85
    .line 86
    .line 87
    move-result v6

    .line 88
    int-to-float v6, v6

    .line 89
    invoke-virtual {p0}, Landroid/widget/TextView;->getTotalPaddingTop()I

    .line 90
    .line 91
    .line 92
    move-result v7

    .line 93
    int-to-float v7, v7

    .line 94
    add-float/2addr v6, v7

    .line 95
    invoke-virtual {v2, v3}, Landroid/text/Layout;->getLineStart(I)I

    .line 96
    .line 97
    .line 98
    move-result v7

    .line 99
    invoke-virtual {v2, v3}, Landroid/text/Layout;->getLineEnd(I)I

    .line 100
    .line 101
    .line 102
    move-result v8

    .line 103
    invoke-direct {p0, v3, v7, v8, v4}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->glyphBand(IIILandroid/text/TextPaint;)Li12;

    .line 104
    .line 105
    .line 106
    move-result-object v7

    .line 107
    const/4 v8, 0x0

    .line 108
    if-nez v7, :cond_3

    .line 109
    .line 110
    new-instance v7, Landroid/graphics/RectF;

    .line 111
    .line 112
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 113
    .line 114
    .line 115
    move-result v9

    .line 116
    int-to-float v9, v9

    .line 117
    invoke-direct {v7, v8, v5, v9, v6}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 118
    .line 119
    .line 120
    invoke-virtual {v1, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 121
    .line 122
    .line 123
    goto :goto_2

    .line 124
    :cond_3
    iget-object v9, v7, Li12;->X:Ljava/lang/Object;

    .line 125
    .line 126
    iget-object v7, v7, Li12;->W:Ljava/lang/Object;

    .line 127
    .line 128
    move-object v10, v7

    .line 129
    check-cast v10, Ljava/lang/Number;

    .line 130
    .line 131
    invoke-virtual {v10}, Ljava/lang/Number;->floatValue()F

    .line 132
    .line 133
    .line 134
    move-result v10

    .line 135
    cmpl-float v10, v10, v5

    .line 136
    .line 137
    if-lez v10, :cond_4

    .line 138
    .line 139
    new-instance v10, Landroid/graphics/RectF;

    .line 140
    .line 141
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 142
    .line 143
    .line 144
    move-result v11

    .line 145
    int-to-float v11, v11

    .line 146
    check-cast v7, Ljava/lang/Number;

    .line 147
    .line 148
    invoke-virtual {v7}, Ljava/lang/Number;->floatValue()F

    .line 149
    .line 150
    .line 151
    move-result v7

    .line 152
    invoke-direct {v10, v8, v5, v11, v7}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 153
    .line 154
    .line 155
    invoke-virtual {v1, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 156
    .line 157
    .line 158
    :cond_4
    move-object v5, v9

    .line 159
    check-cast v5, Ljava/lang/Number;

    .line 160
    .line 161
    invoke-virtual {v5}, Ljava/lang/Number;->floatValue()F

    .line 162
    .line 163
    .line 164
    move-result v5

    .line 165
    cmpg-float v5, v5, v6

    .line 166
    .line 167
    if-gez v5, :cond_5

    .line 168
    .line 169
    new-instance v5, Landroid/graphics/RectF;

    .line 170
    .line 171
    check-cast v9, Ljava/lang/Number;

    .line 172
    .line 173
    invoke-virtual {v9}, Ljava/lang/Number;->floatValue()F

    .line 174
    .line 175
    .line 176
    move-result v7

    .line 177
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 178
    .line 179
    .line 180
    move-result v9

    .line 181
    int-to-float v9, v9

    .line 182
    invoke-direct {v5, v8, v7, v9, v6}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 183
    .line 184
    .line 185
    invoke-virtual {v1, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 186
    .line 187
    .line 188
    :cond_5
    :goto_2
    if-eq v3, v0, :cond_6

    .line 189
    .line 190
    add-int/lit8 v3, v3, 0x1

    .line 191
    .line 192
    goto :goto_1

    .line 193
    :cond_6
    return-object v1
.end method

.method private final setHorizontalPadding(II)V
    .locals 2

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getPaddingLeft()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-ne p1, v0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p0}, Landroid/view/View;->getPaddingRight()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-ne p2, v0, :cond_0

    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    const/4 v0, 0x1

    .line 15
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->applyingContentBoxInset:Z

    .line 16
    .line 17
    invoke-virtual {p0}, Landroid/view/View;->getPaddingTop()I

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    invoke-virtual {p0}, Landroid/view/View;->getPaddingBottom()I

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    invoke-super {p0, p1, v0, p2, v1}, Landroid/view/View;->setPadding(IIII)V

    .line 26
    .line 27
    .line 28
    const/4 p1, 0x0

    .line 29
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->applyingContentBoxInset:Z

    .line 30
    .line 31
    return-void
.end method

.method private final stopSpoilerAnimations()V
    .locals 1

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->getSpoilerOverlayDrawer()Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;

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
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->spoilerOverlayDrawer:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;

    .line 12
    .line 13
    return-void
.end method

.method private final updateJustificationMode(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)V
    .locals 2

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v1, 0x1a

    .line 4
    .line 5
    if-lt v0, v1, :cond_2

    .line 6
    .line 7
    if-eqz p1, :cond_0

    .line 8
    .line 9
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getNeedsJustify()Z

    .line 10
    .line 11
    .line 12
    move-result p1

    .line 13
    const/4 v0, 0x1

    .line 14
    if-eq p1, v0, :cond_1

    .line 15
    .line 16
    :cond_0
    const/4 v0, 0x0

    .line 17
    :cond_1
    invoke-static {p0, v0}, Lk90;->z(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;I)V

    .line 18
    .line 19
    .line 20
    :cond_2
    return-void
.end method

.method private final updateMeasurementStoreFontScaling()V
    .locals 3

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/MeasurementStore;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->allowFontScaling:Z

    .line 8
    .line 9
    iget p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->maxFontSizeMultiplier:F

    .line 10
    .line 11
    invoke-virtual {v0, v1, v2, p0}, Lcom/swmansion/enriched/markdown/MeasurementStore;->updateFontScalingSettings(IZF)V

    .line 12
    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final cleanup()V
    .locals 4

    .line 1
    iget-wide v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->currentRenderId:J

    .line 2
    .line 3
    const-wide/16 v2, 0x1

    .line 4
    .line 5
    add-long/2addr v0, v2

    .line 6
    iput-wide v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->currentRenderId:J

    .line 7
    .line 8
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->executor:Ljava/util/concurrent/ExecutorService;

    .line 9
    .line 10
    invoke-interface {v0}, Ljava/util/concurrent/ExecutorService;->shutdownNow()Ljava/util/List;

    .line 11
    .line 12
    .line 13
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->mainHandler:Landroid/os/Handler;

    .line 14
    .line 15
    const/4 v1, 0x0

    .line 16
    invoke-virtual {v0, v1}, Landroid/os/Handler;->removeCallbacksAndMessages(Ljava/lang/Object;)V

    .line 17
    .line 18
    .line 19
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->pendingStyledText:Ljava/lang/CharSequence;

    .line 20
    .line 21
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->fadeAnimator:Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;

    .line 22
    .line 23
    if-eqz v0, :cond_0

    .line 24
    .line 25
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;->cancelAll()V

    .line 26
    .line 27
    .line 28
    :cond_0
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->fadeAnimator:Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;

    .line 29
    .line 30
    return-void
.end method

.method public final commitProps()V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->updateMeasurementStoreFontScaling()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public emitOnCodeBlockPress(Ljava/lang/String;Ljava/lang/String;)V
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
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->emitCodeBlockPress(Landroid/view/View;Ljava/lang/String;Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public emitOnImagePress(Ljava/lang/String;Ljava/lang/String;)V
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
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkEventsKt;->emitImagePressEvent(Landroid/view/View;Ljava/lang/String;Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final emitOnLinkLongPress(Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkEventsKt;->emitLinkLongPressEvent(Landroid/view/View;Ljava/lang/String;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public final emitOnLinkPress(Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkEventsKt;->emitLinkPressEvent(Landroid/view/View;Ljava/lang/String;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public emitOnTextPress(ILjava/lang/String;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkEventsKt;->emitTextPressEvent(Landroid/view/View;ILjava/lang/String;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public getCodeBlockPressEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->codeBlockPressEnabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getCurrentMarkdown()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->currentMarkdown:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public getImagePressEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->imagePressEnabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getLayoutManager()Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextLayoutManager;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->layoutManager:Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextLayoutManager;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMarkdownStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->markdownStyle:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMd4cFlags()Lcom/swmansion/enriched/markdown/parser/Md4cFlags;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->md4cFlags:Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOnContextMenuItemPressCallback()Lhz0;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lhz0;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->onContextMenuItemPressCallback:Lhz0;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSpoilerOverlay()Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->spoilerOverlay:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 2
    .line 3
    return-object p0
.end method

.method public getSpoilerOverlayDrawer()Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->spoilerOverlayDrawer:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getStateWrapper()Lcom/facebook/react/uimanager/StateWrapper;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->stateWrapper:Lcom/facebook/react/uimanager/StateWrapper;

    .line 2
    .line 3
    return-object p0
.end method

.method public getTextPressEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->textPressEnabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public onAttachedToWindow()V
    .locals 2

    .line 1
    invoke-super {p0}, Landroid/view/View;->onAttachedToWindow()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->pendingStyledText:Ljava/lang/CharSequence;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    const/4 v1, 0x0

    .line 9
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->pendingStyledText:Ljava/lang/CharSequence;

    .line 10
    .line 11
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->applyRenderedText(Ljava/lang/CharSequence;)V

    .line 12
    .line 13
    .line 14
    :cond_0
    return-void
.end method

.method public onConfigurationChanged(Landroid/content/res/Configuration;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-super {p0, p1}, Landroid/view/View;->onConfigurationChanged(Landroid/content/res/Configuration;)V

    .line 5
    .line 6
    .line 7
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->allowFontScaling:Z

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    iget p1, p1, Landroid/content/res/Configuration;->fontScale:F

    .line 12
    .line 13
    iget v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->lastKnownFontScale:F

    .line 14
    .line 15
    cmpg-float v0, p1, v0

    .line 16
    .line 17
    if-eqz v0, :cond_0

    .line 18
    .line 19
    iput p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->lastKnownFontScale:F

    .line 20
    .line 21
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->recreateStyleConfig()V

    .line 22
    .line 23
    .line 24
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->scheduleRenderIfNeeded()V

    .line 25
    .line 26
    .line 27
    :cond_0
    return-void
.end method

.method public onDetachedFromWindow()V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->stopSpoilerAnimations()V

    .line 2
    .line 3
    .line 4
    invoke-super {p0}, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;->onDetachedFromWindow()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public onDraw(Landroid/graphics/Canvas;)V
    .locals 8

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->selectionClearRects()Ljava/util/List;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-virtual {p0}, Landroid/widget/TextView;->getLayout()Landroid/text/Layout;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    if-nez v2, :cond_2

    .line 17
    .line 18
    if-eqz v1, :cond_2

    .line 19
    .line 20
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 21
    .line 22
    .line 23
    move-result v1

    .line 24
    int-to-float v5, v1

    .line 25
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    int-to-float v6, v1

    .line 30
    const/4 v7, 0x0

    .line 31
    const/4 v3, 0x0

    .line 32
    const/4 v4, 0x0

    .line 33
    move-object v2, p1

    .line 34
    invoke-virtual/range {v2 .. v7}, Landroid/graphics/Canvas;->saveLayer(FFFFLandroid/graphics/Paint;)I

    .line 35
    .line 36
    .line 37
    move-result p1

    .line 38
    invoke-super {p0, v2}, Landroid/view/View;->onDraw(Landroid/graphics/Canvas;)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->getSpoilerOverlayDrawer()Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;

    .line 42
    .line 43
    .line 44
    move-result-object v1

    .line 45
    if-eqz v1, :cond_0

    .line 46
    .line 47
    invoke-virtual {v1, v2}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->draw(Landroid/graphics/Canvas;)V

    .line 48
    .line 49
    .line 50
    :cond_0
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 51
    .line 52
    .line 53
    move-result-object v0

    .line 54
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 55
    .line 56
    .line 57
    move-result v1

    .line 58
    if-eqz v1, :cond_1

    .line 59
    .line 60
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    move-result-object v1

    .line 64
    check-cast v1, Landroid/graphics/RectF;

    .line 65
    .line 66
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->spacingClearPaint:Landroid/graphics/Paint;

    .line 67
    .line 68
    invoke-virtual {v2, v1, v3}, Landroid/graphics/Canvas;->drawRect(Landroid/graphics/RectF;Landroid/graphics/Paint;)V

    .line 69
    .line 70
    .line 71
    goto :goto_0

    .line 72
    :cond_1
    invoke-virtual {v2, p1}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 73
    .line 74
    .line 75
    return-void

    .line 76
    :cond_2
    move-object v2, p1

    .line 77
    invoke-super {p0, v2}, Landroid/view/View;->onDraw(Landroid/graphics/Canvas;)V

    .line 78
    .line 79
    .line 80
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->getSpoilerOverlayDrawer()Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;

    .line 81
    .line 82
    .line 83
    move-result-object p0

    .line 84
    if-eqz p0, :cond_3

    .line 85
    .line 86
    invoke-virtual {p0, v2}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlayDrawer;->draw(Landroid/graphics/Canvas;)V

    .line 87
    .line 88
    .line 89
    :cond_3
    return-void
.end method

.method public onMeasure(II)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->applyContentBoxInset(I)V

    .line 2
    .line 3
    .line 4
    invoke-super {p0, p1, p2}, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;->onMeasure(II)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public onTouchEvent(Landroid/view/MotionEvent;)Z
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->checkboxTouchHelper:Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;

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
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;->getAccessibilityHelper()Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->setLabels(Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public final setAllowFontScaling(Z)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->allowFontScaling:Z

    .line 2
    .line 3
    if-ne v0, p1, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->allowFontScaling:Z

    .line 7
    .line 8
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->updateMeasurementStoreFontScaling()V

    .line 9
    .line 10
    .line 11
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->recreateStyleConfig()V

    .line 12
    .line 13
    .line 14
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->scheduleRenderIfNeeded()V

    .line 15
    .line 16
    .line 17
    return-void
.end method

.method public final setAllowTrailingMargin(Z)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->allowTrailingMargin:Z

    .line 2
    .line 3
    if-ne v0, p1, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->allowTrailingMargin:Z

    .line 7
    .line 8
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->scheduleRenderIfNeeded()V

    .line 9
    .line 10
    .line 11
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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->contextMenuItemTexts:Ljava/util/List;

    .line 5
    .line 6
    return-void
.end method

.method public final setEnableCodeBlockPress(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->codeBlockPressEnabled:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setEnableImagePress(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->imagePressEnabled:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setEnableTaskListItemToggle(Z)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->checkboxTouchHelper:Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->setEnabled(Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final setEnableTextPress(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->textPressEnabled:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setImageRequestHeaders(Ljava/util/Map;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->imageRequestHeaders:Ljava/util/Map;

    .line 5
    .line 6
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->imageRequestHeaders:Ljava/util/Map;

    .line 14
    .line 15
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->markdownStyle:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 16
    .line 17
    if-eqz v0, :cond_1

    .line 18
    .line 19
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->setImageRequestHeaders(Ljava/util/Map;)V

    .line 20
    .line 21
    .line 22
    :cond_1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->scheduleRenderIfNeeded()V

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method public final setInlineCodeLinkRegex(Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->inlineCodeLinkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 2
    .line 3
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->inlineCodeLinkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 11
    .line 12
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->scheduleRenderIfNeeded()V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public final setIsGFM(Z)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->isGFM:Z

    .line 2
    .line 3
    if-ne v0, p1, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->isGFM:Z

    .line 7
    .line 8
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->scheduleRenderIfNeeded()V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public final setIsSelectable(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->mdSelectable:Z

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->applyInteractivity()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final setLinkPillContent(Ljava/util/Map;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/swmansion/enriched/markdown/styles/LinkPillContent;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->linkPillContent:Ljava/util/Map;

    .line 5
    .line 6
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->linkPillContent:Ljava/util/Map;

    .line 14
    .line 15
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->markdownStyle:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 16
    .line 17
    if-eqz v0, :cond_1

    .line 18
    .line 19
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->setLinkPillContent(Ljava/util/Map;)V

    .line 20
    .line 21
    .line 22
    :cond_1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->scheduleRenderIfNeeded()V

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method public final setLinkRegex(Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->linkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 2
    .line 3
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->linkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 11
    .line 12
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->scheduleRenderIfNeeded()V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public final setMarkdownContent(Ljava/lang/String;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->currentMarkdown:Ljava/lang/String;

    .line 5
    .line 6
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->currentMarkdown:Ljava/lang/String;

    .line 14
    .line 15
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->scheduleRender()V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public final setMarkdownEllipsizeMode(Ljava/lang/String;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->mdEllipsizeMode:Ljava/lang/String;

    .line 5
    .line 6
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->mdEllipsizeMode:Ljava/lang/String;

    .line 14
    .line 15
    sget-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/MeasurementStore;

    .line 16
    .line 17
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    invoke-virtual {v0, v1, p1}, Lcom/swmansion/enriched/markdown/MeasurementStore;->updateEllipsizeMode(ILjava/lang/String;)V

    .line 22
    .line 23
    .line 24
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->applyLineLimitToView()V

    .line 25
    .line 26
    .line 27
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 28
    .line 29
    .line 30
    move-result p1

    .line 31
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/MeasurementStore;->invalidate(I)V

    .line 32
    .line 33
    .line 34
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->scheduleRenderIfNeeded()V

    .line 35
    .line 36
    .line 37
    return-void
.end method

.method public final setMarkdownNumberOfLines(I)V
    .locals 2

    .line 1
    if-gez p1, :cond_0

    .line 2
    .line 3
    const/4 p1, 0x0

    .line 4
    :cond_0
    iget v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->mdNumberOfLines:I

    .line 5
    .line 6
    if-ne v0, p1, :cond_1

    .line 7
    .line 8
    return-void

    .line 9
    :cond_1
    iput p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->mdNumberOfLines:I

    .line 10
    .line 11
    sget-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/MeasurementStore;

    .line 12
    .line 13
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    invoke-virtual {v0, v1, p1}, Lcom/swmansion/enriched/markdown/MeasurementStore;->updateNumberOfLines(II)V

    .line 18
    .line 19
    .line 20
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->applyLineLimitToView()V

    .line 21
    .line 22
    .line 23
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 24
    .line 25
    .line 26
    move-result p1

    .line 27
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/MeasurementStore;->invalidate(I)V

    .line 28
    .line 29
    .line 30
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->scheduleRenderIfNeeded()V

    .line 31
    .line 32
    .line 33
    return-void
.end method

.method public final setMarkdownStyle(Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 4

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->markdownStyleMap:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->updateMeasurementStoreFontScaling()V

    .line 4
    .line 5
    .line 6
    if-eqz p1, :cond_0

    .line 7
    .line 8
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 9
    .line 10
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->allowFontScaling:Z

    .line 18
    .line 19
    iget v3, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->maxFontSizeMultiplier:F

    .line 20
    .line 21
    invoke-direct {v0, p1, v1, v2, v3}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;-><init>(Lcom/facebook/react/bridge/ReadableMap;Landroid/content/Context;ZF)V

    .line 22
    .line 23
    .line 24
    goto :goto_0

    .line 25
    :cond_0
    const/4 v0, 0x0

    .line 26
    :goto_0
    if-eqz v0, :cond_1

    .line 27
    .line 28
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->imageRequestHeaders:Ljava/util/Map;

    .line 29
    .line 30
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->setImageRequestHeaders(Ljava/util/Map;)V

    .line 31
    .line 32
    .line 33
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->linkPillContent:Ljava/util/Map;

    .line 34
    .line 35
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->setLinkPillContent(Ljava/util/Map;)V

    .line 36
    .line 37
    .line 38
    :cond_1
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->markdownStyle:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 39
    .line 40
    invoke-static {p1, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 41
    .line 42
    .line 43
    move-result p1

    .line 44
    if-eqz p1, :cond_2

    .line 45
    .line 46
    return-void

    .line 47
    :cond_2
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->markdownStyle:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 48
    .line 49
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->updateJustificationMode(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)V

    .line 50
    .line 51
    .line 52
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->scheduleRender()V

    .line 53
    .line 54
    .line 55
    return-void
.end method

.method public final setMaxFontSizeMultiplier(F)V
    .locals 1

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->maxFontSizeMultiplier:F

    .line 2
    .line 3
    cmpg-float v0, v0, p1

    .line 4
    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    iput p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->maxFontSizeMultiplier:F

    .line 9
    .line 10
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->updateMeasurementStoreFontScaling()V

    .line 11
    .line 12
    .line 13
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->recreateStyleConfig()V

    .line 14
    .line 15
    .line 16
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->scheduleRenderIfNeeded()V

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method public final setMd4cFlags(Lcom/swmansion/enriched/markdown/parser/Md4cFlags;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->md4cFlags:Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 5
    .line 6
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->md4cFlags:Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 14
    .line 15
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->scheduleRenderIfNeeded()V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public final setOnContextMenuItemPressCallback(Lhz0;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lhz0;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->onContextMenuItemPressCallback:Lhz0;

    .line 2
    .line 3
    return-void
.end method

.method public final setOnLatexErrorCallback(Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->onLatexErrorCallback:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    .line 5
    .line 6
    return-void
.end method

.method public final setOnLinkLongPressCallback(Lkotlin/jvm/functions/Function1;)V
    .locals 0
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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->onLinkLongPressCallback:Lkotlin/jvm/functions/Function1;

    .line 5
    .line 6
    return-void
.end method

.method public final setOnLinkPressCallback(Lkotlin/jvm/functions/Function1;)V
    .locals 0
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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->onLinkPressCallback:Lkotlin/jvm/functions/Function1;

    .line 5
    .line 6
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
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->checkboxTouchHelper:Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/interaction/CheckboxTouchHelper;->setOnCheckboxTap(Lkotlin/jvm/functions/Function3;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setPadding(IIII)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->applyingContentBoxInset:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    iput p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->baseHorizontalPaddingLeft:I

    .line 6
    .line 7
    iput p3, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->baseHorizontalPaddingRight:I

    .line 8
    .line 9
    :cond_0
    invoke-super {p0, p1, p2, p3, p4}, Landroid/view/View;->setPadding(IIII)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public final setSelectionColor(Ljava/lang/Integer;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->selectionColor:Ljava/lang/Integer;

    .line 2
    .line 3
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->selectionColor:Ljava/lang/Integer;

    .line 11
    .line 12
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->selectionHandleColor:Ljava/lang/Integer;

    .line 13
    .line 14
    invoke-static {p0, p1, v0}, Lcom/swmansion/enriched/markdown/utils/text/view/TextSelectionColorsKt;->applySelectionColors(Landroid/widget/TextView;Ljava/lang/Integer;Ljava/lang/Integer;)V

    .line 15
    .line 16
    .line 17
    return-void
.end method

.method public final setSelectionHandleColor(Ljava/lang/Integer;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->selectionHandleColor:Ljava/lang/Integer;

    .line 2
    .line 3
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->selectionHandleColor:Ljava/lang/Integer;

    .line 11
    .line 12
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->selectionColor:Ljava/lang/Integer;

    .line 13
    .line 14
    invoke-static {p0, v0, p1}, Lcom/swmansion/enriched/markdown/utils/text/view/TextSelectionColorsKt;->applySelectionColors(Landroid/widget/TextView;Ljava/lang/Integer;Ljava/lang/Integer;)V

    .line 15
    .line 16
    .line 17
    return-void
.end method

.method public final setSelectionMenuConfig(Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->selectionMenuConfig:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 5
    .line 6
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->selectionMenuConfig:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 14
    .line 15
    return-void
.end method

.method public final setSpoilerOverlay(Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->spoilerOverlay:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 5
    .line 6
    return-void
.end method

.method public final setStateWrapper(Lcom/facebook/react/uimanager/StateWrapper;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->stateWrapper:Lcom/facebook/react/uimanager/StateWrapper;

    .line 2
    .line 3
    return-void
.end method

.method public final setStreamingAnimation(Z)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->streamingAnimation:Z

    .line 2
    .line 3
    if-ne v0, p1, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->streamingAnimation:Z

    .line 7
    .line 8
    const/4 v0, 0x0

    .line 9
    if-eqz p1, :cond_2

    .line 10
    .line 11
    invoke-virtual {p0}, Lx9;->getText()Ljava/lang/CharSequence;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    if-eqz p1, :cond_1

    .line 16
    .line 17
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    :cond_1
    iput v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->previousTextLength:I

    .line 22
    .line 23
    return-void

    .line 24
    :cond_2
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->fadeAnimator:Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;

    .line 25
    .line 26
    if-eqz p1, :cond_3

    .line 27
    .line 28
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;->cancelAll()V

    .line 29
    .line 30
    .line 31
    :cond_3
    const/4 p1, 0x0

    .line 32
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->fadeAnimator:Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;

    .line 33
    .line 34
    iput v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->previousTextLength:I

    .line 35
    .line 36
    return-void
.end method

.method public final setTextBreakStrategy(Ljava/lang/String;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/MeasurementStore;

    .line 5
    .line 6
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    invoke-virtual {v0, v1, p1}, Lcom/swmansion/enriched/markdown/MeasurementStore;->updateBreakStrategy(ILjava/lang/String;)V

    .line 11
    .line 12
    .line 13
    sget-object v1, Lcom/swmansion/enriched/markdown/utils/common/BreakStrategyUtils;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/BreakStrategyUtils;

    .line 14
    .line 15
    invoke-virtual {v1, p1}, Lcom/swmansion/enriched/markdown/utils/common/BreakStrategyUtils;->resolveBreakStrategy(Ljava/lang/String;)I

    .line 16
    .line 17
    .line 18
    move-result p1

    .line 19
    invoke-virtual {p0, p1}, Landroid/widget/TextView;->setBreakStrategy(I)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 23
    .line 24
    .line 25
    move-result p1

    .line 26
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/MeasurementStore;->invalidate(I)V

    .line 27
    .line 28
    .line 29
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->scheduleRenderIfNeeded()V

    .line 30
    .line 31
    .line 32
    return-void
.end method

.method public final trailingMarginBottomPx()F
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->allowTrailingMargin:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->renderer:Lcom/swmansion/enriched/markdown/renderer/Renderer;

    .line 6
    .line 7
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/Renderer;->getLastElementMarginBottom()F

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    return p0

    .line 12
    :cond_0
    const/4 p0, 0x0

    .line 13
    return p0
.end method
