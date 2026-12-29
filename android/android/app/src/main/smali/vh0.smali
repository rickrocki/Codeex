.class public final Lvh0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public a:Z

.field public b:Z

.field public c:Z

.field public d:Luh0;

.field public e:Lrh0;

.field public final f:Lth0;


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput-boolean v0, p0, Lvh0;->a:Z

    .line 6
    .line 7
    iput-boolean v0, p0, Lvh0;->b:Z

    .line 8
    .line 9
    const/4 v0, 0x1

    .line 10
    iput-boolean v0, p0, Lvh0;->c:Z

    .line 11
    .line 12
    const/4 v0, 0x0

    .line 13
    iput-object v0, p0, Lvh0;->e:Lrh0;

    .line 14
    .line 15
    sget-boolean v0, Lth0;->c:Z

    .line 16
    .line 17
    if-eqz v0, :cond_0

    .line 18
    .line 19
    new-instance v0, Lth0;

    .line 20
    .line 21
    invoke-direct {v0}, Lth0;-><init>()V

    .line 22
    .line 23
    .line 24
    goto :goto_0

    .line 25
    :cond_0
    sget-object v0, Lth0;->b:Lth0;

    .line 26
    .line 27
    :goto_0
    iput-object v0, p0, Lvh0;->f:Lth0;

    .line 28
    .line 29
    return-void
.end method


