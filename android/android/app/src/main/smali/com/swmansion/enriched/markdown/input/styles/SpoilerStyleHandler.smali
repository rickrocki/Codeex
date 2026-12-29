.class public final Lcom/swmansion/enriched/markdown/input/styles/SpoilerStyleHandler;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/input/styles/StyleHandler;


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
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->SPOILER:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 5
    .line 6
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/styles/SpoilerStyleHandler;->styleType:Lcom/swmansion/enriched/markdown/input/model/StyleType;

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
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/styles/SpoilerStyleHandler;->mergingConfig:Lcom/swmansion/enriched/markdown/input/styles/StyleMergingConfig;

    .line 16
    .line 17
    return-void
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
    new-instance p0, Lcom/swmansion/enriched/markdown/input/styles/MarkdownSpoilerColorSpan;

    .line 8
    .line 9
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->getSpoilerColor()I

    .line 10
    .line 11
    .line 12
    move-result p1

    .line 13
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/input/styles/MarkdownSpoilerColorSpan;-><init>(I)V

    .line 14
    .line 15
    .line 16
    new-instance p1, Lcom/swmansion/enriched/markdown/input/styles/MarkdownSpoilerBackgroundSpan;

    .line 17
    .line 18
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->getSpoilerBackgroundColor()I

    .line 19
    .line 20
    .line 21
    move-result p2

    .line 22
    invoke-direct {p1, p2}, Lcom/swmansion/enriched/markdown/input/styles/MarkdownSpoilerBackgroundSpan;-><init>(I)V

    .line 23
    .line 24
    .line 25
    const/4 p2, 0x2

    .line 26
    new-array p2, p2, [Landroid/text/style/CharacterStyle;

    .line 27
    .line 28
    const/4 v0, 0x0

    .line 29
    aput-object p0, p2, v0

    .line 30
    .line 31
    const/4 p0, 0x1

    .line 32
    aput-object p1, p2, p0

    .line 33
    .line 34
    invoke-static {p2}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    return-object p0
.end method

.method public getMergingConfig()Lcom/swmansion/enriched/markdown/input/styles/StyleMergingConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/styles/SpoilerStyleHandler;->mergingConfig:Lcom/swmansion/enriched/markdown/input/styles/StyleMergingConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public getStyleType()Lcom/swmansion/enriched/markdown/input/model/StyleType;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/styles/SpoilerStyleHandler;->styleType:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 2
    .line 3
    return-object p0
.end method

.method public spanClasses()Ljava/util/List;
    .locals 1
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
    const-class p0, Lcom/swmansion/enriched/markdown/input/styles/MarkdownSpoilerColorSpan;

    .line 2
    .line 3
    const-class v0, Lcom/swmansion/enriched/markdown/input/styles/MarkdownSpoilerBackgroundSpan;

    .line 4
    .line 5
    filled-new-array {p0, v0}, [Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-static {p0}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method
