.class public final Lcom/dsh/mobile/ActionTraceRecorder;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/ActionTraceRecorder$Row;
    }
.end annotation


# static fields
.field public static final INSTANCE:Lcom/dsh/mobile/ActionTraceRecorder;

.field private static center:Z

.field private static dropped:I

.field private static nanos:J

.field private static final rows:Lpa;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lpa;"
        }
    .end annotation
.end field

.field private static run:D

.field private static wall:D


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/dsh/mobile/ActionTraceRecorder;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/dsh/mobile/ActionTraceRecorder;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/dsh/mobile/ActionTraceRecorder;->INSTANCE:Lcom/dsh/mobile/ActionTraceRecorder;

    .line 7
    .line 8
    new-instance v0, Lpa;

    .line 9
    .line 10
    invoke-direct {v0}, Lpa;-><init>()V

    .line 11
    .line 12
    .line 13
    sput-object v0, Lcom/dsh/mobile/ActionTraceRecorder;->rows:Lpa;

    .line 14
    .line 15
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic record$default(Lcom/dsh/mobile/ActionTraceRecorder;Ljava/lang/String;DDDDLjava/lang/String;DILjava/lang/Object;)V
    .locals 9

    .line 1
    and-int/lit8 v0, p13, 0x2

    .line 2
    .line 3
    const-wide/16 v1, 0x0

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    move-wide p2, v1

    .line 8
    :cond_0
    and-int/lit8 v0, p13, 0x4

    .line 9
    .line 10
    if-eqz v0, :cond_1

    .line 11
    .line 12
    move-wide v3, v1

    .line 13
    goto :goto_0

    .line 14
    :cond_1
    move-wide v3, p4

    .line 15
    :goto_0
    and-int/lit8 v0, p13, 0x8

    .line 16
    .line 17
    if-eqz v0, :cond_2

    .line 18
    .line 19
    invoke-virtual {p0}, Lcom/dsh/mobile/ActionTraceRecorder;->now()D

    .line 20
    .line 21
    .line 22
    move-result-wide v5

    .line 23
    goto :goto_1

    .line 24
    :cond_2
    move-wide v5, p6

    .line 25
    :goto_1
    and-int/lit8 v0, p13, 0x10

    .line 26
    .line 27
    if-nez v0, :cond_3

    .line 28
    .line 29
    move-wide/from16 v1, p8

    .line 30
    .line 31
    :cond_3
    and-int/lit8 v0, p13, 0x20

    .line 32
    .line 33
    if-eqz v0, :cond_4

    .line 34
    .line 35
    const-string v0, ""

    .line 36
    .line 37
    goto :goto_2

    .line 38
    :cond_4
    move-object/from16 v0, p10

    .line 39
    .line 40
    :goto_2
    and-int/lit8 v7, p13, 0x40

    .line 41
    .line 42
    if-eqz v7, :cond_5

    .line 43
    .line 44
    sget-wide v7, Lcom/dsh/mobile/ActionTraceRecorder;->run:D

    .line 45
    .line 46
    move-wide/from16 p13, v7

    .line 47
    .line 48
    :goto_3
    move-wide p4, p2

    .line 49
    move-object/from16 p12, v0

    .line 50
    .line 51
    move-wide/from16 p10, v1

    .line 52
    .line 53
    move-wide p6, v3

    .line 54
    move-wide/from16 p8, v5

    .line 55
    .line 56
    move-object p2, p0

    .line 57
    move-object p3, p1

    .line 58
    goto :goto_4

    .line 59
    :cond_5
    move-wide/from16 p13, p11

    .line 60
    .line 61
    goto :goto_3

    .line 62
    :goto_4
    invoke-virtual/range {p2 .. p14}, Lcom/dsh/mobile/ActionTraceRecorder;->record(Ljava/lang/String;DDDDLjava/lang/String;D)V

    .line 63
    .line 64
    .line 65
    return-void
.end method


