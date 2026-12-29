.class public final Lsf0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public a:Z

.field public b:Ljava/lang/Object;

.field public c:Ljava/lang/Object;

.field public d:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Lxf0;Luf0;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lsf0;->d:Ljava/lang/Object;

    .line 5
    .line 6
    iput-object p2, p0, Lsf0;->c:Ljava/lang/Object;

    .line 7
    .line 8
    iget-boolean p2, p2, Luf0;->d:Z

    .line 9
    .line 10
    if-eqz p2, :cond_0

    .line 11
    .line 12
    const/4 p1, 0x0

    .line 13
    goto :goto_0

    .line 14
    :cond_0
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    const/4 p1, 0x2

    .line 18
    new-array p1, p1, [Z

    .line 19
    .line 20
    :goto_0
    iput-object p1, p0, Lsf0;->b:Ljava/lang/Object;

    .line 21
    .line 22
    return-void
.end method

.method public static b([[[Lxs1;ILxs1;)V
    .locals 3

    .line 1
    iget-byte v0, p2, Lxs1;->d:B

    .line 2
    .line 3
    add-int/2addr p1, v0

    .line 4
    aget-object p0, p0, p1

    .line 5
    .line 6
    iget p1, p2, Lxs1;->c:I

    .line 7
    .line 8
    aget-object p0, p0, p1

    .line 9
    .line 10
    iget-object p1, p2, Lxs1;->a:Ldt1;

    .line 11
    .line 12
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    const/4 v1, 0x2

    .line 17
    const/4 v2, 0x1

    .line 18
    if-eq v0, v2, :cond_3

    .line 19
    .line 20
    if-eq v0, v1, :cond_2

    .line 21
    .line 22
    const/4 v1, 0x4

    .line 23
    if-eq v0, v1, :cond_1

    .line 24
    .line 25
    const/4 v1, 0x6

    .line 26
    if-ne v0, v1, :cond_0

    .line 27
    .line 28
    const/4 v1, 0x0

    .line 29
    goto :goto_0

    .line 30
    :cond_0
    const-string p0, "Illegal mode "

    .line 31
    .line 32
    invoke-static {p1, p0}, Lkk;->s(Ljava/lang/Object;Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    return-void

    .line 36
    :cond_1
    const/4 v1, 0x3

    .line 37
    goto :goto_0

    .line 38
    :cond_2
    move v1, v2

    .line 39
    :cond_3
    :goto_0
    aget-object p1, p0, v1

    .line 40
    .line 41
    if-eqz p1, :cond_4

    .line 42
    .line 43
    iget p1, p1, Lxs1;->f:I

    .line 44
    .line 45
    iget v0, p2, Lxs1;->f:I

    .line 46
    .line 47
    if-gt p1, v0, :cond_4

    .line 48
    .line 49
    return-void

    .line 50
    :cond_4
    aput-object p2, p0, v1

    .line 51
    .line 52
    return-void
.end method

.method public static d(Ldt1;C)Z
    .locals 3

    .line 1
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    const/4 v0, 0x1

    .line 6
    if-eq p0, v0, :cond_2

    .line 7
    .line 8
    const/4 v1, 0x2

    .line 9
    if-eq p0, v1, :cond_0

    .line 10
    .line 11
    const/4 v1, 0x4

    .line 12
    if-eq p0, v1, :cond_3

    .line 13
    .line 14
    const/4 v0, 0x6

    .line 15
    if-ne p0, v0, :cond_4

    .line 16
    .line 17
    invoke-static {p1}, Ljava/lang/String;->valueOf(C)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    invoke-static {p0}, Lhl0;->b(Ljava/lang/String;)Z

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    return p0

    .line 26
    :cond_0
    sget-object p0, Lhl0;->a:[I

    .line 27
    .line 28
    const/16 v1, 0x60

    .line 29
    .line 30
    const/4 v2, -0x1

    .line 31
    if-ge p1, v1, :cond_1

    .line 32
    .line 33
    aget p0, p0, p1

    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_1
    move p0, v2

    .line 37
    :goto_0
    if-eq p0, v2, :cond_4

    .line 38
    .line 39
    goto :goto_1

    .line 40
    :cond_2
    const/16 p0, 0x30

    .line 41
    .line 42
    if-lt p1, p0, :cond_4

    .line 43
    .line 44
    const/16 p0, 0x39

    .line 45
    .line 46
    if-gt p1, p0, :cond_4

    .line 47
    .line 48
    :cond_3
    :goto_1
    return v0

    .line 49
    :cond_4
    const/4 p0, 0x0

    .line 50
    return p0
.end method

.method public static h(I)Lv43;
    .locals 1

    .line 1
    invoke-static {p0}, Lc70;->w(I)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-eqz p0, :cond_1

    .line 6
    .line 7
    const/4 v0, 0x1

    .line 8
    if-eq p0, v0, :cond_0

    .line 9
    .line 10
    const/16 p0, 0x28

    .line 11
    .line 12
    invoke-static {p0}, Lv43;->a(I)Lv43;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0

    .line 17
    :cond_0
    const/16 p0, 0x1a

    .line 18
    .line 19
    invoke-static {p0}, Lv43;->a(I)Lv43;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0

    .line 24
    :cond_1
    const/16 p0, 0x9

    .line 25
    .line 26
    invoke-static {p0}, Lv43;->a(I)Lv43;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    return-object p0
.end method


# virtual methods
.method public final a()V
    .locals 3

    .line 1
    iget-object v0, p0, Lsf0;->d:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lxf0;

    .line 4
    .line 5
    monitor-enter v0

    .line 6
    :try_start_0
    iget-boolean v1, p0, Lsf0;->a:Z

    .line 7
    .line 8
    if-nez v1, :cond_1

    .line 9
    .line 10
    iget-object v1, p0, Lsf0;->c:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast v1, Luf0;

    .line 13
    .line 14
    iget-object v1, v1, Luf0;->f:Lsf0;

    .line 15
    .line 16
    invoke-static {v1, p0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    if-eqz v1, :cond_0

    .line 21
    .line 22
    iget-object v1, p0, Lsf0;->d:Ljava/lang/Object;

    .line 23
    .line 24
    check-cast v1, Lxf0;

    .line 25
    .line 26
    const/4 v2, 0x0

    .line 27
    invoke-virtual {v1, p0, v2}, Lxf0;->e(Lsf0;Z)V

    .line 28
    .line 29
    .line 30
    :cond_0
    const/4 v1, 0x1

    .line 31
    iput-boolean v1, p0, Lsf0;->a:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 32
    .line 33
    monitor-exit v0

    .line 34
    return-void

    .line 35
    :cond_1
    :try_start_1
    const-string p0, "Check failed."

    .line 36
    .line 37
    new-instance v1, Ljava/lang/IllegalStateException;

    .line 38
    .line 39
    invoke-direct {v1, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    throw v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 43
    :catchall_0
    move-exception p0

    .line 44
    monitor-exit v0

    .line 45
    throw p0
.end method

.method public final c(Lv43;[[[Lxs1;ILxs1;)V
    .locals 12

    .line 1
    move v3, p3

    .line 2
    iget-object v0, p0, Lsf0;->b:Ljava/lang/Object;

    .line 3
    .line 4
    move-object v8, v0

    .line 5
    check-cast v8, Ljava/lang/String;

    .line 6
    .line 7
    iget-object v0, p0, Lsf0;->c:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast v0, Loj0;

    .line 10
    .line 11
    iget-object v9, v0, Loj0;->a:[Ljava/nio/charset/CharsetEncoder;

    .line 12
    .line 13
    array-length v2, v9

    .line 14
    iget v0, v0, Loj0;->b:I

    .line 15
    .line 16
    if-ltz v0, :cond_0

    .line 17
    .line 18
    invoke-virtual {v8, p3}, Ljava/lang/String;->charAt(I)C

    .line 19
    .line 20
    .line 21
    move-result v4

    .line 22
    aget-object v5, v9, v0

    .line 23
    .line 24
    invoke-static {v4}, Ljava/lang/String;->valueOf(C)Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object v4

    .line 28
    invoke-virtual {v5, v4}, Ljava/nio/charset/CharsetEncoder;->canEncode(Ljava/lang/CharSequence;)Z

    .line 29
    .line 30
    .line 31
    move-result v4

    .line 32
    if-eqz v4, :cond_0

    .line 33
    .line 34
    add-int/lit8 v2, v0, 0x1

    .line 35
    .line 36
    :goto_0
    move v10, v2

    .line 37
    goto :goto_1

    .line 38
    :cond_0
    const/4 v0, 0x0

    .line 39
    goto :goto_0

    .line 40
    :goto_1
    move v4, v0

    .line 41
    :goto_2
    if-ge v4, v10, :cond_2

    .line 42
    .line 43
    invoke-virtual {v8, p3}, Ljava/lang/String;->charAt(I)C

    .line 44
    .line 45
    .line 46
    move-result v0

    .line 47
    aget-object v2, v9, v4

    .line 48
    .line 49
    invoke-static {v0}, Ljava/lang/String;->valueOf(C)Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    invoke-virtual {v2, v0}, Ljava/nio/charset/CharsetEncoder;->canEncode(Ljava/lang/CharSequence;)Z

    .line 54
    .line 55
    .line 56
    move-result v0

    .line 57
    if-eqz v0, :cond_1

    .line 58
    .line 59
    new-instance v0, Lxs1;

    .line 60
    .line 61
    sget-object v2, Ldt1;->a0:Ldt1;

    .line 62
    .line 63
    const/4 v5, 0x1

    .line 64
    move-object v1, p0

    .line 65
    move-object v7, p1

    .line 66
    move-object/from16 v6, p4

    .line 67
    .line 68
    invoke-direct/range {v0 .. v7}, Lxs1;-><init>(Lsf0;Ldt1;IIILxs1;Lv43;)V

    .line 69
    .line 70
    .line 71
    invoke-static {p2, p3, v0}, Lsf0;->b([[[Lxs1;ILxs1;)V

    .line 72
    .line 73
    .line 74
    :cond_1
    add-int/lit8 v4, v4, 0x1

    .line 75
    .line 76
    goto :goto_2

    .line 77
    :cond_2
    invoke-virtual {v8, p3}, Ljava/lang/String;->charAt(I)C

    .line 78
    .line 79
    .line 80
    move-result v0

    .line 81
    sget-object v2, Ldt1;->c0:Ldt1;

    .line 82
    .line 83
    invoke-static {v2, v0}, Lsf0;->d(Ldt1;C)Z

    .line 84
    .line 85
    .line 86
    move-result v0

    .line 87
    if-eqz v0, :cond_3

    .line 88
    .line 89
    new-instance v0, Lxs1;

    .line 90
    .line 91
    const/4 v4, 0x0

    .line 92
    const/4 v5, 0x1

    .line 93
    move-object v1, p0

    .line 94
    move-object v7, p1

    .line 95
    move-object/from16 v6, p4

    .line 96
    .line 97
    invoke-direct/range {v0 .. v7}, Lxs1;-><init>(Lsf0;Ldt1;IIILxs1;Lv43;)V

    .line 98
    .line 99
    .line 100
    invoke-static {p2, p3, v0}, Lsf0;->b([[[Lxs1;ILxs1;)V

    .line 101
    .line 102
    .line 103
    :cond_3
    invoke-virtual {v8}, Ljava/lang/String;->length()I

    .line 104
    .line 105
    .line 106
    move-result v9

    .line 107
    invoke-virtual {v8, p3}, Ljava/lang/String;->charAt(I)C

    .line 108
    .line 109
    .line 110
    move-result v0

    .line 111
    sget-object v2, Ldt1;->Z:Ldt1;

    .line 112
    .line 113
    invoke-static {v2, v0}, Lsf0;->d(Ldt1;C)Z

    .line 114
    .line 115
    .line 116
    move-result v0

    .line 117
    const/4 v10, 0x2

    .line 118
    const/4 v11, 0x1

    .line 119
    if-eqz v0, :cond_5

    .line 120
    .line 121
    new-instance v0, Lxs1;

    .line 122
    .line 123
    add-int/lit8 v1, v3, 0x1

    .line 124
    .line 125
    if-ge v1, v9, :cond_4

    .line 126
    .line 127
    invoke-virtual {v8, v1}, Ljava/lang/String;->charAt(I)C

    .line 128
    .line 129
    .line 130
    move-result v1

    .line 131
    invoke-static {v2, v1}, Lsf0;->d(Ldt1;C)Z

    .line 132
    .line 133
    .line 134
    move-result v1

    .line 135
    if-eqz v1, :cond_4

    .line 136
    .line 137
    move v5, v10

    .line 138
    goto :goto_3

    .line 139
    :cond_4
    move v5, v11

    .line 140
    :goto_3
    const/4 v4, 0x0

    .line 141
    move-object v1, p0

    .line 142
    move-object v7, p1

    .line 143
    move-object/from16 v6, p4

    .line 144
    .line 145
    invoke-direct/range {v0 .. v7}, Lxs1;-><init>(Lsf0;Ldt1;IIILxs1;Lv43;)V

    .line 146
    .line 147
    .line 148
    invoke-static {p2, p3, v0}, Lsf0;->b([[[Lxs1;ILxs1;)V

    .line 149
    .line 150
    .line 151
    :cond_5
    invoke-virtual {v8, p3}, Ljava/lang/String;->charAt(I)C

    .line 152
    .line 153
    .line 154
    move-result v0

    .line 155
    sget-object v2, Ldt1;->Y:Ldt1;

    .line 156
    .line 157
    invoke-static {v2, v0}, Lsf0;->d(Ldt1;C)Z

    .line 158
    .line 159
    .line 160
    move-result v0

    .line 161
    if-eqz v0, :cond_8

    .line 162
    .line 163
    new-instance v0, Lxs1;

    .line 164
    .line 165
    add-int/lit8 v1, v3, 0x1

    .line 166
    .line 167
    if-ge v1, v9, :cond_7

    .line 168
    .line 169
    invoke-virtual {v8, v1}, Ljava/lang/String;->charAt(I)C

    .line 170
    .line 171
    .line 172
    move-result v1

    .line 173
    invoke-static {v2, v1}, Lsf0;->d(Ldt1;C)Z

    .line 174
    .line 175
    .line 176
    move-result v1

    .line 177
    if-eqz v1, :cond_7

    .line 178
    .line 179
    add-int/lit8 v1, v3, 0x2

    .line 180
    .line 181
    if-ge v1, v9, :cond_6

    .line 182
    .line 183
    invoke-virtual {v8, v1}, Ljava/lang/String;->charAt(I)C

    .line 184
    .line 185
    .line 186
    move-result v1

    .line 187
    invoke-static {v2, v1}, Lsf0;->d(Ldt1;C)Z

    .line 188
    .line 189
    .line 190
    move-result v1

    .line 191
    if-eqz v1, :cond_6

    .line 192
    .line 193
    const/4 v10, 0x3

    .line 194
    :cond_6
    move v5, v10

    .line 195
    goto :goto_4

    .line 196
    :cond_7
    move v5, v11

    .line 197
    :goto_4
    const/4 v4, 0x0

    .line 198
    move-object v1, p0

    .line 199
    move-object v7, p1

    .line 200
    move-object/from16 v6, p4

    .line 201
    .line 202
    invoke-direct/range {v0 .. v7}, Lxs1;-><init>(Lsf0;Ldt1;IIILxs1;Lv43;)V

    .line 203
    .line 204
    .line 205
    invoke-static {p2, p3, v0}, Lsf0;->b([[[Lxs1;ILxs1;)V

    .line 206
    .line 207
    .line 208
    :cond_8
    return-void
.end method

.method public final e()V
    .locals 3

    .line 1
    iget-object v0, p0, Lsf0;->d:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lxf0;

    .line 4
    .line 5
    monitor-enter v0

    .line 6
    :try_start_0
    iget-boolean v1, p0, Lsf0;->a:Z

    .line 7
    .line 8
    if-nez v1, :cond_1

    .line 9
    .line 10
    iget-object v1, p0, Lsf0;->c:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast v1, Luf0;

    .line 13
    .line 14
    iget-object v1, v1, Luf0;->f:Lsf0;

    .line 15
    .line 16
    invoke-static {v1, p0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    const/4 v2, 0x1

    .line 21
    if-eqz v1, :cond_0

    .line 22
    .line 23
    iget-object v1, p0, Lsf0;->d:Ljava/lang/Object;

    .line 24
    .line 25
    check-cast v1, Lxf0;

    .line 26
    .line 27
    invoke-virtual {v1, p0, v2}, Lxf0;->e(Lsf0;Z)V

    .line 28
    .line 29
    .line 30
    :cond_0
    iput-boolean v2, p0, Lsf0;->a:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 31
    .line 32
    monitor-exit v0

    .line 33
    return-void

    .line 34
    :cond_1
    :try_start_1
    const-string p0, "Check failed."

    .line 35
    .line 36
    new-instance v1, Ljava/lang/IllegalStateException;

    .line 37
    .line 38
    invoke-direct {v1, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 39
    .line 40
    .line 41
    throw v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 42
    :catchall_0
    move-exception p0

    .line 43
    monitor-exit v0

    .line 44
    throw p0
.end method

.method public final f()V
    .locals 3

    .line 1
    iget-object v0, p0, Lsf0;->c:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Luf0;

    .line 4
    .line 5
    iget-object v1, v0, Luf0;->f:Lsf0;

    .line 6
    .line 7
    invoke-static {v1, p0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    if-eqz v1, :cond_1

    .line 12
    .line 13
    iget-object v1, p0, Lsf0;->d:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast v1, Lxf0;

    .line 16
    .line 17
    iget-boolean v2, v1, Lxf0;->f0:Z

    .line 18
    .line 19
    if-eqz v2, :cond_0

    .line 20
    .line 21
    const/4 v0, 0x0

    .line 22
    invoke-virtual {v1, p0, v0}, Lxf0;->e(Lsf0;Z)V

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    :cond_0
    const/4 p0, 0x1

    .line 27
    iput-boolean p0, v0, Luf0;->e:Z

    .line 28
    .line 29
    :cond_1
    return-void
.end method

.method public final g(Lv43;)Lag3;
    .locals 12

    .line 1
    iget-object v0, p0, Lsf0;->b:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/lang/String;

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    add-int/lit8 v2, v1, 0x1

    .line 10
    .line 11
    iget-object v3, p0, Lsf0;->c:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast v3, Loj0;

    .line 14
    .line 15
    iget-object v3, v3, Loj0;->a:[Ljava/nio/charset/CharsetEncoder;

    .line 16
    .line 17
    array-length v4, v3

    .line 18
    const/4 v5, 0x3

    .line 19
    new-array v5, v5, [I

    .line 20
    .line 21
    const/4 v6, 0x2

    .line 22
    const/4 v7, 0x4

    .line 23
    aput v7, v5, v6

    .line 24
    .line 25
    const/4 v6, 0x1

    .line 26
    aput v4, v5, v6

    .line 27
    .line 28
    const/4 v4, 0x0

    .line 29
    aput v2, v5, v4

    .line 30
    .line 31
    const-class v2, Lxs1;

    .line 32
    .line 33
    invoke-static {v2, v5}, Ljava/lang/reflect/Array;->newInstance(Ljava/lang/Class;[I)Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v2

    .line 37
    check-cast v2, [[[Lxs1;

    .line 38
    .line 39
    const/4 v5, 0x0

    .line 40
    invoke-virtual {p0, p1, v2, v4, v5}, Lsf0;->c(Lv43;[[[Lxs1;ILxs1;)V

    .line 41
    .line 42
    .line 43
    :goto_0
    if-gt v6, v1, :cond_3

    .line 44
    .line 45
    move v5, v4

    .line 46
    :goto_1
    array-length v8, v3

    .line 47
    if-ge v5, v8, :cond_2

    .line 48
    .line 49
    move v8, v4

    .line 50
    :goto_2
    if-ge v8, v7, :cond_1

    .line 51
    .line 52
    aget-object v9, v2, v6

    .line 53
    .line 54
    aget-object v9, v9, v5

    .line 55
    .line 56
    aget-object v9, v9, v8

    .line 57
    .line 58
    if-eqz v9, :cond_0

    .line 59
    .line 60
    if-ge v6, v1, :cond_0

    .line 61
    .line 62
    invoke-virtual {p0, p1, v2, v6, v9}, Lsf0;->c(Lv43;[[[Lxs1;ILxs1;)V

    .line 63
    .line 64
    .line 65
    :cond_0
    add-int/lit8 v8, v8, 0x1

    .line 66
    .line 67
    goto :goto_2

    .line 68
    :cond_1
    add-int/lit8 v5, v5, 0x1

    .line 69
    .line 70
    goto :goto_1

    .line 71
    :cond_2
    add-int/lit8 v6, v6, 0x1

    .line 72
    .line 73
    goto :goto_0

    .line 74
    :cond_3
    const/4 v5, -0x1

    .line 75
    const v6, 0x7fffffff

    .line 76
    .line 77
    .line 78
    move v9, v4

    .line 79
    move v8, v6

    .line 80
    move v6, v5

    .line 81
    :goto_3
    array-length v10, v3

    .line 82
    if-ge v9, v10, :cond_6

    .line 83
    .line 84
    move v10, v4

    .line 85
    :goto_4
    if-ge v10, v7, :cond_5

    .line 86
    .line 87
    aget-object v11, v2, v1

    .line 88
    .line 89
    aget-object v11, v11, v9

    .line 90
    .line 91
    aget-object v11, v11, v10

    .line 92
    .line 93
    if-eqz v11, :cond_4

    .line 94
    .line 95
    iget v11, v11, Lxs1;->f:I

    .line 96
    .line 97
    if-ge v11, v8, :cond_4

    .line 98
    .line 99
    move v5, v9

    .line 100
    move v6, v10

    .line 101
    move v8, v11

    .line 102
    :cond_4
    add-int/lit8 v10, v10, 0x1

    .line 103
    .line 104
    goto :goto_4

    .line 105
    :cond_5
    add-int/lit8 v9, v9, 0x1

    .line 106
    .line 107
    goto :goto_3

    .line 108
    :cond_6
    if-ltz v5, :cond_7

    .line 109
    .line 110
    new-instance v0, Lag3;

    .line 111
    .line 112
    aget-object v1, v2, v1

    .line 113
    .line 114
    aget-object v1, v1, v5

    .line 115
    .line 116
    aget-object v1, v1, v6

    .line 117
    .line 118
    invoke-direct {v0, p0, p1, v1}, Lag3;-><init>(Lsf0;Lv43;Lxs1;)V

    .line 119
    .line 120
    .line 121
    return-object v0

    .line 122
    :cond_7
    new-instance p0, Ljr;

    .line 123
    .line 124
    const-string p1, "Internal error: failed to encode \""

    .line 125
    .line 126
    const-string v1, "\""

    .line 127
    .line 128
    invoke-static {p1, v0, v1}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 129
    .line 130
    .line 131
    move-result-object p1

    .line 132
    const/16 v0, 0x8

    .line 133
    .line 134
    invoke-direct {p0, p1, v0}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 135
    .line 136
    .line 137
    throw p0
.end method

.method public final i(I)Lcn2;
    .locals 4

    .line 1
    iget-object v0, p0, Lsf0;->d:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lxf0;

    .line 4
    .line 5
    monitor-enter v0

    .line 6
    :try_start_0
    iget-boolean v1, p0, Lsf0;->a:Z

    .line 7
    .line 8
    if-nez v1, :cond_2

    .line 9
    .line 10
    iget-object v1, p0, Lsf0;->c:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast v1, Luf0;

    .line 13
    .line 14
    iget-object v1, v1, Luf0;->f:Lsf0;

    .line 15
    .line 16
    invoke-static {v1, p0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    if-nez v1, :cond_0

    .line 21
    .line 22
    new-instance p0, Llj;

    .line 23
    .line 24
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 25
    .line 26
    .line 27
    monitor-exit v0

    .line 28
    return-object p0

    .line 29
    :cond_0
    :try_start_1
    iget-object v1, p0, Lsf0;->c:Ljava/lang/Object;

    .line 30
    .line 31
    check-cast v1, Luf0;

    .line 32
    .line 33
    iget-boolean v1, v1, Luf0;->d:Z

    .line 34
    .line 35
    const/4 v2, 0x1

    .line 36
    if-nez v1, :cond_1

    .line 37
    .line 38
    iget-object v1, p0, Lsf0;->b:Ljava/lang/Object;

    .line 39
    .line 40
    check-cast v1, [Z

    .line 41
    .line 42
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 43
    .line 44
    .line 45
    aput-boolean v2, v1, p1

    .line 46
    .line 47
    :cond_1
    iget-object v1, p0, Lsf0;->c:Ljava/lang/Object;

    .line 48
    .line 49
    check-cast v1, Luf0;

    .line 50
    .line 51
    iget-object v1, v1, Luf0;->c:Ljava/util/ArrayList;

    .line 52
    .line 53
    invoke-virtual {v1, p1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 54
    .line 55
    .line 56
    move-result-object p1

    .line 57
    check-cast p1, Ljava/io/File;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 58
    .line 59
    :try_start_2
    iget-object v1, p0, Lsf0;->d:Ljava/lang/Object;

    .line 60
    .line 61
    check-cast v1, Lxf0;

    .line 62
    .line 63
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 64
    .line 65
    .line 66
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_2
    .catch Ljava/io/FileNotFoundException; {:try_start_2 .. :try_end_2} :catch_1
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 67
    .line 68
    .line 69
    :try_start_3
    invoke-static {p1}, Lsy1;->a(Ljava/io/File;)Lsb;

    .line 70
    .line 71
    .line 72
    move-result-object p1
    :try_end_3
    .catch Ljava/io/FileNotFoundException; {:try_start_3 .. :try_end_3} :catch_0
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 73
    goto :goto_0

    .line 74
    :catch_0
    :try_start_4
    invoke-virtual {p1}, Ljava/io/File;->getParentFile()Ljava/io/File;

    .line 75
    .line 76
    .line 77
    move-result-object v1

    .line 78
    invoke-virtual {v1}, Ljava/io/File;->mkdirs()Z

    .line 79
    .line 80
    .line 81
    invoke-static {p1}, Lsy1;->a(Ljava/io/File;)Lsb;

    .line 82
    .line 83
    .line 84
    move-result-object p1
    :try_end_4
    .catch Ljava/io/FileNotFoundException; {:try_start_4 .. :try_end_4} :catch_1
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 85
    :goto_0
    :try_start_5
    new-instance v1, Lqq0;

    .line 86
    .line 87
    new-instance v3, Lrc0;

    .line 88
    .line 89
    invoke-direct {v3, p0, v2}, Lrc0;-><init>(Ljava/lang/Object;B)V

    .line 90
    .line 91
    .line 92
    invoke-direct {v1, p1, v3}, Lqq0;-><init>(Lsb;Lkotlin/jvm/functions/Function1;)V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 93
    .line 94
    .line 95
    monitor-exit v0

    .line 96
    return-object v1

    .line 97
    :catch_1
    :try_start_6
    new-instance p0, Llj;

    .line 98
    .line 99
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_0

    .line 100
    .line 101
    .line 102
    monitor-exit v0

    .line 103
    return-object p0

    .line 104
    :cond_2
    :try_start_7
    const-string p0, "Check failed."

    .line 105
    .line 106
    new-instance p1, Ljava/lang/IllegalStateException;

    .line 107
    .line 108
    invoke-direct {p1, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 109
    .line 110
    .line 111
    throw p1
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_0

    .line 112
    :catchall_0
    move-exception p0

    .line 113
    monitor-exit v0

    .line 114
    throw p0
.end method
