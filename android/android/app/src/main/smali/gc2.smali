.class public final Lgc2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/AutoCloseable;


# instance fields
.field public final W:Ljava/util/concurrent/atomic/AtomicBoolean;

.field public final X:Ldc2;

.field public final Y:J

.field public final Z:Lir0;

.field public final a0:Lnu0;


# direct methods
.method public constructor <init>(Ldc2;JLir0;Z)V
    .locals 5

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
    iput-object v0, p0, Lgc2;->W:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 11
    .line 12
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 13
    .line 14
    const/16 v2, 0x1e

    .line 15
    .line 16
    const/16 v3, 0x8

    .line 17
    .line 18
    if-lt v1, v2, :cond_0

    .line 19
    .line 20
    new-instance v1, Lnu0;

    .line 21
    .line 22
    new-instance v2, Lr10;

    .line 23
    .line 24
    invoke-direct {v2}, Lr10;-><init>()V

    .line 25
    .line 26
    .line 27
    invoke-direct {v1, v2, v3}, Lnu0;-><init>(Ljava/lang/Object;B)V

    .line 28
    .line 29
    .line 30
    goto :goto_0

    .line 31
    :cond_0
    new-instance v1, Lnu0;

    .line 32
    .line 33
    new-instance v2, Lgw1;

    .line 34
    .line 35
    const/16 v4, 0xa

    .line 36
    .line 37
    invoke-direct {v2, v4}, Lgw1;-><init>(B)V

    .line 38
    .line 39
    .line 40
    invoke-direct {v1, v2, v3}, Lnu0;-><init>(Ljava/lang/Object;B)V

    .line 41
    .line 42
    .line 43
    :goto_0
    iput-object v1, p0, Lgc2;->a0:Lnu0;

    .line 44
    .line 45
    iput-object p1, p0, Lgc2;->X:Ldc2;

    .line 46
    .line 47
    iput-wide p2, p0, Lgc2;->Y:J

    .line 48
    .line 49
    iput-object p4, p0, Lgc2;->Z:Lir0;

    .line 50
    .line 51
    if-eqz p5, :cond_1

    .line 52
    .line 53
    const/4 p0, 0x1

    .line 54
    invoke-virtual {v0, p0}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 55
    .line 56
    .line 57
    return-void

    .line 58
    :cond_1
    iget-object p0, v1, Lnu0;->X:Ljava/lang/Object;

    .line 59
    .line 60
    check-cast p0, Ls10;

    .line 61
    .line 62
    const-string p1, "stop"

    .line 63
    .line 64
    invoke-interface {p0, p1}, Ls10;->a(Ljava/lang/String;)V

    .line 65
    .line 66
    .line 67
    return-void
.end method


