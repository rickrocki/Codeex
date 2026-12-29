.class public final Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final backgroundColor:Ljava/lang/Integer;

.field private final color:I


# direct methods
.method public constructor <init>(ILjava/lang/Integer;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;->color:I

    .line 5
    .line 6
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;->backgroundColor:Ljava/lang/Integer;

    .line 7
    .line 8
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;ILjava/lang/Integer;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;
    .locals 0

    .line 1
    and-int/lit8 p4, p3, 0x1

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    iget p1, p0, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;->color:I

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p3, p3, 0x2

    .line 8
    .line 9
    if-eqz p3, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;->backgroundColor:Ljava/lang/Integer;

    .line 12
    .line 13
    :cond_1
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;->copy(ILjava/lang/Integer;)Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method


# virtual methods
.method public final component1()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;->color:I

    .line 2
    .line 3
    return p0
.end method

.method public final component2()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;->backgroundColor:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(ILjava/lang/Integer;)Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;
    .locals 0

    .line 1
    new-instance p0, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;

    .line 2
    .line 3
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;-><init>(ILjava/lang/Integer;)V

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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;

    .line 12
    .line 13
    iget v1, p0, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;->color:I

    .line 14
    .line 15
    iget v3, p1, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;->color:I

    .line 16
    .line 17
    if-eq v1, v3, :cond_2

    .line 18
    .line 19
    return v2

    .line 20
    :cond_2
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;->backgroundColor:Ljava/lang/Integer;

    .line 21
    .line 22
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;->backgroundColor:Ljava/lang/Integer;

    .line 23
    .line 24
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    if-nez p0, :cond_3

    .line 29
    .line 30
    return v2

    .line 31
    :cond_3
    return v0
.end method

.method public final getBackgroundColor()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;->backgroundColor:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;->color:I

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 1

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;->color:I

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Integer;->hashCode(I)I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    mul-int/lit8 v0, v0, 0x1f

    .line 8
    .line 9
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;->backgroundColor:Ljava/lang/Integer;

    .line 10
    .line 11
    if-nez p0, :cond_0

    .line 12
    .line 13
    const/4 p0, 0x0

    .line 14
    goto :goto_0

    .line 15
    :cond_0
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    :goto_0
    add-int/2addr v0, p0

    .line 20
    return v0
.end method

.method public toString()Ljava/lang/String;
    .locals 3

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;->color:I

    .line 2
    .line 3
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/styles/AdmonitionColors;->backgroundColor:Ljava/lang/Integer;

    .line 4
    .line 5
    new-instance v1, Ljava/lang/StringBuilder;

    .line 6
    .line 7
    const-string v2, "AdmonitionColors(color="

    .line 8
    .line 9
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 13
    .line 14
    .line 15
    const-string v0, ", backgroundColor="

    .line 16
    .line 17
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    const-string p0, ")"

    .line 24
    .line 25
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    return-object p0
.end method
