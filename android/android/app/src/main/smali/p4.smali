.class public final Lp4;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Llh;


# instance fields
.field public W:Z

.field public final X:Ljava/lang/Object;

.field public final Y:Ljava/lang/Object;

.field public Z:Ljava/lang/Object;

.field public a0:Ljava/lang/Object;

.field public b0:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;Lnv1;)V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lo4;

    .line 5
    .line 6
    invoke-direct {v0, p0}, Lo4;-><init>(Lp4;)V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lp4;->X:Ljava/lang/Object;

    .line 10
    .line 11
    new-instance v0, Ln4;

    .line 12
    .line 13
    const/4 v1, 0x0

    .line 14
    invoke-direct {v0, p0, v1}, Ln4;-><init>(Ljava/lang/Object;B)V

    .line 15
    .line 16
    .line 17
    iput-object v0, p0, Lp4;->a0:Ljava/lang/Object;

    .line 18
    .line 19
    iput-boolean v1, p0, Lp4;->W:Z

    .line 20
    .line 21
    iput-object p1, p0, Lp4;->Y:Ljava/lang/Object;

    .line 22
    .line 23
    iput-object p2, p0, Lp4;->Z:Ljava/lang/Object;

    .line 24
    .line 25
    return-void
.end method

.method public constructor <init>(Le11;Lw6;Lh7;)V
    .locals 0

    .line 28
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lp4;->b0:Ljava/lang/Object;

    const/4 p1, 0x0

    iput-object p1, p0, Lp4;->Z:Ljava/lang/Object;

    iput-object p1, p0, Lp4;->a0:Ljava/lang/Object;

    const/4 p1, 0x0

    iput-boolean p1, p0, Lp4;->W:Z

    iput-object p2, p0, Lp4;->X:Ljava/lang/Object;

    iput-object p3, p0, Lp4;->Y:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Ljb2;Lwn0;Lgo0;Lfo0;)V
    .locals 0

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lp4;->Y:Ljava/lang/Object;

    iput-object p2, p0, Lp4;->Z:Ljava/lang/Object;

    iput-object p3, p0, Lp4;->a0:Ljava/lang/Object;

    iput-object p4, p0, Lp4;->b0:Ljava/lang/Object;

    .line 27
    invoke-interface {p4}, Lfo0;->g()Lnb2;

    move-result-object p1

    iput-object p1, p0, Lp4;->X:Ljava/lang/Object;

    return-void
.end method

.method public static c()Z
    .locals 2

    .line 1
    sget-object v0, Landroid/os/Build;->MANUFACTURER:Ljava/lang/String;

    .line 2
    .line 3
    const-string v1, "Amazon"

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_1

    .line 10
    .line 11
    sget-object v0, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 12
    .line 13
    const-string v1, "AF"

    .line 14
    .line 15
    invoke-virtual {v0, v1}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    if-nez v1, :cond_0

    .line 20
    .line 21
    const-string v1, "KF"

    .line 22
    .line 23
    invoke-virtual {v0, v1}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    .line 24
    .line 25
    .line 26
    move-result v0

    .line 27
    if-eqz v0, :cond_1

    .line 28
    .line 29
    :cond_0
    const/4 v0, 0x1

    .line 30
    return v0

    .line 31
    :cond_1
    const/4 v0, 0x0

    .line 32
    return v0
.end method


# virtual methods
.method public final a(JZZLjava/io/IOException;)Ljava/io/IOException;
    .locals 2

    .line 1
    iget-object v0, p0, Lp4;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lwn0;

    .line 4
    .line 5
    iget-object v1, p0, Lp4;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v1, Ljb2;

    .line 8
    .line 9
    if-eqz p5, :cond_0

    .line 10
    .line 11
    invoke-virtual {p0, p5}, Lp4;->f(Ljava/io/IOException;)V

    .line 12
    .line 13
    .line 14
    :cond_0
    if-eqz p4, :cond_2

    .line 15
    .line 16
    if-eqz p5, :cond_1

    .line 17
    .line 18
    invoke-virtual {v0, v1, p5}, Lwn0;->requestFailed(Lvm;Ljava/io/IOException;)V

    .line 19
    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_1
    invoke-virtual {v0, v1, p1, p2}, Lwn0;->requestBodyEnd(Lvm;J)V

    .line 23
    .line 24
    .line 25
    :cond_2
    :goto_0
    if-eqz p3, :cond_4

    .line 26
    .line 27
    if-eqz p5, :cond_3

    .line 28
    .line 29
    invoke-virtual {v0, v1, p5}, Lwn0;->responseFailed(Lvm;Ljava/io/IOException;)V

    .line 30
    .line 31
    .line 32
    goto :goto_1

    .line 33
    :cond_3
    invoke-virtual {v0, v1, p1, p2}, Lwn0;->responseBodyEnd(Lvm;J)V

    .line 34
    .line 35
    .line 36
    :cond_4
    :goto_1
    invoke-virtual {v1, p0, p4, p3, p5}, Ljb2;->h(Lp4;ZZLjava/io/IOException;)Ljava/io/IOException;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    return-object p0
.end method

