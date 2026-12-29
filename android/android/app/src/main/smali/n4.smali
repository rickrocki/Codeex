.class public final Ln4;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final X:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Ln4;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Ln4;->X:Ljava/lang/Object;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method private final a()V
    .locals 3

    .line 1
    :try_start_0
    invoke-virtual {p0}, Ln4;->c()V
    :try_end_0
    .catch Ljava/lang/Error; {:try_start_0 .. :try_end_0} :catch_0

    .line 2
    .line 3
    .line 4
    return-void

    .line 5
    :catch_0
    move-exception v0

    .line 6
    iget-object v1, p0, Ln4;->X:Ljava/lang/Object;

    .line 7
    .line 8
    check-cast v1, Lzj2;

    .line 9
    .line 10
    iget-object v1, v1, Lzj2;->W:Ljava/util/ArrayDeque;

    .line 11
    .line 12
    monitor-enter v1

    .line 13
    :try_start_1
    iget-object p0, p0, Ln4;->X:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast p0, Lzj2;

    .line 16
    .line 17
    const/4 v2, 0x1

    .line 18
    iput v2, p0, Lzj2;->Z:I

    .line 19
    .line 20
    monitor-exit v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 21
    throw v0

    .line 22
    :goto_0
    :try_start_2
    monitor-exit v1
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 23
    throw p0

    .line 24
    :catchall_0
    move-exception p0

    .line 25
    goto :goto_0
.end method

