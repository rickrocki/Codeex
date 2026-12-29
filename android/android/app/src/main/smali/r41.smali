.class public final Lr41;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsn2;


# instance fields
.field public final W:Luk;

.field public final X:Luk;

.field public Y:Z

.field public final Z:J

.field public a0:Z

.field public final synthetic b0:Lt41;


# direct methods
.method public constructor <init>(Lt41;JZ)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lr41;->b0:Lt41;

    .line 5
    .line 6
    iput-wide p2, p0, Lr41;->Z:J

    .line 7
    .line 8
    iput-boolean p4, p0, Lr41;->a0:Z

    .line 9
    .line 10
    new-instance p1, Luk;

    .line 11
    .line 12
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 13
    .line 14
    .line 15
    iput-object p1, p0, Lr41;->W:Luk;

    .line 16
    .line 17
    new-instance p1, Luk;

    .line 18
    .line 19
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 20
    .line 21
    .line 22
    iput-object p1, p0, Lr41;->X:Luk;

    .line 23
    .line 24
    return-void
.end method


# virtual methods
.method public final close()V
    .locals 4

    .line 1
    iget-object v0, p0, Lr41;->b0:Lt41;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    const/4 v1, 0x1

    .line 5
    :try_start_0
    iput-boolean v1, p0, Lr41;->Y:Z

    .line 6
    .line 7
    iget-object v1, p0, Lr41;->X:Luk;

    .line 8
    .line 9
    iget-wide v2, v1, Luk;->X:J

    .line 10
    .line 11
    invoke-virtual {v1}, Luk;->d()V

    .line 12
    .line 13
    .line 14
    iget-object v1, p0, Lr41;->b0:Lt41;

    .line 15
    .line 16
    invoke-virtual {v1}, Ljava/lang/Object;->notifyAll()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 17
    .line 18
    .line 19
    monitor-exit v0

    .line 20
    const-wide/16 v0, 0x0

    .line 21
    .line 22
    cmp-long v0, v2, v0

    .line 23
    .line 24
    if-lez v0, :cond_0

    .line 25
    .line 26
    invoke-virtual {p0, v2, v3}, Lr41;->d(J)V

    .line 27
    .line 28
    .line 29
    :cond_0
    iget-object p0, p0, Lr41;->b0:Lt41;

    .line 30
    .line 31
    invoke-virtual {p0}, Lt41;->a()V

    .line 32
    .line 33
    .line 34
    return-void

    .line 35
    :catchall_0
    move-exception p0

    .line 36
    monitor-exit v0

    .line 37
    throw p0
.end method

