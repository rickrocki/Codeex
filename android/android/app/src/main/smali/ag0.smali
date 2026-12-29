.class public final Lag0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lyi0;

.field public final b:Ljb0;

.field public final c:Lew1;

.field public final d:I

.field public final e:I

.field public f:I

.field public final g:Ljava/util/HashSet;

.field public h:J

.field public final i:Lmo2;

.field public final j:Lzf0;

.field public final k:Lfw1;

.field public final l:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Lyi0;Ljb0;Lph;Lfw1;Lew1;Ljava/util/concurrent/ExecutorService;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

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
    iput-object p1, p0, Lag0;->a:Lyi0;

    .line 14
    .line 15
    iput-object p2, p0, Lag0;->b:Ljb0;

    .line 16
    .line 17
    iput-object p5, p0, Lag0;->c:Lew1;

    .line 18
    .line 19
    new-instance p1, Ljava/lang/Object;

    .line 20
    .line 21
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 22
    .line 23
    .line 24
    iput-object p1, p0, Lag0;->l:Ljava/lang/Object;

    .line 25
    .line 26
    iget p1, p3, Lph;->a:I

    .line 27
    .line 28
    int-to-long p1, p1

    .line 29
    long-to-int p1, p1

    .line 30
    iput p1, p0, Lag0;->d:I

    .line 31
    .line 32
    iget p1, p3, Lph;->b:I

    .line 33
    .line 34
    int-to-long p1, p1

    .line 35
    long-to-int p1, p1

    .line 36
    iput p1, p0, Lag0;->e:I

    .line 37
    .line 38
    iput p1, p0, Lag0;->f:I

    .line 39
    .line 40
    const-class p1, Lmo2;

    .line 41
    .line 42
    monitor-enter p1

    .line 43
    :try_start_0
    sget-object p2, Lmo2;->h:Lmo2;

    .line 44
    .line 45
    if-nez p2, :cond_0

    .line 46
    .line 47
    new-instance p2, Lmo2;

    .line 48
    .line 49
    invoke-direct {p2}, Lmo2;-><init>()V

    .line 50
    .line 51
    .line 52
    sput-object p2, Lmo2;->h:Lmo2;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 53
    .line 54
    :cond_0
    monitor-exit p1

    .line 55
    iput-object p2, p0, Lag0;->i:Lmo2;

    .line 56
    .line 57
    const-wide/16 p1, -0x1

    .line 58
    .line 59
    iput-wide p1, p0, Lag0;->h:J

    .line 60
    .line 61
    new-instance p3, Lzf0;

    .line 62
    .line 63
    invoke-direct {p3}, Ljava/lang/Object;-><init>()V

    .line 64
    .line 65
    .line 66
    iput-wide p1, p3, Lzf0;->a:J

    .line 67
    .line 68
    iput-wide p1, p3, Lzf0;->b:J

    .line 69
    .line 70
    iput-object p3, p0, Lag0;->j:Lzf0;

    .line 71
    .line 72
    sget-object p1, Lfw1;->c0:Lfw1;

    .line 73
    .line 74
    iput-object p1, p0, Lag0;->k:Lfw1;

    .line 75
    .line 76
    new-instance p1, Ljava/util/HashSet;

    .line 77
    .line 78
    invoke-direct {p1}, Ljava/util/HashSet;-><init>()V

    .line 79
    .line 80
    .line 81
    iput-object p1, p0, Lag0;->g:Ljava/util/HashSet;

    .line 82
    .line 83
    new-instance p0, Ljava/util/concurrent/CountDownLatch;

    .line 84
    .line 85
    const/4 p1, 0x0

    .line 86
    invoke-direct {p0, p1}, Ljava/util/concurrent/CountDownLatch;-><init>(I)V

    .line 87
    .line 88
    .line 89
    return-void

    .line 90
    :goto_0
    :try_start_1
    monitor-exit p1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 91
    throw p0

    .line 92
    :catchall_0
    move-exception p0

    .line 93
    goto :goto_0
.end method


