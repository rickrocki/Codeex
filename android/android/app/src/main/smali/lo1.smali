.class public final Llo1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lp23;


# instance fields
.field public final W:Lot;

.field public final X:Loo2;

.field public final Y:Ly33;

.field public Z:Lv23;

.field public final a0:Z

.field public volatile b0:Z

.field public volatile c0:Z

.field public final d0:Ljava/util/concurrent/atomic/AtomicInteger;

.field public final e0:Lbu1;

.field public final f0:Ljava/util/concurrent/atomic/AtomicInteger;

.field public g0:Lp30;

.field public h0:Lad0;


# direct methods
.method public constructor <init>(Lot;Loo2;Ly33;Lm30;)V
    .locals 2

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Llo1;->W:Lot;

    .line 14
    .line 15
    iput-object p2, p0, Llo1;->X:Loo2;

    .line 16
    .line 17
    iput-object p3, p0, Llo1;->Y:Ly33;

    .line 18
    .line 19
    const/4 p2, 0x0

    .line 20
    if-eqz p1, :cond_0

    .line 21
    .line 22
    sget-object v0, Lot;->i:Lnt;

    .line 23
    .line 24
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    invoke-static {p1}, Lnt;->d(Lot;)Z

    .line 28
    .line 29
    .line 30
    move-result p1

    .line 31
    const/4 v0, 0x1

    .line 32
    if-eq p1, v0, :cond_1

    .line 33
    .line 34
    :cond_0
    move v0, p2

    .line 35
    :cond_1
    iput-boolean v0, p0, Llo1;->a0:Z

    .line 36
    .line 37
    new-instance p1, Ljava/util/concurrent/atomic/AtomicInteger;

    .line 38
    .line 39
    invoke-direct {p1, p2}, Ljava/util/concurrent/atomic/AtomicInteger;-><init>(I)V

    .line 40
    .line 41
    .line 42
    iput-object p1, p0, Llo1;->d0:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 43
    .line 44
    new-instance p1, Lbu1;

    .line 45
    .line 46
    const/4 p2, -0x1

    .line 47
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 48
    .line 49
    .line 50
    move-result-object v1

    .line 51
    invoke-direct {p1, v1}, Landroidx/lifecycle/b;-><init>(Ljava/lang/Object;)V

    .line 52
    .line 53
    .line 54
    iput-object p1, p0, Llo1;->e0:Lbu1;

    .line 55
    .line 56
    new-instance p1, Ljava/util/concurrent/atomic/AtomicInteger;

    .line 57
    .line 58
    invoke-direct {p1, p2}, Ljava/util/concurrent/atomic/AtomicInteger;-><init>(I)V

    .line 59
    .line 60
    .line 61
    iput-object p1, p0, Llo1;->f0:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 62
    .line 63
    if-eqz v0, :cond_2

    .line 64
    .line 65
    new-instance p1, Ljo1;

    .line 66
    .line 67
    invoke-direct {p1, p0}, Ljo1;-><init>(Llo1;)V

    .line 68
    .line 69
    .line 70
    iget-object p0, p3, Ly33;->d:Lx33;

    .line 71
    .line 72
    invoke-virtual {p4, p1, p0}, Lm30;->a(Lfd2;Ljava/util/concurrent/Executor;)V

    .line 73
    .line 74
    .line 75
    :cond_2
    return-void
.end method


# virtual methods
.method public final a()Lp30;
    .locals 2

    .line 1
    sget-object v0, Ln13;->a:Ln13;

    .line 2
    .line 3
    iget-boolean v1, p0, Llo1;->a0:Z

    .line 4
    .line 5
    if-eqz v1, :cond_1

    .line 6
    .line 7
    iget-boolean v1, p0, Llo1;->b0:Z

    .line 8
    .line 9
    if-eqz v1, :cond_1

    .line 10
    .line 11
    iget-object v1, p0, Llo1;->d0:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 12
    .line 13
    invoke-virtual {v1}, Ljava/util/concurrent/atomic/AtomicInteger;->getAndIncrement()I

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    if-nez v1, :cond_0

    .line 18
    .line 19
    const/4 v0, 0x1

    .line 20
    iput-boolean v0, p0, Llo1;->c0:Z

    .line 21
    .line 22
    iget-object p0, p0, Llo1;->X:Loo2;

    .line 23
    .line 24
    iget-object v0, p0, Loo2;->Z:Ljava/lang/Object;

    .line 25
    .line 26
    monitor-enter v0

    .line 27
    const/4 v1, 0x0

    .line 28
    :try_start_0
    iput-object v1, p0, Loo2;->h0:Ljava/lang/Integer;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 29
    .line 30
    monitor-exit v0

    .line 31
    invoke-virtual {p0}, Loo2;->f()Lp30;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    return-object p0

    .line 36
    :catchall_0
    move-exception p0

    .line 37
    monitor-exit v0

    .line 38
    throw p0

    .line 39
    :cond_0
    invoke-static {v0}, Lhy3;->a(Ljava/lang/Object;)Lp30;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    return-object p0

    .line 44
    :cond_1
    invoke-static {v0}, Lhy3;->a(Ljava/lang/Object;)Lp30;

    .line 45
    .line 46
    .line 47
    move-result-object p0

    .line 48
    return-object p0
