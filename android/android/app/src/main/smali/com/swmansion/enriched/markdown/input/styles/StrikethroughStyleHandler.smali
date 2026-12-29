.class public final Lcom/swmansion/enriched/markdown/input/styles/StrikethroughStyleHandler;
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
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->STRIKETHROUGH:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 5
    .line 6
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/styles/StrikethroughStyleHandler;->styleType:Lcom/swmansion/enriched/markdown/input/model/StyleType;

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
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/styles/StrikethroughStyleHandler;->mergingConfig:Lcom/swmansion/enriched/markdown/input/styles/StyleMergingConfig;

    .line 16
    .line 17
    return-void
.end method


# virtual methods
.method public createSpans(Lcom/swmansion/enriched/markdown/input/model/FormattingRange;Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;)Ljava/util/List;
    .locals 0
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
    new-instance p0, Lcom/swmansion/enriched/markdown/input/styles/MarkdownStrikethroughSpan;

    .line 8
    .line 9
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/styles/MarkdownStrikethroughSpan;-><init>()V

    .line 10
    .line 11
    .line 12
    invoke-static {p0}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method

.method public getMergingConfig()Lcom/swmansion/enriched/markdown/input/styles/StyleMergingConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/styles/StrikethroughStyleHandler;->mergingConfig:Lcom/swmansion/enriched/markdown/input/styles/StyleMergingConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public getStyleType()Lcom/swmansion/enriched/markdown/input/model/StyleType;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/styles/StrikethroughStyleHandler;->styleType:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 2
    .line 3
    return-object p0
.end method

.method public spanClasses()Ljava/util/List;
    .locals 0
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
    const-class p0, Lcom/swmansion/enriched/markdown/input/styles/MarkdownStrikethroughSpan;

    .line 2
    .line 3
    invoke-static {p0}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method