# virtual methods
.method public final a(J)V
    .locals 17

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    iget-object v0, v1, Lag0;->a:Lyi0;

    .line 4
    .line 5
    :try_start_0
    invoke-virtual {v0}, Lyi0;->d()Ljava/util/Collection;

    .line 6
    .line 7
    .line 8
    move-result-object v2

    .line 9
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    invoke-virtual {v1, v2}, Lag0;->c(Ljava/util/Collection;)Ljava/util/ArrayList;

    .line 13
    .line 14
    .line 15
    move-result-object v2
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_1

    .line 16
    iget-object v3, v1, Lag0;->j:Lzf0;

    .line 17
    .line 18
    invoke-virtual {v3}, Lzf0;->b()J

    .line 19
    .line 20
    .line 21
    move-result-wide v4

    .line 22
    sub-long v4, v4, p1

    .line 23
    .line 24
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 25
    .line 26
    .line 27
    move-result v6

    .line 28
    const-wide/16 v7, 0x0

    .line 29
    .line 30
    const/4 v9, 0x0

    .line 31
    move-wide v11, v7

    .line 32
    move v10, v9

    .line 33
    :cond_0
    :goto_0
    if-ge v10, v6, :cond_3

    .line 34
    .line 35
    invoke-virtual {v2, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object v13

    .line 39
    add-int/lit8 v10, v10, 0x1

    .line 40
    .line 41
    check-cast v13, Lpb0;

    .line 42
    .line 43
    cmp-long v14, v11, v4

    .line 44
    .line 45
    if-gtz v14, :cond_3

    .line 46
    .line 47
    invoke-virtual {v0}, Lyi0;->c()Lyf0;

    .line 48
    .line 49
    .line 50
    invoke-virtual {v13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 51
    .line 52
    .line 53
    iget-object v14, v13, Lpb0;->b:Lgr0;

    .line 54
    .line 55
    iget-object v14, v14, Lgr0;->a:Ljava/io/File;

    .line 56
    .line 57
    invoke-virtual {v14}, Ljava/io/File;->exists()Z

    .line 58
    .line 59
    .line 60
    move-result v15

    .line 61
    if-nez v15, :cond_1

    .line 62
    .line 63
    move-wide v15, v7

    .line 64
    goto :goto_1

    .line 65
    :cond_1
    invoke-virtual {v14}, Ljava/io/File;->length()J

    .line 66
    .line 67
    .line 68
    move-result-wide v15

    .line 69
    invoke-virtual {v14}, Ljava/io/File;->delete()Z

    .line 70
    .line 71
    .line 72
    move-result v14

    .line 73
    if-nez v14, :cond_2

    .line 74
    .line 75
    const-wide/16 v15, -0x1

    .line 76
    .line 77
    :cond_2
    :goto_1
    iget-object v14, v1, Lag0;->g:Ljava/util/HashSet;

    .line 78
    .line 79
    iget-object v13, v13, Lpb0;->a:Ljava/lang/String;

    .line 80
    .line 81
    invoke-virtual {v14, v13}, Ljava/util/HashSet;->remove(Ljava/lang/Object;)Z

    .line 82
    .line 83
    .line 84
    cmp-long v13, v15, v7

    .line 85
    .line 86
    if-lez v13, :cond_0

    .line 87
    .line 88
    add-int/lit8 v9, v9, 0x1

    .line 89
    .line 90
    add-long/2addr v11, v15

    .line 91
    invoke-static {}, La93;->q()La93;

    .line 92
    .line 93
    .line 94
    move-result-object v13

    .line 95
    invoke-virtual {v13}, La93;->r()V

    .line 96
    .line 97
    .line 98
    goto :goto_0

    .line 99
    :cond_3
    neg-long v1, v11

    .line 100
    int-to-long v4, v9

    .line 101
    neg-long v4, v4

    .line 102
    invoke-virtual {v3, v1, v2, v4, v5}, Lzf0;->c(JJ)V

    .line 103
    .line 104
    .line 105
    :try_start_1
    invoke-virtual {v0}, Lyi0;->c()Lyf0;

    .line 106
    .line 107
    .line 108
    move-result-object v0

    .line 109
    check-cast v0, Lmm;

    .line 110
    .line 111
    iget-object v1, v0, Lmm;->b:Ljava/lang/Object;

    .line 112
    .line 113
    check-cast v1, Ljava/io/File;

    .line 114
    .line 115
    new-instance v2, Lpw;

    .line 116
    .line 117
    invoke-direct {v2, v0}, Lpw;-><init>(Ljava/lang/Object;)V

    .line 118
    .line 119
    .line 120
    invoke-static {v1, v2}, Lt04;->b(Ljava/io/File;Lsr0;)V
    :try_end_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_0

    .line 121
    .line 122
    .line 123
    goto :goto_2

    .line 124
    :catch_0
    move-exception v0

    .line 125
    const-class v1, Lyi0;

    .line 126
    .line 127
    const-string v2, "purgeUnexpectedResources"

    .line 128
    .line 129
    invoke-static {v1, v2, v0}, Lgq0;->f(Ljava/lang/Class;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 130
    .line 131
    .line 132
    :goto_2
    return-void

    .line 133
    :catch_1
    move-exception v0

    .line 134
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 135
    .line 136
    .line 137
    iget-object v1, v1, Lag0;->c:Lew1;

    .line 138
    .line 139
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 140
    .line 141
    .line 142
    throw v0
.end method

.method public final b(Ltm2;)Lgr0;
    .locals 10

    .line 1
    invoke-static {}, La93;->q()La93;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const/4 v1, 0x0

    .line 6
    :try_start_0
    iget-object v2, p0, Lag0;->l:Ljava/lang/Object;

    .line 7
    .line 8
    monitor-enter v2
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 9
    :try_start_1
    invoke-static {p1}, Lhw3;->f(Ltm2;)Ljava/util/ArrayList;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 14
    .line 15
    .line 16
    move-result v3

    .line 17
    const/4 v4, 0x0

    .line 18
    move-object v5, v1

    .line 19
    move-object v6, v5

    .line 20
    :goto_0
    if-ge v4, v3, :cond_1

    .line 21
    .line 22
    invoke-virtual {p1, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v5

    .line 26
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    move-object v6, v5

    .line 30
    check-cast v6, Ljava/lang/String;

    .line 31
    .line 32
    iget-object v6, p0, Lag0;->a:Lyi0;

    .line 33
    .line 34
    move-object v7, v5

    .line 35
    check-cast v7, Ljava/lang/String;

    .line 36
    .line 37
    invoke-virtual {v6}, Lyi0;->c()Lyf0;

    .line 38
    .line 39
    .line 40
    move-result-object v6

    .line 41
    check-cast v6, Lmm;

    .line 42
    .line 43
    invoke-virtual {v6, v7}, Lmm;->d(Ljava/lang/String;)Ljava/io/File;

    .line 44
    .line 45
    .line 46
    move-result-object v7

    .line 47
    invoke-virtual {v7}, Ljava/io/File;->exists()Z

    .line 48
    .line 49
    .line 50
    move-result v8

    .line 51
    if-eqz v8, :cond_0

    .line 52
    .line 53
    iget-object v6, v6, Lmm;->e:Ljava/lang/Object;

    .line 54
    .line 55
    check-cast v6, Lfw1;

    .line 56
    .line 57
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 58
    .line 59
    .line 60
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 61
    .line 62
    .line 63
    move-result-wide v8

    .line 64
    invoke-virtual {v7, v8, v9}, Ljava/io/File;->setLastModified(J)Z

    .line 65
    .line 66
    .line 67
    new-instance v6, Lgr0;

    .line 68
    .line 69
    invoke-direct {v6, v7}, Lgr0;-><init>(Ljava/io/File;)V

    .line 70
    .line 71
    .line 72
    goto :goto_1

    .line 73
    :cond_0
    move-object v6, v1

    .line 74
    :goto_1
    if-nez v6, :cond_1

    .line 75
    .line 76
    add-int/lit8 v4, v4, 0x1

    .line 77
    .line 78
    goto :goto_0

    .line 79
    :cond_1
    if-nez v6, :cond_2

    .line 80
    .line 81
    iget-object p1, p0, Lag0;->g:Ljava/util/HashSet;

    .line 82
    .line 83
    invoke-virtual {p1, v5}, Ljava/util/HashSet;->remove(Ljava/lang/Object;)Z

    .line 84
    .line 85
    .line 86
    goto :goto_2

    .line 87
    :cond_2
    if-eqz v5, :cond_3

    .line 88
    .line 89
    iget-object p1, p0, Lag0;->g:Ljava/util/HashSet;

    .line 90
    .line 91
    invoke-virtual {p1, v5}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 92
    .line 93
    .line 94
    :goto_2
    :try_start_2
    monitor-exit v2
    :try_end_2
    .catch Ljava/io/IOException; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 95
    invoke-virtual {v0}, La93;->r()V

    .line 96
    .line 97
    .line 98
    return-object v6

    .line 99
    :cond_3
    :try_start_3
    const-string p1, "Required value was null."

    .line 100
    .line 101
    new-instance v3, Ljava/lang/IllegalStateException;

    .line 102
    .line 103
    invoke-direct {v3, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 104
    .line 105
    .line 106
    throw v3
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 107
    :catchall_0
    move-exception p1

    .line 108
    :try_start_4
    monitor-exit v2

    .line 109
    throw p1
    :try_end_4
    .catch Ljava/io/IOException; {:try_start_4 .. :try_end_4} :catch_0
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 110
    :catch_0
    :try_start_5
    iget-object p0, p0, Lag0;->c:Lew1;

    .line 111
    .line 112
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 113
    .line 114
    .line 115
    invoke-virtual {v0}, La93;->r()V

    .line 116
    .line 117
    .line 118
    return-object v1

    .line 119
    :catchall_1
    move-exception p0

    .line 120
    invoke-virtual {v0}, La93;->r()V

    .line 121
    .line 122
    .line 123
    throw p0
.end method

.method public final c(Ljava/util/Collection;)Ljava/util/ArrayList;
    .locals 7

    .line 1
    iget-object v0, p0, Lag0;->k:Lfw1;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 7
    .line 8
    .line 9
    move-result-wide v0

    .line 10
    const-wide/32 v2, 0x6ddd00

    .line 11
    .line 12
    .line 13
    add-long/2addr v0, v2

    .line 14
    new-instance v2, Ljava/util/ArrayList;

    .line 15
    .line 16
    invoke-interface {p1}, Ljava/util/Collection;->size()I

    .line 17
    .line 18
    .line 19
    move-result v3

    .line 20
    invoke-direct {v2, v3}, Ljava/util/ArrayList;-><init>(I)V

    .line 21
    .line 22
    .line 23
    new-instance v3, Ljava/util/ArrayList;

    .line 24
    .line 25
    invoke-interface {p1}, Ljava/util/Collection;->size()I

    .line 26
    .line 27
    .line 28
    move-result v4

    .line 29
    invoke-direct {v3, v4}, Ljava/util/ArrayList;-><init>(I)V

    .line 30
    .line 31
    .line 32
    invoke-interface {p1}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 33
    .line 34
    .line 35
    move-result-object p1

    .line 36
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 37
    .line 38
    .line 39
    move-result v4

    .line 40
    if-eqz v4, :cond_1

    .line 41
    .line 42
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object v4

    .line 46
    check-cast v4, Lpb0;

    .line 47
    .line 48
    invoke-virtual {v4}, Lpb0;->a()J

    .line 49
    .line 50
    .line 51
    move-result-wide v5

    .line 52
    cmp-long v5, v5, v0

    .line 53
    .line 54
    if-lez v5, :cond_0

    .line 55
    .line 56
    invoke-virtual {v2, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 57
    .line 58
    .line 59
    goto :goto_0

    .line 60
    :cond_0
    invoke-virtual {v3, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 61
    .line 62
    .line 63
    goto :goto_0

    .line 64
    :cond_1
    iget-object p0, p0, Lag0;->b:Ljb0;

    .line 65
    .line 66
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 67
    .line 68
    .line 69
    new-instance p0, Lpd3;

    .line 70
    .line 71
    const/4 p1, 0x4

    .line 72
    invoke-direct {p0, p1}, Lpd3;-><init>(B)V

    .line 73
    .line 74
    .line 75
    invoke-static {v3, p0}, Lu20;->n(Ljava/util/List;Ljava/util/Comparator;)V

    .line 76
    .line 77
    .line 78
    invoke-virtual {v2, v3}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 79
    .line 80
    .line 81
    return-object v2
.end method

.method public final d(Ltm2;)Z
    .locals 7

    .line 1
    iget-object v0, p0, Lag0;->l:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    invoke-virtual {p0, p1}, Lag0;->e(Ltm2;)Z

    .line 5
    .line 6
    .line 7
    move-result v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 8
    const/4 v2, 0x1

    .line 9
    if-eqz v1, :cond_0

    .line 10
    .line 11
    monitor-exit v0

    .line 12
    return v2

    .line 13
    :cond_0
    const/4 v1, 0x0

    .line 14
    :try_start_1
    invoke-static {p1}, Lhw3;->f(Ltm2;)Ljava/util/ArrayList;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 19
    .line 20
    .line 21
    move-result v3

    .line 22
    move v4, v1

    .line 23
    :goto_0
    if-ge v4, v3, :cond_2

    .line 24
    .line 25
    invoke-virtual {p1, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v5

    .line 29
    check-cast v5, Ljava/lang/String;

    .line 30
    .line 31
    iget-object v6, p0, Lag0;->a:Lyi0;

    .line 32
    .line 33
    invoke-virtual {v6}, Lyi0;->c()Lyf0;

    .line 34
    .line 35
    .line 36
    move-result-object v6

    .line 37
    check-cast v6, Lmm;

    .line 38
    .line 39
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 40
    .line 41
    .line 42
    invoke-virtual {v6, v5}, Lmm;->d(Ljava/lang/String;)Ljava/io/File;

    .line 43
    .line 44
    .line 45
    move-result-object v6

    .line 46
    invoke-virtual {v6}, Ljava/io/File;->exists()Z

    .line 47
    .line 48
    .line 49
    move-result v6

    .line 50
    if-eqz v6, :cond_1

    .line 51
    .line 52
    iget-object p0, p0, Lag0;->g:Ljava/util/HashSet;

    .line 53
    .line 54
    invoke-virtual {p0, v5}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z
    :try_end_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 55
    .line 56
    .line 57
    monitor-exit v0

    .line 58
    return v2

    .line 59
    :cond_1
    add-int/lit8 v4, v4, 0x1

    .line 60
    .line 61
    goto :goto_0

    .line 62
    :cond_2
    monitor-exit v0

    .line 63
    return v1

    .line 64
    :catch_0
    monitor-exit v0

    .line 65
    return v1

    .line 66
    :catchall_0
    move-exception p0

    .line 67
    monitor-exit v0

    .line 68
    throw p0
.end method

.method public final e(Ltm2;)Z
    .locals 6

    .line 1
    iget-object v0, p0, Lag0;->l:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    invoke-static {p1}, Lhw3;->f(Ltm2;)Ljava/util/ArrayList;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    const/4 v2, 0x0

    .line 13
    move v3, v2

    .line 14
    :goto_0
    if-ge v3, v1, :cond_1

    .line 15
    .line 16
    invoke-virtual {p1, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v4

    .line 20
    check-cast v4, Ljava/lang/String;

    .line 21
    .line 22
    iget-object v5, p0, Lag0;->g:Ljava/util/HashSet;

    .line 23
    .line 24
    invoke-virtual {v5, v4}, Ljava/util/HashSet;->contains(Ljava/lang/Object;)Z

    .line 25
    .line 26
    .line 27
    move-result v4
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 28
    if-eqz v4, :cond_0

    .line 29
    .line 30
    monitor-exit v0

    .line 31
    const/4 p0, 0x1

    .line 32
    return p0

    .line 33
    :cond_0
    add-int/lit8 v3, v3, 0x1

    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_1
    monitor-exit v0

    .line 37
    return v2

    .line 38
    :catchall_0
    move-exception p0

    .line 39
    monitor-exit v0

    .line 40
    throw p0
.end method

.method public final f(Lql;Ltm2;)V
    .locals 9

    .line 1
    invoke-static {}, La93;->q()La93;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    iget-object v1, p0, Lag0;->l:Ljava/lang/Object;

    .line 6
    .line 7
    monitor-enter v1

    .line 8
    const/4 v2, 0x0

    .line 9
    :try_start_0
    invoke-static {p2}, Lhw3;->g(Lqm;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v3
    :try_end_0
    .catch Ljava/io/UnsupportedEncodingException; {:try_start_0 .. :try_end_0} :catch_1
    .catchall {:try_start_0 .. :try_end_0} :catchall_3

    .line 13
    monitor-exit v1

    .line 14
    :try_start_1
    invoke-virtual {p0, v3, p2}, Lag0;->h(Ljava/lang/String;Ltm2;)Lag3;

    .line 15
    .line 16
    .line 17
    move-result-object v1
    :try_end_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_2

    .line 18
    const/4 v4, 0x1

    .line 19
    :try_start_2
    invoke-virtual {v1, p1, p2}, Lag3;->S(Lql;Ltm2;)V

    .line 20
    .line 21
    .line 22
    iget-object p1, p0, Lag0;->l:Ljava/lang/Object;

    .line 23
    .line 24
    monitor-enter p1
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 25
    :try_start_3
    invoke-virtual {v1, p2}, Lag3;->H(Ltm2;)Lgr0;

    .line 26
    .line 27
    .line 28
    move-result-object p2

    .line 29
    iget-object v5, p0, Lag0;->g:Ljava/util/HashSet;

    .line 30
    .line 31
    invoke-virtual {v5, v3}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 32
    .line 33
    .line 34
    iget-object v3, p0, Lag0;->j:Lzf0;

    .line 35
    .line 36
    iget-object v5, p2, Lgr0;->a:Ljava/io/File;

    .line 37
    .line 38
    invoke-virtual {v5}, Ljava/io/File;->length()J

    .line 39
    .line 40
    .line 41
    move-result-wide v5

    .line 42
    const-wide/16 v7, 0x1

    .line 43
    .line 44
    invoke-virtual {v3, v5, v6, v7, v8}, Lzf0;->c(JJ)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 45
    .line 46
    .line 47
    :try_start_4
    monitor-exit p1

    .line 48
    iget-object p1, p2, Lgr0;->a:Ljava/io/File;

    .line 49
    .line 50
    invoke-virtual {p1}, Ljava/io/File;->length()J

    .line 51
    .line 52
    .line 53
    iget-object p0, p0, Lag0;->j:Lzf0;

    .line 54
    .line 55
    invoke-virtual {p0}, Lzf0;->b()J
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 56
    .line 57
    .line 58
    :try_start_5
    iget-object p0, v1, Lag3;->Y:Ljava/lang/Object;

    .line 59
    .line 60
    check-cast p0, Ljava/io/File;

    .line 61
    .line 62
    invoke-virtual {p0}, Ljava/io/File;->exists()Z

    .line 63
    .line 64
    .line 65
    move-result p1

    .line 66
    if-eqz p1, :cond_0

    .line 67
    .line 68
    invoke-virtual {p0}, Ljava/io/File;->delete()Z

    .line 69
    .line 70
    .line 71
    move-result p0

    .line 72
    if-eqz p0, :cond_1

    .line 73
    .line 74
    :cond_0
    move v2, v4

    .line 75
    :cond_1
    if-nez v2, :cond_2

    .line 76
    .line 77
    const-class p0, Lag0;

    .line 78
    .line 79
    const-string p1, "Failed to delete temp file"

    .line 80
    .line 81
    invoke-static {p0, p1}, Lgq0;->e(Ljava/lang/Class;Ljava/lang/String;)V
    :try_end_5
    .catch Ljava/io/IOException; {:try_start_5 .. :try_end_5} :catch_0
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 82
    .line 83
    .line 84
    :cond_2
    invoke-virtual {v0}, La93;->r()V

    .line 85
    .line 86
    .line 87
    return-void

    .line 88
    :catchall_0
    move-exception p0

    .line 89
    :try_start_6
    monitor-exit p1

    .line 90
    throw p0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_1

    .line 91
    :catchall_1
    move-exception p0

    .line 92
    :try_start_7
    iget-object p1, v1, Lag3;->Y:Ljava/lang/Object;

    .line 93
    .line 94
    check-cast p1, Ljava/io/File;

    .line 95
    .line 96
    invoke-virtual {p1}, Ljava/io/File;->exists()Z

    .line 97
    .line 98
    .line 99
    move-result p2

    .line 100
    if-eqz p2, :cond_3

    .line 101
    .line 102
    invoke-virtual {p1}, Ljava/io/File;->delete()Z

    .line 103
    .line 104
    .line 105
    move-result p1

    .line 106
    if-eqz p1, :cond_4

    .line 107
    .line 108
    :cond_3
    move v2, v4

    .line 109
    :cond_4
    if-nez v2, :cond_5

    .line 110
    .line 111
    const-class p1, Lag0;

    .line 112
    .line 113
    const-string p2, "Failed to delete temp file"

    .line 114
    .line 115
    invoke-static {p1, p2}, Lgq0;->e(Ljava/lang/Class;Ljava/lang/String;)V

    .line 116
    .line 117
    .line 118
    :cond_5
    throw p0
    :try_end_7
    .catch Ljava/io/IOException; {:try_start_7 .. :try_end_7} :catch_0
    .catchall {:try_start_7 .. :try_end_7} :catchall_2

    .line 119
    :catch_0
    move-exception p0

    .line 120
    :try_start_8
    const-class p1, Lag0;

    .line 121
    .line 122
    const-string p2, "Failed inserting a file into the cache"

    .line 123
    .line 124
    invoke-static {p1, p2, p0}, Lgq0;->f(Ljava/lang/Class;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 125
    .line 126
    .line 127
    throw p0
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_2

    .line 128
    :catchall_2
    move-exception p0

    .line 129
    invoke-virtual {v0}, La93;->r()V

    .line 130
    .line 131
    .line 132
    throw p0

    .line 133
    :catch_1
    move-exception p0

    .line 134
    :try_start_9
    new-instance p1, Ljava/lang/RuntimeException;

    .line 135
    .line 136
    invoke-direct {p1, p0}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/Throwable;)V

    .line 137
    .line 138
    .line 139
    throw p1
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_3

    .line 140
    :catchall_3
    move-exception p0

    .line 141
    monitor-exit v1

    .line 142
    throw p0
.end method

.method public final g()Z
    .locals 18

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    iget-object v0, v1, Lag0;->k:Lfw1;

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 9
    .line 10
    .line 11
    move-result-wide v2

    .line 12
    iget-object v4, v1, Lag0;->j:Lzf0;

    .line 13
    .line 14
    monitor-enter v4

    .line 15
    :try_start_0
    iget-boolean v0, v4, Lzf0;->c:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 16
    .line 17
    monitor-exit v4

    .line 18
    const/4 v4, 0x0

    .line 19
    if-eqz v0, :cond_0

    .line 20
    .line 21
    iget-wide v5, v1, Lag0;->h:J

    .line 22
    .line 23
    const-wide/16 v7, -0x1

    .line 24
    .line 25
    cmp-long v0, v5, v7

    .line 26
    .line 27
    if-eqz v0, :cond_0

    .line 28
    .line 29
    sub-long/2addr v2, v5

    .line 30
    const-wide/32 v5, 0x1b7740

    .line 31
    .line 32
    .line 33
    cmp-long v0, v2, v5

    .line 34
    .line 35
    if-gtz v0, :cond_0

    .line 36
    .line 37
    return v4

    .line 38
    :cond_0
    iget-object v0, v1, Lag0;->k:Lfw1;

    .line 39
    .line 40
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 41
    .line 42
    .line 43
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 44
    .line 45
    .line 46
    move-result-wide v2

    .line 47
    const-wide/32 v5, 0x6ddd00

    .line 48
    .line 49
    .line 50
    add-long/2addr v5, v2

    .line 51
    :try_start_1
    iget-object v0, v1, Lag0;->a:Lyi0;

    .line 52
    .line 53
    invoke-virtual {v0}, Lyi0;->d()Ljava/util/Collection;

    .line 54
    .line 55
    .line 56
    move-result-object v0

    .line 57
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 58
    .line 59
    .line 60
    invoke-interface {v0}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 61
    .line 62
    .line 63
    move-result-object v0

    .line 64
    const-wide/16 v7, 0x0

    .line 65
    .line 66
    move v9, v4

    .line 67
    move v10, v9

    .line 68
    move-wide v11, v7

    .line 69
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 70
    .line 71
    .line 72
    move-result v13

    .line 73
    const/4 v14, 0x1

    .line 74
    if-eqz v13, :cond_4

    .line 75
    .line 76
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 77
    .line 78
    .line 79
    move-result-object v13

    .line 80
    check-cast v13, Lpb0;
    :try_end_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_1

    .line 81
    .line 82
    add-int/lit8 v10, v10, 0x1

    .line 83
    .line 84
    move v15, v4

    .line 85
    move-wide/from16 v16, v5

    .line 86
    .line 87
    :try_start_2
    iget-wide v4, v13, Lpb0;->c:J

    .line 88
    .line 89
    cmp-long v6, v4, v7

    .line 90
    .line 91
    if-gez v6, :cond_1

    .line 92
    .line 93
    iget-object v4, v13, Lpb0;->b:Lgr0;

    .line 94
    .line 95
    iget-object v4, v4, Lgr0;->a:Ljava/io/File;

    .line 96
    .line 97
    invoke-virtual {v4}, Ljava/io/File;->length()J

    .line 98
    .line 99
    .line 100
    move-result-wide v4

    .line 101
    iput-wide v4, v13, Lpb0;->c:J

    .line 102
    .line 103
    :cond_1
    add-long/2addr v11, v4

    .line 104
    invoke-virtual {v13}, Lpb0;->a()J

    .line 105
    .line 106
    .line 107
    move-result-wide v4

    .line 108
    cmp-long v4, v4, v16

    .line 109
    .line 110
    if-lez v4, :cond_3

    .line 111
    .line 112
    iget-wide v4, v13, Lpb0;->c:J

    .line 113
    .line 114
    cmp-long v4, v4, v7

    .line 115
    .line 116
    if-gez v4, :cond_2

    .line 117
    .line 118
    iget-object v4, v13, Lpb0;->b:Lgr0;

    .line 119
    .line 120
    iget-object v4, v4, Lgr0;->a:Ljava/io/File;

    .line 121
    .line 122
    invoke-virtual {v4}, Ljava/io/File;->length()J

    .line 123
    .line 124
    .line 125
    move-result-wide v4

    .line 126
    iput-wide v4, v13, Lpb0;->c:J

    .line 127
    .line 128
    :cond_2
    invoke-virtual {v13}, Lpb0;->a()J

    .line 129
    .line 130
    .line 131
    move v9, v14

    .line 132
    :cond_3
    move v4, v15

    .line 133
    move-wide/from16 v5, v16

    .line 134
    .line 135
    goto :goto_0

    .line 136
    :cond_4
    move v15, v4

    .line 137
    if-eqz v9, :cond_5

    .line 138
    .line 139
    iget-object v0, v1, Lag0;->c:Lew1;

    .line 140
    .line 141
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 142
    .line 143
    .line 144
    :cond_5
    iget-object v4, v1, Lag0;->j:Lzf0;

    .line 145
    .line 146
    monitor-enter v4
    :try_end_2
    .catch Ljava/io/IOException; {:try_start_2 .. :try_end_2} :catch_0

    .line 147
    :try_start_3
    iget-wide v5, v4, Lzf0;->b:J
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 148
    .line 149
    :try_start_4
    monitor-exit v4

    .line 150
    int-to-long v7, v10

    .line 151
    cmp-long v0, v5, v7

    .line 152
    .line 153
    if-nez v0, :cond_6

    .line 154
    .line 155
    iget-object v0, v1, Lag0;->j:Lzf0;

    .line 156
    .line 157
    invoke-virtual {v0}, Lzf0;->b()J

    .line 158
    .line 159
    .line 160
    move-result-wide v4

    .line 161
    cmp-long v0, v4, v11

    .line 162
    .line 163
    if-eqz v0, :cond_7

    .line 164
    .line 165
    :cond_6
    iget-object v4, v1, Lag0;->j:Lzf0;

    .line 166
    .line 167
    monitor-enter v4
    :try_end_4
    .catch Ljava/io/IOException; {:try_start_4 .. :try_end_4} :catch_0

    .line 168
    :try_start_5
    iput-wide v7, v4, Lzf0;->b:J

    .line 169
    .line 170
    iput-wide v11, v4, Lzf0;->a:J

    .line 171
    .line 172
    iput-boolean v14, v4, Lzf0;->c:Z
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 173
    .line 174
    :try_start_6
    monitor-exit v4
    :try_end_6
    .catch Ljava/io/IOException; {:try_start_6 .. :try_end_6} :catch_0

    .line 175
    :cond_7
    iput-wide v2, v1, Lag0;->h:J

    .line 176
    .line 177
    return v14

    .line 178
    :goto_1
    :try_start_7
    monitor-exit v4
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_0

    .line 179
    :try_start_8
    throw v0
    :try_end_8
    .catch Ljava/io/IOException; {:try_start_8 .. :try_end_8} :catch_0

    .line 180
    :catchall_0
    move-exception v0

    .line 181
    goto :goto_1

    .line 182
    :goto_2
    :try_start_9
    monitor-exit v4
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_1

    .line 183
    :try_start_a
    throw v0
    :try_end_a
    .catch Ljava/io/IOException; {:try_start_a .. :try_end_a} :catch_0

    .line 184
    :catchall_1
    move-exception v0

    .line 185
    goto :goto_2

    .line 186
    :catch_0
    move-exception v0

    .line 187
    goto :goto_3

    .line 188
    :catch_1
    move-exception v0

    .line 189
    move v15, v4

    .line 190
    :goto_3
    iget-object v1, v1, Lag0;->c:Lew1;

    .line 191
    .line 192
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 193
    .line 194
    .line 195
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 196
    .line 197
    .line 198
    return v15

    .line 199
    :goto_4
    :try_start_b
    monitor-exit v4
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_2

    .line 200
    throw v0

    .line 201
    :catchall_2
    move-exception v0

    .line 202
    goto :goto_4
.end method

.method public final h(Ljava/lang/String;Ltm2;)Lag3;
    .locals 6

    .line 1
    iget-object p2, p0, Lag0;->l:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter p2

    .line 4
    :try_start_0
    invoke-virtual {p0}, Lag0;->g()Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    invoke-virtual {p0}, Lag0;->i()V

    .line 9
    .line 10
    .line 11
    iget-object v1, p0, Lag0;->j:Lzf0;

    .line 12
    .line 13
    invoke-virtual {v1}, Lzf0;->b()J

    .line 14
    .line 15
    .line 16
    move-result-wide v1

    .line 17
    iget v3, p0, Lag0;->f:I

    .line 18
    .line 19
    int-to-long v3, v3

    .line 20
    cmp-long v3, v1, v3

    .line 21
    .line 22
    if-lez v3, :cond_0

    .line 23
    .line 24
    if-nez v0, :cond_0

    .line 25
    .line 26
    iget-object v3, p0, Lag0;->j:Lzf0;

    .line 27
    .line 28
    monitor-enter v3
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 29
    const/4 v0, 0x0

    .line 30
    :try_start_1
    iput-boolean v0, v3, Lzf0;->c:Z

    .line 31
    .line 32
    const-wide/16 v4, -0x1

    .line 33
    .line 34
    iput-wide v4, v3, Lzf0;->b:J

    .line 35
    .line 36
    iput-wide v4, v3, Lzf0;->a:J
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 37
    .line 38
    :try_start_2
    monitor-exit v3

    .line 39
    invoke-virtual {p0}, Lag0;->g()Z
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 40
    .line 41
    .line 42
    goto :goto_1

    .line 43
    :goto_0
    :try_start_3
    monitor-exit v3
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 44
    :try_start_4
    throw p0

    .line 45
    :catchall_0
    move-exception v0

    .line 46
    move-object p0, v0

    .line 47
    goto :goto_0

    .line 48
    :cond_0
    :goto_1
    iget v0, p0, Lag0;->f:I

    .line 49
    .line 50
    int-to-long v3, v0

    .line 51
    cmp-long v0, v1, v3

    .line 52
    .line 53
    if-lez v0, :cond_1

    .line 54
    .line 55
    const-wide/16 v0, 0x9

    .line 56
    .line 57
    mul-long/2addr v3, v0

    .line 58
    const-wide/16 v0, 0xa

    .line 59
    .line 60
    div-long/2addr v3, v0

    .line 61
    invoke-virtual {p0, v3, v4}, Lag0;->a(J)V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 62
    .line 63
    .line 64
    :cond_1
    monitor-exit p2

    .line 65
    iget-object p0, p0, Lag0;->a:Lyi0;

    .line 66
    .line 67
    invoke-virtual {p0}, Lyi0;->c()Lyf0;

    .line 68
    .line 69
    .line 70
    move-result-object p0

    .line 71
    move-object v1, p0

    .line 72
    check-cast v1, Lmm;

    .line 73
    .line 74
    iget-object p0, v1, Lmm;->d:Ljava/lang/Object;

    .line 75
    .line 76
    check-cast p0, Lew1;

    .line 77
    .line 78
    const-string p2, "."

    .line 79
    .line 80
    const-string v0, ".tmp"

    .line 81
    .line 82
    new-instance v2, Ljava/io/File;

    .line 83
    .line 84
    invoke-virtual {v1, p1}, Lmm;->f(Ljava/lang/String;)Ljava/lang/String;

    .line 85
    .line 86
    .line 87
    move-result-object v3

    .line 88
    invoke-direct {v2, v3}, Ljava/io/File;-><init>(Ljava/lang/String;)V

    .line 89
    .line 90
    .line 91
    invoke-virtual {v2}, Ljava/io/File;->exists()Z

    .line 92
    .line 93
    .line 94
    move-result v3

    .line 95
    if-nez v3, :cond_2

    .line 96
    .line 97
    :try_start_5
    invoke-static {v2}, Lw04;->a(Ljava/io/File;)V
    :try_end_5
    .catch Las0; {:try_start_5 .. :try_end_5} :catch_0

    .line 98
    .line 99
    .line 100
    goto :goto_2

    .line 101
    :catch_0
    move-exception v0

    .line 102
    move-object p1, v0

    .line 103
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 104
    .line 105
    .line 106
    throw p1

    .line 107
    :cond_2
    :goto_2
    :try_start_6
    invoke-virtual {p1, p2}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 108
    .line 109
    .line 110
    move-result-object p2

    .line 111
    invoke-static {p2, v0, v2}, Ljava/io/File;->createTempFile(Ljava/lang/String;Ljava/lang/String;Ljava/io/File;)Ljava/io/File;

    .line 112
    .line 113
    .line 114
    move-result-object v3

    .line 115
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 116
    .line 117
    .line 118
    new-instance v0, Lag3;

    .line 119
    .line 120
    const/16 v4, 0x8

    .line 121
    .line 122
    const/4 v5, 0x0

    .line 123
    move-object v2, p1

    .line 124
    invoke-direct/range {v0 .. v5}, Lag3;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;BZ)V
    :try_end_6
    .catch Ljava/io/IOException; {:try_start_6 .. :try_end_6} :catch_1

    .line 125
    .line 126
    .line 127
    return-object v0

    .line 128
    :catch_1
    move-exception v0

    .line 129
    move-object p1, v0

    .line 130
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 131
    .line 132
    .line 133
    throw p1

    .line 134
    :catchall_1
    move-exception v0

    .line 135
    move-object p0, v0

    .line 136
    monitor-exit p2

    .line 137
    throw p0
.end method

.method public final i()V
    .locals 10

    .line 1
    iget-object v0, p0, Lag0;->a:Lyi0;

    .line 2
    .line 3
    :try_start_0
    invoke-virtual {v0}, Lyi0;->c()Lyf0;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, Lmm;

    .line 8
    .line 9
    iget-boolean v0, v0, Lmm;->a:Z
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 10
    .line 11
    goto :goto_0

    .line 12
    :catch_0
    const/4 v0, 0x0

    .line 13
    :goto_0
    const/4 v1, 0x1

    .line 14
    if-eqz v0, :cond_0

    .line 15
    .line 16
    const/4 v0, 0x2

    .line 17
    goto :goto_1

    .line 18
    :cond_0
    move v0, v1

    .line 19
    :goto_1
    iget-object v2, p0, Lag0;->i:Lmo2;

    .line 20
    .line 21
    iget v3, p0, Lag0;->e:I

    .line 22
    .line 23
    int-to-long v3, v3

    .line 24
    iget-object v5, p0, Lag0;->j:Lzf0;

    .line 25
    .line 26
    invoke-virtual {v5}, Lzf0;->b()J

    .line 27
    .line 28
    .line 29
    move-result-wide v5

    .line 30
    sub-long/2addr v3, v5

    .line 31
    invoke-virtual {v2}, Lmo2;->a()V

    .line 32
    .line 33
    .line 34
    invoke-virtual {v2}, Lmo2;->a()V

    .line 35
    .line 36
    .line 37
    iget-object v5, v2, Lmo2;->f:Ljava/util/concurrent/locks/ReentrantLock;

    .line 38
    .line 39
    invoke-virtual {v5}, Ljava/util/concurrent/locks/ReentrantLock;->tryLock()Z

    .line 40
    .line 41
    .line 42
    move-result v6

    .line 43
    if-eqz v6, :cond_2

    .line 44
    .line 45
    :try_start_1
    invoke-static {}, Landroid/os/SystemClock;->uptimeMillis()J

    .line 46
    .line 47
    .line 48
    move-result-wide v6

    .line 49
    iget-wide v8, v2, Lmo2;->e:J

    .line 50
    .line 51
    sub-long/2addr v6, v8

    .line 52
    const-wide/32 v8, 0x1d4c0

    .line 53
    .line 54
    .line 55
    cmp-long v6, v6, v8

    .line 56
    .line 57
    if-lez v6, :cond_1

    .line 58
    .line 59
    iget-object v6, v2, Lmo2;->a:Landroid/os/StatFs;

    .line 60
    .line 61
    iget-object v7, v2, Lmo2;->b:Ljava/io/File;

    .line 62
    .line 63
    invoke-static {v6, v7}, Lmo2;->b(Landroid/os/StatFs;Ljava/io/File;)Landroid/os/StatFs;

    .line 64
    .line 65
    .line 66
    move-result-object v6

    .line 67
    iput-object v6, v2, Lmo2;->a:Landroid/os/StatFs;

    .line 68
    .line 69
    iget-object v6, v2, Lmo2;->c:Landroid/os/StatFs;

    .line 70
    .line 71
    iget-object v7, v2, Lmo2;->d:Ljava/io/File;

    .line 72
    .line 73
    invoke-static {v6, v7}, Lmo2;->b(Landroid/os/StatFs;Ljava/io/File;)Landroid/os/StatFs;

    .line 74
    .line 75
    .line 76
    move-result-object v6

    .line 77
    iput-object v6, v2, Lmo2;->c:Landroid/os/StatFs;

    .line 78
    .line 79
    invoke-static {}, Landroid/os/SystemClock;->uptimeMillis()J

    .line 80
    .line 81
    .line 82
    move-result-wide v6

    .line 83
    iput-wide v6, v2, Lmo2;->e:J
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 84
    .line 85
    :cond_1
    invoke-virtual {v5}, Ljava/util/concurrent/locks/ReentrantLock;->unlock()V

    .line 86
    .line 87
    .line 88
    goto :goto_2

    .line 89
    :catchall_0
    move-exception p0

    .line 90
    invoke-virtual {v5}, Ljava/util/concurrent/locks/ReentrantLock;->unlock()V

    .line 91
    .line 92
    .line 93
    throw p0

    .line 94
    :cond_2
    :goto_2
    if-ne v0, v1, :cond_3

    .line 95
    .line 96
    iget-object v0, v2, Lmo2;->a:Landroid/os/StatFs;

    .line 97
    .line 98
    goto :goto_3

    .line 99
    :cond_3
    iget-object v0, v2, Lmo2;->c:Landroid/os/StatFs;

    .line 100
    .line 101
    :goto_3
    const-wide/16 v1, 0x0

    .line 102
    .line 103
    if-eqz v0, :cond_4

    .line 104
    .line 105
    invoke-virtual {v0}, Landroid/os/StatFs;->getBlockSizeLong()J

    .line 106
    .line 107
    .line 108
    move-result-wide v5

    .line 109
    invoke-virtual {v0}, Landroid/os/StatFs;->getAvailableBlocksLong()J

    .line 110
    .line 111
    .line 112
    move-result-wide v7

    .line 113
    mul-long/2addr v7, v5

    .line 114
    goto :goto_4

    .line 115
    :cond_4
    move-wide v7, v1

    .line 116
    :goto_4
    cmp-long v0, v7, v1

    .line 117
    .line 118
    if-lez v0, :cond_5

    .line 119
    .line 120
    cmp-long v0, v7, v3

    .line 121
    .line 122
    if-ltz v0, :cond_5

    .line 123
    .line 124
    iget v0, p0, Lag0;->e:I

    .line 125
    .line 126
    int-to-long v0, v0

    .line 127
    long-to-int v0, v0

    .line 128
    iput v0, p0, Lag0;->f:I

    .line 129
    .line 130
    return-void

    .line 131
    :cond_5
    iget v0, p0, Lag0;->d:I

    .line 132
    .line 133
    int-to-long v0, v0

    .line 134
    long-to-int v0, v0

    .line 135
    iput v0, p0, Lag0;->f:I

    .line 136
    .line 137
    return-void
.end method
