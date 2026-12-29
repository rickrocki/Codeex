.class public final Lok;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ltf1;


# instance fields
.field public final synthetic a:B

.field public final b:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Lnm;)V
    .locals 1

    const/4 v0, 0x1

    iput-byte v0, p0, Lok;->a:B

    .line 13
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lok;->b:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Loy1;)V
    .locals 1

    const/4 v0, 0x2

    iput-byte v0, p0, Lok;->a:B

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lok;->b:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Lz60;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-byte v0, p0, Lok;->a:B

    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lok;->b:Ljava/lang/Object;

    .line 11
    .line 12
    return-void
.end method

.method public static c(Lqe2;I)I
    .locals 1

    .line 1
    iget-object p0, p0, Lqe2;->c0:Lh31;

    .line 2
    .line 3
    const-string v0, "Retry-After"

    .line 4
    .line 5
    invoke-virtual {p0, v0}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    if-nez p0, :cond_0

    .line 10
    .line 11
    const/4 p0, 0x0

    .line 12
    :cond_0
    if-eqz p0, :cond_2

    .line 13
    .line 14
    const-string p1, "\\d+"

    .line 15
    .line 16
    invoke-static {p1}, Ljava/util/regex/Pattern;->compile(Ljava/lang/String;)Ljava/util/regex/Pattern;

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    invoke-virtual {p1, p0}, Ljava/util/regex/Pattern;->matcher(Ljava/lang/CharSequence;)Ljava/util/regex/Matcher;

    .line 24
    .line 25
    .line 26
    move-result-object p1

    .line 27
    invoke-virtual {p1}, Ljava/util/regex/Matcher;->matches()Z

    .line 28
    .line 29
    .line 30
    move-result p1

    .line 31
    if-eqz p1, :cond_1

    .line 32
    .line 33
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(Ljava/lang/String;)Ljava/lang/Integer;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 38
    .line 39
    .line 40
    move-result p0

    .line 41
    return p0

    .line 42
    :cond_1
    const p0, 0x7fffffff

    .line 43
    .line 44
    .line 45
    return p0

    .line 46
    :cond_2
    return p1
.end method


