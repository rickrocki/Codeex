.class public final Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;
.super Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/segments/BlockSegmentView;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$ChildFactory;,
        Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$Companion;


# instance fields
.field private admonitionType:Ljava/lang/String;

.field private final backgroundPaint:Landroid/graphics/Paint;

.field private final blockquoteStyle:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

.field private final borderPaint:Landroid/graphics/Paint;

.field private final borderWidthPx:F

.field private cachedMarkdown:Ljava/lang/String;

.field private cachedPlainText:Ljava/lang/String;

.field private final iconPaint:Landroid/graphics/Paint;

.field private final iconSizePx:I

.field private final leftInset:I

.field private final levelIndentPx:F

.field private nested:Z

.field private final paddingPx:F

.field private final parentConfig:Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;

.field private final path:Landroid/graphics/Path;

.field private final radiiArray:[F

.field private final rect:Landroid/graphics/RectF;

.field private final rightInset:I

.field private final titlePaint:Landroid/graphics/Paint;

.field private final verticalInset:I


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->Companion:Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;)V
    .locals 8

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;-><init>(Landroid/content/Context;)V

    .line 8
    .line 9
    .line 10
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->parentConfig:Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;

    .line 11
    .line 12
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 13
    .line 14
    .line 15
    move-result-object p2

    .line 16
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getBlockquoteStyle()Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 17
    .line 18
    .line 19
    move-result-object p2

    .line 20
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->blockquoteStyle:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 21
    .line 22
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getBorderWidth()F

    .line 23
    .line 24
    .line 25
    move-result v0

    .line 26
    iput v0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->borderWidthPx:F

    .line 27
    .line 28
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getPadding()F

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    iput v1, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->paddingPx:F

    .line 33
    .line 34
    invoke-virtual {p1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 35
    .line 36
    .line 37
    move-result-object v2

    .line 38
    invoke-virtual {v2}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 39
    .line 40
    .line 41
    move-result-object v2

    .line 42
    iget v2, v2, Landroid/util/DisplayMetrics;->density:F

    .line 43
    .line 44
    const/high16 v3, 0x41200000    # 10.0f

    .line 45
    .line 46
    mul-float/2addr v2, v3

    .line 47
    iput v2, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->levelIndentPx:F

    .line 48
    .line 49
    add-float/2addr v0, v2

    .line 50
    float-to-double v2, v0

    .line 51
    invoke-static {v2, v3}, Ljava/lang/Math;->ceil(D)D

    .line 52
    .line 53
    .line 54
    move-result-wide v2

    .line 55
    double-to-float v0, v2

    .line 56
    float-to-int v0, v0

    .line 57
    iput v0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->leftInset:I

    .line 58
    .line 59
    float-to-double v1, v1

    .line 60
    invoke-static {v1, v2}, Ljava/lang/Math;->ceil(D)D

    .line 61
    .line 62
    .line 63
    move-result-wide v3

    .line 64
    double-to-float v3, v3

    .line 65
    float-to-int v3, v3

    .line 66
    iput v3, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->verticalInset:I

    .line 67
    .line 68
    invoke-static {v1, v2}, Ljava/lang/Math;->ceil(D)D

    .line 69
    .line 70
    .line 71
    move-result-wide v1

    .line 72
    double-to-float v1, v1

    .line 73
    float-to-int v1, v1

    .line 74
    iput v1, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->rightInset:I

    .line 75
    .line 76
    const-string v2, ""

    .line 77
    .line 78
    iput-object v2, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->cachedMarkdown:Ljava/lang/String;

    .line 79
    .line 80
    iput-object v2, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->cachedPlainText:Ljava/lang/String;

    .line 81
    .line 82
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getFontSize()F

    .line 83
    .line 84
    .line 85
    move-result v2

    .line 86
    float-to-double v4, v2

    .line 87
    invoke-static {v4, v5}, Ljava/lang/Math;->ceil(D)D

    .line 88
    .line 89
    .line 90
    move-result-wide v4

    .line 91
    double-to-float v2, v4

    .line 92
    float-to-int v2, v2

    .line 93
    iput v2, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->iconSizePx:I

    .line 94
    .line 95
    new-instance v2, Landroid/graphics/Paint;

    .line 96
    .line 97
    const/4 v4, 0x1

    .line 98
    invoke-direct {v2, v4}, Landroid/graphics/Paint;-><init>(I)V

    .line 99
    .line 100
    .line 101
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getFontFamily()Ljava/lang/String;

    .line 102
    .line 103
    .line 104
    move-result-object v5

    .line 105
    invoke-virtual {v5}, Ljava/lang/String;->length()I

    .line 106
    .line 107
    .line 108
    move-result v6

    .line 109
    const/4 v7, 0x0

    .line 110
    if-gtz v6, :cond_0

    .line 111
    .line 112
    move-object v5, v7

    .line 113
    :cond_0
    invoke-virtual {p1}, Landroid/content/Context;->getAssets()Landroid/content/res/AssetManager;

    .line 114
    .line 115
    .line 116
    move-result-object p1

    .line 117
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 118
    .line 119
    .line 120
    const/4 v6, -0x1

    .line 121
    invoke-static {v7, v6, v6, v5, p1}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->applyStyles(Landroid/graphics/Typeface;IILjava/lang/String;Landroid/content/res/AssetManager;)Landroid/graphics/Typeface;

    .line 122
    .line 123
    .line 124
    move-result-object p1

    .line 125
    invoke-static {p1, v4}, Landroid/graphics/Typeface;->create(Landroid/graphics/Typeface;I)Landroid/graphics/Typeface;

    .line 126
    .line 127
    .line 128
    move-result-object p1

    .line 129
    invoke-virtual {v2, p1}, Landroid/graphics/Paint;->setTypeface(Landroid/graphics/Typeface;)Landroid/graphics/Typeface;

    .line 130
    .line 131
    .line 132
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getFontSize()F

    .line 133
    .line 134
    .line 135
    move-result p1

    .line 136
    invoke-virtual {v2, p1}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 137
    .line 138
    .line 139
    iput-object v2, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->titlePaint:Landroid/graphics/Paint;

    .line 140
    .line 141
    new-instance p1, Landroid/graphics/Paint;

    .line 142
    .line 143
    invoke-direct {p1, v4}, Landroid/graphics/Paint;-><init>(I)V

    .line 144
    .line 145
    .line 146
    sget-object v2, Landroid/graphics/Paint$Style;->FILL:Landroid/graphics/Paint$Style;

    .line 147
    .line 148
    invoke-virtual {p1, v2}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 149
    .line 150
    .line 151
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->iconPaint:Landroid/graphics/Paint;

    .line 152
    .line 153
    new-instance p1, Landroid/graphics/Paint;

    .line 154
    .line 155
    invoke-direct {p1, v4}, Landroid/graphics/Paint;-><init>(I)V

    .line 156
    .line 157
    .line 158
    invoke-virtual {p1, v2}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 159
    .line 160
    .line 161
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->backgroundPaint:Landroid/graphics/Paint;

    .line 162
    .line 163
    new-instance p1, Landroid/graphics/Paint;

    .line 164
    .line 165
    invoke-direct {p1, v4}, Landroid/graphics/Paint;-><init>(I)V

    .line 166
    .line 167
    .line 168
    invoke-virtual {p1, v2}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 169
    .line 170
    .line 171
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getBorderColor()I

    .line 172
    .line 173
    .line 174
    move-result p2

    .line 175
    invoke-virtual {p1, p2}, Landroid/graphics/Paint;->setColor(I)V

    .line 176
    .line 177
    .line 178
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->borderPaint:Landroid/graphics/Paint;

    .line 179
    .line 180
    new-instance p1, Landroid/graphics/RectF;

    .line 181
    .line 182
    invoke-direct {p1}, Landroid/graphics/RectF;-><init>()V

    .line 183
    .line 184
    .line 185
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->rect:Landroid/graphics/RectF;

    .line 186
    .line 187
    new-instance p1, Landroid/graphics/Path;

    .line 188
    .line 189
    invoke-direct {p1}, Landroid/graphics/Path;-><init>()V

    .line 190
    .line 191
    .line 192
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->path:Landroid/graphics/Path;

    .line 193
    .line 194
    const/16 p1, 0x8

    .line 195
    .line 196
    new-array p1, p1, [F

    .line 197
    .line 198
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->radiiArray:[F

    .line 199
    .line 200
    const/4 p1, 0x0

    .line 201
    invoke-virtual {p0, p1}, Landroid/view/View;->setWillNotDraw(Z)V

    .line 202
    .line 203
    .line 204
    invoke-virtual {p0, v0, v3, v1, v3}, Landroid/view/View;->setPadding(IIII)V

    .line 205
    .line 206
    .line 207
    new-instance p2, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$ChildFactory;

    .line 208
    .line 209
    invoke-direct {p2, p0}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$ChildFactory;-><init>(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;)V

    .line 210
    .line 211
    .line 212
    invoke-virtual {p0, p2}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->setSegmentViewFactory(Lcom/swmansion/enriched/markdown/segments/SegmentViewFactory;)V

    .line 213
    .line 214
    .line 215
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->setTrailingMarginEnabled(Z)V

    .line 216
    .line 217
    .line 218
    invoke-virtual {p0, v4}, Landroid/view/View;->setLongClickable(Z)V

    .line 219
    .line 220
    .line 221
    new-instance p1, Le20;

    .line 222
    .line 223
    const/4 p2, 0x2

    .line 224
    invoke-direct {p1, p0, p2}, Le20;-><init>(Landroid/widget/FrameLayout;B)V

    .line 225
    .line 226
    .line 227
    invoke-virtual {p0, p1}, Landroid/view/View;->setOnLongClickListener(Landroid/view/View$OnLongClickListener;)V

    .line 228
    .line 229
    .line 230
    return-void
.end method

.method private static final _init_$lambda$0(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;Landroid/view/View;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->showContextMenu(Landroid/view/View;)Z

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    return p0
.end method

.method public static final synthetic access$getParentConfig$p(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;)Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->parentConfig:Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public static synthetic applyBlockquoteNode$default(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;IILjava/lang/Object;)V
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
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->applyBlockquoteNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;I)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public static synthetic c(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;Landroid/view/View;)Z
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->_init_$lambda$0(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;Landroid/view/View;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static synthetic d(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;Landroid/content/ClipboardManager;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->showContextMenu$lambda$0$0(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;Landroid/content/ClipboardManager;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final drawAdmonitionHeader(Landroid/graphics/Canvas;Ljava/lang/String;I)V
    .locals 9

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->verticalInset:I

    .line 2
    .line 3
    int-to-float v0, v0

    .line 4
    sget-object v1, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->Companion:Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$Companion;

    .line 5
    .line 6
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->blockquoteStyle:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 7
    .line 8
    invoke-virtual {v1, v2}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$Companion;->admonitionHeaderContentHeight(Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;)F

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    iget v2, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->leftInset:I

    .line 13
    .line 14
    int-to-float v2, v2

    .line 15
    sget-object v3, Lcom/swmansion/enriched/markdown/segments/AdmonitionIcons;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/AdmonitionIcons;

    .line 16
    .line 17
    invoke-virtual {v3, p2}, Lcom/swmansion/enriched/markdown/segments/AdmonitionIcons;->path(Ljava/lang/String;)Landroid/graphics/Path;

    .line 18
    .line 19
    .line 20
    move-result-object v4

    .line 21
    const/high16 v5, 0x40000000    # 2.0f

    .line 22
    .line 23
    if-eqz v4, :cond_0

    .line 24
    .line 25
    iget v2, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->iconSizePx:I

    .line 26
    .line 27
    int-to-float v6, v2

    .line 28
    const/high16 v7, 0x41800000    # 16.0f

    .line 29
    .line 30
    div-float/2addr v6, v7

    .line 31
    int-to-float v2, v2

    .line 32
    sub-float v2, v1, v2

    .line 33
    .line 34
    div-float/2addr v2, v5

    .line 35
    add-float/2addr v2, v0

    .line 36
    iget-object v7, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->iconPaint:Landroid/graphics/Paint;

    .line 37
    .line 38
    invoke-virtual {v7, p3}, Landroid/graphics/Paint;->setColor(I)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {p1}, Landroid/graphics/Canvas;->save()I

    .line 42
    .line 43
    .line 44
    move-result v7

    .line 45
    :try_start_0
    iget v8, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->leftInset:I

    .line 46
    .line 47
    int-to-float v8, v8

    .line 48
    invoke-virtual {p1, v8, v2}, Landroid/graphics/Canvas;->translate(FF)V

    .line 49
    .line 50
    .line 51
    invoke-virtual {p1, v6, v6}, Landroid/graphics/Canvas;->scale(FF)V

    .line 52
    .line 53
    .line 54
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->iconPaint:Landroid/graphics/Paint;

    .line 55
    .line 56
    invoke-virtual {p1, v4, v2}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 57
    .line 58
    .line 59
    invoke-virtual {p1, v7}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 60
    .line 61
    .line 62
    iget v2, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->leftInset:I

    .line 63
    .line 64
    iget v4, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->iconSizePx:I

    .line 65
    .line 66
    add-int/2addr v2, v4

    .line 67
    int-to-float v4, v4

    .line 68
    const v6, 0x3ecccccd    # 0.4f

    .line 69
    .line 70
    .line 71
    mul-float/2addr v4, v6

    .line 72
    invoke-static {v4}, Lhj3;->b(F)I

    .line 73
    .line 74
    .line 75
    move-result v4

    .line 76
    add-int/2addr v4, v2

    .line 77
    int-to-float v2, v4

    .line 78
    goto :goto_0

    .line 79
    :catchall_0
    move-exception p0

    .line 80
    invoke-virtual {p1, v7}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 81
    .line 82
    .line 83
    throw p0

    .line 84
    :cond_0
    :goto_0
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->titlePaint:Landroid/graphics/Paint;

    .line 85
    .line 86
    invoke-virtual {v4, p3}, Landroid/graphics/Paint;->setColor(I)V

    .line 87
    .line 88
    .line 89
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->titlePaint:Landroid/graphics/Paint;

    .line 90
    .line 91
    invoke-virtual {p3}, Landroid/graphics/Paint;->getFontMetrics()Landroid/graphics/Paint$FontMetrics;

    .line 92
    .line 93
    .line 94
    move-result-object p3

    .line 95
    div-float/2addr v1, v5

    .line 96
    add-float/2addr v1, v0

    .line 97
    iget v0, p3, Landroid/graphics/Paint$FontMetrics;->ascent:F

    .line 98
    .line 99
    iget p3, p3, Landroid/graphics/Paint$FontMetrics;->descent:F

    .line 100
    .line 101
    add-float/2addr v0, p3

    .line 102
    div-float/2addr v0, v5

    .line 103
    sub-float/2addr v1, v0

    .line 104
    invoke-virtual {v3, p2}, Lcom/swmansion/enriched/markdown/segments/AdmonitionIcons;->title(Ljava/lang/String;)Ljava/lang/String;

    .line 105
    .line 106
    .line 107
    move-result-object p2

    .line 108
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->titlePaint:Landroid/graphics/Paint;

    .line 109
    .line 110
    invoke-virtual {p1, p2, v2, v1, p0}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    .line 111
    .line 112
    .line 113
    return-void
.end method

.method public static synthetic e(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;Landroid/content/ClipboardManager;Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->showContextMenu$lambda$0(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;Landroid/content/ClipboardManager;Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic f(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;Landroid/content/ClipboardManager;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->showContextMenu$lambda$0$1(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;Landroid/content/ClipboardManager;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final reservedHeaderHeight()I
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->admonitionType:Ljava/lang/String;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->Companion:Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$Companion;

    .line 6
    .line 7
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->blockquoteStyle:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 8
    .line 9
    invoke-virtual {v0, p0}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$Companion;->admonitionHeaderReservedHeight(Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;)F

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    float-to-double v0, p0

    .line 14
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 15
    .line 16
    .line 17
    move-result-wide v0

    .line 18
    double-to-float p0, v0

    .line 19
    float-to-int p0, p0

    .line 20
    return p0

    .line 21
    :cond_0
    const/4 p0, 0x0

    .line 22
    return p0
.end method

.method private final showContextMenu(Landroid/view/View;)Z
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->parentConfig:Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getDynamicProps()Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->getEnableBlockContextMenu()Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    const/4 p0, 0x0

    .line 14
    return p0

    .line 15
    :cond_0
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    const-string v1, "clipboard"

    .line 20
    .line 21
    invoke-virtual {v0, v1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    check-cast v0, Landroid/content/ClipboardManager;

    .line 29
    .line 30
    sget-object v1, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->INSTANCE:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;

    .line 31
    .line 32
    new-instance v2, Lpj;

    .line 33
    .line 34
    const/4 v3, 0x1

    .line 35
    invoke-direct {v2, p0, v0, v3}, Lpj;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 36
    .line 37
    .line 38
    invoke-virtual {v1, p1, p0, v2}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->show(Landroid/view/View;Landroid/view/View;Lkotlin/jvm/functions/Function1;)V

    .line 39
    .line 40
    .line 41
    return v3
.end method

.method private static final showContextMenu$lambda$0(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;Landroid/content/ClipboardManager;Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;)Ln13;
    .locals 4

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;->COPY:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;

    .line 5
    .line 6
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->parentConfig:Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;

    .line 7
    .line 8
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getDynamicProps()Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->getCopyLabel()Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    new-instance v2, Luj;

    .line 17
    .line 18
    const/4 v3, 0x0

    .line 19
    invoke-direct {v2, p0, p1, v3}, Luj;-><init>(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;Landroid/content/ClipboardManager;B)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {p2, v0, v1, v2}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;->item(Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;Ljava/lang/String;Lsy0;)V

    .line 23
    .line 24
    .line 25
    sget-object v0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;->DOCUMENT:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;

    .line 26
    .line 27
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->parentConfig:Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;

    .line 28
    .line 29
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getDynamicProps()Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 30
    .line 31
    .line 32
    move-result-object v1

    .line 33
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->getCopyAsMarkdownLabel()Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object v1

    .line 37
    new-instance v2, Luj;

    .line 38
    .line 39
    const/4 v3, 0x1

    .line 40
    invoke-direct {v2, p0, p1, v3}, Luj;-><init>(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;Landroid/content/ClipboardManager;B)V

    .line 41
    .line 42
    .line 43
    invoke-virtual {p2, v0, v1, v2}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;->item(Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;Ljava/lang/String;Lsy0;)V

    .line 44
    .line 45
    .line 46
    sget-object p0, Ln13;->a:Ln13;

    .line 47
    .line 48
    return-object p0
.end method

.method private static final showContextMenu$lambda$0$0(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;Landroid/content/ClipboardManager;)Ln13;
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->cachedPlainText:Ljava/lang/String;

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
    const-string v0, "Blockquote"

    .line 10
    .line 11
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->cachedPlainText:Ljava/lang/String;

    .line 12
    .line 13
    invoke-static {v0, p0}, Landroid/content/ClipData;->newPlainText(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Landroid/content/ClipData;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-virtual {p1, p0}, Landroid/content/ClipboardManager;->setPrimaryClip(Landroid/content/ClipData;)V

    .line 18
    .line 19
    .line 20
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 21
    .line 22
    return-object p0
.end method

.method private static final showContextMenu$lambda$0$1(Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;Landroid/content/ClipboardManager;)Ln13;
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->cachedMarkdown:Ljava/lang/String;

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
    const-string v0, "Blockquote"

    .line 10
    .line 11
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->cachedMarkdown:Ljava/lang/String;

    .line 12
    .line 13
    invoke-static {v0, p0}, Landroid/content/ClipData;->newPlainText(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Landroid/content/ClipData;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-virtual {p1, p0}, Landroid/content/ClipboardManager;->setPrimaryClip(Landroid/content/ClipData;)V

    .line 18
    .line 19
    .line 20
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 21
    .line 22
    return-object p0
.end method


# virtual methods
.method public final applyBlockquoteNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;I)V
    .locals 10

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->Admonition:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 9
    .line 10
    const/4 v2, 0x0

    .line 11
    if-ne v0, v1, :cond_2

    .line 12
    .line 13
    const-string v0, "admonitionType"

    .line 14
    .line 15
    invoke-virtual {p1, v0}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getAttribute(Ljava/lang/String;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    if-eqz v0, :cond_1

    .line 20
    .line 21
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    if-lez v1, :cond_0

    .line 26
    .line 27
    move-object v2, v0

    .line 28
    :cond_0
    if-nez v2, :cond_2

    .line 29
    .line 30
    :cond_1
    const-string v2, "note"

    .line 31
    .line 32
    :cond_2
    iput-object v2, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->admonitionType:Ljava/lang/String;

    .line 33
    .line 34
    iget v0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->leftInset:I

    .line 35
    .line 36
    iget v1, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->verticalInset:I

    .line 37
    .line 38
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->reservedHeaderHeight()I

    .line 39
    .line 40
    .line 41
    move-result v2

    .line 42
    add-int/2addr v1, v2

    .line 43
    iget v2, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->rightInset:I

    .line 44
    .line 45
    iget v3, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->verticalInset:I

    .line 46
    .line 47
    invoke-virtual {p0, v0, v1, v2, v3}, Landroid/view/View;->setPadding(IIII)V

    .line 48
    .line 49
    .line 50
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/common/serialization/MarkdownASTSerializer;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/serialization/MarkdownASTSerializer;

    .line 51
    .line 52
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/utils/common/serialization/MarkdownASTSerializer;->serializeBlockquote(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object v1

    .line 56
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->cachedMarkdown:Ljava/lang/String;

    .line 57
    .line 58
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/utils/common/serialization/MarkdownASTSerializer;->plainText(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object v0

    .line 62
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->cachedPlainText:Ljava/lang/String;

    .line 63
    .line 64
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentKt;->splitASTIntoSegments(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/util/List;

    .line 65
    .line 66
    .line 67
    move-result-object v2

    .line 68
    sget-object v1, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;

    .line 69
    .line 70
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->parentConfig:Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;

    .line 71
    .line 72
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 73
    .line 74
    .line 75
    move-result-object v3

    .line 76
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 77
    .line 78
    .line 79
    move-result-object v4

    .line 80
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 81
    .line 82
    .line 83
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->parentConfig:Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;

    .line 84
    .line 85
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getOnLinkPress()Lkotlin/jvm/functions/Function1;

    .line 86
    .line 87
    .line 88
    move-result-object v5

    .line 89
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->parentConfig:Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;

    .line 90
    .line 91
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getOnLinkLongPress()Lkotlin/jvm/functions/Function1;

    .line 92
    .line 93
    .line 94
    move-result-object v6

    .line 95
    iget-object v7, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->blockquoteStyle:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 96
    .line 97
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->parentConfig:Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;

    .line 98
    .line 99
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getOnLatexError()Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    .line 100
    .line 101
    .line 102
    move-result-object v8

    .line 103
    move v9, p2

    .line 104
    invoke-virtual/range {v1 .. v9}, Lcom/swmansion/enriched/markdown/segments/MarkdownSegmentRenderer;->render(Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;I)Ljava/util/List;

    .line 105
    .line 106
    .line 107
    move-result-object p1

    .line 108
    const/4 p2, 0x0

    .line 109
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->applySegments(Ljava/util/List;Z)Z

    .line 110
    .line 111
    .line 112
    invoke-virtual {p0}, Landroid/view/View;->requestLayout()V

    .line 113
    .line 114
    .line 115
    return-void
.end method

.method public final getNested()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->nested:Z

    .line 2
    .line 3
    return p0
.end method

.method public getSegmentMarginBottom()I
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->nested:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    const/4 p0, 0x0

    .line 6
    return p0

    .line 7
    :cond_0
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->blockquoteStyle:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 8
    .line 9
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getMarginBottom()F

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    float-to-int p0, p0

    .line 14
    return p0
.end method

.method public getSegmentMarginTop()I
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->nested:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    const/4 p0, 0x0

    .line 6
    return p0

    .line 7
    :cond_0
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->blockquoteStyle:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 8
    .line 9
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getMarginTop()F

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    float-to-int p0, p0

    .line 14
    return p0
.end method

.method public onDraw(Landroid/graphics/Canvas;)V
    .locals 11

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-super/range {p0 .. p1}, Landroid/view/View;->onDraw(Landroid/graphics/Canvas;)V

    .line 5
    .line 6
    .line 7
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->blockquoteStyle:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 8
    .line 9
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getBorderRadius()F

    .line 10
    .line 11
    .line 12
    move-result v2

    .line 13
    const/4 v3, 0x0

    .line 14
    cmpl-float v4, v2, v3

    .line 15
    .line 16
    if-lez v4, :cond_0

    .line 17
    .line 18
    const/4 v4, 0x1

    .line 19
    :goto_0
    move v7, v4

    .line 20
    goto :goto_1

    .line 21
    :cond_0
    const/4 v4, 0x0

    .line 22
    goto :goto_0

    .line 23
    :goto_1
    iget-object v8, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->admonitionType:Ljava/lang/String;

    .line 24
    .line 25
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->blockquoteStyle:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 26
    .line 27
    if-eqz v8, :cond_2

    .line 28
    .line 29
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getAdmonitions()Ljava/util/Map;

    .line 30
    .line 31
    .line 32
    move-result-object v4

    .line 33
    invoke-interface {v4, v8}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v4

    .line 37
    check-cast v4, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;

    .line 38
    .line 39
    if-eqz v4, :cond_1

    .line 40
    .line 41
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;->getColor()I

    .line 42
    .line 43
    .line 44
    move-result v4

    .line 45
    :goto_2
    move v9, v4

    .line 46
    goto :goto_3

    .line 47
    :cond_1
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->blockquoteStyle:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 48
    .line 49
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getBorderColor()I

    .line 50
    .line 51
    .line 52
    move-result v4

    .line 53
    goto :goto_2

    .line 54
    :cond_2
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getBorderColor()I

    .line 55
    .line 56
    .line 57
    move-result v4

    .line 58
    goto :goto_2

    .line 59
    :goto_3
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->blockquoteStyle:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 60
    .line 61
    const/4 v5, 0x0

    .line 62
    if-eqz v8, :cond_3

    .line 63
    .line 64
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getAdmonitions()Ljava/util/Map;

    .line 65
    .line 66
    .line 67
    move-result-object v4

    .line 68
    invoke-interface {v4, v8}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 69
    .line 70
    .line 71
    move-result-object v4

    .line 72
    check-cast v4, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;

    .line 73
    .line 74
    if-eqz v4, :cond_4

    .line 75
    .line 76
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;->getBackgroundColor()Ljava/lang/Integer;

    .line 77
    .line 78
    .line 79
    move-result-object v4

    .line 80
    if-eqz v4, :cond_4

    .line 81
    .line 82
    invoke-virtual {v4}, Ljava/lang/Number;->intValue()I

    .line 83
    .line 84
    .line 85
    move-result v6

    .line 86
    if-eqz v6, :cond_4

    .line 87
    .line 88
    goto :goto_4

    .line 89
    :cond_3
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getBackgroundColor()Ljava/lang/Integer;

    .line 90
    .line 91
    .line 92
    move-result-object v4

    .line 93
    if-eqz v4, :cond_4

    .line 94
    .line 95
    invoke-virtual {v4}, Ljava/lang/Number;->intValue()I

    .line 96
    .line 97
    .line 98
    move-result v6

    .line 99
    if-eqz v6, :cond_4

    .line 100
    .line 101
    :goto_4
    move-object v5, v4

    .line 102
    :cond_4
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->borderPaint:Landroid/graphics/Paint;

    .line 103
    .line 104
    invoke-virtual {v4, v9}, Landroid/graphics/Paint;->setColor(I)V

    .line 105
    .line 106
    .line 107
    if-eqz v7, :cond_5

    .line 108
    .line 109
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->rect:Landroid/graphics/RectF;

    .line 110
    .line 111
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 112
    .line 113
    .line 114
    move-result v6

    .line 115
    int-to-float v6, v6

    .line 116
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 117
    .line 118
    .line 119
    move-result v10

    .line 120
    int-to-float v10, v10

    .line 121
    invoke-virtual {v4, v3, v3, v6, v10}, Landroid/graphics/RectF;->set(FFFF)V

    .line 122
    .line 123
    .line 124
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->radiiArray:[F

    .line 125
    .line 126
    invoke-static {v2, v3}, Lbb;->q(F[F)V

    .line 127
    .line 128
    .line 129
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->path:Landroid/graphics/Path;

    .line 130
    .line 131
    invoke-virtual {v2}, Landroid/graphics/Path;->reset()V

    .line 132
    .line 133
    .line 134
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->path:Landroid/graphics/Path;

    .line 135
    .line 136
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->rect:Landroid/graphics/RectF;

    .line 137
    .line 138
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->radiiArray:[F

    .line 139
    .line 140
    sget-object v6, Landroid/graphics/Path$Direction;->CW:Landroid/graphics/Path$Direction;

    .line 141
    .line 142
    invoke-virtual {v2, v3, v4, v6}, Landroid/graphics/Path;->addRoundRect(Landroid/graphics/RectF;[FLandroid/graphics/Path$Direction;)V

    .line 143
    .line 144
    .line 145
    :cond_5
    if-eqz v5, :cond_7

    .line 146
    .line 147
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->backgroundPaint:Landroid/graphics/Paint;

    .line 148
    .line 149
    invoke-virtual {v5}, Ljava/lang/Integer;->intValue()I

    .line 150
    .line 151
    .line 152
    move-result v3

    .line 153
    invoke-virtual {v2, v3}, Landroid/graphics/Paint;->setColor(I)V

    .line 154
    .line 155
    .line 156
    if-eqz v7, :cond_6

    .line 157
    .line 158
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->path:Landroid/graphics/Path;

    .line 159
    .line 160
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->backgroundPaint:Landroid/graphics/Paint;

    .line 161
    .line 162
    invoke-virtual {p1, v2, v3}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 163
    .line 164
    .line 165
    goto :goto_5

    .line 166
    :cond_6
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 167
    .line 168
    .line 169
    move-result v2

    .line 170
    int-to-float v4, v2

    .line 171
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 172
    .line 173
    .line 174
    move-result v2

    .line 175
    int-to-float v5, v2

    .line 176
    iget-object v6, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->backgroundPaint:Landroid/graphics/Paint;

    .line 177
    .line 178
    const/4 v2, 0x0

    .line 179
    const/4 v3, 0x0

    .line 180
    move-object v1, p1

    .line 181
    invoke-virtual/range {v1 .. v6}, Landroid/graphics/Canvas;->drawRect(FFFFLandroid/graphics/Paint;)V

    .line 182
    .line 183
    .line 184
    :cond_7
    :goto_5
    if-eqz v7, :cond_8

    .line 185
    .line 186
    invoke-virtual {p1}, Landroid/graphics/Canvas;->save()I

    .line 187
    .line 188
    .line 189
    move-result v7

    .line 190
    :try_start_0
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->path:Landroid/graphics/Path;

    .line 191
    .line 192
    invoke-virtual {p1, v2}, Landroid/graphics/Canvas;->clipPath(Landroid/graphics/Path;)Z

    .line 193
    .line 194
    .line 195
    iget v4, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->borderWidthPx:F

    .line 196
    .line 197
    invoke-virtual {p1}, Landroid/graphics/Canvas;->getHeight()I

    .line 198
    .line 199
    .line 200
    move-result v2

    .line 201
    int-to-float v5, v2

    .line 202
    iget-object v6, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->borderPaint:Landroid/graphics/Paint;

    .line 203
    .line 204
    const/4 v2, 0x0

    .line 205
    const/4 v3, 0x0

    .line 206
    move-object v1, p1

    .line 207
    invoke-virtual/range {v1 .. v6}, Landroid/graphics/Canvas;->drawRect(FFFFLandroid/graphics/Paint;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 208
    .line 209
    .line 210
    invoke-virtual {p1, v7}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 211
    .line 212
    .line 213
    goto :goto_6

    .line 214
    :catchall_0
    move-exception v0

    .line 215
    invoke-virtual {p1, v7}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 216
    .line 217
    .line 218
    throw v0

    .line 219
    :cond_8
    iget v4, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->borderWidthPx:F

    .line 220
    .line 221
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 222
    .line 223
    .line 224
    move-result v2

    .line 225
    int-to-float v5, v2

    .line 226
    iget-object v6, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->borderPaint:Landroid/graphics/Paint;

    .line 227
    .line 228
    const/4 v2, 0x0

    .line 229
    const/4 v3, 0x0

    .line 230
    move-object v1, p1

    .line 231
    invoke-virtual/range {v1 .. v6}, Landroid/graphics/Canvas;->drawRect(FFFFLandroid/graphics/Paint;)V

    .line 232
    .line 233
    .line 234
    :goto_6
    if-eqz v8, :cond_9

    .line 235
    .line 236
    invoke-direct {p0, p1, v8, v9}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->drawAdmonitionHeader(Landroid/graphics/Canvas;Ljava/lang/String;I)V

    .line 237
    .line 238
    .line 239
    :cond_9
    return-void
.end method

.method public onLayout(ZIIII)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->layoutSegments()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public onMeasure(II)V
    .locals 0

    .line 1
    invoke-static {p1}, Landroid/view/View$MeasureSpec;->getSize(I)I

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->measureSegmentChildren(I)V

    .line 6
    .line 7
    .line 8
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->computeSegmentsTotalHeight()I

    .line 9
    .line 10
    .line 11
    move-result p2

    .line 12
    invoke-virtual {p0, p1, p2}, Landroid/view/View;->setMeasuredDimension(II)V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public final setNested(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->nested:Z

    .line 2
    .line 3
    return-void
.end method
