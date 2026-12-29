.class public final Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final beginTimestamp:J

.field private final endTimestamp:J

.field private final id:I

.field private final screenshot:[B

.field private final threadId:I

.field private final vsyncIntervalNanos:J


# direct methods
.method public constructor <init>(IIJJ[BJ)V
    .locals 0

    .line 36
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 37
    iput p1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->id:I

    .line 38
    iput p2, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->threadId:I

    .line 39
    iput-wide p3, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->beginTimestamp:J

    .line 40
    iput-wide p5, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->endTimestamp:J

    .line 41
    iput-object p7, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->screenshot:[B

    .line 42
    iput-wide p8, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->vsyncIntervalNanos:J

    return-void
.end method

.method public synthetic constructor <init>(IIJJ[BJILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 11

    .line 1
    and-int/lit8 v0, p10, 0x10

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    move-object v8, v0

    .line 7
    goto :goto_0

    .line 8
    :cond_0
    move-object/from16 v8, p7

    .line 9
    .line 10
    :goto_0
    and-int/lit8 v0, p10, 0x20

    .line 11
    .line 12
    if-eqz v0, :cond_1

    .line 13
    .line 14
    const-wide/16 v0, 0x0

    .line 15
    .line 16
    move-wide v9, v0

    .line 17
    move v2, p1

    .line 18
    move v3, p2

    .line 19
    move-wide v4, p3

    .line 20
    move-wide/from16 v6, p5

    .line 21
    .line 22
    move-object v1, p0

    .line 23
    goto :goto_1

    .line 24
    :cond_1
    move-wide/from16 v9, p8

    .line 25
    .line 26
    move-object v1, p0

    .line 27
    move v2, p1

    .line 28
    move v3, p2

    .line 29
    move-wide v4, p3

    .line 30
    move-wide/from16 v6, p5

    .line 31
    .line 32
    :goto_1
    invoke-direct/range {v1 .. v10}, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;-><init>(IIJJ[BJ)V

    .line 33
    .line 34
    .line 35
    return-void
.end method

.method public static synthetic copy$default(Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;IIJJ[BJILjava/lang/Object;)Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;
    .locals 0

    .line 1
    and-int/lit8 p11, p10, 0x1

    .line 2
    .line 3
    if-eqz p11, :cond_0

    .line 4
    .line 5
    iget p1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->id:I

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p11, p10, 0x2

    .line 8
    .line 9
    if-eqz p11, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->threadId:I

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p11, p10, 0x4

    .line 14
    .line 15
    if-eqz p11, :cond_2

    .line 16
    .line 17
    iget-wide p3, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->beginTimestamp:J

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p11, p10, 0x8

    .line 20
    .line 21
    if-eqz p11, :cond_3

    .line 22
    .line 23
    iget-wide p5, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->endTimestamp:J

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p11, p10, 0x10

    .line 26
    .line 27
    if-eqz p11, :cond_4

    .line 28
    .line 29
    iget-object p7, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->screenshot:[B

    .line 30
    .line 31
    :cond_4
    and-int/lit8 p10, p10, 0x20

    .line 32
    .line 33
    if-eqz p10, :cond_5

    .line 34
    .line 35
    iget-wide p8, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->vsyncIntervalNanos:J

    .line 36
    .line 37
    :cond_5
    move-wide p10, p8

    .line 38
    move-object p9, p7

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
    invoke-virtual/range {p2 .. p11}, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->copy(IIJJ[BJ)Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;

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
    iget p0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->id:I

    .line 2
    .line 3
    return p0
.end method

.method public final component2()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->threadId:I

    .line 2
    .line 3
    return p0
.end method

.method public final component3()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->beginTimestamp:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component4()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->endTimestamp:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component5()[B
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->screenshot:[B

    .line 2
    .line 3
    return-object p0
.end method

.method public final component6()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->vsyncIntervalNanos:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final copy(IIJJ[BJ)Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;
    .locals 0

    .line 1
    new-instance p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;

    .line 2
    .line 3
    invoke-direct/range {p0 .. p9}, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;-><init>(IIJJ[BJ)V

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
    instance-of v1, p1, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;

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
    check-cast p1, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;

    .line 12
    .line 13
    iget v1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->id:I

    .line 14
    .line 15
    iget v3, p1, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->id:I

    .line 16
    .line 17
    if-eq v1, v3, :cond_2

    .line 18
    .line 19
    return v2

    .line 20
    :cond_2
    iget v1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->threadId:I

    .line 21
    .line 22
    iget v3, p1, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->threadId:I

    .line 23
    .line 24
    if-eq v1, v3, :cond_3

    .line 25
    .line 26
    return v2

    .line 27
    :cond_3
    iget-wide v3, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->beginTimestamp:J

    .line 28
    .line 29
    iget-wide v5, p1, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->beginTimestamp:J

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
    iget-wide v3, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->endTimestamp:J

    .line 37
    .line 38
    iget-wide v5, p1, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->endTimestamp:J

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
    iget-object v1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->screenshot:[B

    .line 46
    .line 47
    iget-object v3, p1, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->screenshot:[B

    .line 48
    .line 49
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 50
    .line 51
    .line 52
    move-result v1

    .line 53
    if-nez v1, :cond_6

    .line 54
    .line 55
    return v2

    .line 56
    :cond_6
    iget-wide v3, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->vsyncIntervalNanos:J

    .line 57
    .line 58
    iget-wide p0, p1, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->vsyncIntervalNanos:J

    .line 59
    .line 60
    cmp-long p0, v3, p0

    .line 61
    .line 62
    if-eqz p0, :cond_7

    .line 63
    .line 64
    return v2

    .line 65
    :cond_7
    return v0
.end method

.method public final getBeginTimestamp()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->beginTimestamp:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getEndTimestamp()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->endTimestamp:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getId()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->id:I

    .line 2
    .line 3
    return p0
.end method

.method public final getScreenshot()[B
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->screenshot:[B

    .line 2
    .line 3
    return-object p0
.end method

.method public final getThreadId()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->threadId:I

    .line 2
    .line 3
    return p0
.end method

.method public final getVsyncIntervalNanos()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->vsyncIntervalNanos:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget v0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->id:I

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
    iget v2, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->threadId:I

    .line 11
    .line 12
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-wide v2, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->beginTimestamp:J

    .line 17
    .line 18
    invoke-static {v0, v1, v2, v3}, Lc70;->c(IIJ)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-wide v2, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->endTimestamp:J

    .line 23
    .line 24
    invoke-static {v0, v1, v2, v3}, Lc70;->c(IIJ)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget-object v2, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->screenshot:[B

    .line 29
    .line 30
    if-nez v2, :cond_0

    .line 31
    .line 32
    const/4 v2, 0x0

    .line 33
    goto :goto_0

    .line 34
    :cond_0
    invoke-static {v2}, Ljava/util/Arrays;->hashCode([B)I

    .line 35
    .line 36
    .line 37
    move-result v2

    .line 38
    :goto_0
    add-int/2addr v0, v2

    .line 39
    mul-int/2addr v0, v1

    .line 40
    iget-wide v1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->vsyncIntervalNanos:J

    .line 41
    .line 42
    invoke-static {v1, v2}, Ljava/lang/Long;->hashCode(J)I

    .line 43
    .line 44
    .line 45
    move-result p0

    .line 46
    add-int/2addr p0, v0

    .line 47
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 11

    .line 1
    iget v0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->id:I

    .line 2
    .line 3
    iget v1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->threadId:I

    .line 4
    .line 5
    iget-wide v2, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->beginTimestamp:J

    .line 6
    .line 7
    iget-wide v4, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->endTimestamp:J

    .line 8
    .line 9
    iget-object v6, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->screenshot:[B

    .line 10
    .line 11
    invoke-static {v6}, Ljava/util/Arrays;->toString([B)Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object v6

    .line 15
    iget-wide v7, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingSequence;->vsyncIntervalNanos:J

    .line 16
    .line 17
    const-string p0, ", threadId="

    .line 18
    .line 19
    const-string v9, ", beginTimestamp="

    .line 20
    .line 21
    const-string v10, "FrameTimingSequence(id="

    .line 22
    .line 23
    invoke-static {v10, p0, v0, v1, v9}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    invoke-virtual {p0, v2, v3}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    const-string v0, ", endTimestamp="

    .line 31
    .line 32
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    invoke-virtual {p0, v4, v5}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    const-string v0, ", screenshot="

    .line 39
    .line 40
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    invoke-virtual {p0, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 44
    .line 45
    .line 46
    const-string v0, ", vsyncIntervalNanos="

    .line 47
    .line 48
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 49
    .line 50
    .line 51
    invoke-virtual {p0, v7, v8}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 52
    .line 53
    .line 54
    const-string v0, ")"

    .line 55
    .line 56
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 57
    .line 58
    .line 59
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 60
    .line 61
    .line 62
    move-result-object p0

    .line 63
    return-object p0
.end method
