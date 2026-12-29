.class public final Lcom/swmansion/enriched/markdown/EnrichedMarkdown;
.super Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/utils/text/view/ImagePressHost;
.implements Lcom/swmansion/enriched/markdown/utils/text/view/TextPressHost;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/EnrichedMarkdown$Companion;,
        Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;,
        Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;,
        Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RootFactory;
    }
.end annotation


# static fields
.field private static final BLOCK_FADE_DURATION_MS:J = 0xc8L

.field public static final Companion:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$Companion;

.field private static final TAG:Ljava/lang/String; = "EnrichedMarkdown"


# instance fields
.field private accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

.field private activeBlockSlotIds:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private allowFontScaling:Z

.field private blockSlotHeights:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation
.end field

.field private final blockSlotReveal:Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;

.field private codeBlockStreamingMode:Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;

.field private final codeBlockWrapState:Lcom/swmansion/enriched/markdown/CodeBlockWrapState;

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

.field private final dirtyFlags:Ljava/util/EnumSet;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/EnumSet<",
            "Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;",
            ">;"
        }
    .end annotation
.end field

.field private final dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

.field private enableTaskListItemToggle:Z

.field private final executor:Ljava/util/concurrent/ExecutorService;

.field private forceHeightRecalculationCounter:I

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

.field private imageSourceOverrides:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/swmansion/enriched/markdown/styles/ImageSourceOverride;",
            ">;"
        }
    .end annotation
.end field

.field private inlineCodeLinkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

.field private isDisposed:Z

.field private isGFM:Z

.field private lastKnownFontScale:F

.field private final latexErrorReporter:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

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

.field private final mathContainerClass$delegate:Lkotlin/Lazy;

.field private maxFontSizeMultiplier:F

.field private md4cFlags:Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

.field private mediaStreamingMode:Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;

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

.field private onSelectionCopyCallback:Lhz0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lhz0;"
        }
    .end annotation
.end field

.field private onTaskListItemPressCallback:Lkotlin/jvm/functions/Function3;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function3;"
        }
    .end annotation
.end field

.field private final parser:Lcom/swmansion/enriched/markdown/parser/Parser;

.field private pendingCodeBlockSegment:Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

.field private renderPending:Z

.field private final reportedLatexErrors:Ljava/util/HashSet;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/HashSet<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private selectable:Z

.field private selectionColor:Ljava/lang/Integer;

.field private selectionHandleColor:Ljava/lang/Integer;

.field private selectionMenuConfig:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

.field private final slotLayer:Lcom/swmansion/enriched/markdown/slots/BlockSlotLayer;

.field private spoilerOverlay:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

.field private stateWrapper:Lcom/facebook/react/uimanager/StateWrapper;

.field private streamingAnimation:Z

.field private tableStreamingMode:Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;

.field private textBreakStrategy:Ljava/lang/String;

.field private textPressEnabled:Z

