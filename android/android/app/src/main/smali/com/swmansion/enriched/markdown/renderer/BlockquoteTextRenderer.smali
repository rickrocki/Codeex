.class public final Lcom/swmansion/enriched/markdown/renderer/BlockquoteTextRenderer;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final style:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;)V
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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/BlockquoteTextRenderer;->style:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 8
    .line 9
    return-void
.end method

.method public static synthetic render$default(Lcom/swmansion/enriched/markdown/renderer/BlockquoteTextRenderer;Lcom/swmansion/enriched/markdown/renderer/Renderer;Ljava/util/List;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;IILjava/lang/Object;)Landroid/text/SpannableStringBuilder;
    .locals 6

    .line 1
    and-int/lit8 p6, p6, 0x10

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    const/4 p5, 0x0

    .line 6
    :cond_0
    move-object v0, p0

    .line 7
    move-object v1, p1

    .line 8
    move-object v2, p2

    .line 9
    move-object v3, p3

    .line 10
    move-object v4, p4

    .line 11
    move v5, p5

    .line 12
    invoke-virtual/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/renderer/BlockquoteTextRenderer;->render(Lcom/swmansion/enriched/markdown/renderer/Renderer;Ljava/util/List;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;I)Landroid/text/SpannableStringBuilder;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method


# virtual methods
.method public final pop(Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->popBlockStyle()V

    .line 5
    .line 6
    .line 7
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getBlockquoteDepth()I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    add-int/lit8 p0, p0, -0x1

    .line 12
    .line 13
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setBlockquoteDepth(I)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public final postProcess(Landroid/text/SpannableStringBuilder;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-lez v0, :cond_0

    .line 9
    .line 10
    invoke-virtual {p1}, Landroid/text/SpannableStringBuilder;->length()I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockquoteTextRenderer;->style:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 15
    .line 16
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getLineHeight()F

    .line 17
    .line 18
    .line 19
    move-result p0

    .line 20
    const v1, 0xff0021

    .line 21
    .line 22
    .line 23
    const/4 v2, 0x0

    .line 24
    invoke-static {p1, v2, v0, p0, v1}, Lcom/swmansion/enriched/markdown/utils/text/span/BlockSpacingKt;->applyLineHeightSkippingImages(Landroid/text/SpannableStringBuilder;IIFI)V

    .line 25
    .line 26
    .line 27
    :cond_0
    return-void
.end method

.method public final push(Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getBlockquoteDepth()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    add-int/lit8 v0, v0, 0x1

    .line 9
    .line 10
    invoke-virtual {p1, v0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setBlockquoteDepth(I)V

    .line 11
    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockquoteTextRenderer;->style:Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 14
    .line 15
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setBlockquoteStyle(Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;)V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public final render(Lcom/swmansion/enriched/markdown/renderer/Renderer;Ljava/util/List;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;I)Landroid/text/SpannableStringBuilder;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/swmansion/enriched/markdown/renderer/Renderer;",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;",
            ">;",
            "Lkotlin/jvm/functions/Function1;",
            "Lkotlin/jvm/functions/Function1;",
            "I)",
            "Landroid/text/SpannableStringBuilder;"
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
    move-object v0, p4

    .line 8
    move-object p4, p0

    .line 9
    move-object p0, p1

    .line 10
    move-object p1, p2

    .line 11
    move-object p2, p3

    .line 12
    move-object p3, v0

    .line 13
    invoke-virtual/range {p0 .. p5}, Lcom/swmansion/enriched/markdown/renderer/Renderer;->renderContent(Ljava/util/List;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/renderer/BlockquoteTextRenderer;I)Landroid/text/SpannableStringBuilder;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method
