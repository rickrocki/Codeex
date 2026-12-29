.class public abstract Lvy3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final a(Lg70;Lg70;Z)Lg70;
    .locals 3

    .line 1
    sget-object p2, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 2
    .line 3
    new-instance v0, Ld30;

    .line 4
    .line 5
    const/4 v1, 0x2

    .line 6
    invoke-direct {v0, v1}, Ld30;-><init>(B)V

    .line 7
    .line 8
    .line 9
    invoke-interface {p0, p2, v0}, Lg70;->M(Ljava/lang/Object;Lkotlin/jvm/functions/Function2;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    check-cast v0, Ljava/lang/Boolean;

    .line 14
    .line 15
    invoke-virtual {v0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    new-instance v2, Ld30;

    .line 20
    .line 21
    invoke-direct {v2, v1}, Ld30;-><init>(B)V

    .line 22
    .line 23
    .line 24
    invoke-interface {p1, p2, v2}, Lg70;->M(Ljava/lang/Object;Lkotlin/jvm/functions/Function2;)Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object p2

    .line 28
    check-cast p2, Ljava/lang/Boolean;

    .line 29
    .line 30
    invoke-virtual {p2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 31
    .line 32
    .line 33
    move-result p2

    .line 34
    if-nez v0, :cond_0

    .line 35
    .line 36
    if-nez p2, :cond_0

    .line 37
    .line 38
    invoke-interface {p0, p1}, Lg70;->E(Lg70;)Lg70;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0

    .line 43
    :cond_0
    new-instance v0, Ld30;

    .line 44
    .line 45
    const/4 v1, 0x3

    .line 46
    invoke-direct {v0, v1}, Ld30;-><init>(B)V

    .line 47
    .line 48
    .line 49
    sget-object v1, Ltk0;->W:Ltk0;

    .line 50
    .line 51
    invoke-interface {p0, v1, v0}, Lg70;->M(Ljava/lang/Object;Lkotlin/jvm/functions/Function2;)Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    check-cast p0, Lg70;

    .line 56
    .line 57
    if-eqz p2, :cond_1

    .line 58
    .line 59
    check-cast p1, Lg70;

    .line 60
    .line 61
    new-instance p2, Ld30;

    .line 62
    .line 63
    const/4 v0, 0x4

    .line 64
    invoke-direct {p2, v0}, Ld30;-><init>(B)V

    .line 65
    .line 66
    .line 67
    invoke-interface {p1, v1, p2}, Lg70;->M(Ljava/lang/Object;Lkotlin/jvm/functions/Function2;)Ljava/lang/Object;

    .line 68
    .line 69
    .line 70
    move-result-object p1

    .line 71
    :cond_1
    check-cast p1, Lg70;

    .line 72
    .line 73
    invoke-interface {p0, p1}, Lg70;->E(Lg70;)Lg70;

    .line 74
    .line 75
    .line 76
    move-result-object p0

    .line 77
    return-object p0
.end method

.method public static final b(Lp70;Lg70;)Lg70;
    .locals 1

    .line 1
    invoke-interface {p0}, Lp70;->f()Lg70;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const/4 v0, 0x1

    .line 6
    invoke-static {p0, p1, v0}, Lvy3;->a(Lg70;Lg70;Z)Lg70;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    sget-object p1, Lhg0;->a:Lec0;

    .line 11
    .line 12
    if-eq p0, p1, :cond_0

    .line 13
    .line 14
    sget-object v0, Lhw1;->Z:Lhw1;

    .line 15
    .line 16
    invoke-interface {p0, v0}, Lg70;->J(Lf70;)Le70;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    if-nez v0, :cond_0

    .line 21
    .line 22
    invoke-interface {p0, p1}, Lg70;->E(Lg70;)Lg70;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    :cond_0
    return-object p0
.end method

.method public static final c(Lq60;Lg70;Ljava/lang/Object;)Lj13;
    .locals 2

    .line 1
    instance-of v0, p0, Lr70;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_2

    .line 5
    .line 6
    sget-object v0, Lyf2;->Y:Lyf2;

    .line 7
    .line 8
    invoke-interface {p1, v0}, Lg70;->J(Lf70;)Le70;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    if-eqz v0, :cond_2

    .line 13
    .line 14
    check-cast p0, Lr70;

    .line 15
    .line 16
    :cond_0
    instance-of v0, p0, Ldg0;

    .line 17
    .line 18
    if-nez v0, :cond_1

    .line 19
    .line 20
    invoke-interface {p0}, Lr70;->getCallerFrame()Lr70;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    if-eqz p0, :cond_1

    .line 25
    .line 26
    instance-of v0, p0, Lj13;

    .line 27
    .line 28
    if-eqz v0, :cond_0

    .line 29
    .line 30
    move-object v1, p0

    .line 31
    check-cast v1, Lj13;

    .line 32
    .line 33
    :cond_1
    if-eqz v1, :cond_2

    .line 34
    .line 35
    invoke-virtual {v1, p1, p2}, Lj13;->m0(Lg70;Ljava/lang/Object;)V

    .line 36
    .line 37
    .line 38
    :cond_2
    return-object v1
.end method

.method public static final d(JLkotlin/jvm/functions/Function2;Ls60;)Ljava/lang/Object;
    .locals 6

    .line 1
    instance-of v0, p3, Lox2;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p3

    .line 6
    check-cast v0, Lox2;

    .line 7
    .line 8
    iget v1, v0, Lox2;->Y:I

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
    iput v1, v0, Lox2;->Y:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lox2;

    .line 21
    .line 22
    invoke-direct {v0, p3}, Ls60;-><init>(Lq60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p3, v0, Lox2;->X:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lox2;->Y:I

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
    iget-object p0, v0, Lox2;->W:Lpc2;

    .line 36
    .line 37
    :try_start_0
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catch Lmx2; {:try_start_0 .. :try_end_0} :catch_0

    .line 38
    .line 39
    .line 40
    return-object p3

    .line 41
    :catch_0
    move-exception p1

    .line 42
    goto :goto_3

    .line 43
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 44
    .line 45
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    return-object v2

    .line 49
    :cond_2
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 50
    .line 51
    .line 52
    const-wide/16 v4, 0x0

    .line 53
    .line 54
    cmp-long p3, p0, v4

    .line 55
    .line 56
    if-lez p3, :cond_4

    .line 57
    .line 58
    new-instance p3, Lpc2;

    .line 59
    .line 60
    invoke-direct {p3}, Ljava/lang/Object;-><init>()V

    .line 61
    .line 62
    .line 63
    :try_start_1
    iput-object p3, v0, Lox2;->W:Lpc2;

    .line 64
    .line 65
    iput v3, v0, Lox2;->Y:I

    .line 66
    .line 67
    new-instance v1, Lnx2;

    .line 68
    .line 69
    invoke-direct {v1, p0, p1, v0}, Lnx2;-><init>(JLs60;)V

    .line 70
    .line 71
    .line 72
    iput-object v1, p3, Lpc2;->W:Ljava/lang/Object;
    :try_end_1
    .catch Lmx2; {:try_start_1 .. :try_end_1} :catch_2

    .line 73
    .line 74
    :try_start_2
    iget-object p0, v1, Lmi2;->a0:Lq60;

    .line 75
    .line 76
    invoke-interface {p0}, Lq60;->getContext()Lg70;

    .line 77
    .line 78
    .line 79
    move-result-object p0

    .line 80
    invoke-static {p0}, Lhz3;->c(Lg70;)Lpd0;

    .line 81
    .line 82
    .line 83
    move-result-object p0

    .line 84
    iget-wide v4, v1, Lnx2;->b0:J

    .line 85
    .line 86
    iget-object p1, v1, Ll;->Z:Lg70;

    .line 87
    .line 88
    invoke-interface {p0, v4, v5, v1, p1}, Lpd0;->v(JLjava/lang/Runnable;Lg70;)Lpg0;

    .line 89
    .line 90
    .line 91
    move-result-object p0

    .line 92
    new-instance p1, Lqg0;

    .line 93
    .line 94
    invoke-direct {p1, p0}, Lqg0;-><init>(Lpg0;)V

    .line 95
    .line 96
    .line 97
    invoke-static {v1, v3, p1}, Lyh3;->b(Lzg1;ZLch1;)Lpg0;

    .line 98
    .line 99
    .line 100
    const/4 p0, 0x0

    .line 101
    invoke-static {v1, p0, v1, p2}, Lez3;->c(Lmi2;ZLjava/lang/Object;Lkotlin/jvm/functions/Function2;)Ljava/lang/Object;

    .line 102
    .line 103
    .line 104
    move-result-object p0
    :try_end_2
    .catch Lmx2; {:try_start_2 .. :try_end_2} :catch_1

    .line 105
    sget-object p1, Lq70;->W:Lq70;

    .line 106
    .line 107
    if-ne p0, p1, :cond_3

    .line 108
    .line 109
    return-object p1

    .line 110
    :cond_3
    return-object p0

    .line 111
    :goto_1
    move-object p1, p0

    .line 112
    goto :goto_2

    .line 113
    :catch_1
    move-exception p0

    .line 114
    goto :goto_1

    .line 115
    :goto_2
    move-object p0, p3

    .line 116
    goto :goto_3

    .line 117
    :catch_2
    move-exception p1

    .line 118
    goto :goto_2

    .line 119
    :goto_3
    iget-object p2, p1, Lmx2;->W:Lnx2;

    .line 120
    .line 121
    iget-object p0, p0, Lpc2;->W:Ljava/lang/Object;

    .line 122
    .line 123
    if-ne p2, p0, :cond_5

    .line 124
    .line 125
    :cond_4
    return-object v2

    .line 126
    :cond_5
    throw p1
.end method
