.class final Lcom/dsh/mobile/TaskKeepAliveService$SessionState;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/TaskKeepAliveService;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "SessionState"
.end annotation


# instance fields
.field private final completed:Z

.field private final failureAt:J

.field private final failureTurn:Ljava/lang/Long;

.field private final lastStatus:Ljava/lang/String;

.field private final lastTurn:Ljava/lang/Long;

.field private final lastTurnEndedAt:J

.field private final pending:Ljava/lang/String;

.field private final running:Z

.field private final title:Ljava/lang/String;

.field private final workspaceId:Ljava/lang/String;


# direct methods
.method public constructor <init>(ZZLjava/lang/Long;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;Ljava/lang/String;JJ)V
    .locals 0

    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 74
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 75
    iput-boolean p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->running:Z

    .line 76
    iput-boolean p2, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->completed:Z

    .line 77
    iput-object p3, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->failureTurn:Ljava/lang/Long;

    .line 78
    iput-object p4, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->pending:Ljava/lang/String;

    .line 79
    iput-object p5, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->title:Ljava/lang/String;

    .line 80
    iput-object p6, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->workspaceId:Ljava/lang/String;

    .line 81
    iput-object p7, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->lastTurn:Ljava/lang/Long;

    .line 82
    iput-object p8, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->lastStatus:Ljava/lang/String;

    .line 83
    iput-wide p9, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->failureAt:J

    .line 84
    iput-wide p11, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->lastTurnEndedAt:J

    return-void
.end method