.method private final b()V
    .locals 7

    .line 1
    :cond_0
    :goto_0
    iget-object v0, p0, Ln4;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lcw2;

    .line 4
    .line 5
    monitor-enter v0

    .line 6
    :try_start_0
    iget-object v1, p0, Ln4;->X:Ljava/lang/Object;

    .line 7
    .line 8
    check-cast v1, Lcw2;

    .line 9
    .line 10
    invoke-virtual {v1}, Lcw2;->b()Llv2;

    .line 11
    .line 12
    .line 13
    move-result-object v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 14
    monitor-exit v0

    .line 15
    if-eqz v1, :cond_3

    .line 16
    .line 17
    iget-object v0, v1, Llv2;->a:Lbw2;

    .line 18
    .line 19
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    sget-object v2, Lcw2;->i:Ljava/util/logging/Logger;

    .line 23
    .line 24
    sget-object v3, Ljava/util/logging/Level;->FINE:Ljava/util/logging/Level;

    .line 25
    .line 26
    invoke-virtual {v2, v3}, Ljava/util/logging/Logger;->isLoggable(Ljava/util/logging/Level;)Z

    .line 27
    .line 28
    .line 29
    move-result v2

    .line 30
    if-eqz v2, :cond_1

    .line 31
    .line 32
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 33
    .line 34
    .line 35
    move-result-wide v3

    .line 36
    const-string v5, "starting"

    .line 37
    .line 38
    invoke-static {v1, v0, v5}, Lhy3;->c(Llv2;Lbw2;Ljava/lang/String;)V

    .line 39
    .line 40
    .line 41
    goto :goto_1

    .line 42
    :cond_1
    const-wide/16 v3, -0x1

    .line 43
    .line 44
    :goto_1
    :try_start_1
    iget-object v5, p0, Ln4;->X:Ljava/lang/Object;

    .line 45
    .line 46
    check-cast v5, Lcw2;

    .line 47
    .line 48
    invoke-virtual {v5, v1}, Lcw2;->e(Llv2;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 49
    .line 50
    .line 51
    if-eqz v2, :cond_0

    .line 52
    .line 53
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 54
    .line 55
    .line 56
    move-result-wide v5

    .line 57
    sub-long/2addr v5, v3

    .line 58
    invoke-static {v5, v6}, Lhy3;->b(J)Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object v2

    .line 62
    const-string v3, "finished run in "

    .line 63
    .line 64
    invoke-virtual {v3, v2}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object v2

    .line 68
    invoke-static {v1, v0, v2}, Lhy3;->c(Llv2;Lbw2;Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    goto :goto_0

    .line 72
    :catchall_0
    move-exception v5

    .line 73
    :try_start_2
    iget-object v6, p0, Ln4;->X:Ljava/lang/Object;

    .line 74
    .line 75
    check-cast v6, Lcw2;

    .line 76
    .line 77
    iget-object v6, v6, Lcw2;->g:Leo2;

    .line 78
    .line 79
    iget-object v6, v6, Leo2;->X:Ljava/lang/Object;

    .line 80
    .line 81
    check-cast v6, Ljava/util/concurrent/ThreadPoolExecutor;

    .line 82
    .line 83
    invoke-virtual {v6, p0}, Ljava/util/concurrent/ThreadPoolExecutor;->execute(Ljava/lang/Runnable;)V

    .line 84
    .line 85
    .line 86
    throw v5
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 87
    :catchall_1
    move-exception p0

    .line 88
    if-eqz v2, :cond_2

    .line 89
    .line 90
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 91
    .line 92
    .line 93
    move-result-wide v5

    .line 94
    sub-long/2addr v5, v3

    .line 95
    invoke-static {v5, v6}, Lhy3;->b(J)Ljava/lang/String;

    .line 96
    .line 97
    .line 98
    move-result-object v2

    .line 99
    const-string v3, "failed a run in "

    .line 100
    .line 101
    invoke-virtual {v3, v2}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 102
    .line 103
    .line 104
    move-result-object v2

    .line 105
    invoke-static {v1, v0, v2}, Lhy3;->c(Llv2;Lbw2;Ljava/lang/String;)V

    .line 106
    .line 107
    .line 108
    :cond_2
    throw p0

    .line 109
    :cond_3
    return-void

    .line 110
    :catchall_2
    move-exception p0

    .line 111
    monitor-exit v0

    .line 112
    throw p0
.end method


# virtual methods
.method public final c()V
    .locals 10

    .line 1
    const/4 v0, 0x0

    .line 2
    move v1, v0

    .line 3
    :goto_0
    :try_start_0
    iget-object v2, p0, Ln4;->X:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v2, Lzj2;

    .line 6
    .line 7
    iget-object v2, v2, Lzj2;->W:Ljava/util/ArrayDeque;

    .line 8
    .line 9
    monitor-enter v2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 10
    const/4 v3, 0x1

    .line 11
    if-nez v0, :cond_1

    .line 12
    .line 13
    :try_start_1
    iget-object v0, p0, Ln4;->X:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast v0, Lzj2;

    .line 16
    .line 17
    iget v4, v0, Lzj2;->Z:I

    .line 18
    .line 19
    const/4 v5, 0x4

    .line 20
    if-ne v4, v5, :cond_0

    .line 21
    .line 22
    monitor-exit v2

    .line 23
    if-eqz v1, :cond_2

    .line 24
    .line 25
    goto :goto_1

    .line 26
    :cond_0
    iget-wide v6, v0, Lzj2;->a0:J

    .line 27
    .line 28
    const-wide/16 v8, 0x1

    .line 29
    .line 30
    add-long/2addr v6, v8

    .line 31
    iput-wide v6, v0, Lzj2;->a0:J

    .line 32
    .line 33
    iput v5, v0, Lzj2;->Z:I

    .line 34
    .line 35
    move v0, v3

    .line 36
    :cond_1
    iget-object v4, p0, Ln4;->X:Ljava/lang/Object;

    .line 37
    .line 38
    check-cast v4, Lzj2;

    .line 39
    .line 40
    iget-object v4, v4, Lzj2;->W:Ljava/util/ArrayDeque;

    .line 41
    .line 42
    invoke-virtual {v4}, Ljava/util/ArrayDeque;->poll()Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object v4

    .line 46
    check-cast v4, Ljava/lang/Runnable;

    .line 47
    .line 48
    if-nez v4, :cond_3

    .line 49
    .line 50
    iget-object p0, p0, Ln4;->X:Ljava/lang/Object;

    .line 51
    .line 52
    check-cast p0, Lzj2;

    .line 53
    .line 54
    iput v3, p0, Lzj2;->Z:I

    .line 55
    .line 56
    monitor-exit v2
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 57
    if-eqz v1, :cond_2

    .line 58
    .line 59
    :goto_1
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 60
    .line 61
    .line 62
    move-result-object p0

    .line 63
    invoke-virtual {p0}, Ljava/lang/Thread;->interrupt()V

    .line 64
    .line 65
    .line 66
    :cond_2
    return-void

    .line 67
    :cond_3
    :try_start_2
    monitor-exit v2
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 68
    :try_start_3
    invoke-static {}, Ljava/lang/Thread;->interrupted()Z

    .line 69
    .line 70
    .line 71
    move-result v2
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 72
    or-int/2addr v1, v2

    .line 73
    :try_start_4
    invoke-interface {v4}, Ljava/lang/Runnable;->run()V
    :try_end_4
    .catch Ljava/lang/RuntimeException; {:try_start_4 .. :try_end_4} :catch_0
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 74
    .line 75
    .line 76
    goto :goto_0

    .line 77
    :catch_0
    move-exception v2

    .line 78
    :try_start_5
    const-string v3, "SequentialExecutor"

    .line 79
    .line 80
    new-instance v5, Ljava/lang/StringBuilder;

    .line 81
    .line 82
    invoke-direct {v5}, Ljava/lang/StringBuilder;-><init>()V

    .line 83
    .line 84
    .line 85
    const-string v6, "Exception while executing runnable "

    .line 86
    .line 87
    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 88
    .line 89
    .line 90
    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 91
    .line 92
    .line 93
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 94
    .line 95
    .line 96
    move-result-object v4

    .line 97
    invoke-static {v3, v4, v2}, Lzi3;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 98
    .line 99
    .line 100
    goto :goto_0

    .line 101
    :goto_2
    :try_start_6
    monitor-exit v2
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_0

    .line 102
    :try_start_7
    throw p0
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_1

    .line 103
    :catchall_0
    move-exception p0

    .line 104
    goto :goto_2

    .line 105
    :catchall_1
    move-exception p0

    .line 106
    if-eqz v1, :cond_4

    .line 107
    .line 108
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 109
    .line 110
    .line 111
    move-result-object v0

    .line 112
    invoke-virtual {v0}, Ljava/lang/Thread;->interrupt()V

    .line 113
    .line 114
    .line 115
    :cond_4
    throw p0
.end method

.method public final run()V
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-byte v1, v0, Ln4;->W:B

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    const/4 v3, 0x0

    .line 7
    const/4 v4, 0x0

    .line 8
    packed-switch v1, :pswitch_data_0

    .line 9
    .line 10
    .line 11
    iget-object v0, v0, Ln4;->X:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast v0, Lhe3;

    .line 14
    .line 15
    iget-object v0, v0, Lhe3;->k:Lp4;

    .line 16
    .line 17
    new-instance v1, Li50;

    .line 18
    .line 19
    const/4 v2, 0x4

    .line 20
    invoke-direct {v1, v2}, Li50;-><init>(I)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {v0, v1}, Lp4;->g(Li50;)V

    .line 24
    .line 25
    .line 26
    return-void

    .line 27
    :pswitch_0
    iget-object v0, v0, Ln4;->X:Ljava/lang/Object;

    .line 28
    .line 29
    check-cast v0, Ls53;

    .line 30
    .line 31
    iget-object v0, v0, Ls53;->X:Ljava/lang/Object;

    .line 32
    .line 33
    check-cast v0, Lwd3;

    .line 34
    .line 35
    iget-object v0, v0, Lwd3;->e:Lw6;

    .line 36
    .line 37
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    move-result-object v1

    .line 41
    invoke-virtual {v1}, Ljava/lang/Class;->getName()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v1

    .line 45
    const-string v2, " disconnecting because it was signed out."

    .line 46
    .line 47
    invoke-virtual {v1, v2}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object v1

    .line 51
    invoke-interface {v0, v1}, Lw6;->b(Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    return-void

    .line 55
    :pswitch_1
    iget-object v0, v0, Ln4;->X:Ljava/lang/Object;

    .line 56
    .line 57
    check-cast v0, Lwd3;

    .line 58
    .line 59
    invoke-virtual {v0}, Lwd3;->g()V

    .line 60
    .line 61
    .line 62
    return-void

    .line 63
    :pswitch_2
    iget-object v0, v0, Ln4;->X:Ljava/lang/Object;

    .line 64
    .line 65
    check-cast v0, Lpe;

    .line 66
    .line 67
    iget-object v1, v0, Lpe;->Z:Ljava/lang/Object;

    .line 68
    .line 69
    check-cast v1, Lah2;

    .line 70
    .line 71
    new-instance v2, Lsr2;

    .line 72
    .line 73
    const/4 v3, 0x6

    .line 74
    invoke-direct {v2, v0, v3}, Lsr2;-><init>(Ljava/lang/Object;B)V

    .line 75
    .line 76
    .line 77
    invoke-virtual {v1, v2}, Lah2;->j(Lwt2;)Ljava/lang/Object;

    .line 78
    .line 79
    .line 80
    return-void

    .line 81
    :pswitch_3
    iget-object v0, v0, Ln4;->X:Ljava/lang/Object;

    .line 82
    .line 83
    check-cast v0, Lx63;

    .line 84
    .line 85
    invoke-virtual {v0, v4}, Lx63;->q(I)V

    .line 86
    .line 87
    .line 88
    return-void

    .line 89
    :pswitch_4
    iget-object v0, v0, Ln4;->X:Ljava/lang/Object;

    .line 90
    .line 91
    check-cast v0, Lcy2;

    .line 92
    .line 93
    iget-object v1, v0, Lcy2;->b:Ld8;

    .line 94
    .line 95
    invoke-virtual {v0}, Lcy2;->p()Landroid/view/Menu;

    .line 96
    .line 97
    .line 98
    move-result-object v0

    .line 99
    instance-of v2, v0, Lwq1;

    .line 100
    .line 101
    if-eqz v2, :cond_0

    .line 102
    .line 103
    move-object v2, v0

    .line 104
    check-cast v2, Lwq1;

    .line 105
    .line 106
    goto :goto_0

    .line 107
    :cond_0
    move-object v2, v3

    .line 108
    :goto_0
    if-eqz v2, :cond_1

    .line 109
    .line 110
    invoke-virtual {v2}, Lwq1;->w()V

    .line 111
    .line 112
    .line 113
    :cond_1
    :try_start_0
    invoke-interface {v0}, Landroid/view/Menu;->clear()V

    .line 114
    .line 115
    .line 116
    invoke-virtual {v1, v4, v0}, Ld8;->onCreatePanelMenu(ILandroid/view/Menu;)Z

    .line 117
    .line 118
    .line 119
    move-result v5

    .line 120
    if-eqz v5, :cond_2

    .line 121
    .line 122
    invoke-virtual {v1, v4, v3, v0}, Ld8;->onPreparePanel(ILandroid/view/View;Landroid/view/Menu;)Z

    .line 123
    .line 124
    .line 125
    move-result v1

    .line 126
    if-nez v1, :cond_3

    .line 127
    .line 128
    :cond_2
    invoke-interface {v0}, Landroid/view/Menu;->clear()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 129
    .line 130
    .line 131
    :cond_3
    if-eqz v2, :cond_4

    .line 132
    .line 133
    invoke-virtual {v2}, Lwq1;->v()V

    .line 134
    .line 135
    .line 136
    :cond_4
    return-void

    .line 137
    :catchall_0
    move-exception v0

    .line 138
    if-eqz v2, :cond_5

    .line 139
    .line 140
    invoke-virtual {v2}, Lwq1;->v()V

    .line 141
    .line 142
    .line 143
    :cond_5
    throw v0

    .line 144
    :pswitch_5
    iget-object v0, v0, Ln4;->X:Ljava/lang/Object;

    .line 145
    .line 146
    check-cast v0, Landroidx/appcompat/widget/Toolbar;

    .line 147
    .line 148
    invoke-virtual {v0}, Landroidx/appcompat/widget/Toolbar;->u()Z

    .line 149
    .line 150
    .line 151
    return-void

    .line 152
    :pswitch_6
    invoke-direct {v0}, Ln4;->b()V

    .line 153
    .line 154
    .line 155
    return-void

    .line 156
    :pswitch_7
    invoke-direct {v0}, Ln4;->a()V

    .line 157
    .line 158
    .line 159
    return-void

    .line 160
    :pswitch_8
    iget-object v0, v0, Ln4;->X:Ljava/lang/Object;

    .line 161
    .line 162
    check-cast v0, Landroidx/appcompat/widget/SearchView$SearchAutoComplete;

    .line 163
    .line 164
    iget-boolean v1, v0, Landroidx/appcompat/widget/SearchView$SearchAutoComplete;->e0:Z

    .line 165
    .line 166
    if-eqz v1, :cond_6

    .line 167
    .line 168
    invoke-virtual {v0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 169
    .line 170
    .line 171
    move-result-object v1

    .line 172
    const-string v2, "input_method"

    .line 173
    .line 174
    invoke-virtual {v1, v2}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 175
    .line 176
    .line 177
    move-result-object v1

    .line 178
    check-cast v1, Landroid/view/inputmethod/InputMethodManager;

    .line 179
    .line 180
    invoke-virtual {v1, v0, v4}, Landroid/view/inputmethod/InputMethodManager;->showSoftInput(Landroid/view/View;I)Z

    .line 181
    .line 182
    .line 183
    iput-boolean v4, v0, Landroidx/appcompat/widget/SearchView$SearchAutoComplete;->e0:Z

    .line 184
    .line 185
    :cond_6
    return-void

    .line 186
    :pswitch_9
    iget-object v1, v0, Ln4;->X:Ljava/lang/Object;

    .line 187
    .line 188
    check-cast v1, Lu32;

    .line 189
    .line 190
    monitor-enter v1

    .line 191
    :try_start_1
    iget-object v2, v1, Lu32;->g:Lx10;

    .line 192
    .line 193
    iget v5, v1, Lu32;->h:I

    .line 194
    .line 195
    iput-object v3, v1, Lu32;->g:Lx10;

    .line 196
    .line 197
    iput-boolean v4, v1, Lu32;->i:Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_3

    .line 198
    .line 199
    monitor-exit v1

    .line 200
    invoke-static {v2}, Lx10;->s(Lx10;)Z

    .line 201
    .line 202
    .line 203
    move-result v1

    .line 204
    if-eqz v1, :cond_7

    .line 205
    .line 206
    :try_start_2
    iget-object v1, v0, Ln4;->X:Ljava/lang/Object;

    .line 207
    .line 208
    check-cast v1, Lu32;

    .line 209
    .line 210
    invoke-virtual {v1, v2, v5}, Lu32;->k(Lx10;I)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 211
    .line 212
    .line 213
    invoke-virtual {v2}, Lx10;->close()V

    .line 214
    .line 215
    .line 216
    goto :goto_1

    .line 217
    :catchall_1
    move-exception v0

    .line 218
    invoke-static {v2}, Lx10;->j(Lx10;)V

    .line 219
    .line 220
    .line 221
    throw v0

    .line 222
    :cond_7
    :goto_1
    iget-object v0, v0, Ln4;->X:Ljava/lang/Object;

    .line 223
    .line 224
    move-object v1, v0

    .line 225
    check-cast v1, Lu32;

    .line 226
    .line 227
    monitor-enter v1

    .line 228
    :try_start_3
    iput-boolean v4, v1, Lu32;->j:Z

    .line 229
    .line 230
    invoke-virtual {v1}, Lu32;->n()Z

    .line 231
    .line 232
    .line 233
    move-result v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 234
    monitor-exit v1

    .line 235
    if-eqz v0, :cond_8

    .line 236
    .line 237
    iget-object v0, v1, Lu32;->k:Lej;

    .line 238
    .line 239
    iget-object v0, v0, Lej;->b:Ljava/lang/Object;

    .line 240
    .line 241
    check-cast v0, Ljava/util/concurrent/ExecutorService;

    .line 242
    .line 243
    new-instance v2, Ln4;

    .line 244
    .line 245
    const/16 v3, 0xf

    .line 246
    .line 247
    invoke-direct {v2, v1, v3}, Ln4;-><init>(Ljava/lang/Object;B)V

    .line 248
    .line 249
    .line 250
    invoke-interface {v0, v2}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 251
    .line 252
    .line 253
    :cond_8
    return-void

    .line 254
    :catchall_2
    move-exception v0

    .line 255
    monitor-exit v1

    .line 256
    throw v0

    .line 257
    :catchall_3
    move-exception v0

    .line 258
    monitor-exit v1

    .line 259
    throw v0

    .line 260
    :pswitch_a
    iget-object v1, v0, Ln4;->X:Ljava/lang/Object;

    .line 261
    .line 262
    check-cast v1, Landroidx/lifecycle/b;

    .line 263
    .line 264
    iget-object v1, v1, Landroidx/lifecycle/b;->a:Ljava/lang/Object;

    .line 265
    .line 266
    monitor-enter v1

    .line 267
    :try_start_4
    iget-object v2, v0, Ln4;->X:Ljava/lang/Object;

    .line 268
    .line 269
    check-cast v2, Landroidx/lifecycle/b;

    .line 270
    .line 271
    iget-object v2, v2, Landroidx/lifecycle/b;->f:Ljava/lang/Object;

    .line 272
    .line 273
    iget-object v3, v0, Ln4;->X:Ljava/lang/Object;

    .line 274
    .line 275
    check-cast v3, Landroidx/lifecycle/b;

    .line 276
    .line 277
    sget-object v4, Landroidx/lifecycle/b;->k:Ljava/lang/Object;

    .line 278
    .line 279
    iput-object v4, v3, Landroidx/lifecycle/b;->f:Ljava/lang/Object;

    .line 280
    .line 281
    monitor-exit v1
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_4

    .line 282
    iget-object v0, v0, Ln4;->X:Ljava/lang/Object;

    .line 283
    .line 284
    check-cast v0, Landroidx/lifecycle/b;

    .line 285
    .line 286
    invoke-virtual {v0, v2}, Landroidx/lifecycle/b;->j(Ljava/lang/Object;)V

    .line 287
    .line 288
    .line 289
    return-void

    .line 290
    :goto_2
    :try_start_5
    monitor-exit v1
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_4

    .line 291
    throw v0

    .line 292
    :catchall_4
    move-exception v0

    .line 293
    goto :goto_2

    .line 294
    :pswitch_b
    iget-object v0, v0, Ln4;->X:Ljava/lang/Object;

    .line 295
    .line 296
    check-cast v0, Lbm1;

    .line 297
    .line 298
    iput-object v3, v0, Lbm1;->X:Ljava/util/ArrayList;

    .line 299
    .line 300
    iput-object v3, v0, Lbm1;->W:Ljava/util/ArrayList;

    .line 301
    .line 302
    return-void

    .line 303
    :pswitch_c
    iget-object v0, v0, Ln4;->X:Ljava/lang/Object;

    .line 304
    .line 305
    check-cast v0, Lag3;

    .line 306
    .line 307
    iget-object v1, v0, Lag3;->Z:Ljava/lang/Object;

    .line 308
    .line 309
    check-cast v1, Lx21;

    .line 310
    .line 311
    iget-object v2, v1, Lx21;->W:Ljava/util/concurrent/atomic/AtomicReference;

    .line 312
    .line 313
    invoke-virtual {v2, v3}, Ljava/util/concurrent/atomic/AtomicReference;->getAndSet(Ljava/lang/Object;)Ljava/lang/Object;

    .line 314
    .line 315
    .line 316
    move-result-object v2

    .line 317
    if-eqz v2, :cond_9

    .line 318
    .line 319
    iget-object v0, v0, Lag3;->X:Ljava/lang/Object;

    .line 320
    .line 321
    check-cast v0, Landroid/os/Handler;

    .line 322
    .line 323
    invoke-virtual {v0, v1}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 324
    .line 325
    .line 326
    :cond_9
    return-void

    .line 327
    :pswitch_d
    iget-object v0, v0, Ln4;->X:Ljava/lang/Object;

    .line 328
    .line 329
    check-cast v0, Lom1;

    .line 330
    .line 331
    invoke-interface {v0, v2}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 332
    .line 333
    .line 334
    return-void

    .line 335
    :pswitch_e
    iget-object v0, v0, Ln4;->X:Ljava/lang/Object;

    .line 336
    .line 337
    check-cast v0, Landroidx/fragment/app/x;

    .line 338
    .line 339
    invoke-virtual {v0, v2}, Landroidx/fragment/app/x;->z(Z)Z

    .line 340
    .line 341
    .line 342
    return-void

    .line 343
    :pswitch_f
    iget-object v0, v0, Ln4;->X:Ljava/lang/Object;

    .line 344
    .line 345
    check-cast v0, Landroidx/fragment/app/h;

    .line 346
    .line 347
    iget-object v1, v0, Landroidx/fragment/app/h;->b:Ljava/util/ArrayList;

    .line 348
    .line 349
    invoke-virtual {v1}, Ljava/util/ArrayList;->isEmpty()Z

    .line 350
    .line 351
    .line 352
    move-result v1

    .line 353
    if-nez v1, :cond_a

    .line 354
    .line 355
    invoke-virtual {v0}, Landroidx/fragment/app/h;->e()V

    .line 356
    .line 357
    .line 358
    :cond_a
    return-void

    .line 359
    :pswitch_10
    iget-object v0, v0, Ln4;->X:Ljava/lang/Object;

    .line 360
    .line 361
    check-cast v0, Lns0;

    .line 362
    .line 363
    invoke-virtual {v0}, Landroidx/fragment/app/Fragment;->getContext()Landroid/content/Context;

    .line 364
    .line 365
    .line 366
    move-result-object v1

    .line 367
    if-nez v1, :cond_b

    .line 368
    .line 369
    const-string v0, "FingerprintFragment"

    .line 370
    .line 371
    const-string v1, "Not resetting the dialog. Context is null."

    .line 372
    .line 373
    invoke-static {v0, v1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 374
    .line 375
    .line 376
    goto :goto_3

    .line 377
    :cond_b
    iget-object v3, v0, Lns0;->Y:Lyi;

    .line 378
    .line 379
    invoke-virtual {v3, v2}, Lyi;->d(I)V

    .line 380
    .line 381
    .line 382
    iget-object v0, v0, Lns0;->Y:Lyi;

    .line 383
    .line 384
    const v2, 0x7f0f006c

    .line 385
    .line 386
    .line 387
    invoke-virtual {v1, v2}, Landroid/content/Context;->getString(I)Ljava/lang/String;

    .line 388
    .line 389
    .line 390
    move-result-object v1

    .line 391
    iget-object v2, v0, Lyi;->A:Lbu1;

    .line 392
    .line 393
    if-nez v2, :cond_c

    .line 394
    .line 395
    new-instance v2, Lbu1;

    .line 396
    .line 397
    invoke-direct {v2}, Landroidx/lifecycle/b;-><init>()V

    .line 398
    .line 399
    .line 400
    iput-object v2, v0, Lyi;->A:Lbu1;

    .line 401
    .line 402
    :cond_c
    invoke-static {v2, v1}, Lyi;->f(Lbu1;Ljava/lang/Object;)V

    .line 403
    .line 404
    .line 405
    :goto_3
    return-void

    .line 406
    :pswitch_11
    iget-object v0, v0, Ln4;->X:Ljava/lang/Object;

    .line 407
    .line 408
    check-cast v0, Lki0;

    .line 409
    .line 410
    iput-object v3, v0, Lki0;->k0:Ln4;

    .line 411
    .line 412
    invoke-virtual {v0}, Lki0;->drawableStateChanged()V

    .line 413
    .line 414
    .line 415
    return-void

    .line 416
    :pswitch_12
    iget-object v0, v0, Ln4;->X:Ljava/lang/Object;

    .line 417
    .line 418
    check-cast v0, Ldi0;

    .line 419
    .line 420
    iget-object v1, v0, Ldi0;->d:Lei0;

    .line 421
    .line 422
    iget-object v3, v0, Ldi0;->b:Lx63;

    .line 423
    .line 424
    iget v3, v3, Lx63;->o:I

    .line 425
    .line 426
    iget-byte v5, v0, Ldi0;->a:B

    .line 427
    .line 428
    const/4 v6, 0x3

    .line 429
    if-ne v5, v6, :cond_d

    .line 430
    .line 431
    move v7, v2

    .line 432
    goto :goto_4

    .line 433
    :cond_d
    move v7, v4

    .line 434
    :goto_4
    const/4 v8, 0x5

    .line 435
    if-eqz v7, :cond_f

    .line 436
    .line 437
    invoke-virtual {v1, v6}, Lei0;->findDrawerWithGravity(I)Landroid/view/View;

    .line 438
    .line 439
    .line 440
    move-result-object v9

    .line 441
    if-eqz v9, :cond_e

    .line 442
    .line 443
    invoke-virtual {v9}, Landroid/view/View;->getWidth()I

    .line 444
    .line 445
    .line 446
    move-result v4

    .line 447
    neg-int v4, v4

    .line 448
    :cond_e
    add-int/2addr v4, v3

    .line 449
    goto :goto_5

    .line 450
    :cond_f
    invoke-virtual {v1, v8}, Lei0;->findDrawerWithGravity(I)Landroid/view/View;

    .line 451
    .line 452
    .line 453
    move-result-object v9

    .line 454
    invoke-virtual {v1}, Landroid/view/View;->getWidth()I

    .line 455
    .line 456
    .line 457
    move-result v4

    .line 458
    sub-int/2addr v4, v3

    .line 459
    :goto_5
    if-eqz v9, :cond_14

    .line 460
    .line 461
    if-eqz v7, :cond_10

    .line 462
    .line 463
    invoke-virtual {v9}, Landroid/view/View;->getLeft()I

    .line 464
    .line 465
    .line 466
    move-result v3

    .line 467
    if-lt v3, v4, :cond_11

    .line 468
    .line 469
    goto :goto_6

    .line 470
    :cond_10
    invoke-virtual {v9}, Landroid/view/View;->getLeft()I

    .line 471
    .line 472
    .line 473
    move-result v3

    .line 474
    if-le v3, v4, :cond_14

    .line 475
    .line 476
    :cond_11
    invoke-virtual {v1, v9}, Lei0;->getDrawerLockMode(Landroid/view/View;)I

    .line 477
    .line 478
    .line 479
    move-result v3

    .line 480
    if-nez v3, :cond_14

    .line 481
    .line 482
    invoke-virtual {v9}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 483
    .line 484
    .line 485
    move-result-object v3

    .line 486
    check-cast v3, Lbi0;

    .line 487
    .line 488
    iget-object v0, v0, Ldi0;->b:Lx63;

    .line 489
    .line 490
    invoke-virtual {v9}, Landroid/view/View;->getTop()I

    .line 491
    .line 492
    .line 493
    move-result v7

    .line 494
    invoke-virtual {v0, v9, v4, v7}, Lx63;->s(Landroid/view/View;II)Z

    .line 495
    .line 496
    .line 497
    iput-boolean v2, v3, Lbi0;->c:Z

    .line 498
    .line 499
    invoke-virtual {v1}, Landroid/view/View;->invalidate()V

    .line 500
    .line 501
    .line 502
    if-ne v5, v6, :cond_12

    .line 503
    .line 504
    move v6, v8

    .line 505
    :cond_12
    invoke-virtual {v1, v6}, Lei0;->findDrawerWithGravity(I)Landroid/view/View;

    .line 506
    .line 507
    .line 508
    move-result-object v0

    .line 509
    if-eqz v0, :cond_13

    .line 510
    .line 511
    invoke-virtual {v1, v0}, Lei0;->closeDrawer(Landroid/view/View;)V

    .line 512
    .line 513
    .line 514
    :cond_13
    invoke-virtual {v1}, Lei0;->cancelChildViewTouch()V

    .line 515
    .line 516
    .line 517
    :cond_14
    :goto_6
    return-void

    .line 518
    :pswitch_13
    iget-object v0, v0, Ln4;->X:Ljava/lang/Object;

    .line 519
    .line 520
    check-cast v0, Landroidx/fragment/app/i;

    .line 521
    .line 522
    invoke-static {v0}, Landroidx/fragment/app/i;->access$100(Landroidx/fragment/app/i;)Landroid/content/DialogInterface$OnDismissListener;

    .line 523
    .line 524
    .line 525
    move-result-object v1

    .line 526
    invoke-static {v0}, Landroidx/fragment/app/i;->access$000(Landroidx/fragment/app/i;)Landroid/app/Dialog;

    .line 527
    .line 528
    .line 529
    move-result-object v0

    .line 530
    invoke-interface {v1, v0}, Landroid/content/DialogInterface$OnDismissListener;->onDismiss(Landroid/content/DialogInterface;)V

    .line 531
    .line 532
    .line 533
    return-void

    .line 534
    :pswitch_14
    iget-object v1, v0, Ln4;->X:Ljava/lang/Object;

    .line 535
    .line 536
    check-cast v1, Lcd0;

    .line 537
    .line 538
    iget-object v1, v1, Lcd0;->W:Ljava/lang/Object;

    .line 539
    .line 540
    monitor-enter v1

    .line 541
    :try_start_6
    iget-object v2, v0, Ln4;->X:Ljava/lang/Object;

    .line 542
    .line 543
    check-cast v2, Lcd0;

    .line 544
    .line 545
    iget-object v3, v2, Lcd0;->Z:Ljava/lang/Object;

    .line 546
    .line 547
    check-cast v3, Ljava/util/ArrayList;

    .line 548
    .line 549
    iget-object v5, v2, Lcd0;->Y:Ljava/lang/Object;

    .line 550
    .line 551
    check-cast v5, Ljava/util/ArrayList;

    .line 552
    .line 553
    iput-object v5, v2, Lcd0;->Z:Ljava/lang/Object;

    .line 554
    .line 555
    iput-object v3, v2, Lcd0;->Y:Ljava/lang/Object;

    .line 556
    .line 557
    monitor-exit v1
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_5

    .line 558
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 559
    .line 560
    .line 561
    move-result v1

    .line 562
    :goto_7
    iget-object v2, v0, Ln4;->X:Ljava/lang/Object;

    .line 563
    .line 564
    check-cast v2, Lcd0;

    .line 565
    .line 566
    iget-object v2, v2, Lcd0;->Z:Ljava/lang/Object;

    .line 567
    .line 568
    check-cast v2, Ljava/util/ArrayList;

    .line 569
    .line 570
    if-ge v4, v1, :cond_15

    .line 571
    .line 572
    invoke-virtual {v2, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 573
    .line 574
    .line 575
    move-result-object v2

    .line 576
    check-cast v2, Lr;

    .line 577
    .line 578
    invoke-virtual {v2}, Lr;->m()V

    .line 579
    .line 580
    .line 581
    add-int/lit8 v4, v4, 0x1

    .line 582
    .line 583
    goto :goto_7

    .line 584
    :cond_15
    invoke-virtual {v2}, Ljava/util/ArrayList;->clear()V

    .line 585
    .line 586
    .line 587
    return-void

    .line 588
    :goto_8
    :try_start_7
    monitor-exit v1
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_5

    .line 589
    throw v0

    .line 590
    :catchall_5
    move-exception v0

    .line 591
    goto :goto_8

    .line 592
    :pswitch_15
    const-string v1, "%s: worker finished; %d workers left"

    .line 593
    .line 594
    const-class v2, Lgc0;

    .line 595
    .line 596
    iget-object v0, v0, Ln4;->X:Ljava/lang/Object;

    .line 597
    .line 598
    move-object v3, v0

    .line 599
    check-cast v3, Lgc0;

    .line 600
    .line 601
    iget-object v4, v3, Lgc0;->b0:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 602
    .line 603
    iget-object v5, v3, Lgc0;->W:Ljava/lang/String;

    .line 604
    .line 605
    iget-object v6, v3, Lgc0;->Z:Ljava/util/concurrent/LinkedBlockingQueue;

    .line 606
    .line 607
    :try_start_8
    invoke-virtual {v6}, Ljava/util/concurrent/LinkedBlockingQueue;->poll()Ljava/lang/Object;

    .line 608
    .line 609
    .line 610
    move-result-object v0

    .line 611
    check-cast v0, Ljava/lang/Runnable;

    .line 612
    .line 613
    if-eqz v0, :cond_16

    .line 614
    .line 615
    invoke-interface {v0}, Ljava/lang/Runnable;->run()V

    .line 616
    .line 617
    .line 618
    goto :goto_9

    .line 619
    :cond_16
    sget v0, Lgc0;->d0:I

    .line 620
    .line 621
    const-string v0, "%s: Worker has nothing to run"

    .line 622
    .line 623
    invoke-static {v0, v5, v2}, Lgq0;->r(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Class;)V
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_6

    .line 624
    .line 625
    .line 626
    :goto_9
    invoke-virtual {v4}, Ljava/util/concurrent/atomic/AtomicInteger;->decrementAndGet()I

    .line 627
    .line 628
    .line 629
    move-result v0

    .line 630
    invoke-interface {v6}, Ljava/util/Collection;->isEmpty()Z

    .line 631
    .line 632
    .line 633
    move-result v4

    .line 634
    if-nez v4, :cond_17

    .line 635
    .line 636
    invoke-virtual {v3}, Lgc0;->e()V

    .line 637
    .line 638
    .line 639
    goto :goto_a

    .line 640
    :cond_17
    sget v3, Lgc0;->d0:I

    .line 641
    .line 642
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 643
    .line 644
    .line 645
    move-result-object v0

    .line 646
    invoke-static {v2, v1, v5, v0}, Lgq0;->p(Ljava/lang/Class;Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;)V

    .line 647
    .line 648
    .line 649
    :goto_a
    return-void

    .line 650
    :catchall_6
    move-exception v0

    .line 651
    invoke-virtual {v4}, Ljava/util/concurrent/atomic/AtomicInteger;->decrementAndGet()I

    .line 652
    .line 653
    .line 654
    move-result v4

    .line 655
    invoke-interface {v6}, Ljava/util/Collection;->isEmpty()Z

    .line 656
    .line 657
    .line 658
    move-result v6

    .line 659
    if-nez v6, :cond_18

    .line 660
    .line 661
    invoke-virtual {v3}, Lgc0;->e()V

    .line 662
    .line 663
    .line 664
    goto :goto_b

    .line 665
    :cond_18
    sget v3, Lgc0;->d0:I

    .line 666
    .line 667
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 668
    .line 669
    .line 670
    move-result-object v3

    .line 671
    invoke-static {v2, v1, v5, v3}, Lgq0;->p(Ljava/lang/Class;Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;)V

    .line 672
    .line 673
    .line 674
    :goto_b
    throw v0

    .line 675
    :pswitch_16
    iget-object v0, v0, Ln4;->X:Ljava/lang/Object;

    .line 676
    .line 677
    check-cast v0, Lki;

    .line 678
    .line 679
    iget-object v0, v0, Lki;->X:Lyi;

    .line 680
    .line 681
    iget-object v1, v0, Lyi;->e:Lpi;

    .line 682
    .line 683
    if-nez v1, :cond_19

    .line 684
    .line 685
    new-instance v1, Lui;

    .line 686
    .line 687
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 688
    .line 689
    .line 690
    iput-object v1, v0, Lyi;->e:Lpi;

    .line 691
    .line 692
    :cond_19
    invoke-virtual {v1}, Lpi;->onAuthenticationFailed()V

    .line 693
    .line 694
    .line 695
    return-void

    .line 696
    :pswitch_17
    iget-object v1, v0, Ln4;->X:Ljava/lang/Object;

    .line 697
    .line 698
    check-cast v1, Lnm1;

    .line 699
    .line 700
    iget-object v2, v1, Lnm1;->Y:Lki0;

    .line 701
    .line 702
    iget-object v3, v1, Lnm1;->W:Lnd;

    .line 703
    .line 704
    iget-boolean v5, v1, Lnm1;->j0:Z

    .line 705
    .line 706
    if-eqz v5, :cond_20

    .line 707
    .line 708
    iget-boolean v5, v1, Lnm1;->h0:Z

    .line 709
    .line 710
    if-eqz v5, :cond_1a

    .line 711
    .line 712
    iput-boolean v4, v1, Lnm1;->h0:Z

    .line 713
    .line 714
    invoke-static {}, Landroid/view/animation/AnimationUtils;->currentAnimationTimeMillis()J

    .line 715
    .line 716
    .line 717
    move-result-wide v5

    .line 718
    iput-wide v5, v3, Lnd;->d:J

    .line 719
    .line 720
    const-wide/16 v7, -0x1

    .line 721
    .line 722
    iput-wide v7, v3, Lnd;->f:J

    .line 723
    .line 724
    iput-wide v5, v3, Lnd;->e:J

    .line 725
    .line 726
    const/high16 v5, 0x3f000000    # 0.5f

    .line 727
    .line 728
    iput v5, v3, Lnd;->g:F

    .line 729
    .line 730
    :cond_1a
    iget-wide v5, v3, Lnd;->f:J

    .line 731
    .line 732
    const-wide/16 v7, 0x0

    .line 733
    .line 734
    cmp-long v5, v5, v7

    .line 735
    .line 736
    if-lez v5, :cond_1b

    .line 737
    .line 738
    invoke-static {}, Landroid/view/animation/AnimationUtils;->currentAnimationTimeMillis()J

    .line 739
    .line 740
    .line 741
    move-result-wide v5

    .line 742
    iget-wide v9, v3, Lnd;->f:J

    .line 743
    .line 744
    iget v11, v3, Lnd;->h:I

    .line 745
    .line 746
    int-to-long v11, v11

    .line 747
    add-long/2addr v9, v11

    .line 748
    cmp-long v5, v5, v9

    .line 749
    .line 750
    if-gtz v5, :cond_1c

    .line 751
    .line 752
    :cond_1b
    invoke-virtual {v1}, Lnm1;->e()Z

    .line 753
    .line 754
    .line 755
    move-result v5

    .line 756
    if-nez v5, :cond_1d

    .line 757
    .line 758
    :cond_1c
    iput-boolean v4, v1, Lnm1;->j0:Z

    .line 759
    .line 760
    goto :goto_c

    .line 761
    :cond_1d
    iget-boolean v5, v1, Lnm1;->i0:Z

    .line 762
    .line 763
    if-eqz v5, :cond_1e

    .line 764
    .line 765
    iput-boolean v4, v1, Lnm1;->i0:Z

    .line 766
    .line 767
    invoke-static {}, Landroid/os/SystemClock;->uptimeMillis()J

    .line 768
    .line 769
    .line 770
    move-result-wide v9

    .line 771
    const/4 v15, 0x0

    .line 772
    const/16 v16, 0x0

    .line 773
    .line 774
    const/4 v13, 0x3

    .line 775
    const/4 v14, 0x0

    .line 776
    move-wide v11, v9

    .line 777
    invoke-static/range {v9 .. v16}, Landroid/view/MotionEvent;->obtain(JJIFFI)Landroid/view/MotionEvent;

    .line 778
    .line 779
    .line 780
    move-result-object v4

    .line 781
    invoke-virtual {v2, v4}, Lki0;->onTouchEvent(Landroid/view/MotionEvent;)Z

    .line 782
    .line 783
    .line 784
    invoke-virtual {v4}, Landroid/view/MotionEvent;->recycle()V

    .line 785
    .line 786
    .line 787
    :cond_1e
    iget-wide v4, v3, Lnd;->e:J

    .line 788
    .line 789
    cmp-long v4, v4, v7

    .line 790
    .line 791
    if-eqz v4, :cond_1f

    .line 792
    .line 793
    invoke-static {}, Landroid/view/animation/AnimationUtils;->currentAnimationTimeMillis()J

    .line 794
    .line 795
    .line 796
    move-result-wide v4

    .line 797
    invoke-virtual {v3, v4, v5}, Lnd;->a(J)F

    .line 798
    .line 799
    .line 800
    move-result v6

    .line 801
    const/high16 v7, -0x3f800000    # -4.0f

    .line 802
    .line 803
    mul-float/2addr v7, v6

    .line 804
    mul-float/2addr v7, v6

    .line 805
    const/high16 v8, 0x40800000    # 4.0f

    .line 806
    .line 807
    mul-float/2addr v6, v8

    .line 808
    add-float/2addr v6, v7

    .line 809
    iget-wide v7, v3, Lnd;->e:J

    .line 810
    .line 811
    sub-long v7, v4, v7

    .line 812
    .line 813
    iput-wide v4, v3, Lnd;->e:J

    .line 814
    .line 815
    long-to-float v4, v7

    .line 816
    mul-float/2addr v4, v6

    .line 817
    iget v3, v3, Lnd;->c:F

    .line 818
    .line 819
    mul-float/2addr v4, v3

    .line 820
    float-to-int v3, v4

    .line 821
    iget-object v1, v1, Lnm1;->l0:Lki0;

    .line 822
    .line 823
    invoke-virtual {v1, v3}, Landroid/widget/AbsListView;->scrollListBy(I)V

    .line 824
    .line 825
    .line 826
    sget-object v1, Lu63;->a:Ljava/util/WeakHashMap;

    .line 827
    .line 828
    invoke-virtual {v2, v0}, Landroid/view/View;->postOnAnimation(Ljava/lang/Runnable;)V

    .line 829
    .line 830
    .line 831
    goto :goto_c

    .line 832
    :cond_1f
    const-string v0, "Cannot compute scroll delta before calling start()"

    .line 833
    .line 834
    invoke-static {v0}, Lp42;->m(Ljava/lang/String;)V

    .line 835
    .line 836
    .line 837
    :cond_20
    :goto_c
    return-void

    .line 838
    :pswitch_18
    iget-object v0, v0, Ln4;->X:Ljava/lang/Object;

    .line 839
    .line 840
    check-cast v0, Lp4;

    .line 841
    .line 842
    iget-boolean v1, v0, Lp4;->W:Z

    .line 843
    .line 844
    if-eqz v1, :cond_21

    .line 845
    .line 846
    new-instance v1, Landroid/content/Intent;

    .line 847
    .line 848
    const-string v2, "com.amazon.tv.networkmonitor.CONNECTIVITY_CHECK"

    .line 849
    .line 850
    invoke-direct {v1, v2}, Landroid/content/Intent;-><init>(Ljava/lang/String;)V

    .line 851
    .line 852
    .line 853
    iget-object v2, v0, Lp4;->Y:Ljava/lang/Object;

    .line 854
    .line 855
    check-cast v2, Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 856
    .line 857
    invoke-virtual {v2, v1}, Landroid/content/Context;->sendBroadcast(Landroid/content/Intent;)V

    .line 858
    .line 859
    .line 860
    iget-object v1, v0, Lp4;->b0:Ljava/lang/Object;

    .line 861
    .line 862
    check-cast v1, Landroid/os/Handler;

    .line 863
    .line 864
    iget-object v0, v0, Lp4;->a0:Ljava/lang/Object;

    .line 865
    .line 866
    check-cast v0, Ln4;

    .line 867
    .line 868
    const-wide/16 v2, 0x2710

    .line 869
    .line 870
    invoke-virtual {v1, v0, v2, v3}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 871
    .line 872
    .line 873
    :cond_21
    return-void

    .line 874
    nop

    .line 875
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_18
        :pswitch_17
        :pswitch_16
        :pswitch_15
        :pswitch_14
        :pswitch_13
        :pswitch_12
        :pswitch_11
        :pswitch_10
        :pswitch_f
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