# virtual methods
.method public final drain(DZ)Lcom/facebook/react/bridge/WritableMap;
    .locals 8

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    sget-wide v0, Lcom/dsh/mobile/ActionTraceRecorder;->run:D

    .line 3
    .line 4
    sget-object v2, Lcom/dsh/mobile/ActionTraceRecorder;->INSTANCE:Lcom/dsh/mobile/ActionTraceRecorder;

    .line 5
    .line 6
    invoke-virtual {v2}, Lcom/dsh/mobile/ActionTraceRecorder;->now()D

    .line 7
    .line 8
    .line 9
    move-result-wide v2

    .line 10
    sget v4, Lcom/dsh/mobile/ActionTraceRecorder;->dropped:I

    .line 11
    .line 12
    sget-wide v5, Lcom/dsh/mobile/ActionTraceRecorder;->run:D

    .line 13
    .line 14
    cmpg-double v5, p1, v5

    .line 15
    .line 16
    if-nez v5, :cond_0

    .line 17
    .line 18
    sget-object v5, Lcom/dsh/mobile/ActionTraceRecorder;->rows:Lpa;

    .line 19
    .line 20
    invoke-static {v5}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 21
    .line 22
    .line 23
    move-result-object v5

    .line 24
    goto :goto_0

    .line 25
    :cond_0
    sget-object v5, Lvk0;->W:Lvk0;

    .line 26
    .line 27
    :goto_0
    sget-wide v6, Lcom/dsh/mobile/ActionTraceRecorder;->run:D

    .line 28
    .line 29
    cmpg-double p1, p1, v6

    .line 30
    .line 31
    if-nez p1, :cond_1

    .line 32
    .line 33
    sget-object p1, Lcom/dsh/mobile/ActionTraceRecorder;->rows:Lpa;

    .line 34
    .line 35
    invoke-virtual {p1}, Lpa;->clear()V

    .line 36
    .line 37
    .line 38
    if-eqz p3, :cond_1

    .line 39
    .line 40
    const-wide/16 p1, 0x0

    .line 41
    .line 42
    sput-wide p1, Lcom/dsh/mobile/ActionTraceRecorder;->run:D

    .line 43
    .line 44
    const/4 p1, 0x0

    .line 45
    sput-boolean p1, Lcom/dsh/mobile/ActionTraceRecorder;->center:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 46
    .line 47
    :cond_1
    monitor-exit p0

    .line 48
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    const-string p1, "run"

    .line 53
    .line 54
    invoke-interface {p0, p1, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 55
    .line 56
    .line 57
    const-string p1, "sentAt"

    .line 58
    .line 59
    invoke-interface {p0, p1, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 60
    .line 61
    .line 62
    const-string p1, "dropped"

    .line 63
    .line 64
    invoke-interface {p0, p1, v4}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 65
    .line 66
    .line 67
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createArray()Lcom/facebook/react/bridge/WritableArray;

    .line 68
    .line 69
    .line 70
    move-result-object p1

    .line 71
    invoke-interface {v5}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 72
    .line 73
    .line 74
    move-result-object p2

    .line 75
    :goto_1
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 76
    .line 77
    .line 78
    move-result p3

    .line 79
    if-eqz p3, :cond_2

    .line 80
    .line 81
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 82
    .line 83
    .line 84
    move-result-object p3

    .line 85
    check-cast p3, Lcom/dsh/mobile/ActionTraceRecorder$Row;

    .line 86
    .line 87
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 88
    .line 89
    .line 90
    move-result-object v0

    .line 91
    const-string v1, "at"

    .line 92
    .line 93
    invoke-virtual {p3}, Lcom/dsh/mobile/ActionTraceRecorder$Row;->getAt()D

    .line 94
    .line 95
    .line 96
    move-result-wide v2

    .line 97
    invoke-interface {v0, v1, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 98
    .line 99
    .line 100
    const-string v1, "tag"

    .line 101
    .line 102
    invoke-virtual {p3}, Lcom/dsh/mobile/ActionTraceRecorder$Row;->getTag()Ljava/lang/String;

    .line 103
    .line 104
    .line 105
    move-result-object v2

    .line 106
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 107
    .line 108
    .line 109
    const-string v1, "a"

    .line 110
    .line 111
    invoke-virtual {p3}, Lcom/dsh/mobile/ActionTraceRecorder$Row;->getA()D

    .line 112
    .line 113
    .line 114
    move-result-wide v2

    .line 115
    invoke-interface {v0, v1, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 116
    .line 117
    .line 118
    const-string v1, "b"

    .line 119
    .line 120
    invoke-virtual {p3}, Lcom/dsh/mobile/ActionTraceRecorder$Row;->getB()D

    .line 121
    .line 122
    .line 123
    move-result-wide v2

    .line 124
    invoke-interface {v0, v1, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 125
    .line 126
    .line 127
    const-string v1, "ms"

    .line 128
    .line 129
    invoke-virtual {p3}, Lcom/dsh/mobile/ActionTraceRecorder$Row;->getMs()D

    .line 130
    .line 131
    .line 132
    move-result-wide v2

    .line 133
    invoke-interface {v0, v1, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 134
    .line 135
    .line 136
    const-string v1, "detail"

    .line 137
    .line 138
    invoke-virtual {p3}, Lcom/dsh/mobile/ActionTraceRecorder$Row;->getDetail()Ljava/lang/String;

    .line 139
    .line 140
    .line 141
    move-result-object p3

    .line 142
    invoke-interface {v0, v1, p3}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 143
    .line 144
    .line 145
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/WritableArray;->pushMap(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 146
    .line 147
    .line 148
    goto :goto_1

    .line 149
    :cond_2
    const-string p2, "rows"

    .line 150
    .line 151
    invoke-interface {p0, p2, p1}, Lcom/facebook/react/bridge/WritableMap;->putArray(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 152
    .line 153
    .line 154
    return-object p0

    .line 155
    :catchall_0
    move-exception p1

    .line 156
    monitor-exit p0

    .line 157
    throw p1
.end method

.method public final declared-synchronized now()D
    .locals 6

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    sget-wide v0, Lcom/dsh/mobile/ActionTraceRecorder;->wall:D

    .line 3
    .line 4
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 5
    .line 6
    .line 7
    move-result-wide v2

    .line 8
    sget-wide v4, Lcom/dsh/mobile/ActionTraceRecorder;->nanos:J
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 9
    .line 10
    sub-long/2addr v2, v4

    .line 11
    long-to-double v2, v2

    .line 12
    const-wide v4, 0x412e848000000000L    # 1000000.0

    .line 13
    .line 14
    .line 15
    .line 16
    .line 17
    div-double/2addr v2, v4

    .line 18
    add-double/2addr v2, v0

    .line 19
    monitor-exit p0

    .line 20
    return-wide v2

    .line 21
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 22
    throw v0

    .line 23
    :catchall_0
    move-exception v0

    .line 24
    goto :goto_0
.end method

.method public final declared-synchronized record(Ljava/lang/String;DDDDLjava/lang/String;D)V
    .locals 12

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 3
    .line 4
    .line 5
    invoke-virtual/range {p10 .. p10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    sget-wide v0, Lcom/dsh/mobile/ActionTraceRecorder;->run:D

    .line 9
    .line 10
    const-wide/16 v2, 0x0

    .line 11
    .line 12
    cmpg-double v2, v0, v2

    .line 13
    .line 14
    if-eqz v2, :cond_2

    .line 15
    .line 16
    cmpg-double v0, p11, v0

    .line 17
    .line 18
    if-nez v0, :cond_2

    .line 19
    .line 20
    sget-boolean v0, Lcom/dsh/mobile/ActionTraceRecorder;->center:Z

    .line 21
    .line 22
    if-nez v0, :cond_0

    .line 23
    .line 24
    const-string v0, "native:ui-gap"

    .line 25
    .line 26
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 27
    .line 28
    .line 29
    move-result v0

    .line 30
    if-nez v0, :cond_0

    .line 31
    .line 32
    const-string v0, "native:main-stack"

    .line 33
    .line 34
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 35
    .line 36
    .line 37
    move-result v0

    .line 38
    if-eqz v0, :cond_2

    .line 39
    .line 40
    :cond_0
    sget-object v0, Lcom/dsh/mobile/ActionTraceRecorder;->rows:Lpa;

    .line 41
    .line 42
    invoke-virtual {v0}, Lpa;->b()I

    .line 43
    .line 44
    .line 45
    move-result v1

    .line 46
    const/16 v2, 0x7d0

    .line 47
    .line 48
    if-lt v1, v2, :cond_1

    .line 49
    .line 50
    invoke-virtual {v0}, Lpa;->removeFirst()Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    sget v1, Lcom/dsh/mobile/ActionTraceRecorder;->dropped:I

    .line 54
    .line 55
    add-int/lit8 v1, v1, 0x1

    .line 56
    .line 57
    sput v1, Lcom/dsh/mobile/ActionTraceRecorder;->dropped:I

    .line 58
    .line 59
    :cond_1
    new-instance v1, Lcom/dsh/mobile/ActionTraceRecorder$Row;

    .line 60
    .line 61
    move-object v4, p1

    .line 62
    move-wide v5, p2

    .line 63
    move-wide/from16 v7, p4

    .line 64
    .line 65
    move-wide/from16 v2, p6

    .line 66
    .line 67
    move-wide/from16 v9, p8

    .line 68
    .line 69
    move-object/from16 v11, p10

    .line 70
    .line 71
    invoke-direct/range {v1 .. v11}, Lcom/dsh/mobile/ActionTraceRecorder$Row;-><init>(DLjava/lang/String;DDDLjava/lang/String;)V

    .line 72
    .line 73
    .line 74
    invoke-virtual {v0, v1}, Lpa;->addLast(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 75
    .line 76
    .line 77
    monitor-exit p0

    .line 78
    return-void

    .line 79
    :cond_2
    monitor-exit p0

    .line 80
    return-void

    .line 81
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 82
    throw p1

    .line 83
    :catchall_0
    move-exception v0

    .line 84
    move-object p1, v0

    .line 85
    goto :goto_0
.end method

.method public final declared-synchronized start(DZ)V
    .locals 0

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    sput-wide p1, Lcom/dsh/mobile/ActionTraceRecorder;->run:D

    .line 3
    .line 4
    sput-boolean p3, Lcom/dsh/mobile/ActionTraceRecorder;->center:Z

    .line 5
    .line 6
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 7
    .line 8
    .line 9
    move-result-wide p1

    .line 10
    long-to-double p1, p1

    .line 11
    sput-wide p1, Lcom/dsh/mobile/ActionTraceRecorder;->wall:D

    .line 12
    .line 13
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 14
    .line 15
    .line 16
    move-result-wide p1

    .line 17
    sput-wide p1, Lcom/dsh/mobile/ActionTraceRecorder;->nanos:J

    .line 18
    .line 19
    sget-object p1, Lcom/dsh/mobile/ActionTraceRecorder;->rows:Lpa;

    .line 20
    .line 21
    invoke-virtual {p1}, Lpa;->clear()V

    .line 22
    .line 23
    .line 24
    const/4 p1, 0x0

    .line 25
    sput p1, Lcom/dsh/mobile/ActionTraceRecorder;->dropped:I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 26
    .line 27
    monitor-exit p0

    .line 28
    return-void

    .line 29
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 30
    throw p1

    .line 31
    :catchall_0
    move-exception p1

    .line 32
    goto :goto_0
.end method

.method public final declared-synchronized token()D
    .locals 2

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    sget-boolean v0, Lcom/dsh/mobile/ActionTraceRecorder;->center:Z

    .line 3
    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    sget-wide v0, Lcom/dsh/mobile/ActionTraceRecorder;->run:D
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 7
    .line 8
    goto :goto_0

    .line 9
    :cond_0
    const-wide/16 v0, 0x0

    .line 10
    .line 11
    :goto_0
    monitor-exit p0

    .line 12
    return-wide v0

    .line 13
    :goto_1
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 14
    throw v0

    .line 15
    :catchall_0
    move-exception v0

    .line 16
    goto :goto_1
.end method
