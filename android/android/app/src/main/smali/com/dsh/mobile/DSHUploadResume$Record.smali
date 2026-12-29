.class public final Lcom/dsh/mobile/DSHUploadResume$Record;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/DSHUploadResume;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Record"
.end annotation


# instance fields
.field private final at:J

.field private final byteAck:Z

.field private final chunkSize:I

.field private final completedBytes:J

.field private final completedName:Ljava/lang/String;

.field private final completedPath:Ljava/lang/String;

.field private final pendingBytes:I

.field private final pipeline:I

.field private final received:I

.field private final sentBytes:J

.field private final total:J

.field private final uploadId:Ljava/lang/String;

.field private final windowBytes:J

.field private final wire:Ljava/lang/String;


# direct methods
.method public constructor <init>(Ljava/lang/String;IJJJLjava/lang/String;IIJLjava/lang/String;Ljava/lang/String;JIZ)V
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    iput-object p1, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->uploadId:Ljava/lang/String;

    .line 5
    iput p2, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->received:I

    .line 6
    iput-wide p3, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->sentBytes:J

    .line 7
    iput-wide p5, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->total:J

    .line 8
    iput-wide p7, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->at:J

    .line 9
    iput-object p9, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->wire:Ljava/lang/String;

    .line 10
    iput p10, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->chunkSize:I

    .line 11
    iput p11, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->pipeline:I

    .line 12
    iput-wide p12, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->windowBytes:J

    .line 13
    iput-object p14, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->completedPath:Ljava/lang/String;

    .line 14
    iput-object p15, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->completedName:Ljava/lang/String;

    move-wide/from16 p1, p16

    .line 15
    iput-wide p1, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->completedBytes:J

    move/from16 p1, p18

    .line 16
    iput p1, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->pendingBytes:I

    move/from16 p1, p19

    .line 17
    iput-boolean p1, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->byteAck:Z

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/String;IJJJLjava/lang/String;IIJLjava/lang/String;Ljava/lang/String;JIZILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 22

    move/from16 v0, p20

    and-int/lit8 v1, v0, 0x20

    if-eqz v1, :cond_0

    .line 1
    const-string v1, "json"

    move-object v11, v1

    goto :goto_0

    :cond_0
    move-object/from16 v11, p9

    :goto_0
    and-int/lit8 v1, v0, 0x40

    const/4 v2, 0x0

    if-eqz v1, :cond_1

    move v12, v2

    goto :goto_1

    :cond_1
    move/from16 v12, p10

    :goto_1
    and-int/lit16 v1, v0, 0x80

    if-eqz v1, :cond_2

    move v13, v2

    goto :goto_2

    :cond_2
    move/from16 v13, p11

    :goto_2
    and-int/lit16 v1, v0, 0x100

    const-wide/16 v3, 0x0

    if-eqz v1, :cond_3

    move-wide v14, v3

    goto :goto_3

    :cond_3
    move-wide/from16 v14, p12

    :goto_3
    and-int/lit16 v1, v0, 0x200

    const/4 v5, 0x0

    if-eqz v1, :cond_4

    move-object/from16 v16, v5

    goto :goto_4

    :cond_4
    move-object/from16 v16, p14

    :goto_4
    and-int/lit16 v1, v0, 0x400

    if-eqz v1, :cond_5

    move-object/from16 v17, v5

    goto :goto_5

    :cond_5
    move-object/from16 v17, p15

    :goto_5
    and-int/lit16 v1, v0, 0x800

    if-eqz v1, :cond_6

    move-wide/from16 v18, v3

    goto :goto_6

    :cond_6
    move-wide/from16 v18, p16

    :goto_6
    and-int/lit16 v1, v0, 0x1000

    if-eqz v1, :cond_7

    move/from16 v20, v2

    goto :goto_7

    :cond_7
    move/from16 v20, p18

    :goto_7
    and-int/lit16 v0, v0, 0x2000

    if-eqz v0, :cond_8

    move/from16 v21, v2

    move-object/from16 v3, p1

    move/from16 v4, p2

    move-wide/from16 v5, p3

    move-wide/from16 v7, p5

    move-wide/from16 v9, p7

    move-object/from16 v2, p0

    goto :goto_8

    :cond_8
    move/from16 v21, p19

    move-object/from16 v2, p0

    move-object/from16 v3, p1

    move/from16 v4, p2

    move-wide/from16 v5, p3

    move-wide/from16 v7, p5

    move-wide/from16 v9, p7

    .line 2
    :goto_8
    invoke-direct/range {v2 .. v21}, Lcom/dsh/mobile/DSHUploadResume$Record;-><init>(Ljava/lang/String;IJJJLjava/lang/String;IIJLjava/lang/String;Ljava/lang/String;JIZ)V

    return-void
