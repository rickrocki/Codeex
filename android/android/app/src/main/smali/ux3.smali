.class public abstract Lux3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final a(Lzn1;Lkotlin/jvm/functions/Function1;Lq60;)Ljava/lang/Object;
    .locals 6

    .line 1
    sget-object v0, Lzk2;->Y:Lzk2;

    .line 2
    .line 3
    instance-of v1, p2, Lqp2;

    .line 4
    .line 5
    if-eqz v1, :cond_0

    .line 6
    .line 7
    move-object v1, p2

    .line 8
    check-cast v1, Lqp2;

    .line 9
    .line 10
    iget v2, v1, Lqp2;->Y:I

    .line 11
    .line 12
    const/high16 v3, -0x80000000

    .line 13
    .line 14
    and-int v4, v2, v3

    .line 15
    .line 16
    if-eqz v4, :cond_0

    .line 17
    .line 18
    sub-int/2addr v2, v3

    .line 19
    iput v2, v1, Lqp2;->Y:I

    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    new-instance v1, Lqp2;

    .line 23
    .line 24
    invoke-direct {v1, p2}, Ls60;-><init>(Lq60;)V

    .line 25
    .line 26
    .line 27
    :goto_0
    iget-object p2, v1, Lqp2;->X:Ljava/lang/Object;

    .line 28
    .line 29
    sget-object v2, Lq70;->W:Lq70;

    .line 30
    .line 31
    iget v3, v1, Lqp2;->Y:I

    .line 32
    .line 33
    const/4 v4, 0x0

    .line 34
    const/4 v5, 0x1

    .line 35
    if-eqz v3, :cond_2

    .line 36
    .line 37
    if-ne v3, v5, :cond_1

    .line 38
    .line 39
    iget-object p0, v1, Lqp2;->W:Lzn1;

    .line 40
    .line 41
    :try_start_0
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catch Ljava/util/concurrent/CancellationException; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 42
    .line 43
    .line 44
    return-object p2

    .line 45
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 46
    .line 47
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    return-object v4

    .line 51
    :cond_2
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 52
    .line 53
    .line 54
    :try_start_1
    iput-object p0, v1, Lqp2;->W:Lzn1;

    .line 55
    .line 56
    iput v5, v1, Lqp2;->Y:I

    .line 57
    .line 58
    invoke-interface {p1, v1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    move-result-object p0
    :try_end_1
    .catch Ljava/util/concurrent/CancellationException; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 62
    if-ne p0, v2, :cond_3

    .line 63
    .line 64
    return-object v2

    .line 65
    :cond_3
    return-object p0

    .line 66
    :catchall_0
    move-exception p1

    .line 67
    instance-of p2, p1, Landroid/database/SQLException;

    .line 68
    .line 69
    if-eqz p2, :cond_5

    .line 70
    .line 71
    new-instance p2, Lop2;

    .line 72
    .line 73
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 74
    .line 75
    .line 76
    move-result-object v1

    .line 77
    if-nez v1, :cond_4

    .line 78
    .line 79
    new-instance v1, Ljava/lang/StringBuilder;

    .line 80
    .line 81
    const-string v2, "Unexcepted Sqlite exception: "

    .line 82
    .line 83
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 84
    .line 85
    .line 86
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 87
    .line 88
    .line 89
    move-result-object v2

    .line 90
    invoke-static {v2}, Lqc2;->a(Ljava/lang/Class;)Lh10;

    .line 91
    .line 92
    .line 93
    move-result-object v2

    .line 94
    invoke-virtual {v2}, Lh10;->b()Ljava/lang/String;

    .line 95
    .line 96
    .line 97
    move-result-object v2

    .line 98
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 99
    .line 100
    .line 101
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 102
    .line 103
    .line 104
    move-result-object v1

    .line 105
    :cond_4
    invoke-virtual {p1}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 106
    .line 107
    .line 108
    move-result-object v2

    .line 109
    invoke-direct {p2, v1, v2}, Ljava/lang/Exception;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 110
    .line 111
    .line 112
    invoke-virtual {p0}, Lzn1;->a()Ljava/lang/String;

    .line 113
    .line 114
    .line 115
    move-result-object v1

    .line 116
    iget-object v2, p0, Lzn1;->a:Lij1;

    .line 117
    .line 118
    iget-object v2, v2, Lij1;->a:Lzk2;

    .line 119
    .line 120
    invoke-virtual {v2, v0}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 121
    .line 122
    .line 123
    move-result v2

    .line 124
    if-gtz v2, :cond_7

    .line 125
    .line 126
    new-instance v2, Ljava/lang/StringBuilder;

    .line 127
    .line 128
    const-string v3, "Sqlite exception caught: "

    .line 129
    .line 130
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 131
    .line 132
    .line 133
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 134
    .line 135
    .line 136
    move-result-object v3

    .line 137
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 138
    .line 139
    .line 140
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 141
    .line 142
    .line 143
    move-result-object v2

    .line 144
    invoke-virtual {p0, v0, v1, v2, p1}, Lzn1;->b(Lzk2;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 145
    .line 146
    .line 147
    goto :goto_1

    .line 148
    :cond_5
    new-instance p2, Lnp2;

    .line 149
    .line 150
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 151
    .line 152
    .line 153
    move-result-object v1

    .line 154
    if-nez v1, :cond_6

    .line 155
    .line 156
    new-instance v1, Ljava/lang/StringBuilder;

    .line 157
    .line 158
    const-string v2, "Unknown storage exception: "

    .line 159
    .line 160
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 161
    .line 162
    .line 163
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 164
    .line 165
    .line 166
    move-result-object v2

    .line 167
    invoke-static {v2}, Lqc2;->a(Ljava/lang/Class;)Lh10;

    .line 168
    .line 169
    .line 170
    move-result-object v2

    .line 171
    invoke-virtual {v2}, Lh10;->b()Ljava/lang/String;

    .line 172
    .line 173
    .line 174
    move-result-object v2

    .line 175
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 176
    .line 177
    .line 178
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 179
    .line 180
    .line 181
    move-result-object v1

    .line 182
    :cond_6
    invoke-virtual {p1}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 183
    .line 184
    .line 185
    move-result-object v2

    .line 186
    invoke-direct {p2, v1, v2}, Ljava/lang/Exception;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 187
    .line 188
    .line 189
    invoke-virtual {p0}, Lzn1;->a()Ljava/lang/String;

    .line 190
    .line 191
    .line 192
    move-result-object v1

    .line 193
    iget-object v2, p0, Lzn1;->a:Lij1;

    .line 194
    .line 195
    iget-object v2, v2, Lij1;->a:Lzk2;

    .line 196
    .line 197
    invoke-virtual {v2, v0}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 198
    .line 199
    .line 200
    move-result v2

    .line 201
    if-gtz v2, :cond_7

    .line 202
    .line 203
    new-instance v2, Ljava/lang/StringBuilder;

    .line 204
    .line 205
    const-string v3, "Unknown storage exception caught: "

    .line 206
    .line 207
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 208
    .line 209
    .line 210
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 211
    .line 212
    .line 213
    move-result-object v3

    .line 214
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 215
    .line 216
    .line 217
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 218
    .line 219
    .line 220
    move-result-object v2

    .line 221
    invoke-virtual {p0, v0, v1, v2, p1}, Lzn1;->b(Lzk2;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 222
    .line 223
    .line 224
    :cond_7
    :goto_1
    throw p2

    .line 225
    :catch_0
    move-exception p1

    .line 226
    invoke-virtual {p0}, Lzn1;->a()Ljava/lang/String;

    .line 227
    .line 228
    .line 229
    move-result-object p2

    .line 230
    sget-object v0, Lzk2;->X:Lzk2;

    .line 231
    .line 232
    iget-object v1, p0, Lzn1;->a:Lij1;

    .line 233
    .line 234
    iget-object v1, v1, Lij1;->a:Lzk2;

    .line 235
    .line 236
    invoke-virtual {v1, v0}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 237
    .line 238
    .line 239
    move-result v1

    .line 240
    if-gtz v1, :cond_8

    .line 241
    .line 242
    const-string v1, "operation cancelled"

    .line 243
    .line 244
    invoke-virtual {p0, v0, p2, v1, v4}, Lzn1;->b(Lzk2;Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 245
    .line 246
    .line 247
    :cond_8
    throw p1
.end method

.method public static b(Lo21;ZLyd;)Ldv;
    .locals 0

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    if-eqz p2, :cond_0

    .line 4
    .line 5
    new-instance p0, Ldv;

    .line 6
    .line 7
    sget-object p1, Lft;->Z:Lft;

    .line 8
    .line 9
    invoke-direct {p0, p1, p2}, Ldv;-><init>(Lft;Lyd;)V

    .line 10
    .line 11
    .line 12
    return-object p0

    .line 13
    :cond_0
    sget-object p1, Lm21;->b:Lm21;

    .line 14
    .line 15
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 16
    .line 17
    .line 18
    move-result p1

    .line 19
    if-eqz p1, :cond_1

    .line 20
    .line 21
    new-instance p0, Ldv;

    .line 22
    .line 23
    sget-object p1, Lft;->a0:Lft;

    .line 24
    .line 25
    invoke-direct {p0, p1, p2}, Ldv;-><init>(Lft;Lyd;)V

    .line 26
    .line 27
    .line 28
    return-object p0

    .line 29
    :cond_1
    sget-object p1, Ll21;->b:Ll21;

    .line 30
    .line 31
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 32
    .line 33
    .line 34
    move-result p0

    .line 35
    if-eqz p0, :cond_2

    .line 36
    .line 37
    new-instance p0, Ldv;

    .line 38
    .line 39
    sget-object p1, Lft;->Y:Lft;

    .line 40
    .line 41
    invoke-direct {p0, p1, p2}, Ldv;-><init>(Lft;Lyd;)V

    .line 42
    .line 43
    .line 44
    return-object p0

    .line 45
    :cond_2
    const/4 p0, 0x0

    .line 46
    return-object p0
.end method

.method public static c(Lj21;)Ldv;
    .locals 5

    .line 1
    iget v0, p0, Lj21;->b:I

    .line 2
    .line 3
    iget-boolean p0, p0, Lj21;->c:Z

    .line 4
    .line 5
    const/4 v1, 0x4

    .line 6
    const/4 v2, 0x2

    .line 7
    const/4 v3, 0x1

    .line 8
    const/4 v4, 0x6

    .line 9
    if-eq v0, v4, :cond_0

    .line 10
    .line 11
    if-eq v0, v3, :cond_0

    .line 12
    .line 13
    if-eq v0, v2, :cond_0

    .line 14
    .line 15
    if-eq v0, v1, :cond_0

    .line 16
    .line 17
    if-eqz p0, :cond_3

    .line 18
    .line 19
    :cond_0
    if-eqz p0, :cond_1

    .line 20
    .line 21
    if-eq v0, v4, :cond_1

    .line 22
    .line 23
    if-eq v0, v3, :cond_1

    .line 24
    .line 25
    if-eq v0, v2, :cond_1

    .line 26
    .line 27
    if-eq v0, v1, :cond_1

    .line 28
    .line 29
    new-instance v0, Lyd;

    .line 30
    .line 31
    const/4 v1, 0x3

    .line 32
    invoke-direct {v0, v1}, Lyd;-><init>(I)V

    .line 33
    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_1
    invoke-static {v0}, Lux3;->d(I)Lyd;

    .line 37
    .line 38
    .line 39
    move-result-object v0

    .line 40
    :goto_0
    if-nez p0, :cond_2

    .line 41
    .line 42
    sget-object p0, Lft;->Z:Lft;

    .line 43
    .line 44
    goto :goto_1

    .line 45
    :cond_2
    sget-object p0, Lft;->b0:Lft;

    .line 46
    .line 47
    :goto_1
    new-instance v1, Ldv;

    .line 48
    .line 49
    invoke-direct {v1, p0, v0}, Ldv;-><init>(Lft;Lyd;)V

    .line 50
    .line 51
    .line 52
    return-object v1

    .line 53
    :cond_3
    new-instance p0, Ldv;

    .line 54
    .line 55
    sget-object v1, Lft;->a0:Lft;

    .line 56
    .line 57
    invoke-static {v0}, Lux3;->d(I)Lyd;

    .line 58
    .line 59
    .line 60
    move-result-object v0

    .line 61
    invoke-direct {p0, v1, v0}, Ldv;-><init>(Lft;Lyd;)V

    .line 62
    .line 63
    .line 64
    return-object p0
.end method

.method public static d(I)Lyd;
    .locals 5

    .line 1
    const/4 v0, 0x6

    .line 2
    if-eqz p0, :cond_6

    .line 3
    .line 4
    const/4 v1, 0x1

    .line 5
    const/4 v2, 0x2

    .line 6
    if-eq p0, v1, :cond_1

    .line 7
    .line 8
    if-eq p0, v2, :cond_4

    .line 9
    .line 10
    const/4 v1, 0x5

    .line 11
    const/4 v3, 0x3

    .line 12
    if-eq p0, v3, :cond_4

    .line 13
    .line 14
    const/4 v4, 0x4

    .line 15
    if-ne p0, v4, :cond_0

    .line 16
    .line 17
    move v0, v3

    .line 18
    goto :goto_0

    .line 19
    :cond_0
    if-eq p0, v1, :cond_6

    .line 20
    .line 21
    if-ne p0, v0, :cond_2

    .line 22
    .line 23
    :cond_1
    move v0, v2

    .line 24
    goto :goto_0

    .line 25
    :cond_2
    const/4 v1, 0x7

    .line 26
    if-eq p0, v1, :cond_6

    .line 27
    .line 28
    const/16 v2, 0x8

    .line 29
    .line 30
    if-eq p0, v2, :cond_6

    .line 31
    .line 32
    const/16 v2, 0x9

    .line 33
    .line 34
    if-ne p0, v2, :cond_3

    .line 35
    .line 36
    move v0, v4

    .line 37
    goto :goto_0

    .line 38
    :cond_3
    const/16 v2, 0xa

    .line 39
    .line 40
    if-ne p0, v2, :cond_5

    .line 41
    .line 42
    :cond_4
    move v0, v1

    .line 43
    goto :goto_0

    .line 44
    :cond_5
    const/16 v1, 0xb

    .line 45
    .line 46
    if-eq p0, v1, :cond_6

    .line 47
    .line 48
    const/16 v1, 0xc

    .line 49
    .line 50
    if-eq p0, v1, :cond_6

    .line 51
    .line 52
    const/16 v1, 0xd

    .line 53
    .line 54
    if-ne p0, v1, :cond_7

    .line 55
    .line 56
    :cond_6
    :goto_0
    new-instance p0, Lyd;

    .line 57
    .line 58
    invoke-direct {p0, v0}, Lyd;-><init>(I)V

    .line 59
    .line 60
    .line 61
    return-object p0

    .line 62
    :cond_7
    invoke-static {p0}, Lbs;->a(I)Ljava/lang/String;

    .line 63
    .line 64
    .line 65
    move-result-object p0

    .line 66
    const-string v0, "Unexpected CameraError: "

    .line 67
    .line 68
    invoke-virtual {v0, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 69
    .line 70
    .line 71
    move-result-object p0

    .line 72
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 73
    .line 74
    .line 75
    const/4 p0, 0x0

    .line 76
    return-object p0
.end method
