.class public final Lq41;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcn2;


# instance fields
.field public final W:Luk;

.field public X:Z

.field public final Y:Z

.field public final synthetic Z:Lt41;


# direct methods
.method public constructor <init>(Lt41;Z)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lq41;->Z:Lt41;

    .line 5
    .line 6
    iput-boolean p2, p0, Lq41;->Y:Z

    .line 7
    .line 8
    new-instance p1, Luk;

    .line 9
    .line 10
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lq41;->W:Luk;

    .line 14
    .line 15
    return-void
.end method


# virtual methods
.method public final close()V
    .locals 13

    .line 1
    iget-object v1, p0, Lq41;->Z:Lt41;

    .line 2
    .line 3
    sget-object v0, Lh43;->a:[B

    .line 4
    .line 5
    monitor-enter v1

    .line 6
    :try_start_0
    iget-boolean v0, p0, Lq41;->X:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 7
    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    monitor-exit v1

    .line 11
    return-void

    .line 12
    :cond_0
    :try_start_1
    iget-object v0, p0, Lq41;->Z:Lt41;

    .line 13
    .line 14
    invoke-virtual {v0}, Lt41;->f()I

    .line 15
    .line 16
    .line 17
    move-result v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 18
    const/4 v2, 0x1

    .line 19
    if-nez v0, :cond_1

    .line 20
    .line 21
    move v0, v2

    .line 22
    goto :goto_0

    .line 23
    :cond_1
    const/4 v0, 0x0

    .line 24
    :goto_0
    monitor-exit v1

    .line 25
    iget-object v1, p0, Lq41;->Z:Lt41;

    .line 26
    .line 27
    iget-object v3, v1, Lt41;->h:Lq41;

    .line 28
    .line 29
    iget-boolean v3, v3, Lq41;->Y:Z

    .line 30
    .line 31
    if-nez v3, :cond_3

    .line 32
    .line 33
    iget-object v3, p0, Lq41;->W:Luk;

    .line 34
    .line 35
    iget-wide v3, v3, Luk;->X:J

    .line 36
    .line 37
    const-wide/16 v5, 0x0

    .line 38
    .line 39
    cmp-long v3, v3, v5

    .line 40
    .line 41
    if-lez v3, :cond_2

    .line 42
    .line 43
    :goto_1
    iget-object v0, p0, Lq41;->W:Luk;

    .line 44
    .line 45
    iget-wide v0, v0, Luk;->X:J

    .line 46
    .line 47
    cmp-long v0, v0, v5

    .line 48
    .line 49
    if-lez v0, :cond_3

    .line 50
    .line 51
    invoke-virtual {p0, v2}, Lq41;->d(Z)V

    .line 52
    .line 53
    .line 54
    goto :goto_1

    .line 55
    :cond_2
    if-eqz v0, :cond_3

    .line 56
    .line 57
    iget-object v7, v1, Lt41;->n:Lm41;

    .line 58
    .line 59
    iget v8, v1, Lt41;->m:I

    .line 60
    .line 61
    const/4 v10, 0x0

    .line 62
    const-wide/16 v11, 0x0

    .line 63
    .line 64
    const/4 v9, 0x1

    .line 65
    invoke-virtual/range {v7 .. v12}, Lm41;->p(IZLuk;J)V

    .line 66
    .line 67
    .line 68
    :cond_3
    iget-object v1, p0, Lq41;->Z:Lt41;

    .line 69
    .line 70
    monitor-enter v1

    .line 71
    :try_start_2
    iput-boolean v2, p0, Lq41;->X:Z
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 72
    .line 73
    monitor-exit v1

    .line 74
    iget-object v0, p0, Lq41;->Z:Lt41;

    .line 75
    .line 76
    iget-object v0, v0, Lt41;->n:Lm41;

    .line 77
    .line 78
    invoke-virtual {v0}, Lm41;->flush()V

    .line 79
    .line 80
    .line 81
    iget-object p0, p0, Lq41;->Z:Lt41;

    .line 82
    .line 83
    invoke-virtual {p0}, Lt41;->a()V

    .line 84
    .line 85
    .line 86
    return-void

    .line 87
    :catchall_0
    move-exception v0

    .line 88
    move-object p0, v0

    .line 89
    monitor-exit v1

    .line 90
    throw p0

    .line 91
    :catchall_1
    move-exception v0

    .line 92
    move-object p0, v0

    .line 93
    monitor-exit v1

    .line 94
    throw p0
.end method

.method public final d(Z)V
    .locals 12

    .line 1
    iget-object v1, p0, Lq41;->Z:Lt41;

    .line 2
    .line 3
    monitor-enter v1

    .line 4
    :try_start_0
    iget-object v0, p0, Lq41;->Z:Lt41;

    .line 5
    .line 6
    iget-object v0, v0, Lt41;->j:Ls41;

    .line 7
    .line 8
    invoke-virtual {v0}, Lub;->i()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 9
    .line 10
    .line 11
    :goto_0
    :try_start_1
    iget-object v0, p0, Lq41;->Z:Lt41;

    .line 12
    .line 13
    iget-wide v2, v0, Lt41;->c:J

    .line 14
    .line 15
    iget-wide v4, v0, Lt41;->d:J

    .line 16
    .line 17
    cmp-long v2, v2, v4

    .line 18
    .line 19
    if-ltz v2, :cond_0

    .line 20
    .line 21
    iget-boolean v2, p0, Lq41;->Y:Z

    .line 22
    .line 23
    if-nez v2, :cond_0

    .line 24
    .line 25
    iget-boolean v2, p0, Lq41;->X:Z

    .line 26
    .line 27
    if-nez v2, :cond_0

    .line 28
    .line 29
    invoke-virtual {v0}, Lt41;->f()I

    .line 30
    .line 31
    .line 32
    move-result v0

    .line 33
    if-nez v0, :cond_0

    .line 34
    .line 35
    iget-object v0, p0, Lq41;->Z:Lt41;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 36
    .line 37
    :try_start_2
    invoke-virtual {v0}, Ljava/lang/Object;->wait()V
    :try_end_2
    .catch Ljava/lang/InterruptedException; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 38
    .line 39
    .line 40
    goto :goto_0

    .line 41
    :catch_0
    :try_start_3
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 42
    .line 43
    .line 44
    move-result-object p1

    .line 45
    invoke-virtual {p1}, Ljava/lang/Thread;->interrupt()V

    .line 46
    .line 47
    .line 48
    new-instance p1, Ljava/io/InterruptedIOException;

    .line 49
    .line 50
    invoke-direct {p1}, Ljava/io/InterruptedIOException;-><init>()V

    .line 51
    .line 52
    .line 53
    throw p1
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 54
    :cond_0
    :try_start_4
    iget-object v0, p0, Lq41;->Z:Lt41;

    .line 55
    .line 56
    iget-object v0, v0, Lt41;->j:Ls41;

    .line 57
    .line 58
    invoke-virtual {v0}, Ls41;->l()V

    .line 59
    .line 60
    .line 61
    iget-object v0, p0, Lq41;->Z:Lt41;

    .line 62
    .line 63
    invoke-virtual {v0}, Lt41;->b()V

    .line 64
    .line 65
    .line 66
    iget-object v0, p0, Lq41;->Z:Lt41;

    .line 67
    .line 68
    iget-wide v2, v0, Lt41;->d:J

    .line 69
    .line 70
    iget-wide v4, v0, Lt41;->c:J

    .line 71
    .line 72
    sub-long/2addr v2, v4

    .line 73
    iget-object v0, p0, Lq41;->W:Luk;

    .line 74
    .line 75
    iget-wide v4, v0, Luk;->X:J

    .line 76
    .line 77
    invoke-static {v2, v3, v4, v5}, Ljava/lang/Math;->min(JJ)J

    .line 78
    .line 79
    .line 80
    move-result-wide v10

    .line 81
    iget-object v0, p0, Lq41;->Z:Lt41;

    .line 82
    .line 83
    iget-wide v2, v0, Lt41;->c:J

    .line 84
    .line 85
    add-long/2addr v2, v10

    .line 86
    iput-wide v2, v0, Lt41;->c:J

    .line 87
    .line 88
    if-eqz p1, :cond_1

    .line 89
    .line 90
    iget-object p1, p0, Lq41;->W:Luk;

    .line 91
    .line 92
    iget-wide v2, p1, Luk;->X:J

    .line 93
    .line 94
    cmp-long p1, v10, v2

    .line 95
    .line 96
    if-nez p1, :cond_1

    .line 97
    .line 98
    invoke-virtual {v0}, Lt41;->f()I

    .line 99
    .line 100
    .line 101
    move-result p1
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 102
    if-nez p1, :cond_1

    .line 103
    .line 104
    const/4 p1, 0x1

    .line 105
    :goto_1
    move v8, p1

    .line 106
    goto :goto_2

    .line 107
    :cond_1
    const/4 p1, 0x0

    .line 108
    goto :goto_1

    .line 109
    :goto_2
    monitor-exit v1

    .line 110
    iget-object p1, p0, Lq41;->Z:Lt41;

    .line 111
    .line 112
    iget-object p1, p1, Lt41;->j:Ls41;

    .line 113
    .line 114
    invoke-virtual {p1}, Lub;->i()V

    .line 115
    .line 116
    .line 117
    :try_start_5
    iget-object p1, p0, Lq41;->Z:Lt41;

    .line 118
    .line 119
    iget-object v6, p1, Lt41;->n:Lm41;

    .line 120
    .line 121
    iget v7, p1, Lt41;->m:I

    .line 122
    .line 123
    iget-object v9, p0, Lq41;->W:Luk;

    .line 124
    .line 125
    invoke-virtual/range {v6 .. v11}, Lm41;->p(IZLuk;J)V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 126
    .line 127
    .line 128
    iget-object p0, p0, Lq41;->Z:Lt41;

    .line 129
    .line 130
    iget-object p0, p0, Lt41;->j:Ls41;

    .line 131
    .line 132
    invoke-virtual {p0}, Ls41;->l()V

    .line 133
    .line 134
    .line 135
    return-void

    .line 136
    :catchall_0
    move-exception v0

    .line 137
    move-object p1, v0

    .line 138
    iget-object p0, p0, Lq41;->Z:Lt41;

    .line 139
    .line 140
    iget-object p0, p0, Lt41;->j:Ls41;

    .line 141
    .line 142
    invoke-virtual {p0}, Ls41;->l()V

    .line 143
    .line 144
    .line 145
    throw p1

    .line 146
    :catchall_1
    move-exception v0

    .line 147
    move-object p1, v0

    .line 148
    :try_start_6
    iget-object p0, p0, Lq41;->Z:Lt41;

    .line 149
    .line 150
    iget-object p0, p0, Lt41;->j:Ls41;

    .line 151
    .line 152
    invoke-virtual {p0}, Ls41;->l()V

    .line 153
    .line 154
    .line 155
    throw p1
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_2

    .line 156
    :catchall_2
    move-exception v0

    .line 157
    move-object p0, v0

    .line 158
    monitor-exit v1

    .line 159
    throw p0
.end method

.method public final flush()V
    .locals 4

    .line 1
    iget-object v0, p0, Lq41;->Z:Lt41;

    .line 2
    .line 3
    sget-object v1, Lh43;->a:[B

    .line 4
    .line 5
    monitor-enter v0

    .line 6
    :try_start_0
    iget-object v1, p0, Lq41;->Z:Lt41;

    .line 7
    .line 8
    invoke-virtual {v1}, Lt41;->b()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 9
    .line 10
    .line 11
    monitor-exit v0

    .line 12
    :goto_0
    iget-object v0, p0, Lq41;->W:Luk;

    .line 13
    .line 14
    iget-wide v0, v0, Luk;->X:J

    .line 15
    .line 16
    const-wide/16 v2, 0x0

    .line 17
    .line 18
    cmp-long v0, v0, v2

    .line 19
    .line 20
    if-lez v0, :cond_0

    .line 21
    .line 22
    const/4 v0, 0x0

    .line 23
    invoke-virtual {p0, v0}, Lq41;->d(Z)V

    .line 24
    .line 25
    .line 26
    iget-object v0, p0, Lq41;->Z:Lt41;

    .line 27
    .line 28
    iget-object v0, v0, Lt41;->n:Lm41;

    .line 29
    .line 30
    invoke-virtual {v0}, Lm41;->flush()V

    .line 31
    .line 32
    .line 33
    goto :goto_0

    .line 34
    :cond_0
    return-void

    .line 35
    :catchall_0
    move-exception p0

    .line 36
    monitor-exit v0

    .line 37
    throw p0
.end method

.method public final timeout()Llx2;
    .locals 0

    .line 1
    iget-object p0, p0, Lq41;->Z:Lt41;

    .line 2
    .line 3
    iget-object p0, p0, Lt41;->j:Ls41;

    .line 4
    .line 5
    return-object p0
.end method

.method public final write(Luk;J)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lh43;->a:[B

    .line 5
    .line 6
    iget-object v0, p0, Lq41;->W:Luk;

    .line 7
    .line 8
    invoke-virtual {v0, p1, p2, p3}, Luk;->write(Luk;J)V

    .line 9
    .line 10
    .line 11
    :goto_0
    iget-wide p1, v0, Luk;->X:J

    .line 12
    .line 13
    const-wide/16 v1, 0x4000

    .line 14
    .line 15
    cmp-long p1, p1, v1

    .line 16
    .line 17
    if-ltz p1, :cond_0

    .line 18
    .line 19
    const/4 p1, 0x0

    .line 20
    invoke-virtual {p0, p1}, Lq41;->d(Z)V

    .line 21
    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    return-void
.end method
