.class public final Lcom/swmansion/enriched/markdown/renderer/CodeBlockRenderer;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/renderer/NodeRenderer;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/renderer/CodeBlockRenderer$CodeBlockBoundaryPaddingSpan;
    }
.end annotation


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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/CodeBlockRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public render(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Landroid/text/SpannableStringBuilder;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/renderer/RendererFactory;)V
    .locals 10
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
    invoke-interface {p2}, Ljava/lang/CharSequence;->length()I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    const-string v1, "\n"

    .line 15
    .line 16
    if-lez v0, :cond_0

    .line 17
    .line 18
    invoke-static {p2}, Lrq2;->y(Ljava/lang/CharSequence;)C

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    const/16 v2, 0xa

    .line 23
    .line 24
    if-eq v0, v2, :cond_0

    .line 25
    .line 26
    invoke-virtual {p2, v1}, Landroid/text/SpannableStringBuilder;->append(Ljava/lang/CharSequence;)Landroid/text/SpannableStringBuilder;

    .line 27
    .line 28
    .line 29
    :cond_0
    invoke-virtual {p2}, Landroid/text/SpannableStringBuilder;->length()I

    .line 30
    .line 31
    .line 32
    move-result v0

    .line 33
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/CodeBlockRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 34
    .line 35
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/RendererConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getCodeBlockStyle()Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 40
    .line 41
    .line 42
    move-result-object v3

    .line 43
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getBlockStyleContext()Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getMarginTop()F

    .line 48
    .line 49
    .line 50
    move-result v2

    .line 51
    invoke-static {p2, v0, v2}, Lcom/swmansion/enriched/markdown/utils/text/span/BlockSpacingKt;->applyMarginTop(Landroid/text/SpannableStringBuilder;IF)V

    .line 52
    .line 53
    .line 54
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getMarginTop()F

    .line 55
    .line 56
    .line 57
    move-result v2

    .line 58
    const/4 v4, 0x0

    .line 59
    cmpl-float v2, v2, v4

    .line 60
    .line 61
    if-lez v2, :cond_1

    .line 62
    .line 63
    const/4 v2, 0x1

    .line 64
    goto :goto_0

    .line 65
    :cond_1
    const/4 v2, 0x0

    .line 66
    :goto_0
    add-int v7, v0, v2

    .line 67
    .line 68
    invoke-virtual {p0, v3}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setCodeBlockStyle(Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;)V

    .line 69
    .line 70
    .line 71
    :try_start_0
    invoke-virtual {p5, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->renderChildren(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Landroid/text/SpannableStringBuilder;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 72
    .line 73
    .line 74
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->popBlockStyle()V

    .line 75
    .line 76
    .line 77
    invoke-virtual {p2}, Landroid/text/SpannableStringBuilder;->length()I

    .line 78
    .line 79
    .line 80
    move-result p3

    .line 81
    if-ne p3, v7, :cond_2

    .line 82
    .line 83
    return-void

    .line 84
    :cond_2
    invoke-virtual {p2}, Landroid/text/SpannableStringBuilder;->length()I

    .line 85
    .line 86
    .line 87
    move-result p3

    .line 88
    sget-object v2, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockHighlighter;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/CodeBlockHighlighter;

    .line 89
    .line 90
    sget-object p4, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockNode;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/CodeBlockNode;

    .line 91
    .line 92
    invoke-virtual {p4, p1}, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockNode;->extractCode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/lang/String;

    .line 93
    .line 94
    .line 95
    move-result-object v4

    .line 96
    invoke-virtual {p4, p1}, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockNode;->language(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/lang/String;

    .line 97
    .line 98
    .line 99
    move-result-object v5

    .line 100
    move-object v6, v3

    .line 101
    move-object v3, p2

    .line 102
    invoke-virtual/range {v2 .. v7}, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockHighlighter;->highlight(Landroid/text/Spannable;Ljava/lang/String;Ljava/lang/String;Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;I)V

    .line 103
    .line 104
    .line 105
    move-object v3, v6

    .line 106
    move v0, v7

    .line 107
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getPadding()F

    .line 108
    .line 109
    .line 110
    move-result v2

    .line 111
    float-to-int v9, v2

    .line 112
    new-instance v2, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;

    .line 113
    .line 114
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getContext()Landroid/content/Context;

    .line 115
    .line 116
    .line 117
    move-result-object v4

    .line 118
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getStyleCache()Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 119
    .line 120
    .line 121
    move-result-object v5

    .line 122
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getAccumulatedIndent()I

    .line 123
    .line 124
    .line 125
    move-result v6

    .line 126
    invoke-virtual {p4, p1}, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockNode;->extractCode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/lang/String;

    .line 127
    .line 128
    .line 129
    move-result-object v7

    .line 130
    invoke-virtual {p4, p1}, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockNode;->language(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/lang/String;

    .line 131
    .line 132
    .line 133
    move-result-object p0

    .line 134
    if-nez p0, :cond_3

    .line 135
    .line 136
    const-string p0, ""

    .line 137
    .line 138
    :cond_3
    move-object v8, p0

    .line 139
    invoke-direct/range {v2 .. v8}, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;-><init>(Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;Landroid/content/Context;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;ILjava/lang/String;Ljava/lang/String;)V

    .line 140
    .line 141
    .line 142
    const/16 p0, 0x21

    .line 143
    .line 144
    invoke-virtual {p2, v2, v0, p3, p0}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 145
    .line 146
    .line 147
    new-instance p1, Lcom/swmansion/enriched/markdown/renderer/CodeBlockRenderer$CodeBlockBoundaryPaddingSpan;

    .line 148
    .line 149
    invoke-direct {p1, v9}, Lcom/swmansion/enriched/markdown/renderer/CodeBlockRenderer$CodeBlockBoundaryPaddingSpan;-><init>(I)V

    .line 150
    .line 151
    .line 152
    invoke-virtual {p2, p1, v0, p3, p0}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 153
    .line 154
    .line 155
    invoke-virtual {p2}, Landroid/text/SpannableStringBuilder;->length()I

    .line 156
    .line 157
    .line 158
    move-result p1

    .line 159
    invoke-virtual {p2, v1}, Landroid/text/SpannableStringBuilder;->append(Ljava/lang/CharSequence;)Landroid/text/SpannableStringBuilder;

    .line 160
    .line 161
    .line 162
    new-instance p3, Lcom/swmansion/enriched/markdown/spans/MarginBottomSpan;

    .line 163
    .line 164
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getMarginBottom()F

    .line 165
    .line 166
    .line 167
    move-result p4

    .line 168
    invoke-direct {p3, p4}, Lcom/swmansion/enriched/markdown/spans/MarginBottomSpan;-><init>(F)V

    .line 169
    .line 170
    .line 171
    invoke-virtual {p2}, Landroid/text/SpannableStringBuilder;->length()I

    .line 172
    .line 173
    .line 174
    move-result p4

    .line 175
    invoke-virtual {p2, p3, p1, p4, p0}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 176
    .line 177
    .line 178
    return-void

    .line 179
    :catchall_0
    move-exception v0

    .line 180
    move-object p1, v0

    .line 181
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->popBlockStyle()V

    .line 182
    .line 183
    .line 184
    throw p1
.end method
