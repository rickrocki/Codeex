.class final Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/TaskKeepAliveService;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "PollSnapshot"
.end annotation


# instance fields
.field private final activeBaseIndex:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation
.end field

.field private final configs:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;",
            ">;"
        }
    .end annotation
.end field

.field private final generation:J

.field private final legacyInstances:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private final revisions:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private final seenEndedAt:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;"
        }
    .end annotation
.end field

.field private final seenTurns:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;"
        }
    .end annotation
.end field

.field private final states:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/dsh/mobile/TaskKeepAliveService$SessionState;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(JLjava/util/List;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Set;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(J",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/dsh/mobile/TaskKeepAliveService$SessionState;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Integer;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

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
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 23
    .line 24
    .line 25
    iput-wide p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->generation:J

    .line 26
    .line 27
    iput-object p3, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->configs:Ljava/util/List;

    .line 28
    .line 29
    iput-object p4, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->states:Ljava/util/Map;

    .line 30
    .line 31
    iput-object p5, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->seenTurns:Ljava/util/Map;

    .line 32
    .line 33
    iput-object p6, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->seenEndedAt:Ljava/util/Map;

    .line 34
    .line 35
    iput-object p7, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->activeBaseIndex:Ljava/util/Map;

    .line 36
    .line 37
    iput-object p8, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->revisions:Ljava/util/Map;

    .line 38
    .line 39
    iput-object p9, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->legacyInstances:Ljava/util/Set;

    .line 40
    .line 41
    return-void
.end method

.method public static synthetic copy$default(Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;JLjava/util/List;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Set;ILjava/lang/Object;)Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;
    .locals 10

    .line 1
    move/from16 v0, p10

    .line 2
    .line 3
    and-int/lit8 v1, v0, 0x1

    .line 4
    .line 5
    if-eqz v1, :cond_0

    .line 6
    .line 7
    iget-wide p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->generation:J

    .line 8
    .line 9
    :cond_0
    move-wide v1, p1

    .line 10
    and-int/lit8 p1, v0, 0x2

    .line 11
    .line 12
    if-eqz p1, :cond_1

    .line 13
    .line 14
    iget-object p3, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->configs:Ljava/util/List;

    .line 15
    .line 16
    :cond_1
    move-object v3, p3

    .line 17
    and-int/lit8 p1, v0, 0x4

    .line 18
    .line 19
    if-eqz p1, :cond_2

    .line 20
    .line 21
    iget-object p4, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->states:Ljava/util/Map;

    .line 22
    .line 23
    :cond_2
    move-object v4, p4

    .line 24
    and-int/lit8 p1, v0, 0x8

    .line 25
    .line 26
    if-eqz p1, :cond_3

    .line 27
    .line 28
    iget-object p5, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->seenTurns:Ljava/util/Map;

    .line 29
    .line 30
    :cond_3
    move-object v5, p5

    .line 31
    and-int/lit8 p1, v0, 0x10

    .line 32
    .line 33
    if-eqz p1, :cond_4

    .line 34
    .line 35
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->seenEndedAt:Ljava/util/Map;

    .line 36
    .line 37
    move-object v6, p1

    .line 38
    goto :goto_0

    .line 39
    :cond_4
    move-object/from16 v6, p6

    .line 40
    .line 41
    :goto_0
    and-int/lit8 p1, v0, 0x20

    .line 42
    .line 43
    if-eqz p1, :cond_5

    .line 44
    .line 45
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->activeBaseIndex:Ljava/util/Map;

    .line 46
    .line 47
    move-object v7, p1

    .line 48
    goto :goto_1

    .line 49
    :cond_5
    move-object/from16 v7, p7

    .line 50
    .line 51
    :goto_1
    and-int/lit8 p1, v0, 0x40

    .line 52
    .line 53
    if-eqz p1, :cond_6

    .line 54
    .line 55
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->revisions:Ljava/util/Map;

    .line 56
    .line 57
    move-object v8, p1

    .line 58
    goto :goto_2

    .line 59
    :cond_6
    move-object/from16 v8, p8

    .line 60
    .line 61
    :goto_2
    and-int/lit16 p1, v0, 0x80

    .line 62
    .line 63
    if-eqz p1, :cond_7

    .line 64
    .line 65
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->legacyInstances:Ljava/util/Set;

    .line 66
    .line 67
    move-object v9, p1

    .line 68
    :goto_3
    move-object v0, p0

    .line 69
    goto :goto_4

    .line 70
    :cond_7
    move-object/from16 v9, p9

    .line 71
    .line 72
    goto :goto_3

    .line 73
    :goto_4
    invoke-virtual/range {v0 .. v9}, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->copy(JLjava/util/List;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Set;)Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;

    .line 74
    .line 75
    .line 76
    move-result-object p0

    .line 77
    return-object p0
.end method


# virtual methods
.method public final component1()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->generation:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component2()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->configs:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Ljava/util/Map;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/dsh/mobile/TaskKeepAliveService$SessionState;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->states:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()Ljava/util/Map;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->seenTurns:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component5()Ljava/util/Map;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->seenEndedAt:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component6()Ljava/util/Map;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->activeBaseIndex:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component7()Ljava/util/Map;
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
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->revisions:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component8()Ljava/util/Set;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->legacyInstances:Ljava/util/Set;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(JLjava/util/List;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Set;)Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(J",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/dsh/mobile/TaskKeepAliveService$SessionState;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Integer;",
            ">;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;)",
            "Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;"
        }
    .end annotation

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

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
    new-instance p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;

    .line 23
    .line 24
    invoke-direct/range {p0 .. p9}, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;-><init>(JLjava/util/List;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/Set;)V

    .line 25
    .line 26
    .line 27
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
    instance-of v1, p1, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;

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
    check-cast p1, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;

    .line 12
    .line 13
    iget-wide v3, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->generation:J

    .line 14
    .line 15
    iget-wide v5, p1, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->generation:J

    .line 16
    .line 17
    cmp-long v1, v3, v5

    .line 18
    .line 19
    if-eqz v1, :cond_2

    .line 20
    .line 21
    return v2

    .line 22
    :cond_2
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->configs:Ljava/util/List;

    .line 23
    .line 24
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->configs:Ljava/util/List;

    .line 25
    .line 26
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 27
    .line 28
    .line 29
    move-result v1

    .line 30
    if-nez v1, :cond_3

    .line 31
    .line 32
    return v2

    .line 33
    :cond_3
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->states:Ljava/util/Map;

    .line 34
    .line 35
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->states:Ljava/util/Map;

    .line 36
    .line 37
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    move-result v1

    .line 41
    if-nez v1, :cond_4

    .line 42
    .line 43
    return v2

    .line 44
    :cond_4
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->seenTurns:Ljava/util/Map;

    .line 45
    .line 46
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->seenTurns:Ljava/util/Map;

    .line 47
    .line 48
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 49
    .line 50
    .line 51
    move-result v1

    .line 52
    if-nez v1, :cond_5

    .line 53
    .line 54
    return v2

    .line 55
    :cond_5
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->seenEndedAt:Ljava/util/Map;

    .line 56
    .line 57
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->seenEndedAt:Ljava/util/Map;

    .line 58
    .line 59
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 60
    .line 61
    .line 62
    move-result v1

    .line 63
    if-nez v1, :cond_6

    .line 64
    .line 65
    return v2

    .line 66
    :cond_6
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->activeBaseIndex:Ljava/util/Map;

    .line 67
    .line 68
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->activeBaseIndex:Ljava/util/Map;

    .line 69
    .line 70
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 71
    .line 72
    .line 73
    move-result v1

    .line 74
    if-nez v1, :cond_7

    .line 75
    .line 76
    return v2

    .line 77
    :cond_7
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->revisions:Ljava/util/Map;

    .line 78
    .line 79
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->revisions:Ljava/util/Map;

    .line 80
    .line 81
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 82
    .line 83
    .line 84
    move-result v1

    .line 85
    if-nez v1, :cond_8

    .line 86
    .line 87
    return v2

    .line 88
    :cond_8
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->legacyInstances:Ljava/util/Set;

    .line 89
    .line 90
    iget-object p1, p1, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->legacyInstances:Ljava/util/Set;

    .line 91
    .line 92
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 93
    .line 94
    .line 95
    move-result p0

    .line 96
    if-nez p0, :cond_9

    .line 97
    .line 98
    return v2

    .line 99
    :cond_9
    return v0
.end method

.method public final getActiveBaseIndex()Ljava/util/Map;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->activeBaseIndex:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getConfigs()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->configs:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getGeneration()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->generation:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getLegacyInstances()Ljava/util/Set;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->legacyInstances:Ljava/util/Set;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getRevisions()Ljava/util/Map;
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
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->revisions:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSeenEndedAt()Ljava/util/Map;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->seenEndedAt:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSeenTurns()Ljava/util/Map;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->seenTurns:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getStates()Ljava/util/Map;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Lcom/dsh/mobile/TaskKeepAliveService$SessionState;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->states:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->generation:J

    .line 2
    .line 3
    invoke-static {v0, v1}, Ljava/lang/Long;->hashCode(J)I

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
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->configs:Ljava/util/List;

    .line 11
    .line 12
    invoke-static {v0, v1, v2}, Lc70;->d(IILjava/util/List;)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->states:Ljava/util/Map;

    .line 17
    .line 18
    invoke-static {v2, v0, v1}, Les2;->d(Ljava/util/Map;II)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->seenTurns:Ljava/util/Map;

    .line 23
    .line 24
    invoke-static {v2, v0, v1}, Les2;->d(Ljava/util/Map;II)I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->seenEndedAt:Ljava/util/Map;

    .line 29
    .line 30
    invoke-static {v2, v0, v1}, Les2;->d(Ljava/util/Map;II)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->activeBaseIndex:Ljava/util/Map;

    .line 35
    .line 36
    invoke-static {v2, v0, v1}, Les2;->d(Ljava/util/Map;II)I

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->revisions:Ljava/util/Map;

    .line 41
    .line 42
    invoke-static {v2, v0, v1}, Les2;->d(Ljava/util/Map;II)I

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->legacyInstances:Ljava/util/Set;

    .line 47
    .line 48
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 49
    .line 50
    .line 51
    move-result p0

    .line 52
    add-int/2addr p0, v0

    .line 53
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 10

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->generation:J

    .line 2
    .line 3
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->configs:Ljava/util/List;

    .line 4
    .line 5
    iget-object v3, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->states:Ljava/util/Map;

    .line 6
    .line 7
    iget-object v4, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->seenTurns:Ljava/util/Map;

    .line 8
    .line 9
    iget-object v5, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->seenEndedAt:Ljava/util/Map;

    .line 10
    .line 11
    iget-object v6, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->activeBaseIndex:Ljava/util/Map;

    .line 12
    .line 13
    iget-object v7, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->revisions:Ljava/util/Map;

    .line 14
    .line 15
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;->legacyInstances:Ljava/util/Set;

    .line 16
    .line 17
    new-instance v8, Ljava/lang/StringBuilder;

    .line 18
    .line 19
    const-string v9, "PollSnapshot(generation="

    .line 20
    .line 21
    invoke-direct {v8, v9}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {v8, v0, v1}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    const-string v0, ", configs="

    .line 28
    .line 29
    invoke-virtual {v8, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    invoke-virtual {v8, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    const-string v0, ", states="

    .line 36
    .line 37
    invoke-virtual {v8, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    invoke-virtual {v8, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string v0, ", seenTurns="

    .line 44
    .line 45
    invoke-virtual {v8, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    invoke-virtual {v8, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 49
    .line 50
    .line 51
    const-string v0, ", seenEndedAt="

    .line 52
    .line 53
    invoke-virtual {v8, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 54
    .line 55
    .line 56
    invoke-virtual {v8, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 57
    .line 58
    .line 59
    const-string v0, ", activeBaseIndex="

    .line 60
    .line 61
    invoke-virtual {v8, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 62
    .line 63
    .line 64
    invoke-virtual {v8, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 65
    .line 66
    .line 67
    const-string v0, ", revisions="

    .line 68
    .line 69
    invoke-virtual {v8, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 70
    .line 71
    .line 72
    invoke-virtual {v8, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 73
    .line 74
    .line 75
    const-string v0, ", legacyInstances="

    .line 76
    .line 77
    invoke-virtual {v8, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 78
    .line 79
    .line 80
    invoke-virtual {v8, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 81
    .line 82
    .line 83
    const-string p0, ")"

    .line 84
    .line 85
    invoke-virtual {v8, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 86
    .line 87
    .line 88
    invoke-virtual {v8}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 89
    .line 90
    .line 91
    move-result-object p0

    .line 92
    return-object p0
.end method
