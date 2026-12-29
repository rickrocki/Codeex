.class public final Lcom/swmansion/enriched/markdown/input/styles/HeadingBlockHandler;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/input/styles/BlockHandler;


# instance fields
.field private final blockType:Lcom/swmansion/enriched/markdown/input/model/BlockType;


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/BlockType;->HEADING_1:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 5
    .line 6
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/styles/HeadingBlockHandler;->blockType:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 7
    .line 8
    return-void
.end method

.method private final headingLineHeightPx(Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;ILcom/facebook/react/views/text/TextAttributes;)Ljava/lang/Float;
    .locals 2

    .line 1
    invoke-virtual {p3}, Lcom/facebook/react/views/text/TextAttributes;->getFontSize()F

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    invoke-virtual {p3}, Lcom/facebook/react/views/text/TextAttributes;->getLineHeight()F

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    invoke-static {v0}, Ljava/lang/Float;->isNaN(F)Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-nez v1, :cond_1

    .line 14
    .line 15
    const/4 v1, 0x0

    .line 16
    cmpg-float v1, p0, v1

    .line 17
    .line 18
    if-lez v1, :cond_1

    .line 19
    .line 20
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->headingStyle(I)Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;

    .line 21
    .line 22
    .line 23
    move-result-object p1

    .line 24
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->getFontSizePx()Ljava/lang/Float;

    .line 25
    .line 26
    .line 27
    move-result-object p1

    .line 28
    if-eqz p1, :cond_0

    .line 29
    .line 30
    invoke-virtual {p1}, Ljava/lang/Number;->floatValue()F

    .line 31
    .line 32
    .line 33
    move-result p1

    .line 34
    invoke-virtual {p3}, Lcom/facebook/react/views/text/TextAttributes;->getEffectiveFontSize()I

    .line 35
    .line 36
    .line 37
    move-result p2

    .line 38
    int-to-float p2, p2

    .line 39
    div-float/2addr p1, p2

    .line 40
    mul-float/2addr p1, p0

    .line 41
    goto :goto_0

    .line 42
    :cond_0
    move p1, p0

    .line 43
    :goto_0
    new-instance p2, Lcom/facebook/react/views/text/TextAttributes;

    .line 44
    .line 45
    invoke-direct {p2}, Lcom/facebook/react/views/text/TextAttributes;-><init>()V

    .line 46
    .line 47
    .line 48
    invoke-virtual {p3}, Lcom/facebook/react/views/text/TextAttributes;->getAllowFontScaling()Z

    .line 49
    .line 50
    .line 51
    move-result p3

    .line 52
    invoke-virtual {p2, p3}, Lcom/facebook/react/views/text/TextAttributes;->setAllowFontScaling(Z)V

    .line 53
    .line 54
    .line 55
    invoke-virtual {p2, p1}, Lcom/facebook/react/views/text/TextAttributes;->setFontSize(F)V

    .line 56
    .line 57
    .line 58
    sub-float/2addr v0, p0

    .line 59
    add-float/2addr v0, p1

    .line 60
    invoke-virtual {p2, v0}, Lcom/facebook/react/views/text/TextAttributes;->setLineHeight(F)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {p2}, Lcom/facebook/react/views/text/TextAttributes;->getEffectiveLineHeight()F

    .line 64
    .line 65
    .line 66
    move-result p0

    .line 67
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 68
    .line 69
    .line 70
    move-result-object p0

    .line 71
    return-object p0

    .line 72
    :cond_1
    const/4 p0, 0x0

    .line 73
    return-object p0
.end method


# virtual methods
.method public createSpans(Lcom/swmansion/enriched/markdown/input/model/BlockRange;Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;Lcom/facebook/react/views/text/TextAttributes;)Ljava/util/List;
    .locals 2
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
    new-instance v0, Lcom/swmansion/enriched/markdown/input/spans/InputHeadingSpan;

    .line 11
    .line 12
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getLevel()I

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getLevel()I

    .line 17
    .line 18
    .line 19
    move-result p1

    .line 20
    invoke-direct {p0, p2, p1, p3}, Lcom/swmansion/enriched/markdown/input/styles/HeadingBlockHandler;->headingLineHeightPx(Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;ILcom/facebook/react/views/text/TextAttributes;)Ljava/lang/Float;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    invoke-direct {v0, v1, p2, p0}, Lcom/swmansion/enriched/markdown/input/spans/InputHeadingSpan;-><init>(ILcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;Ljava/lang/Float;)V

    .line 25
    .line 26
    .line 27
    invoke-static {v0}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    return-object p0
.end method

.method public getBlockType()Lcom/swmansion/enriched/markdown/input/model/BlockType;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/styles/HeadingBlockHandler;->blockType:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 2
    .line 3
    return-object p0
.end method

.method public bridge getContinuesOnNewline()Z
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

.method public markdownLinePrefix(Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Ljava/lang/String;
    .locals 1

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
    const/4 p1, 0x1

    .line 9
    const/4 v0, 0x6

    .line 10
    invoke-static {p0, p1, v0}, Lhw3;->c(III)I

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    const-string p1, "#"

    .line 15
    .line 16
    invoke-static {p0, p1}, Lzq2;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    const-string p1, " "

    .line 21
    .line 22
    invoke-static {p0, p1}, Lo50;->x(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    return-object p0
.end method

.method public spanClasses()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Ljava/lang/Class<",
            "*>;>;"
        }
    .end annotation

    .line 1
    const-class p0, Lcom/swmansion/enriched/markdown/input/spans/InputHeadingSpan;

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
