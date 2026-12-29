.class public interface abstract Lcom/swmansion/enriched/markdown/input/styles/BlockHandler;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/styles/BlockHandler$DefaultImpls;
    }
.end annotation


# direct methods
.method public static synthetic access$getContinuesOnNewline$jd(Lcom/swmansion/enriched/markdown/input/styles/BlockHandler;)Z
    .locals 0

    .line 1
    invoke-super {p0}, Lcom/swmansion/enriched/markdown/input/styles/BlockHandler;->getContinuesOnNewline()Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method


# virtual methods
.method public abstract createSpans(Lcom/swmansion/enriched/markdown/input/model/BlockRange;Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;Lcom/facebook/react/views/text/TextAttributes;)Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/swmansion/enriched/markdown/input/model/BlockRange;",
            "Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;",
            "Lcom/facebook/react/views/text/TextAttributes;",
            ")",
            "Ljava/util/List<",
            "Ljava/lang/Object;",
            ">;"
        }
    .end annotation
.end method

.method public abstract getBlockType()Lcom/swmansion/enriched/markdown/input/model/BlockType;
.end method

.method public getContinuesOnNewline()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public abstract markdownLinePrefix(Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Ljava/lang/String;
.end method

.method public abstract spanClasses()Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Ljava/lang/Class<",
            "*>;>;"
        }
    .end annotation
.end method
