.class public final Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final copyAsMarkdown:Z

.field private final copyAsMarkdownLabel:Ljava/lang/String;

.field private final format:Z

.field private final formatLabel:Ljava/lang/String;


# direct methods
.method public constructor <init>()V
    .locals 7

    .line 33
    const/16 v5, 0xf

    const/4 v6, 0x0

    const/4 v1, 0x0

    const/4 v2, 0x0

    const/4 v3, 0x0

    const/4 v4, 0x0

    move-object v0, p0

    invoke-direct/range {v0 .. v6}, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;-><init>(ZLjava/lang/String;ZLjava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(ZLjava/lang/String;ZLjava/lang/String;)V
    .locals 0

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 28
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 29
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->format:Z

    .line 30
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->formatLabel:Ljava/lang/String;

    .line 31
    iput-boolean p3, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->copyAsMarkdown:Z

    .line 32
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->copyAsMarkdownLabel:Ljava/lang/String;

    return-void
.end method

.method public synthetic constructor <init>(ZLjava/lang/String;ZLjava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 2

    .line 1
    and-int/lit8 p6, p5, 0x1

    .line 2
    .line 3
    const/4 v0, 0x1

    .line 4
    if-eqz p6, :cond_0

    .line 5
    .line 6
    move p1, v0

    .line 7
    :cond_0
    and-int/lit8 p6, p5, 0x2

    .line 8
    .line 9
    const-string v1, ""

    .line 10
    .line 11
    if-eqz p6, :cond_1

    .line 12
    .line 13
    move-object p2, v1

    .line 14
    :cond_1
    and-int/lit8 p6, p5, 0x4

    .line 15
    .line 16
    if-eqz p6, :cond_2

    .line 17
    .line 18
    move p3, v0

    .line 19
    :cond_2
    and-int/lit8 p5, p5, 0x8

    .line 20
    .line 21
    if-eqz p5, :cond_3

    .line 22
    .line 23
    move-object p4, v1

    .line 24
    :cond_3
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;-><init>(ZLjava/lang/String;ZLjava/lang/String;)V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;ZLjava/lang/String;ZLjava/lang/String;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;
    .locals 0

    .line 1
    and-int/lit8 p6, p5, 0x1

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    iget-boolean p1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->format:Z

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p6, p5, 0x2

    .line 8
    .line 9
    if-eqz p6, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->formatLabel:Ljava/lang/String;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p6, p5, 0x4

    .line 14
    .line 15
    if-eqz p6, :cond_2

    .line 16
    .line 17
    iget-boolean p3, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->copyAsMarkdown:Z

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p5, p5, 0x8

    .line 20
    .line 21
    if-eqz p5, :cond_3

    .line 22
    .line 23
    iget-object p4, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->copyAsMarkdownLabel:Ljava/lang/String;

    .line 24
    .line 25
    :cond_3
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->copy(ZLjava/lang/String;ZLjava/lang/String;)Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    return-object p0
.end method


# virtual methods
.method public final component1()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->format:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component2()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->formatLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->copyAsMarkdown:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component4()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->copyAsMarkdownLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(ZLjava/lang/String;ZLjava/lang/String;)Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    new-instance p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;

    .line 8
    .line 9
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;-><init>(ZLjava/lang/String;ZLjava/lang/String;)V

    .line 10
    .line 11
    .line 12
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 4

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-nez v1, :cond_1

    .line 9
    .line 10
    return v2

    .line 11
    :cond_1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;

    .line 12
    .line 13
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->format:Z

    .line 14
    .line 15
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->format:Z

    .line 16
    .line 17
    if-eq v1, v3, :cond_2

    .line 18
    .line 19
    return v2

    .line 20
    :cond_2
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->formatLabel:Ljava/lang/String;

    .line 21
    .line 22
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->formatLabel:Ljava/lang/String;

    .line 23
    .line 24
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 25
    .line 26
    .line 27
    move-result v1

    .line 28
    if-nez v1, :cond_3

    .line 29
    .line 30
    return v2

    .line 31
    :cond_3
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->copyAsMarkdown:Z

    .line 32
    .line 33
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->copyAsMarkdown:Z

    .line 34
    .line 35
    if-eq v1, v3, :cond_4

    .line 36
    .line 37
    return v2

    .line 38
    :cond_4
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->copyAsMarkdownLabel:Ljava/lang/String;

    .line 39
    .line 40
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->copyAsMarkdownLabel:Ljava/lang/String;

    .line 41
    .line 42
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 43
    .line 44
    .line 45
    move-result p0

    .line 46
    if-nez p0, :cond_5

    .line 47
    .line 48
    return v2

    .line 49
    :cond_5
    return v0
.end method

.method public final getCopyAsMarkdown()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->copyAsMarkdown:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getCopyAsMarkdownLabel()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->copyAsMarkdownLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getFormat()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->format:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getFormatLabel()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->formatLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->format:Z

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Boolean;->hashCode(Z)I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/16 v1, 0x1f

    .line 8
    .line 9
    mul-int/2addr v0, v1

    .line 10
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->formatLabel:Ljava/lang/String;

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->copyAsMarkdown:Z

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->copyAsMarkdownLabel:Ljava/lang/String;

    .line 23
    .line 24
    invoke-virtual {p0}, Ljava/lang/String;->hashCode()I

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    add-int/2addr p0, v0

    .line 29
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 5

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->format:Z

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->formatLabel:Ljava/lang/String;

    .line 4
    .line 5
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->copyAsMarkdown:Z

    .line 6
    .line 7
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;->copyAsMarkdownLabel:Ljava/lang/String;

    .line 8
    .line 9
    new-instance v3, Ljava/lang/StringBuilder;

    .line 10
    .line 11
    const-string v4, "InputSelectionMenuConfig(format="

    .line 12
    .line 13
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    const-string v0, ", formatLabel="

    .line 20
    .line 21
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    const-string v0, ", copyAsMarkdown="

    .line 28
    .line 29
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    const-string v0, ", copyAsMarkdownLabel="

    .line 36
    .line 37
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string p0, ")"

    .line 44
    .line 45
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0
.end method
