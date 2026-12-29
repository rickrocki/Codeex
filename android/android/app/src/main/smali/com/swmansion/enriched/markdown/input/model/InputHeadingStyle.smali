.class public final Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final color:Ljava/lang/Integer;

.field private final fontSizePx:Ljava/lang/Float;

.field private final fontWeight:I


# direct methods
.method public constructor <init>(Ljava/lang/Float;ILjava/lang/Integer;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->fontSizePx:Ljava/lang/Float;

    .line 5
    .line 6
    iput p2, p0, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->fontWeight:I

    .line 7
    .line 8
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->color:Ljava/lang/Integer;

    .line 9
    .line 10
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;Ljava/lang/Float;ILjava/lang/Integer;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;
    .locals 0

    .line 1
    and-int/lit8 p5, p4, 0x1

    .line 2
    .line 3
    if-eqz p5, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->fontSizePx:Ljava/lang/Float;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p5, p4, 0x2

    .line 8
    .line 9
    if-eqz p5, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->fontWeight:I

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p4, p4, 0x4

    .line 14
    .line 15
    if-eqz p4, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->color:Ljava/lang/Integer;

    .line 18
    .line 19
    :cond_2
    invoke-virtual {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->copy(Ljava/lang/Float;ILjava/lang/Integer;)Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0
.end method


# virtual methods
.method public final component1()Ljava/lang/Float;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->fontSizePx:Ljava/lang/Float;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->fontWeight:I

    .line 2
    .line 3
    return p0
.end method

.method public final component3()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->color:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Ljava/lang/Float;ILjava/lang/Integer;)Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;
    .locals 0

    .line 1
    new-instance p0, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;

    .line 2
    .line 3
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;-><init>(Ljava/lang/Float;ILjava/lang/Integer;)V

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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->fontSizePx:Ljava/lang/Float;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->fontSizePx:Ljava/lang/Float;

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
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->fontWeight:I

    .line 25
    .line 26
    iget v3, p1, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->fontWeight:I

    .line 27
    .line 28
    if-eq v1, v3, :cond_3

    .line 29
    .line 30
    return v2

    .line 31
    :cond_3
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->color:Ljava/lang/Integer;

    .line 32
    .line 33
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->color:Ljava/lang/Integer;

    .line 34
    .line 35
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    move-result p0

    .line 39
    if-nez p0, :cond_4

    .line 40
    .line 41
    return v2

    .line 42
    :cond_4
    return v0
.end method

.method public final getColor()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->color:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getFontSizePx()Ljava/lang/Float;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->fontSizePx:Ljava/lang/Float;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getFontWeight()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->fontWeight:I

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->fontSizePx:Ljava/lang/Float;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    move v0, v1

    .line 7
    goto :goto_0

    .line 8
    :cond_0
    invoke-virtual {v0}, Ljava/lang/Object;->hashCode()I

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    :goto_0
    const/16 v2, 0x1f

    .line 13
    .line 14
    mul-int/2addr v0, v2

    .line 15
    iget v3, p0, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->fontWeight:I

    .line 16
    .line 17
    invoke-static {v3, v0, v2}, Lo50;->d(III)I

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->color:Ljava/lang/Integer;

    .line 22
    .line 23
    if-eqz p0, :cond_1

    .line 24
    .line 25
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    :cond_1
    add-int/2addr v0, v1

    .line 30
    return v0
.end method

.method public toString()Ljava/lang/String;
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->fontSizePx:Ljava/lang/Float;

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->fontWeight:I

    .line 4
    .line 5
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->color:Ljava/lang/Integer;

    .line 6
    .line 7
    new-instance v2, Ljava/lang/StringBuilder;

    .line 8
    .line 9
    const-string v3, "InputHeadingStyle(fontSizePx="

    .line 10
    .line 11
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    const-string v0, ", fontWeight="

    .line 18
    .line 19
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string v0, ", color="

    .line 26
    .line 27
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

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
