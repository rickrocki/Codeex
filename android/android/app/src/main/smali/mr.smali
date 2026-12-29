.class public final Lmr;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lpr;


# instance fields
.field public final b:Lxt;

.field public final c:Lnn0;

.field public final d:Lzs0;

.field public final e:Lhu0;

.field public final f:Ldp2;

.field public final g:Lly2;

.field public final h:Llo1;

.field public final i:Lfd3;

.field public final j:Lhd3;

.field public final k:Ltn;

.field public final l:Ls33;

.field public final m:Ly33;

.field public final n:Lh63;


# direct methods
.method public constructor <init>(Lxt;Lnn0;Lzs0;Lhu0;Ldp2;Lly2;Llo1;Lfd3;Lhd3;Ltn;Ls33;Ly33;Lh63;)V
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    invoke-virtual {p10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    invoke-virtual {p11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    .line 33
    .line 34
    invoke-virtual {p12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    invoke-virtual {p13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 41
    .line 42
    .line 43
    iput-object p1, p0, Lmr;->b:Lxt;

    .line 44
    .line 45
    iput-object p2, p0, Lmr;->c:Lnn0;

    .line 46
    .line 47
    iput-object p3, p0, Lmr;->d:Lzs0;

    .line 48
    .line 49
    iput-object p4, p0, Lmr;->e:Lhu0;

    .line 50
    .line 51
    iput-object p5, p0, Lmr;->f:Ldp2;

    .line 52
    .line 53
    iput-object p6, p0, Lmr;->g:Lly2;

    .line 54
    .line 55
    iput-object p7, p0, Lmr;->h:Llo1;

    .line 56
    .line 57
    iput-object p8, p0, Lmr;->i:Lfd3;

    .line 58
    .line 59
    iput-object p9, p0, Lmr;->j:Lhd3;

    .line 60
    .line 61
    iput-object p10, p0, Lmr;->k:Ltn;

    .line 62
    .line 63
    iput-object p11, p0, Lmr;->l:Ls33;

    .line 64
    .line 65
    iput-object p12, p0, Lmr;->m:Ly33;

    .line 66
    .line 67
    iput-object p13, p0, Lmr;->n:Lh63;

    .line 68
    .line 69
    return-void
.end method


# virtual methods
.method public final a()V
    .locals 0

    .line 1
    iget-object p0, p0, Lmr;->j:Lhd3;

    .line 2
    .line 3
    invoke-interface {p0}, Lhd3;->a()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final b(Lhk2;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lmr;->j:Lhd3;

    .line 2
    .line 3
    invoke-interface {p0, p1}, Lhd3;->b(Lhk2;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final c()V
    .locals 3

    .line 1
    iget-object p0, p0, Lmr;->n:Lh63;

    .line 2
    .line 3
    iget-object p0, p0, Lh63;->W:Lwb;

    .line 4
    .line 5
    sget-object v0, Lwb;->b:Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;

    .line 6
    .line 7
    invoke-virtual {v0, p0}, Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;->decrementAndGet(Ljava/lang/Object;)I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    const-string v0, "decrementUsage: videoUsage = "

    .line 12
    .line 13
    const-string v1, "CXCP"

    .line 14
    .line 15
    if-gez p0, :cond_0

    .line 16
    .line 17
    invoke-static {v1}, Lzi3;->f(Ljava/lang/String;)Z

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    if-eqz v2, :cond_1

    .line 22
    .line 23
    new-instance v2, Ljava/lang/StringBuilder;

    .line 24
    .line 25
    invoke-direct {v2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    const-string p0, ", which is less than 0!"

    .line 32
    .line 33
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    invoke-static {v1, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 41
    .line 42
    .line 43
    return-void

    .line 44
    :cond_0
    invoke-static {v1}, Lzi3;->f(Ljava/lang/String;)Z

    .line 45
    .line 46
    .line 47
    move-result v2

    .line 48
    if-eqz v2, :cond_1

    .line 49
    .line 50
    new-instance v2, Ljava/lang/StringBuilder;

    .line 51
    .line 52
    invoke-direct {v2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 53
    .line 54
    .line 55
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    invoke-static {v1, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 63
    .line 64
    .line 65
    :cond_1
    return-void
.end method

.method public final d(Lb50;)V
    .locals 8

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lmr;->k:Ltn;

    .line 5
    .line 6
    new-instance v0, La93;

    .line 7
    .line 8
    const/4 v1, 0x6

    .line 9
    invoke-direct {v0, v1}, La93;-><init>(B)V

    .line 10
    .line 11
    .line 12
    new-instance v1, Lql;

    .line 13
    .line 14
    const/4 v2, 0x1

    .line 15
    invoke-direct {v1, v0, p1, v2}, Lql;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 16
    .line 17
    .line 18
    invoke-interface {p1, v1}, Lb50;->a(Lql;)V

    .line 19
    .line 20
    .line 21
    iget-object p1, v0, La93;->X:Ljava/lang/Object;

    .line 22
    .line 23
    check-cast p1, Lcu1;

    .line 24
    .line 25
    invoke-static {p1}, Li02;->d(Lb50;)Li02;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 30
    .line 31
    .line 32
    iget-object v0, p0, Ltn;->W:Lun;

    .line 33
    .line 34
    iget-object v1, v0, Lun;->W:Ljava/lang/Object;

    .line 35
    .line 36
    monitor-enter v1

    .line 37
    :try_start_0
    invoke-interface {p1}, Lb50;->c()Ljava/util/Set;

    .line 38
    .line 39
    .line 40
    move-result-object v3

    .line 41
    invoke-interface {v3}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 42
    .line 43
    .line 44
    move-result-object v3

    .line 45
    :goto_0
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 46
    .line 47
    .line 48
    move-result v4

    .line 49
    if-eqz v4, :cond_0

    .line 50
    .line 51
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    move-result-object v4

    .line 55
    check-cast v4, Lce;

    .line 56
    .line 57
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 58
    .line 59
    .line 60
    iget-object v5, v0, Lun;->Y:Lxp;

    .line 61
    .line 62
    iget-object v5, v5, Lxp;->X:Lcu1;

    .line 63
    .line 64
    sget-object v6, La50;->W:La50;

    .line 65
    .line 66
    invoke-interface {p1, v4}, Lb50;->e(Lce;)Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    move-result-object v7

    .line 70
    invoke-virtual {v5, v4, v6, v7}, Lcu1;->m(Lce;La50;Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 71
    .line 72
    .line 73
    goto :goto_0

    .line 74
    :cond_0
    monitor-exit v1

    .line 75
    const-string p1, "addCaptureRequestOptions"

    .line 76
    .line 77
    iget-object v0, p0, Ltn;->W:Lun;

    .line 78
    .line 79
    iget-object p0, p0, Ltn;->Z:Lv23;

    .line 80
    .line 81
    invoke-virtual {v0, p0, v2}, Lun;->a(Lv23;Z)Lp30;

    .line 82
    .line 83
    .line 84
    move-result-object p0

    .line 85
    invoke-static {p0, p1}, Lpy3;->a(Lp30;Ljava/lang/String;)Lfn;

    .line 86
    .line 87
    .line 88
    move-result-object p0

    .line 89
    invoke-static {p0}, Lxf2;->f(Lom1;)Lom1;

    .line 90
    .line 91
    .line 92
    return-void

    .line 93
    :catchall_0
    move-exception p0

    .line 94
    monitor-exit v1

    .line 95
    throw p0
.end method

.method public final e()Lom1;
    .locals 3

    .line 1
    new-instance v0, Lp30;

    .line 2
    .line 3
    invoke-direct {v0}, Lp30;-><init>()V

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lmr;->e:Lhu0;

    .line 7
    .line 8
    invoke-virtual {p0}, Lhu0;->c()Lp30;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    new-instance v1, Lp2;

    .line 13
    .line 14
    const/4 v2, 0x4

    .line 15
    invoke-direct {v1, v2}, Lp2;-><init>(B)V

    .line 16
    .line 17
    .line 18
    new-instance v2, Lpj;

    .line 19
    .line 20
    invoke-direct {v2, p0, v0, v1}, Lpj;-><init>(Lp30;Lp30;Lp2;)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {p0, v2}, Loh1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;

    .line 24
    .line 25
    .line 26
    const-string p0, "Deferred.asListenableFuture"

    .line 27
    .line 28
    invoke-static {v0, p0}, Lpy3;->a(Lp30;Ljava/lang/String;)Lfn;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    invoke-static {p0}, Lxf2;->f(Lom1;)Lom1;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    return-object p0
.end method

.method public final f(F)Lom1;
    .locals 4

    .line 1
    iget-object p0, p0, Lmr;->i:Lfd3;

    .line 2
    .line 3
    iget v0, p0, Lfd3;->a0:F

    .line 4
    .line 5
    iget v1, p0, Lfd3;->Z:F

    .line 6
    .line 7
    cmpl-float v2, p1, v0

    .line 8
    .line 9
    const/4 v3, 0x1

    .line 10
    if-gtz v2, :cond_0

    .line 11
    .line 12
    cmpg-float v2, p1, v1

    .line 13
    .line 14
    if-ltz v2, :cond_0

    .line 15
    .line 16
    new-instance v2, Lgd3;

    .line 17
    .line 18
    invoke-direct {v2, p1, v1, v0}, Lgd3;-><init>(FFF)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {p0, v2, v3, v3}, Lfd3;->a(Lgd3;ZZ)Lom1;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    return-object p0

    .line 26
    :cond_0
    new-instance p0, Ljava/lang/StringBuilder;

    .line 27
    .line 28
    const-string v2, "Requested zoomRatio "

    .line 29
    .line 30
    invoke-direct {p0, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    const-string p1, " is not within valid range ["

    .line 37
    .line 38
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 39
    .line 40
    .line 41
    invoke-virtual {p0, v1}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 42
    .line 43
    .line 44
    const-string p1, ", "

    .line 45
    .line 46
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 47
    .line 48
    .line 49
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 50
    .line 51
    .line 52
    const-string p1, "]"

    .line 53
    .line 54
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 55
    .line 56
    .line 57
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    new-instance p1, Ljava/lang/IllegalArgumentException;

    .line 62
    .line 63
    invoke-direct {p1, p0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 64
    .line 65
    .line 66
    new-instance p0, Lud1;

    .line 67
    .line 68
    invoke-direct {p0, p1, v3}, Lud1;-><init>(Ljava/lang/Object;B)V

    .line 69
    .line 70
    .line 71
    return-object p0
.end method

.method public final g(I)V
    .locals 2

    .line 1
    iget-object v0, p0, Lmr;->d:Lzs0;

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    invoke-virtual {v0, p1, v1}, Lzs0;->d(IZ)Lp30;

    .line 5
    .line 6
    .line 7
    if-eq p1, v1, :cond_0

    .line 8
    .line 9
    if-eqz p1, :cond_0

    .line 10
    .line 11
    const/4 v1, 0x0

    .line 12
    :cond_0
    iget-object p0, p0, Lmr;->j:Lhd3;

    .line 13
    .line 14
    invoke-interface {p0, v1}, Lhd3;->e(Z)V

    .line 15
    .line 16
    .line 17
    return-void
.end method

.method public final h(Lyb1;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lmr;->d:Lzs0;

    .line 2
    .line 3
    iput-object p1, p0, Lzs0;->d0:Lyb1;

    .line 4
    .line 5
    return-void
.end method

.method public final i(Ljava/util/ArrayList;II)Lom1;
    .locals 7

    .line 1
    iget-object v5, p0, Lmr;->f:Ldp2;

    .line 2
    .line 3
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    new-instance v4, Lp30;

    .line 7
    .line 8
    invoke-direct {v4}, Lp30;-><init>()V

    .line 9
    .line 10
    .line 11
    iget-object p0, v5, Ldp2;->X:Ly33;

    .line 12
    .line 13
    iget-object p0, p0, Ly33;->e:Ln60;

    .line 14
    .line 15
    new-instance v0, Lap2;

    .line 16
    .line 17
    const/4 v6, 0x0

    .line 18
    move-object v1, p1

    .line 19
    move v2, p2

    .line 20
    move v3, p3

    .line 21
    invoke-direct/range {v0 .. v6}, Lap2;-><init>(Ljava/util/ArrayList;IILp30;Ldp2;Lq60;)V

    .line 22
    .line 23
    .line 24
    const/4 p1, 0x3

    .line 25
    const/4 p2, 0x0

    .line 26
    invoke-static {p0, p2, p2, v0, p1}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 27
    .line 28
    .line 29
    const-string p0, "Deferred.asListenableFuture"

    .line 30
    .line 31
    invoke-static {v4, p0}, Lpy3;->a(Lp30;Ljava/lang/String;)Lfn;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    invoke-static {p0}, Lxf2;->f(Lom1;)Lom1;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    return-object p0
.end method

.method public final j(Z)Lom1;
    .locals 3

    .line 1
    iget-object v0, p0, Lmr;->b:Lxt;

    .line 2
    .line 3
    invoke-static {v0}, Ly04;->a(Lxt;)Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    if-eqz p1, :cond_0

    .line 10
    .line 11
    sget-object v1, Lot;->i:Lnt;

    .line 12
    .line 13
    iget-object v0, v0, Lxt;->b:Lot;

    .line 14
    .line 15
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    invoke-static {v0}, Lnt;->d(Lot;)Z

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    if-eqz v0, :cond_0

    .line 23
    .line 24
    iget-object v0, p0, Lmr;->h:Llo1;

    .line 25
    .line 26
    const/4 v1, 0x1

    .line 27
    const/4 v2, 0x0

    .line 28
    invoke-virtual {v0, v2, v1}, Llo1;->g(ZZ)Lp30;

    .line 29
    .line 30
    .line 31
    :cond_0
    iget-object p0, p0, Lmr;->g:Lly2;

    .line 32
    .line 33
    const/4 v0, 0x6

    .line 34
    invoke-static {p0, p1, v0}, Lly2;->a(Lly2;ZI)Lp30;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    invoke-static {p0}, Lpy3;->b(Lp30;)Luz0;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    invoke-static {p0}, Lxf2;->f(Lom1;)Lom1;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    return-object p0
.end method

.method public final k(I)Lom1;
    .locals 3

    .line 1
    iget-object p0, p0, Lmr;->g:Lly2;

    .line 2
    .line 3
    iget-boolean v0, p0, Lly2;->b0:Z

    .line 4
    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    new-instance p0, Lp30;

    .line 8
    .line 9
    invoke-direct {p0}, Lp30;-><init>()V

    .line 10
    .line 11
    .line 12
    new-instance p1, Ljava/lang/UnsupportedOperationException;

    .line 13
    .line 14
    const-string v0, "Configuring torch strength is not supported on the device."

    .line 15
    .line 16
    invoke-direct {p1, v0}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    invoke-virtual {p0, p1}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 20
    .line 21
    .line 22
    goto :goto_1

    .line 23
    :cond_0
    const/4 v0, 0x1

    .line 24
    if-gt v0, p1, :cond_3

    .line 25
    .line 26
    iget v1, p0, Lly2;->d0:I

    .line 27
    .line 28
    if-gt p1, v1, :cond_3

    .line 29
    .line 30
    iget-object v1, p0, Lly2;->e0:Lbu1;

    .line 31
    .line 32
    invoke-static {}, Lny3;->b()Z

    .line 33
    .line 34
    .line 35
    move-result v2

    .line 36
    if-eqz v2, :cond_1

    .line 37
    .line 38
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 39
    .line 40
    .line 41
    move-result-object v2

    .line 42
    invoke-virtual {v1, v2}, Landroidx/lifecycle/b;->j(Ljava/lang/Object;)V

    .line 43
    .line 44
    .line 45
    goto :goto_0

    .line 46
    :cond_1
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 47
    .line 48
    .line 49
    move-result-object v2

    .line 50
    invoke-virtual {v1, v2}, Lbu1;->k(Ljava/lang/Object;)V

    .line 51
    .line 52
    .line 53
    :goto_0
    iget-object v1, p0, Lly2;->a0:Lbu1;

    .line 54
    .line 55
    invoke-virtual {v1}, Landroidx/lifecycle/b;->d()Ljava/lang/Object;

    .line 56
    .line 57
    .line 58
    move-result-object v1

    .line 59
    check-cast v1, Ljava/lang/Integer;

    .line 60
    .line 61
    if-eqz v1, :cond_2

    .line 62
    .line 63
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 64
    .line 65
    .line 66
    move-result v1

    .line 67
    if-ne v1, v0, :cond_2

    .line 68
    .line 69
    invoke-virtual {p0, p1}, Lly2;->e(I)Lp30;

    .line 70
    .line 71
    .line 72
    move-result-object p0

    .line 73
    goto :goto_1

    .line 74
    :cond_2
    sget-object p0, Ln13;->a:Ln13;

    .line 75
    .line 76
    invoke-static {p0}, Lhy3;->a(Ljava/lang/Object;)Lp30;

    .line 77
    .line 78
    .line 79
    move-result-object p0

    .line 80
    goto :goto_1

    .line 81
    :cond_3
    new-instance p0, Lp30;

    .line 82
    .line 83
    invoke-direct {p0}, Lp30;-><init>()V

    .line 84
    .line 85
    .line 86
    new-instance p1, Ljava/lang/IllegalArgumentException;

    .line 87
    .line 88
    const-string v0, "The given torch strength level is invalid."

    .line 89
    .line 90
    invoke-direct {p1, v0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 91
    .line 92
    .line 93
    invoke-virtual {p0, p1}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 94
    .line 95
    .line 96
    :goto_1
    invoke-static {p0}, Lpy3;->b(Lp30;)Luz0;

    .line 97
    .line 98
    .line 99
    move-result-object p0

    .line 100
    invoke-static {p0}, Lxf2;->f(Lom1;)Lom1;

    .line 101
    .line 102
    .line 103
    move-result-object p0

    .line 104
    return-object p0
.end method

.method public final l(Z)Lom1;
    .locals 4

    .line 1
    sget-object v0, Lot;->i:Lnt;

    .line 2
    .line 3
    iget-object v1, p0, Lmr;->b:Lxt;

    .line 4
    .line 5
    iget-object v2, v1, Lxt;->b:Lot;

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-static {v2}, Lnt;->d(Lot;)Z

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    const/4 v2, 0x1

    .line 15
    if-nez v0, :cond_1

    .line 16
    .line 17
    const-string p0, "CXCP"

    .line 18
    .line 19
    invoke-static {p0}, Lzi3;->f(Ljava/lang/String;)Z

    .line 20
    .line 21
    .line 22
    move-result p1

    .line 23
    if-eqz p1, :cond_0

    .line 24
    .line 25
    const-string p1, "Unable to enable/disable low-light boost due to it is not supported."

    .line 26
    .line 27
    invoke-static {p0, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 28
    .line 29
    .line 30
    :cond_0
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 31
    .line 32
    const-string p1, "Low-light boost is not supported!"

    .line 33
    .line 34
    invoke-direct {p0, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 35
    .line 36
    .line 37
    new-instance p1, Lud1;

    .line 38
    .line 39
    invoke-direct {p1, p0, v2}, Lud1;-><init>(Ljava/lang/Object;B)V

    .line 40
    .line 41
    .line 42
    return-object p1

    .line 43
    :cond_1
    if-eqz p1, :cond_2

    .line 44
    .line 45
    invoke-static {v1}, Ly04;->a(Lxt;)Z

    .line 46
    .line 47
    .line 48
    move-result v0

    .line 49
    if-eqz v0, :cond_2

    .line 50
    .line 51
    const/4 v0, 0x0

    .line 52
    const/4 v1, 0x6

    .line 53
    iget-object v3, p0, Lmr;->g:Lly2;

    .line 54
    .line 55
    invoke-static {v3, v0, v1}, Lly2;->a(Lly2;ZI)Lp30;

    .line 56
    .line 57
    .line 58
    :cond_2
    iget-object p0, p0, Lmr;->h:Llo1;

    .line 59
    .line 60
    invoke-virtual {p0, p1, v2}, Llo1;->g(ZZ)Lp30;

    .line 61
    .line 62
    .line 63
    move-result-object p0

    .line 64
    invoke-static {p0}, Lpy3;->b(Lp30;)Luz0;

    .line 65
    .line 66
    .line 67
    move-result-object p0

    .line 68
    invoke-static {p0}, Lxf2;->f(Lom1;)Lom1;

    .line 69
    .line 70
    .line 71
    move-result-object p0

    .line 72
    return-object p0
.end method

.method public final m()Lb50;
    .locals 4

    .line 1
    iget-object p0, p0, Lmr;->k:Ltn;

    .line 2
    .line 3
    iget-object p0, p0, Ltn;->W:Lun;

    .line 4
    .line 5
    iget-object v0, p0, Lun;->W:Ljava/lang/Object;

    .line 6
    .line 7
    monitor-enter v0

    .line 8
    :try_start_0
    iget-object p0, p0, Lun;->Y:Lxp;

    .line 9
    .line 10
    invoke-virtual {p0}, Lxp;->a()Lyp;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    new-instance v1, La93;

    .line 15
    .line 16
    const/4 v2, 0x6

    .line 17
    invoke-direct {v1, v2}, La93;-><init>(B)V

    .line 18
    .line 19
    .line 20
    new-instance v2, Lql;

    .line 21
    .line 22
    const/4 v3, 0x1

    .line 23
    invoke-direct {v2, v1, p0, v3}, Lql;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 24
    .line 25
    .line 26
    invoke-interface {p0, v2}, Lb50;->a(Lql;)V

    .line 27
    .line 28
    .line 29
    new-instance p0, Lcg2;

    .line 30
    .line 31
    iget-object v1, v1, La93;->X:Ljava/lang/Object;

    .line 32
    .line 33
    check-cast v1, Lcu1;

    .line 34
    .line 35
    invoke-static {v1}, Li02;->d(Lb50;)Li02;

    .line 36
    .line 37
    .line 38
    move-result-object v1

    .line 39
    const/16 v2, 0x8

    .line 40
    .line 41
    invoke-direct {p0, v1, v2}, Lcg2;-><init>(Ljava/lang/Object;B)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 42
    .line 43
    .line 44
    monitor-exit v0

    .line 45
    return-object p0

    .line 46
    :catchall_0
    move-exception p0

    .line 47
    monitor-exit v0

    .line 48
    throw p0
.end method

.method public final n(I)Lom1;
    .locals 1

    .line 1
    iget-object p0, p0, Lmr;->c:Lnn0;

    .line 2
    .line 3
    const/4 v0, 0x1

    .line 4
    invoke-virtual {p0, p1, v0}, Lnn0;->a(IZ)Lp30;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    const-string p1, "Deferred.asListenableFuture"

    .line 9
    .line 10
    invoke-static {p0, p1}, Lpy3;->a(Lp30;Ljava/lang/String;)Lfn;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    invoke-static {p0}, Lxf2;->f(Lom1;)Lom1;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    return-object p0
.end method

.method public final o()V
    .locals 4

    .line 1
    iget-object p0, p0, Lmr;->k:Ltn;

    .line 2
    .line 3
    iget-object v0, p0, Ltn;->W:Lun;

    .line 4
    .line 5
    iget-object v1, v0, Lun;->W:Ljava/lang/Object;

    .line 6
    .line 7
    monitor-enter v1

    .line 8
    :try_start_0
    new-instance v2, Lxp;

    .line 9
    .line 10
    const/4 v3, 0x0

    .line 11
    invoke-direct {v2, v3}, Lxp;-><init>(B)V

    .line 12
    .line 13
    .line 14
    iput-object v2, v0, Lun;->Y:Lxp;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 15
    .line 16
    monitor-exit v1

    .line 17
    const-string v0, "clearCaptureRequestOptions"

    .line 18
    .line 19
    iget-object v1, p0, Ltn;->W:Lun;

    .line 20
    .line 21
    iget-object p0, p0, Ltn;->Z:Lv23;

    .line 22
    .line 23
    const/4 v2, 0x1

    .line 24
    invoke-virtual {v1, p0, v2}, Lun;->a(Lv23;Z)Lp30;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    invoke-static {p0, v0}, Lpy3;->a(Lp30;Ljava/lang/String;)Lfn;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    invoke-static {p0}, Lxf2;->f(Lom1;)Lom1;

    .line 33
    .line 34
    .line 35
    return-void

    .line 36
    :catchall_0
    move-exception p0

    .line 37
    monitor-exit v1

    .line 38
    throw p0
.end method

.method public final p(Leu0;)Lom1;
    .locals 30

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    iget-object v4, v0, Lmr;->e:Lhu0;

    .line 6
    .line 7
    iget-object v0, v4, Lhu0;->Z:Ly33;

    .line 8
    .line 9
    const-string v2, ", awbRegions = "

    .line 10
    .line 11
    const-string v3, ", afRegions = "

    .line 12
    .line 13
    const-string v5, "Cancelled by another startFocusAndMetering()"

    .line 14
    .line 15
    iget-object v6, v4, Lhu0;->a0:Lbd3;

    .line 16
    .line 17
    iget-object v7, v4, Lhu0;->f0:Ljava/lang/Integer;

    .line 18
    .line 19
    iget-object v8, v4, Lhu0;->d0:Ljava/lang/Integer;

    .line 20
    .line 21
    iget-object v9, v4, Lhu0;->e0:Ljava/lang/Integer;

    .line 22
    .line 23
    iget-object v10, v4, Lhu0;->W:Lxt;

    .line 24
    .line 25
    const-string v11, "CXCP"

    .line 26
    .line 27
    iget v12, v1, Leu0;->b:I

    .line 28
    .line 29
    move-object v13, v6

    .line 30
    new-instance v6, Lp30;

    .line 31
    .line 32
    invoke-direct {v6}, Lp30;-><init>()V

    .line 33
    .line 34
    .line 35
    iget-object v14, v4, Lhu0;->b0:Lv23;

    .line 36
    .line 37
    if-eqz v14, :cond_29

    .line 38
    .line 39
    iget-object v15, v4, Lhu0;->k0:Lgo2;

    .line 40
    .line 41
    move/from16 v16, v12

    .line 42
    .line 43
    const/4 v12, 0x0

    .line 44
    if-eqz v15, :cond_0

    .line 45
    .line 46
    invoke-virtual {v15, v12}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 47
    .line 48
    .line 49
    :cond_0
    iget-object v15, v4, Lhu0;->l0:Lgo2;

    .line 50
    .line 51
    if-eqz v15, :cond_1

    .line 52
    .line 53
    invoke-virtual {v15, v12}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 54
    .line 55
    .line 56
    :cond_1
    iget-object v15, v4, Lhu0;->j0:Lp30;

    .line 57
    .line 58
    if-eqz v15, :cond_2

    .line 59
    .line 60
    invoke-static {v15, v5}, Lc70;->q(Lp30;Ljava/lang/String;)V

    .line 61
    .line 62
    .line 63
    :cond_2
    iget-object v15, v4, Lhu0;->i0:Lp30;

    .line 64
    .line 65
    if-eqz v15, :cond_3

    .line 66
    .line 67
    invoke-static {v15, v5}, Lc70;->q(Lp30;Ljava/lang/String;)V

    .line 68
    .line 69
    .line 70
    :cond_3
    iget-object v5, v4, Lhu0;->m0:Lad0;

    .line 71
    .line 72
    if-eqz v5, :cond_4

    .line 73
    .line 74
    check-cast v5, Loh1;

    .line 75
    .line 76
    invoke-virtual {v5, v12}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 77
    .line 78
    .line 79
    :cond_4
    iput-object v12, v4, Lhu0;->m0:Lad0;

    .line 80
    .line 81
    iput-object v6, v4, Lhu0;->i0:Lp30;

    .line 82
    .line 83
    iget-object v5, v1, Leu0;->d:Ljava/util/List;

    .line 84
    .line 85
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 86
    .line 87
    .line 88
    invoke-virtual {v9}, Ljava/lang/Number;->intValue()I

    .line 89
    .line 90
    .line 91
    move-result v18

    .line 92
    invoke-interface {v13}, Lbd3;->q()Landroid/graphics/Rect;

    .line 93
    .line 94
    .line 95
    move-result-object v19

    .line 96
    invoke-virtual {v4}, Lhu0;->e()Landroid/util/Rational;

    .line 97
    .line 98
    .line 99
    move-result-object v20

    .line 100
    const/16 v21, 0x2

    .line 101
    .line 102
    iget-object v15, v4, Lhu0;->X:Lps1;

    .line 103
    .line 104
    move-object/from16 v17, v5

    .line 105
    .line 106
    move-object/from16 v22, v15

    .line 107
    .line 108
    invoke-static/range {v17 .. v22}, Le14;->a(Ljava/util/List;ILandroid/graphics/Rect;Landroid/util/Rational;ILps1;)Ljava/util/List;

    .line 109
    .line 110
    .line 111
    move-result-object v5

    .line 112
    iget-object v15, v1, Leu0;->c:Ljava/util/List;

    .line 113
    .line 114
    invoke-virtual {v15}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 115
    .line 116
    .line 117
    invoke-virtual {v8}, Ljava/lang/Number;->intValue()I

    .line 118
    .line 119
    .line 120
    move-result v18

    .line 121
    invoke-interface {v13}, Lbd3;->q()Landroid/graphics/Rect;

    .line 122
    .line 123
    .line 124
    move-result-object v19

    .line 125
    invoke-virtual {v4}, Lhu0;->e()Landroid/util/Rational;

    .line 126
    .line 127
    .line 128
    move-result-object v20

    .line 129
    const/16 v21, 0x1

    .line 130
    .line 131
    iget-object v12, v4, Lhu0;->X:Lps1;

    .line 132
    .line 133
    move-object/from16 v22, v12

    .line 134
    .line 135
    move-object/from16 v17, v15

    .line 136
    .line 137
    invoke-static/range {v17 .. v22}, Le14;->a(Ljava/util/List;ILandroid/graphics/Rect;Landroid/util/Rational;ILps1;)Ljava/util/List;

    .line 138
    .line 139
    .line 140
    move-result-object v12

    .line 141
    iget-object v15, v1, Leu0;->e:Ljava/util/List;

    .line 142
    .line 143
    invoke-virtual {v15}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 144
    .line 145
    .line 146
    invoke-virtual {v7}, Ljava/lang/Number;->intValue()I

    .line 147
    .line 148
    .line 149
    move-result v18

    .line 150
    invoke-interface {v13}, Lbd3;->q()Landroid/graphics/Rect;

    .line 151
    .line 152
    .line 153
    move-result-object v19

    .line 154
    invoke-virtual {v4}, Lhu0;->e()Landroid/util/Rational;

    .line 155
    .line 156
    .line 157
    move-result-object v20

    .line 158
    const/16 v21, 0x4

    .line 159
    .line 160
    iget-object v13, v4, Lhu0;->X:Lps1;

    .line 161
    .line 162
    move-object/from16 v22, v13

    .line 163
    .line 164
    move-object/from16 v17, v15

    .line 165
    .line 166
    invoke-static/range {v17 .. v22}, Le14;->a(Ljava/util/List;ILandroid/graphics/Rect;Landroid/util/Rational;ILps1;)Ljava/util/List;

    .line 167
    .line 168
    .line 169
    move-result-object v13

    .line 170
    invoke-interface {v5}, Ljava/util/List;->isEmpty()Z

    .line 171
    .line 172
    .line 173
    move-result v15

    .line 174
    if-eqz v15, :cond_5

    .line 175
    .line 176
    invoke-interface {v12}, Ljava/util/List;->isEmpty()Z

    .line 177
    .line 178
    .line 179
    move-result v15

    .line 180
    if-eqz v15, :cond_5

    .line 181
    .line 182
    invoke-interface {v13}, Ljava/util/List;->isEmpty()Z

    .line 183
    .line 184
    .line 185
    move-result v15

    .line 186
    if-eqz v15, :cond_5

    .line 187
    .line 188
    new-instance v0, Ljava/lang/IllegalArgumentException;

    .line 189
    .line 190
    const-string v1, "None of the specified AF/AE/AWB MeteringPoints is supported on this camera."

    .line 191
    .line 192
    invoke-direct {v0, v1}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 193
    .line 194
    .line 195
    invoke-virtual {v6, v0}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 196
    .line 197
    .line 198
    const-string v0, "Deferred.asListenableFuture"

    .line 199
    .line 200
    invoke-static {v6, v0}, Lpy3;->a(Lp30;Ljava/lang/String;)Lfn;

    .line 201
    .line 202
    .line 203
    move-result-object v0

    .line 204
    goto/16 :goto_1d

    .line 205
    .line 206
    :cond_5
    invoke-virtual {v9}, Ljava/lang/Integer;->intValue()I

    .line 207
    .line 208
    .line 209
    move-result v15

    .line 210
    const/16 v17, 0x0

    .line 211
    .line 212
    move-object/from16 v25, v12

    .line 213
    .line 214
    if-lez v15, :cond_7

    .line 215
    .line 216
    sget-object v15, Lot;->i:Lnt;

    .line 217
    .line 218
    iget-object v12, v10, Lxt;->b:Lot;

    .line 219
    .line 220
    invoke-virtual {v15}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 221
    .line 222
    .line 223
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 224
    .line 225
    .line 226
    sget-object v15, Landroid/hardware/camera2/CameraCharacteristics;->CONTROL_AE_LOCK_AVAILABLE:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 227
    .line 228
    invoke-virtual {v15}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 229
    .line 230
    .line 231
    check-cast v12, Lio;

    .line 232
    .line 233
    invoke-virtual {v12, v15}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 234
    .line 235
    .line 236
    move-result-object v12

    .line 237
    check-cast v12, Ljava/lang/Boolean;

    .line 238
    .line 239
    if-eqz v12, :cond_6

    .line 240
    .line 241
    invoke-virtual {v12}, Ljava/lang/Boolean;->booleanValue()Z

    .line 242
    .line 243
    .line 244
    move-result v12

    .line 245
    goto :goto_0

    .line 246
    :cond_6
    move/from16 v12, v17

    .line 247
    .line 248
    :goto_0
    if-eqz v12, :cond_7

    .line 249
    .line 250
    invoke-interface {v5}, Ljava/util/Collection;->isEmpty()Z

    .line 251
    .line 252
    .line 253
    move-result v12

    .line 254
    if-nez v12, :cond_7

    .line 255
    .line 256
    and-int/lit8 v12, v16, 0x2

    .line 257
    .line 258
    if-eqz v12, :cond_7

    .line 259
    .line 260
    new-instance v12, Lmn1;

    .line 261
    .line 262
    const/4 v15, 0x3

    .line 263
    invoke-direct {v12, v15}, Lmn1;-><init>(I)V

    .line 264
    .line 265
    .line 266
    goto :goto_1

    .line 267
    :cond_7
    const/4 v12, 0x0

    .line 268
    :goto_1
    if-nez v12, :cond_9

    .line 269
    .line 270
    and-int/lit8 v18, v16, 0x2

    .line 271
    .line 272
    if-eqz v18, :cond_9

    .line 273
    .line 274
    invoke-static {v11}, Lzi3;->f(Ljava/lang/String;)Z

    .line 275
    .line 276
    .line 277
    move-result v18

    .line 278
    if-eqz v18, :cond_9

    .line 279
    .line 280
    sget-object v18, Lot;->i:Lnt;

    .line 281
    .line 282
    const/16 v19, 0x1

    .line 283
    .line 284
    iget-object v15, v10, Lxt;->b:Lot;

    .line 285
    .line 286
    invoke-virtual/range {v18 .. v18}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 287
    .line 288
    .line 289
    invoke-virtual {v15}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 290
    .line 291
    .line 292
    move-object/from16 v18, v5

    .line 293
    .line 294
    sget-object v5, Landroid/hardware/camera2/CameraCharacteristics;->CONTROL_AE_LOCK_AVAILABLE:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 295
    .line 296
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 297
    .line 298
    .line 299
    check-cast v15, Lio;

    .line 300
    .line 301
    invoke-virtual {v15, v5}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 302
    .line 303
    .line 304
    move-result-object v5

    .line 305
    check-cast v5, Ljava/lang/Boolean;

    .line 306
    .line 307
    if-eqz v5, :cond_8

    .line 308
    .line 309
    invoke-virtual {v5}, Ljava/lang/Boolean;->booleanValue()Z

    .line 310
    .line 311
    .line 312
    move-result v5

    .line 313
    goto :goto_2

    .line 314
    :cond_8
    move/from16 v5, v17

    .line 315
    .line 316
    :goto_2
    invoke-interface/range {v18 .. v18}, Ljava/util/Collection;->isEmpty()Z

    .line 317
    .line 318
    .line 319
    move-result v15

    .line 320
    xor-int/lit8 v15, v15, 0x1

    .line 321
    .line 322
    move-object/from16 v20, v13

    .line 323
    .line 324
    new-instance v13, Ljava/lang/StringBuilder;

    .line 325
    .line 326
    move-object/from16 v26, v0

    .line 327
    .line 328
    const-string v0, "AE lock requested but not supported. maxAeRegionCount = "

    .line 329
    .line 330
    invoke-direct {v13, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 331
    .line 332
    .line 333
    invoke-virtual {v13, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 334
    .line 335
    .line 336
    const-string v0, ", supportsAeLock = "

    .line 337
    .line 338
    invoke-virtual {v13, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 339
    .line 340
    .line 341
    invoke-virtual {v13, v5}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 342
    .line 343
    .line 344
    const-string v0, ", aeRectangles.isNotEmpty() = "

    .line 345
    .line 346
    invoke-virtual {v13, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 347
    .line 348
    .line 349
    invoke-virtual {v13, v15}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 350
    .line 351
    .line 352
    invoke-virtual {v13}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 353
    .line 354
    .line 355
    move-result-object v0

    .line 356
    invoke-static {v11, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 357
    .line 358
    .line 359
    goto :goto_3

    .line 360
    :cond_9
    move-object/from16 v26, v0

    .line 361
    .line 362
    move-object/from16 v18, v5

    .line 363
    .line 364
    move-object/from16 v20, v13

    .line 365
    .line 366
    const/16 v19, 0x1

    .line 367
    .line 368
    :goto_3
    invoke-virtual {v7}, Ljava/lang/Integer;->intValue()I

    .line 369
    .line 370
    .line 371
    move-result v0

    .line 372
    if-lez v0, :cond_b

    .line 373
    .line 374
    sget-object v0, Lot;->i:Lnt;

    .line 375
    .line 376
    iget-object v5, v10, Lxt;->b:Lot;

    .line 377
    .line 378
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 379
    .line 380
    .line 381
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 382
    .line 383
    .line 384
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->CONTROL_AWB_LOCK_AVAILABLE:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 385
    .line 386
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 387
    .line 388
    .line 389
    check-cast v5, Lio;

    .line 390
    .line 391
    invoke-virtual {v5, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 392
    .line 393
    .line 394
    move-result-object v0

    .line 395
    check-cast v0, Ljava/lang/Boolean;

    .line 396
    .line 397
    if-eqz v0, :cond_a

    .line 398
    .line 399
    invoke-virtual {v0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 400
    .line 401
    .line 402
    move-result v0

    .line 403
    goto :goto_4

    .line 404
    :cond_a
    move/from16 v0, v17

    .line 405
    .line 406
    :goto_4
    if-eqz v0, :cond_b

    .line 407
    .line 408
    invoke-interface/range {v20 .. v20}, Ljava/util/Collection;->isEmpty()Z

    .line 409
    .line 410
    .line 411
    move-result v0

    .line 412
    if-nez v0, :cond_b

    .line 413
    .line 414
    and-int/lit8 v0, v16, 0x4

    .line 415
    .line 416
    if-eqz v0, :cond_b

    .line 417
    .line 418
    new-instance v0, Lmn1;

    .line 419
    .line 420
    const/4 v15, 0x3

    .line 421
    invoke-direct {v0, v15}, Lmn1;-><init>(I)V

    .line 422
    .line 423
    .line 424
    goto :goto_5

    .line 425
    :cond_b
    const/4 v0, 0x0

    .line 426
    :goto_5
    if-nez v0, :cond_d

    .line 427
    .line 428
    and-int/lit8 v5, v16, 0x4

    .line 429
    .line 430
    if-eqz v5, :cond_d

    .line 431
    .line 432
    invoke-static {v11}, Lzi3;->f(Ljava/lang/String;)Z

    .line 433
    .line 434
    .line 435
    move-result v5

    .line 436
    if-eqz v5, :cond_d

    .line 437
    .line 438
    sget-object v5, Lot;->i:Lnt;

    .line 439
    .line 440
    iget-object v13, v10, Lxt;->b:Lot;

    .line 441
    .line 442
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 443
    .line 444
    .line 445
    invoke-virtual {v13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 446
    .line 447
    .line 448
    sget-object v5, Landroid/hardware/camera2/CameraCharacteristics;->CONTROL_AWB_LOCK_AVAILABLE:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 449
    .line 450
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 451
    .line 452
    .line 453
    check-cast v13, Lio;

    .line 454
    .line 455
    invoke-virtual {v13, v5}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 456
    .line 457
    .line 458
    move-result-object v5

    .line 459
    check-cast v5, Ljava/lang/Boolean;

    .line 460
    .line 461
    if-eqz v5, :cond_c

    .line 462
    .line 463
    invoke-virtual {v5}, Ljava/lang/Boolean;->booleanValue()Z

    .line 464
    .line 465
    .line 466
    move-result v5

    .line 467
    goto :goto_6

    .line 468
    :cond_c
    move/from16 v5, v17

    .line 469
    .line 470
    :goto_6
    invoke-interface/range {v20 .. v20}, Ljava/util/Collection;->isEmpty()Z

    .line 471
    .line 472
    .line 473
    move-result v13

    .line 474
    xor-int/lit8 v13, v13, 0x1

    .line 475
    .line 476
    new-instance v15, Ljava/lang/StringBuilder;

    .line 477
    .line 478
    move-object/from16 v21, v9

    .line 479
    .line 480
    const-string v9, "AWB lock requested but not supported. maxAwbRegionCount = "

    .line 481
    .line 482
    invoke-direct {v15, v9}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 483
    .line 484
    .line 485
    invoke-virtual {v15, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 486
    .line 487
    .line 488
    const-string v9, ", supportsAwbLock = "

    .line 489
    .line 490
    invoke-virtual {v15, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 491
    .line 492
    .line 493
    invoke-virtual {v15, v5}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 494
    .line 495
    .line 496
    const-string v5, ", awbRectangles.isNotEmpty() = "

    .line 497
    .line 498
    invoke-virtual {v15, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 499
    .line 500
    .line 501
    invoke-virtual {v15, v13}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 502
    .line 503
    .line 504
    invoke-virtual {v15}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 505
    .line 506
    .line 507
    move-result-object v5

    .line 508
    invoke-static {v11, v5}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 509
    .line 510
    .line 511
    goto :goto_7

    .line 512
    :cond_d
    move-object/from16 v21, v9

    .line 513
    .line 514
    :goto_7
    invoke-virtual {v8}, Ljava/lang/Integer;->intValue()I

    .line 515
    .line 516
    .line 517
    move-result v5

    .line 518
    if-lez v5, :cond_f

    .line 519
    .line 520
    sget-object v5, Lot;->i:Lnt;

    .line 521
    .line 522
    iget-object v9, v10, Lxt;->b:Lot;

    .line 523
    .line 524
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 525
    .line 526
    .line 527
    invoke-static {v9}, Lnt;->c(Lot;)Z

    .line 528
    .line 529
    .line 530
    move-result v5

    .line 531
    if-eqz v5, :cond_f

    .line 532
    .line 533
    invoke-interface/range {v25 .. v25}, Ljava/util/Collection;->isEmpty()Z

    .line 534
    .line 535
    .line 536
    move-result v5

    .line 537
    if-nez v5, :cond_f

    .line 538
    .line 539
    and-int/lit8 v5, v16, 0x1

    .line 540
    .line 541
    if-eqz v5, :cond_f

    .line 542
    .line 543
    if-nez v12, :cond_e

    .line 544
    .line 545
    if-nez v0, :cond_e

    .line 546
    .line 547
    move/from16 v5, v19

    .line 548
    .line 549
    goto :goto_8

    .line 550
    :cond_e
    const/4 v5, 0x3

    .line 551
    :goto_8
    new-instance v9, Lmn1;

    .line 552
    .line 553
    invoke-direct {v9, v5}, Lmn1;-><init>(I)V

    .line 554
    .line 555
    .line 556
    goto :goto_9

    .line 557
    :cond_f
    const/4 v9, 0x0

    .line 558
    :goto_9
    if-nez v9, :cond_10

    .line 559
    .line 560
    and-int/lit8 v5, v16, 0x1

    .line 561
    .line 562
    if-eqz v5, :cond_10

    .line 563
    .line 564
    invoke-static {v11}, Lzi3;->f(Ljava/lang/String;)Z

    .line 565
    .line 566
    .line 567
    move-result v5

    .line 568
    if-eqz v5, :cond_10

    .line 569
    .line 570
    sget-object v5, Lot;->i:Lnt;

    .line 571
    .line 572
    iget-object v10, v10, Lxt;->b:Lot;

    .line 573
    .line 574
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 575
    .line 576
    .line 577
    invoke-static {v10}, Lnt;->c(Lot;)Z

    .line 578
    .line 579
    .line 580
    move-result v5

    .line 581
    invoke-interface/range {v25 .. v25}, Ljava/util/Collection;->isEmpty()Z

    .line 582
    .line 583
    .line 584
    move-result v10

    .line 585
    xor-int/lit8 v10, v10, 0x1

    .line 586
    .line 587
    new-instance v13, Ljava/lang/StringBuilder;

    .line 588
    .line 589
    const-string v15, "AF lock requested but not supported. maxAfRegionCount = "

    .line 590
    .line 591
    invoke-direct {v13, v15}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 592
    .line 593
    .line 594
    invoke-virtual {v13, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 595
    .line 596
    .line 597
    const-string v15, ", supportsAutoFocusTrigger = "

    .line 598
    .line 599
    invoke-virtual {v13, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 600
    .line 601
    .line 602
    invoke-virtual {v13, v5}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 603
    .line 604
    .line 605
    const-string v5, ", afRectangles.isNotEmpty() = "

    .line 606
    .line 607
    invoke-virtual {v13, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 608
    .line 609
    .line 610
    invoke-virtual {v13, v10}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 611
    .line 612
    .line 613
    invoke-virtual {v13}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 614
    .line 615
    .line 616
    move-result-object v5

    .line 617
    invoke-static {v11, v5}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 618
    .line 619
    .line 620
    :cond_10
    if-eqz v9, :cond_11

    .line 621
    .line 622
    iget-object v5, v4, Lhu0;->Y:Loo2;

    .line 623
    .line 624
    invoke-static/range {v19 .. v19}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 625
    .line 626
    .line 627
    move-result-object v10

    .line 628
    iget-object v13, v5, Loo2;->Z:Ljava/lang/Object;

    .line 629
    .line 630
    monitor-enter v13

    .line 631
    :try_start_0
    iput-object v10, v5, Loo2;->i0:Ljava/lang/Integer;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 632
    .line 633
    monitor-exit v13

    .line 634
    invoke-virtual {v5}, Loo2;->f()Lp30;

    .line 635
    .line 636
    .line 637
    goto :goto_a

    .line 638
    :catchall_0
    move-exception v0

    .line 639
    monitor-exit v13

    .line 640
    throw v0

    .line 641
    :cond_11
    :goto_a
    invoke-virtual/range {v21 .. v21}, Ljava/lang/Integer;->intValue()I

    .line 642
    .line 643
    .line 644
    move-result v5

    .line 645
    if-lez v5, :cond_13

    .line 646
    .line 647
    invoke-interface/range {v18 .. v18}, Ljava/util/Collection;->isEmpty()Z

    .line 648
    .line 649
    .line 650
    move-result v5

    .line 651
    if-eqz v5, :cond_12

    .line 652
    .line 653
    sget-object v5, Lks;->a:[Landroid/hardware/camera2/params/MeteringRectangle;

    .line 654
    .line 655
    invoke-static {v5}, Lbb;->E([Ljava/lang/Object;)Ljava/util/List;

    .line 656
    .line 657
    .line 658
    move-result-object v5

    .line 659
    goto :goto_b

    .line 660
    :cond_12
    move-object/from16 v5, v18

    .line 661
    .line 662
    :goto_b
    move-object v15, v5

    .line 663
    goto :goto_c

    .line 664
    :cond_13
    const/4 v15, 0x0

    .line 665
    :goto_c
    invoke-virtual {v8}, Ljava/lang/Integer;->intValue()I

    .line 666
    .line 667
    .line 668
    move-result v5

    .line 669
    if-lez v5, :cond_15

    .line 670
    .line 671
    invoke-interface/range {v25 .. v25}, Ljava/util/Collection;->isEmpty()Z

    .line 672
    .line 673
    .line 674
    move-result v5

    .line 675
    if-eqz v5, :cond_14

    .line 676
    .line 677
    sget-object v5, Lks;->a:[Landroid/hardware/camera2/params/MeteringRectangle;

    .line 678
    .line 679
    invoke-static {v5}, Lbb;->E([Ljava/lang/Object;)Ljava/util/List;

    .line 680
    .line 681
    .line 682
    move-result-object v5

    .line 683
    goto :goto_d

    .line 684
    :cond_14
    move-object/from16 v5, v25

    .line 685
    .line 686
    goto :goto_d

    .line 687
    :cond_15
    const/4 v5, 0x0

    .line 688
    :goto_d
    invoke-virtual {v7}, Ljava/lang/Integer;->intValue()I

    .line 689
    .line 690
    .line 691
    move-result v7

    .line 692
    if-lez v7, :cond_17

    .line 693
    .line 694
    invoke-interface/range {v20 .. v20}, Ljava/util/Collection;->isEmpty()Z

    .line 695
    .line 696
    .line 697
    move-result v7

    .line 698
    if-eqz v7, :cond_16

    .line 699
    .line 700
    sget-object v7, Lks;->a:[Landroid/hardware/camera2/params/MeteringRectangle;

    .line 701
    .line 702
    invoke-static {v7}, Lbb;->E([Ljava/lang/Object;)Ljava/util/List;

    .line 703
    .line 704
    .line 705
    move-result-object v13

    .line 706
    goto :goto_e

    .line 707
    :cond_16
    move-object/from16 v13, v20

    .line 708
    .line 709
    goto :goto_e

    .line 710
    :cond_17
    const/4 v13, 0x0

    .line 711
    :goto_e
    if-nez v9, :cond_1c

    .line 712
    .line 713
    if-nez v12, :cond_1c

    .line 714
    .line 715
    if-nez v0, :cond_1c

    .line 716
    .line 717
    invoke-static {v11}, Lzi3;->f(Ljava/lang/String;)Z

    .line 718
    .line 719
    .line 720
    move-result v0

    .line 721
    if-eqz v0, :cond_1b

    .line 722
    .line 723
    if-eqz v15, :cond_18

    .line 724
    .line 725
    invoke-interface {v15}, Ljava/util/Collection;->isEmpty()Z

    .line 726
    .line 727
    .line 728
    move-result v0

    .line 729
    xor-int/lit8 v0, v0, 0x1

    .line 730
    .line 731
    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 732
    .line 733
    .line 734
    move-result-object v0

    .line 735
    goto :goto_f

    .line 736
    :cond_18
    const/4 v0, 0x0

    .line 737
    :goto_f
    if-eqz v5, :cond_19

    .line 738
    .line 739
    invoke-interface {v5}, Ljava/util/Collection;->isEmpty()Z

    .line 740
    .line 741
    .line 742
    move-result v9

    .line 743
    xor-int/lit8 v9, v9, 0x1

    .line 744
    .line 745
    invoke-static {v9}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 746
    .line 747
    .line 748
    move-result-object v9

    .line 749
    goto :goto_10

    .line 750
    :cond_19
    const/4 v9, 0x0

    .line 751
    :goto_10
    if-eqz v13, :cond_1a

    .line 752
    .line 753
    invoke-interface {v13}, Ljava/util/Collection;->isEmpty()Z

    .line 754
    .line 755
    .line 756
    move-result v10

    .line 757
    xor-int/lit8 v10, v10, 0x1

    .line 758
    .line 759
    invoke-static {v10}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 760
    .line 761
    .line 762
    move-result-object v10

    .line 763
    goto :goto_11

    .line 764
    :cond_1a
    const/4 v10, 0x0

    .line 765
    :goto_11
    new-instance v12, Ljava/lang/StringBuilder;

    .line 766
    .line 767
    const-wide/16 v27, 0x0

    .line 768
    .line 769
    const-string v7, "startFocusAndMetering: updating 3A regions only, aeRegions = "

    .line 770
    .line 771
    invoke-direct {v12, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 772
    .line 773
    .line 774
    invoke-virtual {v12, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 775
    .line 776
    .line 777
    invoke-virtual {v12, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 778
    .line 779
    .line 780
    invoke-virtual {v12, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 781
    .line 782
    .line 783
    invoke-virtual {v12, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 784
    .line 785
    .line 786
    invoke-virtual {v12, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 787
    .line 788
    .line 789
    invoke-virtual {v12}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 790
    .line 791
    .line 792
    move-result-object v0

    .line 793
    invoke-static {v11, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 794
    .line 795
    .line 796
    goto :goto_12

    .line 797
    :cond_1b
    const-wide/16 v27, 0x0

    .line 798
    .line 799
    :goto_12
    invoke-interface {v14, v15, v5, v13}, Lv23;->b(Ljava/util/List;Ljava/util/List;Ljava/util/List;)Lad0;

    .line 800
    .line 801
    .line 802
    move-result-object v0

    .line 803
    move-object/from16 v29, v6

    .line 804
    .line 805
    move/from16 v13, v19

    .line 806
    .line 807
    goto/16 :goto_1b

    .line 808
    .line 809
    :cond_1c
    const-wide/16 v27, 0x0

    .line 810
    .line 811
    iget-wide v7, v1, Leu0;->a:J

    .line 812
    .line 813
    cmp-long v10, v7, v27

    .line 814
    .line 815
    const-wide/16 v20, 0x1388

    .line 816
    .line 817
    if-lez v10, :cond_1d

    .line 818
    .line 819
    cmp-long v10, v7, v20

    .line 820
    .line 821
    if-ltz v10, :cond_1e

    .line 822
    .line 823
    :cond_1d
    move-wide/from16 v7, v20

    .line 824
    .line 825
    :cond_1e
    sget-object v10, Lb4;->b:Ljava/util/List;

    .line 826
    .line 827
    iget-object v10, v4, Lhu0;->g0:Ljava/util/ArrayList;

    .line 828
    .line 829
    move-object/from16 v16, v5

    .line 830
    .line 831
    if-nez v10, :cond_1f

    .line 832
    .line 833
    move-object/from16 v18, v13

    .line 834
    .line 835
    move/from16 v5, v17

    .line 836
    .line 837
    move/from16 v13, v19

    .line 838
    .line 839
    goto :goto_13

    .line 840
    :cond_1f
    new-instance v5, Lb4;

    .line 841
    .line 842
    move-object/from16 v18, v13

    .line 843
    .line 844
    move/from16 v13, v19

    .line 845
    .line 846
    invoke-direct {v5, v13}, Lb4;-><init>(I)V

    .line 847
    .line 848
    .line 849
    invoke-virtual {v10, v5}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 850
    .line 851
    .line 852
    move-result v5

    .line 853
    if-nez v5, :cond_20

    .line 854
    .line 855
    new-instance v5, Lb4;

    .line 856
    .line 857
    invoke-direct {v5, v13}, Lb4;-><init>(I)V

    .line 858
    .line 859
    .line 860
    invoke-virtual {v10, v5}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 861
    .line 862
    .line 863
    move-result v5

    .line 864
    if-eqz v5, :cond_21

    .line 865
    .line 866
    :cond_20
    move v5, v13

    .line 867
    goto :goto_13

    .line 868
    :cond_21
    move/from16 v5, v17

    .line 869
    .line 870
    :goto_13
    invoke-static {v11}, Lzi3;->f(Ljava/lang/String;)Z

    .line 871
    .line 872
    .line 873
    move-result v10

    .line 874
    if-eqz v10, :cond_25

    .line 875
    .line 876
    if-eqz v15, :cond_22

    .line 877
    .line 878
    invoke-interface {v15}, Ljava/util/Collection;->isEmpty()Z

    .line 879
    .line 880
    .line 881
    move-result v10

    .line 882
    xor-int/2addr v10, v13

    .line 883
    invoke-static {v10}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 884
    .line 885
    .line 886
    move-result-object v10

    .line 887
    goto :goto_14

    .line 888
    :cond_22
    const/4 v10, 0x0

    .line 889
    :goto_14
    if-eqz v16, :cond_23

    .line 890
    .line 891
    invoke-interface/range {v16 .. v16}, Ljava/util/Collection;->isEmpty()Z

    .line 892
    .line 893
    .line 894
    move-result v17

    .line 895
    xor-int/lit8 v17, v17, 0x1

    .line 896
    .line 897
    invoke-static/range {v17 .. v17}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 898
    .line 899
    .line 900
    move-result-object v17

    .line 901
    move/from16 v19, v13

    .line 902
    .line 903
    move-object/from16 v13, v17

    .line 904
    .line 905
    goto :goto_15

    .line 906
    :cond_23
    move/from16 v19, v13

    .line 907
    .line 908
    const/4 v13, 0x0

    .line 909
    :goto_15
    if-eqz v18, :cond_24

    .line 910
    .line 911
    invoke-interface/range {v18 .. v18}, Ljava/util/Collection;->isEmpty()Z

    .line 912
    .line 913
    .line 914
    move-result v17

    .line 915
    xor-int/lit8 v17, v17, 0x1

    .line 916
    .line 917
    invoke-static/range {v17 .. v17}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 918
    .line 919
    .line 920
    move-result-object v17

    .line 921
    move-object/from16 v20, v17

    .line 922
    .line 923
    move-object/from16 v17, v14

    .line 924
    .line 925
    move-object/from16 v14, v20

    .line 926
    .line 927
    :goto_16
    move-object/from16 v20, v15

    .line 928
    .line 929
    goto :goto_17

    .line 930
    :cond_24
    move-object/from16 v17, v14

    .line 931
    .line 932
    const/4 v14, 0x0

    .line 933
    goto :goto_16

    .line 934
    :goto_17
    const-string v15, "AeMode(value="

    .line 935
    .line 936
    const-string v1, ")"

    .line 937
    .line 938
    invoke-static {v15, v5, v1}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 939
    .line 940
    .line 941
    move-result-object v1

    .line 942
    new-instance v15, Ljava/lang/StringBuilder;

    .line 943
    .line 944
    move-object/from16 v29, v6

    .line 945
    .line 946
    const-string v6, "startFocusAndMetering: aeRegions = "

    .line 947
    .line 948
    invoke-direct {v15, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 949
    .line 950
    .line 951
    invoke-virtual {v15, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 952
    .line 953
    .line 954
    invoke-virtual {v15, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 955
    .line 956
    .line 957
    invoke-virtual {v15, v13}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 958
    .line 959
    .line 960
    invoke-virtual {v15, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 961
    .line 962
    .line 963
    invoke-virtual {v15, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 964
    .line 965
    .line 966
    const-string v2, ", afLockBehavior = "

    .line 967
    .line 968
    invoke-virtual {v15, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 969
    .line 970
    .line 971
    invoke-virtual {v15, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 972
    .line 973
    .line 974
    const-string v2, ", aeLockBehavior = "

    .line 975
    .line 976
    invoke-virtual {v15, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 977
    .line 978
    .line 979
    invoke-virtual {v15, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 980
    .line 981
    .line 982
    const-string v2, ", awbLockBehavior = "

    .line 983
    .line 984
    invoke-virtual {v15, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 985
    .line 986
    .line 987
    invoke-virtual {v15, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 988
    .line 989
    .line 990
    const-string v2, ", afTriggerStartAeMode = "

    .line 991
    .line 992
    invoke-virtual {v15, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 993
    .line 994
    .line 995
    invoke-virtual {v15, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 996
    .line 997
    .line 998
    invoke-virtual {v15}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 999
    .line 1000
    .line 1001
    move-result-object v1

    .line 1002
    invoke-static {v11, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 1003
    .line 1004
    .line 1005
    goto :goto_18

    .line 1006
    :cond_25
    move-object/from16 v29, v6

    .line 1007
    .line 1008
    move/from16 v19, v13

    .line 1009
    .line 1010
    move-object/from16 v17, v14

    .line 1011
    .line 1012
    move-object/from16 v20, v15

    .line 1013
    .line 1014
    :goto_18
    new-instance v1, Lb4;

    .line 1015
    .line 1016
    invoke-direct {v1, v5}, Lb4;-><init>(I)V

    .line 1017
    .line 1018
    .line 1019
    sget-object v2, Ljava/util/concurrent/TimeUnit;->NANOSECONDS:Ljava/util/concurrent/TimeUnit;

    .line 1020
    .line 1021
    sget-object v3, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 1022
    .line 1023
    invoke-virtual {v2, v7, v8, v3}, Ljava/util/concurrent/TimeUnit;->convert(JLjava/util/concurrent/TimeUnit;)J

    .line 1024
    .line 1025
    .line 1026
    move-result-wide v22

    .line 1027
    if-nez v12, :cond_26

    .line 1028
    .line 1029
    if-nez v0, :cond_26

    .line 1030
    .line 1031
    const/16 v24, 0x0

    .line 1032
    .line 1033
    :goto_19
    move-object/from16 v21, v1

    .line 1034
    .line 1035
    move-object/from16 v14, v17

    .line 1036
    .line 1037
    move-object/from16 v17, v18

    .line 1038
    .line 1039
    move/from16 v13, v19

    .line 1040
    .line 1041
    move-object/from16 v15, v20

    .line 1042
    .line 1043
    move-object/from16 v20, v0

    .line 1044
    .line 1045
    move-object/from16 v19, v9

    .line 1046
    .line 1047
    move-object/from16 v18, v12

    .line 1048
    .line 1049
    goto :goto_1a

    .line 1050
    :cond_26
    new-instance v2, Lpj;

    .line 1051
    .line 1052
    const/4 v3, 0x6

    .line 1053
    invoke-direct {v2, v12, v0, v3}, Lpj;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 1054
    .line 1055
    .line 1056
    move-object/from16 v24, v2

    .line 1057
    .line 1058
    goto :goto_19

    .line 1059
    :goto_1a
    invoke-interface/range {v14 .. v24}, Lv23;->d(Ljava/util/List;Ljava/util/List;Ljava/util/List;Lmn1;Lmn1;Lmn1;Lb4;JLpj;)Lad0;

    .line 1060
    .line 1061
    .line 1062
    move-result-object v0

    .line 1063
    :goto_1b
    iput-object v0, v4, Lhu0;->m0:Lad0;

    .line 1064
    .line 1065
    invoke-interface/range {v25 .. v25}, Ljava/util/Collection;->isEmpty()Z

    .line 1066
    .line 1067
    .line 1068
    move-result v1

    .line 1069
    xor-int/2addr v1, v13

    .line 1070
    new-instance v2, Lfu0;

    .line 1071
    .line 1072
    move-object/from16 v6, v29

    .line 1073
    .line 1074
    invoke-direct {v2, v6, v0, v4, v1}, Lfu0;-><init>(Lp30;Lad0;Lhu0;Z)V

    .line 1075
    .line 1076
    .line 1077
    check-cast v0, Loh1;

    .line 1078
    .line 1079
    invoke-virtual {v0, v2}, Loh1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;

    .line 1080
    .line 1081
    .line 1082
    iget-object v0, v4, Lhu0;->k0:Lgo2;

    .line 1083
    .line 1084
    const/4 v7, 0x0

    .line 1085
    if-eqz v0, :cond_27

    .line 1086
    .line 1087
    invoke-virtual {v0, v7}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 1088
    .line 1089
    .line 1090
    :cond_27
    move-object/from16 v0, v26

    .line 1091
    .line 1092
    iget-object v1, v0, Ly33;->e:Ln60;

    .line 1093
    .line 1094
    new-instance v2, Lt2;

    .line 1095
    .line 1096
    invoke-direct {v2, v7, v6}, Lt2;-><init>(Lq60;Lp30;)V

    .line 1097
    .line 1098
    .line 1099
    const/4 v15, 0x3

    .line 1100
    invoke-static {v1, v7, v7, v2, v15}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 1101
    .line 1102
    .line 1103
    move-result-object v1

    .line 1104
    iput-object v1, v4, Lhu0;->k0:Lgo2;

    .line 1105
    .line 1106
    move-object/from16 v1, p1

    .line 1107
    .line 1108
    iget-wide v2, v1, Leu0;->a:J

    .line 1109
    .line 1110
    cmp-long v1, v2, v27

    .line 1111
    .line 1112
    if-lez v1, :cond_2a

    .line 1113
    .line 1114
    iget-object v1, v4, Lhu0;->l0:Lgo2;

    .line 1115
    .line 1116
    if-eqz v1, :cond_28

    .line 1117
    .line 1118
    invoke-virtual {v1, v7}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 1119
    .line 1120
    .line 1121
    :cond_28
    iget-object v8, v0, Ly33;->e:Ln60;

    .line 1122
    .line 1123
    new-instance v0, Lgu0;

    .line 1124
    .line 1125
    const/4 v1, 0x0

    .line 1126
    move-object v5, v14

    .line 1127
    invoke-direct/range {v0 .. v6}, Lgu0;-><init>(Lq60;JLhu0;Lv23;Lp30;)V

    .line 1128
    .line 1129
    .line 1130
    const/4 v15, 0x3

    .line 1131
    invoke-static {v8, v7, v7, v0, v15}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 1132
    .line 1133
    .line 1134
    move-result-object v0

    .line 1135
    iput-object v0, v4, Lhu0;->l0:Lgo2;

    .line 1136
    .line 1137
    goto :goto_1c

    .line 1138
    :cond_29
    const-string v0, "Camera is not active."

    .line 1139
    .line 1140
    invoke-static {v6, v0}, Lc70;->q(Lp30;Ljava/lang/String;)V

    .line 1141
    .line 1142
    .line 1143
    :cond_2a
    :goto_1c
    const-string v0, "Deferred.asListenableFuture"

    .line 1144
    .line 1145
    invoke-static {v6, v0}, Lpy3;->a(Lp30;Ljava/lang/String;)Lfn;

    .line 1146
    .line 1147
    .line 1148
    move-result-object v0

    .line 1149
    :goto_1d
    invoke-static {v0}, Lxf2;->f(Lom1;)Lom1;

    .line 1150
    .line 1151
    .line 1152
    move-result-object v0

    .line 1153
    return-object v0
.end method

.method public final q()V
    .locals 3

    .line 1
    iget-object p0, p0, Lmr;->n:Lh63;

    .line 2
    .line 3
    iget-object p0, p0, Lh63;->W:Lwb;

    .line 4
    .line 5
    sget-object v0, Lwb;->b:Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;

    .line 6
    .line 7
    invoke-virtual {v0, p0}, Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;->incrementAndGet(Ljava/lang/Object;)I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    const-string v0, "CXCP"

    .line 12
    .line 13
    invoke-static {v0}, Lzi3;->f(Ljava/lang/String;)Z

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    if-eqz v1, :cond_0

    .line 18
    .line 19
    new-instance v1, Ljava/lang/StringBuilder;

    .line 20
    .line 21
    const-string v2, "incrementUsage: videoUsage = "

    .line 22
    .line 23
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    invoke-static {v0, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 34
    .line 35
    .line 36
    :cond_0
    return-void
.end method

.method public final r(I)Lom1;
    .locals 8

    .line 1
    iget-object v0, p0, Lmr;->l:Ls33;

    .line 2
    .line 3
    invoke-virtual {v0}, Ls33;->i()Ls23;

    .line 4
    .line 5
    .line 6
    move-result-object v4

    .line 7
    if-nez v4, :cond_0

    .line 8
    .line 9
    new-instance p0, Ljr;

    .line 10
    .line 11
    const-string p1, "Camera is not active."

    .line 12
    .line 13
    const/4 v0, 0x0

    .line 14
    invoke-direct {p0, p1, v0}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 15
    .line 16
    .line 17
    new-instance p1, Lud1;

    .line 18
    .line 19
    const/4 v0, 0x1

    .line 20
    invoke-direct {p1, p0, v0}, Lud1;-><init>(Ljava/lang/Object;B)V

    .line 21
    .line 22
    .line 23
    return-object p1

    .line 24
    :cond_0
    iget-object v0, p0, Lmr;->m:Ly33;

    .line 25
    .line 26
    iget-object v0, v0, Ly33;->e:Ln60;

    .line 27
    .line 28
    new-instance v2, Lcn;

    .line 29
    .line 30
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 31
    .line 32
    .line 33
    new-instance v1, Lhe2;

    .line 34
    .line 35
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 36
    .line 37
    .line 38
    iput-object v1, v2, Lcn;->c:Lhe2;

    .line 39
    .line 40
    new-instance v7, Lfn;

    .line 41
    .line 42
    invoke-direct {v7, v2}, Lfn;-><init>(Lcn;)V

    .line 43
    .line 44
    .line 45
    iput-object v7, v2, Lcn;->b:Lfn;

    .line 46
    .line 47
    const-class v1, Llr;

    .line 48
    .line 49
    iput-object v1, v2, Lcn;->a:Ljava/lang/Object;

    .line 50
    .line 51
    :try_start_0
    new-instance v1, Lkr;

    .line 52
    .line 53
    const/4 v3, 0x0

    .line 54
    move-object v6, p0

    .line 55
    move v5, p1

    .line 56
    invoke-direct/range {v1 .. v6}, Lkr;-><init>(Lcn;Lq60;Ls23;ILmr;)V

    .line 57
    .line 58
    .line 59
    const/4 p0, 0x3

    .line 60
    const/4 p1, 0x0

    .line 61
    invoke-static {v0, p1, p1, v1, p0}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 62
    .line 63
    .line 64
    move-result-object p0

    .line 65
    iput-object p0, v2, Lcn;->a:Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 66
    .line 67
    return-object v7

    .line 68
    :catch_0
    move-exception v0

    .line 69
    move-object p0, v0

    .line 70
    invoke-virtual {v7, p0}, Lfn;->b(Ljava/lang/Throwable;)Z

    .line 71
    .line 72
    .line 73
    return-object v7
.end method
