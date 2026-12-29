.class public final synthetic Lsu2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lsu2;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lsu2;->X:Ljava/lang/Object;

    .line 4
    .line 5
    iput-object p2, p0, Lsu2;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 3

    .line 1
    iget-byte v0, p0, Lsu2;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    iget-object v2, p0, Lsu2;->Y:Ljava/lang/Object;

    .line 5
    .line 6
    iget-object p0, p0, Lsu2;->X:Ljava/lang/Object;

    .line 7
    .line 8
    packed-switch v0, :pswitch_data_0

    .line 9
    .line 10
    .line 11
    check-cast p0, Lsy0;

    .line 12
    .line 13
    check-cast v2, Lcom/swmansion/worklets/networking/WorkletsWebSocket;

    .line 14
    .line 15
    invoke-static {p0, v2}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->h(Lsy0;Lcom/swmansion/worklets/networking/WorkletsWebSocket;)V

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :pswitch_0
    check-cast p0, Lf53;

    .line 20
    .line 21
    check-cast v2, Lhk2;

    .line 22
    .line 23
    iget-object v0, v2, Lgk2;->b:Lhx;

    .line 24
    .line 25
    iget-object v0, v0, Lhx;->Y:Ljava/lang/Object;

    .line 26
    .line 27
    check-cast v0, Ljava/util/ArrayList;

    .line 28
    .line 29
    invoke-virtual {v0, p0}, Ljava/util/ArrayList;->remove(Ljava/lang/Object;)Z

    .line 30
    .line 31
    .line 32
    iget-object v0, v2, Lgk2;->e:Ljava/util/ArrayList;

    .line 33
    .line 34
    invoke-virtual {v0, p0}, Ljava/util/ArrayList;->remove(Ljava/lang/Object;)Z

    .line 35
    .line 36
    .line 37
    return-void

    .line 38
    :pswitch_1
    check-cast p0, Lj53;

    .line 39
    .line 40
    check-cast v2, Lss2;

    .line 41
    .line 42
    iget-object v0, p0, Lj53;->v:Lzc0;

    .line 43
    .line 44
    if-ne v2, v0, :cond_0

    .line 45
    .line 46
    invoke-virtual {p0}, Lj53;->M()V

    .line 47
    .line 48
    .line 49
    :cond_0
    return-void

    .line 50
    :pswitch_2
    check-cast p0, Ly33;

    .line 51
    .line 52
    check-cast v2, Ljava/lang/Runnable;

    .line 53
    .line 54
    iget-object p0, p0, Ly33;->c:Ljava/lang/ThreadLocal;

    .line 55
    .line 56
    sget-object v0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 57
    .line 58
    invoke-virtual {p0, v0}, Ljava/lang/ThreadLocal;->set(Ljava/lang/Object;)V

    .line 59
    .line 60
    .line 61
    :try_start_0
    invoke-interface {v2}, Ljava/lang/Runnable;->run()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 62
    .line 63
    .line 64
    invoke-virtual {p0}, Ljava/lang/ThreadLocal;->remove()V

    .line 65
    .line 66
    .line 67
    return-void

    .line 68
    :catchall_0
    move-exception v0

    .line 69
    invoke-virtual {p0}, Ljava/lang/ThreadLocal;->remove()V

    .line 70
    .line 71
    .line 72
    throw v0

    .line 73
    :pswitch_3
    check-cast p0, Ljava/lang/Runnable;

    .line 74
    .line 75
    check-cast v2, Lv7;

    .line 76
    .line 77
    :try_start_1
    invoke-interface {p0}, Ljava/lang/Runnable;->run()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 78
    .line 79
    .line 80
    invoke-virtual {v2}, Lv7;->a()V

    .line 81
    .line 82
    .line 83
    return-void

    .line 84
    :catchall_1
    move-exception p0

    .line 85
    invoke-virtual {v2}, Lv7;->a()V

    .line 86
    .line 87
    .line 88
    throw p0

    .line 89
    :pswitch_4
    check-cast p0, Ljw0;

    .line 90
    .line 91
    check-cast v2, Ljava/util/concurrent/CountDownLatch;

    .line 92
    .line 93
    :try_start_2
    invoke-virtual {p0}, Ljw0;->run()V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 94
    .line 95
    .line 96
    invoke-virtual {v2}, Ljava/util/concurrent/CountDownLatch;->countDown()V

    .line 97
    .line 98
    .line 99
    return-void

    .line 100
    :catchall_2
    move-exception p0

    .line 101
    invoke-virtual {v2}, Ljava/util/concurrent/CountDownLatch;->countDown()V

    .line 102
    .line 103
    .line 104
    throw p0

    .line 105
    :pswitch_5
    check-cast p0, Ln60;

    .line 106
    .line 107
    check-cast v2, Ln60;

    .line 108
    .line 109
    invoke-static {p0, v1}, Lyy3;->b(Lp70;Ljava/util/concurrent/CancellationException;)V

    .line 110
    .line 111
    .line 112
    invoke-static {v2, v1}, Lyy3;->b(Lp70;Ljava/util/concurrent/CancellationException;)V

    .line 113
    .line 114
    .line 115
    return-void

    .line 116
    :pswitch_6
    check-cast p0, Lqw2;

    .line 117
    .line 118
    check-cast v2, Lct2;

    .line 119
    .line 120
    iget-object v0, p0, Lqw2;->h:Lct2;

    .line 121
    .line 122
    if-eqz v0, :cond_1

    .line 123
    .line 124
    if-ne v0, v2, :cond_1

    .line 125
    .line 126
    iput-object v1, p0, Lqw2;->h:Lct2;

    .line 127
    .line 128
    iput-object v1, p0, Lqw2;->g:Lfn;

    .line 129
    .line 130
    :cond_1
    iget-object v0, p0, Lqw2;->l:Lu80;

    .line 131
    .line 132
    if-eqz v0, :cond_2

    .line 133
    .line 134
    invoke-virtual {v0}, Lu80;->b()V

    .line 135
    .line 136
    .line 137
    iput-object v1, p0, Lqw2;->l:Lu80;

    .line 138
    .line 139
    :cond_2
    return-void

    .line 140
    :pswitch_7
    check-cast p0, Lcom/dsh/mobile/TaskKeepAliveService;

    .line 141
    .line 142
    check-cast v2, Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;

    .line 143
    .line 144
    invoke-static {p0, v2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->h(Lcom/dsh/mobile/TaskKeepAliveService;Lcom/dsh/mobile/TaskKeepAliveService$OutboxEntry;)V

    .line 145
    .line 146
    .line 147
    return-void

    .line 148
    :pswitch_8
    check-cast p0, Landroid/app/NotificationManager;

    .line 149
    .line 150
    check-cast v2, Lkotlin/jvm/functions/Function1;

    .line 151
    .line 152
    invoke-static {p0, v2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->e(Landroid/app/NotificationManager;Lkotlin/jvm/functions/Function1;)V

    .line 153
    .line 154
    .line 155
    return-void

    .line 156
    :pswitch_9
    check-cast p0, Lcom/dsh/mobile/TaskKeepAliveService;

    .line 157
    .line 158
    check-cast v2, Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;

    .line 159
    .line 160
    invoke-static {p0, v2}, Lcom/dsh/mobile/TaskKeepAliveService;->b(Lcom/dsh/mobile/TaskKeepAliveService;Lcom/dsh/mobile/TaskKeepAliveService$TargetConfig;)V

    .line 161
    .line 162
    .line 163
    return-void

    .line 164
    :pswitch_a
    check-cast p0, Lcom/dsh/mobile/TaskKeepAliveService;

    .line 165
    .line 166
    check-cast v2, Ljava/util/List;

    .line 167
    .line 168
    invoke-static {p0, v2}, Lcom/dsh/mobile/TaskKeepAliveService;->a(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/util/List;)V

    .line 169
    .line 170
    .line 171
    return-void

    .line 172
    :pswitch_b
    check-cast p0, Lcom/dsh/mobile/TaskKeepAliveService;

    .line 173
    .line 174
    check-cast v2, Ljava/util/ArrayList;

    .line 175
    .line 176
    invoke-static {p0, v2}, Lcom/dsh/mobile/TaskKeepAliveService;->h(Lcom/dsh/mobile/TaskKeepAliveService;Ljava/util/ArrayList;)V

    .line 177
    .line 178
    .line 179
    return-void

    .line 180
    :pswitch_c
    check-cast p0, Ljava/util/concurrent/Callable;

    .line 181
    .line 182
    check-cast v2, Lcom/facebook/react/runtime/internal/bolts/TaskCompletionSource;

    .line 183
    .line 184
    invoke-static {p0, v2}, Lcom/facebook/react/runtime/internal/bolts/Task$Companion;->b(Ljava/util/concurrent/Callable;Lcom/facebook/react/runtime/internal/bolts/TaskCompletionSource;)V

    .line 185
    .line 186
    .line 187
    return-void

    .line 188
    :pswitch_d
    check-cast p0, Lyf;

    .line 189
    .line 190
    check-cast v2, Lxb1;

    .line 191
    .line 192
    iget-object p0, p0, Lyf;->e:Lsd0;

    .line 193
    .line 194
    invoke-static {p0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 195
    .line 196
    .line 197
    invoke-static {v2}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 198
    .line 199
    .line 200
    invoke-virtual {p0, v2}, Lsd0;->c(Lxb1;)V

    .line 201
    .line 202
    .line 203
    return-void

    .line 204
    :pswitch_e
    check-cast p0, Lyf;

    .line 205
    .line 206
    check-cast v2, Lcd1;

    .line 207
    .line 208
    iget-object p0, p0, Lyf;->d:Lrd0;

    .line 209
    .line 210
    invoke-static {p0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 211
    .line 212
    .line 213
    invoke-static {v2}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 214
    .line 215
    .line 216
    invoke-virtual {p0, v2}, Lrd0;->c(Lcd1;)V

    .line 217
    .line 218
    .line 219
    return-void

    .line 220
    nop

    .line 221
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_e
        :pswitch_d
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