.method public final d(J)V
    .locals 1

    .line 1
    sget-object v0, Lh43;->a:[B

    .line 2
    .line 3
    iget-object p0, p0, Lr41;->b0:Lt41;

    .line 4
    .line 5
    iget-object p0, p0, Lt41;->n:Lm41;

    .line 6
    .line 7
    invoke-virtual {p0, p1, p2}, Lm41;->o(J)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final read(Luk;J)J
    .locals 18

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-wide/from16 v2, p2

    .line 4
    .line 5
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    const-wide/16 v4, 0x0

    .line 9
    .line 10
    cmp-long v0, v2, v4

    .line 11
    .line 12
    if-ltz v0, :cond_a

    .line 13
    .line 14
    :goto_0
    iget-object v6, v1, Lr41;->b0:Lt41;

    .line 15
    .line 16
    monitor-enter v6

    .line 17
    :try_start_0
    iget-object v0, v1, Lr41;->b0:Lt41;

    .line 18
    .line 19
    iget-object v0, v0, Lt41;->i:Ls41;

    .line 20
    .line 21
    invoke-virtual {v0}, Lub;->i()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 22
    .line 23
    .line 24
    :try_start_1
    iget-object v0, v1, Lr41;->b0:Lt41;

    .line 25
    .line 26
    invoke-virtual {v0}, Lt41;->f()I

    .line 27
    .line 28
    .line 29
    move-result v0

    .line 30
    const/4 v7, 0x0

    .line 31
    if-eqz v0, :cond_2

    .line 32
    .line 33
    iget-object v0, v1, Lr41;->b0:Lt41;

    .line 34
    .line 35
    iget-object v8, v0, Lt41;->l:Ljava/io/IOException;

    .line 36
    .line 37
    if-nez v8, :cond_0

    .line 38
    .line 39
    new-instance v8, Leq2;

    .line 40
    .line 41
    invoke-virtual {v0}, Lt41;->f()I

    .line 42
    .line 43
    .line 44
    move-result v0

    .line 45
    if-eqz v0, :cond_1

    .line 46
    .line 47
    invoke-direct {v8, v0}, Leq2;-><init>(I)V

    .line 48
    .line 49
    .line 50
    :cond_0
    move-object v7, v8

    .line 51
    goto :goto_1

    .line 52
    :cond_1
    throw v7

    .line 53
    :cond_2
    :goto_1
    iget-boolean v0, v1, Lr41;->Y:Z

    .line 54
    .line 55
    if-nez v0, :cond_9

    .line 56
    .line 57
    iget-object v0, v1, Lr41;->X:Luk;

    .line 58
    .line 59
    iget-wide v8, v0, Luk;->X:J

    .line 60
    .line 61
    cmp-long v10, v8, v4

    .line 62
    .line 63
    const/4 v11, 0x0

    .line 64
    const-wide/16 v12, -0x1

    .line 65
    .line 66
    if-lez v10, :cond_3

    .line 67
    .line 68
    invoke-static {v2, v3, v8, v9}, Ljava/lang/Math;->min(JJ)J

    .line 69
    .line 70
    .line 71
    move-result-wide v8

    .line 72
    move-object/from16 v10, p1

    .line 73
    .line 74
    invoke-virtual {v0, v10, v8, v9}, Luk;->read(Luk;J)J

    .line 75
    .line 76
    .line 77
    move-result-wide v8

    .line 78
    iget-object v0, v1, Lr41;->b0:Lt41;

    .line 79
    .line 80
    iget-wide v14, v0, Lt41;->a:J

    .line 81
    .line 82
    add-long/2addr v14, v8

    .line 83
    iput-wide v14, v0, Lt41;->a:J

    .line 84
    .line 85
    move-wide/from16 v16, v4

    .line 86
    .line 87
    iget-wide v4, v0, Lt41;->b:J

    .line 88
    .line 89
    sub-long/2addr v14, v4

    .line 90
    if-nez v7, :cond_5

    .line 91
    .line 92
    iget-object v0, v0, Lt41;->n:Lm41;

    .line 93
    .line 94
    iget-object v0, v0, Lm41;->m0:Lyk2;

    .line 95
    .line 96
    invoke-virtual {v0}, Lyk2;->a()I

    .line 97
    .line 98
    .line 99
    move-result v0

    .line 100
    div-int/lit8 v0, v0, 0x2

    .line 101
    .line 102
    int-to-long v4, v0

    .line 103
    cmp-long v0, v14, v4

    .line 104
    .line 105
    if-ltz v0, :cond_5

    .line 106
    .line 107
    iget-object v0, v1, Lr41;->b0:Lt41;

    .line 108
    .line 109
    iget-object v4, v0, Lt41;->n:Lm41;

    .line 110
    .line 111
    iget v0, v0, Lt41;->m:I

    .line 112
    .line 113
    invoke-virtual {v4, v0, v14, v15}, Lm41;->v(IJ)V

    .line 114
    .line 115
    .line 116
    iget-object v0, v1, Lr41;->b0:Lt41;

    .line 117
    .line 118
    iget-wide v4, v0, Lt41;->a:J

    .line 119
    .line 120
    iput-wide v4, v0, Lt41;->b:J

    .line 121
    .line 122
    goto :goto_2

    .line 123
    :cond_3
    move-wide/from16 v16, v4

    .line 124
    .line 125
    iget-boolean v0, v1, Lr41;->a0:Z

    .line 126
    .line 127
    if-nez v0, :cond_4

    .line 128
    .line 129
    if-nez v7, :cond_4

    .line 130
    .line 131
    iget-object v0, v1, Lr41;->b0:Lt41;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 132
    .line 133
    :try_start_2
    invoke-virtual {v0}, Ljava/lang/Object;->wait()V
    :try_end_2
    .catch Ljava/lang/InterruptedException; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 134
    .line 135
    .line 136
    const/4 v11, 0x1

    .line 137
    :cond_4
    move-wide v8, v12

    .line 138
    goto :goto_2

    .line 139
    :catch_0
    :try_start_3
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 140
    .line 141
    .line 142
    move-result-object v0

    .line 143
    invoke-virtual {v0}, Ljava/lang/Thread;->interrupt()V

    .line 144
    .line 145
    .line 146
    new-instance v0, Ljava/io/InterruptedIOException;

    .line 147
    .line 148
    invoke-direct {v0}, Ljava/io/InterruptedIOException;-><init>()V

    .line 149
    .line 150
    .line 151
    throw v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 152
    :cond_5
    :goto_2
    :try_start_4
    iget-object v0, v1, Lr41;->b0:Lt41;

    .line 153
    .line 154
    iget-object v0, v0, Lt41;->i:Ls41;

    .line 155
    .line 156
    invoke-virtual {v0}, Ls41;->l()V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 157
    .line 158
    .line 159
    monitor-exit v6

    .line 160
    if-eqz v11, :cond_6

    .line 161
    .line 162
    move-wide/from16 v4, v16

    .line 163
    .line 164
    goto/16 :goto_0

    .line 165
    .line 166
    :cond_6
    cmp-long v0, v8, v12

    .line 167
    .line 168
    if-eqz v0, :cond_7

    .line 169
    .line 170
    invoke-virtual {v1, v8, v9}, Lr41;->d(J)V

    .line 171
    .line 172
    .line 173
    return-wide v8

    .line 174
    :cond_7
    if-nez v7, :cond_8

    .line 175
    .line 176
    return-wide v12

    .line 177
    :cond_8
    throw v7

    .line 178
    :cond_9
    :try_start_5
    new-instance v0, Ljava/io/IOException;

    .line 179
    .line 180
    const-string v2, "stream closed"

    .line 181
    .line 182
    invoke-direct {v0, v2}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 183
    .line 184
    .line 185
    throw v0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 186
    :catchall_0
    move-exception v0

    .line 187
    :try_start_6
    iget-object v1, v1, Lr41;->b0:Lt41;

    .line 188
    .line 189
    iget-object v1, v1, Lt41;->i:Ls41;

    .line 190
    .line 191
    invoke-virtual {v1}, Ls41;->l()V

    .line 192
    .line 193
    .line 194
    throw v0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_1

    .line 195
    :catchall_1
    move-exception v0

    .line 196
    monitor-exit v6

    .line 197
    throw v0

    .line 198
    :cond_a
    move-wide/from16 v16, v4

    .line 199
    .line 200
    const-string v0, "byteCount < 0: "

    .line 201
    .line 202
    invoke-static {v0, v2, v3}, Lo50;->m(Ljava/lang/String;J)Ljava/lang/String;

    .line 203
    .line 204
    .line 205
    move-result-object v0

    .line 206
    invoke-static {v0}, Lkk;->e(Ljava/lang/Object;)V

    .line 207
    .line 208
    .line 209
    return-wide v16
.end method

.method public final timeout()Llx2;
    .locals 0

    .line 1
    iget-object p0, p0, Lr41;->b0:Lt41;

    .line 2
    .line 3
    iget-object p0, p0, Lt41;->i:Ls41;

    .line 4
    .line 5
    return-object p0
.end method
