.class public final Lnb2;
.super Le41;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lg50;


# instance fields
.field public b:Ljava/net/Socket;

.field public c:Ljava/net/Socket;

.field public d:Lb31;

.field public e:Lc72;

.field public f:Lm41;

.field public g:Lfb2;

.field public h:Leb2;

.field public i:Z

.field public j:Z

.field public k:I

.field public l:I

.field public m:I

.field public n:I

.field public final o:Ljava/util/ArrayList;

.field public p:J

.field public final q:Lsg2;


# direct methods
.method public constructor <init>(Ltj0;Lsg2;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p2, p0, Lnb2;->q:Lsg2;

    .line 11
    .line 12
    const/4 p1, 0x1

    .line 13
    iput p1, p0, Lnb2;->n:I

    .line 14
    .line 15
    new-instance p1, Ljava/util/ArrayList;

    .line 16
    .line 17
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 18
    .line 19
    .line 20
    iput-object p1, p0, Lnb2;->o:Ljava/util/ArrayList;

    .line 21
    .line 22
    const-wide p1, 0x7fffffffffffffffL

    .line 23
    .line 24
    .line 25
    .line 26
    .line 27
    iput-wide p1, p0, Lnb2;->p:J

    .line 28
    .line 29
    return-void
.end method

.method public static d(Loy1;Lsg2;Ljava/io/IOException;)V
    .locals 3

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    iget-object v0, p1, Lsg2;->b:Ljava/net/Proxy;

    .line 11
    .line 12
    invoke-virtual {v0}, Ljava/net/Proxy;->type()Ljava/net/Proxy$Type;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    sget-object v1, Ljava/net/Proxy$Type;->DIRECT:Ljava/net/Proxy$Type;

    .line 17
    .line 18
    if-eq v0, v1, :cond_0

    .line 19
    .line 20
    iget-object v0, p1, Lsg2;->a:Ly3;

    .line 21
    .line 22
    iget-object v1, v0, Ly3;->k:Ljava/net/ProxySelector;

    .line 23
    .line 24
    iget-object v0, v0, Ly3;->a:Ly41;

    .line 25
    .line 26
    invoke-virtual {v0}, Ly41;->g()Ljava/net/URI;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    iget-object v2, p1, Lsg2;->b:Ljava/net/Proxy;

    .line 31
    .line 32
    invoke-virtual {v2}, Ljava/net/Proxy;->address()Ljava/net/SocketAddress;

    .line 33
    .line 34
    .line 35
    move-result-object v2

    .line 36
    invoke-virtual {v1, v0, v2, p2}, Ljava/net/ProxySelector;->connectFailed(Ljava/net/URI;Ljava/net/SocketAddress;Ljava/io/IOException;)V

    .line 37
    .line 38
    .line 39
    :cond_0
    iget-object p0, p0, Loy1;->z0:La93;

    .line 40
    .line 41
    monitor-enter p0

    .line 42
    :try_start_0
    iget-object p2, p0, La93;->X:Ljava/lang/Object;

    .line 43
    .line 44
    check-cast p2, Ljava/util/LinkedHashSet;

    .line 45
    .line 46
    invoke-interface {p2, p1}, Ljava/util/Set;->add(Ljava/lang/Object;)Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 47
    .line 48
    .line 49
    monitor-exit p0

    .line 50
    return-void

    .line 51
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 52
    throw p1

    .line 53
    :catchall_0
    move-exception p1

    .line 54
    goto :goto_0
.end method


# virtual methods
.method public final declared-synchronized a(Lm41;Lyk2;)V
    .locals 0

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 3
    .line 4
    .line 5
    iget p1, p2, Lyk2;->a:I

    .line 6
    .line 7
    and-int/lit8 p1, p1, 0x10

    .line 8
    .line 9
    if-eqz p1, :cond_0

    .line 10
    .line 11
    iget-object p1, p2, Lyk2;->b:[I

    .line 12
    .line 13
    const/4 p2, 0x4

    .line 14
    aget p1, p1, p2

    .line 15
    .line 16
    goto :goto_0

    .line 17
    :cond_0
    const p1, 0x7fffffff

    .line 18
    .line 19
    .line 20
    :goto_0
    iput p1, p0, Lnb2;->n:I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 21
    .line 22
    monitor-exit p0

    .line 23
    return-void

    .line 24
    :goto_1
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 25
    throw p1

    .line 26
    :catchall_0
    move-exception p1

    .line 27
    goto :goto_1
.end method

.method public final b(Lt41;)V
    .locals 1

    .line 1
    const/16 p0, 0x8

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    invoke-virtual {p1, p0, v0}, Lt41;->c(ILjava/io/IOException;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public final c(IIIIZLvm;Lwn0;)V
    .locals 14

    .line 1
    invoke-virtual/range {p7 .. p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lnb2;->e:Lc72;

    .line 5
    .line 6
    if-nez v0, :cond_e

    .line 7
    .line 8
    iget-object v0, p0, Lnb2;->q:Lsg2;

    .line 9
    .line 10
    iget-object v0, v0, Lsg2;->a:Ly3;

    .line 11
    .line 12
    iget-object v1, v0, Ly3;->c:Ljava/util/List;

    .line 13
    .line 14
    new-instance v7, Lm50;

    .line 15
    .line 16
    invoke-direct {v7, v1}, Lm50;-><init>(Ljava/util/List;)V

    .line 17
    .line 18
    .line 19
    iget-object v2, v0, Ly3;->f:Ljavax/net/ssl/SSLSocketFactory;

    .line 20
    .line 21
    if-nez v2, :cond_1

    .line 22
    .line 23
    sget-object v0, Ll50;->f:Ll50;

    .line 24
    .line 25
    invoke-interface {v1, v0}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    if-eqz v0, :cond_0

    .line 30
    .line 31
    iget-object v0, p0, Lnb2;->q:Lsg2;

    .line 32
    .line 33
    iget-object v0, v0, Lsg2;->a:Ly3;

    .line 34
    .line 35
    iget-object v0, v0, Ly3;->a:Ly41;

    .line 36
    .line 37
    iget-object v0, v0, Ly41;->e:Ljava/lang/String;

    .line 38
    .line 39
    sget-object v1, Lx22;->a:Lx22;

    .line 40
    .line 41
    sget-object v1, Lx22;->a:Lx22;

    .line 42
    .line 43
    invoke-virtual {v1, v0}, Lx22;->h(Ljava/lang/String;)Z

    .line 44
    .line 45
    .line 46
    move-result v1

    .line 47
    if-nez v1, :cond_2

    .line 48
    .line 49
    new-instance p0, Ltg2;

    .line 50
    .line 51
    new-instance p1, Ljava/net/UnknownServiceException;

    .line 52
    .line 53
    const-string v1, "CLEARTEXT communication to "

    .line 54
    .line 55
    const-string v2, " not permitted by network security policy"

    .line 56
    .line 57
    invoke-static {v1, v0, v2}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object v0

    .line 61
    invoke-direct {p1, v0}, Ljava/net/UnknownServiceException;-><init>(Ljava/lang/String;)V

    .line 62
    .line 63
    .line 64
    invoke-direct {p0, p1}, Ltg2;-><init>(Ljava/io/IOException;)V

    .line 65
    .line 66
    .line 67
    throw p0

    .line 68
    :cond_0
    new-instance p0, Ltg2;

    .line 69
    .line 70
    new-instance p1, Ljava/net/UnknownServiceException;

    .line 71
    .line 72
    const-string v0, "CLEARTEXT communication not enabled for client"

    .line 73
    .line 74
    invoke-direct {p1, v0}, Ljava/net/UnknownServiceException;-><init>(Ljava/lang/String;)V

    .line 75
    .line 76
    .line 77
    invoke-direct {p0, p1}, Ltg2;-><init>(Ljava/io/IOException;)V

    .line 78
    .line 79
    .line 80
    throw p0

    .line 81
    :cond_1
    iget-object v0, v0, Ly3;->b:Ljava/util/List;

    .line 82
    .line 83
    sget-object v1, Lc72;->b0:Lc72;

    .line 84
    .line 85
    invoke-interface {v0, v1}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 86
    .line 87
    .line 88
    move-result v0

    .line 89
    if-nez v0, :cond_d

    .line 90
    .line 91
    :cond_2
    const/4 v8, 0x0

    .line 92
    move-object v9, v8

    .line 93
    :cond_3
    const/4 v10, 0x1

    .line 94
    :try_start_0
    iget-object v0, p0, Lnb2;->q:Lsg2;

    .line 95
    .line 96
    iget-object v1, v0, Lsg2;->a:Ly3;

    .line 97
    .line 98
    iget-object v1, v1, Ly3;->f:Ljavax/net/ssl/SSLSocketFactory;

    .line 99
    .line 100
    if-eqz v1, :cond_4

    .line 101
    .line 102
    iget-object v0, v0, Lsg2;->b:Ljava/net/Proxy;

    .line 103
    .line 104
    invoke-virtual {v0}, Ljava/net/Proxy;->type()Ljava/net/Proxy$Type;

    .line 105
    .line 106
    .line 107
    move-result-object v0

    .line 108
    sget-object v1, Ljava/net/Proxy$Type;->HTTP:Ljava/net/Proxy$Type;
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_2

    .line 109
    .line 110
    if-ne v0, v1, :cond_4

    .line 111
    .line 112
    move v0, v10

    .line 113
    goto :goto_0

    .line 114
    :cond_4
    const/4 v0, 0x0

    .line 115
    :goto_0
    if-eqz v0, :cond_5

    .line 116
    .line 117
    move-object v1, p0

    .line 118
    move v2, p1

    .line 119
    move/from16 v3, p2

    .line 120
    .line 121
    move/from16 v4, p3

    .line 122
    .line 123
    move-object/from16 v5, p6

    .line 124
    .line 125
    move-object/from16 v6, p7

    .line 126
    .line 127
    :try_start_1
    invoke-virtual/range {v1 .. v6}, Lnb2;->f(IIILvm;Lwn0;)V
    :try_end_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_0

    .line 128
    .line 129
    .line 130
    move-object v2, v5

    .line 131
    move-object v1, v6

    .line 132
    :try_start_2
    iget-object v0, p0, Lnb2;->b:Ljava/net/Socket;

    .line 133
    .line 134
    if-nez v0, :cond_6

    .line 135
    .line 136
    goto :goto_2

    .line 137
    :catch_0
    move-exception v0

    .line 138
    move-object v2, v5

    .line 139
    move-object v1, v6

    .line 140
    :goto_1
    move-object v6, v0

    .line 141
    goto :goto_3

    .line 142
    :cond_5
    move v11, p1

    .line 143
    move/from16 v12, p2

    .line 144
    .line 145
    move-object/from16 v2, p6

    .line 146
    .line 147
    move-object/from16 v1, p7

    .line 148
    .line 149
    invoke-virtual {p0, p1, v12, v2, v1}, Lnb2;->e(IILvm;Lwn0;)V

    .line 150
    .line 151
    .line 152
    :cond_6
    move/from16 v13, p4

    .line 153
    .line 154
    invoke-virtual {p0, v7, v13, v2, v1}, Lnb2;->g(Lm50;ILvm;Lwn0;)V

    .line 155
    .line 156
    .line 157
    iget-object v0, p0, Lnb2;->q:Lsg2;

    .line 158
    .line 159
    iget-object v3, v0, Lsg2;->c:Ljava/net/InetSocketAddress;

    .line 160
    .line 161
    iget-object v0, v0, Lsg2;->b:Ljava/net/Proxy;

    .line 162
    .line 163
    iget-object v4, p0, Lnb2;->e:Lc72;

    .line 164
    .line 165
    invoke-virtual {v1, v2, v3, v0, v4}, Lwn0;->connectEnd(Lvm;Ljava/net/InetSocketAddress;Ljava/net/Proxy;Lc72;)V
    :try_end_2
    .catch Ljava/io/IOException; {:try_start_2 .. :try_end_2} :catch_1

    .line 166
    .line 167
    .line 168
    :goto_2
    iget-object p1, p0, Lnb2;->q:Lsg2;

    .line 169
    .line 170
    iget-object v0, p1, Lsg2;->a:Ly3;

    .line 171
    .line 172
    iget-object v0, v0, Ly3;->f:Ljavax/net/ssl/SSLSocketFactory;

    .line 173
    .line 174
    if-eqz v0, :cond_7

    .line 175
    .line 176
    iget-object p1, p1, Lsg2;->b:Ljava/net/Proxy;

    .line 177
    .line 178
    invoke-virtual {p1}, Ljava/net/Proxy;->type()Ljava/net/Proxy$Type;

    .line 179
    .line 180
    .line 181
    move-result-object p1

    .line 182
    sget-object v0, Ljava/net/Proxy$Type;->HTTP:Ljava/net/Proxy$Type;

    .line 183
    .line 184
    if-ne p1, v0, :cond_7

    .line 185
    .line 186
    iget-object p1, p0, Lnb2;->b:Ljava/net/Socket;

    .line 187
    .line 188
    if-nez p1, :cond_7

    .line 189
    .line 190
    new-instance p0, Ltg2;

    .line 191
    .line 192
    new-instance p1, Ljava/net/ProtocolException;

    .line 193
    .line 194
    const-string v0, "Too many tunnel connections attempted: 21"

    .line 195
    .line 196
    invoke-direct {p1, v0}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 197
    .line 198
    .line 199
    invoke-direct {p0, p1}, Ltg2;-><init>(Ljava/io/IOException;)V

    .line 200
    .line 201
    .line 202
    throw p0

    .line 203
    :cond_7
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 204
    .line 205
    .line 206
    move-result-wide v0

    .line 207
    iput-wide v0, p0, Lnb2;->p:J

    .line 208
    .line 209
    return-void

    .line 210
    :catch_1
    move-exception v0

    .line 211
    goto :goto_1

    .line 212
    :catch_2
    move-exception v0

    .line 213
    move-object/from16 v2, p6

    .line 214
    .line 215
    move-object/from16 v1, p7

    .line 216
    .line 217
    goto :goto_1

    .line 218
    :goto_3
    iget-object v0, p0, Lnb2;->c:Ljava/net/Socket;

    .line 219
    .line 220
    if-eqz v0, :cond_8

    .line 221
    .line 222
    invoke-static {v0}, Lh43;->d(Ljava/net/Socket;)V

    .line 223
    .line 224
    .line 225
    :cond_8
    iget-object v0, p0, Lnb2;->b:Ljava/net/Socket;

    .line 226
    .line 227
    if-eqz v0, :cond_9

    .line 228
    .line 229
    invoke-static {v0}, Lh43;->d(Ljava/net/Socket;)V

    .line 230
    .line 231
    .line 232
    :cond_9
    iput-object v8, p0, Lnb2;->c:Ljava/net/Socket;

    .line 233
    .line 234
    iput-object v8, p0, Lnb2;->b:Ljava/net/Socket;

    .line 235
    .line 236
    iput-object v8, p0, Lnb2;->g:Lfb2;

    .line 237
    .line 238
    iput-object v8, p0, Lnb2;->h:Leb2;

    .line 239
    .line 240
    iput-object v8, p0, Lnb2;->d:Lb31;

    .line 241
    .line 242
    iput-object v8, p0, Lnb2;->e:Lc72;

    .line 243
    .line 244
    iput-object v8, p0, Lnb2;->f:Lm41;

    .line 245
    .line 246
    iput v10, p0, Lnb2;->n:I

    .line 247
    .line 248
    iget-object v0, p0, Lnb2;->q:Lsg2;

    .line 249
    .line 250
    iget-object v3, v0, Lsg2;->c:Ljava/net/InetSocketAddress;

    .line 251
    .line 252
    iget-object v4, v0, Lsg2;->b:Ljava/net/Proxy;

    .line 253
    .line 254
    const/4 v5, 0x0

    .line 255
    invoke-virtual/range {v1 .. v6}, Lwn0;->connectFailed(Lvm;Ljava/net/InetSocketAddress;Ljava/net/Proxy;Lc72;Ljava/io/IOException;)V

    .line 256
    .line 257
    .line 258
    if-nez v9, :cond_a

    .line 259
    .line 260
    new-instance v9, Ltg2;

    .line 261
    .line 262
    invoke-direct {v9, v6}, Ltg2;-><init>(Ljava/io/IOException;)V

    .line 263
    .line 264
    .line 265
    goto :goto_4

    .line 266
    :cond_a
    iget-object v0, v9, Ltg2;->X:Ljava/io/IOException;

    .line 267
    .line 268
    invoke-static {v0, v6}, Li04;->a(Ljava/lang/Throwable;Ljava/lang/Throwable;)V

    .line 269
    .line 270
    .line 271
    iput-object v6, v9, Ltg2;->W:Ljava/io/IOException;

    .line 272
    .line 273
    :goto_4
    if-eqz p5, :cond_c

    .line 274
    .line 275
    iput-boolean v10, v7, Lm50;->c:Z

    .line 276
    .line 277
    iget-boolean v0, v7, Lm50;->b:Z

    .line 278
    .line 279
    if-eqz v0, :cond_c

    .line 280
    .line 281
    instance-of v0, v6, Ljava/net/ProtocolException;

    .line 282
    .line 283
    if-nez v0, :cond_c

    .line 284
    .line 285
    instance-of v0, v6, Ljava/io/InterruptedIOException;

    .line 286
    .line 287
    if-nez v0, :cond_c

    .line 288
    .line 289
    instance-of v0, v6, Ljavax/net/ssl/SSLHandshakeException;

    .line 290
    .line 291
    if-eqz v0, :cond_b

    .line 292
    .line 293
    invoke-virtual {v6}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 294
    .line 295
    .line 296
    move-result-object v0

    .line 297
    instance-of v0, v0, Ljava/security/cert/CertificateException;

    .line 298
    .line 299
    if-nez v0, :cond_c

    .line 300
    .line 301
    :cond_b
    instance-of v0, v6, Ljavax/net/ssl/SSLPeerUnverifiedException;

    .line 302
    .line 303
    if-nez v0, :cond_c

    .line 304
    .line 305
    instance-of v0, v6, Ljavax/net/ssl/SSLException;

    .line 306
    .line 307
    if-nez v0, :cond_3

    .line 308
    .line 309
    :cond_c
    throw v9

    .line 310
    :cond_d
    new-instance p0, Ltg2;

    .line 311
    .line 312
    new-instance p1, Ljava/net/UnknownServiceException;

    .line 313
    .line 314
    const-string v0, "H2_PRIOR_KNOWLEDGE cannot be used with HTTPS"

    .line 315
    .line 316
    invoke-direct {p1, v0}, Ljava/net/UnknownServiceException;-><init>(Ljava/lang/String;)V

    .line 317
    .line 318
    .line 319
    invoke-direct {p0, p1}, Ltg2;-><init>(Ljava/io/IOException;)V

    .line 320
    .line 321
    .line 322
    throw p0

    .line 323
    :cond_e
    const-string p0, "already connected"

    .line 324
    .line 325
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 326
    .line 327
    .line 328
    return-void
.end method

.method public final e(IILvm;Lwn0;)V
    .locals 5

    .line 1
    iget-object v0, p0, Lnb2;->q:Lsg2;

    .line 2
    .line 3
    iget-object v1, v0, Lsg2;->b:Ljava/net/Proxy;

    .line 4
    .line 5
    iget-object v0, v0, Lsg2;->a:Ly3;

    .line 6
    .line 7
    invoke-virtual {v1}, Ljava/net/Proxy;->type()Ljava/net/Proxy$Type;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    const/4 v3, 0x1

    .line 12
    if-eqz v2, :cond_0

    .line 13
    .line 14
    sget-object v4, Lkb2;->a:[I

    .line 15
    .line 16
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 17
    .line 18
    .line 19
    move-result v2

    .line 20
    aget v2, v4, v2

    .line 21
    .line 22
    if-eq v2, v3, :cond_1

    .line 23
    .line 24
    const/4 v4, 0x2

    .line 25
    if-eq v2, v4, :cond_1

    .line 26
    .line 27
    :cond_0
    new-instance v0, Ljava/net/Socket;

    .line 28
    .line 29
    invoke-direct {v0, v1}, Ljava/net/Socket;-><init>(Ljava/net/Proxy;)V

    .line 30
    .line 31
    .line 32
    goto :goto_0

    .line 33
    :cond_1
    iget-object v0, v0, Ly3;->e:Ljavax/net/SocketFactory;

    .line 34
    .line 35
    invoke-virtual {v0}, Ljavax/net/SocketFactory;->createSocket()Ljava/net/Socket;

    .line 36
    .line 37
    .line 38
    move-result-object v0

    .line 39
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 40
    .line 41
    .line 42
    :goto_0
    iput-object v0, p0, Lnb2;->b:Ljava/net/Socket;

    .line 43
    .line 44
    iget-object v2, p0, Lnb2;->q:Lsg2;

    .line 45
    .line 46
    iget-object v2, v2, Lsg2;->c:Ljava/net/InetSocketAddress;

    .line 47
    .line 48
    invoke-virtual {p4, p3, v2, v1}, Lwn0;->connectStart(Lvm;Ljava/net/InetSocketAddress;Ljava/net/Proxy;)V

    .line 49
    .line 50
    .line 51
    invoke-virtual {v0, p2}, Ljava/net/Socket;->setSoTimeout(I)V

    .line 52
    .line 53
    .line 54
    :try_start_0
    sget-object p2, Lx22;->a:Lx22;

    .line 55
    .line 56
    sget-object p2, Lx22;->a:Lx22;

    .line 57
    .line 58
    iget-object p3, p0, Lnb2;->q:Lsg2;

    .line 59
    .line 60
    iget-object p3, p3, Lsg2;->c:Ljava/net/InetSocketAddress;

    .line 61
    .line 62
    invoke-virtual {p2, v0, p3, p1}, Lx22;->e(Ljava/net/Socket;Ljava/net/InetSocketAddress;I)V
    :try_end_0
    .catch Ljava/net/ConnectException; {:try_start_0 .. :try_end_0} :catch_1

    .line 63
    .line 64
    .line 65
    :try_start_1
    sget-object p1, Lsy1;->a:Ljava/util/logging/Logger;

    .line 66
    .line 67
    new-instance p1, Lon2;

    .line 68
    .line 69
    invoke-direct {p1, v0}, Lon2;-><init>(Ljava/net/Socket;)V

    .line 70
    .line 71
    .line 72
    new-instance p2, Ltb;

    .line 73
    .line 74
    invoke-virtual {v0}, Ljava/net/Socket;->getInputStream()Ljava/io/InputStream;

    .line 75
    .line 76
    .line 77
    move-result-object p3

    .line 78
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 79
    .line 80
    .line 81
    invoke-direct {p2, p3, p1}, Ltb;-><init>(Ljava/io/InputStream;Llx2;)V

    .line 82
    .line 83
    .line 84
    new-instance p3, Ltb;

    .line 85
    .line 86
    invoke-direct {p3, p1, p2}, Ltb;-><init>(Lon2;Ltb;)V

    .line 87
    .line 88
    .line 89
    new-instance p1, Lfb2;

    .line 90
    .line 91
    invoke-direct {p1, p3}, Lfb2;-><init>(Lsn2;)V

    .line 92
    .line 93
    .line 94
    iput-object p1, p0, Lnb2;->g:Lfb2;

    .line 95
    .line 96
    new-instance p1, Lon2;

    .line 97
    .line 98
    invoke-direct {p1, v0}, Lon2;-><init>(Ljava/net/Socket;)V

    .line 99
    .line 100
    .line 101
    new-instance p2, Lsb;

    .line 102
    .line 103
    invoke-virtual {v0}, Ljava/net/Socket;->getOutputStream()Ljava/io/OutputStream;

    .line 104
    .line 105
    .line 106
    move-result-object p3

    .line 107
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 108
    .line 109
    .line 110
    invoke-direct {p2, p3, p1, v3}, Lsb;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 111
    .line 112
    .line 113
    new-instance p3, Lsb;

    .line 114
    .line 115
    const/4 p4, 0x0

    .line 116
    invoke-direct {p3, p1, p2, p4}, Lsb;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 117
    .line 118
    .line 119
    new-instance p1, Leb2;

    .line 120
    .line 121
    invoke-direct {p1, p3}, Leb2;-><init>(Lcn2;)V

    .line 122
    .line 123
    .line 124
    iput-object p1, p0, Lnb2;->h:Leb2;
    :try_end_1
    .catch Ljava/lang/NullPointerException; {:try_start_1 .. :try_end_1} :catch_0

    .line 125
    .line 126
    return-void

    .line 127
    :catch_0
    move-exception p0

    .line 128
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 129
    .line 130
    .line 131
    move-result-object p1

    .line 132
    const-string p2, "throw with null exception"

    .line 133
    .line 134
    invoke-static {p1, p2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 135
    .line 136
    .line 137
    move-result p1

    .line 138
    if-nez p1, :cond_2

    .line 139
    .line 140
    return-void

    .line 141
    :cond_2
    new-instance p1, Ljava/io/IOException;

    .line 142
    .line 143
    invoke-direct {p1, p0}, Ljava/io/IOException;-><init>(Ljava/lang/Throwable;)V

    .line 144
    .line 145
    .line 146
    throw p1

    .line 147
    :catch_1
    move-exception p1

    .line 148
    new-instance p2, Ljava/net/ConnectException;

    .line 149
    .line 150
    new-instance p3, Ljava/lang/StringBuilder;

    .line 151
    .line 152
    const-string p4, "Failed to connect to "

    .line 153
    .line 154
    invoke-direct {p3, p4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 155
    .line 156
    .line 157
    iget-object p0, p0, Lnb2;->q:Lsg2;

    .line 158
    .line 159
    iget-object p0, p0, Lsg2;->c:Ljava/net/InetSocketAddress;

    .line 160
    .line 161
    invoke-virtual {p3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 162
    .line 163
    .line 164
    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 165
    .line 166
    .line 167
    move-result-object p0

    .line 168
    invoke-direct {p2, p0}, Ljava/net/ConnectException;-><init>(Ljava/lang/String;)V

    .line 169
    .line 170
    .line 171
    invoke-virtual {p2, p1}, Ljava/lang/Throwable;->initCause(Ljava/lang/Throwable;)Ljava/lang/Throwable;

    .line 172
    .line 173
    .line 174
    throw p2
.end method

.method public final f(IIILvm;Lwn0;)V
    .locals 7

    .line 1
    new-instance v0, Led2;

    .line 2
    .line 3
    invoke-direct {v0}, Led2;-><init>()V

    .line 4
    .line 5
    .line 6
    iget-object v1, p0, Lnb2;->q:Lsg2;

    .line 7
    .line 8
    iget-object v2, v1, Lsg2;->a:Ly3;

    .line 9
    .line 10
    iget-object v2, v2, Ly3;->a:Ly41;

    .line 11
    .line 12
    iput-object v2, v0, Led2;->a:Ly41;

    .line 13
    .line 14
    const-string v2, "CONNECT"

    .line 15
    .line 16
    const/4 v3, 0x0

    .line 17
    invoke-virtual {v0, v2, v3}, Led2;->e(Ljava/lang/String;Lld2;)V

    .line 18
    .line 19
    .line 20
    iget-object v1, v1, Lsg2;->a:Ly3;

    .line 21
    .line 22
    iget-object v1, v1, Ly3;->a:Ly41;

    .line 23
    .line 24
    const/4 v2, 0x1

    .line 25
    invoke-static {v1, v2}, Lh43;->v(Ly41;Z)Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    const-string v4, "Host"

    .line 30
    .line 31
    invoke-virtual {v0, v4, v1}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    const-string v1, "Proxy-Connection"

    .line 35
    .line 36
    const-string v4, "Keep-Alive"

    .line 37
    .line 38
    invoke-virtual {v0, v1, v4}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 39
    .line 40
    .line 41
    const-string v1, "User-Agent"

    .line 42
    .line 43
    const-string v4, "okhttp/4.9.2"

    .line 44
    .line 45
    invoke-virtual {v0, v1, v4}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    invoke-virtual {v0}, Led2;->b()Lgd2;

    .line 49
    .line 50
    .line 51
    move-result-object v0

    .line 52
    new-instance v1, Lg31;

    .line 53
    .line 54
    const/4 v4, 0x0

    .line 55
    invoke-direct {v1, v4}, Lg31;-><init>(B)V

    .line 56
    .line 57
    .line 58
    const-string v5, "Proxy-Authenticate"

    .line 59
    .line 60
    invoke-static {v5}, Lek;->c(Ljava/lang/String;)V

    .line 61
    .line 62
    .line 63
    const-string v6, "OkHttp-Preemptive"

    .line 64
    .line 65
    invoke-static {v6, v5}, Lek;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 66
    .line 67
    .line 68
    invoke-virtual {v1, v5}, Lg31;->g(Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    invoke-virtual {v1, v5, v6}, Lg31;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 72
    .line 73
    .line 74
    invoke-virtual {v1}, Lg31;->e()Lh31;

    .line 75
    .line 76
    .line 77
    iget-object v1, v0, Lgd2;->b:Ly41;

    .line 78
    .line 79
    invoke-virtual {p0, p1, p2, p4, p5}, Lnb2;->e(IILvm;Lwn0;)V

    .line 80
    .line 81
    .line 82
    new-instance p1, Ljava/lang/StringBuilder;

    .line 83
    .line 84
    const-string p4, "CONNECT "

    .line 85
    .line 86
    invoke-direct {p1, p4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 87
    .line 88
    .line 89
    invoke-static {v1, v2}, Lh43;->v(Ly41;Z)Ljava/lang/String;

    .line 90
    .line 91
    .line 92
    move-result-object p4

    .line 93
    invoke-virtual {p1, p4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 94
    .line 95
    .line 96
    const-string p4, " HTTP/1.1"

    .line 97
    .line 98
    invoke-virtual {p1, p4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 99
    .line 100
    .line 101
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 102
    .line 103
    .line 104
    move-result-object p1

    .line 105
    iget-object p4, p0, Lnb2;->g:Lfb2;

    .line 106
    .line 107
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 108
    .line 109
    .line 110
    iget-object p5, p0, Lnb2;->h:Leb2;

    .line 111
    .line 112
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 113
    .line 114
    .line 115
    new-instance v1, Lz31;

    .line 116
    .line 117
    invoke-direct {v1, v3, p0, p4, p5}, Lz31;-><init>(Loy1;Lnb2;Lfb2;Leb2;)V

    .line 118
    .line 119
    .line 120
    iget-object p0, p4, Lfb2;->W:Lsn2;

    .line 121
    .line 122
    invoke-interface {p0}, Lsn2;->timeout()Llx2;

    .line 123
    .line 124
    .line 125
    move-result-object p0

    .line 126
    int-to-long v2, p2

    .line 127
    sget-object p2, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 128
    .line 129
    invoke-virtual {p0, v2, v3, p2}, Llx2;->g(JLjava/util/concurrent/TimeUnit;)Llx2;

    .line 130
    .line 131
    .line 132
    iget-object p0, p5, Leb2;->W:Lcn2;

    .line 133
    .line 134
    invoke-interface {p0}, Lcn2;->timeout()Llx2;

    .line 135
    .line 136
    .line 137
    move-result-object p0

    .line 138
    int-to-long v2, p3

    .line 139
    invoke-virtual {p0, v2, v3, p2}, Llx2;->g(JLjava/util/concurrent/TimeUnit;)Llx2;

    .line 140
    .line 141
    .line 142
    iget-object p0, v0, Lgd2;->d:Lh31;

    .line 143
    .line 144
    invoke-virtual {v1, p0, p1}, Lz31;->j(Lh31;Ljava/lang/String;)V

    .line 145
    .line 146
    .line 147
    invoke-virtual {v1}, Lz31;->c()V

    .line 148
    .line 149
    .line 150
    invoke-virtual {v1, v4}, Lz31;->f(Z)Lpe2;

    .line 151
    .line 152
    .line 153
    move-result-object p0

    .line 154
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 155
    .line 156
    .line 157
    iput-object v0, p0, Lpe2;->a:Lgd2;

    .line 158
    .line 159
    invoke-virtual {p0}, Lpe2;->a()Lqe2;

    .line 160
    .line 161
    .line 162
    move-result-object p0

    .line 163
    iget p1, p0, Lqe2;->a0:I

    .line 164
    .line 165
    invoke-static {p0}, Lh43;->j(Lqe2;)J

    .line 166
    .line 167
    .line 168
    move-result-wide p2

    .line 169
    const-wide/16 v2, -0x1

    .line 170
    .line 171
    cmp-long p0, p2, v2

    .line 172
    .line 173
    if-eqz p0, :cond_0

    .line 174
    .line 175
    invoke-virtual {v1, p2, p3}, Lz31;->i(J)Lx31;

    .line 176
    .line 177
    .line 178
    move-result-object p0

    .line 179
    const p2, 0x7fffffff

    .line 180
    .line 181
    .line 182
    invoke-static {p0, p2}, Lh43;->t(Lsn2;I)Z

    .line 183
    .line 184
    .line 185
    invoke-virtual {p0}, Lx31;->close()V

    .line 186
    .line 187
    .line 188
    :cond_0
    const/16 p0, 0xc8

    .line 189
    .line 190
    if-eq p1, p0, :cond_2

    .line 191
    .line 192
    const/16 p0, 0x197

    .line 193
    .line 194
    if-ne p1, p0, :cond_1

    .line 195
    .line 196
    const-string p0, "Failed to authenticate with proxy"

    .line 197
    .line 198
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 199
    .line 200
    .line 201
    return-void

    .line 202
    :cond_1
    const-string p0, "Unexpected response code for CONNECT: "

    .line 203
    .line 204
    invoke-static {p1, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 205
    .line 206
    .line 207
    move-result-object p0

    .line 208
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 209
    .line 210
    .line 211
    return-void

    .line 212
    :cond_2
    iget-object p0, p4, Lfb2;->X:Luk;

    .line 213
    .line 214
    invoke-virtual {p0}, Luk;->j()Z

    .line 215
    .line 216
    .line 217
    move-result p0

    .line 218
    if-eqz p0, :cond_3

    .line 219
    .line 220
    iget-object p0, p5, Leb2;->X:Luk;

    .line 221
    .line 222
    invoke-virtual {p0}, Luk;->j()Z

    .line 223
    .line 224
    .line 225
    move-result p0

    .line 226
    if-eqz p0, :cond_3

    .line 227
    .line 228
    return-void

    .line 229
    :cond_3
    const-string p0, "TLS tunnel buffered too many bytes!"

    .line 230
    .line 231
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 232
    .line 233
    .line 234
    return-void
.end method

.method public final g(Lm50;ILvm;Lwn0;)V
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move/from16 v1, p2

    .line 4
    .line 5
    move-object/from16 v2, p3

    .line 6
    .line 7
    move-object/from16 v3, p4

    .line 8
    .line 9
    sget-object v4, Lc72;->Y:Lc72;

    .line 10
    .line 11
    iget-object v5, v0, Lnb2;->q:Lsg2;

    .line 12
    .line 13
    iget-object v5, v5, Lsg2;->a:Ly3;

    .line 14
    .line 15
    iget-object v6, v5, Ly3;->f:Ljavax/net/ssl/SSLSocketFactory;

    .line 16
    .line 17
    if-nez v6, :cond_1

    .line 18
    .line 19
    iget-object v2, v5, Ly3;->b:Ljava/util/List;

    .line 20
    .line 21
    sget-object v3, Lc72;->b0:Lc72;

    .line 22
    .line 23
    invoke-interface {v2, v3}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 24
    .line 25
    .line 26
    move-result v2

    .line 27
    iget-object v5, v0, Lnb2;->b:Ljava/net/Socket;

    .line 28
    .line 29
    if-eqz v2, :cond_0

    .line 30
    .line 31
    iput-object v5, v0, Lnb2;->c:Ljava/net/Socket;

    .line 32
    .line 33
    iput-object v3, v0, Lnb2;->e:Lc72;

    .line 34
    .line 35
    invoke-virtual {v0, v1}, Lnb2;->l(I)V

    .line 36
    .line 37
    .line 38
    return-void

    .line 39
    :cond_0
    iput-object v5, v0, Lnb2;->c:Ljava/net/Socket;

    .line 40
    .line 41
    iput-object v4, v0, Lnb2;->e:Lc72;

    .line 42
    .line 43
    return-void

    .line 44
    :cond_1
    invoke-virtual {v3, v2}, Lwn0;->secureConnectStart(Lvm;)V

    .line 45
    .line 46
    .line 47
    const-string v5, "Hostname "

    .line 48
    .line 49
    const-string v6, "\n              |Hostname "

    .line 50
    .line 51
    iget-object v7, v0, Lnb2;->q:Lsg2;

    .line 52
    .line 53
    iget-object v7, v7, Lsg2;->a:Ly3;

    .line 54
    .line 55
    iget-object v8, v7, Ly3;->f:Ljavax/net/ssl/SSLSocketFactory;

    .line 56
    .line 57
    :try_start_0
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 58
    .line 59
    .line 60
    iget-object v10, v0, Lnb2;->b:Ljava/net/Socket;

    .line 61
    .line 62
    iget-object v11, v7, Ly3;->a:Ly41;

    .line 63
    .line 64
    iget-object v12, v11, Ly41;->e:Ljava/lang/String;

    .line 65
    .line 66
    iget v11, v11, Ly41;->f:I

    .line 67
    .line 68
    const/4 v13, 0x1

    .line 69
    invoke-virtual {v8, v10, v12, v11, v13}, Ljavax/net/ssl/SSLSocketFactory;->createSocket(Ljava/net/Socket;Ljava/lang/String;IZ)Ljava/net/Socket;

    .line 70
    .line 71
    .line 72
    move-result-object v8

    .line 73
    if-eqz v8, :cond_a

    .line 74
    .line 75
    check-cast v8, Ljavax/net/ssl/SSLSocket;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 76
    .line 77
    move-object/from16 v10, p1

    .line 78
    .line 79
    :try_start_1
    invoke-virtual {v10, v8}, Lm50;->a(Ljavax/net/ssl/SSLSocket;)Ll50;

    .line 80
    .line 81
    .line 82
    move-result-object v10

    .line 83
    iget-boolean v11, v10, Ll50;->b:Z

    .line 84
    .line 85
    if-eqz v11, :cond_2

    .line 86
    .line 87
    sget-object v11, Lx22;->a:Lx22;

    .line 88
    .line 89
    sget-object v11, Lx22;->a:Lx22;

    .line 90
    .line 91
    iget-object v12, v7, Ly3;->a:Ly41;

    .line 92
    .line 93
    iget-object v12, v12, Ly41;->e:Ljava/lang/String;

    .line 94
    .line 95
    iget-object v14, v7, Ly3;->b:Ljava/util/List;

    .line 96
    .line 97
    invoke-virtual {v11, v8, v12, v14}, Lx22;->d(Ljavax/net/ssl/SSLSocket;Ljava/lang/String;Ljava/util/List;)V

    .line 98
    .line 99
    .line 100
    :cond_2
    invoke-virtual {v8}, Ljavax/net/ssl/SSLSocket;->startHandshake()V

    .line 101
    .line 102
    .line 103
    invoke-virtual {v8}, Ljavax/net/ssl/SSLSocket;->getSession()Ljavax/net/ssl/SSLSession;

    .line 104
    .line 105
    .line 106
    move-result-object v11

    .line 107
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 108
    .line 109
    .line 110
    invoke-static {v11}, Lib;->b(Ljavax/net/ssl/SSLSession;)Lb31;

    .line 111
    .line 112
    .line 113
    move-result-object v12

    .line 114
    iget-object v14, v7, Ly3;->g:Ljavax/net/ssl/HostnameVerifier;

    .line 115
    .line 116
    invoke-virtual {v14}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 117
    .line 118
    .line 119
    iget-object v15, v7, Ly3;->a:Ly41;

    .line 120
    .line 121
    iget-object v15, v15, Ly41;->e:Ljava/lang/String;

    .line 122
    .line 123
    invoke-interface {v14, v15, v11}, Ljavax/net/ssl/HostnameVerifier;->verify(Ljava/lang/String;Ljavax/net/ssl/SSLSession;)Z

    .line 124
    .line 125
    .line 126
    move-result v11

    .line 127
    const/4 v14, 0x0

    .line 128
    if-nez v11, :cond_5

    .line 129
    .line 130
    invoke-virtual {v12}, Lb31;->a()Ljava/util/List;

    .line 131
    .line 132
    .line 133
    move-result-object v0

    .line 134
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 135
    .line 136
    .line 137
    move-result v1

    .line 138
    if-nez v1, :cond_4

    .line 139
    .line 140
    invoke-interface {v0, v14}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 141
    .line 142
    .line 143
    move-result-object v0

    .line 144
    if-nez v0, :cond_3

    .line 145
    .line 146
    new-instance v0, Ljava/lang/NullPointerException;

    .line 147
    .line 148
    const-string v1, "null cannot be cast to non-null type java.security.cert.X509Certificate"

    .line 149
    .line 150
    invoke-direct {v0, v1}, Ljava/lang/NullPointerException;-><init>(Ljava/lang/String;)V

    .line 151
    .line 152
    .line 153
    throw v0

    .line 154
    :cond_3
    check-cast v0, Ljava/security/cert/X509Certificate;

    .line 155
    .line 156
    new-instance v1, Ljavax/net/ssl/SSLPeerUnverifiedException;

    .line 157
    .line 158
    new-instance v2, Ljava/lang/StringBuilder;

    .line 159
    .line 160
    invoke-direct {v2, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 161
    .line 162
    .line 163
    iget-object v3, v7, Ly3;->a:Ly41;

    .line 164
    .line 165
    iget-object v3, v3, Ly41;->e:Ljava/lang/String;

    .line 166
    .line 167
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 168
    .line 169
    .line 170
    const-string v3, " not verified:\n              |    certificate: "

    .line 171
    .line 172
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 173
    .line 174
    .line 175
    sget-object v3, Lqz;->c:Lqz;

    .line 176
    .line 177
    new-instance v3, Ljava/lang/StringBuilder;

    .line 178
    .line 179
    const-string v4, "sha256/"

    .line 180
    .line 181
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 182
    .line 183
    .line 184
    sget-object v4, Lfm;->Z:Lfm;

    .line 185
    .line 186
    invoke-virtual {v0}, Ljava/security/cert/Certificate;->getPublicKey()Ljava/security/PublicKey;

    .line 187
    .line 188
    .line 189
    move-result-object v4

    .line 190
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 191
    .line 192
    .line 193
    invoke-interface {v4}, Ljava/security/Key;->getEncoded()[B

    .line 194
    .line 195
    .line 196
    move-result-object v4

    .line 197
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 198
    .line 199
    .line 200
    invoke-static {v4}, Lfw1;->m([B)Lfm;

    .line 201
    .line 202
    .line 203
    move-result-object v4

    .line 204
    const-string v5, "SHA-256"

    .line 205
    .line 206
    invoke-virtual {v4, v5}, Lfm;->b(Ljava/lang/String;)Lfm;

    .line 207
    .line 208
    .line 209
    move-result-object v4

    .line 210
    invoke-virtual {v4}, Lfm;->a()Ljava/lang/String;

    .line 211
    .line 212
    .line 213
    move-result-object v4

    .line 214
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 215
    .line 216
    .line 217
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 218
    .line 219
    .line 220
    move-result-object v3

    .line 221
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 222
    .line 223
    .line 224
    const-string v3, "\n              |    DN: "

    .line 225
    .line 226
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 227
    .line 228
    .line 229
    invoke-virtual {v0}, Ljava/security/cert/X509Certificate;->getSubjectDN()Ljava/security/Principal;

    .line 230
    .line 231
    .line 232
    move-result-object v3

    .line 233
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 234
    .line 235
    .line 236
    invoke-interface {v3}, Ljava/security/Principal;->getName()Ljava/lang/String;

    .line 237
    .line 238
    .line 239
    move-result-object v3

    .line 240
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 241
    .line 242
    .line 243
    const-string v3, "\n              |    subjectAltNames: "

    .line 244
    .line 245
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 246
    .line 247
    .line 248
    const/4 v3, 0x7

    .line 249
    invoke-static {v0, v3}, Lmy1;->a(Ljava/security/cert/X509Certificate;I)Ljava/util/List;

    .line 250
    .line 251
    .line 252
    move-result-object v3

    .line 253
    const/4 v4, 0x2

    .line 254
    invoke-static {v0, v4}, Lmy1;->a(Ljava/security/cert/X509Certificate;I)Ljava/util/List;

    .line 255
    .line 256
    .line 257
    move-result-object v0

    .line 258
    invoke-static {v3, v0}, Lp20;->K(Ljava/util/Collection;Ljava/lang/Iterable;)Ljava/util/ArrayList;

    .line 259
    .line 260
    .line 261
    move-result-object v0

    .line 262
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 263
    .line 264
    .line 265
    const-string v0, "\n              "

    .line 266
    .line 267
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 268
    .line 269
    .line 270
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 271
    .line 272
    .line 273
    move-result-object v0

    .line 274
    invoke-static {v0}, Lsq2;->e(Ljava/lang/String;)Ljava/lang/String;

    .line 275
    .line 276
    .line 277
    move-result-object v0

    .line 278
    invoke-direct {v1, v0}, Ljavax/net/ssl/SSLPeerUnverifiedException;-><init>(Ljava/lang/String;)V

    .line 279
    .line 280
    .line 281
    throw v1

    .line 282
    :cond_4
    new-instance v0, Ljavax/net/ssl/SSLPeerUnverifiedException;

    .line 283
    .line 284
    new-instance v1, Ljava/lang/StringBuilder;

    .line 285
    .line 286
    invoke-direct {v1, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 287
    .line 288
    .line 289
    iget-object v2, v7, Ly3;->a:Ly41;

    .line 290
    .line 291
    iget-object v2, v2, Ly41;->e:Ljava/lang/String;

    .line 292
    .line 293
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 294
    .line 295
    .line 296
    const-string v2, " not verified (no certificates)"

    .line 297
    .line 298
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 299
    .line 300
    .line 301
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 302
    .line 303
    .line 304
    move-result-object v1

    .line 305
    invoke-direct {v0, v1}, Ljavax/net/ssl/SSLPeerUnverifiedException;-><init>(Ljava/lang/String;)V

    .line 306
    .line 307
    .line 308
    throw v0

    .line 309
    :cond_5
    iget-object v5, v7, Ly3;->h:Lqz;

    .line 310
    .line 311
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 312
    .line 313
    .line 314
    new-instance v6, Lb31;

    .line 315
    .line 316
    iget-object v11, v12, Lb31;->b:Ltx2;

    .line 317
    .line 318
    iget-object v15, v12, Lb31;->c:Lz00;

    .line 319
    .line 320
    iget-object v9, v12, Lb31;->d:Ljava/util/List;

    .line 321
    .line 322
    new-instance v13, Llb2;

    .line 323
    .line 324
    invoke-direct {v13, v5, v12, v7, v14}, Llb2;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 325
    .line 326
    .line 327
    invoke-direct {v6, v11, v15, v9, v13}, Lb31;-><init>(Ltx2;Lz00;Ljava/util/List;Lsy0;)V

    .line 328
    .line 329
    .line 330
    iput-object v6, v0, Lnb2;->d:Lb31;

    .line 331
    .line 332
    iget-object v6, v7, Ly3;->a:Ly41;

    .line 333
    .line 334
    iget-object v6, v6, Ly41;->e:Ljava/lang/String;

    .line 335
    .line 336
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 337
    .line 338
    .line 339
    iget-object v5, v5, Lqz;->a:Ljava/util/Set;

    .line 340
    .line 341
    invoke-interface {v5}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 342
    .line 343
    .line 344
    move-result-object v5

    .line 345
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 346
    .line 347
    .line 348
    move-result v6

    .line 349
    if-nez v6, :cond_9

    .line 350
    .line 351
    iget-boolean v5, v10, Ll50;->b:Z

    .line 352
    .line 353
    if-eqz v5, :cond_6

    .line 354
    .line 355
    sget-object v5, Lx22;->a:Lx22;

    .line 356
    .line 357
    sget-object v5, Lx22;->a:Lx22;

    .line 358
    .line 359
    invoke-virtual {v5, v8}, Lx22;->f(Ljavax/net/ssl/SSLSocket;)Ljava/lang/String;

    .line 360
    .line 361
    .line 362
    move-result-object v9

    .line 363
    goto :goto_0

    .line 364
    :cond_6
    const/4 v9, 0x0

    .line 365
    :goto_0
    iput-object v8, v0, Lnb2;->c:Ljava/net/Socket;

    .line 366
    .line 367
    sget-object v5, Lsy1;->a:Ljava/util/logging/Logger;

    .line 368
    .line 369
    new-instance v5, Lon2;

    .line 370
    .line 371
    invoke-direct {v5, v8}, Lon2;-><init>(Ljava/net/Socket;)V

    .line 372
    .line 373
    .line 374
    new-instance v6, Ltb;

    .line 375
    .line 376
    invoke-virtual {v8}, Ljava/net/Socket;->getInputStream()Ljava/io/InputStream;

    .line 377
    .line 378
    .line 379
    move-result-object v7

    .line 380
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 381
    .line 382
    .line 383
    invoke-direct {v6, v7, v5}, Ltb;-><init>(Ljava/io/InputStream;Llx2;)V

    .line 384
    .line 385
    .line 386
    new-instance v7, Ltb;

    .line 387
    .line 388
    invoke-direct {v7, v5, v6}, Ltb;-><init>(Lon2;Ltb;)V

    .line 389
    .line 390
    .line 391
    new-instance v5, Lfb2;

    .line 392
    .line 393
    invoke-direct {v5, v7}, Lfb2;-><init>(Lsn2;)V

    .line 394
    .line 395
    .line 396
    iput-object v5, v0, Lnb2;->g:Lfb2;

    .line 397
    .line 398
    new-instance v5, Lon2;

    .line 399
    .line 400
    invoke-direct {v5, v8}, Lon2;-><init>(Ljava/net/Socket;)V

    .line 401
    .line 402
    .line 403
    new-instance v6, Lsb;

    .line 404
    .line 405
    invoke-virtual {v8}, Ljava/net/Socket;->getOutputStream()Ljava/io/OutputStream;

    .line 406
    .line 407
    .line 408
    move-result-object v7

    .line 409
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 410
    .line 411
    .line 412
    const/4 v10, 0x1

    .line 413
    invoke-direct {v6, v7, v5, v10}, Lsb;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 414
    .line 415
    .line 416
    new-instance v7, Lsb;

    .line 417
    .line 418
    invoke-direct {v7, v5, v6, v14}, Lsb;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 419
    .line 420
    .line 421
    new-instance v5, Leb2;

    .line 422
    .line 423
    invoke-direct {v5, v7}, Leb2;-><init>(Lcn2;)V

    .line 424
    .line 425
    .line 426
    iput-object v5, v0, Lnb2;->h:Leb2;

    .line 427
    .line 428
    if-eqz v9, :cond_7

    .line 429
    .line 430
    invoke-static {v9}, Lew3;->a(Ljava/lang/String;)Lc72;

    .line 431
    .line 432
    .line 433
    move-result-object v4

    .line 434
    :cond_7
    iput-object v4, v0, Lnb2;->e:Lc72;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 435
    .line 436
    sget-object v4, Lx22;->a:Lx22;

    .line 437
    .line 438
    sget-object v4, Lx22;->a:Lx22;

    .line 439
    .line 440
    invoke-virtual {v4, v8}, Lx22;->a(Ljavax/net/ssl/SSLSocket;)V

    .line 441
    .line 442
    .line 443
    iget-object v4, v0, Lnb2;->d:Lb31;

    .line 444
    .line 445
    invoke-virtual {v3, v2, v4}, Lwn0;->secureConnectEnd(Lvm;Lb31;)V

    .line 446
    .line 447
    .line 448
    iget-object v2, v0, Lnb2;->e:Lc72;

    .line 449
    .line 450
    sget-object v3, Lc72;->a0:Lc72;

    .line 451
    .line 452
    if-ne v2, v3, :cond_8

    .line 453
    .line 454
    invoke-virtual {v0, v1}, Lnb2;->l(I)V

    .line 455
    .line 456
    .line 457
    :cond_8
    return-void

    .line 458
    :cond_9
    :try_start_2
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 459
    .line 460
    .line 461
    move-result-object v0

    .line 462
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 463
    .line 464
    .line 465
    new-instance v0, Ljava/lang/ClassCastException;

    .line 466
    .line 467
    invoke-direct {v0}, Ljava/lang/ClassCastException;-><init>()V

    .line 468
    .line 469
    .line 470
    throw v0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 471
    :goto_1
    move-object v9, v8

    .line 472
    goto :goto_2

    .line 473
    :catchall_0
    move-exception v0

    .line 474
    goto :goto_1

    .line 475
    :cond_a
    :try_start_3
    new-instance v0, Ljava/lang/NullPointerException;

    .line 476
    .line 477
    const-string v1, "null cannot be cast to non-null type javax.net.ssl.SSLSocket"

    .line 478
    .line 479
    invoke-direct {v0, v1}, Ljava/lang/NullPointerException;-><init>(Ljava/lang/String;)V

    .line 480
    .line 481
    .line 482
    throw v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 483
    :catchall_1
    move-exception v0

    .line 484
    const/4 v9, 0x0

    .line 485
    :goto_2
    if-eqz v9, :cond_b

    .line 486
    .line 487
    sget-object v1, Lx22;->a:Lx22;

    .line 488
    .line 489
    sget-object v1, Lx22;->a:Lx22;

    .line 490
    .line 491
    invoke-virtual {v1, v9}, Lx22;->a(Ljavax/net/ssl/SSLSocket;)V

    .line 492
    .line 493
    .line 494
    invoke-static {v9}, Lh43;->d(Ljava/net/Socket;)V

    .line 495
    .line 496
    .line 497
    :cond_b
    throw v0
.end method

.method public final h(Ly3;Ljava/util/ArrayList;)Z
    .locals 10

    .line 1
    iget-object v0, p1, Ly3;->a:Ly41;

    .line 2
    .line 3
    iget-object v1, v0, Ly41;->e:Ljava/lang/String;

    .line 4
    .line 5
    sget-object v2, Lh43;->a:[B

    .line 6
    .line 7
    iget-object v2, p0, Lnb2;->o:Ljava/util/ArrayList;

    .line 8
    .line 9
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 10
    .line 11
    .line 12
    move-result v2

    .line 13
    iget v3, p0, Lnb2;->n:I

    .line 14
    .line 15
    const/4 v4, 0x0

    .line 16
    if-ge v2, v3, :cond_5

    .line 17
    .line 18
    iget-boolean v2, p0, Lnb2;->i:Z

    .line 19
    .line 20
    if-nez v2, :cond_5

    .line 21
    .line 22
    iget-object v2, p0, Lnb2;->q:Lsg2;

    .line 23
    .line 24
    iget-object v3, v2, Lsg2;->a:Ly3;

    .line 25
    .line 26
    iget-object v5, v2, Lsg2;->a:Ly3;

    .line 27
    .line 28
    invoke-virtual {v3, p1}, Ly3;->a(Ly3;)Z

    .line 29
    .line 30
    .line 31
    move-result v3

    .line 32
    if-eqz v3, :cond_5

    .line 33
    .line 34
    iget-object v3, v5, Ly3;->a:Ly41;

    .line 35
    .line 36
    iget-object v3, v3, Ly41;->e:Ljava/lang/String;

    .line 37
    .line 38
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 39
    .line 40
    .line 41
    move-result v3

    .line 42
    if-nez v3, :cond_2

    .line 43
    .line 44
    iget-object v3, p0, Lnb2;->f:Lm41;

    .line 45
    .line 46
    if-eqz v3, :cond_5

    .line 47
    .line 48
    if-eqz p2, :cond_5

    .line 49
    .line 50
    invoke-virtual {p2}, Ljava/util/ArrayList;->isEmpty()Z

    .line 51
    .line 52
    .line 53
    move-result v3

    .line 54
    if-nez v3, :cond_5

    .line 55
    .line 56
    invoke-virtual {p2}, Ljava/util/ArrayList;->size()I

    .line 57
    .line 58
    .line 59
    move-result v3

    .line 60
    move v6, v4

    .line 61
    :cond_0
    if-ge v6, v3, :cond_5

    .line 62
    .line 63
    invoke-virtual {p2, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object v7

    .line 67
    add-int/lit8 v6, v6, 0x1

    .line 68
    .line 69
    check-cast v7, Lsg2;

    .line 70
    .line 71
    iget-object v8, v7, Lsg2;->b:Ljava/net/Proxy;

    .line 72
    .line 73
    invoke-virtual {v8}, Ljava/net/Proxy;->type()Ljava/net/Proxy$Type;

    .line 74
    .line 75
    .line 76
    move-result-object v8

    .line 77
    sget-object v9, Ljava/net/Proxy$Type;->DIRECT:Ljava/net/Proxy$Type;

    .line 78
    .line 79
    if-ne v8, v9, :cond_0

    .line 80
    .line 81
    iget-object v8, v2, Lsg2;->b:Ljava/net/Proxy;

    .line 82
    .line 83
    invoke-virtual {v8}, Ljava/net/Proxy;->type()Ljava/net/Proxy$Type;

    .line 84
    .line 85
    .line 86
    move-result-object v8

    .line 87
    if-ne v8, v9, :cond_0

    .line 88
    .line 89
    iget-object v8, v2, Lsg2;->c:Ljava/net/InetSocketAddress;

    .line 90
    .line 91
    iget-object v7, v7, Lsg2;->c:Ljava/net/InetSocketAddress;

    .line 92
    .line 93
    invoke-static {v8, v7}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 94
    .line 95
    .line 96
    move-result v7

    .line 97
    if-eqz v7, :cond_0

    .line 98
    .line 99
    iget-object p2, p1, Ly3;->g:Ljavax/net/ssl/HostnameVerifier;

    .line 100
    .line 101
    sget-object v2, Lmy1;->a:Lmy1;

    .line 102
    .line 103
    if-ne p2, v2, :cond_5

    .line 104
    .line 105
    sget-object p2, Lh43;->a:[B

    .line 106
    .line 107
    iget-object p2, v5, Ly3;->a:Ly41;

    .line 108
    .line 109
    iget v0, v0, Ly41;->f:I

    .line 110
    .line 111
    iget v2, p2, Ly41;->f:I

    .line 112
    .line 113
    if-ne v0, v2, :cond_5

    .line 114
    .line 115
    iget-object p2, p2, Ly41;->e:Ljava/lang/String;

    .line 116
    .line 117
    invoke-static {v1, p2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 118
    .line 119
    .line 120
    move-result p2

    .line 121
    if-nez p2, :cond_1

    .line 122
    .line 123
    iget-boolean p2, p0, Lnb2;->j:Z

    .line 124
    .line 125
    if-nez p2, :cond_5

    .line 126
    .line 127
    iget-object p2, p0, Lnb2;->d:Lb31;

    .line 128
    .line 129
    if-eqz p2, :cond_5

    .line 130
    .line 131
    invoke-virtual {p2}, Lb31;->a()Ljava/util/List;

    .line 132
    .line 133
    .line 134
    move-result-object p2

    .line 135
    invoke-interface {p2}, Ljava/util/Collection;->isEmpty()Z

    .line 136
    .line 137
    .line 138
    move-result v0

    .line 139
    if-nez v0, :cond_5

    .line 140
    .line 141
    invoke-interface {p2, v4}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 142
    .line 143
    .line 144
    move-result-object p2

    .line 145
    if-eqz p2, :cond_4

    .line 146
    .line 147
    check-cast p2, Ljava/security/cert/X509Certificate;

    .line 148
    .line 149
    invoke-static {v1, p2}, Lmy1;->c(Ljava/lang/String;Ljava/security/cert/X509Certificate;)Z

    .line 150
    .line 151
    .line 152
    move-result p2

    .line 153
    if-eqz p2, :cond_5

    .line 154
    .line 155
    :cond_1
    :try_start_0
    iget-object p1, p1, Ly3;->h:Lqz;

    .line 156
    .line 157
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 158
    .line 159
    .line 160
    iget-object p0, p0, Lnb2;->d:Lb31;

    .line 161
    .line 162
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 163
    .line 164
    .line 165
    invoke-virtual {p0}, Lb31;->a()Ljava/util/List;

    .line 166
    .line 167
    .line 168
    move-result-object p0

    .line 169
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 170
    .line 171
    .line 172
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 173
    .line 174
    .line 175
    iget-object p0, p1, Lqz;->a:Ljava/util/Set;

    .line 176
    .line 177
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 178
    .line 179
    .line 180
    move-result-object p0

    .line 181
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 182
    .line 183
    .line 184
    move-result p1

    .line 185
    if-nez p1, :cond_3

    .line 186
    .line 187
    :cond_2
    const/4 p0, 0x1

    .line 188
    return p0

    .line 189
    :cond_3
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 190
    .line 191
    .line 192
    move-result-object p0

    .line 193
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 194
    .line 195
    .line 196
    new-instance p0, Ljava/lang/ClassCastException;

    .line 197
    .line 198
    invoke-direct {p0}, Ljava/lang/ClassCastException;-><init>()V

    .line 199
    .line 200
    .line 201
    throw p0
    :try_end_0
    .catch Ljavax/net/ssl/SSLPeerUnverifiedException; {:try_start_0 .. :try_end_0} :catch_0

    .line 202
    :cond_4
    const-string p0, "null cannot be cast to non-null type java.security.cert.X509Certificate"

    .line 203
    .line 204
    invoke-static {p0}, Lkk;->n(Ljava/lang/String;)V

    .line 205
    .line 206
    .line 207
    :catch_0
    :cond_5
    return v4
.end method

.method public final i(Z)Z
    .locals 9

    .line 1
    sget-object v0, Lh43;->a:[B

    .line 2
    .line 3
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 4
    .line 5
    .line 6
    move-result-wide v0

    .line 7
    iget-object v2, p0, Lnb2;->b:Ljava/net/Socket;

    .line 8
    .line 9
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    iget-object v3, p0, Lnb2;->c:Ljava/net/Socket;

    .line 13
    .line 14
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    iget-object v4, p0, Lnb2;->g:Lfb2;

    .line 18
    .line 19
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    invoke-virtual {v2}, Ljava/net/Socket;->isClosed()Z

    .line 23
    .line 24
    .line 25
    move-result v2

    .line 26
    const/4 v5, 0x0

    .line 27
    if-nez v2, :cond_4

    .line 28
    .line 29
    invoke-virtual {v3}, Ljava/net/Socket;->isClosed()Z

    .line 30
    .line 31
    .line 32
    move-result v2

    .line 33
    if-nez v2, :cond_4

    .line 34
    .line 35
    invoke-virtual {v3}, Ljava/net/Socket;->isInputShutdown()Z

    .line 36
    .line 37
    .line 38
    move-result v2

    .line 39
    if-nez v2, :cond_4

    .line 40
    .line 41
    invoke-virtual {v3}, Ljava/net/Socket;->isOutputShutdown()Z

    .line 42
    .line 43
    .line 44
    move-result v2

    .line 45
    if-nez v2, :cond_4

    .line 46
    .line 47
    iget-object v2, p0, Lnb2;->f:Lm41;

    .line 48
    .line 49
    const/4 v6, 0x1

    .line 50
    if-eqz v2, :cond_2

    .line 51
    .line 52
    monitor-enter v2

    .line 53
    :try_start_0
    iget-boolean p0, v2, Lm41;->b0:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 54
    .line 55
    if-eqz p0, :cond_0

    .line 56
    .line 57
    monitor-exit v2

    .line 58
    return v5

    .line 59
    :cond_0
    :try_start_1
    iget-wide p0, v2, Lm41;->k0:J

    .line 60
    .line 61
    iget-wide v3, v2, Lm41;->j0:J

    .line 62
    .line 63
    cmp-long p0, p0, v3

    .line 64
    .line 65
    if-gez p0, :cond_1

    .line 66
    .line 67
    iget-wide p0, v2, Lm41;->l0:J
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 68
    .line 69
    cmp-long p0, v0, p0

    .line 70
    .line 71
    if-ltz p0, :cond_1

    .line 72
    .line 73
    monitor-exit v2

    .line 74
    return v5

    .line 75
    :cond_1
    monitor-exit v2

    .line 76
    return v6

    .line 77
    :goto_0
    :try_start_2
    monitor-exit v2
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 78
    throw p0

    .line 79
    :catchall_0
    move-exception p0

    .line 80
    goto :goto_0

    .line 81
    :cond_2
    monitor-enter p0

    .line 82
    :try_start_3
    iget-wide v7, p0, Lnb2;->p:J
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 83
    .line 84
    sub-long/2addr v0, v7

    .line 85
    monitor-exit p0

    .line 86
    const-wide v7, 0x2540be400L

    .line 87
    .line 88
    .line 89
    .line 90
    .line 91
    cmp-long p0, v0, v7

    .line 92
    .line 93
    if-ltz p0, :cond_3

    .line 94
    .line 95
    if-eqz p1, :cond_3

    .line 96
    .line 97
    :try_start_4
    invoke-virtual {v3}, Ljava/net/Socket;->getSoTimeout()I

    .line 98
    .line 99
    .line 100
    move-result p0
    :try_end_4
    .catch Ljava/net/SocketTimeoutException; {:try_start_4 .. :try_end_4} :catch_0
    .catch Ljava/io/IOException; {:try_start_4 .. :try_end_4} :catch_1

    .line 101
    :try_start_5
    invoke-virtual {v3, v6}, Ljava/net/Socket;->setSoTimeout(I)V

    .line 102
    .line 103
    .line 104
    invoke-virtual {v4}, Lfb2;->d()Z

    .line 105
    .line 106
    .line 107
    move-result p1
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 108
    xor-int/2addr p1, v6

    .line 109
    :try_start_6
    invoke-virtual {v3, p0}, Ljava/net/Socket;->setSoTimeout(I)V

    .line 110
    .line 111
    .line 112
    return p1

    .line 113
    :catchall_1
    move-exception p1

    .line 114
    invoke-virtual {v3, p0}, Ljava/net/Socket;->setSoTimeout(I)V

    .line 115
    .line 116
    .line 117
    throw p1
    :try_end_6
    .catch Ljava/net/SocketTimeoutException; {:try_start_6 .. :try_end_6} :catch_0
    .catch Ljava/io/IOException; {:try_start_6 .. :try_end_6} :catch_1

    .line 118
    :catch_0
    move v5, v6

    .line 119
    :catch_1
    return v5

    .line 120
    :cond_3
    return v6

    .line 121
    :catchall_2
    move-exception p1

    .line 122
    monitor-exit p0

    .line 123
    throw p1

    .line 124
    :cond_4
    return v5
.end method

.method public final j(Loy1;Lob2;)Lfo0;
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget v0, p2, Lob2;->h:I

    .line 5
    .line 6
    iget-object v1, p0, Lnb2;->c:Ljava/net/Socket;

    .line 7
    .line 8
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    iget-object v2, p0, Lnb2;->g:Lfb2;

    .line 12
    .line 13
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    iget-object v3, p0, Lnb2;->h:Leb2;

    .line 17
    .line 18
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    iget-object v4, p0, Lnb2;->f:Lm41;

    .line 22
    .line 23
    if-eqz v4, :cond_0

    .line 24
    .line 25
    new-instance v0, Ln41;

    .line 26
    .line 27
    invoke-direct {v0, p1, p0, p2, v4}, Ln41;-><init>(Loy1;Lnb2;Lob2;Lm41;)V

    .line 28
    .line 29
    .line 30
    return-object v0

    .line 31
    :cond_0
    invoke-virtual {v1, v0}, Ljava/net/Socket;->setSoTimeout(I)V

    .line 32
    .line 33
    .line 34
    iget-object v1, v2, Lfb2;->W:Lsn2;

    .line 35
    .line 36
    invoke-interface {v1}, Lsn2;->timeout()Llx2;

    .line 37
    .line 38
    .line 39
    move-result-object v1

    .line 40
    int-to-long v4, v0

    .line 41
    sget-object v0, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 42
    .line 43
    invoke-virtual {v1, v4, v5, v0}, Llx2;->g(JLjava/util/concurrent/TimeUnit;)Llx2;

    .line 44
    .line 45
    .line 46
    iget-object v1, v3, Leb2;->W:Lcn2;

    .line 47
    .line 48
    invoke-interface {v1}, Lcn2;->timeout()Llx2;

    .line 49
    .line 50
    .line 51
    move-result-object v1

    .line 52
    iget p2, p2, Lob2;->i:I

    .line 53
    .line 54
    int-to-long v4, p2

    .line 55
    invoke-virtual {v1, v4, v5, v0}, Llx2;->g(JLjava/util/concurrent/TimeUnit;)Llx2;

    .line 56
    .line 57
    .line 58
    new-instance p2, Lz31;

    .line 59
    .line 60
    invoke-direct {p2, p1, p0, v2, v3}, Lz31;-><init>(Loy1;Lnb2;Lfb2;Leb2;)V

    .line 61
    .line 62
    .line 63
    return-object p2
.end method

.method public final declared-synchronized k()V
    .locals 1

    .line 1
    monitor-enter p0

    .line 2
    const/4 v0, 0x1

    .line 3
    :try_start_0
    iput-boolean v0, p0, Lnb2;->i:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 4
    .line 5
    monitor-exit p0

    .line 6
    return-void

    .line 7
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 8
    throw v0

    .line 9
    :catchall_0
    move-exception v0

    .line 10
    goto :goto_0
.end method

.method public final l(I)V
    .locals 9

    .line 1
    iget-object v0, p0, Lnb2;->c:Ljava/net/Socket;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    iget-object v1, p0, Lnb2;->g:Lfb2;

    .line 7
    .line 8
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    iget-object v2, p0, Lnb2;->h:Leb2;

    .line 12
    .line 13
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    const/4 v3, 0x0

    .line 17
    invoke-virtual {v0, v3}, Ljava/net/Socket;->setSoTimeout(I)V

    .line 18
    .line 19
    .line 20
    new-instance v4, Lc41;

    .line 21
    .line 22
    sget-object v5, Lcw2;->h:Lcw2;

    .line 23
    .line 24
    invoke-direct {v4, v5}, Lc41;-><init>(Lcw2;)V

    .line 25
    .line 26
    .line 27
    iget-object v6, p0, Lnb2;->q:Lsg2;

    .line 28
    .line 29
    iget-object v6, v6, Lsg2;->a:Ly3;

    .line 30
    .line 31
    iget-object v6, v6, Ly3;->a:Ly41;

    .line 32
    .line 33
    iget-object v6, v6, Ly41;->e:Ljava/lang/String;

    .line 34
    .line 35
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    iput-object v0, v4, Lc41;->a:Ljava/net/Socket;

    .line 39
    .line 40
    new-instance v0, Ljava/lang/StringBuilder;

    .line 41
    .line 42
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 43
    .line 44
    .line 45
    sget-object v7, Lh43;->g:Ljava/lang/String;

    .line 46
    .line 47
    invoke-virtual {v0, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    const/16 v7, 0x20

    .line 51
    .line 52
    invoke-virtual {v0, v7}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 53
    .line 54
    .line 55
    invoke-virtual {v0, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object v0

    .line 62
    iput-object v0, v4, Lc41;->b:Ljava/lang/String;

    .line 63
    .line 64
    iput-object v1, v4, Lc41;->c:Lfb2;

    .line 65
    .line 66
    iput-object v2, v4, Lc41;->d:Leb2;

    .line 67
    .line 68
    iput-object p0, v4, Lc41;->e:Le41;

    .line 69
    .line 70
    iput p1, v4, Lc41;->f:I

    .line 71
    .line 72
    new-instance p1, Lm41;

    .line 73
    .line 74
    invoke-direct {p1, v4}, Lm41;-><init>(Lc41;)V

    .line 75
    .line 76
    .line 77
    iput-object p1, p0, Lnb2;->f:Lm41;

    .line 78
    .line 79
    sget-object v0, Lm41;->w0:Lyk2;

    .line 80
    .line 81
    iget v1, v0, Lyk2;->a:I

    .line 82
    .line 83
    and-int/lit8 v1, v1, 0x10

    .line 84
    .line 85
    const/4 v2, 0x4

    .line 86
    if-eqz v1, :cond_0

    .line 87
    .line 88
    iget-object v0, v0, Lyk2;->b:[I

    .line 89
    .line 90
    aget v0, v0, v2

    .line 91
    .line 92
    goto :goto_0

    .line 93
    :cond_0
    const v0, 0x7fffffff

    .line 94
    .line 95
    .line 96
    :goto_0
    iput v0, p0, Lnb2;->n:I

    .line 97
    .line 98
    iget-object p0, p1, Lm41;->t0:Lu41;

    .line 99
    .line 100
    const-string v0, ">> CONNECTION "

    .line 101
    .line 102
    monitor-enter p0

    .line 103
    :try_start_0
    iget-boolean v1, p0, Lu41;->Y:Z

    .line 104
    .line 105
    if-nez v1, :cond_a

    .line 106
    .line 107
    sget-object v1, Lu41;->b0:Ljava/util/logging/Logger;

    .line 108
    .line 109
    sget-object v4, Ljava/util/logging/Level;->FINE:Ljava/util/logging/Level;

    .line 110
    .line 111
    invoke-virtual {v1, v4}, Ljava/util/logging/Logger;->isLoggable(Ljava/util/logging/Level;)Z

    .line 112
    .line 113
    .line 114
    move-result v4

    .line 115
    if-eqz v4, :cond_1

    .line 116
    .line 117
    new-instance v4, Ljava/lang/StringBuilder;

    .line 118
    .line 119
    invoke-direct {v4, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 120
    .line 121
    .line 122
    sget-object v0, La41;->a:Lfm;

    .line 123
    .line 124
    invoke-virtual {v0}, Lfm;->d()Ljava/lang/String;

    .line 125
    .line 126
    .line 127
    move-result-object v0

    .line 128
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 129
    .line 130
    .line 131
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 132
    .line 133
    .line 134
    move-result-object v0

    .line 135
    new-array v4, v3, [Ljava/lang/Object;

    .line 136
    .line 137
    invoke-static {v0, v4}, Lh43;->h(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 138
    .line 139
    .line 140
    move-result-object v0

    .line 141
    invoke-virtual {v1, v0}, Ljava/util/logging/Logger;->fine(Ljava/lang/String;)V

    .line 142
    .line 143
    .line 144
    :cond_1
    iget-object v0, p0, Lu41;->a0:Leb2;

    .line 145
    .line 146
    sget-object v1, La41;->a:Lfm;

    .line 147
    .line 148
    invoke-virtual {v0, v1}, Leb2;->O(Lfm;)Lsl;

    .line 149
    .line 150
    .line 151
    iget-object v0, p0, Lu41;->a0:Leb2;

    .line 152
    .line 153
    invoke-virtual {v0}, Leb2;->flush()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 154
    .line 155
    .line 156
    monitor-exit p0

    .line 157
    iget-object v0, p1, Lm41;->t0:Lu41;

    .line 158
    .line 159
    iget-object p0, p1, Lm41;->m0:Lyk2;

    .line 160
    .line 161
    monitor-enter v0

    .line 162
    :try_start_1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 163
    .line 164
    .line 165
    iget-boolean v1, v0, Lu41;->Y:Z

    .line 166
    .line 167
    if-nez v1, :cond_9

    .line 168
    .line 169
    iget v1, p0, Lyk2;->a:I

    .line 170
    .line 171
    invoke-static {v1}, Ljava/lang/Integer;->bitCount(I)I

    .line 172
    .line 173
    .line 174
    move-result v1

    .line 175
    mul-int/lit8 v1, v1, 0x6

    .line 176
    .line 177
    invoke-virtual {v0, v3, v1, v2, v3}, Lu41;->h(IIII)V

    .line 178
    .line 179
    .line 180
    move v1, v3

    .line 181
    :goto_1
    const/4 v4, 0x3

    .line 182
    const/16 v6, 0xa

    .line 183
    .line 184
    if-ge v1, v6, :cond_7

    .line 185
    .line 186
    const/4 v6, 0x1

    .line 187
    shl-int v7, v6, v1

    .line 188
    .line 189
    iget v8, p0, Lyk2;->a:I

    .line 190
    .line 191
    and-int/2addr v8, v7

    .line 192
    if-nez v8, :cond_2

    .line 193
    .line 194
    move v6, v3

    .line 195
    :cond_2
    if-eqz v6, :cond_5

    .line 196
    .line 197
    if-eq v1, v2, :cond_4

    .line 198
    .line 199
    const/4 v4, 0x7

    .line 200
    if-eq v1, v4, :cond_3

    .line 201
    .line 202
    move v4, v1

    .line 203
    goto :goto_2

    .line 204
    :cond_3
    move v4, v2

    .line 205
    :cond_4
    :goto_2
    iget-object v6, v0, Lu41;->a0:Leb2;

    .line 206
    .line 207
    iget-boolean v7, v6, Leb2;->Y:Z

    .line 208
    .line 209
    if-nez v7, :cond_6

    .line 210
    .line 211
    iget-object v7, v6, Leb2;->X:Luk;

    .line 212
    .line 213
    invoke-virtual {v7, v4}, Luk;->m0(I)V

    .line 214
    .line 215
    .line 216
    invoke-virtual {v6}, Leb2;->d()Lsl;

    .line 217
    .line 218
    .line 219
    iget-object v4, v0, Lu41;->a0:Leb2;

    .line 220
    .line 221
    iget-object v6, p0, Lyk2;->b:[I

    .line 222
    .line 223
    aget v6, v6, v1

    .line 224
    .line 225
    invoke-virtual {v4, v6}, Leb2;->e(I)Lsl;

    .line 226
    .line 227
    .line 228
    :cond_5
    add-int/lit8 v1, v1, 0x1

    .line 229
    .line 230
    goto :goto_1

    .line 231
    :cond_6
    const-string p0, "closed"

    .line 232
    .line 233
    new-instance p1, Ljava/lang/IllegalStateException;

    .line 234
    .line 235
    invoke-direct {p1, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 236
    .line 237
    .line 238
    throw p1

    .line 239
    :cond_7
    iget-object p0, v0, Lu41;->a0:Leb2;

    .line 240
    .line 241
    invoke-virtual {p0}, Leb2;->flush()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 242
    .line 243
    .line 244
    monitor-exit v0

    .line 245
    iget-object p0, p1, Lm41;->m0:Lyk2;

    .line 246
    .line 247
    invoke-virtual {p0}, Lyk2;->a()I

    .line 248
    .line 249
    .line 250
    move-result p0

    .line 251
    const v0, 0xffff

    .line 252
    .line 253
    .line 254
    if-eq p0, v0, :cond_8

    .line 255
    .line 256
    iget-object v1, p1, Lm41;->t0:Lu41;

    .line 257
    .line 258
    sub-int/2addr p0, v0

    .line 259
    int-to-long v6, p0

    .line 260
    invoke-virtual {v1, v3, v6, v7}, Lu41;->v(IJ)V

    .line 261
    .line 262
    .line 263
    :cond_8
    invoke-virtual {v5}, Lcw2;->d()Lbw2;

    .line 264
    .line 265
    .line 266
    move-result-object p0

    .line 267
    iget-object v0, p1, Lm41;->Y:Ljava/lang/String;

    .line 268
    .line 269
    iget-object p1, p1, Lm41;->u0:Lh41;

    .line 270
    .line 271
    new-instance v1, Lwf0;

    .line 272
    .line 273
    invoke-direct {v1, p1, v0, v4}, Lwf0;-><init>(Ljava/lang/Object;Ljava/lang/String;B)V

    .line 274
    .line 275
    .line 276
    const-wide/16 v2, 0x0

    .line 277
    .line 278
    invoke-virtual {p0, v1, v2, v3}, Lbw2;->c(Llv2;J)V

    .line 279
    .line 280
    .line 281
    return-void

    .line 282
    :cond_9
    :try_start_2
    new-instance p0, Ljava/io/IOException;

    .line 283
    .line 284
    const-string p1, "closed"

    .line 285
    .line 286
    invoke-direct {p0, p1}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 287
    .line 288
    .line 289
    throw p0

    .line 290
    :goto_3
    monitor-exit v0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 291
    throw p0

    .line 292
    :catchall_0
    move-exception p0

    .line 293
    goto :goto_3

    .line 294
    :cond_a
    :try_start_3
    new-instance p1, Ljava/io/IOException;

    .line 295
    .line 296
    const-string v0, "closed"

    .line 297
    .line 298
    invoke-direct {p1, v0}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 299
    .line 300
    .line 301
    throw p1

    .line 302
    :goto_4
    monitor-exit p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 303
    throw p1

    .line 304
    :catchall_1
    move-exception p1

    .line 305
    goto :goto_4
.end method

.method public final toString()Ljava/lang/String;
    .locals 3

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "Connection{"

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    iget-object v1, p0, Lnb2;->q:Lsg2;

    .line 9
    .line 10
    iget-object v2, v1, Lsg2;->a:Ly3;

    .line 11
    .line 12
    iget-object v2, v2, Ly3;->a:Ly41;

    .line 13
    .line 14
    iget-object v2, v2, Ly41;->e:Ljava/lang/String;

    .line 15
    .line 16
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    const/16 v2, 0x3a

    .line 20
    .line 21
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    iget-object v2, v1, Lsg2;->a:Ly3;

    .line 25
    .line 26
    iget-object v2, v2, Ly3;->a:Ly41;

    .line 27
    .line 28
    iget v2, v2, Ly41;->f:I

    .line 29
    .line 30
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    const-string v2, ", proxy="

    .line 34
    .line 35
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    iget-object v2, v1, Lsg2;->b:Ljava/net/Proxy;

    .line 39
    .line 40
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string v2, " hostAddress="

    .line 44
    .line 45
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    iget-object v1, v1, Lsg2;->c:Ljava/net/InetSocketAddress;

    .line 49
    .line 50
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    const-string v1, " cipherSuite="

    .line 54
    .line 55
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    iget-object v1, p0, Lnb2;->d:Lb31;

    .line 59
    .line 60
    if-eqz v1, :cond_0

    .line 61
    .line 62
    iget-object v1, v1, Lb31;->c:Lz00;

    .line 63
    .line 64
    goto :goto_0

    .line 65
    :cond_0
    const-string v1, "none"

    .line 66
    .line 67
    :goto_0
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 68
    .line 69
    .line 70
    const-string v1, " protocol="

    .line 71
    .line 72
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 73
    .line 74
    .line 75
    iget-object p0, p0, Lnb2;->e:Lc72;

    .line 76
    .line 77
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 78
    .line 79
    .line 80
    const/16 p0, 0x7d

    .line 81
    .line 82
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 83
    .line 84
    .line 85
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 86
    .line 87
    .line 88
    move-result-object p0

    .line 89
    return-object p0
.end method
