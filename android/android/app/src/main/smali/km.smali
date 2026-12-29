.class public final Lkm;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final k:Ljava/lang/String;

.field public static final l:Ljava/lang/String;


# instance fields
.field public final a:Ljava/lang/String;

.field public final b:Lh31;

.field public final c:Ljava/lang/String;

.field public final d:Lc72;

.field public final e:I

.field public final f:Ljava/lang/String;

.field public final g:Lh31;

.field public final h:Lb31;

.field public final i:J

.field public final j:J


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    sget-object v0, Lx22;->a:Lx22;

    .line 2
    .line 3
    sget-object v0, Lx22;->a:Lx22;

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    const-string v0, "OkHttp-Sent-Millis"

    .line 9
    .line 10
    sput-object v0, Lkm;->k:Ljava/lang/String;

    .line 11
    .line 12
    sget-object v0, Lx22;->a:Lx22;

    .line 13
    .line 14
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    const-string v0, "OkHttp-Received-Millis"

    .line 18
    .line 19
    sput-object v0, Lkm;->l:Ljava/lang/String;

    .line 20
    .line 21
    return-void
.end method

.method public constructor <init>(Lqe2;)V
    .locals 10

    .line 264
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 265
    iget-object v0, p1, Lqe2;->X:Lgd2;

    .line 266
    iget-object v1, v0, Lgd2;->b:Ly41;

    .line 267
    iget-object v1, v1, Ly41;->i:Ljava/lang/String;

    .line 268
    iput-object v1, p0, Lkm;->a:Ljava/lang/String;

    .line 269
    iget-object v1, p1, Lqe2;->e0:Lqe2;

    .line 270
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 271
    iget-object v1, v1, Lqe2;->X:Lgd2;

    .line 272
    iget-object v1, v1, Lgd2;->d:Lh31;

    .line 273
    iget-object v2, p1, Lqe2;->c0:Lh31;

    .line 274
    invoke-static {v2}, Lew3;->d(Lh31;)Ljava/util/Set;

    move-result-object v3

    .line 275
    invoke-interface {v3}, Ljava/util/Set;->isEmpty()Z

    move-result v4

    if-eqz v4, :cond_0

    sget-object v1, Lh43;->b:Lh31;

    goto :goto_1

    .line 276
    :cond_0
    new-instance v4, Ljava/util/ArrayList;

    const/16 v5, 0x14

    invoke-direct {v4, v5}, Ljava/util/ArrayList;-><init>(I)V

    .line 277
    invoke-virtual {v1}, Lh31;->size()I

    move-result v5

    const/4 v6, 0x0

    move v7, v6

    :goto_0
    if-ge v7, v5, :cond_2

    .line 278
    invoke-virtual {v1, v7}, Lh31;->c(I)Ljava/lang/String;

    move-result-object v8

    .line 279
    invoke-interface {v3, v8}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    move-result v9

    if-eqz v9, :cond_1

    .line 280
    invoke-virtual {v1, v7}, Lh31;->f(I)Ljava/lang/String;

    move-result-object v9

    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 281
    invoke-static {v8}, Lek;->c(Ljava/lang/String;)V

    .line 282
    invoke-static {v9, v8}, Lek;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 283
    invoke-virtual {v4, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 284
    invoke-static {v9}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    move-result-object v8

    invoke-virtual {v8}, Ljava/lang/Object;->toString()Ljava/lang/String;

    move-result-object v8

    invoke-virtual {v4, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    :cond_1
    add-int/lit8 v7, v7, 0x1

    goto :goto_0

    .line 285
    :cond_2
    new-instance v1, Lh31;

    .line 286
    new-array v3, v6, [Ljava/lang/String;

    invoke-virtual {v4, v3}, Ljava/util/ArrayList;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    move-result-object v3

    if-eqz v3, :cond_3

    check-cast v3, [Ljava/lang/String;

    .line 287
    invoke-direct {v1, v3}, Lh31;-><init>([Ljava/lang/String;)V

    .line 288
    :goto_1
    iput-object v1, p0, Lkm;->b:Lh31;

    .line 289
    iget-object v0, v0, Lgd2;->c:Ljava/lang/String;

    .line 290
    iput-object v0, p0, Lkm;->c:Ljava/lang/String;

    .line 291
    iget-object v0, p1, Lqe2;->Y:Lc72;

    .line 292
    iput-object v0, p0, Lkm;->d:Lc72;

    .line 293
    iget v0, p1, Lqe2;->a0:I

    .line 294
    iput v0, p0, Lkm;->e:I

    .line 295
    iget-object v0, p1, Lqe2;->Z:Ljava/lang/String;

    .line 296
    iput-object v0, p0, Lkm;->f:Ljava/lang/String;

    .line 297
    iput-object v2, p0, Lkm;->g:Lh31;

    .line 298
    iget-object v0, p1, Lqe2;->b0:Lb31;

    .line 299
    iput-object v0, p0, Lkm;->h:Lb31;

    .line 300
    iget-wide v0, p1, Lqe2;->h0:J

    .line 301
    iput-wide v0, p0, Lkm;->i:J

    .line 302
    iget-wide v0, p1, Lqe2;->i0:J

    .line 303
    iput-wide v0, p0, Lkm;->j:J

    return-void

    .line 304
    :cond_3
    const-string p0, "null cannot be cast to non-null type kotlin.Array<T>"

    invoke-static {p0}, Lkk;->n(Ljava/lang/String;)V

    const/4 p0, 0x0

    throw p0
.end method

.method public constructor <init>(Lsn2;)V
    .locals 11

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    :try_start_0
    new-instance v0, Lfb2;

    .line 8
    .line 9
    invoke-direct {v0, p1}, Lfb2;-><init>(Lsn2;)V

    .line 10
    .line 11
    .line 12
    const-wide v1, 0x7fffffffffffffffL

    .line 13
    .line 14
    .line 15
    .line 16
    .line 17
    invoke-virtual {v0, v1, v2}, Lfb2;->w(J)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v3

    .line 21
    iput-object v3, p0, Lkm;->a:Ljava/lang/String;

    .line 22
    .line 23
    invoke-virtual {v0, v1, v2}, Lfb2;->w(J)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v3

    .line 27
    iput-object v3, p0, Lkm;->c:Ljava/lang/String;

    .line 28
    .line 29
    new-instance v3, Lg31;

    .line 30
    .line 31
    const/4 v4, 0x0

    .line 32
    invoke-direct {v3, v4}, Lg31;-><init>(B)V

    .line 33
    .line 34
    .line 35
    invoke-static {v0}, Lew3;->c(Lfb2;)I

    .line 36
    .line 37
    .line 38
    move-result v5

    .line 39
    move v6, v4

    .line 40
    :goto_0
    if-ge v6, v5, :cond_0

    .line 41
    .line 42
    invoke-virtual {v0, v1, v2}, Lfb2;->w(J)Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object v7

    .line 46
    invoke-virtual {v3, v7}, Lg31;->c(Ljava/lang/String;)V

    .line 47
    .line 48
    .line 49
    add-int/lit8 v6, v6, 0x1

    .line 50
    .line 51
    goto :goto_0

    .line 52
    :cond_0
    invoke-virtual {v3}, Lg31;->e()Lh31;

    .line 53
    .line 54
    .line 55
    move-result-object v3

    .line 56
    iput-object v3, p0, Lkm;->b:Lh31;

    .line 57
    .line 58
    invoke-virtual {v0, v1, v2}, Lfb2;->w(J)Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object v3

    .line 62
    invoke-static {v3}, Lrx3;->b(Ljava/lang/String;)Lcc;

    .line 63
    .line 64
    .line 65
    move-result-object v3

    .line 66
    iget-object v5, v3, Lcc;->Z:Ljava/lang/Object;

    .line 67
    .line 68
    check-cast v5, Lc72;

    .line 69
    .line 70
    iput-object v5, p0, Lkm;->d:Lc72;

    .line 71
    .line 72
    iget v5, v3, Lcc;->X:I

    .line 73
    .line 74
    iput v5, p0, Lkm;->e:I

    .line 75
    .line 76
    iget-object v3, v3, Lcc;->Y:Ljava/lang/Object;

    .line 77
    .line 78
    check-cast v3, Ljava/lang/String;

    .line 79
    .line 80
    iput-object v3, p0, Lkm;->f:Ljava/lang/String;

    .line 81
    .line 82
    new-instance v3, Lg31;

    .line 83
    .line 84
    invoke-direct {v3, v4}, Lg31;-><init>(B)V

    .line 85
    .line 86
    .line 87
    invoke-static {v0}, Lew3;->c(Lfb2;)I

    .line 88
    .line 89
    .line 90
    move-result v5

    .line 91
    move v6, v4

    .line 92
    :goto_1
    if-ge v6, v5, :cond_1

    .line 93
    .line 94
    invoke-virtual {v0, v1, v2}, Lfb2;->w(J)Ljava/lang/String;

    .line 95
    .line 96
    .line 97
    move-result-object v7

    .line 98
    invoke-virtual {v3, v7}, Lg31;->c(Ljava/lang/String;)V

    .line 99
    .line 100
    .line 101
    add-int/lit8 v6, v6, 0x1

    .line 102
    .line 103
    goto :goto_1

    .line 104
    :cond_1
    sget-object v5, Lkm;->k:Ljava/lang/String;

    .line 105
    .line 106
    invoke-virtual {v3, v5}, Lg31;->f(Ljava/lang/String;)Ljava/lang/String;

    .line 107
    .line 108
    .line 109
    move-result-object v6

    .line 110
    sget-object v7, Lkm;->l:Ljava/lang/String;

    .line 111
    .line 112
    invoke-virtual {v3, v7}, Lg31;->f(Ljava/lang/String;)Ljava/lang/String;

    .line 113
    .line 114
    .line 115
    move-result-object v8

    .line 116
    invoke-virtual {v3, v5}, Lg31;->g(Ljava/lang/String;)V

    .line 117
    .line 118
    .line 119
    invoke-virtual {v3, v7}, Lg31;->g(Ljava/lang/String;)V

    .line 120
    .line 121
    .line 122
    const-wide/16 v9, 0x0

    .line 123
    .line 124
    if-eqz v6, :cond_2

    .line 125
    .line 126
    invoke-static {v6}, Ljava/lang/Long;->parseLong(Ljava/lang/String;)J

    .line 127
    .line 128
    .line 129
    move-result-wide v5

    .line 130
    goto :goto_2

    .line 131
    :cond_2
    move-wide v5, v9

    .line 132
    :goto_2
    iput-wide v5, p0, Lkm;->i:J

    .line 133
    .line 134
    if-eqz v8, :cond_3

    .line 135
    .line 136
    invoke-static {v8}, Ljava/lang/Long;->parseLong(Ljava/lang/String;)J

    .line 137
    .line 138
    .line 139
    move-result-wide v9

    .line 140
    :cond_3
    iput-wide v9, p0, Lkm;->j:J

    .line 141
    .line 142
    invoke-virtual {v3}, Lg31;->e()Lh31;

    .line 143
    .line 144
    .line 145
    move-result-object v3

    .line 146
    iput-object v3, p0, Lkm;->g:Lh31;

    .line 147
    .line 148
    iget-object v3, p0, Lkm;->a:Ljava/lang/String;

    .line 149
    .line 150
    const-string v5, "https://"

    .line 151
    .line 152
    invoke-static {v3, v5, v4}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 153
    .line 154
    .line 155
    move-result v3

    .line 156
    if-eqz v3, :cond_6

    .line 157
    .line 158
    invoke-virtual {v0, v1, v2}, Lfb2;->w(J)Ljava/lang/String;

    .line 159
    .line 160
    .line 161
    move-result-object v3

    .line 162
    invoke-virtual {v3}, Ljava/lang/String;->length()I

    .line 163
    .line 164
    .line 165
    move-result v5

    .line 166
    if-gtz v5, :cond_5

    .line 167
    .line 168
    invoke-virtual {v0, v1, v2}, Lfb2;->w(J)Ljava/lang/String;

    .line 169
    .line 170
    .line 171
    move-result-object v3

    .line 172
    sget-object v5, Lz00;->t:Lfw1;

    .line 173
    .line 174
    invoke-virtual {v5, v3}, Lfw1;->j(Ljava/lang/String;)Lz00;

    .line 175
    .line 176
    .line 177
    move-result-object v3

    .line 178
    invoke-static {v0}, Lkm;->a(Lfb2;)Ljava/util/List;

    .line 179
    .line 180
    .line 181
    move-result-object v5

    .line 182
    invoke-static {v0}, Lkm;->a(Lfb2;)Ljava/util/List;

    .line 183
    .line 184
    .line 185
    move-result-object v6

    .line 186
    invoke-virtual {v0}, Lfb2;->d()Z

    .line 187
    .line 188
    .line 189
    move-result v7

    .line 190
    if-nez v7, :cond_4

    .line 191
    .line 192
    invoke-virtual {v0, v1, v2}, Lfb2;->w(J)Ljava/lang/String;

    .line 193
    .line 194
    .line 195
    move-result-object v0

    .line 196
    invoke-static {v0}, Lwy3;->a(Ljava/lang/String;)Ltx2;

    .line 197
    .line 198
    .line 199
    move-result-object v0

    .line 200
    goto :goto_3

    .line 201
    :cond_4
    sget-object v0, Ltx2;->b0:Ltx2;

    .line 202
    .line 203
    :goto_3
    invoke-static {v5}, Lh43;->w(Ljava/util/List;)Ljava/util/List;

    .line 204
    .line 205
    .line 206
    move-result-object v1

    .line 207
    new-instance v2, Lb31;

    .line 208
    .line 209
    invoke-static {v6}, Lh43;->w(Ljava/util/List;)Ljava/util/List;

    .line 210
    .line 211
    .line 212
    move-result-object v5

    .line 213
    new-instance v6, Lz21;

    .line 214
    .line 215
    invoke-direct {v6, v1, v4}, Lz21;-><init>(Ljava/util/List;B)V

    .line 216
    .line 217
    .line 218
    invoke-direct {v2, v0, v3, v5, v6}, Lb31;-><init>(Ltx2;Lz00;Ljava/util/List;Lsy0;)V

    .line 219
    .line 220
    .line 221
    iput-object v2, p0, Lkm;->h:Lb31;

    .line 222
    .line 223
    goto :goto_4

    .line 224
    :cond_5
    new-instance p0, Ljava/io/IOException;

    .line 225
    .line 226
    new-instance v0, Ljava/lang/StringBuilder;

    .line 227
    .line 228
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 229
    .line 230
    .line 231
    const-string v1, "expected \"\" but was \""

    .line 232
    .line 233
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 234
    .line 235
    .line 236
    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 237
    .line 238
    .line 239
    const/16 v1, 0x22

    .line 240
    .line 241
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 242
    .line 243
    .line 244
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 245
    .line 246
    .line 247
    move-result-object v0

    .line 248
    invoke-direct {p0, v0}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 249
    .line 250
    .line 251
    throw p0

    .line 252
    :cond_6
    const/4 v0, 0x0

    .line 253
    iput-object v0, p0, Lkm;->h:Lb31;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 254
    .line 255
    :goto_4
    invoke-interface {p1}, Ljava/io/Closeable;->close()V

    .line 256
    .line 257
    .line 258
    return-void

    .line 259
    :catchall_0
    move-exception p0

    .line 260
    invoke-interface {p1}, Ljava/io/Closeable;->close()V

    .line 261
    .line 262
    .line 263
    throw p0
.end method

.method public static a(Lfb2;)Ljava/util/List;
    .locals 8

    .line 1
    invoke-static {p0}, Lew3;->c(Lfb2;)I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, -0x1

    .line 6
    if-ne v0, v1, :cond_0

    .line 7
    .line 8
    sget-object p0, Lvk0;->W:Lvk0;

    .line 9
    .line 10
    return-object p0

    .line 11
    :cond_0
    :try_start_0
    const-string v1, "X.509"

    .line 12
    .line 13
    invoke-static {v1}, Ljava/security/cert/CertificateFactory;->getInstance(Ljava/lang/String;)Ljava/security/cert/CertificateFactory;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    new-instance v2, Ljava/util/ArrayList;

    .line 18
    .line 19
    invoke-direct {v2, v0}, Ljava/util/ArrayList;-><init>(I)V

    .line 20
    .line 21
    .line 22
    const/4 v3, 0x0

    .line 23
    move v4, v3

    .line 24
    :goto_0
    if-ge v4, v0, :cond_1

    .line 25
    .line 26
    const-wide v5, 0x7fffffffffffffffL

    .line 27
    .line 28
    .line 29
    .line 30
    .line 31
    invoke-virtual {p0, v5, v6}, Lfb2;->w(J)Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v5

    .line 35
    new-instance v6, Luk;

    .line 36
    .line 37
    invoke-direct {v6}, Ljava/lang/Object;-><init>()V

    .line 38
    .line 39
    .line 40
    sget-object v7, Lfm;->Z:Lfm;

    .line 41
    .line 42
    invoke-static {v5}, Lfw1;->a(Ljava/lang/String;)Lfm;

    .line 43
    .line 44
    .line 45
    move-result-object v5

    .line 46
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 47
    .line 48
    .line 49
    invoke-virtual {v6, v5}, Luk;->T(Lfm;)V

    .line 50
    .line 51
    .line 52
    new-instance v5, Lsk;

    .line 53
    .line 54
    invoke-direct {v5, v6, v3}, Lsk;-><init>(Ltl;B)V

    .line 55
    .line 56
    .line 57
    invoke-virtual {v1, v5}, Ljava/security/cert/CertificateFactory;->generateCertificate(Ljava/io/InputStream;)Ljava/security/cert/Certificate;

    .line 58
    .line 59
    .line 60
    move-result-object v5

    .line 61
    invoke-virtual {v2, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z
    :try_end_0
    .catch Ljava/security/cert/CertificateException; {:try_start_0 .. :try_end_0} :catch_0

    .line 62
    .line 63
    .line 64
    add-int/lit8 v4, v4, 0x1

    .line 65
    .line 66
    goto :goto_0

    .line 67
    :cond_1
    return-object v2

    .line 68
    :catch_0
    move-exception p0

    .line 69
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 70
    .line 71
    .line 72
    move-result-object p0

    .line 73
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 74
    .line 75
    .line 76
    const/4 p0, 0x0

    .line 77
    return-object p0
.end method

.method public static b(Leb2;Ljava/util/List;)V
    .locals 5

    .line 1
    :try_start_0
    invoke-interface {p1}, Ljava/util/List;->size()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    int-to-long v0, v0

    .line 6
    invoke-virtual {p0, v0, v1}, Leb2;->e0(J)Lsl;

    .line 7
    .line 8
    .line 9
    const/16 v0, 0xa

    .line 10
    .line 11
    invoke-virtual {p0, v0}, Leb2;->writeByte(I)Lsl;

    .line 12
    .line 13
    .line 14
    invoke-interface {p1}, Ljava/util/List;->size()I

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    const/4 v2, 0x0

    .line 19
    :goto_0
    if-ge v2, v1, :cond_0

    .line 20
    .line 21
    invoke-interface {p1, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v3

    .line 25
    check-cast v3, Ljava/security/cert/Certificate;

    .line 26
    .line 27
    invoke-virtual {v3}, Ljava/security/cert/Certificate;->getEncoded()[B

    .line 28
    .line 29
    .line 30
    move-result-object v3

    .line 31
    sget-object v4, Lfm;->Z:Lfm;

    .line 32
    .line 33
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 34
    .line 35
    .line 36
    invoke-static {v3}, Lfw1;->m([B)Lfm;

    .line 37
    .line 38
    .line 39
    move-result-object v3

    .line 40
    invoke-virtual {v3}, Lfm;->a()Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object v3

    .line 44
    invoke-virtual {p0, v3}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 45
    .line 46
    .line 47
    invoke-virtual {p0, v0}, Leb2;->writeByte(I)Lsl;
    :try_end_0
    .catch Ljava/security/cert/CertificateEncodingException; {:try_start_0 .. :try_end_0} :catch_0

    .line 48
    .line 49
    .line 50
    add-int/lit8 v2, v2, 0x1

    .line 51
    .line 52
    goto :goto_0

    .line 53
    :cond_0
    return-void

    .line 54
    :catch_0
    move-exception p0

    .line 55
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object p0

    .line 59
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 60
    .line 61
    .line 62
    return-void
.end method


# virtual methods
.method public final c(Lsf0;)V
    .locals 11

    .line 1
    iget-object v0, p0, Lkm;->a:Ljava/lang/String;

    .line 2
    .line 3
    iget-object v1, p0, Lkm;->h:Lb31;

    .line 4
    .line 5
    iget-object v2, p0, Lkm;->g:Lh31;

    .line 6
    .line 7
    iget-object v3, p0, Lkm;->b:Lh31;

    .line 8
    .line 9
    const/4 v4, 0x0

    .line 10
    invoke-virtual {p1, v4}, Lsf0;->i(I)Lcn2;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    new-instance v5, Leb2;

    .line 15
    .line 16
    invoke-direct {v5, p1}, Leb2;-><init>(Lcn2;)V

    .line 17
    .line 18
    .line 19
    :try_start_0
    invoke-virtual {v5, v0}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 20
    .line 21
    .line 22
    const/16 p1, 0xa

    .line 23
    .line 24
    invoke-virtual {v5, p1}, Leb2;->writeByte(I)Lsl;

    .line 25
    .line 26
    .line 27
    iget-object v6, p0, Lkm;->c:Ljava/lang/String;

    .line 28
    .line 29
    invoke-virtual {v5, v6}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 30
    .line 31
    .line 32
    invoke-virtual {v5, p1}, Leb2;->writeByte(I)Lsl;

    .line 33
    .line 34
    .line 35
    invoke-virtual {v3}, Lh31;->size()I

    .line 36
    .line 37
    .line 38
    move-result v6

    .line 39
    int-to-long v6, v6

    .line 40
    invoke-virtual {v5, v6, v7}, Leb2;->e0(J)Lsl;

    .line 41
    .line 42
    .line 43
    invoke-virtual {v5, p1}, Leb2;->writeByte(I)Lsl;

    .line 44
    .line 45
    .line 46
    invoke-virtual {v3}, Lh31;->size()I

    .line 47
    .line 48
    .line 49
    move-result v6
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 50
    move v7, v4

    .line 51
    :goto_0
    const-string v8, ": "

    .line 52
    .line 53
    if-ge v7, v6, :cond_0

    .line 54
    .line 55
    :try_start_1
    invoke-virtual {v3, v7}, Lh31;->c(I)Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object v9

    .line 59
    invoke-virtual {v5, v9}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 60
    .line 61
    .line 62
    invoke-virtual {v5, v8}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 63
    .line 64
    .line 65
    invoke-virtual {v3, v7}, Lh31;->f(I)Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object v8

    .line 69
    invoke-interface {v5, v8}, Lsl;->G(Ljava/lang/String;)Lsl;

    .line 70
    .line 71
    .line 72
    invoke-interface {v5, p1}, Lsl;->writeByte(I)Lsl;

    .line 73
    .line 74
    .line 75
    add-int/lit8 v7, v7, 0x1

    .line 76
    .line 77
    goto :goto_0

    .line 78
    :cond_0
    iget-object v3, p0, Lkm;->d:Lc72;

    .line 79
    .line 80
    iget v6, p0, Lkm;->e:I

    .line 81
    .line 82
    iget-object v7, p0, Lkm;->f:Ljava/lang/String;

    .line 83
    .line 84
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 85
    .line 86
    .line 87
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 88
    .line 89
    .line 90
    new-instance v9, Ljava/lang/StringBuilder;

    .line 91
    .line 92
    invoke-direct {v9}, Ljava/lang/StringBuilder;-><init>()V

    .line 93
    .line 94
    .line 95
    sget-object v10, Lc72;->X:Lc72;

    .line 96
    .line 97
    if-ne v3, v10, :cond_1

    .line 98
    .line 99
    const-string v3, "HTTP/1.0"

    .line 100
    .line 101
    invoke-virtual {v9, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 102
    .line 103
    .line 104
    goto :goto_1

    .line 105
    :cond_1
    const-string v3, "HTTP/1.1"

    .line 106
    .line 107
    invoke-virtual {v9, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 108
    .line 109
    .line 110
    :goto_1
    const/16 v3, 0x20

    .line 111
    .line 112
    invoke-virtual {v9, v3}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 113
    .line 114
    .line 115
    invoke-virtual {v9, v6}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 116
    .line 117
    .line 118
    invoke-virtual {v9, v3}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 119
    .line 120
    .line 121
    invoke-virtual {v9, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 122
    .line 123
    .line 124
    invoke-virtual {v9}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 125
    .line 126
    .line 127
    move-result-object v3

    .line 128
    invoke-virtual {v5, v3}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 129
    .line 130
    .line 131
    invoke-virtual {v5, p1}, Leb2;->writeByte(I)Lsl;

    .line 132
    .line 133
    .line 134
    invoke-virtual {v2}, Lh31;->size()I

    .line 135
    .line 136
    .line 137
    move-result v3

    .line 138
    add-int/lit8 v3, v3, 0x2

    .line 139
    .line 140
    int-to-long v6, v3

    .line 141
    invoke-virtual {v5, v6, v7}, Leb2;->e0(J)Lsl;

    .line 142
    .line 143
    .line 144
    invoke-virtual {v5, p1}, Leb2;->writeByte(I)Lsl;

    .line 145
    .line 146
    .line 147
    invoke-virtual {v2}, Lh31;->size()I

    .line 148
    .line 149
    .line 150
    move-result v3

    .line 151
    move v6, v4

    .line 152
    :goto_2
    if-ge v6, v3, :cond_2

    .line 153
    .line 154
    invoke-virtual {v2, v6}, Lh31;->c(I)Ljava/lang/String;

    .line 155
    .line 156
    .line 157
    move-result-object v7

    .line 158
    invoke-virtual {v5, v7}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 159
    .line 160
    .line 161
    invoke-virtual {v5, v8}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 162
    .line 163
    .line 164
    invoke-virtual {v2, v6}, Lh31;->f(I)Ljava/lang/String;

    .line 165
    .line 166
    .line 167
    move-result-object v7

    .line 168
    invoke-interface {v5, v7}, Lsl;->G(Ljava/lang/String;)Lsl;

    .line 169
    .line 170
    .line 171
    invoke-interface {v5, p1}, Lsl;->writeByte(I)Lsl;

    .line 172
    .line 173
    .line 174
    add-int/lit8 v6, v6, 0x1

    .line 175
    .line 176
    goto :goto_2

    .line 177
    :cond_2
    sget-object v2, Lkm;->k:Ljava/lang/String;

    .line 178
    .line 179
    invoke-virtual {v5, v2}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 180
    .line 181
    .line 182
    invoke-virtual {v5, v8}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 183
    .line 184
    .line 185
    iget-wide v2, p0, Lkm;->i:J

    .line 186
    .line 187
    invoke-interface {v5, v2, v3}, Lsl;->e0(J)Lsl;

    .line 188
    .line 189
    .line 190
    invoke-interface {v5, p1}, Lsl;->writeByte(I)Lsl;

    .line 191
    .line 192
    .line 193
    sget-object v2, Lkm;->l:Ljava/lang/String;

    .line 194
    .line 195
    invoke-virtual {v5, v2}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 196
    .line 197
    .line 198
    invoke-virtual {v5, v8}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 199
    .line 200
    .line 201
    iget-wide v2, p0, Lkm;->j:J

    .line 202
    .line 203
    invoke-interface {v5, v2, v3}, Lsl;->e0(J)Lsl;

    .line 204
    .line 205
    .line 206
    invoke-interface {v5, p1}, Lsl;->writeByte(I)Lsl;

    .line 207
    .line 208
    .line 209
    const-string p0, "https://"

    .line 210
    .line 211
    invoke-static {v0, p0, v4}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 212
    .line 213
    .line 214
    move-result p0

    .line 215
    if-eqz p0, :cond_3

    .line 216
    .line 217
    invoke-virtual {v5, p1}, Leb2;->writeByte(I)Lsl;

    .line 218
    .line 219
    .line 220
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 221
    .line 222
    .line 223
    iget-object p0, v1, Lb31;->c:Lz00;

    .line 224
    .line 225
    iget-object p0, p0, Lz00;->a:Ljava/lang/String;

    .line 226
    .line 227
    invoke-virtual {v5, p0}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 228
    .line 229
    .line 230
    invoke-virtual {v5, p1}, Leb2;->writeByte(I)Lsl;

    .line 231
    .line 232
    .line 233
    invoke-virtual {v1}, Lb31;->a()Ljava/util/List;

    .line 234
    .line 235
    .line 236
    move-result-object p0

    .line 237
    invoke-static {v5, p0}, Lkm;->b(Leb2;Ljava/util/List;)V

    .line 238
    .line 239
    .line 240
    iget-object p0, v1, Lb31;->d:Ljava/util/List;

    .line 241
    .line 242
    invoke-static {v5, p0}, Lkm;->b(Leb2;Ljava/util/List;)V

    .line 243
    .line 244
    .line 245
    iget-object p0, v1, Lb31;->b:Ltx2;

    .line 246
    .line 247
    iget-object p0, p0, Ltx2;->W:Ljava/lang/String;

    .line 248
    .line 249
    invoke-virtual {v5, p0}, Leb2;->G(Ljava/lang/String;)Lsl;

    .line 250
    .line 251
    .line 252
    invoke-virtual {v5, p1}, Leb2;->writeByte(I)Lsl;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 253
    .line 254
    .line 255
    :cond_3
    invoke-virtual {v5}, Leb2;->close()V

    .line 256
    .line 257
    .line 258
    return-void

    .line 259
    :catchall_0
    move-exception p0

    .line 260
    :try_start_2
    throw p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 261
    :catchall_1
    move-exception p1

    .line 262
    invoke-static {v5, p0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 263
    .line 264
    .line 265
    throw p1
.end method
