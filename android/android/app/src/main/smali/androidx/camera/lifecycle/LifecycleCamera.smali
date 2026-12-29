.class public final Landroidx/camera/lifecycle/LifecycleCamera;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lil1;
.implements Lfq;


# instance fields
.field public final W:Ljava/lang/Object;

.field public final X:Ljl1;

.field public final Y:Llw;

.field public final Z:Lig2;

.field public a0:Z

.field public b0:Lmk2;


# direct methods
.method public constructor <init>(Ljl1;Llw;Lig2;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/lang/Object;

    .line 5
    .line 6
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->W:Ljava/lang/Object;

    .line 10
    .line 11
    const/4 v0, 0x0

    .line 12
    iput-boolean v0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->a0:Z

    .line 13
    .line 14
    const/4 v0, 0x0

    .line 15
    iput-object v0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->b0:Lmk2;

    .line 16
    .line 17
    iput-object p1, p0, Landroidx/camera/lifecycle/LifecycleCamera;->X:Ljl1;

    .line 18
    .line 19
    iput-object p2, p0, Landroidx/camera/lifecycle/LifecycleCamera;->Y:Llw;

    .line 20
    .line 21
    iput-object p3, p0, Landroidx/camera/lifecycle/LifecycleCamera;->Z:Lig2;

    .line 22
    .line 23
    invoke-interface {p1}, Ljl1;->getLifecycle()Lyk1;

    .line 24
    .line 25
    .line 26
    move-result-object p3

    .line 27
    check-cast p3, Landroidx/lifecycle/a;

    .line 28
    .line 29
    iget-object p3, p3, Landroidx/lifecycle/a;->b:Lxk1;

    .line 30
    .line 31
    sget-object v0, Lxk1;->Z:Lxk1;

    .line 32
    .line 33
    invoke-virtual {p3, v0}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 34
    .line 35
    .line 36
    move-result p3

    .line 37
    if-ltz p3, :cond_0

    .line 38
    .line 39
    invoke-virtual {p2}, Llw;->t()V

    .line 40
    .line 41
    .line 42
    goto :goto_0

    .line 43
    :cond_0
    invoke-virtual {p2}, Llw;->w()V

    .line 44
    .line 45
    .line 46
    :goto_0
    invoke-interface {p1}, Ljl1;->getLifecycle()Lyk1;

    .line 47
    .line 48
    .line 49
    move-result-object p1

    .line 50
    invoke-virtual {p1, p0}, Lyk1;->a(Lil1;)V

    .line 51
    .line 52
    .line 53
    return-void
.end method

.method public static x(Ljava/util/List;Lig2;)V
    .locals 2

    .line 1
    invoke-interface {p0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    :cond_0
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_1

    .line 10
    .line 11
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    check-cast v0, Lk23;

    .line 16
    .line 17
    invoke-virtual {v0}, Lk23;->p()Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-eqz v1, :cond_0

    .line 22
    .line 23
    iget-object v1, v0, Lk23;->d:Ljava/lang/Object;

    .line 24
    .line 25
    monitor-enter v1

    .line 26
    :try_start_0
    iput-object p1, v0, Lk23;->r:Lig2;

    .line 27
    .line 28
    monitor-exit v1

    .line 29
    goto :goto_0

    .line 30
    :goto_1
    monitor-exit v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 31
    throw p0

    .line 32
    :catchall_0
    move-exception p0

    .line 33
    goto :goto_1

    .line 34
    :cond_1
    return-void
.end method


# virtual methods
.method public final a()Lzs;
    .locals 0

    .line 1
    iget-object p0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->Y:Llw;

    .line 2
    .line 3
    iget-object p0, p0, Llw;->W:Lv3;

    .line 4
    .line 5
    iget-object p0, p0, Lv3;->X:Lu3;

    .line 6
    .line 7
    return-object p0
.end method

.method public final b()Lpr;
    .locals 0

    .line 1
    iget-object p0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->Y:Llw;

    .line 2
    .line 3
    iget-object p0, p0, Llw;->W:Lv3;

    .line 4
    .line 5
    iget-object p0, p0, Lv3;->Y:Lt3;

    .line 6
    .line 7
    return-object p0
.end method

.method public final g(Lmk2;)V
    .locals 13

    .line 1
    iget-object v1, p0, Landroidx/camera/lifecycle/LifecycleCamera;->W:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v1

    .line 4
    :try_start_0
    iget-object v0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->b0:Lmk2;

    .line 5
    .line 6
    if-nez v0, :cond_0

    .line 7
    .line 8
    iput-object p1, p0, Landroidx/camera/lifecycle/LifecycleCamera;->b0:Lmk2;

    .line 9
    .line 10
    goto :goto_0

    .line 11
    :cond_0
    iget-boolean v2, p1, Lmk2;->f:Z

    .line 12
    .line 13
    iget-boolean v0, v0, Lmk2;->f:Z

    .line 14
    .line 15
    if-eqz v2, :cond_2

    .line 16
    .line 17
    if-eqz v0, :cond_1

    .line 18
    .line 19
    new-instance v4, Ljava/util/ArrayList;

    .line 20
    .line 21
    iget-object v0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->b0:Lmk2;

    .line 22
    .line 23
    iget-object v0, v0, Lmk2;->j:Ljava/util/List;

    .line 24
    .line 25
    invoke-direct {v4, v0}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 26
    .line 27
    .line 28
    iget-object v0, p1, Lmk2;->j:Ljava/util/List;

    .line 29
    .line 30
    invoke-virtual {v4, v0}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 31
    .line 32
    .line 33
    new-instance v3, Lnk1;

    .line 34
    .line 35
    iget-object v5, p1, Lmk2;->a:Ljava/util/List;

    .line 36
    .line 37
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    const/4 v11, 0x0

    .line 41
    const/16 v12, 0xd78

    .line 42
    .line 43
    const/4 v6, 0x0

    .line 44
    const/4 v7, 0x0

    .line 45
    const/4 v8, 0x0

    .line 46
    const/4 v9, 0x0

    .line 47
    const/4 v10, 0x0

    .line 48
    invoke-direct/range {v3 .. v12}, Lmk2;-><init>(Ljava/util/ArrayList;Ljava/util/List;Landroid/util/Range;Ljava/util/Set;Ljava/util/List;IZLi02;I)V

    .line 49
    .line 50
    .line 51
    iput-object v3, p0, Landroidx/camera/lifecycle/LifecycleCamera;->b0:Lmk2;

    .line 52
    .line 53
    goto :goto_0

    .line 54
    :cond_1
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 55
    .line 56
    const-string p1, "Cannot bind use cases when a SessionConfig is already bound to this LifecycleOwner. Please unbind first"

    .line 57
    .line 58
    invoke-direct {p0, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    throw p0

    .line 62
    :cond_2
    if-nez v0, :cond_4

    .line 63
    .line 64
    iput-object p1, p0, Landroidx/camera/lifecycle/LifecycleCamera;->b0:Lmk2;

    .line 65
    .line 66
    iget-object v0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->Y:Llw;

    .line 67
    .line 68
    invoke-virtual {v0}, Llw;->A()Ljava/util/List;

    .line 69
    .line 70
    .line 71
    move-result-object v2

    .line 72
    check-cast v2, Ljava/util/ArrayList;

    .line 73
    .line 74
    invoke-virtual {v0, v2}, Llw;->C(Ljava/util/ArrayList;)V

    .line 75
    .line 76
    .line 77
    :goto_0
    iget-object v0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->Y:Llw;

    .line 78
    .line 79
    iget-object v2, v0, Llw;->h0:Ljava/lang/Object;

    .line 80
    .line 81
    monitor-enter v2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_5

    .line 82
    :try_start_1
    monitor-exit v2
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_4

    .line 83
    :try_start_2
    iget-object v0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->Y:Llw;

    .line 84
    .line 85
    iget-object v2, p1, Lmk2;->a:Ljava/util/List;

    .line 86
    .line 87
    iget-object v3, v0, Llw;->h0:Ljava/lang/Object;

    .line 88
    .line 89
    monitor-enter v3
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_5

    .line 90
    :try_start_3
    iput-object v2, v0, Llw;->d0:Ljava/util/List;

    .line 91
    .line 92
    monitor-exit v3
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_3

    .line 93
    :try_start_4
    iget-object v0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->Y:Llw;

    .line 94
    .line 95
    iget v2, p1, Lmk2;->g:I

    .line 96
    .line 97
    iget-object v3, v0, Llw;->h0:Ljava/lang/Object;

    .line 98
    .line 99
    monitor-enter v3
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_5

    .line 100
    :try_start_5
    iput v2, v0, Llw;->e0:I

    .line 101
    .line 102
    monitor-exit v3
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 103
    :try_start_6
    iget-object v0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->Y:Llw;

    .line 104
    .line 105
    iget-object v2, p1, Lmk2;->b:Landroid/util/Range;

    .line 106
    .line 107
    iget-object v3, v0, Llw;->h0:Ljava/lang/Object;

    .line 108
    .line 109
    monitor-enter v3
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_5

    .line 110
    :try_start_7
    iput-object v2, v0, Llw;->f0:Landroid/util/Range;

    .line 111
    .line 112
    monitor-exit v3
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_1

    .line 113
    :try_start_8
    iget-object v0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->Y:Llw;

    .line 114
    .line 115
    iget-object v2, p1, Lmk2;->i:Lb50;

    .line 116
    .line 117
    iget-object v3, v0, Llw;->h0:Ljava/lang/Object;

    .line 118
    .line 119
    monitor-enter v3
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_5

    .line 120
    :try_start_9
    iput-object v2, v0, Llw;->k0:Lb50;

    .line 121
    .line 122
    monitor-exit v3
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_0

    .line 123
    :try_start_a
    iget-boolean v0, p1, Lmk2;->e:Z

    .line 124
    .line 125
    if-eqz v0, :cond_3

    .line 126
    .line 127
    iget-object v0, p1, Lmk2;->j:Ljava/util/List;

    .line 128
    .line 129
    iget-object v2, p0, Landroidx/camera/lifecycle/LifecycleCamera;->Z:Lig2;

    .line 130
    .line 131
    invoke-static {v0, v2}, Landroidx/camera/lifecycle/LifecycleCamera;->x(Ljava/util/List;Lig2;)V

    .line 132
    .line 133
    .line 134
    :cond_3
    invoke-virtual {p0}, Landroidx/camera/lifecycle/LifecycleCamera;->a()Lzs;

    .line 135
    .line 136
    .line 137
    move-result-object v0

    .line 138
    check-cast v0, Ldt;

    .line 139
    .line 140
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 141
    .line 142
    .line 143
    invoke-static {v0, p1}, Lgw1;->j(Ldt;Lmk2;)Leo2;

    .line 144
    .line 145
    .line 146
    move-result-object v0

    .line 147
    iget-object v2, p1, Lmk2;->l:Ljava/util/concurrent/ScheduledExecutorService;

    .line 148
    .line 149
    new-instance v3, Lpl0;

    .line 150
    .line 151
    const/16 v4, 0xf

    .line 152
    .line 153
    invoke-direct {v3, v0, p1, v4}, Lpl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 154
    .line 155
    .line 156
    invoke-interface {v2, v3}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 157
    .line 158
    .line 159
    iget-object p0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->Y:Llw;

    .line 160
    .line 161
    iget-object p1, p1, Lmk2;->j:Ljava/util/List;

    .line 162
    .line 163
    invoke-virtual {p0, p1, v0}, Llw;->d(Ljava/util/Collection;Leo2;)V

    .line 164
    .line 165
    .line 166
    monitor-exit v1
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_5

    .line 167
    return-void

    .line 168
    :goto_1
    :try_start_b
    monitor-exit v3
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_0

    .line 169
    :try_start_c
    throw p0
    :try_end_c
    .catchall {:try_start_c .. :try_end_c} :catchall_5

    .line 170
    :catchall_0
    move-exception v0

    .line 171
    move-object p0, v0

    .line 172
    goto :goto_1

    .line 173
    :goto_2
    :try_start_d
    monitor-exit v3
    :try_end_d
    .catchall {:try_start_d .. :try_end_d} :catchall_1

    .line 174
    :try_start_e
    throw p0
    :try_end_e
    .catchall {:try_start_e .. :try_end_e} :catchall_5

    .line 175
    :catchall_1
    move-exception v0

    .line 176
    move-object p0, v0

    .line 177
    goto :goto_2

    .line 178
    :goto_3
    :try_start_f
    monitor-exit v3
    :try_end_f
    .catchall {:try_start_f .. :try_end_f} :catchall_2

    .line 179
    :try_start_10
    throw p0
    :try_end_10
    .catchall {:try_start_10 .. :try_end_10} :catchall_5

    .line 180
    :catchall_2
    move-exception v0

    .line 181
    move-object p0, v0

    .line 182
    goto :goto_3

    .line 183
    :goto_4
    :try_start_11
    monitor-exit v3
    :try_end_11
    .catchall {:try_start_11 .. :try_end_11} :catchall_3

    .line 184
    :try_start_12
    throw p0
    :try_end_12
    .catchall {:try_start_12 .. :try_end_12} :catchall_5

    .line 185
    :catchall_3
    move-exception v0

    .line 186
    move-object p0, v0

    .line 187
    goto :goto_4

    .line 188
    :goto_5
    :try_start_13
    monitor-exit v2
    :try_end_13
    .catchall {:try_start_13 .. :try_end_13} :catchall_4

    .line 189
    :try_start_14
    throw p0

    .line 190
    :catchall_4
    move-exception v0

    .line 191
    move-object p0, v0

    .line 192
    goto :goto_5

    .line 193
    :cond_4
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 194
    .line 195
    const-string p1, "Cannot bind the SessionConfig when use cases are bound to this LifecycleOwner already. Please unbind first"

    .line 196
    .line 197
    invoke-direct {p0, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 198
    .line 199
    .line 200
    throw p0

    .line 201
    :goto_6
    monitor-exit v1
    :try_end_14
    .catchall {:try_start_14 .. :try_end_14} :catchall_5

    .line 202
    throw p0

    .line 203
    :catchall_5
    move-exception v0

    .line 204
    move-object p0, v0

    .line 205
    goto :goto_6
.end method

.method public final k()Ljl1;
    .locals 1

    .line 1
    iget-object v0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->W:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object p0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->X:Ljl1;

    .line 5
    .line 6
    monitor-exit v0

    .line 7
    return-object p0

    .line 8
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 9
    throw p0

    .line 10
    :catchall_0
    move-exception p0

    .line 11
    goto :goto_0
.end method

.method public onDestroy(Ljl1;)V
    .locals 1
    .annotation runtime Lgz1;
        value = .enum Lwk1;->ON_DESTROY:Lwk1;
    .end annotation

    .line 1
    iget-object p1, p0, Landroidx/camera/lifecycle/LifecycleCamera;->W:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter p1

    .line 4
    :try_start_0
    iget-object p0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->Y:Llw;

    .line 5
    .line 6
    invoke-virtual {p0}, Llw;->A()Ljava/util/List;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    check-cast v0, Ljava/util/ArrayList;

    .line 11
    .line 12
    invoke-virtual {p0, v0}, Llw;->C(Ljava/util/ArrayList;)V

    .line 13
    .line 14
    .line 15
    monitor-exit p1

    .line 16
    return-void

    .line 17
    :goto_0
    monitor-exit p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 18
    throw p0

    .line 19
    :catchall_0
    move-exception p0

    .line 20
    goto :goto_0
.end method

.method public onPause(Ljl1;)V
    .locals 0
    .annotation runtime Lgz1;
        value = .enum Lwk1;->ON_PAUSE:Lwk1;
    .end annotation

    .line 1
    const/4 p1, 0x0

    .line 2
    iget-object p0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->Y:Llw;

    .line 3
    .line 4
    iget-object p0, p0, Llw;->W:Lv3;

    .line 5
    .line 6
    invoke-virtual {p0, p1}, Lv3;->l(Z)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public onResume(Ljl1;)V
    .locals 0
    .annotation runtime Lgz1;
        value = .enum Lwk1;->ON_RESUME:Lwk1;
    .end annotation

    .line 1
    const/4 p1, 0x1

    .line 2
    iget-object p0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->Y:Llw;

    .line 3
    .line 4
    iget-object p0, p0, Llw;->W:Lv3;

    .line 5
    .line 6
    invoke-virtual {p0, p1}, Lv3;->l(Z)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public onStart(Ljl1;)V
    .locals 1
    .annotation runtime Lgz1;
        value = .enum Lwk1;->ON_START:Lwk1;
    .end annotation

    .line 1
    iget-object p1, p0, Landroidx/camera/lifecycle/LifecycleCamera;->W:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter p1

    .line 4
    :try_start_0
    iget-boolean v0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->a0:Z

    .line 5
    .line 6
    if-nez v0, :cond_0

    .line 7
    .line 8
    iget-object p0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->Y:Llw;

    .line 9
    .line 10
    invoke-virtual {p0}, Llw;->t()V

    .line 11
    .line 12
    .line 13
    :cond_0
    monitor-exit p1

    .line 14
    return-void

    .line 15
    :goto_0
    monitor-exit p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 16
    throw p0

    .line 17
    :catchall_0
    move-exception p0

    .line 18
    goto :goto_0
.end method

.method public onStop(Ljl1;)V
    .locals 1
    .annotation runtime Lgz1;
        value = .enum Lwk1;->ON_STOP:Lwk1;
    .end annotation

    .line 1
    iget-object p1, p0, Landroidx/camera/lifecycle/LifecycleCamera;->W:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter p1

    .line 4
    :try_start_0
    iget-boolean v0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->a0:Z

    .line 5
    .line 6
    if-nez v0, :cond_0

    .line 7
    .line 8
    iget-object p0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->Y:Llw;

    .line 9
    .line 10
    invoke-virtual {p0}, Llw;->w()V

    .line 11
    .line 12
    .line 13
    :cond_0
    monitor-exit p1

    .line 14
    return-void

    .line 15
    :goto_0
    monitor-exit p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 16
    throw p0

    .line 17
    :catchall_0
    move-exception p0

    .line 18
    goto :goto_0
.end method

.method public final t()Ljava/util/List;
    .locals 1

    .line 1
    iget-object v0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->W:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object p0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->Y:Llw;

    .line 5
    .line 6
    invoke-virtual {p0}, Llw;->A()Ljava/util/List;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-static {p0}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    monitor-exit v0

    .line 15
    return-object p0

    .line 16
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 17
    throw p0

    .line 18
    :catchall_0
    move-exception p0

    .line 19
    goto :goto_0
.end method

.method public final u()V
    .locals 2

    .line 1
    iget-object v0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->W:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-boolean v1, p0, Landroidx/camera/lifecycle/LifecycleCamera;->a0:Z

    .line 5
    .line 6
    if-eqz v1, :cond_0

    .line 7
    .line 8
    monitor-exit v0

    .line 9
    return-void

    .line 10
    :cond_0
    iget-object v1, p0, Landroidx/camera/lifecycle/LifecycleCamera;->X:Ljl1;

    .line 11
    .line 12
    invoke-virtual {p0, v1}, Landroidx/camera/lifecycle/LifecycleCamera;->onStop(Ljl1;)V

    .line 13
    .line 14
    .line 15
    const/4 v1, 0x1

    .line 16
    iput-boolean v1, p0, Landroidx/camera/lifecycle/LifecycleCamera;->a0:Z

    .line 17
    .line 18
    monitor-exit v0

    .line 19
    return-void

    .line 20
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 21
    throw p0

    .line 22
    :catchall_0
    move-exception p0

    .line 23
    goto :goto_0
.end method

.method public final v()V
    .locals 4

    .line 1
    iget-object v0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->W:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object v1, p0, Landroidx/camera/lifecycle/LifecycleCamera;->Y:Llw;

    .line 5
    .line 6
    invoke-virtual {v1}, Llw;->A()Ljava/util/List;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    iget-object v2, p0, Landroidx/camera/lifecycle/LifecycleCamera;->Y:Llw;

    .line 11
    .line 12
    move-object v3, v1

    .line 13
    check-cast v3, Ljava/util/ArrayList;

    .line 14
    .line 15
    invoke-virtual {v2, v3}, Llw;->C(Ljava/util/ArrayList;)V

    .line 16
    .line 17
    .line 18
    const/4 v2, 0x0

    .line 19
    invoke-static {v1, v2}, Landroidx/camera/lifecycle/LifecycleCamera;->x(Ljava/util/List;Lig2;)V

    .line 20
    .line 21
    .line 22
    iput-object v2, p0, Landroidx/camera/lifecycle/LifecycleCamera;->b0:Lmk2;

    .line 23
    .line 24
    iget-object p0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->Y:Llw;

    .line 25
    .line 26
    iget-object v1, p0, Llw;->h0:Ljava/lang/Object;

    .line 27
    .line 28
    monitor-enter v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 29
    :try_start_1
    iput-object v2, p0, Llw;->k0:Lb50;

    .line 30
    .line 31
    monitor-exit v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 32
    :try_start_2
    monitor-exit v0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 33
    return-void

    .line 34
    :goto_0
    :try_start_3
    monitor-exit v1
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 35
    :try_start_4
    throw p0

    .line 36
    :catchall_0
    move-exception p0

    .line 37
    goto :goto_0

    .line 38
    :goto_1
    monitor-exit v0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 39
    throw p0

    .line 40
    :catchall_1
    move-exception p0

    .line 41
    goto :goto_1
.end method

.method public final w()V
    .locals 4

    .line 1
    iget-object v0, p0, Landroidx/camera/lifecycle/LifecycleCamera;->W:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-boolean v1, p0, Landroidx/camera/lifecycle/LifecycleCamera;->a0:Z

    .line 5
    .line 6
    if-nez v1, :cond_0

    .line 7
    .line 8
    monitor-exit v0

    .line 9
    return-void

    .line 10
    :cond_0
    const/4 v1, 0x0

    .line 11
    iput-boolean v1, p0, Landroidx/camera/lifecycle/LifecycleCamera;->a0:Z

    .line 12
    .line 13
    iget-object v2, p0, Landroidx/camera/lifecycle/LifecycleCamera;->X:Ljl1;

    .line 14
    .line 15
    invoke-interface {v2}, Ljl1;->getLifecycle()Lyk1;

    .line 16
    .line 17
    .line 18
    move-result-object v2

    .line 19
    check-cast v2, Landroidx/lifecycle/a;

    .line 20
    .line 21
    iget-object v2, v2, Landroidx/lifecycle/a;->b:Lxk1;

    .line 22
    .line 23
    sget-object v3, Lxk1;->Z:Lxk1;

    .line 24
    .line 25
    invoke-virtual {v2, v3}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 26
    .line 27
    .line 28
    move-result v2

    .line 29
    if-ltz v2, :cond_1

    .line 30
    .line 31
    const/4 v1, 0x1

    .line 32
    :cond_1
    if-eqz v1, :cond_2

    .line 33
    .line 34
    iget-object v1, p0, Landroidx/camera/lifecycle/LifecycleCamera;->X:Ljl1;

    .line 35
    .line 36
    invoke-virtual {p0, v1}, Landroidx/camera/lifecycle/LifecycleCamera;->onStart(Ljl1;)V

    .line 37
    .line 38
    .line 39
    :cond_2
    monitor-exit v0

    .line 40
    return-void

    .line 41
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 42
    throw p0

    .line 43
    :catchall_0
    move-exception p0

    .line 44
    goto :goto_0
.end method