# virtual methods
.method public final close()V
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    const/4 v1, 0x0

    .line 3
    invoke-virtual {p0, v0, v1}, Lgc2;->d(ILjava/lang/RuntimeException;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final d(ILjava/lang/RuntimeException;)V
    .locals 10

    .line 1
    iget-object v0, p0, Lgc2;->a0:Lnu0;

    .line 2
    .line 3
    iget-object v0, v0, Lnu0;->X:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v0, Ls10;

    .line 6
    .line 7
    invoke-interface {v0}, Ls10;->close()V

    .line 8
    .line 9
    .line 10
    iget-object v0, p0, Lgc2;->W:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 11
    .line 12
    const/4 v1, 0x1

    .line 13
    invoke-virtual {v0, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->getAndSet(Z)Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-nez v0, :cond_2

    .line 18
    .line 19
    iget-object v2, p0, Lgc2;->X:Ldc2;

    .line 20
    .line 21
    const-string v0, "stop() called on a recording that is no longer active: "

    .line 22
    .line 23
    iget-object v8, v2, Ldc2;->j:Ljava/lang/Object;

    .line 24
    .line 25
    monitor-enter v8

    .line 26
    :try_start_0
    iget-object v1, v2, Ldc2;->s:Lhf;

    .line 27
    .line 28
    invoke-static {p0, v1}, Ldc2;->u(Lgc2;Lhf;)Z

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    if-nez v1, :cond_0

    .line 33
    .line 34
    iget-object v1, v2, Ldc2;->r:Lhf;

    .line 35
    .line 36
    invoke-static {p0, v1}, Ldc2;->u(Lgc2;Lhf;)Z

    .line 37
    .line 38
    .line 39
    move-result v1

    .line 40
    if-nez v1, :cond_0

    .line 41
    .line 42
    const-string p1, "Recorder"

    .line 43
    .line 44
    new-instance p2, Ljava/lang/StringBuilder;

    .line 45
    .line 46
    invoke-direct {p2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 47
    .line 48
    .line 49
    iget-object p0, p0, Lgc2;->Z:Lir0;

    .line 50
    .line 51
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 52
    .line 53
    .line 54
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    invoke-static {p1, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    monitor-exit v8

    .line 62
    return-void

    .line 63
    :cond_0
    iget-object v0, v2, Ldc2;->o:Lcc2;

    .line 64
    .line 65
    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    .line 66
    .line 67
    .line 68
    move-result v0

    .line 69
    const/4 v9, 0x0

    .line 70
    packed-switch v0, :pswitch_data_0

    .line 71
    .line 72
    .line 73
    goto :goto_0

    .line 74
    :pswitch_0
    iget-object v0, v2, Ldc2;->r:Lhf;

    .line 75
    .line 76
    invoke-static {p0, v0}, Ldc2;->u(Lgc2;Lhf;)Z

    .line 77
    .line 78
    .line 79
    move-result p0

    .line 80
    invoke-static {v9, p0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 81
    .line 82
    .line 83
    :goto_0
    move v6, p1

    .line 84
    move-object v7, p2

    .line 85
    goto :goto_1

    .line 86
    :pswitch_1
    sget-object p0, Lcc2;->c0:Lcc2;

    .line 87
    .line 88
    invoke-virtual {v2, p0}, Ldc2;->I(Lcc2;)V

    .line 89
    .line 90
    .line 91
    iget-object p0, v2, Ldc2;->n:Lew1;

    .line 92
    .line 93
    invoke-virtual {p0}, Lew1;->n()J

    .line 94
    .line 95
    .line 96
    move-result-wide v4

    .line 97
    iget-object v3, v2, Ldc2;->r:Lhf;

    .line 98
    .line 99
    iget-object p0, v2, Ldc2;->d:Lzj2;

    .line 100
    .line 101
    new-instance v1, Lyb2;

    .line 102
    .line 103
    move v6, p1

    .line 104
    move-object v7, p2

    .line 105
    invoke-direct/range {v1 .. v7}, Lyb2;-><init>(Ldc2;Lhf;JILjava/lang/RuntimeException;)V

    .line 106
    .line 107
    .line 108
    invoke-virtual {p0, v1}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 109
    .line 110
    .line 111
    goto :goto_1

    .line 112
    :pswitch_2
    move v6, p1

    .line 113
    move-object v7, p2

    .line 114
    iget-object p1, v2, Ldc2;->s:Lhf;

    .line 115
    .line 116
    invoke-static {p0, p1}, Ldc2;->u(Lgc2;Lhf;)Z

    .line 117
    .line 118
    .line 119
    move-result p0

    .line 120
    invoke-static {v9, p0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 121
    .line 122
    .line 123
    iget-object p0, v2, Ldc2;->s:Lhf;

    .line 124
    .line 125
    iput-object v9, v2, Ldc2;->s:Lhf;

    .line 126
    .line 127
    invoke-virtual {v2}, Ldc2;->D()V

    .line 128
    .line 129
    .line 130
    move-object v9, p0

    .line 131
    :goto_1
    monitor-exit v8
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 132
    if-eqz v9, :cond_2

    .line 133
    .line 134
    const/16 p0, 0xa

    .line 135
    .line 136
    if-ne v6, p0, :cond_1

    .line 137
    .line 138
    const-string p0, "Recorder"

    .line 139
    .line 140
    const-string p1, "Recording was stopped due to recording being garbage collected before any valid data has been produced."

    .line 141
    .line 142
    invoke-static {p0, p1}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 143
    .line 144
    .line 145
    :cond_1
    new-instance p0, Ljava/lang/RuntimeException;

    .line 146
    .line 147
    const-string p1, "Recording was stopped before any data could be produced."

    .line 148
    .line 149
    invoke-direct {p0, p1, v7}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 150
    .line 151
    .line 152
    const/16 p1, 0x8

    .line 153
    .line 154
    invoke-virtual {v2, v9, p1, p0}, Ldc2;->m(Lhf;ILjava/lang/Throwable;)V

    .line 155
    .line 156
    .line 157
    :cond_2
    return-void

    .line 158
    :pswitch_3
    :try_start_1
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 159
    .line 160
    const-string p1, "Calling stop() while idling or initializing is invalid."

    .line 161
    .line 162
    invoke-direct {p0, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 163
    .line 164
    .line 165
    throw p0

    .line 166
    :goto_2
    monitor-exit v8
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 167
    throw p0

    .line 168
    :catchall_0
    move-exception v0

    .line 169
    move-object p0, v0

    .line 170
    goto :goto_2

    .line 171
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_3
        :pswitch_2
        :pswitch_2
        :pswitch_3
        :pswitch_1
        :pswitch_1
        :pswitch_0
        :pswitch_0
    .end packed-switch
.end method

.method public final finalize()V
    .locals 2

    .line 1
    :try_start_0
    iget-object v0, p0, Lgc2;->a0:Lnu0;

    .line 2
    .line 3
    iget-object v0, v0, Lnu0;->X:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v0, Ls10;

    .line 6
    .line 7
    invoke-interface {v0}, Ls10;->b()V

    .line 8
    .line 9
    .line 10
    new-instance v0, Ljava/lang/RuntimeException;

    .line 11
    .line 12
    const-string v1, "Recording stopped due to being garbage collected."

    .line 13
    .line 14
    invoke-direct {v0, v1}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    const/16 v1, 0xa

    .line 18
    .line 19
    invoke-virtual {p0, v1, v0}, Lgc2;->d(ILjava/lang/RuntimeException;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 20
    .line 21
    .line 22
    invoke-super {p0}, Ljava/lang/Object;->finalize()V

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    :catchall_0
    move-exception v0

    .line 27
    invoke-super {p0}, Ljava/lang/Object;->finalize()V

    .line 28
    .line 29
    .line 30
    throw v0
.end method
