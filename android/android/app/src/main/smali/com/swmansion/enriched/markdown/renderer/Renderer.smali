.class public final Lcom/swmansion/enriched/markdown/renderer/Renderer;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private cachedContext:Landroid/content/Context;

.field private cachedFactory:Lcom/swmansion/enriched/markdown/renderer/RendererFactory;

.field private cachedOnLatexError:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

.field private cachedStyle:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

.field private final collectedImageSpans:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/spans/ImageSpan;",
            ">;"
        }
    .end annotation
.end field

.field private lastElementMarginBottom:F


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/util/ArrayList;

    .line 5
    .line 6
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/Renderer;->collectedImageSpans:Ljava/util/List;

    .line 10
    .line 11
    return-void
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/renderer/Renderer;Lcom/swmansion/enriched/markdown/spans/ImageSpan;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/renderer/Renderer;->configure$lambda$0(Lcom/swmansion/enriched/markdown/renderer/Renderer;Lcom/swmansion/enriched/markdown/spans/ImageSpan;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic configure$default(Lcom/swmansion/enriched/markdown/renderer/Renderer;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;ILjava/lang/Object;)V
    .locals 0

    .line 1
    and-int/lit8 p4, p4, 0x4

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    const/4 p3, 0x0

    .line 6
    :cond_0
    invoke-virtual {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/renderer/Renderer;->configure(Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method private static final configure$lambda$0(Lcom/swmansion/enriched/markdown/renderer/Renderer;Lcom/swmansion/enriched/markdown/spans/ImageSpan;)Ln13;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/renderer/Renderer;->reportImageSpan(Lcom/swmansion/enriched/markdown/spans/ImageSpan;)V

    .line 5
    .line 6
    .line 7
    sget-object p0, Ln13;->a:Ln13;

    .line 8
    .line 9
    return-object p0
.end method

.method private final removeTrailingMargin(Landroid/text/SpannableStringBuilder;)V
    .locals 9

    .line 1
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_5

    .line 6
    .line 7
    invoke-virtual {p1}, Landroid/text/SpannableStringBuilder;->length()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    const-class v1, Lcom/swmansion/enriched/markdown/spans/MarginBottomSpan;

    .line 12
    .line 13
    const/4 v2, 0x0

    .line 14
    invoke-virtual {p1, v2, v0, v1}, Landroid/text/SpannableStringBuilder;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    array-length v1, v0

    .line 22
    const/4 v3, 0x1

    .line 23
    if-nez v1, :cond_0

    .line 24
    .line 25
    const/4 v0, 0x0

    .line 26
    goto :goto_1

    .line 27
    :cond_0
    aget-object v1, v0, v2

    .line 28
    .line 29
    array-length v4, v0

    .line 30
    sub-int/2addr v4, v3

    .line 31
    if-eqz v4, :cond_2

    .line 32
    .line 33
    move-object v5, v1

    .line 34
    check-cast v5, Lcom/swmansion/enriched/markdown/spans/MarginBottomSpan;

    .line 35
    .line 36
    invoke-virtual {p1, v5}, Landroid/text/SpannableStringBuilder;->getSpanEnd(Ljava/lang/Object;)I

    .line 37
    .line 38
    .line 39
    move-result v5

    .line 40
    if-gt v3, v4, :cond_2

    .line 41
    .line 42
    move v6, v3

    .line 43
    :goto_0
    aget-object v7, v0, v6

    .line 44
    .line 45
    move-object v8, v7

    .line 46
    check-cast v8, Lcom/swmansion/enriched/markdown/spans/MarginBottomSpan;

    .line 47
    .line 48
    invoke-virtual {p1, v8}, Landroid/text/SpannableStringBuilder;->getSpanEnd(Ljava/lang/Object;)I

    .line 49
    .line 50
    .line 51
    move-result v8

    .line 52
    if-ge v5, v8, :cond_1

    .line 53
    .line 54
    move-object v1, v7

    .line 55
    move v5, v8

    .line 56
    :cond_1
    if-eq v6, v4, :cond_2

    .line 57
    .line 58
    add-int/lit8 v6, v6, 0x1

    .line 59
    .line 60
    goto :goto_0

    .line 61
    :cond_2
    move-object v0, v1

    .line 62
    :goto_1
    check-cast v0, Lcom/swmansion/enriched/markdown/spans/MarginBottomSpan;

    .line 63
    .line 64
    if-eqz v0, :cond_3

    .line 65
    .line 66
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/spans/MarginBottomSpan;->getMarginBottom()F

    .line 67
    .line 68
    .line 69
    move-result v1

    .line 70
    goto :goto_2

    .line 71
    :cond_3
    const/4 v1, 0x0

    .line 72
    :goto_2
    iput v1, p0, Lcom/swmansion/enriched/markdown/renderer/Renderer;->lastElementMarginBottom:F

    .line 73
    .line 74
    :goto_3
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 75
    .line 76
    .line 77
    move-result p0

    .line 78
    if-lez p0, :cond_4

    .line 79
    .line 80
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 81
    .line 82
    .line 83
    move-result p0

    .line 84
    sub-int/2addr p0, v3

    .line 85
    invoke-interface {p1, p0}, Ljava/lang/CharSequence;->charAt(I)C

    .line 86
    .line 87
    .line 88
    move-result p0

    .line 89
    const/16 v1, 0xa

    .line 90
    .line 91
    invoke-static {p0, v1, v2}, Lcy3;->b(CCZ)Z

    .line 92
    .line 93
    .line 94
    move-result p0

    .line 95
    if-eqz p0, :cond_4

    .line 96
    .line 97
    invoke-virtual {p1}, Landroid/text/SpannableStringBuilder;->length()I

    .line 98
    .line 99
    .line 100
    move-result p0

    .line 101
    sub-int/2addr p0, v3

    .line 102
    invoke-virtual {p1}, Landroid/text/SpannableStringBuilder;->length()I

    .line 103
    .line 104
    .line 105
    move-result v1

    .line 106
    invoke-virtual {p1, p0, v1}, Landroid/text/SpannableStringBuilder;->delete(II)Landroid/text/SpannableStringBuilder;

    .line 107
    .line 108
    .line 109
    goto :goto_3

    .line 110
    :cond_4
    if-eqz v0, :cond_5

    .line 111
    .line 112
    invoke-virtual {p1, v0}, Landroid/text/SpannableStringBuilder;->getSpanEnd(Ljava/lang/Object;)I

    .line 113
    .line 114
    .line 115
    move-result p0

    .line 116
    invoke-virtual {p1}, Landroid/text/SpannableStringBuilder;->length()I

    .line 117
    .line 118
    .line 119
    move-result v1

    .line 120
    if-lt p0, v1, :cond_5

    .line 121
    .line 122
    invoke-virtual {p1, v0}, Landroid/text/SpannableStringBuilder;->removeSpan(Ljava/lang/Object;)V

    .line 123
    .line 124
    .line 125
    :cond_5
    return-void
.end method

.method public static synthetic renderContent$default(Lcom/swmansion/enriched/markdown/renderer/Renderer;Ljava/util/List;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/renderer/BlockquoteTextRenderer;IILjava/lang/Object;)Landroid/text/SpannableStringBuilder;
    .locals 1

    .line 1
    and-int/lit8 p7, p6, 0x2

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-eqz p7, :cond_0

    .line 5
    .line 6
    move-object p2, v0

    .line 7
    :cond_0
    and-int/lit8 p7, p6, 0x4

    .line 8
    .line 9
    if-eqz p7, :cond_1

    .line 10
    .line 11
    move-object p3, v0

    .line 12
    :cond_1
    and-int/lit8 p7, p6, 0x8

    .line 13
    .line 14
    if-eqz p7, :cond_2

    .line 15
    .line 16
    move-object p4, v0

    .line 17
    :cond_2
    and-int/lit8 p6, p6, 0x10

    .line 18
    .line 19
    if-eqz p6, :cond_3

    .line 20
    .line 21
    const/4 p5, 0x0

    .line 22
    :cond_3
    invoke-virtual/range {p0 .. p5}, Lcom/swmansion/enriched/markdown/renderer/Renderer;->renderContent(Ljava/util/List;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/renderer/BlockquoteTextRenderer;I)Landroid/text/SpannableStringBuilder;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    return-object p0
.end method

.method public static synthetic renderDocument$default(Lcom/swmansion/enriched/markdown/renderer/Renderer;Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;ILjava/lang/Object;)Landroid/text/SpannableStringBuilder;
    .locals 1

    .line 1
    and-int/lit8 p5, p4, 0x2

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-eqz p5, :cond_0

    .line 5
    .line 6
    move-object p2, v0

    .line 7
    :cond_0
    and-int/lit8 p4, p4, 0x4

    .line 8
    .line 9
    if-eqz p4, :cond_1

    .line 10
    .line 11
    move-object p3, v0

    .line 12
    :cond_1
    invoke-virtual {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/renderer/Renderer;->renderDocument(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;)Landroid/text/SpannableStringBuilder;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method

.method private final reportImageSpan(Lcom/swmansion/enriched/markdown/spans/ImageSpan;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/Renderer;->collectedImageSpans:Ljava/util/List;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final configure(Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/Renderer;->cachedStyle:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 8
    .line 9
    if-ne v0, p1, :cond_0

    .line 10
    .line 11
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/Renderer;->cachedContext:Landroid/content/Context;

    .line 12
    .line 13
    if-ne v0, p2, :cond_0

    .line 14
    .line 15
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/Renderer;->cachedOnLatexError:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    .line 16
    .line 17
    if-ne v0, p3, :cond_0

    .line 18
    .line 19
    return-void

    .line 20
    :cond_0
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/Renderer;->cachedStyle:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 21
    .line 22
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/renderer/Renderer;->cachedContext:Landroid/content/Context;

    .line 23
    .line 24
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/renderer/Renderer;->cachedOnLatexError:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    .line 25
    .line 26
    new-instance v0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;

    .line 27
    .line 28
    new-instance v1, Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 29
    .line 30
    invoke-direct {v1, p1, p3}, Lcom/swmansion/enriched/markdown/renderer/RendererConfig;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;)V

    .line 31
    .line 32
    .line 33
    new-instance p1, Lk92;

    .line 34
    .line 35
    const/4 p3, 0x3

    .line 36
    invoke-direct {p1, p0, p3}, Lk92;-><init>(Ljava/lang/Object;B)V

    .line 37
    .line 38
    .line 39
    invoke-direct {v0, v1, p2, p1}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;-><init>(Lcom/swmansion/enriched/markdown/renderer/RendererConfig;Landroid/content/Context;Lkotlin/jvm/functions/Function1;)V

    .line 40
    .line 41
    .line 42
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/Renderer;->cachedFactory:Lcom/swmansion/enriched/markdown/renderer/RendererFactory;

    .line 43
    .line 44
    return-void
.end method

.method public final getCollectedImageSpans()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/spans/ImageSpan;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/Renderer;->collectedImageSpans:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLastElementMarginBottom()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/Renderer;->lastElementMarginBottom:F

    .line 2
    .line 3
    return p0
.end method

.method public final getTaskItemCount()I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/Renderer;->cachedFactory:Lcom/swmansion/enriched/markdown/renderer/RendererFactory;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getBlockStyleContext()Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getTaskItemCount()I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    return p0

    .line 16
    :cond_0
    const/4 p0, 0x0

    .line 17
    return p0
.end method

.method public final renderContent(Ljava/util/List;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/renderer/BlockquoteTextRenderer;I)Landroid/text/SpannableStringBuilder;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;",
            ">;",
            "Lkotlin/jvm/functions/Function1;",
            "Lkotlin/jvm/functions/Function1;",
            "Lcom/swmansion/enriched/markdown/renderer/BlockquoteTextRenderer;",
            "I)",
            "Landroid/text/SpannableStringBuilder;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/Renderer;->cachedFactory:Lcom/swmansion/enriched/markdown/renderer/RendererFactory;

    .line 5
    .line 6
    if-eqz v0, :cond_4

    .line 7
    .line 8
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->resetForNewRender()V

    .line 9
    .line 10
    .line 11
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getBlockStyleContext()Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    invoke-virtual {v1, p5}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setTaskItemCount(I)V

    .line 16
    .line 17
    .line 18
    iget-object p5, p0, Lcom/swmansion/enriched/markdown/renderer/Renderer;->collectedImageSpans:Ljava/util/List;

    .line 19
    .line 20
    invoke-interface {p5}, Ljava/util/List;->clear()V

    .line 21
    .line 22
    .line 23
    const/4 p5, 0x0

    .line 24
    iput p5, p0, Lcom/swmansion/enriched/markdown/renderer/Renderer;->lastElementMarginBottom:F

    .line 25
    .line 26
    new-instance p5, Landroid/text/SpannableStringBuilder;

    .line 27
    .line 28
    invoke-direct {p5}, Landroid/text/SpannableStringBuilder;-><init>()V

    .line 29
    .line 30
    .line 31
    if-eqz p4, :cond_0

    .line 32
    .line 33
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getBlockStyleContext()Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 34
    .line 35
    .line 36
    move-result-object v1

    .line 37
    invoke-virtual {p4, v1}, Lcom/swmansion/enriched/markdown/renderer/BlockquoteTextRenderer;->push(Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;)V

    .line 38
    .line 39
    .line 40
    :cond_0
    :try_start_0
    invoke-virtual {v0, p1, p5, p2, p3}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->renderNodes(Ljava/util/List;Landroid/text/SpannableStringBuilder;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 41
    .line 42
    .line 43
    if-eqz p4, :cond_1

    .line 44
    .line 45
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getBlockStyleContext()Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 46
    .line 47
    .line 48
    move-result-object p1

    .line 49
    invoke-virtual {p4, p1}, Lcom/swmansion/enriched/markdown/renderer/BlockquoteTextRenderer;->pop(Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;)V

    .line 50
    .line 51
    .line 52
    :cond_1
    invoke-direct {p0, p5}, Lcom/swmansion/enriched/markdown/renderer/Renderer;->removeTrailingMargin(Landroid/text/SpannableStringBuilder;)V

    .line 53
    .line 54
    .line 55
    if-eqz p4, :cond_2

    .line 56
    .line 57
    invoke-virtual {p4, p5}, Lcom/swmansion/enriched/markdown/renderer/BlockquoteTextRenderer;->postProcess(Landroid/text/SpannableStringBuilder;)V

    .line 58
    .line 59
    .line 60
    :cond_2
    invoke-virtual {v0, p5}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->flushDeferredSpans(Landroid/text/SpannableStringBuilder;)V

    .line 61
    .line 62
    .line 63
    return-object p5

    .line 64
    :catchall_0
    move-exception p0

    .line 65
    if-eqz p4, :cond_3

    .line 66
    .line 67
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getBlockStyleContext()Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 68
    .line 69
    .line 70
    move-result-object p1

    .line 71
    invoke-virtual {p4, p1}, Lcom/swmansion/enriched/markdown/renderer/BlockquoteTextRenderer;->pop(Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;)V

    .line 72
    .line 73
    .line 74
    :cond_3
    throw p0

    .line 75
    :cond_4
    const-string p0, "Renderer must be configured with a style before rendering."

    .line 76
    .line 77
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 78
    .line 79
    .line 80
    const/4 p0, 0x0

    .line 81
    return-object p0
.end method

.method public final renderDocument(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;)Landroid/text/SpannableStringBuilder;
    .locals 8
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;",
            "Lkotlin/jvm/functions/Function1;",
            "Lkotlin/jvm/functions/Function1;",
            ")",
            "Landroid/text/SpannableStringBuilder;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getChildren()Ljava/util/List;

    .line 5
    .line 6
    .line 7
    move-result-object v1

    .line 8
    const/16 v6, 0x18

    .line 9
    .line 10
    const/4 v7, 0x0

    .line 11
    const/4 v4, 0x0

    .line 12
    const/4 v5, 0x0

    .line 13
    move-object v0, p0

    .line 14
    move-object v2, p2

    .line 15
    move-object v3, p3

    .line 16
    invoke-static/range {v0 .. v7}, Lcom/swmansion/enriched/markdown/renderer/Renderer;->renderContent$default(Lcom/swmansion/enriched/markdown/renderer/Renderer;Ljava/util/List;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/renderer/BlockquoteTextRenderer;IILjava/lang/Object;)Landroid/text/SpannableStringBuilder;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0
.end method
