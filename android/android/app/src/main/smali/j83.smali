.class public final Lj83;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ljava/lang/String;

.field public final b:Lf21;

.field public final c:Ln60;

.field public final d:I

.field public final e:Ljava/lang/Object;

.field public f:Z

.field public g:Ld83;

.field public final h:Lgl2;

.field public final i:Lit0;

.field public j:Lcv;

.field public k:Lzg1;

.field public l:Lku1;


# direct methods
.method public constructor <init>(Ljava/lang/String;Lf21;Ln60;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lj83;->a:Ljava/lang/String;

    .line 8
    .line 9
    iput-object p2, p0, Lj83;->b:Lf21;

    .line 10
    .line 11
    iput-object p3, p0, Lj83;->c:Ln60;

    .line 12
    .line 13
    sget-object p1, Li83;->a:Lwb;

    .line 14
    .line 15
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    sget-object p2, Lwb;->b:Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;

    .line 19
    .line 20
    invoke-virtual {p2, p1}, Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;->incrementAndGet(Ljava/lang/Object;)I

    .line 21
    .line 22
    .line 23
    move-result p1

    .line 24
    iput p1, p0, Lj83;->d:I

    .line 25
    .line 26
    new-instance p1, Ljava/lang/Object;

    .line 27
    .line 28
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 29
    .line 30
    .line 31
    iput-object p1, p0, Lj83;->e:Ljava/lang/Object;

    .line 32
    .line 33
    const/4 p1, 0x3

    .line 34
    sget-object p2, Lyk;->W:Lyk;

    .line 35
    .line 36
    const/4 p3, 0x1

    .line 37
    invoke-static {p3, p1, p2}, Lvi3;->b(IILyk;)Lgl2;

    .line 38
    .line 39
    .line 40
    move-result-object p1

    .line 41
    iput-object p1, p0, Lj83;->h:Lgl2;

    .line 42
    .line 43
    invoke-static {p1}, Lzu1;->b(Lit0;)Lit0;

    .line 44
    .line 45
    .line 46
    move-result-object p2

    .line 47
    iput-object p2, p0, Lj83;->i:Lit0;

    .line 48
    .line 49
    sget-object p2, Lqv;->a:Lqv;

    .line 50
    .line 51
    iput-object p2, p0, Lj83;->j:Lcv;

    .line 52
    .line 53
    invoke-virtual {p1, p2}, Lgl2;->p(Ljava/lang/Object;)Z

    .line 54
    .line 55
    .line 56
    move-result p0

    .line 57
    if-eqz p0, :cond_0

    .line 58
    .line 59
    return-void

    .line 60
    :cond_0
    const-string p0, "Check failed."

    .line 61
    .line 62
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 63
    .line 64
    .line 65
    const/4 p0, 0x0

    .line 66
    throw p0
.end method


# virtual methods
.method public final a(Lbs;)V
    .locals 12

    .line 1
    const-string v0, "Disconnecting "

    .line 2
    .line 3
    iget-object v1, p0, Lj83;->e:Ljava/lang/Object;

    .line 4
    .line 5
    monitor-enter v1

    .line 6
    :try_start_0
    iget-boolean v2, p0, Lj83;->f:Z

    .line 7
    .line 8
    if-nez v2, :cond_4

    .line 9
    .line 10
    const/4 v2, 0x1

    .line 11
    iput-boolean v2, p0, Lj83;->f:Z

    .line 12
    .line 13
    const-string v3, "CXCP"

    .line 14
    .line 15
    new-instance v4, Ljava/lang/StringBuilder;

    .line 16
    .line 17
    invoke-direct {v4, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {v4, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    invoke-static {v3, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 28
    .line 29
    .line 30
    iget-object v0, p0, Lj83;->g:Ld83;

    .line 31
    .line 32
    if-eqz v0, :cond_0

    .line 33
    .line 34
    iget-object v3, v0, Ld83;->X:Ljava/lang/Object;

    .line 35
    .line 36
    monitor-enter v3
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 37
    :try_start_1
    iput-boolean v2, v0, Ld83;->Y:Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 38
    .line 39
    :try_start_2
    monitor-exit v3

    .line 40
    goto :goto_0

    .line 41
    :catchall_0
    move-exception v0

    .line 42
    move-object p0, v0

    .line 43
    monitor-exit v3

    .line 44
    throw p0

    .line 45
    :cond_0
    :goto_0
    iget-object v0, p0, Lj83;->k:Lzg1;

    .line 46
    .line 47
    const/4 v2, 0x0

    .line 48
    if-eqz v0, :cond_1

    .line 49
    .line 50
    invoke-interface {v0, v2}, Lzg1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 51
    .line 52
    .line 53
    :cond_1
    iget-object v0, p0, Lj83;->l:Lku1;

    .line 54
    .line 55
    if-eqz v0, :cond_2

    .line 56
    .line 57
    invoke-virtual {v0}, Lku1;->b()Z

    .line 58
    .line 59
    .line 60
    :cond_2
    iget-object v3, p0, Lj83;->e:Ljava/lang/Object;

    .line 61
    .line 62
    monitor-enter v3
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 63
    :try_start_3
    iget-object v0, p0, Lj83;->j:Lcv;
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 64
    .line 65
    :try_start_4
    monitor-exit v3

    .line 66
    instance-of v3, v0, Lfv;

    .line 67
    .line 68
    if-nez v3, :cond_4

    .line 69
    .line 70
    instance-of v0, v0, Lgv;

    .line 71
    .line 72
    if-nez v0, :cond_3

    .line 73
    .line 74
    new-instance v0, Lgv;

    .line 75
    .line 76
    invoke-direct {v0, v2}, Lgv;-><init>(Lbs;)V

    .line 77
    .line 78
    .line 79
    invoke-virtual {p0, v0}, Lj83;->b(Lcv;)V

    .line 80
    .line 81
    .line 82
    :cond_3
    new-instance v2, Lfv;

    .line 83
    .line 84
    iget-object v3, p0, Lj83;->a:Ljava/lang/String;

    .line 85
    .line 86
    sget-object v4, Lz10;->X:Lz10;

    .line 87
    .line 88
    const/4 v10, 0x0

    .line 89
    const/4 v9, 0x0

    .line 90
    const/4 v8, 0x0

    .line 91
    const/4 v7, 0x0

    .line 92
    const/4 v6, 0x0

    .line 93
    const/4 v5, 0x0

    .line 94
    move-object v11, p1

    .line 95
    invoke-direct/range {v2 .. v11}, Lfv;-><init>(Ljava/lang/String;Lz10;Ljava/lang/Integer;Lti0;Ljava/lang/Throwable;Lti0;Lti0;Lti0;Lbs;)V

    .line 96
    .line 97
    .line 98
    invoke-virtual {p0, v2}, Lj83;->b(Lcv;)V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 99
    .line 100
    .line 101
    :cond_4
    monitor-exit v1

    .line 102
    return-void

    .line 103
    :catchall_1
    move-exception v0

    .line 104
    move-object p0, v0

    .line 105
    :try_start_5
    monitor-exit v3

    .line 106
    throw p0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 107
    :catchall_2
    move-exception v0

    .line 108
    move-object p0, v0

    .line 109
    monitor-exit v1

    .line 110
    throw p0
.end method

.method public final b(Lcv;)V
    .locals 2

    .line 1
    iput-object p1, p0, Lj83;->j:Lcv;

    .line 2
    .line 3
    iget-object v0, p0, Lj83;->h:Lgl2;

    .line 4
    .line 5
    invoke-virtual {v0, p1}, Lgl2;->p(Ljava/lang/Object;)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    return-void

    .line 12
    :cond_0
    const-string v0, "Failed to emit "

    .line 13
    .line 14
    const-string v1, " in "

    .line 15
    .line 16
    invoke-static {v0, p1, v1, p0}, Lkk;->i(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)V

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method public final toString()Ljava/lang/String;
    .locals 1

    .line 1
    iget p0, p0, Lj83;->d:I

    .line 2
    .line 3
    const-string v0, "VirtualCamera-"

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
