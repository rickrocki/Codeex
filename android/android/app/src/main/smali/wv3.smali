.class public abstract Lwv3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static a:Ljava/lang/Boolean;


# direct methods
.method public static a(Lp70;Lg70;Lkotlin/jvm/functions/Function2;I)Lbd0;
    .locals 1

    .line 1
    and-int/lit8 v0, p3, 0x1

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    sget-object p1, Ltk0;->W:Ltk0;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p3, p3, 0x2

    .line 8
    .line 9
    if-eqz p3, :cond_1

    .line 10
    .line 11
    sget-object p3, Ls70;->W:Ls70;

    .line 12
    .line 13
    goto :goto_0

    .line 14
    :cond_1
    sget-object p3, Ls70;->Z:Ls70;

    .line 15
    .line 16
    :goto_0
    invoke-static {p0, p1}, Lvy3;->b(Lp70;Lg70;)Lg70;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    sget-object p1, Ls70;->X:Ls70;

    .line 21
    .line 22
    if-ne p3, p1, :cond_2

    .line 23
    .line 24
    new-instance p1, Lik1;

    .line 25
    .line 26
    invoke-direct {p1, p0, p2}, Lik1;-><init>(Lg70;Lkotlin/jvm/functions/Function2;)V

    .line 27
    .line 28
    .line 29
    goto :goto_1

    .line 30
    :cond_2
    new-instance p1, Lbd0;

    .line 31
    .line 32
    const/4 v0, 0x1

    .line 33
    invoke-direct {p1, p0, v0}, Ll;-><init>(Lg70;Z)V

    .line 34
    .line 35
    .line 36
    :goto_1
    invoke-virtual {p1, p3, p1, p2}, Ll;->i0(Ls70;Ll;Lkotlin/jvm/functions/Function2;)V

    .line 37
    .line 38
    .line 39
    return-object p1
.end method

.method public static final b(Lp70;Lg70;Ls70;Lkotlin/jvm/functions/Function2;)Lgo2;
    .locals 1

    .line 1
    invoke-static {p0, p1}, Lvy3;->b(Lp70;Lg70;)Lg70;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    sget-object p1, Ls70;->X:Ls70;

    .line 9
    .line 10
    if-ne p2, p1, :cond_0

    .line 11
    .line 12
    new-instance p1, Lkk1;

    .line 13
    .line 14
    invoke-direct {p1, p0, p3}, Lkk1;-><init>(Lg70;Lkotlin/jvm/functions/Function2;)V

    .line 15
    .line 16
    .line 17
    goto :goto_0

    .line 18
    :cond_0
    new-instance p1, Lgo2;

    .line 19
    .line 20
    const/4 v0, 0x1

    .line 21
    invoke-direct {p1, p0, v0}, Ll;-><init>(Lg70;Z)V

    .line 22
    .line 23
    .line 24
    :goto_0
    invoke-virtual {p1, p2, p1, p3}, Ll;->i0(Ls70;Ll;Lkotlin/jvm/functions/Function2;)V

    .line 25
    .line 26
    .line 27
    return-object p1
.end method

