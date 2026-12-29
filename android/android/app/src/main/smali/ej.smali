.class public Lej;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lh62;


# instance fields
.field public final synthetic a:B

.field public final b:Ljava/lang/Object;

.field public final c:Ljava/lang/Object;

.field public final d:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Lh62;Ly22;Ljava/util/concurrent/ExecutorService;)V
    .locals 1

    const/4 v0, 0x6

    iput-byte v0, p0, Lej;->a:B

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 20
    iput-object p2, p0, Lej;->c:Ljava/lang/Object;

    .line 21
    iput-object p1, p0, Lej;->d:Ljava/lang/Object;

    .line 22
    iput-object p3, p0, Lej;->b:Ljava/lang/Object;

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 27
    iput-byte p4, p0, Lej;->a:B

    iput-object p1, p0, Lej;->c:Ljava/lang/Object;

    iput-object p2, p0, Lej;->b:Ljava/lang/Object;

    iput-object p3, p0, Lej;->d:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public constructor <init>(Lrf0;Ljb0;Lh62;)V
    .locals 1

    const/4 v0, 0x2

    iput-byte v0, p0, Lej;->a:B

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 24
    iput-object p1, p0, Lej;->c:Ljava/lang/Object;

    .line 25
    iput-object p2, p0, Lej;->b:Ljava/lang/Object;

    .line 26
    iput-object p3, p0, Lej;->d:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Ltl0;Ljb0;Lh62;)V
    .locals 1

    .line 1
    const/4 v0, 0x3

    .line 2
    iput-byte v0, p0, Lej;->a:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    new-instance v0, Ll13;

    .line 8
    .line 9
    invoke-direct {v0, p1}, Ll13;-><init>(Ljava/lang/Object;)V

    .line 10
    .line 11
    .line 12
    iput-object v0, p0, Lej;->c:Ljava/lang/Object;

    .line 13
    .line 14
    iput-object p2, p0, Lej;->b:Ljava/lang/Object;

    .line 15
    .line 16
    iput-object p3, p0, Lej;->d:Ljava/lang/Object;

    .line 17
    .line 18
    return-void
.end method

