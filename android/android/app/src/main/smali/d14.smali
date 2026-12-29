.class public abstract Ld14;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final a(Lit0;Ls60;)Ljava/lang/Object;
    .locals 6

    .line 1
    instance-of v0, p1, Lzt0;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p1

    .line 6
    check-cast v0, Lzt0;

    .line 7
    .line 8
    iget v1, v0, Lzt0;->Z:I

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
    iput v1, v0, Lzt0;->Z:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lzt0;

    .line 21
    .line 22
    invoke-direct {v0, p1}, Ls60;-><init>(Lq60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p1, v0, Lzt0;->Y:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lzt0;->Z:I

    .line 28
    .line 29
    sget-object v2, Lbi3;->a:Lou0;

    .line 30
    .line 31
    const/4 v3, 0x1

    .line 32
    if-eqz v1, :cond_2

    .line 33
    .line 34
    if-ne v1, v3, :cond_1

    .line 35
    .line 36
    iget-object p0, v0, Lzt0;->X:Lko;

    .line 37
    .line 38
    iget-object v1, v0, Lzt0;->W:Lpc2;

    .line 39
    .line 40
    :try_start_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catch Lc; {:try_start_0 .. :try_end_0} :catch_0

    .line 41
    .line 42
    .line 43
    goto :goto_2

    .line 44
    :catch_0
    move-exception p1

    .line 45
    goto :goto_1

    .line 46
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 47
    .line 48
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 49
    .line 50
    .line 51
    const/4 p0, 0x0

    .line 52
    return-object p0

    .line 53
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 54
    .line 55
    .line 56
    new-instance v1, Lpc2;

    .line 57
    .line 58
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 59
    .line 60
    .line 61
    iput-object v2, v1, Lpc2;->W:Ljava/lang/Object;

    .line 62
    .line 63
    new-instance p1, Lko;

    .line 64
    .line 65
    const/4 v4, 0x2

    .line 66
    invoke-direct {p1, v1, v4}, Lko;-><init>(Ljava/lang/Object;B)V

    .line 67
    .line 68
    .line 69
    :try_start_1
    iput-object v1, v0, Lzt0;->W:Lpc2;

    .line 70
    .line 71
    iput-object p1, v0, Lzt0;->X:Lko;

    .line 72
    .line 73
    iput v3, v0, Lzt0;->Z:I

    .line 74
    .line 75
    invoke-interface {p0, p1, v0}, Lit0;->f(Ljt0;Lq60;)Ljava/lang/Object;

    .line 76
    .line 77
    .line 78
    move-result-object p0
    :try_end_1
    .catch Lc; {:try_start_1 .. :try_end_1} :catch_1

    .line 79
    sget-object p1, Lq70;->W:Lq70;

    .line 80
    .line 81
    if-ne p0, p1, :cond_3

    .line 82
    .line 83
    return-object p1

    .line 84
    :catch_1
    move-exception p0

    .line 85
    move-object v5, p1

    .line 86
    move-object p1, p0

    .line 87
    move-object p0, v5

    .line 88
    :goto_1
    iget-object v3, p1, Lc;->W:Ljt0;

    .line 89
    .line 90
    if-ne v3, p0, :cond_5

    .line 91
    .line 92
    invoke-interface {v0}, Lq60;->getContext()Lg70;

    .line 93
    .line 94
    .line 95
    move-result-object p0

    .line 96
    invoke-static {p0}, Lyh3;->a(Lg70;)V

    .line 97
    .line 98
    .line 99
    :cond_3
    :goto_2
    iget-object p0, v1, Lpc2;->W:Ljava/lang/Object;

    .line 100
    .line 101
    if-eq p0, v2, :cond_4

    .line 102
    .line 103
    return-object p0

    .line 104
    :cond_4
    new-instance p0, Ljava/util/NoSuchElementException;

    .line 105
    .line 106
    const-string p1, "Expected at least one element"

    .line 107
    .line 108
    invoke-direct {p0, p1}, Ljava/util/NoSuchElementException;-><init>(Ljava/lang/String;)V

    .line 109
    .line 110
    .line 111
    throw p0

    .line 112
    :cond_5
    throw p1
.end method

.method public static final b(Lit0;Lkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;
    .locals 5

    .line 1
    instance-of v0, p2, Lau0;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Lau0;

    .line 7
    .line 8
    iget v1, v0, Lau0;->Z:I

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
    iput v1, v0, Lau0;->Z:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lau0;

    .line 21
    .line 22
    invoke-direct {v0, p2}, Ls60;-><init>(Lq60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p2, v0, Lau0;->Y:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lau0;->Z:I

    .line 28
    .line 29
    sget-object v2, Lbi3;->a:Lou0;

    .line 30
    .line 31
    const/4 v3, 0x1

    .line 32
    if-eqz v1, :cond_2

    .line 33
    .line 34
    if-ne v1, v3, :cond_1

    .line 35
    .line 36
    iget-object p0, v0, Lau0;->X:Lnn;

    .line 37
    .line 38
    iget-object p1, v0, Lau0;->W:Lpc2;

    .line 39
    .line 40
    :try_start_0
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catch Lc; {:try_start_0 .. :try_end_0} :catch_0

    .line 41
    .line 42
    .line 43
    goto :goto_2

    .line 44
    :catch_0
    move-exception p2

    .line 45
    goto :goto_1

    .line 46
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 47
    .line 48
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 49
    .line 50
    .line 51
    const/4 p0, 0x0

    .line 52
    return-object p0

    .line 53
    :cond_2
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 54
    .line 55
    .line 56
    new-instance p2, Lpc2;

    .line 57
    .line 58
    invoke-direct {p2}, Ljava/lang/Object;-><init>()V

    .line 59
    .line 60
    .line 61
    iput-object v2, p2, Lpc2;->W:Ljava/lang/Object;

    .line 62
    .line 63
    new-instance v1, Lnn;

    .line 64
    .line 65
    const/4 v4, 0x3

    .line 66
    invoke-direct {v1, p1, p2, v4}, Lnn;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 67
    .line 68
    .line 69
    :try_start_1
    iput-object p2, v0, Lau0;->W:Lpc2;

    .line 70
    .line 71
    iput-object v1, v0, Lau0;->X:Lnn;

    .line 72
    .line 73
    iput v3, v0, Lau0;->Z:I

    .line 74
    .line 75
    invoke-interface {p0, v1, v0}, Lit0;->f(Ljt0;Lq60;)Ljava/lang/Object;

    .line 76
    .line 77
    .line 78
    move-result-object p0
    :try_end_1
    .catch Lc; {:try_start_1 .. :try_end_1} :catch_1

    .line 79
    sget-object p1, Lq70;->W:Lq70;

    .line 80
    .line 81
    if-ne p0, p1, :cond_3

    .line 82
    .line 83
    return-object p1

    .line 84
    :cond_3
    move-object p1, p2

    .line 85
    goto :goto_2

    .line 86
    :catch_1
    move-exception p0

    .line 87
    move-object p1, p2

    .line 88
    move-object p2, p0

    .line 89
    move-object p0, v1

    .line 90
    :goto_1
    iget-object v1, p2, Lc;->W:Ljt0;

    .line 91
    .line 92
    if-ne v1, p0, :cond_5

    .line 93
    .line 94
    invoke-interface {v0}, Lq60;->getContext()Lg70;

    .line 95
    .line 96
    .line 97
    move-result-object p0

    .line 98
    invoke-static {p0}, Lyh3;->a(Lg70;)V

    .line 99
    .line 100
    .line 101
    :goto_2
    iget-object p0, p1, Lpc2;->W:Ljava/lang/Object;

    .line 102
    .line 103
    if-eq p0, v2, :cond_4

    .line 104
    .line 105
    return-object p0

    .line 106
    :cond_4
    new-instance p0, Ljava/util/NoSuchElementException;

    .line 107
    .line 108
    const-string p1, "Expected at least one element matching the predicate"

    .line 109
    .line 110
    invoke-direct {p0, p1}, Ljava/util/NoSuchElementException;-><init>(Ljava/lang/String;)V

    .line 111
    .line 112
    .line 113
    throw p0

    .line 114
    :cond_5
    throw p2
.end method
