.class public final Lct2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final q:Landroid/util/Range;


# instance fields
.field public final a:Ljava/lang/Object;

.field public final b:Landroid/util/Size;

.field public final c:Lzi0;

.field public final d:Landroid/util/Range;

.field public final e:Lgt;

.field public final f:Z

.field public final g:I

.field public final h:Lfn;

.field public final i:Lcn;

.field public final j:Lfn;

.field public final k:Lcn;

.field public final l:Lcn;

.field public final m:Lvd1;

.field public n:Lvf;

.field public o:Lbt2;

.field public p:Ljava/util/concurrent/Executor;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    sget-object v0, Lqf;->h:Landroid/util/Range;

    .line 2
    .line 3
    sput-object v0, Lct2;->q:Landroid/util/Range;

    .line 4
    .line 5
    return-void
.end method

.method public constructor <init>(Landroid/util/Size;Lgt;ZLzi0;ILandroid/util/Range;Lps2;)V
    .locals 6

    .line 1
    const-string v0, "-Surface"

    .line 2
    .line 3
    const-string v1, "-status"

    .line 4
    .line 5
    const-string v2, "-cancellation"

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    new-instance v3, Ljava/lang/Object;

    .line 11
    .line 12
    invoke-direct {v3}, Ljava/lang/Object;-><init>()V

    .line 13
    .line 14
    .line 15
    iput-object v3, p0, Lct2;->a:Ljava/lang/Object;

    .line 16
    .line 17
    iput-object p1, p0, Lct2;->b:Landroid/util/Size;

    .line 18
    .line 19
    iput-object p2, p0, Lct2;->e:Lgt;

    .line 20
    .line 21
    iput-boolean p3, p0, Lct2;->f:Z

    .line 22
    .line 23
    invoke-virtual {p4}, Lzi0;->b()Z

    .line 24
    .line 25
    .line 26
    move-result p2

    .line 27
    const-string p3, "SurfaceRequest\'s DynamicRange must always be fully specified."

    .line 28
    .line 29
    invoke-static {p3, p2}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 30
    .line 31
    .line 32
    iput-object p4, p0, Lct2;->c:Lzi0;

    .line 33
    .line 34
    iput p5, p0, Lct2;->g:I

    .line 35
    .line 36
    iput-object p6, p0, Lct2;->d:Landroid/util/Range;

    .line 37
    .line 38
    new-instance p2, Ljava/lang/StringBuilder;

    .line 39
    .line 40
    const-string p3, "SurfaceRequest[size: "

    .line 41
    .line 42
    invoke-direct {p2, p3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 43
    .line 44
    .line 45
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    const-string p3, ", id: "

    .line 49
    .line 50
    invoke-virtual {p2, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 54
    .line 55
    .line 56
    move-result p3

    .line 57
    invoke-virtual {p2, p3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 58
    .line 59
    .line 60
    const-string p3, "]"

    .line 61
    .line 62
    invoke-virtual {p2, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 63
    .line 64
    .line 65
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object p2

    .line 69
    new-instance p3, Ljava/util/concurrent/atomic/AtomicReference;

    .line 70
    .line 71
    const/4 p4, 0x0

    .line 72
    invoke-direct {p3, p4}, Ljava/util/concurrent/atomic/AtomicReference;-><init>(Ljava/lang/Object;)V

    .line 73
    .line 74
    .line 75
    new-instance p5, Lcn;

    .line 76
    .line 77
    invoke-direct {p5}, Ljava/lang/Object;-><init>()V

    .line 78
    .line 79
    .line 80
    new-instance p6, Lhe2;

    .line 81
    .line 82
    invoke-direct {p6}, Ljava/lang/Object;-><init>()V

    .line 83
    .line 84
    .line 85
    iput-object p6, p5, Lcn;->c:Lhe2;

    .line 86
    .line 87
    new-instance p6, Lfn;

    .line 88
    .line 89
    invoke-direct {p6, p5}, Lfn;-><init>(Lcn;)V

    .line 90
    .line 91
    .line 92
    iput-object p6, p5, Lcn;->b:Lfn;

    .line 93
    .line 94
    const-class v3, Lc70;

    .line 95
    .line 96
    iput-object v3, p5, Lcn;->a:Ljava/lang/Object;

    .line 97
    .line 98
    :try_start_0
    invoke-virtual {p3, p5}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 99
    .line 100
    .line 101
    invoke-virtual {p2, v2}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 102
    .line 103
    .line 104
    move-result-object v2

    .line 105
    iput-object v2, p5, Lcn;->a:Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 106
    .line 107
    goto :goto_0

    .line 108
    :catch_0
    move-exception p5

    .line 109
    invoke-virtual {p6, p5}, Lfn;->b(Ljava/lang/Throwable;)Z

    .line 110
    .line 111
    .line 112
    :goto_0
    invoke-virtual {p3}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 113
    .line 114
    .line 115
    move-result-object p3

    .line 116
    check-cast p3, Lcn;

    .line 117
    .line 118
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 119
    .line 120
    .line 121
    iput-object p3, p0, Lct2;->l:Lcn;

    .line 122
    .line 123
    new-instance p5, Ljava/util/concurrent/atomic/AtomicReference;

    .line 124
    .line 125
    invoke-direct {p5, p4}, Ljava/util/concurrent/atomic/AtomicReference;-><init>(Ljava/lang/Object;)V

    .line 126
    .line 127
    .line 128
    new-instance v2, Lcn;

    .line 129
    .line 130
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 131
    .line 132
    .line 133
    new-instance v4, Lhe2;

    .line 134
    .line 135
    invoke-direct {v4}, Ljava/lang/Object;-><init>()V

    .line 136
    .line 137
    .line 138
    iput-object v4, v2, Lcn;->c:Lhe2;

    .line 139
    .line 140
    new-instance v4, Lfn;

    .line 141
    .line 142
    invoke-direct {v4, v2}, Lfn;-><init>(Lcn;)V

    .line 143
    .line 144
    .line 145
    iput-object v4, v2, Lcn;->b:Lfn;

    .line 146
    .line 147
    iput-object v3, v2, Lcn;->a:Ljava/lang/Object;

    .line 148
    .line 149
    :try_start_1
    invoke-virtual {p5, v2}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 150
    .line 151
    .line 152
    invoke-virtual {p2, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 153
    .line 154
    .line 155
    move-result-object v1

    .line 156
    iput-object v1, v2, Lcn;->a:Ljava/lang/Object;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 157
    .line 158
    goto :goto_1

    .line 159
    :catch_1
    move-exception v1

    .line 160
    invoke-virtual {v4, v1}, Lfn;->b(Ljava/lang/Throwable;)Z

    .line 161
    .line 162
    .line 163
    :goto_1
    iput-object v4, p0, Lct2;->j:Lfn;

    .line 164
    .line 165
    new-instance v1, Ltk2;

    .line 166
    .line 167
    const/4 v2, 0x0

    .line 168
    const/4 v5, 0x4

    .line 169
    invoke-direct {v1, p3, p6, v5, v2}, Ltk2;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 170
    .line 171
    .line 172
    invoke-static {}, Lif0;->a()Lif0;

    .line 173
    .line 174
    .line 175
    move-result-object p3

    .line 176
    invoke-static {v4, v1, p3}, Lxf2;->a(Lom1;Ltz0;Ljava/util/concurrent/Executor;)V

    .line 177
    .line 178
    .line 179
    invoke-virtual {p5}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 180
    .line 181
    .line 182
    move-result-object p3

    .line 183
    check-cast p3, Lcn;

    .line 184
    .line 185
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 186
    .line 187
    .line 188
    new-instance p5, Ljava/util/concurrent/atomic/AtomicReference;

    .line 189
    .line 190
    invoke-direct {p5, p4}, Ljava/util/concurrent/atomic/AtomicReference;-><init>(Ljava/lang/Object;)V

    .line 191
    .line 192
    .line 193
    new-instance p6, Lcn;

    .line 194
    .line 195
    invoke-direct {p6}, Ljava/lang/Object;-><init>()V

    .line 196
    .line 197
    .line 198
    new-instance v1, Lhe2;

    .line 199
    .line 200
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 201
    .line 202
    .line 203
    iput-object v1, p6, Lcn;->c:Lhe2;

    .line 204
    .line 205
    new-instance v1, Lfn;

    .line 206
    .line 207
    invoke-direct {v1, p6}, Lfn;-><init>(Lcn;)V

    .line 208
    .line 209
    .line 210
    iput-object v1, p6, Lcn;->b:Lfn;

    .line 211
    .line 212
    iput-object v3, p6, Lcn;->a:Ljava/lang/Object;

    .line 213
    .line 214
    :try_start_2
    invoke-virtual {p5, p6}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 215
    .line 216
    .line 217
    invoke-virtual {p2, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 218
    .line 219
    .line 220
    move-result-object v0

    .line 221
    iput-object v0, p6, Lcn;->a:Ljava/lang/Object;
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_2

    .line 222
    .line 223
    goto :goto_2

    .line 224
    :catch_2
    move-exception p6

    .line 225
    invoke-virtual {v1, p6}, Lfn;->b(Ljava/lang/Throwable;)Z

    .line 226
    .line 227
    .line 228
    :goto_2
    iput-object v1, p0, Lct2;->h:Lfn;

    .line 229
    .line 230
    invoke-virtual {p5}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 231
    .line 232
    .line 233
    move-result-object p5

    .line 234
    check-cast p5, Lcn;

    .line 235
    .line 236
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 237
    .line 238
    .line 239
    iput-object p5, p0, Lct2;->i:Lcn;

    .line 240
    .line 241
    new-instance p5, Lvd1;

    .line 242
    .line 243
    invoke-direct {p5, p0, p1}, Lvd1;-><init>(Lct2;Landroid/util/Size;)V

    .line 244
    .line 245
    .line 246
    iput-object p5, p0, Lct2;->m:Lvd1;

    .line 247
    .line 248
    iget-object p1, p5, Lzc0;->e:Lfn;

    .line 249
    .line 250
    invoke-static {p1}, Lxf2;->f(Lom1;)Lom1;

    .line 251
    .line 252
    .line 253
    move-result-object p1

    .line 254
    new-instance p5, Lhi2;

    .line 255
    .line 256
    invoke-direct {p5, p1, p3, p2, v5}, Lhi2;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 257
    .line 258
    .line 259
    invoke-static {}, Lif0;->a()Lif0;

    .line 260
    .line 261
    .line 262
    move-result-object p2

    .line 263
    invoke-static {v1, p5, p2}, Lxf2;->a(Lom1;Ltz0;Ljava/util/concurrent/Executor;)V

    .line 264
    .line 265
    .line 266
    new-instance p2, Ltc0;

    .line 267
    .line 268
    const/4 p3, 0x1

    .line 269
    invoke-direct {p2, p0, p3}, Ltc0;-><init>(Lct2;B)V

    .line 270
    .line 271
    .line 272
    invoke-static {}, Lif0;->a()Lif0;

    .line 273
    .line 274
    .line 275
    move-result-object p3

    .line 276
    invoke-interface {p1, p2, p3}, Lom1;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 277
    .line 278
    .line 279
    invoke-static {}, Lif0;->a()Lif0;

    .line 280
    .line 281
    .line 282
    move-result-object p1

    .line 283
    new-instance p2, Ljava/util/concurrent/atomic/AtomicReference;

    .line 284
    .line 285
    invoke-direct {p2, p4}, Ljava/util/concurrent/atomic/AtomicReference;-><init>(Ljava/lang/Object;)V

    .line 286
    .line 287
    .line 288
    new-instance p3, Lql;

    .line 289
    .line 290
    const/16 p4, 0xe

    .line 291
    .line 292
    invoke-direct {p3, p0, p2, p4}, Lql;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 293
    .line 294
    .line 295
    invoke-static {p3}, Lkw3;->a(Ldn;)Lfn;

    .line 296
    .line 297
    .line 298
    move-result-object p3

    .line 299
    new-instance p4, Leo2;

    .line 300
    .line 301
    const/16 p5, 0x1b

    .line 302
    .line 303
    invoke-direct {p4, p7, p5}, Leo2;-><init>(Ljava/lang/Object;B)V

    .line 304
    .line 305
    .line 306
    invoke-static {p3, p4, p1}, Lxf2;->a(Lom1;Ltz0;Ljava/util/concurrent/Executor;)V

    .line 307
    .line 308
    .line 309
    invoke-virtual {p2}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 310
    .line 311
    .line 312
    move-result-object p1

    .line 313
    check-cast p1, Lcn;

    .line 314
    .line 315
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 316
    .line 317
    .line 318
    iput-object p1, p0, Lct2;->k:Lcn;

    .line 319
    .line 320
    return-void
.end method


# virtual methods
.method public final a(Landroid/view/Surface;Ljava/util/concurrent/Executor;Lz50;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Landroid/view/Surface;->isValid()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    if-nez v0, :cond_0

    .line 7
    .line 8
    new-instance p0, Lzs2;

    .line 9
    .line 10
    invoke-direct {p0, p3, p1, v1}, Lzs2;-><init>(Lz50;Landroid/view/Surface;B)V

    .line 11
    .line 12
    .line 13
    invoke-interface {p2, p0}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 14
    .line 15
    .line 16
    return-void

    .line 17
    :cond_0
    iget-object v0, p0, Lct2;->i:Lcn;

    .line 18
    .line 19
    invoke-virtual {v0, p1}, Lcn;->b(Ljava/lang/Object;)Z

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    if-nez v0, :cond_1

    .line 24
    .line 25
    iget-object v0, p0, Lct2;->h:Lfn;

    .line 26
    .line 27
    invoke-virtual {v0}, Lfn;->isCancelled()Z

    .line 28
    .line 29
    .line 30
    move-result v2

    .line 31
    if-nez v2, :cond_1

    .line 32
    .line 33
    iget-object p0, v0, Lfn;->X:Len;

    .line 34
    .line 35
    invoke-virtual {p0}, Ln0;->isDone()Z

    .line 36
    .line 37
    .line 38
    move-result p0

    .line 39
    const/4 v1, 0x0

    .line 40
    invoke-static {v1, p0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 41
    .line 42
    .line 43
    :try_start_0
    invoke-virtual {v0}, Lfn;->get()Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    new-instance p0, Lzs2;

    .line 47
    .line 48
    const/4 v0, 0x1

    .line 49
    invoke-direct {p0, p3, p1, v0}, Lzs2;-><init>(Lz50;Landroid/view/Surface;B)V

    .line 50
    .line 51
    .line 52
    invoke-interface {p2, p0}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V
    :try_end_0
    .catch Ljava/lang/InterruptedException; {:try_start_0 .. :try_end_0} :catch_0
    .catch Ljava/util/concurrent/ExecutionException; {:try_start_0 .. :try_end_0} :catch_0

    .line 53
    .line 54
    .line 55
    return-void

    .line 56
    :catch_0
    new-instance p0, Lzs2;

    .line 57
    .line 58
    const/4 v0, 0x2

    .line 59
    invoke-direct {p0, p3, p1, v0}, Lzs2;-><init>(Lz50;Landroid/view/Surface;B)V

    .line 60
    .line 61
    .line 62
    invoke-interface {p2, p0}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 63
    .line 64
    .line 65
    return-void

    .line 66
    :cond_1
    new-instance v0, Ltk2;

    .line 67
    .line 68
    const/4 v2, 0x5

    .line 69
    invoke-direct {v0, p3, p1, v2, v1}, Ltk2;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 70
    .line 71
    .line 72
    iget-object p0, p0, Lct2;->j:Lfn;

    .line 73
    .line 74
    invoke-static {p0, v0, p2}, Lxf2;->a(Lom1;Ltz0;Ljava/util/concurrent/Executor;)V

    .line 75
    .line 76
    .line 77
    return-void
.end method

.method public final b(Ljava/util/concurrent/Executor;Lbt2;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lct2;->a:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iput-object p2, p0, Lct2;->o:Lbt2;

    .line 5
    .line 6
    iput-object p1, p0, Lct2;->p:Ljava/util/concurrent/Executor;

    .line 7
    .line 8
    iget-object p0, p0, Lct2;->n:Lvf;

    .line 9
    .line 10
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    new-instance v0, Lys2;

    .line 14
    .line 15
    const/4 v1, 0x1

    .line 16
    invoke-direct {v0, p2, p0, v1}, Lys2;-><init>(Lbt2;Lvf;B)V

    .line 17
    .line 18
    .line 19
    invoke-interface {p1, v0}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 20
    .line 21
    .line 22
    :cond_0
    return-void

    .line 23
    :goto_0
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 24
    throw p0

    .line 25
    :catchall_0
    move-exception p0

    .line 26
    goto :goto_0
.end method

.method public final c()Z
    .locals 3

    .line 1
    new-instance v0, Ljr;

    .line 2
    .line 3
    const-string v1, "Surface request will not complete."

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    invoke-direct {v0, v1, v2}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 7
    .line 8
    .line 9
    iget-object p0, p0, Lct2;->i:Lcn;

    .line 10
    .line 11
    invoke-virtual {p0, v0}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    return p0
.end method
