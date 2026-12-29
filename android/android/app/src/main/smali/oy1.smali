.class public final Loy1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Cloneable;
.implements Lum;


# static fields
.field public static final A0:Ljava/util/List;

.field public static final B0:Ljava/util/List;


# instance fields
.field public final W:Lfg0;

.field public final X:Lh50;

.field public final Y:Ljava/util/List;

.field public final Z:Ljava/util/List;

.field public final a0:Lsr2;

.field public final b0:Z

.field public final c0:Lhw1;

.field public final d0:Z

.field public final e0:Z

.field public final f0:Lz60;

.field public final g0:Lnm;

.field public final h0:Lew1;

.field public final i0:Ljava/net/Proxy;

.field public final j0:Ljava/net/ProxySelector;

.field public final k0:Lhw1;

.field public final l0:Ljavax/net/SocketFactory;

.field public final m0:Ljavax/net/ssl/SSLSocketFactory;

.field public final n0:Ljavax/net/ssl/X509TrustManager;

.field public final o0:Ljava/util/List;

.field public final p0:Ljava/util/List;

.field public final q0:Ljavax/net/ssl/HostnameVerifier;

.field public final r0:Lqz;

.field public final s0:Lzx3;

.field public final t0:I

.field public final u0:I

.field public final v0:I

.field public final w0:I

.field public final x0:I

.field public final y0:S

