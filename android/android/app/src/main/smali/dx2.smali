.class public final Ldx2;
.super Lqd0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic c:Lex2;


# direct methods
.method public constructor <init>(Lex2;Ly50;)V
    .locals 0

    .line 1
    iput-object p1, p0, Ldx2;->c:Lex2;

    .line 2
    .line 3
    invoke-direct {p0, p2}, Lqd0;-><init>(Ly50;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final b()V
    .locals 1

    .line 1
    iget-object v0, p0, Lqd0;->b:Ly50;

    .line 2
    .line 3
    check-cast v0, Ldh;

    .line 4
    .line 5
    invoke-virtual {v0}, Ldh;->a()V

    .line 6
    .line 7
    .line 8
    invoke-virtual {p0}, Ldx2;->j()V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public final d(Ljava/lang/Throwable;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lqd0;->b:Ly50;

    .line 2
    .line 3
    check-cast v0, Ldh;

    .line 4
    .line 5
    invoke-virtual {v0, p1}, Ldh;->c(Ljava/lang/Throwable;)V

    .line 6
    .line 7
    .line 8
    invoke-virtual {p0}, Ldx2;->j()V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public final f(ILjava/lang/Object;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lqd0;->b:Ly50;

    .line 2
    .line 3
    check-cast v0, Ldh;

    .line 4
    .line 5
    invoke-virtual {v0, p1, p2}, Ldh;->e(ILjava/lang/Object;)V

    .line 6
    .line 7
    .line 8
    const/4 p2, 0x1

    .line 9
    and-int/2addr p1, p2

    .line 10
    if-eq p1, p2, :cond_0

    .line 11
    .line 12
    const/4 p2, 0x0

    .line 13
    :cond_0
    if-eqz p2, :cond_1

    .line 14
    .line 15
    invoke-virtual {p0}, Ldx2;->j()V

    .line 16
    .line 17
    .line 18
    :cond_1
    return-void
.end method

.method public final j()V
    .locals 7

    .line 1
    iget-object v0, p0, Ldx2;->c:Lex2;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object v1, p0, Ldx2;->c:Lex2;

    .line 5
    .line 6
    iget-object v1, v1, Lex2;->c:Ljava/util/concurrent/ConcurrentLinkedQueue;

    .line 7
    .line 8
    invoke-virtual {v1}, Ljava/util/concurrent/ConcurrentLinkedQueue;->poll()Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    check-cast v1, Landroid/util/Pair;

    .line 13
    .line 14
    if-nez v1, :cond_0

    .line 15
    .line 16
    iget-object v2, p0, Ldx2;->c:Lex2;

    .line 17
    .line 18
    iget-wide v3, v2, Lex2;->b:J

    .line 19
    .line 20
    const-wide/16 v5, 0x1

    .line 21
    .line 22
    sub-long/2addr v3, v5

    .line 23
    iput-wide v3, v2, Lex2;->b:J

    .line 24
    .line 25
    :cond_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 26
    if-eqz v1, :cond_1

    .line 27
    .line 28
    iget-object v0, p0, Ldx2;->c:Lex2;

    .line 29
    .line 30
    iget-object v0, v0, Lex2;->d:Ljava/util/concurrent/ExecutorService;

    .line 31
    .line 32
    new-instance v2, Lyz0;

    .line 33
    .line 34
    const/16 v3, 0x12

    .line 35
    .line 36
    const/4 v4, 0x0

    .line 37
    invoke-direct {v2, p0, v1, v3, v4}, Lyz0;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 38
    .line 39
    .line 40
    invoke-interface {v0, v2}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 41
    .line 42
    .line 43
    :cond_1
    return-void

    .line 44
    :goto_0
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 45
    throw p0

    .line 46
    :catchall_0
    move-exception p0

    .line 47
    goto :goto_0
.end method
