.class public abstract Lso1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static volatile a:Ly21;

.field public static final b:Lou0;

.field public static final c:Lou0;


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lou0;

    .line 2
    .line 3
    const-string v1, "UNDEFINED"

    .line 4
    .line 5
    const/4 v2, 0x4

    .line 6
    invoke-direct {v0, v1, v2}, Lou0;-><init>(Ljava/lang/String;B)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Lso1;->b:Lou0;

    .line 10
    .line 11
    new-instance v0, Lou0;

    .line 12
    .line 13
    const-string v1, "REUSABLE_CLAIMED"

    .line 14
    .line 15
    invoke-direct {v0, v1, v2}, Lou0;-><init>(Ljava/lang/String;B)V

    .line 16
    .line 17
    .line 18
    sput-object v0, Lso1;->c:Lou0;

    .line 19
    .line 20
    return-void
.end method

.method public static a()Ljava/util/concurrent/ScheduledExecutorService;
    .locals 4

    .line 1
    sget-object v0, Lso1;->a:Ly21;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    sget-object v0, Lso1;->a:Ly21;

    .line 6
    .line 7
    return-object v0

    .line 8
    :cond_0
    const-class v0, Lso1;

    .line 9
    .line 10
    monitor-enter v0

    .line 11
    :try_start_0
    sget-object v1, Lso1;->a:Ly21;

    .line 12
    .line 13
    if-nez v1, :cond_1

    .line 14
    .line 15
    new-instance v1, Ly21;

    .line 16
    .line 17
    new-instance v2, Landroid/os/Handler;

    .line 18
    .line 19
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 20
    .line 21
    .line 22
    move-result-object v3

    .line 23
    invoke-direct {v2, v3}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 24
    .line 25
    .line 26
    invoke-direct {v1, v2}, Ly21;-><init>(Landroid/os/Handler;)V

    .line 27
    .line 28
    .line 29
    sput-object v1, Lso1;->a:Ly21;

    .line 30
    .line 31
    :cond_1
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 32
    sget-object v0, Lso1;->a:Ly21;

    .line 33
    .line 34
    return-object v0

    .line 35
    :goto_0
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 36
    throw v1

    .line 37
    :catchall_0
    move-exception v1

    .line 38
    goto :goto_0
.end method

