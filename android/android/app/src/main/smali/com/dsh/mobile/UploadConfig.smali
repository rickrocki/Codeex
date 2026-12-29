.class public final Lcom/dsh/mobile/UploadConfig;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final base64:Ljava/lang/String;

.field private final basePath:Ljava/lang/String;

.field private final candidates:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private final chunkCeiling:I

.field private final chunkFloor:I

.field private final clockSkewMs:J

.field private final destPath:Ljava/lang/String;

.field private final deviceKey:Ljava/lang/String;

.field private final headers:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private final keyId:Ljava/lang/String;

.field private final name:Ljava/lang/String;

.field private final path:Ljava/lang/String;

.field private final requestId:Ljava/lang/String;

.field private final resumeKey:Ljava/lang/String;

.field private final retainCompletion:Z

.field private final sessionId:Ljava/lang/String;


# direct methods
.method public constructor <init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;Ljava/lang/String;Ljava/util/Map;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;Ljava/lang/String;IIZ)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;",
            "Ljava/lang/String;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "J",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "IIZ)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    invoke-virtual {p10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 26
    .line 27
    .line 28
    iput-object p1, p0, Lcom/dsh/mobile/UploadConfig;->requestId:Ljava/lang/String;

    .line 29
    .line 30
    iput-object p2, p0, Lcom/dsh/mobile/UploadConfig;->name:Ljava/lang/String;

    .line 31
    .line 32
    iput-object p3, p0, Lcom/dsh/mobile/UploadConfig;->path:Ljava/lang/String;

    .line 33
    .line 34
    iput-object p4, p0, Lcom/dsh/mobile/UploadConfig;->base64:Ljava/lang/String;

    .line 35
    .line 36
    iput-object p5, p0, Lcom/dsh/mobile/UploadConfig;->resumeKey:Ljava/lang/String;

    .line 37
    .line 38
    iput-object p6, p0, Lcom/dsh/mobile/UploadConfig;->candidates:Ljava/util/List;

    .line 39
    .line 40
    iput-object p7, p0, Lcom/dsh/mobile/UploadConfig;->basePath:Ljava/lang/String;

    .line 41
    .line 42
    iput-object p8, p0, Lcom/dsh/mobile/UploadConfig;->headers:Ljava/util/Map;

    .line 43
    .line 44
    iput-object p9, p0, Lcom/dsh/mobile/UploadConfig;->keyId:Ljava/lang/String;

    .line 45
    .line 46
    iput-object p10, p0, Lcom/dsh/mobile/UploadConfig;->deviceKey:Ljava/lang/String;

    .line 47
    .line 48
    iput-wide p11, p0, Lcom/dsh/mobile/UploadConfig;->clockSkewMs:J

    .line 49
    .line 50
    iput-object p13, p0, Lcom/dsh/mobile/UploadConfig;->destPath:Ljava/lang/String;

    .line 51
    .line 52
    iput-object p14, p0, Lcom/dsh/mobile/UploadConfig;->sessionId:Ljava/lang/String;

    .line 53
    .line 54
    iput p15, p0, Lcom/dsh/mobile/UploadConfig;->chunkFloor:I

    .line 55
    .line 56
    move/from16 p1, p16

    .line 57
    .line 58
    iput p1, p0, Lcom/dsh/mobile/UploadConfig;->chunkCeiling:I

    .line 59
    .line 60
    move/from16 p1, p17

    .line 61
    .line 62
    iput-boolean p1, p0, Lcom/dsh/mobile/UploadConfig;->retainCompletion:Z

    .line 63
    .line 64
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;Ljava/lang/String;Ljava/util/Map;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;Ljava/lang/String;IIZILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 19

    const v0, 0x8000

    and-int v0, p18, v0

    if-eqz v0, :cond_0

    const/4 v0, 0x0

    move/from16 v18, v0

    :goto_0
    move-object/from16 v1, p0

    move-object/from16 v2, p1

    move-object/from16 v3, p2

    move-object/from16 v4, p3

    move-object/from16 v5, p4

    move-object/from16 v6, p5

    move-object/from16 v7, p6

    move-object/from16 v8, p7

    move-object/from16 v9, p8

    move-object/from16 v10, p9

    move-object/from16 v11, p10

    move-wide/from16 v12, p11

    move-object/from16 v14, p13

    move-object/from16 v15, p14

    move/from16 v16, p15

    move/from16 v17, p16

    goto :goto_1

    :cond_0
    move/from16 v18, p17

    goto :goto_0

    .line 65
    :goto_1
    invoke-direct/range {v1 .. v18}, Lcom/dsh/mobile/UploadConfig;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;Ljava/lang/String;Ljava/util/Map;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;Ljava/lang/String;IIZ)V

    return-void
