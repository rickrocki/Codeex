.class final Lcom/dsh/mobile/ProbeResult;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final attempted:Z

.field private final sample:Lcom/dsh/mobile/ProbeSample;


# direct methods
.method public constructor <init>(ZLcom/dsh/mobile/ProbeSample;)V
    .locals 0

    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-boolean p1, p0, Lcom/dsh/mobile/ProbeResult;->attempted:Z

    iput-object p2, p0, Lcom/dsh/mobile/ProbeResult;->sample:Lcom/dsh/mobile/ProbeSample;

    return-void
.end method

.method public synthetic constructor <init>(ZLcom/dsh/mobile/ProbeSample;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    and-int/lit8 p3, p3, 0x2

    .line 2
    .line 3
    if-eqz p3, :cond_0

    .line 4
    .line 5
    const/4 p2, 0x0

    .line 6
    :cond_0
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/ProbeResult;-><init>(ZLcom/dsh/mobile/ProbeSample;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public static synthetic copy$default(Lcom/dsh/mobile/ProbeResult;ZLcom/dsh/mobile/ProbeSample;ILjava/lang/Object;)Lcom/dsh/mobile/ProbeResult;
    .locals 0

    .line 1
    and-int/lit8 p4, p3, 0x1

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    iget-boolean p1, p0, Lcom/dsh/mobile/ProbeResult;->attempted:Z

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p3, p3, 0x2

    .line 8
    .line 9
    if-eqz p3, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/dsh/mobile/ProbeResult;->sample:Lcom/dsh/mobile/ProbeSample;

    .line 12
    .line 13
    :cond_1
    invoke-virtual {p0, p1, p2}, Lcom/dsh/mobile/ProbeResult;->copy(ZLcom/dsh/mobile/ProbeSample;)Lcom/dsh/mobile/ProbeResult;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method


# virtual methods
.method public final component1()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/ProbeResult;->attempted:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component2()Lcom/dsh/mobile/ProbeSample;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/ProbeResult;->sample:Lcom/dsh/mobile/ProbeSample;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(ZLcom/dsh/mobile/ProbeSample;)Lcom/dsh/mobile/ProbeResult;
    .locals 0

    .line 1
    new-instance p0, Lcom/dsh/mobile/ProbeResult;

    .line 2
    .line 3
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/ProbeResult;-><init>(ZLcom/dsh/mobile/ProbeSample;)V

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
    instance-of v1, p1, Lcom/dsh/mobile/ProbeResult;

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
    check-cast p1, Lcom/dsh/mobile/ProbeResult;

    .line 12
    .line 13
    iget-boolean v1, p0, Lcom/dsh/mobile/ProbeResult;->attempted:Z

    .line 14
    .line 15
    iget-boolean v3, p1, Lcom/dsh/mobile/ProbeResult;->attempted:Z

    .line 16
    .line 17
    if-eq v1, v3, :cond_2

    .line 18
    .line 19
    return v2

    .line 20
    :cond_2
    iget-object p0, p0, Lcom/dsh/mobile/ProbeResult;->sample:Lcom/dsh/mobile/ProbeSample;

    .line 21
    .line 22
    iget-object p1, p1, Lcom/dsh/mobile/ProbeResult;->sample:Lcom/dsh/mobile/ProbeSample;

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

.method public final getAttempted()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/ProbeResult;->attempted:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getSample()Lcom/dsh/mobile/ProbeSample;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/ProbeResult;->sample:Lcom/dsh/mobile/ProbeSample;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/ProbeResult;->attempted:Z

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Boolean;->hashCode(Z)I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    mul-int/lit8 v0, v0, 0x1f

    .line 8
    .line 9
    iget-object p0, p0, Lcom/dsh/mobile/ProbeResult;->sample:Lcom/dsh/mobile/ProbeSample;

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
    invoke-virtual {p0}, Lcom/dsh/mobile/ProbeSample;->hashCode()I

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
    iget-boolean v0, p0, Lcom/dsh/mobile/ProbeResult;->attempted:Z

    .line 2
    .line 3
    iget-object p0, p0, Lcom/dsh/mobile/ProbeResult;->sample:Lcom/dsh/mobile/ProbeSample;

    .line 4
    .line 5
    new-instance v1, Ljava/lang/StringBuilder;

    .line 6
    .line 7
    const-string v2, "ProbeResult(attempted="

    .line 8
    .line 9
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 13
    .line 14
    .line 15
    const-string v0, ", sample="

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
