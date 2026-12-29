.class public abstract Lz04;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final a(Ljt0;Lj62;ZLs60;)Ljava/lang/Object;
    .locals 7

    .line 1
    instance-of v0, p3, Lkt0;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p3

    .line 6
    check-cast v0, Lkt0;

    .line 7
    .line 8
    iget v1, v0, Lkt0;->b0:I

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
    iput v1, v0, Lkt0;->b0:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lkt0;

    .line 21
    .line 22
    invoke-direct {v0, p3}, Ls60;-><init>(Lq60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p3, v0, Lkt0;->a0:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lkt0;->b0:I

    .line 28
    .line 29
    const/4 v2, 0x0

    .line 30
    const/4 v3, 0x2

    .line 31
    const/4 v4, 0x1

    .line 32
    sget-object v5, Lq70;->W:Lq70;

    .line 33
    .line 34
    if-eqz v1, :cond_3

    .line 35
    .line 36
    if-eq v1, v4, :cond_2

    .line 37
    .line 38
    if-ne v1, v3, :cond_1

    .line 39
    .line 40
    iget-boolean p2, v0, Lkt0;->Z:Z

    .line 41
    .line 42
    iget-object p0, v0, Lkt0;->Y:Lgl;

    .line 43
    .line 44
    iget-object p1, v0, Lkt0;->X:Lj62;

    .line 45
    .line 46
    iget-object v1, v0, Lkt0;->W:Ljt0;

    .line 47
    .line 48
    :try_start_0
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 49
    .line 50
    .line 51
    goto :goto_3

    .line 52
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 53
    .line 54
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 55
    .line 56
    .line 57
    return-object v2

    .line 58
    :cond_2
    iget-boolean p2, v0, Lkt0;->Z:Z

    .line 59
    .line 60
    iget-object p0, v0, Lkt0;->Y:Lgl;

    .line 61
    .line 62
    iget-object p1, v0, Lkt0;->X:Lj62;

    .line 63
    .line 64
    iget-object v1, v0, Lkt0;->W:Ljt0;

    .line 65
    .line 66
    :try_start_1
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 67
    .line 68
    .line 69
    goto :goto_2

    .line 70
    :cond_3
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 71
    .line 72
    .line 73
    instance-of p3, p0, Lfx2;

    .line 74
    .line 75
    if-nez p3, :cond_b

    .line 76
    .line 77
    :try_start_2
    iget-object p3, p1, Lj62;->a0:Lkl;

    .line 78
    .line 79
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 80
    .line 81
    .line 82
    new-instance v1, Lgl;

    .line 83
    .line 84
    invoke-direct {v1, p3}, Lgl;-><init>(Lkl;)V

    .line 85
    .line 86
    .line 87
    :goto_1
    iput-object p0, v0, Lkt0;->W:Ljt0;

    .line 88
    .line 89
    iput-object p1, v0, Lkt0;->X:Lj62;

    .line 90
    .line 91
    iput-object v1, v0, Lkt0;->Y:Lgl;

    .line 92
    .line 93
    iput-boolean p2, v0, Lkt0;->Z:Z

    .line 94
    .line 95
    iput v4, v0, Lkt0;->b0:I

    .line 96
    .line 97
    invoke-virtual {v1, v0}, Lgl;->b(Ls60;)Ljava/lang/Object;

    .line 98
    .line 99
    .line 100
    move-result-object p3

    .line 101
    if-eq p3, v5, :cond_4

    .line 102
    .line 103
    move-object v6, v1

    .line 104
    move-object v1, p0

    .line 105
    move-object p0, v6

    .line 106
    :goto_2
    check-cast p3, Ljava/lang/Boolean;

    .line 107
    .line 108
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 109
    .line 110
    .line 111
    move-result p3

    .line 112
    if-eqz p3, :cond_6

    .line 113
    .line 114
    invoke-virtual {p0}, Lgl;->c()Ljava/lang/Object;

    .line 115
    .line 116
    .line 117
    move-result-object p3

    .line 118
    iput-object v1, v0, Lkt0;->W:Ljt0;

    .line 119
    .line 120
    iput-object p1, v0, Lkt0;->X:Lj62;

    .line 121
    .line 122
    iput-object p0, v0, Lkt0;->Y:Lgl;

    .line 123
    .line 124
    iput-boolean p2, v0, Lkt0;->Z:Z

    .line 125
    .line 126
    iput v3, v0, Lkt0;->b0:I

    .line 127
    .line 128
    invoke-interface {v1, p3, v0}, Ljt0;->emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;

    .line 129
    .line 130
    .line 131
    move-result-object p3
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 132
    if-ne p3, v5, :cond_5

    .line 133
    .line 134
    :cond_4
    return-object v5

    .line 135
    :cond_5
    :goto_3
    move-object v6, v1

    .line 136
    move-object v1, p0

    .line 137
    move-object p0, v6

    .line 138
    goto :goto_1

    .line 139
    :cond_6
    if-eqz p2, :cond_7

    .line 140
    .line 141
    invoke-interface {p1, v2}, La00;->e(Ljava/util/concurrent/CancellationException;)V

    .line 142
    .line 143
    .line 144
    :cond_7
    sget-object p0, Ln13;->a:Ln13;

    .line 145
    .line 146
    return-object p0

    .line 147
    :catchall_0
    move-exception p0

    .line 148
    :try_start_3
    throw p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 149
    :catchall_1
    move-exception p3

    .line 150
    if-eqz p2, :cond_a

    .line 151
    .line 152
    instance-of p2, p0, Ljava/util/concurrent/CancellationException;

    .line 153
    .line 154
    if-eqz p2, :cond_8

    .line 155
    .line 156
    move-object v2, p0

    .line 157
    check-cast v2, Ljava/util/concurrent/CancellationException;

    .line 158
    .line 159
    :cond_8
    if-nez v2, :cond_9

    .line 160
    .line 161
    new-instance v2, Ljava/util/concurrent/CancellationException;

    .line 162
    .line 163
    const-string p2, "Channel was consumed, consumer had failed"

    .line 164
    .line 165
    invoke-direct {v2, p2}, Ljava/util/concurrent/CancellationException;-><init>(Ljava/lang/String;)V

    .line 166
    .line 167
    .line 168
    invoke-virtual {v2, p0}, Ljava/lang/Throwable;->initCause(Ljava/lang/Throwable;)Ljava/lang/Throwable;

    .line 169
    .line 170
    .line 171
    :cond_9
    invoke-virtual {p1, v2}, Lj62;->e(Ljava/util/concurrent/CancellationException;)V

    .line 172
    .line 173
    .line 174
    :cond_a
    throw p3

    .line 175
    :cond_b
    check-cast p0, Lfx2;

    .line 176
    .line 177
    iget-object p0, p0, Lfx2;->W:Ljava/lang/Throwable;

    .line 178
    .line 179
    throw p0
.end method
