.class public final Lcom/dsh/mobile/ActionTraceMainSampler;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private currentRun:D

.field private final mainThread:Ljava/lang/Thread;

.field private scheduler:Ljava/util/concurrent/ScheduledExecutorService;

.field private final window:Lcom/dsh/mobile/ActionTraceStallWindow;


# direct methods
.method public constructor <init>(Ljava/lang/Thread;)V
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
    iput-object p1, p0, Lcom/dsh/mobile/ActionTraceMainSampler;->mainThread:Ljava/lang/Thread;

    .line 8
    .line 9
    new-instance p1, Lcom/dsh/mobile/ActionTraceStallWindow;

    .line 10
    .line 11
    invoke-direct {p1}, Lcom/dsh/mobile/ActionTraceStallWindow;-><init>()V

    .line 12
    .line 13
    .line 14
    iput-object p1, p0, Lcom/dsh/mobile/ActionTraceMainSampler;->window:Lcom/dsh/mobile/ActionTraceStallWindow;

    .line 15
    .line 16
    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/ActionTraceMainSampler;D)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/ActionTraceMainSampler;->start$lambda$1$0(Lcom/dsh/mobile/ActionTraceMainSampler;D)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic b(Ljava/lang/Runnable;)Ljava/lang/Thread;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/ActionTraceMainSampler;->start$lambda$0(Ljava/lang/Runnable;)Ljava/lang/Thread;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final start$lambda$0(Ljava/lang/Runnable;)Ljava/lang/Thread;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/Thread;

    .line 2
    .line 3
    const-string v1, "dsh-main-trace"

    .line 4
    .line 5
    invoke-direct {v0, p0, v1}, Ljava/lang/Thread;-><init>(Ljava/lang/Runnable;Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    const/4 p0, 0x1

    .line 9
    invoke-virtual {v0, p0}, Ljava/lang/Thread;->setDaemon(Z)V

    .line 10
    .line 11
    .line 12
    return-object v0
.end method

.method private static final start$lambda$1$0(Lcom/dsh/mobile/ActionTraceMainSampler;D)V
    .locals 15

    .line 1
    sget-object v0, Lcom/dsh/mobile/ActionTraceRecorder;->INSTANCE:Lcom/dsh/mobile/ActionTraceRecorder;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/dsh/mobile/ActionTraceRecorder;->now()D

    .line 4
    .line 5
    .line 6
    move-result-wide v6

    .line 7
    iget-object v1, p0, Lcom/dsh/mobile/ActionTraceMainSampler;->window:Lcom/dsh/mobile/ActionTraceStallWindow;

    .line 8
    .line 9
    move-wide/from16 v11, p1

    .line 10
    .line 11
    invoke-virtual {v1, v11, v12, v6, v7}, Lcom/dsh/mobile/ActionTraceStallWindow;->take(DD)Li12;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    if-eqz v1, :cond_0

    .line 16
    .line 17
    iget-object p0, p0, Lcom/dsh/mobile/ActionTraceMainSampler;->mainThread:Ljava/lang/Thread;

    .line 18
    .line 19
    invoke-static {p0}, Lcom/dsh/mobile/ActionTraceMainSamplerKt;->actionTraceThreadStack(Ljava/lang/Thread;)Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    invoke-virtual {v0}, Lcom/dsh/mobile/ActionTraceRecorder;->now()D

    .line 24
    .line 25
    .line 26
    move-result-wide v2

    .line 27
    iget-object v4, v1, Li12;->W:Ljava/lang/Object;

    .line 28
    .line 29
    check-cast v4, Ljava/lang/Number;

    .line 30
    .line 31
    invoke-virtual {v4}, Ljava/lang/Number;->doubleValue()D

    .line 32
    .line 33
    .line 34
    move-result-wide v4

    .line 35
    iget-object v1, v1, Li12;->X:Ljava/lang/Object;

    .line 36
    .line 37
    check-cast v1, Ljava/lang/Number;

    .line 38
    .line 39
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    int-to-double v8, v1

    .line 44
    sub-double/2addr v2, v6

    .line 45
    new-instance v1, Ljava/lang/StringBuilder;

    .line 46
    .line 47
    const-string v10, "captureMs="

    .line 48
    .line 49
    invoke-direct {v1, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    invoke-virtual {v1, v2, v3}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 53
    .line 54
    .line 55
    const-string v2, " "

    .line 56
    .line 57
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 58
    .line 59
    .line 60
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 61
    .line 62
    .line 63
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 64
    .line 65
    .line 66
    move-result-object v10

    .line 67
    const/16 v13, 0x10

    .line 68
    .line 69
    const/4 v14, 0x0

    .line 70
    const-string v1, "native:main-stack"

    .line 71
    .line 72
    move-wide v2, v4

    .line 73
    move-wide v4, v8

    .line 74
    const-wide/16 v8, 0x0

    .line 75
    .line 76
    invoke-static/range {v0 .. v14}, Lcom/dsh/mobile/ActionTraceRecorder;->record$default(Lcom/dsh/mobile/ActionTraceRecorder;Ljava/lang/String;DDDDLjava/lang/String;DILjava/lang/Object;)V

    .line 77
    .line 78
    .line 79
    :cond_0
    return-void
.end method


# virtual methods
.method public final frame(DD)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/ActionTraceMainSampler;->window:Lcom/dsh/mobile/ActionTraceStallWindow;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/dsh/mobile/ActionTraceStallWindow;->frame(DD)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final pause(Z)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/ActionTraceMainSampler;->window:Lcom/dsh/mobile/ActionTraceStallWindow;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/ActionTraceStallWindow;->pause(Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final declared-synchronized start(D)V
    .locals 9

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iput-wide p1, p0, Lcom/dsh/mobile/ActionTraceMainSampler;->currentRun:D

    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/ActionTraceMainSampler;->scheduler:Ljava/util/concurrent/ScheduledExecutorService;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-interface {v0}, Ljava/util/concurrent/ExecutorService;->shutdownNow()Ljava/util/List;

    .line 9
    .line 10
    .line 11
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/ActionTraceMainSampler;->window:Lcom/dsh/mobile/ActionTraceStallWindow;

    .line 12
    .line 13
    invoke-virtual {v0, p1, p2}, Lcom/dsh/mobile/ActionTraceStallWindow;->start(D)V

    .line 14
    .line 15
    .line 16
    new-instance v0, Ln2;

    .line 17
    .line 18
    const/4 v1, 0x0

    .line 19
    invoke-direct {v0, v1}, Ln2;-><init>(B)V

    .line 20
    .line 21
    .line 22
    invoke-static {v0}, Ljava/util/concurrent/Executors;->newSingleThreadScheduledExecutor(Ljava/util/concurrent/ThreadFactory;)Ljava/util/concurrent/ScheduledExecutorService;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    new-instance v3, Lo2;

    .line 27
    .line 28
    invoke-direct {v3, p0, p1, p2, v1}, Lo2;-><init>(Ljava/lang/Object;DB)V

    .line 29
    .line 30
    .line 31
    sget-object v8, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 32
    .line 33
    const-wide/16 v4, 0x32

    .line 34
    .line 35
    const-wide/16 v6, 0x32

    .line 36
    .line 37
    invoke-interface/range {v2 .. v8}, Ljava/util/concurrent/ScheduledExecutorService;->scheduleWithFixedDelay(Ljava/lang/Runnable;JJLjava/util/concurrent/TimeUnit;)Ljava/util/concurrent/ScheduledFuture;

    .line 38
    .line 39
    .line 40
    iput-object v2, p0, Lcom/dsh/mobile/ActionTraceMainSampler;->scheduler:Ljava/util/concurrent/ScheduledExecutorService;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 41
    .line 42
    monitor-exit p0

    .line 43
    return-void

    .line 44
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 45
    throw p1

    .line 46
    :catchall_0
    move-exception v0

    .line 47
    move-object p1, v0

    .line 48
    goto :goto_0
.end method

.method public final declared-synchronized stop(D)V
    .locals 2

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-wide v0, p0, Lcom/dsh/mobile/ActionTraceMainSampler;->currentRun:D
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 3
    .line 4
    cmpg-double v0, p1, v0

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    monitor-exit p0

    .line 9
    return-void

    .line 10
    :cond_0
    const-wide/16 v0, 0x0

    .line 11
    .line 12
    :try_start_1
    iput-wide v0, p0, Lcom/dsh/mobile/ActionTraceMainSampler;->currentRun:D

    .line 13
    .line 14
    iget-object v0, p0, Lcom/dsh/mobile/ActionTraceMainSampler;->window:Lcom/dsh/mobile/ActionTraceStallWindow;

    .line 15
    .line 16
    invoke-virtual {v0, p1, p2}, Lcom/dsh/mobile/ActionTraceStallWindow;->stop(D)V

    .line 17
    .line 18
    .line 19
    iget-object p1, p0, Lcom/dsh/mobile/ActionTraceMainSampler;->scheduler:Ljava/util/concurrent/ScheduledExecutorService;

    .line 20
    .line 21
    if-eqz p1, :cond_1

    .line 22
    .line 23
    invoke-interface {p1}, Ljava/util/concurrent/ExecutorService;->shutdownNow()Ljava/util/List;

    .line 24
    .line 25
    .line 26
    :cond_1
    const/4 p1, 0x0

    .line 27
    iput-object p1, p0, Lcom/dsh/mobile/ActionTraceMainSampler;->scheduler:Ljava/util/concurrent/ScheduledExecutorService;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 28
    .line 29
    monitor-exit p0

    .line 30
    return-void

    .line 31
    :goto_0
    :try_start_2
    monitor-exit p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 32
    throw p1

    .line 33
    :catchall_0
    move-exception p1

    .line 34
    goto :goto_0
.end method
