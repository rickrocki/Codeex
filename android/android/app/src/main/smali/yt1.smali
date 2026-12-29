.class public final Lyt1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ljava/lang/Object;

.field public final b:Ljava/util/concurrent/CopyOnWriteArraySet;

.field public c:Ljava/io/Closeable;

.field public d:F

.field public e:I

.field public f:Lth;

.field public g:Lf0;

.field public final synthetic h:Lcj;


# direct methods
.method public constructor <init>(Lcj;Ljava/lang/Object;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lyt1;->h:Lcj;

    .line 5
    .line 6
    new-instance p1, Ljava/util/concurrent/CopyOnWriteArraySet;

    .line 7
    .line 8
    invoke-direct {p1}, Ljava/util/concurrent/CopyOnWriteArraySet;-><init>()V

    .line 9
    .line 10
    .line 11
    iput-object p1, p0, Lyt1;->b:Ljava/util/concurrent/CopyOnWriteArraySet;

    .line 12
    .line 13
    iput-object p2, p0, Lyt1;->a:Ljava/lang/Object;

    .line 14
    .line 15
    return-void
.end method

.method public static b(Ljava/io/Closeable;)V
    .locals 0

    .line 1
    if-eqz p0, :cond_0

    .line 2
    .line 3
    :try_start_0
    invoke-interface {p0}, Ljava/io/Closeable;->close()V
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 4
    .line 5
    .line 6
    return-void

    .line 7
    :catch_0
    move-exception p0

    .line 8
    invoke-static {p0}, Lw41;->h(Ljava/lang/Throwable;)V

    .line 9
    .line 10
    .line 11
    :cond_0
    return-void
.end method


# virtual methods
.method public final a(Ly50;Li62;)Z
    .locals 8

    .line 1
    invoke-static {p1, p2}, Landroid/util/Pair;->create(Ljava/lang/Object;Ljava/lang/Object;)Landroid/util/Pair;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    monitor-enter p0

    .line 6
    :try_start_0
    iget-object v1, p0, Lyt1;->h:Lcj;

    .line 7
    .line 8
    iget-object v2, p0, Lyt1;->a:Ljava/lang/Object;

    .line 9
    .line 10
    monitor-enter v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_3

    .line 11
    :try_start_1
    iget-object v3, v1, Lcj;->a:Ljava/util/HashMap;

    .line 12
    .line 13
    invoke-virtual {v3, v2}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    check-cast v2, Lyt1;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_2

    .line 18
    .line 19
    :try_start_2
    monitor-exit v1

    .line 20
    const/4 v1, 0x0

    .line 21
    if-eq v2, p0, :cond_0

    .line 22
    .line 23
    monitor-exit p0

    .line 24
    return v1

    .line 25
    :cond_0
    iget-object v2, p0, Lyt1;->b:Ljava/util/concurrent/CopyOnWriteArraySet;

    .line 26
    .line 27
    invoke-virtual {v2, v0}, Ljava/util/concurrent/CopyOnWriteArraySet;->add(Ljava/lang/Object;)Z

    .line 28
    .line 29
    .line 30
    invoke-virtual {p0}, Lyt1;->k()Ljava/util/ArrayList;

    .line 31
    .line 32
    .line 33
    move-result-object v2

    .line 34
    invoke-virtual {p0}, Lyt1;->l()Ljava/util/ArrayList;

    .line 35
    .line 36
    .line 37
    move-result-object v3

    .line 38
    invoke-virtual {p0}, Lyt1;->j()Ljava/util/ArrayList;

    .line 39
    .line 40
    .line 41
    move-result-object v4

    .line 42
    iget-object v5, p0, Lyt1;->c:Ljava/io/Closeable;

    .line 43
    .line 44
    iget v6, p0, Lyt1;->d:F

    .line 45
    .line 46
    iget v7, p0, Lyt1;->e:I

    .line 47
    .line 48
    monitor-exit p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_3

    .line 49
    invoke-static {v2}, Lth;->c(Ljava/util/ArrayList;)V

    .line 50
    .line 51
    .line 52
    invoke-static {v3}, Lth;->d(Ljava/util/ArrayList;)V

    .line 53
    .line 54
    .line 55
    invoke-static {v4}, Lth;->b(Ljava/util/ArrayList;)V

    .line 56
    .line 57
    .line 58
    monitor-enter v0

    .line 59
    :try_start_3
    monitor-enter p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 60
    :try_start_4
    iget-object v2, p0, Lyt1;->c:Ljava/io/Closeable;

    .line 61
    .line 62
    if-eq v5, v2, :cond_1

    .line 63
    .line 64
    const/4 v5, 0x0

    .line 65
    goto :goto_0

    .line 66
    :cond_1
    if-eqz v5, :cond_2

    .line 67
    .line 68
    iget-object v2, p0, Lyt1;->h:Lcj;

    .line 69
    .line 70
    invoke-virtual {v2, v5}, Lcj;->c(Ljava/io/Closeable;)Ljava/io/Closeable;

    .line 71
    .line 72
    .line 73
    move-result-object v5

    .line 74
    :cond_2
    :goto_0
    monitor-exit p0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 75
    if-eqz v5, :cond_4

    .line 76
    .line 77
    const/4 v2, 0x0

    .line 78
    cmpl-float v2, v6, v2

    .line 79
    .line 80
    if-lez v2, :cond_3

    .line 81
    .line 82
    :try_start_5
    move-object v2, p1

    .line 83
    check-cast v2, Ldh;

    .line 84
    .line 85
    invoke-virtual {v2, v6}, Ldh;->g(F)V

    .line 86
    .line 87
    .line 88
    :cond_3
    check-cast p1, Ldh;

    .line 89
    .line 90
    invoke-virtual {p1, v7, v5}, Ldh;->e(ILjava/lang/Object;)V

    .line 91
    .line 92
    .line 93
    invoke-static {v5}, Lyt1;->b(Ljava/io/Closeable;)V

    .line 94
    .line 95
    .line 96
    :cond_4
    monitor-exit v0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 97
    new-instance p1, Lz41;

    .line 98
    .line 99
    const/4 v2, 0x1

    .line 100
    invoke-direct {p1, p0, v0, v2, v1}, Lz41;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 101
    .line 102
    .line 103
    check-cast p2, Lth;

    .line 104
    .line 105
    invoke-virtual {p2, p1}, Lth;->a(Luh;)V

    .line 106
    .line 107
    .line 108
    return v2

    .line 109
    :goto_1
    :try_start_6
    monitor-exit p0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_0

    .line 110
    :try_start_7
    throw p1

    .line 111
    :catchall_0
    move-exception p1

    .line 112
    goto :goto_1

    .line 113
    :goto_2
    monitor-exit v0
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_1

    .line 114
    throw p0

    .line 115
    :catchall_1
    move-exception p0

    .line 116
    goto :goto_2

    .line 117
    :goto_3
    :try_start_8
    monitor-exit v1
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_2

    .line 118
    :try_start_9
    throw p1

    .line 119
    :catchall_2
    move-exception p1

    .line 120
    goto :goto_3

    .line 121
    :goto_4
    monitor-exit p0
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_3

    .line 122
    throw p1

    .line 123
    :catchall_3
    move-exception p1

    .line 124
    goto :goto_4
.end method

.method public final declared-synchronized c()Z
    .locals 2

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-object v0, p0, Lyt1;->b:Ljava/util/concurrent/CopyOnWriteArraySet;

    .line 3
    .line 4
    invoke-virtual {v0}, Ljava/util/concurrent/CopyOnWriteArraySet;->iterator()Ljava/util/Iterator;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    :cond_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    if-eqz v1, :cond_1

    .line 13
    .line 14
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    check-cast v1, Landroid/util/Pair;

    .line 19
    .line 20
    iget-object v1, v1, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 21
    .line 22
    check-cast v1, Li62;

    .line 23
    .line 24
    check-cast v1, Lth;

    .line 25
    .line 26
    invoke-virtual {v1}, Lth;->f()Z

    .line 27
    .line 28
    .line 29
    move-result v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 30
    if-eqz v1, :cond_0

    .line 31
    .line 32
    monitor-exit p0

    .line 33
    const/4 p0, 0x1

    .line 34
    return p0

    .line 35
    :cond_1
    monitor-exit p0

    .line 36
    const/4 p0, 0x0

    .line 37
    return p0

    .line 38
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 39
    throw v0

    .line 40
    :catchall_0
    move-exception v0

    .line 41
    goto :goto_0
.end method

.method public final declared-synchronized d()Z
    .locals 2

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-object v0, p0, Lyt1;->b:Ljava/util/concurrent/CopyOnWriteArraySet;

    .line 3
    .line 4
    invoke-virtual {v0}, Ljava/util/concurrent/CopyOnWriteArraySet;->iterator()Ljava/util/Iterator;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    :cond_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    if-eqz v1, :cond_1

    .line 13
    .line 14
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    check-cast v1, Landroid/util/Pair;

    .line 19
    .line 20
    iget-object v1, v1, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 21
    .line 22
    check-cast v1, Li62;

    .line 23
    .line 24
    check-cast v1, Lth;

    .line 25
    .line 26
    invoke-virtual {v1}, Lth;->g()Z

    .line 27
    .line 28
    .line 29
    move-result v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 30
    if-nez v1, :cond_0

    .line 31
    .line 32
    monitor-exit p0

    .line 33
    const/4 p0, 0x0

    .line 34
    return p0

    .line 35
    :cond_1
    monitor-exit p0

    .line 36
    const/4 p0, 0x1

    .line 37
    return p0

    .line 38
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 39
    throw v0

    .line 40
    :catchall_0
    move-exception v0

    .line 41
    goto :goto_0
.end method

.method public final declared-synchronized e()Lr52;
    .locals 5

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    sget-object v0, Lr52;->X:Lr52;

    .line 3
    .line 4
    iget-object v1, p0, Lyt1;->b:Ljava/util/concurrent/CopyOnWriteArraySet;

    .line 5
    .line 6
    invoke-virtual {v1}, Ljava/util/concurrent/CopyOnWriteArraySet;->iterator()Ljava/util/Iterator;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    :cond_0
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 11
    .line 12
    .line 13
    move-result v2

    .line 14
    if-eqz v2, :cond_1

    .line 15
    .line 16
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v2

    .line 20
    check-cast v2, Landroid/util/Pair;

    .line 21
    .line 22
    iget-object v2, v2, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 23
    .line 24
    check-cast v2, Li62;

    .line 25
    .line 26
    check-cast v2, Lth;

    .line 27
    .line 28
    monitor-enter v2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 29
    :try_start_1
    iget-object v3, v2, Lth;->h:Lr52;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 30
    .line 31
    :try_start_2
    monitor-exit v2

    .line 32
    sget-object v2, Lr52;->W:Lhw1;

    .line 33
    .line 34
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    .line 41
    .line 42
    .line 43
    move-result v2

    .line 44
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 45
    .line 46
    .line 47
    move-result v4
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 48
    if-gt v2, v4, :cond_0

    .line 49
    .line 50
    move-object v0, v3

    .line 51
    goto :goto_0

    .line 52
    :goto_1
    :try_start_3
    monitor-exit v2
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 53
    :try_start_4
    throw v0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 54
    :catchall_0
    move-exception v0

    .line 55
    goto :goto_1

    .line 56
    :cond_1
    monitor-exit p0

    .line 57
    return-object v0

    .line 58
    :goto_2
    :try_start_5
    monitor-exit p0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 59
    throw v0

    .line 60
    :catchall_1
    move-exception v0

    .line 61
    goto :goto_2
.end method

.method public final f(Lf0;Ljava/lang/Throwable;)V
    .locals 5

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-object v0, p0, Lyt1;->g:Lf0;

    .line 3
    .line 4
    if-eq v0, p1, :cond_0

    .line 5
    .line 6
    monitor-exit p0

    .line 7
    return-void

    .line 8
    :cond_0
    iget-object p1, p0, Lyt1;->b:Ljava/util/concurrent/CopyOnWriteArraySet;

    .line 9
    .line 10
    invoke-virtual {p1}, Ljava/util/concurrent/CopyOnWriteArraySet;->iterator()Ljava/util/Iterator;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    iget-object v0, p0, Lyt1;->b:Ljava/util/concurrent/CopyOnWriteArraySet;

    .line 15
    .line 16
    invoke-virtual {v0}, Ljava/util/concurrent/CopyOnWriteArraySet;->clear()V

    .line 17
    .line 18
    .line 19
    iget-object v0, p0, Lyt1;->h:Lcj;

    .line 20
    .line 21
    iget-object v1, p0, Lyt1;->a:Ljava/lang/Object;

    .line 22
    .line 23
    invoke-virtual {v0, v1, p0}, Lcj;->e(Ljava/lang/Object;Lyt1;)V

    .line 24
    .line 25
    .line 26
    iget-object v0, p0, Lyt1;->c:Ljava/io/Closeable;

    .line 27
    .line 28
    invoke-static {v0}, Lyt1;->b(Ljava/io/Closeable;)V

    .line 29
    .line 30
    .line 31
    const/4 v0, 0x0

    .line 32
    iput-object v0, p0, Lyt1;->c:Ljava/io/Closeable;

    .line 33
    .line 34
    monitor-exit p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 35
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 36
    .line 37
    .line 38
    move-result v1

    .line 39
    if-eqz v1, :cond_2

    .line 40
    .line 41
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object v1

    .line 45
    check-cast v1, Landroid/util/Pair;

    .line 46
    .line 47
    monitor-enter v1

    .line 48
    :try_start_1
    iget-object v2, v1, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 49
    .line 50
    move-object v3, v2

    .line 51
    check-cast v3, Li62;

    .line 52
    .line 53
    check-cast v3, Lth;

    .line 54
    .line 55
    iget-object v3, v3, Lth;->c:Lxf1;

    .line 56
    .line 57
    check-cast v2, Li62;

    .line 58
    .line 59
    iget-object v4, p0, Lyt1;->h:Lcj;

    .line 60
    .line 61
    iget-object v4, v4, Lcj;->c:Ljava/lang/String;

    .line 62
    .line 63
    invoke-virtual {v3, v2, v4, p2, v0}, Lxf1;->d(Li62;Ljava/lang/String;Ljava/lang/Throwable;Ljava/util/Map;)V

    .line 64
    .line 65
    .line 66
    iget-object v2, p0, Lyt1;->f:Lth;

    .line 67
    .line 68
    if-eqz v2, :cond_1

    .line 69
    .line 70
    iget-object v3, v1, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 71
    .line 72
    check-cast v3, Li62;

    .line 73
    .line 74
    iget-object v2, v2, Lth;->f:Ljava/util/HashMap;

    .line 75
    .line 76
    check-cast v3, Lth;

    .line 77
    .line 78
    invoke-virtual {v3, v2}, Lth;->i(Ljava/util/Map;)V

    .line 79
    .line 80
    .line 81
    :cond_1
    iget-object v2, v1, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 82
    .line 83
    check-cast v2, Ly50;

    .line 84
    .line 85
    check-cast v2, Ldh;

    .line 86
    .line 87
    invoke-virtual {v2, p2}, Ldh;->c(Ljava/lang/Throwable;)V

    .line 88
    .line 89
    .line 90
    monitor-exit v1

    .line 91
    goto :goto_0

    .line 92
    :goto_1
    monitor-exit v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 93
    throw p0

    .line 94
    :catchall_0
    move-exception p0

    .line 95
    goto :goto_1

    .line 96
    :cond_2
    return-void

    .line 97
    :goto_2
    :try_start_2
    monitor-exit p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 98
    throw p1

    .line 99
    :catchall_1
    move-exception p1

    .line 100
    goto :goto_2
.end method

.method public final g(Lf0;Ljava/io/Closeable;I)V
    .locals 8

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-object v0, p0, Lyt1;->g:Lf0;

    .line 3
    .line 4
    if-eq v0, p1, :cond_0

    .line 5
    .line 6
    monitor-exit p0

    .line 7
    return-void

    .line 8
    :cond_0
    iget-object p1, p0, Lyt1;->c:Ljava/io/Closeable;

    .line 9
    .line 10
    invoke-static {p1}, Lyt1;->b(Ljava/io/Closeable;)V

    .line 11
    .line 12
    .line 13
    const/4 p1, 0x0

    .line 14
    iput-object p1, p0, Lyt1;->c:Ljava/io/Closeable;

    .line 15
    .line 16
    iget-object v0, p0, Lyt1;->b:Ljava/util/concurrent/CopyOnWriteArraySet;

    .line 17
    .line 18
    invoke-virtual {v0}, Ljava/util/concurrent/CopyOnWriteArraySet;->iterator()Ljava/util/Iterator;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    iget-object v1, p0, Lyt1;->b:Ljava/util/concurrent/CopyOnWriteArraySet;

    .line 23
    .line 24
    invoke-virtual {v1}, Ljava/util/concurrent/CopyOnWriteArraySet;->size()I

    .line 25
    .line 26
    .line 27
    move-result v1

    .line 28
    and-int/lit8 v2, p3, 0x1

    .line 29
    .line 30
    const/4 v3, 0x1

    .line 31
    if-ne v2, v3, :cond_1

    .line 32
    .line 33
    iget-object v4, p0, Lyt1;->b:Ljava/util/concurrent/CopyOnWriteArraySet;

    .line 34
    .line 35
    invoke-virtual {v4}, Ljava/util/concurrent/CopyOnWriteArraySet;->clear()V

    .line 36
    .line 37
    .line 38
    iget-object v4, p0, Lyt1;->h:Lcj;

    .line 39
    .line 40
    iget-object v5, p0, Lyt1;->a:Ljava/lang/Object;

    .line 41
    .line 42
    invoke-virtual {v4, v5, p0}, Lcj;->e(Ljava/lang/Object;Lyt1;)V

    .line 43
    .line 44
    .line 45
    goto :goto_0

    .line 46
    :cond_1
    iget-object v4, p0, Lyt1;->h:Lcj;

    .line 47
    .line 48
    invoke-virtual {v4, p2}, Lcj;->c(Ljava/io/Closeable;)Ljava/io/Closeable;

    .line 49
    .line 50
    .line 51
    move-result-object v4

    .line 52
    iput-object v4, p0, Lyt1;->c:Ljava/io/Closeable;

    .line 53
    .line 54
    iput p3, p0, Lyt1;->e:I

    .line 55
    .line 56
    :goto_0
    monitor-exit p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 57
    :goto_1
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 58
    .line 59
    .line 60
    move-result v4

    .line 61
    if-eqz v4, :cond_4

    .line 62
    .line 63
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object v4

    .line 67
    check-cast v4, Landroid/util/Pair;

    .line 68
    .line 69
    monitor-enter v4

    .line 70
    if-ne v2, v3, :cond_3

    .line 71
    .line 72
    :try_start_1
    iget-object v5, v4, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 73
    .line 74
    move-object v6, v5

    .line 75
    check-cast v6, Li62;

    .line 76
    .line 77
    check-cast v6, Lth;

    .line 78
    .line 79
    iget-object v6, v6, Lth;->c:Lxf1;

    .line 80
    .line 81
    check-cast v5, Li62;

    .line 82
    .line 83
    iget-object v7, p0, Lyt1;->h:Lcj;

    .line 84
    .line 85
    iget-object v7, v7, Lcj;->c:Ljava/lang/String;

    .line 86
    .line 87
    invoke-virtual {v6, v5, v7, p1}, Lxf1;->a(Li62;Ljava/lang/String;Ljava/util/Map;)V

    .line 88
    .line 89
    .line 90
    iget-object v5, p0, Lyt1;->f:Lth;

    .line 91
    .line 92
    if-eqz v5, :cond_2

    .line 93
    .line 94
    iget-object v6, v4, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 95
    .line 96
    check-cast v6, Li62;

    .line 97
    .line 98
    iget-object v5, v5, Lth;->f:Ljava/util/HashMap;

    .line 99
    .line 100
    check-cast v6, Lth;

    .line 101
    .line 102
    invoke-virtual {v6, v5}, Lth;->i(Ljava/util/Map;)V

    .line 103
    .line 104
    .line 105
    :cond_2
    iget-object v5, v4, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 106
    .line 107
    check-cast v5, Li62;

    .line 108
    .line 109
    iget-object v6, p0, Lyt1;->h:Lcj;

    .line 110
    .line 111
    iget-object v6, v6, Lcj;->d:Ljava/lang/String;

    .line 112
    .line 113
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 114
    .line 115
    .line 116
    move-result-object v7

    .line 117
    check-cast v5, Lth;

    .line 118
    .line 119
    invoke-virtual {v5, v7, v6}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 120
    .line 121
    .line 122
    :cond_3
    iget-object v5, v4, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 123
    .line 124
    check-cast v5, Ly50;

    .line 125
    .line 126
    check-cast v5, Ldh;

    .line 127
    .line 128
    invoke-virtual {v5, p3, p2}, Ldh;->e(ILjava/lang/Object;)V

    .line 129
    .line 130
    .line 131
    monitor-exit v4

    .line 132
    goto :goto_1

    .line 133
    :goto_2
    monitor-exit v4
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 134
    throw p0

    .line 135
    :catchall_0
    move-exception p0

    .line 136
    goto :goto_2

    .line 137
    :cond_4
    return-void

    .line 138
    :goto_3
    :try_start_2
    monitor-exit p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 139
    throw p1

    .line 140
    :catchall_1
    move-exception p1

    .line 141
    goto :goto_3
.end method

.method public final h(Lf0;F)V
    .locals 1

    .line 1
    iget-object v0, p0, Lyt1;->h:Lcj;

    .line 2
    .line 3
    iget-object v0, v0, Lcj;->e:Lvc1;

    .line 4
    .line 5
    iget-object v0, v0, Lvc1;->t:Lmm;

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    iget-object v0, p0, Lyt1;->h:Lcj;

    .line 11
    .line 12
    iget-object v0, v0, Lcj;->e:Lvc1;

    .line 13
    .line 14
    iget-object v0, v0, Lvc1;->t:Lmm;

    .line 15
    .line 16
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    monitor-enter p0

    .line 20
    :try_start_0
    iget-object v0, p0, Lyt1;->g:Lf0;

    .line 21
    .line 22
    if-eq v0, p1, :cond_0

    .line 23
    .line 24
    monitor-exit p0

    .line 25
    return-void

    .line 26
    :cond_0
    iput p2, p0, Lyt1;->d:F

    .line 27
    .line 28
    iget-object p1, p0, Lyt1;->b:Ljava/util/concurrent/CopyOnWriteArraySet;

    .line 29
    .line 30
    invoke-virtual {p1}, Ljava/util/concurrent/CopyOnWriteArraySet;->iterator()Ljava/util/Iterator;

    .line 31
    .line 32
    .line 33
    move-result-object p1

    .line 34
    monitor-exit p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 35
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 36
    .line 37
    .line 38
    move-result p0

    .line 39
    if-eqz p0, :cond_1

    .line 40
    .line 41
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    check-cast p0, Landroid/util/Pair;

    .line 46
    .line 47
    monitor-enter p0

    .line 48
    :try_start_1
    iget-object v0, p0, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 49
    .line 50
    check-cast v0, Ly50;

    .line 51
    .line 52
    check-cast v0, Ldh;

    .line 53
    .line 54
    invoke-virtual {v0, p2}, Ldh;->g(F)V

    .line 55
    .line 56
    .line 57
    monitor-exit p0

    .line 58
    goto :goto_0

    .line 59
    :goto_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 60
    throw p1

    .line 61
    :catchall_0
    move-exception p1

    .line 62
    goto :goto_1

    .line 63
    :cond_1
    return-void

    .line 64
    :goto_2
    :try_start_2
    monitor-exit p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 65
    throw p1

    .line 66
    :catchall_1
    move-exception p1

    .line 67
    goto :goto_2
.end method

.method public final i(I)V
    .locals 14

    .line 1
    const-string v0, "Unrecognized TriState value: "

    .line 2
    .line 3
    monitor-enter p0

    .line 4
    :try_start_0
    iget-object v1, p0, Lyt1;->f:Lth;

    .line 5
    .line 6
    const/4 v2, 0x0

    .line 7
    const/4 v3, 0x1

    .line 8
    if-nez v1, :cond_0

    .line 9
    .line 10
    move v1, v3

    .line 11
    goto :goto_0

    .line 12
    :cond_0
    move v1, v2

    .line 13
    :goto_0
    if-eqz v1, :cond_c

    .line 14
    .line 15
    iget-object v1, p0, Lyt1;->g:Lf0;

    .line 16
    .line 17
    if-nez v1, :cond_1

    .line 18
    .line 19
    move v1, v3

    .line 20
    goto :goto_1

    .line 21
    :cond_1
    move v1, v2

    .line 22
    :goto_1
    if-eqz v1, :cond_b

    .line 23
    .line 24
    iget-object v1, p0, Lyt1;->b:Ljava/util/concurrent/CopyOnWriteArraySet;

    .line 25
    .line 26
    invoke-virtual {v1}, Ljava/util/concurrent/CopyOnWriteArraySet;->isEmpty()Z

    .line 27
    .line 28
    .line 29
    move-result v1

    .line 30
    if-eqz v1, :cond_2

    .line 31
    .line 32
    iget-object p1, p0, Lyt1;->h:Lcj;

    .line 33
    .line 34
    iget-object v0, p0, Lyt1;->a:Ljava/lang/Object;

    .line 35
    .line 36
    invoke-virtual {p1, v0, p0}, Lcj;->e(Ljava/lang/Object;Lyt1;)V

    .line 37
    .line 38
    .line 39
    monitor-exit p0

    .line 40
    return-void

    .line 41
    :cond_2
    iget-object v1, p0, Lyt1;->b:Ljava/util/concurrent/CopyOnWriteArraySet;

    .line 42
    .line 43
    invoke-virtual {v1}, Ljava/util/concurrent/CopyOnWriteArraySet;->iterator()Ljava/util/Iterator;

    .line 44
    .line 45
    .line 46
    move-result-object v1

    .line 47
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    move-result-object v1

    .line 51
    check-cast v1, Landroid/util/Pair;

    .line 52
    .line 53
    iget-object v1, v1, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 54
    .line 55
    check-cast v1, Li62;

    .line 56
    .line 57
    new-instance v4, Lth;

    .line 58
    .line 59
    move-object v5, v1

    .line 60
    check-cast v5, Lth;

    .line 61
    .line 62
    iget-object v5, v5, Lth;->a:Lld1;

    .line 63
    .line 64
    move-object v6, v1

    .line 65
    check-cast v6, Lth;

    .line 66
    .line 67
    iget-object v6, v6, Lth;->b:Ljava/lang/String;

    .line 68
    .line 69
    move-object v7, v1

    .line 70
    check-cast v7, Lth;

    .line 71
    .line 72
    iget-object v7, v7, Lth;->c:Lxf1;

    .line 73
    .line 74
    move-object v8, v1

    .line 75
    check-cast v8, Lth;

    .line 76
    .line 77
    iget-object v8, v8, Lth;->d:Ljava/lang/Object;

    .line 78
    .line 79
    move-object v9, v1

    .line 80
    check-cast v9, Lth;

    .line 81
    .line 82
    iget-object v9, v9, Lth;->e:Lkd1;

    .line 83
    .line 84
    invoke-virtual {p0}, Lyt1;->d()Z

    .line 85
    .line 86
    .line 87
    move-result v10

    .line 88
    invoke-virtual {p0}, Lyt1;->c()Z

    .line 89
    .line 90
    .line 91
    move-result v11

    .line 92
    invoke-virtual {p0}, Lyt1;->e()Lr52;

    .line 93
    .line 94
    .line 95
    move-result-object v12

    .line 96
    move-object v13, v1

    .line 97
    check-cast v13, Lth;

    .line 98
    .line 99
    iget-object v13, v13, Lth;->l:Lvc1;

    .line 100
    .line 101
    invoke-direct/range {v4 .. v13}, Lth;-><init>(Lld1;Ljava/lang/String;Lxf1;Ljava/lang/Object;Lkd1;ZZLr52;Lvc1;)V

    .line 102
    .line 103
    .line 104
    iput-object v4, p0, Lyt1;->f:Lth;

    .line 105
    .line 106
    check-cast v1, Lth;

    .line 107
    .line 108
    iget-object v1, v1, Lth;->f:Ljava/util/HashMap;

    .line 109
    .line 110
    invoke-virtual {v4, v1}, Lth;->i(Ljava/util/Map;)V

    .line 111
    .line 112
    .line 113
    if-eqz p1, :cond_a

    .line 114
    .line 115
    const/4 v1, 0x3

    .line 116
    if-eq p1, v1, :cond_9

    .line 117
    .line 118
    iget-object v4, p0, Lyt1;->f:Lth;

    .line 119
    .line 120
    const-string v5, "started_as_prefetch"

    .line 121
    .line 122
    invoke-static {p1}, Lc70;->w(I)I

    .line 123
    .line 124
    .line 125
    move-result v6

    .line 126
    if-eqz v6, :cond_7

    .line 127
    .line 128
    if-eq v6, v3, :cond_8

    .line 129
    .line 130
    const/4 v2, 0x2

    .line 131
    if-eq v6, v2, :cond_6

    .line 132
    .line 133
    new-instance v4, Ljava/lang/IllegalStateException;

    .line 134
    .line 135
    if-eq p1, v3, :cond_5

    .line 136
    .line 137
    if-eq p1, v2, :cond_4

    .line 138
    .line 139
    if-eq p1, v1, :cond_3

    .line 140
    .line 141
    const-string p1, "null"

    .line 142
    .line 143
    goto :goto_2

    .line 144
    :cond_3
    const-string p1, "UNSET"

    .line 145
    .line 146
    goto :goto_2

    .line 147
    :cond_4
    const-string p1, "NO"

    .line 148
    .line 149
    goto :goto_2

    .line 150
    :cond_5
    const-string p1, "YES"

    .line 151
    .line 152
    :goto_2
    invoke-virtual {v0, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 153
    .line 154
    .line 155
    move-result-object p1

    .line 156
    invoke-direct {v4, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 157
    .line 158
    .line 159
    throw v4

    .line 160
    :cond_6
    new-instance p1, Ljava/lang/IllegalStateException;

    .line 161
    .line 162
    const-string v0, "No boolean equivalent for UNSET"

    .line 163
    .line 164
    invoke-direct {p1, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 165
    .line 166
    .line 167
    throw p1

    .line 168
    :cond_7
    move v2, v3

    .line 169
    :cond_8
    invoke-static {v2}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 170
    .line 171
    .line 172
    move-result-object p1

    .line 173
    invoke-virtual {v4, p1, v5}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 174
    .line 175
    .line 176
    :cond_9
    new-instance p1, Lf0;

    .line 177
    .line 178
    invoke-direct {p1, p0, v3}, Lf0;-><init>(Ljava/lang/Object;B)V

    .line 179
    .line 180
    .line 181
    iput-object p1, p0, Lyt1;->g:Lf0;

    .line 182
    .line 183
    iget-object v0, p0, Lyt1;->f:Lth;

    .line 184
    .line 185
    monitor-exit p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 186
    iget-object p0, p0, Lyt1;->h:Lcj;

    .line 187
    .line 188
    iget-object p0, p0, Lcj;->b:Lh62;

    .line 189
    .line 190
    invoke-interface {p0, p1, v0}, Lh62;->a(Ly50;Li62;)V

    .line 191
    .line 192
    .line 193
    return-void

    .line 194
    :cond_a
    const/4 p1, 0x0

    .line 195
    :try_start_1
    throw p1

    .line 196
    :cond_b
    new-instance p1, Ljava/lang/IllegalArgumentException;

    .line 197
    .line 198
    invoke-direct {p1}, Ljava/lang/IllegalArgumentException;-><init>()V

    .line 199
    .line 200
    .line 201
    throw p1

    .line 202
    :cond_c
    new-instance p1, Ljava/lang/IllegalArgumentException;

    .line 203
    .line 204
    invoke-direct {p1}, Ljava/lang/IllegalArgumentException;-><init>()V

    .line 205
    .line 206
    .line 207
    throw p1

    .line 208
    :goto_3
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 209
    throw p1

    .line 210
    :catchall_0
    move-exception v0

    .line 211
    move-object p1, v0

    .line 212
    goto :goto_3
.end method

.method public final declared-synchronized j()Ljava/util/ArrayList;
    .locals 4

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-object v0, p0, Lyt1;->f:Lth;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 3
    .line 4
    const/4 v1, 0x0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    monitor-exit p0

    .line 8
    return-object v1

    .line 9
    :cond_0
    :try_start_1
    invoke-virtual {p0}, Lyt1;->c()Z

    .line 10
    .line 11
    .line 12
    move-result v2

    .line 13
    monitor-enter v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 14
    :try_start_2
    iget-boolean v3, v0, Lth;->i:Z
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 15
    .line 16
    if-ne v2, v3, :cond_1

    .line 17
    .line 18
    :try_start_3
    monitor-exit v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 19
    goto :goto_0

    .line 20
    :cond_1
    :try_start_4
    iput-boolean v2, v0, Lth;->i:Z

    .line 21
    .line 22
    new-instance v1, Ljava/util/ArrayList;

    .line 23
    .line 24
    iget-object v2, v0, Lth;->k:Ljava/util/ArrayList;

    .line 25
    .line 26
    invoke-direct {v1, v2}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 27
    .line 28
    .line 29
    :try_start_5
    monitor-exit v0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 30
    :goto_0
    monitor-exit p0

    .line 31
    return-object v1

    .line 32
    :goto_1
    :try_start_6
    monitor-exit v0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_0

    .line 33
    :try_start_7
    throw v1

    .line 34
    :catchall_0
    move-exception v1

    .line 35
    goto :goto_1

    .line 36
    :goto_2
    monitor-exit p0
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_1

    .line 37
    throw v0

    .line 38
    :catchall_1
    move-exception v0

    .line 39
    goto :goto_2
.end method

.method public final declared-synchronized k()Ljava/util/ArrayList;
    .locals 4

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-object v0, p0, Lyt1;->f:Lth;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 3
    .line 4
    const/4 v1, 0x0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    monitor-exit p0

    .line 8
    return-object v1

    .line 9
    :cond_0
    :try_start_1
    invoke-virtual {p0}, Lyt1;->d()Z

    .line 10
    .line 11
    .line 12
    move-result v2

    .line 13
    monitor-enter v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 14
    :try_start_2
    iget-boolean v3, v0, Lth;->g:Z
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 15
    .line 16
    if-ne v2, v3, :cond_1

    .line 17
    .line 18
    :try_start_3
    monitor-exit v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 19
    goto :goto_0

    .line 20
    :cond_1
    :try_start_4
    iput-boolean v2, v0, Lth;->g:Z

    .line 21
    .line 22
    new-instance v1, Ljava/util/ArrayList;

    .line 23
    .line 24
    iget-object v2, v0, Lth;->k:Ljava/util/ArrayList;

    .line 25
    .line 26
    invoke-direct {v1, v2}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 27
    .line 28
    .line 29
    :try_start_5
    monitor-exit v0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 30
    :goto_0
    monitor-exit p0

    .line 31
    return-object v1

    .line 32
    :goto_1
    :try_start_6
    monitor-exit v0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_0

    .line 33
    :try_start_7
    throw v1

    .line 34
    :catchall_0
    move-exception v1

    .line 35
    goto :goto_1

    .line 36
    :goto_2
    monitor-exit p0
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_1

    .line 37
    throw v0

    .line 38
    :catchall_1
    move-exception v0

    .line 39
    goto :goto_2
.end method

.method public final declared-synchronized l()Ljava/util/ArrayList;
    .locals 4

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-object v0, p0, Lyt1;->f:Lth;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 3
    .line 4
    const/4 v1, 0x0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    monitor-exit p0

    .line 8
    return-object v1

    .line 9
    :cond_0
    :try_start_1
    invoke-virtual {p0}, Lyt1;->e()Lr52;

    .line 10
    .line 11
    .line 12
    move-result-object v2

    .line 13
    monitor-enter v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 14
    :try_start_2
    iget-object v3, v0, Lth;->h:Lr52;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 15
    .line 16
    if-ne v2, v3, :cond_1

    .line 17
    .line 18
    :try_start_3
    monitor-exit v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 19
    goto :goto_0

    .line 20
    :cond_1
    :try_start_4
    iput-object v2, v0, Lth;->h:Lr52;

    .line 21
    .line 22
    new-instance v1, Ljava/util/ArrayList;

    .line 23
    .line 24
    iget-object v2, v0, Lth;->k:Ljava/util/ArrayList;

    .line 25
    .line 26
    invoke-direct {v1, v2}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 27
    .line 28
    .line 29
    :try_start_5
    monitor-exit v0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 30
    :goto_0
    monitor-exit p0

    .line 31
    return-object v1

    .line 32
    :goto_1
    :try_start_6
    monitor-exit v0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_0

    .line 33
    :try_start_7
    throw v1

    .line 34
    :catchall_0
    move-exception v1

    .line 35
    goto :goto_1

    .line 36
    :goto_2
    monitor-exit p0
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_1

    .line 37
    throw v0

    .line 38
    :catchall_1
    move-exception v0

    .line 39
    goto :goto_2
.end method
