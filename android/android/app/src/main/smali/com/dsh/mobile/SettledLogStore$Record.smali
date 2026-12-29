.class final Lcom/dsh/mobile/SettledLogStore$Record;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/SettledLogStore;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Record"
.end annotation


# instance fields
.field private final contiguous:J

.field private final dropped:Z

.field private final frames:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/dsh/mobile/SettledLogStore$Frame;",
            ">;"
        }
    .end annotation
.end field

.field private final watermark:J


# direct methods
.method public constructor <init>(Ljava/util/List;JJZ)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/SettledLogStore$Frame;",
            ">;JJZ)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/dsh/mobile/SettledLogStore$Record;->frames:Ljava/util/List;

    .line 8
    .line 9
    iput-wide p2, p0, Lcom/dsh/mobile/SettledLogStore$Record;->contiguous:J

    .line 10
    .line 11
    iput-wide p4, p0, Lcom/dsh/mobile/SettledLogStore$Record;->watermark:J

    .line 12
    .line 13
    iput-boolean p6, p0, Lcom/dsh/mobile/SettledLogStore$Record;->dropped:Z

    .line 14
    .line 15
    return-void
.end method

.method public static synthetic copy$default(Lcom/dsh/mobile/SettledLogStore$Record;Ljava/util/List;JJZILjava/lang/Object;)Lcom/dsh/mobile/SettledLogStore$Record;
    .locals 0

    .line 1
    and-int/lit8 p8, p7, 0x1

    .line 2
    .line 3
    if-eqz p8, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/dsh/mobile/SettledLogStore$Record;->frames:Ljava/util/List;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p8, p7, 0x2

    .line 8
    .line 9
    if-eqz p8, :cond_1

    .line 10
    .line 11
    iget-wide p2, p0, Lcom/dsh/mobile/SettledLogStore$Record;->contiguous:J

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p8, p7, 0x4

    .line 14
    .line 15
    if-eqz p8, :cond_2

    .line 16
    .line 17
    iget-wide p4, p0, Lcom/dsh/mobile/SettledLogStore$Record;->watermark:J

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p7, p7, 0x8

    .line 20
    .line 21
    if-eqz p7, :cond_3

    .line 22
    .line 23
    iget-boolean p6, p0, Lcom/dsh/mobile/SettledLogStore$Record;->dropped:Z

    .line 24
    .line 25
    :cond_3
    move p8, p6

    .line 26
    move-wide p6, p4

    .line 27
    move-wide p4, p2

    .line 28
    move-object p2, p0

    .line 29
    move-object p3, p1

    .line 30
    invoke-virtual/range {p2 .. p8}, Lcom/dsh/mobile/SettledLogStore$Record;->copy(Ljava/util/List;JJZ)Lcom/dsh/mobile/SettledLogStore$Record;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    return-object p0
.end method


# virtual methods
.method public final component1()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/SettledLogStore$Frame;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/SettledLogStore$Record;->frames:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/SettledLogStore$Record;->contiguous:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component3()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/SettledLogStore$Record;->watermark:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component4()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/SettledLogStore$Record;->dropped:Z

    .line 2
    .line 3
    return p0
.end method

.method public final copy(Ljava/util/List;JJZ)Lcom/dsh/mobile/SettledLogStore$Record;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/SettledLogStore$Frame;",
            ">;JJZ)",
            "Lcom/dsh/mobile/SettledLogStore$Record;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/dsh/mobile/SettledLogStore$Record;

    .line 5
    .line 6
    invoke-direct/range {p0 .. p6}, Lcom/dsh/mobile/SettledLogStore$Record;-><init>(Ljava/util/List;JJZ)V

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
    instance-of v1, p1, Lcom/dsh/mobile/SettledLogStore$Record;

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
    check-cast p1, Lcom/dsh/mobile/SettledLogStore$Record;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/dsh/mobile/SettledLogStore$Record;->frames:Ljava/util/List;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/dsh/mobile/SettledLogStore$Record;->frames:Ljava/util/List;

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
    iget-wide v3, p0, Lcom/dsh/mobile/SettledLogStore$Record;->contiguous:J

    .line 25
    .line 26
    iget-wide v5, p1, Lcom/dsh/mobile/SettledLogStore$Record;->contiguous:J

    .line 27
    .line 28
    cmp-long v1, v3, v5

    .line 29
    .line 30
    if-eqz v1, :cond_3

    .line 31
    .line 32
    return v2

    .line 33
    :cond_3
    iget-wide v3, p0, Lcom/dsh/mobile/SettledLogStore$Record;->watermark:J

    .line 34
    .line 35
    iget-wide v5, p1, Lcom/dsh/mobile/SettledLogStore$Record;->watermark:J

    .line 36
    .line 37
    cmp-long v1, v3, v5

    .line 38
    .line 39
    if-eqz v1, :cond_4

    .line 40
    .line 41
    return v2

    .line 42
    :cond_4
    iget-boolean p0, p0, Lcom/dsh/mobile/SettledLogStore$Record;->dropped:Z

    .line 43
    .line 44
    iget-boolean p1, p1, Lcom/dsh/mobile/SettledLogStore$Record;->dropped:Z

    .line 45
    .line 46
    if-eq p0, p1, :cond_5

    .line 47
    .line 48
    return v2

    .line 49
    :cond_5
    return v0
.end method

.method public final getContiguous()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/SettledLogStore$Record;->contiguous:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getDropped()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/SettledLogStore$Record;->dropped:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getFrames()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/SettledLogStore$Frame;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/SettledLogStore$Record;->frames:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getWatermark()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/SettledLogStore$Record;->watermark:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/SettledLogStore$Record;->frames:Ljava/util/List;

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
    iget-wide v2, p0, Lcom/dsh/mobile/SettledLogStore$Record;->contiguous:J

    .line 11
    .line 12
    invoke-static {v0, v1, v2, v3}, Lc70;->c(IIJ)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-wide v2, p0, Lcom/dsh/mobile/SettledLogStore$Record;->watermark:J

    .line 17
    .line 18
    invoke-static {v0, v1, v2, v3}, Lc70;->c(IIJ)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-boolean p0, p0, Lcom/dsh/mobile/SettledLogStore$Record;->dropped:Z

    .line 23
    .line 24
    invoke-static {p0}, Ljava/lang/Boolean;->hashCode(Z)I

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
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/SettledLogStore$Record;->frames:Ljava/util/List;

    .line 2
    .line 3
    iget-wide v1, p0, Lcom/dsh/mobile/SettledLogStore$Record;->contiguous:J

    .line 4
    .line 5
    iget-wide v3, p0, Lcom/dsh/mobile/SettledLogStore$Record;->watermark:J

    .line 6
    .line 7
    iget-boolean p0, p0, Lcom/dsh/mobile/SettledLogStore$Record;->dropped:Z

    .line 8
    .line 9
    new-instance v5, Ljava/lang/StringBuilder;

    .line 10
    .line 11
    const-string v6, "Record(frames="

    .line 12
    .line 13
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    const-string v0, ", contiguous="

    .line 20
    .line 21
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    invoke-virtual {v5, v1, v2}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    const-string v0, ", watermark="

    .line 28
    .line 29
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    invoke-virtual {v5, v3, v4}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    const-string v0, ", dropped="

    .line 36
    .line 37
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    invoke-virtual {v5, p0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string p0, ")"

    .line 44
    .line 45
    invoke-virtual {v5, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0
.end method
