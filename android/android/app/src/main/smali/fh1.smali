.class public final Lfh1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ljava/util/concurrent/ExecutorService;

.field public final b:Leh1;

.field public final c:Ldh1;

.field public final d:Ldh1;

.field public e:Ldl0;

.field public f:I

.field public g:I

.field public h:J

.field public i:J


# direct methods
.method public constructor <init>(Ljava/util/concurrent/ExecutorService;Leh1;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lfh1;->a:Ljava/util/concurrent/ExecutorService;

    .line 5
    .line 6
    iput-object p2, p0, Lfh1;->b:Leh1;

    .line 7
    .line 8
    new-instance p1, Ldh1;

    .line 9
    .line 10
    const/4 p2, 0x0

    .line 11
    invoke-direct {p1, p0, p2}, Ldh1;-><init>(Lfh1;B)V

    .line 12
    .line 13
    .line 14
    iput-object p1, p0, Lfh1;->c:Ldh1;

    .line 15
    .line 16
    new-instance p1, Ldh1;

    .line 17
    .line 18
    const/4 v0, 0x1

    .line 19
    invoke-direct {p1, p0, v0}, Ldh1;-><init>(Lfh1;B)V

    .line 20
    .line 21
    .line 22
    iput-object p1, p0, Lfh1;->d:Ldh1;

    .line 23
    .line 24
    const/4 p1, 0x0

    .line 25
    iput-object p1, p0, Lfh1;->e:Ldl0;

    .line 26
    .line 27
    iput p2, p0, Lfh1;->f:I

    .line 28
    .line 29
    iput v0, p0, Lfh1;->g:I

    .line 30
    .line 31
    const-wide/16 p1, 0x0

    .line 32
    .line 33
    iput-wide p1, p0, Lfh1;->h:J

    .line 34
    .line 35
    iput-wide p1, p0, Lfh1;->i:J

    .line 36
    .line 37
    return-void
.end method

.method public static e(Ldl0;I)Z
    .locals 3

    .line 1
    and-int/lit8 v0, p1, 0x1

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x1

    .line 5
    if-ne v0, v2, :cond_0

    .line 6
    .line 7
    move v0, v2

    .line 8
    goto :goto_0

    .line 9
    :cond_0
    move v0, v1

    .line 10
    :goto_0
    if-nez v0, :cond_2

    .line 11
    .line 12
    const/4 v0, 0x4

    .line 13
    and-int/2addr p1, v0

    .line 14
    if-ne p1, v0, :cond_1

    .line 15
    .line 16
    move p1, v2

    .line 17
    goto :goto_1

    .line 18
    :cond_1
    move p1, v1

    .line 19
    :goto_1
    if-nez p1, :cond_2

    .line 20
    .line 21
    invoke-static {p0}, Ldl0;->x(Ldl0;)Z

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    if-nez p0, :cond_2

    .line 26
    .line 27
    return v1

    .line 28
    :cond_2
    return v2
.end method


# virtual methods
.method public final a(J)V
    .locals 2

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    cmp-long v0, p1, v0

    .line 4
    .line 5
    iget-object p0, p0, Lfh1;->d:Ldh1;

    .line 6
    .line 7
    if-lez v0, :cond_1

    .line 8
    .line 9
    sget-object v0, Lzh3;->b:Ljava/util/concurrent/ScheduledExecutorService;

    .line 10
    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    invoke-static {}, Ljava/util/concurrent/Executors;->newSingleThreadScheduledExecutor()Ljava/util/concurrent/ScheduledExecutorService;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    sput-object v0, Lzh3;->b:Ljava/util/concurrent/ScheduledExecutorService;

    .line 18
    .line 19
    :cond_0
    sget-object v1, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 20
    .line 21
    invoke-interface {v0, p0, p1, p2, v1}, Ljava/util/concurrent/ScheduledExecutorService;->schedule(Ljava/lang/Runnable;JLjava/util/concurrent/TimeUnit;)Ljava/util/concurrent/ScheduledFuture;

    .line 22
    .line 23
    .line 24
    return-void

    .line 25
    :cond_1
    invoke-virtual {p0}, Ldh1;->run()V

    .line 26
    .line 27
    .line 28
    return-void
.end method

.method public final b(J)J
    .locals 4

    .line 1
    iget v0, p0, Lfh1;->f:I

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    and-int/2addr v0, v1

    .line 5
    if-ne v0, v1, :cond_0

    .line 6
    .line 7
    return-wide p1

    .line 8
    :cond_0
    iget-wide v0, p0, Lfh1;->i:J

    .line 9
    .line 10
    const-wide/16 v2, 0x64

    .line 11
    .line 12
    add-long/2addr v0, v2

    .line 13
    invoke-static {v0, v1, p1, p2}, Ljava/lang/Math;->max(JJ)J

    .line 14
    .line 15
    .line 16
    move-result-wide p0

    .line 17
    return-wide p0
.end method

.method public final c()V
    .locals 6

    .line 1
    invoke-static {}, Landroid/os/SystemClock;->uptimeMillis()J

    .line 2
    .line 3
    .line 4
    move-result-wide v0

    .line 5
    monitor-enter p0

    .line 6
    :try_start_0
    iget v2, p0, Lfh1;->g:I

    .line 7
    .line 8
    const/4 v3, 0x4

    .line 9
    const/4 v4, 0x1

    .line 10
    if-ne v2, v3, :cond_0

    .line 11
    .line 12
    invoke-virtual {p0, v0, v1}, Lfh1;->b(J)J

    .line 13
    .line 14
    .line 15
    move-result-wide v2

    .line 16
    iput-wide v0, p0, Lfh1;->h:J

    .line 17
    .line 18
    const/4 v5, 0x2

    .line 19
    iput v5, p0, Lfh1;->g:I

    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    iput v4, p0, Lfh1;->g:I

    .line 23
    .line 24
    const-wide/16 v2, 0x0

    .line 25
    .line 26
    const/4 v4, 0x0

    .line 27
    :goto_0
    monitor-exit p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 28
    if-eqz v4, :cond_1

    .line 29
    .line 30
    sub-long/2addr v2, v0

    .line 31
    invoke-virtual {p0, v2, v3}, Lfh1;->a(J)V

    .line 32
    .line 33
    .line 34
    :cond_1
    return-void

    .line 35
    :goto_1
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 36
    throw v0

    .line 37
    :catchall_0
    move-exception v0

    .line 38
    goto :goto_1
.end method

.method public final d()Z
    .locals 8

    .line 1
    invoke-static {}, Landroid/os/SystemClock;->uptimeMillis()J

    .line 2
    .line 3
    .line 4
    move-result-wide v0

    .line 5
    monitor-enter p0

    .line 6
    :try_start_0
    iget-object v2, p0, Lfh1;->e:Ldl0;

    .line 7
    .line 8
    iget v3, p0, Lfh1;->f:I

    .line 9
    .line 10
    invoke-static {v2, v3}, Lfh1;->e(Ldl0;I)Z

    .line 11
    .line 12
    .line 13
    move-result v2

    .line 14
    const/4 v3, 0x0

    .line 15
    if-nez v2, :cond_0

    .line 16
    .line 17
    monitor-exit p0

    .line 18
    return v3

    .line 19
    :cond_0
    iget v2, p0, Lfh1;->g:I

    .line 20
    .line 21
    invoke-static {v2}, Lc70;->w(I)I

    .line 22
    .line 23
    .line 24
    move-result v2

    .line 25
    const/4 v4, 0x2

    .line 26
    const/4 v5, 0x1

    .line 27
    if-eqz v2, :cond_2

    .line 28
    .line 29
    if-ne v2, v4, :cond_1

    .line 30
    .line 31
    const/4 v2, 0x4

    .line 32
    iput v2, p0, Lfh1;->g:I

    .line 33
    .line 34
    :cond_1
    const-wide/16 v6, 0x0

    .line 35
    .line 36
    goto :goto_0

    .line 37
    :cond_2
    invoke-virtual {p0, v0, v1}, Lfh1;->b(J)J

    .line 38
    .line 39
    .line 40
    move-result-wide v6

    .line 41
    iput-wide v0, p0, Lfh1;->h:J

    .line 42
    .line 43
    iput v4, p0, Lfh1;->g:I

    .line 44
    .line 45
    move v3, v5

    .line 46
    :goto_0
    monitor-exit p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 47
    if-eqz v3, :cond_3

    .line 48
    .line 49
    sub-long/2addr v6, v0

    .line 50
    invoke-virtual {p0, v6, v7}, Lfh1;->a(J)V

    .line 51
    .line 52
    .line 53
    :cond_3
    return v5

    .line 54
    :goto_1
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 55
    throw v0

    .line 56
    :catchall_0
    move-exception v0

    .line 57
    goto :goto_1
.end method

.method public final f(Ldl0;I)Z
    .locals 1

    .line 1
    invoke-static {p1, p2}, Lfh1;->e(Ldl0;I)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x0

    .line 8
    return p0

    .line 9
    :cond_0
    monitor-enter p0

    .line 10
    :try_start_0
    iget-object v0, p0, Lfh1;->e:Ldl0;

    .line 11
    .line 12
    invoke-static {p1}, Ldl0;->d(Ldl0;)Ldl0;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    iput-object p1, p0, Lfh1;->e:Ldl0;

    .line 17
    .line 18
    iput p2, p0, Lfh1;->f:I

    .line 19
    .line 20
    monitor-exit p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 21
    invoke-static {v0}, Ldl0;->e(Ldl0;)V

    .line 22
    .line 23
    .line 24
    const/4 p0, 0x1

    .line 25
    return p0

    .line 26
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 27
    throw p1

    .line 28
    :catchall_0
    move-exception p1

    .line 29
    goto :goto_0
.end method