.method public final b(Lgd2;Z)Ldo0;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-boolean p2, p0, Lp4;->W:Z

    .line 5
    .line 6
    iget-object p2, p1, Lgd2;->e:Lld2;

    .line 7
    .line 8
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    invoke-virtual {p2}, Lld2;->contentLength()J

    .line 12
    .line 13
    .line 14
    move-result-wide v0

    .line 15
    iget-object p2, p0, Lp4;->Z:Ljava/lang/Object;

    .line 16
    .line 17
    check-cast p2, Lwn0;

    .line 18
    .line 19
    iget-object v2, p0, Lp4;->Y:Ljava/lang/Object;

    .line 20
    .line 21
    check-cast v2, Ljb2;

    .line 22
    .line 23
    invoke-virtual {p2, v2}, Lwn0;->requestBodyStart(Lvm;)V

    .line 24
    .line 25
    .line 26
    iget-object p2, p0, Lp4;->b0:Ljava/lang/Object;

    .line 27
    .line 28
    check-cast p2, Lfo0;

    .line 29
    .line 30
    invoke-interface {p2, p1, v0, v1}, Lfo0;->e(Lgd2;J)Lcn2;

    .line 31
    .line 32
    .line 33
    move-result-object p1

    .line 34
    new-instance p2, Ldo0;

    .line 35
    .line 36
    invoke-direct {p2, p0, p1, v0, v1}, Ldo0;-><init>(Lp4;Lcn2;J)V

    .line 37
    .line 38
    .line 39
    return-object p2
.end method

.method public final d()Lmb2;
    .locals 5

    .line 1
    iget-object v0, p0, Lp4;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljb2;

    .line 4
    .line 5
    iget-boolean v1, v0, Ljb2;->d0:Z

    .line 6
    .line 7
    if-nez v1, :cond_0

    .line 8
    .line 9
    const/4 v1, 0x1

    .line 10
    iput-boolean v1, v0, Ljb2;->d0:Z

    .line 11
    .line 12
    iget-object v0, v0, Ljb2;->Y:Lib2;

    .line 13
    .line 14
    invoke-virtual {v0}, Lub;->j()Z

    .line 15
    .line 16
    .line 17
    iget-object v0, p0, Lp4;->b0:Ljava/lang/Object;

    .line 18
    .line 19
    check-cast v0, Lfo0;

    .line 20
    .line 21
    invoke-interface {v0}, Lfo0;->g()Lnb2;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    iget-object v1, v0, Lnb2;->c:Ljava/net/Socket;

    .line 29
    .line 30
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    iget-object v2, v0, Lnb2;->g:Lfb2;

    .line 34
    .line 35
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    iget-object v3, v0, Lnb2;->h:Leb2;

    .line 39
    .line 40
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 41
    .line 42
    .line 43
    const/4 v4, 0x0

    .line 44
    invoke-virtual {v1, v4}, Ljava/net/Socket;->setSoTimeout(I)V

    .line 45
    .line 46
    .line 47
    invoke-virtual {v0}, Lnb2;->k()V

    .line 48
    .line 49
    .line 50
    new-instance v0, Lmb2;

    .line 51
    .line 52
    invoke-direct {v0, p0, v2, v3}, Lmb2;-><init>(Lp4;Lfb2;Leb2;)V

    .line 53
    .line 54
    .line 55
    return-object v0

    .line 56
    :cond_0
    const-string p0, "Check failed."

    .line 57
    .line 58
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    const/4 p0, 0x0

    .line 62
    return-object p0
.end method

.method public final e(Z)Lpe2;
    .locals 2

    .line 1
    :try_start_0
    iget-object v0, p0, Lp4;->b0:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lfo0;

    .line 4
    .line 5
    invoke-interface {v0, p1}, Lfo0;->f(Z)Lpe2;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    if-eqz p1, :cond_0

    .line 10
    .line 11
    iput-object p0, p1, Lpe2;->m:Lp4;
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 12
    .line 13
    :cond_0
    return-object p1

    .line 14
    :catch_0
    move-exception p1

    .line 15
    iget-object v0, p0, Lp4;->Z:Ljava/lang/Object;

    .line 16
    .line 17
    check-cast v0, Lwn0;

    .line 18
    .line 19
    iget-object v1, p0, Lp4;->Y:Ljava/lang/Object;

    .line 20
    .line 21
    check-cast v1, Ljb2;

    .line 22
    .line 23
    invoke-virtual {v0, v1, p1}, Lwn0;->responseFailed(Lvm;Ljava/io/IOException;)V

    .line 24
    .line 25
    .line 26
    invoke-virtual {p0, p1}, Lp4;->f(Ljava/io/IOException;)V

    .line 27
    .line 28
    .line 29
    throw p1
.end method

