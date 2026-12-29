.class public final Lcom/swmansion/enriched/markdown/renderer/RendererFactory;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/renderer/RendererFactory$DeferredSpan;
    }
.end annotation


# instance fields
.field private final afterRenderActions:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lkotlin/jvm/functions/Function1;",
            ">;"
        }
    .end annotation
.end field

.field private final blockStyleContext:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

.field private final config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

.field private final context:Landroid/content/Context;

.field private final deferredSpans:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/renderer/RendererFactory$DeferredSpan;",
            ">;"
        }
    .end annotation
.end field

.field private final lineBreakRenderer:Lcom/swmansion/enriched/markdown/renderer/LineBreakRenderer;

.field private final onImageSpanCreated:Lkotlin/jvm/functions/Function1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation
.end field

.field private final renderers$delegate:Lkotlin/Lazy;

.field private final softBreakRenderer:Lcom/swmansion/enriched/markdown/renderer/SoftBreakRenderer;

.field private final styleCache:Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

.field private final textRenderer:Lcom/swmansion/enriched/markdown/renderer/TextRenderer;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/renderer/RendererConfig;Landroid/content/Context;Lkotlin/jvm/functions/Function1;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/swmansion/enriched/markdown/renderer/RendererConfig;",
            "Landroid/content/Context;",
            "Lkotlin/jvm/functions/Function1;",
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 14
    .line 15
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->context:Landroid/content/Context;

    .line 16
    .line 17
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->onImageSpanCreated:Lkotlin/jvm/functions/Function1;

    .line 18
    .line 19
    new-instance p2, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 20
    .line 21
    invoke-direct {p2}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;-><init>()V

    .line 22
    .line 23
    .line 24
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->blockStyleContext:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 25
    .line 26
    new-instance p2, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 27
    .line 28
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/renderer/RendererConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    invoke-direct {p2, p1}, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)V

    .line 33
    .line 34
    .line 35
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->styleCache:Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 36
    .line 37
    new-instance p1, Ljava/util/ArrayList;

    .line 38
    .line 39
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 40
    .line 41
    .line 42
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->deferredSpans:Ljava/util/List;

    .line 43
    .line 44
    new-instance p1, Ljava/util/ArrayList;

    .line 45
    .line 46
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 47
    .line 48
    .line 49
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->afterRenderActions:Ljava/util/List;

    .line 50
    .line 51
    new-instance p1, Lcom/swmansion/enriched/markdown/renderer/TextRenderer;

    .line 52
    .line 53
    invoke-direct {p1}, Lcom/swmansion/enriched/markdown/renderer/TextRenderer;-><init>()V

    .line 54
    .line 55
    .line 56
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->textRenderer:Lcom/swmansion/enriched/markdown/renderer/TextRenderer;

    .line 57
    .line 58
    new-instance p1, Lcom/swmansion/enriched/markdown/renderer/LineBreakRenderer;

    .line 59
    .line 60
    invoke-direct {p1}, Lcom/swmansion/enriched/markdown/renderer/LineBreakRenderer;-><init>()V

    .line 61
    .line 62
    .line 63
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->lineBreakRenderer:Lcom/swmansion/enriched/markdown/renderer/LineBreakRenderer;

    .line 64
    .line 65
    new-instance p1, Lcom/swmansion/enriched/markdown/renderer/SoftBreakRenderer;

    .line 66
    .line 67
    invoke-direct {p1}, Lcom/swmansion/enriched/markdown/renderer/SoftBreakRenderer;-><init>()V

    .line 68
    .line 69
    .line 70
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->softBreakRenderer:Lcom/swmansion/enriched/markdown/renderer/SoftBreakRenderer;

    .line 71
    .line 72
    new-instance p1, Lh32;

    .line 73
    .line 74
    const/4 p2, 0x2

    .line 75
    invoke-direct {p1, p0, p2}, Lh32;-><init>(Ljava/lang/Object;B)V

    .line 76
    .line 77
    .line 78
    new-instance p2, Lxt2;

    .line 79
    .line 80
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 81
    .line 82
    .line 83
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->renderers$delegate:Lkotlin/Lazy;

    .line 84
    .line 85
    return-void
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/renderer/RendererFactory;)Ljava/util/Map;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->renderers_delegate$lambda$0(Lcom/swmansion/enriched/markdown/renderer/RendererFactory;)Ljava/util/Map;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic createImageSpan$default(Lcom/swmansion/enriched/markdown/renderer/RendererFactory;Ljava/lang/String;ZLjava/lang/String;Ljava/lang/String;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/spans/ImageSpan;
    .locals 0

    .line 1
    and-int/lit8 p5, p5, 0x8

    .line 2
    .line 3
    if-eqz p5, :cond_0

    .line 4
    .line 5
    const/4 p4, 0x0

    .line 6
    :cond_0
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->createImageSpan(Ljava/lang/String;ZLjava/lang/String;Ljava/lang/String;)Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method

.method private final getRenderers()Ljava/util/Map;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;",
            "Lcom/swmansion/enriched/markdown/renderer/NodeRenderer;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->renderers$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ljava/util/Map;

    .line 8
    .line 9
    return-object p0
.end method

.method private static final renderers_delegate$lambda$0(Lcom/swmansion/enriched/markdown/renderer/RendererFactory;)Ljava/util/Map;
    .locals 5

    .line 1
    new-instance v0, Lxo1;

    .line 2
    .line 3
    invoke-direct {v0}, Lxo1;-><init>()V

    .line 4
    .line 5
    .line 6
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->Paragraph:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 7
    .line 8
    new-instance v2, Lcom/swmansion/enriched/markdown/renderer/ParagraphRenderer;

    .line 9
    .line 10
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 11
    .line 12
    invoke-direct {v2, v3}, Lcom/swmansion/enriched/markdown/renderer/ParagraphRenderer;-><init>(Lcom/swmansion/enriched/markdown/renderer/RendererConfig;)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {v0, v1, v2}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->Heading:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 19
    .line 20
    new-instance v2, Lcom/swmansion/enriched/markdown/renderer/HeadingRenderer;

    .line 21
    .line 22
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 23
    .line 24
    invoke-direct {v2, v3}, Lcom/swmansion/enriched/markdown/renderer/HeadingRenderer;-><init>(Lcom/swmansion/enriched/markdown/renderer/RendererConfig;)V

    .line 25
    .line 26
    .line 27
    invoke-virtual {v0, v1, v2}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->Blockquote:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 31
    .line 32
    new-instance v2, Lcom/swmansion/enriched/markdown/renderer/BlockquoteRenderer;

    .line 33
    .line 34
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 35
    .line 36
    invoke-direct {v2, v3}, Lcom/swmansion/enriched/markdown/renderer/BlockquoteRenderer;-><init>(Lcom/swmansion/enriched/markdown/renderer/RendererConfig;)V

    .line 37
    .line 38
    .line 39
    invoke-virtual {v0, v1, v2}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->Admonition:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 43
    .line 44
    new-instance v2, Lcom/swmansion/enriched/markdown/renderer/BlockquoteRenderer;

    .line 45
    .line 46
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 47
    .line 48
    invoke-direct {v2, v3}, Lcom/swmansion/enriched/markdown/renderer/BlockquoteRenderer;-><init>(Lcom/swmansion/enriched/markdown/renderer/RendererConfig;)V

    .line 49
    .line 50
    .line 51
    invoke-virtual {v0, v1, v2}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->CodeBlock:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 55
    .line 56
    new-instance v2, Lcom/swmansion/enriched/markdown/renderer/CodeBlockRenderer;

    .line 57
    .line 58
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 59
    .line 60
    invoke-direct {v2, v3}, Lcom/swmansion/enriched/markdown/renderer/CodeBlockRenderer;-><init>(Lcom/swmansion/enriched/markdown/renderer/RendererConfig;)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {v0, v1, v2}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->UnorderedList:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 67
    .line 68
    new-instance v2, Lcom/swmansion/enriched/markdown/renderer/ListRenderer;

    .line 69
    .line 70
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 71
    .line 72
    const/4 v4, 0x0

    .line 73
    invoke-direct {v2, v3, v4}, Lcom/swmansion/enriched/markdown/renderer/ListRenderer;-><init>(Lcom/swmansion/enriched/markdown/renderer/RendererConfig;Z)V

    .line 74
    .line 75
    .line 76
    invoke-virtual {v0, v1, v2}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 77
    .line 78
    .line 79
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->OrderedList:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 80
    .line 81
    new-instance v2, Lcom/swmansion/enriched/markdown/renderer/ListRenderer;

    .line 82
    .line 83
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 84
    .line 85
    const/4 v4, 0x1

    .line 86
    invoke-direct {v2, v3, v4}, Lcom/swmansion/enriched/markdown/renderer/ListRenderer;-><init>(Lcom/swmansion/enriched/markdown/renderer/RendererConfig;Z)V

    .line 87
    .line 88
    .line 89
    invoke-virtual {v0, v1, v2}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 90
    .line 91
    .line 92
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->ListItem:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 93
    .line 94
    new-instance v2, Lcom/swmansion/enriched/markdown/renderer/ListItemRenderer;

    .line 95
    .line 96
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 97
    .line 98
    invoke-direct {v2, v3}, Lcom/swmansion/enriched/markdown/renderer/ListItemRenderer;-><init>(Lcom/swmansion/enriched/markdown/renderer/RendererConfig;)V

    .line 99
    .line 100
    .line 101
    invoke-virtual {v0, v1, v2}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 102
    .line 103
    .line 104
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->Text:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 105
    .line 106
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->textRenderer:Lcom/swmansion/enriched/markdown/renderer/TextRenderer;

    .line 107
    .line 108
    invoke-virtual {v0, v1, v2}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 109
    .line 110
    .line 111
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->Link:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 112
    .line 113
    new-instance v2, Lcom/swmansion/enriched/markdown/renderer/LinkRenderer;

    .line 114
    .line 115
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 116
    .line 117
    invoke-direct {v2, v3}, Lcom/swmansion/enriched/markdown/renderer/LinkRenderer;-><init>(Lcom/swmansion/enriched/markdown/renderer/RendererConfig;)V

    .line 118
    .line 119
    .line 120
    invoke-virtual {v0, v1, v2}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 121
    .line 122
    .line 123
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->Strong:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 124
    .line 125
    new-instance v2, Lcom/swmansion/enriched/markdown/renderer/StrongRenderer;

    .line 126
    .line 127
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 128
    .line 129
    invoke-direct {v2, v3}, Lcom/swmansion/enriched/markdown/renderer/StrongRenderer;-><init>(Lcom/swmansion/enriched/markdown/renderer/RendererConfig;)V

    .line 130
    .line 131
    .line 132
    invoke-virtual {v0, v1, v2}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 133
    .line 134
    .line 135
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->Emphasis:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 136
    .line 137
    new-instance v2, Lcom/swmansion/enriched/markdown/renderer/EmphasisRenderer;

    .line 138
    .line 139
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 140
    .line 141
    invoke-direct {v2, v3}, Lcom/swmansion/enriched/markdown/renderer/EmphasisRenderer;-><init>(Lcom/swmansion/enriched/markdown/renderer/RendererConfig;)V

    .line 142
    .line 143
    .line 144
    invoke-virtual {v0, v1, v2}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 145
    .line 146
    .line 147
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->Strikethrough:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 148
    .line 149
    new-instance v2, Lcom/swmansion/enriched/markdown/renderer/StrikethroughRenderer;

    .line 150
    .line 151
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 152
    .line 153
    invoke-direct {v2, v3}, Lcom/swmansion/enriched/markdown/renderer/StrikethroughRenderer;-><init>(Lcom/swmansion/enriched/markdown/renderer/RendererConfig;)V

    .line 154
    .line 155
    .line 156
    invoke-virtual {v0, v1, v2}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 157
    .line 158
    .line 159
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->Underline:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 160
    .line 161
    new-instance v2, Lcom/swmansion/enriched/markdown/renderer/UnderlineRenderer;

    .line 162
    .line 163
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 164
    .line 165
    invoke-direct {v2, v3}, Lcom/swmansion/enriched/markdown/renderer/UnderlineRenderer;-><init>(Lcom/swmansion/enriched/markdown/renderer/RendererConfig;)V

    .line 166
    .line 167
    .line 168
    invoke-virtual {v0, v1, v2}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 169
    .line 170
    .line 171
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->Superscript:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 172
    .line 173
    new-instance v2, Lcom/swmansion/enriched/markdown/renderer/SuperscriptRenderer;

    .line 174
    .line 175
    invoke-direct {v2}, Lcom/swmansion/enriched/markdown/renderer/SuperscriptRenderer;-><init>()V

    .line 176
    .line 177
    .line 178
    invoke-virtual {v0, v1, v2}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 179
    .line 180
    .line 181
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->Subscript:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 182
    .line 183
    new-instance v2, Lcom/swmansion/enriched/markdown/renderer/SubscriptRenderer;

    .line 184
    .line 185
    invoke-direct {v2}, Lcom/swmansion/enriched/markdown/renderer/SubscriptRenderer;-><init>()V

    .line 186
    .line 187
    .line 188
    invoke-virtual {v0, v1, v2}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 189
    .line 190
    .line 191
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->Highlight:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 192
    .line 193
    new-instance v2, Lcom/swmansion/enriched/markdown/renderer/HighlightRenderer;

    .line 194
    .line 195
    invoke-direct {v2}, Lcom/swmansion/enriched/markdown/renderer/HighlightRenderer;-><init>()V

    .line 196
    .line 197
    .line 198
    invoke-virtual {v0, v1, v2}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 199
    .line 200
    .line 201
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->Code:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 202
    .line 203
    new-instance v2, Lcom/swmansion/enriched/markdown/renderer/CodeRenderer;

    .line 204
    .line 205
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 206
    .line 207
    invoke-direct {v2, v3}, Lcom/swmansion/enriched/markdown/renderer/CodeRenderer;-><init>(Lcom/swmansion/enriched/markdown/renderer/RendererConfig;)V

    .line 208
    .line 209
    .line 210
    invoke-virtual {v0, v1, v2}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 211
    .line 212
    .line 213
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->Image:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 214
    .line 215
    new-instance v2, Lcom/swmansion/enriched/markdown/renderer/ImageRenderer;

    .line 216
    .line 217
    invoke-direct {v2}, Lcom/swmansion/enriched/markdown/renderer/ImageRenderer;-><init>()V

    .line 218
    .line 219
    .line 220
    invoke-virtual {v0, v1, v2}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 221
    .line 222
    .line 223
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->LineBreak:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 224
    .line 225
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->lineBreakRenderer:Lcom/swmansion/enriched/markdown/renderer/LineBreakRenderer;

    .line 226
    .line 227
    invoke-virtual {v0, v1, v2}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 228
    .line 229
    .line 230
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->SoftBreak:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 231
    .line 232
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->softBreakRenderer:Lcom/swmansion/enriched/markdown/renderer/SoftBreakRenderer;

    .line 233
    .line 234
    invoke-virtual {v0, v1, v2}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 235
    .line 236
    .line 237
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->ThematicBreak:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 238
    .line 239
    new-instance v2, Lcom/swmansion/enriched/markdown/renderer/ThematicBreakRenderer;

    .line 240
    .line 241
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 242
    .line 243
    invoke-direct {v2, v3}, Lcom/swmansion/enriched/markdown/renderer/ThematicBreakRenderer;-><init>(Lcom/swmansion/enriched/markdown/renderer/RendererConfig;)V

    .line 244
    .line 245
    .line 246
    invoke-virtual {v0, v1, v2}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 247
    .line 248
    .line 249
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->BlankLine:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 250
    .line 251
    new-instance v2, Lcom/swmansion/enriched/markdown/renderer/BlankLineRenderer;

    .line 252
    .line 253
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 254
    .line 255
    invoke-direct {v2, v3}, Lcom/swmansion/enriched/markdown/renderer/BlankLineRenderer;-><init>(Lcom/swmansion/enriched/markdown/renderer/RendererConfig;)V

    .line 256
    .line 257
    .line 258
    invoke-virtual {v0, v1, v2}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 259
    .line 260
    .line 261
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->Spoiler:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 262
    .line 263
    new-instance v2, Lcom/swmansion/enriched/markdown/renderer/SpoilerRenderer;

    .line 264
    .line 265
    invoke-direct {v2}, Lcom/swmansion/enriched/markdown/renderer/SpoilerRenderer;-><init>()V

    .line 266
    .line 267
    .line 268
    invoke-virtual {v0, v1, v2}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 269
    .line 270
    .line 271
    :try_start_0
    const-class v1, Lcom/swmansion/enriched/markdown/renderer/MathInlineRenderer;

    .line 272
    .line 273
    const-class v2, Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 274
    .line 275
    const-class v3, Landroid/content/Context;

    .line 276
    .line 277
    filled-new-array {v2, v3}, [Ljava/lang/Class;

    .line 278
    .line 279
    .line 280
    move-result-object v2

    .line 281
    invoke-virtual {v1, v2}, Ljava/lang/Class;->getConstructor([Ljava/lang/Class;)Ljava/lang/reflect/Constructor;

    .line 282
    .line 283
    .line 284
    move-result-object v1

    .line 285
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 286
    .line 287
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->context:Landroid/content/Context;

    .line 288
    .line 289
    filled-new-array {v2, p0}, [Ljava/lang/Object;

    .line 290
    .line 291
    .line 292
    move-result-object p0

    .line 293
    invoke-virtual {v1, p0}, Ljava/lang/reflect/Constructor;->newInstance([Ljava/lang/Object;)Ljava/lang/Object;

    .line 294
    .line 295
    .line 296
    move-result-object p0

    .line 297
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 298
    .line 299
    .line 300
    check-cast p0, Lcom/swmansion/enriched/markdown/renderer/NodeRenderer;

    .line 301
    .line 302
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->LatexMathInline:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 303
    .line 304
    invoke-virtual {v0, v1, p0}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 305
    .line 306
    .line 307
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->LatexMathDisplay:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 308
    .line 309
    invoke-virtual {v0, v1, p0}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 310
    .line 311
    .line 312
    :catch_0
    invoke-virtual {v0}, Lxo1;->c()Lxo1;

    .line 313
    .line 314
    .line 315
    move-result-object p0

    .line 316
    return-object p0
.end method


# virtual methods
.method public final createImageSpan(Ljava/lang/String;ZLjava/lang/String;Ljava/lang/String;)Lcom/swmansion/enriched/markdown/spans/ImageSpan;
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->context:Landroid/content/Context;

    .line 8
    .line 9
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 10
    .line 11
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/RendererConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 12
    .line 13
    .line 14
    move-result-object v3

    .line 15
    if-eqz p4, :cond_0

    .line 16
    .line 17
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 18
    .line 19
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/RendererConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getImageSourceOverrides()Ljava/util/Map;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    invoke-interface {p0, p4}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/ImageSourceOverride;

    .line 32
    .line 33
    :goto_0
    move-object v6, p0

    .line 34
    goto :goto_1

    .line 35
    :cond_0
    const/4 p0, 0x0

    .line 36
    goto :goto_0

    .line 37
    :goto_1
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 38
    .line 39
    move-object v2, p1

    .line 40
    move v4, p2

    .line 41
    move-object v5, p3

    .line 42
    invoke-direct/range {v0 .. v6}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;-><init>(Landroid/content/Context;Ljava/lang/String;Lcom/swmansion/enriched/markdown/styles/StyleConfig;ZLjava/lang/String;Lcom/swmansion/enriched/markdown/styles/ImageSourceOverride;)V

    .line 43
    .line 44
    .line 45
    return-object v0
.end method

.method public final flushDeferredSpans(Landroid/text/SpannableStringBuilder;)V
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->deferredSpans:Ljava/util/List;

    .line 5
    .line 6
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    if-eqz v1, :cond_0

    .line 15
    .line 16
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    check-cast v1, Lcom/swmansion/enriched/markdown/renderer/RendererFactory$DeferredSpan;

    .line 21
    .line 22
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory$DeferredSpan;->getSpan()Landroid/text/style/MetricAffectingSpan;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory$DeferredSpan;->getStart()I

    .line 27
    .line 28
    .line 29
    move-result v3

    .line 30
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory$DeferredSpan;->getEnd()I

    .line 31
    .line 32
    .line 33
    move-result v1

    .line 34
    const/16 v4, 0x21

    .line 35
    .line 36
    invoke-virtual {p1, v2, v3, v1, v4}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 37
    .line 38
    .line 39
    goto :goto_0

    .line 40
    :cond_0
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->deferredSpans:Ljava/util/List;

    .line 41
    .line 42
    invoke-interface {v0}, Ljava/util/List;->clear()V

    .line 43
    .line 44
    .line 45
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->afterRenderActions:Ljava/util/List;

    .line 46
    .line 47
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 48
    .line 49
    .line 50
    move-result-object v0

    .line 51
    :goto_1
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 52
    .line 53
    .line 54
    move-result v1

    .line 55
    if-eqz v1, :cond_1

    .line 56
    .line 57
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 58
    .line 59
    .line 60
    move-result-object v1

    .line 61
    check-cast v1, Lkotlin/jvm/functions/Function1;

    .line 62
    .line 63
    invoke-interface {v1, p1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    goto :goto_1

    .line 67
    :cond_1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->afterRenderActions:Ljava/util/List;

    .line 68
    .line 69
    invoke-interface {p0}, Ljava/util/List;->clear()V

    .line 70
    .line 71
    .line 72
    return-void
.end method

.method public final getBlockStyleContext()Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->blockStyleContext:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getContext()Landroid/content/Context;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->context:Landroid/content/Context;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getRenderer(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Lcom/swmansion/enriched/markdown/renderer/NodeRenderer;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getRenderers()Ljava/util/Map;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    invoke-interface {v0, v1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    check-cast v0, Lcom/swmansion/enriched/markdown/renderer/NodeRenderer;

    .line 17
    .line 18
    if-nez v0, :cond_0

    .line 19
    .line 20
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 21
    .line 22
    .line 23
    move-result-object p1

    .line 24
    new-instance v0, Ljava/lang/StringBuilder;

    .line 25
    .line 26
    const-string v1, "No renderer for: "

    .line 27
    .line 28
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object p1

    .line 38
    const-string v0, "RendererFactory"

    .line 39
    .line 40
    invoke-static {v0, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 41
    .line 42
    .line 43
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->textRenderer:Lcom/swmansion/enriched/markdown/renderer/TextRenderer;

    .line 44
    .line 45
    return-object p0

    .line 46
    :cond_0
    return-object v0
.end method

.method public final getStyleCache()Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->styleCache:Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 2
    .line 3
    return-object p0
.end method

.method public final registerDeferredSpan(Landroid/text/style/MetricAffectingSpan;II)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->deferredSpans:Ljava/util/List;

    .line 5
    .line 6
    new-instance v0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory$DeferredSpan;

    .line 7
    .line 8
    invoke-direct {v0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory$DeferredSpan;-><init>(Landroid/text/style/MetricAffectingSpan;II)V

    .line 9
    .line 10
    .line 11
    invoke-interface {p0, v0}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public final registerImageSpan(Lcom/swmansion/enriched/markdown/spans/ImageSpan;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->onImageSpanCreated:Lkotlin/jvm/functions/Function1;

    .line 5
    .line 6
    invoke-interface {p0, p1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final renderChildren(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Landroid/text/SpannableStringBuilder;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;",
            "Landroid/text/SpannableStringBuilder;",
            "Lkotlin/jvm/functions/Function1;",
            "Lkotlin/jvm/functions/Function1;",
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
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getChildren()Ljava/util/List;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->renderNodes(Ljava/util/List;Landroid/text/SpannableStringBuilder;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public final renderNodes(Ljava/util/List;Landroid/text/SpannableStringBuilder;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;)V
    .locals 7
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;",
            ">;",
            "Landroid/text/SpannableStringBuilder;",
            "Lkotlin/jvm/functions/Function1;",
            "Lkotlin/jvm/functions/Function1;",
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
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-eqz v0, :cond_0

    .line 16
    .line 17
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    move-object v2, v0

    .line 22
    check-cast v2, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 23
    .line 24
    invoke-virtual {p0, v2}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getRenderer(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Lcom/swmansion/enriched/markdown/renderer/NodeRenderer;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    move-object v6, p0

    .line 29
    move-object v3, p2

    .line 30
    move-object v4, p3

    .line 31
    move-object v5, p4

    .line 32
    invoke-interface/range {v1 .. v6}, Lcom/swmansion/enriched/markdown/renderer/NodeRenderer;->render(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Landroid/text/SpannableStringBuilder;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/renderer/RendererFactory;)V

    .line 33
    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_0
    return-void
.end method

.method public final renderWithSpan(Landroid/text/SpannableStringBuilder;Lsy0;Lkotlin/jvm/functions/Function3;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/text/SpannableStringBuilder;",
            "Lsy0;",
            "Lkotlin/jvm/functions/Function3;",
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p1}, Landroid/text/SpannableStringBuilder;->length()I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    invoke-interface {p2}, Lsy0;->invoke()Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    invoke-virtual {p1}, Landroid/text/SpannableStringBuilder;->length()I

    .line 18
    .line 19
    .line 20
    move-result p1

    .line 21
    if-le p1, v0, :cond_0

    .line 22
    .line 23
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getBlockStyleContext()Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->requireBlockStyle()Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 32
    .line 33
    .line 34
    move-result-object p2

    .line 35
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 36
    .line 37
    .line 38
    move-result-object p1

    .line 39
    invoke-interface {p3, p2, p1, p0}, Lkotlin/jvm/functions/Function3;->a(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    :cond_0
    return-void
.end method

.method public final resetForNewRender()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->blockStyleContext:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->resetForNewRender()V

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->deferredSpans:Ljava/util/List;

    .line 7
    .line 8
    invoke-interface {v0}, Ljava/util/List;->clear()V

    .line 9
    .line 10
    .line 11
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->afterRenderActions:Ljava/util/List;

    .line 12
    .line 13
    invoke-interface {p0}, Ljava/util/List;->clear()V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public final runAfterRender(Lkotlin/jvm/functions/Function1;)V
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
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->afterRenderActions:Ljava/util/List;

    .line 5
    .line 6
    invoke-interface {p0, p1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final shiftDeferredSpans(II)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->deferredSpans:Ljava/util/List;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/util/Collection;->size()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    add-int/lit8 v0, v0, -0x1

    .line 8
    .line 9
    if-ltz v0, :cond_1

    .line 10
    .line 11
    :goto_0
    add-int/lit8 v1, v0, -0x1

    .line 12
    .line 13
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->deferredSpans:Ljava/util/List;

    .line 14
    .line 15
    invoke-interface {v2, v0}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    check-cast v0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory$DeferredSpan;

    .line 20
    .line 21
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory$DeferredSpan;->getEnd()I

    .line 22
    .line 23
    .line 24
    move-result v2

    .line 25
    if-le v2, p1, :cond_1

    .line 26
    .line 27
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory$DeferredSpan;->getStart()I

    .line 28
    .line 29
    .line 30
    move-result v2

    .line 31
    if-lt v2, p1, :cond_0

    .line 32
    .line 33
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory$DeferredSpan;->getStart()I

    .line 34
    .line 35
    .line 36
    move-result v2

    .line 37
    add-int/2addr v2, p2

    .line 38
    invoke-virtual {v0, v2}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory$DeferredSpan;->setStart(I)V

    .line 39
    .line 40
    .line 41
    :cond_0
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory$DeferredSpan;->getEnd()I

    .line 42
    .line 43
    .line 44
    move-result v2

    .line 45
    add-int/2addr v2, p2

    .line 46
    invoke-virtual {v0, v2}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory$DeferredSpan;->setEnd(I)V

    .line 47
    .line 48
    .line 49
    if-ltz v1, :cond_1

    .line 50
    .line 51
    move v0, v1

    .line 52
    goto :goto_0

    .line 53
    :cond_1
    return-void
.end method
