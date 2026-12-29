.class public final Lcom/swmansion/enriched/markdown/input/styles/LinkStyleHandler;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/input/styles/StyleHandler;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/styles/LinkStyleHandler$ResolvedLinkStyle;
    }
.end annotation


# instance fields
.field private final mergingConfig:Lcom/swmansion/enriched/markdown/input/styles/StyleMergingConfig;

.field private final styleType:Lcom/swmansion/enriched/markdown/input/model/StyleType;


# direct methods
.method public constructor <init>()V
    .locals 3

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->LINK:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 5
    .line 6
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/styles/LinkStyleHandler;->styleType:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 7
    .line 8
    new-instance v0, Lcom/swmansion/enriched/markdown/input/styles/StyleMergingConfig;

    .line 9
    .line 10
    const/4 v1, 0x0

    .line 11
    const/4 v2, 0x3

    .line 12
    invoke-direct {v0, v1, v1, v2, v1}, Lcom/swmansion/enriched/markdown/input/styles/StyleMergingConfig;-><init>(Ljava/util/Set;Ljava/util/Set;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 13
    .line 14
    .line 15
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/styles/LinkStyleHandler;->mergingConfig:Lcom/swmansion/enriched/markdown/input/styles/StyleMergingConfig;

    .line 16
    .line 17
    return-void
.end method

.method private final resolveLinkStyle(Ljava/lang/String;Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;)Lcom/swmansion/enriched/markdown/input/styles/LinkStyleHandler$ResolvedLinkStyle;
    .locals 5

    .line 1
    const/4 p0, 0x0

    .line 2
    if-eqz p1, :cond_2

    .line 3
    .line 4
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->getLinkVariants()Ljava/util/List;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    :cond_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    if-eqz v1, :cond_1

    .line 17
    .line 18
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v1

    .line 22
    move-object v2, v1

    .line 23
    check-cast v2, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;

    .line 24
    .line 25
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->getCompiledRegex()Ltc2;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    if-eqz v2, :cond_0

    .line 30
    .line 31
    iget-object v2, v2, Ltc2;->W:Ljava/util/regex/Pattern;

    .line 32
    .line 33
    invoke-virtual {v2, p1}, Ljava/util/regex/Pattern;->matcher(Ljava/lang/CharSequence;)Ljava/util/regex/Matcher;

    .line 34
    .line 35
    .line 36
    move-result-object v2

    .line 37
    invoke-virtual {v2}, Ljava/util/regex/Matcher;->find()Z

    .line 38
    .line 39
    .line 40
    move-result v2

    .line 41
    const/4 v3, 0x1

    .line 42
    if-ne v2, v3, :cond_0

    .line 43
    .line 44
    move-object p0, v1

    .line 45
    :cond_1
    check-cast p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;

    .line 46
    .line 47
    :cond_2
    new-instance p1, Lcom/swmansion/enriched/markdown/input/styles/LinkStyleHandler$ResolvedLinkStyle;

    .line 48
    .line 49
    if-eqz p0, :cond_3

    .line 50
    .line 51
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->getColor()I

    .line 52
    .line 53
    .line 54
    move-result p2

    .line 55
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->getUnderline()Z

    .line 56
    .line 57
    .line 58
    move-result v0

    .line 59
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->getBackgroundColor()I

    .line 60
    .line 61
    .line 62
    move-result p0

    .line 63
    goto :goto_0

    .line 64
    :cond_3
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->getLinkColor()I

    .line 65
    .line 66
    .line 67
    move-result p0

    .line 68
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->getLinkUnderline()Z

    .line 69
    .line 70
    .line 71
    move-result v0

    .line 72
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->getLinkBackgroundColor()I

    .line 73
    .line 74
    .line 75
    move-result p2

    .line 76
    move v4, p2

    .line 77
    move p2, p0

    .line 78
    move p0, v4

    .line 79
    :goto_0
    invoke-direct {p1, p2, v0, p0}, Lcom/swmansion/enriched/markdown/input/styles/LinkStyleHandler$ResolvedLinkStyle;-><init>(IZI)V

    .line 80
    .line 81
    .line 82
    return-object p1
.end method


# virtual methods
.method public createSpans(Lcom/swmansion/enriched/markdown/input/model/FormattingRange;Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;)Ljava/util/List;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/swmansion/enriched/markdown/input/model/FormattingRange;",
            "Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;",
            ")",
            "Ljava/util/List<",
            "Landroid/text/style/CharacterStyle;",
            ">;"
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
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getUrl()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/styles/LinkStyleHandler;->resolveLinkStyle(Ljava/lang/String;Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;)Lcom/swmansion/enriched/markdown/input/styles/LinkStyleHandler$ResolvedLinkStyle;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    new-instance p1, Lcom/swmansion/enriched/markdown/input/styles/MarkdownLinkColorSpan;

    .line 16
    .line 17
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/styles/LinkStyleHandler$ResolvedLinkStyle;->getColor()I

    .line 18
    .line 19
    .line 20
    move-result p2

    .line 21
    invoke-direct {p1, p2}, Lcom/swmansion/enriched/markdown/input/styles/MarkdownLinkColorSpan;-><init>(I)V

    .line 22
    .line 23
    .line 24
    const/4 p2, 0x1

    .line 25
    new-array p2, p2, [Landroid/text/style/CharacterStyle;

    .line 26
    .line 27
    const/4 v0, 0x0

    .line 28
    aput-object p1, p2, v0

    .line 29
    .line 30
    invoke-static {p2}, Lq20;->i([Ljava/lang/Object;)Ljava/util/ArrayList;

    .line 31
    .line 32
    .line 33
    move-result-object p1

    .line 34
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/styles/LinkStyleHandler$ResolvedLinkStyle;->getUnderline()Z

    .line 35
    .line 36
    .line 37
    move-result p2

    .line 38
    if-eqz p2, :cond_0

    .line 39
    .line 40
    new-instance p2, Lcom/swmansion/enriched/markdown/input/styles/MarkdownLinkUnderlineSpan;

    .line 41
    .line 42
    invoke-direct {p2}, Lcom/swmansion/enriched/markdown/input/styles/MarkdownLinkUnderlineSpan;-><init>()V

    .line 43
    .line 44
    .line 45
    invoke-virtual {p1, p2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 46
    .line 47
    .line 48
    :cond_0
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/styles/LinkStyleHandler$ResolvedLinkStyle;->getBackgroundColor()I

    .line 49
    .line 50
    .line 51
    move-result p2

    .line 52
    if-eqz p2, :cond_1

    .line 53
    .line 54
    new-instance p2, Lcom/swmansion/enriched/markdown/input/styles/MarkdownLinkBackgroundColorSpan;

    .line 55
    .line 56
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/styles/LinkStyleHandler$ResolvedLinkStyle;->getBackgroundColor()I

    .line 57
    .line 58
    .line 59
    move-result p0

    .line 60
    invoke-direct {p2, p0}, Lcom/swmansion/enriched/markdown/input/styles/MarkdownLinkBackgroundColorSpan;-><init>(I)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {p1, p2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 64
    .line 65
    .line 66
    :cond_1
    return-object p1
.end method

.method public getMergingConfig()Lcom/swmansion/enriched/markdown/input/styles/StyleMergingConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/styles/LinkStyleHandler;->mergingConfig:Lcom/swmansion/enriched/markdown/input/styles/StyleMergingConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public getStyleType()Lcom/swmansion/enriched/markdown/input/model/StyleType;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/styles/LinkStyleHandler;->styleType:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 2
    .line 3
    return-object p0
.end method

.method public spanClasses()Ljava/util/List;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Ljava/lang/Class<",
            "+",
            "Landroid/text/style/CharacterStyle;",
            ">;>;"
        }
    .end annotation

    .line 1
    const-class p0, Lcom/swmansion/enriched/markdown/input/styles/MarkdownLinkUnderlineSpan;

    .line 2
    .line 3
    const-class v0, Lcom/swmansion/enriched/markdown/input/styles/MarkdownLinkBackgroundColorSpan;

    .line 4
    .line 5
    const-class v1, Lcom/swmansion/enriched/markdown/input/styles/MarkdownLinkColorSpan;

    .line 6
    .line 7
    filled-new-array {v1, p0, v0}, [Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-static {p0}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method