.method public final f(Ljava/io/IOException;)V
    .locals 4

    .line 1
    iget-object v0, p0, Lp4;->a0:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lgo0;

    .line 4
    .line 5
    invoke-virtual {v0, p1}, Lgo0;->b(Ljava/io/IOException;)V

    .line 6
    .line 7
    .line 8
    iget-object v0, p0, Lp4;->b0:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast v0, Lfo0;

    .line 11
    .line 12
    invoke-interface {v0}, Lfo0;->g()Lnb2;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    iget-object p0, p0, Lp4;->Y:Ljava/lang/Object;

    .line 17
    .line 18
    check-cast p0, Ljb2;

    .line 19
    .line 20
    monitor-enter v0

    .line 21
    :try_start_0
    instance-of v1, p1, Leq2;

    .line 22
    .line 23
    const/4 v2, 0x1

    .line 24
    if-eqz v1, :cond_2

    .line 25
    .line 26
    move-object v1, p1

    .line 27
    check-cast v1, Leq2;

    .line 28
    .line 29
    iget v1, v1, Leq2;->W:I

    .line 30
    .line 31
    const/16 v3, 0x8

    .line 32
    .line 33
    if-ne v1, v3, :cond_0

    .line 34
    .line 35
    iget p0, v0, Lnb2;->m:I

    .line 36
    .line 37
    add-int/2addr p0, v2

    .line 38
    iput p0, v0, Lnb2;->m:I

    .line 39
    .line 40
    if-le p0, v2, :cond_5

    .line 41
    .line 42
    iput-boolean v2, v0, Lnb2;->i:Z

    .line 43
    .line 44
    iget p0, v0, Lnb2;->k:I

    .line 45
    .line 46
    add-int/2addr p0, v2

    .line 47
    iput p0, v0, Lnb2;->k:I

    .line 48
    .line 49
    goto :goto_1

    .line 50
    :cond_0
    check-cast p1, Leq2;

    .line 51
    .line 52
    iget p1, p1, Leq2;->W:I

    .line 53
    .line 54
    const/16 v1, 0x9

    .line 55
    .line 56
    if-ne p1, v1, :cond_1

    .line 57
    .line 58
    iget-boolean p0, p0, Ljb2;->i0:Z

    .line 59
    .line 60
    if-nez p0, :cond_5

    .line 61
    .line 62
    :cond_1
    iput-boolean v2, v0, Lnb2;->i:Z

    .line 63
    .line 64
    iget p0, v0, Lnb2;->k:I

    .line 65
    .line 66
    add-int/2addr p0, v2

    .line 67
    iput p0, v0, Lnb2;->k:I

    .line 68
    .line 69
    goto :goto_1

    .line 70
    :cond_2
    iget-object v1, v0, Lnb2;->f:Lm41;

    .line 71
    .line 72
    if-eqz v1, :cond_3

    .line 73
    .line 74
    move v1, v2

    .line 75
    goto :goto_0

    .line 76
    :cond_3
    const/4 v1, 0x0

    .line 77
    :goto_0
    if-eqz v1, :cond_4

    .line 78
    .line 79
    instance-of v1, p1, Lj50;

    .line 80
    .line 81
    if-eqz v1, :cond_5

    .line 82
    .line 83
    :cond_4
    iput-boolean v2, v0, Lnb2;->i:Z

    .line 84
    .line 85
    iget v1, v0, Lnb2;->l:I

    .line 86
    .line 87
    if-nez v1, :cond_5

    .line 88
    .line 89
    iget-object p0, p0, Ljb2;->l0:Loy1;

    .line 90
    .line 91
    iget-object v1, v0, Lnb2;->q:Lsg2;

    .line 92
    .line 93
    invoke-static {p0, v1, p1}, Lnb2;->d(Loy1;Lsg2;Ljava/io/IOException;)V

    .line 94
    .line 95
    .line 96
    iget p0, v0, Lnb2;->k:I

    .line 97
    .line 98
    add-int/2addr p0, v2

    .line 99
    iput p0, v0, Lnb2;->k:I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 100
    .line 101
    :cond_5
    :goto_1
    monitor-exit v0

    .line 102
    return-void

    .line 103
    :goto_2
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 104
    throw p0

    .line 105
    :catchall_0
    move-exception p0

    .line 106
    goto :goto_2
.end method

.method public final g(Li50;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lp4;->b0:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Le11;

    .line 4
    .line 5
    iget-object v0, v0, Le11;->j:Ljava/util/concurrent/ConcurrentHashMap;

    .line 6
    .line 7
    iget-object p0, p0, Lp4;->Y:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast p0, Lh7;

    .line 10
    .line 11
    invoke-virtual {v0, p0}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    check-cast p0, Lwd3;

    .line 16
    .line 17
    if-eqz p0, :cond_0

    .line 18
    .line 19
    invoke-virtual {p0, p1}, Lwd3;->o(Li50;)V

    .line 20
    .line 21
    .line 22
    :cond_0
    return-void
.end method

.method public final j(Li50;)V
    .locals 4

    .line 1
    iget-object v0, p0, Lp4;->b0:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Le11;

    .line 4
    .line 5
    iget-object v0, v0, Le11;->n:Lhf3;

    .line 6
    .line 7
    new-instance v1, Lyz0;

    .line 8
    .line 9
    const/16 v2, 0x14

    .line 10
    .line 11
    const/4 v3, 0x0

    .line 12
    invoke-direct {v1, p0, p1, v2, v3}, Lyz0;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 16
    .line 17
    .line 18
    return-void
.end method
