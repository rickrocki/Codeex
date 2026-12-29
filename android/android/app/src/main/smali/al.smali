.class public final synthetic Lal;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcl;


# direct methods
.method public synthetic constructor <init>(Lcl;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lal;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lal;->X:Lcl;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 5

    .line 1
    iget-byte v0, p0, Lal;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x0

    .line 5
    const/4 v3, 0x1

    .line 6
    iget-object p0, p0, Lal;->X:Lcl;

    .line 7
    .line 8
    packed-switch v0, :pswitch_data_0

    .line 9
    .line 10
    .line 11
    iget-object v0, p0, Lcl;->k:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 12
    .line 13
    invoke-virtual {v0, v2}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 14
    .line 15
    .line 16
    iget-object v0, p0, Lcl;->g:Lwc;

    .line 17
    .line 18
    iget-object v2, v0, Lwc;->c:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 19
    .line 20
    invoke-virtual {v2, v3}, Ljava/util/concurrent/atomic/AtomicBoolean;->getAndSet(Z)Z

    .line 21
    .line 22
    .line 23
    move-result v2

    .line 24
    if-nez v2, :cond_1

    .line 25
    .line 26
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 27
    .line 28
    const/16 v3, 0x1d

    .line 29
    .line 30
    if-lt v2, v3, :cond_0

    .line 31
    .line 32
    iget-object v2, v0, Lwc;->k:Lvc;

    .line 33
    .line 34
    if-eqz v2, :cond_0

    .line 35
    .line 36
    iget-object v3, v0, Lwc;->a:Landroid/media/AudioRecord;

    .line 37
    .line 38
    invoke-static {v3, v2}, Ly6;->p(Landroid/media/AudioRecord;Lvc;)V

    .line 39
    .line 40
    .line 41
    :cond_0
    iget-object v0, v0, Lwc;->a:Landroid/media/AudioRecord;

    .line 42
    .line 43
    invoke-virtual {v0}, Landroid/media/AudioRecord;->release()V

    .line 44
    .line 45
    .line 46
    :cond_1
    iget-object v0, p0, Lcl;->c:Ljava/util/concurrent/LinkedBlockingQueue;

    .line 47
    .line 48
    invoke-virtual {v0}, Ljava/util/concurrent/LinkedBlockingQueue;->clear()V

    .line 49
    .line 50
    .line 51
    iget-object v0, p0, Lcl;->e:Ljava/lang/Object;

    .line 52
    .line 53
    monitor-enter v0

    .line 54
    :try_start_0
    iput-object v1, p0, Lcl;->f:Lbl;

    .line 55
    .line 56
    monitor-exit v0

    .line 57
    return-void

    .line 58
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 59
    throw p0

    .line 60
    :catchall_0
    move-exception p0

    .line 61
    goto :goto_0

    .line 62
    :pswitch_0
    invoke-virtual {p0}, Lcl;->b()V

    .line 63
    .line 64
    .line 65
    return-void

    .line 66
    :pswitch_1
    :try_start_1
    iget-object v0, p0, Lcl;->g:Lwc;

    .line 67
    .line 68
    invoke-virtual {v0}, Lwc;->d()V

    .line 69
    .line 70
    .line 71
    iget-object v0, p0, Lcl;->k:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 72
    .line 73
    invoke-virtual {v0, v3}, Ljava/util/concurrent/atomic/AtomicBoolean;->getAndSet(Z)Z

    .line 74
    .line 75
    .line 76
    move-result v0

    .line 77
    if-nez v0, :cond_2

    .line 78
    .line 79
    invoke-virtual {p0}, Lcl;->b()V
    :try_end_1
    .catch Ltc; {:try_start_1 .. :try_end_1} :catch_0

    .line 80
    .line 81
    .line 82
    goto :goto_1

    .line 83
    :catch_0
    move-exception p0

    .line 84
    invoke-static {p0}, Lw41;->h(Ljava/lang/Throwable;)V

    .line 85
    .line 86
    .line 87
    :cond_2
    :goto_1
    return-void

    .line 88
    :pswitch_2
    iget-object v0, p0, Lcl;->k:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 89
    .line 90
    invoke-virtual {v0, v2}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 91
    .line 92
    .line 93
    iget-object v0, p0, Lcl;->g:Lwc;

    .line 94
    .line 95
    invoke-virtual {v0}, Lwc;->a()V

    .line 96
    .line 97
    .line 98
    iget-object v4, v0, Lwc;->d:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 99
    .line 100
    invoke-virtual {v4, v2}, Ljava/util/concurrent/atomic/AtomicBoolean;->getAndSet(Z)Z

    .line 101
    .line 102
    .line 103
    move-result v2

    .line 104
    if-eqz v2, :cond_4

    .line 105
    .line 106
    iget-object v2, v0, Lwc;->a:Landroid/media/AudioRecord;

    .line 107
    .line 108
    invoke-virtual {v2}, Landroid/media/AudioRecord;->stop()V

    .line 109
    .line 110
    .line 111
    iget-object v2, v0, Lwc;->a:Landroid/media/AudioRecord;

    .line 112
    .line 113
    invoke-virtual {v2}, Landroid/media/AudioRecord;->getRecordingState()I

    .line 114
    .line 115
    .line 116
    move-result v2

    .line 117
    if-eq v2, v3, :cond_3

    .line 118
    .line 119
    const-string v2, "AudioStreamImpl"

    .line 120
    .line 121
    new-instance v3, Ljava/lang/StringBuilder;

    .line 122
    .line 123
    const-string v4, "Failed to stop AudioRecord with state: "

    .line 124
    .line 125
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 126
    .line 127
    .line 128
    iget-object v4, v0, Lwc;->a:Landroid/media/AudioRecord;

    .line 129
    .line 130
    invoke-virtual {v4}, Landroid/media/AudioRecord;->getRecordingState()I

    .line 131
    .line 132
    .line 133
    move-result v4

    .line 134
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 135
    .line 136
    .line 137
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 138
    .line 139
    .line 140
    move-result-object v3

    .line 141
    invoke-static {v2, v3}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 142
    .line 143
    .line 144
    :cond_3
    const-class v2, Landroidx/camera/video/internal/compat/quirk/AudioTimestampFramePositionIncorrectQuirk;

    .line 145
    .line 146
    sget-object v3, Lve0;->a:Lf82;

    .line 147
    .line 148
    invoke-virtual {v3, v2}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 149
    .line 150
    .line 151
    move-result-object v2

    .line 152
    if-eqz v2, :cond_4

    .line 153
    .line 154
    iget-object v2, v0, Lwc;->a:Landroid/media/AudioRecord;

    .line 155
    .line 156
    invoke-virtual {v2}, Landroid/media/AudioRecord;->release()V

    .line 157
    .line 158
    .line 159
    iget v2, v0, Lwc;->f:I

    .line 160
    .line 161
    iget-object v3, v0, Lwc;->b:Lsd;

    .line 162
    .line 163
    invoke-static {v2, v3, v1}, Lwc;->b(ILsd;Landroid/content/Context;)Landroid/media/AudioRecord;

    .line 164
    .line 165
    .line 166
    move-result-object v2

    .line 167
    iput-object v2, v0, Lwc;->a:Landroid/media/AudioRecord;

    .line 168
    .line 169
    :cond_4
    iget-object v0, p0, Lcl;->c:Ljava/util/concurrent/LinkedBlockingQueue;

    .line 170
    .line 171
    invoke-virtual {v0}, Ljava/util/concurrent/LinkedBlockingQueue;->clear()V

    .line 172
    .line 173
    .line 174
    iget-object v0, p0, Lcl;->e:Ljava/lang/Object;

    .line 175
    .line 176
    monitor-enter v0

    .line 177
    :try_start_2
    iput-object v1, p0, Lcl;->f:Lbl;

    .line 178
    .line 179
    monitor-exit v0

    .line 180
    return-void

    .line 181
    :goto_2
    monitor-exit v0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 182
    throw p0

    .line 183
    :catchall_1
    move-exception p0

    .line 184
    goto :goto_2

    .line 185
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
