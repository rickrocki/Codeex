.class final Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "FrameData"
.end annotation


# instance fields
.field private final beginTimestamp:J

.field private final bitmap:Landroid/graphics/Bitmap;

.field private final endTimestamp:J

.field private final frameId:I

.field private final threadId:I

.field private final vsyncIntervalNanos:J


# direct methods
.method public constructor <init>(Landroid/graphics/Bitmap;IIJJJ)V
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
    iput-object p1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->bitmap:Landroid/graphics/Bitmap;

    .line 8
    .line 9
    iput p2, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->frameId:I

    .line 10
    .line 11
    iput p3, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->threadId:I

    .line 12
    .line 13
    iput-wide p4, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->beginTimestamp:J

    .line 14
    .line 15
    iput-wide p6, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->endTimestamp:J

    .line 16
    .line 17
    iput-wide p8, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->vsyncIntervalNanos:J

    .line 18
    .line 19
    return-void
.end method

.method public static synthetic copy$default(Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;Landroid/graphics/Bitmap;IIJJJILjava/lang/Object;)Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;
    .locals 0

    .line 1
    and-int/lit8 p11, p10, 0x1

    .line 2
    .line 3
    if-eqz p11, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->bitmap:Landroid/graphics/Bitmap;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p11, p10, 0x2

    .line 8
    .line 9
    if-eqz p11, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->frameId:I

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p11, p10, 0x4

    .line 14
    .line 15
    if-eqz p11, :cond_2

    .line 16
    .line 17
    iget p3, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->threadId:I

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p11, p10, 0x8

    .line 20
    .line 21
    if-eqz p11, :cond_3

    .line 22
    .line 23
    iget-wide p4, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->beginTimestamp:J

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p11, p10, 0x10

    .line 26
    .line 27
    if-eqz p11, :cond_4

    .line 28
    .line 29
    iget-wide p6, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->endTimestamp:J

    .line 30
    .line 31
    :cond_4
    and-int/lit8 p10, p10, 0x20

    .line 32
    .line 33
    if-eqz p10, :cond_5

    .line 34
    .line 35
    iget-wide p8, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->vsyncIntervalNanos:J

    .line 36
    .line 37
    :cond_5
    move-wide p10, p8

    .line 38
    move-wide p8, p6

    .line 39
    move-wide p6, p4

    .line 40
    move p4, p2

    .line 41
    move p5, p3

    .line 42
    move-object p2, p0

    .line 43
    move-object p3, p1

    .line 44
    invoke-virtual/range {p2 .. p11}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->copy(Landroid/graphics/Bitmap;IIJJJ)Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;

    .line 45
    .line 46
    .line 47
    move-result-object p0

    .line 48
    return-object p0
.end method


# virtual methods
.method public final component1()Landroid/graphics/Bitmap;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->bitmap:Landroid/graphics/Bitmap;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->frameId:I

    .line 2
    .line 3
    return p0
.end method

.method public final component3()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->threadId:I

    .line 2
    .line 3
    return p0
.end method