.end method

.method public final b(Lv23;)V
    .locals 1

    .line 1
    iput-object p1, p0, Llo1;->Z:Lv23;

    .line 2
    .line 3
    iget-boolean v0, p0, Llo1;->b0:Z

    .line 4
    .line 5
    if-eqz v0, :cond_1

    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    if-eqz p1, :cond_0

    .line 9
    .line 10
    const/4 p1, 0x1

    .line 11
    invoke-virtual {p0, p1, v0}, Llo1;->g(ZZ)Lp30;

    .line 12
    .line 13
    .line 14
    return-void

    .line 15
    :cond_0
    iget-object p1, p0, Llo1;->e0:Lbu1;

    .line 16
    .line 17
    invoke-virtual {p0, p1, v0}, Llo1;->f(Lbu1;I)V

    .line 18
    .line 19
    .line 20
    :cond_1
    return-void
.end method

.method public final c()I
    .locals 4

    .line 1
    iget-object v0, p0, Llo1;->X:Loo2;

    .line 2
    .line 3
    iget-object v1, v0, Loo2;->Z:Ljava/lang/Object;

    .line 4
    .line 5
    monitor-enter v1

    .line 6
    :try_start_0
    iget v2, v0, Loo2;->d0:I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 7
    .line 8
    monitor-exit v1

    .line 9
    iget-object v1, v0, Loo2;->Z:Ljava/lang/Object;

    .line 10
    .line 11
    monitor-enter v1

    .line 12
    :try_start_1
    iget-boolean v3, v0, Loo2;->f0:Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 13
    .line 14
    monitor-exit v1

    .line 15
    const/4 v1, 0x0

    .line 16
    invoke-virtual {v0, v2, v3, v1}, Loo2;->d(IZLjava/lang/Integer;)I

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    iget-object p0, p0, Llo1;->W:Lot;

    .line 21
    .line 22
    if-eqz p0, :cond_0

    .line 23
    .line 24
    invoke-static {p0, v0}, Lwk2;->e(Lot;I)I

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    return p0

    .line 29
    :cond_0
    return v0

    .line 30
    :catchall_0
    move-exception p0

    .line 31
    monitor-exit v1

    .line 32
    throw p0

    .line 33
    :catchall_1
    move-exception p0

    .line 34
    monitor-exit v1

    .line 35
    throw p0
.end method

.method public final d(Ljava/util/List;)V
    .locals 4

    .line 1
    iget-boolean v0, p0, Llo1;->a0:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    invoke-interface {p1}, Ljava/util/List;->isEmpty()Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-eqz v0, :cond_1

    .line 11
    .line 12
    sget-object p1, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 13
    .line 14
    invoke-static {p1}, Lhy3;->a(Ljava/lang/Object;)Lp30;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    iput-object p1, p0, Llo1;->h0:Lad0;

    .line 19
    .line 20
    return-void

    .line 21
    :cond_1
    iget-object v0, p0, Llo1;->Y:Ly33;

    .line 22
    .line 23
    iget-object v0, v0, Ly33;->e:Ln60;

    .line 24
    .line 25
    new-instance v1, Llc;

    .line 26
    .line 27
    const/16 v2, 0x9

    .line 28
    .line 29
    const/4 v3, 0x0

    .line 30
    invoke-direct {v1, p0, p1, v3, v2}, Llc;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 31
    .line 32
    .line 33
    const/4 p1, 0x3

    .line 34
    invoke-static {v0, v3, v1, p1}, Lwv3;->a(Lp70;Lg70;Lkotlin/jvm/functions/Function2;I)Lbd0;

    .line 35
    .line 36
    .line 37
    move-result-object p1

    .line 38
    iput-object p1, p0, Llo1;->h0:Lad0;

    .line 39
    .line 40
    return-void
.end method