.method public static final b(Lad1;)Lcom/margelo/nitro/camera/NativeBuffer;
    .locals 6

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 5
    .line 6
    const/16 v1, 0x1c

    .line 7
    .line 8
    const/4 v2, 0x0

    .line 9
    if-lt v0, v1, :cond_1

    .line 10
    .line 11
    iget-object p0, p0, Lov0;->X:Lcd1;

    .line 12
    .line 13
    invoke-interface {p0}, Lcd1;->J0()Landroid/hardware/HardwareBuffer;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    if-eqz p0, :cond_0

    .line 18
    .line 19
    :try_start_0
    invoke-static {p0}, Lk90;->h(Ljava/lang/Object;)Landroid/hardware/HardwareBuffer;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    invoke-static {v0}, Lcom/margelo/nitro/camera/utils/NativeBufferHelper;->getHardwareBufferPointer(Ljava/lang/Object;)J

    .line 24
    .line 25
    .line 26
    move-result-wide v0

    .line 27
    new-instance v3, Lmc2;

    .line 28
    .line 29
    invoke-direct {v3}, Ljava/lang/Object;-><init>()V

    .line 30
    .line 31
    .line 32
    new-instance v4, Ldd1;

    .line 33
    .line 34
    const/4 v5, 0x0

    .line 35
    invoke-direct {v4, v3, v0, v1, v5}, Ldd1;-><init>(Ljava/lang/Object;JB)V

    .line 36
    .line 37
    .line 38
    new-instance v3, Lcom/margelo/nitro/camera/NativeBuffer;

    .line 39
    .line 40
    invoke-direct {v3, v0, v1, v4, v2}, Lcom/margelo/nitro/camera/NativeBuffer;-><init>(JLsy0;Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 41
    .line 42
    .line 43
    invoke-static {p0, v2}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 44
    .line 45
    .line 46
    return-object v3

    .line 47
    :catchall_0
    move-exception v0

    .line 48
    :try_start_1
    throw v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 49
    :catchall_1
    move-exception v1

    .line 50
    invoke-static {p0, v0}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 51
    .line 52
    .line 53
    throw v1

    .line 54
    :cond_0
    const-string p0, "Frame does not have a HardwareBuffer!"

    .line 55
    .line 56
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 57
    .line 58
    .line 59
    return-object v2

    .line 60
    :cond_1
    const-string p0, "NativeBuffers are only available on API 28 or higher!"

    .line 61
    .line 62
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 63
    .line 64
    .line 65
    return-object v2
.end method

.method public static final c(Lq60;Ljava/lang/Object;)V
    .locals 9

    .line 1
    instance-of v0, p0, Lcg0;

    .line 2
    .line 3
    if-eqz v0, :cond_a

    .line 4
    .line 5
    check-cast p0, Lcg0;

    .line 6
    .line 7
    iget-object v0, p0, Lcg0;->Z:Li70;

    .line 8
    .line 9
    iget-object v1, p0, Lcg0;->a0:Ls60;

    .line 10
    .line 11
    invoke-static {p1}, Lze2;->a(Ljava/lang/Object;)Ljava/lang/Throwable;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    if-nez v2, :cond_0

    .line 16
    .line 17
    move-object v3, p1

    .line 18
    goto :goto_0

    .line 19
    :cond_0
    new-instance v3, Ls30;

    .line 20
    .line 21
    const/4 v4, 0x0

    .line 22
    invoke-direct {v3, v4, v2}, Ls30;-><init>(ZLjava/lang/Throwable;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    invoke-interface {v1}, Lq60;->getContext()Lg70;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    invoke-static {v0, v2}, Lso1;->e(Li70;Lg70;)Z

    .line 30
    .line 31
    .line 32
    move-result v2

    .line 33
    const/4 v4, 0x1

    .line 34
    if-eqz v2, :cond_1

    .line 35
    .line 36
    iput-object v3, p0, Lcg0;->b0:Ljava/lang/Object;

    .line 37
    .line 38
    iput v4, p0, Leg0;->Y:I

    .line 39
    .line 40
    invoke-interface {v1}, Lq60;->getContext()Lg70;

    .line 41
    .line 42
    .line 43
    move-result-object p1

    .line 44
    invoke-static {v0, p1, p0}, Lso1;->d(Li70;Lg70;Ljava/lang/Runnable;)V

    .line 45
    .line 46
    .line 47
    return-void

    .line 48
    :cond_1
    invoke-static {}, Lxw2;->a()Lxn0;

    .line 49
    .line 50
    .line 51
    move-result-object v0

    .line 52
    iget-wide v5, v0, Lxn0;->Y:J

    .line 53
    .line 54
    const-wide v7, 0x100000000L

    .line 55
    .line 56
    .line 57
    .line 58
    .line 59
    cmp-long v2, v5, v7

    .line 60
    .line 61
    if-ltz v2, :cond_3

    .line 62
    .line 63
    iput-object v3, p0, Lcg0;->b0:Ljava/lang/Object;

    .line 64
    .line 65
    iput v4, p0, Leg0;->Y:I

    .line 66
    .line 67
    iget-object p1, v0, Lxn0;->a0:Lpa;

    .line 68
    .line 69
    if-nez p1, :cond_2

    .line 70
    .line 71
    new-instance p1, Lpa;

    .line 72
    .line 73
    invoke-direct {p1}, Lpa;-><init>()V

    .line 74
    .line 75
    .line 76
    iput-object p1, v0, Lxn0;->a0:Lpa;

    .line 77
    .line 78
    :cond_2
    invoke-virtual {p1, p0}, Lpa;->addLast(Ljava/lang/Object;)V

    .line 79
    .line 80
    .line 81
    goto :goto_4

    .line 82
    :cond_3
    invoke-virtual {v0, v4}, Lxn0;->f0(Z)V

    .line 83
    .line 84
    .line 85
    :try_start_0
    invoke-interface {v1}, Lq60;->getContext()Lg70;

    .line 86
    .line 87
    .line 88
    move-result-object v2

    .line 89
    sget-object v3, La24;->Z:La24;

    .line 90
    .line 91
    invoke-interface {v2, v3}, Lg70;->J(Lf70;)Le70;

    .line 92
    .line 93
    .line 94
    move-result-object v2

    .line 95
    check-cast v2, Lzg1;

    .line 96
    .line 97
    if-eqz v2, :cond_4

    .line 98
    .line 99
    invoke-interface {v2}, Lzg1;->d()Z

    .line 100
    .line 101
    .line 102
    move-result v3

    .line 103
    if-nez v3, :cond_4

    .line 104
    .line 105
    invoke-interface {v2}, Lzg1;->s()Ljava/util/concurrent/CancellationException;

    .line 106
    .line 107
    .line 108
    move-result-object p1

    .line 109
    invoke-static {p1}, Lpw3;->b(Ljava/lang/Throwable;)Lye2;

    .line 110
    .line 111
    .line 112
    move-result-object p1

    .line 113
    invoke-virtual {p0, p1}, Lcg0;->resumeWith(Ljava/lang/Object;)V

    .line 114
    .line 115
    .line 116
    goto :goto_2

    .line 117
    :cond_4
    iget-object v2, p0, Lcg0;->c0:Ljava/lang/Object;

    .line 118
    .line 119
    invoke-interface {v1}, Lq60;->getContext()Lg70;

    .line 120
    .line 121
    .line 122
    move-result-object v3

    .line 123
    invoke-static {v3, v2}, Lcj3;->f(Lg70;Ljava/lang/Object;)Ljava/lang/Object;

    .line 124
    .line 125
    .line 126
    move-result-object v2

    .line 127
    sget-object v5, Lcj3;->a:Lou0;

    .line 128
    .line 129
    if-eq v2, v5, :cond_5

    .line 130
    .line 131
    invoke-static {v1, v3, v2}, Lvy3;->c(Lq60;Lg70;Ljava/lang/Object;)Lj13;

    .line 132
    .line 133
    .line 134
    move-result-object v5
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 135
    goto :goto_1

    .line 136
    :cond_5
    const/4 v5, 0x0

    .line 137
    :goto_1
    :try_start_1
    invoke-interface {v1, p1}, Lq60;->resumeWith(Ljava/lang/Object;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 138
    .line 139
    .line 140
    if-eqz v5, :cond_6

    .line 141
    .line 142
    :try_start_2
    invoke-virtual {v5}, Lj13;->k0()Z

    .line 143
    .line 144
    .line 145
    move-result p1

    .line 146
    if-eqz p1, :cond_7

    .line 147
    .line 148
    :cond_6
    invoke-static {v3, v2}, Lcj3;->c(Lg70;Ljava/lang/Object;)V

    .line 149
    .line 150
    .line 151
    :cond_7
    :goto_2
    invoke-virtual {v0}, Lxn0;->k0()Z

    .line 152
    .line 153
    .line 154
    move-result p1

    .line 155
    if-nez p1, :cond_7

    .line 156
    .line 157
    goto :goto_3

    .line 158
    :catchall_0
    move-exception p1

    .line 159
    if-eqz v5, :cond_8

    .line 160
    .line 161
    invoke-virtual {v5}, Lj13;->k0()Z

    .line 162
    .line 163
    .line 164
    move-result v1

    .line 165
    if-eqz v1, :cond_9

    .line 166
    .line 167
    :cond_8
    invoke-static {v3, v2}, Lcj3;->c(Lg70;Ljava/lang/Object;)V

    .line 168
    .line 169
    .line 170
    :cond_9
    throw p1
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 171
    :catchall_1
    move-exception p1

    .line 172
    :try_start_3
    invoke-virtual {p0, p1}, Leg0;->h(Ljava/lang/Throwable;)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 173
    .line 174
    .line 175
    :goto_3
    invoke-virtual {v0, v4}, Lxn0;->U(Z)V

    .line 176
    .line 177
    .line 178
    :goto_4
    return-void

    .line 179
    :catchall_2
    move-exception p0

    .line 180
    invoke-virtual {v0, v4}, Lxn0;->U(Z)V

    .line 181
    .line 182
    .line 183
    throw p0

    .line 184
    :cond_a
    invoke-interface {p0, p1}, Lq60;->resumeWith(Ljava/lang/Object;)V

    .line 185
    .line 186
    .line 187
    return-void
.end method

.method public static final d(Li70;Lg70;Ljava/lang/Runnable;)V
    .locals 1

    .line 1
    :try_start_0
    invoke-virtual {p0, p1, p2}, Li70;->N(Lg70;Ljava/lang/Runnable;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 2
    .line 3
    .line 4
    return-void

    .line 5
    :catchall_0
    move-exception p2

    .line 6
    new-instance v0, Lbg0;

    .line 7
    .line 8
    invoke-direct {v0, p2, p0, p1}, Lbg0;-><init>(Ljava/lang/Throwable;Li70;Lg70;)V

    .line 9
    .line 10
    .line 11
    throw v0
.end method

.method public static final e(Li70;Lg70;)Z
    .locals 2

    .line 1
    :try_start_0
    invoke-virtual {p0, p1}, Li70;->R(Lg70;)Z

    .line 2
    .line 3
    .line 4
    move-result p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 5
    return p0

    .line 6
    :catchall_0
    move-exception v0

    .line 7
    new-instance v1, Lbg0;

    .line 8
    .line 9
    invoke-direct {v1, v0, p0, p1}, Lbg0;-><init>(Ljava/lang/Throwable;Li70;Lg70;)V

    .line 10
    .line 11
    .line 12
    throw v1
.end method
