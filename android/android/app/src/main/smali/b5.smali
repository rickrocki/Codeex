.class public final Lb5;
.super Landroid/hardware/camera2/CameraDevice$StateCallback;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ljava/lang/String;

.field public final b:Lot;

.field public final c:I

.field public final d:J

.field public final e:Leu2;

.field public final f:Lvp;

.field public final g:Lcp;

.field public final h:Laq;

.field public final i:Leq;

.field public final j:Lbx2;

.field public final k:Lmc;

.field public final l:Landroid/hardware/camera2/CameraDevice$StateCallback;

.field public final m:Lmj3;

.field public final n:I

.field public final o:Ljava/lang/Object;

.field public p:Z

.field public q:Lz4;

.field public r:Z

.field public final s:Ljava/util/concurrent/CountDownLatch;

.field public final t:J

.field public u:Lqx2;

.field public final v:Lso2;


# direct methods
.method public constructor <init>(Ljava/lang/String;Lot;IJLeu2;Lvp;Lcp;Laq;Leq;Lbx2;Lmc;Landroid/hardware/camera2/CameraDevice$StateCallback;Lmj3;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-virtual {p10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    invoke-virtual {p11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    invoke-virtual {p12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    invoke-direct {p0}, Landroid/hardware/camera2/CameraDevice$StateCallback;-><init>()V

    .line 29
    .line 30
    .line 31
    iput-object p1, p0, Lb5;->a:Ljava/lang/String;

    .line 32
    .line 33
    iput-object p2, p0, Lb5;->b:Lot;

    .line 34
    .line 35
    iput p3, p0, Lb5;->c:I

    .line 36
    .line 37
    iput-wide p4, p0, Lb5;->d:J

    .line 38
    .line 39
    iput-object p6, p0, Lb5;->e:Leu2;

    .line 40
    .line 41
    iput-object p7, p0, Lb5;->f:Lvp;

    .line 42
    .line 43
    iput-object p8, p0, Lb5;->g:Lcp;

    .line 44
    .line 45
    iput-object p9, p0, Lb5;->h:Laq;

    .line 46
    .line 47
    iput-object p10, p0, Lb5;->i:Leq;

    .line 48
    .line 49
    iput-object p11, p0, Lb5;->j:Lbx2;

    .line 50
    .line 51
    iput-object p12, p0, Lb5;->k:Lmc;

    .line 52
    .line 53
    iput-object p13, p0, Lb5;->l:Landroid/hardware/camera2/CameraDevice$StateCallback;

    .line 54
    .line 55
    iput-object p14, p0, Lb5;->m:Lmj3;

    .line 56
    .line 57
    sget-object p2, Li83;->b:Lwb;

    .line 58
    .line 59
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 60
    .line 61
    .line 62
    sget-object p6, Lwb;->b:Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;

    .line 63
    .line 64
    invoke-virtual {p6, p2}, Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;->incrementAndGet(Ljava/lang/Object;)I

    .line 65
    .line 66
    .line 67
    move-result p2

    .line 68
    iput p2, p0, Lb5;->n:I

    .line 69
    .line 70
    new-instance p2, Ljava/lang/Object;

    .line 71
    .line 72
    invoke-direct {p2}, Ljava/lang/Object;-><init>()V

    .line 73
    .line 74
    .line 75
    iput-object p2, p0, Lb5;->o:Ljava/lang/Object;

    .line 76
    .line 77
    new-instance p2, Ljava/util/concurrent/CountDownLatch;

    .line 78
    .line 79
    const/4 p6, 0x1

    .line 80
    invoke-direct {p2, p6}, Ljava/util/concurrent/CountDownLatch;-><init>(I)V

    .line 81
    .line 82
    .line 83
    iput-object p2, p0, Lb5;->s:Ljava/util/concurrent/CountDownLatch;

    .line 84
    .line 85
    sget-object p2, Lqv;->a:Lqv;

    .line 86
    .line 87
    invoke-static {p2}, Lxi3;->a(Ljava/lang/Object;)Lso2;

    .line 88
    .line 89
    .line 90
    move-result-object p2

    .line 91
    iput-object p2, p0, Lb5;->v:Lso2;

    .line 92
    .line 93
    invoke-static {p1}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 94
    .line 95
    .line 96
    move-result-object p1

    .line 97
    const-string p2, "Opening "

    .line 98
    .line 99
    invoke-virtual {p2, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object p1

    .line 103
    const-string p2, "CXCP"

    .line 104
    .line 105
    invoke-static {p2, p1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 106
    .line 107
    .line 108
    if-eq p3, p6, :cond_0

    .line 109
    .line 110
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 111
    .line 112
    .line 113
    move-result-wide p4

    .line 114
    :cond_0
    iput-wide p4, p0, Lb5;->t:J

    .line 115
    .line 116
    return-void
.end method

.method public static f(Laq;Ljava/lang/String;Lbs;)Z
    .locals 2

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object v0, p0, Laq;->b:Lnq2;

    .line 8
    .line 9
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 13
    .line 14
    const/16 v1, 0x1d

    .line 15
    .line 16
    if-ge v0, v1, :cond_0

    .line 17
    .line 18
    sget-object v0, Lot;->i:Lnt;

    .line 19
    .line 20
    iget-object p0, p0, Laq;->a:Lzp;

    .line 21
    .line 22
    invoke-virtual {p0, p1}, Lzp;->a(Ljava/lang/String;)Lot;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    invoke-static {p0}, Lnt;->g(Lot;)Z

    .line 30
    .line 31
    .line 32
    move-result p0

    .line 33
    if-eqz p0, :cond_0

    .line 34
    .line 35
    if-nez p2, :cond_0

    .line 36
    .line 37
    const/4 p0, 0x1

    .line 38
    return p0

    .line 39
    :cond_0
    const/4 p0, 0x0

    .line 40
    return p0
.end method


# virtual methods
.method public final a(Lq60;)Ljava/lang/Object;
    .locals 4

    .line 1
    instance-of v0, p1, La5;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p1

    .line 6
    check-cast v0, La5;

    .line 7
    .line 8
    iget v1, v0, La5;->Y:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, La5;->Y:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, La5;

    .line 21
    .line 22
    invoke-direct {v0, p0, p1}, La5;-><init>(Lb5;Lq60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p1, v0, La5;->W:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, La5;->Y:I

    .line 28
    .line 29
    const/4 v2, 0x0

    .line 30
    const/4 v3, 0x1

    .line 31
    if-eqz v1, :cond_2

    .line 32
    .line 33
    if-ne v1, v3, :cond_1

    .line 34
    .line 35
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 36
    .line 37
    .line 38
    goto :goto_1

    .line 39
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 40
    .line 41
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 42
    .line 43
    .line 44
    return-object v2

    .line 45
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 46
    .line 47
    .line 48
    new-instance p1, Ls2;

    .line 49
    .line 50
    const/4 v1, 0x2

    .line 51
    invoke-direct {p1, v1, v2, v3}, Ls2;-><init>(ILq60;B)V

    .line 52
    .line 53
    .line 54
    iput v3, v0, La5;->Y:I

    .line 55
    .line 56
    iget-object p0, p0, Lb5;->v:Lso2;

    .line 57
    .line 58
    invoke-static {p0, p1, v0}, Ld14;->b(Lit0;Lkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    sget-object p1, Lq70;->W:Lq70;

    .line 63
    .line 64
    if-ne p0, p1, :cond_3

    .line 65
    .line 66
    return-object p1

    .line 67
    :cond_3
    :goto_1
    sget-object p0, Ln13;->a:Ln13;

    .line 68
    .line 69
    return-object p0
.end method

.method public final b()V
    .locals 5

    .line 1
    iget-object v0, p0, Lb5;->v:Lso2;

    .line 2
    .line 3
    invoke-virtual {v0}, Lso2;->h()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, Lcv;

    .line 8
    .line 9
    instance-of v1, v0, Lhv;

    .line 10
    .line 11
    const/4 v2, 0x0

    .line 12
    if-eqz v1, :cond_0

    .line 13
    .line 14
    check-cast v0, Lhv;

    .line 15
    .line 16
    iget-object v0, v0, Lhv;->a:Lzr;

    .line 17
    .line 18
    goto :goto_0

    .line 19
    :cond_0
    move-object v0, v2

    .line 20
    :goto_0
    if-eqz v0, :cond_1

    .line 21
    .line 22
    const-class v1, Landroid/hardware/camera2/CameraDevice;

    .line 23
    .line 24
    invoke-interface {v0, v1}, Le23;->c(Ljava/lang/Class;)Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    check-cast v0, Landroid/hardware/camera2/CameraDevice;

    .line 29
    .line 30
    goto :goto_1

    .line 31
    :cond_1
    move-object v0, v2

    .line 32
    :goto_1
    new-instance v1, Lz4;

    .line 33
    .line 34
    sget-object v3, Lz10;->W:Lz10;

    .line 35
    .line 36
    const/16 v4, 0xe

    .line 37
    .line 38
    invoke-direct {v1, v3, v2, v2, v4}, Lz4;-><init>(Lz10;Lbs;Ljava/lang/Exception;I)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {p0, v0, v1}, Lb5;->c(Landroid/hardware/camera2/CameraDevice;Lz4;)V

    .line 42
    .line 43
    .line 44
    return-void
.end method

.method public final c(Landroid/hardware/camera2/CameraDevice;Lz4;)V
    .locals 10

    .line 1
    iget-object v0, p0, Lb5;->v:Lso2;

    .line 2
    .line 3
    invoke-virtual {v0}, Lso2;->h()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, Lcv;

    .line 8
    .line 9
    instance-of v1, v0, Lhv;

    .line 10
    .line 11
    const/4 v2, 0x0

    .line 12
    if-eqz v1, :cond_0

    .line 13
    .line 14
    check-cast v0, Lhv;

    .line 15
    .line 16
    iget-object v0, v0, Lhv;->a:Lzr;

    .line 17
    .line 18
    move-object v4, v0

    .line 19
    goto :goto_0

    .line 20
    :cond_0
    move-object v4, v2

    .line 21
    :goto_0
    iget-object v1, p0, Lb5;->o:Ljava/lang/Object;

    .line 22
    .line 23
    monitor-enter v1

    .line 24
    :try_start_0
    iget-object v0, p0, Lb5;->q:Lz4;

    .line 25
    .line 26
    if-nez v0, :cond_1

    .line 27
    .line 28
    iput-object p2, p0, Lb5;->q:Lz4;

    .line 29
    .line 30
    iget-boolean v0, p0, Lb5;->p:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 31
    .line 32
    if-eqz v0, :cond_2

    .line 33
    .line 34
    :cond_1
    move-object p2, v2

    .line 35
    :cond_2
    monitor-exit v1

    .line 36
    if-eqz p2, :cond_7

    .line 37
    .line 38
    iget-object v0, p2, Lz4;->c:Lbs;

    .line 39
    .line 40
    const/4 v1, 0x0

    .line 41
    if-eqz v0, :cond_3

    .line 42
    .line 43
    iget-object v3, p2, Lz4;->a:Lz10;

    .line 44
    .line 45
    sget-object v5, Lz10;->b0:Lz10;

    .line 46
    .line 47
    if-eq v3, v5, :cond_3

    .line 48
    .line 49
    iget-object v3, p0, Lb5;->f:Lvp;

    .line 50
    .line 51
    iget-object v5, p0, Lb5;->a:Ljava/lang/String;

    .line 52
    .line 53
    iget v0, v0, Lbs;->a:I

    .line 54
    .line 55
    invoke-virtual {v3, v0, v5, v1}, Lvp;->a(ILjava/lang/String;Z)V

    .line 56
    .line 57
    .line 58
    :cond_3
    iget-object v0, p0, Lb5;->v:Lso2;

    .line 59
    .line 60
    new-instance v3, Lgv;

    .line 61
    .line 62
    iget-object v5, p2, Lz4;->c:Lbs;

    .line 63
    .line 64
    invoke-direct {v3, v5}, Lgv;-><init>(Lbs;)V

    .line 65
    .line 66
    .line 67
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 68
    .line 69
    .line 70
    invoke-virtual {v0, v2, v3}, Lso2;->j(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 71
    .line 72
    .line 73
    iget-object v0, p2, Lz4;->a:Lz10;

    .line 74
    .line 75
    sget-object v3, Lz10;->Y:Lz10;

    .line 76
    .line 77
    if-eq v0, v3, :cond_6

    .line 78
    .line 79
    iget-object v0, p0, Lb5;->h:Laq;

    .line 80
    .line 81
    iget-object v3, p0, Lb5;->a:Ljava/lang/String;

    .line 82
    .line 83
    iget-object v5, p2, Lz4;->c:Lbs;

    .line 84
    .line 85
    invoke-static {v0, v3, v5}, Lb5;->f(Laq;Ljava/lang/String;Lbs;)Z

    .line 86
    .line 87
    .line 88
    move-result v5

    .line 89
    const/4 v6, 0x1

    .line 90
    if-eqz v5, :cond_4

    .line 91
    .line 92
    invoke-virtual {v0, v3}, Laq;->a(Ljava/lang/String;)Z

    .line 93
    .line 94
    .line 95
    move-result v0

    .line 96
    if-eqz v0, :cond_4

    .line 97
    .line 98
    move v8, v6

    .line 99
    goto :goto_1

    .line 100
    :cond_4
    move v8, v1

    .line 101
    :goto_1
    if-eqz v8, :cond_5

    .line 102
    .line 103
    iget-object v1, p0, Lb5;->o:Ljava/lang/Object;

    .line 104
    .line 105
    monitor-enter v1

    .line 106
    :try_start_1
    iput-boolean v6, p0, Lb5;->r:Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 107
    .line 108
    monitor-exit v1

    .line 109
    goto :goto_2

    .line 110
    :catchall_0
    move-exception v0

    .line 111
    move-object p0, v0

    .line 112
    monitor-exit v1

    .line 113
    throw p0

    .line 114
    :cond_5
    :goto_2
    iget-object v3, p0, Lb5;->g:Lcp;

    .line 115
    .line 116
    iget-object v7, p0, Lb5;->k:Lmc;

    .line 117
    .line 118
    iget-object v0, p0, Lb5;->h:Laq;

    .line 119
    .line 120
    iget-object v1, p0, Lb5;->a:Ljava/lang/String;

    .line 121
    .line 122
    iget-object v5, p2, Lz4;->c:Lbs;

    .line 123
    .line 124
    invoke-static {v0, v1, v5}, Lb5;->f(Laq;Ljava/lang/String;Lbs;)Z

    .line 125
    .line 126
    .line 127
    move-result v9

    .line 128
    move-object v6, p0

    .line 129
    move-object v5, p1

    .line 130
    invoke-virtual/range {v3 .. v9}, Lcp;->a(Lzr;Landroid/hardware/camera2/CameraDevice;Lb5;Lmc;ZZ)V

    .line 131
    .line 132
    .line 133
    goto :goto_3

    .line 134
    :cond_6
    move-object v6, p0

    .line 135
    :goto_3
    iget-object p0, v6, Lb5;->v:Lso2;

    .line 136
    .line 137
    invoke-virtual {v6, p2}, Lb5;->d(Lz4;)Lfv;

    .line 138
    .line 139
    .line 140
    move-result-object p1

    .line 141
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 142
    .line 143
    .line 144
    invoke-virtual {p0, v2, p1}, Lso2;->j(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 145
    .line 146
    .line 147
    :cond_7
    return-void

    .line 148
    :catchall_1
    move-exception v0

    .line 149
    move-object p0, v0

    .line 150
    monitor-exit v1

    .line 151
    throw p0
.end method

.method public final d(Lz4;)Lfv;
    .locals 18

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    iget-object v2, v0, Lb5;->e:Leu2;

    .line 6
    .line 7
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 11
    .line 12
    .line 13
    move-result-wide v2

    .line 14
    iget-object v4, v0, Lb5;->u:Lqx2;

    .line 15
    .line 16
    iget-wide v5, v1, Lz4;->b:J

    .line 17
    .line 18
    sget-object v7, Lwi0;->X:Lwi0;

    .line 19
    .line 20
    if-eqz v4, :cond_0

    .line 21
    .line 22
    iget-wide v8, v4, Lqx2;->a:J

    .line 23
    .line 24
    sget-object v4, Lti0;->X:La24;

    .line 25
    .line 26
    iget-wide v10, v0, Lb5;->d:J

    .line 27
    .line 28
    sub-long v10, v8, v10

    .line 29
    .line 30
    invoke-static {v10, v11, v7}, Lrz3;->g(JLwi0;)J

    .line 31
    .line 32
    .line 33
    move-result-wide v10

    .line 34
    new-instance v4, Lti0;

    .line 35
    .line 36
    invoke-direct {v4, v10, v11}, Lti0;-><init>(J)V

    .line 37
    .line 38
    .line 39
    iget-wide v10, v0, Lb5;->t:J

    .line 40
    .line 41
    sub-long v10, v8, v10

    .line 42
    .line 43
    invoke-static {v10, v11, v7}, Lrz3;->g(JLwi0;)J

    .line 44
    .line 45
    .line 46
    move-result-wide v10

    .line 47
    new-instance v12, Lti0;

    .line 48
    .line 49
    invoke-direct {v12, v10, v11}, Lti0;-><init>(J)V

    .line 50
    .line 51
    .line 52
    sub-long v8, v5, v8

    .line 53
    .line 54
    invoke-static {v8, v9, v7}, Lrz3;->g(JLwi0;)J

    .line 55
    .line 56
    .line 57
    move-result-wide v8

    .line 58
    new-instance v10, Lti0;

    .line 59
    .line 60
    invoke-direct {v10, v8, v9}, Lti0;-><init>(J)V

    .line 61
    .line 62
    .line 63
    move-object v15, v10

    .line 64
    move-object v14, v12

    .line 65
    move-object v12, v4

    .line 66
    goto :goto_0

    .line 67
    :cond_0
    const/4 v4, 0x0

    .line 68
    move-object v12, v4

    .line 69
    move-object v14, v12

    .line 70
    move-object v15, v14

    .line 71
    :goto_0
    sget-object v4, Lti0;->X:La24;

    .line 72
    .line 73
    sub-long/2addr v2, v5

    .line 74
    invoke-static {v2, v3, v7}, Lrz3;->g(JLwi0;)J

    .line 75
    .line 76
    .line 77
    move-result-wide v2

    .line 78
    iget-object v10, v1, Lz4;->a:Lz10;

    .line 79
    .line 80
    iget v4, v0, Lb5;->c:I

    .line 81
    .line 82
    add-int/lit8 v4, v4, -0x1

    .line 83
    .line 84
    iget-object v5, v1, Lz4;->c:Lbs;

    .line 85
    .line 86
    iget-object v13, v1, Lz4;->d:Ljava/lang/Throwable;

    .line 87
    .line 88
    new-instance v8, Lfv;

    .line 89
    .line 90
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 91
    .line 92
    .line 93
    move-result-object v11

    .line 94
    new-instance v1, Lti0;

    .line 95
    .line 96
    invoke-direct {v1, v2, v3}, Lti0;-><init>(J)V

    .line 97
    .line 98
    .line 99
    iget-object v9, v0, Lb5;->a:Ljava/lang/String;

    .line 100
    .line 101
    move-object/from16 v16, v1

    .line 102
    .line 103
    move-object/from16 v17, v5

    .line 104
    .line 105
    invoke-direct/range {v8 .. v17}, Lfv;-><init>(Ljava/lang/String;Lz10;Ljava/lang/Integer;Lti0;Ljava/lang/Throwable;Lti0;Lti0;Lti0;Lbs;)V

    .line 106
    .line 107
    .line 108
    return-object v8
.end method

.method public final e(Landroid/hardware/camera2/CameraDevice;)V
    .locals 4

    .line 1
    iget-object v0, p0, Lb5;->a:Ljava/lang/String;

    .line 2
    .line 3
    invoke-static {v0}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    const-string v1, "#onFinalized"

    .line 8
    .line 9
    invoke-virtual {v0, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-static {v0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    new-instance v0, Ljava/lang/StringBuilder;

    .line 17
    .line 18
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 19
    .line 20
    .line 21
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    const-string v1, ": onFinalized"

    .line 25
    .line 26
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    const-string v1, "CXCP"

    .line 34
    .line 35
    invoke-static {v1, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 36
    .line 37
    .line 38
    new-instance v0, Lz4;

    .line 39
    .line 40
    const/4 v1, 0x0

    .line 41
    const/16 v2, 0xe

    .line 42
    .line 43
    sget-object v3, Lz10;->Y:Lz10;

    .line 44
    .line 45
    invoke-direct {v0, v3, v1, v1, v2}, Lz4;-><init>(Lz10;Lbs;Ljava/lang/Exception;I)V

    .line 46
    .line 47
    .line 48
    invoke-virtual {p0, p1, v0}, Lb5;->c(Landroid/hardware/camera2/CameraDevice;Lz4;)V

    .line 49
    .line 50
    .line 51
    iget-object v0, p0, Lb5;->l:Landroid/hardware/camera2/CameraDevice$StateCallback;

    .line 52
    .line 53
    if-eqz v0, :cond_0

    .line 54
    .line 55
    invoke-virtual {v0, p1}, Landroid/hardware/camera2/CameraDevice$StateCallback;->onClosed(Landroid/hardware/camera2/CameraDevice;)V

    .line 56
    .line 57
    .line 58
    :cond_0
    invoke-virtual {p1}, Landroid/hardware/camera2/CameraDevice;->getId()Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object p1

    .line 62
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 63
    .line 64
    .line 65
    invoke-static {p1}, Lws;->a(Ljava/lang/String;)V

    .line 66
    .line 67
    .line 68
    iget-object p0, p0, Lb5;->i:Leq;

    .line 69
    .line 70
    invoke-virtual {p0, p1}, Leq;->a(Ljava/lang/String;)V

    .line 71
    .line 72
    .line 73
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 74
    .line 75
    .line 76
    return-void
.end method

.method public final onClosed(Landroid/hardware/camera2/CameraDevice;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/hardware/camera2/CameraDevice;->getId()Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    iget-object v1, p0, Lb5;->a:Ljava/lang/String;

    .line 9
    .line 10
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-eqz v0, :cond_1

    .line 15
    .line 16
    const-string v0, "CXCP"

    .line 17
    .line 18
    iget-object v1, p0, Lb5;->a:Ljava/lang/String;

    .line 19
    .line 20
    invoke-static {v1}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    const-string v2, ": onClosed"

    .line 25
    .line 26
    invoke-virtual {v1, v2}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object v1

    .line 30
    invoke-static {v0, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 31
    .line 32
    .line 33
    iget-object v0, p0, Lb5;->s:Ljava/util/concurrent/CountDownLatch;

    .line 34
    .line 35
    invoke-virtual {v0}, Ljava/util/concurrent/CountDownLatch;->countDown()V

    .line 36
    .line 37
    .line 38
    iget-object v0, p0, Lb5;->o:Ljava/lang/Object;

    .line 39
    .line 40
    monitor-enter v0

    .line 41
    :try_start_0
    iget-boolean v1, p0, Lb5;->r:Z

    .line 42
    .line 43
    if-eqz v1, :cond_0

    .line 44
    .line 45
    const-string p1, "CXCP"

    .line 46
    .line 47
    new-instance v1, Ljava/lang/StringBuilder;

    .line 48
    .line 49
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 50
    .line 51
    .line 52
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 53
    .line 54
    .line 55
    const-string p0, "#onClosed: Delaying finalizing."

    .line 56
    .line 57
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 58
    .line 59
    .line 60
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object p0

    .line 64
    invoke-static {p1, p0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 65
    .line 66
    .line 67
    monitor-exit v0

    .line 68
    return-void

    .line 69
    :cond_0
    monitor-exit v0

    .line 70
    invoke-virtual {p0, p1}, Lb5;->e(Landroid/hardware/camera2/CameraDevice;)V

    .line 71
    .line 72
    .line 73
    return-void

    .line 74
    :catchall_0
    move-exception p0

    .line 75
    monitor-exit v0

    .line 76
    throw p0

    .line 77
    :cond_1
    const-string p0, "Check failed."

    .line 78
    .line 79
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 80
    .line 81
    .line 82
    return-void
.end method

.method public final onDisconnected(Landroid/hardware/camera2/CameraDevice;)V
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/hardware/camera2/CameraDevice;->getId()Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    iget-object v1, p0, Lb5;->a:Ljava/lang/String;

    .line 9
    .line 10
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-eqz v0, :cond_1

    .line 15
    .line 16
    invoke-static {v1}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    const-string v2, "#onDisconnected"

    .line 21
    .line 22
    invoke-virtual {v0, v2}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    invoke-static {v0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    invoke-static {v1}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    const-string v1, ": onDisconnected"

    .line 34
    .line 35
    invoke-virtual {v0, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object v0

    .line 39
    const-string v1, "CXCP"

    .line 40
    .line 41
    invoke-static {v1, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 42
    .line 43
    .line 44
    iget-object v0, p0, Lb5;->s:Ljava/util/concurrent/CountDownLatch;

    .line 45
    .line 46
    invoke-virtual {v0}, Ljava/util/concurrent/CountDownLatch;->countDown()V

    .line 47
    .line 48
    .line 49
    new-instance v0, Lz4;

    .line 50
    .line 51
    new-instance v1, Lbs;

    .line 52
    .line 53
    const/4 v2, 0x6

    .line 54
    invoke-direct {v1, v2}, Lbs;-><init>(I)V

    .line 55
    .line 56
    .line 57
    const/4 v2, 0x0

    .line 58
    const/16 v3, 0xa

    .line 59
    .line 60
    sget-object v4, Lz10;->Z:Lz10;

    .line 61
    .line 62
    invoke-direct {v0, v4, v1, v2, v3}, Lz4;-><init>(Lz10;Lbs;Ljava/lang/Exception;I)V

    .line 63
    .line 64
    .line 65
    invoke-virtual {p0, p1, v0}, Lb5;->c(Landroid/hardware/camera2/CameraDevice;Lz4;)V

    .line 66
    .line 67
    .line 68
    iget-object p0, p0, Lb5;->l:Landroid/hardware/camera2/CameraDevice$StateCallback;

    .line 69
    .line 70
    if-eqz p0, :cond_0

    .line 71
    .line 72
    invoke-virtual {p0, p1}, Landroid/hardware/camera2/CameraDevice$StateCallback;->onDisconnected(Landroid/hardware/camera2/CameraDevice;)V

    .line 73
    .line 74
    .line 75
    :cond_0
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 76
    .line 77
    .line 78
    return-void

    .line 79
    :cond_1
    const-string p0, "Check failed."

    .line 80
    .line 81
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 82
    .line 83
    .line 84
    return-void
.end method

.method public final onError(Landroid/hardware/camera2/CameraDevice;I)V
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/hardware/camera2/CameraDevice;->getId()Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    iget-object v1, p0, Lb5;->a:Ljava/lang/String;

    .line 9
    .line 10
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-eqz v0, :cond_2

    .line 15
    .line 16
    invoke-static {v1}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    new-instance v2, Ljava/lang/StringBuilder;

    .line 21
    .line 22
    invoke-direct {v2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const-string v0, "#onError-"

    .line 26
    .line 27
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v2, p2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    invoke-static {v0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 38
    .line 39
    .line 40
    const/4 v0, 0x1

    .line 41
    if-eq p2, v0, :cond_0

    .line 42
    .line 43
    const/4 v0, 0x2

    .line 44
    if-eq p2, v0, :cond_0

    .line 45
    .line 46
    const/4 v0, 0x3

    .line 47
    if-eq p2, v0, :cond_0

    .line 48
    .line 49
    const/4 v0, 0x4

    .line 50
    if-eq p2, v0, :cond_0

    .line 51
    .line 52
    const/4 v0, 0x5

    .line 53
    if-eq p2, v0, :cond_0

    .line 54
    .line 55
    const-string p0, "Unexpected StateCallback error code: "

    .line 56
    .line 57
    invoke-static {p2, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 62
    .line 63
    .line 64
    return-void

    .line 65
    :cond_0
    invoke-static {v1}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object v1

    .line 69
    invoke-static {v0}, Lbs;->a(I)Ljava/lang/String;

    .line 70
    .line 71
    .line 72
    move-result-object v2

    .line 73
    const-string v3, ": onError "

    .line 74
    .line 75
    const-string v4, "CXCP"

    .line 76
    .line 77
    invoke-static {v1, v3, v2, v4}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 78
    .line 79
    .line 80
    iget-object v1, p0, Lb5;->s:Ljava/util/concurrent/CountDownLatch;

    .line 81
    .line 82
    invoke-virtual {v1}, Ljava/util/concurrent/CountDownLatch;->countDown()V

    .line 83
    .line 84
    .line 85
    new-instance v1, Lz4;

    .line 86
    .line 87
    new-instance v2, Lbs;

    .line 88
    .line 89
    invoke-direct {v2, v0}, Lbs;-><init>(I)V

    .line 90
    .line 91
    .line 92
    const/4 v0, 0x0

    .line 93
    const/16 v3, 0xa

    .line 94
    .line 95
    sget-object v4, Lz10;->a0:Lz10;

    .line 96
    .line 97
    invoke-direct {v1, v4, v2, v0, v3}, Lz4;-><init>(Lz10;Lbs;Ljava/lang/Exception;I)V

    .line 98
    .line 99
    .line 100
    invoke-virtual {p0, p1, v1}, Lb5;->c(Landroid/hardware/camera2/CameraDevice;Lz4;)V

    .line 101
    .line 102
    .line 103
    iget-object p0, p0, Lb5;->l:Landroid/hardware/camera2/CameraDevice$StateCallback;

    .line 104
    .line 105
    if-eqz p0, :cond_1

    .line 106
    .line 107
    invoke-virtual {p0, p1, p2}, Landroid/hardware/camera2/CameraDevice$StateCallback;->onError(Landroid/hardware/camera2/CameraDevice;I)V

    .line 108
    .line 109
    .line 110
    :cond_1
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 111
    .line 112
    .line 113
    return-void

    .line 114
    :cond_2
    const-string p0, "Check failed."

    .line 115
    .line 116
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 117
    .line 118
    .line 119
    return-void
.end method

.method public final onOpened(Landroid/hardware/camera2/CameraDevice;)V
    .locals 17

    .line 1
    move-object/from16 v3, p0

    .line 2
    .line 3
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual/range {p1 .. p1}, Landroid/hardware/camera2/CameraDevice;->getId()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    iget-object v1, v3, Lb5;->a:Ljava/lang/String;

    .line 11
    .line 12
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    if-eqz v0, :cond_a

    .line 17
    .line 18
    iget-object v0, v3, Lb5;->e:Leu2;

    .line 19
    .line 20
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 24
    .line 25
    .line 26
    move-result-wide v0

    .line 27
    new-instance v2, Lqx2;

    .line 28
    .line 29
    invoke-direct {v2, v0, v1}, Lqx2;-><init>(J)V

    .line 30
    .line 31
    .line 32
    iput-object v2, v3, Lb5;->u:Lqx2;

    .line 33
    .line 34
    iget-object v2, v3, Lb5;->a:Ljava/lang/String;

    .line 35
    .line 36
    invoke-static {v2}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object v2

    .line 40
    const-string v4, "#onOpened"

    .line 41
    .line 42
    invoke-virtual {v2, v4}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object v2

    .line 46
    invoke-static {v2}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 47
    .line 48
    .line 49
    const-string v2, "CXCP"

    .line 50
    .line 51
    iget-wide v4, v3, Lb5;->t:J

    .line 52
    .line 53
    sget-object v6, Lti0;->X:La24;

    .line 54
    .line 55
    sub-long v4, v0, v4

    .line 56
    .line 57
    sget-object v6, Lwi0;->X:Lwi0;

    .line 58
    .line 59
    invoke-static {v4, v5, v6}, Lrz3;->g(JLwi0;)J

    .line 60
    .line 61
    .line 62
    move-result-wide v4

    .line 63
    iget-wide v7, v3, Lb5;->d:J

    .line 64
    .line 65
    sub-long/2addr v0, v7

    .line 66
    invoke-static {v0, v1, v6}, Lrz3;->g(JLwi0;)J

    .line 67
    .line 68
    .line 69
    move-result-wide v0

    .line 70
    iget v6, v3, Lb5;->c:I

    .line 71
    .line 72
    iget-object v7, v3, Lb5;->a:Ljava/lang/String;

    .line 73
    .line 74
    const/4 v8, 0x1

    .line 75
    const/4 v9, 0x0

    .line 76
    if-ne v6, v8, :cond_0

    .line 77
    .line 78
    invoke-static {v7}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object v0

    .line 82
    const-string v1, "%.3f ms"

    .line 83
    .line 84
    invoke-static {v4, v5}, Lti0;->g(J)D

    .line 85
    .line 86
    .line 87
    move-result-wide v4

    .line 88
    invoke-static {v4, v5}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 89
    .line 90
    .line 91
    move-result-object v4

    .line 92
    filled-new-array {v4}, [Ljava/lang/Object;

    .line 93
    .line 94
    .line 95
    move-result-object v4

    .line 96
    invoke-static {v4, v8}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 97
    .line 98
    .line 99
    move-result-object v4

    .line 100
    invoke-static {v9, v1, v4}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 101
    .line 102
    .line 103
    move-result-object v1

    .line 104
    const-string v4, "Opened "

    .line 105
    .line 106
    const-string v5, " in "

    .line 107
    .line 108
    invoke-static {v4, v0, v5, v1}, Lc70;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 109
    .line 110
    .line 111
    move-result-object v0

    .line 112
    goto :goto_0

    .line 113
    :cond_0
    invoke-static {v7}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 114
    .line 115
    .line 116
    move-result-object v6

    .line 117
    const-string v7, "%.3f ms"

    .line 118
    .line 119
    invoke-static {v4, v5}, Lti0;->g(J)D

    .line 120
    .line 121
    .line 122
    move-result-wide v4

    .line 123
    invoke-static {v4, v5}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 124
    .line 125
    .line 126
    move-result-object v4

    .line 127
    filled-new-array {v4}, [Ljava/lang/Object;

    .line 128
    .line 129
    .line 130
    move-result-object v4

    .line 131
    invoke-static {v4, v8}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 132
    .line 133
    .line 134
    move-result-object v4

    .line 135
    invoke-static {v9, v7, v4}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 136
    .line 137
    .line 138
    move-result-object v4

    .line 139
    const-string v5, "%.3f ms"

    .line 140
    .line 141
    invoke-static {v0, v1}, Lti0;->g(J)D

    .line 142
    .line 143
    .line 144
    move-result-wide v0

    .line 145
    invoke-static {v0, v1}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 146
    .line 147
    .line 148
    move-result-object v0

    .line 149
    filled-new-array {v0}, [Ljava/lang/Object;

    .line 150
    .line 151
    .line 152
    move-result-object v0

    .line 153
    invoke-static {v0, v8}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 154
    .line 155
    .line 156
    move-result-object v0

    .line 157
    invoke-static {v9, v5, v0}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 158
    .line 159
    .line 160
    move-result-object v0

    .line 161
    iget v1, v3, Lb5;->c:I

    .line 162
    .line 163
    const-string v5, "Opened "

    .line 164
    .line 165
    const-string v7, " in "

    .line 166
    .line 167
    const-string v10, " ("

    .line 168
    .line 169
    invoke-static {v5, v6, v7, v4, v10}, Lo50;->s(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 170
    .line 171
    .line 172
    move-result-object v4

    .line 173
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 174
    .line 175
    .line 176
    const-string v0, " total) after "

    .line 177
    .line 178
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 179
    .line 180
    .line 181
    invoke-virtual {v4, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 182
    .line 183
    .line 184
    const-string v0, " attempts."

    .line 185
    .line 186
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 187
    .line 188
    .line 189
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 190
    .line 191
    .line 192
    move-result-object v0

    .line 193
    :goto_0
    invoke-static {v2, v0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 194
    .line 195
    .line 196
    iget-object v1, v3, Lb5;->o:Ljava/lang/Object;

    .line 197
    .line 198
    monitor-enter v1

    .line 199
    :try_start_0
    iget-object v0, v3, Lb5;->q:Lz4;

    .line 200
    .line 201
    if-nez v0, :cond_1

    .line 202
    .line 203
    iput-boolean v8, v3, Lb5;->p:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 204
    .line 205
    :cond_1
    monitor-exit v1

    .line 206
    iget-object v1, v3, Lb5;->l:Landroid/hardware/camera2/CameraDevice$StateCallback;

    .line 207
    .line 208
    move-object/from16 v2, p1

    .line 209
    .line 210
    if-eqz v1, :cond_2

    .line 211
    .line 212
    invoke-virtual {v1, v2}, Landroid/hardware/camera2/CameraDevice$StateCallback;->onOpened(Landroid/hardware/camera2/CameraDevice;)V

    .line 213
    .line 214
    .line 215
    :cond_2
    const/4 v1, 0x0

    .line 216
    if-eqz v0, :cond_5

    .line 217
    .line 218
    iget-object v4, v3, Lb5;->g:Lcp;

    .line 219
    .line 220
    move-object v5, v4

    .line 221
    iget-object v4, v3, Lb5;->k:Lmc;

    .line 222
    .line 223
    iget-object v6, v3, Lb5;->h:Laq;

    .line 224
    .line 225
    iget-object v7, v3, Lb5;->a:Ljava/lang/String;

    .line 226
    .line 227
    iget-object v9, v0, Lz4;->c:Lbs;

    .line 228
    .line 229
    invoke-static {v6, v7, v9}, Lb5;->f(Laq;Ljava/lang/String;Lbs;)Z

    .line 230
    .line 231
    .line 232
    move-result v9

    .line 233
    if-eqz v9, :cond_3

    .line 234
    .line 235
    invoke-virtual {v6, v7}, Laq;->a(Ljava/lang/String;)Z

    .line 236
    .line 237
    .line 238
    move-result v6

    .line 239
    if-nez v6, :cond_4

    .line 240
    .line 241
    :cond_3
    move v8, v1

    .line 242
    :cond_4
    iget-object v1, v3, Lb5;->h:Laq;

    .line 243
    .line 244
    iget-object v6, v3, Lb5;->a:Ljava/lang/String;

    .line 245
    .line 246
    iget-object v0, v0, Lz4;->c:Lbs;

    .line 247
    .line 248
    invoke-static {v1, v6, v0}, Lb5;->f(Laq;Ljava/lang/String;Lbs;)Z

    .line 249
    .line 250
    .line 251
    move-result v6

    .line 252
    const/4 v1, 0x0

    .line 253
    move-object v0, v5

    .line 254
    move v5, v8

    .line 255
    invoke-virtual/range {v0 .. v6}, Lcp;->a(Lzr;Landroid/hardware/camera2/CameraDevice;Lb5;Lmc;ZZ)V

    .line 256
    .line 257
    .line 258
    return-void

    .line 259
    :cond_5
    new-instance v10, Lv4;

    .line 260
    .line 261
    iget-object v11, v3, Lb5;->b:Lot;

    .line 262
    .line 263
    iget-object v13, v3, Lb5;->a:Ljava/lang/String;

    .line 264
    .line 265
    iget-object v14, v3, Lb5;->f:Lvp;

    .line 266
    .line 267
    iget-object v15, v3, Lb5;->m:Lmj3;

    .line 268
    .line 269
    iget-object v0, v3, Lb5;->j:Lbx2;

    .line 270
    .line 271
    move-object/from16 v12, p1

    .line 272
    .line 273
    move-object/from16 v16, v0

    .line 274
    .line 275
    invoke-direct/range {v10 .. v16}, Lv4;-><init>(Lot;Landroid/hardware/camera2/CameraDevice;Ljava/lang/String;Lvp;Lmj3;Lbx2;)V

    .line 276
    .line 277
    .line 278
    iget-object v0, v3, Lb5;->k:Lmc;

    .line 279
    .line 280
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 281
    .line 282
    .line 283
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 284
    .line 285
    const/16 v4, 0x1e

    .line 286
    .line 287
    if-lt v2, v4, :cond_7

    .line 288
    .line 289
    iget-object v2, v0, Lmc;->c:Ljava/lang/Object;

    .line 290
    .line 291
    monitor-enter v2

    .line 292
    :try_start_1
    iget-object v4, v0, Lmc;->e:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 293
    .line 294
    invoke-virtual {v4, v10}, Ljava/util/concurrent/CopyOnWriteArrayList;->add(Ljava/lang/Object;)Z

    .line 295
    .line 296
    .line 297
    invoke-virtual {v0}, Lmc;->a()Lnc;

    .line 298
    .line 299
    .line 300
    move-result-object v4

    .line 301
    if-eqz v4, :cond_6

    .line 302
    .line 303
    iget-object v5, v0, Lmc;->b:Leo2;

    .line 304
    .line 305
    iget-object v0, v0, Lmc;->a:Ln60;

    .line 306
    .line 307
    new-instance v6, Llc;

    .line 308
    .line 309
    invoke-direct {v6, v10, v4, v9, v1}, Llc;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 310
    .line 311
    .line 312
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 313
    .line 314
    .line 315
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 316
    .line 317
    .line 318
    sget-object v4, Ls70;->Z:Ls70;

    .line 319
    .line 320
    new-instance v7, Lmu1;

    .line 321
    .line 322
    invoke-direct {v7, v5, v6, v9}, Lmu1;-><init>(Leo2;Lkotlin/jvm/functions/Function2;Lq60;)V

    .line 323
    .line 324
    .line 325
    invoke-static {v0, v9, v4, v7, v8}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 326
    .line 327
    .line 328
    :cond_6
    monitor-exit v2

    .line 329
    :cond_7
    iget-object v0, v3, Lb5;->v:Lso2;

    .line 330
    .line 331
    new-instance v2, Lhv;

    .line 332
    .line 333
    invoke-direct {v2, v10}, Lhv;-><init>(Lzr;)V

    .line 334
    .line 335
    .line 336
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 337
    .line 338
    .line 339
    invoke-virtual {v0, v9, v2}, Lso2;->j(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 340
    .line 341
    .line 342
    iget-object v2, v3, Lb5;->o:Ljava/lang/Object;

    .line 343
    .line 344
    monitor-enter v2

    .line 345
    :try_start_2
    iput-boolean v1, v3, Lb5;->p:Z

    .line 346
    .line 347
    iget-object v7, v3, Lb5;->q:Lz4;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 348
    .line 349
    monitor-exit v2

    .line 350
    if-eqz v7, :cond_9

    .line 351
    .line 352
    iget-object v0, v3, Lb5;->v:Lso2;

    .line 353
    .line 354
    new-instance v2, Lgv;

    .line 355
    .line 356
    iget-object v4, v7, Lz4;->c:Lbs;

    .line 357
    .line 358
    invoke-direct {v2, v4}, Lgv;-><init>(Lbs;)V

    .line 359
    .line 360
    .line 361
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 362
    .line 363
    .line 364
    invoke-virtual {v0, v9, v2}, Lso2;->j(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 365
    .line 366
    .line 367
    iget-object v0, v3, Lb5;->g:Lcp;

    .line 368
    .line 369
    iget-object v4, v3, Lb5;->k:Lmc;

    .line 370
    .line 371
    iget-object v2, v3, Lb5;->h:Laq;

    .line 372
    .line 373
    iget-object v5, v3, Lb5;->a:Ljava/lang/String;

    .line 374
    .line 375
    iget-object v6, v7, Lz4;->c:Lbs;

    .line 376
    .line 377
    invoke-static {v2, v5, v6}, Lb5;->f(Laq;Ljava/lang/String;Lbs;)Z

    .line 378
    .line 379
    .line 380
    move-result v6

    .line 381
    if-eqz v6, :cond_8

    .line 382
    .line 383
    invoke-virtual {v2, v5}, Laq;->a(Ljava/lang/String;)Z

    .line 384
    .line 385
    .line 386
    move-result v2

    .line 387
    if-eqz v2, :cond_8

    .line 388
    .line 389
    move v5, v8

    .line 390
    goto :goto_1

    .line 391
    :cond_8
    move v5, v1

    .line 392
    :goto_1
    iget-object v1, v3, Lb5;->h:Laq;

    .line 393
    .line 394
    iget-object v2, v3, Lb5;->a:Ljava/lang/String;

    .line 395
    .line 396
    iget-object v6, v7, Lz4;->c:Lbs;

    .line 397
    .line 398
    invoke-static {v1, v2, v6}, Lb5;->f(Laq;Ljava/lang/String;Lbs;)Z

    .line 399
    .line 400
    .line 401
    move-result v6

    .line 402
    move-object/from16 v2, p1

    .line 403
    .line 404
    move-object v1, v10

    .line 405
    invoke-virtual/range {v0 .. v6}, Lcp;->a(Lzr;Landroid/hardware/camera2/CameraDevice;Lb5;Lmc;ZZ)V

    .line 406
    .line 407
    .line 408
    iget-object v0, v3, Lb5;->v:Lso2;

    .line 409
    .line 410
    invoke-virtual {v3, v7}, Lb5;->d(Lz4;)Lfv;

    .line 411
    .line 412
    .line 413
    move-result-object v1

    .line 414
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 415
    .line 416
    .line 417
    invoke-virtual {v0, v9, v1}, Lso2;->j(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 418
    .line 419
    .line 420
    :cond_9
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 421
    .line 422
    .line 423
    return-void

    .line 424
    :catchall_0
    move-exception v0

    .line 425
    monitor-exit v2

    .line 426
    throw v0

    .line 427
    :catchall_1
    move-exception v0

    .line 428
    monitor-exit v2

    .line 429
    throw v0

    .line 430
    :catchall_2
    move-exception v0

    .line 431
    monitor-exit v1

    .line 432
    throw v0

    .line 433
    :cond_a
    const-string v0, "Check failed."

    .line 434
    .line 435
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 436
    .line 437
    .line 438
    return-void
.end method

.method public final toString()Ljava/lang/String;
    .locals 1

    .line 1
    iget p0, p0, Lb5;->n:I

    .line 2
    .line 3
    const-string v0, "CameraState-"

    .line 4
    .line 5
    invoke-static {p0, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method
