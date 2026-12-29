.class public final Lcom/swmansion/enriched/markdown/renderer/MathInlineRenderer;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/renderer/NodeRenderer;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/renderer/MathInlineRenderer$WhenMappings;
    }
.end annotation


# instance fields
.field private final config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

.field private final context:Landroid/content/Context;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/renderer/RendererConfig;Landroid/content/Context;)V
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
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/MathInlineRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/renderer/MathInlineRenderer;->context:Landroid/content/Context;

    .line 13
    .line 14
    return-void
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/lang/CharSequence;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/renderer/MathInlineRenderer;->extractLatex$lambda$0(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/lang/CharSequence;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final extractLatex(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/lang/String;
    .locals 6

    .line 1
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getContent()Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    if-lez p0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getContent()Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0

    .line 16
    :cond_0
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getChildren()Ljava/util/List;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    new-instance v4, Lcf1;

    .line 21
    .line 22
    const/16 p0, 0x9

    .line 23
    .line 24
    invoke-direct {v4, p0}, Lcf1;-><init>(B)V

    .line 25
    .line 26
    .line 27
    const/16 v5, 0x1e

    .line 28
    .line 29
    const-string v1, ""

    .line 30
    .line 31
    const/4 v2, 0x0

    .line 32
    const/4 v3, 0x0

    .line 33
    invoke-static/range {v0 .. v5}, Lp20;->F(Ljava/lang/Iterable;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;I)Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    return-object p0
.end method

.method private static final extractLatex$lambda$0(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/lang/CharSequence;
    .locals 2

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    sget-object v1, Lcom/swmansion/enriched/markdown/renderer/MathInlineRenderer$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 9
    .line 10
    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    aget v0, v1, v0

    .line 15
    .line 16
    const/4 v1, 0x1

    .line 17
    if-eq v0, v1, :cond_0

    .line 18
    .line 19
    const/4 v1, 0x2

    .line 20
    if-eq v0, v1, :cond_0

    .line 21
    .line 22
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getContent()Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    return-object p0

    .line 27
    :cond_0
    const-string p0, " "

    .line 28
    .line 29
    return-object p0
.end method


# virtual methods
.method public render(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Landroid/text/SpannableStringBuilder;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/renderer/RendererFactory;)V
    .locals 7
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
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/renderer/MathInlineRenderer;->context:Landroid/content/Context;

    .line 11
    .line 12
    const/4 p4, 0x0

    .line 13
    const/4 v0, 0x2

    .line 14
    invoke-static {p3, p4, v0, p4}, Lio/ratex/RaTeXFontLoader;->ensureLoaded$default(Landroid/content/Context;Ljava/lang/String;ILjava/lang/Object;)I

    .line 15
    .line 16
    .line 17
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/renderer/MathInlineRenderer;->extractLatex(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v3

    .line 21
    invoke-interface {v3}, Ljava/lang/CharSequence;->length()I

    .line 22
    .line 23
    .line 24
    move-result p1

    .line 25
    if-nez p1, :cond_0

    .line 26
    .line 27
    return-void

    .line 28
    :cond_0
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getBlockStyleContext()Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->currentBlockStyleOrNull()Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 33
    .line 34
    .line 35
    move-result-object p1

    .line 36
    if-eqz p1, :cond_1

    .line 37
    .line 38
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/renderer/BlockStyle;->getFontSize()F

    .line 39
    .line 40
    .line 41
    move-result p1

    .line 42
    :goto_0
    move v4, p1

    .line 43
    goto :goto_1

    .line 44
    :cond_1
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/MathInlineRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 45
    .line 46
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/renderer/RendererConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 47
    .line 48
    .line 49
    move-result-object p1

    .line 50
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getMathStyle()Lcom/swmansion/enriched/markdown/styles/MathStyle;

    .line 51
    .line 52
    .line 53
    move-result-object p1

    .line 54
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/MathStyle;->getFontSize()F

    .line 55
    .line 56
    .line 57
    move-result p1

    .line 58
    goto :goto_0

    .line 59
    :goto_1
    invoke-virtual {p2}, Landroid/text/SpannableStringBuilder;->length()I

    .line 60
    .line 61
    .line 62
    move-result p1

    .line 63
    const-string p3, "\ufffc"

    .line 64
    .line 65
    invoke-virtual {p2, p3}, Landroid/text/SpannableStringBuilder;->append(Ljava/lang/CharSequence;)Landroid/text/SpannableStringBuilder;

    .line 66
    .line 67
    .line 68
    invoke-virtual {p2}, Landroid/text/SpannableStringBuilder;->length()I

    .line 69
    .line 70
    .line 71
    move-result p3

    .line 72
    new-instance v1, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;

    .line 73
    .line 74
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/renderer/MathInlineRenderer;->context:Landroid/content/Context;

    .line 75
    .line 76
    iget-object p4, p0, Lcom/swmansion/enriched/markdown/renderer/MathInlineRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 77
    .line 78
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/renderer/RendererConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 79
    .line 80
    .line 81
    move-result-object p4

    .line 82
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getInlineMathStyle()Lcom/swmansion/enriched/markdown/styles/InlineMathStyle;

    .line 83
    .line 84
    .line 85
    move-result-object p4

    .line 86
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/styles/InlineMathStyle;->getColor()I

    .line 87
    .line 88
    .line 89
    move-result v5

    .line 90
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/MathInlineRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 91
    .line 92
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/RendererConfig;->getOnLatexError()Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    .line 93
    .line 94
    .line 95
    move-result-object v6

    .line 96
    invoke-direct/range {v1 .. v6}, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;-><init>(Landroid/content/Context;Ljava/lang/String;FILcom/swmansion/enriched/markdown/math/LatexErrorReporter;)V

    .line 97
    .line 98
    .line 99
    const/16 p0, 0x21

    .line 100
    .line 101
    invoke-virtual {p2, v1, p1, p3, p0}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 102
    .line 103
    .line 104
    return-void
.end method