.end method

.method public static synthetic copy$default(Lcom/dsh/mobile/DSHUploadResume$Record;Ljava/lang/String;IJJJLjava/lang/String;IIJLjava/lang/String;Ljava/lang/String;JIZILjava/lang/Object;)Lcom/dsh/mobile/DSHUploadResume$Record;
    .locals 16

    .line 1
    move-object/from16 v0, p0

    move/from16 v1, p20

    and-int/lit8 v2, v1, 0x1

    if-eqz v2, :cond_0

    iget-object v2, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->uploadId:Ljava/lang/String;

    goto :goto_0

    :cond_0
    move-object/from16 v2, p1

    :goto_0
    and-int/lit8 v3, v1, 0x2

    if-eqz v3, :cond_1

    iget v3, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->received:I

    goto :goto_1

    :cond_1
    move/from16 v3, p2

    :goto_1
    and-int/lit8 v4, v1, 0x4

    if-eqz v4, :cond_2

    iget-wide v4, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->sentBytes:J

    goto :goto_2

    :cond_2
    move-wide/from16 v4, p3

    :goto_2
    and-int/lit8 v6, v1, 0x8

    if-eqz v6, :cond_3

    iget-wide v6, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->total:J

    goto :goto_3

    :cond_3
    move-wide/from16 v6, p5

    :goto_3
    and-int/lit8 v8, v1, 0x10

    if-eqz v8, :cond_4

    iget-wide v8, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->at:J

    goto :goto_4

    :cond_4
    move-wide/from16 v8, p7

    :goto_4
    and-int/lit8 v10, v1, 0x20

    if-eqz v10, :cond_5

    iget-object v10, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->wire:Ljava/lang/String;

    goto :goto_5

    :cond_5
    move-object/from16 v10, p9

    :goto_5
    and-int/lit8 v11, v1, 0x40

    if-eqz v11, :cond_6

    iget v11, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->chunkSize:I

    goto :goto_6

    :cond_6
    move/from16 v11, p10

    :goto_6
    and-int/lit16 v12, v1, 0x80

    if-eqz v12, :cond_7

    iget v12, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->pipeline:I

    goto :goto_7

    :cond_7
    move/from16 v12, p11

    :goto_7
    and-int/lit16 v13, v1, 0x100

    if-eqz v13, :cond_8

    iget-wide v13, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->windowBytes:J

    goto :goto_8

    :cond_8
    move-wide/from16 v13, p12

    :goto_8
    and-int/lit16 v15, v1, 0x200

    if-eqz v15, :cond_9

    iget-object v15, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->completedPath:Ljava/lang/String;

    goto :goto_9

    :cond_9
    move-object/from16 v15, p14

    :goto_9
    move-object/from16 p1, v2

    and-int/lit16 v2, v1, 0x400

    if-eqz v2, :cond_a

    iget-object v2, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->completedName:Ljava/lang/String;

    goto :goto_a

    :cond_a
    move-object/from16 v2, p15

    :goto_a
    move-object/from16 p2, v2

    and-int/lit16 v2, v1, 0x800

    move/from16 p21, v3

    if-eqz v2, :cond_b

    iget-wide v2, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->completedBytes:J

    goto :goto_b

    :cond_b
    move-wide/from16 v2, p16

    :goto_b
    move-wide/from16 p3, v2

    and-int/lit16 v2, v1, 0x1000

    if-eqz v2, :cond_c

    iget v2, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->pendingBytes:I

    goto :goto_c

    :cond_c
    move/from16 v2, p18

    :goto_c
    and-int/lit16 v1, v1, 0x2000

    if-eqz v1, :cond_d

    iget-boolean v1, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->byteAck:Z

    move/from16 p20, v1

    :goto_d
    move-object/from16 p16, p2

    move-wide/from16 p17, p3

    move/from16 p3, p21

    move/from16 p19, v2

    move-wide/from16 p4, v4

    move-wide/from16 p6, v6

    move-wide/from16 p8, v8

    move-object/from16 p10, v10

    move/from16 p11, v11

    move/from16 p12, v12

    move-wide/from16 p13, v13

    move-object/from16 p15, v15

    move-object/from16 p2, p1

    move-object/from16 p1, v0

    goto :goto_e

    :cond_d
    move/from16 p20, p19

    goto :goto_d

    :goto_e
    invoke-virtual/range {p1 .. p20}, Lcom/dsh/mobile/DSHUploadResume$Record;->copy(Ljava/lang/String;IJJJLjava/lang/String;IIJLjava/lang/String;Ljava/lang/String;JIZ)Lcom/dsh/mobile/DSHUploadResume$Record;

    move-result-object v0

    return-object v0
