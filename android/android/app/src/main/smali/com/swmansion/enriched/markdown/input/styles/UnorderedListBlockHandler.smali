.class public final Lcom/swmansion/enriched/markdown/input/styles/UnorderedListBlockHandler;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/input/styles/BlockHandler;


# instance fields
.field private final blockType:Lcom/swmansion/enriched/markdown/input/model/BlockType;

.field private final continuesOnNewline:Z

.field private final density:F


# direct methods
.method public constructor <init>(F)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/styles/UnorderedListBlockHandler;->density:F

    .line 5
    .line 6
    sget-object p1, Lcom/swmansion/enriched/markdown/input/model/BlockType;->UNORDERED_LIST_ITEM:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 7
    .line 8
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/styles/UnorderedListBlockHandler;->blockType:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 9
    .line 10
    const/4 p1, 0x1

    .line 11
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/input/styles/UnorderedListBlockHandler;->continuesOnNewline:Z

    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public createSpans(Lcom/swmansion/enriched/markdown/input/model/BlockRange;Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;Lcom/facebook/react/views/text/TextAttributes;)Ljava/util/List;
    .locals 1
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
    new-instance p3, Lcom/swmansion/enriched/markdown/input/spans/InputBulletSpan;

    .line 11
    .line 12
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getLevel()I

    .line 13
    .line 14
    .line 15
    move-result p1

    .line 16
    iget v0, p0, Lcom/swmansion/enriched/markdown/input/styles/UnorderedListBlockHandler;->density:F

    .line 17
    .line 18
    invoke-direct {p3, p1, v0}, Lcom/swmansion/enriched/markdown/input/spans/InputBulletSpan;-><init>(IF)V

    .line 19
    .line 20
    .line 21
    filled-new-array {p3}, [Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    invoke-static {p1}, Lq20;->i([Ljava/lang/Object;)Ljava/util/ArrayList;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->getListItemSpacing()F

    .line 30
    .line 31
    .line 32
    move-result p2

    .line 33
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/styles/UnorderedListBlockHandler;->density:F

    .line 34
    .line 35
    mul-float/2addr p2, p0

    .line 36
    float-to-int p0, p2

    .line 37
    if-lez p0, :cond_0

    .line 38
    .line 39
    new-instance p2, Lcom/swmansion/enriched/markdown/input/spans/InputListItemSpacingSpan;

    .line 40
    .line 41
    invoke-direct {p2, p0}, Lcom/swmansion/enriched/markdown/input/spans/InputListItemSpacingSpan;-><init>(I)V

    .line 42
    .line 43
    .line 44
    invoke-virtual {p1, p2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 45
    .line 46
    .line 47
    :cond_0
    return-object p1
.end method

.method public getBlockType()Lcom/swmansion/enriched/markdown/input/model/BlockType;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/styles/UnorderedListBlockHandler;->blockType:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 2
    .line 3
    return-object p0
.end method

.method public getContinuesOnNewline()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/styles/UnorderedListBlockHandler;->continuesOnNewline:Z

    .line 2
    .line 3
    return p0
.end method

.method public markdownLinePrefix(Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getLevel()I

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    if-gez p0, :cond_0

    .line 9
    .line 10
    const/4 p0, 0x0

    .line 11
    :cond_0
    const-string p1, "   "

    .line 12
    .line 13
    invoke-static {p0, p1}, Lzq2;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    const-string p1, "- "

    .line 18
    .line 19
    invoke-static {p0, p1}, Lo50;->x(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0
.end method

.method public spanClasses()Ljava/util/List;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Ljava/lang/Class<",
            "*>;>;"
        }
    .end annotation

    .line 1
    const-class p0, Lcom/swmansion/enriched/markdown/input/spans/InputBulletSpan;

    .line 2
    .line 3
    const-class v0, Lcom/swmansion/enriched/markdown/input/spans/InputListItemSpacingSpan;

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
