.class public final Ljb2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lvm;


# instance fields
.field public final W:Ltj0;

.field public final X:Lwn0;

.field public final Y:Lib2;

.field public final Z:Ljava/util/concurrent/atomic/AtomicBoolean;

.field public a0:Ljava/lang/Object;

.field public b0:Lgo0;

.field public c0:Lnb2;

.field public d0:Z

.field public e0:Lp4;

.field public f0:Z

.field public g0:Z

.field public h0:Z

.field public volatile i0:Z

.field public volatile j0:Lp4;

.field public volatile k0:Lnb2;

.field public final l0:Loy1;

.field public final m0:Lgd2;

.field public final n0:Z


# direct methods
.method public constructor <init>(Loy1;Lgd2;Z)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Ljb2;->l0:Loy1;

    .line 11
    .line 12
    iput-object p2, p0, Ljb2;->m0:Lgd2;

    .line 13
    .line 14
    iput-boolean p3, p0, Ljb2;->n0:Z

    .line 15
    .line 16
    iget-object p2, p1, Loy1;->X:Lh50;

    .line 17
    .line 18
    iget-object p2, p2, Lh50;->a:Ltj0;

    .line 19
    .line 20
    iput-object p2, p0, Ljb2;->W:Ltj0;

    .line 21
    .line 22
    iget-object p2, p1, Loy1;->a0:Lsr2;

    .line 23
    .line 24
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    iget-object p2, p2, Lsr2;->X:Ljava/lang/Object;

    .line 28
    .line 29
    check-cast p2, Lwn0;

    .line 30
    .line 31
    iput-object p2, p0, Ljb2;->X:Lwn0;

    .line 32
    .line 33
    new-instance p2, Lib2;

    .line 34
    .line 35
    invoke-direct {p2, p0}, Lib2;-><init>(Ljb2;)V

    .line 36
    .line 37
    .line 38
    iget p1, p1, Loy1;->t0:I

    .line 39
    .line 40
    int-to-long v0, p1

    .line 41
    sget-object p1, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 42
    .line 43
    invoke-virtual {p2, v0, v1, p1}, Llx2;->g(JLjava/util/concurrent/TimeUnit;)Llx2;

    .line 44
    .line 45
    .line 46
    iput-object p2, p0, Ljb2;->Y:Lib2;

    .line 47
    .line 48
    new-instance p1, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 49
    .line 50
    invoke-direct {p1}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>()V

    .line 51
    .line 52
    .line 53
    iput-object p1, p0, Ljb2;->Z:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 54
    .line 55
    const/4 p1, 0x1

    .line 56
    iput-boolean p1, p0, Ljb2;->h0:Z

    .line 57
    .line 58
    return-void
.end method


