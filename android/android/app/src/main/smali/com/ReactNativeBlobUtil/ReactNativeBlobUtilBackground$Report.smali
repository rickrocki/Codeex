.class public final Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Report"
.end annotation


# instance fields
.field private final localUri:Ljava/lang/String;

.field private final reason:I

.field private final status:Ljava/lang/Integer;

.field private final total:J

.field private final written:J


# direct methods
.method public constructor <init>(Ljava/lang/Integer;ILjava/lang/String;JJ)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->status:Ljava/lang/Integer;

    .line 5
    .line 6
    iput p2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->reason:I

    .line 7
    .line 8
    iput-object p3, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->localUri:Ljava/lang/String;

    .line 9
    .line 10
    iput-wide p4, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->written:J

    .line 11
    .line 12
    iput-wide p6, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->total:J

    .line 13
    .line 14
    return-void
.end method

.method public static synthetic copy$default(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;Ljava/lang/Integer;ILjava/lang/String;JJILjava/lang/Object;)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;
    .locals 0

    .line 1
    and-int/lit8 p9, p8, 0x1

    .line 2
    .line 3
    if-eqz p9, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->status:Ljava/lang/Integer;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p9, p8, 0x2

    .line 8
    .line 9
    if-eqz p9, :cond_1

    .line 10
    .line 11
    iget p2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->reason:I

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p9, p8, 0x4

    .line 14
    .line 15
    if-eqz p9, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->localUri:Ljava/lang/String;

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p9, p8, 0x8

    .line 20
    .line 21
    if-eqz p9, :cond_3

    .line 22
    .line 23
    iget-wide p4, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->written:J

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p8, p8, 0x10

    .line 26
    .line 27
    if-eqz p8, :cond_4

    .line 28
    .line 29
    iget-wide p6, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->total:J

    .line 30
    .line 31
    :cond_4
    move-wide p8, p6

    .line 32
    move-wide p6, p4

    .line 33
    move p4, p2

    .line 34
    move-object p5, p3

    .line 35
    move-object p2, p0

    .line 36
    move-object p3, p1

    .line 37
    invoke-virtual/range {p2 .. p9}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->copy(Ljava/lang/Integer;ILjava/lang/String;JJ)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    return-object p0
.end method


# virtual methods
.method public final component1()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->status:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->reason:I

    .line 2
    .line 3
    return p0
.end method

.method public final component3()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->localUri:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->written:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component5()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->total:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final copy(Ljava/lang/Integer;ILjava/lang/String;JJ)Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;
    .locals 0

    .line 1
    new-instance p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;

    .line 2
    .line 3
    invoke-direct/range {p0 .. p7}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;-><init>(Ljava/lang/Integer;ILjava/lang/String;JJ)V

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
    instance-of v1, p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;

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
    check-cast p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->status:Ljava/lang/Integer;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->status:Ljava/lang/Integer;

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
    iget v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->reason:I

    .line 25
    .line 26
    iget v3, p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->reason:I

    .line 27
    .line 28
    if-eq v1, v3, :cond_3

    .line 29
    .line 30
    return v2

    .line 31
    :cond_3
    iget-object v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->localUri:Ljava/lang/String;

    .line 32
    .line 33
    iget-object v3, p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->localUri:Ljava/lang/String;

    .line 34
    .line 35
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    move-result v1

    .line 39
    if-nez v1, :cond_4

    .line 40
    .line 41
    return v2

    .line 42
    :cond_4
    iget-wide v3, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->written:J

    .line 43
    .line 44
    iget-wide v5, p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->written:J

    .line 45
    .line 46
    cmp-long v1, v3, v5

    .line 47
    .line 48
    if-eqz v1, :cond_5

    .line 49
    .line 50
    return v2

    .line 51
    :cond_5
    iget-wide v3, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->total:J

    .line 52
    .line 53
    iget-wide p0, p1, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->total:J

    .line 54
    .line 55
    cmp-long p0, v3, p0

    .line 56
    .line 57
    if-eqz p0, :cond_6

    .line 58
    .line 59
    return v2

    .line 60
    :cond_6
    return v0
.end method

.method public final getLocalUri()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->localUri:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getReason()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->reason:I

    .line 2
    .line 3
    return p0
.end method

.method public final getStatus()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->status:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTotal()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->total:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getWritten()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->written:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public hashCode()I
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->status:Ljava/lang/Integer;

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
    iget v3, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->reason:I

    .line 16
    .line 17
    invoke-static {v3, v0, v2}, Lo50;->d(III)I

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    iget-object v3, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->localUri:Ljava/lang/String;

    .line 22
    .line 23
    if-eqz v3, :cond_1

    .line 24
    .line 25
    invoke-virtual {v3}, Ljava/lang/String;->hashCode()I

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    :cond_1
    add-int/2addr v0, v1

    .line 30
    mul-int/2addr v0, v2

    .line 31
    iget-wide v3, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->written:J

    .line 32
    .line 33
    invoke-static {v0, v2, v3, v4}, Lc70;->c(IIJ)I

    .line 34
    .line 35
    .line 36
    move-result v0

    .line 37
    iget-wide v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->total:J

    .line 38
    .line 39
    invoke-static {v1, v2}, Ljava/lang/Long;->hashCode(J)I

    .line 40
    .line 41
    .line 42
    move-result p0

    .line 43
    add-int/2addr p0, v0

    .line 44
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 8

    .line 1
    iget-object v0, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->status:Ljava/lang/Integer;

    .line 2
    .line 3
    iget v1, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->reason:I

    .line 4
    .line 5
    iget-object v2, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->localUri:Ljava/lang/String;

    .line 6
    .line 7
    iget-wide v3, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->written:J

    .line 8
    .line 9
    iget-wide v5, p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Report;->total:J

    .line 10
    .line 11
    new-instance p0, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-string v7, "Report(status="

    .line 14
    .line 15
    invoke-direct {p0, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    const-string v0, ", reason="

    .line 22
    .line 23
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    invoke-virtual {p0, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    const-string v0, ", localUri="

    .line 30
    .line 31
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    invoke-virtual {p0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    const-string v0, ", written="

    .line 38
    .line 39
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    invoke-virtual {p0, v3, v4}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    const-string v0, ", total="

    .line 46
    .line 47
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    invoke-virtual {p0, v5, v6}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    const-string v0, ")"

    .line 54
    .line 55
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    return-object p0
.end method