.method public static c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;
    .locals 1

    .line 1
    and-int/lit8 v0, p4, 0x1

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    sget-object p1, Ltk0;->W:Ltk0;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p4, p4, 0x2

    .line 8
    .line 9
    if-eqz p4, :cond_1

    .line 10
    .line 11
    sget-object p2, Ls70;->W:Ls70;

    .line 12
    .line 13
    :cond_1
    invoke-static {p0, p1, p2, p3}, Lwv3;->b(Lp70;Lg70;Ls70;Lkotlin/jvm/functions/Function2;)Lgo2;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public static final d(Lg70;Lkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;
    .locals 10

    .line 1
    invoke-interface {p2}, Lq60;->getContext()Lg70;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    sget-object v1, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 6
    .line 7
    new-instance v2, Ld30;

    .line 8
    .line 9
    const/4 v3, 0x2

    .line 10
    invoke-direct {v2, v3}, Ld30;-><init>(B)V

    .line 11
    .line 12
    .line 13
    invoke-interface {p0, v1, v2}, Lg70;->M(Ljava/lang/Object;Lkotlin/jvm/functions/Function2;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    check-cast v1, Ljava/lang/Boolean;

    .line 18
    .line 19
    invoke-virtual {v1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    if-nez v1, :cond_0

    .line 24
    .line 25
    invoke-interface {v0, p0}, Lg70;->E(Lg70;)Lg70;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    goto :goto_0

    .line 30
    :cond_0
    const/4 v1, 0x0

    .line 31
    invoke-static {v0, p0, v1}, Lvy3;->a(Lg70;Lg70;Z)Lg70;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    :goto_0
    invoke-static {p0}, Lyh3;->a(Lg70;)V

    .line 36
    .line 37
    .line 38
    const/4 v1, 0x1

    .line 39
    if-ne p0, v0, :cond_1

    .line 40
    .line 41
    new-instance v0, Lmi2;

    .line 42
    .line 43
    invoke-direct {v0, p2, p0}, Lmi2;-><init>(Lq60;Lg70;)V

    .line 44
    .line 45
    .line 46
    invoke-static {v0, v1, v0, p1}, Lez3;->c(Lmi2;ZLjava/lang/Object;Lkotlin/jvm/functions/Function2;)Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object p0

    .line 50
    goto :goto_1

    .line 51
    :cond_1
    sget-object v2, Lhw1;->Z:Lhw1;

    .line 52
    .line 53
    invoke-interface {p0, v2}, Lg70;->J(Lf70;)Le70;

    .line 54
    .line 55
    .line 56
    move-result-object v4

    .line 57
    invoke-interface {v0, v2}, Lg70;->J(Lf70;)Le70;

    .line 58
    .line 59
    .line 60
    move-result-object v0

    .line 61
    invoke-static {v4, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 62
    .line 63
    .line 64
    move-result v0

    .line 65
    const/4 v2, 0x0

    .line 66
    if-eqz v0, :cond_2

    .line 67
    .line 68
    new-instance v0, Lj13;

    .line 69
    .line 70
    invoke-direct {v0, p2, p0}, Lj13;-><init>(Lq60;Lg70;)V

    .line 71
    .line 72
    .line 73
    iget-object p0, v0, Ll;->Z:Lg70;

    .line 74
    .line 75
    invoke-static {p0, v2}, Lcj3;->f(Lg70;Ljava/lang/Object;)Ljava/lang/Object;

    .line 76
    .line 77
    .line 78
    move-result-object p2

    .line 79
    :try_start_0
    invoke-static {v0, v1, v0, p1}, Lez3;->c(Lmi2;ZLjava/lang/Object;Lkotlin/jvm/functions/Function2;)Ljava/lang/Object;

    .line 80
    .line 81
    .line 82
    move-result-object p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 83
    invoke-static {p0, p2}, Lcj3;->c(Lg70;Ljava/lang/Object;)V

    .line 84
    .line 85
    .line 86
    move-object p0, p1

    .line 87
    goto :goto_1

    .line 88
    :catchall_0
    move-exception v0

    .line 89
    move-object p1, v0

    .line 90
    invoke-static {p0, p2}, Lcj3;->c(Lg70;Ljava/lang/Object;)V

    .line 91
    .line 92
    .line 93
    throw p1

    .line 94
    :cond_2
    new-instance v5, Ldg0;

    .line 95
    .line 96
    invoke-direct {v5, p2, p0}, Lmi2;-><init>(Lq60;Lg70;)V

    .line 97
    .line 98
    .line 99
    :try_start_1
    check-cast p1, Leh;

    .line 100
    .line 101
    invoke-virtual {p1, v5, v5}, Leh;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 102
    .line 103
    .line 104
    move-result-object p0

    .line 105
    invoke-static {p0}, Lvh3;->b(Lq60;)Lq60;

    .line 106
    .line 107
    .line 108
    move-result-object p0

    .line 109
    sget-object p1, Ln13;->a:Ln13;

    .line 110
    .line 111
    invoke-static {p0, p1}, Lso1;->c(Lq60;Ljava/lang/Object;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 112
    .line 113
    .line 114
    :cond_3
    sget-object v4, Lfb;->a:Lsun/misc/Unsafe;

    .line 115
    .line 116
    sget-wide v6, Ldg0;->b0:J

    .line 117
    .line 118
    invoke-virtual {v4, v5, v6, v7}, Lsun/misc/Unsafe;->getIntVolatile(Ljava/lang/Object;J)I

    .line 119
    .line 120
    .line 121
    move-result p0

    .line 122
    if-eqz p0, :cond_5

    .line 123
    .line 124
    if-ne p0, v3, :cond_4

    .line 125
    .line 126
    invoke-virtual {v5}, Loh1;->L()Ljava/lang/Object;

    .line 127
    .line 128
    .line 129
    move-result-object p0

    .line 130
    invoke-static {p0}, Lmh3;->c(Ljava/lang/Object;)Ljava/lang/Object;

    .line 131
    .line 132
    .line 133
    move-result-object p0

    .line 134
    instance-of p1, p0, Ls30;

    .line 135
    .line 136
    if-eqz p1, :cond_6

    .line 137
    .line 138
    check-cast p0, Ls30;

    .line 139
    .line 140
    iget-object p0, p0, Ls30;->a:Ljava/lang/Throwable;

    .line 141
    .line 142
    throw p0

    .line 143
    :cond_4
    const-string p0, "Already suspended"

    .line 144
    .line 145
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 146
    .line 147
    .line 148
    return-object v2

    .line 149
    :cond_5
    const/4 v8, 0x0

    .line 150
    const/4 v9, 0x1

    .line 151
    invoke-virtual/range {v4 .. v9}, Lsun/misc/Unsafe;->compareAndSwapInt(Ljava/lang/Object;JII)Z

    .line 152
    .line 153
    .line 154
    move-result p0

    .line 155
    if-eqz p0, :cond_3

    .line 156
    .line 157
    sget-object p0, Lq70;->W:Lq70;

    .line 158
    .line 159
    :cond_6
    :goto_1
    return-object p0

    .line 160
    :catchall_1
    move-exception v0

    .line 161
    move-object p0, v0

    .line 162
    invoke-static {v5, p0}, Lwx3;->a(Ll;Ljava/lang/Throwable;)V

    .line 163
    .line 164
    .line 165
    throw v2
.end method
