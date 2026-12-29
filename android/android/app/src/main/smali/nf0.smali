.class public final Lnf0;
.super Lqd0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final c:Li62;

.field public final d:Lrf0;

.field public final e:Ljb0;


# direct methods
.method public constructor <init>(Ly50;Li62;Lrf0;Ljb0;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0, p1}, Lqd0;-><init>(Ly50;)V

    .line 8
    .line 9
    .line 10
    iput-object p2, p0, Lnf0;->c:Li62;

    .line 11
    .line 12
    iput-object p3, p0, Lnf0;->d:Lrf0;

    .line 13
    .line 14
    iput-object p4, p0, Lnf0;->e:Ljb0;

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final f(ILjava/lang/Object;)V
    .locals 11

    .line 1
    check-cast p2, Ldl0;

    .line 2
    .line 3
    iget-object v0, p0, Lqd0;->b:Ly50;

    .line 4
    .line 5
    iget-object v1, p0, Lnf0;->c:Li62;

    .line 6
    .line 7
    move-object v2, v1

    .line 8
    check-cast v2, Lth;

    .line 9
    .line 10
    iget-object v3, v2, Lth;->c:Lxf1;

    .line 11
    .line 12
    const-string v4, "DiskCacheWriteProducer"

    .line 13
    .line 14
    invoke-virtual {v3, v1, v4}, Lxf1;->j(Li62;Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    and-int/lit8 v5, p1, 0x1

    .line 18
    .line 19
    const/4 v6, 0x0

    .line 20
    const/4 v7, 0x1

    .line 21
    if-ne v5, v7, :cond_4

    .line 22
    .line 23
    if-eqz p2, :cond_4

    .line 24
    .line 25
    and-int/lit8 v5, p1, 0xa

    .line 26
    .line 27
    if-nez v5, :cond_4

    .line 28
    .line 29
    invoke-virtual {p2}, Ldl0;->z()V

    .line 30
    .line 31
    .line 32
    iget-object v5, p2, Ldl0;->X:Ljc1;

    .line 33
    .line 34
    sget-object v7, Ljc1;->c:Ljc1;

    .line 35
    .line 36
    if-eq v5, v7, :cond_4

    .line 37
    .line 38
    iget-object v5, v2, Lth;->a:Lld1;

    .line 39
    .line 40
    iget-object v7, p0, Lnf0;->e:Ljb0;

    .line 41
    .line 42
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 43
    .line 44
    .line 45
    invoke-static {v5}, Ljb0;->i(Lld1;)Ltm2;

    .line 46
    .line 47
    .line 48
    move-result-object v7

    .line 49
    iget-object p0, p0, Lnf0;->d:Lrf0;

    .line 50
    .line 51
    invoke-virtual {p0}, Lrf0;->get()Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 56
    .line 57
    .line 58
    check-cast p0, Lqf0;

    .line 59
    .line 60
    invoke-virtual {p0}, Lqf0;->c()Lrl;

    .line 61
    .line 62
    .line 63
    move-result-object v8

    .line 64
    invoke-virtual {p0}, Lqf0;->b()Lrl;

    .line 65
    .line 66
    .line 67
    move-result-object v9

    .line 68
    invoke-virtual {p0}, Lqf0;->a()Lbe1;

    .line 69
    .line 70
    .line 71
    move-result-object p0

    .line 72
    invoke-static {v5, v8, v9, p0}, Lkz3;->a(Lld1;Lrl;Lrl;Lbe1;)Lrl;

    .line 73
    .line 74
    .line 75
    move-result-object p0

    .line 76
    if-nez p0, :cond_0

    .line 77
    .line 78
    new-instance p0, Ljr;

    .line 79
    .line 80
    invoke-virtual {v5}, Lld1;->getCacheChoice()Ljd1;

    .line 81
    .line 82
    .line 83
    move-result-object v2

    .line 84
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 85
    .line 86
    .line 87
    move-result v2

    .line 88
    const-string v5, "Got no disk cache for CacheChoice: "

    .line 89
    .line 90
    invoke-static {v2, v5}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 91
    .line 92
    .line 93
    move-result-object v2

    .line 94
    const/4 v5, 0x2

    .line 95
    invoke-direct {p0, v2, v5}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 96
    .line 97
    .line 98
    invoke-virtual {v3, v1, v4, p0, v6}, Lxf1;->d(Li62;Ljava/lang/String;Ljava/lang/Throwable;Ljava/util/Map;)V

    .line 99
    .line 100
    .line 101
    check-cast v0, Ldh;

    .line 102
    .line 103
    invoke-virtual {v0, p1, p2}, Ldh;->e(ILjava/lang/Object;)V

    .line 104
    .line 105
    .line 106
    return-void

    .line 107
    :cond_0
    invoke-static {v5}, Lkz3;->c(Lld1;)Ljava/lang/String;

    .line 108
    .line 109
    .line 110
    move-result-object v5

    .line 111
    if-eqz v5, :cond_1

    .line 112
    .line 113
    const-string v8, "disk_cache_id"

    .line 114
    .line 115
    invoke-virtual {v2, v5, v8}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 116
    .line 117
    .line 118
    :cond_1
    iget-object v2, p0, Lrl;->g:Leo2;

    .line 119
    .line 120
    invoke-static {}, Lqy0;->c()V

    .line 121
    .line 122
    .line 123
    invoke-static {p2}, Ldl0;->x(Ldl0;)Z

    .line 124
    .line 125
    .line 126
    move-result v5

    .line 127
    if-eqz v5, :cond_3

    .line 128
    .line 129
    monitor-enter v2

    .line 130
    :try_start_0
    invoke-static {p2}, Ldl0;->x(Ldl0;)Z

    .line 131
    .line 132
    .line 133
    move-result v5

    .line 134
    if-eqz v5, :cond_2

    .line 135
    .line 136
    iget-object v5, v2, Leo2;->X:Ljava/lang/Object;

    .line 137
    .line 138
    check-cast v5, Ljava/util/HashMap;

    .line 139
    .line 140
    invoke-static {p2}, Ldl0;->d(Ldl0;)Ldl0;

    .line 141
    .line 142
    .line 143
    move-result-object v8

    .line 144
    invoke-virtual {v5, v7, v8}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 145
    .line 146
    .line 147
    move-result-object v5

    .line 148
    check-cast v5, Ldl0;

    .line 149
    .line 150
    invoke-static {v5}, Ldl0;->e(Ldl0;)V

    .line 151
    .line 152
    .line 153
    invoke-virtual {v2}, Leo2;->n()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 154
    .line 155
    .line 156
    monitor-exit v2

    .line 157
    invoke-static {p2}, Ldl0;->d(Ldl0;)Ldl0;

    .line 158
    .line 159
    .line 160
    move-result-object v5

    .line 161
    :try_start_1
    iget-object v8, p0, Lrl;->e:Ljava/util/concurrent/ExecutorService;

    .line 162
    .line 163
    new-instance v9, Lh;

    .line 164
    .line 165
    const/4 v10, 0x3

    .line 166
    invoke-direct {v9, p0, v7, v5, v10}, Lh;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 167
    .line 168
    .line 169
    invoke-interface {v8, v9}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 170
    .line 171
    .line 172
    goto :goto_1

    .line 173
    :catch_0
    move-exception p0

    .line 174
    const-string v8, "Failed to schedule disk-cache write for %s"

    .line 175
    .line 176
    iget-object v9, v7, Ltm2;->a:Ljava/lang/String;

    .line 177
    .line 178
    filled-new-array {v9}, [Ljava/lang/Object;

    .line 179
    .line 180
    .line 181
    move-result-object v9

    .line 182
    invoke-static {p0, v8, v9}, Lgq0;->v(Ljava/lang/Exception;Ljava/lang/String;[Ljava/lang/Object;)V

    .line 183
    .line 184
    .line 185
    invoke-virtual {v2, v7, p2}, Leo2;->t(Ltm2;Ldl0;)V

    .line 186
    .line 187
    .line 188
    invoke-static {v5}, Ldl0;->e(Ldl0;)V

    .line 189
    .line 190
    .line 191
    goto :goto_1

    .line 192
    :cond_2
    :try_start_2
    new-instance p0, Ljava/lang/IllegalArgumentException;

    .line 193
    .line 194
    invoke-direct {p0}, Ljava/lang/IllegalArgumentException;-><init>()V

    .line 195
    .line 196
    .line 197
    throw p0

    .line 198
    :goto_0
    monitor-exit v2
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 199
    throw p0

    .line 200
    :catchall_0
    move-exception p0

    .line 201
    goto :goto_0

    .line 202
    :cond_3
    const-string p0, "Check failed."

    .line 203
    .line 204
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 205
    .line 206
    .line 207
    :goto_1
    invoke-virtual {v3, v1, v4, v6}, Lxf1;->a(Li62;Ljava/lang/String;Ljava/util/Map;)V

    .line 208
    .line 209
    .line 210
    check-cast v0, Ldh;

    .line 211
    .line 212
    invoke-virtual {v0, p1, p2}, Ldh;->e(ILjava/lang/Object;)V

    .line 213
    .line 214
    .line 215
    return-void

    .line 216
    :cond_4
    invoke-virtual {v3, v1, v4, v6}, Lxf1;->a(Li62;Ljava/lang/String;Ljava/util/Map;)V

    .line 217
    .line 218
    .line 219
    check-cast v0, Ldh;

    .line 220
    .line 221
    invoke-virtual {v0, p1, p2}, Ldh;->e(ILjava/lang/Object;)V

    .line 222
    .line 223
    .line 224
    return-void
.end method
