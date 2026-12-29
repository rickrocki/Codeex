.class public final Lcl;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Luc;


# instance fields
.field public final a:Ljava/util/concurrent/atomic/AtomicBoolean;

.field public final b:Ljava/util/concurrent/atomic/AtomicBoolean;

.field public final c:Ljava/util/concurrent/LinkedBlockingQueue;

.field public final d:Lzj2;

.field public final e:Ljava/lang/Object;

.field public f:Lbl;

.field public final g:Lwc;

.field public final h:I

.field public final i:I

.field public final j:S

.field public final k:Ljava/util/concurrent/atomic/AtomicBoolean;

.field public l:I


# direct methods
.method public constructor <init>(Lwc;Lsd;)V
    .locals 8

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    invoke-direct {v0, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 8
    .line 9
    .line 10
    iput-object v0, p0, Lcl;->a:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 11
    .line 12
    new-instance v0, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 13
    .line 14
    invoke-direct {v0, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 15
    .line 16
    .line 17
    iput-object v0, p0, Lcl;->b:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 18
    .line 19
    new-instance v0, Ljava/util/concurrent/LinkedBlockingQueue;

    .line 20
    .line 21
    invoke-direct {v0}, Ljava/util/concurrent/LinkedBlockingQueue;-><init>()V

    .line 22
    .line 23
    .line 24
    iput-object v0, p0, Lcl;->c:Ljava/util/concurrent/LinkedBlockingQueue;

    .line 25
    .line 26
    sget-object v0, Lgc;->Y:Lgc;

    .line 27
    .line 28
    if-nez v0, :cond_1

    .line 29
    .line 30
    const-class v0, Lgc;

    .line 31
    .line 32
    monitor-enter v0

    .line 33
    :try_start_0
    sget-object v2, Lgc;->Y:Lgc;

    .line 34
    .line 35
    if-nez v2, :cond_0

    .line 36
    .line 37
    new-instance v2, Lgc;

    .line 38
    .line 39
    invoke-direct {v2}, Lgc;-><init>()V

    .line 40
    .line 41
    .line 42
    sput-object v2, Lgc;->Y:Lgc;

    .line 43
    .line 44
    :cond_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 45
    :cond_1
    sget-object v0, Lgc;->Y:Lgc;

    .line 46
    .line 47
    new-instance v2, Lzj2;

    .line 48
    .line 49
    invoke-direct {v2, v0}, Lzj2;-><init>(Ljava/util/concurrent/Executor;)V

    .line 50
    .line 51
    .line 52
    iput-object v2, p0, Lcl;->d:Lzj2;

    .line 53
    .line 54
    new-instance v0, Ljava/lang/Object;

    .line 55
    .line 56
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 57
    .line 58
    .line 59
    iput-object v0, p0, Lcl;->e:Ljava/lang/Object;

    .line 60
    .line 61
    const/4 v0, 0x0

    .line 62
    iput-object v0, p0, Lcl;->f:Lbl;

    .line 63
    .line 64
    new-instance v0, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 65
    .line 66
    invoke-direct {v0, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 67
    .line 68
    .line 69
    iput-object v0, p0, Lcl;->k:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 70
    .line 71
    iput-object p1, p0, Lcl;->g:Lwc;

    .line 72
    .line 73
    invoke-virtual {p2}, Lsd;->a()I

    .line 74
    .line 75
    .line 76
    move-result p1

    .line 77
    iput p1, p0, Lcl;->h:I

    .line 78
    .line 79
    iget p2, p2, Lsd;->b:I

    .line 80
    .line 81
    iput p2, p0, Lcl;->i:I

    .line 82
    .line 83
    int-to-long v2, p1

    .line 84
    const-wide/16 v4, 0x0

    .line 85
    .line 86
    cmp-long v0, v2, v4

    .line 87
    .line 88
    const/4 v2, 0x1

    .line 89
    if-lez v0, :cond_2

    .line 90
    .line 91
    move v0, v2

    .line 92
    goto :goto_0

    .line 93
    :cond_2
    move v0, v1

    .line 94
    :goto_0
    const-string v3, "mBytesPerFrame must be greater than 0."

    .line 95
    .line 96
    invoke-static {v3, v0}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 97
    .line 98
    .line 99
    int-to-long v6, p2

    .line 100
    cmp-long p2, v6, v4

    .line 101
    .line 102
    if-lez p2, :cond_3

    .line 103
    .line 104
    move v1, v2

    .line 105
    :cond_3
    const-string p2, "mSampleRate must be greater than 0."

    .line 106
    .line 107
    invoke-static {p2, v1}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 108
    .line 109
    .line 110
    const/16 p2, 0x1f4

    .line 111
    .line 112
    iput-short p2, p0, Lcl;->j:S

    .line 113
    .line 114
    shl-int/lit8 p1, p1, 0xa

    .line 115
    .line 116
    iput p1, p0, Lcl;->l:I

    .line 117
    .line 118
    return-void

    .line 119
    :goto_1
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 120
    throw p0

    .line 121
    :catchall_0
    move-exception p0

    .line 122
    goto :goto_1
.end method


# virtual methods
.method public final a()V
    .locals 1

    .line 1
    iget-object p0, p0, Lcl;->b:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    xor-int/lit8 p0, p0, 0x1

    .line 8
    .line 9
    const-string v0, "AudioStream has been released."

    .line 10
    .line 11
    invoke-static {v0, p0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public final b()V
    .locals 6

    .line 1
    iget-object v0, p0, Lcl;->k:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-eqz v1, :cond_2

    .line 8
    .line 9
    iget v1, p0, Lcl;->l:I

    .line 10
    .line 11
    invoke-static {v1}, Ljava/nio/ByteBuffer;->allocateDirect(I)Ljava/nio/ByteBuffer;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    iget-object v2, p0, Lcl;->g:Lwc;

    .line 16
    .line 17
    invoke-virtual {v2, v1}, Lwc;->read(Ljava/nio/ByteBuffer;)Lud;

    .line 18
    .line 19
    .line 20
    move-result-object v2

    .line 21
    new-instance v3, Lbl;

    .line 22
    .line 23
    iget v4, p0, Lcl;->h:I

    .line 24
    .line 25
    iget v5, p0, Lcl;->i:I

    .line 26
    .line 27
    invoke-direct {v3, v1, v2, v4, v5}, Lbl;-><init>(Ljava/nio/ByteBuffer;Lud;II)V

    .line 28
    .line 29
    .line 30
    iget-object v1, p0, Lcl;->c:Ljava/util/concurrent/LinkedBlockingQueue;

    .line 31
    .line 32
    invoke-virtual {v1, v3}, Ljava/util/concurrent/LinkedBlockingQueue;->offer(Ljava/lang/Object;)Z

    .line 33
    .line 34
    .line 35
    move-result v2

    .line 36
    const-string v3, "BufferedAudioStream"

    .line 37
    .line 38
    if-nez v2, :cond_0

    .line 39
    .line 40
    const-string v2, "Failed to offer audio data to queue."

    .line 41
    .line 42
    invoke-static {v3, v2}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 43
    .line 44
    .line 45
    :cond_0
    :goto_0
    invoke-virtual {v1}, Ljava/util/concurrent/LinkedBlockingQueue;->size()I

    .line 46
    .line 47
    .line 48
    move-result v2

    .line 49
    iget-short v4, p0, Lcl;->j:S

    .line 50
    .line 51
    if-le v2, v4, :cond_1

    .line 52
    .line 53
    invoke-virtual {v1}, Ljava/util/concurrent/LinkedBlockingQueue;->poll()Ljava/lang/Object;

    .line 54
    .line 55
    .line 56
    const-string v2, "Drop audio data due to full of queue."

    .line 57
    .line 58
    invoke-static {v3, v2}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    goto :goto_0

    .line 62
    :cond_1
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 63
    .line 64
    .line 65
    move-result v0

    .line 66
    if-eqz v0, :cond_2

    .line 67
    .line 68
    new-instance v0, Lal;

    .line 69
    .line 70
    const/4 v1, 0x2

    .line 71
    invoke-direct {v0, p0, v1}, Lal;-><init>(Lcl;B)V

    .line 72
    .line 73
    .line 74
    iget-object p0, p0, Lcl;->d:Lzj2;

    .line 75
    .line 76
    invoke-virtual {p0, v0}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 77
    .line 78
    .line 79
    :cond_2
    return-void
.end method

.method public final c()V
    .locals 4

    .line 1
    invoke-virtual {p0}, Lcl;->a()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcl;->a:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 5
    .line 6
    const/4 v1, 0x1

    .line 7
    invoke-virtual {v0, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->getAndSet(Z)Z

    .line 8
    .line 9
    .line 10
    move-result v2

    .line 11
    if-eqz v2, :cond_0

    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    new-instance v2, Ljava/util/concurrent/FutureTask;

    .line 15
    .line 16
    new-instance v3, Lal;

    .line 17
    .line 18
    invoke-direct {v3, p0, v1}, Lal;-><init>(Lcl;B)V

    .line 19
    .line 20
    .line 21
    const/4 v1, 0x0

    .line 22
    invoke-direct {v2, v3, v1}, Ljava/util/concurrent/FutureTask;-><init>(Ljava/lang/Runnable;Ljava/lang/Object;)V

    .line 23
    .line 24
    .line 25
    iget-object p0, p0, Lcl;->d:Lzj2;

    .line 26
    .line 27
    invoke-virtual {p0, v2}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 28
    .line 29
    .line 30
    :try_start_0
    invoke-virtual {v2}, Ljava/util/concurrent/FutureTask;->get()Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/InterruptedException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/util/concurrent/ExecutionException; {:try_start_0 .. :try_end_0} :catch_0

    .line 31
    .line 32
    .line 33
    return-void

    .line 34
    :catch_0
    move-exception p0

    .line 35
    goto :goto_0

    .line 36
    :catch_1
    move-exception p0

    .line 37
    :goto_0
    const/4 v1, 0x0

    .line 38
    invoke-virtual {v0, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 39
    .line 40
    .line 41
    new-instance v0, Ltc;

    .line 42
    .line 43
    invoke-direct {v0, p0}, Ljava/lang/Exception;-><init>(Ljava/lang/Throwable;)V

    .line 44
    .line 45
    .line 46
    throw v0
.end method

.method public final read(Ljava/nio/ByteBuffer;)Lud;
    .locals 11

    .line 1
    invoke-virtual {p0}, Lcl;->a()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcl;->a:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 5
    .line 6
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    const-string v1, "AudioStream has not been started."

    .line 11
    .line 12
    invoke-static {v1, v0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {p1}, Ljava/nio/Buffer;->remaining()I

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    iget-object v1, p0, Lcl;->d:Lzj2;

    .line 20
    .line 21
    new-instance v2, Lk6;

    .line 22
    .line 23
    const/4 v3, 0x1

    .line 24
    invoke-direct {v2, p0, v0, v3}, Lk6;-><init>(Ljava/lang/Object;IB)V

    .line 25
    .line 26
    .line 27
    invoke-virtual {v1, v2}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 28
    .line 29
    .line 30
    iget-object v0, p0, Lcl;->e:Ljava/lang/Object;

    .line 31
    .line 32
    monitor-enter v0

    .line 33
    :try_start_0
    iget-object v1, p0, Lcl;->f:Lbl;

    .line 34
    .line 35
    const/4 v2, 0x0

    .line 36
    iput-object v2, p0, Lcl;->f:Lbl;

    .line 37
    .line 38
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 39
    const-wide/16 v2, 0x0

    .line 40
    .line 41
    const/4 v0, 0x0

    .line 42
    if-nez v1, :cond_1

    .line 43
    .line 44
    :cond_0
    iget-object v4, p0, Lcl;->a:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 45
    .line 46
    invoke-virtual {v4}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 47
    .line 48
    .line 49
    move-result v4

    .line 50
    if-eqz v4, :cond_1

    .line 51
    .line 52
    iget-object v4, p0, Lcl;->b:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 53
    .line 54
    invoke-virtual {v4}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 55
    .line 56
    .line 57
    move-result v4

    .line 58
    if-nez v4, :cond_1

    .line 59
    .line 60
    :try_start_1
    iget-object v1, p0, Lcl;->c:Ljava/util/concurrent/LinkedBlockingQueue;

    .line 61
    .line 62
    sget-object v4, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 63
    .line 64
    const-wide/16 v5, 0x64

    .line 65
    .line 66
    invoke-virtual {v1, v5, v6, v4}, Ljava/util/concurrent/LinkedBlockingQueue;->poll(JLjava/util/concurrent/TimeUnit;)Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    move-result-object v1

    .line 70
    check-cast v1, Lbl;
    :try_end_1
    .catch Ljava/lang/InterruptedException; {:try_start_1 .. :try_end_1} :catch_0

    .line 71
    .line 72
    if-eqz v1, :cond_0

    .line 73
    .line 74
    goto :goto_0

    .line 75
    :catch_0
    move-exception p0

    .line 76
    const-string p1, "BufferedAudioStream"

    .line 77
    .line 78
    const-string v1, "Interruption while waiting for audio data"

    .line 79
    .line 80
    invoke-static {p1, v1, p0}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 81
    .line 82
    .line 83
    new-instance p0, Lud;

    .line 84
    .line 85
    invoke-direct {p0, v0, v2, v3}, Lud;-><init>(IJ)V

    .line 86
    .line 87
    .line 88
    return-object p0

    .line 89
    :cond_1
    :goto_0
    if-nez v1, :cond_2

    .line 90
    .line 91
    new-instance p0, Lud;

    .line 92
    .line 93
    invoke-direct {p0, v0, v2, v3}, Lud;-><init>(IJ)V

    .line 94
    .line 95
    .line 96
    return-object p0

    .line 97
    :cond_2
    iget-wide v2, v1, Lbl;->d:J

    .line 98
    .line 99
    iget-object v0, v1, Lbl;->c:Ljava/nio/ByteBuffer;

    .line 100
    .line 101
    invoke-virtual {v0}, Ljava/nio/Buffer;->position()I

    .line 102
    .line 103
    .line 104
    move-result v4

    .line 105
    invoke-virtual {p1}, Ljava/nio/Buffer;->position()I

    .line 106
    .line 107
    .line 108
    move-result v5

    .line 109
    invoke-virtual {v0}, Ljava/nio/Buffer;->remaining()I

    .line 110
    .line 111
    .line 112
    move-result v6

    .line 113
    invoke-virtual {p1}, Ljava/nio/Buffer;->remaining()I

    .line 114
    .line 115
    .line 116
    move-result v7

    .line 117
    if-le v6, v7, :cond_3

    .line 118
    .line 119
    invoke-virtual {p1}, Ljava/nio/Buffer;->remaining()I

    .line 120
    .line 121
    .line 122
    move-result v6

    .line 123
    int-to-long v7, v6

    .line 124
    iget v9, v1, Lbl;->a:I

    .line 125
    .line 126
    invoke-static {v9, v7, v8}, Lhv3;->b(IJ)J

    .line 127
    .line 128
    .line 129
    move-result-wide v7

    .line 130
    iget v9, v1, Lbl;->b:I

    .line 131
    .line 132
    invoke-static {v9, v7, v8}, Lhv3;->a(IJ)J

    .line 133
    .line 134
    .line 135
    move-result-wide v7

    .line 136
    iget-wide v9, v1, Lbl;->d:J

    .line 137
    .line 138
    add-long/2addr v9, v7

    .line 139
    iput-wide v9, v1, Lbl;->d:J

    .line 140
    .line 141
    invoke-virtual {v0}, Ljava/nio/ByteBuffer;->duplicate()Ljava/nio/ByteBuffer;

    .line 142
    .line 143
    .line 144
    move-result-object v7

    .line 145
    invoke-virtual {v7, v4}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    .line 146
    .line 147
    .line 148
    move-result-object v8

    .line 149
    add-int v9, v4, v6

    .line 150
    .line 151
    invoke-virtual {v8, v9}, Ljava/nio/Buffer;->limit(I)Ljava/nio/Buffer;

    .line 152
    .line 153
    .line 154
    invoke-virtual {p1, v7}, Ljava/nio/ByteBuffer;->put(Ljava/nio/ByteBuffer;)Ljava/nio/ByteBuffer;

    .line 155
    .line 156
    .line 157
    move-result-object p1

    .line 158
    add-int v7, v5, v6

    .line 159
    .line 160
    invoke-virtual {p1, v7}, Ljava/nio/ByteBuffer;->limit(I)Ljava/nio/Buffer;

    .line 161
    .line 162
    .line 163
    move-result-object p1

    .line 164
    invoke-virtual {p1, v5}, Ljava/nio/Buffer;->position(I)Ljava/nio/Buffer;

    .line 165
    .line 166
    .line 167
    goto :goto_1

    .line 168
    :cond_3
    invoke-virtual {v0}, Ljava/nio/Buffer;->remaining()I

    .line 169
    .line 170
    .line 171
    move-result v6

    .line 172
    invoke-virtual {p1, v0}, Ljava/nio/ByteBuffer;->put(Ljava/nio/ByteBuffer;)Ljava/nio/ByteBuffer;

    .line 173
    .line 174
    .line 175
    move-result-object p1

    .line 176
    add-int v7, v5, v6

    .line 177
    .line 178
    invoke-virtual {p1, v7}, Ljava/nio/ByteBuffer;->limit(I)Ljava/nio/Buffer;

    .line 179
    .line 180
    .line 181
    move-result-object p1

    .line 182
    invoke-virtual {p1, v5}, Ljava/nio/Buffer;->position(I)Ljava/nio/Buffer;

    .line 183
    .line 184
    .line 185
    :goto_1
    add-int/2addr v4, v6

    .line 186
    invoke-virtual {v0, v4}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    .line 187
    .line 188
    .line 189
    new-instance p1, Lud;

    .line 190
    .line 191
    invoke-direct {p1, v6, v2, v3}, Lud;-><init>(IJ)V

    .line 192
    .line 193
    .line 194
    iget-object v0, v1, Lbl;->c:Ljava/nio/ByteBuffer;

    .line 195
    .line 196
    invoke-virtual {v0}, Ljava/nio/Buffer;->remaining()I

    .line 197
    .line 198
    .line 199
    move-result v0

    .line 200
    if-lez v0, :cond_4

    .line 201
    .line 202
    iget-object v0, p0, Lcl;->e:Ljava/lang/Object;

    .line 203
    .line 204
    monitor-enter v0

    .line 205
    :try_start_2
    iput-object v1, p0, Lcl;->f:Lbl;

    .line 206
    .line 207
    monitor-exit v0

    .line 208
    return-object p1

    .line 209
    :goto_2
    monitor-exit v0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 210
    throw p0

    .line 211
    :catchall_0
    move-exception p0

    .line 212
    goto :goto_2

    .line 213
    :cond_4
    return-object p1

    .line 214
    :goto_3
    :try_start_3
    monitor-exit v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 215
    throw p0

    .line 216
    :catchall_1
    move-exception p0

    .line 217
    goto :goto_3
.end method
