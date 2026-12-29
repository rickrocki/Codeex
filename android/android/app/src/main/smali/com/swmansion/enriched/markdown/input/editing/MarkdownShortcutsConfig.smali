.class public final Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final heading:Z

.field private final orderedList:Z

.field private final unorderedList:Z


# direct methods
.method public constructor <init>()V
    .locals 6

    .line 25
    const/4 v4, 0x7

    const/4 v5, 0x0

    const/4 v1, 0x0

    const/4 v2, 0x0

    const/4 v3, 0x0

    move-object v0, p0

    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;-><init>(ZZZILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(ZZZ)V
    .locals 0

    .line 21
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 22
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->heading:Z

    .line 23
    iput-boolean p2, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->unorderedList:Z

    .line 24
    iput-boolean p3, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->orderedList:Z

    return-void
.end method

.method public synthetic constructor <init>(ZZZILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 1

    .line 1
    and-int/lit8 p5, p4, 0x1

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-eqz p5, :cond_0

    .line 5
    .line 6
    move p1, v0

    .line 7
    :cond_0
    and-int/lit8 p5, p4, 0x2

    .line 8
    .line 9
    if-eqz p5, :cond_1

    .line 10
    .line 11
    move p2, v0

    .line 12
    :cond_1
    and-int/lit8 p4, p4, 0x4

    .line 13
    .line 14
    if-eqz p4, :cond_2

    .line 15
    .line 16
    move p3, v0

    .line 17
    :cond_2
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;-><init>(ZZZ)V

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;ZZZILjava/lang/Object;)Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;
    .locals 0

    .line 1
    and-int/lit8 p5, p4, 0x1

    .line 2
    .line 3
    if-eqz p5, :cond_0

    .line 4
    .line 5
    iget-boolean p1, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->heading:Z

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p5, p4, 0x2

    .line 8
    .line 9
    if-eqz p5, :cond_1

    .line 10
    .line 11
    iget-boolean p2, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->unorderedList:Z

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p4, p4, 0x4

    .line 14
    .line 15
    if-eqz p4, :cond_2

    .line 16
    .line 17
    iget-boolean p3, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->orderedList:Z

    .line 18
    .line 19
    :cond_2
    invoke-virtual {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->copy(ZZZ)Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0
.end method


# virtual methods
.method public final component1()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->heading:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component2()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->unorderedList:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component3()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->orderedList:Z

    .line 2
    .line 3
    return p0
.end method

.method public final copy(ZZZ)Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;
    .locals 0

    .line 1
    new-instance p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;

    .line 2
    .line 3
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;-><init>(ZZZ)V

    .line 4
    .line 5
    .line 6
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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;

    .line 12
    .line 13
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->heading:Z

    .line 14
    .line 15
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->heading:Z

    .line 16
    .line 17
    if-eq v1, v3, :cond_2

    .line 18
    .line 19
    return v2

    .line 20
    :cond_2
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->unorderedList:Z

    .line 21
    .line 22
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->unorderedList:Z

    .line 23
    .line 24
    if-eq v1, v3, :cond_3

    .line 25
    .line 26
    return v2

    .line 27
    :cond_3
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->orderedList:Z

    .line 28
    .line 29
    iget-boolean p1, p1, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->orderedList:Z

    .line 30
    .line 31
    if-eq p0, p1, :cond_4

    .line 32
    .line 33
    return v2

    .line 34
    :cond_4
    return v0
.end method

.method public final getHeading()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->heading:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getOrderedList()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->orderedList:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getUnorderedList()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->unorderedList:Z

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->heading:Z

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
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->unorderedList:Z

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->orderedList:Z

    .line 17
    .line 18
    invoke-static {p0}, Ljava/lang/Boolean;->hashCode(Z)I

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    add-int/2addr p0, v0

    .line 23
    return p0
.end method

.method public final isEnabled()Z
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->heading:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->unorderedList:Z

    .line 6
    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->orderedList:Z

    .line 10
    .line 11
    if-nez p0, :cond_0

    .line 12
    .line 13
    const/4 p0, 0x0

    .line 14
    return p0

    .line 15
    :cond_0
    const/4 p0, 0x1

    .line 16
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 4

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->heading:Z

    .line 2
    .line 3
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->unorderedList:Z

    .line 4
    .line 5
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->orderedList:Z

    .line 6
    .line 7
    new-instance v2, Ljava/lang/StringBuilder;

    .line 8
    .line 9
    const-string v3, "MarkdownShortcutsConfig(heading="

    .line 10
    .line 11
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    const-string v0, ", unorderedList="

    .line 18
    .line 19
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string v0, ", orderedList="

    .line 26
    .line 27
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    const-string p0, ")"

    .line 34
    .line 35
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0
.end method
