.class public abstract Lvv3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final a(Lu52;Lcom/margelo/nitro/camera/TargetCameraPosition;)Lu3;
    .locals 4

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    sget-object v0, Lv52;->a:[I

    .line 8
    .line 9
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    aget v0, v0, v1

    .line 14
    .line 15
    const/4 v1, 0x1

    .line 16
    if-eq v0, v1, :cond_2

    .line 17
    .line 18
    const/4 v1, 0x2

    .line 19
    if-eq v0, v1, :cond_1

    .line 20
    .line 21
    const/4 v2, 0x3

    .line 22
    const/4 v3, 0x0

    .line 23
    if-ne v0, v2, :cond_0

    .line 24
    .line 25
    new-instance p1, Ljava/util/LinkedHashSet;

    .line 26
    .line 27
    invoke-direct {p1}, Ljava/util/LinkedHashSet;-><init>()V

    .line 28
    .line 29
    .line 30
    new-instance v0, Lsk1;

    .line 31
    .line 32
    invoke-direct {v0, v1}, Lsk1;-><init>(I)V

    .line 33
    .line 34
    .line 35
    invoke-virtual {p1, v0}, Ljava/util/AbstractCollection;->add(Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    new-instance v0, Lyu;

    .line 39
    .line 40
    invoke-direct {v0, p1, v3, v3}, Lyu;-><init>(Ljava/util/LinkedHashSet;Ljava/lang/String;Ljava/lang/Integer;)V

    .line 41
    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_0
    invoke-static {p1}, Loy3;->c(Ljava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    throw v3

    .line 48
    :cond_1
    sget-object v0, Lyu;->e:Lyu;

    .line 49
    .line 50
    goto :goto_0

    .line 51
    :cond_2
    sget-object v0, Lyu;->d:Lyu;

    .line 52
    .line 53
    :goto_0
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 54
    .line 55
    .line 56
    iget-object p0, p0, Lu52;->W:Lcl1;

    .line 57
    .line 58
    invoke-virtual {p0, v0}, Lcl1;->g(Lyu;)Lzs;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    check-cast p0, Lu3;

    .line 63
    .line 64
    return-object p0
.end method

.method public static final b(Lg70;Lkotlin/jvm/functions/Function2;)Ljava/lang/Object;
    .locals 5

    .line 1
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    sget-object v1, Lhw1;->Z:Lhw1;

    .line 6
    .line 7
    invoke-interface {p0, v1}, Lg70;->J(Lf70;)Le70;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    check-cast v2, Li70;

    .line 12
    .line 13
    sget-object v3, Ltk0;->W:Ltk0;

    .line 14
    .line 15
    const/4 v4, 0x1

    .line 16
    if-nez v2, :cond_0

    .line 17
    .line 18
    invoke-static {}, Lxw2;->a()Lxn0;

    .line 19
    .line 20
    .line 21
    move-result-object v2

    .line 22
    invoke-interface {p0, v2}, Lg70;->E(Lg70;)Lg70;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    invoke-static {v3, p0, v4}, Lvy3;->a(Lg70;Lg70;Z)Lg70;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    sget-object v3, Lhg0;->a:Lec0;

    .line 31
    .line 32
    if-eq p0, v3, :cond_1

    .line 33
    .line 34
    invoke-interface {p0, v1}, Lg70;->J(Lf70;)Le70;

    .line 35
    .line 36
    .line 37
    move-result-object v1

    .line 38
    if-nez v1, :cond_1

    .line 39
    .line 40
    invoke-interface {p0, v3}, Lg70;->E(Lg70;)Lg70;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    goto :goto_0

    .line 45
    :cond_0
    sget-object v2, Lxw2;->a:Ljava/lang/ThreadLocal;

    .line 46
    .line 47
    invoke-virtual {v2}, Ljava/lang/ThreadLocal;->get()Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    move-result-object v2

    .line 51
    check-cast v2, Lxn0;

    .line 52
    .line 53
    invoke-static {v3, p0, v4}, Lvy3;->a(Lg70;Lg70;Z)Lg70;

    .line 54
    .line 55
    .line 56
    move-result-object p0

    .line 57
    sget-object v3, Lhg0;->a:Lec0;

    .line 58
    .line 59
    if-eq p0, v3, :cond_1

    .line 60
    .line 61
    invoke-interface {p0, v1}, Lg70;->J(Lf70;)Le70;

    .line 62
    .line 63
    .line 64
    move-result-object v1

    .line 65
    if-nez v1, :cond_1

    .line 66
    .line 67
    invoke-interface {p0, v3}, Lg70;->E(Lg70;)Lg70;

    .line 68
    .line 69
    .line 70
    move-result-object p0

    .line 71
    :cond_1
    :goto_0
    new-instance v1, Lrj;

    .line 72
    .line 73
    invoke-direct {v1, p0, v0, v2}, Lrj;-><init>(Lg70;Ljava/lang/Thread;Lxn0;)V

    .line 74
    .line 75
    .line 76
    sget-object p0, Ls70;->W:Ls70;

    .line 77
    .line 78
    invoke-virtual {v1, p0, v1, p1}, Ll;->i0(Ls70;Ll;Lkotlin/jvm/functions/Function2;)V

    .line 79
    .line 80
    .line 81
    const/4 p0, 0x0

    .line 82
    iget-object p1, v1, Lrj;->b0:Lxn0;

    .line 83
    .line 84
    if-eqz p1, :cond_2

    .line 85
    .line 86
    sget v0, Lxn0;->b0:I

    .line 87
    .line 88
    invoke-virtual {p1, p0}, Lxn0;->f0(Z)V

    .line 89
    .line 90
    .line 91
    :cond_2
    :goto_1
    if-eqz p1, :cond_3

    .line 92
    .line 93
    :try_start_0
    invoke-virtual {p1}, Lxn0;->j0()J

    .line 94
    .line 95
    .line 96
    move-result-wide v2

    .line 97
    goto :goto_2

    .line 98
    :cond_3
    const-wide v2, 0x7fffffffffffffffL

    .line 99
    .line 100
    .line 101
    .line 102
    .line 103
    :goto_2
    invoke-virtual {v1}, Loh1;->R()Z

    .line 104
    .line 105
    .line 106
    move-result v0

    .line 107
    if-nez v0, :cond_4

    .line 108
    .line 109
    invoke-static {v1, v2, v3}, Ljava/util/concurrent/locks/LockSupport;->parkNanos(Ljava/lang/Object;J)V

    .line 110
    .line 111
    .line 112
    invoke-static {}, Ljava/lang/Thread;->interrupted()Z

    .line 113
    .line 114
    .line 115
    move-result v0

    .line 116
    if-eqz v0, :cond_2

    .line 117
    .line 118
    new-instance v0, Ljava/lang/InterruptedException;

    .line 119
    .line 120
    invoke-direct {v0}, Ljava/lang/InterruptedException;-><init>()V

    .line 121
    .line 122
    .line 123
    invoke-virtual {v1, v0}, Loh1;->n(Ljava/lang/Object;)Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 124
    .line 125
    .line 126
    goto :goto_1

    .line 127
    :cond_4
    if-eqz p1, :cond_5

    .line 128
    .line 129
    sget v0, Lxn0;->b0:I

    .line 130
    .line 131
    invoke-virtual {p1, p0}, Lxn0;->U(Z)V

    .line 132
    .line 133
    .line 134
    :cond_5
    invoke-virtual {v1}, Loh1;->L()Ljava/lang/Object;

    .line 135
    .line 136
    .line 137
    move-result-object p0

    .line 138
    invoke-static {p0}, Lmh3;->c(Ljava/lang/Object;)Ljava/lang/Object;

    .line 139
    .line 140
    .line 141
    move-result-object p0

    .line 142
    instance-of p1, p0, Ls30;

    .line 143
    .line 144
    if-eqz p1, :cond_6

    .line 145
    .line 146
    move-object p1, p0

    .line 147
    check-cast p1, Ls30;

    .line 148
    .line 149
    goto :goto_3

    .line 150
    :cond_6
    const/4 p1, 0x0

    .line 151
    :goto_3
    if-nez p1, :cond_7

    .line 152
    .line 153
    return-object p0

    .line 154
    :cond_7
    iget-object p0, p1, Ls30;->a:Ljava/lang/Throwable;

    .line 155
    .line 156
    throw p0

    .line 157
    :catchall_0
    move-exception v0

    .line 158
    if-eqz p1, :cond_8

    .line 159
    .line 160
    sget v1, Lxn0;->b0:I

    .line 161
    .line 162
    invoke-virtual {p1, p0}, Lxn0;->U(Z)V

    .line 163
    .line 164
    .line 165
    :cond_8
    throw v0
.end method