# virtual methods
.method public final a()V
    .locals 10

    .line 1
    iget-boolean v0, p0, Lvh0;->a:Z

    .line 2
    .line 3
    if-nez v0, :cond_9

    .line 4
    .line 5
    iget-object v0, p0, Lvh0;->f:Lth0;

    .line 6
    .line 7
    sget-object v1, Lsh0;->c0:Lsh0;

    .line 8
    .line 9
    invoke-virtual {v0, v1}, Lth0;->a(Lsh0;)V

    .line 10
    .line 11
    .line 12
    const/4 v0, 0x1

    .line 13
    iput-boolean v0, p0, Lvh0;->a:Z

    .line 14
    .line 15
    iget-object p0, p0, Lvh0;->e:Lrh0;

    .line 16
    .line 17
    if-eqz p0, :cond_9

    .line 18
    .line 19
    move-object v2, p0

    .line 20
    check-cast v2, Lr;

    .line 21
    .line 22
    iget-object p0, v2, Lr;->f:Lm01;

    .line 23
    .line 24
    if-eqz p0, :cond_9

    .line 25
    .line 26
    invoke-static {}, Lqy0;->c()V

    .line 27
    .line 28
    .line 29
    sget-object p0, Lgq0;->a:Lgw1;

    .line 30
    .line 31
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    .line 33
    .line 34
    const/4 p0, 0x2

    .line 35
    invoke-static {p0}, Lgw1;->g(I)Z

    .line 36
    .line 37
    .line 38
    move-result v3

    .line 39
    if-eqz v3, :cond_1

    .line 40
    .line 41
    sget-object v3, Lr;->s:Ljava/lang/Class;

    .line 42
    .line 43
    const-string v4, "controller %x %s: onAttach: %s"

    .line 44
    .line 45
    invoke-static {v2}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 46
    .line 47
    .line 48
    move-result v5

    .line 49
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 50
    .line 51
    .line 52
    move-result-object v5

    .line 53
    iget-object v6, v2, Lr;->h:Ljava/lang/String;

    .line 54
    .line 55
    iget-boolean v7, v2, Lr;->k:Z

    .line 56
    .line 57
    if-eqz v7, :cond_0

    .line 58
    .line 59
    const-string v7, "request already submitted"

    .line 60
    .line 61
    goto :goto_0

    .line 62
    :cond_0
    const-string v7, "request needs submit"

    .line 63
    .line 64
    :goto_0
    invoke-static {v3, v4, v5, v6, v7}, Lgq0;->q(Ljava/lang/Class;Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)V

    .line 65
    .line 66
    .line 67
    :cond_1
    iget-object v3, v2, Lr;->a:Lth0;

    .line 68
    .line 69
    invoke-virtual {v3, v1}, Lth0;->a(Lsh0;)V

    .line 70
    .line 71
    .line 72
    iget-object v1, v2, Lr;->f:Lm01;

    .line 73
    .line 74
    const-string v3, "Hierarchy cannot be null on attach"

    .line 75
    .line 76
    invoke-static {v1, v3}, Llv3;->e(Ljava/lang/Object;Ljava/lang/String;)V

    .line 77
    .line 78
    .line 79
    iget-object v1, v2, Lr;->b:Lcd0;

    .line 80
    .line 81
    invoke-virtual {v1, v2}, Lcd0;->c(Lr;)V

    .line 82
    .line 83
    .line 84
    iput-boolean v0, v2, Lr;->j:Z

    .line 85
    .line 86
    iget-boolean v1, v2, Lr;->k:Z

    .line 87
    .line 88
    if-nez v1, :cond_8

    .line 89
    .line 90
    invoke-static {p0}, Lgw1;->g(I)Z

    .line 91
    .line 92
    .line 93
    move-result p0

    .line 94
    invoke-static {}, Lqy0;->c()V

    .line 95
    .line 96
    .line 97
    move-object v1, v2

    .line 98
    check-cast v1, Lq22;

    .line 99
    .line 100
    invoke-static {}, Lqy0;->c()V

    .line 101
    .line 102
    .line 103
    :try_start_0
    iget-object v3, v1, Lq22;->u:Ljq1;

    .line 104
    .line 105
    const/4 v4, 0x0

    .line 106
    if-eqz v3, :cond_3

    .line 107
    .line 108
    iget-object v5, v1, Lq22;->v:Lbj;

    .line 109
    .line 110
    if-eqz v5, :cond_3

    .line 111
    .line 112
    invoke-interface {v3, v5}, Ljq1;->j(Lqm;)Lx10;

    .line 113
    .line 114
    .line 115
    move-result-object v3

    .line 116
    if-eqz v3, :cond_2

    .line 117
    .line 118
    invoke-virtual {v3}, Lx10;->o()Ljava/lang/Object;

    .line 119
    .line 120
    .line 121
    move-result-object v5

    .line 122
    check-cast v5, Lu10;

    .line 123
    .line 124
    invoke-interface {v5}, Lu10;->L()Lce1;

    .line 125
    .line 126
    .line 127
    move-result-object v5

    .line 128
    iget-boolean v5, v5, Lce1;->c:Z

    .line 129
    .line 130
    if-nez v5, :cond_2

    .line 131
    .line 132
    invoke-virtual {v3}, Lx10;->close()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 133
    .line 134
    .line 135
    goto :goto_1

    .line 136
    :cond_2
    invoke-static {}, Lqy0;->c()V

    .line 137
    .line 138
    .line 139
    move-object v5, v3

    .line 140
    goto :goto_2

    .line 141
    :cond_3
    :goto_1
    invoke-static {}, Lqy0;->c()V

    .line 142
    .line 143
    .line 144
    move-object v5, v4

    .line 145
    :goto_2
    const/4 v3, 0x0

    .line 146
    if-eqz v5, :cond_4

    .line 147
    .line 148
    invoke-static {}, Lqy0;->c()V

    .line 149
    .line 150
    .line 151
    iput-object v4, v2, Lr;->m:Lp90;

    .line 152
    .line 153
    iput-boolean v0, v2, Lr;->k:Z

    .line 154
    .line 155
    iput-boolean v3, v2, Lr;->l:Z

    .line 156
    .line 157
    iget-object p0, v2, Lr;->a:Lth0;

    .line 158
    .line 159
    sget-object v0, Lsh0;->o0:Lsh0;

    .line 160
    .line 161
    invoke-virtual {p0, v0}, Lth0;->a(Lsh0;)V

    .line 162
    .line 163
    .line 164
    iget-object p0, v2, Lr;->m:Lp90;

    .line 165
    .line 166
    invoke-virtual {v2, v5}, Lr;->d(Ljava/lang/Object;)Loc1;

    .line 167
    .line 168
    .line 169
    move-result-object v0

    .line 170
    invoke-virtual {v2, p0, v0}, Lr;->o(Lp90;Loc1;)V

    .line 171
    .line 172
    .line 173
    monitor-enter v1

    .line 174
    :try_start_1
    monitor-exit v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 175
    iget-object v3, v2, Lr;->h:Ljava/lang/String;

    .line 176
    .line 177
    iget-object v4, v2, Lr;->m:Lp90;

    .line 178
    .line 179
    const/4 v8, 0x1

    .line 180
    const/4 v9, 0x1

    .line 181
    const/high16 v6, 0x3f800000    # 1.0f

    .line 182
    .line 183
    const/4 v7, 0x1

    .line 184
    invoke-virtual/range {v2 .. v9}, Lr;->l(Ljava/lang/String;Lp90;Ljava/lang/Object;FZZZ)V

    .line 185
    .line 186
    .line 187
    invoke-static {}, Lqy0;->c()V

    .line 188
    .line 189
    .line 190
    invoke-static {}, Lqy0;->c()V

    .line 191
    .line 192
    .line 193
    goto/16 :goto_4

    .line 194
    .line 195
    :goto_3
    :try_start_2
    monitor-exit v1
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 196
    throw p0

    .line 197
    :catchall_0
    move-exception v0

    .line 198
    move-object p0, v0

    .line 199
    goto :goto_3

    .line 200
    :cond_4
    iget-object v5, v2, Lr;->a:Lth0;

    .line 201
    .line 202
    sget-object v6, Lsh0;->f0:Lsh0;

    .line 203
    .line 204
    invoke-virtual {v5, v6}, Lth0;->a(Lsh0;)V

    .line 205
    .line 206
    .line 207
    iget-object v5, v2, Lr;->f:Lm01;

    .line 208
    .line 209
    if-eqz v5, :cond_5

    .line 210
    .line 211
    iget-object v6, v5, Lm01;->e:Lkq0;

    .line 212
    .line 213
    const/4 v7, 0x3

    .line 214
    invoke-virtual {v6, v7}, Lkq0;->c(I)Landroid/graphics/drawable/Drawable;

    .line 215
    .line 216
    .line 217
    move-result-object v7

    .line 218
    if-eqz v7, :cond_5

    .line 219
    .line 220
    iget v7, v6, Lkq0;->n0:I

    .line 221
    .line 222
    add-int/2addr v7, v0

    .line 223
    iput v7, v6, Lkq0;->n0:I

    .line 224
    .line 225
    const/4 v7, 0x0

    .line 226
    invoke-virtual {v5, v7}, Lm01;->i(F)V

    .line 227
    .line 228
    .line 229
    invoke-virtual {v6}, Lkq0;->b()V

    .line 230
    .line 231
    .line 232
    invoke-virtual {v6}, Lkq0;->a()V

    .line 233
    .line 234
    .line 235
    :cond_5
    iput-boolean v0, v2, Lr;->k:Z

    .line 236
    .line 237
    iput-boolean v3, v2, Lr;->l:Z

    .line 238
    .line 239
    invoke-static {}, Lqy0;->c()V

    .line 240
    .line 241
    .line 242
    sget-object v0, Lgq0;->a:Lgw1;

    .line 243
    .line 244
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 245
    .line 246
    .line 247
    if-eqz p0, :cond_6

    .line 248
    .line 249
    const-class v0, Lq22;

    .line 250
    .line 251
    const-string v3, "controller %x: getDataSource"

    .line 252
    .line 253
    invoke-static {v1}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 254
    .line 255
    .line 256
    move-result v5

    .line 257
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 258
    .line 259
    .line 260
    move-result-object v5

    .line 261
    invoke-static {v3, v5, v0}, Lgq0;->r(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Class;)V

    .line 262
    .line 263
    .line 264
    :cond_6
    iget-object v0, v1, Lq22;->w:Ljr2;

    .line 265
    .line 266
    invoke-interface {v0}, Ljr2;->get()Ljava/lang/Object;

    .line 267
    .line 268
    .line 269
    move-result-object v0

    .line 270
    check-cast v0, Lp90;

    .line 271
    .line 272
    invoke-static {}, Lqy0;->c()V

    .line 273
    .line 274
    .line 275
    iput-object v0, v2, Lr;->m:Lp90;

    .line 276
    .line 277
    invoke-virtual {v2, v0, v4}, Lr;->o(Lp90;Loc1;)V

    .line 278
    .line 279
    .line 280
    if-eqz p0, :cond_7

    .line 281
    .line 282
    sget-object p0, Lr;->s:Ljava/lang/Class;

    .line 283
    .line 284
    const-string v0, "controller %x %s: submitRequest: dataSource: %x"

    .line 285
    .line 286
    invoke-static {v2}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 287
    .line 288
    .line 289
    move-result v1

    .line 290
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 291
    .line 292
    .line 293
    move-result-object v1

    .line 294
    iget-object v3, v2, Lr;->h:Ljava/lang/String;

    .line 295
    .line 296
    iget-object v4, v2, Lr;->m:Lp90;

    .line 297
    .line 298
    invoke-static {v4}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 299
    .line 300
    .line 301
    move-result v4

    .line 302
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 303
    .line 304
    .line 305
    move-result-object v4

    .line 306
    invoke-static {p0, v0, v1, v3, v4}, Lgq0;->q(Ljava/lang/Class;Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)V

    .line 307
    .line 308
    .line 309
    :cond_7
    iget-object p0, v2, Lr;->h:Ljava/lang/String;

    .line 310
    .line 311
    iget-object v0, v2, Lr;->m:Lp90;

    .line 312
    .line 313
    invoke-interface {v0}, Lp90;->a()Z

    .line 314
    .line 315
    .line 316
    move-result v0

    .line 317
    new-instance v1, Lp;

    .line 318
    .line 319
    invoke-direct {v1, v2, p0, v0}, Lp;-><init>(Lr;Ljava/lang/String;Z)V

    .line 320
    .line 321
    .line 322
    iget-object p0, v2, Lr;->m:Lp90;

    .line 323
    .line 324
    iget-object v0, v2, Lr;->c:Lg13;

    .line 325
    .line 326
    check-cast p0, Lo;

    .line 327
    .line 328
    invoke-virtual {p0, v1, v0}, Lo;->k(Loa0;Ljava/util/concurrent/AbstractExecutorService;)V

    .line 329
    .line 330
    .line 331
    invoke-static {}, Lqy0;->c()V

    .line 332
    .line 333
    .line 334
    goto :goto_4

    .line 335
    :catchall_1
    move-exception v0

    .line 336
    move-object p0, v0

    .line 337
    invoke-static {}, Lqy0;->c()V

    .line 338
    .line 339
    .line 340
    throw p0

    .line 341
    :cond_8
    :goto_4
    invoke-static {}, Lqy0;->c()V

    .line 342
    .line 343
    .line 344
    :cond_9
    return-void
