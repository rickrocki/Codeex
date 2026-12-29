.class public interface abstract Lcom/swmansion/enriched/markdown/input/styles/StyleHandler;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# virtual methods
.method public abstract createSpans(Lcom/swmansion/enriched/markdown/input/model/FormattingRange;Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;)Ljava/util/List;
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
.end method

.method public abstract getMergingConfig()Lcom/swmansion/enriched/markdown/input/styles/StyleMergingConfig;
.end method

.method public abstract getStyleType()Lcom/swmansion/enriched/markdown/input/model/StyleType;
.end method

.method public abstract spanClasses()Ljava/util/List;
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
.end method
