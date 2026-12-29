.class final Lcom/dsh/mobile/NetSchedulerModule$Limits;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/NetSchedulerModule;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Limits"
.end annotation


# instance fields
.field private final idleStrideMs:J

.field private final maxInFlight:I

.field private final maxPerHost:I

.field private final maxTransfers:I

.field private final stressStrideMs:J


# direct methods
.method public constructor <init>(IIJJI)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->maxInFlight:I

    .line 5
    .line 6
    iput p2, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->maxPerHost:I

    .line 7
    .line 8
    iput-wide p3, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->stressStrideMs:J

    .line 9
    .line 10
    iput-wide p5, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->idleStrideMs:J

    .line 11
    .line 12
    iput p7, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->maxTransfers:I

    .line 13
    .line 14
    return-void
.end method

.method public static synthetic copy$default(Lcom/dsh/mobile/NetSchedulerModule$Limits;IIJJIILjava/lang/Object;)Lcom/dsh/mobile/NetSchedulerModule$Limits;
    .locals 0

    .line 1
    and-int/lit8 p9, p8, 0x1

    .line 2
    .line 3
    if-eqz p9, :cond_0

    .line 4
    .line 5
    iget p1, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->maxInFlight:I

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p9, p8, 0x2

    .line 8
    .line 9
    if-eqz p9, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->maxPerHost:I

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p9, p8, 0x4

    .line 14
    .line 15
    if-eqz p9, :cond_2

    .line 16
    .line 17
    iget-wide p3, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->stressStrideMs:J

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p9, p8, 0x8

    .line 20
    .line 21
    if-eqz p9, :cond_3

    .line 22
    .line 23
    iget-wide p5, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->idleStrideMs:J

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p8, p8, 0x10

    .line 26
    .line 27
    if-eqz p8, :cond_4

    .line 28
    .line 29
    iget p7, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->maxTransfers:I

    .line 30
    .line 31
    :cond_4
    move p9, p7

    .line 32
    move-wide p7, p5

    .line 33
    move-wide p5, p3

    .line 34
    move p3, p1

    .line 35
    move p4, p2

    .line 36
    move-object p2, p0

    .line 37
    invoke-virtual/range {p2 .. p9}, Lcom/dsh/mobile/NetSchedulerModule$Limits;->copy(IIJJI)Lcom/dsh/mobile/NetSchedulerModule$Limits;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    return-object p0
.end method


# virtual methods
.method public final component1()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->maxInFlight:I

    .line 2
    .line 3
    return p0
.end method

.method public final component2()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->maxPerHost:I

    .line 2
    .line 3
    return p0
.end method

.method public final component3()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->stressStrideMs:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component4()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->idleStrideMs:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component5()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->maxTransfers:I

    .line 2
    .line 3
    return p0
.end method

.method public final copy(IIJJI)Lcom/dsh/mobile/NetSchedulerModule$Limits;
    .locals 0

    .line 1
    new-instance p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;

    .line 2
    .line 3
    invoke-direct/range {p0 .. p7}, Lcom/dsh/mobile/NetSchedulerModule$Limits;-><init>(IIJJI)V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 7

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/dsh/mobile/NetSchedulerModule$Limits;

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
    check-cast p1, Lcom/dsh/mobile/NetSchedulerModule$Limits;

    .line 12
    .line 13
    iget v1, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->maxInFlight:I

    .line 14
    .line 15
    iget v3, p1, Lcom/dsh/mobile/NetSchedulerModule$Limits;->maxInFlight:I

    .line 16
    .line 17
    if-eq v1, v3, :cond_2

    .line 18
    .line 19
    return v2

    .line 20
    :cond_2
    iget v1, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->maxPerHost:I

    .line 21
    .line 22
    iget v3, p1, Lcom/dsh/mobile/NetSchedulerModule$Limits;->maxPerHost:I

    .line 23
    .line 24
    if-eq v1, v3, :cond_3

    .line 25
    .line 26
    return v2

    .line 27
    :cond_3
    iget-wide v3, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->stressStrideMs:J

    .line 28
    .line 29
    iget-wide v5, p1, Lcom/dsh/mobile/NetSchedulerModule$Limits;->stressStrideMs:J

    .line 30
    .line 31
    cmp-long v1, v3, v5

    .line 32
    .line 33
    if-eqz v1, :cond_4

    .line 34
    .line 35
    return v2

    .line 36
    :cond_4
    iget-wide v3, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->idleStrideMs:J

    .line 37
    .line 38
    iget-wide v5, p1, Lcom/dsh/mobile/NetSchedulerModule$Limits;->idleStrideMs:J

    .line 39
    .line 40
    cmp-long v1, v3, v5

    .line 41
    .line 42
    if-eqz v1, :cond_5

    .line 43
    .line 44
    return v2

    .line 45
    :cond_5
    iget p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->maxTransfers:I

    .line 46
    .line 47
    iget p1, p1, Lcom/dsh/mobile/NetSchedulerModule$Limits;->maxTransfers:I

    .line 48
    .line 49
    if-eq p0, p1, :cond_6

    .line 50
    .line 51
    return v2

    .line 52
    :cond_6
    return v0
.end method

.method public final getIdleStrideMs()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->idleStrideMs:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getMaxInFlight()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->maxInFlight:I

    .line 2
    .line 3
    return p0
.end method

.method public final getMaxPerHost()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->maxPerHost:I

    .line 2
    .line 3
    return p0
.end method

.method public final getMaxTransfers()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->maxTransfers:I

    .line 2
    .line 3
    return p0
.end method

.method public final getStressStrideMs()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->stressStrideMs:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget v0, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->maxInFlight:I

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Integer;->hashCode(I)I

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
    iget v2, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->maxPerHost:I

    .line 11
    .line 12
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-wide v2, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->stressStrideMs:J

    .line 17
    .line 18
    invoke-static {v0, v1, v2, v3}, Lc70;->c(IIJ)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-wide v2, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->idleStrideMs:J

    .line 23
    .line 24
    invoke-static {v0, v1, v2, v3}, Lc70;->c(IIJ)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->maxTransfers:I

    .line 29
    .line 30
    invoke-static {p0}, Ljava/lang/Integer;->hashCode(I)I

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    add-int/2addr p0, v0

    .line 35
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 9

    .line 1
    iget v0, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->maxInFlight:I

    .line 2
    .line 3
    iget v1, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->maxPerHost:I

    .line 4
    .line 5
    iget-wide v2, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->stressStrideMs:J

    .line 6
    .line 7
    iget-wide v4, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->idleStrideMs:J

    .line 8
    .line 9
    iget p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Limits;->maxTransfers:I

    .line 10
    .line 11
    const-string v6, ", maxPerHost="

    .line 12
    .line 13
    const-string v7, ", stressStrideMs="

    .line 14
    .line 15
    const-string v8, "Limits(maxInFlight="

    .line 16
    .line 17
    invoke-static {v8, v6, v0, v1, v7}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    invoke-virtual {v0, v2, v3}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    const-string v1, ", idleStrideMs="

    .line 25
    .line 26
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    invoke-virtual {v0, v4, v5}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    const-string v1, ", maxTransfers="

    .line 33
    .line 34
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    const-string v1, ")"

    .line 38
    .line 39
    invoke-static {v0, p0, v1}, Les2;->l(Ljava/lang/StringBuilder;ILjava/lang/String;)Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    return-object p0
.end method