.method public final component4()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->beginTimestamp:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component5()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->endTimestamp:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component6()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->vsyncIntervalNanos:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final copy(Landroid/graphics/Bitmap;IIJJJ)Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;

    .line 5
    .line 6
    invoke-direct/range {p0 .. p9}, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;-><init>(Landroid/graphics/Bitmap;IIJJJ)V

    .line 7
    .line 8
    .line 9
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
    instance-of v1, p1, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;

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
    check-cast p1, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->bitmap:Landroid/graphics/Bitmap;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->bitmap:Landroid/graphics/Bitmap;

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
    iget v1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->frameId:I

    .line 25
    .line 26
    iget v3, p1, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->frameId:I

    .line 27
    .line 28
    if-eq v1, v3, :cond_3

    .line 29
    .line 30
    return v2

    .line 31
    :cond_3
    iget v1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->threadId:I

    .line 32
    .line 33
    iget v3, p1, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->threadId:I

    .line 34
    .line 35
    if-eq v1, v3, :cond_4

    .line 36
    .line 37
    return v2

    .line 38
    :cond_4
    iget-wide v3, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->beginTimestamp:J

    .line 39
    .line 40
    iget-wide v5, p1, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->beginTimestamp:J

    .line 41
    .line 42
    cmp-long v1, v3, v5

    .line 43
    .line 44
    if-eqz v1, :cond_5

    .line 45
    .line 46
    return v2

    .line 47
    :cond_5
    iget-wide v3, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->endTimestamp:J

    .line 48
    .line 49
    iget-wide v5, p1, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->endTimestamp:J

    .line 50
    .line 51
    cmp-long v1, v3, v5

    .line 52
    .line 53
    if-eqz v1, :cond_6

    .line 54
    .line 55
    return v2

    .line 56
    :cond_6
    iget-wide v3, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->vsyncIntervalNanos:J

    .line 57
    .line 58
    iget-wide p0, p1, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->vsyncIntervalNanos:J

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
    iget-wide v0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->beginTimestamp:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getBitmap()Landroid/graphics/Bitmap;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->bitmap:Landroid/graphics/Bitmap;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEndTimestamp()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->endTimestamp:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getFrameId()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->frameId:I

    .line 2
    .line 3
    return p0
.end method

.method public final getThreadId()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->threadId:I

    .line 2
    .line 3
    return p0
.end method

.method public final getVsyncIntervalNanos()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->vsyncIntervalNanos:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->bitmap:Landroid/graphics/Bitmap;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->hashCode()I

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
    iget v2, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->frameId:I

    .line 11
    .line 12
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget v2, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->threadId:I

    .line 17
    .line 18
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-wide v2, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->beginTimestamp:J

    .line 23
    .line 24
    invoke-static {v0, v1, v2, v3}, Lc70;->c(IIJ)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget-wide v2, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->endTimestamp:J

    .line 29
    .line 30
    invoke-static {v0, v1, v2, v3}, Lc70;->c(IIJ)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget-wide v1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->vsyncIntervalNanos:J

    .line 35
    .line 36
    invoke-static {v1, v2}, Ljava/lang/Long;->hashCode(J)I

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
    iget-object v0, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->bitmap:Landroid/graphics/Bitmap;

    .line 2
    .line 3
    iget v1, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->frameId:I

    .line 4
    .line 5
    iget v2, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->threadId:I

    .line 6
    .line 7
    iget-wide v3, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->beginTimestamp:J

    .line 8
    .line 9
    iget-wide v5, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->endTimestamp:J

    .line 10
    .line 11
    iget-wide v7, p0, Lcom/facebook/react/devsupport/inspector/FrameTimingsObserver$FrameData;->vsyncIntervalNanos:J

    .line 12
    .line 13
    new-instance p0, Ljava/lang/StringBuilder;

    .line 14
    .line 15
    const-string v9, "FrameData(bitmap="

    .line 16
    .line 17
    invoke-direct {p0, v9}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    const-string v0, ", frameId="

    .line 24
    .line 25
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    invoke-virtual {p0, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    const-string v0, ", threadId="

    .line 32
    .line 33
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    invoke-virtual {p0, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    const-string v0, ", beginTimestamp="

    .line 40
    .line 41
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 42
    .line 43
    .line 44
    invoke-virtual {p0, v3, v4}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    const-string v0, ", endTimestamp="

    .line 48
    .line 49
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 50
    .line 51
    .line 52
    invoke-virtual {p0, v5, v6}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 53
    .line 54
    .line 55
    const-string v0, ", vsyncIntervalNanos="

    .line 56
    .line 57
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 58
    .line 59
    .line 60
    invoke-virtual {p0, v7, v8}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 61
    .line 62
    .line 63
    const-string v0, ")"

    .line 64
    .line 65
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 66
    .line 67
    .line 68
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 69
    .line 70
    .line 71
    move-result-object p0

    .line 72
    return-object p0
.end method
