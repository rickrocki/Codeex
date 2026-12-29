.class public final Ldq3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Luz3;
.implements Lkz1;
.implements Lfz1;
.implements Lbz1;


# instance fields
.field public final synthetic W:B

.field public final X:Ljava/lang/Object;

.field public final Y:Ljava/util/concurrent/Executor;

.field public final Z:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Lif0;Lbz1;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-byte v0, p0, Ldq3;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    new-instance v0, Ljava/lang/Object;

    .line 8
    .line 9
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 10
    .line 11
    .line 12
    iput-object v0, p0, Ldq3;->X:Ljava/lang/Object;

    .line 13
    .line 14
    iput-object p1, p0, Ldq3;->Y:Ljava/util/concurrent/Executor;

    .line 15
    .line 16
    iput-object p2, p0, Ldq3;->Z:Ljava/lang/Object;

    .line 17
    .line 18
    return-void
.end method

.method public constructor <init>(Ljava/util/concurrent/Executor;Lcz1;)V
    .locals 1

    const/4 v0, 0x1

    iput-byte v0, p0, Ldq3;->W:B

    .line 19
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    new-instance v0, Ljava/lang/Object;

    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    iput-object v0, p0, Ldq3;->X:Ljava/lang/Object;

    iput-object p1, p0, Ldq3;->Y:Ljava/util/concurrent/Executor;

    iput-object p2, p0, Ldq3;->Z:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Ljava/util/concurrent/Executor;Lfr2;Lf24;)V
    .locals 1

    const/4 v0, 0x4

    iput-byte v0, p0, Ldq3;->W:B

    .line 22
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Ldq3;->Y:Ljava/util/concurrent/Executor;

    iput-object p2, p0, Ldq3;->X:Ljava/lang/Object;

    iput-object p3, p0, Ldq3;->Z:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Ljava/util/concurrent/Executor;Lfz1;)V
    .locals 1

    const/4 v0, 0x2

    iput-byte v0, p0, Ldq3;->W:B

    .line 20
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    new-instance v0, Ljava/lang/Object;

    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    iput-object v0, p0, Ldq3;->X:Ljava/lang/Object;

    iput-object p1, p0, Ldq3;->Y:Ljava/util/concurrent/Executor;

    iput-object p2, p0, Ldq3;->Z:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Ljava/util/concurrent/Executor;Lkz1;)V
    .locals 1

    const/4 v0, 0x3

    iput-byte v0, p0, Ldq3;->W:B

    .line 21
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    new-instance v0, Ljava/lang/Object;

    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    iput-object v0, p0, Ldq3;->X:Ljava/lang/Object;

    iput-object p1, p0, Ldq3;->Y:Ljava/util/concurrent/Executor;

    iput-object p2, p0, Ldq3;->Z:Ljava/lang/Object;

    return-void
.end method