# virtual methods
.method public final a(Lnb2;)V
    .locals 2

    .line 1
    sget-object v0, Lh43;->a:[B

    .line 2
    .line 3
    iget-object v0, p0, Ljb2;->c0:Lnb2;

    .line 4
    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    iput-object p1, p0, Ljb2;->c0:Lnb2;

    .line 8
    .line 9
    iget-object p1, p1, Lnb2;->o:Ljava/util/ArrayList;

    .line 10
    .line 11
    new-instance v0, Lhb2;

    .line 12
    .line 13
    iget-object v1, p0, Ljb2;->a0:Ljava/lang/Object;

    .line 14
    .line 15
    invoke-direct {v0, p0, v1}, Lhb2;-><init>(Ljb2;Ljava/lang/Object;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {p1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :cond_0
    const-string p0, "Check failed."

    .line 23
    .line 24
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method public final b(Ljava/io/IOException;)Ljava/io/IOException;
    .locals 3

    .line 1
    sget-object v0, Lh43;->a:[B

    .line 2
    .line 3
    iget-object v0, p0, Ljb2;->c0:Lnb2;

    .line 4
    .line 5
    if-eqz v0, :cond_2

    .line 6
    .line 7
    monitor-enter v0

    .line 8
    :try_start_0
    invoke-virtual {p0}, Ljb2;->j()Ljava/net/Socket;

    .line 9
    .line 10
    .line 11
    move-result-object v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 12
    monitor-exit v0

    .line 13
    iget-object v2, p0, Ljb2;->c0:Lnb2;

    .line 14
    .line 15
    if-nez v2, :cond_1

    .line 16
    .line 17
    if-eqz v1, :cond_0

    .line 18
    .line 19
    invoke-static {v1}, Lh43;->d(Ljava/net/Socket;)V

    .line 20
    .line 21
    .line 22
    :cond_0
    iget-object v1, p0, Ljb2;->X:Lwn0;

    .line 23
    .line 24
    invoke-virtual {v1, p0, v0}, Lwn0;->connectionReleased(Lvm;Lg50;)V

    .line 25
    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_1
    if-eqz v1, :cond_2

    .line 29
    .line 30
    const-string p0, "Check failed."

    .line 31
    .line 32
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    const/4 p0, 0x0

    .line 36
    return-object p0

    .line 37
    :catchall_0
    move-exception p0

    .line 38
    monitor-exit v0

    .line 39
    throw p0

    .line 40
    :cond_2
    :goto_0
    iget-boolean v0, p0, Ljb2;->d0:Z

    .line 41
    .line 42
    if-nez v0, :cond_3

    .line 43
    .line 44
    iget-object v0, p0, Ljb2;->Y:Lib2;

    .line 45
    .line 46
    invoke-virtual {v0}, Lub;->j()Z

    .line 47
    .line 48
    .line 49
    move-result v0

    .line 50
    if-nez v0, :cond_4

    .line 51
    .line 52
    :cond_3
    move-object v0, p1

    .line 53
    goto :goto_1

    .line 54
    :cond_4
    new-instance v0, Ljava/io/InterruptedIOException;

    .line 55
    .line 56
    const-string v1, "timeout"

    .line 57
    .line 58
    invoke-direct {v0, v1}, Ljava/io/InterruptedIOException;-><init>(Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    if-eqz p1, :cond_5

    .line 62
    .line 63
    invoke-virtual {v0, p1}, Ljava/lang/Throwable;->initCause(Ljava/lang/Throwable;)Ljava/lang/Throwable;

    .line 64
    .line 65
    .line 66
    :cond_5
    :goto_1
    iget-object v1, p0, Ljb2;->X:Lwn0;

    .line 67
    .line 68
    if-eqz p1, :cond_6

    .line 69
    .line 70
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 71
    .line 72
    .line 73
    invoke-virtual {v1, p0, v0}, Lwn0;->callFailed(Lvm;Ljava/io/IOException;)V

    .line 74
    .line 75
    .line 76
    return-object v0

    .line 77
    :cond_6
    invoke-virtual {v1, p0}, Lwn0;->callEnd(Lvm;)V

    .line 78
    .line 79
    .line 80
    return-object v0
.end method

.method public final c()V
    .locals 1

    .line 1
    iget-boolean v0, p0, Ljb2;->i0:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    const/4 v0, 0x1

    .line 7
    iput-boolean v0, p0, Ljb2;->i0:Z

    .line 8
    .line 9
    iget-object v0, p0, Ljb2;->j0:Lp4;

    .line 10
    .line 11
    if-eqz v0, :cond_1

    .line 12
    .line 13
    iget-object v0, v0, Lp4;->b0:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast v0, Lfo0;

    .line 16
    .line 17
    invoke-interface {v0}, Lfo0;->cancel()V

    .line 18
    .line 19
    .line 20
    :cond_1
    iget-object v0, p0, Ljb2;->k0:Lnb2;

    .line 21
    .line 22
    if-eqz v0, :cond_2

    .line 23
    .line 24
    iget-object v0, v0, Lnb2;->b:Ljava/net/Socket;

    .line 25
    .line 26
    if-eqz v0, :cond_2

    .line 27
    .line 28
    invoke-static {v0}, Lh43;->d(Ljava/net/Socket;)V

    .line 29
    .line 30
    .line 31
    :cond_2
    iget-object v0, p0, Ljb2;->X:Lwn0;

    .line 32
    .line 33
    invoke-virtual {v0, p0}, Lwn0;->canceled(Lvm;)V

    .line 34
    .line 35
    .line 36
    return-void
.end method

.method public final clone()Ljava/lang/Object;
    .locals 3

    .line 1
    new-instance v0, Ljb2;

    .line 2
    .line 3
    iget-object v1, p0, Ljb2;->m0:Lgd2;

    .line 4
    .line 5
    iget-boolean v2, p0, Ljb2;->n0:Z

    .line 6
    .line 7
    iget-object p0, p0, Ljb2;->l0:Loy1;

    .line 8
    .line 9
    invoke-direct {v0, p0, v1, v2}, Ljb2;-><init>(Loy1;Lgd2;Z)V

    .line 10
    .line 11
    .line 12
    return-object v0
.end method

.method public final d(Lzm;)V
    .locals 4

    .line 1
    iget-object v0, p0, Ljb2;->Z:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x1

    .line 5
    invoke-virtual {v0, v1, v2}, Ljava/util/concurrent/atomic/AtomicBoolean;->compareAndSet(ZZ)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_5

    .line 10
    .line 11
    sget-object v0, Lx22;->a:Lx22;

    .line 12
    .line 13
    sget-object v0, Lx22;->a:Lx22;

    .line 14
    .line 15
    invoke-virtual {v0}, Lx22;->g()Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    iput-object v0, p0, Ljb2;->a0:Ljava/lang/Object;

    .line 20
    .line 21
    iget-object v0, p0, Ljb2;->X:Lwn0;

    .line 22
    .line 23
    invoke-virtual {v0, p0}, Lwn0;->callStart(Lvm;)V

    .line 24
    .line 25
    .line 26
    iget-object v0, p0, Ljb2;->l0:Loy1;

    .line 27
    .line 28
    iget-object v0, v0, Loy1;->W:Lfg0;

    .line 29
    .line 30
    new-instance v1, Lgb2;

    .line 31
    .line 32
    invoke-direct {v1, p0, p1}, Lgb2;-><init>(Ljb2;Lzm;)V

    .line 33
    .line 34
    .line 35
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    monitor-enter v0

    .line 39
    :try_start_0
    iget-object p1, v0, Lfg0;->d:Ljava/util/ArrayDeque;

    .line 40
    .line 41
    invoke-virtual {p1, v1}, Ljava/util/ArrayDeque;->add(Ljava/lang/Object;)Z

    .line 42
    .line 43
    .line 44
    iget-boolean p1, p0, Ljb2;->n0:Z

    .line 45
    .line 46
    if-nez p1, :cond_4

    .line 47
    .line 48
    iget-object p0, p0, Ljb2;->m0:Lgd2;

    .line 49
    .line 50
    iget-object p0, p0, Lgd2;->b:Ly41;

    .line 51
    .line 52
    iget-object p0, p0, Ly41;->e:Ljava/lang/String;

    .line 53
    .line 54
    iget-object p1, v0, Lfg0;->e:Ljava/util/ArrayDeque;

    .line 55
    .line 56
    invoke-virtual {p1}, Ljava/util/ArrayDeque;->iterator()Ljava/util/Iterator;

    .line 57
    .line 58
    .line 59
    move-result-object p1

    .line 60
    :cond_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 61
    .line 62
    .line 63
    move-result v2

    .line 64
    if-eqz v2, :cond_1

    .line 65
    .line 66
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    move-result-object v2

    .line 70
    check-cast v2, Lgb2;

    .line 71
    .line 72
    iget-object v3, v2, Lgb2;->Y:Ljb2;

    .line 73
    .line 74
    iget-object v3, v3, Ljb2;->m0:Lgd2;

    .line 75
    .line 76
    iget-object v3, v3, Lgd2;->b:Ly41;

    .line 77
    .line 78
    iget-object v3, v3, Ly41;->e:Ljava/lang/String;

    .line 79
    .line 80
    invoke-static {v3, p0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 81
    .line 82
    .line 83
    move-result v3

    .line 84
    if-eqz v3, :cond_0

    .line 85
    .line 86
    goto :goto_0

    .line 87
    :cond_1
    iget-object p1, v0, Lfg0;->d:Ljava/util/ArrayDeque;

    .line 88
    .line 89
    invoke-virtual {p1}, Ljava/util/ArrayDeque;->iterator()Ljava/util/Iterator;

    .line 90
    .line 91
    .line 92
    move-result-object p1

    .line 93
    :cond_2
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 94
    .line 95
    .line 96
    move-result v2

    .line 97
    if-eqz v2, :cond_3

    .line 98
    .line 99
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 100
    .line 101
    .line 102
    move-result-object v2

    .line 103
    check-cast v2, Lgb2;

    .line 104
    .line 105
    iget-object v3, v2, Lgb2;->Y:Ljb2;

    .line 106
    .line 107
    iget-object v3, v3, Ljb2;->m0:Lgd2;

    .line 108
    .line 109
    iget-object v3, v3, Lgd2;->b:Ly41;

    .line 110
    .line 111
    iget-object v3, v3, Ly41;->e:Ljava/lang/String;

    .line 112
    .line 113
    invoke-static {v3, p0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 114
    .line 115
    .line 116
    move-result v3

    .line 117
    if-eqz v3, :cond_2

    .line 118
    .line 119
    goto :goto_0

    .line 120
    :cond_3
    const/4 v2, 0x0

    .line 121
    :goto_0
    if-eqz v2, :cond_4

    .line 122
    .line 123
    iget-object p0, v2, Lgb2;->W:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 124
    .line 125
    iput-object p0, v1, Lgb2;->W:Ljava/util/concurrent/atomic/AtomicInteger;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 126
    .line 127
    :cond_4
    monitor-exit v0

    .line 128
    invoke-virtual {v0}, Lfg0;->d()V

    .line 129
    .line 130
    .line 131
    return-void

    .line 132
    :catchall_0
    move-exception p0

    .line 133
    monitor-exit v0

    .line 134
    throw p0

    .line 135
    :cond_5
    const-string p0, "Already Executed"

    .line 136
    .line 137
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 138
    .line 139
    .line 140
    return-void
.end method

.method public final e()Lqe2;
    .locals 3

    .line 1
    iget-object v0, p0, Ljb2;->Z:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x1

    .line 5
    invoke-virtual {v0, v1, v2}, Ljava/util/concurrent/atomic/AtomicBoolean;->compareAndSet(ZZ)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    iget-object v0, p0, Ljb2;->Y:Lib2;

    .line 12
    .line 13
    invoke-virtual {v0}, Lub;->i()V

    .line 14
    .line 15
    .line 16
    sget-object v0, Lx22;->a:Lx22;

    .line 17
    .line 18
    sget-object v0, Lx22;->a:Lx22;

    .line 19
    .line 20
    invoke-virtual {v0}, Lx22;->g()Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    iput-object v0, p0, Ljb2;->a0:Ljava/lang/Object;

    .line 25
    .line 26
    iget-object v0, p0, Ljb2;->X:Lwn0;

    .line 27
    .line 28
    invoke-virtual {v0, p0}, Lwn0;->callStart(Lvm;)V

    .line 29
    .line 30
    .line 31
    :try_start_0
    iget-object v0, p0, Ljb2;->l0:Loy1;

    .line 32
    .line 33
    iget-object v0, v0, Loy1;->W:Lfg0;

    .line 34
    .line 35
    monitor-enter v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 36
    :try_start_1
    iget-object v1, v0, Lfg0;->f:Ljava/util/ArrayDeque;

    .line 37
    .line 38
    invoke-virtual {v1, p0}, Ljava/util/ArrayDeque;->add(Ljava/lang/Object;)Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 39
    .line 40
    .line 41
    :try_start_2
    monitor-exit v0

    .line 42
    invoke-virtual {p0}, Ljb2;->g()Lqe2;

    .line 43
    .line 44
    .line 45
    move-result-object v0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 46
    iget-object v1, p0, Ljb2;->l0:Loy1;

    .line 47
    .line 48
    iget-object v1, v1, Loy1;->W:Lfg0;

    .line 49
    .line 50
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 51
    .line 52
    .line 53
    iget-object v2, v1, Lfg0;->f:Ljava/util/ArrayDeque;

    .line 54
    .line 55
    invoke-virtual {v1, v2, p0}, Lfg0;->b(Ljava/util/ArrayDeque;Ljava/lang/Object;)V

    .line 56
    .line 57
    .line 58
    return-object v0

    .line 59
    :goto_0
    :try_start_3
    monitor-exit v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 60
    :try_start_4
    throw v1
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 61
    :catchall_0
    move-exception v1

    .line 62
    goto :goto_0

    .line 63
    :catchall_1
    move-exception v0

    .line 64
    iget-object v1, p0, Ljb2;->l0:Loy1;

    .line 65
    .line 66
    iget-object v1, v1, Loy1;->W:Lfg0;

    .line 67
    .line 68
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 69
    .line 70
    .line 71
    iget-object v2, v1, Lfg0;->f:Ljava/util/ArrayDeque;

    .line 72
    .line 73
    invoke-virtual {v1, v2, p0}, Lfg0;->b(Ljava/util/ArrayDeque;Ljava/lang/Object;)V

    .line 74
    .line 75
    .line 76
    throw v0

    .line 77
    :cond_0
    const-string p0, "Already Executed"

    .line 78
    .line 79
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 80
    .line 81
    .line 82
    const/4 p0, 0x0

    .line 83
    return-object p0
.end method

.method public final f(Z)V
    .locals 3

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-boolean v0, p0, Ljb2;->h0:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 3
    .line 4
    if-eqz v0, :cond_1

    .line 5
    .line 6
    monitor-exit p0

    .line 7
    const/4 v0, 0x0

    .line 8
    if-eqz p1, :cond_0

    .line 9
    .line 10
    iget-object p1, p0, Ljb2;->j0:Lp4;

    .line 11
    .line 12
    if-eqz p1, :cond_0

    .line 13
    .line 14
    iget-object v1, p1, Lp4;->b0:Ljava/lang/Object;

    .line 15
    .line 16
    check-cast v1, Lfo0;

    .line 17
    .line 18
    invoke-interface {v1}, Lfo0;->cancel()V

    .line 19
    .line 20
    .line 21
    iget-object v1, p1, Lp4;->Y:Ljava/lang/Object;

    .line 22
    .line 23
    check-cast v1, Ljb2;

    .line 24
    .line 25
    const/4 v2, 0x1

    .line 26
    invoke-virtual {v1, p1, v2, v2, v0}, Ljb2;->h(Lp4;ZZLjava/io/IOException;)Ljava/io/IOException;

    .line 27
    .line 28
    .line 29
    :cond_0
    iput-object v0, p0, Ljb2;->e0:Lp4;

    .line 30
    .line 31
    return-void

    .line 32
    :cond_1
    :try_start_1
    const-string p1, "released"

    .line 33
    .line 34
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 35
    .line 36
    invoke-direct {v0, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    throw v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 40
    :catchall_0
    move-exception p1

    .line 41
    monitor-exit p0

    .line 42
    throw p1
.end method

.method public final g()Lqe2;
    .locals 9

    .line 1
    new-instance v2, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Ljb2;->l0:Loy1;

    .line 7
    .line 8
    iget-object v0, v0, Loy1;->Y:Ljava/util/List;

    .line 9
    .line 10
    invoke-static {v0, v2}, Lv20;->o(Ljava/lang/Iterable;Ljava/util/AbstractCollection;)V

    .line 11
    .line 12
    .line 13
    new-instance v0, Lok;

    .line 14
    .line 15
    iget-object v1, p0, Ljb2;->l0:Loy1;

    .line 16
    .line 17
    invoke-direct {v0, v1}, Lok;-><init>(Loy1;)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {v2, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 21
    .line 22
    .line 23
    new-instance v0, Lok;

    .line 24
    .line 25
    iget-object v1, p0, Ljb2;->l0:Loy1;

    .line 26
    .line 27
    iget-object v1, v1, Loy1;->f0:Lz60;

    .line 28
    .line 29
    invoke-direct {v0, v1}, Lok;-><init>(Lz60;)V

    .line 30
    .line 31
    .line 32
    invoke-virtual {v2, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 33
    .line 34
    .line 35
    new-instance v0, Lok;

    .line 36
    .line 37
    iget-object v1, p0, Ljb2;->l0:Loy1;

    .line 38
    .line 39
    iget-object v1, v1, Loy1;->g0:Lnm;

    .line 40
    .line 41
    invoke-direct {v0, v1}, Lok;-><init>(Lnm;)V

    .line 42
    .line 43
    .line 44
    invoke-virtual {v2, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 45
    .line 46
    .line 47
    sget-object v0, Lf50;->a:Lf50;

    .line 48
    .line 49
    invoke-virtual {v2, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 50
    .line 51
    .line 52
    iget-boolean v0, p0, Ljb2;->n0:Z

    .line 53
    .line 54
    if-nez v0, :cond_0

    .line 55
    .line 56
    iget-object v0, p0, Ljb2;->l0:Loy1;

    .line 57
    .line 58
    iget-object v0, v0, Loy1;->Z:Ljava/util/List;

    .line 59
    .line 60
    invoke-static {v0, v2}, Lv20;->o(Ljava/lang/Iterable;Ljava/util/AbstractCollection;)V

    .line 61
    .line 62
    .line 63
    :cond_0
    new-instance v0, Lwm;

    .line 64
    .line 65
    iget-boolean v1, p0, Ljb2;->n0:Z

    .line 66
    .line 67
    invoke-direct {v0, v1}, Lwm;-><init>(Z)V

    .line 68
    .line 69
    .line 70
    invoke-virtual {v2, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 71
    .line 72
    .line 73
    new-instance v0, Lob2;

    .line 74
    .line 75
    iget-object v5, p0, Ljb2;->m0:Lgd2;

    .line 76
    .line 77
    iget-object v1, p0, Ljb2;->l0:Loy1;

    .line 78
    .line 79
    iget v6, v1, Loy1;->u0:I

    .line 80
    .line 81
    iget v7, v1, Loy1;->v0:I

    .line 82
    .line 83
    iget v8, v1, Loy1;->w0:I

    .line 84
    .line 85
    const/4 v3, 0x0

    .line 86
    const/4 v4, 0x0

    .line 87
    move-object v1, p0

    .line 88
    invoke-direct/range {v0 .. v8}, Lob2;-><init>(Ljb2;Ljava/util/ArrayList;ILp4;Lgd2;III)V

    .line 89
    .line 90
    .line 91
    const/4 p0, 0x0

    .line 92
    const/4 v2, 0x0

    .line 93
    :try_start_0
    iget-object v3, v1, Ljb2;->m0:Lgd2;

    .line 94
    .line 95
    invoke-virtual {v0, v3}, Lob2;->b(Lgd2;)Lqe2;

    .line 96
    .line 97
    .line 98
    move-result-object v0

    .line 99
    iget-boolean v3, v1, Ljb2;->i0:Z
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 100
    .line 101
    if-nez v3, :cond_1

    .line 102
    .line 103
    invoke-virtual {v1, p0}, Ljb2;->i(Ljava/io/IOException;)Ljava/io/IOException;

    .line 104
    .line 105
    .line 106
    return-object v0

    .line 107
    :cond_1
    :try_start_1
    invoke-static {v0}, Lh43;->c(Ljava/io/Closeable;)V

    .line 108
    .line 109
    .line 110
    new-instance v0, Ljava/io/IOException;

    .line 111
    .line 112
    const-string v3, "Canceled"

    .line 113
    .line 114
    invoke-direct {v0, v3}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 115
    .line 116
    .line 117
    throw v0
    :try_end_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 118
    :catch_0
    move-exception v0

    .line 119
    const/4 v2, 0x1

    .line 120
    :try_start_2
    invoke-virtual {v1, v0}, Ljb2;->i(Ljava/io/IOException;)Ljava/io/IOException;

    .line 121
    .line 122
    .line 123
    move-result-object v0

    .line 124
    if-nez v0, :cond_2

    .line 125
    .line 126
    new-instance v0, Ljava/lang/NullPointerException;

    .line 127
    .line 128
    const-string v3, "null cannot be cast to non-null type kotlin.Throwable"

    .line 129
    .line 130
    invoke-direct {v0, v3}, Ljava/lang/NullPointerException;-><init>(Ljava/lang/String;)V

    .line 131
    .line 132
    .line 133
    throw v0

    .line 134
    :cond_2
    throw v0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 135
    :catchall_0
    move-exception v0

    .line 136
    if-nez v2, :cond_3

    .line 137
    .line 138
    invoke-virtual {v1, p0}, Ljb2;->i(Ljava/io/IOException;)Ljava/io/IOException;

    .line 139
    .line 140
    .line 141
    :cond_3
    throw v0
.end method

.method public final h(Lp4;ZZLjava/io/IOException;)Ljava/io/IOException;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Ljb2;->j0:Lp4;

    .line 5
    .line 6
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    move-result p1

    .line 10
    if-eqz p1, :cond_8

    .line 11
    .line 12
    monitor-enter p0

    .line 13
    const/4 p1, 0x1

    .line 14
    const/4 v0, 0x0

    .line 15
    if-eqz p2, :cond_0

    .line 16
    .line 17
    :try_start_0
    iget-boolean v1, p0, Ljb2;->f0:Z

    .line 18
    .line 19
    if-nez v1, :cond_1

    .line 20
    .line 21
    :cond_0
    if-eqz p3, :cond_6

    .line 22
    .line 23
    iget-boolean v1, p0, Ljb2;->g0:Z

    .line 24
    .line 25
    if-eqz v1, :cond_6

    .line 26
    .line 27
    :cond_1
    if-eqz p2, :cond_2

    .line 28
    .line 29
    iput-boolean v0, p0, Ljb2;->f0:Z

    .line 30
    .line 31
    :cond_2
    if-eqz p3, :cond_3

    .line 32
    .line 33
    iput-boolean v0, p0, Ljb2;->g0:Z

    .line 34
    .line 35
    :cond_3
    iget-boolean p2, p0, Ljb2;->f0:Z

    .line 36
    .line 37
    if-nez p2, :cond_4

    .line 38
    .line 39
    iget-boolean p3, p0, Ljb2;->g0:Z

    .line 40
    .line 41
    if-nez p3, :cond_4

    .line 42
    .line 43
    move p3, p1

    .line 44
    goto :goto_0

    .line 45
    :cond_4
    move p3, v0

    .line 46
    :goto_0
    if-nez p2, :cond_5

    .line 47
    .line 48
    iget-boolean p2, p0, Ljb2;->g0:Z

    .line 49
    .line 50
    if-nez p2, :cond_5

    .line 51
    .line 52
    iget-boolean p2, p0, Ljb2;->h0:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 53
    .line 54
    if-nez p2, :cond_5

    .line 55
    .line 56
    move v0, p1

    .line 57
    :cond_5
    move p2, v0

    .line 58
    move v0, p3

    .line 59
    goto :goto_1

    .line 60
    :catchall_0
    move-exception p1

    .line 61
    monitor-exit p0

    .line 62
    throw p1

    .line 63
    :cond_6
    move p2, v0

    .line 64
    :goto_1
    monitor-exit p0

    .line 65
    if-eqz v0, :cond_7

    .line 66
    .line 67
    const/4 p3, 0x0

    .line 68
    iput-object p3, p0, Ljb2;->j0:Lp4;

    .line 69
    .line 70
    iget-object p3, p0, Ljb2;->c0:Lnb2;

    .line 71
    .line 72
    if-eqz p3, :cond_7

    .line 73
    .line 74
    monitor-enter p3

    .line 75
    :try_start_1
    iget v0, p3, Lnb2;->l:I

    .line 76
    .line 77
    add-int/2addr v0, p1

    .line 78
    iput v0, p3, Lnb2;->l:I
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 79
    .line 80
    monitor-exit p3

    .line 81
    goto :goto_3

    .line 82
    :goto_2
    :try_start_2
    monitor-exit p3
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 83
    throw p0

    .line 84
    :catchall_1
    move-exception p0

    .line 85
    goto :goto_2

    .line 86
    :cond_7
    :goto_3
    if-eqz p2, :cond_8

    .line 87
    .line 88
    invoke-virtual {p0, p4}, Ljb2;->b(Ljava/io/IOException;)Ljava/io/IOException;

    .line 89
    .line 90
    .line 91
    move-result-object p0

    .line 92
    return-object p0

    .line 93
    :cond_8
    return-object p4
.end method

.method public final i(Ljava/io/IOException;)Ljava/io/IOException;
    .locals 2

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-boolean v0, p0, Ljb2;->h0:Z

    .line 3
    .line 4
    const/4 v1, 0x0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    iput-boolean v1, p0, Ljb2;->h0:Z

    .line 8
    .line 9
    iget-boolean v0, p0, Ljb2;->f0:Z

    .line 10
    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    iget-boolean v0, p0, Ljb2;->g0:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 14
    .line 15
    if-nez v0, :cond_0

    .line 16
    .line 17
    const/4 v1, 0x1

    .line 18
    :cond_0
    monitor-exit p0

    .line 19
    if-eqz v1, :cond_1

    .line 20
    .line 21
    invoke-virtual {p0, p1}, Ljb2;->b(Ljava/io/IOException;)Ljava/io/IOException;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    return-object p0

    .line 26
    :cond_1
    return-object p1

    .line 27
    :catchall_0
    move-exception p1

    .line 28
    monitor-exit p0

    .line 29
    throw p1
.end method

.method public final j()Ljava/net/Socket;
    .locals 7

    .line 1
    iget-object v0, p0, Ljb2;->c0:Lnb2;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    sget-object v1, Lh43;->a:[B

    .line 7
    .line 8
    iget-object v1, v0, Lnb2;->o:Ljava/util/ArrayList;

    .line 9
    .line 10
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 11
    .line 12
    .line 13
    move-result v2

    .line 14
    const/4 v3, 0x0

    .line 15
    move v4, v3

    .line 16
    :goto_0
    const/4 v5, -0x1

    .line 17
    if-ge v4, v2, :cond_0

    .line 18
    .line 19
    invoke-virtual {v1, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object v6

    .line 23
    add-int/lit8 v4, v4, 0x1

    .line 24
    .line 25
    check-cast v6, Ljava/lang/ref/Reference;

    .line 26
    .line 27
    invoke-virtual {v6}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object v6

    .line 31
    check-cast v6, Ljb2;

    .line 32
    .line 33
    invoke-static {v6, p0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 34
    .line 35
    .line 36
    move-result v6

    .line 37
    if-nez v6, :cond_1

    .line 38
    .line 39
    add-int/lit8 v3, v3, 0x1

    .line 40
    .line 41
    goto :goto_0

    .line 42
    :cond_0
    move v3, v5

    .line 43
    :cond_1
    const/4 v2, 0x0

    .line 44
    if-eq v3, v5, :cond_5

    .line 45
    .line 46
    invoke-virtual {v1, v3}, Ljava/util/ArrayList;->remove(I)Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    iput-object v2, p0, Ljb2;->c0:Lnb2;

    .line 50
    .line 51
    invoke-virtual {v1}, Ljava/util/ArrayList;->isEmpty()Z

    .line 52
    .line 53
    .line 54
    move-result v1

    .line 55
    if-eqz v1, :cond_4

    .line 56
    .line 57
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 58
    .line 59
    .line 60
    move-result-wide v3

    .line 61
    iput-wide v3, v0, Lnb2;->p:J

    .line 62
    .line 63
    iget-object p0, p0, Ljb2;->W:Ltj0;

    .line 64
    .line 65
    iget-object v1, p0, Ltj0;->d:Ljava/io/Serializable;

    .line 66
    .line 67
    check-cast v1, Ljava/util/concurrent/ConcurrentLinkedQueue;

    .line 68
    .line 69
    iget-object v3, p0, Ltj0;->b:Ljava/lang/Object;

    .line 70
    .line 71
    check-cast v3, Lbw2;

    .line 72
    .line 73
    sget-object v4, Lh43;->a:[B

    .line 74
    .line 75
    iget-boolean v4, v0, Lnb2;->i:Z

    .line 76
    .line 77
    if-nez v4, :cond_2

    .line 78
    .line 79
    iget-object p0, p0, Ltj0;->c:Ljava/lang/Object;

    .line 80
    .line 81
    check-cast p0, Lwf0;

    .line 82
    .line 83
    invoke-static {v3, p0}, Lbw2;->d(Lbw2;Llv2;)V

    .line 84
    .line 85
    .line 86
    return-object v2

    .line 87
    :cond_2
    const/4 p0, 0x1

    .line 88
    iput-boolean p0, v0, Lnb2;->i:Z

    .line 89
    .line 90
    invoke-virtual {v1, v0}, Ljava/util/concurrent/ConcurrentLinkedQueue;->remove(Ljava/lang/Object;)Z

    .line 91
    .line 92
    .line 93
    invoke-virtual {v1}, Ljava/util/concurrent/ConcurrentLinkedQueue;->isEmpty()Z

    .line 94
    .line 95
    .line 96
    move-result p0

    .line 97
    if-eqz p0, :cond_3

    .line 98
    .line 99
    invoke-virtual {v3}, Lbw2;->a()V

    .line 100
    .line 101
    .line 102
    :cond_3
    iget-object p0, v0, Lnb2;->c:Ljava/net/Socket;

    .line 103
    .line 104
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 105
    .line 106
    .line 107
    return-object p0

    .line 108
    :cond_4
    return-object v2

    .line 109
    :cond_5
    const-string p0, "Check failed."

    .line 110
    .line 111
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 112
    .line 113
    .line 114
    return-object v2
.end method