.method public static c(Lxf1;Li62;ZI)Ljava/util/Map;
    .locals 1

    .line 1
    const-string v0, "DiskCacheProducer"

    .line 2
    .line 3
    invoke-virtual {p0, p1, v0}, Lxf1;->i(Li62;Ljava/lang/String;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    if-nez p0, :cond_0

    .line 8
    .line 9
    const/4 p0, 0x0

    .line 10
    return-object p0

    .line 11
    :cond_0
    const-string p0, "cached_value_found"

    .line 12
    .line 13
    if-eqz p2, :cond_1

    .line 14
    .line 15
    invoke-static {p2}, Ljava/lang/String;->valueOf(Z)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    const-string p2, "encodedImageSize"

    .line 20
    .line 21
    invoke-static {p3}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object p3

    .line 25
    invoke-static {p0, p1, p2, p3}, Lbe1;->c(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/util/Map;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    return-object p0

    .line 30
    :cond_1
    invoke-static {p2}, Ljava/lang/String;->valueOf(Z)Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object p1

    .line 34
    invoke-static {p0, p1}, Lbe1;->b(Ljava/lang/String;Ljava/lang/String;)Ljava/util/Map;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    return-object p0
.end method

.method public static i(Lqq1;ILgm;Ly50;Li62;Ljava/lang/String;)V
    .locals 3

    .line 1
    const-string v0, "smart_query"

    .line 2
    .line 3
    invoke-virtual {p0}, Lqq1;->e()Lpq1;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-static {p0}, Lx10;->v(Ljava/io/Closeable;)Lkb0;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    const/4 v1, 0x0

    .line 12
    :try_start_0
    new-instance v2, Ldl0;

    .line 13
    .line 14
    invoke-direct {v2, p0}, Ldl0;-><init>(Lx10;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 15
    .line 16
    .line 17
    :try_start_1
    iput-object p2, v2, Ldl0;->e0:Lgm;

    .line 18
    .line 19
    iget-object p2, v2, Ldl0;->h0:Ljava/util/HashMap;

    .line 20
    .line 21
    invoke-virtual {p2, v0, p5}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    invoke-virtual {v2}, Ldl0;->s()V

    .line 25
    .line 26
    .line 27
    const-string p2, "encoded_size"

    .line 28
    .line 29
    invoke-virtual {v2}, Ldl0;->p()I

    .line 30
    .line 31
    .line 32
    move-result v1

    .line 33
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 34
    .line 35
    .line 36
    move-result-object v1

    .line 37
    check-cast p4, Lth;

    .line 38
    .line 39
    invoke-virtual {p4, v1, p2}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    const-string p2, "encoded_width"

    .line 43
    .line 44
    invoke-virtual {v2}, Ldl0;->z()V

    .line 45
    .line 46
    .line 47
    iget v1, v2, Ldl0;->a0:I

    .line 48
    .line 49
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 50
    .line 51
    .line 52
    move-result-object v1

    .line 53
    invoke-virtual {p4, v1, p2}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    const-string p2, "encoded_height"

    .line 57
    .line 58
    invoke-virtual {v2}, Ldl0;->z()V

    .line 59
    .line 60
    .line 61
    iget v1, v2, Ldl0;->b0:I

    .line 62
    .line 63
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 64
    .line 65
    .line 66
    move-result-object v1

    .line 67
    invoke-virtual {p4, v1, p2}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 68
    .line 69
    .line 70
    invoke-virtual {p4, p5, v0}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 71
    .line 72
    .line 73
    check-cast p3, Ldh;

    .line 74
    .line 75
    invoke-virtual {p3, p1, v2}, Ldh;->e(ILjava/lang/Object;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 76
    .line 77
    .line 78
    invoke-virtual {v2}, Ldl0;->close()V

    .line 79
    .line 80
    .line 81
    invoke-virtual {p0}, Lx10;->close()V

    .line 82
    .line 83
    .line 84
    return-void

    .line 85
    :goto_0
    move-object v1, v2

    .line 86
    goto :goto_1

    .line 87
    :catchall_0
    move-exception p1

    .line 88
    goto :goto_0

    .line 89
    :catchall_1
    move-exception p1

    .line 90
    :goto_1
    invoke-static {v1}, Ldl0;->e(Ldl0;)V

    .line 91
    .line 92
    .line 93
    invoke-static {p0}, Lx10;->j(Lx10;)V

    .line 94
    .line 95
    .line 96
    throw p1
.end method


# virtual methods
.method public final a(Ly50;Li62;)V
    .locals 17

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    iget-byte v0, v1, Lej;->a:B

    .line 4
    .line 5
    const/4 v8, 0x4

    .line 6
    const/high16 v2, 0x3f800000    # 1.0f

    .line 7
    .line 8
    const/4 v3, 0x2

    .line 9
    const/4 v4, 0x0

    .line 10
    const/4 v9, 0x1

    .line 11
    packed-switch v0, :pswitch_data_0

    .line 12
    .line 13
    .line 14
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    move-object/from16 v0, p2

    .line 21
    .line 22
    check-cast v0, Lth;

    .line 23
    .line 24
    iget-object v3, v0, Lth;->c:Lxf1;

    .line 25
    .line 26
    iget-object v0, v0, Lth;->a:Lld1;

    .line 27
    .line 28
    invoke-virtual {v0}, Lld1;->getPostprocessor()Lt32;

    .line 29
    .line 30
    .line 31
    move-result-object v4

    .line 32
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 33
    .line 34
    .line 35
    new-instance v0, Lu32;

    .line 36
    .line 37
    move-object/from16 v2, p1

    .line 38
    .line 39
    move-object/from16 v5, p2

    .line 40
    .line 41
    invoke-direct/range {v0 .. v5}, Lu32;-><init>(Lej;Ly50;Lxf1;Lt32;Li62;)V

    .line 42
    .line 43
    .line 44
    move-object v7, v1

    .line 45
    move-object v10, v5

    .line 46
    new-instance v1, Lw3;

    .line 47
    .line 48
    invoke-direct {v1, v0, v9}, Lw3;-><init>(Ly50;B)V

    .line 49
    .line 50
    .line 51
    iget-object v0, v7, Lej;->d:Ljava/lang/Object;

    .line 52
    .line 53
    check-cast v0, Lh62;

    .line 54
    .line 55
    invoke-interface {v0, v1, v10}, Lh62;->a(Ly50;Li62;)V

    .line 56
    .line 57
    .line 58
    return-void

    .line 59
    :pswitch_0
    move-object/from16 v10, p2

    .line 60
    .line 61
    move-object v7, v1

    .line 62
    iget-object v0, v7, Lej;->c:Ljava/lang/Object;

    .line 63
    .line 64
    check-cast v0, Ljq1;

    .line 65
    .line 66
    iget-object v1, v7, Lej;->d:Ljava/lang/Object;

    .line 67
    .line 68
    move-object v8, v1

    .line 69
    check-cast v8, Lej;

    .line 70
    .line 71
    const-string v11, "cached_value_found"

    .line 72
    .line 73
    const-string v12, "PostprocessedBitmapMemoryCacheProducer"

    .line 74
    .line 75
    move-object v1, v10

    .line 76
    check-cast v1, Lth;

    .line 77
    .line 78
    iget-object v13, v1, Lth;->c:Lxf1;

    .line 79
    .line 80
    move-object v1, v10

    .line 81
    check-cast v1, Lth;

    .line 82
    .line 83
    iget-object v4, v1, Lth;->a:Lld1;

    .line 84
    .line 85
    invoke-virtual {v4}, Lld1;->getPostprocessor()Lt32;

    .line 86
    .line 87
    .line 88
    move-result-object v5

    .line 89
    if-eqz v5, :cond_4

    .line 90
    .line 91
    invoke-interface {v5}, Lt32;->getPostprocessorCacheKey()Lqm;

    .line 92
    .line 93
    .line 94
    move-result-object v5

    .line 95
    if-eqz v5, :cond_4

    .line 96
    .line 97
    invoke-virtual {v13, v10, v12}, Lxf1;->j(Li62;Ljava/lang/String;)V

    .line 98
    .line 99
    .line 100
    iget-object v5, v7, Lej;->b:Ljava/lang/Object;

    .line 101
    .line 102
    check-cast v5, Ljb0;

    .line 103
    .line 104
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 105
    .line 106
    .line 107
    invoke-static {v4}, Ljb0;->m(Lld1;)Lbj;

    .line 108
    .line 109
    .line 110
    move-result-object v5

    .line 111
    invoke-virtual {v4, v9}, Lld1;->isCacheEnabled(I)Z

    .line 112
    .line 113
    .line 114
    move-result v7

    .line 115
    if-eqz v7, :cond_0

    .line 116
    .line 117
    invoke-interface {v0, v5}, Ljq1;->j(Lqm;)Lx10;

    .line 118
    .line 119
    .line 120
    move-result-object v7

    .line 121
    goto :goto_0

    .line 122
    :cond_0
    const/4 v7, 0x0

    .line 123
    :goto_0
    if-eqz v7, :cond_2

    .line 124
    .line 125
    invoke-virtual {v13, v10, v12}, Lxf1;->i(Li62;Ljava/lang/String;)Z

    .line 126
    .line 127
    .line 128
    move-result v0

    .line 129
    if-eqz v0, :cond_1

    .line 130
    .line 131
    const-string v0, "true"

    .line 132
    .line 133
    invoke-static {v11, v0}, Lbe1;->b(Ljava/lang/String;Ljava/lang/String;)Ljava/util/Map;

    .line 134
    .line 135
    .line 136
    move-result-object v6

    .line 137
    goto :goto_1

    .line 138
    :cond_1
    const/4 v6, 0x0

    .line 139
    :goto_1
    invoke-virtual {v13, v10, v12, v6}, Lxf1;->a(Li62;Ljava/lang/String;Ljava/util/Map;)V

    .line 140
    .line 141
    .line 142
    invoke-virtual {v13, v10, v12, v9}, Lxf1;->e(Li62;Ljava/lang/String;Z)V

    .line 143
    .line 144
    .line 145
    const-string v0, "memory_bitmap"

    .line 146
    .line 147
    const-string v3, "postprocessed"

    .line 148
    .line 149
    invoke-virtual {v1, v0, v3}, Lth;->j(Ljava/lang/String;Ljava/lang/String;)V

    .line 150
    .line 151
    .line 152
    move-object/from16 v0, p1

    .line 153
    .line 154
    check-cast v0, Ldh;

    .line 155
    .line 156
    invoke-virtual {v0, v2}, Ldh;->g(F)V

    .line 157
    .line 158
    .line 159
    invoke-virtual {v0, v9, v7}, Ldh;->e(ILjava/lang/Object;)V

    .line 160
    .line 161
    .line 162
    invoke-virtual {v7}, Lx10;->close()V

    .line 163
    .line 164
    .line 165
    goto :goto_3

    .line 166
    :cond_2
    invoke-virtual {v4, v3}, Lld1;->isCacheEnabled(I)Z

    .line 167
    .line 168
    .line 169
    move-result v4

    .line 170
    move-object v3, v0

    .line 171
    new-instance v0, Ldj;

    .line 172
    .line 173
    move-object v2, v5

    .line 174
    const/4 v5, 0x2

    .line 175
    move-object/from16 v1, p1

    .line 176
    .line 177
    invoke-direct/range {v0 .. v5}, Ldj;-><init>(Ly50;Ljava/lang/Object;Ljava/lang/Object;ZB)V

    .line 178
    .line 179
    .line 180
    invoke-virtual {v13, v10, v12}, Lxf1;->i(Li62;Ljava/lang/String;)Z

    .line 181
    .line 182
    .line 183
    move-result v1

    .line 184
    if-eqz v1, :cond_3

    .line 185
    .line 186
    const-string v1, "false"

    .line 187
    .line 188
    invoke-static {v11, v1}, Lbe1;->b(Ljava/lang/String;Ljava/lang/String;)Ljava/util/Map;

    .line 189
    .line 190
    .line 191
    move-result-object v6

    .line 192
    goto :goto_2

    .line 193
    :cond_3
    const/4 v6, 0x0

    .line 194
    :goto_2
    invoke-virtual {v13, v10, v12, v6}, Lxf1;->a(Li62;Ljava/lang/String;Ljava/util/Map;)V

    .line 195
    .line 196
    .line 197
    invoke-virtual {v8, v0, v10}, Lej;->a(Ly50;Li62;)V

    .line 198
    .line 199
    .line 200
    goto :goto_3

    .line 201
    :cond_4
    move-object/from16 v1, p1

    .line 202
    .line 203
    invoke-virtual {v8, v1, v10}, Lej;->a(Ly50;Li62;)V

    .line 204
    .line 205
    .line 206
    :goto_3
    return-void

    .line 207
    :pswitch_1
    move-object/from16 v10, p2

    .line 208
    .line 209
    move-object v7, v1

    .line 210
    move-object/from16 v1, p1

    .line 211
    .line 212
    move-object v0, v10

    .line 213
    check-cast v0, Lth;

    .line 214
    .line 215
    iget-object v0, v0, Lth;->c:Lxf1;

    .line 216
    .line 217
    const-string v2, "NetworkFetchProducer"

    .line 218
    .line 219
    invoke-virtual {v0, v10, v2}, Lxf1;->j(Li62;Ljava/lang/String;)V

    .line 220
    .line 221
    .line 222
    iget-object v0, v7, Lej;->d:Ljava/lang/Object;

    .line 223
    .line 224
    check-cast v0, Lnh;

    .line 225
    .line 226
    invoke-virtual {v0, v1, v10}, Lnh;->createFetchState(Ly50;Li62;)Lbr0;

    .line 227
    .line 228
    .line 229
    move-result-object v1

    .line 230
    new-instance v2, Ltl0;

    .line 231
    .line 232
    const/16 v3, 0x15

    .line 233
    .line 234
    invoke-direct {v2, v7, v1, v3, v4}, Ltl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 235
    .line 236
    .line 237
    invoke-virtual {v0, v1, v2}, Lnh;->fetch(Lbr0;Lwv1;)V

    .line 238
    .line 239
    .line 240
    return-void

    .line 241
    :pswitch_2
    move-object/from16 v10, p2

    .line 242
    .line 243
    move-object v7, v1

    .line 244
    move-object/from16 v1, p1

    .line 245
    .line 246
    const-string v11, "false"

    .line 247
    .line 248
    const-string v0, "memory_encoded"

    .line 249
    .line 250
    iget-object v3, v7, Lej;->c:Ljava/lang/Object;

    .line 251
    .line 252
    check-cast v3, Ll13;

    .line 253
    .line 254
    const-string v12, "cached_value_found"

    .line 255
    .line 256
    const-string v13, "EncodedMemoryCacheProducer"

    .line 257
    .line 258
    :try_start_0
    invoke-static {}, Lqy0;->c()V

    .line 259
    .line 260
    .line 261
    move-object v5, v10

    .line 262
    check-cast v5, Lth;

    .line 263
    .line 264
    iget-object v14, v5, Lth;->c:Lxf1;

    .line 265
    .line 266
    invoke-virtual {v14, v10, v13}, Lxf1;->j(Li62;Ljava/lang/String;)V

    .line 267
    .line 268
    .line 269
    move-object v5, v10

    .line 270
    check-cast v5, Lth;

    .line 271
    .line 272
    iget-object v5, v5, Lth;->a:Lld1;

    .line 273
    .line 274
    iget-object v15, v7, Lej;->b:Ljava/lang/Object;

    .line 275
    .line 276
    check-cast v15, Ljb0;

    .line 277
    .line 278
    invoke-virtual {v15}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 279
    .line 280
    .line 281
    invoke-static {v5}, Ljb0;->i(Lld1;)Ltm2;

    .line 282
    .line 283
    .line 284
    move-result-object v15

    .line 285
    move-object v6, v10

    .line 286
    check-cast v6, Lth;

    .line 287
    .line 288
    iget-object v6, v6, Lth;->a:Lld1;

    .line 289
    .line 290
    invoke-virtual {v6, v8}, Lld1;->isCacheEnabled(I)Z

    .line 291
    .line 292
    .line 293
    move-result v6

    .line 294
    if-eqz v6, :cond_5

    .line 295
    .line 296
    iget-object v6, v3, Ll13;->W:Ljava/lang/Object;

    .line 297
    .line 298
    check-cast v6, Ltl0;

    .line 299
    .line 300
    invoke-virtual {v6, v15}, Ltl0;->j(Lqm;)Lx10;

    .line 301
    .line 302
    .line 303
    move-result-object v6
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 304
    goto :goto_4

    .line 305
    :cond_5
    const/4 v6, 0x0

    .line 306
    :goto_4
    if-nez v6, :cond_6

    .line 307
    .line 308
    const/4 v8, 0x0

    .line 309
    goto :goto_5

    .line 310
    :cond_6
    :try_start_1
    new-instance v8, Ldl0;

    .line 311
    .line 312
    invoke-direct {v8, v6}, Ldl0;-><init>(Lx10;)V

    .line 313
    .line 314
    .line 315
    :goto_5
    if-eqz v8, :cond_b

    .line 316
    .line 317
    invoke-virtual {v5}, Lld1;->getSkipEncodedPartialImagesInCachesNotInRequestRange()Z

    .line 318
    .line 319
    .line 320
    move-result v16

    .line 321
    if-nez v16, :cond_7

    .line 322
    .line 323
    move v2, v4

    .line 324
    goto :goto_8

    .line 325
    :cond_7
    invoke-virtual {v8}, Ldl0;->p()I

    .line 326
    .line 327
    .line 328
    move-result v16

    .line 329
    add-int/lit8 v4, v16, -0x1

    .line 330
    .line 331
    sget-object v16, Lgm;->c:Lxt2;

    .line 332
    .line 333
    if-lez v4, :cond_8

    .line 334
    .line 335
    move/from16 v16, v9

    .line 336
    .line 337
    goto :goto_6

    .line 338
    :cond_8
    const/16 v16, 0x0

    .line 339
    .line 340
    :goto_6
    invoke-static/range {v16 .. v16}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 341
    .line 342
    .line 343
    move-result-object v16

    .line 344
    invoke-static/range {v16 .. v16}, Llv3;->b(Ljava/lang/Boolean;)V

    .line 345
    .line 346
    .line 347
    new-instance v16, Lgm;

    .line 348
    .line 349
    invoke-virtual {v5}, Lld1;->getBytesRange()Lgm;

    .line 350
    .line 351
    .line 352
    move-result-object v5

    .line 353
    if-eqz v5, :cond_9

    .line 354
    .line 355
    iget v2, v5, Lgm;->a:I

    .line 356
    .line 357
    if-ltz v2, :cond_9

    .line 358
    .line 359
    iget v2, v5, Lgm;->b:I
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 360
    .line 361
    if-gt v2, v4, :cond_9

    .line 362
    .line 363
    move v2, v9

    .line 364
    goto :goto_7

    .line 365
    :cond_9
    const/4 v2, 0x0

    .line 366
    :goto_7
    xor-int/2addr v2, v9

    .line 367
    :goto_8
    if-nez v2, :cond_b

    .line 368
    .line 369
    :try_start_2
    invoke-virtual {v14, v10, v13}, Lxf1;->i(Li62;Ljava/lang/String;)Z

    .line 370
    .line 371
    .line 372
    move-result v2

    .line 373
    if-eqz v2, :cond_a

    .line 374
    .line 375
    const-string v2, "true"

    .line 376
    .line 377
    invoke-static {v12, v2}, Lbe1;->b(Ljava/lang/String;Ljava/lang/String;)Ljava/util/Map;

    .line 378
    .line 379
    .line 380
    move-result-object v2

    .line 381
    goto :goto_9

    .line 382
    :cond_a
    const/4 v2, 0x0

    .line 383
    :goto_9
    invoke-virtual {v14, v10, v13, v2}, Lxf1;->a(Li62;Ljava/lang/String;Ljava/util/Map;)V

    .line 384
    .line 385
    .line 386
    invoke-virtual {v14, v10, v13, v9}, Lxf1;->e(Li62;Ljava/lang/String;Z)V

    .line 387
    .line 388
    .line 389
    move-object v2, v10

    .line 390
    check-cast v2, Lth;

    .line 391
    .line 392
    const-string v3, "default"

    .line 393
    .line 394
    invoke-virtual {v2, v0, v3}, Lth;->j(Ljava/lang/String;Ljava/lang/String;)V

    .line 395
    .line 396
    .line 397
    const-string v0, "encoded_size"

    .line 398
    .line 399
    invoke-virtual {v8}, Ldl0;->p()I

    .line 400
    .line 401
    .line 402
    move-result v3

    .line 403
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 404
    .line 405
    .line 406
    move-result-object v3

    .line 407
    invoke-virtual {v2, v3, v0}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 408
    .line 409
    .line 410
    const-string v0, "encoded_width"

    .line 411
    .line 412
    invoke-virtual {v8}, Ldl0;->z()V

    .line 413
    .line 414
    .line 415
    iget v3, v8, Ldl0;->a0:I

    .line 416
    .line 417
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 418
    .line 419
    .line 420
    move-result-object v3

    .line 421
    invoke-virtual {v2, v3, v0}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 422
    .line 423
    .line 424
    const-string v0, "encoded_height"

    .line 425
    .line 426
    invoke-virtual {v8}, Ldl0;->z()V

    .line 427
    .line 428
    .line 429
    iget v3, v8, Ldl0;->b0:I

    .line 430
    .line 431
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 432
    .line 433
    .line 434
    move-result-object v3

    .line 435
    invoke-virtual {v2, v3, v0}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 436
    .line 437
    .line 438
    move-object v0, v1

    .line 439
    check-cast v0, Ldh;

    .line 440
    .line 441
    const/high16 v1, 0x3f800000    # 1.0f

    .line 442
    .line 443
    invoke-virtual {v0, v1}, Ldh;->g(F)V

    .line 444
    .line 445
    .line 446
    invoke-virtual {v0, v9, v8}, Ldh;->e(ILjava/lang/Object;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 447
    .line 448
    .line 449
    :try_start_3
    invoke-virtual {v8}, Ldl0;->close()V

    .line 450
    .line 451
    .line 452
    goto :goto_c

    .line 453
    :catchall_0
    move-exception v0

    .line 454
    invoke-virtual {v8}, Ldl0;->close()V

    .line 455
    .line 456
    .line 457
    throw v0

    .line 458
    :cond_b
    move-object v2, v10

    .line 459
    check-cast v2, Lth;

    .line 460
    .line 461
    iget-object v2, v2, Lth;->e:Lkd1;

    .line 462
    .line 463
    iget-byte v2, v2, Lkd1;->W:B

    .line 464
    .line 465
    const/4 v4, 0x3

    .line 466
    if-lt v2, v4, :cond_d

    .line 467
    .line 468
    invoke-virtual {v14, v10, v13}, Lxf1;->i(Li62;Ljava/lang/String;)Z

    .line 469
    .line 470
    .line 471
    move-result v2

    .line 472
    if-eqz v2, :cond_c

    .line 473
    .line 474
    invoke-static {v12, v11}, Lbe1;->b(Ljava/lang/String;Ljava/lang/String;)Ljava/util/Map;

    .line 475
    .line 476
    .line 477
    move-result-object v2

    .line 478
    goto :goto_a

    .line 479
    :cond_c
    const/4 v2, 0x0

    .line 480
    :goto_a
    invoke-virtual {v14, v10, v13, v2}, Lxf1;->a(Li62;Ljava/lang/String;Ljava/util/Map;)V

    .line 481
    .line 482
    .line 483
    const/4 v2, 0x0

    .line 484
    invoke-virtual {v14, v10, v13, v2}, Lxf1;->e(Li62;Ljava/lang/String;Z)V

    .line 485
    .line 486
    .line 487
    const-string v2, "nil-result"

    .line 488
    .line 489
    move-object v3, v10

    .line 490
    check-cast v3, Lth;

    .line 491
    .line 492
    invoke-virtual {v3, v0, v2}, Lth;->j(Ljava/lang/String;Ljava/lang/String;)V

    .line 493
    .line 494
    .line 495
    move-object v0, v1

    .line 496
    check-cast v0, Ldh;

    .line 497
    .line 498
    const/4 v1, 0x0

    .line 499
    invoke-virtual {v0, v9, v1}, Ldh;->e(ILjava/lang/Object;)V

    .line 500
    .line 501
    .line 502
    goto :goto_c

    .line 503
    :cond_d
    new-instance v0, Ldj;

    .line 504
    .line 505
    move-object v2, v10

    .line 506
    check-cast v2, Lth;

    .line 507
    .line 508
    iget-object v2, v2, Lth;->a:Lld1;

    .line 509
    .line 510
    const/16 v4, 0x8

    .line 511
    .line 512
    invoke-virtual {v2, v4}, Lld1;->isCacheEnabled(I)Z

    .line 513
    .line 514
    .line 515
    move-result v4

    .line 516
    move-object v2, v10

    .line 517
    check-cast v2, Lth;

    .line 518
    .line 519
    iget-object v2, v2, Lth;->l:Lvc1;

    .line 520
    .line 521
    iget-object v2, v2, Lvc1;->t:Lmm;

    .line 522
    .line 523
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 524
    .line 525
    .line 526
    const/4 v5, 0x1

    .line 527
    move-object v2, v3

    .line 528
    move-object v3, v15

    .line 529
    invoke-direct/range {v0 .. v5}, Ldj;-><init>(Ly50;Ljava/lang/Object;Ljava/lang/Object;ZB)V

    .line 530
    .line 531
    .line 532
    invoke-virtual {v14, v10, v13}, Lxf1;->i(Li62;Ljava/lang/String;)Z

    .line 533
    .line 534
    .line 535
    move-result v1

    .line 536
    if-eqz v1, :cond_e

    .line 537
    .line 538
    invoke-static {v12, v11}, Lbe1;->b(Ljava/lang/String;Ljava/lang/String;)Ljava/util/Map;

    .line 539
    .line 540
    .line 541
    move-result-object v1

    .line 542
    goto :goto_b

    .line 543
    :cond_e
    const/4 v1, 0x0

    .line 544
    :goto_b
    invoke-virtual {v14, v10, v13, v1}, Lxf1;->a(Li62;Ljava/lang/String;Ljava/util/Map;)V

    .line 545
    .line 546
    .line 547
    iget-object v1, v7, Lej;->d:Ljava/lang/Object;

    .line 548
    .line 549
    check-cast v1, Lh62;

    .line 550
    .line 551
    invoke-interface {v1, v0, v10}, Lh62;->a(Ly50;Li62;)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 552
    .line 553
    .line 554
    :goto_c
    :try_start_4
    invoke-static {v6}, Lx10;->j(Lx10;)V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 555
    .line 556
    .line 557
    invoke-static {}, Lqy0;->c()V

    .line 558
    .line 559
    .line 560
    return-void

    .line 561
    :catchall_1
    move-exception v0

    .line 562
    :try_start_5
    invoke-static {v6}, Lx10;->j(Lx10;)V

    .line 563
    .line 564
    .line 565
    throw v0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 566
    :catchall_2
    move-exception v0

    .line 567
    invoke-static {}, Lqy0;->c()V

    .line 568
    .line 569
    .line 570
    throw v0

    .line 571
    :pswitch_3
    move-object/from16 v10, p2

    .line 572
    .line 573
    move-object v7, v1

    .line 574
    move-object/from16 v1, p1

    .line 575
    .line 576
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 577
    .line 578
    .line 579
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 580
    .line 581
    .line 582
    move-object v0, v10

    .line 583
    check-cast v0, Lth;

    .line 584
    .line 585
    iget-object v2, v0, Lth;->e:Lkd1;

    .line 586
    .line 587
    iget-byte v2, v2, Lkd1;->W:B

    .line 588
    .line 589
    if-lt v2, v3, :cond_f

    .line 590
    .line 591
    const-string v2, "disk"

    .line 592
    .line 593
    const-string v3, "nil-result_write"

    .line 594
    .line 595
    invoke-virtual {v0, v2, v3}, Lth;->j(Ljava/lang/String;Ljava/lang/String;)V

    .line 596
    .line 597
    .line 598
    move-object v0, v1

    .line 599
    check-cast v0, Ldh;

    .line 600
    .line 601
    const/4 v1, 0x0

    .line 602
    invoke-virtual {v0, v9, v1}, Ldh;->e(ILjava/lang/Object;)V

    .line 603
    .line 604
    .line 605
    goto :goto_e

    .line 606
    :cond_f
    iget-object v0, v0, Lth;->a:Lld1;

    .line 607
    .line 608
    const/16 v2, 0x20

    .line 609
    .line 610
    invoke-virtual {v0, v2}, Lld1;->isCacheEnabled(I)Z

    .line 611
    .line 612
    .line 613
    move-result v0

    .line 614
    if-eqz v0, :cond_10

    .line 615
    .line 616
    new-instance v0, Lnf0;

    .line 617
    .line 618
    iget-object v2, v7, Lej;->c:Ljava/lang/Object;

    .line 619
    .line 620
    check-cast v2, Lrf0;

    .line 621
    .line 622
    iget-object v3, v7, Lej;->b:Ljava/lang/Object;

    .line 623
    .line 624
    check-cast v3, Ljb0;

    .line 625
    .line 626
    invoke-direct {v0, v1, v10, v2, v3}, Lnf0;-><init>(Ly50;Li62;Lrf0;Ljb0;)V

    .line 627
    .line 628
    .line 629
    goto :goto_d

    .line 630
    :cond_10
    move-object v0, v1

    .line 631
    :goto_d
    iget-object v1, v7, Lej;->d:Ljava/lang/Object;

    .line 632
    .line 633
    check-cast v1, Lh62;

    .line 634
    .line 635
    invoke-interface {v1, v0, v10}, Lh62;->a(Ly50;Li62;)V

    .line 636
    .line 637
    .line 638
    :goto_e
    return-void

    .line 639
    :pswitch_4
    move-object/from16 v10, p2

    .line 640
    .line 641
    move-object v7, v1

    .line 642
    move-object/from16 v1, p1

    .line 643
    .line 644
    const-string v0, "DiskCacheProducer"

    .line 645
    .line 646
    move-object v2, v10

    .line 647
    check-cast v2, Lth;

    .line 648
    .line 649
    iget-object v2, v2, Lth;->a:Lld1;

    .line 650
    .line 651
    move-object v11, v10

    .line 652
    check-cast v11, Lth;

    .line 653
    .line 654
    iget-object v4, v11, Lth;->c:Lxf1;

    .line 655
    .line 656
    iget-object v5, v11, Lth;->a:Lld1;

    .line 657
    .line 658
    const/16 v6, 0x10

    .line 659
    .line 660
    invoke-virtual {v5, v6}, Lld1;->isCacheEnabled(I)Z

    .line 661
    .line 662
    .line 663
    move-result v5

    .line 664
    if-nez v5, :cond_11

    .line 665
    .line 666
    invoke-virtual/range {p0 .. p2}, Lej;->h(Ly50;Li62;)V

    .line 667
    .line 668
    .line 669
    goto/16 :goto_12

    .line 670
    .line 671
    :cond_11
    invoke-virtual {v4, v10, v0}, Lxf1;->j(Li62;Ljava/lang/String;)V

    .line 672
    .line 673
    .line 674
    iget-object v5, v7, Lej;->b:Ljava/lang/Object;

    .line 675
    .line 676
    check-cast v5, Ljb0;

    .line 677
    .line 678
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 679
    .line 680
    .line 681
    invoke-static {v2}, Ljb0;->i(Lld1;)Ltm2;

    .line 682
    .line 683
    .line 684
    move-result-object v5

    .line 685
    iget-object v6, v7, Lej;->c:Ljava/lang/Object;

    .line 686
    .line 687
    check-cast v6, Lrf0;

    .line 688
    .line 689
    invoke-virtual {v6}, Lrf0;->get()Ljava/lang/Object;

    .line 690
    .line 691
    .line 692
    move-result-object v6

    .line 693
    check-cast v6, Lqf0;

    .line 694
    .line 695
    invoke-virtual {v6}, Lqf0;->c()Lrl;

    .line 696
    .line 697
    .line 698
    move-result-object v12

    .line 699
    invoke-virtual {v6}, Lqf0;->b()Lrl;

    .line 700
    .line 701
    .line 702
    move-result-object v13

    .line 703
    invoke-virtual {v6}, Lqf0;->a()Lbe1;

    .line 704
    .line 705
    .line 706
    move-result-object v14

    .line 707
    invoke-static {v2, v12, v13, v14}, Lkz3;->a(Lld1;Lrl;Lrl;Lbe1;)Lrl;

    .line 708
    .line 709
    .line 710
    move-result-object v12

    .line 711
    if-nez v12, :cond_12

    .line 712
    .line 713
    new-instance v5, Ljr;

    .line 714
    .line 715
    new-instance v6, Ljava/lang/StringBuilder;

    .line 716
    .line 717
    const-string v8, "Got no disk cache for CacheChoice: "

    .line 718
    .line 719
    invoke-direct {v6, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 720
    .line 721
    .line 722
    invoke-virtual {v2}, Lld1;->getCacheChoice()Ljd1;

    .line 723
    .line 724
    .line 725
    move-result-object v2

    .line 726
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 727
    .line 728
    .line 729
    move-result v2

    .line 730
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 731
    .line 732
    .line 733
    move-result-object v2

    .line 734
    invoke-virtual {v2}, Ljava/lang/Integer;->toString()Ljava/lang/String;

    .line 735
    .line 736
    .line 737
    move-result-object v2

    .line 738
    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 739
    .line 740
    .line 741
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 742
    .line 743
    .line 744
    move-result-object v2

    .line 745
    invoke-direct {v5, v2, v3}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 746
    .line 747
    .line 748
    const/4 v2, 0x0

    .line 749
    invoke-virtual {v4, v10, v0, v5, v2}, Lxf1;->d(Li62;Ljava/lang/String;Ljava/lang/Throwable;Ljava/util/Map;)V

    .line 750
    .line 751
    .line 752
    invoke-virtual/range {p0 .. p2}, Lej;->h(Ly50;Li62;)V

    .line 753
    .line 754
    .line 755
    goto/16 :goto_12

    .line 756
    .line 757
    :cond_12
    invoke-static {v2}, Lkz3;->c(Lld1;)Ljava/lang/String;

    .line 758
    .line 759
    .line 760
    move-result-object v3

    .line 761
    new-instance v13, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 762
    .line 763
    const/4 v2, 0x0

    .line 764
    invoke-direct {v13, v2}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 765
    .line 766
    .line 767
    iget-object v2, v5, Ltm2;->a:Ljava/lang/String;

    .line 768
    .line 769
    invoke-static {}, Lqy0;->c()V

    .line 770
    .line 771
    .line 772
    iget-object v0, v12, Lrl;->g:Leo2;

    .line 773
    .line 774
    invoke-virtual {v0, v5}, Leo2;->m(Ltm2;)Ldl0;

    .line 775
    .line 776
    .line 777
    move-result-object v0

    .line 778
    if-eqz v0, :cond_13

    .line 779
    .line 780
    const-class v4, Lrl;

    .line 781
    .line 782
    const-string v14, "Found image for %s in staging area"

    .line 783
    .line 784
    invoke-static {v14, v2, v4}, Lgq0;->r(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Class;)V

    .line 785
    .line 786
    .line 787
    iget-object v2, v12, Lrl;->f:Lgw1;

    .line 788
    .line 789
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 790
    .line 791
    .line 792
    new-instance v2, Lmv2;

    .line 793
    .line 794
    invoke-direct {v2}, Lmv2;-><init>()V

    .line 795
    .line 796
    .line 797
    invoke-virtual {v2, v0}, Lmv2;->g(Ljava/lang/Object;)Z

    .line 798
    .line 799
    .line 800
    move-result v0

    .line 801
    if-nez v0, :cond_14

    .line 802
    .line 803
    const-string v0, "Cannot set the result of a completed task."

    .line 804
    .line 805
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 806
    .line 807
    .line 808
    goto :goto_12

    .line 809
    :cond_13
    :try_start_6
    new-instance v0, Lnl;

    .line 810
    .line 811
    const/4 v4, 0x0

    .line 812
    invoke-direct {v0, v13, v12, v5, v4}, Lnl;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 813
    .line 814
    .line 815
    iget-object v4, v12, Lrl;->d:Ljava/util/concurrent/ExecutorService;

    .line 816
    .line 817
    invoke-static {v0, v4}, Lmv2;->a(Ljava/util/concurrent/Callable;Ljava/util/concurrent/ExecutorService;)Lmv2;

    .line 818
    .line 819
    .line 820
    move-result-object v2
    :try_end_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_0

    .line 821
    :cond_14
    :goto_f
    move-object v12, v2

    .line 822
    move-object v2, v6

    .line 823
    goto :goto_10

    .line 824
    :catch_0
    move-exception v0

    .line 825
    const-string v4, "Failed to schedule disk-cache read for %s"

    .line 826
    .line 827
    filled-new-array {v2}, [Ljava/lang/Object;

    .line 828
    .line 829
    .line 830
    move-result-object v2

    .line 831
    invoke-static {v0, v4, v2}, Lgq0;->v(Ljava/lang/Exception;Ljava/lang/String;[Ljava/lang/Object;)V

    .line 832
    .line 833
    .line 834
    invoke-static {v0}, Lmv2;->b(Ljava/lang/Exception;)Lmv2;

    .line 835
    .line 836
    .line 837
    move-result-object v2

    .line 838
    goto :goto_f

    .line 839
    :goto_10
    iget-object v6, v11, Lth;->c:Lxf1;

    .line 840
    .line 841
    new-instance v0, Lmf0;

    .line 842
    .line 843
    move-object v4, v7

    .line 844
    move-object v7, v1

    .line 845
    move-object v1, v4

    .line 846
    move-object v4, v5

    .line 847
    move-object v5, v10

    .line 848
    invoke-direct/range {v0 .. v7}, Lmf0;-><init>(Lej;Lqf0;Ljava/lang/String;Ltm2;Li62;Lxf1;Ly50;)V

    .line 849
    .line 850
    .line 851
    sget-object v1, Lmv2;->g:Llg1;

    .line 852
    .line 853
    new-instance v2, Lnu0;

    .line 854
    .line 855
    const/16 v3, 0x1b

    .line 856
    .line 857
    invoke-direct {v2, v3}, Lnu0;-><init>(B)V

    .line 858
    .line 859
    .line 860
    iget-object v4, v12, Lmv2;->a:Ljava/lang/Object;

    .line 861
    .line 862
    monitor-enter v4

    .line 863
    :try_start_7
    iget-object v3, v12, Lmv2;->a:Ljava/lang/Object;

    .line 864
    .line 865
    monitor-enter v3
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_4

    .line 866
    :try_start_8
    iget-boolean v5, v12, Lmv2;->b:Z

    .line 867
    .line 868
    monitor-exit v3
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_3

    .line 869
    if-nez v5, :cond_15

    .line 870
    .line 871
    :try_start_9
    iget-object v3, v12, Lmv2;->f:Ljava/util/ArrayList;

    .line 872
    .line 873
    new-instance v6, Lgv2;

    .line 874
    .line 875
    invoke-direct {v6, v2, v0, v1}, Lgv2;-><init>(Lnu0;Lr60;Llg1;)V

    .line 876
    .line 877
    .line 878
    invoke-virtual {v3, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 879
    .line 880
    .line 881
    :cond_15
    monitor-exit v4
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_4

    .line 882
    if-eqz v5, :cond_16

    .line 883
    .line 884
    :try_start_a
    new-instance v3, Ldc0;

    .line 885
    .line 886
    invoke-direct {v3, v2, v0, v12, v8}, Ldc0;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 887
    .line 888
    .line 889
    invoke-virtual {v1, v3}, Llg1;->execute(Ljava/lang/Runnable;)V
    :try_end_a
    .catch Ljava/lang/Exception; {:try_start_a .. :try_end_a} :catch_1

    .line 890
    .line 891
    .line 892
    goto :goto_11

    .line 893
    :catch_1
    move-exception v0

    .line 894
    new-instance v1, Lqh;

    .line 895
    .line 896
    invoke-direct {v1, v0}, Lqh;-><init>(Ljava/lang/Exception;)V

    .line 897
    .line 898
    .line 899
    invoke-virtual {v2, v1}, Lnu0;->l(Ljava/lang/Exception;)V

    .line 900
    .line 901
    .line 902
    :cond_16
    :goto_11
    new-instance v0, Lbb0;

    .line 903
    .line 904
    invoke-direct {v0, v13, v9}, Lbb0;-><init>(Ljava/lang/Object;B)V

    .line 905
    .line 906
    .line 907
    invoke-virtual {v11, v0}, Lth;->a(Luh;)V

    .line 908
    .line 909
    .line 910
    :goto_12
    return-void

    .line 911
    :goto_13
    :try_start_b
    monitor-exit v3
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_3

    .line 912
    :try_start_c
    throw v0

    .line 913
    :catchall_3
    move-exception v0

    .line 914
    goto :goto_13

    .line 915
    :goto_14
    monitor-exit v4
    :try_end_c
    .catchall {:try_start_c .. :try_end_c} :catchall_4

    .line 916
    throw v0

    .line 917
    :catchall_4
    move-exception v0

    .line 918
    goto :goto_14

    .line 919
    :pswitch_5
    move-object/from16 v2, p1

    .line 920
    .line 921
    move-object/from16 v5, p2

    .line 922
    .line 923
    const-string v0, "false"

    .line 924
    .line 925
    const-string v4, "memory_bitmap"

    .line 926
    .line 927
    const-string v6, "cached_value_found"

    .line 928
    .line 929
    :try_start_d
    invoke-static {}, Lqy0;->c()V

    .line 930
    .line 931
    .line 932
    move-object v7, v5

    .line 933
    check-cast v7, Lth;

    .line 934
    .line 935
    iget-object v7, v7, Lth;->c:Lxf1;

    .line 936
    .line 937
    invoke-virtual {v1}, Lej;->e()Ljava/lang/String;

    .line 938
    .line 939
    .line 940
    move-result-object v10

    .line 941
    invoke-virtual {v7, v5, v10}, Lxf1;->j(Li62;Ljava/lang/String;)V

    .line 942
    .line 943
    .line 944
    move-object v10, v5

    .line 945
    check-cast v10, Lth;

    .line 946
    .line 947
    iget-object v10, v10, Lth;->a:Lld1;

    .line 948
    .line 949
    iget-object v11, v1, Lej;->b:Ljava/lang/Object;

    .line 950
    .line 951
    check-cast v11, Ljb0;

    .line 952
    .line 953
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 954
    .line 955
    .line 956
    invoke-static {v10}, Ljb0;->h(Lld1;)Lbj;

    .line 957
    .line 958
    .line 959
    move-result-object v10

    .line 960
    move-object v11, v5

    .line 961
    check-cast v11, Lth;

    .line 962
    .line 963
    iget-object v11, v11, Lth;->a:Lld1;

    .line 964
    .line 965
    invoke-virtual {v11, v9}, Lld1;->isCacheEnabled(I)Z

    .line 966
    .line 967
    .line 968
    move-result v11

    .line 969
    if-eqz v11, :cond_17

    .line 970
    .line 971
    iget-object v11, v1, Lej;->c:Ljava/lang/Object;

    .line 972
    .line 973
    check-cast v11, Ljq1;

    .line 974
    .line 975
    invoke-interface {v11, v10}, Ljq1;->j(Lqm;)Lx10;

    .line 976
    .line 977
    .line 978
    move-result-object v11

    .line 979
    goto :goto_15

    .line 980
    :cond_17
    const/4 v11, 0x0

    .line 981
    :goto_15
    if-eqz v11, :cond_1a

    .line 982
    .line 983
    invoke-virtual {v11}, Lx10;->o()Ljava/lang/Object;

    .line 984
    .line 985
    .line 986
    move-result-object v12

    .line 987
    check-cast v12, Lmc1;

    .line 988
    .line 989
    invoke-interface {v12}, Lmc1;->getExtras()Ljava/util/Map;

    .line 990
    .line 991
    .line 992
    move-result-object v12

    .line 993
    move-object v13, v5

    .line 994
    check-cast v13, Lth;

    .line 995
    .line 996
    invoke-virtual {v13, v12}, Lth;->i(Ljava/util/Map;)V

    .line 997
    .line 998
    .line 999
    invoke-virtual {v11}, Lx10;->o()Ljava/lang/Object;

    .line 1000
    .line 1001
    .line 1002
    move-result-object v12

    .line 1003
    check-cast v12, Lu10;

    .line 1004
    .line 1005
    invoke-interface {v12}, Lu10;->L()Lce1;

    .line 1006
    .line 1007
    .line 1008
    move-result-object v12

    .line 1009
    iget-boolean v12, v12, Lce1;->c:Z

    .line 1010
    .line 1011
    if-eqz v12, :cond_19

    .line 1012
    .line 1013
    invoke-virtual {v1}, Lej;->e()Ljava/lang/String;

    .line 1014
    .line 1015
    .line 1016
    move-result-object v13

    .line 1017
    invoke-virtual {v1}, Lej;->e()Ljava/lang/String;

    .line 1018
    .line 1019
    .line 1020
    move-result-object v14

    .line 1021
    invoke-virtual {v7, v5, v14}, Lxf1;->i(Li62;Ljava/lang/String;)Z

    .line 1022
    .line 1023
    .line 1024
    move-result v14

    .line 1025
    if-eqz v14, :cond_18

    .line 1026
    .line 1027
    const-string v14, "true"

    .line 1028
    .line 1029
    invoke-static {v6, v14}, Lbe1;->b(Ljava/lang/String;Ljava/lang/String;)Ljava/util/Map;

    .line 1030
    .line 1031
    .line 1032
    move-result-object v14

    .line 1033
    goto :goto_16

    .line 1034
    :cond_18
    const/4 v14, 0x0

    .line 1035
    :goto_16
    invoke-virtual {v7, v5, v13, v14}, Lxf1;->a(Li62;Ljava/lang/String;Ljava/util/Map;)V

    .line 1036
    .line 1037
    .line 1038
    invoke-virtual {v1}, Lej;->e()Ljava/lang/String;

    .line 1039
    .line 1040
    .line 1041
    move-result-object v13

    .line 1042
    invoke-virtual {v7, v5, v13, v9}, Lxf1;->e(Li62;Ljava/lang/String;Z)V

    .line 1043
    .line 1044
    .line 1045
    invoke-virtual {v1}, Lej;->d()Ljava/lang/String;

    .line 1046
    .line 1047
    .line 1048
    move-result-object v13

    .line 1049
    move-object v14, v5

    .line 1050
    check-cast v14, Lth;

    .line 1051
    .line 1052
    invoke-virtual {v14, v4, v13}, Lth;->j(Ljava/lang/String;Ljava/lang/String;)V

    .line 1053
    .line 1054
    .line 1055
    move-object v13, v2

    .line 1056
    check-cast v13, Ldh;

    .line 1057
    .line 1058
    const/high16 v14, 0x3f800000    # 1.0f

    .line 1059
    .line 1060
    invoke-virtual {v13, v14}, Ldh;->g(F)V

    .line 1061
    .line 1062
    .line 1063
    :cond_19
    move-object v13, v2

    .line 1064
    check-cast v13, Ldh;

    .line 1065
    .line 1066
    invoke-virtual {v13, v12, v11}, Ldh;->e(ILjava/lang/Object;)V

    .line 1067
    .line 1068
    .line 1069
    invoke-virtual {v11}, Lx10;->close()V

    .line 1070
    .line 1071
    .line 1072
    if-nez v12, :cond_1e

    .line 1073
    .line 1074
    :cond_1a
    move-object v11, v5

    .line 1075
    check-cast v11, Lth;

    .line 1076
    .line 1077
    iget-object v11, v11, Lth;->e:Lkd1;

    .line 1078
    .line 1079
    iget-byte v11, v11, Lkd1;->W:B

    .line 1080
    .line 1081
    if-lt v11, v8, :cond_1c

    .line 1082
    .line 1083
    invoke-virtual {v1}, Lej;->e()Ljava/lang/String;

    .line 1084
    .line 1085
    .line 1086
    move-result-object v3

    .line 1087
    invoke-virtual {v1}, Lej;->e()Ljava/lang/String;

    .line 1088
    .line 1089
    .line 1090
    move-result-object v8

    .line 1091
    invoke-virtual {v7, v5, v8}, Lxf1;->i(Li62;Ljava/lang/String;)Z

    .line 1092
    .line 1093
    .line 1094
    move-result v8

    .line 1095
    if-eqz v8, :cond_1b

    .line 1096
    .line 1097
    invoke-static {v6, v0}, Lbe1;->b(Ljava/lang/String;Ljava/lang/String;)Ljava/util/Map;

    .line 1098
    .line 1099
    .line 1100
    move-result-object v0

    .line 1101
    goto :goto_17

    .line 1102
    :cond_1b
    const/4 v0, 0x0

    .line 1103
    :goto_17
    invoke-virtual {v7, v5, v3, v0}, Lxf1;->a(Li62;Ljava/lang/String;Ljava/util/Map;)V

    .line 1104
    .line 1105
    .line 1106
    invoke-virtual {v1}, Lej;->e()Ljava/lang/String;

    .line 1107
    .line 1108
    .line 1109
    move-result-object v0

    .line 1110
    const/4 v3, 0x0

    .line 1111
    invoke-virtual {v7, v5, v0, v3}, Lxf1;->e(Li62;Ljava/lang/String;Z)V

    .line 1112
    .line 1113
    .line 1114
    invoke-virtual {v1}, Lej;->d()Ljava/lang/String;

    .line 1115
    .line 1116
    .line 1117
    move-result-object v0

    .line 1118
    move-object v1, v5

    .line 1119
    check-cast v1, Lth;

    .line 1120
    .line 1121
    invoke-virtual {v1, v4, v0}, Lth;->j(Ljava/lang/String;Ljava/lang/String;)V

    .line 1122
    .line 1123
    .line 1124
    move-object v0, v2

    .line 1125
    check-cast v0, Ldh;

    .line 1126
    .line 1127
    const/4 v4, 0x0

    .line 1128
    invoke-virtual {v0, v9, v4}, Ldh;->e(ILjava/lang/Object;)V

    .line 1129
    .line 1130
    .line 1131
    goto :goto_19

    .line 1132
    :cond_1c
    const/4 v4, 0x0

    .line 1133
    move-object v8, v5

    .line 1134
    check-cast v8, Lth;

    .line 1135
    .line 1136
    iget-object v8, v8, Lth;->a:Lld1;

    .line 1137
    .line 1138
    invoke-virtual {v8, v3}, Lld1;->isCacheEnabled(I)Z

    .line 1139
    .line 1140
    .line 1141
    move-result v3

    .line 1142
    invoke-virtual {v1, v2, v10, v3}, Lej;->j(Ly50;Lbj;Z)Ly50;

    .line 1143
    .line 1144
    .line 1145
    move-result-object v2

    .line 1146
    invoke-virtual {v1}, Lej;->e()Ljava/lang/String;

    .line 1147
    .line 1148
    .line 1149
    move-result-object v3

    .line 1150
    invoke-virtual {v1}, Lej;->e()Ljava/lang/String;

    .line 1151
    .line 1152
    .line 1153
    move-result-object v8

    .line 1154
    invoke-virtual {v7, v5, v8}, Lxf1;->i(Li62;Ljava/lang/String;)Z

    .line 1155
    .line 1156
    .line 1157
    move-result v8

    .line 1158
    if-eqz v8, :cond_1d

    .line 1159
    .line 1160
    invoke-static {v6, v0}, Lbe1;->b(Ljava/lang/String;Ljava/lang/String;)Ljava/util/Map;

    .line 1161
    .line 1162
    .line 1163
    move-result-object v6

    .line 1164
    goto :goto_18

    .line 1165
    :cond_1d
    move-object v6, v4

    .line 1166
    :goto_18
    invoke-virtual {v7, v5, v3, v6}, Lxf1;->a(Li62;Ljava/lang/String;Ljava/util/Map;)V

    .line 1167
    .line 1168
    .line 1169
    invoke-static {}, Lqy0;->c()V

    .line 1170
    .line 1171
    .line 1172
    iget-object v0, v1, Lej;->d:Ljava/lang/Object;

    .line 1173
    .line 1174
    check-cast v0, Lh62;

    .line 1175
    .line 1176
    invoke-interface {v0, v2, v5}, Lh62;->a(Ly50;Li62;)V

    .line 1177
    .line 1178
    .line 1179
    invoke-static {}, Lqy0;->c()V
    :try_end_d
    .catchall {:try_start_d .. :try_end_d} :catchall_5

    .line 1180
    .line 1181
    .line 1182
    :cond_1e
    :goto_19
    invoke-static {}, Lqy0;->c()V

    .line 1183
    .line 1184
    .line 1185
    return-void

    .line 1186
    :catchall_5
    move-exception v0

    .line 1187
    invoke-static {}, Lqy0;->c()V

    .line 1188
    .line 1189
    .line 1190
    throw v0

    .line 1191
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public d()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "pipe_bg"

    .line 2
    .line 3
    return-object p0
.end method

.method public e()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "BitmapMemoryCacheProducer"

    .line 2
    .line 3
    return-object p0
.end method

.method public final f(Lqq1;Lbr0;)V
    .locals 7

    .line 1
    iget v0, p1, Lqq1;->Y:I

    .line 2
    .line 3
    invoke-virtual {p2}, Lbr0;->a()Ll62;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    iget-object v2, p2, Lbr0;->b:Li62;

    .line 8
    .line 9
    check-cast v1, Lxf1;

    .line 10
    .line 11
    const-string v3, "NetworkFetchProducer"

    .line 12
    .line 13
    invoke-virtual {v1, v2, v3}, Lxf1;->i(Li62;Ljava/lang/String;)Z

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    if-nez v1, :cond_0

    .line 18
    .line 19
    const/4 p0, 0x0

    .line 20
    goto :goto_0

    .line 21
    :cond_0
    iget-object p0, p0, Lej;->d:Ljava/lang/Object;

    .line 22
    .line 23
    check-cast p0, Lnh;

    .line 24
    .line 25
    invoke-virtual {p0, p2, v0}, Lnh;->getExtraMap(Lbr0;I)Ljava/util/Map;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    :goto_0
    invoke-virtual {p2}, Lbr0;->a()Ll62;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    check-cast v0, Lxf1;

    .line 34
    .line 35
    invoke-virtual {v0, v2, v3, p0}, Lxf1;->a(Li62;Ljava/lang/String;Ljava/util/Map;)V

    .line 36
    .line 37
    .line 38
    const/4 p0, 0x1

    .line 39
    invoke-virtual {v0, v2, v3, p0}, Lxf1;->e(Li62;Ljava/lang/String;Z)V

    .line 40
    .line 41
    .line 42
    check-cast v2, Lth;

    .line 43
    .line 44
    const-string v0, "default"

    .line 45
    .line 46
    const-string v1, "network"

    .line 47
    .line 48
    invoke-virtual {v2, v1, v0}, Lth;->j(Ljava/lang/String;Ljava/lang/String;)V

    .line 49
    .line 50
    .line 51
    iget-byte v0, p2, Lbr0;->f:B

    .line 52
    .line 53
    or-int/lit8 v2, v0, 0x1

    .line 54
    .line 55
    iget-object v3, p2, Lbr0;->g:Lgm;

    .line 56
    .line 57
    iget-object v4, p2, Lbr0;->a:Ly50;

    .line 58
    .line 59
    iget-object v5, p2, Lbr0;->b:Li62;

    .line 60
    .line 61
    invoke-virtual {p2}, Lbr0;->b()Landroid/net/Uri;

    .line 62
    .line 63
    .line 64
    move-result-object p0

    .line 65
    invoke-virtual {p0}, Landroid/net/Uri;->getQuery()Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object v6

    .line 69
    move-object v1, p1

    .line 70
    invoke-static/range {v1 .. v6}, Lej;->i(Lqq1;ILgm;Ly50;Li62;Ljava/lang/String;)V

    .line 71
    .line 72
    .line 73
    return-void
.end method

.method public final g(Lqq1;Lbr0;)V
    .locals 7

    .line 1
    iget-object p0, p0, Lej;->d:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lnh;

    .line 4
    .line 5
    iget-object v0, p2, Lbr0;->b:Li62;

    .line 6
    .line 7
    move-object v1, v0

    .line 8
    check-cast v1, Lth;

    .line 9
    .line 10
    iget-object v2, v1, Lth;->l:Lvc1;

    .line 11
    .line 12
    iget-object v2, v2, Lvc1;->n:La93;

    .line 13
    .line 14
    const/4 v3, 0x0

    .line 15
    if-eqz v2, :cond_0

    .line 16
    .line 17
    invoke-virtual {v1}, Lth;->f()Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-eqz v1, :cond_0

    .line 22
    .line 23
    invoke-virtual {p0, p2}, Lnh;->shouldPropagate(Lbr0;)Z

    .line 24
    .line 25
    .line 26
    move-result v3

    .line 27
    :cond_0
    if-eqz v3, :cond_5

    .line 28
    .line 29
    iget-object v1, p2, Lbr0;->e:Ln12;

    .line 30
    .line 31
    if-nez v1, :cond_2

    .line 32
    .line 33
    invoke-virtual {p0, p2}, Lnh;->getPartialResultThrottle(Lbr0;)Ln12;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    if-nez p0, :cond_1

    .line 38
    .line 39
    sget-object p0, Ln12;->a:Ln12;

    .line 40
    .line 41
    :cond_1
    iput-object p0, p2, Lbr0;->e:Ln12;

    .line 42
    .line 43
    :cond_2
    invoke-static {}, Landroid/os/SystemClock;->uptimeMillis()J

    .line 44
    .line 45
    .line 46
    move-result-wide v1

    .line 47
    iget-wide v3, p2, Lbr0;->c:J

    .line 48
    .line 49
    sub-long v3, v1, v3

    .line 50
    .line 51
    move-object p0, v0

    .line 52
    check-cast p0, Lth;

    .line 53
    .line 54
    iget-object v5, p0, Lth;->l:Lvc1;

    .line 55
    .line 56
    iget-object v5, v5, Lvc1;->n:La93;

    .line 57
    .line 58
    if-eqz v5, :cond_3

    .line 59
    .line 60
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 61
    .line 62
    .line 63
    :cond_3
    const-wide/16 v5, 0x64

    .line 64
    .line 65
    cmp-long v3, v3, v5

    .line 66
    .line 67
    if-ltz v3, :cond_5

    .line 68
    .line 69
    iget v3, p1, Lqq1;->Y:I

    .line 70
    .line 71
    iget v4, p2, Lbr0;->d:I

    .line 72
    .line 73
    if-eqz v4, :cond_4

    .line 74
    .line 75
    if-lt v3, v4, :cond_4

    .line 76
    .line 77
    sub-int v4, v3, v4

    .line 78
    .line 79
    if-ltz v4, :cond_5

    .line 80
    .line 81
    goto :goto_0

    .line 82
    :cond_4
    if-ltz v3, :cond_5

    .line 83
    .line 84
    :goto_0
    iput-wide v1, p2, Lbr0;->c:J

    .line 85
    .line 86
    iput v3, p2, Lbr0;->d:I

    .line 87
    .line 88
    const-string v1, "network"

    .line 89
    .line 90
    const-string v2, "default"

    .line 91
    .line 92
    invoke-virtual {p0, v1, v2}, Lth;->j(Ljava/lang/String;Ljava/lang/String;)V

    .line 93
    .line 94
    .line 95
    invoke-virtual {p2}, Lbr0;->a()Ll62;

    .line 96
    .line 97
    .line 98
    move-result-object p0

    .line 99
    check-cast p0, Lxf1;

    .line 100
    .line 101
    invoke-virtual {p0, v0}, Lxf1;->b(Li62;)V

    .line 102
    .line 103
    .line 104
    iget-byte v2, p2, Lbr0;->f:B

    .line 105
    .line 106
    iget-object v3, p2, Lbr0;->g:Lgm;

    .line 107
    .line 108
    iget-object v4, p2, Lbr0;->a:Ly50;

    .line 109
    .line 110
    iget-object v5, p2, Lbr0;->b:Li62;

    .line 111
    .line 112
    invoke-virtual {p2}, Lbr0;->b()Landroid/net/Uri;

    .line 113
    .line 114
    .line 115
    move-result-object p0

    .line 116
    invoke-virtual {p0}, Landroid/net/Uri;->getQuery()Ljava/lang/String;

    .line 117
    .line 118
    .line 119
    move-result-object v6

    .line 120
    move-object v1, p1

    .line 121
    invoke-static/range {v1 .. v6}, Lej;->i(Lqq1;ILgm;Ly50;Li62;Ljava/lang/String;)V

    .line 122
    .line 123
    .line 124
    :cond_5
    return-void
.end method

.method public final h(Ly50;Li62;)V
    .locals 3

    .line 1
    move-object v0, p2

    .line 2
    check-cast v0, Lth;

    .line 3
    .line 4
    iget-object v1, v0, Lth;->e:Lkd1;

    .line 5
    .line 6
    iget-byte v1, v1, Lkd1;->W:B

    .line 7
    .line 8
    const/4 v2, 0x2

    .line 9
    if-lt v1, v2, :cond_0

    .line 10
    .line 11
    const-string p0, "disk"

    .line 12
    .line 13
    const-string p2, "nil-result_read"

    .line 14
    .line 15
    invoke-virtual {v0, p0, p2}, Lth;->j(Ljava/lang/String;Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    const/4 p0, 0x1

    .line 19
    check-cast p1, Ldh;

    .line 20
    .line 21
    const/4 p2, 0x0

    .line 22
    invoke-virtual {p1, p0, p2}, Ldh;->e(ILjava/lang/Object;)V

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    :cond_0
    iget-object p0, p0, Lej;->d:Ljava/lang/Object;

    .line 27
    .line 28
    check-cast p0, Lej;

    .line 29
    .line 30
    invoke-virtual {p0, p1, p2}, Lej;->a(Ly50;Li62;)V

    .line 31
    .line 32
    .line 33
    return-void
.end method

.method public j(Ly50;Lbj;Z)Ly50;
    .locals 1

    .line 1
    new-instance v0, Ldj;

    .line 2
    .line 3
    invoke-direct {v0, p0, p1, p2, p3}, Ldj;-><init>(Lej;Ly50;Lbj;Z)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method