.method private final c(Ljv2;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljv2;->h()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    iget-object v0, p0, Ldq3;->X:Ljava/lang/Object;

    .line 8
    .line 9
    monitor-enter v0

    .line 10
    :try_start_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 11
    iget-object v0, p0, Ldq3;->Y:Ljava/util/concurrent/Executor;

    .line 12
    .line 13
    new-instance v1, Lyz0;

    .line 14
    .line 15
    const/16 v2, 0x1b

    .line 16
    .line 17
    const/4 v3, 0x0

    .line 18
    invoke-direct {v1, p0, p1, v2, v3}, Lyz0;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 19
    .line 20
    .line 21
    invoke-interface {v0, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 22
    .line 23
    .line 24
    return-void

    .line 25
    :goto_0
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 26
    throw p0

    .line 27
    :catchall_0
    move-exception p0

    .line 28
    goto :goto_0

    .line 29
    :cond_0
    return-void
.end method


# virtual methods
.method public final a(Ljv2;)V
    .locals 4

    .line 1
    iget-byte v0, p0, Ldq3;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    packed-switch v0, :pswitch_data_0

    .line 5
    .line 6
    .line 7
    new-instance v0, Lyz0;

    .line 8
    .line 9
    const/16 v2, 0x1c

    .line 10
    .line 11
    invoke-direct {v0, p0, p1, v2, v1}, Lyz0;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 12
    .line 13
    .line 14
    iget-object p0, p0, Ldq3;->Y:Ljava/util/concurrent/Executor;

    .line 15
    .line 16
    invoke-interface {p0, v0}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    :pswitch_0
    invoke-direct {p0, p1}, Ldq3;->c(Ljv2;)V

    .line 21
    .line 22
    .line 23
    return-void

    .line 24
    :pswitch_1
    invoke-virtual {p1}, Ljv2;->h()Z

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    if-nez v0, :cond_1

    .line 29
    .line 30
    move-object v0, p1

    .line 31
    check-cast v0, Lf24;

    .line 32
    .line 33
    iget-boolean v0, v0, Lf24;->d:Z

    .line 34
    .line 35
    if-nez v0, :cond_1

    .line 36
    .line 37
    iget-object v0, p0, Ldq3;->X:Ljava/lang/Object;

    .line 38
    .line 39
    monitor-enter v0

    .line 40
    :try_start_0
    iget-object v2, p0, Ldq3;->Z:Ljava/lang/Object;

    .line 41
    .line 42
    check-cast v2, Lfz1;

    .line 43
    .line 44
    if-nez v2, :cond_0

    .line 45
    .line 46
    monitor-exit v0

    .line 47
    goto :goto_1

    .line 48
    :cond_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 49
    iget-object v0, p0, Ldq3;->Y:Ljava/util/concurrent/Executor;

    .line 50
    .line 51
    new-instance v2, Lyz0;

    .line 52
    .line 53
    const/16 v3, 0x1a

    .line 54
    .line 55
    invoke-direct {v2, p0, p1, v3, v1}, Lyz0;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 56
    .line 57
    .line 58
    invoke-interface {v0, v2}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 59
    .line 60
    .line 61
    goto :goto_1

    .line 62
    :goto_0
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 63
    throw p0

    .line 64
    :catchall_0
    move-exception p0

    .line 65
    goto :goto_0

    .line 66
    :cond_1
    :goto_1
    return-void

    .line 67
    :pswitch_2
    iget-object v0, p0, Ldq3;->X:Ljava/lang/Object;

    .line 68
    .line 69
    monitor-enter v0

    .line 70
    :try_start_2
    monitor-exit v0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 71
    iget-object v0, p0, Ldq3;->Y:Ljava/util/concurrent/Executor;

    .line 72
    .line 73
    new-instance v2, Lyz0;

    .line 74
    .line 75
    const/16 v3, 0x19

    .line 76
    .line 77
    invoke-direct {v2, p0, p1, v3, v1}, Lyz0;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 78
    .line 79
    .line 80
    invoke-interface {v0, v2}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 81
    .line 82
    .line 83
    return-void

    .line 84
    :goto_2
    :try_start_3
    monitor-exit v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 85
    throw p0

    .line 86
    :catchall_1
    move-exception p0

    .line 87
    goto :goto_2

    .line 88
    :pswitch_3
    check-cast p1, Lf24;

    .line 89
    .line 90
    iget-boolean p1, p1, Lf24;->d:Z

    .line 91
    .line 92
    if-eqz p1, :cond_2

    .line 93
    .line 94
    iget-object p1, p0, Ldq3;->X:Ljava/lang/Object;

    .line 95
    .line 96
    monitor-enter p1

    .line 97
    :try_start_4
    monitor-exit p1
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_3

    .line 98
    iget-object p1, p0, Ldq3;->Y:Ljava/util/concurrent/Executor;

    .line 99
    .line 100
    check-cast p1, Lif0;

    .line 101
    .line 102
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 103
    .line 104
    .line 105
    iget-object v0, p0, Ldq3;->X:Ljava/lang/Object;

    .line 106
    .line 107
    monitor-enter v0

    .line 108
    :try_start_5
    iget-object p0, p0, Ldq3;->Z:Ljava/lang/Object;

    .line 109
    .line 110
    check-cast p0, Lbz1;

    .line 111
    .line 112
    invoke-interface {p0}, Lbz1;->b()V

    .line 113
    .line 114
    .line 115
    monitor-exit v0

    .line 116
    goto :goto_5

    .line 117
    :goto_3
    monitor-exit v0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 118
    throw p0

    .line 119
    :catchall_2
    move-exception p0

    .line 120
    goto :goto_3

    .line 121
    :goto_4
    :try_start_6
    monitor-exit p1
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_3

    .line 122
    throw p0

    .line 123
    :catchall_3
    move-exception p0

    .line 124
    goto :goto_4

    .line 125
    :cond_2
    :goto_5
    return-void

    .line 126
    nop

    .line 127
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final b()V
    .locals 0

    .line 1
    iget-object p0, p0, Ldq3;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lf24;

    .line 4
    .line 5
    invoke-virtual {p0}, Lf24;->k()V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final d(Ljava/lang/Object;)V
    .locals 0

    .line 1
    iget-object p0, p0, Ldq3;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lf24;

    .line 4
    .line 5
    invoke-virtual {p0, p1}, Lf24;->j(Ljava/lang/Object;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final onFailure(Ljava/lang/Exception;)V
    .locals 0

    .line 1
    iget-object p0, p0, Ldq3;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lf24;

    .line 4
    .line 5
    invoke-virtual {p0, p1}, Lf24;->i(Ljava/lang/Exception;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method