.method public synthetic constructor <init>(ZZLjava/lang/Long;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;Ljava/lang/String;JJILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 15

    .line 1
    move/from16 v0, p13

    .line 2
    .line 3
    and-int/lit8 v1, v0, 0x20

    .line 4
    .line 5
    if-eqz v1, :cond_0

    .line 6
    .line 7
    const-string v1, ""

    .line 8
    .line 9
    move-object v8, v1

    .line 10
    goto :goto_0

    .line 11
    :cond_0
    move-object/from16 v8, p6

    .line 12
    .line 13
    :goto_0
    and-int/lit8 v1, v0, 0x40

    .line 14
    .line 15
    const/4 v2, 0x0

    .line 16
    if-eqz v1, :cond_1

    .line 17
    .line 18
    move-object v9, v2

    .line 19
    goto :goto_1

    .line 20
    :cond_1
    move-object/from16 v9, p7

    .line 21
    .line 22
    :goto_1
    and-int/lit16 v1, v0, 0x80

    .line 23
    .line 24
    if-eqz v1, :cond_2

    .line 25
    .line 26
    move-object v10, v2

    .line 27
    goto :goto_2

    .line 28
    :cond_2
    move-object/from16 v10, p8

    .line 29
    .line 30
    :goto_2
    and-int/lit16 v1, v0, 0x100

    .line 31
    .line 32
    const-wide/16 v2, 0x0

    .line 33
    .line 34
    if-eqz v1, :cond_3

    .line 35
    .line 36
    move-wide v11, v2

    .line 37
    goto :goto_3

    .line 38
    :cond_3
    move-wide/from16 v11, p9

    .line 39
    .line 40
    :goto_3
    and-int/lit16 v0, v0, 0x200

    .line 41
    .line 42
    if-eqz v0, :cond_4

    .line 43
    .line 44
    move-wide v13, v2

    .line 45
    move/from16 v4, p2

    .line 46
    .line 47
    move-object/from16 v5, p3

    .line 48
    .line 49
    move-object/from16 v6, p4

    .line 50
    .line 51
    move-object/from16 v7, p5

    .line 52
    .line 53
    move-object v2, p0

    .line 54
    move/from16 v3, p1

    .line 55
    .line 56
    goto :goto_4

    .line 57
    :cond_4
    move-wide/from16 v13, p11

    .line 58
    .line 59
    move-object v2, p0

    .line 60
    move/from16 v3, p1

    .line 61
    .line 62
    move/from16 v4, p2

    .line 63
    .line 64
    move-object/from16 v5, p3

    .line 65
    .line 66
    move-object/from16 v6, p4

    .line 67
    .line 68
    move-object/from16 v7, p5

    .line 69
    .line 70
    :goto_4
    invoke-direct/range {v2 .. v14}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;-><init>(ZZLjava/lang/Long;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;Ljava/lang/String;JJ)V

    .line 71
    .line 72
    .line 73
    return-void
.end method

.method public static synthetic copy$default(Lcom/dsh/mobile/TaskKeepAliveService$SessionState;ZZLjava/lang/Long;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;Ljava/lang/String;JJILjava/lang/Object;)Lcom/dsh/mobile/TaskKeepAliveService$SessionState;
    .locals 0

    .line 1
    and-int/lit8 p14, p13, 0x1

    .line 2
    .line 3
    if-eqz p14, :cond_0

    .line 4
    .line 5
    iget-boolean p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->running:Z

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p14, p13, 0x2

    .line 8
    .line 9
    if-eqz p14, :cond_1

    .line 10
    .line 11
    iget-boolean p2, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->completed:Z

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p14, p13, 0x4

    .line 14
    .line 15
    if-eqz p14, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->failureTurn:Ljava/lang/Long;

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p14, p13, 0x8

    .line 20
    .line 21
    if-eqz p14, :cond_3

    .line 22
    .line 23
    iget-object p4, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->pending:Ljava/lang/String;

    .line 24
    .line 25
    :cond_3
    and-int/lit8 p14, p13, 0x10

    .line 26
    .line 27
    if-eqz p14, :cond_4

    .line 28
    .line 29
    iget-object p5, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->title:Ljava/lang/String;

    .line 30
    .line 31
    :cond_4
    and-int/lit8 p14, p13, 0x20

    .line 32
    .line 33
    if-eqz p14, :cond_5

    .line 34
    .line 35
    iget-object p6, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->workspaceId:Ljava/lang/String;

    .line 36
    .line 37
    :cond_5
    and-int/lit8 p14, p13, 0x40

    .line 38
    .line 39
    if-eqz p14, :cond_6

    .line 40
    .line 41
    iget-object p7, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->lastTurn:Ljava/lang/Long;

    .line 42
    .line 43
    :cond_6
    and-int/lit16 p14, p13, 0x80

    .line 44
    .line 45
    if-eqz p14, :cond_7

    .line 46
    .line 47
    iget-object p8, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->lastStatus:Ljava/lang/String;

    .line 48
    .line 49
    :cond_7
    and-int/lit16 p14, p13, 0x100

    .line 50
    .line 51
    if-eqz p14, :cond_8

    .line 52
    .line 53
    iget-wide p9, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->failureAt:J

    .line 54
    .line 55
    :cond_8
    and-int/lit16 p13, p13, 0x200

    .line 56
    .line 57
    if-eqz p13, :cond_9

    .line 58
    .line 59
    iget-wide p11, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->lastTurnEndedAt:J

    .line 60
    .line 61
    :cond_9
    move-wide p13, p11

    .line 62
    move-wide p11, p9

    .line 63
    move-object p9, p7

    .line 64
    move-object p10, p8

    .line 65
    move-object p7, p5

    .line 66
    move-object p8, p6

    .line 67
    move-object p5, p3

    .line 68
    move-object p6, p4

    .line 69
    move p3, p1

    .line 70
    move p4, p2

    .line 71
    move-object p2, p0

    .line 72
    invoke-virtual/range {p2 .. p14}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->copy(ZZLjava/lang/Long;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;Ljava/lang/String;JJ)Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 73
    .line 74
    .line 75
    move-result-object p0

    .line 76
    return-object p0
.end method


# virtual methods
.method public final component1()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->running:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component10()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->lastTurnEndedAt:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component2()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->completed:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component3()Ljava/lang/Long;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->failureTurn:Ljava/lang/Long;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->pending:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component5()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->title:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component6()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->workspaceId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component7()Ljava/lang/Long;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->lastTurn:Ljava/lang/Long;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component8()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->lastStatus:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component9()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->failureAt:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final copy(ZZLjava/lang/Long;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;Ljava/lang/String;JJ)Lcom/dsh/mobile/TaskKeepAliveService$SessionState;
    .locals 0

    .line 1
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    new-instance p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 8
    .line 9
    invoke-direct/range {p0 .. p12}, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;-><init>(ZZLjava/lang/Long;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Long;Ljava/lang/String;JJ)V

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
    instance-of v1, p1, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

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
    check-cast p1, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;

    .line 12
    .line 13
    iget-boolean v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->running:Z

    .line 14
    .line 15
    iget-boolean v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->running:Z

    .line 16
    .line 17
    if-eq v1, v3, :cond_2

    .line 18
    .line 19
    return v2

    .line 20
    :cond_2
    iget-boolean v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->completed:Z

    .line 21
    .line 22
    iget-boolean v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->completed:Z

    .line 23
    .line 24
    if-eq v1, v3, :cond_3

    .line 25
    .line 26
    return v2

    .line 27
    :cond_3
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->failureTurn:Ljava/lang/Long;

    .line 28
    .line 29
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->failureTurn:Ljava/lang/Long;

    .line 30
    .line 31
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 32
    .line 33
    .line 34
    move-result v1

    .line 35
    if-nez v1, :cond_4

    .line 36
    .line 37
    return v2

    .line 38
    :cond_4
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->pending:Ljava/lang/String;

    .line 39
    .line 40
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->pending:Ljava/lang/String;

    .line 41
    .line 42
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 43
    .line 44
    .line 45
    move-result v1

    .line 46
    if-nez v1, :cond_5

    .line 47
    .line 48
    return v2

    .line 49
    :cond_5
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->title:Ljava/lang/String;

    .line 50
    .line 51
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->title:Ljava/lang/String;

    .line 52
    .line 53
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 54
    .line 55
    .line 56
    move-result v1

    .line 57
    if-nez v1, :cond_6

    .line 58
    .line 59
    return v2

    .line 60
    :cond_6
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->workspaceId:Ljava/lang/String;

    .line 61
    .line 62
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->workspaceId:Ljava/lang/String;

    .line 63
    .line 64
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 65
    .line 66
    .line 67
    move-result v1

    .line 68
    if-nez v1, :cond_7

    .line 69
    .line 70
    return v2

    .line 71
    :cond_7
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->lastTurn:Ljava/lang/Long;

    .line 72
    .line 73
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->lastTurn:Ljava/lang/Long;

    .line 74
    .line 75
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 76
    .line 77
    .line 78
    move-result v1

    .line 79
    if-nez v1, :cond_8

    .line 80
    .line 81
    return v2

    .line 82
    :cond_8
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->lastStatus:Ljava/lang/String;

    .line 83
    .line 84
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->lastStatus:Ljava/lang/String;

    .line 85
    .line 86
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 87
    .line 88
    .line 89
    move-result v1

    .line 90
    if-nez v1, :cond_9

    .line 91
    .line 92
    return v2

    .line 93
    :cond_9
    iget-wide v3, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->failureAt:J

    .line 94
    .line 95
    iget-wide v5, p1, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->failureAt:J

    .line 96
    .line 97
    cmp-long v1, v3, v5

    .line 98
    .line 99
    if-eqz v1, :cond_a

    .line 100
    .line 101
    return v2

    .line 102
    :cond_a
    iget-wide v3, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->lastTurnEndedAt:J

    .line 103
    .line 104
    iget-wide p0, p1, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->lastTurnEndedAt:J

    .line 105
    .line 106
    cmp-long p0, v3, p0

    .line 107
    .line 108
    if-eqz p0, :cond_b

    .line 109
    .line 110
    return v2

    .line 111
    :cond_b
    return v0
.end method

.method public final getCompleted()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->completed:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getFailureAt()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->failureAt:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getFailureTurn()Ljava/lang/Long;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->failureTurn:Ljava/lang/Long;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLastStatus()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->lastStatus:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLastTurn()Ljava/lang/Long;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->lastTurn:Ljava/lang/Long;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLastTurnEndedAt()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->lastTurnEndedAt:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getPending()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->pending:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getRunning()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->running:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getTitle()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->title:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getWorkspaceId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->workspaceId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->running:Z

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Boolean;->hashCode(Z)I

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
    iget-boolean v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->completed:Z

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->failureTurn:Ljava/lang/Long;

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
    invoke-virtual {v2}, Ljava/lang/Object;->hashCode()I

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
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->pending:Ljava/lang/String;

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
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->title:Ljava/lang/String;

    .line 42
    .line 43
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 44
    .line 45
    .line 46
    move-result v0

    .line 47
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->workspaceId:Ljava/lang/String;

    .line 48
    .line 49
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 50
    .line 51
    .line 52
    move-result v0

    .line 53
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->lastTurn:Ljava/lang/Long;

    .line 54
    .line 55
    if-nez v2, :cond_2

    .line 56
    .line 57
    move v2, v3

    .line 58
    goto :goto_2

    .line 59
    :cond_2
    invoke-virtual {v2}, Ljava/lang/Object;->hashCode()I

    .line 60
    .line 61
    .line 62
    move-result v2

    .line 63
    :goto_2
    add-int/2addr v0, v2

    .line 64
    mul-int/2addr v0, v1

    .line 65
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->lastStatus:Ljava/lang/String;

    .line 66
    .line 67
    if-eqz v2, :cond_3

    .line 68
    .line 69
    invoke-virtual {v2}, Ljava/lang/String;->hashCode()I

    .line 70
    .line 71
    .line 72
    move-result v3

    .line 73
    :cond_3
    add-int/2addr v0, v3

    .line 74
    mul-int/2addr v0, v1

    .line 75
    iget-wide v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->failureAt:J

    .line 76
    .line 77
    invoke-static {v0, v1, v2, v3}, Lc70;->c(IIJ)I

    .line 78
    .line 79
    .line 80
    move-result v0

    .line 81
    iget-wide v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->lastTurnEndedAt:J

    .line 82
    .line 83
    invoke-static {v1, v2}, Ljava/lang/Long;->hashCode(J)I

    .line 84
    .line 85
    .line 86
    move-result p0

    .line 87
    add-int/2addr p0, v0

    .line 88
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 13

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->running:Z

    .line 2
    .line 3
    iget-boolean v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->completed:Z

    .line 4
    .line 5
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->failureTurn:Ljava/lang/Long;

    .line 6
    .line 7
    iget-object v3, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->pending:Ljava/lang/String;

    .line 8
    .line 9
    iget-object v4, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->title:Ljava/lang/String;

    .line 10
    .line 11
    iget-object v5, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->workspaceId:Ljava/lang/String;

    .line 12
    .line 13
    iget-object v6, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->lastTurn:Ljava/lang/Long;

    .line 14
    .line 15
    iget-object v7, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->lastStatus:Ljava/lang/String;

    .line 16
    .line 17
    iget-wide v8, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->failureAt:J

    .line 18
    .line 19
    iget-wide v10, p0, Lcom/dsh/mobile/TaskKeepAliveService$SessionState;->lastTurnEndedAt:J

    .line 20
    .line 21
    new-instance p0, Ljava/lang/StringBuilder;

    .line 22
    .line 23
    const-string v12, "SessionState(running="

    .line 24
    .line 25
    invoke-direct {p0, v12}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    const-string v0, ", completed="

    .line 32
    .line 33
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    invoke-virtual {p0, v1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    const-string v0, ", failureTurn="

    .line 40
    .line 41
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 42
    .line 43
    .line 44
    invoke-virtual {p0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    const-string v0, ", pending="

    .line 48
    .line 49
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 50
    .line 51
    .line 52
    invoke-virtual {p0, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 53
    .line 54
    .line 55
    const-string v0, ", title="

    .line 56
    .line 57
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 58
    .line 59
    .line 60
    const-string v0, ", workspaceId="

    .line 61
    .line 62
    const-string v1, ", lastTurn="

    .line 63
    .line 64
    invoke-static {p0, v4, v0, v5, v1}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 65
    .line 66
    .line 67
    invoke-virtual {p0, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 68
    .line 69
    .line 70
    const-string v0, ", lastStatus="

    .line 71
    .line 72
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 73
    .line 74
    .line 75
    invoke-virtual {p0, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 76
    .line 77
    .line 78
    const-string v0, ", failureAt="

    .line 79
    .line 80
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 81
    .line 82
    .line 83
    invoke-virtual {p0, v8, v9}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 84
    .line 85
    .line 86
    const-string v0, ", lastTurnEndedAt="

    .line 87
    .line 88
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 89
    .line 90
    .line 91
    invoke-virtual {p0, v10, v11}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 92
    .line 93
    .line 94
    const-string v0, ")"

    .line 95
    .line 96
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 97
    .line 98
    .line 99
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object p0

    .line 103
    return-object p0
.end method
