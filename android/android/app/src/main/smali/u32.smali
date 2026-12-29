.class public final Lu32;
.super Lqd0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final c:Lxf1;

.field public final d:Lt32;

.field public final e:Li62;

.field public f:Z

.field public g:Lx10;

.field public h:I

.field public i:Z

.field public j:Z

.field public final synthetic k:Lej;


# direct methods
.method public constructor <init>(Lej;Ly50;Lxf1;Lt32;Li62;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lu32;->k:Lej;

    .line 11
    .line 12
    invoke-direct {p0, p2}, Lqd0;-><init>(Ly50;)V

    .line 13
    .line 14
    .line 15
    iput-object p3, p0, Lu32;->c:Lxf1;

    .line 16
    .line 17
    iput-object p4, p0, Lu32;->d:Lt32;

    .line 18
    .line 19
    iput-object p5, p0, Lu32;->e:Li62;

    .line 20
    .line 21
    new-instance p1, Lbb0;

    .line 22
    .line 23
    const/4 p2, 0x6

    .line 24
    invoke-direct {p1, p0, p2}, Lbb0;-><init>(Ljava/lang/Object;B)V

    .line 25
    .line 26
    .line 27
    check-cast p5, Lth;

    .line 28
    .line 29
    invoke-virtual {p5, p1}, Lth;->a(Luh;)V

    .line 30
    .line 31
    .line 32
    return-void
.end method


# virtual methods
.method public final b()V
    .locals 1

    .line 1
    invoke-virtual {p0}, Lu32;->j()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    iget-object p0, p0, Lqd0;->b:Ly50;

    .line 8
    .line 9
    check-cast p0, Ldh;

    .line 10
    .line 11
    invoke-virtual {p0}, Ldh;->a()V

    .line 12
    .line 13
    .line 14
    :cond_0
    return-void
.end method

.method public final d(Ljava/lang/Throwable;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lu32;->j()Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    iget-object p0, p0, Lqd0;->b:Ly50;

    .line 11
    .line 12
    check-cast p0, Ldh;

    .line 13
    .line 14
    invoke-virtual {p0, p1}, Ldh;->c(Ljava/lang/Throwable;)V

    .line 15
    .line 16
    .line 17
    :cond_0
    return-void
.end method

.method public final f(ILjava/lang/Object;)V
    .locals 2

    .line 1
    check-cast p2, Lx10;

    .line 2
    .line 3
    invoke-static {p2}, Lx10;->s(Lx10;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x1

    .line 8
    if-nez v0, :cond_0

    .line 9
    .line 10
    and-int/lit8 p2, p1, 0x1

    .line 11
    .line 12
    if-ne p2, v1, :cond_2

    .line 13
    .line 14
    const/4 p2, 0x0

    .line 15
    invoke-virtual {p0, p2, p1}, Lu32;->l(Lx10;I)V

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    monitor-enter p0

    .line 20
    :try_start_0
    iget-boolean v0, p0, Lu32;->f:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 21
    .line 22
    if-eqz v0, :cond_1

    .line 23
    .line 24
    monitor-exit p0

    .line 25
    return-void

    .line 26
    :cond_1
    :try_start_1
    iget-object v0, p0, Lu32;->g:Lx10;

    .line 27
    .line 28
    invoke-static {p2}, Lx10;->h(Lx10;)Lx10;

    .line 29
    .line 30
    .line 31
    move-result-object p2

    .line 32
    iput-object p2, p0, Lu32;->g:Lx10;

    .line 33
    .line 34
    iput p1, p0, Lu32;->h:I

    .line 35
    .line 36
    iput-boolean v1, p0, Lu32;->i:Z

    .line 37
    .line 38
    invoke-virtual {p0}, Lu32;->n()Z

    .line 39
    .line 40
    .line 41
    move-result p1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 42
    monitor-exit p0

    .line 43
    invoke-static {v0}, Lx10;->j(Lx10;)V

    .line 44
    .line 45
    .line 46
    if-eqz p1, :cond_2

    .line 47
    .line 48
    iget-object p1, p0, Lu32;->k:Lej;

    .line 49
    .line 50
    iget-object p1, p1, Lej;->b:Ljava/lang/Object;

    .line 51
    .line 52
    check-cast p1, Ljava/util/concurrent/ExecutorService;

    .line 53
    .line 54
    new-instance p2, Ln4;

    .line 55
    .line 56
    const/16 v0, 0xf

    .line 57
    .line 58
    invoke-direct {p2, p0, v0}, Ln4;-><init>(Ljava/lang/Object;B)V

    .line 59
    .line 60
    .line 61
    invoke-interface {p1, p2}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 62
    .line 63
    .line 64
    :cond_2
    return-void

    .line 65
    :catchall_0
    move-exception p1

    .line 66
    monitor-exit p0

    .line 67
    throw p1
.end method

.method public final j()Z
    .locals 2

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-boolean v0, p0, Lu32;->f:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 3
    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    monitor-exit p0

    .line 7
    const/4 p0, 0x0

    .line 8
    return p0

    .line 9
    :cond_0
    :try_start_1
    iget-object v0, p0, Lu32;->g:Lx10;

    .line 10
    .line 11
    const/4 v1, 0x0

    .line 12
    iput-object v1, p0, Lu32;->g:Lx10;

    .line 13
    .line 14
    const/4 v1, 0x1

    .line 15
    iput-boolean v1, p0, Lu32;->f:Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 16
    .line 17
    monitor-exit p0

    .line 18
    invoke-static {v0}, Lx10;->j(Lx10;)V

    .line 19
    .line 20
    .line 21
    return v1

    .line 22
    :catchall_0
    move-exception v0

    .line 23
    monitor-exit p0

    .line 24
    throw v0
.end method

.method public final k(Lx10;I)V
    .locals 7

    .line 1
    const-string v0, "Postprocessor"

    .line 2
    .line 3
    iget-object v1, p0, Lu32;->d:Lt32;

    .line 4
    .line 5
    invoke-static {p1}, Lx10;->s(Lx10;)Z

    .line 6
    .line 7
    .line 8
    move-result v2

    .line 9
    if-eqz v2, :cond_4

    .line 10
    .line 11
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    invoke-virtual {p1}, Lx10;->o()Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    check-cast v2, Lu10;

    .line 19
    .line 20
    instance-of v2, v2, Llb0;

    .line 21
    .line 22
    if-nez v2, :cond_0

    .line 23
    .line 24
    invoke-virtual {p0, p1, p2}, Lu32;->l(Lx10;I)V

    .line 25
    .line 26
    .line 27
    return-void

    .line 28
    :cond_0
    iget-object v2, p0, Lu32;->c:Lxf1;

    .line 29
    .line 30
    iget-object v3, p0, Lu32;->e:Li62;

    .line 31
    .line 32
    const-string v4, "PostprocessorProducer"

    .line 33
    .line 34
    invoke-virtual {v2, v3, v4}, Lxf1;->j(Li62;Ljava/lang/String;)V

    .line 35
    .line 36
    .line 37
    const/4 v5, 0x0

    .line 38
    :try_start_0
    invoke-virtual {p1}, Lx10;->o()Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object p1

    .line 42
    check-cast p1, Lu10;

    .line 43
    .line 44
    invoke-virtual {p0, p1}, Lu32;->m(Lu10;)Lkb0;

    .line 45
    .line 46
    .line 47
    move-result-object p1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 48
    :try_start_1
    invoke-virtual {v2, v3, v4}, Lxf1;->i(Li62;Ljava/lang/String;)Z

    .line 49
    .line 50
    .line 51
    move-result v6

    .line 52
    if-eqz v6, :cond_1

    .line 53
    .line 54
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 55
    .line 56
    .line 57
    invoke-interface {v1}, Lt32;->getName()Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object v1

    .line 61
    invoke-static {v0, v1}, Lbe1;->b(Ljava/lang/String;Ljava/lang/String;)Ljava/util/Map;

    .line 62
    .line 63
    .line 64
    move-result-object v5

    .line 65
    :cond_1
    invoke-virtual {v2, v3, v4, v5}, Lxf1;->a(Li62;Ljava/lang/String;Ljava/util/Map;)V

    .line 66
    .line 67
    .line 68
    invoke-virtual {p0, p1, p2}, Lu32;->l(Lx10;I)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 69
    .line 70
    .line 71
    invoke-static {p1}, Lx10;->j(Lx10;)V

    .line 72
    .line 73
    .line 74
    return-void

    .line 75
    :catchall_0
    move-exception p0

    .line 76
    move-object v5, p1

    .line 77
    goto :goto_1

    .line 78
    :catch_0
    move-exception p1

    .line 79
    :try_start_2
    invoke-virtual {v2, v3, v4}, Lxf1;->i(Li62;Ljava/lang/String;)Z

    .line 80
    .line 81
    .line 82
    move-result p2

    .line 83
    if-nez p2, :cond_2

    .line 84
    .line 85
    move-object p2, v5

    .line 86
    goto :goto_0

    .line 87
    :cond_2
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 88
    .line 89
    .line 90
    invoke-interface {v1}, Lt32;->getName()Ljava/lang/String;

    .line 91
    .line 92
    .line 93
    move-result-object p2

    .line 94
    invoke-static {v0, p2}, Lbe1;->b(Ljava/lang/String;Ljava/lang/String;)Ljava/util/Map;

    .line 95
    .line 96
    .line 97
    move-result-object p2

    .line 98
    :goto_0
    invoke-virtual {v2, v3, v4, p1, p2}, Lxf1;->d(Li62;Ljava/lang/String;Ljava/lang/Throwable;Ljava/util/Map;)V

    .line 99
    .line 100
    .line 101
    invoke-virtual {p0}, Lu32;->j()Z

    .line 102
    .line 103
    .line 104
    move-result p2

    .line 105
    if-eqz p2, :cond_3

    .line 106
    .line 107
    iget-object p0, p0, Lqd0;->b:Ly50;

    .line 108
    .line 109
    check-cast p0, Ldh;

    .line 110
    .line 111
    invoke-virtual {p0, p1}, Ldh;->c(Ljava/lang/Throwable;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 112
    .line 113
    .line 114
    :cond_3
    return-void

    .line 115
    :catchall_1
    move-exception p0

    .line 116
    :goto_1
    invoke-static {v5}, Lx10;->j(Lx10;)V

    .line 117
    .line 118
    .line 119
    throw p0

    .line 120
    :cond_4
    invoke-static {}, Lp42;->a()V

    .line 121
    .line 122
    .line 123
    return-void
.end method

.method public final l(Lx10;I)V
    .locals 2

    .line 1
    and-int/lit8 v0, p2, 0x1

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    if-ne v0, v1, :cond_0

    .line 5
    .line 6
    invoke-virtual {p0}, Lu32;->j()Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-eqz v0, :cond_1

    .line 11
    .line 12
    goto :goto_0

    .line 13
    :cond_0
    iget-boolean v0, p0, Lu32;->f:Z

    .line 14
    .line 15
    if-eqz v0, :cond_2

    .line 16
    .line 17
    :cond_1
    return-void

    .line 18
    :cond_2
    :goto_0
    iget-object p0, p0, Lqd0;->b:Ly50;

    .line 19
    .line 20
    check-cast p0, Ldh;

    .line 21
    .line 22
    invoke-virtual {p0, p2, p1}, Ldh;->e(ILjava/lang/Object;)V

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method public final m(Lu10;)Lkb0;
    .locals 4

    .line 1
    move-object v0, p1

    .line 2
    check-cast v0, Llb0;

    .line 3
    .line 4
    iget-object v1, v0, Llb0;->a0:Landroid/graphics/Bitmap;

    .line 5
    .line 6
    if-eqz v1, :cond_0

    .line 7
    .line 8
    iget-object v2, p0, Lu32;->d:Lt32;

    .line 9
    .line 10
    iget-object p0, p0, Lu32;->k:Lej;

    .line 11
    .line 12
    iget-object p0, p0, Lej;->c:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast p0, Ly22;

    .line 15
    .line 16
    invoke-interface {v2, v1, p0}, Lt32;->process(Landroid/graphics/Bitmap;Ly22;)Lx10;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    iget v1, v0, Llb0;->c0:I

    .line 24
    .line 25
    iget v2, v0, Llb0;->d0:I

    .line 26
    .line 27
    :try_start_0
    invoke-interface {p1}, Lu10;->L()Lce1;

    .line 28
    .line 29
    .line 30
    move-result-object p1

    .line 31
    sget v3, Llb0;->e0:I

    .line 32
    .line 33
    new-instance v3, Llb0;

    .line 34
    .line 35
    invoke-direct {v3, p0, p1, v1, v2}, Llb0;-><init>(Lx10;Lce1;II)V

    .line 36
    .line 37
    .line 38
    check-cast v0, Lch;

    .line 39
    .line 40
    iget-object p1, v0, Lch;->W:Ljava/util/HashMap;

    .line 41
    .line 42
    invoke-virtual {v3, p1}, Lch;->d(Ljava/util/Map;)V

    .line 43
    .line 44
    .line 45
    invoke-static {v3}, Lx10;->v(Ljava/io/Closeable;)Lkb0;

    .line 46
    .line 47
    .line 48
    move-result-object p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 49
    invoke-virtual {p0}, Lx10;->close()V

    .line 50
    .line 51
    .line 52
    return-object p1

    .line 53
    :catchall_0
    move-exception p1

    .line 54
    invoke-virtual {p0}, Lx10;->close()V

    .line 55
    .line 56
    .line 57
    throw p1

    .line 58
    :cond_0
    const-string p0, "Underlying bitmap is null (image may be closed)"

    .line 59
    .line 60
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 61
    .line 62
    .line 63
    const/4 p0, 0x0

    .line 64
    return-object p0
.end method

.method public final declared-synchronized n()Z
    .locals 1

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-boolean v0, p0, Lu32;->f:Z

    .line 3
    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    iget-boolean v0, p0, Lu32;->i:Z

    .line 7
    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    iget-boolean v0, p0, Lu32;->j:Z

    .line 11
    .line 12
    if-nez v0, :cond_0

    .line 13
    .line 14
    iget-object v0, p0, Lu32;->g:Lx10;

    .line 15
    .line 16
    invoke-static {v0}, Lx10;->s(Lx10;)Z

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-eqz v0, :cond_0

    .line 21
    .line 22
    const/4 v0, 0x1

    .line 23
    iput-boolean v0, p0, Lu32;->j:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 24
    .line 25
    monitor-exit p0

    .line 26
    return v0

    .line 27
    :cond_0
    monitor-exit p0

    .line 28
    const/4 p0, 0x0

    .line 29
    return p0

    .line 30
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 31
    throw v0

    .line 32
    :catchall_0
    move-exception v0

    .line 33
    goto :goto_0
.end method
