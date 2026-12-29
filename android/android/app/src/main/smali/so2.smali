.class public final Lso2;
.super Lp0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lit0;
.implements Lsz0;
.implements Lqo2;
.implements Ldl2;
.implements Ljt0;


# static fields
.field public static final synthetic b0:J


# instance fields
.field private volatile synthetic _state$volatile:Ljava/lang/Object;

.field public a0:I


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    sget-object v0, Lfb;->a:Lsun/misc/Unsafe;

    .line 2
    .line 3
    const-class v1, Lso2;

    .line 4
    .line 5
    const-string v2, "_state$volatile"

    .line 6
    .line 7
    invoke-virtual {v1, v2}, Ljava/lang/Class;->getDeclaredField(Ljava/lang/String;)Ljava/lang/reflect/Field;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    invoke-virtual {v0, v1}, Lsun/misc/Unsafe;->objectFieldOffset(Ljava/lang/reflect/Field;)J

    .line 12
    .line 13
    .line 14
    move-result-wide v0

    .line 15
    sput-wide v0, Lso2;->b0:J

    .line 16
    .line 17
    return-void
.end method

.method public constructor <init>(Ljava/lang/Object;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lso2;->_state$volatile:Ljava/lang/Object;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final b()Lq0;
    .locals 0

    .line 1
    new-instance p0, Lto2;

    .line 2
    .line 3
    invoke-direct {p0}, Lto2;-><init>()V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method public final c()[Lq0;
    .locals 0

    .line 1
    const/4 p0, 0x2

    .line 2
    new-array p0, p0, [Lto2;

    .line 3
    .line 4
    return-object p0
.end method

.method public final emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-virtual {p0, p1}, Lso2;->i(Ljava/lang/Object;)V

    .line 2
    .line 3
    .line 4
    sget-object p0, Ln13;->a:Ln13;

    .line 5
    .line 6
    return-object p0
.end method

.method public final f(Ljt0;Lq60;)Ljava/lang/Object;
    .locals 13

    .line 1
    instance-of v0, p2, Lro2;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Lro2;

    .line 7
    .line 8
    iget v1, v0, Lro2;->d0:I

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
    iput v1, v0, Lro2;->d0:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lro2;

    .line 21
    .line 22
    invoke-direct {v0, p0, p2}, Lro2;-><init>(Lso2;Lq60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p2, v0, Lro2;->b0:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lro2;->d0:I

    .line 28
    .line 29
    sget-object v2, Lq70;->W:Lq70;

    .line 30
    .line 31
    const/4 v3, 0x0

    .line 32
    const/4 v4, 0x3

    .line 33
    const/4 v5, 0x2

    .line 34
    const/4 v6, 0x1

    .line 35
    if-eqz v1, :cond_4

    .line 36
    .line 37
    if-eq v1, v6, :cond_3

    .line 38
    .line 39
    if-eq v1, v5, :cond_2

    .line 40
    .line 41
    if-ne v1, v4, :cond_1

    .line 42
    .line 43
    iget-object p0, v0, Lro2;->a0:Ljava/lang/Object;

    .line 44
    .line 45
    iget-object p1, v0, Lro2;->Z:Lzg1;

    .line 46
    .line 47
    iget-object v1, v0, Lro2;->Y:Lto2;

    .line 48
    .line 49
    iget-object v7, v0, Lro2;->X:Ljt0;

    .line 50
    .line 51
    iget-object v8, v0, Lro2;->W:Lso2;

    .line 52
    .line 53
    :try_start_0
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 54
    .line 55
    .line 56
    goto :goto_2

    .line 57
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 58
    .line 59
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 60
    .line 61
    .line 62
    return-object v3

    .line 63
    :cond_2
    iget-object p0, v0, Lro2;->a0:Ljava/lang/Object;

    .line 64
    .line 65
    iget-object p1, v0, Lro2;->Z:Lzg1;

    .line 66
    .line 67
    iget-object v1, v0, Lro2;->Y:Lto2;

    .line 68
    .line 69
    iget-object v7, v0, Lro2;->X:Ljt0;

    .line 70
    .line 71
    iget-object v8, v0, Lro2;->W:Lso2;

    .line 72
    .line 73
    :try_start_1
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 74
    .line 75
    .line 76
    goto :goto_4

    .line 77
    :cond_3
    iget-object v1, v0, Lro2;->Y:Lto2;

    .line 78
    .line 79
    iget-object p1, v0, Lro2;->X:Ljt0;

    .line 80
    .line 81
    iget-object p0, v0, Lro2;->W:Lso2;

    .line 82
    .line 83
    :try_start_2
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 84
    .line 85
    .line 86
    goto :goto_1

    .line 87
    :cond_4
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 88
    .line 89
    .line 90
    invoke-virtual {p0}, Lp0;->a()Lq0;

    .line 91
    .line 92
    .line 93
    move-result-object p2

    .line 94
    check-cast p2, Lto2;

    .line 95
    .line 96
    move-object v1, p2

    .line 97
    :goto_1
    :try_start_3
    invoke-interface {v0}, Lq60;->getContext()Lg70;

    .line 98
    .line 99
    .line 100
    move-result-object p2

    .line 101
    sget-object v7, La24;->Z:La24;

    .line 102
    .line 103
    invoke-interface {p2, v7}, Lg70;->J(Lf70;)Le70;

    .line 104
    .line 105
    .line 106
    move-result-object p2

    .line 107
    check-cast p2, Lzg1;
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 108
    .line 109
    move-object v8, p0

    .line 110
    move-object v7, p1

    .line 111
    move-object p1, p2

    .line 112
    move-object p0, v3

    .line 113
    :cond_5
    :goto_2
    if-eqz v8, :cond_e

    .line 114
    .line 115
    :try_start_4
    sget-object p2, Lfb;->a:Lsun/misc/Unsafe;

    .line 116
    .line 117
    sget-wide v9, Lso2;->b0:J

    .line 118
    .line 119
    invoke-virtual {p2, v8, v9, v10}, Lsun/misc/Unsafe;->getObjectVolatile(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 120
    .line 121
    .line 122
    move-result-object p2

    .line 123
    if-eqz p1, :cond_6

    .line 124
    .line 125
    invoke-interface {p1}, Lzg1;->d()Z

    .line 126
    .line 127
    .line 128
    move-result v9

    .line 129
    if-nez v9, :cond_6

    .line 130
    .line 131
    invoke-interface {p1}, Lzg1;->s()Ljava/util/concurrent/CancellationException;

    .line 132
    .line 133
    .line 134
    move-result-object p0

    .line 135
    throw p0

    .line 136
    :cond_6
    if-eqz p0, :cond_7

    .line 137
    .line 138
    invoke-virtual {p0, p2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 139
    .line 140
    .line 141
    move-result v9

    .line 142
    if-nez v9, :cond_9

    .line 143
    .line 144
    :cond_7
    sget-object p0, Lbi3;->a:Lou0;

    .line 145
    .line 146
    if-ne p2, p0, :cond_8

    .line 147
    .line 148
    move-object p0, v3

    .line 149
    goto :goto_3

    .line 150
    :cond_8
    move-object p0, p2

    .line 151
    :goto_3
    iput-object v8, v0, Lro2;->W:Lso2;

    .line 152
    .line 153
    iput-object v7, v0, Lro2;->X:Ljt0;

    .line 154
    .line 155
    iput-object v1, v0, Lro2;->Y:Lto2;

    .line 156
    .line 157
    iput-object p1, v0, Lro2;->Z:Lzg1;

    .line 158
    .line 159
    iput-object p2, v0, Lro2;->a0:Ljava/lang/Object;

    .line 160
    .line 161
    iput v5, v0, Lro2;->d0:I

    .line 162
    .line 163
    invoke-interface {v7, p0, v0}, Ljt0;->emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;

    .line 164
    .line 165
    .line 166
    move-result-object p0

    .line 167
    if-eq p0, v2, :cond_d

    .line 168
    .line 169
    move-object p0, p2

    .line 170
    :cond_9
    :goto_4
    iget-object p2, v1, Lto2;->a:Ljava/util/concurrent/atomic/AtomicReference;

    .line 171
    .line 172
    sget-object v9, Lxi3;->a:Lou0;

    .line 173
    .line 174
    invoke-virtual {p2, v9}, Ljava/util/concurrent/atomic/AtomicReference;->getAndSet(Ljava/lang/Object;)Ljava/lang/Object;

    .line 175
    .line 176
    .line 177
    move-result-object p2

    .line 178
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 179
    .line 180
    .line 181
    sget-object v10, Lxi3;->b:Lou0;

    .line 182
    .line 183
    if-eq p2, v10, :cond_5

    .line 184
    .line 185
    iput-object v8, v0, Lro2;->W:Lso2;

    .line 186
    .line 187
    iput-object v7, v0, Lro2;->X:Ljt0;

    .line 188
    .line 189
    iput-object v1, v0, Lro2;->Y:Lto2;

    .line 190
    .line 191
    iput-object p1, v0, Lro2;->Z:Lzg1;

    .line 192
    .line 193
    iput-object p0, v0, Lro2;->a0:Ljava/lang/Object;

    .line 194
    .line 195
    iput v4, v0, Lro2;->d0:I

    .line 196
    .line 197
    sget-object p2, Ln13;->a:Ln13;

    .line 198
    .line 199
    new-instance v10, Lzw;

    .line 200
    .line 201
    invoke-static {v0}, Lvh3;->b(Lq60;)Lq60;

    .line 202
    .line 203
    .line 204
    move-result-object v11

    .line 205
    invoke-direct {v10, v6, v11}, Lzw;-><init>(ILq60;)V

    .line 206
    .line 207
    .line 208
    invoke-virtual {v10}, Lzw;->t()V

    .line 209
    .line 210
    .line 211
    iget-object v11, v1, Lto2;->a:Ljava/util/concurrent/atomic/AtomicReference;

    .line 212
    .line 213
    :cond_a
    invoke-virtual {v11, v9, v10}, Ljava/util/concurrent/atomic/AtomicReference;->compareAndSet(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 214
    .line 215
    .line 216
    move-result v12

    .line 217
    if-nez v12, :cond_b

    .line 218
    .line 219
    invoke-virtual {v11}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 220
    .line 221
    .line 222
    move-result-object v12

    .line 223
    if-eq v12, v9, :cond_a

    .line 224
    .line 225
    invoke-virtual {v10, p2}, Lzw;->resumeWith(Ljava/lang/Object;)V

    .line 226
    .line 227
    .line 228
    :cond_b
    invoke-virtual {v10}, Lzw;->r()Ljava/lang/Object;

    .line 229
    .line 230
    .line 231
    move-result-object v9

    .line 232
    if-ne v9, v2, :cond_c

    .line 233
    .line 234
    move-object p2, v9

    .line 235
    :cond_c
    if-ne p2, v2, :cond_5

    .line 236
    .line 237
    :cond_d
    return-object v2

    .line 238
    :cond_e
    new-instance p0, Ljava/lang/ClassCastException;

    .line 239
    .line 240
    invoke-direct {p0}, Ljava/lang/ClassCastException;-><init>()V

    .line 241
    .line 242
    .line 243
    throw p0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 244
    :catchall_0
    move-exception p0

    .line 245
    goto :goto_5

    .line 246
    :catchall_1
    move-exception p1

    .line 247
    move-object v8, p0

    .line 248
    move-object p0, p1

    .line 249
    :goto_5
    invoke-virtual {v8, v1}, Lp0;->d(Lq0;)V

    .line 250
    .line 251
    .line 252
    throw p0
.end method

.method public final g(Ljava/lang/Object;Ljava/lang/Object;)Z
    .locals 1

    .line 1
    sget-object v0, Lbi3;->a:Lou0;

    .line 2
    .line 3
    if-nez p1, :cond_0

    .line 4
    .line 5
    move-object p1, v0

    .line 6
    :cond_0
    if-nez p2, :cond_1

    .line 7
    .line 8
    move-object p2, v0

    .line 9
    :cond_1
    invoke-virtual {p0, p1, p2}, Lso2;->j(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    return p0
.end method

.method public final h()Ljava/lang/Object;
    .locals 3

    .line 1
    sget-object v0, Lfb;->a:Lsun/misc/Unsafe;

    .line 2
    .line 3
    sget-wide v1, Lso2;->b0:J

    .line 4
    .line 5
    invoke-virtual {v0, p0, v1, v2}, Lsun/misc/Unsafe;->getObjectVolatile(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    sget-object v0, Lbi3;->a:Lou0;

    .line 10
    .line 11
    if-ne p0, v0, :cond_0

    .line 12
    .line 13
    const/4 p0, 0x0

    .line 14
    :cond_0
    return-object p0
.end method

.method public final i(Ljava/lang/Object;)V
    .locals 1

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    sget-object p1, Lbi3;->a:Lou0;

    .line 4
    .line 5
    :cond_0
    const/4 v0, 0x0

    .line 6
    invoke-virtual {p0, v0, p1}, Lso2;->j(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final j(Ljava/lang/Object;Ljava/lang/Object;)Z
    .locals 9

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    sget-object v0, Lfb;->a:Lsun/misc/Unsafe;

    .line 3
    .line 4
    sget-wide v1, Lso2;->b0:J

    .line 5
    .line 6
    invoke-virtual {v0, p0, v1, v2}, Lsun/misc/Unsafe;->getObjectVolatile(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object v3

    .line 10
    const/4 v4, 0x0

    .line 11
    if-eqz p1, :cond_0

    .line 12
    .line 13
    invoke-static {v3, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    move-result p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 17
    if-nez p1, :cond_0

    .line 18
    .line 19
    monitor-exit p0

    .line 20
    return v4

    .line 21
    :cond_0
    :try_start_1
    invoke-static {v3, p2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 22
    .line 23
    .line 24
    move-result p1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 25
    const/4 v3, 0x1

    .line 26
    if-eqz p1, :cond_1

    .line 27
    .line 28
    monitor-exit p0

    .line 29
    return v3

    .line 30
    :cond_1
    :try_start_2
    invoke-virtual {v0, p0, v1, v2, p2}, Lsun/misc/Unsafe;->putObjectVolatile(Ljava/lang/Object;JLjava/lang/Object;)V

    .line 31
    .line 32
    .line 33
    iget p1, p0, Lso2;->a0:I

    .line 34
    .line 35
    and-int/lit8 p2, p1, 0x1

    .line 36
    .line 37
    if-nez p2, :cond_8

    .line 38
    .line 39
    add-int/2addr p1, v3

    .line 40
    iput p1, p0, Lso2;->a0:I

    .line 41
    .line 42
    iget-object p2, p0, Lp0;->W:[Lq0;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 43
    .line 44
    monitor-exit p0

    .line 45
    :goto_0
    check-cast p2, [Lto2;

    .line 46
    .line 47
    if-eqz p2, :cond_6

    .line 48
    .line 49
    array-length v0, p2

    .line 50
    move v1, v4

    .line 51
    :goto_1
    if-ge v1, v0, :cond_6

    .line 52
    .line 53
    aget-object v2, p2, v1

    .line 54
    .line 55
    if-eqz v2, :cond_5

    .line 56
    .line 57
    iget-object v2, v2, Lto2;->a:Ljava/util/concurrent/atomic/AtomicReference;

    .line 58
    .line 59
    :goto_2
    invoke-virtual {v2}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    move-result-object v5

    .line 63
    if-eqz v5, :cond_5

    .line 64
    .line 65
    sget-object v6, Lxi3;->b:Lou0;

    .line 66
    .line 67
    if-eq v5, v6, :cond_5

    .line 68
    .line 69
    sget-object v7, Lxi3;->a:Lou0;

    .line 70
    .line 71
    if-ne v5, v7, :cond_3

    .line 72
    .line 73
    :cond_2
    invoke-virtual {v2, v5, v6}, Ljava/util/concurrent/atomic/AtomicReference;->compareAndSet(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 74
    .line 75
    .line 76
    move-result v7

    .line 77
    if-nez v7, :cond_5

    .line 78
    .line 79
    invoke-virtual {v2}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 80
    .line 81
    .line 82
    move-result-object v7

    .line 83
    if-eq v7, v5, :cond_2

    .line 84
    .line 85
    goto :goto_2

    .line 86
    :cond_3
    invoke-virtual {v2, v5, v7}, Ljava/util/concurrent/atomic/AtomicReference;->compareAndSet(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 87
    .line 88
    .line 89
    move-result v6

    .line 90
    if-eqz v6, :cond_4

    .line 91
    .line 92
    check-cast v5, Lzw;

    .line 93
    .line 94
    sget-object v2, Ln13;->a:Ln13;

    .line 95
    .line 96
    invoke-virtual {v5, v2}, Lzw;->resumeWith(Ljava/lang/Object;)V

    .line 97
    .line 98
    .line 99
    goto :goto_3

    .line 100
    :cond_4
    invoke-virtual {v2}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 101
    .line 102
    .line 103
    move-result-object v6

    .line 104
    if-eq v6, v5, :cond_3

    .line 105
    .line 106
    goto :goto_2

    .line 107
    :cond_5
    :goto_3
    add-int/lit8 v1, v1, 0x1

    .line 108
    .line 109
    goto :goto_1

    .line 110
    :cond_6
    monitor-enter p0

    .line 111
    :try_start_3
    iget p2, p0, Lso2;->a0:I

    .line 112
    .line 113
    if-ne p2, p1, :cond_7

    .line 114
    .line 115
    add-int/2addr p1, v3

    .line 116
    iput p1, p0, Lso2;->a0:I
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 117
    .line 118
    monitor-exit p0

    .line 119
    return v3

    .line 120
    :cond_7
    :try_start_4
    iget-object p1, p0, Lp0;->W:[Lq0;
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 121
    .line 122
    monitor-exit p0

    .line 123
    move v8, p2

    .line 124
    move-object p2, p1

    .line 125
    move p1, v8

    .line 126
    goto :goto_0

    .line 127
    :catchall_0
    move-exception p1

    .line 128
    monitor-exit p0

    .line 129
    throw p1

    .line 130
    :cond_8
    add-int/lit8 p1, p1, 0x2

    .line 131
    .line 132
    :try_start_5
    iput p1, p0, Lso2;->a0:I
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 133
    .line 134
    monitor-exit p0

    .line 135
    return v3

    .line 136
    :catchall_1
    move-exception p1

    .line 137
    monitor-exit p0

    .line 138
    throw p1
.end method

.method public final k(Lg70;ILyk;)Lit0;
    .locals 1

    .line 1
    if-ltz p2, :cond_0

    .line 2
    .line 3
    const/4 v0, 0x2

    .line 4
    if-lt p2, v0, :cond_1

    .line 5
    .line 6
    :cond_0
    const/4 v0, -0x2

    .line 7
    if-ne p2, v0, :cond_2

    .line 8
    .line 9
    :cond_1
    sget-object v0, Lyk;->X:Lyk;

    .line 10
    .line 11
    if-eq p3, v0, :cond_3

    .line 12
    .line 13
    :cond_2
    invoke-static {p0, p1, p2, p3}, Lvi3;->e(Ldl2;Lg70;ILyk;)Lit0;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    :cond_3
    return-object p0
.end method
