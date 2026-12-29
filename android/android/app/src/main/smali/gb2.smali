.class public final Lgb2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public volatile W:Ljava/util/concurrent/atomic/AtomicInteger;

.field public final X:Lzm;

.field public final synthetic Y:Ljb2;


# direct methods
.method public constructor <init>(Ljb2;Lzm;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lgb2;->Y:Ljb2;

    .line 5
    .line 6
    iput-object p2, p0, Lgb2;->X:Lzm;

    .line 7
    .line 8
    new-instance p1, Ljava/util/concurrent/atomic/AtomicInteger;

    .line 9
    .line 10
    const/4 p2, 0x0

    .line 11
    invoke-direct {p1, p2}, Ljava/util/concurrent/atomic/AtomicInteger;-><init>(I)V

    .line 12
    .line 13
    .line 14
    iput-object p1, p0, Lgb2;->W:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 8

    .line 1
    const-string v0, "Callback failure for "

    .line 2
    .line 3
    const-string v1, "canceled due to "

    .line 4
    .line 5
    iget-object v2, p0, Lgb2;->Y:Ljb2;

    .line 6
    .line 7
    iget-object v2, v2, Ljb2;->m0:Lgd2;

    .line 8
    .line 9
    iget-object v2, v2, Lgd2;->b:Ly41;

    .line 10
    .line 11
    invoke-virtual {v2}, Ly41;->f()Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    const-string v3, "OkHttp "

    .line 16
    .line 17
    invoke-virtual {v3, v2}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v2

    .line 21
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 22
    .line 23
    .line 24
    move-result-object v3

    .line 25
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    invoke-virtual {v3}, Ljava/lang/Thread;->getName()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object v4

    .line 32
    invoke-virtual {v3, v2}, Ljava/lang/Thread;->setName(Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    :try_start_0
    iget-object v2, p0, Lgb2;->Y:Ljb2;

    .line 36
    .line 37
    iget-object v2, v2, Ljb2;->Y:Lib2;

    .line 38
    .line 39
    invoke-virtual {v2}, Lub;->i()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_3

    .line 40
    .line 41
    .line 42
    const/4 v2, 0x0

    .line 43
    :try_start_1
    iget-object v5, p0, Lgb2;->Y:Ljb2;

    .line 44
    .line 45
    invoke-virtual {v5}, Ljb2;->g()Lqe2;

    .line 46
    .line 47
    .line 48
    move-result-object v2
    :try_end_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 49
    const/4 v5, 0x1

    .line 50
    :try_start_2
    iget-object v6, p0, Lgb2;->X:Lzm;

    .line 51
    .line 52
    iget-object v7, p0, Lgb2;->Y:Ljb2;

    .line 53
    .line 54
    invoke-interface {v6, v7, v2}, Lzm;->onResponse(Lvm;Lqe2;)V
    :try_end_2
    .catch Ljava/io/IOException; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 55
    .line 56
    .line 57
    goto/16 :goto_4

    .line 58
    .line 59
    :catchall_0
    move-exception v0

    .line 60
    move v2, v5

    .line 61
    goto :goto_0

    .line 62
    :catch_0
    move-exception v1

    .line 63
    move v2, v5

    .line 64
    goto :goto_1

    .line 65
    :catchall_1
    move-exception v0

    .line 66
    :goto_0
    :try_start_3
    iget-object v5, p0, Lgb2;->Y:Ljb2;

    .line 67
    .line 68
    invoke-virtual {v5}, Ljb2;->c()V

    .line 69
    .line 70
    .line 71
    if-nez v2, :cond_0

    .line 72
    .line 73
    new-instance v2, Ljava/io/IOException;

    .line 74
    .line 75
    new-instance v5, Ljava/lang/StringBuilder;

    .line 76
    .line 77
    invoke-direct {v5, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 78
    .line 79
    .line 80
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 81
    .line 82
    .line 83
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 84
    .line 85
    .line 86
    move-result-object v1

    .line 87
    invoke-direct {v2, v1}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 88
    .line 89
    .line 90
    invoke-static {v2, v0}, Li04;->a(Ljava/lang/Throwable;Ljava/lang/Throwable;)V

    .line 91
    .line 92
    .line 93
    iget-object v1, p0, Lgb2;->X:Lzm;

    .line 94
    .line 95
    iget-object v5, p0, Lgb2;->Y:Ljb2;

    .line 96
    .line 97
    invoke-interface {v1, v5, v2}, Lzm;->onFailure(Lvm;Ljava/io/IOException;)V

    .line 98
    .line 99
    .line 100
    :cond_0
    throw v0

    .line 101
    :catch_1
    move-exception v1

    .line 102
    :goto_1
    if-eqz v2, :cond_3

    .line 103
    .line 104
    sget-object v2, Lx22;->a:Lx22;

    .line 105
    .line 106
    sget-object v2, Lx22;->a:Lx22;

    .line 107
    .line 108
    new-instance v5, Ljava/lang/StringBuilder;

    .line 109
    .line 110
    invoke-direct {v5, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 111
    .line 112
    .line 113
    iget-object v0, p0, Lgb2;->Y:Ljb2;

    .line 114
    .line 115
    new-instance v6, Ljava/lang/StringBuilder;

    .line 116
    .line 117
    iget-boolean v7, v0, Ljb2;->i0:Z

    .line 118
    .line 119
    if-eqz v7, :cond_1

    .line 120
    .line 121
    const-string v7, "canceled "

    .line 122
    .line 123
    goto :goto_2

    .line 124
    :cond_1
    const-string v7, ""

    .line 125
    .line 126
    :goto_2
    invoke-direct {v6, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 127
    .line 128
    .line 129
    iget-boolean v7, v0, Ljb2;->n0:Z

    .line 130
    .line 131
    if-eqz v7, :cond_2

    .line 132
    .line 133
    const-string v7, "web socket"

    .line 134
    .line 135
    goto :goto_3

    .line 136
    :cond_2
    const-string v7, "call"

    .line 137
    .line 138
    :goto_3
    invoke-virtual {v6, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 139
    .line 140
    .line 141
    const-string v7, " to "

    .line 142
    .line 143
    invoke-virtual {v6, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 144
    .line 145
    .line 146
    iget-object v0, v0, Ljb2;->m0:Lgd2;

    .line 147
    .line 148
    iget-object v0, v0, Lgd2;->b:Ly41;

    .line 149
    .line 150
    invoke-virtual {v0}, Ly41;->f()Ljava/lang/String;

    .line 151
    .line 152
    .line 153
    move-result-object v0

    .line 154
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 155
    .line 156
    .line 157
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 158
    .line 159
    .line 160
    move-result-object v0

    .line 161
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 162
    .line 163
    .line 164
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 165
    .line 166
    .line 167
    move-result-object v0

    .line 168
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 169
    .line 170
    .line 171
    const/4 v2, 0x4

    .line 172
    invoke-static {v0, v2, v1}, Lx22;->i(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 173
    .line 174
    .line 175
    goto :goto_4

    .line 176
    :cond_3
    iget-object v0, p0, Lgb2;->X:Lzm;

    .line 177
    .line 178
    iget-object v2, p0, Lgb2;->Y:Ljb2;

    .line 179
    .line 180
    invoke-interface {v0, v2, v1}, Lzm;->onFailure(Lvm;Ljava/io/IOException;)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 181
    .line 182
    .line 183
    :goto_4
    :try_start_4
    iget-object v0, p0, Lgb2;->Y:Ljb2;

    .line 184
    .line 185
    iget-object v0, v0, Ljb2;->l0:Loy1;

    .line 186
    .line 187
    iget-object v0, v0, Loy1;->W:Lfg0;

    .line 188
    .line 189
    invoke-virtual {v0, p0}, Lfg0;->c(Lgb2;)V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_3

    .line 190
    .line 191
    .line 192
    invoke-virtual {v3, v4}, Ljava/lang/Thread;->setName(Ljava/lang/String;)V

    .line 193
    .line 194
    .line 195
    return-void

    .line 196
    :catchall_2
    move-exception v0

    .line 197
    :try_start_5
    iget-object v1, p0, Lgb2;->Y:Ljb2;

    .line 198
    .line 199
    iget-object v1, v1, Ljb2;->l0:Loy1;

    .line 200
    .line 201
    iget-object v1, v1, Loy1;->W:Lfg0;

    .line 202
    .line 203
    invoke-virtual {v1, p0}, Lfg0;->c(Lgb2;)V

    .line 204
    .line 205
    .line 206
    throw v0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_3

    .line 207
    :catchall_3
    move-exception p0

    .line 208
    invoke-virtual {v3, v4}, Ljava/lang/Thread;->setName(Ljava/lang/String;)V

    .line 209
    .line 210
    .line 211
    throw p0
.end method
