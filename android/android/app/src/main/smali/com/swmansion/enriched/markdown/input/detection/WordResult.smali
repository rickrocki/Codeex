.class public final Lcom/swmansion/enriched/markdown/input/detection/WordResult;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final end:I

.field private final start:I

.field private final word:Ljava/lang/String;


# direct methods
.method public constructor <init>(Ljava/lang/String;II)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->word:Ljava/lang/String;

    .line 8
    .line 9
    iput p2, p0, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->start:I

    .line 10
    .line 11
    iput p3, p0, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->end:I

    .line 12
    .line 13
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/input/detection/WordResult;Ljava/lang/String;IIILjava/lang/Object;)Lcom/swmansion/enriched/markdown/input/detection/WordResult;
    .locals 0

    .line 1
    and-int/lit8 p5, p4, 0x1

    .line 2
    .line 3
    if-eqz p5, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->word:Ljava/lang/String;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p5, p4, 0x2

    .line 8
    .line 9
    if-eqz p5, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->start:I

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p4, p4, 0x4

    .line 14
    .line 15
    if-eqz p4, :cond_2

    .line 16
    .line 17
    iget p3, p0, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->end:I

    .line 18
    .line 19
    :cond_2
    invoke-virtual {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->copy(Ljava/lang/String;II)Lcom/swmansion/enriched/markdown/input/detection/WordResult;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0
.end method


# virtual methods
.method public final component1()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->word:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->start:I

    .line 2
    .line 3
    return p0
.end method

.method public final component3()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->end:I

    .line 2
    .line 3
    return p0
.end method

.method public final copy(Ljava/lang/String;II)Lcom/swmansion/enriched/markdown/input/detection/WordResult;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/swmansion/enriched/markdown/input/detection/WordResult;

    .line 5
    .line 6
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/input/detection/WordResult;-><init>(Ljava/lang/String;II)V

    .line 7
    .line 8
    .line 9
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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/input/detection/WordResult;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/input/detection/WordResult;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->word:Ljava/lang/String;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->word:Ljava/lang/String;

    .line 16
    .line 17
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-nez v1, :cond_2

    .line 22
    .line 23
    return v2

    .line 24
    :cond_2
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->start:I

    .line 25
    .line 26
    iget v3, p1, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->start:I

    .line 27
    .line 28
    if-eq v1, v3, :cond_3

    .line 29
    .line 30
    return v2

    .line 31
    :cond_3
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->end:I

    .line 32
    .line 33
    iget p1, p1, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->end:I

    .line 34
    .line 35
    if-eq p0, p1, :cond_4

    .line 36
    .line 37
    return v2

    .line 38
    :cond_4
    return v0
.end method

.method public final getEnd()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->end:I

    .line 2
    .line 3
    return p0
.end method

.method public final getStart()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->start:I

    .line 2
    .line 3
    return p0
.end method

.method public final getWord()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->word:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->word:Ljava/lang/String;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/String;->hashCode()I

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
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->start:I

    .line 11
    .line 12
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->end:I

    .line 17
    .line 18
    invoke-static {p0}, Ljava/lang/Integer;->hashCode(I)I

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    add-int/2addr p0, v0

    .line 23
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->word:Ljava/lang/String;

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->start:I

    .line 4
    .line 5
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->end:I

    .line 6
    .line 7
    const-string v2, ", start="

    .line 8
    .line 9
    const-string v3, ", end="

    .line 10
    .line 11
    const-string v4, "WordResult(word="

    .line 12
    .line 13
    invoke-static {v4, v0, v2, v3, v1}, Les2;->n(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;I)Ljava/lang/StringBuilder;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    const-string v1, ")"

    .line 18
    .line 19
    invoke-static {v0, p0, v1}, Les2;->l(Ljava/lang/StringBuilder;ILjava/lang/String;)Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0
.end method
