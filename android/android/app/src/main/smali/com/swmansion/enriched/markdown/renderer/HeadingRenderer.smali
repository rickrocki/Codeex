.class public final Lcom/swmansion/enriched/markdown/renderer/HeadingRenderer;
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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/HeadingRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 8
    .line 9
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
    invoke-interface {p2}, Ljava/lang/CharSequence;->length()I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-lez v0, :cond_0

    .line 15
    .line 16
    invoke-static {p2}, Lrq2;->y(Ljava/lang/CharSequence;)C

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    const/16 v1, 0xa

    .line 21
    .line 22
    if-eq v0, v1, :cond_0

    .line 23
    .line 24
    const-string v0, "\n"

    .line 25
    .line 26
    invoke-virtual {p2, v0}, Landroid/text/SpannableStringBuilder;->append(Ljava/lang/CharSequence;)Landroid/text/SpannableStringBuilder;

    .line 27
    .line 28
    .line 29
    :cond_0
    const-string v0, "level"

    .line 30
    .line 31
    invoke-virtual {p1, v0}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getAttribute(Ljava/lang/String;)Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    if-eqz v0, :cond_1

    .line 36
    .line 37
    invoke-static {v0}, Lyq2;->g(Ljava/lang/String;)Ljava/lang/Integer;

    .line 38
    .line 39
    .line 40
    move-result-object v0

    .line 41
    if-eqz v0, :cond_1

    .line 42
    .line 43
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 44
    .line 45
    .line 46
    move-result v0

    .line 47
    :goto_0
    move-object v1, p1

    .line 48
    goto :goto_1

    .line 49
    :cond_1
    const/4 v0, 0x1

    .line 50
    goto :goto_0

    .line 51
    :goto_1
    invoke-virtual {p2}, Landroid/text/SpannableStringBuilder;->length()I

    .line 52
    .line 53
    .line 54
    move-result p1

    .line 55
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/renderer/HeadingRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 56
    .line 57
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/renderer/RendererConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 58
    .line 59
    .line 60
    move-result-object v2

    .line 61
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getHeadingStyles()[Lcom/swmansion/enriched/markdown/styles/HeadingStyle;

    .line 62
    .line 63
    .line 64
    move-result-object v2

    .line 65
    aget-object v2, v2, v0

    .line 66
    .line 67
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 68
    .line 69
    .line 70
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getBlockStyleContext()Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 71
    .line 72
    .line 73
    move-result-object v3

    .line 74
    invoke-virtual {v3, v2, v0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setHeadingStyle(Lcom/swmansion/enriched/markdown/styles/HeadingStyle;I)V

    .line 75
    .line 76
    .line 77
    :try_start_0
    invoke-virtual {p5, v1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->renderChildren(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Landroid/text/SpannableStringBuilder;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 78
    .line 79
    .line 80
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->popBlockStyle()V

    .line 81
    .line 82
    .line 83
    move-object p3, p0

    .line 84
    move-object p0, p2

    .line 85
    invoke-virtual {p0}, Landroid/text/SpannableStringBuilder;->length()I

    .line 86
    .line 87
    .line 88
    move-result p2

    .line 89
    sub-int p4, p2, p1

    .line 90
    .line 91
    if-lez p4, :cond_3

    .line 92
    .line 93
    new-instance p4, Lcom/swmansion/enriched/markdown/spans/HeadingSpan;

    .line 94
    .line 95
    iget-object p3, p3, Lcom/swmansion/enriched/markdown/renderer/HeadingRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 96
    .line 97
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/renderer/RendererConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 98
    .line 99
    .line 100
    move-result-object p3

    .line 101
    invoke-direct {p4, v0, p3}, Lcom/swmansion/enriched/markdown/spans/HeadingSpan;-><init>(ILcom/swmansion/enriched/markdown/styles/StyleConfig;)V

    .line 102
    .line 103
    .line 104
    const p3, 0xff0021

    .line 105
    .line 106
    .line 107
    invoke-virtual {p0, p4, p1, p2, p3}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 108
    .line 109
    .line 110
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/HeadingStyle;->getLineHeight()F

    .line 111
    .line 112
    .line 113
    move-result p3

    .line 114
    invoke-static {p3}, Lcom/swmansion/enriched/markdown/utils/text/span/BlockSpacingKt;->createLineHeightSpan(F)Landroid/text/style/LineHeightSpan;

    .line 115
    .line 116
    .line 117
    move-result-object p3

    .line 118
    const/16 v0, 0x21

    .line 119
    .line 120
    invoke-virtual {p0, p3, p1, p2, v0}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 121
    .line 122
    .line 123
    const/16 p4, 0x8

    .line 124
    .line 125
    const/4 p5, 0x0

    .line 126
    const/4 p3, 0x0

    .line 127
    invoke-static/range {p0 .. p5}, Lcom/swmansion/enriched/markdown/utils/text/span/BlockSpacingKt;->applyLinkPillLineHeight$default(Landroid/text/SpannableStringBuilder;IIIILjava/lang/Object;)V

    .line 128
    .line 129
    .line 130
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/HeadingStyle;->getTextAlign()Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 131
    .line 132
    .line 133
    move-result-object p3

    .line 134
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->getNeedsAlignmentSpan()Z

    .line 135
    .line 136
    .line 137
    move-result p3

    .line 138
    if-eqz p3, :cond_2

    .line 139
    .line 140
    new-instance p3, Landroid/text/style/AlignmentSpan$Standard;

    .line 141
    .line 142
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/HeadingStyle;->getTextAlign()Lcom/swmansion/enriched/markdown/styles/TextAlignment;

    .line 143
    .line 144
    .line 145
    move-result-object p4

    .line 146
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/styles/TextAlignment;->getLayoutAlignment()Landroid/text/Layout$Alignment;

    .line 147
    .line 148
    .line 149
    move-result-object p4

    .line 150
    invoke-direct {p3, p4}, Landroid/text/style/AlignmentSpan$Standard;-><init>(Landroid/text/Layout$Alignment;)V

    .line 151
    .line 152
    .line 153
    invoke-virtual {p0, p3, p1, p2, v0}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 154
    .line 155
    .line 156
    :cond_2
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/HeadingStyle;->getMarginTop()F

    .line 157
    .line 158
    .line 159
    move-result p2

    .line 160
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/utils/text/span/BlockSpacingKt;->applyMarginTop(Landroid/text/SpannableStringBuilder;IF)V

    .line 161
    .line 162
    .line 163
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/HeadingStyle;->getMarginBottom()F

    .line 164
    .line 165
    .line 166
    move-result p1

    .line 167
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/span/BlockSpacingKt;->applyMarginBottom(Landroid/text/SpannableStringBuilder;F)V

    .line 168
    .line 169
    .line 170
    :cond_3
    return-void

    .line 171
    :catchall_0
    move-exception v0

    .line 172
    move-object p0, v0

    .line 173
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->popBlockStyle()V

    .line 174
    .line 175
    .line 176
    throw p0
.end method
