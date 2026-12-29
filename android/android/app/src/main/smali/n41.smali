.class public final Ln41;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lfo0;


# static fields
.field public static final g:Ljava/util/List;

.field public static final h:Ljava/util/List;


# instance fields
.field public volatile a:Lt41;

.field public final b:Lc72;

.field public volatile c:Z

.field public final d:Lnb2;

.field public final e:Lob2;

.field public final f:Lm41;


# direct methods
.method static constructor <clinit>()V
    .locals 12

    .line 1
    const-string v10, ":scheme"

    .line 2
    .line 3
    const-string v11, ":authority"

    .line 4
    .line 5
    const-string v0, "connection"

    .line 6
    .line 7
    const-string v1, "host"

    .line 8
    .line 9
    const-string v2, "keep-alive"

    .line 10
    .line 11
    const-string v3, "proxy-connection"

    .line 12
    .line 13
    const-string v4, "te"

    .line 14
    .line 15
    const-string v5, "transfer-encoding"

    .line 16
    .line 17
    const-string v6, "encoding"

    .line 18
    .line 19
    const-string v7, "upgrade"

    .line 20
    .line 21
    const-string v8, ":method"

    .line 22
    .line 23
    const-string v9, ":path"

    .line 24
    .line 25
    filled-new-array/range {v0 .. v11}, [Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    invoke-static {v0}, Lh43;->k([Ljava/lang/Object;)Ljava/util/List;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    sput-object v0, Ln41;->g:Ljava/util/List;

    .line 34
    .line 35
    const-string v7, "encoding"

    .line 36
    .line 37
    const-string v8, "upgrade"

    .line 38
    .line 39
    const-string v1, "connection"

    .line 40
    .line 41
    const-string v2, "host"

    .line 42
    .line 43
    const-string v3, "keep-alive"

    .line 44
    .line 45
    const-string v4, "proxy-connection"

    .line 46
    .line 47
    const-string v5, "te"

    .line 48
    .line 49
    const-string v6, "transfer-encoding"

    .line 50
    .line 51
    filled-new-array/range {v1 .. v8}, [Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object v0

    .line 55
    invoke-static {v0}, Lh43;->k([Ljava/lang/Object;)Ljava/util/List;

    .line 56
    .line 57
    .line 58
    move-result-object v0

    .line 59
    sput-object v0, Ln41;->h:Ljava/util/List;

    .line 60
    .line 61
    return-void
.end method

.method public constructor <init>(Loy1;Lnb2;Lob2;Lm41;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p2, p0, Ln41;->d:Lnb2;

    .line 11
    .line 12
    iput-object p3, p0, Ln41;->e:Lob2;

    .line 13
    .line 14
    iput-object p4, p0, Ln41;->f:Lm41;

    .line 15
    .line 16
    iget-object p1, p1, Loy1;->p0:Ljava/util/List;

    .line 17
    .line 18
    sget-object p2, Lc72;->b0:Lc72;

    .line 19
    .line 20
    invoke-interface {p1, p2}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 21
    .line 22
    .line 23
    move-result p1

    .line 24
    if-nez p1, :cond_0

    .line 25
    .line 26
    sget-object p2, Lc72;->a0:Lc72;

    .line 27
    .line 28
    :cond_0
    iput-object p2, p0, Ln41;->b:Lc72;

    .line 29
    .line 30
    return-void
.end method


# virtual methods
.method public final a(Lqe2;)Lsn2;
    .locals 0

    .line 1
    iget-object p0, p0, Ln41;->a:Lt41;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lt41;->g:Lr41;

    .line 7
    .line 8
    return-object p0
.end method

.method public final b(Lgd2;)V
    .locals 13

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Ln41;->a:Lt41;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    return-void

    .line 9
    :cond_0
    iget-object v0, p1, Lgd2;->e:Lld2;

    .line 10
    .line 11
    const/4 v1, 0x0

    .line 12
    const/4 v2, 0x1

    .line 13
    if-eqz v0, :cond_1

    .line 14
    .line 15
    move v0, v2

    .line 16
    goto :goto_0

    .line 17
    :cond_1
    move v0, v1

    .line 18
    :goto_0
    iget-object v3, p1, Lgd2;->d:Lh31;

    .line 19
    .line 20
    new-instance v4, Ljava/util/ArrayList;

    .line 21
    .line 22
    invoke-virtual {v3}, Lh31;->size()I

    .line 23
    .line 24
    .line 25
    move-result v5

    .line 26
    add-int/lit8 v5, v5, 0x4

    .line 27
    .line 28
    invoke-direct {v4, v5}, Ljava/util/ArrayList;-><init>(I)V

    .line 29
    .line 30
    .line 31
    new-instance v5, Lf31;

    .line 32
    .line 33
    sget-object v6, Lf31;->f:Lfm;

    .line 34
    .line 35
    iget-object v7, p1, Lgd2;->c:Ljava/lang/String;

    .line 36
    .line 37
    invoke-direct {v5, v7, v6}, Lf31;-><init>(Ljava/lang/String;Lfm;)V

    .line 38
    .line 39
    .line 40
    invoke-virtual {v4, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 41
    .line 42
    .line 43
    new-instance v5, Lf31;

    .line 44
    .line 45
    sget-object v6, Lf31;->g:Lfm;

    .line 46
    .line 47
    iget-object p1, p1, Lgd2;->b:Ly41;

    .line 48
    .line 49
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 50
    .line 51
    .line 52
    invoke-virtual {p1}, Ly41;->b()Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object v7

    .line 56
    invoke-virtual {p1}, Ly41;->d()Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object v8

    .line 60
    if-eqz v8, :cond_2

    .line 61
    .line 62
    new-instance v9, Ljava/lang/StringBuilder;

    .line 63
    .line 64
    invoke-direct {v9, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 65
    .line 66
    .line 67
    const/16 v7, 0x3f

    .line 68
    .line 69
    invoke-virtual {v9, v7}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 70
    .line 71
    .line 72
    invoke-virtual {v9, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 73
    .line 74
    .line 75
    invoke-virtual {v9}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 76
    .line 77
    .line 78
    move-result-object v7

    .line 79
    :cond_2
    invoke-direct {v5, v7, v6}, Lf31;-><init>(Ljava/lang/String;Lfm;)V

    .line 80
    .line 81
    .line 82
    invoke-virtual {v4, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 83
    .line 84
    .line 85
    const-string v5, "Host"

    .line 86
    .line 87
    invoke-virtual {v3, v5}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 88
    .line 89
    .line 90
    move-result-object v5

    .line 91
    if-eqz v5, :cond_3

    .line 92
    .line 93
    new-instance v6, Lf31;

    .line 94
    .line 95
    sget-object v7, Lf31;->i:Lfm;

    .line 96
    .line 97
    invoke-direct {v6, v5, v7}, Lf31;-><init>(Ljava/lang/String;Lfm;)V

    .line 98
    .line 99
    .line 100
    invoke-virtual {v4, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 101
    .line 102
    .line 103
    :cond_3
    new-instance v5, Lf31;

    .line 104
    .line 105
    sget-object v6, Lf31;->h:Lfm;

    .line 106
    .line 107
    iget-object p1, p1, Ly41;->b:Ljava/lang/String;

    .line 108
    .line 109
    invoke-direct {v5, p1, v6}, Lf31;-><init>(Ljava/lang/String;Lfm;)V

    .line 110
    .line 111
    .line 112
    invoke-virtual {v4, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 113
    .line 114
    .line 115
    invoke-virtual {v3}, Lh31;->size()I

    .line 116
    .line 117
    .line 118
    move-result p1

    .line 119
    move v5, v1

    .line 120
    :goto_1
    if-ge v5, p1, :cond_7

    .line 121
    .line 122
    invoke-virtual {v3, v5}, Lh31;->c(I)Ljava/lang/String;

    .line 123
    .line 124
    .line 125
    move-result-object v6

    .line 126
    sget-object v7, Ljava/util/Locale;->US:Ljava/util/Locale;

    .line 127
    .line 128
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 129
    .line 130
    .line 131
    if-eqz v6, :cond_6

    .line 132
    .line 133
    invoke-virtual {v6, v7}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 134
    .line 135
    .line 136
    move-result-object v6

    .line 137
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 138
    .line 139
    .line 140
    sget-object v7, Ln41;->g:Ljava/util/List;

    .line 141
    .line 142
    invoke-interface {v7, v6}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 143
    .line 144
    .line 145
    move-result v7

    .line 146
    if-eqz v7, :cond_4

    .line 147
    .line 148
    const-string v7, "te"

    .line 149
    .line 150
    invoke-virtual {v6, v7}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 151
    .line 152
    .line 153
    move-result v7

    .line 154
    if-eqz v7, :cond_5

    .line 155
    .line 156
    invoke-virtual {v3, v5}, Lh31;->f(I)Ljava/lang/String;

    .line 157
    .line 158
    .line 159
    move-result-object v7

    .line 160
    const-string v8, "trailers"

    .line 161
    .line 162
    invoke-static {v7, v8}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 163
    .line 164
    .line 165
    move-result v7

    .line 166
    if-eqz v7, :cond_5

    .line 167
    .line 168
    :cond_4
    new-instance v7, Lf31;

    .line 169
    .line 170
    invoke-virtual {v3, v5}, Lh31;->f(I)Ljava/lang/String;

    .line 171
    .line 172
    .line 173
    move-result-object v8

    .line 174
    invoke-direct {v7, v6, v8}, Lf31;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 175
    .line 176
    .line 177
    invoke-virtual {v4, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 178
    .line 179
    .line 180
    :cond_5
    add-int/lit8 v5, v5, 0x1

    .line 181
    .line 182
    goto :goto_1

    .line 183
    :cond_6
    const-string p0, "null cannot be cast to non-null type java.lang.String"

    .line 184
    .line 185
    invoke-static {p0}, Lkk;->n(Ljava/lang/String;)V

    .line 186
    .line 187
    .line 188
    return-void

    .line 189
    :cond_7
    iget-object v7, p0, Ln41;->f:Lm41;

    .line 190
    .line 191
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 192
    .line 193
    .line 194
    xor-int/lit8 v8, v0, 0x1

    .line 195
    .line 196
    iget-object p1, v7, Lm41;->t0:Lu41;

    .line 197
    .line 198
    monitor-enter p1

    .line 199
    :try_start_0
    monitor-enter v7
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 200
    :try_start_1
    iget v3, v7, Lm41;->a0:I

    .line 201
    .line 202
    const v5, 0x3fffffff    # 1.9999999f

    .line 203
    .line 204
    .line 205
    if-le v3, v5, :cond_8

    .line 206
    .line 207
    const/16 v3, 0x8

    .line 208
    .line 209
    invoke-virtual {v7, v3}, Lm41;->j(I)V

    .line 210
    .line 211
    .line 212
    :cond_8
    iget-boolean v3, v7, Lm41;->b0:Z

    .line 213
    .line 214
    if-nez v3, :cond_e

    .line 215
    .line 216
    iget v6, v7, Lm41;->a0:I

    .line 217
    .line 218
    add-int/lit8 v3, v6, 0x2

    .line 219
    .line 220
    iput v3, v7, Lm41;->a0:I

    .line 221
    .line 222
    new-instance v5, Lt41;

    .line 223
    .line 224
    const/4 v10, 0x0

    .line 225
    const/4 v9, 0x0

    .line 226
    invoke-direct/range {v5 .. v10}, Lt41;-><init>(ILm41;ZZLh31;)V

    .line 227
    .line 228
    .line 229
    if-eqz v0, :cond_9

    .line 230
    .line 231
    iget-wide v9, v7, Lm41;->q0:J

    .line 232
    .line 233
    iget-wide v11, v7, Lm41;->r0:J

    .line 234
    .line 235
    cmp-long v0, v9, v11

    .line 236
    .line 237
    if-gez v0, :cond_9

    .line 238
    .line 239
    iget-wide v9, v5, Lt41;->c:J

    .line 240
    .line 241
    iget-wide v11, v5, Lt41;->d:J

    .line 242
    .line 243
    cmp-long v0, v9, v11

    .line 244
    .line 245
    if-ltz v0, :cond_a

    .line 246
    .line 247
    :cond_9
    move v1, v2

    .line 248
    :cond_a
    invoke-virtual {v5}, Lt41;->i()Z

    .line 249
    .line 250
    .line 251
    move-result v0

    .line 252
    if-eqz v0, :cond_b

    .line 253
    .line 254
    iget-object v0, v7, Lm41;->X:Ljava/util/LinkedHashMap;

    .line 255
    .line 256
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 257
    .line 258
    .line 259
    move-result-object v2

    .line 260
    invoke-interface {v0, v2, v5}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 261
    .line 262
    .line 263
    :cond_b
    :try_start_2
    monitor-exit v7

    .line 264
    iget-object v0, v7, Lm41;->t0:Lu41;

    .line 265
    .line 266
    invoke-virtual {v0, v8, v6, v4}, Lu41;->o(ZILjava/util/ArrayList;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 267
    .line 268
    .line 269
    monitor-exit p1

    .line 270
    if-eqz v1, :cond_c

    .line 271
    .line 272
    iget-object p1, v7, Lm41;->t0:Lu41;

    .line 273
    .line 274
    invoke-virtual {p1}, Lu41;->flush()V

    .line 275
    .line 276
    .line 277
    :cond_c
    iput-object v5, p0, Ln41;->a:Lt41;

    .line 278
    .line 279
    iget-boolean p1, p0, Ln41;->c:Z

    .line 280
    .line 281
    iget-object v0, p0, Ln41;->a:Lt41;

    .line 282
    .line 283
    if-nez p1, :cond_d

    .line 284
    .line 285
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 286
    .line 287
    .line 288
    iget-object p1, v0, Lt41;->i:Ls41;

    .line 289
    .line 290
    iget-object v0, p0, Ln41;->e:Lob2;

    .line 291
    .line 292
    iget v0, v0, Lob2;->h:I

    .line 293
    .line 294
    int-to-long v0, v0

    .line 295
    sget-object v2, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 296
    .line 297
    invoke-virtual {p1, v0, v1, v2}, Llx2;->g(JLjava/util/concurrent/TimeUnit;)Llx2;

    .line 298
    .line 299
    .line 300
    iget-object p1, p0, Ln41;->a:Lt41;

    .line 301
    .line 302
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 303
    .line 304
    .line 305
    iget-object p1, p1, Lt41;->j:Ls41;

    .line 306
    .line 307
    iget-object p0, p0, Ln41;->e:Lob2;

    .line 308
    .line 309
    iget p0, p0, Lob2;->i:I

    .line 310
    .line 311
    int-to-long v0, p0

    .line 312
    invoke-virtual {p1, v0, v1, v2}, Llx2;->g(JLjava/util/concurrent/TimeUnit;)Llx2;

    .line 313
    .line 314
    .line 315
    return-void

    .line 316
    :cond_d
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 317
    .line 318
    .line 319
    const/16 p0, 0x9

    .line 320
    .line 321
    invoke-virtual {v0, p0}, Lt41;->e(I)V

    .line 322
    .line 323
    .line 324
    const-string p0, "Canceled"

    .line 325
    .line 326
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 327
    .line 328
    .line 329
    return-void

    .line 330
    :cond_e
    :try_start_3
    new-instance p0, Lj50;

    .line 331
    .line 332
    invoke-direct {p0}, Ljava/io/IOException;-><init>()V

    .line 333
    .line 334
    .line 335
    throw p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 336
    :catchall_0
    move-exception v0

    .line 337
    move-object p0, v0

    .line 338
    :try_start_4
    monitor-exit v7

    .line 339
    throw p0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 340
    :catchall_1
    move-exception v0

    .line 341
    move-object p0, v0

    .line 342
    monitor-exit p1

    .line 343
    throw p0
.end method

.method public final c()V
    .locals 0

    .line 1
    iget-object p0, p0, Ln41;->a:Lt41;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual {p0}, Lt41;->g()Lq41;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-virtual {p0}, Lq41;->close()V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public final cancel()V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-boolean v0, p0, Ln41;->c:Z

    .line 3
    .line 4
    iget-object p0, p0, Ln41;->a:Lt41;

    .line 5
    .line 6
    if-eqz p0, :cond_0

    .line 7
    .line 8
    const/16 v0, 0x9

    .line 9
    .line 10
    invoke-virtual {p0, v0}, Lt41;->e(I)V

    .line 11
    .line 12
    .line 13
    :cond_0
    return-void
.end method

.method public final d(Lqe2;)J
    .locals 0

    .line 1
    invoke-static {p1}, Lv41;->a(Lqe2;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-nez p0, :cond_0

    .line 6
    .line 7
    const-wide/16 p0, 0x0

    .line 8
    .line 9
    return-wide p0

    .line 10
    :cond_0
    invoke-static {p1}, Lh43;->j(Lqe2;)J

    .line 11
    .line 12
    .line 13
    move-result-wide p0

    .line 14
    return-wide p0
.end method

.method public final e(Lgd2;J)Lcn2;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Ln41;->a:Lt41;

    .line 5
    .line 6
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    invoke-virtual {p0}, Lt41;->g()Lq41;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public final f(Z)Lpe2;
    .locals 10

    .line 1
    iget-object v0, p0, Ln41;->a:Lt41;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    monitor-enter v0

    .line 7
    :try_start_0
    iget-object v1, v0, Lt41;->i:Ls41;

    .line 8
    .line 9
    invoke-virtual {v1}, Lub;->i()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 10
    .line 11
    .line 12
    :goto_0
    :try_start_1
    iget-object v1, v0, Lt41;->e:Ljava/util/ArrayDeque;

    .line 13
    .line 14
    invoke-virtual {v1}, Ljava/util/ArrayDeque;->isEmpty()Z

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    if-eqz v1, :cond_0

    .line 19
    .line 20
    iget v1, v0, Lt41;->k:I
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 21
    .line 22
    if-nez v1, :cond_0

    .line 23
    .line 24
    :try_start_2
    invoke-virtual {v0}, Ljava/lang/Object;->wait()V
    :try_end_2
    .catch Ljava/lang/InterruptedException; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 25
    .line 26
    .line 27
    goto :goto_0

    .line 28
    :catch_0
    :try_start_3
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    invoke-virtual {p0}, Ljava/lang/Thread;->interrupt()V

    .line 33
    .line 34
    .line 35
    new-instance p0, Ljava/io/InterruptedIOException;

    .line 36
    .line 37
    invoke-direct {p0}, Ljava/io/InterruptedIOException;-><init>()V

    .line 38
    .line 39
    .line 40
    throw p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 41
    :cond_0
    :try_start_4
    iget-object v1, v0, Lt41;->i:Ls41;

    .line 42
    .line 43
    invoke-virtual {v1}, Ls41;->l()V

    .line 44
    .line 45
    .line 46
    iget-object v1, v0, Lt41;->e:Ljava/util/ArrayDeque;

    .line 47
    .line 48
    invoke-virtual {v1}, Ljava/util/ArrayDeque;->isEmpty()Z

    .line 49
    .line 50
    .line 51
    move-result v1

    .line 52
    const/4 v2, 0x0

    .line 53
    if-nez v1, :cond_7

    .line 54
    .line 55
    iget-object v1, v0, Lt41;->e:Ljava/util/ArrayDeque;

    .line 56
    .line 57
    invoke-virtual {v1}, Ljava/util/ArrayDeque;->removeFirst()Ljava/lang/Object;

    .line 58
    .line 59
    .line 60
    move-result-object v1

    .line 61
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 62
    .line 63
    .line 64
    check-cast v1, Lh31;
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 65
    .line 66
    monitor-exit v0

    .line 67
    iget-object p0, p0, Ln41;->b:Lc72;

    .line 68
    .line 69
    new-instance v0, Ljava/util/ArrayList;

    .line 70
    .line 71
    const/16 v3, 0x14

    .line 72
    .line 73
    invoke-direct {v0, v3}, Ljava/util/ArrayList;-><init>(I)V

    .line 74
    .line 75
    .line 76
    invoke-virtual {v1}, Lh31;->size()I

    .line 77
    .line 78
    .line 79
    move-result v3

    .line 80
    const/4 v4, 0x0

    .line 81
    move-object v6, v2

    .line 82
    move v5, v4

    .line 83
    :goto_1
    if-ge v5, v3, :cond_3

    .line 84
    .line 85
    invoke-virtual {v1, v5}, Lh31;->c(I)Ljava/lang/String;

    .line 86
    .line 87
    .line 88
    move-result-object v7

    .line 89
    invoke-virtual {v1, v5}, Lh31;->f(I)Ljava/lang/String;

    .line 90
    .line 91
    .line 92
    move-result-object v8

    .line 93
    const-string v9, ":status"

    .line 94
    .line 95
    invoke-static {v7, v9}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 96
    .line 97
    .line 98
    move-result v9

    .line 99
    if-eqz v9, :cond_1

    .line 100
    .line 101
    new-instance v6, Ljava/lang/StringBuilder;

    .line 102
    .line 103
    const-string v7, "HTTP/1.1 "

    .line 104
    .line 105
    invoke-direct {v6, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 106
    .line 107
    .line 108
    invoke-virtual {v6, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 109
    .line 110
    .line 111
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 112
    .line 113
    .line 114
    move-result-object v6

    .line 115
    invoke-static {v6}, Lrx3;->b(Ljava/lang/String;)Lcc;

    .line 116
    .line 117
    .line 118
    move-result-object v6

    .line 119
    goto :goto_2

    .line 120
    :cond_1
    sget-object v9, Ln41;->h:Ljava/util/List;

    .line 121
    .line 122
    invoke-interface {v9, v7}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 123
    .line 124
    .line 125
    move-result v9

    .line 126
    if-nez v9, :cond_2

    .line 127
    .line 128
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 129
    .line 130
    .line 131
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 132
    .line 133
    .line 134
    invoke-virtual {v0, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 135
    .line 136
    .line 137
    invoke-static {v8}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 138
    .line 139
    .line 140
    move-result-object v7

    .line 141
    invoke-virtual {v7}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 142
    .line 143
    .line 144
    move-result-object v7

    .line 145
    invoke-virtual {v0, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 146
    .line 147
    .line 148
    :cond_2
    :goto_2
    add-int/lit8 v5, v5, 0x1

    .line 149
    .line 150
    goto :goto_1

    .line 151
    :cond_3
    if-eqz v6, :cond_6

    .line 152
    .line 153
    new-instance v1, Lpe2;

    .line 154
    .line 155
    invoke-direct {v1}, Lpe2;-><init>()V

    .line 156
    .line 157
    .line 158
    iput-object p0, v1, Lpe2;->b:Lc72;

    .line 159
    .line 160
    iget p0, v6, Lcc;->X:I

    .line 161
    .line 162
    iput p0, v1, Lpe2;->c:I

    .line 163
    .line 164
    iget-object p0, v6, Lcc;->Y:Ljava/lang/Object;

    .line 165
    .line 166
    check-cast p0, Ljava/lang/String;

    .line 167
    .line 168
    iput-object p0, v1, Lpe2;->d:Ljava/lang/String;

    .line 169
    .line 170
    new-array p0, v4, [Ljava/lang/String;

    .line 171
    .line 172
    invoke-virtual {v0, p0}, Ljava/util/ArrayList;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 173
    .line 174
    .line 175
    move-result-object p0

    .line 176
    if-eqz p0, :cond_5

    .line 177
    .line 178
    check-cast p0, [Ljava/lang/String;

    .line 179
    .line 180
    new-instance v0, Lg31;

    .line 181
    .line 182
    invoke-direct {v0, v4}, Lg31;-><init>(B)V

    .line 183
    .line 184
    .line 185
    iget-object v3, v0, Lg31;->a:Ljava/util/ArrayList;

    .line 186
    .line 187
    invoke-static {v3, p0}, Lv20;->p(Ljava/util/ArrayList;[Ljava/lang/Object;)V

    .line 188
    .line 189
    .line 190
    iput-object v0, v1, Lpe2;->f:Lg31;

    .line 191
    .line 192
    if-eqz p1, :cond_4

    .line 193
    .line 194
    iget p0, v1, Lpe2;->c:I

    .line 195
    .line 196
    const/16 p1, 0x64

    .line 197
    .line 198
    if-ne p0, p1, :cond_4

    .line 199
    .line 200
    return-object v2

    .line 201
    :cond_4
    return-object v1

    .line 202
    :cond_5
    const-string p0, "null cannot be cast to non-null type kotlin.Array<T>"

    .line 203
    .line 204
    invoke-static {p0}, Lkk;->n(Ljava/lang/String;)V

    .line 205
    .line 206
    .line 207
    return-object v2

    .line 208
    :cond_6
    new-instance p0, Ljava/net/ProtocolException;

    .line 209
    .line 210
    const-string p1, "Expected \':status\' header not present"

    .line 211
    .line 212
    invoke-direct {p0, p1}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 213
    .line 214
    .line 215
    throw p0

    .line 216
    :cond_7
    :try_start_5
    iget-object p0, v0, Lt41;->l:Ljava/io/IOException;

    .line 217
    .line 218
    if-nez p0, :cond_9

    .line 219
    .line 220
    new-instance p0, Leq2;

    .line 221
    .line 222
    iget p1, v0, Lt41;->k:I

    .line 223
    .line 224
    if-eqz p1, :cond_8

    .line 225
    .line 226
    invoke-direct {p0, p1}, Leq2;-><init>(I)V

    .line 227
    .line 228
    .line 229
    goto :goto_3

    .line 230
    :cond_8
    throw v2

    .line 231
    :cond_9
    :goto_3
    throw p0

    .line 232
    :catchall_0
    move-exception p0

    .line 233
    iget-object p1, v0, Lt41;->i:Ls41;

    .line 234
    .line 235
    invoke-virtual {p1}, Ls41;->l()V

    .line 236
    .line 237
    .line 238
    throw p0

    .line 239
    :goto_4
    monitor-exit v0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 240
    throw p0

    .line 241
    :catchall_1
    move-exception p0

    .line 242
    goto :goto_4
.end method

.method public final g()Lnb2;
    .locals 0

    .line 1
    iget-object p0, p0, Ln41;->d:Lnb2;

    .line 2
    .line 3
    return-object p0
.end method

.method public final h()V
    .locals 0

    .line 1
    iget-object p0, p0, Ln41;->f:Lm41;

    .line 2
    .line 3
    invoke-virtual {p0}, Lm41;->flush()V

    .line 4
    .line 5
    .line 6
    return-void
.end method