.field private final videoContainerClass$delegate:Lkotlin/Lazy;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->Companion:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;)V
    .locals 24

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-direct/range {p0 .. p1}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;-><init>(Landroid/content/Context;)V

    .line 9
    .line 10
    .line 11
    sget-object v2, Lcom/swmansion/enriched/markdown/parser/Parser;->Companion:Lcom/swmansion/enriched/markdown/parser/Parser$Companion;

    .line 12
    .line 13
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/parser/Parser$Companion;->getShared()Lcom/swmansion/enriched/markdown/parser/Parser;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    iput-object v2, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->parser:Lcom/swmansion/enriched/markdown/parser/Parser;

    .line 18
    .line 19
    new-instance v2, Landroid/os/Handler;

    .line 20
    .line 21
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 22
    .line 23
    .line 24
    move-result-object v3

    .line 25
    invoke-direct {v2, v3}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 26
    .line 27
    .line 28
    iput-object v2, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->mainHandler:Landroid/os/Handler;

    .line 29
    .line 30
    invoke-static {}, Ljava/util/concurrent/Executors;->newSingleThreadExecutor()Ljava/util/concurrent/ExecutorService;

    .line 31
    .line 32
    .line 33
    move-result-object v2

    .line 34
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    iput-object v2, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->executor:Ljava/util/concurrent/ExecutorService;

    .line 38
    .line 39
    new-instance v2, Lz3;

    .line 40
    .line 41
    const/16 v3, 0xb

    .line 42
    .line 43
    invoke-direct {v2, v3}, Lz3;-><init>(B)V

    .line 44
    .line 45
    .line 46
    new-instance v3, Lxt2;

    .line 47
    .line 48
    invoke-direct {v3, v2}, Lxt2;-><init>(Lsy0;)V

    .line 49
    .line 50
    .line 51
    iput-object v3, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->mathContainerClass$delegate:Lkotlin/Lazy;

    .line 52
    .line 53
    new-instance v2, Lz3;

    .line 54
    .line 55
    const/16 v3, 0xc

    .line 56
    .line 57
    invoke-direct {v2, v3}, Lz3;-><init>(B)V

    .line 58
    .line 59
    .line 60
    new-instance v3, Lxt2;

    .line 61
    .line 62
    invoke-direct {v3, v2}, Lxt2;-><init>(Lsy0;)V

    .line 63
    .line 64
    .line 65
    iput-object v3, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->videoContainerClass$delegate:Lkotlin/Lazy;

    .line 66
    .line 67
    const-class v2, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;

    .line 68
    .line 69
    invoke-static {v2}, Ljava/util/EnumSet;->noneOf(Ljava/lang/Class;)Ljava/util/EnumSet;

    .line 70
    .line 71
    .line 72
    move-result-object v2

    .line 73
    iput-object v2, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dirtyFlags:Ljava/util/EnumSet;

    .line 74
    .line 75
    sget-object v2, Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;->PROGRESSIVE:Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;

    .line 76
    .line 77
    iput-object v2, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->tableStreamingMode:Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;

    .line 78
    .line 79
    sget-object v2, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;->PROGRESSIVE:Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;

    .line 80
    .line 81
    iput-object v2, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->codeBlockStreamingMode:Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;

    .line 82
    .line 83
    sget-object v2, Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;->PROGRESSIVE:Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;

    .line 84
    .line 85
    iput-object v2, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->mediaStreamingMode:Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;

    .line 86
    .line 87
    const-string v2, ""

    .line 88
    .line 89
    iput-object v2, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->currentMarkdown:Ljava/lang/String;

    .line 90
    .line 91
    invoke-virtual {v1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 92
    .line 93
    .line 94
    move-result-object v2

    .line 95
    invoke-virtual {v2}, Landroid/content/res/Resources;->getConfiguration()Landroid/content/res/Configuration;

    .line 96
    .line 97
    .line 98
    move-result-object v2

    .line 99
    iget v2, v2, Landroid/content/res/Configuration;->fontScale:F

    .line 100
    .line 101
    iput v2, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->lastKnownFontScale:F

    .line 102
    .line 103
    sget-object v2, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->Companion:Lcom/swmansion/enriched/markdown/parser/Md4cFlags$Companion;

    .line 104
    .line 105
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/parser/Md4cFlags$Companion;->getDEFAULT()Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 106
    .line 107
    .line 108
    move-result-object v2

    .line 109
    iput-object v2, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->md4cFlags:Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 110
    .line 111
    const/4 v2, 0x1

    .line 112
    iput-boolean v2, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->isGFM:Z

    .line 113
    .line 114
    iput-boolean v2, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->allowFontScaling:Z

    .line 115
    .line 116
    sget-object v3, Lwk0;->W:Lwk0;

    .line 117
    .line 118
    iput-object v3, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->imageRequestHeaders:Ljava/util/Map;

    .line 119
    .line 120
    iput-object v3, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->imageSourceOverrides:Ljava/util/Map;

    .line 121
    .line 122
    iput-object v3, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->linkPillContent:Ljava/util/Map;

    .line 123
    .line 124
    new-instance v4, Lcom/swmansion/enriched/markdown/slots/BlockSlotLayer;

    .line 125
    .line 126
    invoke-direct {v4, v1}, Lcom/swmansion/enriched/markdown/slots/BlockSlotLayer;-><init>(Landroid/content/Context;)V

    .line 127
    .line 128
    .line 129
    iput-object v4, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->slotLayer:Lcom/swmansion/enriched/markdown/slots/BlockSlotLayer;

    .line 130
    .line 131
    sget-object v5, Lyk0;->W:Lyk0;

    .line 132
    .line 133
    iput-object v5, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->activeBlockSlotIds:Ljava/util/Set;

    .line 134
    .line 135
    iput-object v3, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->blockSlotHeights:Ljava/util/Map;

    .line 136
    .line 137
    new-instance v3, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;

    .line 138
    .line 139
    new-instance v5, Lqw;

    .line 140
    .line 141
    invoke-direct {v5, v1, v2}, Lqw;-><init>(Landroid/content/Context;B)V

    .line 142
    .line 143
    .line 144
    new-instance v1, Lpm0;

    .line 145
    .line 146
    const/4 v6, 0x0

    .line 147
    invoke-direct {v1, v0, v6}, Lpm0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;B)V

    .line 148
    .line 149
    .line 150
    invoke-direct {v3, v5, v1}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;-><init>(Lsy0;Lsy0;)V

    .line 151
    .line 152
    .line 153
    iput-object v3, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->blockSlotReveal:Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;

    .line 154
    .line 155
    iput-boolean v2, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->selectable:Z

    .line 156
    .line 157
    new-instance v7, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 158
    .line 159
    const/16 v15, 0x7f

    .line 160
    .line 161
    const/16 v16, 0x0

    .line 162
    .line 163
    const/4 v8, 0x0

    .line 164
    const/4 v9, 0x0

    .line 165
    const/4 v10, 0x0

    .line 166
    const/4 v11, 0x0

    .line 167
    const/4 v12, 0x0

    .line 168
    const/4 v13, 0x0

    .line 169
    const/4 v14, 0x0

    .line 170
    invoke-direct/range {v7 .. v16}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;-><init>(ZZLjava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 171
    .line 172
    .line 173
    iput-object v7, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->selectionMenuConfig:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 174
    .line 175
    new-instance v8, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 176
    .line 177
    const/16 v22, 0x1fff

    .line 178
    .line 179
    const/16 v23, 0x0

    .line 180
    .line 181
    const/4 v9, 0x0

    .line 182
    const/4 v15, 0x0

    .line 183
    const/16 v17, 0x0

    .line 184
    .line 185
    const/16 v18, 0x0

    .line 186
    .line 187
    const/16 v19, 0x0

    .line 188
    .line 189
    const/16 v20, 0x0

    .line 190
    .line 191
    const/16 v21, 0x0

    .line 192
    .line 193
    invoke-direct/range {v8 .. v23}, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 194
    .line 195
    .line 196
    iput-object v8, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 197
    .line 198
    const-string v1, "highQuality"

    .line 199
    .line 200
    iput-object v1, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->textBreakStrategy:Ljava/lang/String;

    .line 201
    .line 202
    new-instance v1, Ljava/util/HashSet;

    .line 203
    .line 204
    invoke-direct {v1}, Ljava/util/HashSet;-><init>()V

    .line 205
    .line 206
    .line 207
    iput-object v1, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->reportedLatexErrors:Ljava/util/HashSet;

    .line 208
    .line 209
    new-instance v1, Lqm0;

    .line 210
    .line 211
    invoke-direct {v1, v0, v6}, Lqm0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;B)V

    .line 212
    .line 213
    .line 214
    iput-object v1, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->latexErrorReporter:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    .line 215
    .line 216
    sget-object v1, Lvk0;->W:Lvk0;

    .line 217
    .line 218
    iput-object v1, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->contextMenuItemTexts:Ljava/util/List;

    .line 219
    .line 220
    sget-object v1, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;->PARTICLES:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 221
    .line 222
    iput-object v1, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->spoilerOverlay:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 223
    .line 224
    iput-boolean v2, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->enableTaskListItemToggle:Z

    .line 225
    .line 226
    new-instance v1, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 227
    .line 228
    invoke-direct {v1}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;-><init>()V

    .line 229
    .line 230
    .line 231
    iput-object v1, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 232
    .line 233
    new-instance v1, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;

    .line 234
    .line 235
    new-instance v3, Lpm0;

    .line 236
    .line 237
    invoke-direct {v3, v0, v2}, Lpm0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;B)V

    .line 238
    .line 239
    .line 240
    new-instance v2, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$codeBlockWrapState$2;

    .line 241
    .line 242
    invoke-direct {v2, v0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$codeBlockWrapState$2;-><init>(Ljava/lang/Object;)V

    .line 243
    .line 244
    .line 245
    new-instance v5, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$codeBlockWrapState$3;

    .line 246
    .line 247
    invoke-direct {v5, v0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$codeBlockWrapState$3;-><init>(Ljava/lang/Object;)V

    .line 248
    .line 249
    .line 250
    invoke-direct {v1, v3, v2, v5}, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;-><init>(Lsy0;Lsy0;Lsy0;)V

    .line 251
    .line 252
    .line 253
    iput-object v1, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->codeBlockWrapState:Lcom/swmansion/enriched/markdown/CodeBlockWrapState;

    .line 254
    .line 255
    new-instance v1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RootFactory;

    .line 256
    .line 257
    invoke-direct {v1, v0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RootFactory;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)V

    .line 258
    .line 259
    .line 260
    invoke-virtual {v0, v1}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->setSegmentViewFactory(Lcom/swmansion/enriched/markdown/segments/SegmentViewFactory;)V

    .line 261
    .line 262
    .line 263
    new-instance v1, Landroid/widget/FrameLayout$LayoutParams;

    .line 264
    .line 265
    const/4 v2, -0x1

    .line 266
    invoke-direct {v1, v2, v2}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    .line 267
    .line 268
    .line 269
    invoke-virtual {v0, v4, v1}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 270
    .line 271
    .line 272
    new-instance v1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$1;

    .line 273
    .line 274
    invoke-direct {v1, v0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$1;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)V

    .line 275
    .line 276
    .line 277
    invoke-virtual {v4, v1}, Landroid/view/ViewGroup;->setOnHierarchyChangeListener(Landroid/view/ViewGroup$OnHierarchyChangeListener;)V

    .line 278
    .line 279
    .line 280
    return-void
.end method

.method public static final synthetic access$animateBlockViewFadeIn(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->animateBlockViewFadeIn(Landroid/view/View;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$animateTextViewTail(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;I)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->animateTextViewTail(Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;I)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$applyBlockSlotReveal(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->applyBlockSlotReveal()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$forwardContextMenuItemPress(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;Ljava/lang/String;II)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->forwardContextMenuItemPress(Ljava/lang/String;Ljava/lang/String;II)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$forwardSelectionCopy(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;II)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->forwardSelectionCopy(Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;II)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getBlockSlotHeights$p(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)Ljava/util/Map;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->blockSlotHeights:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getPendingCodeBlockSegment$p(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->pendingCodeBlockSegment:Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$isMathContainerView(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Landroid/view/View;)Z
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->isMathContainerView(Landroid/view/View;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final synthetic access$isVideoContainerView(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Landroid/view/View;)Z
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->isVideoContainerView(Landroid/view/View;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final synthetic access$segmentViewConfig(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->segmentViewConfig()Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final animateBlockViewFadeIn(Landroid/view/View;)V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->streamingAnimation:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/utils/common/MotionPreferencesKt;->isReducedMotionEnabled(Landroid/content/Context;)Z

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    if-eqz p0, :cond_1

    .line 17
    .line 18
    :cond_0
    return-void

    .line 19
    :cond_1
    const/4 p0, 0x0

    .line 20
    invoke-virtual {p1, p0}, Landroid/view/View;->setAlpha(F)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {p1}, Landroid/view/View;->animate()Landroid/view/ViewPropertyAnimator;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    const/high16 p1, 0x3f800000    # 1.0f

    .line 28
    .line 29
    invoke-virtual {p0, p1}, Landroid/view/ViewPropertyAnimator;->alpha(F)Landroid/view/ViewPropertyAnimator;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    const-wide/16 v0, 0xc8

    .line 34
    .line 35
    invoke-virtual {p0, v0, v1}, Landroid/view/ViewPropertyAnimator;->setDuration(J)Landroid/view/ViewPropertyAnimator;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    invoke-virtual {p0}, Landroid/view/ViewPropertyAnimator;->start()V

    .line 40
    .line 41
    .line 42
    return-void
.end method

.method private final animateTextViewTail(Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;I)V
    .locals 1

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->streamingAnimation:Z

    .line 2
    .line 3
    if-eqz p0, :cond_1

    .line 4
    .line 5
    invoke-virtual {p1}, Lx9;->getText()Ljava/lang/CharSequence;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    goto :goto_0

    .line 16
    :cond_0
    const/4 p0, 0x0

    .line 17
    :goto_0
    if-gt p0, p2, :cond_2

    .line 18
    .line 19
    :cond_1
    return-void

    .line 20
    :cond_2
    new-instance v0, Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;

    .line 21
    .line 22
    invoke-direct {v0, p1}, Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;-><init>(Landroid/widget/TextView;)V

    .line 23
    .line 24
    .line 25
    invoke-virtual {v0, p2, p0}, Lcom/swmansion/enriched/markdown/utils/text/TailFadeInAnimator;->animate(II)V

    .line 26
    .line 27
    .line 28
    return-void
.end method

.method private final applyBlockSlotReveal()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->slotLayer:Lcom/swmansion/enriched/markdown/slots/BlockSlotLayer;

    .line 2
    .line 3
    invoke-virtual {v0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    invoke-static {v1, v0}, Lhw3;->i(II)Lof1;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    new-instance v1, Ljava/util/ArrayList;

    .line 13
    .line 14
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 15
    .line 16
    .line 17
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    :cond_0
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 22
    .line 23
    .line 24
    move-result v2

    .line 25
    if-eqz v2, :cond_2

    .line 26
    .line 27
    move-object v2, v0

    .line 28
    check-cast v2, Lnf1;

    .line 29
    .line 30
    invoke-virtual {v2}, Lnf1;->nextInt()I

    .line 31
    .line 32
    .line 33
    move-result v2

    .line 34
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->slotLayer:Lcom/swmansion/enriched/markdown/slots/BlockSlotLayer;

    .line 35
    .line 36
    invoke-virtual {v3, v2}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 37
    .line 38
    .line 39
    move-result-object v2

    .line 40
    instance-of v3, v2, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealTarget;

    .line 41
    .line 42
    if-eqz v3, :cond_1

    .line 43
    .line 44
    check-cast v2, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealTarget;

    .line 45
    .line 46
    goto :goto_1

    .line 47
    :cond_1
    const/4 v2, 0x0

    .line 48
    :goto_1
    if-eqz v2, :cond_0

    .line 49
    .line 50
    invoke-interface {v1, v2}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 51
    .line 52
    .line 53
    goto :goto_0

    .line 54
    :cond_2
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->blockSlotReveal:Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;

    .line 55
    .line 56
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->getSegmentViews()Ljava/util/List;

    .line 57
    .line 58
    .line 59
    move-result-object p0

    .line 60
    invoke-virtual {v0, p0, v1}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;->apply(Ljava/util/List;Ljava/util/List;)V

    .line 61
    .line 62
    .line 63
    return-void
.end method

.method private final applyRenderedSegments(Ljava/util/List;Z)V
    .locals 9
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "+",
            "Lcom/swmansion/enriched/markdown/segments/RenderedSegment;",
            ">;Z)V"
        }
    .end annotation

    .line 1
    const/4 v0, 0x0

    .line 2
    if-eqz p2, :cond_0

    .line 3
    .line 4
    invoke-static {p1}, Lp20;->H(Ljava/util/List;)Ljava/lang/Object;

    .line 5
    .line 6
    .line 7
    move-result-object p2

    .line 8
    instance-of v1, p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

    .line 9
    .line 10
    if-eqz v1, :cond_0

    .line 11
    .line 12
    check-cast p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

    .line 13
    .line 14
    goto :goto_0

    .line 15
    :cond_0
    move-object p2, v0

    .line 16
    :goto_0
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->pendingCodeBlockSegment:Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

    .line 17
    .line 18
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dirtyFlags:Ljava/util/EnumSet;

    .line 19
    .line 20
    sget-object v1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;->RECREATE_SEGMENTS:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;

    .line 21
    .line 22
    invoke-virtual {p2, v1}, Ljava/util/AbstractCollection;->contains(Ljava/lang/Object;)Z

    .line 23
    .line 24
    .line 25
    move-result p2

    .line 26
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dirtyFlags:Ljava/util/EnumSet;

    .line 27
    .line 28
    sget-object v2, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;->FORCE_HEIGHT:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;

    .line 29
    .line 30
    invoke-virtual {v1, v2}, Ljava/util/AbstractCollection;->contains(Ljava/lang/Object;)Z

    .line 31
    .line 32
    .line 33
    move-result v1

    .line 34
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dirtyFlags:Ljava/util/EnumSet;

    .line 35
    .line 36
    sget-object v3, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;->REMEASURE:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;

    .line 37
    .line 38
    invoke-virtual {v2, v3}, Ljava/util/AbstractCollection;->contains(Ljava/lang/Object;)Z

    .line 39
    .line 40
    .line 41
    move-result v2

    .line 42
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dirtyFlags:Ljava/util/EnumSet;

    .line 43
    .line 44
    invoke-virtual {v3}, Ljava/util/AbstractCollection;->clear()V

    .line 45
    .line 46
    .line 47
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->applySegments(Ljava/util/List;Z)Z

    .line 48
    .line 49
    .line 50
    move-result p1

    .line 51
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->blockSlotHeights:Ljava/util/Map;

    .line 52
    .line 53
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->updateBlockSlotHeights(Ljava/util/Map;)Z

    .line 54
    .line 55
    .line 56
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->getSegmentViews()Ljava/util/List;

    .line 57
    .line 58
    .line 59
    move-result-object p2

    .line 60
    invoke-interface {p2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 61
    .line 62
    .line 63
    move-result-object p2

    .line 64
    const/4 v3, 0x0

    .line 65
    move v4, v3

    .line 66
    :goto_1
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 67
    .line 68
    .line 69
    move-result v5

    .line 70
    if-eqz v5, :cond_5

    .line 71
    .line 72
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 73
    .line 74
    .line 75
    move-result-object v5

    .line 76
    add-int/lit8 v6, v4, 0x1

    .line 77
    .line 78
    if-ltz v4, :cond_4

    .line 79
    .line 80
    check-cast v5, Landroid/view/View;

    .line 81
    .line 82
    instance-of v7, v5, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 83
    .line 84
    if-eqz v7, :cond_3

    .line 85
    .line 86
    check-cast v5, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 87
    .line 88
    iget-object v7, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->pendingCodeBlockSegment:Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

    .line 89
    .line 90
    if-eqz v7, :cond_1

    .line 91
    .line 92
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->getSegmentViews()Ljava/util/List;

    .line 93
    .line 94
    .line 95
    move-result-object v7

    .line 96
    invoke-interface {v7}, Ljava/util/List;->size()I

    .line 97
    .line 98
    .line 99
    move-result v7

    .line 100
    const/4 v8, 0x1

    .line 101
    sub-int/2addr v7, v8

    .line 102
    if-eq v4, v7, :cond_2

    .line 103
    .line 104
    :cond_1
    move v8, v3

    .line 105
    :cond_2
    invoke-virtual {v5, v8}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->setPending(Z)V

    .line 106
    .line 107
    .line 108
    :cond_3
    move v4, v6

    .line 109
    goto :goto_1

    .line 110
    :cond_4
    invoke-static {}, Lq20;->l()V

    .line 111
    .line 112
    .line 113
    throw v0

    .line 114
    :cond_5
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->codeBlockWrapState:Lcom/swmansion/enriched/markdown/CodeBlockWrapState;

    .line 115
    .line 116
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->sync()V

    .line 117
    .line 118
    .line 119
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 120
    .line 121
    .line 122
    move-result p2

    .line 123
    if-lez p2, :cond_7

    .line 124
    .line 125
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->computeSegmentsTotalHeight()I

    .line 126
    .line 127
    .line 128
    move-result p2

    .line 129
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->layoutSegments()V

    .line 130
    .line 131
    .line 132
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->computeSegmentsTotalHeight()I

    .line 133
    .line 134
    .line 135
    move-result v0

    .line 136
    if-nez v1, :cond_6

    .line 137
    .line 138
    if-nez p1, :cond_6

    .line 139
    .line 140
    if-eq p2, v0, :cond_7

    .line 141
    .line 142
    :cond_6
    sget-object p1, Lcom/swmansion/enriched/markdown/MeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/MeasurementStore;

    .line 143
    .line 144
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 145
    .line 146
    .line 147
    move-result p2

    .line 148
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/MeasurementStore;->invalidate(I)V

    .line 149
    .line 150
    .line 151
    invoke-virtual {p0}, Landroid/view/View;->requestLayout()V

    .line 152
    .line 153
    .line 154
    :cond_7
    if-eqz v2, :cond_8

    .line 155
    .line 156
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->onImageLayoutChanged()V

    .line 157
    .line 158
    .line 159
    :cond_8
    return-void
.end method

.method private final applySelectionColorsToSegments()V
    .locals 6

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->getSegmentViews()Ljava/util/List;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    new-instance v1, Ljava/util/ArrayList;

    .line 6
    .line 7
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 8
    .line 9
    .line 10
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    :cond_0
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 15
    .line 16
    .line 17
    move-result v2

    .line 18
    if-eqz v2, :cond_1

    .line 19
    .line 20
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v2

    .line 24
    instance-of v3, v2, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;

    .line 25
    .line 26
    if-eqz v3, :cond_0

    .line 27
    .line 28
    invoke-interface {v1, v2}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    goto :goto_0

    .line 32
    :cond_1
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 33
    .line 34
    .line 35
    move-result v0

    .line 36
    const/4 v2, 0x0

    .line 37
    :goto_1
    if-ge v2, v0, :cond_2

    .line 38
    .line 39
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object v3

    .line 43
    add-int/lit8 v2, v2, 0x1

    .line 44
    .line 45
    check-cast v3, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;

    .line 46
    .line 47
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->selectionColor:Ljava/lang/Integer;

    .line 48
    .line 49
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->selectionHandleColor:Ljava/lang/Integer;

    .line 50
    .line 51
    invoke-static {v3, v4, v5}, Lcom/swmansion/enriched/markdown/utils/text/view/TextSelectionColorsKt;->applySelectionColors(Landroid/widget/TextView;Ljava/lang/Integer;Ljava/lang/Integer;)V

    .line 52
    .line 53
    .line 54
    goto :goto_1

    .line 55
    :cond_2
    return-void
.end method

.method private static final blockSlotReveal$lambda$0(Landroid/content/Context;)F
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/utils/common/MotionPreferencesKt;->animatorDurationScale(Landroid/content/Context;)F

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private static final blockSlotReveal$lambda$1(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)Ln13;
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->stepBlockSlotReveal()V

    .line 2
    .line 3
    .line 4
    sget-object p0, Ln13;->a:Ln13;

    .line 5
    .line 6
    return-object p0
.end method

.method public static synthetic c(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->blockSlotReveal$lambda$1(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final codeBlockWrapState$lambda$0(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)I
    .locals 0

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static synthetic d(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/util/List;Z)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->scheduleRender$lambda$0$0(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/util/List;Z)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic e()Ljava/lang/Class;
    .locals 1

    .line 1
    invoke-static {}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->mathContainerClass_delegate$lambda$0()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method public static synthetic f(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;Ljava/lang/String;Z)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->latexErrorReporter$lambda$0(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;Ljava/lang/String;Z)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final forwardContextMenuItemPress(Ljava/lang/String;Ljava/lang/String;II)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->onContextMenuItemPressCallback:Lhz0;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-static {p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 6
    .line 7
    .line 8
    move-result-object p3

    .line 9
    invoke-static {p4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 10
    .line 11
    .line 12
    move-result-object p4

    .line 13
    invoke-interface {p0, p1, p2, p3, p4}, Lhz0;->invoke(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    :cond_0
    return-void
.end method

.method private final forwardSelectionCopy(Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;II)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->onSelectionCopyCallback:Lhz0;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-static {p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 6
    .line 7
    .line 8
    move-result-object p3

    .line 9
    invoke-static {p4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 10
    .line 11
    .line 12
    move-result-object p4

    .line 13
    invoke-interface {p0, p1, p2, p3, p4}, Lhz0;->invoke(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    :cond_0
    return-void
.end method

.method public static synthetic g(Landroid/content/Context;)F
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->blockSlotReveal$lambda$0(Landroid/content/Context;)F

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final getMathContainerClass()Ljava/lang/Class;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/lang/Class<",
            "*>;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->mathContainerClass$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ljava/lang/Class;

    .line 8
    .line 9
    return-object p0
.end method

.method private final getVideoContainerClass()Ljava/lang/Class;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/lang/Class<",
            "*>;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->videoContainerClass$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ljava/lang/Class;

    .line 8
    .line 9
    return-object p0
.end method

.method public static synthetic h(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;J)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->scheduleRender$lambda$0(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;J)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic i(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;JLsy0;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->postToMain$lambda$0(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;JLsy0;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final isMathContainerView(Landroid/view/View;)Z
    .locals 1

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->getMathContainerClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const/4 v0, 0x0

    .line 6
    if-eqz p0, :cond_0

    .line 7
    .line 8
    invoke-virtual {p0, p1}, Ljava/lang/Class;->isInstance(Ljava/lang/Object;)Z

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    const/4 p1, 0x1

    .line 13
    if-ne p0, p1, :cond_0

    .line 14
    .line 15
    return p1

    .line 16
    :cond_0
    return v0
.end method

.method private final isVideoContainerView(Landroid/view/View;)Z
    .locals 1

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->getVideoContainerClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const/4 v0, 0x0

    .line 6
    if-eqz p0, :cond_0

    .line 7
    .line 8
    invoke-virtual {p0, p1}, Ljava/lang/Class;->isInstance(Ljava/lang/Object;)Z

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    const/4 p1, 0x1

    .line 13
    if-ne p0, p1, :cond_0

    .line 14
    .line 15
    return p1

    .line 16
    :cond_0
    return v0
.end method

.method public static synthetic j()Ljava/lang/Class;
    .locals 1

    .line 1
    invoke-static {}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->videoContainerClass_delegate$lambda$0()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method public static synthetic k(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)I
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->codeBlockWrapState$lambda$0(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private static final latexErrorReporter$lambda$0(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;Ljava/lang/String;Z)V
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
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->reportedLatexErrors:Ljava/util/HashSet;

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
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->onLatexErrorCallback:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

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

.method private static final mathContainerClass_delegate$lambda$0()Ljava/lang/Class;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->mathContainerClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    return-object v0
.end method

.method private final postToMain(JLsy0;)V
    .locals 7
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(J",
            "Lsy0;",
            ")V"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->mainHandler:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Lmq;

    .line 4
    .line 5
    const/4 v6, 0x1

    .line 6
    move-object v2, p0

    .line 7
    move-wide v3, p1

    .line 8
    move-object v5, p3

    .line 9
    invoke-direct/range {v1 .. v6}, Lmq;-><init>(Ljava/lang/Object;JLjava/lang/Object;B)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method private static final postToMain$lambda$0(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;JLsy0;)V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->isDisposed:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    iget-wide v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->currentRenderId:J

    .line 6
    .line 7
    cmp-long p0, p1, v0

    .line 8
    .line 9
    if-nez p0, :cond_0

    .line 10
    .line 11
    invoke-interface {p3}, Lsy0;->invoke()Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    :cond_0
    return-void
.end method

.method private final recreateStyleConfig()V
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->markdownStyleMap:Lcom/facebook/react/bridge/ReadableMap;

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
    iget-boolean v3, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->allowFontScaling:Z

    .line 15
    .line 16
    iget v4, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->maxFontSizeMultiplier:F

    .line 17
    .line 18
    invoke-direct {v1, v0, v2, v3, v4}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;-><init>(Lcom/facebook/react/bridge/ReadableMap;Landroid/content/Context;ZF)V

    .line 19
    .line 20
    .line 21
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->imageRequestHeaders:Ljava/util/Map;

    .line 22
    .line 23
    invoke-virtual {v1, v0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->setImageRequestHeaders(Ljava/util/Map;)V

    .line 24
    .line 25
    .line 26
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->imageSourceOverrides:Ljava/util/Map;

    .line 27
    .line 28
    invoke-virtual {v1, v0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->setImageSourceOverrides(Ljava/util/Map;)V

    .line 29
    .line 30
    .line 31
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->linkPillContent:Ljava/util/Map;

    .line 32
    .line 33
    invoke-virtual {v1, v0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->setLinkPillContent(Ljava/util/Map;)V

    .line 34
    .line 35
    .line 36
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->markdownStyle:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 37
    .line 38
    :cond_0
    return-void
.end method

.method private final renderJob()Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;
    .locals 11

    .line 1
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->markdownStyle:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-nez v1, :cond_0

    .line 5
    .line 6
    return-object v0

    .line 7
    :cond_0
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->currentMarkdown:Ljava/lang/String;

    .line 8
    .line 9
    invoke-interface {v2}, Ljava/lang/CharSequence;->length()I

    .line 10
    .line 11
    .line 12
    move-result v3

    .line 13
    if-gtz v3, :cond_1

    .line 14
    .line 15
    move-object v2, v0

    .line 16
    :cond_1
    if-nez v2, :cond_2

    .line 17
    .line 18
    return-object v0

    .line 19
    :cond_2
    new-instance v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;

    .line 20
    .line 21
    iget-boolean v3, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->streamingAnimation:Z

    .line 22
    .line 23
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->tableStreamingMode:Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;

    .line 24
    .line 25
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->codeBlockStreamingMode:Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;

    .line 26
    .line 27
    iget-object v6, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->mediaStreamingMode:Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;

    .line 28
    .line 29
    iget-object v7, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->linkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 30
    .line 31
    iget-object v8, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->inlineCodeLinkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 32
    .line 33
    iget-object v9, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->activeBlockSlotIds:Ljava/util/Set;

    .line 34
    .line 35
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->imageSourceOverrides:Ljava/util/Map;

    .line 36
    .line 37
    invoke-interface {p0}, Ljava/util/Map;->isEmpty()Z

    .line 38
    .line 39
    .line 40
    move-result p0

    .line 41
    xor-int/lit8 v10, p0, 0x1

    .line 42
    .line 43
    invoke-direct/range {v0 .. v10}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;Ljava/lang/String;ZLcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Ljava/util/Set;Z)V

    .line 44
    .line 45
    .line 46
    return-object v0
.end method

.method private final renderSynchronously()V
    .locals 5

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->isDisposed:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->renderJob()Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-nez v0, :cond_1

    .line 10
    .line 11
    :cond_0
    return-void

    .line 12
    :cond_1
    iget-wide v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->currentRenderId:J

    .line 13
    .line 14
    const-wide/16 v3, 0x1

    .line 15
    .line 16
    add-long/2addr v1, v3

    .line 17
    iput-wide v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->currentRenderId:J

    .line 18
    .line 19
    :try_start_0
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->runRenderJob(Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;)Li12;

    .line 20
    .line 21
    .line 22
    move-result-object v0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 23
    goto :goto_0

    .line 24
    :catch_0
    move-exception v0

    .line 25
    const-string v1, "EnrichedMarkdown"

    .line 26
    .line 27
    const-string v2, "Render failed"

    .line 28
    .line 29
    invoke-static {v1, v2, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 30
    .line 31
    .line 32
    sget-object v0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 33
    .line 34
    new-instance v1, Li12;

    .line 35
    .line 36
    sget-object v2, Lvk0;->W:Lvk0;

    .line 37
    .line 38
    invoke-direct {v1, v2, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 39
    .line 40
    .line 41
    move-object v0, v1

    .line 42
    :goto_0
    iget-object v1, v0, Li12;->W:Ljava/lang/Object;

    .line 43
    .line 44
    check-cast v1, Ljava/util/List;

    .line 45
    .line 46
    iget-object v0, v0, Li12;->X:Ljava/lang/Object;

    .line 47
    .line 48
    check-cast v0, Ljava/lang/Boolean;

    .line 49
    .line 50
    invoke-virtual {v0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 51
    .line 52
    .line 53
    move-result v0

    .line 54
    invoke-direct {p0, v1, v0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->applyRenderedSegments(Ljava/util/List;Z)V

    .line 55
    .line 56
    .line 57
    return-void
.end method

.method private final runRenderJob(Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;)Li12;
    .locals 23
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;",
            ")",
            "Li12;"
        }
    .end annotation

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-virtual/range {p1 .. p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->isStreaming()Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    sget-object v1, Lcom/swmansion/enriched/markdown/utils/common/StreamingMarkdownFilter;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/StreamingMarkdownFilter;

    .line 10
    .line 11
    invoke-virtual/range {p1 .. p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->getMarkdown()Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    invoke-virtual/range {p1 .. p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->getTableMode()Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;

    .line 16
    .line 17
    .line 18
    move-result-object v3

    .line 19
    invoke-virtual/range {p1 .. p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->getCodeBlockMode()Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;

    .line 20
    .line 21
    .line 22
    move-result-object v4

    .line 23
    invoke-virtual/range {p1 .. p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->getMediaMode()Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;

    .line 24
    .line 25
    .line 26
    move-result-object v5

    .line 27
    invoke-virtual {v1, v2, v3, v4, v5}, Lcom/swmansion/enriched/markdown/utils/common/StreamingMarkdownFilter;->renderableMarkdownForStreaming(Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;)Lcom/swmansion/enriched/markdown/utils/common/StreamingFilterResult;

    .line 28
    .line 29
    .line 30
    move-result-object v1

    .line 31
    goto :goto_0

    .line 32
    :cond_0
    const/4 v1, 0x0

    .line 33
    :goto_0
    if-eqz v1, :cond_1

    .line 34
    .line 35
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/utils/common/StreamingFilterResult;->getMarkdown()Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object v2

    .line 39
    if-eqz v2, :cond_1

    .line 40
    .line 41
    :goto_1
    move-object v4, v2

    .line 42
    goto :goto_2

    .line 43
    :cond_1
    invoke-virtual/range {p1 .. p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->getMarkdown()Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object v2

    .line 47
    goto :goto_1

    .line 48
    :goto_2
    if-eqz v1, :cond_2

    .line 49
    .line 50
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/utils/common/StreamingFilterResult;->getEndsInsideOpenCodeFence()Z

    .line 51
    .line 52
    .line 53
    move-result v1

    .line 54
    goto :goto_3

    .line 55
    :cond_2
    const/4 v1, 0x0

    .line 56
    :goto_3
    invoke-interface {v4}, Ljava/lang/CharSequence;->length()I

    .line 57
    .line 58
    .line 59
    move-result v2

    .line 60
    sget-object v11, Lvk0;->W:Lvk0;

    .line 61
    .line 62
    if-nez v2, :cond_3

    .line 63
    .line 64
    sget-object v0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 65
    .line 66
    new-instance v1, Li12;

    .line 67
    .line 68
    invoke-direct {v1, v11, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 69
    .line 70
    .line 71
    return-object v1

    .line 72
    :cond_3
    iget-object v3, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->parser:Lcom/swmansion/enriched/markdown/parser/Parser;

    .line 73
    .line 74
    iget-object v5, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->md4cFlags:Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 75
    .line 76
    iget-boolean v6, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->isGFM:Z

    .line 77
    .line 78
    invoke-virtual/range {p1 .. p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->getTextLinkRegex()Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 79
    .line 80
    .line 81
    move-result-object v7

    .line 82
    invoke-virtual/range {p1 .. p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->getCodeLinkRegex()Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 83
    .line 84
    .line 85
    move-result-object v8

    .line 86
    invoke-virtual/range {p1 .. p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->getSlotIds()Ljava/util/Set;

    .line 87
    .line 88
    .line 89
    move-result-object v9

    .line 90
    invoke-virtual/range {p1 .. p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->getAnnotateImages()Z

    .line 91
    .line 92
    .line 93
    move-result v10

    .line 94
    invoke-virtual/range {v3 .. v10}, Lcom/swmansion/enriched/markdown/parser/Parser;->parseMarkdown(Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/Md4cFlags;ZLcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Ljava/util/Set;Z)Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 95
    .line 96
    .line 97
    move-result-object v2

    .line 98
    if-nez v2, :cond_4

    .line 99
    .line 100
    sget-object v0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 101
    .line 102
    new-instance v1, Li12;

    .line 103
    .line 104
    invoke-direct {v1, v11, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 105
    .line 106
    .line 107
    return-object v1

    .line 108
    :cond_4
    invoke-static {v2}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentKt;->splitASTIntoSegments(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/util/List;

    .line 109
    .line 110
    .line 111
    move-result-object v13

    .line 112
    sget-object v12, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;

    .line 113
    .line 114
    invoke-virtual/range {p1 .. p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 115
    .line 116
    .line 117
    move-result-object v14

    .line 118
    invoke-virtual {v0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 119
    .line 120
    .line 121
    move-result-object v15

    .line 122
    invoke-virtual {v15}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 123
    .line 124
    .line 125
    iget-object v2, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->onLinkPressCallback:Lkotlin/jvm/functions/Function1;

    .line 126
    .line 127
    iget-object v3, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->onLinkLongPressCallback:Lkotlin/jvm/functions/Function1;

    .line 128
    .line 129
    iget-object v0, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->latexErrorReporter:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    .line 130
    .line 131
    const/16 v21, 0xa0

    .line 132
    .line 133
    const/16 v22, 0x0

    .line 134
    .line 135
    const/16 v18, 0x0

    .line 136
    .line 137
    const/16 v20, 0x0

    .line 138
    .line 139
    move-object/from16 v19, v0

    .line 140
    .line 141
    move-object/from16 v16, v2

    .line 142
    .line 143
    move-object/from16 v17, v3

    .line 144
    .line 145
    invoke-static/range {v12 .. v22}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;->render$default(Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;IILjava/lang/Object;)Ljava/util/List;

    .line 146
    .line 147
    .line 148
    move-result-object v0

    .line 149
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 150
    .line 151
    .line 152
    move-result-object v1

    .line 153
    new-instance v2, Li12;

    .line 154
    .line 155
    invoke-direct {v2, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 156
    .line 157
    .line 158
    return-object v2
.end method

.method private final scheduleRender()V
    .locals 5

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->isDisposed:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->renderJob()Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-nez v0, :cond_1

    .line 10
    .line 11
    :cond_0
    return-void

    .line 12
    :cond_1
    iget-wide v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->currentRenderId:J

    .line 13
    .line 14
    const-wide/16 v3, 0x1

    .line 15
    .line 16
    add-long/2addr v1, v3

    .line 17
    iput-wide v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->currentRenderId:J

    .line 18
    .line 19
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->executor:Ljava/util/concurrent/ExecutorService;

    .line 20
    .line 21
    new-instance v4, Lcom/swmansion/enriched/markdown/a;

    .line 22
    .line 23
    invoke-direct {v4, p0, v0, v1, v2}, Lcom/swmansion/enriched/markdown/a;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;J)V

    .line 24
    .line 25
    .line 26
    invoke-interface {v3, v4}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 27
    .line 28
    .line 29
    return-void
.end method

.method private static final scheduleRender$lambda$0(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;J)V
    .locals 2

    .line 1
    :try_start_0
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->runRenderJob(Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;)Li12;

    .line 2
    .line 3
    .line 4
    move-result-object p1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 5
    goto :goto_0

    .line 6
    :catch_0
    move-exception p1

    .line 7
    const-string v0, "EnrichedMarkdown"

    .line 8
    .line 9
    const-string v1, "Render failed"

    .line 10
    .line 11
    invoke-static {v0, v1, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 12
    .line 13
    .line 14
    sget-object p1, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 15
    .line 16
    new-instance v0, Li12;

    .line 17
    .line 18
    sget-object v1, Lvk0;->W:Lvk0;

    .line 19
    .line 20
    invoke-direct {v0, v1, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 21
    .line 22
    .line 23
    move-object p1, v0

    .line 24
    :goto_0
    iget-object v0, p1, Li12;->W:Ljava/lang/Object;

    .line 25
    .line 26
    check-cast v0, Ljava/util/List;

    .line 27
    .line 28
    iget-object p1, p1, Li12;->X:Ljava/lang/Object;

    .line 29
    .line 30
    check-cast p1, Ljava/lang/Boolean;

    .line 31
    .line 32
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 33
    .line 34
    .line 35
    move-result p1

    .line 36
    new-instance v1, Lom0;

    .line 37
    .line 38
    invoke-direct {v1, p0, v0, p1}, Lom0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/util/List;Z)V

    .line 39
    .line 40
    .line 41
    invoke-direct {p0, p2, p3, v1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->postToMain(JLsy0;)V

    .line 42
    .line 43
    .line 44
    return-void
.end method

.method private static final scheduleRender$lambda$0$0(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/util/List;Z)Ln13;
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->applyRenderedSegments(Ljava/util/List;Z)V

    .line 2
    .line 3
    .line 4
    sget-object p0, Ln13;->a:Ln13;

    .line 5
    .line 6
    return-object p0
.end method

.method private final scheduleRenderIfNeeded()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->currentMarkdown:Ljava/lang/String;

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
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->scheduleRender()V

    .line 10
    .line 11
    .line 12
    :cond_0
    return-void
.end method

.method private final segmentViewConfig()Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;
    .locals 20

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    new-instance v1, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;

    .line 4
    .line 5
    move-object v2, v1

    .line 6
    invoke-virtual {v0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    move-object v3, v2

    .line 14
    iget-object v2, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->markdownStyle:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 15
    .line 16
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    move-object v4, v3

    .line 20
    iget-boolean v3, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->allowFontScaling:Z

    .line 21
    .line 22
    move-object v5, v4

    .line 23
    iget v4, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->maxFontSizeMultiplier:F

    .line 24
    .line 25
    move-object v6, v5

    .line 26
    iget-object v5, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 27
    .line 28
    move-object v7, v6

    .line 29
    iget-object v6, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->selectionMenuConfig:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 30
    .line 31
    move-object v8, v7

    .line 32
    iget-object v7, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->textBreakStrategy:Ljava/lang/String;

    .line 33
    .line 34
    move-object v9, v8

    .line 35
    iget-boolean v8, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->selectable:Z

    .line 36
    .line 37
    move-object v10, v9

    .line 38
    iget-object v9, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->selectionColor:Ljava/lang/Integer;

    .line 39
    .line 40
    move-object v11, v10

    .line 41
    iget-object v10, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->selectionHandleColor:Ljava/lang/Integer;

    .line 42
    .line 43
    move-object v12, v11

    .line 44
    iget-object v11, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->contextMenuItemTexts:Ljava/util/List;

    .line 45
    .line 46
    move-object v13, v12

    .line 47
    iget-object v12, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 48
    .line 49
    move-object v14, v13

    .line 50
    iget-object v13, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->onLinkPressCallback:Lkotlin/jvm/functions/Function1;

    .line 51
    .line 52
    move-object v15, v14

    .line 53
    iget-object v14, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->onLinkLongPressCallback:Lkotlin/jvm/functions/Function1;

    .line 54
    .line 55
    move-object/from16 v16, v15

    .line 56
    .line 57
    iget-object v15, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->onTaskListItemPressCallback:Lkotlin/jvm/functions/Function3;

    .line 58
    .line 59
    move-object/from16 v17, v1

    .line 60
    .line 61
    new-instance v1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$segmentViewConfig$1;

    .line 62
    .line 63
    invoke-direct {v1, v0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$segmentViewConfig$1;-><init>(Ljava/lang/Object;)V

    .line 64
    .line 65
    .line 66
    move-object/from16 v18, v1

    .line 67
    .line 68
    iget-object v1, v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->latexErrorReporter:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    .line 69
    .line 70
    move-object/from16 v19, v1

    .line 71
    .line 72
    new-instance v1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$segmentViewConfig$2;

    .line 73
    .line 74
    invoke-direct {v1, v0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$segmentViewConfig$2;-><init>(Ljava/lang/Object;)V

    .line 75
    .line 76
    .line 77
    move-object/from16 v0, v16

    .line 78
    .line 79
    move-object/from16 v16, v18

    .line 80
    .line 81
    move-object/from16 v18, v1

    .line 82
    .line 83
    move-object/from16 v1, v17

    .line 84
    .line 85
    move-object/from16 v17, v19

    .line 86
    .line 87
    invoke-direct/range {v0 .. v18}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;-><init>(Landroid/content/Context;Lcom/swmansion/enriched/markdown/styles/StyleConfig;ZFLcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;Ljava/lang/String;ZLjava/lang/Integer;Ljava/lang/Integer;Ljava/util/List;Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function3;Lhz0;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;Lhz0;)V

    .line 88
    .line 89
    .line 90
    return-object v0
.end method

.method public static synthetic setMarkdownContent$default(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;ZILjava/lang/Object;)V
    .locals 0

    .line 1
    and-int/lit8 p3, p3, 0x2

    .line 2
    .line 3
    if-eqz p3, :cond_0

    .line 4
    .line 5
    const/4 p2, 0x0

    .line 6
    :cond_0
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setMarkdownContent(Ljava/lang/String;Z)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method private final stepBlockSlotReveal()V
    .locals 1

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->applyBlockSlotReveal()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-lez v0, :cond_0

    .line 9
    .line 10
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->layoutSegments()V

    .line 11
    .line 12
    .line 13
    :cond_0
    return-void
.end method

.method private final updateBlockSlotHeights(Ljava/util/Map;)Z
    .locals 4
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
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->applyBlockSlotHeights$com_dsh_mobile_react_native_enriched_markdown_release(Ljava/util/Map;)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->blockSlotReveal:Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;

    .line 6
    .line 7
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->getSegmentViews()Ljava/util/List;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    iget-boolean v3, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->streamingAnimation:Z

    .line 12
    .line 13
    if-eqz v3, :cond_0

    .line 14
    .line 15
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 16
    .line 17
    .line 18
    move-result-object v3

    .line 19
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    invoke-static {v3}, Lcom/swmansion/enriched/markdown/utils/common/MotionPreferencesKt;->isReducedMotionEnabled(Landroid/content/Context;)Z

    .line 23
    .line 24
    .line 25
    move-result v3

    .line 26
    if-nez v3, :cond_0

    .line 27
    .line 28
    const/4 v3, 0x1

    .line 29
    goto :goto_0

    .line 30
    :cond_0
    const/4 v3, 0x0

    .line 31
    :goto_0
    invoke-virtual {v1, p1, v2, v3}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;->noteHeights(Ljava/util/Map;Ljava/util/List;Z)V

    .line 32
    .line 33
    .line 34
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->applyBlockSlotReveal()V

    .line 35
    .line 36
    .line 37
    return v0
.end method

.method private static final videoContainerClass_delegate$lambda$0()Ljava/lang/Class;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->videoContainerClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    return-object v0
.end method


# virtual methods
.method public final applySlotPlacements(Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 3

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/slots/SlotPlacements;->Companion:Lcom/swmansion/enriched/markdown/slots/SlotPlacements$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x2

    .line 5
    invoke-static {v0, p1, v1, v2, v1}, Lcom/swmansion/enriched/markdown/slots/SlotPlacements$Companion;->from$default(Lcom/swmansion/enriched/markdown/slots/SlotPlacements$Companion;Lcom/facebook/react/bridge/ReadableMap;Lkotlin/jvm/functions/Function1;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/slots/SlotPlacements;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/slots/SlotPlacements;->getHeightsPx()Ljava/util/Map;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->blockSlotHeights:Ljava/util/Map;

    .line 14
    .line 15
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->blockSlotReveal:Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;

    .line 16
    .line 17
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/slots/SlotPlacements;->getIds()Ljava/util/Set;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    invoke-virtual {v0, v1}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;->keepSlotIds(Ljava/util/Set;)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/slots/SlotPlacements;->getHeightsPx()Ljava/util/Map;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->updateBlockSlotHeights(Ljava/util/Map;)Z

    .line 29
    .line 30
    .line 31
    move-result v0

    .line 32
    if-eqz v0, :cond_0

    .line 33
    .line 34
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 35
    .line 36
    .line 37
    move-result v0

    .line 38
    if-lez v0, :cond_0

    .line 39
    .line 40
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->layoutSegments()V

    .line 41
    .line 42
    .line 43
    invoke-virtual {p0}, Landroid/view/View;->requestLayout()V

    .line 44
    .line 45
    .line 46
    :cond_0
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->activeBlockSlotIds:Ljava/util/Set;

    .line 47
    .line 48
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/slots/SlotPlacements;->getPlaced()Ljava/util/Set;

    .line 49
    .line 50
    .line 51
    move-result-object v1

    .line 52
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 53
    .line 54
    .line 55
    move-result v0

    .line 56
    if-nez v0, :cond_1

    .line 57
    .line 58
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/slots/SlotPlacements;->getPlaced()Ljava/util/Set;

    .line 59
    .line 60
    .line 61
    move-result-object p1

    .line 62
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->activeBlockSlotIds:Ljava/util/Set;

    .line 63
    .line 64
    const/4 p1, 0x0

    .line 65
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->renderPending:Z

    .line 66
    .line 67
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->renderSynchronously()V

    .line 68
    .line 69
    .line 70
    :cond_1
    return-void
.end method

.method public final cleanup()V
    .locals 4

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->isDisposed:Z

    .line 3
    .line 4
    iget-wide v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->currentRenderId:J

    .line 5
    .line 6
    const-wide/16 v2, 0x1

    .line 7
    .line 8
    add-long/2addr v0, v2

    .line 9
    iput-wide v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->currentRenderId:J

    .line 10
    .line 11
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->blockSlotReveal:Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;

    .line 12
    .line 13
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;->reset()V

    .line 14
    .line 15
    .line 16
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->executor:Ljava/util/concurrent/ExecutorService;

    .line 17
    .line 18
    invoke-interface {v0}, Ljava/util/concurrent/ExecutorService;->shutdownNow()Ljava/util/List;

    .line 19
    .line 20
    .line 21
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->mainHandler:Landroid/os/Handler;

    .line 22
    .line 23
    const/4 v1, 0x0

    .line 24
    invoke-virtual {v0, v1}, Landroid/os/Handler;->removeCallbacksAndMessages(Ljava/lang/Object;)V

    .line 25
    .line 26
    .line 27
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->stateWrapper:Lcom/facebook/react/uimanager/StateWrapper;

    .line 28
    .line 29
    return-void
.end method

.method public final commitProps()V
    .locals 4

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->isDisposed:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    sget-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/MeasurementStore;

    .line 6
    .line 7
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->allowFontScaling:Z

    .line 12
    .line 13
    iget v3, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->maxFontSizeMultiplier:F

    .line 14
    .line 15
    invoke-virtual {v0, v1, v2, v3}, Lcom/swmansion/enriched/markdown/MeasurementStore;->updateFontScalingSettings(IZF)V

    .line 16
    .line 17
    .line 18
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->renderPending:Z

    .line 19
    .line 20
    if-eqz v0, :cond_0

    .line 21
    .line 22
    const/4 v0, 0x0

    .line 23
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->renderPending:Z

    .line 24
    .line 25
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->scheduleRenderIfNeeded()V

    .line 26
    .line 27
    .line 28
    :cond_0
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

.method public final getCodeBlockStreamingMode()Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->codeBlockStreamingMode:Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCurrentMarkdown()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->currentMarkdown:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEnableBlockContextMenu()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->getEnableBlockContextMenu()Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final getEnableCodeBlockPress()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->getEnableCodeBlockPress()Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final getEnableCodeBlockWrapToggle()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->codeBlockWrapState:Lcom/swmansion/enriched/markdown/CodeBlockWrapState;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->getEnabled()Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final getEnableTaskListItemToggle()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->enableTaskListItemToggle:Z

    .line 2
    .line 3
    return p0
.end method

.method public getImagePressEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->imagePressEnabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getMarkdownStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->markdownStyle:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMd4cFlags()Lcom/swmansion/enriched/markdown/parser/Md4cFlags;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->md4cFlags:Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMediaStreamingMode()Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->mediaStreamingMode:Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;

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
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->onContextMenuItemPressCallback:Lhz0;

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
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->onSelectionCopyCallback:Lhz0;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSlotLayer()Lcom/swmansion/enriched/markdown/slots/BlockSlotLayer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->slotLayer:Lcom/swmansion/enriched/markdown/slots/BlockSlotLayer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSpoilerOverlay()Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->spoilerOverlay:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getStateWrapper()Lcom/facebook/react/uimanager/StateWrapper;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->stateWrapper:Lcom/facebook/react/uimanager/StateWrapper;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getStreamingAnimation()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->streamingAnimation:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getTableStreamingMode()Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->tableStreamingMode:Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;

    .line 2
    .line 3
    return-object p0
.end method

.method public getTextPressEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->textPressEnabled:Z

    .line 2
    .line 3
    return p0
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
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->allowFontScaling:Z

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    iget p1, p1, Landroid/content/res/Configuration;->fontScale:F

    .line 12
    .line 13
    iget v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->lastKnownFontScale:F

    .line 14
    .line 15
    cmpg-float v0, p1, v0

    .line 16
    .line 17
    if-eqz v0, :cond_0

    .line 18
    .line 19
    iput p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->lastKnownFontScale:F

    .line 20
    .line 21
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->recreateStyleConfig()V

    .line 22
    .line 23
    .line 24
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dirtyFlags:Ljava/util/EnumSet;

    .line 25
    .line 26
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    sget-object v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;->RECREATE_SEGMENTS:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;

    .line 30
    .line 31
    invoke-interface {p1, v0}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 32
    .line 33
    .line 34
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dirtyFlags:Ljava/util/EnumSet;

    .line 35
    .line 36
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 37
    .line 38
    .line 39
    sget-object v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;->FORCE_HEIGHT:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;

    .line 40
    .line 41
    invoke-interface {p1, v0}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 42
    .line 43
    .line 44
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->scheduleRenderIfNeeded()V

    .line 45
    .line 46
    .line 47
    :cond_0
    return-void
.end method

.method public final onImageLayoutChanged()V
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->isDisposed:Z

    .line 2
    .line 3
    if-nez v0, :cond_1

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-lez v0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->layoutSegments()V

    .line 12
    .line 13
    .line 14
    invoke-virtual {p0}, Landroid/view/View;->requestLayout()V

    .line 15
    .line 16
    .line 17
    :cond_0
    sget-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/MeasurementStore;

    .line 18
    .line 19
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    invoke-virtual {v0, v1}, Lcom/swmansion/enriched/markdown/MeasurementStore;->invalidate(I)V

    .line 24
    .line 25
    .line 26
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->stateWrapper:Lcom/facebook/react/uimanager/StateWrapper;

    .line 27
    .line 28
    if-nez v0, :cond_2

    .line 29
    .line 30
    :cond_1
    return-void

    .line 31
    :cond_2
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 32
    .line 33
    .line 34
    move-result-object v1

    .line 35
    iget v2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->forceHeightRecalculationCounter:I

    .line 36
    .line 37
    add-int/lit8 v2, v2, 0x1

    .line 38
    .line 39
    iput v2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->forceHeightRecalculationCounter:I

    .line 40
    .line 41
    const-string p0, "forceHeightRecalculationCounter"

    .line 42
    .line 43
    invoke-interface {v1, p0, v2}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 44
    .line 45
    .line 46
    invoke-interface {v0, v1}, Lcom/facebook/react/uimanager/StateWrapper;->updateState(Lcom/facebook/react/bridge/WritableMap;)V

    .line 47
    .line 48
    .line 49
    return-void
.end method

.method public onLayout(ZIIII)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->layoutSegments()V

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->slotLayer:Lcom/swmansion/enriched/markdown/slots/BlockSlotLayer;

    .line 5
    .line 6
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 7
    .line 8
    .line 9
    move-result p2

    .line 10
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    const/4 p3, 0x0

    .line 15
    invoke-virtual {p1, p3, p3, p2, p0}, Landroid/view/View;->layout(IIII)V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public final setAccessibilityLabels(Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;)V
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 5
    .line 6
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-nez v0, :cond_9

    .line 11
    .line 12
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 13
    .line 14
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->getSegmentViews()Ljava/util/List;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    new-instance v1, Ljava/util/ArrayList;

    .line 19
    .line 20
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 21
    .line 22
    .line 23
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    :cond_0
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 28
    .line 29
    .line 30
    move-result v2

    .line 31
    if-eqz v2, :cond_1

    .line 32
    .line 33
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v2

    .line 37
    instance-of v3, v2, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;

    .line 38
    .line 39
    if-eqz v3, :cond_0

    .line 40
    .line 41
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 42
    .line 43
    .line 44
    goto :goto_0

    .line 45
    :cond_1
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 46
    .line 47
    .line 48
    move-result v0

    .line 49
    const/4 v2, 0x0

    .line 50
    move v3, v2

    .line 51
    :goto_1
    if-ge v3, v0, :cond_2

    .line 52
    .line 53
    invoke-virtual {v1, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 54
    .line 55
    .line 56
    move-result-object v4

    .line 57
    add-int/lit8 v3, v3, 0x1

    .line 58
    .line 59
    check-cast v4, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;

    .line 60
    .line 61
    invoke-virtual {v4, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->setAccessibilityLabels(Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;)V

    .line 62
    .line 63
    .line 64
    goto :goto_1

    .line 65
    :cond_2
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->getSegmentViews()Ljava/util/List;

    .line 66
    .line 67
    .line 68
    move-result-object v0

    .line 69
    new-instance v1, Ljava/util/ArrayList;

    .line 70
    .line 71
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 72
    .line 73
    .line 74
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 75
    .line 76
    .line 77
    move-result-object v0

    .line 78
    :cond_3
    :goto_2
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 79
    .line 80
    .line 81
    move-result v3

    .line 82
    if-eqz v3, :cond_4

    .line 83
    .line 84
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 85
    .line 86
    .line 87
    move-result-object v3

    .line 88
    instance-of v4, v3, Lcom/swmansion/enriched/markdown/segments/TableContainerView;

    .line 89
    .line 90
    if-eqz v4, :cond_3

    .line 91
    .line 92
    invoke-virtual {v1, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 93
    .line 94
    .line 95
    goto :goto_2

    .line 96
    :cond_4
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 97
    .line 98
    .line 99
    move-result v0

    .line 100
    move v3, v2

    .line 101
    :goto_3
    if-ge v3, v0, :cond_5

    .line 102
    .line 103
    invoke-virtual {v1, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 104
    .line 105
    .line 106
    move-result-object v4

    .line 107
    add-int/lit8 v3, v3, 0x1

    .line 108
    .line 109
    check-cast v4, Lcom/swmansion/enriched/markdown/segments/TableContainerView;

    .line 110
    .line 111
    invoke-virtual {v4, p1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->setAccessibilityLabels(Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;)V

    .line 112
    .line 113
    .line 114
    goto :goto_3

    .line 115
    :cond_5
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->codeBlockViews$com_dsh_mobile_react_native_enriched_markdown_release()Luj2;

    .line 116
    .line 117
    .line 118
    move-result-object v0

    .line 119
    invoke-interface {v0}, Luj2;->iterator()Ljava/util/Iterator;

    .line 120
    .line 121
    .line 122
    move-result-object v0

    .line 123
    :goto_4
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 124
    .line 125
    .line 126
    move-result v1

    .line 127
    if-eqz v1, :cond_6

    .line 128
    .line 129
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 130
    .line 131
    .line 132
    move-result-object v1

    .line 133
    check-cast v1, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 134
    .line 135
    invoke-virtual {v1, p1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->setAccessibilityLabels(Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;)V

    .line 136
    .line 137
    .line 138
    goto :goto_4

    .line 139
    :cond_6
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->getMathContainerClass()Ljava/lang/Class;

    .line 140
    .line 141
    .line 142
    move-result-object v0

    .line 143
    if-eqz v0, :cond_9

    .line 144
    .line 145
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->getSegmentViews()Ljava/util/List;

    .line 146
    .line 147
    .line 148
    move-result-object p0

    .line 149
    new-instance v1, Ljava/util/ArrayList;

    .line 150
    .line 151
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 152
    .line 153
    .line 154
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 155
    .line 156
    .line 157
    move-result-object p0

    .line 158
    :cond_7
    :goto_5
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 159
    .line 160
    .line 161
    move-result v3

    .line 162
    if-eqz v3, :cond_8

    .line 163
    .line 164
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 165
    .line 166
    .line 167
    move-result-object v3

    .line 168
    move-object v4, v3

    .line 169
    check-cast v4, Landroid/view/View;

    .line 170
    .line 171
    invoke-virtual {v0, v4}, Ljava/lang/Class;->isInstance(Ljava/lang/Object;)Z

    .line 172
    .line 173
    .line 174
    move-result v4

    .line 175
    if-eqz v4, :cond_7

    .line 176
    .line 177
    invoke-virtual {v1, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 178
    .line 179
    .line 180
    goto :goto_5

    .line 181
    :cond_8
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 182
    .line 183
    .line 184
    move-result p0

    .line 185
    :catchall_0
    :goto_6
    if-ge v2, p0, :cond_9

    .line 186
    .line 187
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 188
    .line 189
    .line 190
    move-result-object v3

    .line 191
    add-int/lit8 v2, v2, 0x1

    .line 192
    .line 193
    check-cast v3, Landroid/view/View;

    .line 194
    .line 195
    :try_start_0
    const-string v4, "setAccessibilityLabels"

    .line 196
    .line 197
    const-class v5, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 198
    .line 199
    filled-new-array {v5}, [Ljava/lang/Class;

    .line 200
    .line 201
    .line 202
    move-result-object v5

    .line 203
    invoke-virtual {v0, v4, v5}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 204
    .line 205
    .line 206
    move-result-object v4

    .line 207
    filled-new-array {p1}, [Ljava/lang/Object;

    .line 208
    .line 209
    .line 210
    move-result-object v5

    .line 211
    invoke-virtual {v4, v3, v5}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 212
    .line 213
    .line 214
    goto :goto_6

    .line 215
    :cond_9
    return-void
.end method

.method public final setAllowFontScaling(Z)V
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->allowFontScaling:Z

    .line 2
    .line 3
    if-ne v0, p1, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->allowFontScaling:Z

    .line 7
    .line 8
    sget-object p1, Lcom/swmansion/enriched/markdown/MeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/MeasurementStore;

    .line 9
    .line 10
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->allowFontScaling:Z

    .line 15
    .line 16
    iget v2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->maxFontSizeMultiplier:F

    .line 17
    .line 18
    invoke-virtual {p1, v0, v1, v2}, Lcom/swmansion/enriched/markdown/MeasurementStore;->updateFontScalingSettings(IZF)V

    .line 19
    .line 20
    .line 21
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->recreateStyleConfig()V

    .line 22
    .line 23
    .line 24
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dirtyFlags:Ljava/util/EnumSet;

    .line 25
    .line 26
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    sget-object v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;->RECREATE_SEGMENTS:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;

    .line 30
    .line 31
    invoke-interface {p1, v0}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 32
    .line 33
    .line 34
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dirtyFlags:Ljava/util/EnumSet;

    .line 35
    .line 36
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 37
    .line 38
    .line 39
    sget-object v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;->FORCE_HEIGHT:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;

    .line 40
    .line 41
    invoke-interface {p1, v0}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 42
    .line 43
    .line 44
    const/4 p1, 0x1

    .line 45
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->renderPending:Z

    .line 46
    .line 47
    return-void
.end method

.method public final setAllowTrailingMargin(Z)V
    .locals 1

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->getTrailingMarginEnabled()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-ne v0, p1, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->setTrailingMarginEnabled(Z)V

    .line 9
    .line 10
    .line 11
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dirtyFlags:Ljava/util/EnumSet;

    .line 12
    .line 13
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    sget-object v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;->RECREATE_SEGMENTS:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;

    .line 17
    .line 18
    invoke-interface {p1, v0}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 19
    .line 20
    .line 21
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dirtyFlags:Ljava/util/EnumSet;

    .line 22
    .line 23
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 24
    .line 25
    .line 26
    sget-object v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;->FORCE_HEIGHT:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;

    .line 27
    .line 28
    invoke-interface {p1, v0}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    const/4 p1, 0x1

    .line 32
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->renderPending:Z

    .line 33
    .line 34
    return-void
.end method

.method public final setCodeBlockStreamingMode(Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->codeBlockStreamingMode:Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;

    .line 5
    .line 6
    if-ne v0, p1, :cond_0

    .line 7
    .line 8
    return-void

    .line 9
    :cond_0
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->codeBlockStreamingMode:Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;

    .line 10
    .line 11
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dirtyFlags:Ljava/util/EnumSet;

    .line 12
    .line 13
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    sget-object v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;->FORCE_HEIGHT:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;

    .line 17
    .line 18
    invoke-interface {p1, v0}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 19
    .line 20
    .line 21
    const/4 p1, 0x1

    .line 22
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->renderPending:Z

    .line 23
    .line 24
    return-void
.end method

.method public final setContextMenuItems(Ljava/util/List;)V
    .locals 5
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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->contextMenuItemTexts:Ljava/util/List;

    .line 5
    .line 6
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->getSegmentViews()Ljava/util/List;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    new-instance v1, Ljava/util/ArrayList;

    .line 11
    .line 12
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 13
    .line 14
    .line 15
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    :cond_0
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 20
    .line 21
    .line 22
    move-result v2

    .line 23
    if-eqz v2, :cond_1

    .line 24
    .line 25
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    instance-of v3, v2, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;

    .line 30
    .line 31
    if-eqz v3, :cond_0

    .line 32
    .line 33
    invoke-interface {v1, v2}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 34
    .line 35
    .line 36
    goto :goto_0

    .line 37
    :cond_1
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 38
    .line 39
    .line 40
    move-result v0

    .line 41
    const/4 v2, 0x0

    .line 42
    :goto_1
    if-ge v2, v0, :cond_2

    .line 43
    .line 44
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object v3

    .line 48
    add-int/lit8 v2, v2, 0x1

    .line 49
    .line 50
    check-cast v3, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;

    .line 51
    .line 52
    new-instance v4, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$setContextMenuItems$1$1;

    .line 53
    .line 54
    invoke-direct {v4, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$setContextMenuItems$1$1;-><init>(Ljava/lang/Object;)V

    .line 55
    .line 56
    .line 57
    invoke-virtual {v3, p1, v4}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->setContextMenuItems(Ljava/util/List;Lhz0;)V

    .line 58
    .line 59
    .line 60
    goto :goto_1

    .line 61
    :cond_2
    return-void
.end method

.method public final setEnableBlockContextMenu(Z)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->setEnableBlockContextMenu(Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final setEnableCodeBlockPress(Z)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->setEnableCodeBlockPress(Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final setEnableCodeBlockWrapToggle(Z)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->codeBlockWrapState:Lcom/swmansion/enriched/markdown/CodeBlockWrapState;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->setEnabled(Z)Z

    .line 4
    .line 5
    .line 6
    move-result p1

    .line 7
    if-eqz p1, :cond_0

    .line 8
    .line 9
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->onImageLayoutChanged()V

    .line 10
    .line 11
    .line 12
    :cond_0
    return-void
.end method

.method public final setEnableImagePress(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->imagePressEnabled:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setEnableTaskListItemToggle(Z)V
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->enableTaskListItemToggle:Z

    .line 2
    .line 3
    if-eq v0, p1, :cond_2

    .line 4
    .line 5
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->enableTaskListItemToggle:Z

    .line 6
    .line 7
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->getSegmentViews()Ljava/util/List;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    new-instance v0, Ljava/util/ArrayList;

    .line 12
    .line 13
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 14
    .line 15
    .line 16
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    :cond_0
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 21
    .line 22
    .line 23
    move-result v1

    .line 24
    if-eqz v1, :cond_1

    .line 25
    .line 26
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object v1

    .line 30
    instance-of v2, v1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;

    .line 31
    .line 32
    if-eqz v2, :cond_0

    .line 33
    .line 34
    invoke-interface {v0, v1}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 35
    .line 36
    .line 37
    goto :goto_0

    .line 38
    :cond_1
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 39
    .line 40
    .line 41
    move-result p0

    .line 42
    const/4 v1, 0x0

    .line 43
    :goto_1
    if-ge v1, p0, :cond_2

    .line 44
    .line 45
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    move-result-object v2

    .line 49
    add-int/lit8 v1, v1, 0x1

    .line 50
    .line 51
    check-cast v2, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;

    .line 52
    .line 53
    invoke-virtual {v2, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->setEnableTaskListItemToggle(Z)V

    .line 54
    .line 55
    .line 56
    goto :goto_1

    .line 57
    :cond_2
    return-void
.end method

.method public final setEnableTextPress(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->textPressEnabled:Z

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
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->imageRequestHeaders:Ljava/util/Map;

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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->imageRequestHeaders:Ljava/util/Map;

    .line 14
    .line 15
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->markdownStyle:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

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
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dirtyFlags:Ljava/util/EnumSet;

    .line 23
    .line 24
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    sget-object v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;->RECREATE_SEGMENTS:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;

    .line 28
    .line 29
    invoke-interface {p1, v0}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 30
    .line 31
    .line 32
    const/4 p1, 0x1

    .line 33
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->renderPending:Z

    .line 34
    .line 35
    return-void
.end method

.method public final setImageSources(Ljava/util/Map;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/swmansion/enriched/markdown/styles/ImageSourceOverride;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->imageSourceOverrides:Ljava/util/Map;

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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->imageSourceOverrides:Ljava/util/Map;

    .line 14
    .line 15
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->markdownStyle:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 16
    .line 17
    if-eqz v0, :cond_1

    .line 18
    .line 19
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->setImageSourceOverrides(Ljava/util/Map;)V

    .line 20
    .line 21
    .line 22
    :cond_1
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dirtyFlags:Ljava/util/EnumSet;

    .line 23
    .line 24
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    sget-object v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;->RECREATE_SEGMENTS:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;

    .line 28
    .line 29
    invoke-interface {p1, v0}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 30
    .line 31
    .line 32
    const/4 p1, 0x1

    .line 33
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->renderPending:Z

    .line 34
    .line 35
    return-void
.end method

.method public final setInlineCodeLinkRegex(Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->inlineCodeLinkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->inlineCodeLinkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 11
    .line 12
    const/4 p1, 0x1

    .line 13
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->renderPending:Z

    .line 14
    .line 15
    return-void
.end method

.method public final setIsGFM(Z)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->isGFM:Z

    .line 2
    .line 3
    if-ne v0, p1, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->isGFM:Z

    .line 7
    .line 8
    const/4 p1, 0x1

    .line 9
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->renderPending:Z

    .line 10
    .line 11
    return-void
.end method

.method public final setIsSelectable(Z)V
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->selectable:Z

    .line 2
    .line 3
    if-eq v0, p1, :cond_2

    .line 4
    .line 5
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->selectable:Z

    .line 6
    .line 7
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->getSegmentViews()Ljava/util/List;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    new-instance v0, Ljava/util/ArrayList;

    .line 12
    .line 13
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 14
    .line 15
    .line 16
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    :cond_0
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 21
    .line 22
    .line 23
    move-result v1

    .line 24
    if-eqz v1, :cond_1

    .line 25
    .line 26
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object v1

    .line 30
    instance-of v2, v1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;

    .line 31
    .line 32
    if-eqz v2, :cond_0

    .line 33
    .line 34
    invoke-interface {v0, v1}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 35
    .line 36
    .line 37
    goto :goto_0

    .line 38
    :cond_1
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 39
    .line 40
    .line 41
    move-result p0

    .line 42
    const/4 v1, 0x0

    .line 43
    :goto_1
    if-ge v1, p0, :cond_2

    .line 44
    .line 45
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    move-result-object v2

    .line 49
    add-int/lit8 v1, v1, 0x1

    .line 50
    .line 51
    check-cast v2, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;

    .line 52
    .line 53
    invoke-virtual {v2, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->setIsSelectable(Z)V

    .line 54
    .line 55
    .line 56
    goto :goto_1

    .line 57
    :cond_2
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
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->linkPillContent:Ljava/util/Map;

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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->linkPillContent:Ljava/util/Map;

    .line 14
    .line 15
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->markdownStyle:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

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
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dirtyFlags:Ljava/util/EnumSet;

    .line 23
    .line 24
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    sget-object v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;->RECREATE_SEGMENTS:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;

    .line 28
    .line 29
    invoke-interface {p1, v0}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 30
    .line 31
    .line 32
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dirtyFlags:Ljava/util/EnumSet;

    .line 33
    .line 34
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    sget-object v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;->FORCE_HEIGHT:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;

    .line 38
    .line 39
    invoke-interface {p1, v0}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 40
    .line 41
    .line 42
    const/4 p1, 0x1

    .line 43
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->renderPending:Z

    .line 44
    .line 45
    return-void
.end method

.method public final setLinkRegex(Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->linkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->linkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 11
    .line 12
    const/4 p1, 0x1

    .line 13
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->renderPending:Z

    .line 14
    .line 15
    return-void
.end method

.method public final setMarkdownContent(Ljava/lang/String;Z)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    if-nez p2, :cond_0

    .line 5
    .line 6
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->codeBlockWrapState:Lcom/swmansion/enriched/markdown/CodeBlockWrapState;

    .line 7
    .line 8
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->currentMarkdown:Ljava/lang/String;

    .line 9
    .line 10
    invoke-virtual {p2, p1, v0}, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->onMarkdownProp(Ljava/lang/String;Ljava/lang/String;)Z

    .line 11
    .line 12
    .line 13
    move-result p2

    .line 14
    if-eqz p2, :cond_0

    .line 15
    .line 16
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dirtyFlags:Ljava/util/EnumSet;

    .line 17
    .line 18
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    sget-object v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;->REMEASURE:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;

    .line 22
    .line 23
    invoke-interface {p2, v0}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 24
    .line 25
    .line 26
    :cond_0
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->currentMarkdown:Ljava/lang/String;

    .line 27
    .line 28
    invoke-static {p2, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    move-result p2

    .line 32
    if-eqz p2, :cond_1

    .line 33
    .line 34
    return-void

    .line 35
    :cond_1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->currentMarkdown:Ljava/lang/String;

    .line 36
    .line 37
    const/4 p1, 0x1

    .line 38
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->renderPending:Z

    .line 39
    .line 40
    return-void
.end method

.method public final setMarkdownStyle(Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 4

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->markdownStyleMap:Lcom/facebook/react/bridge/ReadableMap;

    .line 2
    .line 3
    if-eqz p1, :cond_0

    .line 4
    .line 5
    new-instance v0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 6
    .line 7
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->allowFontScaling:Z

    .line 15
    .line 16
    iget v3, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->maxFontSizeMultiplier:F

    .line 17
    .line 18
    invoke-direct {v0, p1, v1, v2, v3}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;-><init>(Lcom/facebook/react/bridge/ReadableMap;Landroid/content/Context;ZF)V

    .line 19
    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    const/4 v0, 0x0

    .line 23
    :goto_0
    if-eqz v0, :cond_1

    .line 24
    .line 25
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->imageRequestHeaders:Ljava/util/Map;

    .line 26
    .line 27
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->setImageRequestHeaders(Ljava/util/Map;)V

    .line 28
    .line 29
    .line 30
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->imageSourceOverrides:Ljava/util/Map;

    .line 31
    .line 32
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->setImageSourceOverrides(Ljava/util/Map;)V

    .line 33
    .line 34
    .line 35
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->linkPillContent:Ljava/util/Map;

    .line 36
    .line 37
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->setLinkPillContent(Ljava/util/Map;)V

    .line 38
    .line 39
    .line 40
    :cond_1
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->markdownStyle:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 41
    .line 42
    invoke-static {p1, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 43
    .line 44
    .line 45
    move-result p1

    .line 46
    if-eqz p1, :cond_2

    .line 47
    .line 48
    return-void

    .line 49
    :cond_2
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->markdownStyle:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 50
    .line 51
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dirtyFlags:Ljava/util/EnumSet;

    .line 52
    .line 53
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 54
    .line 55
    .line 56
    sget-object v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;->RECREATE_SEGMENTS:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;

    .line 57
    .line 58
    invoke-interface {p1, v0}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 59
    .line 60
    .line 61
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dirtyFlags:Ljava/util/EnumSet;

    .line 62
    .line 63
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 64
    .line 65
    .line 66
    sget-object v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;->FORCE_HEIGHT:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;

    .line 67
    .line 68
    invoke-interface {p1, v0}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 69
    .line 70
    .line 71
    const/4 p1, 0x1

    .line 72
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->renderPending:Z

    .line 73
    .line 74
    return-void
.end method

.method public final setMaxFontSizeMultiplier(F)V
    .locals 3

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->maxFontSizeMultiplier:F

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
    iput p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->maxFontSizeMultiplier:F

    .line 9
    .line 10
    sget-object p1, Lcom/swmansion/enriched/markdown/MeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/MeasurementStore;

    .line 11
    .line 12
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->allowFontScaling:Z

    .line 17
    .line 18
    iget v2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->maxFontSizeMultiplier:F

    .line 19
    .line 20
    invoke-virtual {p1, v0, v1, v2}, Lcom/swmansion/enriched/markdown/MeasurementStore;->updateFontScalingSettings(IZF)V

    .line 21
    .line 22
    .line 23
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->recreateStyleConfig()V

    .line 24
    .line 25
    .line 26
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dirtyFlags:Ljava/util/EnumSet;

    .line 27
    .line 28
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    sget-object v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;->RECREATE_SEGMENTS:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;

    .line 32
    .line 33
    invoke-interface {p1, v0}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 34
    .line 35
    .line 36
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dirtyFlags:Ljava/util/EnumSet;

    .line 37
    .line 38
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 39
    .line 40
    .line 41
    sget-object v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;->FORCE_HEIGHT:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;

    .line 42
    .line 43
    invoke-interface {p1, v0}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 44
    .line 45
    .line 46
    const/4 p1, 0x1

    .line 47
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->renderPending:Z

    .line 48
    .line 49
    return-void
.end method

.method public final setMd4cFlags(Lcom/swmansion/enriched/markdown/parser/Md4cFlags;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->md4cFlags:Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->md4cFlags:Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 14
    .line 15
    const/4 p1, 0x1

    .line 16
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->renderPending:Z

    .line 17
    .line 18
    return-void
.end method

.method public final setMediaStreamingMode(Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->mediaStreamingMode:Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;

    .line 5
    .line 6
    if-ne v0, p1, :cond_0

    .line 7
    .line 8
    return-void

    .line 9
    :cond_0
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->mediaStreamingMode:Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;

    .line 10
    .line 11
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dirtyFlags:Ljava/util/EnumSet;

    .line 12
    .line 13
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    sget-object v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;->FORCE_HEIGHT:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;

    .line 17
    .line 18
    invoke-interface {p1, v0}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 19
    .line 20
    .line 21
    const/4 p1, 0x1

    .line 22
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->renderPending:Z

    .line 23
    .line 24
    return-void
.end method

.method public final setOnCodeBlockPressCallback(Lkotlin/jvm/functions/Function2;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function2;",
            ")V"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->setOnCodeBlockPress(Lkotlin/jvm/functions/Function2;)V

    .line 4
    .line 5
    .line 6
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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->onContextMenuItemPressCallback:Lhz0;

    .line 2
    .line 3
    return-void
.end method

.method public final setOnCopyPressCallback(Lkotlin/jvm/functions/Function2;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function2;",
            ")V"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->setOnCopyPress(Lkotlin/jvm/functions/Function2;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final setOnLatexErrorCallback(Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->onLatexErrorCallback:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->onLinkLongPressCallback:Lkotlin/jvm/functions/Function1;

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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->onLinkPressCallback:Lkotlin/jvm/functions/Function1;

    .line 5
    .line 6
    return-void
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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->onSelectionCopyCallback:Lhz0;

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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->onTaskListItemPressCallback:Lkotlin/jvm/functions/Function3;

    .line 2
    .line 3
    return-void
.end method

.method public final setSelectionColor(Ljava/lang/Integer;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->selectionColor:Ljava/lang/Integer;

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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->selectionColor:Ljava/lang/Integer;

    .line 11
    .line 12
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->applySelectionColorsToSegments()V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public final setSelectionHandleColor(Ljava/lang/Integer;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->selectionHandleColor:Ljava/lang/Integer;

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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->selectionHandleColor:Ljava/lang/Integer;

    .line 11
    .line 12
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->applySelectionColorsToSegments()V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public final setSelectionMenuConfig(Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->selectionMenuConfig:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 5
    .line 6
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-nez v0, :cond_2

    .line 11
    .line 12
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->selectionMenuConfig:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 13
    .line 14
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 15
    .line 16
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->getCopyLabel()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    invoke-virtual {v0, v1}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->setCopyLabel(Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 24
    .line 25
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->getCopyAsMarkdownLabel()Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    invoke-virtual {v0, v1}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->setCopyAsMarkdownLabel(Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->getSegmentViews()Ljava/util/List;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    new-instance v0, Ljava/util/ArrayList;

    .line 37
    .line 38
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 39
    .line 40
    .line 41
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    :cond_0
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 46
    .line 47
    .line 48
    move-result v1

    .line 49
    if-eqz v1, :cond_1

    .line 50
    .line 51
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    move-result-object v1

    .line 55
    instance-of v2, v1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;

    .line 56
    .line 57
    if-eqz v2, :cond_0

    .line 58
    .line 59
    invoke-interface {v0, v1}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 60
    .line 61
    .line 62
    goto :goto_0

    .line 63
    :cond_1
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 64
    .line 65
    .line 66
    move-result p0

    .line 67
    const/4 v1, 0x0

    .line 68
    :goto_1
    if-ge v1, p0, :cond_2

    .line 69
    .line 70
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 71
    .line 72
    .line 73
    move-result-object v2

    .line 74
    add-int/lit8 v1, v1, 0x1

    .line 75
    .line 76
    check-cast v2, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;

    .line 77
    .line 78
    invoke-virtual {v2, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->setSelectionMenuConfig(Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;)V

    .line 79
    .line 80
    .line 81
    goto :goto_1

    .line 82
    :cond_2
    return-void
.end method

.method public final setSpoilerOverlay(Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->spoilerOverlay:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 5
    .line 6
    if-eq v0, p1, :cond_2

    .line 7
    .line 8
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->spoilerOverlay:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 9
    .line 10
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->getSegmentViews()Ljava/util/List;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    new-instance v0, Ljava/util/ArrayList;

    .line 15
    .line 16
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 17
    .line 18
    .line 19
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    :cond_0
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 24
    .line 25
    .line 26
    move-result v1

    .line 27
    if-eqz v1, :cond_1

    .line 28
    .line 29
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object v1

    .line 33
    instance-of v2, v1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;

    .line 34
    .line 35
    if-eqz v2, :cond_0

    .line 36
    .line 37
    invoke-interface {v0, v1}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    goto :goto_0

    .line 41
    :cond_1
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 42
    .line 43
    .line 44
    move-result p0

    .line 45
    const/4 v1, 0x0

    .line 46
    :goto_1
    if-ge v1, p0, :cond_2

    .line 47
    .line 48
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    move-result-object v2

    .line 52
    add-int/lit8 v1, v1, 0x1

    .line 53
    .line 54
    check-cast v2, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;

    .line 55
    .line 56
    invoke-virtual {v2, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->setSpoilerOverlay(Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;)V

    .line 57
    .line 58
    .line 59
    goto :goto_1

    .line 60
    :cond_2
    return-void
.end method

.method public final setStateWrapper(Lcom/facebook/react/uimanager/StateWrapper;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->stateWrapper:Lcom/facebook/react/uimanager/StateWrapper;

    .line 2
    .line 3
    return-void
.end method

.method public final setStreamingAnimation(Z)V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->streamingAnimation:Z

    .line 2
    .line 3
    if-eq v0, p1, :cond_0

    .line 4
    .line 5
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->streamingAnimation:Z

    .line 6
    .line 7
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dirtyFlags:Ljava/util/EnumSet;

    .line 8
    .line 9
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    sget-object v1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;->FORCE_HEIGHT:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;

    .line 13
    .line 14
    invoke-interface {v0, v1}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 15
    .line 16
    .line 17
    const/4 v0, 0x1

    .line 18
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->renderPending:Z

    .line 19
    .line 20
    if-nez p1, :cond_0

    .line 21
    .line 22
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->blockSlotReveal:Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;

    .line 23
    .line 24
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealController;->cancel()V

    .line 25
    .line 26
    .line 27
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->applyBlockSlotReveal()V

    .line 28
    .line 29
    .line 30
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 31
    .line 32
    .line 33
    move-result p1

    .line 34
    if-lez p1, :cond_0

    .line 35
    .line 36
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->layoutSegments()V

    .line 37
    .line 38
    .line 39
    :cond_0
    return-void
.end method

.method public final setTableStreamingMode(Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->tableStreamingMode:Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;

    .line 5
    .line 6
    if-ne v0, p1, :cond_0

    .line 7
    .line 8
    return-void

    .line 9
    :cond_0
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->tableStreamingMode:Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;

    .line 10
    .line 11
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dirtyFlags:Ljava/util/EnumSet;

    .line 12
    .line 13
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    sget-object v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;->FORCE_HEIGHT:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;

    .line 17
    .line 18
    invoke-interface {p1, v0}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 19
    .line 20
    .line 21
    const/4 p1, 0x1

    .line 22
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->renderPending:Z

    .line 23
    .line 24
    return-void
.end method

.method public final setTextBreakStrategy(Ljava/lang/String;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->textBreakStrategy:Ljava/lang/String;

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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->textBreakStrategy:Ljava/lang/String;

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
    invoke-virtual {v0, v1, p1}, Lcom/swmansion/enriched/markdown/MeasurementStore;->updateBreakStrategy(ILjava/lang/String;)V

    .line 22
    .line 23
    .line 24
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/common/BreakStrategyUtils;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/BreakStrategyUtils;

    .line 25
    .line 26
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/utils/common/BreakStrategyUtils;->resolveBreakStrategy(Ljava/lang/String;)I

    .line 27
    .line 28
    .line 29
    move-result p1

    .line 30
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->getSegmentViews()Ljava/util/List;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    new-instance v1, Ljava/util/ArrayList;

    .line 35
    .line 36
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 37
    .line 38
    .line 39
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    :cond_1
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 44
    .line 45
    .line 46
    move-result v2

    .line 47
    if-eqz v2, :cond_2

    .line 48
    .line 49
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object v2

    .line 53
    instance-of v3, v2, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;

    .line 54
    .line 55
    if-eqz v3, :cond_1

    .line 56
    .line 57
    invoke-interface {v1, v2}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 58
    .line 59
    .line 60
    goto :goto_0

    .line 61
    :cond_2
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 62
    .line 63
    .line 64
    move-result v0

    .line 65
    const/4 v2, 0x0

    .line 66
    :goto_1
    if-ge v2, v0, :cond_3

    .line 67
    .line 68
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 69
    .line 70
    .line 71
    move-result-object v3

    .line 72
    add-int/lit8 v2, v2, 0x1

    .line 73
    .line 74
    check-cast v3, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;

    .line 75
    .line 76
    invoke-virtual {v3, p1}, Landroid/widget/TextView;->setBreakStrategy(I)V

    .line 77
    .line 78
    .line 79
    goto :goto_1

    .line 80
    :cond_3
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->dirtyFlags:Ljava/util/EnumSet;

    .line 81
    .line 82
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 83
    .line 84
    .line 85
    sget-object v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;->FORCE_HEIGHT:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$DirtyFlag;

    .line 86
    .line 87
    invoke-interface {p1, v0}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 88
    .line 89
    .line 90
    const/4 p1, 0x1

    .line 91
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->renderPending:Z

    .line 92
    .line 93
    return-void
.end method

.method public slotViewsForAccessibility$com_dsh_mobile_react_native_enriched_markdown_release()Ljava/util/Map;
    .locals 3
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
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->slotLayer:Lcom/swmansion/enriched/markdown/slots/BlockSlotLayer;

    .line 2
    .line 3
    new-instance v0, Lx20;

    .line 4
    .line 5
    const/4 v1, 0x5

    .line 6
    invoke-direct {v0, p0, v1}, Lx20;-><init>(Ljava/lang/Object;B)V

    .line 7
    .line 8
    .line 9
    sget-object p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$slotViewsForAccessibility$$inlined$filterIsInstance$1;->INSTANCE:Lcom/swmansion/enriched/markdown/EnrichedMarkdown$slotViewsForAccessibility$$inlined$filterIsInstance$1;

    .line 10
    .line 11
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    new-instance v1, Lis0;

    .line 15
    .line 16
    const/4 v2, 0x1

    .line 17
    invoke-direct {v1, v0, v2, p0}, Lis0;-><init>(Luj2;ZLkotlin/jvm/functions/Function1;)V

    .line 18
    .line 19
    .line 20
    new-instance p0, Ljava/util/LinkedHashMap;

    .line 21
    .line 22
    invoke-direct {p0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 23
    .line 24
    .line 25
    new-instance v0, Lhs0;

    .line 26
    .line 27
    invoke-direct {v0, v1}, Lhs0;-><init>(Lis0;)V

    .line 28
    .line 29
    .line 30
    :goto_0
    invoke-virtual {v0}, Lhs0;->hasNext()Z

    .line 31
    .line 32
    .line 33
    move-result v1

    .line 34
    if-eqz v1, :cond_0

    .line 35
    .line 36
    invoke-virtual {v0}, Lhs0;->next()Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object v1

    .line 40
    move-object v2, v1

    .line 41
    check-cast v2, Lcom/swmansion/enriched/markdown/slots/EnrichedMarkdownBlockSlotView;

    .line 42
    .line 43
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/slots/EnrichedMarkdownBlockSlotView;->getSlotId()Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object v2

    .line 47
    invoke-interface {p0, v2, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    goto :goto_0

    .line 51
    :cond_0
    return-object p0
.end method