.method public final e()Lp30;
    .locals 3

    .line 1
    sget-object v0, Ln13;->a:Ln13;

    .line 2
    .line 3
    iget-boolean v1, p0, Llo1;->a0:Z

    .line 4
    .line 5
    if-nez v1, :cond_0

    .line 6
    .line 7
    invoke-static {v0}, Lhy3;->a(Ljava/lang/Object;)Lp30;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0

    .line 12
    :cond_0
    iget-object v1, p0, Llo1;->d0:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 13
    .line 14
    invoke-virtual {v1}, Ljava/util/concurrent/atomic/AtomicInteger;->decrementAndGet()I

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    if-gtz v1, :cond_1

    .line 19
    .line 20
    iget-object v1, p0, Llo1;->d0:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 21
    .line 22
    const/4 v2, 0x0

    .line 23
    invoke-virtual {v1, v2}, Ljava/util/concurrent/atomic/AtomicInteger;->set(I)V

    .line 24
    .line 25
    .line 26
    iput-boolean v2, p0, Llo1;->c0:Z

    .line 27
    .line 28
    iget-boolean v1, p0, Llo1;->b0:Z

    .line 29
    .line 30
    if-eqz v1, :cond_1

    .line 31
    .line 32
    iget-object p0, p0, Llo1;->X:Loo2;

    .line 33
    .line 34
    const/4 v0, 0x6

    .line 35
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 36
    .line 37
    .line 38
    move-result-object v0

    .line 39
    iget-object v1, p0, Loo2;->Z:Ljava/lang/Object;

    .line 40
    .line 41
    monitor-enter v1

    .line 42
    :try_start_0
    iput-object v0, p0, Loo2;->h0:Ljava/lang/Integer;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 43
    .line 44
    monitor-exit v1

    .line 45
    invoke-virtual {p0}, Loo2;->f()Lp30;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    return-object p0

    .line 50
    :catchall_0
    move-exception p0

    .line 51
    monitor-exit v1

    .line 52
    throw p0

    .line 53
    :cond_1
    invoke-static {v0}, Lhy3;->a(Ljava/lang/Object;)Lp30;

    .line 54
    .line 55
    .line 56
    move-result-object p0

    .line 57
    return-object p0
.end method

.method public final f(Lbu1;I)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Llo1;->c0:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    const/4 v0, -0x1

    .line 6
    if-ne p2, v0, :cond_0

    .line 7
    .line 8
    const/4 p2, 0x0

    .line 9
    :cond_0
    iget-object p0, p0, Llo1;->f0:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 10
    .line 11
    invoke-virtual {p0, p2}, Ljava/util/concurrent/atomic/AtomicInteger;->getAndSet(I)I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    if-eq p0, p2, :cond_2

    .line 16
    .line 17
    invoke-static {}, Lny3;->b()Z

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    if-eqz p0, :cond_1

    .line 22
    .line 23
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    invoke-virtual {p1, p0}, Landroidx/lifecycle/b;->j(Ljava/lang/Object;)V

    .line 28
    .line 29
    .line 30
    return-void

    .line 31
    :cond_1
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    invoke-virtual {p1, p0}, Lbu1;->k(Ljava/lang/Object;)V

    .line 36
    .line 37
    .line 38
    :cond_2
    return-void
.end method

.method public final g(ZZ)Lp30;
    .locals 8

    .line 1
    const-string v0, "CXCP"

    .line 2
    .line 3
    invoke-static {v0}, Lzi3;->f(Ljava/lang/String;)Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    new-instance v1, Ljava/lang/StringBuilder;

    .line 10
    .line 11
    const-string v2, "LowLightBoostControl#setLowLightBoostAsync: lowLightBoost = "

    .line 12
    .line 13
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v1

    .line 23
    invoke-static {v0, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 24
    .line 25
    .line 26
    :cond_0
    new-instance v5, Lp30;

    .line 27
    .line 28
    invoke-direct {v5}, Lp30;-><init>()V

    .line 29
    .line 30
    .line 31
    iget-boolean v0, p0, Llo1;->a0:Z

    .line 32
    .line 33
    if-nez v0, :cond_1

    .line 34
    .line 35
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 36
    .line 37
    const-string p1, "Low Light Boost is not supported!"

    .line 38
    .line 39
    invoke-direct {p0, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    invoke-virtual {v5, p0}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 43
    .line 44
    .line 45
    return-object v5

    .line 46
    :cond_1
    iget-object v0, p0, Llo1;->Y:Ly33;

    .line 47
    .line 48
    iget-object v0, v0, Ly33;->e:Ln60;

    .line 49
    .line 50
    new-instance v2, Lr80;

    .line 51
    .line 52
    const/4 v3, 0x0

    .line 53
    move-object v4, p0

    .line 54
    move v6, p1

    .line 55
    move v7, p2

    .line 56
    invoke-direct/range {v2 .. v7}, Lr80;-><init>(Lq60;Llo1;Lp30;ZZ)V

    .line 57
    .line 58
    .line 59
    const/4 p0, 0x3

    .line 60
    const/4 p1, 0x0

    .line 61
    invoke-static {v0, p1, p1, v2, p0}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 62
    .line 63
    .line 64
    return-object v5
.end method

.method public final reset()V
    .locals 3

    .line 1
    iget-object v0, p0, Llo1;->d0:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-virtual {v0, v1}, Ljava/util/concurrent/atomic/AtomicInteger;->set(I)V

    .line 5
    .line 6
    .line 7
    iput-boolean v1, p0, Llo1;->c0:Z

    .line 8
    .line 9
    iget-object v0, p0, Llo1;->g0:Lp30;

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    const-string v2, "There is a new enableLowLightBoost being set"

    .line 14
    .line 15
    invoke-static {v0, v2}, Lc70;->q(Lp30;Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    :cond_0
    const/4 v0, 0x0

    .line 19
    iput-object v0, p0, Llo1;->g0:Lp30;

    .line 20
    .line 21
    const/4 v0, 0x1

    .line 22
    invoke-virtual {p0, v1, v0}, Llo1;->g(ZZ)Lp30;

    .line 23
    .line 24
    .line 25
    return-void
.end method
