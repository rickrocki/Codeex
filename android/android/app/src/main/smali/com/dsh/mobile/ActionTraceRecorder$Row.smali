.class final Lcom/dsh/mobile/ActionTraceRecorder$Row;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/ActionTraceRecorder;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Row"
.end annotation


# instance fields
.field private final a:D

.field private final at:D

.field private final b:D

.field private final detail:Ljava/lang/String;

.field private final ms:D

.field private final tag:Ljava/lang/String;


# direct methods
.method public constructor <init>(DLjava/lang/String;DDDLjava/lang/String;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-wide p1, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->at:D

    .line 11
    .line 12
    iput-object p3, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->tag:Ljava/lang/String;

    .line 13
    .line 14
    iput-wide p4, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->a:D

    .line 15
    .line 16
    iput-wide p6, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->b:D

    .line 17
    .line 18
    iput-wide p8, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->ms:D

    .line 19
    .line 20
    iput-object p10, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->detail:Ljava/lang/String;

    .line 21
    .line 22
    return-void
.end method

.method public static synthetic copy$default(Lcom/dsh/mobile/ActionTraceRecorder$Row;DLjava/lang/String;DDDLjava/lang/String;ILjava/lang/Object;)Lcom/dsh/mobile/ActionTraceRecorder$Row;
    .locals 11

    .line 1
    and-int/lit8 v0, p11, 0x1

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-wide p1, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->at:D

    .line 6
    .line 7
    :cond_0
    move-wide v1, p1

    .line 8
    and-int/lit8 p1, p11, 0x2

    .line 9
    .line 10
    if-eqz p1, :cond_1

    .line 11
    .line 12
    iget-object p3, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->tag:Ljava/lang/String;

    .line 13
    .line 14
    :cond_1
    move-object v3, p3

    .line 15
    and-int/lit8 p1, p11, 0x4

    .line 16
    .line 17
    if-eqz p1, :cond_2

    .line 18
    .line 19
    iget-wide p1, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->a:D

    .line 20
    .line 21
    move-wide v4, p1

    .line 22
    goto :goto_0

    .line 23
    :cond_2
    move-wide v4, p4

    .line 24
    :goto_0
    and-int/lit8 p1, p11, 0x8

    .line 25
    .line 26
    if-eqz p1, :cond_3

    .line 27
    .line 28
    iget-wide p1, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->b:D

    .line 29
    .line 30
    move-wide v6, p1

    .line 31
    goto :goto_1

    .line 32
    :cond_3
    move-wide/from16 v6, p6

    .line 33
    .line 34
    :goto_1
    and-int/lit8 p1, p11, 0x10

    .line 35
    .line 36
    if-eqz p1, :cond_4

    .line 37
    .line 38
    iget-wide p1, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->ms:D

    .line 39
    .line 40
    move-wide v8, p1

    .line 41
    goto :goto_2

    .line 42
    :cond_4
    move-wide/from16 v8, p8

    .line 43
    .line 44
    :goto_2
    and-int/lit8 p1, p11, 0x20

    .line 45
    .line 46
    if-eqz p1, :cond_5

    .line 47
    .line 48
    iget-object p1, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->detail:Ljava/lang/String;

    .line 49
    .line 50
    move-object v10, p1

    .line 51
    :goto_3
    move-object v0, p0

    .line 52
    goto :goto_4

    .line 53
    :cond_5
    move-object/from16 v10, p10

    .line 54
    .line 55
    goto :goto_3

    .line 56
    :goto_4
    invoke-virtual/range {v0 .. v10}, Lcom/dsh/mobile/ActionTraceRecorder$Row;->copy(DLjava/lang/String;DDDLjava/lang/String;)Lcom/dsh/mobile/ActionTraceRecorder$Row;

    .line 57
    .line 58
    .line 59
    move-result-object p0

    .line 60
    return-object p0
.end method


# virtual methods
.method public final component1()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->at:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component2()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->tag:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->a:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component4()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->b:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component5()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->ms:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component6()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->detail:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(DLjava/lang/String;DDDLjava/lang/String;)Lcom/dsh/mobile/ActionTraceRecorder$Row;
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    new-instance p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;

    .line 8
    .line 9
    invoke-direct/range {p0 .. p10}, Lcom/dsh/mobile/ActionTraceRecorder$Row;-><init>(DLjava/lang/String;DDDLjava/lang/String;)V

    .line 10
    .line 11
    .line 12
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
    instance-of v1, p1, Lcom/dsh/mobile/ActionTraceRecorder$Row;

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
    check-cast p1, Lcom/dsh/mobile/ActionTraceRecorder$Row;

    .line 12
    .line 13
    iget-wide v3, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->at:D

    .line 14
    .line 15
    iget-wide v5, p1, Lcom/dsh/mobile/ActionTraceRecorder$Row;->at:D

    .line 16
    .line 17
    invoke-static {v3, v4, v5, v6}, Ljava/lang/Double;->compare(DD)I

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-eqz v1, :cond_2

    .line 22
    .line 23
    return v2

    .line 24
    :cond_2
    iget-object v1, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->tag:Ljava/lang/String;

    .line 25
    .line 26
    iget-object v3, p1, Lcom/dsh/mobile/ActionTraceRecorder$Row;->tag:Ljava/lang/String;

    .line 27
    .line 28
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    if-nez v1, :cond_3

    .line 33
    .line 34
    return v2

    .line 35
    :cond_3
    iget-wide v3, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->a:D

    .line 36
    .line 37
    iget-wide v5, p1, Lcom/dsh/mobile/ActionTraceRecorder$Row;->a:D

    .line 38
    .line 39
    invoke-static {v3, v4, v5, v6}, Ljava/lang/Double;->compare(DD)I

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    if-eqz v1, :cond_4

    .line 44
    .line 45
    return v2

    .line 46
    :cond_4
    iget-wide v3, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->b:D

    .line 47
    .line 48
    iget-wide v5, p1, Lcom/dsh/mobile/ActionTraceRecorder$Row;->b:D

    .line 49
    .line 50
    invoke-static {v3, v4, v5, v6}, Ljava/lang/Double;->compare(DD)I

    .line 51
    .line 52
    .line 53
    move-result v1

    .line 54
    if-eqz v1, :cond_5

    .line 55
    .line 56
    return v2

    .line 57
    :cond_5
    iget-wide v3, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->ms:D

    .line 58
    .line 59
    iget-wide v5, p1, Lcom/dsh/mobile/ActionTraceRecorder$Row;->ms:D

    .line 60
    .line 61
    invoke-static {v3, v4, v5, v6}, Ljava/lang/Double;->compare(DD)I

    .line 62
    .line 63
    .line 64
    move-result v1

    .line 65
    if-eqz v1, :cond_6

    .line 66
    .line 67
    return v2

    .line 68
    :cond_6
    iget-object p0, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->detail:Ljava/lang/String;

    .line 69
    .line 70
    iget-object p1, p1, Lcom/dsh/mobile/ActionTraceRecorder$Row;->detail:Ljava/lang/String;

    .line 71
    .line 72
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 73
    .line 74
    .line 75
    move-result p0

    .line 76
    if-nez p0, :cond_7

    .line 77
    .line 78
    return v2

    .line 79
    :cond_7
    return v0
.end method

.method public final getA()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->a:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getAt()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->at:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getB()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->b:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getDetail()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->detail:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMs()D
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->ms:D

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getTag()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->tag:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->at:D

    .line 2
    .line 3
    invoke-static {v0, v1}, Ljava/lang/Double;->hashCode(D)I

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
    iget-object v2, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->tag:Ljava/lang/String;

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-wide v2, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->a:D

    .line 17
    .line 18
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-wide v2, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->b:D

    .line 23
    .line 24
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget-wide v2, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->ms:D

    .line 29
    .line 30
    invoke-static {v0, v1, v2, v3}, Lc70;->b(IID)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget-object p0, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->detail:Ljava/lang/String;

    .line 35
    .line 36
    invoke-virtual {p0}, Ljava/lang/String;->hashCode()I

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
    .locals 11

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->at:D

    .line 2
    .line 3
    iget-object v2, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->tag:Ljava/lang/String;

    .line 4
    .line 5
    iget-wide v3, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->a:D

    .line 6
    .line 7
    iget-wide v5, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->b:D

    .line 8
    .line 9
    iget-wide v7, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->ms:D

    .line 10
    .line 11
    iget-object p0, p0, Lcom/dsh/mobile/ActionTraceRecorder$Row;->detail:Ljava/lang/String;

    .line 12
    .line 13
    new-instance v9, Ljava/lang/StringBuilder;

    .line 14
    .line 15
    const-string v10, "Row(at="

    .line 16
    .line 17
    invoke-direct {v9, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {v9, v0, v1}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    const-string v0, ", tag="

    .line 24
    .line 25
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    invoke-virtual {v9, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    const-string v0, ", a="

    .line 32
    .line 33
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    invoke-virtual {v9, v3, v4}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    const-string v0, ", b="

    .line 40
    .line 41
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 42
    .line 43
    .line 44
    invoke-virtual {v9, v5, v6}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    const-string v0, ", ms="

    .line 48
    .line 49
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 50
    .line 51
    .line 52
    invoke-virtual {v9, v7, v8}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 53
    .line 54
    .line 55
    const-string v0, ", detail="

    .line 56
    .line 57
    invoke-virtual {v9, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 58
    .line 59
    .line 60
    const-string v0, ")"

    .line 61
    .line 62
    invoke-static {v9, p0, v0}, Lc70;->n(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 63
    .line 64
    .line 65
    move-result-object p0

    .line 66
    return-object p0
.end method