.end method

.method public final b()V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lvh0;->b:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-boolean v0, p0, Lvh0;->c:Z

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {p0}, Lvh0;->a()V

    .line 10
    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    invoke-virtual {p0}, Lvh0;->c()V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public final c()V
    .locals 6

    .line 1
    iget-boolean v0, p0, Lvh0;->a:Z

    .line 2
    .line 3
    if-eqz v0, :cond_5

    .line 4
    .line 5
    iget-object v0, p0, Lvh0;->f:Lth0;

    .line 6
    .line 7
    sget-object v1, Lsh0;->d0:Lsh0;

    .line 8
    .line 9
    invoke-virtual {v0, v1}, Lth0;->a(Lsh0;)V

    .line 10
    .line 11
    .line 12
    const/4 v0, 0x0

    .line 13
    iput-boolean v0, p0, Lvh0;->a:Z

    .line 14
    .line 15
    invoke-virtual {p0}, Lvh0;->d()Z

    .line 16
    .line 17
    .line 18
    move-result v2

    .line 19
    if-eqz v2, :cond_5

    .line 20
    .line 21
    iget-object p0, p0, Lvh0;->e:Lrh0;

    .line 22
    .line 23
    if-eqz p0, :cond_5

    .line 24
    .line 25
    check-cast p0, Lr;

    .line 26
    .line 27
    invoke-static {}, Lqy0;->c()V

    .line 28
    .line 29
    .line 30
    sget-object v2, Lgq0;->a:Lgw1;

    .line 31
    .line 32
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 33
    .line 34
    .line 35
    const/4 v2, 0x2

    .line 36
    invoke-static {v2}, Lgw1;->g(I)Z

    .line 37
    .line 38
    .line 39
    move-result v2

    .line 40
    if-eqz v2, :cond_0

    .line 41
    .line 42
    sget-object v2, Lr;->s:Ljava/lang/Class;

    .line 43
    .line 44
    const-string v3, "controller %x %s: onDetach"

    .line 45
    .line 46
    invoke-static {p0}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 47
    .line 48
    .line 49
    move-result v4

    .line 50
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 51
    .line 52
    .line 53
    move-result-object v4

    .line 54
    iget-object v5, p0, Lr;->h:Ljava/lang/String;

    .line 55
    .line 56
    invoke-static {v2, v3, v4, v5}, Lgq0;->p(Ljava/lang/Class;Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;)V

    .line 57
    .line 58
    .line 59
    :cond_0
    iget-object v2, p0, Lr;->a:Lth0;

    .line 60
    .line 61
    invoke-virtual {v2, v1}, Lth0;->a(Lsh0;)V

    .line 62
    .line 63
    .line 64
    iput-boolean v0, p0, Lr;->j:Z

    .line 65
    .line 66
    iget-object v1, p0, Lr;->b:Lcd0;

    .line 67
    .line 68
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 69
    .line 70
    .line 71
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 72
    .line 73
    .line 74
    move-result-object v2

    .line 75
    invoke-virtual {v2}, Landroid/os/Looper;->getThread()Ljava/lang/Thread;

    .line 76
    .line 77
    .line 78
    move-result-object v2

    .line 79
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 80
    .line 81
    .line 82
    move-result-object v3

    .line 83
    if-ne v2, v3, :cond_3

    .line 84
    .line 85
    iget-object v2, v1, Lcd0;->W:Ljava/lang/Object;

    .line 86
    .line 87
    monitor-enter v2

    .line 88
    :try_start_0
    iget-object v3, v1, Lcd0;->Y:Ljava/lang/Object;

    .line 89
    .line 90
    check-cast v3, Ljava/util/ArrayList;

    .line 91
    .line 92
    invoke-virtual {v3, p0}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 93
    .line 94
    .line 95
    move-result v3

    .line 96
    if-eqz v3, :cond_1

    .line 97
    .line 98
    monitor-exit v2

    .line 99
    goto :goto_1

    .line 100
    :cond_1
    iget-object v3, v1, Lcd0;->Y:Ljava/lang/Object;

    .line 101
    .line 102
    check-cast v3, Ljava/util/ArrayList;

    .line 103
    .line 104
    invoke-virtual {v3, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 105
    .line 106
    .line 107
    iget-object p0, v1, Lcd0;->Y:Ljava/lang/Object;

    .line 108
    .line 109
    check-cast p0, Ljava/util/ArrayList;

    .line 110
    .line 111
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 112
    .line 113
    .line 114
    move-result p0

    .line 115
    const/4 v3, 0x1

    .line 116
    if-ne p0, v3, :cond_2

    .line 117
    .line 118
    move v0, v3

    .line 119
    :cond_2
    monitor-exit v2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 120
    if-eqz v0, :cond_4

    .line 121
    .line 122
    iget-object p0, v1, Lcd0;->X:Ljava/lang/Object;

    .line 123
    .line 124
    check-cast p0, Landroid/os/Handler;

    .line 125
    .line 126
    iget-object v0, v1, Lcd0;->a0:Ljava/lang/Object;

    .line 127
    .line 128
    check-cast v0, Ln4;

    .line 129
    .line 130
    invoke-virtual {p0, v0}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 131
    .line 132
    .line 133
    goto :goto_1

    .line 134
    :goto_0
    :try_start_1
    monitor-exit v2
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 135
    throw p0

    .line 136
    :catchall_0
    move-exception p0

    .line 137
    goto :goto_0

    .line 138
    :cond_3
    invoke-virtual {p0}, Lr;->m()V

    .line 139
    .line 140
    .line 141
    :cond_4
    :goto_1
    invoke-static {}, Lqy0;->c()V

    .line 142
    .line 143
    .line 144
    :cond_5
    return-void
.end method

.method public final d()Z
    .locals 1

    .line 1
    iget-object v0, p0, Lvh0;->e:Lrh0;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    check-cast v0, Lr;

    .line 6
    .line 7
    iget-object v0, v0, Lr;->f:Lm01;

    .line 8
    .line 9
    iget-object p0, p0, Lvh0;->d:Luh0;

    .line 10
    .line 11
    if-ne v0, p0, :cond_0

    .line 12
    .line 13
    const/4 p0, 0x1

    .line 14
    return p0

    .line 15
    :cond_0
    const/4 p0, 0x0

    .line 16
    return p0
.end method

.method public final e(Z)V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lvh0;->c:Z

    .line 2
    .line 3
    if-ne v0, p1, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    if-eqz p1, :cond_1

    .line 7
    .line 8
    sget-object v0, Lsh0;->m0:Lsh0;

    .line 9
    .line 10
    goto :goto_0

    .line 11
    :cond_1
    sget-object v0, Lsh0;->n0:Lsh0;

    .line 12
    .line 13
    :goto_0
    iget-object v1, p0, Lvh0;->f:Lth0;

    .line 14
    .line 15
    invoke-virtual {v1, v0}, Lth0;->a(Lsh0;)V

    .line 16
    .line 17
    .line 18
    iput-boolean p1, p0, Lvh0;->c:Z

    .line 19
    .line 20
    invoke-virtual {p0}, Lvh0;->b()V

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method public final f(Lrh0;)V
    .locals 4

    .line 1
    iget-boolean v0, p0, Lvh0;->a:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Lvh0;->c()V

    .line 6
    .line 7
    .line 8
    :cond_0
    invoke-virtual {p0}, Lvh0;->d()Z

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    iget-object v2, p0, Lvh0;->f:Lth0;

    .line 13
    .line 14
    if-eqz v1, :cond_1

    .line 15
    .line 16
    sget-object v1, Lsh0;->Z:Lsh0;

    .line 17
    .line 18
    invoke-virtual {v2, v1}, Lth0;->a(Lsh0;)V

    .line 19
    .line 20
    .line 21
    iget-object v1, p0, Lvh0;->e:Lrh0;

    .line 22
    .line 23
    if-eqz v1, :cond_1

    .line 24
    .line 25
    const/4 v3, 0x0

    .line 26
    check-cast v1, Lq22;

    .line 27
    .line 28
    invoke-virtual {v1, v3}, Lq22;->r(Luh0;)V

    .line 29
    .line 30
    .line 31
    :cond_1
    iput-object p1, p0, Lvh0;->e:Lrh0;

    .line 32
    .line 33
    if-eqz p1, :cond_2

    .line 34
    .line 35
    sget-object p1, Lsh0;->Y:Lsh0;

    .line 36
    .line 37
    invoke-virtual {v2, p1}, Lth0;->a(Lsh0;)V

    .line 38
    .line 39
    .line 40
    iget-object p1, p0, Lvh0;->e:Lrh0;

    .line 41
    .line 42
    iget-object v1, p0, Lvh0;->d:Luh0;

    .line 43
    .line 44
    check-cast p1, Lq22;

    .line 45
    .line 46
    invoke-virtual {p1, v1}, Lq22;->r(Luh0;)V

    .line 47
    .line 48
    .line 49
    goto :goto_0

    .line 50
    :cond_2
    sget-object p1, Lsh0;->a0:Lsh0;

    .line 51
    .line 52
    invoke-virtual {v2, p1}, Lth0;->a(Lsh0;)V

    .line 53
    .line 54
    .line 55
    :goto_0
    if-eqz v0, :cond_3

    .line 56
    .line 57
    invoke-virtual {p0}, Lvh0;->a()V

    .line 58
    .line 59
    .line 60
    :cond_3
    return-void
.end method

.method public final toString()Ljava/lang/String;
    .locals 3

    .line 1
    invoke-static {p0}, Luu3;->c(Ljava/lang/Object;)Lag3;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, "controllerAttached"

    .line 6
    .line 7
    iget-boolean v2, p0, Lvh0;->a:Z

    .line 8
    .line 9
    invoke-virtual {v0, v1, v2}, Lag3;->D(Ljava/lang/String;Z)V

    .line 10
    .line 11
    .line 12
    const-string v1, "holderAttached"

    .line 13
    .line 14
    iget-boolean v2, p0, Lvh0;->b:Z

    .line 15
    .line 16
    invoke-virtual {v0, v1, v2}, Lag3;->D(Ljava/lang/String;Z)V

    .line 17
    .line 18
    .line 19
    const-string v1, "drawableVisible"

    .line 20
    .line 21
    iget-boolean v2, p0, Lvh0;->c:Z

    .line 22
    .line 23
    invoke-virtual {v0, v1, v2}, Lag3;->D(Ljava/lang/String;Z)V

    .line 24
    .line 25
    .line 26
    iget-object p0, p0, Lvh0;->f:Lth0;

    .line 27
    .line 28
    iget-object p0, p0, Lth0;->a:Ljava/util/concurrent/ArrayBlockingQueue;

    .line 29
    .line 30
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    const-string v1, "events"

    .line 35
    .line 36
    invoke-virtual {v0, p0, v1}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    invoke-virtual {v0}, Lag3;->toString()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    return-object p0
.end method
