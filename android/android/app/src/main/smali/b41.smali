.class public final Lb41;
.super Llv2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic e:B

.field public final synthetic f:J

.field public final synthetic g:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Ljava/lang/String;JLtb2;)V
    .locals 1

    const/4 v0, 0x1

    iput-byte v0, p0, Lb41;->e:B

    iput-wide p2, p0, Lb41;->f:J

    iput-object p4, p0, Lb41;->g:Ljava/lang/Object;

    .line 13
    invoke-direct {p0, p1, v0}, Llv2;-><init>(Ljava/lang/String;Z)V

    return-void
.end method

.method public constructor <init>(Ljava/lang/String;Lm41;J)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-byte v0, p0, Lb41;->e:B

    .line 3
    .line 4
    iput-object p2, p0, Lb41;->g:Ljava/lang/Object;

    .line 5
    .line 6
    iput-wide p3, p0, Lb41;->f:J

    .line 7
    .line 8
    const/4 p2, 0x1

    .line 9
    invoke-direct {p0, p1, p2}, Llv2;-><init>(Ljava/lang/String;Z)V

    .line 10
    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final a()J
    .locals 10

    .line 1
    iget-byte v0, p0, Lb41;->e:B

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    const/4 v2, 0x0

    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    iget-object v0, p0, Lb41;->g:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast v0, Ltb2;

    .line 11
    .line 12
    monitor-enter v0

    .line 13
    :try_start_0
    iget-boolean v3, v0, Ltb2;->o:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 14
    .line 15
    if-eqz v3, :cond_0

    .line 16
    .line 17
    monitor-exit v0

    .line 18
    goto :goto_1

    .line 19
    :cond_0
    :try_start_1
    iget-object v3, v0, Ltb2;->e:Lh93;

    .line 20
    .line 21
    if-eqz v3, :cond_3

    .line 22
    .line 23
    iget-boolean v4, v0, Ltb2;->q:Z

    .line 24
    .line 25
    const/4 v5, -0x1

    .line 26
    if-eqz v4, :cond_1

    .line 27
    .line 28
    iget v4, v0, Ltb2;->p:I

    .line 29
    .line 30
    goto :goto_0

    .line 31
    :cond_1
    move v4, v5

    .line 32
    :goto_0
    iget v6, v0, Ltb2;->p:I

    .line 33
    .line 34
    add-int/2addr v6, v1

    .line 35
    iput v6, v0, Ltb2;->p:I

    .line 36
    .line 37
    iput-boolean v1, v0, Ltb2;->q:Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 38
    .line 39
    monitor-exit v0

    .line 40
    if-eq v4, v5, :cond_2

    .line 41
    .line 42
    new-instance v3, Ljava/net/SocketTimeoutException;

    .line 43
    .line 44
    new-instance v5, Ljava/lang/StringBuilder;

    .line 45
    .line 46
    const-string v6, "sent ping but didn\'t receive pong within "

    .line 47
    .line 48
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 49
    .line 50
    .line 51
    iget-wide v6, v0, Ltb2;->t:J

    .line 52
    .line 53
    invoke-virtual {v5, v6, v7}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 54
    .line 55
    .line 56
    const-string v6, "ms (after "

    .line 57
    .line 58
    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 59
    .line 60
    .line 61
    sub-int/2addr v4, v1

    .line 62
    const-string v1, " successful ping/pongs)"

    .line 63
    .line 64
    invoke-static {v5, v4, v1}, Les2;->l(Ljava/lang/StringBuilder;ILjava/lang/String;)Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object v1

    .line 68
    invoke-direct {v3, v1}, Ljava/net/SocketTimeoutException;-><init>(Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    invoke-virtual {v0, v3, v2}, Ltb2;->c(Ljava/lang/Exception;Lqe2;)V

    .line 72
    .line 73
    .line 74
    goto :goto_1

    .line 75
    :cond_2
    :try_start_2
    sget-object v1, Lfm;->Z:Lfm;

    .line 76
    .line 77
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 78
    .line 79
    .line 80
    const/16 v4, 0x9

    .line 81
    .line 82
    invoke-virtual {v3, v1, v4}, Lh93;->d(Lfm;I)V
    :try_end_2
    .catch Ljava/io/IOException; {:try_start_2 .. :try_end_2} :catch_0

    .line 83
    .line 84
    .line 85
    goto :goto_1

    .line 86
    :catch_0
    move-exception v1

    .line 87
    invoke-virtual {v0, v1, v2}, Ltb2;->c(Ljava/lang/Exception;Lqe2;)V

    .line 88
    .line 89
    .line 90
    goto :goto_1

    .line 91
    :cond_3
    monitor-exit v0

    .line 92
    :goto_1
    iget-wide v0, p0, Lb41;->f:J

    .line 93
    .line 94
    return-wide v0

    .line 95
    :catchall_0
    move-exception p0

    .line 96
    monitor-exit v0

    .line 97
    throw p0

    .line 98
    :pswitch_0
    iget-object v0, p0, Lb41;->g:Ljava/lang/Object;

    .line 99
    .line 100
    check-cast v0, Lm41;

    .line 101
    .line 102
    monitor-enter v0

    .line 103
    :try_start_3
    iget-object v3, p0, Lb41;->g:Ljava/lang/Object;

    .line 104
    .line 105
    check-cast v3, Lm41;

    .line 106
    .line 107
    iget-wide v4, v3, Lm41;->i0:J

    .line 108
    .line 109
    iget-wide v6, v3, Lm41;->h0:J

    .line 110
    .line 111
    cmp-long v4, v4, v6

    .line 112
    .line 113
    const/4 v5, 0x0

    .line 114
    if-gez v4, :cond_4

    .line 115
    .line 116
    move v4, v1

    .line 117
    goto :goto_2

    .line 118
    :cond_4
    const-wide/16 v8, 0x1

    .line 119
    .line 120
    add-long/2addr v6, v8

    .line 121
    iput-wide v6, v3, Lm41;->h0:J
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 122
    .line 123
    move v4, v5

    .line 124
    :goto_2
    monitor-exit v0

    .line 125
    const/4 v0, 0x2

    .line 126
    if-eqz v4, :cond_5

    .line 127
    .line 128
    invoke-virtual {v3, v0, v0, v2}, Lm41;->d(IILjava/io/IOException;)V

    .line 129
    .line 130
    .line 131
    const-wide/16 v0, -0x1

    .line 132
    .line 133
    goto :goto_4

    .line 134
    :cond_5
    :try_start_4
    iget-object v2, v3, Lm41;->t0:Lu41;

    .line 135
    .line 136
    invoke-virtual {v2, v1, v5, v5}, Lu41;->p(IIZ)V
    :try_end_4
    .catch Ljava/io/IOException; {:try_start_4 .. :try_end_4} :catch_1

    .line 137
    .line 138
    .line 139
    goto :goto_3

    .line 140
    :catch_1
    move-exception v1

    .line 141
    invoke-virtual {v3, v0, v0, v1}, Lm41;->d(IILjava/io/IOException;)V

    .line 142
    .line 143
    .line 144
    :goto_3
    iget-wide v0, p0, Lb41;->f:J

    .line 145
    .line 146
    :goto_4
    return-wide v0

    .line 147
    :catchall_1
    move-exception p0

    .line 148
    monitor-exit v0

    .line 149
    throw p0

    .line 150
    nop

    .line 151
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
