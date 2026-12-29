.class public final Lcom/swmansion/enriched/markdown/renderer/ParagraphRenderer;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/renderer/NodeRenderer;


# instance fields
.field private final config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/renderer/RendererConfig;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/ParagraphRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 8
    .line 9
    return-void
.end method

.method private final applySpans(Landroid/text/SpannableStringBuilder;Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;I)V
    .locals 7

    .line 1
    invoke-virtual {p1}, Landroid/text/SpannableStringBuilder;->length()I

    .line 2
    .line 3
    .line 4
    move-result v2

    .line 5
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->getLineHeight()F

    .line 6
    .line 7
    .line 8
    move-result v3

    .line 9
    const/16 v5, 0x10

    .line 10
    .line 11
    const/4 v6, 0x0

    .line 12
    const/4 v4, 0x0

    .line 13
    move-object v0, p1

    .line 14
    move v1, p4

    .line 15
    invoke-static/range {v0 .. v6}, Lcom/swmansion/enriched/markdown/utils/text/span/BlockSpacingKt;->applyLineHeightSkippingImages$default(Landroid/text/SpannableStringBuilder;IIFIILjava/lang/Object;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->getTextAlign()Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->getNeedsAlignmentSpan()Z

    .line 23
    .line 24
    .line 25
    move-result p1

    .line 26
    if-eqz p1, :cond_0

    .line 27
    .line 28
    new-instance p1, Landroid/text/style/AlignmentSpan$Standard;

    .line 29
    .line 30
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->getTextAlign()Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 31
    .line 32
    .line 33
    move-result-object p4

    .line 34
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->getLayoutAlignment()Landroid/text/Layout$Alignment;

    .line 35
    .line 36
    .line 37
    move-result-object p4

    .line 38
    invoke-direct {p1, p4}, Landroid/text/style/AlignmentSpan$Standard;-><init>(Landroid/text/Layout$Alignment;)V

    .line 39
    .line 40
    .line 41
    const/16 p4, 0x21

    .line 42
    .line 43
    invoke-virtual {v0, p1, v1, v2, p4}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 44
    .line 45
    .line 46
    :cond_0
    invoke-static {p2}, Lcom/swmansion/enriched/markdown/utils/text/extensions/ParagraphUtilsKt;->containsBlockImage(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Z

    .line 47
    .line 48
    .line 49
    move-result p1

    .line 50
    if-eqz p1, :cond_1

    .line 51
    .line 52
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/ParagraphRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 53
    .line 54
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/renderer/RendererConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 55
    .line 56
    .line 57
    move-result-object p1

    .line 58
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getImageStyle()Lcom/swmansion/enriched/markdown/styles/ImageStyle;

    .line 59
    .line 60
    .line 61
    move-result-object p1

    .line 62
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->getMarginTop()F

    .line 63
    .line 64
    .line 65
    move-result p1

    .line 66
    goto :goto_0

    .line 67
    :cond_1
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->getMarginTop()F

    .line 68
    .line 69
    .line 70
    move-result p1

    .line 71
    :goto_0
    invoke-static {v0, v1, p1}, Lcom/swmansion/enriched/markdown/utils/text/span/BlockSpacingKt;->applyMarginTop(Landroid/text/SpannableStringBuilder;IF)V

    .line 72
    .line 73
    .line 74
    invoke-static {p2}, Lcom/swmansion/enriched/markdown/utils/text/extensions/ParagraphUtilsKt;->containsBlockImage(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Z

    .line 75
    .line 76
    .line 77
    move-result p1

    .line 78
    if-eqz p1, :cond_2

    .line 79
    .line 80
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/ParagraphRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 81
    .line 82
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/RendererConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 83
    .line 84
    .line 85
    move-result-object p0

    .line 86
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getImageStyle()Lcom/swmansion/enriched/markdown/styles/ImageStyle;

    .line 87
    .line 88
    .line 89
    move-result-object p0

    .line 90
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->getMarginBottom()F

    .line 91
    .line 92
    .line 93
    move-result p0

    .line 94
    goto :goto_1

    .line 95
    :cond_2
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->getMarginBottom()F

    .line 96
    .line 97
    .line 98
    move-result p0

    .line 99
    :goto_1
    invoke-static {v0, p0}, Lcom/swmansion/enriched/markdown/utils/text/span/BlockSpacingKt;->applyMarginBottom(Landroid/text/SpannableStringBuilder;F)V

    .line 100
    .line 101
    .line 102
    return-void
.end method


# virtual methods
.method public render(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Landroid/text/SpannableStringBuilder;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/renderer/RendererFactory;)V
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;",
            "Landroid/text/SpannableStringBuilder;",
            "Lkotlin/jvm/functions/Function1;",
            "Lkotlin/jvm/functions/Function1;",
            "Lcom/swmansion/enriched/markdown/renderer/RendererFactory;",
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
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getBlockStyleContext()Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getListDepth()I

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    if-lez v1, :cond_0

    .line 19
    .line 20
    invoke-virtual {p5, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->renderChildren(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Landroid/text/SpannableStringBuilder;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;)V

    .line 21
    .line 22
    .line 23
    const-string p0, "\n"

    .line 24
    .line 25
    invoke-virtual {p2, p0}, Landroid/text/SpannableStringBuilder;->append(Ljava/lang/CharSequence;)Landroid/text/SpannableStringBuilder;

    .line 26
    .line 27
    .line 28
    return-void

    .line 29
    :cond_0
    invoke-virtual {p2}, Landroid/text/SpannableStringBuilder;->length()I

    .line 30
    .line 31
    .line 32
    move-result v1

    .line 33
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/renderer/ParagraphRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 34
    .line 35
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/renderer/RendererConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 36
    .line 37
    .line 38
    move-result-object v2

    .line 39
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getParagraphStyle()Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 40
    .line 41
    .line 42
    move-result-object v2

    .line 43
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getBlockquoteDepth()I

    .line 44
    .line 45
    .line 46
    move-result v3

    .line 47
    if-lez v3, :cond_3

    .line 48
    .line 49
    invoke-virtual {p5, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->renderChildren(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Landroid/text/SpannableStringBuilder;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;)V

    .line 50
    .line 51
    .line 52
    invoke-virtual {p2}, Landroid/text/SpannableStringBuilder;->length()I

    .line 53
    .line 54
    .line 55
    move-result p3

    .line 56
    if-le p3, v1, :cond_4

    .line 57
    .line 58
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/utils/text/extensions/ParagraphUtilsKt;->containsBlockImage(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Z

    .line 59
    .line 60
    .line 61
    move-result p3

    .line 62
    if-eqz p3, :cond_1

    .line 63
    .line 64
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/renderer/ParagraphRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 65
    .line 66
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/renderer/RendererConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 67
    .line 68
    .line 69
    move-result-object p3

    .line 70
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getImageStyle()Lcom/swmansion/enriched/markdown/styles/ImageStyle;

    .line 71
    .line 72
    .line 73
    move-result-object p3

    .line 74
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->getMarginTop()F

    .line 75
    .line 76
    .line 77
    move-result p3

    .line 78
    goto :goto_0

    .line 79
    :cond_1
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->getMarginTop()F

    .line 80
    .line 81
    .line 82
    move-result p3

    .line 83
    :goto_0
    invoke-static {p2, v1, p3}, Lcom/swmansion/enriched/markdown/utils/text/span/BlockSpacingKt;->applyMarginTop(Landroid/text/SpannableStringBuilder;IF)V

    .line 84
    .line 85
    .line 86
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/utils/text/extensions/ParagraphUtilsKt;->containsBlockImage(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Z

    .line 87
    .line 88
    .line 89
    move-result p1

    .line 90
    if-eqz p1, :cond_2

    .line 91
    .line 92
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/ParagraphRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 93
    .line 94
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/RendererConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 95
    .line 96
    .line 97
    move-result-object p0

    .line 98
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getImageStyle()Lcom/swmansion/enriched/markdown/styles/ImageStyle;

    .line 99
    .line 100
    .line 101
    move-result-object p0

    .line 102
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->getMarginBottom()F

    .line 103
    .line 104
    .line 105
    move-result p0

    .line 106
    goto :goto_1

    .line 107
    :cond_2
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->getMarginBottom()F

    .line 108
    .line 109
    .line 110
    move-result p0

    .line 111
    :goto_1
    invoke-static {p2, p0}, Lcom/swmansion/enriched/markdown/utils/text/span/BlockSpacingKt;->applyMarginBottom(Landroid/text/SpannableStringBuilder;F)V

    .line 112
    .line 113
    .line 114
    return-void

    .line 115
    :cond_3
    invoke-virtual {v0, v2}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setParagraphStyle(Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;)V

    .line 116
    .line 117
    .line 118
    :try_start_0
    invoke-virtual {p5, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->renderChildren(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Landroid/text/SpannableStringBuilder;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 119
    .line 120
    .line 121
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->popBlockStyle()V

    .line 122
    .line 123
    .line 124
    invoke-virtual {p2}, Landroid/text/SpannableStringBuilder;->length()I

    .line 125
    .line 126
    .line 127
    move-result p3

    .line 128
    if-le p3, v1, :cond_4

    .line 129
    .line 130
    invoke-direct {p0, p2, p1, v2, v1}, Lcom/swmansion/enriched/markdown/renderer/ParagraphRenderer;->applySpans(Landroid/text/SpannableStringBuilder;Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;I)V

    .line 131
    .line 132
    .line 133
    :cond_4
    return-void

    .line 134
    :catchall_0
    move-exception p0

    .line 135
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->popBlockStyle()V

    .line 136
    .line 137
    .line 138
    throw p0
.end method