.end method


# virtual methods
.method public final component1()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->uploadId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component10()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->completedPath:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component11()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->completedName:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component12()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->completedBytes:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component13()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->pendingBytes:I

    .line 2
    .line 3
    return p0
.end method

.method public final component14()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->byteAck:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component2()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->received:I

    .line 2
    .line 3
    return p0
.end method

.method public final component3()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->sentBytes:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component4()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->total:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component5()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->at:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component6()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->wire:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component7()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->chunkSize:I

    .line 2
    .line 3
    return p0
.end method

.method public final component8()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->pipeline:I

    .line 2
    .line 3
    return p0
.end method

.method public final component9()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->windowBytes:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final copy(Ljava/lang/String;IJJJLjava/lang/String;IIJLjava/lang/String;Ljava/lang/String;JIZ)Lcom/dsh/mobile/DSHUploadResume$Record;
    .locals 20

    .line 1
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual/range {p9 .. p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    new-instance v0, Lcom/dsh/mobile/DSHUploadResume$Record;

    .line 8
    .line 9
    move-object/from16 v1, p1

    .line 10
    .line 11
    move/from16 v2, p2

    .line 12
    .line 13
    move-wide/from16 v3, p3

    .line 14
    .line 15
    move-wide/from16 v5, p5

    .line 16
    .line 17
    move-wide/from16 v7, p7

    .line 18
    .line 19
    move-object/from16 v9, p9

    .line 20
    .line 21
    move/from16 v10, p10

    .line 22
    .line 23
    move/from16 v11, p11

    .line 24
    .line 25
    move-wide/from16 v12, p12

    .line 26
    .line 27
    move-object/from16 v14, p14

    .line 28
    .line 29
    move-object/from16 v15, p15

    .line 30
    .line 31
    move-wide/from16 v16, p16

    .line 32
    .line 33
    move/from16 v18, p18

    .line 34
    .line 35
    move/from16 v19, p19

    .line 36
    .line 37
    invoke-direct/range {v0 .. v19}, Lcom/dsh/mobile/DSHUploadResume$Record;-><init>(Ljava/lang/String;IJJJLjava/lang/String;IIJLjava/lang/String;Ljava/lang/String;JIZ)V

    .line 38
    .line 39
    .line 40
    return-object v0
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
    instance-of v1, p1, Lcom/dsh/mobile/DSHUploadResume$Record;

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
    check-cast p1, Lcom/dsh/mobile/DSHUploadResume$Record;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->uploadId:Ljava/lang/String;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/dsh/mobile/DSHUploadResume$Record;->uploadId:Ljava/lang/String;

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
    iget v1, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->received:I

    .line 25
    .line 26
    iget v3, p1, Lcom/dsh/mobile/DSHUploadResume$Record;->received:I

    .line 27
    .line 28
    if-eq v1, v3, :cond_3

    .line 29
    .line 30
    return v2

    .line 31
    :cond_3
    iget-wide v3, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->sentBytes:J

    .line 32
    .line 33
    iget-wide v5, p1, Lcom/dsh/mobile/DSHUploadResume$Record;->sentBytes:J

    .line 34
    .line 35
    cmp-long v1, v3, v5

    .line 36
    .line 37
    if-eqz v1, :cond_4

    .line 38
    .line 39
    return v2

    .line 40
    :cond_4
    iget-wide v3, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->total:J

    .line 41
    .line 42
    iget-wide v5, p1, Lcom/dsh/mobile/DSHUploadResume$Record;->total:J

    .line 43
    .line 44
    cmp-long v1, v3, v5

    .line 45
    .line 46
    if-eqz v1, :cond_5

    .line 47
    .line 48
    return v2

    .line 49
    :cond_5
    iget-wide v3, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->at:J

    .line 50
    .line 51
    iget-wide v5, p1, Lcom/dsh/mobile/DSHUploadResume$Record;->at:J

    .line 52
    .line 53
    cmp-long v1, v3, v5

    .line 54
    .line 55
    if-eqz v1, :cond_6

    .line 56
    .line 57
    return v2

    .line 58
    :cond_6
    iget-object v1, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->wire:Ljava/lang/String;

    .line 59
    .line 60
    iget-object v3, p1, Lcom/dsh/mobile/DSHUploadResume$Record;->wire:Ljava/lang/String;

    .line 61
    .line 62
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 63
    .line 64
    .line 65
    move-result v1

    .line 66
    if-nez v1, :cond_7

    .line 67
    .line 68
    return v2

    .line 69
    :cond_7
    iget v1, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->chunkSize:I

    .line 70
    .line 71
    iget v3, p1, Lcom/dsh/mobile/DSHUploadResume$Record;->chunkSize:I

    .line 72
    .line 73
    if-eq v1, v3, :cond_8

    .line 74
    .line 75
    return v2

    .line 76
    :cond_8
    iget v1, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->pipeline:I

    .line 77
    .line 78
    iget v3, p1, Lcom/dsh/mobile/DSHUploadResume$Record;->pipeline:I

    .line 79
    .line 80
    if-eq v1, v3, :cond_9

    .line 81
    .line 82
    return v2

    .line 83
    :cond_9
    iget-wide v3, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->windowBytes:J

    .line 84
    .line 85
    iget-wide v5, p1, Lcom/dsh/mobile/DSHUploadResume$Record;->windowBytes:J

    .line 86
    .line 87
    cmp-long v1, v3, v5

    .line 88
    .line 89
    if-eqz v1, :cond_a

    .line 90
    .line 91
    return v2

    .line 92
    :cond_a
    iget-object v1, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->completedPath:Ljava/lang/String;

    .line 93
    .line 94
    iget-object v3, p1, Lcom/dsh/mobile/DSHUploadResume$Record;->completedPath:Ljava/lang/String;

    .line 95
    .line 96
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 97
    .line 98
    .line 99
    move-result v1

    .line 100
    if-nez v1, :cond_b

    .line 101
    .line 102
    return v2

    .line 103
    :cond_b
    iget-object v1, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->completedName:Ljava/lang/String;

    .line 104
    .line 105
    iget-object v3, p1, Lcom/dsh/mobile/DSHUploadResume$Record;->completedName:Ljava/lang/String;

    .line 106
    .line 107
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 108
    .line 109
    .line 110
    move-result v1

    .line 111
    if-nez v1, :cond_c

    .line 112
    .line 113
    return v2

    .line 114
    :cond_c
    iget-wide v3, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->completedBytes:J

    .line 115
    .line 116
    iget-wide v5, p1, Lcom/dsh/mobile/DSHUploadResume$Record;->completedBytes:J

    .line 117
    .line 118
    cmp-long v1, v3, v5

    .line 119
    .line 120
    if-eqz v1, :cond_d

    .line 121
    .line 122
    return v2

    .line 123
    :cond_d
    iget v1, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->pendingBytes:I

    .line 124
    .line 125
    iget v3, p1, Lcom/dsh/mobile/DSHUploadResume$Record;->pendingBytes:I

    .line 126
    .line 127
    if-eq v1, v3, :cond_e

    .line 128
    .line 129
    return v2

    .line 130
    :cond_e
    iget-boolean p0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->byteAck:Z

    .line 131
    .line 132
    iget-boolean p1, p1, Lcom/dsh/mobile/DSHUploadResume$Record;->byteAck:Z

    .line 133
    .line 134
    if-eq p0, p1, :cond_f

    .line 135
    .line 136
    return v2

    .line 137
    :cond_f
    return v0
.end method

.method public final getAt()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->at:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getByteAck()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->byteAck:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getChunkSize()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->chunkSize:I

    .line 2
    .line 3
    return p0
.end method

.method public final getCompletedBytes()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->completedBytes:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getCompletedName()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->completedName:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCompletedPath()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->completedPath:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPendingBytes()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->pendingBytes:I

    .line 2
    .line 3
    return p0
.end method

.method public final getPipeline()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->pipeline:I

    .line 2
    .line 3
    return p0
.end method

.method public final getReceived()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->received:I

    .line 2
    .line 3
    return p0
.end method

.method public final getSentBytes()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->sentBytes:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getTotal()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->total:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getUploadId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->uploadId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getWindowBytes()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->windowBytes:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getWire()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->wire:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->uploadId:Ljava/lang/String;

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
    iget v2, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->received:I

    .line 11
    .line 12
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-wide v2, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->sentBytes:J

    .line 17
    .line 18
    invoke-static {v0, v1, v2, v3}, Lc70;->c(IIJ)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-wide v2, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->total:J

    .line 23
    .line 24
    invoke-static {v0, v1, v2, v3}, Lc70;->c(IIJ)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget-wide v2, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->at:J

    .line 29
    .line 30
    invoke-static {v0, v1, v2, v3}, Lc70;->c(IIJ)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget-object v2, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->wire:Ljava/lang/String;

    .line 35
    .line 36
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    iget v2, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->chunkSize:I

    .line 41
    .line 42
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    iget v2, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->pipeline:I

    .line 47
    .line 48
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 49
    .line 50
    .line 51
    move-result v0

    .line 52
    iget-wide v2, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->windowBytes:J

    .line 53
    .line 54
    invoke-static {v0, v1, v2, v3}, Lc70;->c(IIJ)I

    .line 55
    .line 56
    .line 57
    move-result v0

    .line 58
    iget-object v2, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->completedPath:Ljava/lang/String;

    .line 59
    .line 60
    const/4 v3, 0x0

    .line 61
    if-nez v2, :cond_0

    .line 62
    .line 63
    move v2, v3

    .line 64
    goto :goto_0

    .line 65
    :cond_0
    invoke-virtual {v2}, Ljava/lang/String;->hashCode()I

    .line 66
    .line 67
    .line 68
    move-result v2

    .line 69
    :goto_0
    add-int/2addr v0, v2

    .line 70
    mul-int/2addr v0, v1

    .line 71
    iget-object v2, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->completedName:Ljava/lang/String;

    .line 72
    .line 73
    if-eqz v2, :cond_1

    .line 74
    .line 75
    invoke-virtual {v2}, Ljava/lang/String;->hashCode()I

    .line 76
    .line 77
    .line 78
    move-result v3

    .line 79
    :cond_1
    add-int/2addr v0, v3

    .line 80
    mul-int/2addr v0, v1

    .line 81
    iget-wide v2, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->completedBytes:J

    .line 82
    .line 83
    invoke-static {v0, v1, v2, v3}, Lc70;->c(IIJ)I

    .line 84
    .line 85
    .line 86
    move-result v0

    .line 87
    iget v2, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->pendingBytes:I

    .line 88
    .line 89
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 90
    .line 91
    .line 92
    move-result v0

    .line 93
    iget-boolean p0, p0, Lcom/dsh/mobile/DSHUploadResume$Record;->byteAck:Z

    .line 94
    .line 95
    invoke-static {p0}, Ljava/lang/Boolean;->hashCode(Z)I

    .line 96
    .line 97
    .line 98
    move-result p0

    .line 99
    add-int/2addr p0, v0

    .line 100
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 21

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v1, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->uploadId:Ljava/lang/String;

    .line 4
    .line 5
    iget v2, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->received:I

    .line 6
    .line 7
    iget-wide v3, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->sentBytes:J

    .line 8
    .line 9
    iget-wide v5, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->total:J

    .line 10
    .line 11
    iget-wide v7, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->at:J

    .line 12
    .line 13
    iget-object v9, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->wire:Ljava/lang/String;

    .line 14
    .line 15
    iget v10, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->chunkSize:I

    .line 16
    .line 17
    iget v11, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->pipeline:I

    .line 18
    .line 19
    iget-wide v12, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->windowBytes:J

    .line 20
    .line 21
    iget-object v14, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->completedPath:Ljava/lang/String;

    .line 22
    .line 23
    iget-object v15, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->completedName:Ljava/lang/String;

    .line 24
    .line 25
    move-object/from16 v16, v14

    .line 26
    .line 27
    move-object/from16 v17, v15

    .line 28
    .line 29
    iget-wide v14, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->completedBytes:J

    .line 30
    .line 31
    move-wide/from16 v18, v14

    .line 32
    .line 33
    iget v14, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->pendingBytes:I

    .line 34
    .line 35
    iget-boolean v0, v0, Lcom/dsh/mobile/DSHUploadResume$Record;->byteAck:Z

    .line 36
    .line 37
    const-string v15, ", received="

    .line 38
    .line 39
    move/from16 p0, v0

    .line 40
    .line 41
    const-string v0, ", sentBytes="

    .line 42
    .line 43
    move/from16 v20, v14

    .line 44
    .line 45
    const-string v14, "Record(uploadId="

    .line 46
    .line 47
    invoke-static {v14, v1, v15, v0, v2}, Les2;->n(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;I)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    move-result-object v0

    .line 51
    invoke-virtual {v0, v3, v4}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 52
    .line 53
    .line 54
    const-string v1, ", total="

    .line 55
    .line 56
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 57
    .line 58
    .line 59
    invoke-virtual {v0, v5, v6}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 60
    .line 61
    .line 62
    const-string v1, ", at="

    .line 63
    .line 64
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 65
    .line 66
    .line 67
    invoke-virtual {v0, v7, v8}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 68
    .line 69
    .line 70
    const-string v1, ", wire="

    .line 71
    .line 72
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 73
    .line 74
    .line 75
    invoke-virtual {v0, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 76
    .line 77
    .line 78
    const-string v1, ", chunkSize="

    .line 79
    .line 80
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 81
    .line 82
    .line 83
    invoke-virtual {v0, v10}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 84
    .line 85
    .line 86
    const-string v1, ", pipeline="

    .line 87
    .line 88
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 89
    .line 90
    .line 91
    invoke-virtual {v0, v11}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 92
    .line 93
    .line 94
    const-string v1, ", windowBytes="

    .line 95
    .line 96
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 97
    .line 98
    .line 99
    invoke-virtual {v0, v12, v13}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 100
    .line 101
    .line 102
    const-string v1, ", completedPath="

    .line 103
    .line 104
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 105
    .line 106
    .line 107
    const-string v1, ", completedName="

    .line 108
    .line 109
    const-string v2, ", completedBytes="

    .line 110
    .line 111
    move-object/from16 v3, v16

    .line 112
    .line 113
    move-object/from16 v4, v17

    .line 114
    .line 115
    invoke-static {v0, v3, v1, v4, v2}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 116
    .line 117
    .line 118
    move-wide/from16 v1, v18

    .line 119
    .line 120
    invoke-virtual {v0, v1, v2}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 121
    .line 122
    .line 123
    const-string v1, ", pendingBytes="

    .line 124
    .line 125
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 126
    .line 127
    .line 128
    move/from16 v1, v20

    .line 129
    .line 130
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 131
    .line 132
    .line 133
    const-string v1, ", byteAck="

    .line 134
    .line 135
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 136
    .line 137
    .line 138
    move/from16 v1, p0

    .line 139
    .line 140
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 141
    .line 142
    .line 143
    const-string v1, ")"

    .line 144
    .line 145
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 146
    .line 147
    .line 148
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 149
    .line 150
    .line 151
    move-result-object v0

    .line 152
    return-object v0
.end method
