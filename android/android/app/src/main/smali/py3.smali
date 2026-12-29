.class public abstract Lpy3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final a(Lp30;Ljava/lang/String;)Lfn;
    .locals 4

    .line 1
    new-instance v0, Lcn;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    new-instance v1, Lhe2;

    .line 7
    .line 8
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 9
    .line 10
    .line 11
    iput-object v1, v0, Lcn;->c:Lhe2;

    .line 12
    .line 13
    new-instance v1, Lfn;

    .line 14
    .line 15
    invoke-direct {v1, v0}, Lfn;-><init>(Lcn;)V

    .line 16
    .line 17
    .line 18
    iput-object v1, v0, Lcn;->b:Lfn;

    .line 19
    .line 20
    const-class v2, Lc70;

    .line 21
    .line 22
    iput-object v2, v0, Lcn;->a:Ljava/lang/Object;

    .line 23
    .line 24
    :try_start_0
    new-instance v2, Lpj;

    .line 25
    .line 26
    const/4 v3, 0x3

    .line 27
    invoke-direct {v2, v0, p0, v3}, Lpj;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {p0, v2}, Loh1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;

    .line 31
    .line 32
    .line 33
    iput-object p1, v0, Lcn;->a:Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 34
    .line 35
    return-object v1

    .line 36
    :catch_0
    move-exception p0

    .line 37
    invoke-virtual {v1, p0}, Lfn;->b(Ljava/lang/Throwable;)Z

    .line 38
    .line 39
    .line 40
    return-object v1
.end method

.method public static final b(Lp30;)Luz0;
    .locals 4

    .line 1
    const-string v0, "Deferred.asListenableFuture"

    .line 2
    .line 3
    invoke-static {p0, v0}, Lpy3;->a(Lp30;Ljava/lang/String;)Lfn;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-static {p0}, Luz0;->b(Lom1;)Luz0;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    new-instance v0, Lkk;

    .line 12
    .line 13
    const/16 v1, 0xf

    .line 14
    .line 15
    invoke-direct {v0, v1}, Lkk;-><init>(B)V

    .line 16
    .line 17
    .line 18
    invoke-static {}, Lif0;->a()Lif0;

    .line 19
    .line 20
    .line 21
    move-result-object v2

    .line 22
    new-instance v3, Leo2;

    .line 23
    .line 24
    invoke-direct {v3, v0, v1}, Leo2;-><init>(Ljava/lang/Object;B)V

    .line 25
    .line 26
    .line 27
    invoke-static {p0, v3, v2}, Lxf2;->h(Lom1;Lmb;Ljava/util/concurrent/Executor;)Lrz;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    return-object p0
.end method

.method public static final c(JLs60;Lad0;)Ljava/lang/Object;
    .locals 4

    .line 1
    instance-of v0, p2, Ld70;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Ld70;

    .line 7
    .line 8
    iget v1, v0, Ld70;->X:I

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
    iput v1, v0, Ld70;->X:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Ld70;

    .line 21
    .line 22
    invoke-direct {v0, p2}, Ls60;-><init>(Lq60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p2, v0, Ld70;->W:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Ld70;->X:I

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
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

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
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 46
    .line 47
    .line 48
    new-instance p2, Lt2;

    .line 49
    .line 50
    const/4 v1, 0x5

    .line 51
    invoke-direct {p2, p3, v2, v1}, Lt2;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 52
    .line 53
    .line 54
    iput v3, v0, Ld70;->X:I

    .line 55
    .line 56
    invoke-static {p0, p1, p2, v0}, Lvy3;->d(JLkotlin/jvm/functions/Function2;Ls60;)Ljava/lang/Object;

    .line 57
    .line 58
    .line 59
    move-result-object p2

    .line 60
    sget-object p0, Lq70;->W:Lq70;

    .line 61
    .line 62
    if-ne p2, p0, :cond_3

    .line 63
    .line 64
    return-object p0

    .line 65
    :cond_3
    :goto_1
    if-nez p2, :cond_4

    .line 66
    .line 67
    const/4 v3, 0x0

    .line 68
    :cond_4
    invoke-static {v3}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 69
    .line 70
    .line 71
    move-result-object p0

    .line 72
    return-object p0
.end method

.method public static d(Ljava/lang/Throwable;)V
    .locals 2

    .line 1
    const-class v0, Ljava/lang/Error;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Ljava/lang/Class;->isInstance(Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-nez v1, :cond_1

    .line 8
    .line 9
    const-class v0, Ljava/lang/RuntimeException;

    .line 10
    .line 11
    invoke-virtual {v0, p0}, Ljava/lang/Class;->isInstance(Ljava/lang/Object;)Z

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    if-nez v1, :cond_0

    .line 16
    .line 17
    new-instance v0, Ljava/lang/RuntimeException;

    .line 18
    .line 19
    invoke-direct {v0, p0}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/Throwable;)V

    .line 20
    .line 21
    .line 22
    throw v0

    .line 23
    :cond_0
    invoke-virtual {v0, p0}, Ljava/lang/Class;->cast(Ljava/lang/Object;)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    check-cast p0, Ljava/lang/Throwable;

    .line 28
    .line 29
    throw p0

    .line 30
    :cond_1
    invoke-virtual {v0, p0}, Ljava/lang/Class;->cast(Ljava/lang/Object;)Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    check-cast p0, Ljava/lang/Throwable;

    .line 35
    .line 36
    throw p0
.end method

.method public static final e(Lad0;Lp30;)V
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
    new-instance v0, Lpj;

    .line 8
    .line 9
    const/4 v1, 0x2

    .line 10
    invoke-direct {v0, p0, p1, v1}, Lpj;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 11
    .line 12
    .line 13
    check-cast p0, Loh1;

    .line 14
    .line 15
    invoke-virtual {p0, v0}, Loh1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;

    .line 16
    .line 17
    .line 18
    return-void
.end method
