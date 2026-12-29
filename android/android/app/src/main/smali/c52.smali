.class public final Lc52;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lhx1;


# instance fields
.field public final a:Ldt;

.field public final b:Lbu1;

.field public c:Lg52;

.field public final d:Li52;

.field public e:Luz0;

.field public f:Z


# direct methods
.method public constructor <init>(Ldt;Lbu1;Li52;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput-boolean v0, p0, Lc52;->f:Z

    .line 6
    .line 7
    iput-object p1, p0, Lc52;->a:Ldt;

    .line 8
    .line 9
    iput-object p2, p0, Lc52;->b:Lbu1;

    .line 10
    .line 11
    iput-object p3, p0, Lc52;->d:Li52;

    .line 12
    .line 13
    monitor-enter p0

    .line 14
    :try_start_0
    invoke-virtual {p2}, Landroidx/lifecycle/b;->d()Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    check-cast p1, Lg52;

    .line 19
    .line 20
    iput-object p1, p0, Lc52;->c:Lg52;

    .line 21
    .line 22
    monitor-exit p0

    .line 23
    return-void

    .line 24
    :goto_0
    monitor-exit p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 25
    throw p1

    .line 26
    :catchall_0
    move-exception p1

    .line 27
    goto :goto_0
.end method


# virtual methods
.method public final a(Ljava/lang/Object;)V
    .locals 8

    .line 1
    check-cast p1, Lft;

    .line 2
    .line 3
    sget-object v0, Lft;->a0:Lft;

    .line 4
    .line 5
    sget-object v1, Lg52;->W:Lg52;

    .line 6
    .line 7
    if-eq p1, v0, :cond_1

    .line 8
    .line 9
    sget-object v0, Lft;->Y:Lft;

    .line 10
    .line 11
    if-eq p1, v0, :cond_1

    .line 12
    .line 13
    sget-object v0, Lft;->X:Lft;

    .line 14
    .line 15
    if-eq p1, v0, :cond_1

    .line 16
    .line 17
    sget-object v0, Lft;->W:Lft;

    .line 18
    .line 19
    if-eq p1, v0, :cond_1

    .line 20
    .line 21
    sget-object v0, Lft;->b0:Lft;

    .line 22
    .line 23
    if-eq p1, v0, :cond_0

    .line 24
    .line 25
    sget-object v0, Lft;->c0:Lft;

    .line 26
    .line 27
    if-eq p1, v0, :cond_0

    .line 28
    .line 29
    sget-object v0, Lft;->Z:Lft;

    .line 30
    .line 31
    if-ne p1, v0, :cond_2

    .line 32
    .line 33
    :cond_0
    iget-boolean p1, p0, Lc52;->f:Z

    .line 34
    .line 35
    if-nez p1, :cond_2

    .line 36
    .line 37
    iget-object v5, p0, Lc52;->a:Ldt;

    .line 38
    .line 39
    invoke-virtual {p0, v1}, Lc52;->b(Lg52;)V

    .line 40
    .line 41
    .line 42
    new-instance v4, Ljava/util/ArrayList;

    .line 43
    .line 44
    invoke-direct {v4}, Ljava/util/ArrayList;-><init>()V

    .line 45
    .line 46
    .line 47
    const-string p1, "waitForCaptureResult"

    .line 48
    .line 49
    new-instance v0, Lcn;

    .line 50
    .line 51
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 52
    .line 53
    .line 54
    new-instance v1, Lhe2;

    .line 55
    .line 56
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 57
    .line 58
    .line 59
    iput-object v1, v0, Lcn;->c:Lhe2;

    .line 60
    .line 61
    new-instance v1, Lfn;

    .line 62
    .line 63
    invoke-direct {v1, v0}, Lfn;-><init>(Lcn;)V

    .line 64
    .line 65
    .line 66
    iput-object v1, v0, Lcn;->b:Lfn;

    .line 67
    .line 68
    const-class v2, Lc70;

    .line 69
    .line 70
    iput-object v2, v0, Lcn;->a:Ljava/lang/Object;

    .line 71
    .line 72
    :try_start_0
    new-instance v2, Lb52;

    .line 73
    .line 74
    invoke-direct {v2, v0, v5}, Lb52;-><init>(Lcn;Lzs;)V

    .line 75
    .line 76
    .line 77
    invoke-virtual {v4, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 78
    .line 79
    .line 80
    invoke-static {}, Lif0;->a()Lif0;

    .line 81
    .line 82
    .line 83
    move-result-object v3

    .line 84
    invoke-interface {v5, v3, v2}, Ldt;->u(Lif0;Lb52;)V

    .line 85
    .line 86
    .line 87
    iput-object p1, v0, Lcn;->a:Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 88
    .line 89
    goto :goto_0

    .line 90
    :catch_0
    move-exception v0

    .line 91
    move-object p1, v0

    .line 92
    invoke-virtual {v1, p1}, Lfn;->b(Ljava/lang/Throwable;)Z

    .line 93
    .line 94
    .line 95
    :goto_0
    invoke-static {v1}, Luz0;->b(Lom1;)Luz0;

    .line 96
    .line 97
    .line 98
    move-result-object p1

    .line 99
    new-instance v0, La52;

    .line 100
    .line 101
    invoke-direct {v0, p0}, La52;-><init>(Lc52;)V

    .line 102
    .line 103
    .line 104
    invoke-static {}, Lif0;->a()Lif0;

    .line 105
    .line 106
    .line 107
    move-result-object v1

    .line 108
    invoke-static {p1, v0, v1}, Lxf2;->h(Lom1;Lmb;Ljava/util/concurrent/Executor;)Lrz;

    .line 109
    .line 110
    .line 111
    move-result-object p1

    .line 112
    new-instance v0, La52;

    .line 113
    .line 114
    invoke-direct {v0, p0}, La52;-><init>(Lc52;)V

    .line 115
    .line 116
    .line 117
    invoke-static {}, Lif0;->a()Lif0;

    .line 118
    .line 119
    .line 120
    move-result-object v1

    .line 121
    new-instance v2, Leo2;

    .line 122
    .line 123
    const/16 v3, 0xf

    .line 124
    .line 125
    invoke-direct {v2, v0, v3}, Leo2;-><init>(Ljava/lang/Object;B)V

    .line 126
    .line 127
    .line 128
    invoke-static {p1, v2, v1}, Lxf2;->h(Lom1;Lmb;Ljava/util/concurrent/Executor;)Lrz;

    .line 129
    .line 130
    .line 131
    move-result-object p1

    .line 132
    iput-object p1, p0, Lc52;->e:Luz0;

    .line 133
    .line 134
    new-instance v2, Lag3;

    .line 135
    .line 136
    const/16 v6, 0x19

    .line 137
    .line 138
    const/4 v7, 0x0

    .line 139
    move-object v3, p0

    .line 140
    invoke-direct/range {v2 .. v7}, Lag3;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 141
    .line 142
    .line 143
    invoke-static {}, Lif0;->a()Lif0;

    .line 144
    .line 145
    .line 146
    move-result-object p0

    .line 147
    invoke-static {p1, v2, p0}, Lxf2;->a(Lom1;Ltz0;Ljava/util/concurrent/Executor;)V

    .line 148
    .line 149
    .line 150
    const/4 p0, 0x1

    .line 151
    iput-boolean p0, v3, Lc52;->f:Z

    .line 152
    .line 153
    return-void

    .line 154
    :cond_1
    move-object v3, p0

    .line 155
    invoke-virtual {v3, v1}, Lc52;->b(Lg52;)V

    .line 156
    .line 157
    .line 158
    iget-boolean p0, v3, Lc52;->f:Z

    .line 159
    .line 160
    if-eqz p0, :cond_2

    .line 161
    .line 162
    const/4 p0, 0x0

    .line 163
    iput-boolean p0, v3, Lc52;->f:Z

    .line 164
    .line 165
    iget-object p1, v3, Lc52;->e:Luz0;

    .line 166
    .line 167
    if-eqz p1, :cond_2

    .line 168
    .line 169
    invoke-interface {p1, p0}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 170
    .line 171
    .line 172
    const/4 p0, 0x0

    .line 173
    iput-object p0, v3, Lc52;->e:Luz0;

    .line 174
    .line 175
    :cond_2
    return-void
.end method

.method public final b(Lg52;)V
    .locals 3

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-object v0, p0, Lc52;->c:Lg52;

    .line 3
    .line 4
    invoke-virtual {v0, p1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    monitor-exit p0

    .line 11
    return-void

    .line 12
    :cond_0
    iput-object p1, p0, Lc52;->c:Lg52;

    .line 13
    .line 14
    monitor-exit p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 15
    const-string v0, "StreamStateObserver"

    .line 16
    .line 17
    new-instance v1, Ljava/lang/StringBuilder;

    .line 18
    .line 19
    const-string v2, "Update Preview stream state to "

    .line 20
    .line 21
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object v1

    .line 31
    invoke-static {v0, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    iget-object p0, p0, Lc52;->b:Lbu1;

    .line 35
    .line 36
    invoke-virtual {p0, p1}, Lbu1;->k(Ljava/lang/Object;)V

    .line 37
    .line 38
    .line 39
    return-void

    .line 40
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 41
    throw p1

    .line 42
    :catchall_0
    move-exception p1

    .line 43
    goto :goto_0
.end method

.method public final onError(Ljava/lang/Throwable;)V
    .locals 1

    .line 1
    iget-object p1, p0, Lc52;->e:Luz0;

    .line 2
    .line 3
    if-eqz p1, :cond_0

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    invoke-interface {p1, v0}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 7
    .line 8
    .line 9
    const/4 p1, 0x0

    .line 10
    iput-object p1, p0, Lc52;->e:Luz0;

    .line 11
    .line 12
    :cond_0
    sget-object p1, Lg52;->W:Lg52;

    .line 13
    .line 14
    invoke-virtual {p0, p1}, Lc52;->b(Lg52;)V

    .line 15
    .line 16
    .line 17
    return-void
.end method