.field public final z0:La93;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    sget-object v0, Lc72;->a0:Lc72;

    .line 2
    .line 3
    sget-object v1, Lc72;->Y:Lc72;

    .line 4
    .line 5
    filled-new-array {v0, v1}, [Lc72;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-static {v0}, Lh43;->k([Ljava/lang/Object;)Ljava/util/List;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    sput-object v0, Loy1;->A0:Ljava/util/List;

    .line 14
    .line 15
    sget-object v0, Ll50;->e:Ll50;

    .line 16
    .line 17
    sget-object v1, Ll50;->f:Ll50;

    .line 18
    .line 19
    filled-new-array {v0, v1}, [Ll50;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    invoke-static {v0}, Lh43;->k([Ljava/lang/Object;)Ljava/util/List;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    sput-object v0, Loy1;->B0:Ljava/util/List;

    .line 28
    .line 29
    return-void
.end method

.method public constructor <init>(Lny1;)V
    .locals 7

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p1, Lny1;->a:Lfg0;

    .line 5
    .line 6
    iput-object v0, p0, Loy1;->W:Lfg0;

    .line 7
    .line 8
    iget-object v0, p1, Lny1;->b:Lh50;

    .line 9
    .line 10
    iput-object v0, p0, Loy1;->X:Lh50;

    .line 11
    .line 12
    iget-object v0, p1, Lny1;->c:Ljava/util/ArrayList;

    .line 13
    .line 14
    invoke-static {v0}, Lh43;->w(Ljava/util/List;)Ljava/util/List;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    iput-object v0, p0, Loy1;->Y:Ljava/util/List;

    .line 19
    .line 20
    iget-object v0, p1, Lny1;->d:Ljava/util/ArrayList;

    .line 21
    .line 22
    invoke-static {v0}, Lh43;->w(Ljava/util/List;)Ljava/util/List;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    iput-object v0, p0, Loy1;->Z:Ljava/util/List;

    .line 27
    .line 28
    iget-object v0, p1, Lny1;->e:Lsr2;

    .line 29
    .line 30
    iput-object v0, p0, Loy1;->a0:Lsr2;

    .line 31
    .line 32
    iget-boolean v0, p1, Lny1;->f:Z

    .line 33
    .line 34
    iput-boolean v0, p0, Loy1;->b0:Z

    .line 35
    .line 36
    iget-object v0, p1, Lny1;->g:Lhw1;

    .line 37
    .line 38
    iput-object v0, p0, Loy1;->c0:Lhw1;

    .line 39
    .line 40
    iget-boolean v0, p1, Lny1;->h:Z

    .line 41
    .line 42
    iput-boolean v0, p0, Loy1;->d0:Z

    .line 43
    .line 44
    iget-boolean v0, p1, Lny1;->i:Z

    .line 45
    .line 46
    iput-boolean v0, p0, Loy1;->e0:Z

    .line 47
    .line 48
    iget-object v0, p1, Lny1;->j:Lz60;

    .line 49
    .line 50
    iput-object v0, p0, Loy1;->f0:Lz60;

    .line 51
    .line 52
    iget-object v0, p1, Lny1;->k:Lnm;

    .line 53
    .line 54
    iput-object v0, p0, Loy1;->g0:Lnm;

    .line 55
    .line 56
    iget-object v0, p1, Lny1;->l:Lew1;

    .line 57
    .line 58
    iput-object v0, p0, Loy1;->h0:Lew1;

    .line 59
    .line 60
    iget-object v0, p1, Lny1;->m:Ljava/net/Proxy;

    .line 61
    .line 62
    iput-object v0, p0, Loy1;->i0:Ljava/net/Proxy;

    .line 63
    .line 64
    if-eqz v0, :cond_0

    .line 65
    .line 66
    sget-object v0, Lxw1;->a:Lxw1;

    .line 67
    .line 68
    goto :goto_0

    .line 69
    :cond_0
    iget-object v0, p1, Lny1;->n:Ljava/net/ProxySelector;

    .line 70
    .line 71
    if-nez v0, :cond_1

    .line 72
    .line 73
    invoke-static {}, Ljava/net/ProxySelector;->getDefault()Ljava/net/ProxySelector;

    .line 74
    .line 75
    .line 76
    move-result-object v0

    .line 77
    :cond_1
    if-nez v0, :cond_2

    .line 78
    .line 79
    sget-object v0, Lxw1;->a:Lxw1;

    .line 80
    .line 81
    :cond_2
    :goto_0
    iput-object v0, p0, Loy1;->j0:Ljava/net/ProxySelector;

    .line 82
    .line 83
    iget-object v0, p1, Lny1;->o:Lhw1;

    .line 84
    .line 85
    iput-object v0, p0, Loy1;->k0:Lhw1;

    .line 86
    .line 87
    iget-object v0, p1, Lny1;->p:Ljavax/net/SocketFactory;

    .line 88
    .line 89
    iput-object v0, p0, Loy1;->l0:Ljavax/net/SocketFactory;

    .line 90
    .line 91
    iget-object v0, p1, Lny1;->s:Ljava/util/List;

    .line 92
    .line 93
    iput-object v0, p0, Loy1;->o0:Ljava/util/List;

    .line 94
    .line 95
    iget-object v1, p1, Lny1;->t:Ljava/util/List;

    .line 96
    .line 97
    iput-object v1, p0, Loy1;->p0:Ljava/util/List;

    .line 98
    .line 99
    iget-object v1, p1, Lny1;->u:Ljavax/net/ssl/HostnameVerifier;

    .line 100
    .line 101
    iput-object v1, p0, Loy1;->q0:Ljavax/net/ssl/HostnameVerifier;

    .line 102
    .line 103
    iget v1, p1, Lny1;->x:I

    .line 104
    .line 105
    iput v1, p0, Loy1;->t0:I

    .line 106
    .line 107
    iget v1, p1, Lny1;->y:I

    .line 108
    .line 109
    iput v1, p0, Loy1;->u0:I

    .line 110
    .line 111
    iget v1, p1, Lny1;->z:I

    .line 112
    .line 113
    iput v1, p0, Loy1;->v0:I

    .line 114
    .line 115
    iget v1, p1, Lny1;->A:I

    .line 116
    .line 117
    iput v1, p0, Loy1;->w0:I

    .line 118
    .line 119
    iget v1, p1, Lny1;->B:I

    .line 120
    .line 121
    iput v1, p0, Loy1;->x0:I

    .line 122
    .line 123
    iget-short v1, p1, Lny1;->C:S

    .line 124
    .line 125
    int-to-long v1, v1

    .line 126
    long-to-int v1, v1

    .line 127
    iput-short v1, p0, Loy1;->y0:S

    .line 128
    .line 129
    iget-object v1, p1, Lny1;->D:La93;

    .line 130
    .line 131
    if-nez v1, :cond_3

    .line 132
    .line 133
    new-instance v1, La93;

    .line 134
    .line 135
    const/16 v2, 0x19

    .line 136
    .line 137
    invoke-direct {v1, v2}, La93;-><init>(B)V

    .line 138
    .line 139
    .line 140
    :cond_3
    iput-object v1, p0, Loy1;->z0:La93;

    .line 141
    .line 142
    const/4 v1, 0x0

    .line 143
    if-eqz v0, :cond_4

    .line 144
    .line 145
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 146
    .line 147
    .line 148
    move-result v2

    .line 149
    if-nez v2, :cond_9

    .line 150
    .line 151
    :cond_4
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 152
    .line 153
    .line 154
    move-result-object v0

    .line 155
    :cond_5
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 156
    .line 157
    .line 158
    move-result v2

    .line 159
    if-eqz v2, :cond_9

    .line 160
    .line 161
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 162
    .line 163
    .line 164
    move-result-object v2

    .line 165
    check-cast v2, Ll50;

    .line 166
    .line 167
    iget-boolean v2, v2, Ll50;->a:Z

    .line 168
    .line 169
    if-eqz v2, :cond_5

    .line 170
    .line 171
    iget-object v0, p1, Lny1;->q:Ljavax/net/ssl/SSLSocketFactory;

    .line 172
    .line 173
    if-eqz v0, :cond_7

    .line 174
    .line 175
    iput-object v0, p0, Loy1;->m0:Ljavax/net/ssl/SSLSocketFactory;

    .line 176
    .line 177
    iget-object v0, p1, Lny1;->w:Lzx3;

    .line 178
    .line 179
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 180
    .line 181
    .line 182
    iput-object v0, p0, Loy1;->s0:Lzx3;

    .line 183
    .line 184
    iget-object v2, p1, Lny1;->r:Ljavax/net/ssl/X509TrustManager;

    .line 185
    .line 186
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 187
    .line 188
    .line 189
    iput-object v2, p0, Loy1;->n0:Ljavax/net/ssl/X509TrustManager;

    .line 190
    .line 191
    iget-object p1, p1, Lny1;->v:Lqz;

    .line 192
    .line 193
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 194
    .line 195
    .line 196
    iget-object v2, p1, Lqz;->b:Lzx3;

    .line 197
    .line 198
    invoke-static {v2, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 199
    .line 200
    .line 201
    move-result v2

    .line 202
    if-nez v2, :cond_6

    .line 203
    .line 204
    new-instance v2, Lqz;

    .line 205
    .line 206
    iget-object p1, p1, Lqz;->a:Ljava/util/Set;

    .line 207
    .line 208
    invoke-direct {v2, p1, v0}, Lqz;-><init>(Ljava/util/Set;Lzx3;)V

    .line 209
    .line 210
    .line 211
    move-object p1, v2

    .line 212
    :cond_6
    iput-object p1, p0, Loy1;->r0:Lqz;

    .line 213
    .line 214
    goto :goto_1

    .line 215
    :cond_7
    sget-object v0, Lx22;->a:Lx22;

    .line 216
    .line 217
    sget-object v0, Lx22;->a:Lx22;

    .line 218
    .line 219
    invoke-virtual {v0}, Lx22;->m()Ljavax/net/ssl/X509TrustManager;

    .line 220
    .line 221
    .line 222
    move-result-object v0

    .line 223
    iput-object v0, p0, Loy1;->n0:Ljavax/net/ssl/X509TrustManager;

    .line 224
    .line 225
    sget-object v2, Lx22;->a:Lx22;

    .line 226
    .line 227
    invoke-virtual {v2, v0}, Lx22;->l(Ljavax/net/ssl/X509TrustManager;)Ljavax/net/ssl/SSLSocketFactory;

    .line 228
    .line 229
    .line 230
    move-result-object v2

    .line 231
    iput-object v2, p0, Loy1;->m0:Ljavax/net/ssl/SSLSocketFactory;

    .line 232
    .line 233
    sget-object v2, Lx22;->a:Lx22;

    .line 234
    .line 235
    invoke-virtual {v2, v0}, Lx22;->b(Ljavax/net/ssl/X509TrustManager;)Lzx3;

    .line 236
    .line 237
    .line 238
    move-result-object v0

    .line 239
    iput-object v0, p0, Loy1;->s0:Lzx3;

    .line 240
    .line 241
    iget-object p1, p1, Lny1;->v:Lqz;

    .line 242
    .line 243
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 244
    .line 245
    .line 246
    iget-object v2, p1, Lqz;->b:Lzx3;

    .line 247
    .line 248
    invoke-static {v2, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 249
    .line 250
    .line 251
    move-result v2

    .line 252
    if-nez v2, :cond_8

    .line 253
    .line 254
    new-instance v2, Lqz;

    .line 255
    .line 256
    iget-object p1, p1, Lqz;->a:Ljava/util/Set;

    .line 257
    .line 258
    invoke-direct {v2, p1, v0}, Lqz;-><init>(Ljava/util/Set;Lzx3;)V

    .line 259
    .line 260
    .line 261
    move-object p1, v2

    .line 262
    :cond_8
    iput-object p1, p0, Loy1;->r0:Lqz;

    .line 263
    .line 264
    goto :goto_1

    .line 265
    :cond_9
    iput-object v1, p0, Loy1;->m0:Ljavax/net/ssl/SSLSocketFactory;

    .line 266
    .line 267
    iput-object v1, p0, Loy1;->s0:Lzx3;

    .line 268
    .line 269
    iput-object v1, p0, Loy1;->n0:Ljavax/net/ssl/X509TrustManager;

    .line 270
    .line 271
    sget-object p1, Lqz;->c:Lqz;

    .line 272
    .line 273
    iput-object p1, p0, Loy1;->r0:Lqz;

    .line 274
    .line 275
    move-object v0, v1

    .line 276
    :goto_1
    iget-object p1, p0, Loy1;->n0:Ljavax/net/ssl/X509TrustManager;

    .line 277
    .line 278
    iget-object v2, p0, Loy1;->m0:Ljavax/net/ssl/SSLSocketFactory;

    .line 279
    .line 280
    iget-object v3, p0, Loy1;->Z:Ljava/util/List;

    .line 281
    .line 282
    iget-object v4, p0, Loy1;->Y:Ljava/util/List;

    .line 283
    .line 284
    const-string v5, "null cannot be cast to non-null type kotlin.collections.List<okhttp3.Interceptor?>"

    .line 285
    .line 286
    if-eqz v4, :cond_17

    .line 287
    .line 288
    invoke-interface {v4, v1}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 289
    .line 290
    .line 291
    move-result v6

    .line 292
    if-nez v6, :cond_16

    .line 293
    .line 294
    if-eqz v3, :cond_15

    .line 295
    .line 296
    invoke-interface {v3, v1}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 297
    .line 298
    .line 299
    move-result v4

    .line 300
    if-nez v4, :cond_14

    .line 301
    .line 302
    iget-object v3, p0, Loy1;->o0:Ljava/util/List;

    .line 303
    .line 304
    if-eqz v3, :cond_a

    .line 305
    .line 306
    invoke-interface {v3}, Ljava/util/Collection;->isEmpty()Z

    .line 307
    .line 308
    .line 309
    move-result v4

    .line 310
    if-nez v4, :cond_e

    .line 311
    .line 312
    :cond_a
    invoke-interface {v3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 313
    .line 314
    .line 315
    move-result-object v3

    .line 316
    :cond_b
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 317
    .line 318
    .line 319
    move-result v4

    .line 320
    if-eqz v4, :cond_e

    .line 321
    .line 322
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 323
    .line 324
    .line 325
    move-result-object v4

    .line 326
    check-cast v4, Ll50;

    .line 327
    .line 328
    iget-boolean v4, v4, Ll50;->a:Z

    .line 329
    .line 330
    if-eqz v4, :cond_b

    .line 331
    .line 332
    if-eqz v2, :cond_d

    .line 333
    .line 334
    if-eqz v0, :cond_c

    .line 335
    .line 336
    if-nez p1, :cond_f

    .line 337
    .line 338
    const-string p0, "x509TrustManager == null"

    .line 339
    .line 340
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 341
    .line 342
    .line 343
    throw v1

    .line 344
    :cond_c
    const-string p0, "certificateChainCleaner == null"

    .line 345
    .line 346
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 347
    .line 348
    .line 349
    throw v1

    .line 350
    :cond_d
    const-string p0, "sslSocketFactory == null"

    .line 351
    .line 352
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 353
    .line 354
    .line 355
    throw v1

    .line 356
    :cond_e
    const-string v3, "Check failed."

    .line 357
    .line 358
    if-nez v2, :cond_13

    .line 359
    .line 360
    if-nez v0, :cond_12

    .line 361
    .line 362
    if-nez p1, :cond_11

    .line 363
    .line 364
    iget-object p0, p0, Loy1;->r0:Lqz;

    .line 365
    .line 366
    sget-object p1, Lqz;->c:Lqz;

    .line 367
    .line 368
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 369
    .line 370
    .line 371
    move-result p0

    .line 372
    if-eqz p0, :cond_10

    .line 373
    .line 374
    :cond_f
    return-void

    .line 375
    :cond_10
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 376
    .line 377
    .line 378
    throw v1

    .line 379
    :cond_11
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 380
    .line 381
    .line 382
    throw v1

    .line 383
    :cond_12
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 384
    .line 385
    .line 386
    throw v1

    .line 387
    :cond_13
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 388
    .line 389
    .line 390
    throw v1

    .line 391
    :cond_14
    const-string p0, "Null network interceptor: "

    .line 392
    .line 393
    invoke-static {v3, p0}, Lw41;->c(Ljava/lang/Object;Ljava/lang/String;)V

    .line 394
    .line 395
    .line 396
    throw v1

    .line 397
    :cond_15
    invoke-static {v5}, Lkk;->n(Ljava/lang/String;)V

    .line 398
    .line 399
    .line 400
    throw v1

    .line 401
    :cond_16
    const-string p0, "Null interceptor: "

    .line 402
    .line 403
    invoke-static {v4, p0}, Lw41;->c(Ljava/lang/Object;Ljava/lang/String;)V

    .line 404
    .line 405
    .line 406
    throw v1

    .line 407
    :cond_17
    invoke-static {v5}, Lkk;->n(Ljava/lang/String;)V

    .line 408
    .line 409
    .line 410
    throw v1
.end method


# virtual methods
.method public final a()Lny1;
    .locals 3

    .line 1
    new-instance v0, Lny1;

    .line 2
    .line 3
    invoke-direct {v0}, Lny1;-><init>()V

    .line 4
    .line 5
    .line 6
    iget-object v1, p0, Loy1;->W:Lfg0;

    .line 7
    .line 8
    iput-object v1, v0, Lny1;->a:Lfg0;

    .line 9
    .line 10
    iget-object v1, p0, Loy1;->X:Lh50;

    .line 11
    .line 12
    iput-object v1, v0, Lny1;->b:Lh50;

    .line 13
    .line 14
    iget-object v1, v0, Lny1;->c:Ljava/util/ArrayList;

    .line 15
    .line 16
    iget-object v2, p0, Loy1;->Y:Ljava/util/List;

    .line 17
    .line 18
    invoke-static {v2, v1}, Lv20;->o(Ljava/lang/Iterable;Ljava/util/AbstractCollection;)V

    .line 19
    .line 20
    .line 21
    iget-object v1, v0, Lny1;->d:Ljava/util/ArrayList;

    .line 22
    .line 23
    iget-object v2, p0, Loy1;->Z:Ljava/util/List;

    .line 24
    .line 25
    invoke-static {v2, v1}, Lv20;->o(Ljava/lang/Iterable;Ljava/util/AbstractCollection;)V

    .line 26
    .line 27
    .line 28
    iget-object v1, p0, Loy1;->a0:Lsr2;

    .line 29
    .line 30
    iput-object v1, v0, Lny1;->e:Lsr2;

    .line 31
    .line 32
    iget-boolean v1, p0, Loy1;->b0:Z

    .line 33
    .line 34
    iput-boolean v1, v0, Lny1;->f:Z

    .line 35
    .line 36
    iget-object v1, p0, Loy1;->c0:Lhw1;

    .line 37
    .line 38
    iput-object v1, v0, Lny1;->g:Lhw1;

    .line 39
    .line 40
    iget-boolean v1, p0, Loy1;->d0:Z

    .line 41
    .line 42
    iput-boolean v1, v0, Lny1;->h:Z

    .line 43
    .line 44
    iget-boolean v1, p0, Loy1;->e0:Z

    .line 45
    .line 46
    iput-boolean v1, v0, Lny1;->i:Z

    .line 47
    .line 48
    iget-object v1, p0, Loy1;->f0:Lz60;

    .line 49
    .line 50
    iput-object v1, v0, Lny1;->j:Lz60;

    .line 51
    .line 52
    iget-object v1, p0, Loy1;->g0:Lnm;

    .line 53
    .line 54
    iput-object v1, v0, Lny1;->k:Lnm;

    .line 55
    .line 56
    iget-object v1, p0, Loy1;->h0:Lew1;

    .line 57
    .line 58
    iput-object v1, v0, Lny1;->l:Lew1;

    .line 59
    .line 60
    iget-object v1, p0, Loy1;->i0:Ljava/net/Proxy;

    .line 61
    .line 62
    iput-object v1, v0, Lny1;->m:Ljava/net/Proxy;

    .line 63
    .line 64
    iget-object v1, p0, Loy1;->j0:Ljava/net/ProxySelector;

    .line 65
    .line 66
    iput-object v1, v0, Lny1;->n:Ljava/net/ProxySelector;

    .line 67
    .line 68
    iget-object v1, p0, Loy1;->k0:Lhw1;

    .line 69
    .line 70
    iput-object v1, v0, Lny1;->o:Lhw1;

    .line 71
    .line 72
    iget-object v1, p0, Loy1;->l0:Ljavax/net/SocketFactory;

    .line 73
    .line 74
    iput-object v1, v0, Lny1;->p:Ljavax/net/SocketFactory;

    .line 75
    .line 76
    iget-object v1, p0, Loy1;->m0:Ljavax/net/ssl/SSLSocketFactory;

    .line 77
    .line 78
    iput-object v1, v0, Lny1;->q:Ljavax/net/ssl/SSLSocketFactory;

    .line 79
    .line 80
    iget-object v1, p0, Loy1;->n0:Ljavax/net/ssl/X509TrustManager;

    .line 81
    .line 82
    iput-object v1, v0, Lny1;->r:Ljavax/net/ssl/X509TrustManager;

    .line 83
    .line 84
    iget-object v1, p0, Loy1;->o0:Ljava/util/List;

    .line 85
    .line 86
    iput-object v1, v0, Lny1;->s:Ljava/util/List;

    .line 87
    .line 88
    iget-object v1, p0, Loy1;->p0:Ljava/util/List;

    .line 89
    .line 90
    iput-object v1, v0, Lny1;->t:Ljava/util/List;

    .line 91
    .line 92
    iget-object v1, p0, Loy1;->q0:Ljavax/net/ssl/HostnameVerifier;

    .line 93
    .line 94
    iput-object v1, v0, Lny1;->u:Ljavax/net/ssl/HostnameVerifier;

    .line 95
    .line 96
    iget-object v1, p0, Loy1;->r0:Lqz;

    .line 97
    .line 98
    iput-object v1, v0, Lny1;->v:Lqz;

    .line 99
    .line 100
    iget-object v1, p0, Loy1;->s0:Lzx3;

    .line 101
    .line 102
    iput-object v1, v0, Lny1;->w:Lzx3;

    .line 103
    .line 104
    iget v1, p0, Loy1;->t0:I

    .line 105
    .line 106
    iput v1, v0, Lny1;->x:I

    .line 107
    .line 108
    iget v1, p0, Loy1;->u0:I

    .line 109
    .line 110
    iput v1, v0, Lny1;->y:I

    .line 111
    .line 112
    iget v1, p0, Loy1;->v0:I

    .line 113
    .line 114
    iput v1, v0, Lny1;->z:I

    .line 115
    .line 116
    iget v1, p0, Loy1;->w0:I

    .line 117
    .line 118
    iput v1, v0, Lny1;->A:I

    .line 119
    .line 120
    iget v1, p0, Loy1;->x0:I

    .line 121
    .line 122
    iput v1, v0, Lny1;->B:I

    .line 123
    .line 124
    iget-short v1, p0, Loy1;->y0:S

    .line 125
    .line 126
    int-to-long v1, v1

    .line 127
    long-to-int v1, v1

    .line 128
    iput-short v1, v0, Lny1;->C:S

    .line 129
    .line 130
    iget-object p0, p0, Loy1;->z0:La93;

    .line 131
    .line 132
    iput-object p0, v0, Lny1;->D:La93;

    .line 133
    .line 134
    return-object v0
.end method

.method public final b(Lgd2;Lf93;)Ltb2;
    .locals 9

    .line 1
    new-instance v0, Ltb2;

    .line 2
    .line 3
    sget-object v1, Lcw2;->h:Lcw2;

    .line 4
    .line 5
    new-instance v4, Ljava/util/Random;

    .line 6
    .line 7
    invoke-direct {v4}, Ljava/util/Random;-><init>()V

    .line 8
    .line 9
    .line 10
    iget v2, p0, Loy1;->x0:I

    .line 11
    .line 12
    int-to-long v5, v2

    .line 13
    iget-short v2, p0, Loy1;->y0:S

    .line 14
    .line 15
    int-to-long v7, v2

    .line 16
    move-object v2, p1

    .line 17
    move-object v3, p2

    .line 18
    invoke-direct/range {v0 .. v8}, Ltb2;-><init>(Lcw2;Lgd2;Lf93;Ljava/util/Random;JJ)V

    .line 19
    .line 20
    .line 21
    iget-object p1, v2, Lgd2;->d:Lh31;

    .line 22
    .line 23
    const-string p2, "Sec-WebSocket-Extensions"

    .line 24
    .line 25
    invoke-virtual {p1, p2}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    const/4 v1, 0x0

    .line 30
    if-eqz p1, :cond_0

    .line 31
    .line 32
    new-instance p0, Ljava/net/ProtocolException;

    .line 33
    .line 34
    const-string p1, "Request header not permitted: \'Sec-WebSocket-Extensions\'"

    .line 35
    .line 36
    invoke-direct {p0, p1}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    invoke-virtual {v0, p0, v1}, Ltb2;->c(Ljava/lang/Exception;Lqe2;)V

    .line 40
    .line 41
    .line 42
    return-object v0

    .line 43
    :cond_0
    invoke-virtual {p0}, Loy1;->a()Lny1;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    sget-object p1, Lwn0;->NONE:Lwn0;

    .line 48
    .line 49
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 50
    .line 51
    .line 52
    sget-object v3, Lh43;->a:[B

    .line 53
    .line 54
    new-instance v3, Lsr2;

    .line 55
    .line 56
    const/4 v4, 0x4

    .line 57
    invoke-direct {v3, p1, v4}, Lsr2;-><init>(Ljava/lang/Object;B)V

    .line 58
    .line 59
    .line 60
    iput-object v3, p0, Lny1;->e:Lsr2;

    .line 61
    .line 62
    sget-object p1, Ltb2;->w:Ljava/util/List;

    .line 63
    .line 64
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 65
    .line 66
    .line 67
    new-instance v3, Ljava/util/ArrayList;

    .line 68
    .line 69
    invoke-direct {v3, p1}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 70
    .line 71
    .line 72
    sget-object p1, Lc72;->b0:Lc72;

    .line 73
    .line 74
    invoke-virtual {v3, p1}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 75
    .line 76
    .line 77
    move-result v4

    .line 78
    if-nez v4, :cond_1

    .line 79
    .line 80
    sget-object v4, Lc72;->Y:Lc72;

    .line 81
    .line 82
    invoke-virtual {v3, v4}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 83
    .line 84
    .line 85
    move-result v4

    .line 86
    if-nez v4, :cond_1

    .line 87
    .line 88
    const-string p0, "protocols must contain h2_prior_knowledge or http/1.1: "

    .line 89
    .line 90
    invoke-static {v3, p0}, Lw41;->k(Ljava/lang/Object;Ljava/lang/String;)V

    .line 91
    .line 92
    .line 93
    return-object v1

    .line 94
    :cond_1
    invoke-virtual {v3, p1}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 95
    .line 96
    .line 97
    move-result p1

    .line 98
    const/4 v4, 0x1

    .line 99
    if-eqz p1, :cond_2

    .line 100
    .line 101
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 102
    .line 103
    .line 104
    move-result p1

    .line 105
    if-le p1, v4, :cond_2

    .line 106
    .line 107
    const-string p0, "protocols containing h2_prior_knowledge cannot use other protocols: "

    .line 108
    .line 109
    invoke-static {v3, p0}, Lw41;->k(Ljava/lang/Object;Ljava/lang/String;)V

    .line 110
    .line 111
    .line 112
    return-object v1

    .line 113
    :cond_2
    sget-object p1, Lc72;->X:Lc72;

    .line 114
    .line 115
    invoke-virtual {v3, p1}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 116
    .line 117
    .line 118
    move-result p1

    .line 119
    if-nez p1, :cond_5

    .line 120
    .line 121
    invoke-virtual {v3, v1}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 122
    .line 123
    .line 124
    move-result p1

    .line 125
    if-nez p1, :cond_4

    .line 126
    .line 127
    sget-object p1, Lc72;->Z:Lc72;

    .line 128
    .line 129
    invoke-virtual {v3, p1}, Ljava/util/ArrayList;->remove(Ljava/lang/Object;)Z

    .line 130
    .line 131
    .line 132
    iget-object p1, p0, Lny1;->t:Ljava/util/List;

    .line 133
    .line 134
    invoke-virtual {v3, p1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 135
    .line 136
    .line 137
    move-result p1

    .line 138
    if-nez p1, :cond_3

    .line 139
    .line 140
    iput-object v1, p0, Lny1;->D:La93;

    .line 141
    .line 142
    :cond_3
    invoke-static {v3}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 143
    .line 144
    .line 145
    move-result-object p1

    .line 146
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 147
    .line 148
    .line 149
    iput-object p1, p0, Lny1;->t:Ljava/util/List;

    .line 150
    .line 151
    new-instance p1, Loy1;

    .line 152
    .line 153
    invoke-direct {p1, p0}, Loy1;-><init>(Lny1;)V

    .line 154
    .line 155
    .line 156
    invoke-virtual {v2}, Lgd2;->a()Led2;

    .line 157
    .line 158
    .line 159
    move-result-object p0

    .line 160
    const-string v1, "websocket"

    .line 161
    .line 162
    const-string v2, "Upgrade"

    .line 163
    .line 164
    invoke-virtual {p0, v2, v1}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 165
    .line 166
    .line 167
    const-string v1, "Connection"

    .line 168
    .line 169
    invoke-virtual {p0, v1, v2}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 170
    .line 171
    .line 172
    const-string v1, "Sec-WebSocket-Key"

    .line 173
    .line 174
    iget-object v2, v0, Ltb2;->a:Ljava/lang/String;

    .line 175
    .line 176
    invoke-virtual {p0, v1, v2}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 177
    .line 178
    .line 179
    const-string v1, "Sec-WebSocket-Version"

    .line 180
    .line 181
    const-string v2, "13"

    .line 182
    .line 183
    invoke-virtual {p0, v1, v2}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 184
    .line 185
    .line 186
    const-string v1, "permessage-deflate"

    .line 187
    .line 188
    invoke-virtual {p0, p2, v1}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 189
    .line 190
    .line 191
    invoke-virtual {p0}, Led2;->b()Lgd2;

    .line 192
    .line 193
    .line 194
    move-result-object p0

    .line 195
    new-instance p2, Ljb2;

    .line 196
    .line 197
    invoke-direct {p2, p1, p0, v4}, Ljb2;-><init>(Loy1;Lgd2;Z)V

    .line 198
    .line 199
    .line 200
    iput-object p2, v0, Ltb2;->b:Ljb2;

    .line 201
    .line 202
    new-instance p1, Ltl0;

    .line 203
    .line 204
    const/16 v1, 0x19

    .line 205
    .line 206
    invoke-direct {p1, v0, p0, v1}, Ltl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 207
    .line 208
    .line 209
    invoke-virtual {p2, p1}, Ljb2;->d(Lzm;)V

    .line 210
    .line 211
    .line 212
    return-object v0

    .line 213
    :cond_4
    const-string p0, "protocols must not contain null"

    .line 214
    .line 215
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 216
    .line 217
    .line 218
    return-object v1

    .line 219
    :cond_5
    const-string p0, "protocols must not contain http/1.0: "

    .line 220
    .line 221
    invoke-static {v3, p0}, Lw41;->k(Ljava/lang/Object;Ljava/lang/String;)V

    .line 222
    .line 223
    .line 224
    return-object v1
.end method

.method public final clone()Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-super {p0}, Ljava/lang/Object;->clone()Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method
