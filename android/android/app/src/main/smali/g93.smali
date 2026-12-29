.class public final Lg93;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/io/Closeable;


# instance fields
.field public W:Z

.field public X:I

.field public Y:J

.field public Z:Z

.field public a0:Z

.field public b0:Z

.field public final c0:Luk;

.field public final d0:Luk;

.field public e0:Lwr1;

.field public final f0:[B

.field public final g0:Lfb2;

.field public final h0:Ltb2;

.field public final i0:Z

.field public final j0:Z


# direct methods
.method public constructor <init>(Lfb2;Ltb2;ZZ)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lg93;->g0:Lfb2;

    .line 8
    .line 9
    iput-object p2, p0, Lg93;->h0:Ltb2;

    .line 10
    .line 11
    iput-boolean p3, p0, Lg93;->i0:Z

    .line 12
    .line 13
    iput-boolean p4, p0, Lg93;->j0:Z

    .line 14
    .line 15
    new-instance p1, Luk;

    .line 16
    .line 17
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 18
    .line 19
    .line 20
    iput-object p1, p0, Lg93;->c0:Luk;

    .line 21
    .line 22
    new-instance p1, Luk;

    .line 23
    .line 24
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 25
    .line 26
    .line 27
    iput-object p1, p0, Lg93;->d0:Luk;

    .line 28
    .line 29
    const/4 p1, 0x0

    .line 30
    iput-object p1, p0, Lg93;->f0:[B

    .line 31
    .line 32
    return-void
.end method


# virtual methods
.method public final close()V
    .locals 0

    .line 1
    iget-object p0, p0, Lg93;->e0:Lwr1;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Lwr1;->close()V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method public final d()V
    .locals 9

    .line 1
    iget-wide v0, p0, Lg93;->Y:J

    .line 2
    .line 3
    const-wide/16 v2, 0x0

    .line 4
    .line 5
    cmp-long v4, v0, v2

    .line 6
    .line 7
    if-lez v4, :cond_0

    .line 8
    .line 9
    iget-object v4, p0, Lg93;->g0:Lfb2;

    .line 10
    .line 11
    iget-object v5, p0, Lg93;->c0:Luk;

    .line 12
    .line 13
    invoke-virtual {v4, v5, v0, v1}, Lfb2;->o(Luk;J)V

    .line 14
    .line 15
    .line 16
    :cond_0
    iget v0, p0, Lg93;->X:I

    .line 17
    .line 18
    packed-switch v0, :pswitch_data_0

    .line 19
    .line 20
    .line 21
    new-instance v0, Ljava/net/ProtocolException;

    .line 22
    .line 23
    iget p0, p0, Lg93;->X:I

    .line 24
    .line 25
    sget-object v1, Lh43;->a:[B

    .line 26
    .line 27
    invoke-static {p0}, Ljava/lang/Integer;->toHexString(I)Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    .line 33
    .line 34
    const-string v1, "Unknown control opcode: "

    .line 35
    .line 36
    invoke-virtual {v1, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    invoke-direct {v0, p0}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 41
    .line 42
    .line 43
    throw v0

    .line 44
    :pswitch_0
    iget-object v0, p0, Lg93;->h0:Ltb2;

    .line 45
    .line 46
    iget-object p0, p0, Lg93;->c0:Luk;

    .line 47
    .line 48
    iget-wide v1, p0, Luk;->X:J

    .line 49
    .line 50
    invoke-virtual {p0, v1, v2}, Luk;->x(J)Lfm;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    monitor-enter v0

    .line 55
    :try_start_0
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 56
    .line 57
    .line 58
    const/4 p0, 0x0

    .line 59
    iput-boolean p0, v0, Ltb2;->q:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 60
    .line 61
    monitor-exit v0

    .line 62
    return-void

    .line 63
    :goto_0
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 64
    throw p0

    .line 65
    :catchall_0
    move-exception p0

    .line 66
    goto :goto_0

    .line 67
    :pswitch_1
    iget-object v0, p0, Lg93;->h0:Ltb2;

    .line 68
    .line 69
    iget-object p0, p0, Lg93;->c0:Luk;

    .line 70
    .line 71
    iget-wide v1, p0, Luk;->X:J

    .line 72
    .line 73
    invoke-virtual {p0, v1, v2}, Luk;->x(J)Lfm;

    .line 74
    .line 75
    .line 76
    move-result-object p0

    .line 77
    monitor-enter v0

    .line 78
    :try_start_2
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 79
    .line 80
    .line 81
    iget-boolean v1, v0, Ltb2;->o:Z

    .line 82
    .line 83
    if-nez v1, :cond_2

    .line 84
    .line 85
    iget-boolean v1, v0, Ltb2;->l:Z

    .line 86
    .line 87
    if-eqz v1, :cond_1

    .line 88
    .line 89
    iget-object v1, v0, Ltb2;->j:Ljava/util/ArrayDeque;

    .line 90
    .line 91
    invoke-virtual {v1}, Ljava/util/ArrayDeque;->isEmpty()Z

    .line 92
    .line 93
    .line 94
    move-result v1

    .line 95
    if-nez v1, :cond_2

    .line 96
    .line 97
    :cond_1
    iget-object v1, v0, Ltb2;->i:Ljava/util/ArrayDeque;

    .line 98
    .line 99
    invoke-virtual {v1, p0}, Ljava/util/ArrayDeque;->add(Ljava/lang/Object;)Z

    .line 100
    .line 101
    .line 102
    invoke-virtual {v0}, Ltb2;->f()V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 103
    .line 104
    .line 105
    monitor-exit v0

    .line 106
    return-void

    .line 107
    :cond_2
    monitor-exit v0

    .line 108
    return-void

    .line 109
    :goto_1
    :try_start_3
    monitor-exit v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 110
    throw p0

    .line 111
    :catchall_1
    move-exception p0

    .line 112
    goto :goto_1

    .line 113
    :pswitch_2
    const-string v0, ""

    .line 114
    .line 115
    iget-object v1, p0, Lg93;->c0:Luk;

    .line 116
    .line 117
    iget-wide v4, v1, Luk;->X:J

    .line 118
    .line 119
    const-wide/16 v6, 0x1

    .line 120
    .line 121
    cmp-long v6, v4, v6

    .line 122
    .line 123
    if-eqz v6, :cond_12

    .line 124
    .line 125
    cmp-long v2, v4, v2

    .line 126
    .line 127
    const/4 v3, 0x0

    .line 128
    if-eqz v2, :cond_7

    .line 129
    .line 130
    invoke-virtual {v1}, Luk;->J()S

    .line 131
    .line 132
    .line 133
    move-result v0

    .line 134
    iget-object v1, p0, Lg93;->c0:Luk;

    .line 135
    .line 136
    invoke-virtual {v1}, Luk;->b0()Ljava/lang/String;

    .line 137
    .line 138
    .line 139
    move-result-object v1

    .line 140
    const/16 v2, 0x3e8

    .line 141
    .line 142
    if-lt v0, v2, :cond_6

    .line 143
    .line 144
    const/16 v2, 0x1388

    .line 145
    .line 146
    if-ge v0, v2, :cond_6

    .line 147
    .line 148
    const/16 v2, 0x3ec

    .line 149
    .line 150
    if-gt v2, v0, :cond_3

    .line 151
    .line 152
    const/16 v2, 0x3ee

    .line 153
    .line 154
    if-ge v2, v0, :cond_4

    .line 155
    .line 156
    :cond_3
    const/16 v2, 0x3f7

    .line 157
    .line 158
    if-gt v2, v0, :cond_5

    .line 159
    .line 160
    const/16 v2, 0xbb7

    .line 161
    .line 162
    if-lt v2, v0, :cond_5

    .line 163
    .line 164
    :cond_4
    const-string v2, "Code "

    .line 165
    .line 166
    const-string v4, " is reserved and may not be used."

    .line 167
    .line 168
    invoke-static {v2, v0, v4}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 169
    .line 170
    .line 171
    move-result-object v2

    .line 172
    goto :goto_2

    .line 173
    :cond_5
    move-object v2, v3

    .line 174
    goto :goto_2

    .line 175
    :cond_6
    const-string v2, "Code must be in range [1000,5000): "

    .line 176
    .line 177
    invoke-static {v0, v2}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 178
    .line 179
    .line 180
    move-result-object v2

    .line 181
    :goto_2
    if-eqz v2, :cond_8

    .line 182
    .line 183
    new-instance p0, Ljava/net/ProtocolException;

    .line 184
    .line 185
    invoke-direct {p0, v2}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 186
    .line 187
    .line 188
    throw p0

    .line 189
    :cond_7
    const/16 v1, 0x3ed

    .line 190
    .line 191
    move v8, v1

    .line 192
    move-object v1, v0

    .line 193
    move v0, v8

    .line 194
    :cond_8
    iget-object v2, p0, Lg93;->h0:Ltb2;

    .line 195
    .line 196
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 197
    .line 198
    .line 199
    const/4 v4, -0x1

    .line 200
    if-eq v0, v4, :cond_11

    .line 201
    .line 202
    monitor-enter v2

    .line 203
    :try_start_4
    iget v5, v2, Ltb2;->m:I

    .line 204
    .line 205
    if-ne v5, v4, :cond_10

    .line 206
    .line 207
    iput v0, v2, Ltb2;->m:I

    .line 208
    .line 209
    iput-object v1, v2, Ltb2;->n:Ljava/lang/String;

    .line 210
    .line 211
    iget-boolean v4, v2, Ltb2;->l:Z

    .line 212
    .line 213
    if-eqz v4, :cond_9

    .line 214
    .line 215
    iget-object v4, v2, Ltb2;->j:Ljava/util/ArrayDeque;

    .line 216
    .line 217
    invoke-virtual {v4}, Ljava/util/ArrayDeque;->isEmpty()Z

    .line 218
    .line 219
    .line 220
    move-result v4

    .line 221
    if-eqz v4, :cond_9

    .line 222
    .line 223
    iget-object v4, v2, Ltb2;->h:Lmb2;

    .line 224
    .line 225
    iput-object v3, v2, Ltb2;->h:Lmb2;

    .line 226
    .line 227
    iget-object v5, v2, Ltb2;->d:Lg93;

    .line 228
    .line 229
    iput-object v3, v2, Ltb2;->d:Lg93;

    .line 230
    .line 231
    iget-object v6, v2, Ltb2;->e:Lh93;

    .line 232
    .line 233
    iput-object v3, v2, Ltb2;->e:Lh93;

    .line 234
    .line 235
    iget-object v3, v2, Ltb2;->f:Lbw2;

    .line 236
    .line 237
    invoke-virtual {v3}, Lbw2;->f()V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_3

    .line 238
    .line 239
    .line 240
    move-object v3, v4

    .line 241
    goto :goto_3

    .line 242
    :cond_9
    move-object v5, v3

    .line 243
    move-object v6, v5

    .line 244
    :goto_3
    monitor-exit v2

    .line 245
    :try_start_5
    iget-object v4, v2, Ltb2;->r:Lf93;

    .line 246
    .line 247
    invoke-virtual {v4, v2, v0, v1}, Lf93;->onClosing(Ld93;ILjava/lang/String;)V

    .line 248
    .line 249
    .line 250
    if-eqz v3, :cond_a

    .line 251
    .line 252
    iget-object v4, v2, Ltb2;->r:Lf93;

    .line 253
    .line 254
    invoke-virtual {v4, v2, v0, v1}, Lf93;->onClosed(Ld93;ILjava/lang/String;)V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 255
    .line 256
    .line 257
    invoke-static {v3}, Lh43;->c(Ljava/io/Closeable;)V

    .line 258
    .line 259
    .line 260
    :cond_a
    if-eqz v5, :cond_b

    .line 261
    .line 262
    invoke-static {v5}, Lh43;->c(Ljava/io/Closeable;)V

    .line 263
    .line 264
    .line 265
    :cond_b
    if-eqz v6, :cond_c

    .line 266
    .line 267
    invoke-static {v6}, Lh43;->c(Ljava/io/Closeable;)V

    .line 268
    .line 269
    .line 270
    :cond_c
    const/4 v0, 0x1

    .line 271
    iput-boolean v0, p0, Lg93;->W:Z

    .line 272
    .line 273
    return-void

    .line 274
    :catchall_2
    move-exception p0

    .line 275
    if-eqz v3, :cond_d

    .line 276
    .line 277
    invoke-static {v3}, Lh43;->c(Ljava/io/Closeable;)V

    .line 278
    .line 279
    .line 280
    :cond_d
    if-eqz v5, :cond_e

    .line 281
    .line 282
    invoke-static {v5}, Lh43;->c(Ljava/io/Closeable;)V

    .line 283
    .line 284
    .line 285
    :cond_e
    if-eqz v6, :cond_f

    .line 286
    .line 287
    invoke-static {v6}, Lh43;->c(Ljava/io/Closeable;)V

    .line 288
    .line 289
    .line 290
    :cond_f
    throw p0

    .line 291
    :cond_10
    :try_start_6
    const-string p0, "already closed"

    .line 292
    .line 293
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 294
    .line 295
    invoke-direct {v0, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 296
    .line 297
    .line 298
    throw v0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_3

    .line 299
    :catchall_3
    move-exception p0

    .line 300
    monitor-exit v2

    .line 301
    throw p0

    .line 302
    :cond_11
    const-string p0, "Failed requirement."

    .line 303
    .line 304
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 305
    .line 306
    .line 307
    return-void

    .line 308
    :cond_12
    new-instance p0, Ljava/net/ProtocolException;

    .line 309
    .line 310
    const-string v0, "Malformed close payload length of 1."

    .line 311
    .line 312
    invoke-direct {p0, v0}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 313
    .line 314
    .line 315
    throw p0

    .line 316
    nop

    .line 317
    :pswitch_data_0
    .packed-switch 0x8
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final e()V
    .locals 24

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    sget-object v1, Ljava/util/concurrent/TimeUnit;->NANOSECONDS:Ljava/util/concurrent/TimeUnit;

    .line 4
    .line 5
    iget-object v2, v0, Lg93;->g0:Lfb2;

    .line 6
    .line 7
    iget-object v3, v2, Lfb2;->X:Luk;

    .line 8
    .line 9
    iget-object v4, v2, Lfb2;->W:Lsn2;

    .line 10
    .line 11
    iget-boolean v5, v0, Lg93;->W:Z

    .line 12
    .line 13
    if-nez v5, :cond_16

    .line 14
    .line 15
    invoke-interface {v4}, Lsn2;->timeout()Llx2;

    .line 16
    .line 17
    .line 18
    move-result-object v5

    .line 19
    invoke-virtual {v5}, Llx2;->h()J

    .line 20
    .line 21
    .line 22
    move-result-wide v5

    .line 23
    invoke-interface {v4}, Lsn2;->timeout()Llx2;

    .line 24
    .line 25
    .line 26
    move-result-object v7

    .line 27
    invoke-virtual {v7}, Llx2;->b()Llx2;

    .line 28
    .line 29
    .line 30
    :try_start_0
    invoke-virtual {v2}, Lfb2;->h()B

    .line 31
    .line 32
    .line 33
    move-result v7

    .line 34
    sget-object v8, Lh43;->a:[B
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 35
    .line 36
    invoke-interface {v4}, Lsn2;->timeout()Llx2;

    .line 37
    .line 38
    .line 39
    move-result-object v4

    .line 40
    invoke-virtual {v4, v5, v6, v1}, Llx2;->g(JLjava/util/concurrent/TimeUnit;)Llx2;

    .line 41
    .line 42
    .line 43
    and-int/lit8 v1, v7, 0xf

    .line 44
    .line 45
    iput v1, v0, Lg93;->X:I

    .line 46
    .line 47
    and-int/lit16 v4, v7, 0x80

    .line 48
    .line 49
    const/4 v5, 0x1

    .line 50
    if-eqz v4, :cond_0

    .line 51
    .line 52
    move v4, v5

    .line 53
    goto :goto_0

    .line 54
    :cond_0
    const/4 v4, 0x0

    .line 55
    :goto_0
    iput-boolean v4, v0, Lg93;->Z:Z

    .line 56
    .line 57
    and-int/lit8 v8, v7, 0x8

    .line 58
    .line 59
    if-eqz v8, :cond_1

    .line 60
    .line 61
    move v8, v5

    .line 62
    goto :goto_1

    .line 63
    :cond_1
    const/4 v8, 0x0

    .line 64
    :goto_1
    iput-boolean v8, v0, Lg93;->a0:Z

    .line 65
    .line 66
    if-eqz v8, :cond_2

    .line 67
    .line 68
    if-nez v4, :cond_2

    .line 69
    .line 70
    new-instance v0, Ljava/net/ProtocolException;

    .line 71
    .line 72
    const-string v1, "Control frames must be final."

    .line 73
    .line 74
    invoke-direct {v0, v1}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 75
    .line 76
    .line 77
    throw v0

    .line 78
    :cond_2
    and-int/lit8 v4, v7, 0x40

    .line 79
    .line 80
    if-eqz v4, :cond_3

    .line 81
    .line 82
    move v4, v5

    .line 83
    goto :goto_2

    .line 84
    :cond_3
    const/4 v4, 0x0

    .line 85
    :goto_2
    const-string v8, "Unexpected rsv1 flag"

    .line 86
    .line 87
    if-eq v1, v5, :cond_4

    .line 88
    .line 89
    const/4 v9, 0x2

    .line 90
    if-eq v1, v9, :cond_4

    .line 91
    .line 92
    if-eqz v4, :cond_7

    .line 93
    .line 94
    new-instance v0, Ljava/net/ProtocolException;

    .line 95
    .line 96
    invoke-direct {v0, v8}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 97
    .line 98
    .line 99
    throw v0

    .line 100
    :cond_4
    if-eqz v4, :cond_6

    .line 101
    .line 102
    iget-boolean v1, v0, Lg93;->i0:Z

    .line 103
    .line 104
    if-eqz v1, :cond_5

    .line 105
    .line 106
    move v1, v5

    .line 107
    goto :goto_3

    .line 108
    :cond_5
    new-instance v0, Ljava/net/ProtocolException;

    .line 109
    .line 110
    invoke-direct {v0, v8}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 111
    .line 112
    .line 113
    throw v0

    .line 114
    :cond_6
    const/4 v1, 0x0

    .line 115
    :goto_3
    iput-boolean v1, v0, Lg93;->b0:Z

    .line 116
    .line 117
    :cond_7
    and-int/lit8 v1, v7, 0x20

    .line 118
    .line 119
    if-nez v1, :cond_15

    .line 120
    .line 121
    const/16 v1, 0x10

    .line 122
    .line 123
    and-int/2addr v7, v1

    .line 124
    if-nez v7, :cond_14

    .line 125
    .line 126
    invoke-virtual {v2}, Lfb2;->h()B

    .line 127
    .line 128
    .line 129
    move-result v4

    .line 130
    and-int/lit16 v7, v4, 0x80

    .line 131
    .line 132
    if-eqz v7, :cond_8

    .line 133
    .line 134
    move v7, v5

    .line 135
    goto :goto_4

    .line 136
    :cond_8
    const/4 v7, 0x0

    .line 137
    :goto_4
    if-eq v7, v5, :cond_13

    .line 138
    .line 139
    and-int/lit8 v4, v4, 0x7f

    .line 140
    .line 141
    int-to-long v4, v4

    .line 142
    iput-wide v4, v0, Lg93;->Y:J

    .line 143
    .line 144
    const-wide/16 v8, 0x7e

    .line 145
    .line 146
    cmp-long v8, v4, v8

    .line 147
    .line 148
    if-nez v8, :cond_a

    .line 149
    .line 150
    invoke-virtual {v2}, Lfb2;->v()S

    .line 151
    .line 152
    .line 153
    move-result v1

    .line 154
    const v4, 0xffff

    .line 155
    .line 156
    .line 157
    and-int/2addr v1, v4

    .line 158
    int-to-long v4, v1

    .line 159
    iput-wide v4, v0, Lg93;->Y:J

    .line 160
    .line 161
    :cond_9
    move/from16 v21, v7

    .line 162
    .line 163
    const-wide/16 v22, 0x0

    .line 164
    .line 165
    goto/16 :goto_6

    .line 166
    .line 167
    :cond_a
    const-wide/16 v11, 0x7f

    .line 168
    .line 169
    cmp-long v8, v4, v11

    .line 170
    .line 171
    if-nez v8, :cond_9

    .line 172
    .line 173
    const-wide/16 v4, 0x8

    .line 174
    .line 175
    invoke-virtual {v2, v4, v5}, Lfb2;->x(J)V

    .line 176
    .line 177
    .line 178
    iget-wide v11, v3, Luk;->X:J

    .line 179
    .line 180
    cmp-long v8, v11, v4

    .line 181
    .line 182
    if-ltz v8, :cond_d

    .line 183
    .line 184
    iget-object v8, v3, Luk;->W:Lej2;

    .line 185
    .line 186
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 187
    .line 188
    .line 189
    iget v11, v8, Lej2;->b:I

    .line 190
    .line 191
    iget v12, v8, Lej2;->c:I

    .line 192
    .line 193
    sub-int v13, v12, v11

    .line 194
    .line 195
    int-to-long v13, v13

    .line 196
    cmp-long v13, v13, v4

    .line 197
    .line 198
    const/16 v14, 0x20

    .line 199
    .line 200
    if-gez v13, :cond_b

    .line 201
    .line 202
    invoke-virtual {v3}, Luk;->F()I

    .line 203
    .line 204
    .line 205
    move-result v1

    .line 206
    int-to-long v4, v1

    .line 207
    const-wide v11, 0xffffffffL

    .line 208
    .line 209
    .line 210
    .line 211
    .line 212
    and-long/2addr v4, v11

    .line 213
    shl-long/2addr v4, v14

    .line 214
    invoke-virtual {v3}, Luk;->F()I

    .line 215
    .line 216
    .line 217
    move-result v1

    .line 218
    int-to-long v13, v1

    .line 219
    and-long/2addr v13, v11

    .line 220
    or-long/2addr v4, v13

    .line 221
    move/from16 v21, v7

    .line 222
    .line 223
    const-wide/16 v22, 0x0

    .line 224
    .line 225
    goto :goto_5

    .line 226
    :cond_b
    iget-object v13, v8, Lej2;->a:[B

    .line 227
    .line 228
    add-int/lit8 v15, v11, 0x1

    .line 229
    .line 230
    move/from16 v16, v1

    .line 231
    .line 232
    aget-byte v1, v13, v11

    .line 233
    .line 234
    move-wide/from16 v17, v4

    .line 235
    .line 236
    int-to-long v4, v1

    .line 237
    const-wide/16 v19, 0xff

    .line 238
    .line 239
    and-long v4, v4, v19

    .line 240
    .line 241
    const/16 v1, 0x38

    .line 242
    .line 243
    shl-long/2addr v4, v1

    .line 244
    add-int/lit8 v1, v11, 0x2

    .line 245
    .line 246
    aget-byte v15, v13, v15

    .line 247
    .line 248
    move/from16 v21, v7

    .line 249
    .line 250
    int-to-long v6, v15

    .line 251
    and-long v6, v6, v19

    .line 252
    .line 253
    const/16 v15, 0x30

    .line 254
    .line 255
    shl-long/2addr v6, v15

    .line 256
    or-long/2addr v4, v6

    .line 257
    add-int/lit8 v6, v11, 0x3

    .line 258
    .line 259
    aget-byte v1, v13, v1

    .line 260
    .line 261
    const-wide/16 v22, 0x0

    .line 262
    .line 263
    int-to-long v9, v1

    .line 264
    and-long v9, v9, v19

    .line 265
    .line 266
    const/16 v1, 0x28

    .line 267
    .line 268
    shl-long/2addr v9, v1

    .line 269
    or-long/2addr v4, v9

    .line 270
    add-int/lit8 v1, v11, 0x4

    .line 271
    .line 272
    aget-byte v6, v13, v6

    .line 273
    .line 274
    int-to-long v6, v6

    .line 275
    and-long v6, v6, v19

    .line 276
    .line 277
    shl-long/2addr v6, v14

    .line 278
    or-long/2addr v4, v6

    .line 279
    add-int/lit8 v6, v11, 0x5

    .line 280
    .line 281
    aget-byte v1, v13, v1

    .line 282
    .line 283
    int-to-long v9, v1

    .line 284
    and-long v9, v9, v19

    .line 285
    .line 286
    const/16 v1, 0x18

    .line 287
    .line 288
    shl-long/2addr v9, v1

    .line 289
    or-long/2addr v4, v9

    .line 290
    add-int/lit8 v1, v11, 0x6

    .line 291
    .line 292
    aget-byte v6, v13, v6

    .line 293
    .line 294
    int-to-long v6, v6

    .line 295
    and-long v6, v6, v19

    .line 296
    .line 297
    shl-long v6, v6, v16

    .line 298
    .line 299
    or-long/2addr v4, v6

    .line 300
    add-int/lit8 v6, v11, 0x7

    .line 301
    .line 302
    aget-byte v1, v13, v1

    .line 303
    .line 304
    int-to-long v9, v1

    .line 305
    and-long v9, v9, v19

    .line 306
    .line 307
    const/16 v1, 0x8

    .line 308
    .line 309
    shl-long/2addr v9, v1

    .line 310
    or-long/2addr v4, v9

    .line 311
    add-int/2addr v11, v1

    .line 312
    aget-byte v1, v13, v6

    .line 313
    .line 314
    int-to-long v6, v1

    .line 315
    and-long v6, v6, v19

    .line 316
    .line 317
    or-long/2addr v4, v6

    .line 318
    iget-wide v6, v3, Luk;->X:J

    .line 319
    .line 320
    sub-long v6, v6, v17

    .line 321
    .line 322
    iput-wide v6, v3, Luk;->X:J

    .line 323
    .line 324
    if-ne v11, v12, :cond_c

    .line 325
    .line 326
    invoke-virtual {v8}, Lej2;->a()Lej2;

    .line 327
    .line 328
    .line 329
    move-result-object v1

    .line 330
    iput-object v1, v3, Luk;->W:Lej2;

    .line 331
    .line 332
    invoke-static {v8}, Lgj2;->a(Lej2;)V

    .line 333
    .line 334
    .line 335
    goto :goto_5

    .line 336
    :cond_c
    iput v11, v8, Lej2;->b:I

    .line 337
    .line 338
    :goto_5
    iput-wide v4, v0, Lg93;->Y:J

    .line 339
    .line 340
    cmp-long v1, v4, v22

    .line 341
    .line 342
    if-gez v1, :cond_e

    .line 343
    .line 344
    new-instance v1, Ljava/net/ProtocolException;

    .line 345
    .line 346
    iget-wide v2, v0, Lg93;->Y:J

    .line 347
    .line 348
    invoke-static {v2, v3}, Ljava/lang/Long;->toHexString(J)Ljava/lang/String;

    .line 349
    .line 350
    .line 351
    move-result-object v0

    .line 352
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 353
    .line 354
    .line 355
    new-instance v2, Ljava/lang/StringBuilder;

    .line 356
    .line 357
    const-string v3, "Frame length 0x"

    .line 358
    .line 359
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 360
    .line 361
    .line 362
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 363
    .line 364
    .line 365
    const-string v0, " > 0x7FFFFFFFFFFFFFFF"

    .line 366
    .line 367
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 368
    .line 369
    .line 370
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 371
    .line 372
    .line 373
    move-result-object v0

    .line 374
    invoke-direct {v1, v0}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 375
    .line 376
    .line 377
    throw v1

    .line 378
    :cond_d
    new-instance v0, Ljava/io/EOFException;

    .line 379
    .line 380
    invoke-direct {v0}, Ljava/io/EOFException;-><init>()V

    .line 381
    .line 382
    .line 383
    throw v0

    .line 384
    :cond_e
    :goto_6
    iget-boolean v1, v0, Lg93;->a0:Z

    .line 385
    .line 386
    if-eqz v1, :cond_f

    .line 387
    .line 388
    const-wide/16 v6, 0x7d

    .line 389
    .line 390
    cmp-long v1, v4, v6

    .line 391
    .line 392
    if-lez v1, :cond_f

    .line 393
    .line 394
    new-instance v0, Ljava/net/ProtocolException;

    .line 395
    .line 396
    const-string v1, "Control frame must be less than 125B."

    .line 397
    .line 398
    invoke-direct {v0, v1}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 399
    .line 400
    .line 401
    throw v0

    .line 402
    :cond_f
    if-eqz v21, :cond_12

    .line 403
    .line 404
    iget-object v1, v0, Lg93;->f0:[B

    .line 405
    .line 406
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 407
    .line 408
    .line 409
    :try_start_1
    array-length v0, v1

    .line 410
    int-to-long v4, v0

    .line 411
    invoke-virtual {v2, v4, v5}, Lfb2;->x(J)V
    :try_end_1
    .catch Ljava/io/EOFException; {:try_start_1 .. :try_end_1} :catch_0

    .line 412
    .line 413
    .line 414
    invoke-virtual {v3, v1}, Luk;->D([B)V

    .line 415
    .line 416
    .line 417
    return-void

    .line 418
    :catch_0
    move-exception v0

    .line 419
    const/4 v6, 0x0

    .line 420
    :goto_7
    iget-wide v4, v3, Luk;->X:J

    .line 421
    .line 422
    cmp-long v2, v4, v22

    .line 423
    .line 424
    if-lez v2, :cond_11

    .line 425
    .line 426
    long-to-int v2, v4

    .line 427
    invoke-virtual {v3, v1, v6, v2}, Luk;->read([BII)I

    .line 428
    .line 429
    .line 430
    move-result v2

    .line 431
    const/4 v4, -0x1

    .line 432
    if-eq v2, v4, :cond_10

    .line 433
    .line 434
    add-int/2addr v6, v2

    .line 435
    goto :goto_7

    .line 436
    :cond_10
    new-instance v0, Ljava/lang/AssertionError;

    .line 437
    .line 438
    invoke-direct {v0}, Ljava/lang/AssertionError;-><init>()V

    .line 439
    .line 440
    .line 441
    throw v0

    .line 442
    :cond_11
    throw v0

    .line 443
    :cond_12
    return-void

    .line 444
    :cond_13
    new-instance v0, Ljava/net/ProtocolException;

    .line 445
    .line 446
    const-string v1, "Server-sent frames must not be masked."

    .line 447
    .line 448
    invoke-direct {v0, v1}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 449
    .line 450
    .line 451
    throw v0

    .line 452
    :cond_14
    new-instance v0, Ljava/net/ProtocolException;

    .line 453
    .line 454
    const-string v1, "Unexpected rsv3 flag"

    .line 455
    .line 456
    invoke-direct {v0, v1}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 457
    .line 458
    .line 459
    throw v0

    .line 460
    :cond_15
    new-instance v0, Ljava/net/ProtocolException;

    .line 461
    .line 462
    const-string v1, "Unexpected rsv2 flag"

    .line 463
    .line 464
    invoke-direct {v0, v1}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 465
    .line 466
    .line 467
    throw v0

    .line 468
    :catchall_0
    move-exception v0

    .line 469
    invoke-interface {v4}, Lsn2;->timeout()Llx2;

    .line 470
    .line 471
    .line 472
    move-result-object v2

    .line 473
    invoke-virtual {v2, v5, v6, v1}, Llx2;->g(JLjava/util/concurrent/TimeUnit;)Llx2;

    .line 474
    .line 475
    .line 476
    throw v0

    .line 477
    :cond_16
    const-string v0, "closed"

    .line 478
    .line 479
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 480
    .line 481
    .line 482
    return-void
.end method
