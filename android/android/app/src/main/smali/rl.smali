.class public final Lrl;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lag0;

.field public final b:Ltl0;

.field public final c:Lp32;

.field public final d:Ljava/util/concurrent/ExecutorService;

.field public final e:Ljava/util/concurrent/ExecutorService;

.field public final f:Lgw1;

.field public final g:Leo2;


# direct methods
.method public constructor <init>(Lag0;Ltl0;Lp32;Ljava/util/concurrent/ExecutorService;Ljava/util/concurrent/ExecutorService;Lgw1;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lrl;->a:Lag0;

    .line 14
    .line 15
    iput-object p2, p0, Lrl;->b:Ltl0;

    .line 16
    .line 17
    iput-object p3, p0, Lrl;->c:Lp32;

    .line 18
    .line 19
    iput-object p4, p0, Lrl;->d:Ljava/util/concurrent/ExecutorService;

    .line 20
    .line 21
    iput-object p5, p0, Lrl;->e:Ljava/util/concurrent/ExecutorService;

    .line 22
    .line 23
    iput-object p6, p0, Lrl;->f:Lgw1;

    .line 24
    .line 25
    new-instance p1, Leo2;

    .line 26
    .line 27
    const/4 p2, 0x0

    .line 28
    invoke-direct {p1, p2, p2}, Leo2;-><init>(BZ)V

    .line 29
    .line 30
    .line 31
    new-instance p2, Ljava/util/HashMap;

    .line 32
    .line 33
    invoke-direct {p2}, Ljava/util/HashMap;-><init>()V

    .line 34
    .line 35
    .line 36
    iput-object p2, p1, Leo2;->X:Ljava/lang/Object;

    .line 37
    .line 38
    iput-object p1, p0, Lrl;->g:Leo2;

    .line 39
    .line 40
    return-void
.end method


# virtual methods
.method public final a()V
    .locals 2

    .line 1
    iget-object v0, p0, Lrl;->g:Leo2;

    .line 2
    .line 3
    invoke-virtual {v0}, Leo2;->j()V

    .line 4
    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    :try_start_0
    new-instance v1, Lpl;

    .line 8
    .line 9
    invoke-direct {v1, p0, v0}, Lpl;-><init>(Ljava/lang/Object;B)V

    .line 10
    .line 11
    .line 12
    iget-object p0, p0, Lrl;->e:Ljava/util/concurrent/ExecutorService;

    .line 13
    .line 14
    invoke-static {v1, p0}, Lmv2;->a(Ljava/util/concurrent/Callable;Ljava/util/concurrent/ExecutorService;)Lmv2;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :catch_0
    move-exception p0

    .line 19
    const-string v1, "Failed to schedule disk-cache clear"

    .line 20
    .line 21
    new-array v0, v0, [Ljava/lang/Object;

    .line 22
    .line 23
    invoke-static {p0, v1, v0}, Lgq0;->v(Ljava/lang/Exception;Ljava/lang/String;[Ljava/lang/Object;)V

    .line 24
    .line 25
    .line 26
    invoke-static {p0}, Lmv2;->b(Ljava/lang/Exception;)Lmv2;

    .line 27
    .line 28
    .line 29
    return-void
.end method

.method public final b(Ltm2;)Z
    .locals 8

    .line 1
    iget-object v0, p0, Lrl;->g:Leo2;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object v1, v0, Leo2;->X:Ljava/lang/Object;

    .line 5
    .line 6
    check-cast v1, Ljava/util/HashMap;

    .line 7
    .line 8
    invoke-virtual {v1, p1}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 9
    .line 10
    .line 11
    move-result v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 12
    const/4 v2, 0x1

    .line 13
    if-nez v1, :cond_0

    .line 14
    .line 15
    monitor-exit v0

    .line 16
    goto :goto_0

    .line 17
    :cond_0
    :try_start_1
    iget-object v1, v0, Leo2;->X:Ljava/lang/Object;

    .line 18
    .line 19
    check-cast v1, Ljava/util/HashMap;

    .line 20
    .line 21
    invoke-virtual {v1, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    check-cast v1, Ldl0;

    .line 26
    .line 27
    monitor-enter v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 28
    :try_start_2
    invoke-static {v1}, Ldl0;->x(Ldl0;)Z

    .line 29
    .line 30
    .line 31
    move-result v3

    .line 32
    if-nez v3, :cond_3

    .line 33
    .line 34
    iget-object v3, v0, Leo2;->X:Ljava/lang/Object;

    .line 35
    .line 36
    check-cast v3, Ljava/util/HashMap;

    .line 37
    .line 38
    invoke-virtual {v3, p1}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    const-class v3, Leo2;

    .line 42
    .line 43
    const-string v4, "Found closed reference %d for key %s (%d)"

    .line 44
    .line 45
    invoke-static {v1}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 46
    .line 47
    .line 48
    move-result v5

    .line 49
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 50
    .line 51
    .line 52
    move-result-object v5

    .line 53
    iget-object v6, p1, Ltm2;->a:Ljava/lang/String;

    .line 54
    .line 55
    invoke-static {p1}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 56
    .line 57
    .line 58
    move-result v7

    .line 59
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 60
    .line 61
    .line 62
    move-result-object v7

    .line 63
    filled-new-array {v5, v6, v7}, [Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object v5

    .line 67
    invoke-static {v3, v4, v5}, Lgq0;->u(Ljava/lang/Class;Ljava/lang/String;[Ljava/lang/Object;)V

    .line 68
    .line 69
    .line 70
    monitor-exit v1
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 71
    monitor-exit v0

    .line 72
    :goto_0
    iget-object v0, p0, Lrl;->a:Lag0;

    .line 73
    .line 74
    invoke-virtual {v0, p1}, Lag0;->e(Ltm2;)Z

    .line 75
    .line 76
    .line 77
    move-result v0

    .line 78
    if-eqz v0, :cond_1

    .line 79
    .line 80
    return v2

    .line 81
    :cond_1
    iget-object v0, p0, Lrl;->f:Lgw1;

    .line 82
    .line 83
    const-class v1, Lrl;

    .line 84
    .line 85
    iget-object v3, p0, Lrl;->g:Leo2;

    .line 86
    .line 87
    invoke-virtual {v3, p1}, Leo2;->m(Ltm2;)Ldl0;

    .line 88
    .line 89
    .line 90
    move-result-object v3

    .line 91
    if-eqz v3, :cond_2

    .line 92
    .line 93
    invoke-virtual {v3}, Ldl0;->close()V

    .line 94
    .line 95
    .line 96
    const-string p0, "Found image for %s in staging area"

    .line 97
    .line 98
    iget-object p1, p1, Ltm2;->a:Ljava/lang/String;

    .line 99
    .line 100
    invoke-static {p0, p1, v1}, Lgq0;->r(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Class;)V

    .line 101
    .line 102
    .line 103
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 104
    .line 105
    .line 106
    return v2

    .line 107
    :cond_2
    const-string v2, "Did not find image for %s in staging area"

    .line 108
    .line 109
    iget-object v3, p1, Ltm2;->a:Ljava/lang/String;

    .line 110
    .line 111
    invoke-static {v2, v3, v1}, Lgq0;->r(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Class;)V

    .line 112
    .line 113
    .line 114
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 115
    .line 116
    .line 117
    :try_start_3
    iget-object p0, p0, Lrl;->a:Lag0;

    .line 118
    .line 119
    invoke-virtual {p0, p1}, Lag0;->d(Ltm2;)Z

    .line 120
    .line 121
    .line 122
    move-result p0
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_0

    .line 123
    goto :goto_1

    .line 124
    :catch_0
    const/4 p0, 0x0

    .line 125
    :goto_1
    return p0

    .line 126
    :cond_3
    :try_start_4
    monitor-exit v1
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 127
    monitor-exit v0

    .line 128
    return v2

    .line 129
    :goto_2
    :try_start_5
    monitor-exit v1
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 130
    :try_start_6
    throw p0

    .line 131
    :catchall_0
    move-exception p0

    .line 132
    goto :goto_2

    .line 133
    :goto_3
    monitor-exit v0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_1

    .line 134
    throw p0

    .line 135
    :catchall_1
    move-exception p0

    .line 136
    goto :goto_3
.end method

.method public final c(Ltm2;)Lnu0;
    .locals 6

    .line 1
    iget-object v0, p1, Ltm2;->a:Ljava/lang/String;

    .line 2
    .line 3
    const-class v1, Lrl;

    .line 4
    .line 5
    iget-object v2, p0, Lrl;->f:Lgw1;

    .line 6
    .line 7
    :try_start_0
    const-string v3, "Disk cache read for %s"

    .line 8
    .line 9
    invoke-static {v3, v0, v1}, Lgq0;->r(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Class;)V

    .line 10
    .line 11
    .line 12
    iget-object v3, p0, Lrl;->a:Lag0;

    .line 13
    .line 14
    invoke-virtual {v3, p1}, Lag0;->b(Ltm2;)Lgr0;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    if-nez p1, :cond_0

    .line 19
    .line 20
    const-string p0, "Disk cache miss for %s"

    .line 21
    .line 22
    invoke-static {p0, v0, v1}, Lgq0;->r(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Class;)V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    return-object p0

    .line 30
    :cond_0
    iget-object p1, p1, Lgr0;->a:Ljava/io/File;

    .line 31
    .line 32
    const-string v3, "Found entry in disk cache for %s"

    .line 33
    .line 34
    invoke-static {v3, v0, v1}, Lgq0;->r(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Class;)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    new-instance v3, Ljava/io/FileInputStream;

    .line 41
    .line 42
    invoke-direct {v3, p1}, Ljava/io/FileInputStream;-><init>(Ljava/io/File;)V
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 43
    .line 44
    .line 45
    :try_start_1
    iget-object p0, p0, Lrl;->b:Ltl0;

    .line 46
    .line 47
    invoke-virtual {p1}, Ljava/io/File;->length()J

    .line 48
    .line 49
    .line 50
    move-result-wide v4

    .line 51
    long-to-int p1, v4

    .line 52
    new-instance v4, Lqq1;

    .line 53
    .line 54
    iget-object v5, p0, Ltl0;->X:Ljava/lang/Object;

    .line 55
    .line 56
    check-cast v5, Lnq1;

    .line 57
    .line 58
    invoke-direct {v4, v5, p1}, Lqq1;-><init>(Lnq1;I)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 59
    .line 60
    .line 61
    :try_start_2
    iget-object p0, p0, Ltl0;->Y:Ljava/lang/Object;

    .line 62
    .line 63
    check-cast p0, Lp32;

    .line 64
    .line 65
    invoke-virtual {p0, v3, v4}, Lp32;->a(Ljava/io/InputStream;Ljava/io/OutputStream;)V

    .line 66
    .line 67
    .line 68
    invoke-virtual {v4}, Lqq1;->e()Lpq1;

    .line 69
    .line 70
    .line 71
    move-result-object p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 72
    :try_start_3
    invoke-virtual {v4}, Lqq1;->close()V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 73
    .line 74
    .line 75
    :try_start_4
    invoke-virtual {v3}, Ljava/io/InputStream;->close()V

    .line 76
    .line 77
    .line 78
    const-string p1, "Successful read from disk cache for %s"

    .line 79
    .line 80
    invoke-static {p1, v0, v1}, Lgq0;->r(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Class;)V

    .line 81
    .line 82
    .line 83
    new-instance p1, Lnu0;

    .line 84
    .line 85
    const/4 v1, 0x5

    .line 86
    invoke-direct {p1, p0, v1}, Lnu0;-><init>(Ljava/lang/Object;B)V
    :try_end_4
    .catch Ljava/io/IOException; {:try_start_4 .. :try_end_4} :catch_0

    .line 87
    .line 88
    .line 89
    return-object p1

    .line 90
    :catchall_0
    move-exception p0

    .line 91
    :try_start_5
    invoke-virtual {v4}, Lqq1;->close()V

    .line 92
    .line 93
    .line 94
    throw p0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 95
    :catchall_1
    move-exception p0

    .line 96
    :try_start_6
    invoke-virtual {v3}, Ljava/io/InputStream;->close()V

    .line 97
    .line 98
    .line 99
    throw p0
    :try_end_6
    .catch Ljava/io/IOException; {:try_start_6 .. :try_end_6} :catch_0

    .line 100
    :catch_0
    move-exception p0

    .line 101
    const-string p1, "Exception reading from cache for %s"

    .line 102
    .line 103
    filled-new-array {v0}, [Ljava/lang/Object;

    .line 104
    .line 105
    .line 106
    move-result-object v0

    .line 107
    invoke-static {p0, p1, v0}, Lgq0;->v(Ljava/lang/Exception;Ljava/lang/String;[Ljava/lang/Object;)V

    .line 108
    .line 109
    .line 110
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 111
    .line 112
    .line 113
    throw p0
.end method

.method public final d(Ltm2;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lrl;->g:Leo2;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Leo2;->s(Ltm2;)V

    .line 4
    .line 5
    .line 6
    :try_start_0
    new-instance v0, Lol;

    .line 7
    .line 8
    const/4 v1, 0x0

    .line 9
    invoke-direct {v0, p0, p1, v1}, Lol;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 10
    .line 11
    .line 12
    iget-object p0, p0, Lrl;->e:Ljava/util/concurrent/ExecutorService;

    .line 13
    .line 14
    invoke-static {v0, p0}, Lmv2;->a(Ljava/util/concurrent/Callable;Ljava/util/concurrent/ExecutorService;)Lmv2;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :catch_0
    move-exception p0

    .line 19
    iget-object p1, p1, Ltm2;->a:Ljava/lang/String;

    .line 20
    .line 21
    filled-new-array {p1}, [Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    const-string v0, "Failed to schedule disk-cache remove for %s"

    .line 26
    .line 27
    invoke-static {p0, v0, p1}, Lgq0;->v(Ljava/lang/Exception;Ljava/lang/String;[Ljava/lang/Object;)V

    .line 28
    .line 29
    .line 30
    invoke-static {p0}, Lmv2;->b(Ljava/lang/Exception;)Lmv2;

    .line 31
    .line 32
    .line 33
    return-void
.end method

.method public final e(Ltm2;Ldl0;)V
    .locals 4

    .line 1
    iget-object v0, p1, Ltm2;->a:Ljava/lang/String;

    .line 2
    .line 3
    const-string v1, "About to write to disk-cache for key %s"

    .line 4
    .line 5
    const-class v2, Lrl;

    .line 6
    .line 7
    invoke-static {v1, v0, v2}, Lgq0;->r(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Class;)V

    .line 8
    .line 9
    .line 10
    :try_start_0
    iget-object v1, p0, Lrl;->a:Lag0;

    .line 11
    .line 12
    new-instance v3, Lql;

    .line 13
    .line 14
    invoke-direct {v3, p2, p0, p1}, Lql;-><init>(Ldl0;Lrl;Ltm2;)V

    .line 15
    .line 16
    .line 17
    invoke-virtual {v1, v3, p1}, Lag0;->f(Lql;Ltm2;)V

    .line 18
    .line 19
    .line 20
    iget-object p0, p0, Lrl;->f:Lgw1;

    .line 21
    .line 22
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    const-string p0, "Successful disk-cache write for key %s"

    .line 26
    .line 27
    invoke-static {p0, v0, v2}, Lgq0;->r(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Class;)V
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 28
    .line 29
    .line 30
    return-void

    .line 31
    :catch_0
    move-exception p0

    .line 32
    const-string p1, "Failed to write to disk-cache for key %s"

    .line 33
    .line 34
    filled-new-array {v0}, [Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    move-result-object p2

    .line 38
    invoke-static {p0, p1, p2}, Lgq0;->v(Ljava/lang/Exception;Ljava/lang/String;[Ljava/lang/Object;)V

    .line 39
    .line 40
    .line 41
    return-void
.end method
