.class public final Lz41;
.super Luh;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic a:B

.field public final synthetic b:Ljava/lang/Object;

.field public final synthetic c:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lz41;->a:B

    .line 2
    .line 3
    iput-object p1, p0, Lz41;->b:Ljava/lang/Object;

    .line 4
    .line 5
    iput-object p2, p0, Lz41;->c:Ljava/lang/Object;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V
    .locals 0

    .line 11
    iput-byte p3, p0, Lz41;->a:B

    iput-object p1, p0, Lz41;->c:Ljava/lang/Object;

    iput-object p2, p0, Lz41;->b:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public final a()V
    .locals 7

    .line 1
    iget-byte v0, p0, Lz41;->a:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x0

    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    iget-object v0, p0, Lz41;->b:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast v0, Lfn1;

    .line 11
    .line 12
    invoke-virtual {v0}, Lvo2;->a()V

    .line 13
    .line 14
    .line 15
    iget-object v0, p0, Lz41;->c:Ljava/lang/Object;

    .line 16
    .line 17
    check-cast v0, Lnk;

    .line 18
    .line 19
    iget-object v0, v0, Lnk;->c:Ljava/lang/Object;

    .line 20
    .line 21
    check-cast v0, Ltk2;

    .line 22
    .line 23
    iget-object p0, p0, Lz41;->b:Ljava/lang/Object;

    .line 24
    .line 25
    check-cast p0, Lfn1;

    .line 26
    .line 27
    monitor-enter v0

    .line 28
    :try_start_0
    iget-object v1, v0, Ltk2;->Y:Ljava/lang/Object;

    .line 29
    .line 30
    check-cast v1, Ljava/util/ArrayDeque;

    .line 31
    .line 32
    invoke-virtual {v1, p0}, Ljava/util/ArrayDeque;->remove(Ljava/lang/Object;)Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 33
    .line 34
    .line 35
    monitor-exit v0

    .line 36
    return-void

    .line 37
    :goto_0
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 38
    throw p0

    .line 39
    :catchall_0
    move-exception p0

    .line 40
    goto :goto_0

    .line 41
    :pswitch_0
    iget-object v0, p0, Lz41;->c:Ljava/lang/Object;

    .line 42
    .line 43
    check-cast v0, Lzd2;

    .line 44
    .line 45
    iget-object v3, v0, Lzd2;->g:Lfh1;

    .line 46
    .line 47
    monitor-enter v3

    .line 48
    :try_start_2
    iget-object v4, v3, Lfh1;->e:Ldl0;

    .line 49
    .line 50
    iput-object v2, v3, Lfh1;->e:Ldl0;

    .line 51
    .line 52
    iput v1, v3, Lfh1;->f:I

    .line 53
    .line 54
    monitor-exit v3
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 55
    invoke-static {v4}, Ldl0;->e(Ldl0;)V

    .line 56
    .line 57
    .line 58
    const/4 v1, 0x1

    .line 59
    iput-boolean v1, v0, Lzd2;->f:Z

    .line 60
    .line 61
    iget-object p0, p0, Lz41;->b:Ljava/lang/Object;

    .line 62
    .line 63
    check-cast p0, Ly50;

    .line 64
    .line 65
    check-cast p0, Ldh;

    .line 66
    .line 67
    invoke-virtual {p0}, Ldh;->a()V

    .line 68
    .line 69
    .line 70
    return-void

    .line 71
    :goto_1
    :try_start_3
    monitor-exit v3
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 72
    throw p0

    .line 73
    :catchall_1
    move-exception p0

    .line 74
    goto :goto_1

    .line 75
    :pswitch_1
    iget-object v0, p0, Lz41;->b:Ljava/lang/Object;

    .line 76
    .line 77
    check-cast v0, Ljb2;

    .line 78
    .line 79
    invoke-static {}, Landroid/os/Looper;->myLooper()Landroid/os/Looper;

    .line 80
    .line 81
    .line 82
    move-result-object v1

    .line 83
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 84
    .line 85
    .line 86
    move-result-object v2

    .line 87
    invoke-static {v1, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 88
    .line 89
    .line 90
    move-result v1

    .line 91
    if-nez v1, :cond_0

    .line 92
    .line 93
    invoke-virtual {v0}, Ljb2;->c()V

    .line 94
    .line 95
    .line 96
    goto :goto_2

    .line 97
    :cond_0
    iget-object p0, p0, Lz41;->c:Ljava/lang/Object;

    .line 98
    .line 99
    check-cast p0, Lry1;

    .line 100
    .line 101
    invoke-static {p0}, Lry1;->access$getCancellationExecutor$p(Lry1;)Ljava/util/concurrent/Executor;

    .line 102
    .line 103
    .line 104
    move-result-object p0

    .line 105
    new-instance v1, Ljw0;

    .line 106
    .line 107
    const/16 v2, 0xa

    .line 108
    .line 109
    invoke-direct {v1, v0, v2}, Ljw0;-><init>(Ljava/lang/Object;B)V

    .line 110
    .line 111
    .line 112
    invoke-interface {p0, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 113
    .line 114
    .line 115
    :goto_2
    return-void

    .line 116
    :pswitch_2
    iget-object v0, p0, Lz41;->c:Ljava/lang/Object;

    .line 117
    .line 118
    check-cast v0, Lyt1;

    .line 119
    .line 120
    monitor-enter v0

    .line 121
    :try_start_4
    iget-object v1, p0, Lz41;->c:Ljava/lang/Object;

    .line 122
    .line 123
    check-cast v1, Lyt1;

    .line 124
    .line 125
    iget-object v1, v1, Lyt1;->b:Ljava/util/concurrent/CopyOnWriteArraySet;

    .line 126
    .line 127
    iget-object v3, p0, Lz41;->b:Ljava/lang/Object;

    .line 128
    .line 129
    check-cast v3, Landroid/util/Pair;

    .line 130
    .line 131
    invoke-virtual {v1, v3}, Ljava/util/concurrent/CopyOnWriteArraySet;->remove(Ljava/lang/Object;)Z

    .line 132
    .line 133
    .line 134
    move-result v1

    .line 135
    if-eqz v1, :cond_2

    .line 136
    .line 137
    iget-object v3, p0, Lz41;->c:Ljava/lang/Object;

    .line 138
    .line 139
    check-cast v3, Lyt1;

    .line 140
    .line 141
    iget-object v3, v3, Lyt1;->b:Ljava/util/concurrent/CopyOnWriteArraySet;

    .line 142
    .line 143
    invoke-virtual {v3}, Ljava/util/concurrent/CopyOnWriteArraySet;->isEmpty()Z

    .line 144
    .line 145
    .line 146
    move-result v3

    .line 147
    iget-object v4, p0, Lz41;->c:Ljava/lang/Object;

    .line 148
    .line 149
    check-cast v4, Lyt1;

    .line 150
    .line 151
    if-eqz v3, :cond_1

    .line 152
    .line 153
    iget-object v3, v4, Lyt1;->f:Lth;

    .line 154
    .line 155
    move-object v4, v2

    .line 156
    :goto_3
    move-object v5, v4

    .line 157
    goto :goto_4

    .line 158
    :cond_1
    invoke-virtual {v4}, Lyt1;->k()Ljava/util/ArrayList;

    .line 159
    .line 160
    .line 161
    move-result-object v3

    .line 162
    iget-object v4, p0, Lz41;->c:Ljava/lang/Object;

    .line 163
    .line 164
    check-cast v4, Lyt1;

    .line 165
    .line 166
    invoke-virtual {v4}, Lyt1;->l()Ljava/util/ArrayList;

    .line 167
    .line 168
    .line 169
    move-result-object v4

    .line 170
    iget-object v5, p0, Lz41;->c:Ljava/lang/Object;

    .line 171
    .line 172
    check-cast v5, Lyt1;

    .line 173
    .line 174
    invoke-virtual {v5}, Lyt1;->j()Ljava/util/ArrayList;

    .line 175
    .line 176
    .line 177
    move-result-object v5

    .line 178
    move-object v6, v3

    .line 179
    move-object v3, v2

    .line 180
    move-object v2, v6

    .line 181
    goto :goto_4

    .line 182
    :cond_2
    move-object v3, v2

    .line 183
    move-object v4, v3

    .line 184
    goto :goto_3

    .line 185
    :goto_4
    monitor-exit v0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 186
    invoke-static {v2}, Lth;->c(Ljava/util/ArrayList;)V

    .line 187
    .line 188
    .line 189
    invoke-static {v4}, Lth;->d(Ljava/util/ArrayList;)V

    .line 190
    .line 191
    .line 192
    invoke-static {v5}, Lth;->b(Ljava/util/ArrayList;)V

    .line 193
    .line 194
    .line 195
    if-eqz v3, :cond_3

    .line 196
    .line 197
    invoke-virtual {v3}, Lth;->e()V

    .line 198
    .line 199
    .line 200
    :cond_3
    if-eqz v1, :cond_4

    .line 201
    .line 202
    iget-object p0, p0, Lz41;->b:Ljava/lang/Object;

    .line 203
    .line 204
    check-cast p0, Landroid/util/Pair;

    .line 205
    .line 206
    iget-object p0, p0, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 207
    .line 208
    check-cast p0, Ly50;

    .line 209
    .line 210
    check-cast p0, Ldh;

    .line 211
    .line 212
    invoke-virtual {p0}, Ldh;->a()V

    .line 213
    .line 214
    .line 215
    :cond_4
    return-void

    .line 216
    :goto_5
    :try_start_5
    monitor-exit v0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 217
    throw p0

    .line 218
    :catchall_2
    move-exception p0

    .line 219
    goto :goto_5

    .line 220
    :pswitch_3
    iget-object v0, p0, Lz41;->b:Ljava/lang/Object;

    .line 221
    .line 222
    check-cast v0, Ljava/util/concurrent/Future;

    .line 223
    .line 224
    invoke-interface {v0, v1}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 225
    .line 226
    .line 227
    move-result v0

    .line 228
    if-eqz v0, :cond_5

    .line 229
    .line 230
    iget-object p0, p0, Lz41;->c:Ljava/lang/Object;

    .line 231
    .line 232
    check-cast p0, Ltl0;

    .line 233
    .line 234
    iget-object p0, p0, Ltl0;->X:Ljava/lang/Object;

    .line 235
    .line 236
    check-cast p0, Lbr0;

    .line 237
    .line 238
    invoke-virtual {p0}, Lbr0;->a()Ll62;

    .line 239
    .line 240
    .line 241
    move-result-object v0

    .line 242
    iget-object v1, p0, Lbr0;->b:Li62;

    .line 243
    .line 244
    const-string v2, "NetworkFetchProducer"

    .line 245
    .line 246
    check-cast v0, Lxf1;

    .line 247
    .line 248
    invoke-virtual {v0, v1, v2}, Lxf1;->k(Li62;Ljava/lang/String;)V

    .line 249
    .line 250
    .line 251
    iget-object p0, p0, Lbr0;->a:Ly50;

    .line 252
    .line 253
    check-cast p0, Ldh;

    .line 254
    .line 255
    invoke-virtual {p0}, Ldh;->a()V

    .line 256
    .line 257
    .line 258
    :cond_5
    return-void

    .line 259
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final b()V
    .locals 1

    .line 1
    iget-byte v0, p0, Lz41;->a:B

    .line 2
    .line 3
    iget-object p0, p0, Lz41;->c:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    :pswitch_0
    return-void

    .line 9
    :pswitch_1
    check-cast p0, Lzd2;

    .line 10
    .line 11
    iget-object v0, p0, Lzd2;->e:Li62;

    .line 12
    .line 13
    check-cast v0, Lth;

    .line 14
    .line 15
    invoke-virtual {v0}, Lth;->f()Z

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    if-eqz v0, :cond_0

    .line 20
    .line 21
    iget-object p0, p0, Lzd2;->g:Lfh1;

    .line 22
    .line 23
    invoke-virtual {p0}, Lfh1;->d()Z

    .line 24
    .line 25
    .line 26
    :cond_0
    return-void

    .line 27
    :pswitch_2
    check-cast p0, Lyt1;

    .line 28
    .line 29
    invoke-virtual {p0}, Lyt1;->j()Ljava/util/ArrayList;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    invoke-static {p0}, Lth;->b(Ljava/util/ArrayList;)V

    .line 34
    .line 35
    .line 36
    return-void

    .line 37
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_2
        :pswitch_0
        :pswitch_1
    .end packed-switch
.end method

.method public final c()V
    .locals 1

    .line 1
    iget-byte v0, p0, Lz41;->a:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    return-void

    .line 7
    :pswitch_0
    iget-object p0, p0, Lz41;->c:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast p0, Lyt1;

    .line 10
    .line 11
    invoke-virtual {p0}, Lyt1;->k()Ljava/util/ArrayList;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    invoke-static {p0}, Lth;->c(Ljava/util/ArrayList;)V

    .line 16
    .line 17
    .line 18
    return-void

    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_0
    .end packed-switch
.end method

.method public final d()V
    .locals 1

    .line 1
    iget-byte v0, p0, Lz41;->a:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    return-void

    .line 7
    :pswitch_0
    iget-object p0, p0, Lz41;->c:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast p0, Lyt1;

    .line 10
    .line 11
    invoke-virtual {p0}, Lyt1;->l()Ljava/util/ArrayList;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    invoke-static {p0}, Lth;->d(Ljava/util/ArrayList;)V

    .line 16
    .line 17
    .line 18
    return-void

    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_0
    .end packed-switch
.end method
