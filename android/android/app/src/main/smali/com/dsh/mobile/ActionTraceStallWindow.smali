.class public final Lcom/dsh/mobile/ActionTraceStallWindow;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private gapSamples:I

.field private lastFrame:D

.field private paused:Z

.field private run:D

.field private sampledAt:D

.field private total:I


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final declared-synchronized frame(DD)V
    .locals 2

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-wide v0, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->run:D

    .line 3
    .line 4
    cmpg-double p1, v0, p1

    .line 5
    .line 6
    if-nez p1, :cond_0

    .line 7
    .line 8
    iget-boolean p1, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->paused:Z

    .line 9
    .line 10
    if-nez p1, :cond_0

    .line 11
    .line 12
    iput-wide p3, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->lastFrame:D

    .line 13
    .line 14
    const-wide/16 p1, 0x0

    .line 15
    .line 16
    iput-wide p1, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->sampledAt:D

    .line 17
    .line 18
    const/4 p1, 0x0

    .line 19
    iput p1, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->gapSamples:I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 20
    .line 21
    monitor-exit p0

    .line 22
    return-void

    .line 23
    :cond_0
    monitor-exit p0

    .line 24
    return-void

    .line 25
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 26
    throw p1

    .line 27
    :catchall_0
    move-exception p1

    .line 28
    goto :goto_0
.end method

.method public final declared-synchronized pause(Z)V
    .locals 2

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iput-boolean p1, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->paused:Z

    .line 3
    .line 4
    const-wide/16 v0, 0x0

    .line 5
    .line 6
    iput-wide v0, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->lastFrame:D

    .line 7
    .line 8
    const/4 p1, 0x0

    .line 9
    iput p1, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->gapSamples:I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 10
    .line 11
    monitor-exit p0

    .line 12
    return-void

    .line 13
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 14
    throw p1

    .line 15
    :catchall_0
    move-exception p1

    .line 16
    goto :goto_0
.end method

.method public final declared-synchronized start(D)V
    .locals 0

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iput-wide p1, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->run:D

    .line 3
    .line 4
    const-wide/16 p1, 0x0

    .line 5
    .line 6
    iput-wide p1, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->lastFrame:D

    .line 7
    .line 8
    iput-wide p1, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->sampledAt:D

    .line 9
    .line 10
    const/4 p1, 0x0

    .line 11
    iput p1, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->gapSamples:I

    .line 12
    .line 13
    iput p1, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->total:I

    .line 14
    .line 15
    iput-boolean p1, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->paused:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 16
    .line 17
    monitor-exit p0

    .line 18
    return-void

    .line 19
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 20
    throw p1

    .line 21
    :catchall_0
    move-exception p1

    .line 22
    goto :goto_0
.end method

.method public final declared-synchronized stop(D)V
    .locals 2

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-wide v0, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->run:D

    .line 3
    .line 4
    cmpg-double p1, v0, p1

    .line 5
    .line 6
    if-nez p1, :cond_0

    .line 7
    .line 8
    const-wide/16 p1, 0x0

    .line 9
    .line 10
    iput-wide p1, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->run:D

    .line 11
    .line 12
    iput-wide p1, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->lastFrame:D
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 13
    .line 14
    :cond_0
    monitor-exit p0

    .line 15
    return-void

    .line 16
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 17
    throw p1

    .line 18
    :catchall_0
    move-exception p1

    .line 19
    goto :goto_0
.end method

.method public final declared-synchronized take(DD)Li12;
    .locals 10
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(DD)",
            "Li12;"
        }
    .end annotation

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-boolean v0, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->paused:Z

    .line 3
    .line 4
    const/4 v1, 0x0

    .line 5
    if-nez v0, :cond_1

    .line 6
    .line 7
    iget-wide v2, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->run:D

    .line 8
    .line 9
    const-wide/16 v4, 0x0

    .line 10
    .line 11
    cmpg-double v0, v2, v4

    .line 12
    .line 13
    if-eqz v0, :cond_1

    .line 14
    .line 15
    cmpg-double p1, p1, v2

    .line 16
    .line 17
    if-nez p1, :cond_1

    .line 18
    .line 19
    iget-wide p1, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->lastFrame:D

    .line 20
    .line 21
    cmpg-double v0, p1, v4

    .line 22
    .line 23
    if-eqz v0, :cond_1

    .line 24
    .line 25
    sub-double v2, p3, p1

    .line 26
    .line 27
    const-wide/high16 v6, 0x4059000000000000L    # 100.0

    .line 28
    .line 29
    cmpg-double v0, v2, v6

    .line 30
    .line 31
    if-ltz v0, :cond_1

    .line 32
    .line 33
    iget v0, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->gapSamples:I

    .line 34
    .line 35
    const/4 v2, 0x3

    .line 36
    if-ge v0, v2, :cond_1

    .line 37
    .line 38
    iget v2, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->total:I

    .line 39
    .line 40
    const/16 v3, 0x78

    .line 41
    .line 42
    if-ge v2, v3, :cond_1

    .line 43
    .line 44
    iget-wide v8, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->sampledAt:D
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 45
    .line 46
    cmpg-double v3, v8, v4

    .line 47
    .line 48
    if-eqz v3, :cond_0

    .line 49
    .line 50
    sub-double v3, p3, v8

    .line 51
    .line 52
    cmpg-double v3, v3, v6

    .line 53
    .line 54
    if-gez v3, :cond_0

    .line 55
    .line 56
    monitor-exit p0

    .line 57
    return-object v1

    .line 58
    :cond_0
    :try_start_1
    iput-wide p3, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->sampledAt:D

    .line 59
    .line 60
    add-int/lit8 v0, v0, 0x1

    .line 61
    .line 62
    iput v0, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->gapSamples:I

    .line 63
    .line 64
    add-int/lit8 v2, v2, 0x1

    .line 65
    .line 66
    iput v2, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->total:I

    .line 67
    .line 68
    new-instance v0, Li12;

    .line 69
    .line 70
    sub-double/2addr p3, p1

    .line 71
    invoke-static {p3, p4}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 72
    .line 73
    .line 74
    move-result-object p1

    .line 75
    iget p2, p0, Lcom/dsh/mobile/ActionTraceStallWindow;->gapSamples:I

    .line 76
    .line 77
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 78
    .line 79
    .line 80
    move-result-object p2

    .line 81
    invoke-direct {v0, p1, p2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 82
    .line 83
    .line 84
    monitor-exit p0

    .line 85
    return-object v0

    .line 86
    :cond_1
    monitor-exit p0

    .line 87
    return-object v1

    .line 88
    :goto_0
    :try_start_2
    monitor-exit p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 89
    throw p1

    .line 90
    :catchall_0
    move-exception p1

    .line 91
    goto :goto_0
.end method
