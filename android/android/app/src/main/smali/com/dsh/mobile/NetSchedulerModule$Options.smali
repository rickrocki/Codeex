.class final Lcom/dsh/mobile/NetSchedulerModule$Options;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/NetSchedulerModule;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Options"
.end annotation


# instance fields
.field private final idleStrideMs:J

.field private final maxInFlight:I

.field private final maxPerHost:I

.field private final maxStreams:I

.field private final maxTransfers:I

.field private final stressStrideMs:J


# direct methods
.method public constructor <init>()V
    .locals 11

    .line 46
    const/16 v9, 0x3f

    const/4 v10, 0x0

    const/4 v1, 0x0

    const/4 v2, 0x0

    const-wide/16 v3, 0x0

    const-wide/16 v5, 0x0

    const/4 v7, 0x0

    const/4 v8, 0x0

    move-object v0, p0

    invoke-direct/range {v0 .. v10}, Lcom/dsh/mobile/NetSchedulerModule$Options;-><init>(IIJJIIILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(IIJJII)V
    .locals 0

    .line 39
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 40
    iput p1, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxInFlight:I

    .line 41
    iput p2, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxPerHost:I

    .line 42
    iput-wide p3, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->stressStrideMs:J

    .line 43
    iput-wide p5, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->idleStrideMs:J

    .line 44
    iput p7, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxTransfers:I

    .line 45
    iput p8, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxStreams:I

    return-void
.end method

.method public synthetic constructor <init>(IIJJIIILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 1

    .line 1
    and-int/lit8 p10, p9, 0x1

    .line 2
    .line 3
    const/16 v0, 0x18

    .line 4
    .line 5
    if-eqz p10, :cond_0

    .line 6
    .line 7
    move p1, v0

    .line 8
    :cond_0
    and-int/lit8 p10, p9, 0x2

    .line 9
    .line 10
    if-eqz p10, :cond_1

    .line 11
    .line 12
    move p2, v0

    .line 13
    :cond_1
    and-int/lit8 p10, p9, 0x4

    .line 14
    .line 15
    if-eqz p10, :cond_2

    .line 16
    .line 17
    const-wide/16 p3, 0x12c

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p10, p9, 0x8

    .line 20
    .line 21
    if-eqz p10, :cond_3

    .line 22
    .line 23
    const-wide/16 p5, 0x4b0

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p10, p9, 0x10

    .line 26
    .line 27
    if-eqz p10, :cond_4

    .line 28
    .line 29
    const/4 p7, 0x4

    .line 30
    :cond_4
    and-int/lit8 p9, p9, 0x20

    .line 31
    .line 32
    if-eqz p9, :cond_5

    .line 33
    .line 34
    const/4 p8, 0x0

    .line 35
    :cond_5
    invoke-direct/range {p0 .. p8}, Lcom/dsh/mobile/NetSchedulerModule$Options;-><init>(IIJJII)V

    .line 36
    .line 37
    .line 38
    return-void
.end method

.method public static synthetic copy$default(Lcom/dsh/mobile/NetSchedulerModule$Options;IIJJIIILjava/lang/Object;)Lcom/dsh/mobile/NetSchedulerModule$Options;
    .locals 0

    .line 1
    and-int/lit8 p10, p9, 0x1

    .line 2
    .line 3
    if-eqz p10, :cond_0

    .line 4
    .line 5
    iget p1, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxInFlight:I

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p10, p9, 0x2

    .line 8
    .line 9
    if-eqz p10, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxPerHost:I

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p10, p9, 0x4

    .line 14
    .line 15
    if-eqz p10, :cond_2

    .line 16
    .line 17
    iget-wide p3, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->stressStrideMs:J

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p10, p9, 0x8

    .line 20
    .line 21
    if-eqz p10, :cond_3

    .line 22
    .line 23
    iget-wide p5, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->idleStrideMs:J

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p10, p9, 0x10

    .line 26
    .line 27
    if-eqz p10, :cond_4

    .line 28
    .line 29
    iget p7, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxTransfers:I

    .line 30
    .line 31
    :cond_4
    and-int/lit8 p9, p9, 0x20

    .line 32
    .line 33
    if-eqz p9, :cond_5

    .line 34
    .line 35
    iget p8, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxStreams:I

    .line 36
    .line 37
    :cond_5
    move p9, p7

    .line 38
    move p10, p8

    .line 39
    move-wide p7, p5

    .line 40
    move-wide p5, p3

    .line 41
    move p3, p1

    .line 42
    move p4, p2

    .line 43
    move-object p2, p0

    .line 44
    invoke-virtual/range {p2 .. p10}, Lcom/dsh/mobile/NetSchedulerModule$Options;->copy(IIJJII)Lcom/dsh/mobile/NetSchedulerModule$Options;

    .line 45
    .line 46
    .line 47
    move-result-object p0

    .line 48
    return-object p0
.end method


# virtual methods
.method public final component1()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxInFlight:I

    .line 2
    .line 3
    return p0
.end method

.method public final component2()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxPerHost:I

    .line 2
    .line 3
    return p0
.end method

.method public final component3()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->stressStrideMs:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component4()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->idleStrideMs:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component5()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxTransfers:I

    .line 2
    .line 3
    return p0
.end method

.method public final component6()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxStreams:I

    .line 2
    .line 3
    return p0
.end method

.method public final copy(IIJJII)Lcom/dsh/mobile/NetSchedulerModule$Options;
    .locals 0

    .line 1
    new-instance p0, Lcom/dsh/mobile/NetSchedulerModule$Options;

    .line 2
    .line 3
    invoke-direct/range {p0 .. p8}, Lcom/dsh/mobile/NetSchedulerModule$Options;-><init>(IIJJII)V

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
    instance-of v1, p1, Lcom/dsh/mobile/NetSchedulerModule$Options;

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
    check-cast p1, Lcom/dsh/mobile/NetSchedulerModule$Options;

    .line 12
    .line 13
    iget v1, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxInFlight:I

    .line 14
    .line 15
    iget v3, p1, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxInFlight:I

    .line 16
    .line 17
    if-eq v1, v3, :cond_2

    .line 18
    .line 19
    return v2

    .line 20
    :cond_2
    iget v1, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxPerHost:I

    .line 21
    .line 22
    iget v3, p1, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxPerHost:I

    .line 23
    .line 24
    if-eq v1, v3, :cond_3

    .line 25
    .line 26
    return v2

    .line 27
    :cond_3
    iget-wide v3, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->stressStrideMs:J

    .line 28
    .line 29
    iget-wide v5, p1, Lcom/dsh/mobile/NetSchedulerModule$Options;->stressStrideMs:J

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
    iget-wide v3, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->idleStrideMs:J

    .line 37
    .line 38
    iget-wide v5, p1, Lcom/dsh/mobile/NetSchedulerModule$Options;->idleStrideMs:J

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
    iget v1, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxTransfers:I

    .line 46
    .line 47
    iget v3, p1, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxTransfers:I

    .line 48
    .line 49
    if-eq v1, v3, :cond_6

    .line 50
    .line 51
    return v2

    .line 52
    :cond_6
    iget p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxStreams:I

    .line 53
    .line 54
    iget p1, p1, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxStreams:I

    .line 55
    .line 56
    if-eq p0, p1, :cond_7

    .line 57
    .line 58
    return v2

    .line 59
    :cond_7
    return v0
.end method

.method public final getIdleStrideMs()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->idleStrideMs:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getMaxInFlight()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxInFlight:I

    .line 2
    .line 3
    return p0
.end method

.method public final getMaxPerHost()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxPerHost:I

    .line 2
    .line 3
    return p0
.end method

.method public final getMaxStreams()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxStreams:I

    .line 2
    .line 3
    return p0
.end method

.method public final getMaxTransfers()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxTransfers:I

    .line 2
    .line 3
    return p0
.end method

.method public final getStressStrideMs()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->stressStrideMs:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget v0, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxInFlight:I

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
    iget v2, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxPerHost:I

    .line 11
    .line 12
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-wide v2, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->stressStrideMs:J

    .line 17
    .line 18
    invoke-static {v0, v1, v2, v3}, Lc70;->c(IIJ)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-wide v2, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->idleStrideMs:J

    .line 23
    .line 24
    invoke-static {v0, v1, v2, v3}, Lc70;->c(IIJ)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget v2, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxTransfers:I

    .line 29
    .line 30
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxStreams:I

    .line 35
    .line 36
    invoke-static {p0}, Ljava/lang/Integer;->hashCode(I)I

    .line 37
    .line 38
    .line 39
    move-result p0

    .line 40
    add-int/2addr p0, v0

    .line 41
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 10

    .line 1
    iget v0, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxInFlight:I

    .line 2
    .line 3
    iget v1, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxPerHost:I

    .line 4
    .line 5
    iget-wide v2, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->stressStrideMs:J

    .line 6
    .line 7
    iget-wide v4, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->idleStrideMs:J

    .line 8
    .line 9
    iget v6, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxTransfers:I

    .line 10
    .line 11
    iget p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Options;->maxStreams:I

    .line 12
    .line 13
    const-string v7, ", maxPerHost="

    .line 14
    .line 15
    const-string v8, ", stressStrideMs="

    .line 16
    .line 17
    const-string v9, "Options(maxInFlight="

    .line 18
    .line 19
    invoke-static {v9, v7, v0, v1, v8}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    invoke-virtual {v0, v2, v3}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    const-string v1, ", idleStrideMs="

    .line 27
    .line 28
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    invoke-virtual {v0, v4, v5}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    const-string v1, ", maxTransfers="

    .line 35
    .line 36
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    invoke-virtual {v0, v6}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    const-string v1, ", maxStreams="

    .line 43
    .line 44
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    const-string p0, ")"

    .line 51
    .line 52
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 53
    .line 54
    .line 55
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object p0

    .line 59
    return-object p0
.end method
