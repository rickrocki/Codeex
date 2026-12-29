.class public final Lmf0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lr60;


# instance fields
.field public final synthetic a:Lqf0;

.field public final synthetic b:Ljava/lang/String;

.field public final synthetic c:Li62;

.field public final synthetic d:Lxf1;

.field public final synthetic e:Ly50;

.field public final synthetic f:Lej;


# direct methods
.method public constructor <init>(Lej;Lqf0;Ljava/lang/String;Ltm2;Li62;Lxf1;Ly50;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lmf0;->f:Lej;

    .line 5
    .line 6
    iput-object p2, p0, Lmf0;->a:Lqf0;

    .line 7
    .line 8
    iput-object p3, p0, Lmf0;->b:Ljava/lang/String;

    .line 9
    .line 10
    iput-object p5, p0, Lmf0;->c:Li62;

    .line 11
    .line 12
    iput-object p6, p0, Lmf0;->d:Lxf1;

    .line 13
    .line 14
    iput-object p7, p0, Lmf0;->e:Ly50;

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final a(Lmv2;)V
    .locals 13

    .line 1
    const-string v0, "smart_query"

    .line 2
    .line 3
    const-string v1, "origin_sub"

    .line 4
    .line 5
    iget-object v2, p0, Lmf0;->f:Lej;

    .line 6
    .line 7
    iget-object v3, p0, Lmf0;->e:Ly50;

    .line 8
    .line 9
    const-string v4, "DiskCacheProducer"

    .line 10
    .line 11
    iget-object v5, p0, Lmf0;->d:Lxf1;

    .line 12
    .line 13
    iget-object v6, p0, Lmf0;->c:Li62;

    .line 14
    .line 15
    iget-object v7, p0, Lmf0;->a:Lqf0;

    .line 16
    .line 17
    iget-object p0, p0, Lmf0;->b:Ljava/lang/String;

    .line 18
    .line 19
    if-eqz p0, :cond_0

    .line 20
    .line 21
    iget-object v7, v7, Lqf0;->e:Lkotlin/Lazy;

    .line 22
    .line 23
    invoke-interface {v7}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object v7

    .line 27
    check-cast v7, Ljava/util/Map;

    .line 28
    .line 29
    invoke-interface {v7, p0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object v7

    .line 33
    check-cast v7, Lag0;

    .line 34
    .line 35
    const-string v7, "disk_cache_id"

    .line 36
    .line 37
    move-object v8, v6

    .line 38
    check-cast v8, Lth;

    .line 39
    .line 40
    invoke-virtual {v8, p0, v7}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 41
    .line 42
    .line 43
    :cond_0
    iget-object p0, p1, Lmv2;->a:Ljava/lang/Object;

    .line 44
    .line 45
    monitor-enter p0

    .line 46
    :try_start_0
    iget-boolean v7, p1, Lmv2;->c:Z

    .line 47
    .line 48
    monitor-exit p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 49
    if-nez v7, :cond_9

    .line 50
    .line 51
    invoke-virtual {p1}, Lmv2;->d()Z

    .line 52
    .line 53
    .line 54
    move-result p0

    .line 55
    if-eqz p0, :cond_1

    .line 56
    .line 57
    invoke-virtual {p1}, Lmv2;->c()Ljava/lang/Exception;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    instance-of p0, p0, Ljava/util/concurrent/CancellationException;

    .line 62
    .line 63
    if-nez p0, :cond_9

    .line 64
    .line 65
    :cond_1
    invoke-virtual {p1}, Lmv2;->d()Z

    .line 66
    .line 67
    .line 68
    move-result p0

    .line 69
    if-eqz p0, :cond_2

    .line 70
    .line 71
    invoke-virtual {p1}, Lmv2;->c()Ljava/lang/Exception;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    const/4 p1, 0x0

    .line 76
    invoke-virtual {v5, v6, v4, p0, p1}, Lxf1;->d(Li62;Ljava/lang/String;Ljava/lang/Throwable;Ljava/util/Map;)V

    .line 77
    .line 78
    .line 79
    iget-object p0, v2, Lej;->d:Ljava/lang/Object;

    .line 80
    .line 81
    check-cast p0, Lej;

    .line 82
    .line 83
    invoke-virtual {p0, v3, v6}, Lej;->a(Ly50;Li62;)V

    .line 84
    .line 85
    .line 86
    return-void

    .line 87
    :cond_2
    iget-object p0, p1, Lmv2;->a:Ljava/lang/Object;

    .line 88
    .line 89
    monitor-enter p0

    .line 90
    :try_start_1
    iget-object p1, p1, Lmv2;->d:Ljava/lang/Object;

    .line 91
    .line 92
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 93
    check-cast p1, Ldl0;

    .line 94
    .line 95
    move-object p0, v6

    .line 96
    check-cast p0, Lth;

    .line 97
    .line 98
    iget-object v7, p0, Lth;->a:Lld1;

    .line 99
    .line 100
    const/4 v8, 0x0

    .line 101
    if-eqz p1, :cond_8

    .line 102
    .line 103
    iget-object v9, p1, Ldl0;->h0:Ljava/util/HashMap;

    .line 104
    .line 105
    invoke-virtual {v7}, Lld1;->getSkipEncodedPartialImagesInCachesNotInRequestRange()Z

    .line 106
    .line 107
    .line 108
    move-result v10

    .line 109
    const/4 v11, 0x1

    .line 110
    if-nez v10, :cond_3

    .line 111
    .line 112
    move v7, v8

    .line 113
    goto :goto_2

    .line 114
    :cond_3
    invoke-virtual {p1}, Ldl0;->p()I

    .line 115
    .line 116
    .line 117
    move-result v10

    .line 118
    sub-int/2addr v10, v11

    .line 119
    sget-object v12, Lgm;->c:Lxt2;

    .line 120
    .line 121
    if-lez v10, :cond_4

    .line 122
    .line 123
    move v12, v11

    .line 124
    goto :goto_0

    .line 125
    :cond_4
    move v12, v8

    .line 126
    :goto_0
    invoke-static {v12}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 127
    .line 128
    .line 129
    move-result-object v12

    .line 130
    invoke-static {v12}, Llv3;->b(Ljava/lang/Boolean;)V

    .line 131
    .line 132
    .line 133
    new-instance v12, Lgm;

    .line 134
    .line 135
    invoke-virtual {v7}, Lld1;->getBytesRange()Lgm;

    .line 136
    .line 137
    .line 138
    move-result-object v7

    .line 139
    if-eqz v7, :cond_5

    .line 140
    .line 141
    iget v12, v7, Lgm;->a:I

    .line 142
    .line 143
    if-ltz v12, :cond_5

    .line 144
    .line 145
    iget v7, v7, Lgm;->b:I

    .line 146
    .line 147
    if-gt v7, v10, :cond_5

    .line 148
    .line 149
    move v7, v11

    .line 150
    goto :goto_1

    .line 151
    :cond_5
    move v7, v8

    .line 152
    :goto_1
    xor-int/2addr v7, v11

    .line 153
    :goto_2
    if-nez v7, :cond_7

    .line 154
    .line 155
    invoke-virtual {p1}, Ldl0;->p()I

    .line 156
    .line 157
    .line 158
    move-result v2

    .line 159
    invoke-static {v5, v6, v11, v2}, Lej;->c(Lxf1;Li62;ZI)Ljava/util/Map;

    .line 160
    .line 161
    .line 162
    move-result-object v2

    .line 163
    invoke-virtual {v5, v6, v4, v2}, Lxf1;->a(Li62;Ljava/lang/String;Ljava/util/Map;)V

    .line 164
    .line 165
    .line 166
    invoke-virtual {v5, v6, v4, v11}, Lxf1;->e(Li62;Ljava/lang/String;Z)V

    .line 167
    .line 168
    .line 169
    const-string v2, "disk"

    .line 170
    .line 171
    const-string v4, "default"

    .line 172
    .line 173
    invoke-virtual {p0, v2, v4}, Lth;->j(Ljava/lang/String;Ljava/lang/String;)V

    .line 174
    .line 175
    .line 176
    invoke-virtual {v9, v1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 177
    .line 178
    .line 179
    move-result-object v2

    .line 180
    check-cast v2, Ljava/lang/String;

    .line 181
    .line 182
    if-eqz v2, :cond_6

    .line 183
    .line 184
    invoke-virtual {p0, v2, v1}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 185
    .line 186
    .line 187
    :cond_6
    const-string v1, "encoded_size"

    .line 188
    .line 189
    invoke-virtual {p1}, Ldl0;->p()I

    .line 190
    .line 191
    .line 192
    move-result v2

    .line 193
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 194
    .line 195
    .line 196
    move-result-object v2

    .line 197
    invoke-virtual {p0, v2, v1}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 198
    .line 199
    .line 200
    const-string v1, "encoded_width"

    .line 201
    .line 202
    invoke-virtual {p1}, Ldl0;->z()V

    .line 203
    .line 204
    .line 205
    iget v2, p1, Ldl0;->a0:I

    .line 206
    .line 207
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 208
    .line 209
    .line 210
    move-result-object v2

    .line 211
    invoke-virtual {p0, v2, v1}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 212
    .line 213
    .line 214
    const-string v1, "encoded_height"

    .line 215
    .line 216
    invoke-virtual {p1}, Ldl0;->z()V

    .line 217
    .line 218
    .line 219
    iget v2, p1, Ldl0;->b0:I

    .line 220
    .line 221
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 222
    .line 223
    .line 224
    move-result-object v2

    .line 225
    invoke-virtual {p0, v2, v1}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 226
    .line 227
    .line 228
    invoke-virtual {v9, v0}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 229
    .line 230
    .line 231
    move-result-object v1

    .line 232
    invoke-virtual {p0, v1, v0}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 233
    .line 234
    .line 235
    check-cast v3, Ldh;

    .line 236
    .line 237
    const/high16 p0, 0x3f800000    # 1.0f

    .line 238
    .line 239
    invoke-virtual {v3, p0}, Ldh;->g(F)V

    .line 240
    .line 241
    .line 242
    invoke-virtual {v3, v11, p1}, Ldh;->e(ILjava/lang/Object;)V

    .line 243
    .line 244
    .line 245
    invoke-virtual {p1}, Ldl0;->close()V

    .line 246
    .line 247
    .line 248
    return-void

    .line 249
    :cond_7
    invoke-virtual {p1}, Ldl0;->p()I

    .line 250
    .line 251
    .line 252
    move-result p0

    .line 253
    goto :goto_3

    .line 254
    :cond_8
    move p0, v8

    .line 255
    :goto_3
    invoke-static {v5, v6, v8, p0}, Lej;->c(Lxf1;Li62;ZI)Ljava/util/Map;

    .line 256
    .line 257
    .line 258
    move-result-object p0

    .line 259
    invoke-virtual {v5, v6, v4, p0}, Lxf1;->a(Li62;Ljava/lang/String;Ljava/util/Map;)V

    .line 260
    .line 261
    .line 262
    iget-object p0, v2, Lej;->d:Ljava/lang/Object;

    .line 263
    .line 264
    check-cast p0, Lej;

    .line 265
    .line 266
    invoke-virtual {p0, v3, v6}, Lej;->a(Ly50;Li62;)V

    .line 267
    .line 268
    .line 269
    return-void

    .line 270
    :goto_4
    :try_start_2
    monitor-exit p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 271
    throw p1

    .line 272
    :catchall_0
    move-exception p1

    .line 273
    goto :goto_4

    .line 274
    :cond_9
    invoke-virtual {v5, v6, v4}, Lxf1;->k(Li62;Ljava/lang/String;)V

    .line 275
    .line 276
    .line 277
    check-cast v3, Ldh;

    .line 278
    .line 279
    invoke-virtual {v3}, Ldh;->a()V

    .line 280
    .line 281
    .line 282
    return-void

    .line 283
    :goto_5
    :try_start_3
    monitor-exit p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 284
    throw p1

    .line 285
    :catchall_1
    move-exception p1

    .line 286
    goto :goto_5
.end method
