.class final Lcom/facebook/react/views/text/PreparedLayoutTextView$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/views/text/PreparedLayoutTextView;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Companion"
.end annotation


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/views/text/PreparedLayoutTextView$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$filterClickableSpans(Lcom/facebook/react/views/text/PreparedLayoutTextView$Companion;Ljava/lang/CharSequence;)Ljava/util/List;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/PreparedLayoutTextView$Companion;->filterClickableSpans(Ljava/lang/CharSequence;)Ljava/util/List;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$maybeProxyStatefulSpans(Lcom/facebook/react/views/text/PreparedLayoutTextView$Companion;Lcom/facebook/react/views/text/PreparedLayout;)Lcom/facebook/react/views/text/PreparedLayout;
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/PreparedLayoutTextView$Companion;->maybeProxyStatefulSpans(Lcom/facebook/react/views/text/PreparedLayout;)Lcom/facebook/react/views/text/PreparedLayout;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final filterClickableSpans(Ljava/lang/CharSequence;)Ljava/util/List;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/CharSequence;",
            ")",
            "Ljava/util/List<",
            "Landroid/text/style/ClickableSpan;",
            ">;"
        }
    .end annotation

    .line 1
    instance-of p0, p1, Landroid/text/Spanned;

    .line 2
    .line 3
    if-nez p0, :cond_0

    .line 4
    .line 5
    sget-object p0, Lvk0;->W:Lvk0;

    .line 6
    .line 7
    return-object p0

    .line 8
    :cond_0
    new-instance p0, Ljava/util/ArrayList;

    .line 9
    .line 10
    invoke-direct {p0}, Ljava/util/ArrayList;-><init>()V

    .line 11
    .line 12
    .line 13
    const/4 v0, 0x0

    .line 14
    :goto_0
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    if-ge v0, v1, :cond_1

    .line 19
    .line 20
    move-object v1, p1

    .line 21
    check-cast v1, Landroid/text/Spanned;

    .line 22
    .line 23
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 24
    .line 25
    .line 26
    move-result v2

    .line 27
    const-class v3, Landroid/text/style/ClickableSpan;

    .line 28
    .line 29
    invoke-interface {v1, v0, v2, v3}, Landroid/text/Spanned;->nextSpanTransition(IILjava/lang/Class;)I

    .line 30
    .line 31
    .line 32
    move-result v2

    .line 33
    invoke-interface {v1, v0, v2, v3}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    invoke-static {p0, v0}, Lv20;->p(Ljava/util/ArrayList;[Ljava/lang/Object;)V

    .line 41
    .line 42
    .line 43
    move v0, v2

    .line 44
    goto :goto_0

    .line 45
    :cond_1
    return-object p0
.end method

.method private final maybeProxyStatefulSpans(Lcom/facebook/react/views/text/PreparedLayout;)Lcom/facebook/react/views/text/PreparedLayout;
    .locals 10

    .line 1
    sget-object p0, Lcom/facebook/react/views/text/MutableSpannableLayout;->Companion:Lcom/facebook/react/views/text/MutableSpannableLayout$Companion;

    .line 2
    .line 3
    invoke-virtual {p1}, Lcom/facebook/react/views/text/PreparedLayout;->getLayout()Landroid/text/Layout;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {p0, v0}, Lcom/facebook/react/views/text/MutableSpannableLayout$Companion;->createIfNeeded(Landroid/text/Layout;)Lcom/facebook/react/views/text/MutableSpannableLayout;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    if-nez v2, :cond_0

    .line 12
    .line 13
    return-object p1

    .line 14
    :cond_0
    new-instance v1, Lcom/facebook/react/views/text/PreparedLayout;

    .line 15
    .line 16
    invoke-virtual {p1}, Lcom/facebook/react/views/text/PreparedLayout;->getMaximumNumberOfLines()I

    .line 17
    .line 18
    .line 19
    move-result v3

    .line 20
    invoke-virtual {p1}, Lcom/facebook/react/views/text/PreparedLayout;->getVerticalOffset()F

    .line 21
    .line 22
    .line 23
    move-result v4

    .line 24
    invoke-virtual {p1}, Lcom/facebook/react/views/text/PreparedLayout;->getReactTags()[I

    .line 25
    .line 26
    .line 27
    move-result-object v5

    .line 28
    invoke-virtual {p1}, Lcom/facebook/react/views/text/PreparedLayout;->getTextBreakStrategy()I

    .line 29
    .line 30
    .line 31
    move-result v6

    .line 32
    invoke-virtual {p1}, Lcom/facebook/react/views/text/PreparedLayout;->getJustificationMode()I

    .line 33
    .line 34
    .line 35
    move-result v7

    .line 36
    invoke-virtual {p1}, Lcom/facebook/react/views/text/PreparedLayout;->getBaseTextAttributes()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 37
    .line 38
    .line 39
    move-result-object v8

    .line 40
    invoke-virtual {p1}, Lcom/facebook/react/views/text/PreparedLayout;->getSourceText()Ljava/lang/CharSequence;

    .line 41
    .line 42
    .line 43
    move-result-object v9

    .line 44
    invoke-direct/range {v1 .. v9}, Lcom/facebook/react/views/text/PreparedLayout;-><init>(Landroid/text/Layout;IF[IIILcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/CharSequence;)V

    .line 45
    .line 46
    .line 47
    return-object v1
.end method