.end method

.method public static synthetic copy$default(Lcom/dsh/mobile/UploadConfig;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;Ljava/lang/String;Ljava/util/Map;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;Ljava/lang/String;IIZILjava/lang/Object;)Lcom/dsh/mobile/UploadConfig;
    .locals 17

    .line 1
    move-object/from16 v0, p0

    move/from16 v1, p18

    and-int/lit8 v2, v1, 0x1

    if-eqz v2, :cond_0

    iget-object v2, v0, Lcom/dsh/mobile/UploadConfig;->requestId:Ljava/lang/String;

    goto :goto_0

    :cond_0
    move-object/from16 v2, p1

    :goto_0
    and-int/lit8 v3, v1, 0x2

    if-eqz v3, :cond_1

    iget-object v3, v0, Lcom/dsh/mobile/UploadConfig;->name:Ljava/lang/String;

    goto :goto_1

    :cond_1
    move-object/from16 v3, p2

    :goto_1
    and-int/lit8 v4, v1, 0x4

    if-eqz v4, :cond_2

    iget-object v4, v0, Lcom/dsh/mobile/UploadConfig;->path:Ljava/lang/String;

    goto :goto_2

    :cond_2
    move-object/from16 v4, p3

    :goto_2
    and-int/lit8 v5, v1, 0x8

    if-eqz v5, :cond_3

    iget-object v5, v0, Lcom/dsh/mobile/UploadConfig;->base64:Ljava/lang/String;

    goto :goto_3

    :cond_3
    move-object/from16 v5, p4

    :goto_3
    and-int/lit8 v6, v1, 0x10

    if-eqz v6, :cond_4

    iget-object v6, v0, Lcom/dsh/mobile/UploadConfig;->resumeKey:Ljava/lang/String;

    goto :goto_4

    :cond_4
    move-object/from16 v6, p5

    :goto_4
    and-int/lit8 v7, v1, 0x20

    if-eqz v7, :cond_5

    iget-object v7, v0, Lcom/dsh/mobile/UploadConfig;->candidates:Ljava/util/List;

    goto :goto_5

    :cond_5
    move-object/from16 v7, p6

    :goto_5
    and-int/lit8 v8, v1, 0x40

    if-eqz v8, :cond_6

    iget-object v8, v0, Lcom/dsh/mobile/UploadConfig;->basePath:Ljava/lang/String;

    goto :goto_6

    :cond_6
    move-object/from16 v8, p7

    :goto_6
    and-int/lit16 v9, v1, 0x80

    if-eqz v9, :cond_7

    iget-object v9, v0, Lcom/dsh/mobile/UploadConfig;->headers:Ljava/util/Map;

    goto :goto_7

    :cond_7
    move-object/from16 v9, p8

    :goto_7
    and-int/lit16 v10, v1, 0x100

    if-eqz v10, :cond_8

    iget-object v10, v0, Lcom/dsh/mobile/UploadConfig;->keyId:Ljava/lang/String;

    goto :goto_8

    :cond_8
    move-object/from16 v10, p9

    :goto_8
    and-int/lit16 v11, v1, 0x200

    if-eqz v11, :cond_9

    iget-object v11, v0, Lcom/dsh/mobile/UploadConfig;->deviceKey:Ljava/lang/String;

    goto :goto_9

    :cond_9
    move-object/from16 v11, p10

    :goto_9
    and-int/lit16 v12, v1, 0x400

    if-eqz v12, :cond_a

    iget-wide v12, v0, Lcom/dsh/mobile/UploadConfig;->clockSkewMs:J

    goto :goto_a

    :cond_a
    move-wide/from16 v12, p11

    :goto_a
    and-int/lit16 v14, v1, 0x800

    if-eqz v14, :cond_b

    iget-object v14, v0, Lcom/dsh/mobile/UploadConfig;->destPath:Ljava/lang/String;

    goto :goto_b

    :cond_b
    move-object/from16 v14, p13

    :goto_b
    and-int/lit16 v15, v1, 0x1000

    if-eqz v15, :cond_c

    iget-object v15, v0, Lcom/dsh/mobile/UploadConfig;->sessionId:Ljava/lang/String;

    goto :goto_c

    :cond_c
    move-object/from16 v15, p14

    :goto_c
    move-object/from16 p1, v2

    and-int/lit16 v2, v1, 0x2000

    if-eqz v2, :cond_d

    iget v2, v0, Lcom/dsh/mobile/UploadConfig;->chunkFloor:I

    goto :goto_d

    :cond_d
    move/from16 v2, p15

    :goto_d
    move/from16 p2, v2

    and-int/lit16 v2, v1, 0x4000

    if-eqz v2, :cond_e

    iget v2, v0, Lcom/dsh/mobile/UploadConfig;->chunkCeiling:I

    goto :goto_e

    :cond_e
    move/from16 v2, p16

    :goto_e
    const v16, 0x8000

    and-int v1, v1, v16

    if-eqz v1, :cond_f

    iget-boolean v1, v0, Lcom/dsh/mobile/UploadConfig;->retainCompletion:Z

    move/from16 p18, v1

    :goto_f
    move/from16 p16, p2

    move/from16 p17, v2

    move-object/from16 p3, v3

    move-object/from16 p4, v4

    move-object/from16 p5, v5

    move-object/from16 p6, v6

    move-object/from16 p7, v7

    move-object/from16 p8, v8

    move-object/from16 p9, v9

    move-object/from16 p10, v10

    move-object/from16 p11, v11

    move-wide/from16 p12, v12

    move-object/from16 p14, v14

    move-object/from16 p15, v15

    move-object/from16 p2, p1

    move-object/from16 p1, v0

    goto :goto_10

    :cond_f
    move/from16 p18, p17

    goto :goto_f

    :goto_10
    invoke-virtual/range {p1 .. p18}, Lcom/dsh/mobile/UploadConfig;->copy(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;Ljava/lang/String;Ljava/util/Map;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;Ljava/lang/String;IIZ)Lcom/dsh/mobile/UploadConfig;

    move-result-object v0

    return-object v0
