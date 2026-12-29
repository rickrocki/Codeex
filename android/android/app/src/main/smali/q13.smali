.class public final Lq13;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static a(Ljava/lang/Object;)Lp13;
    .locals 5

    .line 1
    check-cast p0, Li01;

    .line 2
    .line 3
    iget-object v0, p0, Li01;->unknownFields:Lp13;

    .line 4
    .line 5
    sget-object v1, Lp13;->f:Lp13;

    .line 6
    .line 7
    if-ne v0, v1, :cond_0

    .line 8
    .line 9
    new-instance v0, Lp13;

    .line 10
    .line 11
    const/16 v1, 0x8

    .line 12
    .line 13
    new-array v2, v1, [I

    .line 14
    .line 15
    new-array v1, v1, [Ljava/lang/Object;

    .line 16
    .line 17
    const/4 v3, 0x1

    .line 18
    const/4 v4, 0x0

    .line 19
    invoke-direct {v0, v4, v2, v1, v3}, Lp13;-><init>(I[I[Ljava/lang/Object;Z)V

    .line 20
    .line 21
    .line 22
    iput-object v0, p0, Li01;->unknownFields:Lp13;

    .line 23
    .line 24
    :cond_0
    return-object v0
.end method

.method public static b(ILk12;Ljava/lang/Object;)Z
    .locals 8

    .line 1
    iget v0, p1, Lk12;->c:I

    .line 2
    .line 3
    iget-object v1, p1, Lk12;->b:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v1, Lk20;

    .line 6
    .line 7
    ushr-int/lit8 v2, v0, 0x3

    .line 8
    .line 9
    and-int/lit8 v0, v0, 0x7

    .line 10
    .line 11
    const/4 v3, 0x0

    .line 12
    const/4 v4, 0x1

    .line 13
    const/4 v5, 0x3

    .line 14
    if-eqz v0, :cond_a

    .line 15
    .line 16
    if-eq v0, v4, :cond_9

    .line 17
    .line 18
    const/4 v6, 0x2

    .line 19
    if-eq v0, v6, :cond_8

    .line 20
    .line 21
    if-eq v0, v5, :cond_2

    .line 22
    .line 23
    const/4 p0, 0x4

    .line 24
    if-eq v0, p0, :cond_1

    .line 25
    .line 26
    const/4 p0, 0x5

    .line 27
    if-ne v0, p0, :cond_0

    .line 28
    .line 29
    invoke-virtual {p1, p0}, Lk12;->B(I)V

    .line 30
    .line 31
    .line 32
    invoke-virtual {v1}, Lk20;->j()I

    .line 33
    .line 34
    .line 35
    move-result p1

    .line 36
    check-cast p2, Lp13;

    .line 37
    .line 38
    shl-int/2addr v2, v5

    .line 39
    or-int/2addr v2, p0

    .line 40
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    invoke-virtual {p2, v2, p0}, Lp13;->c(ILjava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    return v4

    .line 48
    :cond_0
    invoke-static {}, Lfg1;->b()Leg1;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    throw p0

    .line 53
    :cond_1
    return v3

    .line 54
    :cond_2
    new-instance v0, Lp13;

    .line 55
    .line 56
    const/16 v1, 0x8

    .line 57
    .line 58
    new-array v6, v1, [I

    .line 59
    .line 60
    new-array v1, v1, [Ljava/lang/Object;

    .line 61
    .line 62
    invoke-direct {v0, v3, v6, v1, v4}, Lp13;-><init>(I[I[Ljava/lang/Object;Z)V

    .line 63
    .line 64
    .line 65
    shl-int/2addr v2, v5

    .line 66
    or-int/lit8 v1, v2, 0x4

    .line 67
    .line 68
    add-int/2addr p0, v4

    .line 69
    const/16 v6, 0x64

    .line 70
    .line 71
    if-ge p0, v6, :cond_7

    .line 72
    .line 73
    :cond_3
    invoke-virtual {p1}, Lk12;->b()I

    .line 74
    .line 75
    .line 76
    move-result v6

    .line 77
    const v7, 0x7fffffff

    .line 78
    .line 79
    .line 80
    if-eq v6, v7, :cond_4

    .line 81
    .line 82
    invoke-static {p0, p1, v0}, Lq13;->b(ILk12;Ljava/lang/Object;)Z

    .line 83
    .line 84
    .line 85
    move-result v6

    .line 86
    if-nez v6, :cond_3

    .line 87
    .line 88
    :cond_4
    iget p0, p1, Lk12;->c:I

    .line 89
    .line 90
    if-ne v1, p0, :cond_6

    .line 91
    .line 92
    iget-boolean p0, v0, Lp13;->e:Z

    .line 93
    .line 94
    if-eqz p0, :cond_5

    .line 95
    .line 96
    iput-boolean v3, v0, Lp13;->e:Z

    .line 97
    .line 98
    :cond_5
    check-cast p2, Lp13;

    .line 99
    .line 100
    or-int/2addr v2, v5

    .line 101
    invoke-virtual {p2, v2, v0}, Lp13;->c(ILjava/lang/Object;)V

    .line 102
    .line 103
    .line 104
    return v4

    .line 105
    :cond_6
    new-instance p0, Lfg1;

    .line 106
    .line 107
    const-string p1, "Protocol message end-group tag did not match expected tag."

    .line 108
    .line 109
    invoke-direct {p0, p1}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 110
    .line 111
    .line 112
    throw p0

    .line 113
    :cond_7
    new-instance p0, Lfg1;

    .line 114
    .line 115
    const-string p1, "Protocol message had too many levels of nesting.  May be malicious.  Use setRecursionLimit() to increase the recursion depth limit."

    .line 116
    .line 117
    invoke-direct {p0, p1}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 118
    .line 119
    .line 120
    throw p0

    .line 121
    :cond_8
    invoke-virtual {p1}, Lk12;->h()Lem;

    .line 122
    .line 123
    .line 124
    move-result-object p0

    .line 125
    check-cast p2, Lp13;

    .line 126
    .line 127
    shl-int/2addr v2, v5

    .line 128
    or-int/2addr v2, v6

    .line 129
    invoke-virtual {p2, v2, p0}, Lp13;->c(ILjava/lang/Object;)V

    .line 130
    .line 131
    .line 132
    return v4

    .line 133
    :cond_9
    invoke-virtual {p1, v4}, Lk12;->B(I)V

    .line 134
    .line 135
    .line 136
    invoke-virtual {v1}, Lk20;->k()J

    .line 137
    .line 138
    .line 139
    move-result-wide p0

    .line 140
    check-cast p2, Lp13;

    .line 141
    .line 142
    shl-int/2addr v2, v5

    .line 143
    or-int/2addr v2, v4

    .line 144
    invoke-static {p0, p1}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 145
    .line 146
    .line 147
    move-result-object p0

    .line 148
    invoke-virtual {p2, v2, p0}, Lp13;->c(ILjava/lang/Object;)V

    .line 149
    .line 150
    .line 151
    return v4

    .line 152
    :cond_a
    invoke-virtual {p1, v3}, Lk12;->B(I)V

    .line 153
    .line 154
    .line 155
    invoke-virtual {v1}, Lk20;->n()J

    .line 156
    .line 157
    .line 158
    move-result-wide p0

    .line 159
    check-cast p2, Lp13;

    .line 160
    .line 161
    shl-int/2addr v2, v5

    .line 162
    invoke-static {p0, p1}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 163
    .line 164
    .line 165
    move-result-object p0

    .line 166
    invoke-virtual {p2, v2, p0}, Lp13;->c(ILjava/lang/Object;)V

    .line 167
    .line 168
    .line 169
    return v4
.end method
