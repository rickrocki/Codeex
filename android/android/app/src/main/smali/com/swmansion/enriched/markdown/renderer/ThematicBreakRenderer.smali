.class public final Lcom/swmansion/enriched/markdown/renderer/ThematicBreakRenderer;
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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/ThematicBreakRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 8
    .line 9
    return-void
.end method

.method private final ensureNewline(Landroid/text/SpannableStringBuilder;)V
    .locals 1

    .line 1
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-lez p0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p1}, Landroid/text/SpannableStringBuilder;->length()I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    add-int/lit8 p0, p0, -0x1

    .line 12
    .line 13
    invoke-virtual {p1, p0}, Landroid/text/SpannableStringBuilder;->charAt(I)C

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    const/16 v0, 0xa

    .line 18
    .line 19
    if-eq p0, v0, :cond_0

    .line 20
    .line 21
    invoke-virtual {p1, v0}, Landroid/text/SpannableStringBuilder;->append(C)Landroid/text/SpannableStringBuilder;

    .line 22
    .line 23
    .line 24
    :cond_0
    return-void
.end method


# virtual methods
.method public render(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Landroid/text/SpannableStringBuilder;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/renderer/RendererFactory;)V
    .locals 2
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
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/renderer/ThematicBreakRenderer;->ensureNewline(Landroid/text/SpannableStringBuilder;)V

    .line 11
    .line 12
    .line 13
    invoke-virtual {p2}, Landroid/text/SpannableStringBuilder;->length()I

    .line 14
    .line 15
    .line 16
    move-result p1

    .line 17
    const-string p3, " \n"

    .line 18
    .line 19
    invoke-virtual {p2, p3}, Landroid/text/SpannableStringBuilder;->append(Ljava/lang/CharSequence;)Landroid/text/SpannableStringBuilder;

    .line 20
    .line 21
    .line 22
    invoke-virtual {p2}, Landroid/text/SpannableStringBuilder;->length()I

    .line 23
    .line 24
    .line 25
    move-result p3

    .line 26
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/ThematicBreakRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 27
    .line 28
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/RendererConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getThematicBreakStyle()Lcom/swmansion/enriched/markdown/styles/ThematicBreakStyle;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    new-instance p4, Lcom/swmansion/enriched/markdown/spans/ThematicBreakSpan;

    .line 37
    .line 38
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/ThematicBreakStyle;->getColor()I

    .line 39
    .line 40
    .line 41
    move-result p5

    .line 42
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/ThematicBreakStyle;->getHeight()F

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/ThematicBreakStyle;->getMarginTop()F

    .line 47
    .line 48
    .line 49
    move-result v1

    .line 50
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/ThematicBreakStyle;->getMarginBottom()F

    .line 51
    .line 52
    .line 53
    move-result p0

    .line 54
    invoke-direct {p4, p5, v0, v1, p0}, Lcom/swmansion/enriched/markdown/spans/ThematicBreakSpan;-><init>(IFFF)V

    .line 55
    .line 56
    .line 57
    const/16 p0, 0x21

    .line 58
    .line 59
    invoke-virtual {p2, p4, p1, p3, p0}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 60
    .line 61
    .line 62
    return-void
.end method
