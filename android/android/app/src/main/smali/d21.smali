.class public final Ld21;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/io/Closeable;


# instance fields
.field public final W:Lps;

.field public final X:Ljava/util/Map;

.field public final Y:Ljava/util/Map;

.field public final Z:Ljava/util/ArrayList;

.field public final a0:Ljava/util/ArrayList;

.field public final b0:Ln60;

.field public final c0:Ln60;

.field public final d0:Lcd0;

.field public final e0:Ljava/lang/Object;

.field public volatile f0:Z

.field public g0:Lhx;

.field public h0:Lhd2;

.field public final i0:Le21;

.field public final j0:Ljava/util/List;

.field public final k0:Lvb;

.field public l0:Lhd2;

.field public m0:Le21;

.field public n0:Ljava/util/Map;

.field public o0:Ljava/util/Map;

.field public p0:Ljava/util/List;

.field public q0:Lhx;


# direct methods
.method public constructor <init>(Lps;Ljava/util/Map;Ljava/util/Map;Ljava/util/ArrayList;Ljava/util/ArrayList;Ln60;Li70;)V
    .locals 13

    .line 1
    move-object/from16 v8, p3

    .line 2
    .line 3
    move-object/from16 v9, p4

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    iput-object p1, p0, Ld21;->W:Lps;

    .line 9
    .line 10
    iput-object p2, p0, Ld21;->X:Ljava/util/Map;

    .line 11
    .line 12
    iput-object v8, p0, Ld21;->Y:Ljava/util/Map;

    .line 13
    .line 14
    iput-object v9, p0, Ld21;->Z:Ljava/util/ArrayList;

    .line 15
    .line 16
    move-object/from16 v0, p5

    .line 17
    .line 18
    iput-object v0, p0, Ld21;->a0:Ljava/util/ArrayList;

    .line 19
    .line 20
    move-object/from16 v0, p6

    .line 21
    .line 22
    iput-object v0, p0, Ld21;->b0:Ln60;

    .line 23
    .line 24
    new-instance v0, Ll70;

    .line 25
    .line 26
    const-string v1, "CXCP-GraphLoop"

    .line 27
    .line 28
    invoke-direct {v0, v1}, Ll70;-><init>(Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    move-object/from16 v1, p7

    .line 32
    .line 33
    invoke-static {v1, v0}, Lqy3;->e(Le70;Lg70;)Lg70;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    invoke-static {v0}, Lyy3;->a(Lg70;)Ln60;

    .line 38
    .line 39
    .line 40
    move-result-object v10

    .line 41
    iput-object v10, p0, Ld21;->c0:Ln60;

    .line 42
    .line 43
    new-instance v11, Lcd0;

    .line 44
    .line 45
    new-instance v0, Lc21;

    .line 46
    .line 47
    const/4 v6, 0x0

    .line 48
    const/4 v7, 0x0

    .line 49
    const/4 v1, 0x1

    .line 50
    const-class v3, Ld21;

    .line 51
    .line 52
    const-string v4, "finalizeUnprocessedCommands"

    .line 53
    .line 54
    const-string v5, "finalizeUnprocessedCommands(Ljava/util/List;)V"

    .line 55
    .line 56
    move-object v2, p0

    .line 57
    invoke-direct/range {v0 .. v7}, Lc21;-><init>(ILjava/lang/Object;Ljava/lang/Class;Ljava/lang/String;Ljava/lang/String;IB)V

    .line 58
    .line 59
    .line 60
    move-object v12, v0

    .line 61
    new-instance v0, Lrp;

    .line 62
    .line 63
    const/4 v7, 0x1

    .line 64
    const/4 v1, 0x2

    .line 65
    const-string v4, "process"

    .line 66
    .line 67
    const-string v5, "process(Ljava/util/List;Lkotlin/coroutines/Continuation;)Ljava/lang/Object;"

    .line 68
    .line 69
    invoke-direct/range {v0 .. v7}, Lrp;-><init>(ILjava/lang/Object;Ljava/lang/Class;Ljava/lang/String;Ljava/lang/String;IB)V

    .line 70
    .line 71
    .line 72
    invoke-direct {v11}, Ljava/lang/Object;-><init>()V

    .line 73
    .line 74
    .line 75
    iput-object v12, v11, Lcd0;->W:Ljava/lang/Object;

    .line 76
    .line 77
    iput-object v0, v11, Lcd0;->X:Ljava/lang/Object;

    .line 78
    .line 79
    const/4 v0, 0x0

    .line 80
    invoke-static {v0}, Lfv3;->a(Z)Lvb;

    .line 81
    .line 82
    .line 83
    move-result-object v0

    .line 84
    iput-object v0, v11, Lcd0;->Y:Ljava/lang/Object;

    .line 85
    .line 86
    new-instance v0, Lj;

    .line 87
    .line 88
    const/16 v1, 0x1c

    .line 89
    .line 90
    invoke-direct {v0, v11, v1}, Lj;-><init>(Ljava/lang/Object;B)V

    .line 91
    .line 92
    .line 93
    const v1, 0x7fffffff

    .line 94
    .line 95
    .line 96
    const/4 v3, 0x0

    .line 97
    const/4 v4, 0x2

    .line 98
    invoke-static {v1, v3, v0, v4}, Lsq2;->a(ILyk;Lkotlin/jvm/functions/Function1;I)Lkl;

    .line 99
    .line 100
    .line 101
    move-result-object v0

    .line 102
    iput-object v0, v11, Lcd0;->Z:Ljava/lang/Object;

    .line 103
    .line 104
    new-instance v0, Lpa;

    .line 105
    .line 106
    invoke-direct {v0}, Lpa;-><init>()V

    .line 107
    .line 108
    .line 109
    iput-object v0, v11, Lcd0;->a0:Ljava/lang/Object;

    .line 110
    .line 111
    iget-object v0, v11, Lcd0;->Y:Ljava/lang/Object;

    .line 112
    .line 113
    check-cast v0, Lvb;

    .line 114
    .line 115
    invoke-virtual {v0}, Lvb;->a()Z

    .line 116
    .line 117
    .line 118
    move-result v0

    .line 119
    if-eqz v0, :cond_1

    .line 120
    .line 121
    new-instance v0, Lt2;

    .line 122
    .line 123
    const/16 v1, 0x9

    .line 124
    .line 125
    invoke-direct {v0, v11, v3, v1}, Lt2;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 126
    .line 127
    .line 128
    const/4 v1, 0x3

    .line 129
    invoke-static {v10, v3, v3, v0, v1}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 130
    .line 131
    .line 132
    move-result-object v0

    .line 133
    invoke-virtual {v0}, Loh1;->isCancelled()Z

    .line 134
    .line 135
    .line 136
    move-result v0

    .line 137
    if-eqz v0, :cond_0

    .line 138
    .line 139
    invoke-virtual {v11, v3}, Lcd0;->h(Ljava/lang/Throwable;)V

    .line 140
    .line 141
    .line 142
    :cond_0
    iput-object v11, p0, Ld21;->d0:Lcd0;

    .line 143
    .line 144
    new-instance v0, Ljava/lang/Object;

    .line 145
    .line 146
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 147
    .line 148
    .line 149
    iput-object v0, p0, Ld21;->e0:Ljava/lang/Object;

    .line 150
    .line 151
    new-instance v0, Le21;

    .line 152
    .line 153
    invoke-direct {v0}, Le21;-><init>()V

    .line 154
    .line 155
    .line 156
    iput-object v0, p0, Ld21;->i0:Le21;

    .line 157
    .line 158
    sget-object v0, Lvk0;->W:Lvk0;

    .line 159
    .line 160
    iput-object v0, p0, Ld21;->j0:Ljava/util/List;

    .line 161
    .line 162
    const/4 v0, 0x1

    .line 163
    invoke-static {v0}, Lfv3;->a(Z)Lvb;

    .line 164
    .line 165
    .line 166
    move-result-object v0

    .line 167
    iput-object v0, p0, Ld21;->k0:Lvb;

    .line 168
    .line 169
    new-instance v0, Le21;

    .line 170
    .line 171
    invoke-direct {v0}, Le21;-><init>()V

    .line 172
    .line 173
    .line 174
    iput-object v0, p0, Ld21;->m0:Le21;

    .line 175
    .line 176
    sget-object v0, Lwk0;->W:Lwk0;

    .line 177
    .line 178
    iput-object v0, p0, Ld21;->n0:Ljava/util/Map;

    .line 179
    .line 180
    iput-object v8, p0, Ld21;->o0:Ljava/util/Map;

    .line 181
    .line 182
    iput-object v9, p0, Ld21;->p0:Ljava/util/List;

    .line 183
    .line 184
    return-void

    .line 185
    :cond_1
    const-string v0, "ProcessingQueue cannot be re-started!"

    .line 186
    .line 187
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 188
    .line 189
    .line 190
    throw v3
.end method


# virtual methods
.method public final close()V
    .locals 6

    .line 1
    iget-object v0, p0, Ld21;->e0:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-boolean v1, p0, Ld21;->f0:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 5
    .line 6
    if-eqz v1, :cond_0

    .line 7
    .line 8
    monitor-exit v0

    .line 9
    return-void

    .line 10
    :cond_0
    const/4 v1, 0x1

    .line 11
    :try_start_1
    iput-boolean v1, p0, Ld21;->f0:Z

    .line 12
    .line 13
    iget-object v1, p0, Ld21;->g0:Lhx;

    .line 14
    .line 15
    const/4 v2, 0x0

    .line 16
    const/4 v3, 0x0

    .line 17
    if-eqz v1, :cond_1

    .line 18
    .line 19
    iget-object v4, p0, Ld21;->b0:Ln60;

    .line 20
    .line 21
    new-instance v5, Lz11;

    .line 22
    .line 23
    invoke-direct {v5, v1, v3, v2}, Lz11;-><init>(Lhx;Lq60;B)V

    .line 24
    .line 25
    .line 26
    const/4 v1, 0x3

    .line 27
    invoke-static {v4, v3, v3, v5, v1}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 28
    .line 29
    .line 30
    :cond_1
    iput-object v3, p0, Ld21;->g0:Lhx;

    .line 31
    .line 32
    iget-object v1, p0, Ld21;->d0:Lcd0;

    .line 33
    .line 34
    sget-object v3, Lp11;->c:Lp11;

    .line 35
    .line 36
    invoke-virtual {v1, v3}, Lcd0;->i(Ljava/lang/Object;)Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 37
    .line 38
    .line 39
    monitor-exit v0

    .line 40
    iget-object v0, p0, Ld21;->a0:Ljava/util/ArrayList;

    .line 41
    .line 42
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 43
    .line 44
    .line 45
    move-result v0

    .line 46
    :goto_0
    if-ge v2, v0, :cond_2

    .line 47
    .line 48
    iget-object v1, p0, Ld21;->a0:Ljava/util/ArrayList;

    .line 49
    .line 50
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    move-result-object v1

    .line 54
    check-cast v1, Ly11;

    .line 55
    .line 56
    invoke-interface {v1}, Ly11;->b()V

    .line 57
    .line 58
    .line 59
    add-int/lit8 v2, v2, 0x1

    .line 60
    .line 61
    goto :goto_0

    .line 62
    :cond_2
    return-void

    .line 63
    :catchall_0
    move-exception p0

    .line 64
    monitor-exit v0

    .line 65
    throw p0
.end method

.method public final d(Ljava/util/ArrayList;)V
    .locals 8

    .line 1
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    move v2, v1

    .line 7
    :goto_0
    if-ge v2, v0, :cond_1

    .line 8
    .line 9
    invoke-virtual {p1, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object v3

    .line 13
    check-cast v3, Lhd2;

    .line 14
    .line 15
    iget-object v4, p0, Ld21;->p0:Ljava/util/List;

    .line 16
    .line 17
    iget-object v5, p0, Ld21;->m0:Le21;

    .line 18
    .line 19
    iget-object v5, v5, Le21;->b:Ljava/util/List;

    .line 20
    .line 21
    invoke-static {v4, v5}, Lp20;->K(Ljava/util/Collection;Ljava/lang/Iterable;)Ljava/util/ArrayList;

    .line 22
    .line 23
    .line 24
    move-result-object v4

    .line 25
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 26
    .line 27
    .line 28
    move-result v4

    .line 29
    move v5, v1

    .line 30
    :goto_1
    if-ge v5, v4, :cond_0

    .line 31
    .line 32
    iget-object v6, p0, Ld21;->p0:Ljava/util/List;

    .line 33
    .line 34
    iget-object v7, p0, Ld21;->m0:Le21;

    .line 35
    .line 36
    iget-object v7, v7, Le21;->b:Ljava/util/List;

    .line 37
    .line 38
    invoke-static {v6, v7}, Lp20;->K(Ljava/util/Collection;Ljava/lang/Iterable;)Ljava/util/ArrayList;

    .line 39
    .line 40
    .line 41
    move-result-object v6

    .line 42
    invoke-virtual {v6, v5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object v6

    .line 46
    check-cast v6, Lfd2;

    .line 47
    .line 48
    invoke-interface {v6, v3}, Lfd2;->E(Lhd2;)V

    .line 49
    .line 50
    .line 51
    add-int/lit8 v5, v5, 0x1

    .line 52
    .line 53
    goto :goto_1

    .line 54
    :cond_0
    add-int/lit8 v2, v2, 0x1

    .line 55
    .line 56
    goto :goto_0

    .line 57
    :cond_1
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 58
    .line 59
    .line 60
    move-result p0

    .line 61
    move v0, v1

    .line 62
    :goto_2
    if-ge v0, p0, :cond_3

    .line 63
    .line 64
    invoke-virtual {p1, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 65
    .line 66
    .line 67
    move-result-object v2

    .line 68
    check-cast v2, Lhd2;

    .line 69
    .line 70
    iget-object v3, v2, Lhd2;->d:Ljava/util/List;

    .line 71
    .line 72
    invoke-interface {v3}, Ljava/util/Collection;->size()I

    .line 73
    .line 74
    .line 75
    move-result v3

    .line 76
    move v4, v1

    .line 77
    :goto_3
    if-ge v4, v3, :cond_2

    .line 78
    .line 79
    iget-object v5, v2, Lhd2;->d:Ljava/util/List;

    .line 80
    .line 81
    invoke-interface {v5, v4}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 82
    .line 83
    .line 84
    move-result-object v5

    .line 85
    check-cast v5, Lfd2;

    .line 86
    .line 87
    invoke-interface {v5, v2}, Lfd2;->E(Lhd2;)V

    .line 88
    .line 89
    .line 90
    add-int/lit8 v4, v4, 0x1

    .line 91
    .line 92
    goto :goto_3

    .line 93
    :cond_2
    add-int/lit8 v0, v0, 0x1

    .line 94
    .line 95
    goto :goto_2

    .line 96
    :cond_3
    return-void
.end method

.method public final e(Ljava/util/Map;Ljava/util/List;Z)Z
    .locals 7

    .line 1
    iget-object v0, p0, Ld21;->q0:Lhx;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    const/4 p0, 0x0

    .line 6
    return p0

    .line 7
    :cond_0
    iget-object v1, p0, Ld21;->m0:Le21;

    .line 8
    .line 9
    iget-object v4, v1, Le21;->a:Ljava/util/Map;

    .line 10
    .line 11
    invoke-interface {p1}, Ljava/util/Map;->isEmpty()Z

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    if-eqz v1, :cond_1

    .line 16
    .line 17
    iget-object v1, p0, Ld21;->o0:Ljava/util/Map;

    .line 18
    .line 19
    :goto_0
    move-object v5, v1

    .line 20
    goto :goto_1

    .line 21
    :cond_1
    new-instance v1, Lxo1;

    .line 22
    .line 23
    invoke-direct {v1}, Lxo1;-><init>()V

    .line 24
    .line 25
    .line 26
    iget-object v2, p0, Ld21;->n0:Ljava/util/Map;

    .line 27
    .line 28
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    invoke-virtual {v1, v2}, Lxo1;->putAll(Ljava/util/Map;)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {v1, p1}, Lxo1;->putAll(Ljava/util/Map;)V

    .line 35
    .line 36
    .line 37
    iget-object v2, p0, Ld21;->Y:Ljava/util/Map;

    .line 38
    .line 39
    invoke-virtual {v1, v2}, Lxo1;->putAll(Ljava/util/Map;)V

    .line 40
    .line 41
    .line 42
    invoke-virtual {v1}, Lxo1;->c()Lxo1;

    .line 43
    .line 44
    .line 45
    move-result-object v1

    .line 46
    goto :goto_0

    .line 47
    :goto_1
    iget-object v1, p0, Ld21;->p0:Ljava/util/List;

    .line 48
    .line 49
    iget-object v2, p0, Ld21;->m0:Le21;

    .line 50
    .line 51
    iget-object v2, v2, Le21;->b:Ljava/util/List;

    .line 52
    .line 53
    invoke-static {v1, v2}, Lp20;->K(Ljava/util/Collection;Ljava/lang/Iterable;)Ljava/util/ArrayList;

    .line 54
    .line 55
    .line 56
    move-result-object v6

    .line 57
    iget-object v3, p0, Ld21;->X:Ljava/util/Map;

    .line 58
    .line 59
    move-object v2, p2

    .line 60
    move v1, p3

    .line 61
    invoke-virtual/range {v0 .. v6}, Lhx;->B(ZLjava/util/List;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/ArrayList;)Z

    .line 62
    .line 63
    .line 64
    move-result p0

    .line 65
    if-nez p0, :cond_4

    .line 66
    .line 67
    const-string p2, "CXCP"

    .line 68
    .line 69
    if-eqz v1, :cond_2

    .line 70
    .line 71
    invoke-static {v2}, Lp20;->O(Ljava/util/List;)Ljava/lang/Object;

    .line 72
    .line 73
    .line 74
    move-result-object p1

    .line 75
    new-instance p3, Ljava/lang/StringBuilder;

    .line 76
    .line 77
    const-string v0, "Failed to repeat with "

    .line 78
    .line 79
    invoke-direct {p3, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 80
    .line 81
    .line 82
    invoke-virtual {p3, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 83
    .line 84
    .line 85
    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 86
    .line 87
    .line 88
    move-result-object p1

    .line 89
    invoke-static {p2, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 90
    .line 91
    .line 92
    return p0

    .line 93
    :cond_2
    invoke-interface {p1}, Ljava/util/Map;->isEmpty()Z

    .line 94
    .line 95
    .line 96
    move-result p3

    .line 97
    if-eqz p3, :cond_3

    .line 98
    .line 99
    new-instance p1, Ljava/lang/StringBuilder;

    .line 100
    .line 101
    const-string p3, "Failed to submit capture with "

    .line 102
    .line 103
    invoke-direct {p1, p3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 104
    .line 105
    .line 106
    invoke-virtual {p1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 107
    .line 108
    .line 109
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 110
    .line 111
    .line 112
    move-result-object p1

    .line 113
    invoke-static {p2, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 114
    .line 115
    .line 116
    return p0

    .line 117
    :cond_3
    invoke-static {v2}, Lp20;->O(Ljava/util/List;)Ljava/lang/Object;

    .line 118
    .line 119
    .line 120
    move-result-object p3

    .line 121
    new-instance v0, Ljava/lang/StringBuilder;

    .line 122
    .line 123
    const-string v1, "Failed to trigger with "

    .line 124
    .line 125
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 126
    .line 127
    .line 128
    invoke-virtual {v0, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 129
    .line 130
    .line 131
    const-string p3, " and "

    .line 132
    .line 133
    invoke-virtual {v0, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 134
    .line 135
    .line 136
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 137
    .line 138
    .line 139
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 140
    .line 141
    .line 142
    move-result-object p1

    .line 143
    invoke-static {p2, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 144
    .line 145
    .line 146
    :cond_4
    return p0
.end method

.method public final h()Lhd2;
    .locals 1

    .line 1
    iget-object v0, p0, Ld21;->e0:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object p0, p0, Ld21;->h0:Lhd2;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 5
    .line 6
    monitor-exit v0

    .line 7
    return-object p0

    .line 8
    :catchall_0
    move-exception p0

    .line 9
    monitor-exit v0

    .line 10
    throw p0
.end method

.method public final j(Ljava/util/List;ILq11;Z)V
    .locals 2

    .line 1
    iget-object v0, p0, Ld21;->k0:Lvb;

    .line 2
    .line 3
    invoke-virtual {v0}, Lvb;->b()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    iget-object p3, p3, Lq11;->a:Ljava/util/ArrayList;

    .line 11
    .line 12
    sget-object v0, Lwk0;->W:Lwk0;

    .line 13
    .line 14
    invoke-virtual {p0, v0, p3, v1}, Ld21;->e(Ljava/util/Map;Ljava/util/List;Z)Z

    .line 15
    .line 16
    .line 17
    move-result p3

    .line 18
    if-eqz p3, :cond_0

    .line 19
    .line 20
    invoke-interface {p1, p2}, Ljava/util/List;->remove(I)Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    return-void

    .line 24
    :cond_0
    if-eqz p4, :cond_2

    .line 25
    .line 26
    if-lez p2, :cond_2

    .line 27
    .line 28
    add-int/lit8 p2, p2, -0x1

    .line 29
    .line 30
    invoke-interface {p1, p2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object p3

    .line 34
    check-cast p3, Lw11;

    .line 35
    .line 36
    instance-of p3, p3, Lt11;

    .line 37
    .line 38
    if-eqz p3, :cond_1

    .line 39
    .line 40
    invoke-virtual {p0, p2, p1, v1}, Ld21;->o(ILjava/util/List;Z)V

    .line 41
    .line 42
    .line 43
    return-void

    .line 44
    :cond_1
    const-string p0, "Check failed."

    .line 45
    .line 46
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 47
    .line 48
    .line 49
    :cond_2
    return-void
.end method

.method public final o(ILjava/util/List;Z)V
    .locals 6

    .line 1
    move v0, p1

    .line 2
    :goto_0
    const/4 v1, 0x1

    .line 3
    const/4 v2, 0x0

    .line 4
    const/4 v3, -0x1

    .line 5
    if-ge v3, v0, :cond_2

    .line 6
    .line 7
    invoke-interface {p2, v0}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object v3

    .line 11
    check-cast v3, Lw11;

    .line 12
    .line 13
    instance-of v4, v3, Lt11;

    .line 14
    .line 15
    if-eqz v4, :cond_1

    .line 16
    .line 17
    check-cast v3, Lt11;

    .line 18
    .line 19
    iget-object v3, v3, Lt11;->a:Lhd2;

    .line 20
    .line 21
    invoke-static {v3}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 22
    .line 23
    .line 24
    move-result-object v4

    .line 25
    sget-object v5, Lwk0;->W:Lwk0;

    .line 26
    .line 27
    invoke-virtual {p0, v5, v4, v1}, Ld21;->e(Ljava/util/Map;Ljava/util/List;Z)Z

    .line 28
    .line 29
    .line 30
    move-result v1

    .line 31
    if-eqz v1, :cond_1

    .line 32
    .line 33
    iput-object v3, p0, Ld21;->l0:Lhd2;

    .line 34
    .line 35
    invoke-interface {p2, v0}, Ljava/util/List;->remove(I)Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    :goto_1
    if-ge v2, v0, :cond_4

    .line 39
    .line 40
    invoke-interface {p2, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    check-cast p0, Lw11;

    .line 45
    .line 46
    instance-of p0, p0, Lt11;

    .line 47
    .line 48
    if-eqz p0, :cond_0

    .line 49
    .line 50
    invoke-interface {p2, v2}, Ljava/util/List;->remove(I)Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    add-int/lit8 v0, v0, -0x1

    .line 54
    .line 55
    goto :goto_1

    .line 56
    :cond_0
    add-int/lit8 v2, v2, 0x1

    .line 57
    .line 58
    goto :goto_1

    .line 59
    :cond_1
    add-int/lit8 v0, v0, -0x1

    .line 60
    .line 61
    goto :goto_0

    .line 62
    :cond_2
    if-eqz p3, :cond_4

    .line 63
    .line 64
    add-int/2addr p1, v1

    .line 65
    invoke-interface {p2}, Ljava/util/List;->size()I

    .line 66
    .line 67
    .line 68
    move-result p3

    .line 69
    if-ge p1, p3, :cond_4

    .line 70
    .line 71
    invoke-interface {p2, p1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 72
    .line 73
    .line 74
    move-result-object p3

    .line 75
    check-cast p3, Lw11;

    .line 76
    .line 77
    instance-of v0, p3, Lq11;

    .line 78
    .line 79
    if-eqz v0, :cond_3

    .line 80
    .line 81
    check-cast p3, Lq11;

    .line 82
    .line 83
    invoke-virtual {p0, p2, p1, p3, v2}, Ld21;->j(Ljava/util/List;ILq11;Z)V

    .line 84
    .line 85
    .line 86
    return-void

    .line 87
    :cond_3
    instance-of v0, p3, Lv11;

    .line 88
    .line 89
    if-eqz v0, :cond_4

    .line 90
    .line 91
    check-cast p3, Lv11;

    .line 92
    .line 93
    invoke-virtual {p0, p2, p1, p3}, Ld21;->v(Ljava/util/List;ILv11;)V

    .line 94
    .line 95
    .line 96
    :cond_4
    return-void
.end method

.method public final p(Ljava/util/List;ILu11;Lq60;)Ljava/lang/Object;
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p4

    .line 4
    .line 5
    instance-of v2, v1, La21;

    .line 6
    .line 7
    if-eqz v2, :cond_0

    .line 8
    .line 9
    move-object v2, v1

    .line 10
    check-cast v2, La21;

    .line 11
    .line 12
    iget v3, v2, La21;->h0:I

    .line 13
    .line 14
    const/high16 v4, -0x80000000

    .line 15
    .line 16
    and-int v5, v3, v4

    .line 17
    .line 18
    if-eqz v5, :cond_0

    .line 19
    .line 20
    sub-int/2addr v3, v4

    .line 21
    iput v3, v2, La21;->h0:I

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    new-instance v2, La21;

    .line 25
    .line 26
    invoke-direct {v2, v0, v1}, La21;-><init>(Ld21;Lq60;)V

    .line 27
    .line 28
    .line 29
    :goto_0
    iget-object v1, v2, La21;->f0:Ljava/lang/Object;

    .line 30
    .line 31
    iget v3, v2, La21;->h0:I

    .line 32
    .line 33
    sget-object v4, Ln13;->a:Ln13;

    .line 34
    .line 35
    const/4 v5, 0x3

    .line 36
    const/4 v6, 0x2

    .line 37
    const/4 v8, 0x0

    .line 38
    const/4 v9, 0x1

    .line 39
    sget-object v10, Lq70;->W:Lq70;

    .line 40
    .line 41
    if-eqz v3, :cond_4

    .line 42
    .line 43
    if-eq v3, v9, :cond_3

    .line 44
    .line 45
    if-eq v3, v6, :cond_2

    .line 46
    .line 47
    if-ne v3, v5, :cond_1

    .line 48
    .line 49
    iget-object v3, v2, La21;->Y:Lnc2;

    .line 50
    .line 51
    iget-object v5, v2, La21;->X:Lu11;

    .line 52
    .line 53
    iget-object v2, v2, La21;->W:Ljava/util/List;

    .line 54
    .line 55
    invoke-static {v1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 56
    .line 57
    .line 58
    goto/16 :goto_8

    .line 59
    .line 60
    :cond_1
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 61
    .line 62
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 63
    .line 64
    .line 65
    return-object v8

    .line 66
    :cond_2
    iget v3, v2, La21;->e0:I

    .line 67
    .line 68
    iget v11, v2, La21;->d0:I

    .line 69
    .line 70
    iget v12, v2, La21;->c0:I

    .line 71
    .line 72
    iget v13, v2, La21;->b0:I

    .line 73
    .line 74
    iget-object v14, v2, La21;->Z:Ljava/util/List;

    .line 75
    .line 76
    iget-object v15, v2, La21;->Y:Lnc2;

    .line 77
    .line 78
    iget-object v7, v2, La21;->X:Lu11;

    .line 79
    .line 80
    iget-object v5, v2, La21;->W:Ljava/util/List;

    .line 81
    .line 82
    invoke-static {v1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 83
    .line 84
    .line 85
    goto/16 :goto_4

    .line 86
    .line 87
    :cond_3
    iget v3, v2, La21;->e0:I

    .line 88
    .line 89
    iget v5, v2, La21;->d0:I

    .line 90
    .line 91
    iget v7, v2, La21;->c0:I

    .line 92
    .line 93
    iget v11, v2, La21;->b0:I

    .line 94
    .line 95
    iget-object v12, v2, La21;->a0:Lu11;

    .line 96
    .line 97
    iget-object v13, v2, La21;->Z:Ljava/util/List;

    .line 98
    .line 99
    iget-object v14, v2, La21;->Y:Lnc2;

    .line 100
    .line 101
    iget-object v15, v2, La21;->X:Lu11;

    .line 102
    .line 103
    iget-object v6, v2, La21;->W:Ljava/util/List;

    .line 104
    .line 105
    invoke-static {v1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 106
    .line 107
    .line 108
    goto :goto_2

    .line 109
    :cond_4
    invoke-static {v1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 110
    .line 111
    .line 112
    new-instance v1, Lnc2;

    .line 113
    .line 114
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 115
    .line 116
    .line 117
    iput v9, v1, Lnc2;->W:I

    .line 118
    .line 119
    invoke-interface/range {p1 .. p2}, Ljava/util/List;->remove(I)Ljava/lang/Object;

    .line 120
    .line 121
    .line 122
    move/from16 v3, p2

    .line 123
    .line 124
    move v5, v3

    .line 125
    move v6, v5

    .line 126
    move-object/from16 v7, p3

    .line 127
    .line 128
    move-object v12, v1

    .line 129
    move-object v11, v2

    .line 130
    const/4 v13, 0x0

    .line 131
    move-object/from16 v1, p1

    .line 132
    .line 133
    move-object v2, v1

    .line 134
    :goto_1
    if-ge v13, v3, :cond_9

    .line 135
    .line 136
    invoke-interface {v1, v13}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 137
    .line 138
    .line 139
    move-result-object v14

    .line 140
    check-cast v14, Lw11;

    .line 141
    .line 142
    instance-of v15, v14, Lu11;

    .line 143
    .line 144
    if-eqz v15, :cond_7

    .line 145
    .line 146
    move-object v15, v14

    .line 147
    check-cast v15, Lu11;

    .line 148
    .line 149
    iget-object v8, v15, Lu11;->a:Lhx;

    .line 150
    .line 151
    if-eqz v8, :cond_5

    .line 152
    .line 153
    iput-object v2, v11, La21;->W:Ljava/util/List;

    .line 154
    .line 155
    iput-object v7, v11, La21;->X:Lu11;

    .line 156
    .line 157
    iput-object v12, v11, La21;->Y:Lnc2;

    .line 158
    .line 159
    iput-object v1, v11, La21;->Z:Ljava/util/List;

    .line 160
    .line 161
    iput-object v15, v11, La21;->a0:Lu11;

    .line 162
    .line 163
    iput v5, v11, La21;->b0:I

    .line 164
    .line 165
    iput v6, v11, La21;->c0:I

    .line 166
    .line 167
    iput v13, v11, La21;->d0:I

    .line 168
    .line 169
    iput v3, v11, La21;->e0:I

    .line 170
    .line 171
    iput v9, v11, La21;->h0:I

    .line 172
    .line 173
    invoke-virtual {v8}, Lhx;->y()Ln13;

    .line 174
    .line 175
    .line 176
    if-eq v4, v10, :cond_a

    .line 177
    .line 178
    move-object v15, v14

    .line 179
    move-object v14, v12

    .line 180
    move-object v12, v15

    .line 181
    move-object v15, v7

    .line 182
    move v7, v6

    .line 183
    move-object v6, v2

    .line 184
    move-object v2, v11

    .line 185
    move v11, v5

    .line 186
    move v5, v13

    .line 187
    move-object v13, v1

    .line 188
    :goto_2
    move-object v1, v12

    .line 189
    move v12, v7

    .line 190
    move-object v7, v15

    .line 191
    move-object v15, v14

    .line 192
    move-object v14, v1

    .line 193
    move-object v1, v13

    .line 194
    move v13, v11

    .line 195
    move v11, v5

    .line 196
    move-object v5, v6

    .line 197
    goto :goto_3

    .line 198
    :cond_5
    move v15, v5

    .line 199
    move-object v5, v2

    .line 200
    move-object v2, v11

    .line 201
    move v11, v13

    .line 202
    move v13, v15

    .line 203
    move-object v15, v12

    .line 204
    move v12, v6

    .line 205
    :goto_3
    check-cast v14, Lu11;

    .line 206
    .line 207
    iget-object v6, v14, Lu11;->b:Lhx;

    .line 208
    .line 209
    if-eqz v6, :cond_6

    .line 210
    .line 211
    iput-object v5, v2, La21;->W:Ljava/util/List;

    .line 212
    .line 213
    iput-object v7, v2, La21;->X:Lu11;

    .line 214
    .line 215
    iput-object v15, v2, La21;->Y:Lnc2;

    .line 216
    .line 217
    iput-object v1, v2, La21;->Z:Ljava/util/List;

    .line 218
    .line 219
    const/4 v8, 0x0

    .line 220
    iput-object v8, v2, La21;->a0:Lu11;

    .line 221
    .line 222
    iput v13, v2, La21;->b0:I

    .line 223
    .line 224
    iput v12, v2, La21;->c0:I

    .line 225
    .line 226
    iput v11, v2, La21;->d0:I

    .line 227
    .line 228
    iput v3, v2, La21;->e0:I

    .line 229
    .line 230
    const/4 v8, 0x2

    .line 231
    iput v8, v2, La21;->h0:I

    .line 232
    .line 233
    invoke-virtual {v6}, Lhx;->y()Ln13;

    .line 234
    .line 235
    .line 236
    if-eq v4, v10, :cond_a

    .line 237
    .line 238
    move-object v14, v1

    .line 239
    :goto_4
    move v1, v13

    .line 240
    move v13, v11

    .line 241
    move v11, v1

    .line 242
    move-object v1, v14

    .line 243
    :goto_5
    move v6, v12

    .line 244
    move-object v12, v15

    .line 245
    goto :goto_6

    .line 246
    :cond_6
    move v6, v13

    .line 247
    move v13, v11

    .line 248
    move v11, v6

    .line 249
    goto :goto_5

    .line 250
    :goto_6
    iget v14, v12, Lnc2;->W:I

    .line 251
    .line 252
    add-int/2addr v14, v9

    .line 253
    iput v14, v12, Lnc2;->W:I

    .line 254
    .line 255
    move v14, v11

    .line 256
    move-object v11, v2

    .line 257
    move-object v2, v5

    .line 258
    move v5, v14

    .line 259
    move v14, v9

    .line 260
    goto :goto_7

    .line 261
    :cond_7
    const/4 v14, 0x0

    .line 262
    :goto_7
    if-eqz v14, :cond_8

    .line 263
    .line 264
    invoke-interface {v1, v13}, Ljava/util/List;->remove(I)Ljava/lang/Object;

    .line 265
    .line 266
    .line 267
    add-int/lit8 v3, v3, -0x1

    .line 268
    .line 269
    goto/16 :goto_1

    .line 270
    .line 271
    :cond_8
    add-int/lit8 v13, v13, 0x1

    .line 272
    .line 273
    goto/16 :goto_1

    .line 274
    .line 275
    :cond_9
    iget-object v1, v7, Lu11;->a:Lhx;

    .line 276
    .line 277
    if-eqz v1, :cond_c

    .line 278
    .line 279
    iput-object v2, v11, La21;->W:Ljava/util/List;

    .line 280
    .line 281
    iput-object v7, v11, La21;->X:Lu11;

    .line 282
    .line 283
    iput-object v12, v11, La21;->Y:Lnc2;

    .line 284
    .line 285
    const/4 v8, 0x0

    .line 286
    iput-object v8, v11, La21;->Z:Ljava/util/List;

    .line 287
    .line 288
    iput-object v8, v11, La21;->a0:Lu11;

    .line 289
    .line 290
    iput v5, v11, La21;->b0:I

    .line 291
    .line 292
    const/4 v3, 0x3

    .line 293
    iput v3, v11, La21;->h0:I

    .line 294
    .line 295
    invoke-virtual {v1}, Lhx;->y()Ln13;

    .line 296
    .line 297
    .line 298
    if-ne v4, v10, :cond_b

    .line 299
    .line 300
    :cond_a
    return-object v10

    .line 301
    :cond_b
    move-object v5, v7

    .line 302
    move-object v3, v12

    .line 303
    :goto_8
    move-object v12, v3

    .line 304
    move-object v7, v5

    .line 305
    :cond_c
    iget-object v1, v7, Lu11;->b:Lhx;

    .line 306
    .line 307
    iput-object v1, v0, Ld21;->q0:Lhx;

    .line 308
    .line 309
    invoke-virtual {v0}, Ld21;->w()Z

    .line 310
    .line 311
    .line 312
    move-result v1

    .line 313
    if-nez v1, :cond_e

    .line 314
    .line 315
    iget-object v1, v0, Ld21;->l0:Lhd2;

    .line 316
    .line 317
    if-eqz v1, :cond_d

    .line 318
    .line 319
    new-instance v3, Lt11;

    .line 320
    .line 321
    invoke-direct {v3, v1}, Lt11;-><init>(Lhd2;)V

    .line 322
    .line 323
    .line 324
    const/4 v1, 0x0

    .line 325
    invoke-interface {v2, v1, v3}, Ljava/util/List;->add(ILjava/lang/Object;)V

    .line 326
    .line 327
    .line 328
    iget v1, v12, Lnc2;->W:I

    .line 329
    .line 330
    if-ne v1, v9, :cond_d

    .line 331
    .line 332
    sget-object v1, Lp11;->b:Lp11;

    .line 333
    .line 334
    invoke-interface {v2, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 335
    .line 336
    .line 337
    :cond_d
    const/4 v8, 0x0

    .line 338
    iput-object v8, v0, Ld21;->l0:Lhd2;

    .line 339
    .line 340
    :cond_e
    return-object v4
.end method

.method public final s(Ljava/util/List;Lq60;)Ljava/lang/Object;
    .locals 11

    .line 1
    instance-of v0, p2, Lb21;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Lb21;

    .line 7
    .line 8
    iget v1, v0, Lb21;->c0:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lb21;->c0:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lb21;

    .line 21
    .line 22
    invoke-direct {v0, p0, p2}, Lb21;-><init>(Ld21;Lq60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p2, v0, Lb21;->a0:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lb21;->c0:I

    .line 28
    .line 29
    sget-object v2, Ln13;->a:Ln13;

    .line 30
    .line 31
    const/4 v3, 0x0

    .line 32
    const/4 v4, 0x2

    .line 33
    const/4 v5, 0x3

    .line 34
    const/4 v6, 0x1

    .line 35
    const/4 v7, 0x0

    .line 36
    sget-object v8, Lq70;->W:Lq70;

    .line 37
    .line 38
    if-eqz v1, :cond_4

    .line 39
    .line 40
    if-eq v1, v6, :cond_3

    .line 41
    .line 42
    if-eq v1, v4, :cond_2

    .line 43
    .line 44
    if-ne v1, v5, :cond_1

    .line 45
    .line 46
    iget p1, v0, Lb21;->Z:I

    .line 47
    .line 48
    iget v1, v0, Lb21;->Y:I

    .line 49
    .line 50
    iget-object v3, v0, Lb21;->W:Ljava/util/List;

    .line 51
    .line 52
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 53
    .line 54
    .line 55
    goto/16 :goto_7

    .line 56
    .line 57
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 58
    .line 59
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 60
    .line 61
    .line 62
    return-object v7

    .line 63
    :cond_2
    iget p1, v0, Lb21;->Z:I

    .line 64
    .line 65
    iget v1, v0, Lb21;->Y:I

    .line 66
    .line 67
    iget-object v3, v0, Lb21;->X:Lu11;

    .line 68
    .line 69
    iget-object v9, v0, Lb21;->W:Ljava/util/List;

    .line 70
    .line 71
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 72
    .line 73
    .line 74
    goto/16 :goto_4

    .line 75
    .line 76
    :cond_3
    iget-object p1, v0, Lb21;->W:Ljava/util/List;

    .line 77
    .line 78
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 79
    .line 80
    .line 81
    goto :goto_2

    .line 82
    :cond_4
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 83
    .line 84
    .line 85
    iput-object v7, p0, Ld21;->l0:Lhd2;

    .line 86
    .line 87
    new-instance p2, Le21;

    .line 88
    .line 89
    invoke-direct {p2}, Le21;-><init>()V

    .line 90
    .line 91
    .line 92
    iput-object p2, p0, Ld21;->m0:Le21;

    .line 93
    .line 94
    sget-object p2, Lwk0;->W:Lwk0;

    .line 95
    .line 96
    iput-object p2, p0, Ld21;->n0:Ljava/util/Map;

    .line 97
    .line 98
    invoke-interface {p1}, Ljava/util/Collection;->size()I

    .line 99
    .line 100
    .line 101
    move-result p2

    .line 102
    move v1, v3

    .line 103
    :goto_1
    if-ge v1, p2, :cond_6

    .line 104
    .line 105
    invoke-interface {p1, v1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 106
    .line 107
    .line 108
    move-result-object v9

    .line 109
    check-cast v9, Lw11;

    .line 110
    .line 111
    instance-of v10, v9, Lq11;

    .line 112
    .line 113
    if-eqz v10, :cond_5

    .line 114
    .line 115
    check-cast v9, Lq11;

    .line 116
    .line 117
    iget-object v9, v9, Lq11;->a:Ljava/util/ArrayList;

    .line 118
    .line 119
    invoke-virtual {p0, v9}, Ld21;->d(Ljava/util/ArrayList;)V

    .line 120
    .line 121
    .line 122
    :cond_5
    add-int/lit8 v1, v1, 0x1

    .line 123
    .line 124
    goto :goto_1

    .line 125
    :cond_6
    iget-object p2, p0, Ld21;->q0:Lhx;

    .line 126
    .line 127
    if-eqz p2, :cond_7

    .line 128
    .line 129
    iput-object p1, v0, Lb21;->W:Ljava/util/List;

    .line 130
    .line 131
    iput v6, v0, Lb21;->c0:I

    .line 132
    .line 133
    invoke-virtual {p2}, Lhx;->y()Ln13;

    .line 134
    .line 135
    .line 136
    if-eq v2, v8, :cond_9

    .line 137
    .line 138
    :cond_7
    :goto_2
    iput-object v7, p0, Ld21;->q0:Lhx;

    .line 139
    .line 140
    invoke-interface {p1}, Ljava/util/Collection;->size()I

    .line 141
    .line 142
    .line 143
    move-result p2

    .line 144
    move-object v9, p1

    .line 145
    move p1, p2

    .line 146
    :goto_3
    if-ge v3, p1, :cond_c

    .line 147
    .line 148
    invoke-interface {v9, v3}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 149
    .line 150
    .line 151
    move-result-object p2

    .line 152
    check-cast p2, Lw11;

    .line 153
    .line 154
    instance-of v1, p2, Lu11;

    .line 155
    .line 156
    if-eqz v1, :cond_b

    .line 157
    .line 158
    move-object v1, p2

    .line 159
    check-cast v1, Lu11;

    .line 160
    .line 161
    iget-object v10, v1, Lu11;->a:Lhx;

    .line 162
    .line 163
    if-eqz v10, :cond_8

    .line 164
    .line 165
    iput-object v9, v0, Lb21;->W:Ljava/util/List;

    .line 166
    .line 167
    iput-object v1, v0, Lb21;->X:Lu11;

    .line 168
    .line 169
    iput v3, v0, Lb21;->Y:I

    .line 170
    .line 171
    iput p1, v0, Lb21;->Z:I

    .line 172
    .line 173
    iput v4, v0, Lb21;->c0:I

    .line 174
    .line 175
    invoke-virtual {v10}, Lhx;->y()Ln13;

    .line 176
    .line 177
    .line 178
    if-eq v2, v8, :cond_9

    .line 179
    .line 180
    move v1, v3

    .line 181
    move-object v3, p2

    .line 182
    :goto_4
    move-object p2, v3

    .line 183
    :goto_5
    move-object v3, v9

    .line 184
    goto :goto_6

    .line 185
    :cond_8
    move v1, v3

    .line 186
    goto :goto_5

    .line 187
    :goto_6
    check-cast p2, Lu11;

    .line 188
    .line 189
    iget-object p2, p2, Lu11;->b:Lhx;

    .line 190
    .line 191
    if-eqz p2, :cond_a

    .line 192
    .line 193
    iput-object v3, v0, Lb21;->W:Ljava/util/List;

    .line 194
    .line 195
    iput-object v7, v0, Lb21;->X:Lu11;

    .line 196
    .line 197
    iput v1, v0, Lb21;->Y:I

    .line 198
    .line 199
    iput p1, v0, Lb21;->Z:I

    .line 200
    .line 201
    iput v5, v0, Lb21;->c0:I

    .line 202
    .line 203
    invoke-virtual {p2}, Lhx;->y()Ln13;

    .line 204
    .line 205
    .line 206
    if-ne v2, v8, :cond_a

    .line 207
    .line 208
    :cond_9
    return-object v8

    .line 209
    :cond_a
    :goto_7
    move-object v9, v3

    .line 210
    move v3, v1

    .line 211
    :cond_b
    add-int/2addr v3, v6

    .line 212
    goto :goto_3

    .line 213
    :cond_c
    invoke-interface {v9}, Ljava/util/List;->clear()V

    .line 214
    .line 215
    .line 216
    iget-object p0, p0, Ld21;->c0:Ln60;

    .line 217
    .line 218
    invoke-static {p0, v7}, Lyy3;->b(Lp70;Ljava/util/concurrent/CancellationException;)V

    .line 219
    .line 220
    .line 221
    return-object v2
.end method

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "GraphLoop("

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    iget-object p0, p0, Ld21;->W:Lps;

    .line 9
    .line 10
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 11
    .line 12
    .line 13
    const-string p0, ")"

    .line 14
    .line 15
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0
.end method

.method public final v(Ljava/util/List;ILv11;)V
    .locals 3

    .line 1
    iget-object v0, p0, Ld21;->l0:Lhd2;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    if-nez p2, :cond_0

    .line 6
    .line 7
    invoke-interface {p1, p2}, Ljava/util/List;->remove(I)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    return-void

    .line 11
    :cond_0
    iget-object v1, p0, Ld21;->k0:Lvb;

    .line 12
    .line 13
    invoke-virtual {v1}, Lvb;->b()Z

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    const/4 v2, 0x0

    .line 18
    if-eqz v1, :cond_1

    .line 19
    .line 20
    if-eqz v0, :cond_1

    .line 21
    .line 22
    invoke-static {v0}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    iget-object p3, p3, Lv11;->a:Ljava/util/Map;

    .line 27
    .line 28
    invoke-virtual {p0, p3, v0, v2}, Ld21;->e(Ljava/util/Map;Ljava/util/List;Z)Z

    .line 29
    .line 30
    .line 31
    move-result p3

    .line 32
    if-eqz p3, :cond_1

    .line 33
    .line 34
    invoke-interface {p1, p2}, Ljava/util/List;->remove(I)Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    return-void

    .line 38
    :cond_1
    if-lez p2, :cond_3

    .line 39
    .line 40
    add-int/lit8 p2, p2, -0x1

    .line 41
    .line 42
    invoke-interface {p1, p2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object p3

    .line 46
    check-cast p3, Lw11;

    .line 47
    .line 48
    instance-of p3, p3, Lt11;

    .line 49
    .line 50
    if-eqz p3, :cond_2

    .line 51
    .line 52
    invoke-virtual {p0, p2, p1, v2}, Ld21;->o(ILjava/util/List;Z)V

    .line 53
    .line 54
    .line 55
    return-void

    .line 56
    :cond_2
    const-string p0, "Check failed."

    .line 57
    .line 58
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    :cond_3
    return-void
.end method

.method public final w()Z
    .locals 7

    .line 1
    iget-object v0, p0, Ld21;->q0:Lhx;

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    iget-object v1, p0, Ld21;->l0:Lhd2;

    .line 6
    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    invoke-static {v1}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 10
    .line 11
    .line 12
    move-result-object v2

    .line 13
    iget-object v1, p0, Ld21;->m0:Le21;

    .line 14
    .line 15
    iget-object v4, v1, Le21;->a:Ljava/util/Map;

    .line 16
    .line 17
    iget-object v5, p0, Ld21;->o0:Ljava/util/Map;

    .line 18
    .line 19
    iget-object v3, p0, Ld21;->p0:Ljava/util/List;

    .line 20
    .line 21
    iget-object v1, v1, Le21;->b:Ljava/util/List;

    .line 22
    .line 23
    invoke-static {v3, v1}, Lp20;->K(Ljava/util/Collection;Ljava/lang/Iterable;)Ljava/util/ArrayList;

    .line 24
    .line 25
    .line 26
    move-result-object v6

    .line 27
    const/4 v1, 0x1

    .line 28
    iget-object v3, p0, Ld21;->X:Ljava/util/Map;

    .line 29
    .line 30
    invoke-virtual/range {v0 .. v6}, Lhx;->B(ZLjava/util/List;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/ArrayList;)Z

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    goto :goto_0

    .line 39
    :cond_0
    const/4 p0, 0x0

    .line 40
    :goto_0
    sget-object v0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 41
    .line 42
    invoke-static {p0, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 43
    .line 44
    .line 45
    move-result p0

    .line 46
    return p0

    .line 47
    :cond_1
    const/4 p0, 0x0

    .line 48
    return p0
.end method

.method public final x(Z)V
    .locals 1

    .line 1
    iget-object v0, p0, Ld21;->k0:Lvb;

    .line 2
    .line 3
    iput p1, v0, Lvb;->a:I

    .line 4
    .line 5
    if-eqz p1, :cond_0

    .line 6
    .line 7
    iget-object p0, p0, Ld21;->d0:Lcd0;

    .line 8
    .line 9
    sget-object p1, Lp11;->b:Lp11;

    .line 10
    .line 11
    invoke-virtual {p0, p1}, Lcd0;->i(Ljava/lang/Object;)Z

    .line 12
    .line 13
    .line 14
    :cond_0
    return-void
.end method

.method public final z(Lhx;)V
    .locals 4

    .line 1
    iget-object v0, p0, Ld21;->e0:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object v1, p0, Ld21;->g0:Lhx;

    .line 5
    .line 6
    iput-object p1, p0, Ld21;->g0:Lhx;

    .line 7
    .line 8
    iget-boolean v2, p0, Ld21;->f0:Z

    .line 9
    .line 10
    if-eqz v2, :cond_1

    .line 11
    .line 12
    const/4 v1, 0x0

    .line 13
    iput-object v1, p0, Ld21;->g0:Lhx;

    .line 14
    .line 15
    if-eqz p1, :cond_0

    .line 16
    .line 17
    iget-object p0, p0, Ld21;->b0:Ln60;

    .line 18
    .line 19
    new-instance v2, Lz11;

    .line 20
    .line 21
    const/4 v3, 0x1

    .line 22
    invoke-direct {v2, p1, v1, v3}, Lz11;-><init>(Lhx;Lq60;B)V

    .line 23
    .line 24
    .line 25
    const/4 p1, 0x3

    .line 26
    invoke-static {p0, v1, v1, v2, p1}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 27
    .line 28
    .line 29
    :cond_0
    monitor-exit v0

    .line 30
    return-void

    .line 31
    :cond_1
    if-eq v1, p1, :cond_2

    .line 32
    .line 33
    :try_start_1
    iget-object v2, p0, Ld21;->d0:Lcd0;

    .line 34
    .line 35
    new-instance v3, Lu11;

    .line 36
    .line 37
    invoke-direct {v3, v1, p1}, Lu11;-><init>(Lhx;Lhx;)V

    .line 38
    .line 39
    .line 40
    invoke-virtual {v2, v3}, Lcd0;->i(Ljava/lang/Object;)Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 41
    .line 42
    .line 43
    :cond_2
    monitor-exit v0

    .line 44
    if-nez p1, :cond_3

    .line 45
    .line 46
    iget-object p1, p0, Ld21;->a0:Ljava/util/ArrayList;

    .line 47
    .line 48
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 49
    .line 50
    .line 51
    move-result p1

    .line 52
    const/4 v0, 0x0

    .line 53
    :goto_0
    if-ge v0, p1, :cond_3

    .line 54
    .line 55
    iget-object v1, p0, Ld21;->a0:Ljava/util/ArrayList;

    .line 56
    .line 57
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 58
    .line 59
    .line 60
    move-result-object v1

    .line 61
    check-cast v1, Ly11;

    .line 62
    .line 63
    invoke-interface {v1}, Ly11;->a()V

    .line 64
    .line 65
    .line 66
    add-int/lit8 v0, v0, 0x1

    .line 67
    .line 68
    goto :goto_0

    .line 69
    :cond_3
    return-void

    .line 70
    :catchall_0
    move-exception p0

    .line 71
    monitor-exit v0

    .line 72
    throw p0
.end method
