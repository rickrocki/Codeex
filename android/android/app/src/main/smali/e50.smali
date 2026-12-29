.class public final Le50;
.super Lkl;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final n0:Lyk;


# direct methods
.method public constructor <init>(ILyk;Lkotlin/jvm/functions/Function1;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p3}, Lkl;-><init>(ILkotlin/jvm/functions/Function1;)V

    .line 2
    .line 3
    .line 4
    iput-object p2, p0, Le50;->n0:Lyk;

    .line 5
    .line 6
    sget-object p0, Lyk;->W:Lyk;

    .line 7
    .line 8
    const/4 p3, 0x0

    .line 9
    if-eq p2, p0, :cond_1

    .line 10
    .line 11
    const/4 p0, 0x1

    .line 12
    if-lt p1, p0, :cond_0

    .line 13
    .line 14
    return-void

    .line 15
    :cond_0
    const-string p0, "Buffered channel capacity must be at least 1, but "

    .line 16
    .line 17
    const-string p2, " was specified"

    .line 18
    .line 19
    invoke-static {p0, p1, p2}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    invoke-static {p0}, Lkk;->e(Ljava/lang/Object;)V

    .line 24
    .line 25
    .line 26
    throw p3

    .line 27
    :cond_1
    const-class p0, Lkl;

    .line 28
    .line 29
    invoke-static {p0}, Lqc2;->a(Ljava/lang/Class;)Lh10;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    invoke-virtual {p0}, Lh10;->c()Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    const-string p1, " instead"

    .line 38
    .line 39
    const-string p2, "This implementation does not support suspension for senders, use "

    .line 40
    .line 41
    invoke-static {p0, p1, p2}, Lp42;->p(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 42
    .line 43
    .line 44
    throw p3
.end method


# virtual methods
.method public final K(Ljava/lang/Object;Z)Ljava/lang/Object;
    .locals 18

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v1, v0, Le50;->n0:Lyk;

    .line 4
    .line 5
    sget-object v2, Lyk;->Y:Lyk;

    .line 6
    .line 7
    sget-object v8, Ln13;->a:Ln13;

    .line 8
    .line 9
    const/4 v9, 0x0

    .line 10
    if-ne v1, v2, :cond_1

    .line 11
    .line 12
    invoke-super/range {p0 .. p1}, Lkl;->g(Ljava/lang/Object;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    instance-of v2, v1, Lj00;

    .line 17
    .line 18
    if-eqz v2, :cond_0

    .line 19
    .line 20
    instance-of v2, v1, Li00;

    .line 21
    .line 22
    if-nez v2, :cond_0

    .line 23
    .line 24
    if-eqz p2, :cond_d

    .line 25
    .line 26
    iget-object v0, v0, Lkl;->X:Lkotlin/jvm/functions/Function1;

    .line 27
    .line 28
    if-eqz v0, :cond_d

    .line 29
    .line 30
    move-object/from16 v3, p1

    .line 31
    .line 32
    invoke-static {v0, v3, v9}, Lwu3;->b(Lkotlin/jvm/functions/Function1;Ljava/lang/Object;Lqh;)Lqh;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    if-eqz v0, :cond_d

    .line 37
    .line 38
    throw v0

    .line 39
    :cond_0
    return-object v1

    .line 40
    :cond_1
    move-object/from16 v3, p1

    .line 41
    .line 42
    sget-object v6, Lml;->d:Lou0;

    .line 43
    .line 44
    sget-object v1, Lfb;->a:Lsun/misc/Unsafe;

    .line 45
    .line 46
    sget-wide v4, Lkl;->l0:J

    .line 47
    .line 48
    invoke-virtual {v1, v0, v4, v5}, Lsun/misc/Unsafe;->getObjectVolatile(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    move-result-object v1

    .line 52
    check-cast v1, Ll00;

    .line 53
    .line 54
    :goto_0
    sget-object v2, Lkl;->Z:Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;

    .line 55
    .line 56
    invoke-virtual {v2, v0}, Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;->getAndIncrement(Ljava/lang/Object;)J

    .line 57
    .line 58
    .line 59
    move-result-wide v4

    .line 60
    const-wide v10, 0xfffffffffffffffL

    .line 61
    .line 62
    .line 63
    .line 64
    .line 65
    and-long/2addr v10, v4

    .line 66
    const/4 v2, 0x0

    .line 67
    invoke-virtual {v0, v4, v5, v2}, Lkl;->t(JZ)Z

    .line 68
    .line 69
    .line 70
    move-result v7

    .line 71
    sget v12, Lml;->b:I

    .line 72
    .line 73
    int-to-long v13, v12

    .line 74
    div-long v4, v10, v13

    .line 75
    .line 76
    move-object v15, v9

    .line 77
    move-wide/from16 v16, v10

    .line 78
    .line 79
    rem-long v9, v16, v13

    .line 80
    .line 81
    long-to-int v2, v9

    .line 82
    iget-wide v9, v1, Lfj2;->Z:J

    .line 83
    .line 84
    cmp-long v9, v9, v4

    .line 85
    .line 86
    if-eqz v9, :cond_4

    .line 87
    .line 88
    invoke-virtual {v0, v4, v5, v1}, Lkl;->j(JLl00;)Ll00;

    .line 89
    .line 90
    .line 91
    move-result-object v4

    .line 92
    if-nez v4, :cond_3

    .line 93
    .line 94
    if-eqz v7, :cond_2

    .line 95
    .line 96
    invoke-virtual {v0}, Lkl;->p()Ljava/lang/Throwable;

    .line 97
    .line 98
    .line 99
    move-result-object v0

    .line 100
    new-instance v1, Li00;

    .line 101
    .line 102
    invoke-direct {v1, v0}, Li00;-><init>(Ljava/lang/Throwable;)V

    .line 103
    .line 104
    .line 105
    return-object v1

    .line 106
    :cond_2
    :goto_1
    move-object v9, v15

    .line 107
    goto :goto_0

    .line 108
    :cond_3
    move-object v1, v4

    .line 109
    :cond_4
    move-wide/from16 v4, v16

    .line 110
    .line 111
    invoke-virtual/range {v0 .. v7}, Lkl;->H(Ll00;ILjava/lang/Object;JLjava/lang/Object;Z)I

    .line 112
    .line 113
    .line 114
    move-result v9

    .line 115
    move-wide/from16 v16, v4

    .line 116
    .line 117
    if-eqz v9, :cond_e

    .line 118
    .line 119
    const/4 v3, 0x1

    .line 120
    if-eq v9, v3, :cond_d

    .line 121
    .line 122
    const/4 v3, 0x2

    .line 123
    if-eq v9, v3, :cond_9

    .line 124
    .line 125
    const/4 v2, 0x3

    .line 126
    if-eq v9, v2, :cond_8

    .line 127
    .line 128
    const/4 v2, 0x4

    .line 129
    if-eq v9, v2, :cond_6

    .line 130
    .line 131
    const/4 v2, 0x5

    .line 132
    if-ne v9, v2, :cond_5

    .line 133
    .line 134
    invoke-virtual {v1}, Lx40;->a()V

    .line 135
    .line 136
    .line 137
    :cond_5
    move-object/from16 v3, p1

    .line 138
    .line 139
    goto :goto_1

    .line 140
    :cond_6
    invoke-virtual {v0}, Lkl;->o()J

    .line 141
    .line 142
    .line 143
    move-result-wide v2

    .line 144
    cmp-long v2, v16, v2

    .line 145
    .line 146
    if-gez v2, :cond_7

    .line 147
    .line 148
    invoke-virtual {v1}, Lx40;->a()V

    .line 149
    .line 150
    .line 151
    :cond_7
    invoke-virtual {v0}, Lkl;->p()Ljava/lang/Throwable;

    .line 152
    .line 153
    .line 154
    move-result-object v0

    .line 155
    new-instance v1, Li00;

    .line 156
    .line 157
    invoke-direct {v1, v0}, Li00;-><init>(Ljava/lang/Throwable;)V

    .line 158
    .line 159
    .line 160
    return-object v1

    .line 161
    :cond_8
    const-string v0, "unexpected"

    .line 162
    .line 163
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 164
    .line 165
    .line 166
    return-object v15

    .line 167
    :cond_9
    if-eqz v7, :cond_a

    .line 168
    .line 169
    invoke-virtual {v1}, Lfj2;->h()V

    .line 170
    .line 171
    .line 172
    invoke-virtual {v0}, Lkl;->p()Ljava/lang/Throwable;

    .line 173
    .line 174
    .line 175
    move-result-object v0

    .line 176
    new-instance v1, Li00;

    .line 177
    .line 178
    invoke-direct {v1, v0}, Li00;-><init>(Ljava/lang/Throwable;)V

    .line 179
    .line 180
    .line 181
    return-object v1

    .line 182
    :cond_a
    instance-of v3, v6, Lw83;

    .line 183
    .line 184
    if-eqz v3, :cond_b

    .line 185
    .line 186
    move-object v9, v6

    .line 187
    check-cast v9, Lw83;

    .line 188
    .line 189
    goto :goto_2

    .line 190
    :cond_b
    move-object v9, v15

    .line 191
    :goto_2
    if-eqz v9, :cond_c

    .line 192
    .line 193
    add-int v3, v2, v12

    .line 194
    .line 195
    invoke-interface {v9, v1, v3}, Lw83;->a(Lfj2;I)V

    .line 196
    .line 197
    .line 198
    :cond_c
    iget-wide v3, v1, Lfj2;->Z:J

    .line 199
    .line 200
    mul-long/2addr v3, v13

    .line 201
    int-to-long v1, v2

    .line 202
    add-long/2addr v3, v1

    .line 203
    invoke-virtual {v0, v3, v4}, Lkl;->f(J)V

    .line 204
    .line 205
    .line 206
    :cond_d
    return-object v8

    .line 207
    :cond_e
    invoke-virtual {v1}, Lx40;->a()V

    .line 208
    .line 209
    .line 210
    return-object v8
.end method

.method public final a(Lq60;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 1

    .line 1
    const/4 p1, 0x1

    .line 2
    invoke-virtual {p0, p2, p1}, Le50;->K(Ljava/lang/Object;Z)Ljava/lang/Object;

    .line 3
    .line 4
    .line 5
    move-result-object p1

    .line 6
    instance-of p1, p1, Li00;

    .line 7
    .line 8
    if-eqz p1, :cond_1

    .line 9
    .line 10
    iget-object p1, p0, Lkl;->X:Lkotlin/jvm/functions/Function1;

    .line 11
    .line 12
    if-eqz p1, :cond_0

    .line 13
    .line 14
    const/4 v0, 0x0

    .line 15
    invoke-static {p1, p2, v0}, Lwu3;->b(Lkotlin/jvm/functions/Function1;Ljava/lang/Object;Lqh;)Lqh;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    if-eqz p1, :cond_0

    .line 20
    .line 21
    invoke-virtual {p0}, Lkl;->p()Ljava/lang/Throwable;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    invoke-static {p1, p0}, Li04;->a(Ljava/lang/Throwable;Ljava/lang/Throwable;)V

    .line 26
    .line 27
    .line 28
    throw p1

    .line 29
    :cond_0
    invoke-virtual {p0}, Lkl;->p()Ljava/lang/Throwable;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    throw p0

    .line 34
    :cond_1
    sget-object p0, Ln13;->a:Ln13;

    .line 35
    .line 36
    return-object p0
.end method

.method public final g(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-virtual {p0, p1, v0}, Le50;->K(Ljava/lang/Object;Z)Ljava/lang/Object;

    .line 3
    .line 4
    .line 5
    move-result-object p0

    .line 6
    return-object p0
.end method

.method public final w()Z
    .locals 1

    .line 1
    iget-object p0, p0, Le50;->n0:Lyk;

    .line 2
    .line 3
    sget-object v0, Lyk;->X:Lyk;

    .line 4
    .line 5
    if-ne p0, v0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x1

    .line 8
    return p0

    .line 9
    :cond_0
    const/4 p0, 0x0

    .line 10
    return p0
.end method