# virtual methods
.method public final a(Lqe2;Lp4;)Lgd2;
    .locals 10

    .line 1
    const/4 v0, 0x0

    .line 2
    if-eqz p2, :cond_0

    .line 3
    .line 4
    iget-object v1, p2, Lp4;->X:Ljava/lang/Object;

    .line 5
    .line 6
    check-cast v1, Lnb2;

    .line 7
    .line 8
    if-eqz v1, :cond_0

    .line 9
    .line 10
    iget-object v1, v1, Lnb2;->q:Lsg2;

    .line 11
    .line 12
    goto :goto_0

    .line 13
    :cond_0
    move-object v1, v0

    .line 14
    :goto_0
    iget v2, p1, Lqe2;->a0:I

    .line 15
    .line 16
    iget-object v3, p1, Lqe2;->X:Lgd2;

    .line 17
    .line 18
    iget-object v4, v3, Lgd2;->c:Ljava/lang/String;

    .line 19
    .line 20
    const/4 v5, 0x0

    .line 21
    const/4 v6, 0x1

    .line 22
    const/16 v7, 0x134

    .line 23
    .line 24
    const/16 v8, 0x133

    .line 25
    .line 26
    if-eq v2, v8, :cond_b

    .line 27
    .line 28
    if-eq v2, v7, :cond_b

    .line 29
    .line 30
    const/16 v9, 0x191

    .line 31
    .line 32
    if-eq v2, v9, :cond_a

    .line 33
    .line 34
    const/16 v9, 0x1a5

    .line 35
    .line 36
    if-eq v2, v9, :cond_8

    .line 37
    .line 38
    const/16 p2, 0x1f7

    .line 39
    .line 40
    if-eq v2, p2, :cond_6

    .line 41
    .line 42
    const/16 p2, 0x197

    .line 43
    .line 44
    if-eq v2, p2, :cond_4

    .line 45
    .line 46
    const/16 p2, 0x198

    .line 47
    .line 48
    if-eq v2, p2, :cond_1

    .line 49
    .line 50
    packed-switch v2, :pswitch_data_0

    .line 51
    .line 52
    .line 53
    goto/16 :goto_5

    .line 54
    .line 55
    :cond_1
    iget-object p0, p0, Lok;->b:Ljava/lang/Object;

    .line 56
    .line 57
    check-cast p0, Loy1;

    .line 58
    .line 59
    iget-boolean p0, p0, Loy1;->b0:Z

    .line 60
    .line 61
    if-eqz p0, :cond_15

    .line 62
    .line 63
    iget-object p0, v3, Lgd2;->e:Lld2;

    .line 64
    .line 65
    if-eqz p0, :cond_2

    .line 66
    .line 67
    invoke-virtual {p0}, Lld2;->isOneShot()Z

    .line 68
    .line 69
    .line 70
    move-result p0

    .line 71
    if-nez p0, :cond_15

    .line 72
    .line 73
    :cond_2
    iget-object p0, p1, Lqe2;->g0:Lqe2;

    .line 74
    .line 75
    if-eqz p0, :cond_3

    .line 76
    .line 77
    iget p0, p0, Lqe2;->a0:I

    .line 78
    .line 79
    if-eq p0, p2, :cond_15

    .line 80
    .line 81
    :cond_3
    invoke-static {p1, v5}, Lok;->c(Lqe2;I)I

    .line 82
    .line 83
    .line 84
    move-result p0

    .line 85
    if-gtz p0, :cond_15

    .line 86
    .line 87
    iget-object p0, p1, Lqe2;->X:Lgd2;

    .line 88
    .line 89
    return-object p0

    .line 90
    :cond_4
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 91
    .line 92
    .line 93
    iget-object p1, v1, Lsg2;->b:Ljava/net/Proxy;

    .line 94
    .line 95
    invoke-virtual {p1}, Ljava/net/Proxy;->type()Ljava/net/Proxy$Type;

    .line 96
    .line 97
    .line 98
    move-result-object p1

    .line 99
    sget-object p2, Ljava/net/Proxy$Type;->HTTP:Ljava/net/Proxy$Type;

    .line 100
    .line 101
    if-ne p1, p2, :cond_5

    .line 102
    .line 103
    iget-object p0, p0, Lok;->b:Ljava/lang/Object;

    .line 104
    .line 105
    check-cast p0, Loy1;

    .line 106
    .line 107
    iget-object p0, p0, Loy1;->k0:Lhw1;

    .line 108
    .line 109
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 110
    .line 111
    .line 112
    return-object v0

    .line 113
    :cond_5
    new-instance p0, Ljava/net/ProtocolException;

    .line 114
    .line 115
    const-string p1, "Received HTTP_PROXY_AUTH (407) code while not using proxy"

    .line 116
    .line 117
    invoke-direct {p0, p1}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 118
    .line 119
    .line 120
    throw p0

    .line 121
    :cond_6
    iget-object p0, p1, Lqe2;->g0:Lqe2;

    .line 122
    .line 123
    if-eqz p0, :cond_7

    .line 124
    .line 125
    iget p0, p0, Lqe2;->a0:I

    .line 126
    .line 127
    if-eq p0, p2, :cond_15

    .line 128
    .line 129
    :cond_7
    const p0, 0x7fffffff

    .line 130
    .line 131
    .line 132
    invoke-static {p1, p0}, Lok;->c(Lqe2;I)I

    .line 133
    .line 134
    .line 135
    move-result p0

    .line 136
    if-nez p0, :cond_15

    .line 137
    .line 138
    iget-object p0, p1, Lqe2;->X:Lgd2;

    .line 139
    .line 140
    return-object p0

    .line 141
    :cond_8
    iget-object p0, v3, Lgd2;->e:Lld2;

    .line 142
    .line 143
    if-eqz p0, :cond_9

    .line 144
    .line 145
    invoke-virtual {p0}, Lld2;->isOneShot()Z

    .line 146
    .line 147
    .line 148
    move-result p0

    .line 149
    if-nez p0, :cond_15

    .line 150
    .line 151
    :cond_9
    if-eqz p2, :cond_15

    .line 152
    .line 153
    iget-object p0, p2, Lp4;->a0:Ljava/lang/Object;

    .line 154
    .line 155
    check-cast p0, Lgo0;

    .line 156
    .line 157
    iget-object p0, p0, Lgo0;->h:Ly3;

    .line 158
    .line 159
    iget-object p0, p0, Ly3;->a:Ly41;

    .line 160
    .line 161
    iget-object p0, p0, Ly41;->e:Ljava/lang/String;

    .line 162
    .line 163
    iget-object v1, p2, Lp4;->X:Ljava/lang/Object;

    .line 164
    .line 165
    check-cast v1, Lnb2;

    .line 166
    .line 167
    iget-object v1, v1, Lnb2;->q:Lsg2;

    .line 168
    .line 169
    iget-object v1, v1, Lsg2;->a:Ly3;

    .line 170
    .line 171
    iget-object v1, v1, Ly3;->a:Ly41;

    .line 172
    .line 173
    iget-object v1, v1, Ly41;->e:Ljava/lang/String;

    .line 174
    .line 175
    invoke-static {p0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 176
    .line 177
    .line 178
    move-result p0

    .line 179
    if-nez p0, :cond_15

    .line 180
    .line 181
    iget-object p0, p2, Lp4;->X:Ljava/lang/Object;

    .line 182
    .line 183
    check-cast p0, Lnb2;

    .line 184
    .line 185
    monitor-enter p0

    .line 186
    :try_start_0
    iput-boolean v6, p0, Lnb2;->j:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 187
    .line 188
    monitor-exit p0

    .line 189
    iget-object p0, p1, Lqe2;->X:Lgd2;

    .line 190
    .line 191
    return-object p0

    .line 192
    :goto_1
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 193
    throw p1

    .line 194
    :catchall_0
    move-exception p1

    .line 195
    goto :goto_1

    .line 196
    :cond_a
    iget-object p0, p0, Lok;->b:Ljava/lang/Object;

    .line 197
    .line 198
    check-cast p0, Loy1;

    .line 199
    .line 200
    iget-object p0, p0, Loy1;->c0:Lhw1;

    .line 201
    .line 202
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 203
    .line 204
    .line 205
    return-object v0

    .line 206
    :cond_b
    :pswitch_0
    const-string p2, "PROPFIND"

    .line 207
    .line 208
    iget-object p0, p0, Lok;->b:Ljava/lang/Object;

    .line 209
    .line 210
    check-cast p0, Loy1;

    .line 211
    .line 212
    iget-boolean v1, p0, Loy1;->d0:Z

    .line 213
    .line 214
    if-eqz v1, :cond_15

    .line 215
    .line 216
    const-string v1, "Location"

    .line 217
    .line 218
    iget-object v2, p1, Lqe2;->c0:Lh31;

    .line 219
    .line 220
    invoke-virtual {v2, v1}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 221
    .line 222
    .line 223
    move-result-object v1

    .line 224
    if-nez v1, :cond_c

    .line 225
    .line 226
    move-object v1, v0

    .line 227
    :cond_c
    iget-object v2, p1, Lqe2;->X:Lgd2;

    .line 228
    .line 229
    if-eqz v1, :cond_15

    .line 230
    .line 231
    iget-object v3, v2, Lgd2;->b:Ly41;

    .line 232
    .line 233
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 234
    .line 235
    .line 236
    :try_start_2
    new-instance v9, Lx41;

    .line 237
    .line 238
    invoke-direct {v9}, Lx41;-><init>()V

    .line 239
    .line 240
    .line 241
    invoke-virtual {v9, v3, v1}, Lx41;->d(Ly41;Ljava/lang/String;)V
    :try_end_2
    .catch Ljava/lang/IllegalArgumentException; {:try_start_2 .. :try_end_2} :catch_0

    .line 242
    .line 243
    .line 244
    goto :goto_2

    .line 245
    :catch_0
    move-object v9, v0

    .line 246
    :goto_2
    if-eqz v9, :cond_d

    .line 247
    .line 248
    invoke-virtual {v9}, Lx41;->a()Ly41;

    .line 249
    .line 250
    .line 251
    move-result-object v1

    .line 252
    goto :goto_3

    .line 253
    :cond_d
    move-object v1, v0

    .line 254
    :goto_3
    if-eqz v1, :cond_15

    .line 255
    .line 256
    iget-object v3, v1, Ly41;->b:Ljava/lang/String;

    .line 257
    .line 258
    iget-object v9, v2, Lgd2;->b:Ly41;

    .line 259
    .line 260
    iget-object v9, v9, Ly41;->b:Ljava/lang/String;

    .line 261
    .line 262
    invoke-static {v3, v9}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 263
    .line 264
    .line 265
    move-result v3

    .line 266
    if-nez v3, :cond_e

    .line 267
    .line 268
    iget-boolean p0, p0, Loy1;->e0:Z

    .line 269
    .line 270
    if-eqz p0, :cond_15

    .line 271
    .line 272
    :cond_e
    invoke-virtual {v2}, Lgd2;->a()Led2;

    .line 273
    .line 274
    .line 275
    move-result-object p0

    .line 276
    invoke-static {v4}, Ldy;->c(Ljava/lang/String;)Z

    .line 277
    .line 278
    .line 279
    move-result v3

    .line 280
    if-eqz v3, :cond_13

    .line 281
    .line 282
    iget p1, p1, Lqe2;->a0:I

    .line 283
    .line 284
    invoke-virtual {v4, p2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 285
    .line 286
    .line 287
    move-result v3

    .line 288
    if-nez v3, :cond_f

    .line 289
    .line 290
    if-eq p1, v7, :cond_f

    .line 291
    .line 292
    if-ne p1, v8, :cond_10

    .line 293
    .line 294
    :cond_f
    move v5, v6

    .line 295
    :cond_10
    invoke-virtual {v4, p2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 296
    .line 297
    .line 298
    move-result p2

    .line 299
    if-nez p2, :cond_11

    .line 300
    .line 301
    if-eq p1, v7, :cond_11

    .line 302
    .line 303
    if-eq p1, v8, :cond_11

    .line 304
    .line 305
    const-string p1, "GET"

    .line 306
    .line 307
    invoke-virtual {p0, p1, v0}, Led2;->e(Ljava/lang/String;Lld2;)V

    .line 308
    .line 309
    .line 310
    goto :goto_4

    .line 311
    :cond_11
    if-eqz v5, :cond_12

    .line 312
    .line 313
    iget-object v0, v2, Lgd2;->e:Lld2;

    .line 314
    .line 315
    :cond_12
    invoke-virtual {p0, v4, v0}, Led2;->e(Ljava/lang/String;Lld2;)V

    .line 316
    .line 317
    .line 318
    :goto_4
    if-nez v5, :cond_13

    .line 319
    .line 320
    const-string p1, "Transfer-Encoding"

    .line 321
    .line 322
    iget-object p2, p0, Led2;->c:Lg31;

    .line 323
    .line 324
    invoke-virtual {p2, p1}, Lg31;->g(Ljava/lang/String;)V

    .line 325
    .line 326
    .line 327
    const-string p1, "Content-Length"

    .line 328
    .line 329
    iget-object p2, p0, Led2;->c:Lg31;

    .line 330
    .line 331
    invoke-virtual {p2, p1}, Lg31;->g(Ljava/lang/String;)V

    .line 332
    .line 333
    .line 334
    const-string p1, "Content-Type"

    .line 335
    .line 336
    iget-object p2, p0, Led2;->c:Lg31;

    .line 337
    .line 338
    invoke-virtual {p2, p1}, Lg31;->g(Ljava/lang/String;)V

    .line 339
    .line 340
    .line 341
    :cond_13
    iget-object p1, v2, Lgd2;->b:Ly41;

    .line 342
    .line 343
    invoke-static {p1, v1}, Lh43;->a(Ly41;Ly41;)Z

    .line 344
    .line 345
    .line 346
    move-result p1

    .line 347
    if-nez p1, :cond_14

    .line 348
    .line 349
    const-string p1, "Authorization"

    .line 350
    .line 351
    iget-object p2, p0, Led2;->c:Lg31;

    .line 352
    .line 353
    invoke-virtual {p2, p1}, Lg31;->g(Ljava/lang/String;)V

    .line 354
    .line 355
    .line 356
    :cond_14
    iput-object v1, p0, Led2;->a:Ly41;

    .line 357
    .line 358
    invoke-virtual {p0}, Led2;->b()Lgd2;

    .line 359
    .line 360
    .line 361
    move-result-object p0

    .line 362
    return-object p0

    .line 363
    :cond_15
    :goto_5
    return-object v0

    .line 364
    nop

    .line 365
    :pswitch_data_0
    .packed-switch 0x12c
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
    .end packed-switch
.end method

.method public final b(Ljava/io/IOException;Ljb2;Lgd2;Z)Z
    .locals 2

    .line 1
    iget-object p0, p0, Lok;->b:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Loy1;

    .line 4
    .line 5
    iget-boolean p0, p0, Loy1;->b0:Z

    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    if-eqz p0, :cond_d

    .line 9
    .line 10
    if-eqz p4, :cond_1

    .line 11
    .line 12
    iget-object p0, p3, Lgd2;->e:Lld2;

    .line 13
    .line 14
    if-eqz p0, :cond_0

    .line 15
    .line 16
    invoke-virtual {p0}, Lld2;->isOneShot()Z

    .line 17
    .line 18
    .line 19
    move-result p0

    .line 20
    if-nez p0, :cond_d

    .line 21
    .line 22
    :cond_0
    instance-of p0, p1, Ljava/io/FileNotFoundException;

    .line 23
    .line 24
    if-eqz p0, :cond_1

    .line 25
    .line 26
    return v0

    .line 27
    :cond_1
    instance-of p0, p1, Ljava/net/ProtocolException;

    .line 28
    .line 29
    if-eqz p0, :cond_2

    .line 30
    .line 31
    return v0

    .line 32
    :cond_2
    instance-of p0, p1, Ljava/io/InterruptedIOException;

    .line 33
    .line 34
    if-eqz p0, :cond_3

    .line 35
    .line 36
    instance-of p0, p1, Ljava/net/SocketTimeoutException;

    .line 37
    .line 38
    if-eqz p0, :cond_d

    .line 39
    .line 40
    if-nez p4, :cond_d

    .line 41
    .line 42
    goto :goto_0

    .line 43
    :cond_3
    instance-of p0, p1, Ljavax/net/ssl/SSLHandshakeException;

    .line 44
    .line 45
    if-eqz p0, :cond_4

    .line 46
    .line 47
    invoke-virtual {p1}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    instance-of p0, p0, Ljava/security/cert/CertificateException;

    .line 52
    .line 53
    if-nez p0, :cond_d

    .line 54
    .line 55
    :cond_4
    instance-of p0, p1, Ljavax/net/ssl/SSLPeerUnverifiedException;

    .line 56
    .line 57
    if-eqz p0, :cond_5

    .line 58
    .line 59
    return v0

    .line 60
    :cond_5
    :goto_0
    iget-object p0, p2, Ljb2;->b0:Lgo0;

    .line 61
    .line 62
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 63
    .line 64
    .line 65
    iget p1, p0, Lgo0;->c:I

    .line 66
    .line 67
    const/4 p2, 0x1

    .line 68
    if-nez p1, :cond_6

    .line 69
    .line 70
    iget p3, p0, Lgo0;->d:I

    .line 71
    .line 72
    if-nez p3, :cond_6

    .line 73
    .line 74
    iget p3, p0, Lgo0;->e:I

    .line 75
    .line 76
    if-nez p3, :cond_6

    .line 77
    .line 78
    move p0, v0

    .line 79
    goto :goto_2

    .line 80
    :cond_6
    iget-object p3, p0, Lgo0;->f:Lsg2;

    .line 81
    .line 82
    if-nez p3, :cond_a

    .line 83
    .line 84
    const/4 p3, 0x0

    .line 85
    if-gt p1, p2, :cond_9

    .line 86
    .line 87
    iget p1, p0, Lgo0;->d:I

    .line 88
    .line 89
    if-gt p1, p2, :cond_9

    .line 90
    .line 91
    iget p1, p0, Lgo0;->e:I

    .line 92
    .line 93
    if-gtz p1, :cond_9

    .line 94
    .line 95
    iget-object p1, p0, Lgo0;->i:Ljb2;

    .line 96
    .line 97
    iget-object p1, p1, Ljb2;->c0:Lnb2;

    .line 98
    .line 99
    if-eqz p1, :cond_9

    .line 100
    .line 101
    monitor-enter p1

    .line 102
    :try_start_0
    iget p4, p1, Lnb2;->k:I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 103
    .line 104
    if-eqz p4, :cond_7

    .line 105
    .line 106
    monitor-exit p1

    .line 107
    goto :goto_1

    .line 108
    :cond_7
    :try_start_1
    iget-object p4, p1, Lnb2;->q:Lsg2;

    .line 109
    .line 110
    iget-object p4, p4, Lsg2;->a:Ly3;

    .line 111
    .line 112
    iget-object p4, p4, Ly3;->a:Ly41;

    .line 113
    .line 114
    iget-object v1, p0, Lgo0;->h:Ly3;

    .line 115
    .line 116
    iget-object v1, v1, Ly3;->a:Ly41;

    .line 117
    .line 118
    invoke-static {p4, v1}, Lh43;->a(Ly41;Ly41;)Z

    .line 119
    .line 120
    .line 121
    move-result p4
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 122
    if-nez p4, :cond_8

    .line 123
    .line 124
    monitor-exit p1

    .line 125
    goto :goto_1

    .line 126
    :cond_8
    :try_start_2
    iget-object p3, p1, Lnb2;->q:Lsg2;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 127
    .line 128
    monitor-exit p1

    .line 129
    goto :goto_1

    .line 130
    :catchall_0
    move-exception p0

    .line 131
    monitor-exit p1

    .line 132
    throw p0

    .line 133
    :cond_9
    :goto_1
    if-eqz p3, :cond_b

    .line 134
    .line 135
    iput-object p3, p0, Lgo0;->f:Lsg2;

    .line 136
    .line 137
    :cond_a
    move p0, p2

    .line 138
    goto :goto_2

    .line 139
    :cond_b
    iget-object p1, p0, Lgo0;->a:Lk4;

    .line 140
    .line 141
    if-eqz p1, :cond_c

    .line 142
    .line 143
    invoke-virtual {p1}, Lk4;->c()Z

    .line 144
    .line 145
    .line 146
    move-result p1

    .line 147
    if-eq p1, p2, :cond_a

    .line 148
    .line 149
    :cond_c
    iget-object p0, p0, Lgo0;->b:Lx41;

    .line 150
    .line 151
    if-eqz p0, :cond_a

    .line 152
    .line 153
    invoke-virtual {p0}, Lx41;->c()Z

    .line 154
    .line 155
    .line 156
    move-result p0

    .line 157
    :goto_2
    if-nez p0, :cond_e

    .line 158
    .line 159
    :cond_d
    return v0

    .line 160
    :cond_e
    return p2
.end method

.method public final intercept(Lsf1;)Lqe2;
    .locals 49

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    iget-byte v0, v1, Lok;->a:B

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    move-object/from16 v2, p1

    .line 9
    .line 10
    check-cast v2, Lob2;

    .line 11
    .line 12
    iget-object v0, v2, Lob2;->f:Lgd2;

    .line 13
    .line 14
    iget-object v3, v2, Lob2;->b:Ljb2;

    .line 15
    .line 16
    sget-object v8, Lvk0;->W:Lvk0;

    .line 17
    .line 18
    move-object v9, v8

    .line 19
    const/4 v10, 0x0

    .line 20
    const/4 v11, 0x0

    .line 21
    move-object v8, v0

    .line 22
    :goto_0
    const/4 v0, 0x1

    .line 23
    :goto_1
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 24
    .line 25
    .line 26
    iget-object v12, v3, Ljb2;->e0:Lp4;

    .line 27
    .line 28
    if-nez v12, :cond_10

    .line 29
    .line 30
    monitor-enter v3

    .line 31
    :try_start_0
    iget-boolean v12, v3, Ljb2;->g0:Z

    .line 32
    .line 33
    if-nez v12, :cond_f

    .line 34
    .line 35
    iget-boolean v12, v3, Ljb2;->f0:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 36
    .line 37
    if-nez v12, :cond_e

    .line 38
    .line 39
    monitor-exit v3

    .line 40
    if-eqz v0, :cond_2

    .line 41
    .line 42
    new-instance v0, Lgo0;

    .line 43
    .line 44
    iget-object v12, v3, Ljb2;->W:Ltj0;

    .line 45
    .line 46
    iget-object v13, v8, Lgd2;->b:Ly41;

    .line 47
    .line 48
    iget-object v14, v3, Ljb2;->l0:Loy1;

    .line 49
    .line 50
    iget-boolean v15, v13, Ly41;->a:Z

    .line 51
    .line 52
    if-eqz v15, :cond_1

    .line 53
    .line 54
    iget-object v15, v14, Loy1;->m0:Ljavax/net/ssl/SSLSocketFactory;

    .line 55
    .line 56
    if-eqz v15, :cond_0

    .line 57
    .line 58
    iget-object v4, v14, Loy1;->q0:Ljavax/net/ssl/HostnameVerifier;

    .line 59
    .line 60
    iget-object v6, v14, Loy1;->r0:Lqz;

    .line 61
    .line 62
    move-object/from16 v24, v4

    .line 63
    .line 64
    move-object/from16 v25, v6

    .line 65
    .line 66
    move-object/from16 v23, v15

    .line 67
    .line 68
    goto :goto_3

    .line 69
    :cond_0
    const-string v0, "CLEARTEXT-only client"

    .line 70
    .line 71
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 72
    .line 73
    .line 74
    :goto_2
    const/4 v7, 0x0

    .line 75
    goto/16 :goto_a

    .line 76
    .line 77
    :cond_1
    const/16 v23, 0x0

    .line 78
    .line 79
    const/16 v24, 0x0

    .line 80
    .line 81
    const/16 v25, 0x0

    .line 82
    .line 83
    :goto_3
    new-instance v18, Ly3;

    .line 84
    .line 85
    iget-object v4, v13, Ly41;->e:Ljava/lang/String;

    .line 86
    .line 87
    iget v6, v13, Ly41;->f:I

    .line 88
    .line 89
    iget-object v13, v14, Loy1;->h0:Lew1;

    .line 90
    .line 91
    iget-object v15, v14, Loy1;->l0:Ljavax/net/SocketFactory;

    .line 92
    .line 93
    iget-object v5, v14, Loy1;->k0:Lhw1;

    .line 94
    .line 95
    iget-object v7, v14, Loy1;->i0:Ljava/net/Proxy;

    .line 96
    .line 97
    move-object/from16 v19, v4

    .line 98
    .line 99
    iget-object v4, v14, Loy1;->p0:Ljava/util/List;

    .line 100
    .line 101
    move-object/from16 v28, v4

    .line 102
    .line 103
    iget-object v4, v14, Loy1;->o0:Ljava/util/List;

    .line 104
    .line 105
    iget-object v14, v14, Loy1;->j0:Ljava/net/ProxySelector;

    .line 106
    .line 107
    move-object/from16 v29, v4

    .line 108
    .line 109
    move-object/from16 v26, v5

    .line 110
    .line 111
    move/from16 v20, v6

    .line 112
    .line 113
    move-object/from16 v27, v7

    .line 114
    .line 115
    move-object/from16 v21, v13

    .line 116
    .line 117
    move-object/from16 v30, v14

    .line 118
    .line 119
    move-object/from16 v22, v15

    .line 120
    .line 121
    invoke-direct/range {v18 .. v30}, Ly3;-><init>(Ljava/lang/String;ILew1;Ljavax/net/SocketFactory;Ljavax/net/ssl/SSLSocketFactory;Ljavax/net/ssl/HostnameVerifier;Lqz;Lhw1;Ljava/net/Proxy;Ljava/util/List;Ljava/util/List;Ljava/net/ProxySelector;)V

    .line 122
    .line 123
    .line 124
    move-object/from16 v4, v18

    .line 125
    .line 126
    iget-object v5, v3, Ljb2;->X:Lwn0;

    .line 127
    .line 128
    invoke-direct {v0, v12, v4, v3, v5}, Lgo0;-><init>(Ltj0;Ly3;Ljb2;Lwn0;)V

    .line 129
    .line 130
    .line 131
    iput-object v0, v3, Ljb2;->b0:Lgo0;

    .line 132
    .line 133
    :cond_2
    :try_start_1
    iget-boolean v0, v3, Ljb2;->i0:Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 134
    .line 135
    if-nez v0, :cond_d

    .line 136
    .line 137
    :try_start_2
    invoke-virtual {v2, v8}, Lob2;->b(Lgd2;)Lqe2;

    .line 138
    .line 139
    .line 140
    move-result-object v0
    :try_end_2
    .catch Ltg2; {:try_start_2 .. :try_end_2} :catch_1
    .catch Ljava/io/IOException; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 141
    if-eqz v10, :cond_4

    .line 142
    .line 143
    :try_start_3
    invoke-virtual {v0}, Lqe2;->h()Lpe2;

    .line 144
    .line 145
    .line 146
    move-result-object v0

    .line 147
    invoke-virtual {v10}, Lqe2;->h()Lpe2;

    .line 148
    .line 149
    .line 150
    move-result-object v4

    .line 151
    const/4 v5, 0x0

    .line 152
    iput-object v5, v4, Lpe2;->g:Lte2;

    .line 153
    .line 154
    invoke-virtual {v4}, Lpe2;->a()Lqe2;

    .line 155
    .line 156
    .line 157
    move-result-object v4

    .line 158
    iget-object v5, v4, Lqe2;->d0:Lte2;

    .line 159
    .line 160
    if-nez v5, :cond_3

    .line 161
    .line 162
    iput-object v4, v0, Lpe2;->j:Lqe2;

    .line 163
    .line 164
    invoke-virtual {v0}, Lpe2;->a()Lqe2;

    .line 165
    .line 166
    .line 167
    move-result-object v0

    .line 168
    goto :goto_4

    .line 169
    :cond_3
    const-string v0, "priorResponse.body != null"

    .line 170
    .line 171
    new-instance v1, Ljava/lang/IllegalArgumentException;

    .line 172
    .line 173
    invoke-direct {v1, v0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 174
    .line 175
    .line 176
    throw v1

    .line 177
    :cond_4
    :goto_4
    move-object v10, v0

    .line 178
    iget-object v0, v3, Ljb2;->e0:Lp4;

    .line 179
    .line 180
    invoke-virtual {v1, v10, v0}, Lok;->a(Lqe2;Lp4;)Lgd2;

    .line 181
    .line 182
    .line 183
    move-result-object v8

    .line 184
    if-nez v8, :cond_7

    .line 185
    .line 186
    if-eqz v0, :cond_6

    .line 187
    .line 188
    iget-boolean v0, v0, Lp4;->W:Z

    .line 189
    .line 190
    if-eqz v0, :cond_6

    .line 191
    .line 192
    iget-boolean v0, v3, Ljb2;->d0:Z

    .line 193
    .line 194
    if-nez v0, :cond_5

    .line 195
    .line 196
    const/4 v1, 0x1

    .line 197
    iput-boolean v1, v3, Ljb2;->d0:Z

    .line 198
    .line 199
    iget-object v0, v3, Ljb2;->Y:Lib2;

    .line 200
    .line 201
    invoke-virtual {v0}, Lub;->j()Z

    .line 202
    .line 203
    .line 204
    goto :goto_6

    .line 205
    :cond_5
    const-string v0, "Check failed."

    .line 206
    .line 207
    new-instance v1, Ljava/lang/IllegalStateException;

    .line 208
    .line 209
    invoke-direct {v1, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 210
    .line 211
    .line 212
    throw v1

    .line 213
    :goto_5
    const/4 v4, 0x1

    .line 214
    goto/16 :goto_9

    .line 215
    .line 216
    :cond_6
    :goto_6
    const/4 v4, 0x0

    .line 217
    goto :goto_7

    .line 218
    :cond_7
    const/4 v4, 0x0

    .line 219
    iget-object v0, v8, Lgd2;->e:Lld2;

    .line 220
    .line 221
    if-eqz v0, :cond_8

    .line 222
    .line 223
    invoke-virtual {v0}, Lld2;->isOneShot()Z

    .line 224
    .line 225
    .line 226
    move-result v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 227
    if-eqz v0, :cond_8

    .line 228
    .line 229
    :goto_7
    invoke-virtual {v3, v4}, Ljb2;->f(Z)V

    .line 230
    .line 231
    .line 232
    move-object v7, v10

    .line 233
    goto/16 :goto_a

    .line 234
    .line 235
    :cond_8
    :try_start_4
    iget-object v0, v10, Lqe2;->d0:Lte2;

    .line 236
    .line 237
    if-eqz v0, :cond_9

    .line 238
    .line 239
    invoke-static {v0}, Lh43;->c(Ljava/io/Closeable;)V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 240
    .line 241
    .line 242
    :cond_9
    add-int/lit8 v11, v11, 0x1

    .line 243
    .line 244
    const/16 v4, 0x14

    .line 245
    .line 246
    if-gt v11, v4, :cond_a

    .line 247
    .line 248
    const/4 v4, 0x1

    .line 249
    invoke-virtual {v3, v4}, Ljb2;->f(Z)V

    .line 250
    .line 251
    .line 252
    goto/16 :goto_0

    .line 253
    .line 254
    :cond_a
    :try_start_5
    new-instance v0, Ljava/net/ProtocolException;

    .line 255
    .line 256
    new-instance v1, Ljava/lang/StringBuilder;

    .line 257
    .line 258
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 259
    .line 260
    .line 261
    const-string v2, "Too many follow-up requests: "

    .line 262
    .line 263
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 264
    .line 265
    .line 266
    invoke-virtual {v1, v11}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 267
    .line 268
    .line 269
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 270
    .line 271
    .line 272
    move-result-object v1

    .line 273
    invoke-direct {v0, v1}, Ljava/net/ProtocolException;-><init>(Ljava/lang/String;)V

    .line 274
    .line 275
    .line 276
    throw v0

    .line 277
    :catch_0
    move-exception v0

    .line 278
    instance-of v4, v0, Lj50;

    .line 279
    .line 280
    const/4 v5, 0x1

    .line 281
    xor-int/2addr v4, v5

    .line 282
    invoke-virtual {v1, v0, v3, v8, v4}, Lok;->b(Ljava/io/IOException;Ljb2;Lgd2;Z)Z

    .line 283
    .line 284
    .line 285
    move-result v4

    .line 286
    if-eqz v4, :cond_b

    .line 287
    .line 288
    invoke-static {v0, v9}, Lp20;->J(Ljava/lang/Object;Ljava/util/Collection;)Ljava/util/ArrayList;

    .line 289
    .line 290
    .line 291
    move-result-object v9
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 292
    invoke-virtual {v3, v5}, Ljb2;->f(Z)V

    .line 293
    .line 294
    .line 295
    :goto_8
    const/4 v0, 0x0

    .line 296
    goto/16 :goto_1

    .line 297
    .line 298
    :cond_b
    :try_start_6
    invoke-static {v0, v9}, Lh43;->y(Ljava/io/IOException;Ljava/util/List;)V

    .line 299
    .line 300
    .line 301
    throw v0

    .line 302
    :catch_1
    move-exception v0

    .line 303
    iget-object v4, v0, Ltg2;->W:Ljava/io/IOException;

    .line 304
    .line 305
    const/4 v5, 0x0

    .line 306
    invoke-virtual {v1, v4, v3, v8, v5}, Lok;->b(Ljava/io/IOException;Ljb2;Lgd2;Z)Z

    .line 307
    .line 308
    .line 309
    move-result v4

    .line 310
    iget-object v0, v0, Ltg2;->X:Ljava/io/IOException;

    .line 311
    .line 312
    if-eqz v4, :cond_c

    .line 313
    .line 314
    invoke-static {v0, v9}, Lp20;->J(Ljava/lang/Object;Ljava/util/Collection;)Ljava/util/ArrayList;

    .line 315
    .line 316
    .line 317
    move-result-object v9
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_0

    .line 318
    const/4 v4, 0x1

    .line 319
    invoke-virtual {v3, v4}, Ljb2;->f(Z)V

    .line 320
    .line 321
    .line 322
    goto :goto_8

    .line 323
    :cond_c
    :try_start_7
    invoke-static {v0, v9}, Lh43;->y(Ljava/io/IOException;Ljava/util/List;)V

    .line 324
    .line 325
    .line 326
    throw v0

    .line 327
    :cond_d
    new-instance v0, Ljava/io/IOException;

    .line 328
    .line 329
    const-string v1, "Canceled"

    .line 330
    .line 331
    invoke-direct {v0, v1}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 332
    .line 333
    .line 334
    throw v0
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_0

    .line 335
    :catchall_0
    move-exception v0

    .line 336
    goto :goto_5

    .line 337
    :goto_9
    invoke-virtual {v3, v4}, Ljb2;->f(Z)V

    .line 338
    .line 339
    .line 340
    throw v0

    .line 341
    :cond_e
    :try_start_8
    const-string v0, "Check failed."

    .line 342
    .line 343
    new-instance v1, Ljava/lang/IllegalStateException;

    .line 344
    .line 345
    invoke-direct {v1, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 346
    .line 347
    .line 348
    throw v1

    .line 349
    :cond_f
    const-string v0, "cannot make a new request because the previous response is still open: please call response.close()"

    .line 350
    .line 351
    new-instance v1, Ljava/lang/IllegalStateException;

    .line 352
    .line 353
    invoke-direct {v1, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 354
    .line 355
    .line 356
    throw v1
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_1

    .line 357
    :catchall_1
    move-exception v0

    .line 358
    monitor-exit v3

    .line 359
    throw v0

    .line 360
    :cond_10
    const-string v0, "Check failed."

    .line 361
    .line 362
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 363
    .line 364
    .line 365
    goto/16 :goto_2

    .line 366
    .line 367
    :goto_a
    return-object v7

    .line 368
    :pswitch_0
    move-object/from16 v0, p1

    .line 369
    .line 370
    check-cast v0, Lob2;

    .line 371
    .line 372
    iget-object v5, v0, Lob2;->b:Ljb2;

    .line 373
    .line 374
    iget-object v6, v1, Lok;->b:Ljava/lang/Object;

    .line 375
    .line 376
    check-cast v6, Lnm;

    .line 377
    .line 378
    if-eqz v6, :cond_15

    .line 379
    .line 380
    iget-object v7, v0, Lob2;->f:Lgd2;

    .line 381
    .line 382
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 383
    .line 384
    .line 385
    iget-object v8, v7, Lgd2;->b:Ly41;

    .line 386
    .line 387
    invoke-static {v8}, Lew3;->b(Ly41;)Ljava/lang/String;

    .line 388
    .line 389
    .line 390
    move-result-object v9

    .line 391
    :try_start_9
    iget-object v6, v6, Lnm;->W:Lxf0;

    .line 392
    .line 393
    invoke-virtual {v6, v9}, Lxf0;->j(Ljava/lang/String;)Lvf0;

    .line 394
    .line 395
    .line 396
    move-result-object v6
    :try_end_9
    .catch Ljava/io/IOException; {:try_start_9 .. :try_end_9} :catch_3

    .line 397
    if-eqz v6, :cond_15

    .line 398
    .line 399
    :try_start_a
    new-instance v9, Lkm;

    .line 400
    .line 401
    iget-object v10, v6, Lvf0;->Y:Ljava/util/ArrayList;

    .line 402
    .line 403
    const/4 v11, 0x0

    .line 404
    invoke-virtual {v10, v11}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 405
    .line 406
    .line 407
    move-result-object v10

    .line 408
    check-cast v10, Lsn2;

    .line 409
    .line 410
    invoke-direct {v9, v10}, Lkm;-><init>(Lsn2;)V

    .line 411
    .line 412
    .line 413
    iget-object v10, v9, Lkm;->b:Lh31;

    .line 414
    .line 415
    iget-object v11, v9, Lkm;->c:Ljava/lang/String;

    .line 416
    .line 417
    iget-object v12, v9, Lkm;->a:Ljava/lang/String;
    :try_end_a
    .catch Ljava/io/IOException; {:try_start_a .. :try_end_a} :catch_2

    .line 418
    .line 419
    iget-object v13, v9, Lkm;->g:Lh31;

    .line 420
    .line 421
    const-string v14, "Content-Type"

    .line 422
    .line 423
    invoke-virtual {v13, v14}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 424
    .line 425
    .line 426
    move-result-object v14

    .line 427
    const-string v15, "Content-Length"

    .line 428
    .line 429
    invoke-virtual {v13, v15}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 430
    .line 431
    .line 432
    move-result-object v15

    .line 433
    new-instance v4, Led2;

    .line 434
    .line 435
    invoke-direct {v4}, Led2;-><init>()V

    .line 436
    .line 437
    .line 438
    invoke-virtual {v4, v12}, Led2;->g(Ljava/lang/String;)V

    .line 439
    .line 440
    .line 441
    const/4 v2, 0x0

    .line 442
    invoke-virtual {v4, v11, v2}, Led2;->e(Ljava/lang/String;Lld2;)V

    .line 443
    .line 444
    .line 445
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 446
    .line 447
    .line 448
    invoke-virtual {v10}, Lh31;->e()Lg31;

    .line 449
    .line 450
    .line 451
    move-result-object v2

    .line 452
    iput-object v2, v4, Led2;->c:Lg31;

    .line 453
    .line 454
    invoke-virtual {v4}, Led2;->b()Lgd2;

    .line 455
    .line 456
    .line 457
    move-result-object v34

    .line 458
    new-instance v2, Lg31;

    .line 459
    .line 460
    const/4 v4, 0x0

    .line 461
    invoke-direct {v2, v4}, Lg31;-><init>(B)V

    .line 462
    .line 463
    .line 464
    iget-object v2, v9, Lkm;->d:Lc72;

    .line 465
    .line 466
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 467
    .line 468
    .line 469
    iget v3, v9, Lkm;->e:I

    .line 470
    .line 471
    iget-object v4, v9, Lkm;->f:Ljava/lang/String;

    .line 472
    .line 473
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 474
    .line 475
    .line 476
    invoke-virtual {v13}, Lh31;->e()Lg31;

    .line 477
    .line 478
    .line 479
    move-result-object v13

    .line 480
    move-object/from16 v35, v2

    .line 481
    .line 482
    new-instance v2, Ljm;

    .line 483
    .line 484
    invoke-direct {v2, v6, v14, v15}, Ljm;-><init>(Lvf0;Ljava/lang/String;Ljava/lang/String;)V

    .line 485
    .line 486
    .line 487
    iget-object v6, v9, Lkm;->h:Lb31;

    .line 488
    .line 489
    iget-wide v14, v9, Lkm;->i:J

    .line 490
    .line 491
    move-object/from16 v40, v2

    .line 492
    .line 493
    move/from16 v37, v3

    .line 494
    .line 495
    iget-wide v2, v9, Lkm;->j:J

    .line 496
    .line 497
    if-ltz v37, :cond_11

    .line 498
    .line 499
    const/16 v31, 0x1

    .line 500
    .line 501
    goto :goto_b

    .line 502
    :cond_11
    const/16 v31, 0x0

    .line 503
    .line 504
    :goto_b
    if-eqz v31, :cond_14

    .line 505
    .line 506
    invoke-virtual {v13}, Lg31;->e()Lh31;

    .line 507
    .line 508
    .line 509
    move-result-object v39

    .line 510
    new-instance v33, Lqe2;

    .line 511
    .line 512
    const/16 v41, 0x0

    .line 513
    .line 514
    const/16 v42, 0x0

    .line 515
    .line 516
    const/16 v43, 0x0

    .line 517
    .line 518
    const/16 v48, 0x0

    .line 519
    .line 520
    move-wide/from16 v46, v2

    .line 521
    .line 522
    move-object/from16 v36, v4

    .line 523
    .line 524
    move-object/from16 v38, v6

    .line 525
    .line 526
    move-wide/from16 v44, v14

    .line 527
    .line 528
    invoke-direct/range {v33 .. v48}, Lqe2;-><init>(Lgd2;Lc72;Ljava/lang/String;ILb31;Lh31;Lte2;Lqe2;Lqe2;Lqe2;JJLp4;)V

    .line 529
    .line 530
    .line 531
    move-object/from16 v2, v33

    .line 532
    .line 533
    iget-object v3, v8, Ly41;->i:Ljava/lang/String;

    .line 534
    .line 535
    invoke-virtual {v12, v3}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 536
    .line 537
    .line 538
    move-result v3

    .line 539
    if-eqz v3, :cond_13

    .line 540
    .line 541
    iget-object v3, v7, Lgd2;->c:Ljava/lang/String;

    .line 542
    .line 543
    invoke-virtual {v11, v3}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 544
    .line 545
    .line 546
    move-result v3

    .line 547
    if-eqz v3, :cond_13

    .line 548
    .line 549
    iget-object v3, v2, Lqe2;->c0:Lh31;

    .line 550
    .line 551
    invoke-static {v3}, Lew3;->d(Lh31;)Ljava/util/Set;

    .line 552
    .line 553
    .line 554
    move-result-object v3

    .line 555
    invoke-interface {v3}, Ljava/util/Collection;->isEmpty()Z

    .line 556
    .line 557
    .line 558
    move-result v4

    .line 559
    if-nez v4, :cond_16

    .line 560
    .line 561
    invoke-interface {v3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 562
    .line 563
    .line 564
    move-result-object v3

    .line 565
    :cond_12
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 566
    .line 567
    .line 568
    move-result v4

    .line 569
    if-eqz v4, :cond_16

    .line 570
    .line 571
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 572
    .line 573
    .line 574
    move-result-object v4

    .line 575
    check-cast v4, Ljava/lang/String;

    .line 576
    .line 577
    invoke-virtual {v10, v4}, Lh31;->g(Ljava/lang/String;)Ljava/util/List;

    .line 578
    .line 579
    .line 580
    move-result-object v6

    .line 581
    iget-object v8, v7, Lgd2;->d:Lh31;

    .line 582
    .line 583
    invoke-virtual {v8, v4}, Lh31;->g(Ljava/lang/String;)Ljava/util/List;

    .line 584
    .line 585
    .line 586
    move-result-object v4

    .line 587
    invoke-virtual {v6, v4}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 588
    .line 589
    .line 590
    move-result v4

    .line 591
    if-nez v4, :cond_12

    .line 592
    .line 593
    :cond_13
    iget-object v2, v2, Lqe2;->d0:Lte2;

    .line 594
    .line 595
    if-eqz v2, :cond_15

    .line 596
    .line 597
    invoke-static {v2}, Lh43;->c(Ljava/io/Closeable;)V

    .line 598
    .line 599
    .line 600
    goto :goto_d

    .line 601
    :cond_14
    move/from16 v2, v37

    .line 602
    .line 603
    const-string v0, "code < 0: "

    .line 604
    .line 605
    invoke-static {v2, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 606
    .line 607
    .line 608
    move-result-object v0

    .line 609
    invoke-static {v0}, Lyt2;->b(Ljava/lang/Object;)V

    .line 610
    .line 611
    .line 612
    :goto_c
    const/4 v7, 0x0

    .line 613
    goto/16 :goto_25

    .line 614
    .line 615
    :catch_2
    invoke-static {v6}, Lh43;->c(Ljava/io/Closeable;)V

    .line 616
    .line 617
    .line 618
    :catch_3
    :cond_15
    :goto_d
    const/4 v2, 0x0

    .line 619
    :cond_16
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 620
    .line 621
    .line 622
    move-result-wide v3

    .line 623
    iget-object v6, v0, Lob2;->f:Lgd2;

    .line 624
    .line 625
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 626
    .line 627
    .line 628
    if-eqz v2, :cond_1d

    .line 629
    .line 630
    iget-wide v10, v2, Lqe2;->h0:J

    .line 631
    .line 632
    iget-wide v12, v2, Lqe2;->i0:J

    .line 633
    .line 634
    iget-object v14, v2, Lqe2;->c0:Lh31;

    .line 635
    .line 636
    invoke-virtual {v14}, Lh31;->size()I

    .line 637
    .line 638
    .line 639
    move-result v15

    .line 640
    const/4 v8, 0x0

    .line 641
    const/4 v9, 0x0

    .line 642
    const/16 v22, 0x0

    .line 643
    .line 644
    const/16 v23, 0x0

    .line 645
    .line 646
    const/16 v24, 0x0

    .line 647
    .line 648
    const/16 v25, 0x0

    .line 649
    .line 650
    const/16 v26, 0x0

    .line 651
    .line 652
    const/16 v27, -0x1

    .line 653
    .line 654
    :goto_e
    if-ge v8, v15, :cond_1c

    .line 655
    .line 656
    invoke-virtual {v14, v8}, Lh31;->c(I)Ljava/lang/String;

    .line 657
    .line 658
    .line 659
    move-result-object v7

    .line 660
    move-wide/from16 v29, v3

    .line 661
    .line 662
    invoke-virtual {v14, v8}, Lh31;->f(I)Ljava/lang/String;

    .line 663
    .line 664
    .line 665
    move-result-object v3

    .line 666
    const-string v4, "Date"

    .line 667
    .line 668
    invoke-static {v7, v4}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 669
    .line 670
    .line 671
    move-result v4

    .line 672
    if-eqz v4, :cond_17

    .line 673
    .line 674
    invoke-static {v3}, Lsa0;->a(Ljava/lang/String;)Ljava/util/Date;

    .line 675
    .line 676
    .line 677
    move-result-object v4

    .line 678
    move-object/from16 v26, v3

    .line 679
    .line 680
    move-object/from16 v23, v4

    .line 681
    .line 682
    goto :goto_f

    .line 683
    :cond_17
    const-string v4, "Expires"

    .line 684
    .line 685
    invoke-static {v7, v4}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 686
    .line 687
    .line 688
    move-result v4

    .line 689
    if-eqz v4, :cond_18

    .line 690
    .line 691
    invoke-static {v3}, Lsa0;->a(Ljava/lang/String;)Ljava/util/Date;

    .line 692
    .line 693
    .line 694
    move-result-object v3

    .line 695
    move-object v9, v3

    .line 696
    goto :goto_f

    .line 697
    :cond_18
    const-string v4, "Last-Modified"

    .line 698
    .line 699
    invoke-static {v7, v4}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 700
    .line 701
    .line 702
    move-result v4

    .line 703
    if-eqz v4, :cond_19

    .line 704
    .line 705
    invoke-static {v3}, Lsa0;->a(Ljava/lang/String;)Ljava/util/Date;

    .line 706
    .line 707
    .line 708
    move-result-object v4

    .line 709
    move-object/from16 v25, v3

    .line 710
    .line 711
    move-object/from16 v22, v4

    .line 712
    .line 713
    goto :goto_f

    .line 714
    :cond_19
    const-string v4, "ETag"

    .line 715
    .line 716
    invoke-static {v7, v4}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 717
    .line 718
    .line 719
    move-result v4

    .line 720
    if-eqz v4, :cond_1a

    .line 721
    .line 722
    move-object/from16 v24, v3

    .line 723
    .line 724
    goto :goto_f

    .line 725
    :cond_1a
    const-string v4, "Age"

    .line 726
    .line 727
    invoke-static {v7, v4}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 728
    .line 729
    .line 730
    move-result v4

    .line 731
    if-eqz v4, :cond_1b

    .line 732
    .line 733
    const/4 v4, -0x1

    .line 734
    invoke-static {v4, v3}, Lh43;->x(ILjava/lang/String;)I

    .line 735
    .line 736
    .line 737
    move-result v27

    .line 738
    :cond_1b
    :goto_f
    add-int/lit8 v8, v8, 0x1

    .line 739
    .line 740
    move-wide/from16 v3, v29

    .line 741
    .line 742
    goto :goto_e

    .line 743
    :cond_1c
    move-wide/from16 v29, v3

    .line 744
    .line 745
    move/from16 v3, v27

    .line 746
    .line 747
    goto :goto_10

    .line 748
    :cond_1d
    move-wide/from16 v29, v3

    .line 749
    .line 750
    const/4 v3, -0x1

    .line 751
    const/4 v9, 0x0

    .line 752
    const-wide/16 v10, 0x0

    .line 753
    .line 754
    const-wide/16 v12, 0x0

    .line 755
    .line 756
    const/16 v22, 0x0

    .line 757
    .line 758
    const/16 v23, 0x0

    .line 759
    .line 760
    const/16 v24, 0x0

    .line 761
    .line 762
    const/16 v25, 0x0

    .line 763
    .line 764
    const/16 v26, 0x0

    .line 765
    .line 766
    :goto_10
    const-string v4, "If-None-Match"

    .line 767
    .line 768
    const-string v7, "If-Modified-Since"

    .line 769
    .line 770
    sget-object v8, Ljava/util/concurrent/TimeUnit;->SECONDS:Ljava/util/concurrent/TimeUnit;

    .line 771
    .line 772
    const/16 v14, 0xb

    .line 773
    .line 774
    if-nez v2, :cond_1e

    .line 775
    .line 776
    new-instance v3, Lmj3;

    .line 777
    .line 778
    const/4 v15, 0x0

    .line 779
    invoke-direct {v3, v6, v15, v14}, Lmj3;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 780
    .line 781
    .line 782
    :goto_11
    move-object/from16 v30, v5

    .line 783
    .line 784
    goto/16 :goto_1b

    .line 785
    .line 786
    :cond_1e
    iget-object v14, v6, Lgd2;->b:Ly41;

    .line 787
    .line 788
    iget-object v15, v6, Lgd2;->d:Lh31;

    .line 789
    .line 790
    iget-boolean v14, v14, Ly41;->a:Z

    .line 791
    .line 792
    if-eqz v14, :cond_1f

    .line 793
    .line 794
    iget-object v14, v2, Lqe2;->b0:Lb31;

    .line 795
    .line 796
    if-nez v14, :cond_1f

    .line 797
    .line 798
    new-instance v3, Lmj3;

    .line 799
    .line 800
    const/4 v4, 0x0

    .line 801
    const/16 v14, 0xb

    .line 802
    .line 803
    invoke-direct {v3, v6, v4, v14}, Lmj3;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 804
    .line 805
    .line 806
    goto :goto_11

    .line 807
    :cond_1f
    move-object/from16 v31, v9

    .line 808
    .line 809
    const/4 v9, 0x0

    .line 810
    const/16 v14, 0xb

    .line 811
    .line 812
    invoke-static {v2, v6}, Liw3;->b(Lqe2;Lgd2;)Z

    .line 813
    .line 814
    .line 815
    move-result v27

    .line 816
    if-nez v27, :cond_20

    .line 817
    .line 818
    new-instance v3, Lmj3;

    .line 819
    .line 820
    invoke-direct {v3, v6, v9, v14}, Lmj3;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 821
    .line 822
    .line 823
    goto :goto_11

    .line 824
    :cond_20
    iget-object v9, v6, Lgd2;->a:Lom;

    .line 825
    .line 826
    if-nez v9, :cond_21

    .line 827
    .line 828
    sget v9, Lom;->n:I

    .line 829
    .line 830
    iget-object v9, v6, Lgd2;->d:Lh31;

    .line 831
    .line 832
    invoke-static {v9}, Lfw3;->b(Lh31;)Lom;

    .line 833
    .line 834
    .line 835
    move-result-object v9

    .line 836
    iput-object v9, v6, Lgd2;->a:Lom;

    .line 837
    .line 838
    :cond_21
    iget-boolean v14, v9, Lom;->a:Z

    .line 839
    .line 840
    if-nez v14, :cond_35

    .line 841
    .line 842
    invoke-virtual {v15, v7}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 843
    .line 844
    .line 845
    move-result-object v14

    .line 846
    if-nez v14, :cond_35

    .line 847
    .line 848
    invoke-virtual {v15, v4}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 849
    .line 850
    .line 851
    move-result-object v14

    .line 852
    if-nez v14, :cond_35

    .line 853
    .line 854
    invoke-virtual {v2}, Lqe2;->d()Lom;

    .line 855
    .line 856
    .line 857
    move-result-object v14

    .line 858
    if-eqz v23, :cond_22

    .line 859
    .line 860
    invoke-virtual/range {v23 .. v23}, Ljava/util/Date;->getTime()J

    .line 861
    .line 862
    .line 863
    move-result-wide v33

    .line 864
    move-wide/from16 v35, v10

    .line 865
    .line 866
    sub-long v10, v12, v33

    .line 867
    .line 868
    move-wide/from16 v33, v12

    .line 869
    .line 870
    const-wide/16 v12, 0x0

    .line 871
    .line 872
    invoke-static {v12, v13, v10, v11}, Ljava/lang/Math;->max(JJ)J

    .line 873
    .line 874
    .line 875
    move-result-wide v10

    .line 876
    :goto_12
    const/4 v12, -0x1

    .line 877
    goto :goto_13

    .line 878
    :cond_22
    move-wide/from16 v35, v10

    .line 879
    .line 880
    move-wide/from16 v33, v12

    .line 881
    .line 882
    const-wide/16 v10, 0x0

    .line 883
    .line 884
    goto :goto_12

    .line 885
    :goto_13
    if-eq v3, v12, :cond_23

    .line 886
    .line 887
    int-to-long v12, v3

    .line 888
    invoke-virtual {v8, v12, v13}, Ljava/util/concurrent/TimeUnit;->toMillis(J)J

    .line 889
    .line 890
    .line 891
    move-result-wide v12

    .line 892
    invoke-static {v10, v11, v12, v13}, Ljava/lang/Math;->max(JJ)J

    .line 893
    .line 894
    .line 895
    move-result-wide v10

    .line 896
    :cond_23
    sub-long v12, v33, v35

    .line 897
    .line 898
    sub-long v29, v29, v33

    .line 899
    .line 900
    add-long/2addr v10, v12

    .line 901
    add-long v10, v10, v29

    .line 902
    .line 903
    invoke-virtual {v2}, Lqe2;->d()Lom;

    .line 904
    .line 905
    .line 906
    move-result-object v3

    .line 907
    iget v3, v3, Lom;->c:I

    .line 908
    .line 909
    const/4 v12, -0x1

    .line 910
    if-eq v3, v12, :cond_25

    .line 911
    .line 912
    int-to-long v12, v3

    .line 913
    invoke-virtual {v8, v12, v13}, Ljava/util/concurrent/TimeUnit;->toMillis(J)J

    .line 914
    .line 915
    .line 916
    move-result-wide v12

    .line 917
    :cond_24
    :goto_14
    const-wide/16 v20, 0x0

    .line 918
    .line 919
    goto :goto_17

    .line 920
    :cond_25
    if-eqz v31, :cond_27

    .line 921
    .line 922
    if-eqz v23, :cond_26

    .line 923
    .line 924
    invoke-virtual/range {v23 .. v23}, Ljava/util/Date;->getTime()J

    .line 925
    .line 926
    .line 927
    move-result-wide v12

    .line 928
    goto :goto_15

    .line 929
    :cond_26
    move-wide/from16 v12, v33

    .line 930
    .line 931
    :goto_15
    invoke-virtual/range {v31 .. v31}, Ljava/util/Date;->getTime()J

    .line 932
    .line 933
    .line 934
    move-result-wide v29

    .line 935
    sub-long v12, v29, v12

    .line 936
    .line 937
    const-wide/16 v20, 0x0

    .line 938
    .line 939
    cmp-long v3, v12, v20

    .line 940
    .line 941
    if-gtz v3, :cond_24

    .line 942
    .line 943
    const-wide/16 v12, 0x0

    .line 944
    .line 945
    goto :goto_14

    .line 946
    :cond_27
    if-eqz v22, :cond_2a

    .line 947
    .line 948
    iget-object v3, v2, Lqe2;->X:Lgd2;

    .line 949
    .line 950
    iget-object v3, v3, Lgd2;->b:Ly41;

    .line 951
    .line 952
    iget-object v3, v3, Ly41;->g:Ljava/util/ArrayList;

    .line 953
    .line 954
    if-nez v3, :cond_28

    .line 955
    .line 956
    const/4 v3, 0x0

    .line 957
    goto :goto_16

    .line 958
    :cond_28
    new-instance v12, Ljava/lang/StringBuilder;

    .line 959
    .line 960
    invoke-direct {v12}, Ljava/lang/StringBuilder;-><init>()V

    .line 961
    .line 962
    .line 963
    invoke-static {v3, v12}, Liw1;->B(Ljava/util/ArrayList;Ljava/lang/StringBuilder;)V

    .line 964
    .line 965
    .line 966
    invoke-virtual {v12}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 967
    .line 968
    .line 969
    move-result-object v3

    .line 970
    :goto_16
    if-nez v3, :cond_2a

    .line 971
    .line 972
    if-eqz v23, :cond_29

    .line 973
    .line 974
    invoke-virtual/range {v23 .. v23}, Ljava/util/Date;->getTime()J

    .line 975
    .line 976
    .line 977
    move-result-wide v12

    .line 978
    move-wide/from16 v35, v12

    .line 979
    .line 980
    :cond_29
    invoke-virtual/range {v22 .. v22}, Ljava/util/Date;->getTime()J

    .line 981
    .line 982
    .line 983
    move-result-wide v12

    .line 984
    sub-long v35, v35, v12

    .line 985
    .line 986
    const-wide/16 v20, 0x0

    .line 987
    .line 988
    cmp-long v3, v35, v20

    .line 989
    .line 990
    if-lez v3, :cond_2b

    .line 991
    .line 992
    const-wide/16 v12, 0xa

    .line 993
    .line 994
    div-long v12, v35, v12

    .line 995
    .line 996
    goto :goto_17

    .line 997
    :cond_2a
    const-wide/16 v20, 0x0

    .line 998
    .line 999
    :cond_2b
    move-wide/from16 v12, v20

    .line 1000
    .line 1001
    :goto_17
    iget v3, v9, Lom;->c:I

    .line 1002
    .line 1003
    move-object/from16 v29, v4

    .line 1004
    .line 1005
    const/4 v4, -0x1

    .line 1006
    move-object/from16 v30, v5

    .line 1007
    .line 1008
    if-eq v3, v4, :cond_2c

    .line 1009
    .line 1010
    int-to-long v4, v3

    .line 1011
    invoke-virtual {v8, v4, v5}, Ljava/util/concurrent/TimeUnit;->toMillis(J)J

    .line 1012
    .line 1013
    .line 1014
    move-result-wide v3

    .line 1015
    invoke-static {v12, v13, v3, v4}, Ljava/lang/Math;->min(JJ)J

    .line 1016
    .line 1017
    .line 1018
    move-result-wide v12

    .line 1019
    :cond_2c
    iget v3, v9, Lom;->i:I

    .line 1020
    .line 1021
    const/4 v4, -0x1

    .line 1022
    if-eq v3, v4, :cond_2d

    .line 1023
    .line 1024
    int-to-long v4, v3

    .line 1025
    invoke-virtual {v8, v4, v5}, Ljava/util/concurrent/TimeUnit;->toMillis(J)J

    .line 1026
    .line 1027
    .line 1028
    move-result-wide v3

    .line 1029
    goto :goto_18

    .line 1030
    :cond_2d
    move-wide/from16 v3, v20

    .line 1031
    .line 1032
    :goto_18
    iget-boolean v5, v14, Lom;->g:Z

    .line 1033
    .line 1034
    if-nez v5, :cond_2e

    .line 1035
    .line 1036
    iget v5, v9, Lom;->h:I

    .line 1037
    .line 1038
    const/4 v9, -0x1

    .line 1039
    if-eq v5, v9, :cond_2e

    .line 1040
    .line 1041
    move-wide/from16 v33, v3

    .line 1042
    .line 1043
    int-to-long v3, v5

    .line 1044
    invoke-virtual {v8, v3, v4}, Ljava/util/concurrent/TimeUnit;->toMillis(J)J

    .line 1045
    .line 1046
    .line 1047
    move-result-wide v8

    .line 1048
    goto :goto_19

    .line 1049
    :cond_2e
    move-wide/from16 v33, v3

    .line 1050
    .line 1051
    move-wide/from16 v8, v20

    .line 1052
    .line 1053
    :goto_19
    iget-boolean v3, v14, Lom;->a:Z

    .line 1054
    .line 1055
    if-nez v3, :cond_31

    .line 1056
    .line 1057
    add-long v3, v10, v33

    .line 1058
    .line 1059
    add-long/2addr v8, v12

    .line 1060
    cmp-long v5, v3, v8

    .line 1061
    .line 1062
    if-gez v5, :cond_31

    .line 1063
    .line 1064
    invoke-virtual {v2}, Lqe2;->h()Lpe2;

    .line 1065
    .line 1066
    .line 1067
    move-result-object v5

    .line 1068
    cmp-long v3, v3, v12

    .line 1069
    .line 1070
    if-ltz v3, :cond_2f

    .line 1071
    .line 1072
    const-string v3, "110 HttpURLConnection \"Response is stale\""

    .line 1073
    .line 1074
    const-string v4, "Warning"

    .line 1075
    .line 1076
    iget-object v7, v5, Lpe2;->f:Lg31;

    .line 1077
    .line 1078
    invoke-virtual {v7, v4, v3}, Lg31;->b(Ljava/lang/String;Ljava/lang/String;)V

    .line 1079
    .line 1080
    .line 1081
    :cond_2f
    const-wide/32 v3, 0x5265c00

    .line 1082
    .line 1083
    .line 1084
    cmp-long v3, v10, v3

    .line 1085
    .line 1086
    if-lez v3, :cond_30

    .line 1087
    .line 1088
    invoke-virtual {v2}, Lqe2;->d()Lom;

    .line 1089
    .line 1090
    .line 1091
    move-result-object v3

    .line 1092
    iget v3, v3, Lom;->c:I

    .line 1093
    .line 1094
    const/4 v4, -0x1

    .line 1095
    if-ne v3, v4, :cond_30

    .line 1096
    .line 1097
    if-nez v31, :cond_30

    .line 1098
    .line 1099
    const-string v3, "113 HttpURLConnection \"Heuristic expiration\""

    .line 1100
    .line 1101
    const-string v4, "Warning"

    .line 1102
    .line 1103
    iget-object v7, v5, Lpe2;->f:Lg31;

    .line 1104
    .line 1105
    invoke-virtual {v7, v4, v3}, Lg31;->b(Ljava/lang/String;Ljava/lang/String;)V

    .line 1106
    .line 1107
    .line 1108
    :cond_30
    new-instance v3, Lmj3;

    .line 1109
    .line 1110
    invoke-virtual {v5}, Lpe2;->a()Lqe2;

    .line 1111
    .line 1112
    .line 1113
    move-result-object v4

    .line 1114
    const/16 v14, 0xb

    .line 1115
    .line 1116
    const/4 v15, 0x0

    .line 1117
    invoke-direct {v3, v15, v4, v14}, Lmj3;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 1118
    .line 1119
    .line 1120
    goto :goto_1b

    .line 1121
    :cond_31
    if-eqz v24, :cond_32

    .line 1122
    .line 1123
    move-object/from16 v3, v24

    .line 1124
    .line 1125
    move-object/from16 v4, v29

    .line 1126
    .line 1127
    goto :goto_1a

    .line 1128
    :cond_32
    if-eqz v22, :cond_33

    .line 1129
    .line 1130
    move-object v4, v7

    .line 1131
    move-object/from16 v3, v25

    .line 1132
    .line 1133
    goto :goto_1a

    .line 1134
    :cond_33
    if-eqz v23, :cond_34

    .line 1135
    .line 1136
    move-object v4, v7

    .line 1137
    move-object/from16 v3, v26

    .line 1138
    .line 1139
    :goto_1a
    invoke-virtual {v15}, Lh31;->e()Lg31;

    .line 1140
    .line 1141
    .line 1142
    move-result-object v5

    .line 1143
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1144
    .line 1145
    .line 1146
    invoke-virtual {v5, v4, v3}, Lg31;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 1147
    .line 1148
    .line 1149
    invoke-virtual {v6}, Lgd2;->a()Led2;

    .line 1150
    .line 1151
    .line 1152
    move-result-object v3

    .line 1153
    invoke-virtual {v5}, Lg31;->e()Lh31;

    .line 1154
    .line 1155
    .line 1156
    move-result-object v4

    .line 1157
    invoke-virtual {v4}, Lh31;->e()Lg31;

    .line 1158
    .line 1159
    .line 1160
    move-result-object v4

    .line 1161
    iput-object v4, v3, Led2;->c:Lg31;

    .line 1162
    .line 1163
    invoke-virtual {v3}, Led2;->b()Lgd2;

    .line 1164
    .line 1165
    .line 1166
    move-result-object v3

    .line 1167
    new-instance v4, Lmj3;

    .line 1168
    .line 1169
    const/16 v14, 0xb

    .line 1170
    .line 1171
    invoke-direct {v4, v3, v2, v14}, Lmj3;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 1172
    .line 1173
    .line 1174
    move-object v3, v4

    .line 1175
    goto :goto_1b

    .line 1176
    :cond_34
    const/16 v14, 0xb

    .line 1177
    .line 1178
    new-instance v3, Lmj3;

    .line 1179
    .line 1180
    const/4 v15, 0x0

    .line 1181
    invoke-direct {v3, v6, v15, v14}, Lmj3;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 1182
    .line 1183
    .line 1184
    goto :goto_1b

    .line 1185
    :cond_35
    move-object/from16 v30, v5

    .line 1186
    .line 1187
    const/16 v14, 0xb

    .line 1188
    .line 1189
    const/4 v15, 0x0

    .line 1190
    new-instance v3, Lmj3;

    .line 1191
    .line 1192
    invoke-direct {v3, v6, v15, v14}, Lmj3;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 1193
    .line 1194
    .line 1195
    :goto_1b
    iget-object v4, v3, Lmj3;->X:Ljava/lang/Object;

    .line 1196
    .line 1197
    check-cast v4, Lgd2;

    .line 1198
    .line 1199
    if-eqz v4, :cond_37

    .line 1200
    .line 1201
    iget-object v4, v6, Lgd2;->a:Lom;

    .line 1202
    .line 1203
    if-nez v4, :cond_36

    .line 1204
    .line 1205
    sget v4, Lom;->n:I

    .line 1206
    .line 1207
    iget-object v4, v6, Lgd2;->d:Lh31;

    .line 1208
    .line 1209
    invoke-static {v4}, Lfw3;->b(Lh31;)Lom;

    .line 1210
    .line 1211
    .line 1212
    move-result-object v4

    .line 1213
    iput-object v4, v6, Lgd2;->a:Lom;

    .line 1214
    .line 1215
    :cond_36
    iget-boolean v4, v4, Lom;->j:Z

    .line 1216
    .line 1217
    if-eqz v4, :cond_37

    .line 1218
    .line 1219
    new-instance v3, Lmj3;

    .line 1220
    .line 1221
    const/16 v14, 0xb

    .line 1222
    .line 1223
    const/4 v15, 0x0

    .line 1224
    invoke-direct {v3, v15, v15, v14}, Lmj3;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 1225
    .line 1226
    .line 1227
    :cond_37
    iget-object v4, v3, Lmj3;->X:Ljava/lang/Object;

    .line 1228
    .line 1229
    check-cast v4, Lgd2;

    .line 1230
    .line 1231
    iget-object v3, v3, Lmj3;->Y:Ljava/lang/Object;

    .line 1232
    .line 1233
    check-cast v3, Lqe2;

    .line 1234
    .line 1235
    iget-object v5, v1, Lok;->b:Ljava/lang/Object;

    .line 1236
    .line 1237
    check-cast v5, Lnm;

    .line 1238
    .line 1239
    if-eqz v5, :cond_38

    .line 1240
    .line 1241
    monitor-enter v5

    .line 1242
    monitor-exit v5

    .line 1243
    :cond_38
    move-object/from16 v5, v30

    .line 1244
    .line 1245
    iget-object v6, v5, Ljb2;->X:Lwn0;

    .line 1246
    .line 1247
    if-nez v6, :cond_39

    .line 1248
    .line 1249
    sget-object v6, Lwn0;->NONE:Lwn0;

    .line 1250
    .line 1251
    :cond_39
    if-eqz v2, :cond_3a

    .line 1252
    .line 1253
    if-nez v3, :cond_3a

    .line 1254
    .line 1255
    iget-object v7, v2, Lqe2;->d0:Lte2;

    .line 1256
    .line 1257
    if-eqz v7, :cond_3a

    .line 1258
    .line 1259
    invoke-static {v7}, Lh43;->c(Ljava/io/Closeable;)V

    .line 1260
    .line 1261
    .line 1262
    :cond_3a
    if-nez v4, :cond_3d

    .line 1263
    .line 1264
    if-nez v3, :cond_3c

    .line 1265
    .line 1266
    new-instance v1, Ljava/util/ArrayList;

    .line 1267
    .line 1268
    const/16 v4, 0x14

    .line 1269
    .line 1270
    invoke-direct {v1, v4}, Ljava/util/ArrayList;-><init>(I)V

    .line 1271
    .line 1272
    .line 1273
    iget-object v0, v0, Lob2;->f:Lgd2;

    .line 1274
    .line 1275
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1276
    .line 1277
    .line 1278
    sget-object v35, Lc72;->Y:Lc72;

    .line 1279
    .line 1280
    const-string v36, "Unsatisfiable Request (only-if-cached)"

    .line 1281
    .line 1282
    sget-object v40, Lh43;->c:Lpb2;

    .line 1283
    .line 1284
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 1285
    .line 1286
    .line 1287
    move-result-wide v46

    .line 1288
    new-instance v2, Lh31;

    .line 1289
    .line 1290
    const/4 v4, 0x0

    .line 1291
    new-array v3, v4, [Ljava/lang/String;

    .line 1292
    .line 1293
    invoke-virtual {v1, v3}, Ljava/util/ArrayList;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 1294
    .line 1295
    .line 1296
    move-result-object v1

    .line 1297
    if-eqz v1, :cond_3b

    .line 1298
    .line 1299
    check-cast v1, [Ljava/lang/String;

    .line 1300
    .line 1301
    invoke-direct {v2, v1}, Lh31;-><init>([Ljava/lang/String;)V

    .line 1302
    .line 1303
    .line 1304
    new-instance v33, Lqe2;

    .line 1305
    .line 1306
    const/16 v37, 0x1f8

    .line 1307
    .line 1308
    const/16 v38, 0x0

    .line 1309
    .line 1310
    const/16 v41, 0x0

    .line 1311
    .line 1312
    const/16 v42, 0x0

    .line 1313
    .line 1314
    const/16 v43, 0x0

    .line 1315
    .line 1316
    const-wide/16 v44, -0x1

    .line 1317
    .line 1318
    const/16 v48, 0x0

    .line 1319
    .line 1320
    move-object/from16 v34, v0

    .line 1321
    .line 1322
    move-object/from16 v39, v2

    .line 1323
    .line 1324
    invoke-direct/range {v33 .. v48}, Lqe2;-><init>(Lgd2;Lc72;Ljava/lang/String;ILb31;Lh31;Lte2;Lqe2;Lqe2;Lqe2;JJLp4;)V

    .line 1325
    .line 1326
    .line 1327
    move-object/from16 v7, v33

    .line 1328
    .line 1329
    invoke-virtual {v6, v5, v7}, Lwn0;->satisfactionFailure(Lvm;Lqe2;)V

    .line 1330
    .line 1331
    .line 1332
    goto/16 :goto_25

    .line 1333
    .line 1334
    :cond_3b
    const-string v0, "null cannot be cast to non-null type kotlin.Array<T>"

    .line 1335
    .line 1336
    invoke-static {v0}, Lkk;->n(Ljava/lang/String;)V

    .line 1337
    .line 1338
    .line 1339
    goto/16 :goto_c

    .line 1340
    .line 1341
    :cond_3c
    invoke-virtual {v3}, Lqe2;->h()Lpe2;

    .line 1342
    .line 1343
    .line 1344
    move-result-object v0

    .line 1345
    invoke-static {v3}, Lgw3;->e(Lqe2;)Lqe2;

    .line 1346
    .line 1347
    .line 1348
    move-result-object v1

    .line 1349
    const-string v2, "cacheResponse"

    .line 1350
    .line 1351
    invoke-static {v2, v1}, Lpe2;->b(Ljava/lang/String;Lqe2;)V

    .line 1352
    .line 1353
    .line 1354
    iput-object v1, v0, Lpe2;->i:Lqe2;

    .line 1355
    .line 1356
    invoke-virtual {v0}, Lpe2;->a()Lqe2;

    .line 1357
    .line 1358
    .line 1359
    move-result-object v7

    .line 1360
    invoke-virtual {v6, v5, v7}, Lwn0;->cacheHit(Lvm;Lqe2;)V

    .line 1361
    .line 1362
    .line 1363
    goto/16 :goto_25

    .line 1364
    .line 1365
    :cond_3d
    if-eqz v3, :cond_3e

    .line 1366
    .line 1367
    invoke-virtual {v6, v5, v3}, Lwn0;->cacheConditionalHit(Lvm;Lqe2;)V

    .line 1368
    .line 1369
    .line 1370
    goto :goto_1c

    .line 1371
    :cond_3e
    iget-object v0, v1, Lok;->b:Ljava/lang/Object;

    .line 1372
    .line 1373
    check-cast v0, Lnm;

    .line 1374
    .line 1375
    if-eqz v0, :cond_3f

    .line 1376
    .line 1377
    invoke-virtual {v6, v5}, Lwn0;->cacheMiss(Lvm;)V

    .line 1378
    .line 1379
    .line 1380
    :cond_3f
    :goto_1c
    :try_start_b
    move-object/from16 v0, p1

    .line 1381
    .line 1382
    check-cast v0, Lob2;

    .line 1383
    .line 1384
    invoke-virtual {v0, v4}, Lob2;->b(Lgd2;)Lqe2;

    .line 1385
    .line 1386
    .line 1387
    move-result-object v0
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_2

    .line 1388
    if-eqz v3, :cond_4a

    .line 1389
    .line 1390
    iget v2, v0, Lqe2;->a0:I

    .line 1391
    .line 1392
    const/16 v7, 0x130

    .line 1393
    .line 1394
    if-ne v2, v7, :cond_49

    .line 1395
    .line 1396
    invoke-virtual {v3}, Lqe2;->h()Lpe2;

    .line 1397
    .line 1398
    .line 1399
    move-result-object v2

    .line 1400
    iget-object v4, v3, Lqe2;->c0:Lh31;

    .line 1401
    .line 1402
    iget-object v7, v0, Lqe2;->c0:Lh31;

    .line 1403
    .line 1404
    new-instance v8, Ljava/util/ArrayList;

    .line 1405
    .line 1406
    const/16 v9, 0x14

    .line 1407
    .line 1408
    invoke-direct {v8, v9}, Ljava/util/ArrayList;-><init>(I)V

    .line 1409
    .line 1410
    .line 1411
    invoke-virtual {v4}, Lh31;->size()I

    .line 1412
    .line 1413
    .line 1414
    move-result v9

    .line 1415
    const/4 v10, 0x0

    .line 1416
    :goto_1d
    if-ge v10, v9, :cond_43

    .line 1417
    .line 1418
    invoke-virtual {v4, v10}, Lh31;->c(I)Ljava/lang/String;

    .line 1419
    .line 1420
    .line 1421
    move-result-object v11

    .line 1422
    invoke-virtual {v4, v10}, Lh31;->f(I)Ljava/lang/String;

    .line 1423
    .line 1424
    .line 1425
    move-result-object v12

    .line 1426
    const-string v13, "Warning"

    .line 1427
    .line 1428
    invoke-virtual {v13, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1429
    .line 1430
    .line 1431
    move-result v13

    .line 1432
    if-eqz v13, :cond_40

    .line 1433
    .line 1434
    const-string v13, "1"

    .line 1435
    .line 1436
    const/4 v14, 0x0

    .line 1437
    invoke-static {v12, v13, v14}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 1438
    .line 1439
    .line 1440
    move-result v13

    .line 1441
    if-nez v13, :cond_42

    .line 1442
    .line 1443
    :cond_40
    const-string v13, "Content-Length"

    .line 1444
    .line 1445
    invoke-virtual {v13, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1446
    .line 1447
    .line 1448
    move-result v13

    .line 1449
    if-nez v13, :cond_41

    .line 1450
    .line 1451
    const-string v13, "Content-Encoding"

    .line 1452
    .line 1453
    invoke-virtual {v13, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1454
    .line 1455
    .line 1456
    move-result v13

    .line 1457
    if-nez v13, :cond_41

    .line 1458
    .line 1459
    const-string v13, "Content-Type"

    .line 1460
    .line 1461
    invoke-virtual {v13, v11}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1462
    .line 1463
    .line 1464
    move-result v13

    .line 1465
    if-nez v13, :cond_41

    .line 1466
    .line 1467
    invoke-static {v11}, Lgw3;->b(Ljava/lang/String;)Z

    .line 1468
    .line 1469
    .line 1470
    move-result v13

    .line 1471
    if-eqz v13, :cond_41

    .line 1472
    .line 1473
    invoke-virtual {v7, v11}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 1474
    .line 1475
    .line 1476
    move-result-object v13

    .line 1477
    if-nez v13, :cond_42

    .line 1478
    .line 1479
    :cond_41
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1480
    .line 1481
    .line 1482
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1483
    .line 1484
    .line 1485
    invoke-virtual {v8, v11}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1486
    .line 1487
    .line 1488
    invoke-static {v12}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 1489
    .line 1490
    .line 1491
    move-result-object v11

    .line 1492
    invoke-virtual {v11}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 1493
    .line 1494
    .line 1495
    move-result-object v11

    .line 1496
    invoke-virtual {v8, v11}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1497
    .line 1498
    .line 1499
    :cond_42
    add-int/lit8 v10, v10, 0x1

    .line 1500
    .line 1501
    goto :goto_1d

    .line 1502
    :cond_43
    invoke-virtual {v7}, Lh31;->size()I

    .line 1503
    .line 1504
    .line 1505
    move-result v4

    .line 1506
    const/4 v9, 0x0

    .line 1507
    :goto_1e
    if-ge v9, v4, :cond_45

    .line 1508
    .line 1509
    invoke-virtual {v7, v9}, Lh31;->c(I)Ljava/lang/String;

    .line 1510
    .line 1511
    .line 1512
    move-result-object v10

    .line 1513
    const-string v11, "Content-Length"

    .line 1514
    .line 1515
    invoke-virtual {v11, v10}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1516
    .line 1517
    .line 1518
    move-result v11

    .line 1519
    if-nez v11, :cond_44

    .line 1520
    .line 1521
    const-string v11, "Content-Encoding"

    .line 1522
    .line 1523
    invoke-virtual {v11, v10}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1524
    .line 1525
    .line 1526
    move-result v11

    .line 1527
    if-nez v11, :cond_44

    .line 1528
    .line 1529
    const-string v11, "Content-Type"

    .line 1530
    .line 1531
    invoke-virtual {v11, v10}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 1532
    .line 1533
    .line 1534
    move-result v11

    .line 1535
    if-nez v11, :cond_44

    .line 1536
    .line 1537
    invoke-static {v10}, Lgw3;->b(Ljava/lang/String;)Z

    .line 1538
    .line 1539
    .line 1540
    move-result v11

    .line 1541
    if-eqz v11, :cond_44

    .line 1542
    .line 1543
    invoke-virtual {v7, v9}, Lh31;->f(I)Ljava/lang/String;

    .line 1544
    .line 1545
    .line 1546
    move-result-object v11

    .line 1547
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1548
    .line 1549
    .line 1550
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1551
    .line 1552
    .line 1553
    invoke-virtual {v8, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1554
    .line 1555
    .line 1556
    invoke-static {v11}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 1557
    .line 1558
    .line 1559
    move-result-object v10

    .line 1560
    invoke-virtual {v10}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 1561
    .line 1562
    .line 1563
    move-result-object v10

    .line 1564
    invoke-virtual {v8, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1565
    .line 1566
    .line 1567
    :cond_44
    add-int/lit8 v9, v9, 0x1

    .line 1568
    .line 1569
    goto :goto_1e

    .line 1570
    :cond_45
    new-instance v4, Lh31;

    .line 1571
    .line 1572
    const/4 v14, 0x0

    .line 1573
    new-array v7, v14, [Ljava/lang/String;

    .line 1574
    .line 1575
    invoke-virtual {v8, v7}, Ljava/util/ArrayList;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 1576
    .line 1577
    .line 1578
    move-result-object v7

    .line 1579
    if-eqz v7, :cond_48

    .line 1580
    .line 1581
    check-cast v7, [Ljava/lang/String;

    .line 1582
    .line 1583
    invoke-direct {v4, v7}, Lh31;-><init>([Ljava/lang/String;)V

    .line 1584
    .line 1585
    .line 1586
    invoke-virtual {v4}, Lh31;->e()Lg31;

    .line 1587
    .line 1588
    .line 1589
    move-result-object v4

    .line 1590
    iput-object v4, v2, Lpe2;->f:Lg31;

    .line 1591
    .line 1592
    iget-wide v7, v0, Lqe2;->h0:J

    .line 1593
    .line 1594
    iput-wide v7, v2, Lpe2;->k:J

    .line 1595
    .line 1596
    iget-wide v7, v0, Lqe2;->i0:J

    .line 1597
    .line 1598
    iput-wide v7, v2, Lpe2;->l:J

    .line 1599
    .line 1600
    invoke-static {v3}, Lgw3;->e(Lqe2;)Lqe2;

    .line 1601
    .line 1602
    .line 1603
    move-result-object v4

    .line 1604
    const-string v7, "cacheResponse"

    .line 1605
    .line 1606
    invoke-static {v7, v4}, Lpe2;->b(Ljava/lang/String;Lqe2;)V

    .line 1607
    .line 1608
    .line 1609
    iput-object v4, v2, Lpe2;->i:Lqe2;

    .line 1610
    .line 1611
    invoke-static {v0}, Lgw3;->e(Lqe2;)Lqe2;

    .line 1612
    .line 1613
    .line 1614
    move-result-object v4

    .line 1615
    const-string v7, "networkResponse"

    .line 1616
    .line 1617
    invoke-static {v7, v4}, Lpe2;->b(Ljava/lang/String;Lqe2;)V

    .line 1618
    .line 1619
    .line 1620
    iput-object v4, v2, Lpe2;->h:Lqe2;

    .line 1621
    .line 1622
    invoke-virtual {v2}, Lpe2;->a()Lqe2;

    .line 1623
    .line 1624
    .line 1625
    move-result-object v2

    .line 1626
    iget-object v0, v0, Lqe2;->d0:Lte2;

    .line 1627
    .line 1628
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1629
    .line 1630
    .line 1631
    invoke-virtual {v0}, Lte2;->close()V

    .line 1632
    .line 1633
    .line 1634
    iget-object v0, v1, Lok;->b:Ljava/lang/Object;

    .line 1635
    .line 1636
    check-cast v0, Lnm;

    .line 1637
    .line 1638
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1639
    .line 1640
    .line 1641
    monitor-enter v0

    .line 1642
    monitor-exit v0

    .line 1643
    iget-object v0, v1, Lok;->b:Ljava/lang/Object;

    .line 1644
    .line 1645
    check-cast v0, Lnm;

    .line 1646
    .line 1647
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1648
    .line 1649
    .line 1650
    new-instance v0, Lkm;

    .line 1651
    .line 1652
    invoke-direct {v0, v2}, Lkm;-><init>(Lqe2;)V

    .line 1653
    .line 1654
    .line 1655
    iget-object v1, v3, Lqe2;->d0:Lte2;

    .line 1656
    .line 1657
    if-eqz v1, :cond_47

    .line 1658
    .line 1659
    check-cast v1, Ljm;

    .line 1660
    .line 1661
    iget-object v1, v1, Ljm;->X:Lvf0;

    .line 1662
    .line 1663
    :try_start_c
    iget-object v3, v1, Lvf0;->Z:Lxf0;

    .line 1664
    .line 1665
    iget-object v4, v1, Lvf0;->W:Ljava/lang/String;

    .line 1666
    .line 1667
    iget-wide v7, v1, Lvf0;->X:J

    .line 1668
    .line 1669
    invoke-virtual {v3, v4, v7, v8}, Lxf0;->h(Ljava/lang/String;J)Lsf0;

    .line 1670
    .line 1671
    .line 1672
    move-result-object v7
    :try_end_c
    .catch Ljava/io/IOException; {:try_start_c .. :try_end_c} :catch_4

    .line 1673
    if-eqz v7, :cond_46

    .line 1674
    .line 1675
    :try_start_d
    invoke-virtual {v0, v7}, Lkm;->c(Lsf0;)V

    .line 1676
    .line 1677
    .line 1678
    invoke-virtual {v7}, Lsf0;->e()V
    :try_end_d
    .catch Ljava/io/IOException; {:try_start_d .. :try_end_d} :catch_5

    .line 1679
    .line 1680
    .line 1681
    goto :goto_1f

    .line 1682
    :catch_4
    const/4 v7, 0x0

    .line 1683
    :catch_5
    if-eqz v7, :cond_46

    .line 1684
    .line 1685
    :try_start_e
    invoke-virtual {v7}, Lsf0;->a()V
    :try_end_e
    .catch Ljava/io/IOException; {:try_start_e .. :try_end_e} :catch_6

    .line 1686
    .line 1687
    .line 1688
    :catch_6
    :cond_46
    :goto_1f
    invoke-virtual {v6, v5, v2}, Lwn0;->cacheHit(Lvm;Lqe2;)V

    .line 1689
    .line 1690
    .line 1691
    move-object v7, v2

    .line 1692
    goto/16 :goto_25

    .line 1693
    .line 1694
    :cond_47
    const-string v0, "null cannot be cast to non-null type okhttp3.Cache.CacheResponseBody"

    .line 1695
    .line 1696
    invoke-static {v0}, Lkk;->n(Ljava/lang/String;)V

    .line 1697
    .line 1698
    .line 1699
    goto/16 :goto_c

    .line 1700
    .line 1701
    :cond_48
    const-string v0, "null cannot be cast to non-null type kotlin.Array<T>"

    .line 1702
    .line 1703
    invoke-static {v0}, Lkk;->n(Ljava/lang/String;)V

    .line 1704
    .line 1705
    .line 1706
    goto/16 :goto_c

    .line 1707
    .line 1708
    :cond_49
    iget-object v2, v3, Lqe2;->d0:Lte2;

    .line 1709
    .line 1710
    if-eqz v2, :cond_4a

    .line 1711
    .line 1712
    invoke-static {v2}, Lh43;->c(Ljava/io/Closeable;)V

    .line 1713
    .line 1714
    .line 1715
    :cond_4a
    invoke-virtual {v0}, Lqe2;->h()Lpe2;

    .line 1716
    .line 1717
    .line 1718
    move-result-object v2

    .line 1719
    invoke-static {v3}, Lgw3;->e(Lqe2;)Lqe2;

    .line 1720
    .line 1721
    .line 1722
    move-result-object v7

    .line 1723
    const-string v8, "cacheResponse"

    .line 1724
    .line 1725
    invoke-static {v8, v7}, Lpe2;->b(Ljava/lang/String;Lqe2;)V

    .line 1726
    .line 1727
    .line 1728
    iput-object v7, v2, Lpe2;->i:Lqe2;

    .line 1729
    .line 1730
    invoke-static {v0}, Lgw3;->e(Lqe2;)Lqe2;

    .line 1731
    .line 1732
    .line 1733
    move-result-object v0

    .line 1734
    const-string v7, "networkResponse"

    .line 1735
    .line 1736
    invoke-static {v7, v0}, Lpe2;->b(Ljava/lang/String;Lqe2;)V

    .line 1737
    .line 1738
    .line 1739
    iput-object v0, v2, Lpe2;->h:Lqe2;

    .line 1740
    .line 1741
    invoke-virtual {v2}, Lpe2;->a()Lqe2;

    .line 1742
    .line 1743
    .line 1744
    move-result-object v0

    .line 1745
    iget-object v2, v1, Lok;->b:Ljava/lang/Object;

    .line 1746
    .line 1747
    check-cast v2, Lnm;

    .line 1748
    .line 1749
    if-eqz v2, :cond_51

    .line 1750
    .line 1751
    invoke-static {v0}, Lv41;->a(Lqe2;)Z

    .line 1752
    .line 1753
    .line 1754
    move-result v2

    .line 1755
    if-eqz v2, :cond_4f

    .line 1756
    .line 1757
    invoke-static {v0, v4}, Liw3;->b(Lqe2;Lgd2;)Z

    .line 1758
    .line 1759
    .line 1760
    move-result v2

    .line 1761
    if-eqz v2, :cond_4f

    .line 1762
    .line 1763
    iget-object v1, v1, Lok;->b:Ljava/lang/Object;

    .line 1764
    .line 1765
    check-cast v1, Lnm;

    .line 1766
    .line 1767
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1768
    .line 1769
    .line 1770
    iget-object v2, v0, Lqe2;->X:Lgd2;

    .line 1771
    .line 1772
    iget-object v4, v2, Lgd2;->c:Ljava/lang/String;

    .line 1773
    .line 1774
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1775
    .line 1776
    .line 1777
    const-string v7, "POST"

    .line 1778
    .line 1779
    invoke-virtual {v4, v7}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 1780
    .line 1781
    .line 1782
    move-result v7

    .line 1783
    if-nez v7, :cond_4b

    .line 1784
    .line 1785
    const-string v7, "PATCH"

    .line 1786
    .line 1787
    invoke-virtual {v4, v7}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 1788
    .line 1789
    .line 1790
    move-result v7

    .line 1791
    if-nez v7, :cond_4b

    .line 1792
    .line 1793
    const-string v7, "PUT"

    .line 1794
    .line 1795
    invoke-virtual {v4, v7}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 1796
    .line 1797
    .line 1798
    move-result v7

    .line 1799
    if-nez v7, :cond_4b

    .line 1800
    .line 1801
    const-string v7, "DELETE"

    .line 1802
    .line 1803
    invoke-virtual {v4, v7}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 1804
    .line 1805
    .line 1806
    move-result v7

    .line 1807
    if-nez v7, :cond_4b

    .line 1808
    .line 1809
    const-string v7, "MOVE"

    .line 1810
    .line 1811
    invoke-virtual {v4, v7}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 1812
    .line 1813
    .line 1814
    move-result v7

    .line 1815
    if-nez v7, :cond_4b

    .line 1816
    .line 1817
    const-string v7, "GET"

    .line 1818
    .line 1819
    invoke-virtual {v4, v7}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 1820
    .line 1821
    .line 1822
    move-result v4

    .line 1823
    if-eqz v4, :cond_4c

    .line 1824
    .line 1825
    iget-object v4, v0, Lqe2;->c0:Lh31;

    .line 1826
    .line 1827
    invoke-static {v4}, Lew3;->d(Lh31;)Ljava/util/Set;

    .line 1828
    .line 1829
    .line 1830
    move-result-object v4

    .line 1831
    const-string v7, "*"

    .line 1832
    .line 1833
    invoke-interface {v4, v7}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 1834
    .line 1835
    .line 1836
    move-result v4

    .line 1837
    if-nez v4, :cond_4c

    .line 1838
    .line 1839
    new-instance v4, Lkm;

    .line 1840
    .line 1841
    invoke-direct {v4, v0}, Lkm;-><init>(Lqe2;)V

    .line 1842
    .line 1843
    .line 1844
    :try_start_f
    iget-object v7, v1, Lnm;->W:Lxf0;

    .line 1845
    .line 1846
    iget-object v2, v2, Lgd2;->b:Ly41;

    .line 1847
    .line 1848
    invoke-static {v2}, Lew3;->b(Ly41;)Ljava/lang/String;

    .line 1849
    .line 1850
    .line 1851
    move-result-object v2

    .line 1852
    sget-object v8, Lxf0;->o0:Ltc2;

    .line 1853
    .line 1854
    const-wide/16 v8, -0x1

    .line 1855
    .line 1856
    invoke-virtual {v7, v2, v8, v9}, Lxf0;->h(Ljava/lang/String;J)Lsf0;

    .line 1857
    .line 1858
    .line 1859
    move-result-object v2
    :try_end_f
    .catch Ljava/io/IOException; {:try_start_f .. :try_end_f} :catch_7

    .line 1860
    if-eqz v2, :cond_4c

    .line 1861
    .line 1862
    :try_start_10
    invoke-virtual {v4, v2}, Lkm;->c(Lsf0;)V

    .line 1863
    .line 1864
    .line 1865
    new-instance v4, Lmm;

    .line 1866
    .line 1867
    invoke-direct {v4, v1, v2}, Lmm;-><init>(Lnm;Lsf0;)V
    :try_end_10
    .catch Ljava/io/IOException; {:try_start_10 .. :try_end_10} :catch_8

    .line 1868
    .line 1869
    .line 1870
    goto :goto_21

    .line 1871
    :catch_7
    const/4 v2, 0x0

    .line 1872
    :catch_8
    if-eqz v2, :cond_4c

    .line 1873
    .line 1874
    :try_start_11
    invoke-virtual {v2}, Lsf0;->a()V

    .line 1875
    .line 1876
    .line 1877
    goto :goto_20

    .line 1878
    :cond_4b
    invoke-virtual {v1, v2}, Lnm;->d(Lgd2;)V
    :try_end_11
    .catch Ljava/io/IOException; {:try_start_11 .. :try_end_11} :catch_9

    .line 1879
    .line 1880
    .line 1881
    :catch_9
    :cond_4c
    :goto_20
    const/4 v4, 0x0

    .line 1882
    :goto_21
    if-nez v4, :cond_4d

    .line 1883
    .line 1884
    :goto_22
    move-object v7, v0

    .line 1885
    goto :goto_24

    .line 1886
    :cond_4d
    iget-object v1, v4, Lmm;->c:Ljava/lang/Object;

    .line 1887
    .line 1888
    check-cast v1, Llm;

    .line 1889
    .line 1890
    iget-object v2, v0, Lqe2;->d0:Lte2;

    .line 1891
    .line 1892
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1893
    .line 1894
    .line 1895
    invoke-virtual {v2}, Lte2;->source()Ltl;

    .line 1896
    .line 1897
    .line 1898
    move-result-object v2

    .line 1899
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1900
    .line 1901
    .line 1902
    new-instance v7, Leb2;

    .line 1903
    .line 1904
    invoke-direct {v7, v1}, Leb2;-><init>(Lcn2;)V

    .line 1905
    .line 1906
    .line 1907
    new-instance v1, Lpm;

    .line 1908
    .line 1909
    invoke-direct {v1, v2, v4, v7}, Lpm;-><init>(Ltl;Lmm;Leb2;)V

    .line 1910
    .line 1911
    .line 1912
    const-string v2, "Content-Type"

    .line 1913
    .line 1914
    iget-object v4, v0, Lqe2;->c0:Lh31;

    .line 1915
    .line 1916
    invoke-virtual {v4, v2}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 1917
    .line 1918
    .line 1919
    move-result-object v2

    .line 1920
    if-eqz v2, :cond_4e

    .line 1921
    .line 1922
    move-object v7, v2

    .line 1923
    goto :goto_23

    .line 1924
    :cond_4e
    const/4 v7, 0x0

    .line 1925
    :goto_23
    iget-object v2, v0, Lqe2;->d0:Lte2;

    .line 1926
    .line 1927
    invoke-virtual {v2}, Lte2;->contentLength()J

    .line 1928
    .line 1929
    .line 1930
    move-result-wide v8

    .line 1931
    invoke-virtual {v0}, Lqe2;->h()Lpe2;

    .line 1932
    .line 1933
    .line 1934
    move-result-object v0

    .line 1935
    new-instance v2, Lpb2;

    .line 1936
    .line 1937
    new-instance v4, Lfb2;

    .line 1938
    .line 1939
    invoke-direct {v4, v1}, Lfb2;-><init>(Lsn2;)V

    .line 1940
    .line 1941
    .line 1942
    invoke-direct {v2, v7, v8, v9, v4}, Lpb2;-><init>(Ljava/lang/String;JLfb2;)V

    .line 1943
    .line 1944
    .line 1945
    iput-object v2, v0, Lpe2;->g:Lte2;

    .line 1946
    .line 1947
    invoke-virtual {v0}, Lpe2;->a()Lqe2;

    .line 1948
    .line 1949
    .line 1950
    move-result-object v0

    .line 1951
    goto :goto_22

    .line 1952
    :goto_24
    if-eqz v3, :cond_52

    .line 1953
    .line 1954
    invoke-virtual {v6, v5}, Lwn0;->cacheMiss(Lvm;)V

    .line 1955
    .line 1956
    .line 1957
    goto :goto_25

    .line 1958
    :cond_4f
    iget-object v2, v4, Lgd2;->c:Ljava/lang/String;

    .line 1959
    .line 1960
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1961
    .line 1962
    .line 1963
    const-string v3, "POST"

    .line 1964
    .line 1965
    invoke-virtual {v2, v3}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 1966
    .line 1967
    .line 1968
    move-result v3

    .line 1969
    if-nez v3, :cond_50

    .line 1970
    .line 1971
    const-string v3, "PATCH"

    .line 1972
    .line 1973
    invoke-virtual {v2, v3}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 1974
    .line 1975
    .line 1976
    move-result v3

    .line 1977
    if-nez v3, :cond_50

    .line 1978
    .line 1979
    const-string v3, "PUT"

    .line 1980
    .line 1981
    invoke-virtual {v2, v3}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 1982
    .line 1983
    .line 1984
    move-result v3

    .line 1985
    if-nez v3, :cond_50

    .line 1986
    .line 1987
    const-string v3, "DELETE"

    .line 1988
    .line 1989
    invoke-virtual {v2, v3}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 1990
    .line 1991
    .line 1992
    move-result v3

    .line 1993
    if-nez v3, :cond_50

    .line 1994
    .line 1995
    const-string v3, "MOVE"

    .line 1996
    .line 1997
    invoke-virtual {v2, v3}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 1998
    .line 1999
    .line 2000
    move-result v2

    .line 2001
    if-eqz v2, :cond_51

    .line 2002
    .line 2003
    :cond_50
    :try_start_12
    iget-object v1, v1, Lok;->b:Ljava/lang/Object;

    .line 2004
    .line 2005
    check-cast v1, Lnm;

    .line 2006
    .line 2007
    invoke-virtual {v1, v4}, Lnm;->d(Lgd2;)V
    :try_end_12
    .catch Ljava/io/IOException; {:try_start_12 .. :try_end_12} :catch_a

    .line 2008
    .line 2009
    .line 2010
    :catch_a
    :cond_51
    move-object v7, v0

    .line 2011
    :cond_52
    :goto_25
    return-object v7

    .line 2012
    :catchall_2
    move-exception v0

    .line 2013
    if-eqz v2, :cond_53

    .line 2014
    .line 2015
    iget-object v1, v2, Lqe2;->d0:Lte2;

    .line 2016
    .line 2017
    if-eqz v1, :cond_53

    .line 2018
    .line 2019
    invoke-static {v1}, Lh43;->c(Ljava/io/Closeable;)V

    .line 2020
    .line 2021
    .line 2022
    :cond_53
    throw v0

    .line 2023
    :pswitch_1
    const-string v0, "Content-Encoding"

    .line 2024
    .line 2025
    const-string v2, "User-Agent"

    .line 2026
    .line 2027
    iget-object v1, v1, Lok;->b:Ljava/lang/Object;

    .line 2028
    .line 2029
    check-cast v1, Lz60;

    .line 2030
    .line 2031
    const-string v3, "gzip"

    .line 2032
    .line 2033
    const-string v4, "Accept-Encoding"

    .line 2034
    .line 2035
    const-string v5, "Connection"

    .line 2036
    .line 2037
    const-string v6, "Host"

    .line 2038
    .line 2039
    const-string v7, "Transfer-Encoding"

    .line 2040
    .line 2041
    const-string v8, "Content-Type"

    .line 2042
    .line 2043
    const-string v9, "Content-Length"

    .line 2044
    .line 2045
    move-object/from16 v10, p1

    .line 2046
    .line 2047
    check-cast v10, Lob2;

    .line 2048
    .line 2049
    iget-object v11, v10, Lob2;->f:Lgd2;

    .line 2050
    .line 2051
    invoke-virtual {v11}, Lgd2;->a()Led2;

    .line 2052
    .line 2053
    .line 2054
    move-result-object v12

    .line 2055
    iget-object v13, v11, Lgd2;->b:Ly41;

    .line 2056
    .line 2057
    iget-object v14, v11, Lgd2;->d:Lh31;

    .line 2058
    .line 2059
    iget-object v15, v11, Lgd2;->e:Lld2;

    .line 2060
    .line 2061
    if-eqz v15, :cond_56

    .line 2062
    .line 2063
    move-object/from16 v16, v15

    .line 2064
    .line 2065
    invoke-virtual/range {v16 .. v16}, Lld2;->contentType()Lhq1;

    .line 2066
    .line 2067
    .line 2068
    move-result-object v15

    .line 2069
    if-eqz v15, :cond_54

    .line 2070
    .line 2071
    iget-object v15, v15, Lhq1;->a:Ljava/lang/String;

    .line 2072
    .line 2073
    invoke-virtual {v12, v8, v15}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 2074
    .line 2075
    .line 2076
    :cond_54
    invoke-virtual/range {v16 .. v16}, Lld2;->contentLength()J

    .line 2077
    .line 2078
    .line 2079
    move-result-wide v15

    .line 2080
    const-wide/16 v18, -0x1

    .line 2081
    .line 2082
    cmp-long v20, v15, v18

    .line 2083
    .line 2084
    if-eqz v20, :cond_55

    .line 2085
    .line 2086
    invoke-static/range {v15 .. v16}, Ljava/lang/String;->valueOf(J)Ljava/lang/String;

    .line 2087
    .line 2088
    .line 2089
    move-result-object v15

    .line 2090
    invoke-virtual {v12, v9, v15}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 2091
    .line 2092
    .line 2093
    iget-object v15, v12, Led2;->c:Lg31;

    .line 2094
    .line 2095
    invoke-virtual {v15, v7}, Lg31;->g(Ljava/lang/String;)V

    .line 2096
    .line 2097
    .line 2098
    goto :goto_26

    .line 2099
    :cond_55
    const-string v15, "chunked"

    .line 2100
    .line 2101
    invoke-virtual {v12, v7, v15}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 2102
    .line 2103
    .line 2104
    iget-object v7, v12, Led2;->c:Lg31;

    .line 2105
    .line 2106
    invoke-virtual {v7, v9}, Lg31;->g(Ljava/lang/String;)V

    .line 2107
    .line 2108
    .line 2109
    :cond_56
    :goto_26
    invoke-virtual {v14, v6}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 2110
    .line 2111
    .line 2112
    move-result-object v7

    .line 2113
    if-nez v7, :cond_57

    .line 2114
    .line 2115
    const/4 v7, 0x0

    .line 2116
    invoke-static {v13, v7}, Lh43;->v(Ly41;Z)Ljava/lang/String;

    .line 2117
    .line 2118
    .line 2119
    move-result-object v15

    .line 2120
    invoke-virtual {v12, v6, v15}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 2121
    .line 2122
    .line 2123
    goto :goto_27

    .line 2124
    :cond_57
    const/4 v7, 0x0

    .line 2125
    :goto_27
    invoke-virtual {v14, v5}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 2126
    .line 2127
    .line 2128
    move-result-object v6

    .line 2129
    if-nez v6, :cond_58

    .line 2130
    .line 2131
    const-string v6, "Keep-Alive"

    .line 2132
    .line 2133
    invoke-virtual {v12, v5, v6}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 2134
    .line 2135
    .line 2136
    :cond_58
    invoke-virtual {v14, v4}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 2137
    .line 2138
    .line 2139
    move-result-object v5

    .line 2140
    if-nez v5, :cond_59

    .line 2141
    .line 2142
    const-string v5, "Range"

    .line 2143
    .line 2144
    invoke-virtual {v14, v5}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 2145
    .line 2146
    .line 2147
    move-result-object v5

    .line 2148
    if-nez v5, :cond_59

    .line 2149
    .line 2150
    invoke-virtual {v12, v4, v3}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 2151
    .line 2152
    .line 2153
    const/4 v5, 0x1

    .line 2154
    goto :goto_28

    .line 2155
    :cond_59
    move v5, v7

    .line 2156
    :goto_28
    invoke-interface {v1, v13}, Lz60;->loadForRequest(Ly41;)Ljava/util/List;

    .line 2157
    .line 2158
    .line 2159
    move-result-object v4

    .line 2160
    invoke-interface {v4}, Ljava/util/Collection;->isEmpty()Z

    .line 2161
    .line 2162
    .line 2163
    move-result v6

    .line 2164
    if-nez v6, :cond_5d

    .line 2165
    .line 2166
    const-string v6, "Cookie"

    .line 2167
    .line 2168
    new-instance v15, Ljava/lang/StringBuilder;

    .line 2169
    .line 2170
    invoke-direct {v15}, Ljava/lang/StringBuilder;-><init>()V

    .line 2171
    .line 2172
    .line 2173
    invoke-interface {v4}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 2174
    .line 2175
    .line 2176
    move-result-object v4

    .line 2177
    :goto_29
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 2178
    .line 2179
    .line 2180
    move-result v16

    .line 2181
    if-eqz v16, :cond_5c

    .line 2182
    .line 2183
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 2184
    .line 2185
    .line 2186
    move-result-object v16

    .line 2187
    add-int/lit8 v17, v7, 0x1

    .line 2188
    .line 2189
    if-ltz v7, :cond_5b

    .line 2190
    .line 2191
    move-object/from16 p0, v4

    .line 2192
    .line 2193
    move-object/from16 v4, v16

    .line 2194
    .line 2195
    check-cast v4, Ly60;

    .line 2196
    .line 2197
    if-lez v7, :cond_5a

    .line 2198
    .line 2199
    const-string v7, "; "

    .line 2200
    .line 2201
    invoke-virtual {v15, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 2202
    .line 2203
    .line 2204
    :cond_5a
    iget-object v7, v4, Ly60;->a:Ljava/lang/String;

    .line 2205
    .line 2206
    invoke-virtual {v15, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 2207
    .line 2208
    .line 2209
    const/16 v7, 0x3d

    .line 2210
    .line 2211
    invoke-virtual {v15, v7}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 2212
    .line 2213
    .line 2214
    iget-object v4, v4, Ly60;->b:Ljava/lang/String;

    .line 2215
    .line 2216
    invoke-virtual {v15, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 2217
    .line 2218
    .line 2219
    move-object/from16 v4, p0

    .line 2220
    .line 2221
    move/from16 v7, v17

    .line 2222
    .line 2223
    goto :goto_29

    .line 2224
    :cond_5b
    invoke-static {}, Lq20;->l()V

    .line 2225
    .line 2226
    .line 2227
    const/16 v32, 0x0

    .line 2228
    .line 2229
    throw v32

    .line 2230
    :cond_5c
    const/16 v32, 0x0

    .line 2231
    .line 2232
    invoke-virtual {v15}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 2233
    .line 2234
    .line 2235
    move-result-object v4

    .line 2236
    invoke-virtual {v12, v6, v4}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 2237
    .line 2238
    .line 2239
    goto :goto_2a

    .line 2240
    :cond_5d
    const/16 v32, 0x0

    .line 2241
    .line 2242
    :goto_2a
    invoke-virtual {v14, v2}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 2243
    .line 2244
    .line 2245
    move-result-object v4

    .line 2246
    if-nez v4, :cond_5e

    .line 2247
    .line 2248
    const-string v4, "okhttp/4.9.2"

    .line 2249
    .line 2250
    invoke-virtual {v12, v2, v4}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 2251
    .line 2252
    .line 2253
    :cond_5e
    invoke-virtual {v12}, Led2;->b()Lgd2;

    .line 2254
    .line 2255
    .line 2256
    move-result-object v2

    .line 2257
    invoke-virtual {v10, v2}, Lob2;->b(Lgd2;)Lqe2;

    .line 2258
    .line 2259
    .line 2260
    move-result-object v2

    .line 2261
    iget-object v4, v2, Lqe2;->c0:Lh31;

    .line 2262
    .line 2263
    invoke-static {v1, v13, v4}, Lv41;->b(Lz60;Ly41;Lh31;)V

    .line 2264
    .line 2265
    .line 2266
    invoke-virtual {v2}, Lqe2;->h()Lpe2;

    .line 2267
    .line 2268
    .line 2269
    move-result-object v1

    .line 2270
    iput-object v11, v1, Lpe2;->a:Lgd2;

    .line 2271
    .line 2272
    if-eqz v5, :cond_61

    .line 2273
    .line 2274
    invoke-virtual {v4, v0}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 2275
    .line 2276
    .line 2277
    move-result-object v5

    .line 2278
    if-nez v5, :cond_5f

    .line 2279
    .line 2280
    move-object/from16 v5, v32

    .line 2281
    .line 2282
    :cond_5f
    invoke-virtual {v3, v5}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 2283
    .line 2284
    .line 2285
    move-result v3

    .line 2286
    if-eqz v3, :cond_61

    .line 2287
    .line 2288
    invoke-static {v2}, Lv41;->a(Lqe2;)Z

    .line 2289
    .line 2290
    .line 2291
    move-result v3

    .line 2292
    if-eqz v3, :cond_61

    .line 2293
    .line 2294
    iget-object v2, v2, Lqe2;->d0:Lte2;

    .line 2295
    .line 2296
    if-eqz v2, :cond_61

    .line 2297
    .line 2298
    new-instance v3, Ls21;

    .line 2299
    .line 2300
    invoke-virtual {v2}, Lte2;->source()Ltl;

    .line 2301
    .line 2302
    .line 2303
    move-result-object v2

    .line 2304
    invoke-direct {v3, v2}, Ls21;-><init>(Lsn2;)V

    .line 2305
    .line 2306
    .line 2307
    invoke-virtual {v4}, Lh31;->e()Lg31;

    .line 2308
    .line 2309
    .line 2310
    move-result-object v2

    .line 2311
    invoke-virtual {v2, v0}, Lg31;->g(Ljava/lang/String;)V

    .line 2312
    .line 2313
    .line 2314
    invoke-virtual {v2, v9}, Lg31;->g(Ljava/lang/String;)V

    .line 2315
    .line 2316
    .line 2317
    invoke-virtual {v2}, Lg31;->e()Lh31;

    .line 2318
    .line 2319
    .line 2320
    move-result-object v0

    .line 2321
    invoke-virtual {v0}, Lh31;->e()Lg31;

    .line 2322
    .line 2323
    .line 2324
    move-result-object v0

    .line 2325
    iput-object v0, v1, Lpe2;->f:Lg31;

    .line 2326
    .line 2327
    invoke-virtual {v4, v8}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 2328
    .line 2329
    .line 2330
    move-result-object v0

    .line 2331
    if-eqz v0, :cond_60

    .line 2332
    .line 2333
    move-object v7, v0

    .line 2334
    goto :goto_2b

    .line 2335
    :cond_60
    move-object/from16 v7, v32

    .line 2336
    .line 2337
    :goto_2b
    new-instance v0, Lpb2;

    .line 2338
    .line 2339
    new-instance v2, Lfb2;

    .line 2340
    .line 2341
    invoke-direct {v2, v3}, Lfb2;-><init>(Lsn2;)V

    .line 2342
    .line 2343
    .line 2344
    const-wide/16 v8, -0x1

    .line 2345
    .line 2346
    invoke-direct {v0, v7, v8, v9, v2}, Lpb2;-><init>(Ljava/lang/String;JLfb2;)V

    .line 2347
    .line 2348
    .line 2349
    iput-object v0, v1, Lpe2;->g:Lte2;

    .line 2350
    .line 2351
    :cond_61
    invoke-virtual {v1}, Lpe2;->a()Lqe2;

    .line 2352
    .line 2353
    .line 2354
    move-result-object v0

    .line 2355
    return-object v0

    .line 2356
    nop

    .line 2357
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