.end method


# virtual methods
.method public final component1()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadConfig;->requestId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component10()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadConfig;->deviceKey:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component11()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/UploadConfig;->clockSkewMs:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component12()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadConfig;->destPath:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component13()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadConfig;->sessionId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component14()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/UploadConfig;->chunkFloor:I

    .line 2
    .line 3
    return p0
.end method

.method public final component15()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/UploadConfig;->chunkCeiling:I

    .line 2
    .line 3
    return p0
.end method

.method public final component16()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/UploadConfig;->retainCompletion:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component2()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadConfig;->name:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadConfig;->path:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadConfig;->base64:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component5()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadConfig;->resumeKey:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component6()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadConfig;->candidates:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component7()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadConfig;->basePath:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component8()Ljava/util/Map;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadConfig;->headers:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component9()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadConfig;->keyId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;Ljava/lang/String;Ljava/util/Map;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;Ljava/lang/String;IIZ)Lcom/dsh/mobile/UploadConfig;
    .locals 18
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;",
            "Ljava/lang/String;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "J",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "IIZ)",
            "Lcom/dsh/mobile/UploadConfig;"
        }
    .end annotation

    .line 1
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual/range {p5 .. p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual/range {p6 .. p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual/range {p7 .. p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual/range {p8 .. p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-virtual/range {p9 .. p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    invoke-virtual/range {p10 .. p10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    new-instance v0, Lcom/dsh/mobile/UploadConfig;

    .line 26
    .line 27
    move-object/from16 v1, p1

    .line 28
    .line 29
    move-object/from16 v2, p2

    .line 30
    .line 31
    move-object/from16 v3, p3

    .line 32
    .line 33
    move-object/from16 v4, p4

    .line 34
    .line 35
    move-object/from16 v5, p5

    .line 36
    .line 37
    move-object/from16 v6, p6

    .line 38
    .line 39
    move-object/from16 v7, p7

    .line 40
    .line 41
    move-object/from16 v8, p8

    .line 42
    .line 43
    move-object/from16 v9, p9

    .line 44
    .line 45
    move-object/from16 v10, p10

    .line 46
    .line 47
    move-wide/from16 v11, p11

    .line 48
    .line 49
    move-object/from16 v13, p13

    .line 50
    .line 51
    move-object/from16 v14, p14

    .line 52
    .line 53
    move/from16 v15, p15

    .line 54
    .line 55
    move/from16 v16, p16

    .line 56
    .line 57
    move/from16 v17, p17

    .line 58
    .line 59
    invoke-direct/range {v0 .. v17}, Lcom/dsh/mobile/UploadConfig;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;Ljava/lang/String;Ljava/util/Map;Ljava/lang/String;Ljava/lang/String;JLjava/lang/String;Ljava/lang/String;IIZ)V

    .line 60
    .line 61
    .line 62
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
    instance-of v1, p1, Lcom/dsh/mobile/UploadConfig;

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
    check-cast p1, Lcom/dsh/mobile/UploadConfig;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/dsh/mobile/UploadConfig;->requestId:Ljava/lang/String;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/dsh/mobile/UploadConfig;->requestId:Ljava/lang/String;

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
    iget-object v1, p0, Lcom/dsh/mobile/UploadConfig;->name:Ljava/lang/String;

    .line 25
    .line 26
    iget-object v3, p1, Lcom/dsh/mobile/UploadConfig;->name:Ljava/lang/String;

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
    iget-object v1, p0, Lcom/dsh/mobile/UploadConfig;->path:Ljava/lang/String;

    .line 36
    .line 37
    iget-object v3, p1, Lcom/dsh/mobile/UploadConfig;->path:Ljava/lang/String;

    .line 38
    .line 39
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    if-nez v1, :cond_4

    .line 44
    .line 45
    return v2

    .line 46
    :cond_4
    iget-object v1, p0, Lcom/dsh/mobile/UploadConfig;->base64:Ljava/lang/String;

    .line 47
    .line 48
    iget-object v3, p1, Lcom/dsh/mobile/UploadConfig;->base64:Ljava/lang/String;

    .line 49
    .line 50
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 51
    .line 52
    .line 53
    move-result v1

    .line 54
    if-nez v1, :cond_5

    .line 55
    .line 56
    return v2

    .line 57
    :cond_5
    iget-object v1, p0, Lcom/dsh/mobile/UploadConfig;->resumeKey:Ljava/lang/String;

    .line 58
    .line 59
    iget-object v3, p1, Lcom/dsh/mobile/UploadConfig;->resumeKey:Ljava/lang/String;

    .line 60
    .line 61
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 62
    .line 63
    .line 64
    move-result v1

    .line 65
    if-nez v1, :cond_6

    .line 66
    .line 67
    return v2

    .line 68
    :cond_6
    iget-object v1, p0, Lcom/dsh/mobile/UploadConfig;->candidates:Ljava/util/List;

    .line 69
    .line 70
    iget-object v3, p1, Lcom/dsh/mobile/UploadConfig;->candidates:Ljava/util/List;

    .line 71
    .line 72
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 73
    .line 74
    .line 75
    move-result v1

    .line 76
    if-nez v1, :cond_7

    .line 77
    .line 78
    return v2

    .line 79
    :cond_7
    iget-object v1, p0, Lcom/dsh/mobile/UploadConfig;->basePath:Ljava/lang/String;

    .line 80
    .line 81
    iget-object v3, p1, Lcom/dsh/mobile/UploadConfig;->basePath:Ljava/lang/String;

    .line 82
    .line 83
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 84
    .line 85
    .line 86
    move-result v1

    .line 87
    if-nez v1, :cond_8

    .line 88
    .line 89
    return v2

    .line 90
    :cond_8
    iget-object v1, p0, Lcom/dsh/mobile/UploadConfig;->headers:Ljava/util/Map;

    .line 91
    .line 92
    iget-object v3, p1, Lcom/dsh/mobile/UploadConfig;->headers:Ljava/util/Map;

    .line 93
    .line 94
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 95
    .line 96
    .line 97
    move-result v1

    .line 98
    if-nez v1, :cond_9

    .line 99
    .line 100
    return v2

    .line 101
    :cond_9
    iget-object v1, p0, Lcom/dsh/mobile/UploadConfig;->keyId:Ljava/lang/String;

    .line 102
    .line 103
    iget-object v3, p1, Lcom/dsh/mobile/UploadConfig;->keyId:Ljava/lang/String;

    .line 104
    .line 105
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 106
    .line 107
    .line 108
    move-result v1

    .line 109
    if-nez v1, :cond_a

    .line 110
    .line 111
    return v2

    .line 112
    :cond_a
    iget-object v1, p0, Lcom/dsh/mobile/UploadConfig;->deviceKey:Ljava/lang/String;

    .line 113
    .line 114
    iget-object v3, p1, Lcom/dsh/mobile/UploadConfig;->deviceKey:Ljava/lang/String;

    .line 115
    .line 116
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 117
    .line 118
    .line 119
    move-result v1

    .line 120
    if-nez v1, :cond_b

    .line 121
    .line 122
    return v2

    .line 123
    :cond_b
    iget-wide v3, p0, Lcom/dsh/mobile/UploadConfig;->clockSkewMs:J

    .line 124
    .line 125
    iget-wide v5, p1, Lcom/dsh/mobile/UploadConfig;->clockSkewMs:J

    .line 126
    .line 127
    cmp-long v1, v3, v5

    .line 128
    .line 129
    if-eqz v1, :cond_c

    .line 130
    .line 131
    return v2

    .line 132
    :cond_c
    iget-object v1, p0, Lcom/dsh/mobile/UploadConfig;->destPath:Ljava/lang/String;

    .line 133
    .line 134
    iget-object v3, p1, Lcom/dsh/mobile/UploadConfig;->destPath:Ljava/lang/String;

    .line 135
    .line 136
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 137
    .line 138
    .line 139
    move-result v1

    .line 140
    if-nez v1, :cond_d

    .line 141
    .line 142
    return v2

    .line 143
    :cond_d
    iget-object v1, p0, Lcom/dsh/mobile/UploadConfig;->sessionId:Ljava/lang/String;

    .line 144
    .line 145
    iget-object v3, p1, Lcom/dsh/mobile/UploadConfig;->sessionId:Ljava/lang/String;

    .line 146
    .line 147
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 148
    .line 149
    .line 150
    move-result v1

    .line 151
    if-nez v1, :cond_e

    .line 152
    .line 153
    return v2

    .line 154
    :cond_e
    iget v1, p0, Lcom/dsh/mobile/UploadConfig;->chunkFloor:I

    .line 155
    .line 156
    iget v3, p1, Lcom/dsh/mobile/UploadConfig;->chunkFloor:I

    .line 157
    .line 158
    if-eq v1, v3, :cond_f

    .line 159
    .line 160
    return v2

    .line 161
    :cond_f
    iget v1, p0, Lcom/dsh/mobile/UploadConfig;->chunkCeiling:I

    .line 162
    .line 163
    iget v3, p1, Lcom/dsh/mobile/UploadConfig;->chunkCeiling:I

    .line 164
    .line 165
    if-eq v1, v3, :cond_10

    .line 166
    .line 167
    return v2

    .line 168
    :cond_10
    iget-boolean p0, p0, Lcom/dsh/mobile/UploadConfig;->retainCompletion:Z

    .line 169
    .line 170
    iget-boolean p1, p1, Lcom/dsh/mobile/UploadConfig;->retainCompletion:Z

    .line 171
    .line 172
    if-eq p0, p1, :cond_11

    .line 173
    .line 174
    return v2

    .line 175
    :cond_11
    return v0
.end method

.method public final getBase64()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadConfig;->base64:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBasePath()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadConfig;->basePath:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCandidates()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadConfig;->candidates:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getChunkCeiling()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/UploadConfig;->chunkCeiling:I

    .line 2
    .line 3
    return p0
.end method

.method public final getChunkFloor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/UploadConfig;->chunkFloor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getClockSkewMs()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/UploadConfig;->clockSkewMs:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getDestPath()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadConfig;->destPath:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getDeviceKey()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadConfig;->deviceKey:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEncrypted()Z
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/UploadConfig;->deviceKey:Ljava/lang/String;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-lez v0, :cond_0

    .line 8
    .line 9
    iget-object p0, p0, Lcom/dsh/mobile/UploadConfig;->keyId:Ljava/lang/String;

    .line 10
    .line 11
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    if-lez p0, :cond_0

    .line 16
    .line 17
    const/4 p0, 0x1

    .line 18
    return p0

    .line 19
    :cond_0
    const/4 p0, 0x0

    .line 20
    return p0
.end method

.method public final getHeaders()Ljava/util/Map;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadConfig;->headers:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getKeyId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadConfig;->keyId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getName()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadConfig;->name:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPath()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadConfig;->path:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getRequestId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadConfig;->requestId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getResumeKey()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadConfig;->resumeKey:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getRetainCompletion()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/UploadConfig;->retainCompletion:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getSessionId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/UploadConfig;->sessionId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/UploadConfig;->requestId:Ljava/lang/String;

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
    iget-object v2, p0, Lcom/dsh/mobile/UploadConfig;->name:Ljava/lang/String;

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object v2, p0, Lcom/dsh/mobile/UploadConfig;->path:Ljava/lang/String;

    .line 17
    .line 18
    const/4 v3, 0x0

    .line 19
    if-nez v2, :cond_0

    .line 20
    .line 21
    move v2, v3

    .line 22
    goto :goto_0

    .line 23
    :cond_0
    invoke-virtual {v2}, Ljava/lang/String;->hashCode()I

    .line 24
    .line 25
    .line 26
    move-result v2

    .line 27
    :goto_0
    add-int/2addr v0, v2

    .line 28
    mul-int/2addr v0, v1

    .line 29
    iget-object v2, p0, Lcom/dsh/mobile/UploadConfig;->base64:Ljava/lang/String;

    .line 30
    .line 31
    if-nez v2, :cond_1

    .line 32
    .line 33
    move v2, v3

    .line 34
    goto :goto_1

    .line 35
    :cond_1
    invoke-virtual {v2}, Ljava/lang/String;->hashCode()I

    .line 36
    .line 37
    .line 38
    move-result v2

    .line 39
    :goto_1
    add-int/2addr v0, v2

    .line 40
    mul-int/2addr v0, v1

    .line 41
    iget-object v2, p0, Lcom/dsh/mobile/UploadConfig;->resumeKey:Ljava/lang/String;

    .line 42
    .line 43
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 44
    .line 45
    .line 46
    move-result v0

    .line 47
    iget-object v2, p0, Lcom/dsh/mobile/UploadConfig;->candidates:Ljava/util/List;

    .line 48
    .line 49
    invoke-static {v0, v1, v2}, Lc70;->d(IILjava/util/List;)I

    .line 50
    .line 51
    .line 52
    move-result v0

    .line 53
    iget-object v2, p0, Lcom/dsh/mobile/UploadConfig;->basePath:Ljava/lang/String;

    .line 54
    .line 55
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 56
    .line 57
    .line 58
    move-result v0

    .line 59
    iget-object v2, p0, Lcom/dsh/mobile/UploadConfig;->headers:Ljava/util/Map;

    .line 60
    .line 61
    invoke-static {v2, v0, v1}, Les2;->d(Ljava/util/Map;II)I

    .line 62
    .line 63
    .line 64
    move-result v0

    .line 65
    iget-object v2, p0, Lcom/dsh/mobile/UploadConfig;->keyId:Ljava/lang/String;

    .line 66
    .line 67
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 68
    .line 69
    .line 70
    move-result v0

    .line 71
    iget-object v2, p0, Lcom/dsh/mobile/UploadConfig;->deviceKey:Ljava/lang/String;

    .line 72
    .line 73
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 74
    .line 75
    .line 76
    move-result v0

    .line 77
    iget-wide v4, p0, Lcom/dsh/mobile/UploadConfig;->clockSkewMs:J

    .line 78
    .line 79
    invoke-static {v0, v1, v4, v5}, Lc70;->c(IIJ)I

    .line 80
    .line 81
    .line 82
    move-result v0

    .line 83
    iget-object v2, p0, Lcom/dsh/mobile/UploadConfig;->destPath:Ljava/lang/String;

    .line 84
    .line 85
    if-nez v2, :cond_2

    .line 86
    .line 87
    move v2, v3

    .line 88
    goto :goto_2

    .line 89
    :cond_2
    invoke-virtual {v2}, Ljava/lang/String;->hashCode()I

    .line 90
    .line 91
    .line 92
    move-result v2

    .line 93
    :goto_2
    add-int/2addr v0, v2

    .line 94
    mul-int/2addr v0, v1

    .line 95
    iget-object v2, p0, Lcom/dsh/mobile/UploadConfig;->sessionId:Ljava/lang/String;

    .line 96
    .line 97
    if-eqz v2, :cond_3

    .line 98
    .line 99
    invoke-virtual {v2}, Ljava/lang/String;->hashCode()I

    .line 100
    .line 101
    .line 102
    move-result v3

    .line 103
    :cond_3
    add-int/2addr v0, v3

    .line 104
    mul-int/2addr v0, v1

    .line 105
    iget v2, p0, Lcom/dsh/mobile/UploadConfig;->chunkFloor:I

    .line 106
    .line 107
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 108
    .line 109
    .line 110
    move-result v0

    .line 111
    iget v2, p0, Lcom/dsh/mobile/UploadConfig;->chunkCeiling:I

    .line 112
    .line 113
    invoke-static {v2, v0, v1}, Lo50;->d(III)I

    .line 114
    .line 115
    .line 116
    move-result v0

    .line 117
    iget-boolean p0, p0, Lcom/dsh/mobile/UploadConfig;->retainCompletion:Z

    .line 118
    .line 119
    invoke-static {p0}, Ljava/lang/Boolean;->hashCode(Z)I

    .line 120
    .line 121
    .line 122
    move-result p0

    .line 123
    add-int/2addr p0, v0

    .line 124
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v1, v0, Lcom/dsh/mobile/UploadConfig;->requestId:Ljava/lang/String;

    .line 4
    .line 5
    iget-object v2, v0, Lcom/dsh/mobile/UploadConfig;->name:Ljava/lang/String;

    .line 6
    .line 7
    iget-object v3, v0, Lcom/dsh/mobile/UploadConfig;->path:Ljava/lang/String;

    .line 8
    .line 9
    iget-object v4, v0, Lcom/dsh/mobile/UploadConfig;->base64:Ljava/lang/String;

    .line 10
    .line 11
    iget-object v5, v0, Lcom/dsh/mobile/UploadConfig;->resumeKey:Ljava/lang/String;

    .line 12
    .line 13
    iget-object v6, v0, Lcom/dsh/mobile/UploadConfig;->candidates:Ljava/util/List;

    .line 14
    .line 15
    iget-object v7, v0, Lcom/dsh/mobile/UploadConfig;->basePath:Ljava/lang/String;

    .line 16
    .line 17
    iget-object v8, v0, Lcom/dsh/mobile/UploadConfig;->headers:Ljava/util/Map;

    .line 18
    .line 19
    iget-object v9, v0, Lcom/dsh/mobile/UploadConfig;->keyId:Ljava/lang/String;

    .line 20
    .line 21
    iget-object v10, v0, Lcom/dsh/mobile/UploadConfig;->deviceKey:Ljava/lang/String;

    .line 22
    .line 23
    iget-wide v11, v0, Lcom/dsh/mobile/UploadConfig;->clockSkewMs:J

    .line 24
    .line 25
    iget-object v13, v0, Lcom/dsh/mobile/UploadConfig;->destPath:Ljava/lang/String;

    .line 26
    .line 27
    iget-object v14, v0, Lcom/dsh/mobile/UploadConfig;->sessionId:Ljava/lang/String;

    .line 28
    .line 29
    iget v15, v0, Lcom/dsh/mobile/UploadConfig;->chunkFloor:I

    .line 30
    .line 31
    move/from16 v16, v15

    .line 32
    .line 33
    iget v15, v0, Lcom/dsh/mobile/UploadConfig;->chunkCeiling:I

    .line 34
    .line 35
    iget-boolean v0, v0, Lcom/dsh/mobile/UploadConfig;->retainCompletion:Z

    .line 36
    .line 37
    move/from16 p0, v0

    .line 38
    .line 39
    const-string v0, ", name="

    .line 40
    .line 41
    move/from16 v17, v15

    .line 42
    .line 43
    const-string v15, ", path="

    .line 44
    .line 45
    move-object/from16 v18, v14

    .line 46
    .line 47
    const-string v14, "UploadConfig(requestId="

    .line 48
    .line 49
    invoke-static {v14, v1, v0, v2, v15}, Lo50;->s(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    const-string v1, ", base64="

    .line 54
    .line 55
    const-string v2, ", resumeKey="

    .line 56
    .line 57
    invoke-static {v0, v3, v1, v4, v2}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 58
    .line 59
    .line 60
    invoke-virtual {v0, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 61
    .line 62
    .line 63
    const-string v1, ", candidates="

    .line 64
    .line 65
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 66
    .line 67
    .line 68
    invoke-virtual {v0, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 69
    .line 70
    .line 71
    const-string v1, ", basePath="

    .line 72
    .line 73
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 74
    .line 75
    .line 76
    invoke-virtual {v0, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 77
    .line 78
    .line 79
    const-string v1, ", headers="

    .line 80
    .line 81
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 82
    .line 83
    .line 84
    invoke-virtual {v0, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 85
    .line 86
    .line 87
    const-string v1, ", keyId="

    .line 88
    .line 89
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 90
    .line 91
    .line 92
    const-string v1, ", deviceKey="

    .line 93
    .line 94
    const-string v2, ", clockSkewMs="

    .line 95
    .line 96
    invoke-static {v0, v9, v1, v10, v2}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 97
    .line 98
    .line 99
    invoke-virtual {v0, v11, v12}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 100
    .line 101
    .line 102
    const-string v1, ", destPath="

    .line 103
    .line 104
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 105
    .line 106
    .line 107
    invoke-virtual {v0, v13}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 108
    .line 109
    .line 110
    const-string v1, ", sessionId="

    .line 111
    .line 112
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 113
    .line 114
    .line 115
    move-object/from16 v1, v18

    .line 116
    .line 117
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 118
    .line 119
    .line 120
    const-string v1, ", chunkFloor="

    .line 121
    .line 122
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 123
    .line 124
    .line 125
    move/from16 v1, v16

    .line 126
    .line 127
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 128
    .line 129
    .line 130
    const-string v1, ", chunkCeiling="

    .line 131
    .line 132
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 133
    .line 134
    .line 135
    move/from16 v1, v17

    .line 136
    .line 137
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 138
    .line 139
    .line 140
    const-string v1, ", retainCompletion="

    .line 141
    .line 142
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 143
    .line 144
    .line 145
    move/from16 v1, p0

    .line 146
    .line 147
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 148
    .line 149
    .line 150
    const-string v1, ")"

    .line 151
    .line 152
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 153
    .line 154
    .line 155
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 156
    .line 157
    .line 158
    move-result-object v0

    .line 159
    return-object v0
.end method
