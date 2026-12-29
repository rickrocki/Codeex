.class public final Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final backgroundColor:I

.field private final color:I

.field private final compiledRegex:Ltc2;

.field private final pattern:Ljava/lang/String;

.field private final underline:Z


# direct methods
.method public constructor <init>(Ljava/lang/String;IZI)V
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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->pattern:Ljava/lang/String;

    .line 8
    .line 9
    iput p2, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->color:I

    .line 10
    .line 11
    iput-boolean p3, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->underline:Z

    .line 12
    .line 13
    iput p4, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->backgroundColor:I

    .line 14
    .line 15
    :try_start_0
    new-instance p2, Ltc2;

    .line 16
    .line 17
    invoke-direct {p2, p1}, Ltc2;-><init>(Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 18
    .line 19
    .line 20
    goto :goto_0

    .line 21
    :catch_0
    const/4 p2, 0x0

    .line 22
    :goto_0
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->compiledRegex:Ltc2;

    .line 23
    .line 24
    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;Ljava/lang/String;IZIILjava/lang/Object;)Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;
    .locals 0

    .line 1
    and-int/lit8 p6, p5, 0x1

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->pattern:Ljava/lang/String;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p6, p5, 0x2

    .line 8
    .line 9
    if-eqz p6, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->color:I

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p6, p5, 0x4

    .line 14
    .line 15
    if-eqz p6, :cond_2

    .line 16
    .line 17
    iget-boolean p3, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->underline:Z

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p5, p5, 0x8

    .line 20
    .line 21
    if-eqz p5, :cond_3

    .line 22
    .line 23
    iget p4, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->backgroundColor:I

    .line 24
    .line 25
    :cond_3
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->copy(Ljava/lang/String;IZI)Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    return-object p0
.end method


# virtual methods
.method public final component1()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->pattern:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->color:I

    .line 2
    .line 3
    return p0
.end method

.method public final component3()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->underline:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component4()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->backgroundColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final copy(Ljava/lang/String;IZI)Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;

    .line 5
    .line 6
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;-><init>(Ljava/lang/String;IZI)V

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
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;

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
    check-cast p1, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->pattern:Ljava/lang/String;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->pattern:Ljava/lang/String;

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
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->color:I

    .line 25
    .line 26
    iget v3, p1, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->color:I

    .line 27
    .line 28
    if-eq v1, v3, :cond_3

    .line 29
    .line 30
    return v2

    .line 31
    :cond_3
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->underline:Z

    .line 32
    .line 33
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->underline:Z

    .line 34
    .line 35
    if-eq v1, v3, :cond_4

    .line 36
    .line 37
    return v2

    .line 38
    :cond_4
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->backgroundColor:I

    .line 39
    .line 40
    iget p1, p1, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->backgroundColor:I

    .line 41
    .line 42
    if-eq p0, p1, :cond_5

    .line 43
    .line 44
    return v2

    .line 45
    :cond_5
    return v0
.end method

.method public final getBackgroundColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->backgroundColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->color:I

    .line 2
    .line 3
    return p0
.end method

.method public final getCompiledRegex()Ltc2;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->compiledRegex:Ltc2;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPattern()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->pattern:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getUnderline()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->underline:Z

    .line 2
    .line 3
    return p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->pattern:Ljava/lang/String;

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
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->color:I

    .line 11
    .line 12
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->underline:Z

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->backgroundColor:I

    .line 23
    .line 24
    invoke-static {p0}, Ljava/lang/Integer;->hashCode(I)I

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
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->pattern:Ljava/lang/String;

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->color:I

    .line 4
    .line 5
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->underline:Z

    .line 6
    .line 7
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/model/InputLinkVariantStyle;->backgroundColor:I

    .line 8
    .line 9
    const-string v3, ", color="

    .line 10
    .line 11
    const-string v4, ", underline="

    .line 12
    .line 13
    const-string v5, "InputLinkVariantStyle(pattern="

    .line 14
    .line 15
    invoke-static {v5, v0, v3, v4, v1}, Les2;->n(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;I)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    const-string v1, ", backgroundColor="

    .line 23
    .line 24
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    const-string p0, ")"

    .line 31
    .line 32
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    return-object p0
.end method
