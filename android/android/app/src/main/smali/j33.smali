.class public final Lj33;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lo23;

.field public final b:Liw2;

.field public final c:Ljava/lang/Object;

.field public d:Lp30;

.field public final e:Lwb;

.field public final f:Lpa;

.field public g:Z

.field public final h:Ljava/util/LinkedHashMap;

.field public final i:Ljava/util/LinkedHashMap;

.field public final j:Ljava/util/LinkedHashSet;

.field public final k:Ljava/util/LinkedHashSet;

.field public l:Lwd2;

.field public m:Lb4;

.field public n:Lc4;

.field public o:Ljg;

.field public final p:Lf33;

.field public final q:Lwb;


# direct methods
.method public constructor <init>(Lo23;Liw2;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lj33;->a:Lo23;

    .line 8
    .line 9
    iput-object p2, p0, Lj33;->b:Liw2;

    .line 10
    .line 11
    new-instance p1, Ljava/lang/Object;

    .line 12
    .line 13
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lj33;->c:Ljava/lang/Object;

    .line 17
    .line 18
    const/4 p1, 0x0

    .line 19
    invoke-static {p1}, Lfv3;->b(I)Lwb;

    .line 20
    .line 21
    .line 22
    move-result-object p2

    .line 23
    iput-object p2, p0, Lj33;->e:Lwb;

    .line 24
    .line 25
    new-instance p2, Lpa;

    .line 26
    .line 27
    invoke-direct {p2}, Lpa;-><init>()V

    .line 28
    .line 29
    .line 30
    iput-object p2, p0, Lj33;->f:Lpa;

    .line 31
    .line 32
    new-instance p2, Ljava/util/LinkedHashMap;

    .line 33
    .line 34
    invoke-direct {p2}, Ljava/util/LinkedHashMap;-><init>()V

    .line 35
    .line 36
    .line 37
    iput-object p2, p0, Lj33;->h:Ljava/util/LinkedHashMap;

    .line 38
    .line 39
    new-instance p2, Ljava/util/LinkedHashMap;

    .line 40
    .line 41
    invoke-direct {p2}, Ljava/util/LinkedHashMap;-><init>()V

    .line 42
    .line 43
    .line 44
    iput-object p2, p0, Lj33;->i:Ljava/util/LinkedHashMap;

    .line 45
    .line 46
    new-instance p2, Ljava/util/LinkedHashSet;

    .line 47
    .line 48
    invoke-direct {p2}, Ljava/util/LinkedHashSet;-><init>()V

    .line 49
    .line 50
    .line 51
    iput-object p2, p0, Lj33;->j:Ljava/util/LinkedHashSet;

    .line 52
    .line 53
    new-instance p2, Ljava/util/LinkedHashSet;

    .line 54
    .line 55
    invoke-direct {p2}, Ljava/util/LinkedHashSet;-><init>()V

    .line 56
    .line 57
    .line 58
    iput-object p2, p0, Lj33;->k:Ljava/util/LinkedHashSet;

    .line 59
    .line 60
    new-instance p2, Lf33;

    .line 61
    .line 62
    invoke-direct {p2, p0}, Lf33;-><init>(Lj33;)V

    .line 63
    .line 64
    .line 65
    iput-object p2, p0, Lj33;->p:Lf33;

    .line 66
    .line 67
    invoke-static {p1}, Lfv3;->b(I)Lwb;

    .line 68
    .line 69
    .line 70
    move-result-object p1

    .line 71
    iput-object p1, p0, Lj33;->q:Lwb;

    .line 72
    .line 73
    return-void
.end method


# virtual methods
.method public final a(Ls60;)Ljava/lang/Object;
    .locals 16

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v0, p1

    .line 4
    .line 5
    const-string v2, "Update RepeatingRequest: "

    .line 6
    .line 7
    instance-of v3, v0, Lh33;

    .line 8
    .line 9
    if-eqz v3, :cond_0

    .line 10
    .line 11
    move-object v3, v0

    .line 12
    check-cast v3, Lh33;

    .line 13
    .line 14
    iget v4, v3, Lh33;->Z:I

    .line 15
    .line 16
    const/high16 v5, -0x80000000

    .line 17
    .line 18
    and-int v6, v4, v5

    .line 19
    .line 20
    if-eqz v6, :cond_0

    .line 21
    .line 22
    sub-int/2addr v4, v5

    .line 23
    iput v4, v3, Lh33;->Z:I

    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_0
    new-instance v3, Lh33;

    .line 27
    .line 28
    invoke-direct {v3, v1, v0}, Lh33;-><init>(Lj33;Ls60;)V

    .line 29
    .line 30
    .line 31
    :goto_0
    iget-object v0, v3, Lh33;->X:Ljava/lang/Object;

    .line 32
    .line 33
    sget-object v4, Lq70;->W:Lq70;

    .line 34
    .line 35
    iget v5, v3, Lh33;->Z:I

    .line 36
    .line 37
    const/4 v6, 0x0

    .line 38
    const/4 v7, 0x1

    .line 39
    const/4 v8, 0x0

    .line 40
    if-eqz v5, :cond_2

    .line 41
    .line 42
    if-ne v5, v7, :cond_1

    .line 43
    .line 44
    iget-object v3, v3, Lh33;->W:Lpc2;

    .line 45
    .line 46
    :try_start_0
    invoke-static {v0}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catch Ljava/util/concurrent/CancellationException; {:try_start_0 .. :try_end_0} :catch_0

    .line 47
    .line 48
    .line 49
    goto :goto_1

    .line 50
    :cond_1
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 51
    .line 52
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 53
    .line 54
    .line 55
    return-object v8

    .line 56
    :cond_2
    invoke-static {v0}, Lpw3;->c(Ljava/lang/Object;)V

    .line 57
    .line 58
    .line 59
    new-instance v5, Lpc2;

    .line 60
    .line 61
    invoke-direct {v5}, Ljava/lang/Object;-><init>()V

    .line 62
    .line 63
    .line 64
    :try_start_1
    iget-object v0, v1, Lj33;->a:Lo23;

    .line 65
    .line 66
    invoke-virtual {v0}, Lo23;->a()Lrs;

    .line 67
    .line 68
    .line 69
    move-result-object v0

    .line 70
    iput-object v5, v3, Lh33;->W:Lpc2;

    .line 71
    .line 72
    iput v7, v3, Lh33;->Z:I

    .line 73
    .line 74
    invoke-virtual {v0, v3}, Lrs;->e(Lq60;)Ljava/lang/Object;

    .line 75
    .line 76
    .line 77
    move-result-object v0
    :try_end_1
    .catch Ljava/util/concurrent/CancellationException; {:try_start_1 .. :try_end_1} :catch_1

    .line 78
    if-ne v0, v4, :cond_3

    .line 79
    .line 80
    return-object v4

    .line 81
    :cond_3
    move-object v3, v5

    .line 82
    :goto_1
    :try_start_2
    move-object v4, v0

    .line 83
    check-cast v4, Ljava/lang/AutoCloseable;
    :try_end_2
    .catch Ljava/util/concurrent/CancellationException; {:try_start_2 .. :try_end_2} :catch_0

    .line 84
    .line 85
    :try_start_3
    move-object v0, v4

    .line 86
    check-cast v0, Lus;

    .line 87
    .line 88
    iget-object v5, v1, Lj33;->c:Ljava/lang/Object;

    .line 89
    .line 90
    monitor-enter v5
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 91
    :try_start_4
    iget-object v7, v1, Lj33;->j:Ljava/util/LinkedHashSet;

    .line 92
    .line 93
    invoke-interface {v7}, Ljava/util/Set;->isEmpty()Z

    .line 94
    .line 95
    .line 96
    move-result v7

    .line 97
    if-eqz v7, :cond_4

    .line 98
    .line 99
    move-object v7, v8

    .line 100
    move-object v9, v7

    .line 101
    goto :goto_2

    .line 102
    :cond_4
    iget-object v14, v1, Lj33;->l:Lwd2;

    .line 103
    .line 104
    iget-object v7, v1, Lj33;->j:Ljava/util/LinkedHashSet;

    .line 105
    .line 106
    invoke-static {v7}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 107
    .line 108
    .line 109
    move-result-object v10

    .line 110
    iget-object v7, v1, Lj33;->b:Liw2;

    .line 111
    .line 112
    iget-object v9, v1, Lj33;->l:Lwd2;

    .line 113
    .line 114
    invoke-interface {v7, v9}, Liw2;->b(Lwd2;)Ljava/util/Map;

    .line 115
    .line 116
    .line 117
    move-result-object v7

    .line 118
    iget-object v9, v1, Lj33;->h:Ljava/util/LinkedHashMap;

    .line 119
    .line 120
    invoke-static {v9}, Lfp1;->k(Ljava/util/LinkedHashMap;)Ljava/util/Map;

    .line 121
    .line 122
    .line 123
    move-result-object v9

    .line 124
    invoke-static {v7, v9}, Lfp1;->g(Ljava/util/Map;Ljava/util/Map;)Ljava/util/LinkedHashMap;

    .line 125
    .line 126
    .line 127
    move-result-object v11

    .line 128
    iget-object v7, v1, Lj33;->i:Ljava/util/LinkedHashMap;

    .line 129
    .line 130
    invoke-static {v7}, Lfp1;->l(Ljava/util/Map;)Ljava/util/LinkedHashMap;

    .line 131
    .line 132
    .line 133
    move-result-object v12

    .line 134
    sget-object v7, Lnu2;->b:Lds1;

    .line 135
    .line 136
    iget-object v9, v1, Lj33;->e:Lwb;

    .line 137
    .line 138
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 139
    .line 140
    .line 141
    sget-object v13, Lwb;->b:Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;

    .line 142
    .line 143
    invoke-virtual {v13, v9}, Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;->incrementAndGet(Ljava/lang/Object;)I

    .line 144
    .line 145
    .line 146
    move-result v9

    .line 147
    new-instance v13, Ljava/lang/Integer;

    .line 148
    .line 149
    invoke-direct {v13, v9}, Ljava/lang/Integer;-><init>(I)V

    .line 150
    .line 151
    .line 152
    invoke-interface {v12, v7, v13}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 153
    .line 154
    .line 155
    iget-object v7, v1, Lj33;->k:Ljava/util/LinkedHashSet;

    .line 156
    .line 157
    invoke-static {v7}, Lp20;->X(Ljava/util/Collection;)Ljava/util/ArrayList;

    .line 158
    .line 159
    .line 160
    move-result-object v13

    .line 161
    iget-object v7, v1, Lj33;->p:Lf33;

    .line 162
    .line 163
    invoke-virtual {v13, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 164
    .line 165
    .line 166
    new-instance v9, Lhd2;

    .line 167
    .line 168
    const/16 v15, 0x20

    .line 169
    .line 170
    invoke-direct/range {v9 .. v15}, Lhd2;-><init>(Ljava/util/List;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashMap;Ljava/util/ArrayList;Lwd2;I)V

    .line 171
    .line 172
    .line 173
    move-object v7, v9

    .line 174
    :goto_2
    iget-object v10, v1, Lj33;->d:Lp30;

    .line 175
    .line 176
    iput-boolean v6, v1, Lj33;->g:Z

    .line 177
    .line 178
    iput-object v8, v1, Lj33;->d:Lp30;
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 179
    .line 180
    :try_start_5
    monitor-exit v5

    .line 181
    if-nez v9, :cond_5

    .line 182
    .line 183
    invoke-virtual {v0}, Lus;->o()V

    .line 184
    .line 185
    .line 186
    iput-object v10, v3, Lpc2;->W:Ljava/lang/Object;

    .line 187
    .line 188
    goto :goto_5

    .line 189
    :cond_5
    if-eqz v10, :cond_6

    .line 190
    .line 191
    iget-object v5, v1, Lj33;->c:Ljava/lang/Object;

    .line 192
    .line 193
    monitor-enter v5
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 194
    :try_start_6
    iget-object v9, v1, Lj33;->f:Lpa;

    .line 195
    .line 196
    new-instance v11, Lg33;

    .line 197
    .line 198
    iget-object v12, v1, Lj33;->e:Lwb;

    .line 199
    .line 200
    iget v12, v12, Lwb;->a:I

    .line 201
    .line 202
    invoke-direct {v11, v12, v10}, Lg33;-><init>(ILp30;)V

    .line 203
    .line 204
    .line 205
    invoke-virtual {v9, v11}, Lpa;->addLast(Ljava/lang/Object;)V

    .line 206
    .line 207
    .line 208
    iget-object v9, v1, Lj33;->q:Lwb;

    .line 209
    .line 210
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 211
    .line 212
    .line 213
    sget-object v10, Lwb;->b:Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;

    .line 214
    .line 215
    invoke-virtual {v10, v9}, Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;->incrementAndGet(Ljava/lang/Object;)I

    .line 216
    .line 217
    .line 218
    move-result v9
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_0

    .line 219
    :try_start_7
    monitor-exit v5

    .line 220
    new-instance v5, Ljava/lang/Integer;

    .line 221
    .line 222
    invoke-direct {v5, v9}, Ljava/lang/Integer;-><init>(I)V

    .line 223
    .line 224
    .line 225
    goto :goto_3

    .line 226
    :catchall_0
    move-exception v0

    .line 227
    monitor-exit v5

    .line 228
    throw v0

    .line 229
    :cond_6
    :goto_3
    const-string v5, "CXCP"

    .line 230
    .line 231
    invoke-static {v5}, Lzi3;->f(Ljava/lang/String;)Z

    .line 232
    .line 233
    .line 234
    move-result v5

    .line 235
    if-eqz v5, :cond_7

    .line 236
    .line 237
    const-string v5, "CXCP"

    .line 238
    .line 239
    new-instance v9, Ljava/lang/StringBuilder;

    .line 240
    .line 241
    invoke-direct {v9, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 242
    .line 243
    .line 244
    invoke-virtual {v9, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 245
    .line 246
    .line 247
    invoke-virtual {v9}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 248
    .line 249
    .line 250
    move-result-object v2

    .line 251
    invoke-static {v5, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 252
    .line 253
    .line 254
    :cond_7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 255
    .line 256
    .line 257
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 258
    .line 259
    .line 260
    iget-object v2, v0, Lus;->W:Lku1;

    .line 261
    .line 262
    invoke-virtual {v2}, Lku1;->a()Z

    .line 263
    .line 264
    .line 265
    move-result v2

    .line 266
    if-nez v2, :cond_8

    .line 267
    .line 268
    iget-object v2, v0, Lus;->X:Lf21;

    .line 269
    .line 270
    invoke-virtual {v2, v7}, Lf21;->d(Lhd2;)V

    .line 271
    .line 272
    .line 273
    goto :goto_4

    .line 274
    :cond_8
    const-string v2, "Cannot call startRepeating on "

    .line 275
    .line 276
    const-string v5, " after close."

    .line 277
    .line 278
    invoke-static {v0, v5, v2}, Lp42;->d(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 279
    .line 280
    .line 281
    :goto_4
    iget-object v2, v7, Lhd2;->b:Ljava/util/Map;

    .line 282
    .line 283
    invoke-virtual {v1, v0, v2}, Lj33;->b(Lus;Ljava/util/Map;)V
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_2

    .line 284
    .line 285
    .line 286
    :goto_5
    :try_start_8
    invoke-static {v4, v8}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V
    :try_end_8
    .catch Ljava/util/concurrent/CancellationException; {:try_start_8 .. :try_end_8} :catch_0

    .line 287
    .line 288
    .line 289
    goto :goto_9

    .line 290
    :goto_6
    move-object v2, v0

    .line 291
    goto :goto_7

    .line 292
    :catchall_1
    move-exception v0

    .line 293
    :try_start_9
    monitor-exit v5

    .line 294
    throw v0
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_2

    .line 295
    :catchall_2
    move-exception v0

    .line 296
    goto :goto_6

    .line 297
    :goto_7
    :try_start_a
    throw v2
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_3

    .line 298
    :catchall_3
    move-exception v0

    .line 299
    :try_start_b
    invoke-static {v4, v2}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 300
    .line 301
    .line 302
    throw v0
    :try_end_b
    .catch Ljava/util/concurrent/CancellationException; {:try_start_b .. :try_end_b} :catch_0

    .line 303
    :catch_0
    move-exception v0

    .line 304
    goto :goto_8

    .line 305
    :catch_1
    move-exception v0

    .line 306
    move-object v3, v5

    .line 307
    :goto_8
    const-string v2, "CXCP"

    .line 308
    .line 309
    invoke-static {v2}, Lzi3;->f(Ljava/lang/String;)Z

    .line 310
    .line 311
    .line 312
    move-result v2

    .line 313
    if-eqz v2, :cond_9

    .line 314
    .line 315
    const-string v2, "CXCP"

    .line 316
    .line 317
    new-instance v4, Ljava/lang/StringBuilder;

    .line 318
    .line 319
    const-string v5, "Cannot acquire session at "

    .line 320
    .line 321
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 322
    .line 323
    .line 324
    invoke-virtual {v4, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 325
    .line 326
    .line 327
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 328
    .line 329
    .line 330
    move-result-object v4

    .line 331
    invoke-static {v2, v4, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 332
    .line 333
    .line 334
    :cond_9
    iget-object v2, v1, Lj33;->c:Ljava/lang/Object;

    .line 335
    .line 336
    monitor-enter v2

    .line 337
    :try_start_c
    iget-boolean v0, v1, Lj33;->g:Z

    .line 338
    .line 339
    if-eqz v0, :cond_a

    .line 340
    .line 341
    iput-boolean v6, v1, Lj33;->g:Z

    .line 342
    .line 343
    iget-object v0, v1, Lj33;->d:Lp30;

    .line 344
    .line 345
    iput-object v0, v3, Lpc2;->W:Ljava/lang/Object;

    .line 346
    .line 347
    iput-object v8, v1, Lj33;->d:Lp30;
    :try_end_c
    .catchall {:try_start_c .. :try_end_c} :catchall_4

    .line 348
    .line 349
    :cond_a
    monitor-exit v2

    .line 350
    :goto_9
    iget-object v0, v3, Lpc2;->W:Ljava/lang/Object;

    .line 351
    .line 352
    check-cast v0, Lp30;

    .line 353
    .line 354
    if-eqz v0, :cond_b

    .line 355
    .line 356
    sget-object v1, Ln13;->a:Ln13;

    .line 357
    .line 358
    invoke-virtual {v0, v1}, Loh1;->T(Ljava/lang/Object;)Z

    .line 359
    .line 360
    .line 361
    :cond_b
    sget-object v0, Ln13;->a:Ln13;

    .line 362
    .line 363
    return-object v0

    .line 364
    :catchall_4
    move-exception v0

    .line 365
    monitor-exit v2

    .line 366
    throw v0
.end method

.method public final b(Lus;Ljava/util/Map;)V
    .locals 10

    .line 1
    sget-object v0, Landroid/hardware/camera2/CaptureRequest;->CONTROL_AE_MODE:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    if-eqz p2, :cond_0

    .line 8
    .line 9
    invoke-interface {p2, v0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    goto :goto_0

    .line 14
    :cond_0
    move-object v0, v1

    .line 15
    :goto_0
    instance-of v2, v0, Ljava/lang/Integer;

    .line 16
    .line 17
    if-eqz v2, :cond_1

    .line 18
    .line 19
    check-cast v0, Ljava/lang/Integer;

    .line 20
    .line 21
    goto :goto_1

    .line 22
    :cond_1
    move-object v0, v1

    .line 23
    :goto_1
    if-eqz v0, :cond_2

    .line 24
    .line 25
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    sget-object v2, Lb4;->b:Ljava/util/List;

    .line 30
    .line 31
    invoke-static {v0}, Lwj3;->b(I)Lb4;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    move-object v3, v0

    .line 36
    goto :goto_2

    .line 37
    :cond_2
    move-object v3, v1

    .line 38
    :goto_2
    sget-object v0, Landroid/hardware/camera2/CaptureRequest;->CONTROL_AF_MODE:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 39
    .line 40
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 41
    .line 42
    .line 43
    if-eqz p2, :cond_3

    .line 44
    .line 45
    invoke-interface {p2, v0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    move-result-object v0

    .line 49
    goto :goto_3

    .line 50
    :cond_3
    move-object v0, v1

    .line 51
    :goto_3
    instance-of v2, v0, Ljava/lang/Integer;

    .line 52
    .line 53
    if-eqz v2, :cond_4

    .line 54
    .line 55
    check-cast v0, Ljava/lang/Integer;

    .line 56
    .line 57
    goto :goto_4

    .line 58
    :cond_4
    move-object v0, v1

    .line 59
    :goto_4
    if-eqz v0, :cond_7

    .line 60
    .line 61
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 62
    .line 63
    .line 64
    move-result v0

    .line 65
    sget-object v2, Lc4;->b:Ljava/util/List;

    .line 66
    .line 67
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 68
    .line 69
    .line 70
    move-result-object v2

    .line 71
    :cond_5
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 72
    .line 73
    .line 74
    move-result v4

    .line 75
    if-eqz v4, :cond_6

    .line 76
    .line 77
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 78
    .line 79
    .line 80
    move-result-object v4

    .line 81
    move-object v5, v4

    .line 82
    check-cast v5, Lc4;

    .line 83
    .line 84
    iget-byte v5, v5, Lc4;->a:B

    .line 85
    .line 86
    if-ne v5, v0, :cond_5

    .line 87
    .line 88
    goto :goto_5

    .line 89
    :cond_6
    move-object v4, v1

    .line 90
    :goto_5
    check-cast v4, Lc4;

    .line 91
    .line 92
    goto :goto_6

    .line 93
    :cond_7
    move-object v4, v1

    .line 94
    :goto_6
    sget-object v0, Landroid/hardware/camera2/CaptureRequest;->CONTROL_AWB_MODE:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 95
    .line 96
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 97
    .line 98
    .line 99
    if-eqz p2, :cond_8

    .line 100
    .line 101
    invoke-interface {p2, v0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 102
    .line 103
    .line 104
    move-result-object p2

    .line 105
    goto :goto_7

    .line 106
    :cond_8
    move-object p2, v1

    .line 107
    :goto_7
    instance-of v0, p2, Ljava/lang/Integer;

    .line 108
    .line 109
    if-eqz v0, :cond_9

    .line 110
    .line 111
    check-cast p2, Ljava/lang/Integer;

    .line 112
    .line 113
    goto :goto_8

    .line 114
    :cond_9
    move-object p2, v1

    .line 115
    :goto_8
    if-eqz p2, :cond_c

    .line 116
    .line 117
    invoke-virtual {p2}, Ljava/lang/Number;->intValue()I

    .line 118
    .line 119
    .line 120
    move-result p2

    .line 121
    sget-object v0, Ljg;->b:Ljava/util/List;

    .line 122
    .line 123
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 124
    .line 125
    .line 126
    move-result-object v0

    .line 127
    :cond_a
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 128
    .line 129
    .line 130
    move-result v2

    .line 131
    if-eqz v2, :cond_b

    .line 132
    .line 133
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 134
    .line 135
    .line 136
    move-result-object v2

    .line 137
    move-object v5, v2

    .line 138
    check-cast v5, Ljg;

    .line 139
    .line 140
    iget-byte v5, v5, Ljg;->a:B

    .line 141
    .line 142
    if-ne v5, p2, :cond_a

    .line 143
    .line 144
    move-object v1, v2

    .line 145
    :cond_b
    check-cast v1, Ljg;

    .line 146
    .line 147
    :cond_c
    move-object v5, v1

    .line 148
    const/4 p2, 0x0

    .line 149
    const/4 v0, 0x1

    .line 150
    if-eqz v3, :cond_d

    .line 151
    .line 152
    iget-object v1, p0, Lj33;->m:Lb4;

    .line 153
    .line 154
    invoke-virtual {v3, v1}, Lb4;->equals(Ljava/lang/Object;)Z

    .line 155
    .line 156
    .line 157
    move-result v1

    .line 158
    if-nez v1, :cond_d

    .line 159
    .line 160
    move v1, v0

    .line 161
    goto :goto_9

    .line 162
    :cond_d
    move v1, p2

    .line 163
    :goto_9
    if-eqz v4, :cond_e

    .line 164
    .line 165
    iget-object v2, p0, Lj33;->n:Lc4;

    .line 166
    .line 167
    invoke-virtual {v4, v2}, Lc4;->equals(Ljava/lang/Object;)Z

    .line 168
    .line 169
    .line 170
    move-result v2

    .line 171
    if-nez v2, :cond_e

    .line 172
    .line 173
    move v2, v0

    .line 174
    goto :goto_a

    .line 175
    :cond_e
    move v2, p2

    .line 176
    :goto_a
    if-eqz v5, :cond_f

    .line 177
    .line 178
    iget-object v6, p0, Lj33;->o:Ljg;

    .line 179
    .line 180
    invoke-virtual {v5, v6}, Ljg;->equals(Ljava/lang/Object;)Z

    .line 181
    .line 182
    .line 183
    move-result v6

    .line 184
    if-nez v6, :cond_f

    .line 185
    .line 186
    move p2, v0

    .line 187
    :cond_f
    if-nez v1, :cond_10

    .line 188
    .line 189
    if-nez v2, :cond_10

    .line 190
    .line 191
    if-eqz p2, :cond_14

    .line 192
    .line 193
    :cond_10
    const-string v0, "CXCP"

    .line 194
    .line 195
    invoke-static {v0}, Lzi3;->f(Ljava/lang/String;)Z

    .line 196
    .line 197
    .line 198
    move-result v6

    .line 199
    if-eqz v6, :cond_11

    .line 200
    .line 201
    new-instance v6, Ljava/lang/StringBuilder;

    .line 202
    .line 203
    const-string v7, "UseCaseCameraState: Updating 3A modes: AE("

    .line 204
    .line 205
    invoke-direct {v6, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 206
    .line 207
    .line 208
    invoke-virtual {v6, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 209
    .line 210
    .line 211
    const-string v7, ", changed="

    .line 212
    .line 213
    invoke-virtual {v6, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 214
    .line 215
    .line 216
    invoke-virtual {v6, v1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 217
    .line 218
    .line 219
    const-string v1, "), AF("

    .line 220
    .line 221
    invoke-virtual {v6, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 222
    .line 223
    .line 224
    invoke-virtual {v6, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 225
    .line 226
    .line 227
    invoke-virtual {v6, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 228
    .line 229
    .line 230
    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 231
    .line 232
    .line 233
    const-string v1, "), AWB("

    .line 234
    .line 235
    invoke-virtual {v6, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 236
    .line 237
    .line 238
    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 239
    .line 240
    .line 241
    invoke-virtual {v6, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 242
    .line 243
    .line 244
    invoke-virtual {v6, p2}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 245
    .line 246
    .line 247
    const-string p2, ")"

    .line 248
    .line 249
    invoke-virtual {v6, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 250
    .line 251
    .line 252
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 253
    .line 254
    .line 255
    move-result-object p2

    .line 256
    invoke-static {v0, p2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 257
    .line 258
    .line 259
    :cond_11
    const/4 v8, 0x0

    .line 260
    const/16 v9, 0x1f8

    .line 261
    .line 262
    const/4 v6, 0x0

    .line 263
    const/4 v7, 0x0

    .line 264
    move-object v2, p1

    .line 265
    invoke-static/range {v2 .. v9}, Lur;->d(Lus;Lb4;Lc4;Ljg;Ljava/util/List;Ljava/util/List;Ljava/util/List;I)Lad0;

    .line 266
    .line 267
    .line 268
    if-eqz v3, :cond_12

    .line 269
    .line 270
    iput-object v3, p0, Lj33;->m:Lb4;

    .line 271
    .line 272
    :cond_12
    if-eqz v4, :cond_13

    .line 273
    .line 274
    iput-object v4, p0, Lj33;->n:Lc4;

    .line 275
    .line 276
    :cond_13
    if-eqz v5, :cond_14

    .line 277
    .line 278
    iput-object v5, p0, Lj33;->o:Ljg;

    .line 279
    .line 280
    :cond_14
    return-void
.end method

.method public final c(Ljava/util/LinkedHashMap;Ljava/util/Map;Ljava/util/LinkedHashSet;Lwd2;Ljava/util/Set;Ls60;)Ljava/lang/Object;
    .locals 7

    .line 1
    const-string v0, "UseCaseCameraState#updateState: parameters = "

    .line 2
    .line 3
    instance-of v1, p6, Li33;

    .line 4
    .line 5
    if-eqz v1, :cond_0

    .line 6
    .line 7
    move-object v1, p6

    .line 8
    check-cast v1, Li33;

    .line 9
    .line 10
    iget v2, v1, Li33;->Z:I

    .line 11
    .line 12
    const/high16 v3, -0x80000000

    .line 13
    .line 14
    and-int v4, v2, v3

    .line 15
    .line 16
    if-eqz v4, :cond_0

    .line 17
    .line 18
    sub-int/2addr v2, v3

    .line 19
    iput v2, v1, Li33;->Z:I

    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    new-instance v1, Li33;

    .line 23
    .line 24
    invoke-direct {v1, p0, p6}, Li33;-><init>(Lj33;Ls60;)V

    .line 25
    .line 26
    .line 27
    :goto_0
    iget-object p6, v1, Li33;->X:Ljava/lang/Object;

    .line 28
    .line 29
    sget-object v2, Lq70;->W:Lq70;

    .line 30
    .line 31
    iget v3, v1, Li33;->Z:I

    .line 32
    .line 33
    const/4 v4, 0x1

    .line 34
    if-eqz v3, :cond_2

    .line 35
    .line 36
    if-ne v3, v4, :cond_1

    .line 37
    .line 38
    iget-object p0, v1, Li33;->W:Lpc2;

    .line 39
    .line 40
    invoke-static {p6}, Lpw3;->c(Ljava/lang/Object;)V

    .line 41
    .line 42
    .line 43
    goto/16 :goto_1

    .line 44
    .line 45
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 46
    .line 47
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    const/4 p0, 0x0

    .line 51
    return-object p0

    .line 52
    :cond_2
    invoke-static {p6}, Lpw3;->c(Ljava/lang/Object;)V

    .line 53
    .line 54
    .line 55
    new-instance p6, Lpc2;

    .line 56
    .line 57
    invoke-direct {p6}, Ljava/lang/Object;-><init>()V

    .line 58
    .line 59
    .line 60
    iget-object v3, p0, Lj33;->c:Ljava/lang/Object;

    .line 61
    .line 62
    monitor-enter v3

    .line 63
    :try_start_0
    const-string v5, "CXCP"

    .line 64
    .line 65
    invoke-static {v5}, Lzi3;->f(Ljava/lang/String;)Z

    .line 66
    .line 67
    .line 68
    move-result v5

    .line 69
    if-eqz v5, :cond_3

    .line 70
    .line 71
    const-string v5, "CXCP"

    .line 72
    .line 73
    new-instance v6, Ljava/lang/StringBuilder;

    .line 74
    .line 75
    invoke-direct {v6, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 76
    .line 77
    .line 78
    invoke-virtual {v6, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 79
    .line 80
    .line 81
    const-string v0, ", internalParameters = "

    .line 82
    .line 83
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 84
    .line 85
    .line 86
    invoke-virtual {v6, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 87
    .line 88
    .line 89
    const-string v0, ", streams = "

    .line 90
    .line 91
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 92
    .line 93
    .line 94
    invoke-virtual {v6, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 95
    .line 96
    .line 97
    const-string v0, ", template = "

    .line 98
    .line 99
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 100
    .line 101
    .line 102
    invoke-virtual {v6, p4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 103
    .line 104
    .line 105
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 106
    .line 107
    .line 108
    move-result-object v0

    .line 109
    invoke-static {v5, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 110
    .line 111
    .line 112
    :cond_3
    if-eqz p1, :cond_4

    .line 113
    .line 114
    iget-object v0, p0, Lj33;->h:Ljava/util/LinkedHashMap;

    .line 115
    .line 116
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->clear()V

    .line 117
    .line 118
    .line 119
    iget-object v0, p0, Lj33;->h:Ljava/util/LinkedHashMap;

    .line 120
    .line 121
    invoke-interface {v0, p1}, Ljava/util/Map;->putAll(Ljava/util/Map;)V

    .line 122
    .line 123
    .line 124
    :cond_4
    if-eqz p2, :cond_5

    .line 125
    .line 126
    iget-object p1, p0, Lj33;->i:Ljava/util/LinkedHashMap;

    .line 127
    .line 128
    invoke-virtual {p1}, Ljava/util/LinkedHashMap;->clear()V

    .line 129
    .line 130
    .line 131
    iget-object p1, p0, Lj33;->i:Ljava/util/LinkedHashMap;

    .line 132
    .line 133
    invoke-interface {p1, p2}, Ljava/util/Map;->putAll(Ljava/util/Map;)V

    .line 134
    .line 135
    .line 136
    :cond_5
    if-eqz p3, :cond_6

    .line 137
    .line 138
    iget-object p1, p0, Lj33;->j:Ljava/util/LinkedHashSet;

    .line 139
    .line 140
    invoke-interface {p1}, Ljava/util/Set;->clear()V

    .line 141
    .line 142
    .line 143
    iget-object p1, p0, Lj33;->j:Ljava/util/LinkedHashSet;

    .line 144
    .line 145
    invoke-interface {p1, p3}, Ljava/util/Set;->addAll(Ljava/util/Collection;)Z

    .line 146
    .line 147
    .line 148
    :cond_6
    if-eqz p4, :cond_7

    .line 149
    .line 150
    iput-object p4, p0, Lj33;->l:Lwd2;

    .line 151
    .line 152
    :cond_7
    if-eqz p5, :cond_8

    .line 153
    .line 154
    iget-object p1, p0, Lj33;->k:Ljava/util/LinkedHashSet;

    .line 155
    .line 156
    invoke-interface {p1}, Ljava/util/Set;->clear()V

    .line 157
    .line 158
    .line 159
    iget-object p1, p0, Lj33;->k:Ljava/util/LinkedHashSet;

    .line 160
    .line 161
    invoke-interface {p1, p5}, Ljava/util/Set;->addAll(Ljava/util/Collection;)Z

    .line 162
    .line 163
    .line 164
    :cond_8
    iget-object p1, p0, Lj33;->d:Lp30;

    .line 165
    .line 166
    if-nez p1, :cond_9

    .line 167
    .line 168
    new-instance p1, Lp30;

    .line 169
    .line 170
    invoke-direct {p1}, Lp30;-><init>()V

    .line 171
    .line 172
    .line 173
    iput-object p1, p0, Lj33;->d:Lp30;

    .line 174
    .line 175
    :cond_9
    iget-boolean p2, p0, Lj33;->g:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 176
    .line 177
    if-eqz p2, :cond_a

    .line 178
    .line 179
    monitor-exit v3

    .line 180
    return-object p1

    .line 181
    :cond_a
    :try_start_1
    iput-boolean v4, p0, Lj33;->g:Z

    .line 182
    .line 183
    iput-object p1, p6, Lpc2;->W:Ljava/lang/Object;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 184
    .line 185
    monitor-exit v3

    .line 186
    iput-object p6, v1, Li33;->W:Lpc2;

    .line 187
    .line 188
    iput v4, v1, Li33;->Z:I

    .line 189
    .line 190
    invoke-virtual {p0, v1}, Lj33;->a(Ls60;)Ljava/lang/Object;

    .line 191
    .line 192
    .line 193
    move-result-object p0

    .line 194
    if-ne p0, v2, :cond_b

    .line 195
    .line 196
    return-object v2

    .line 197
    :cond_b
    move-object p0, p6

    .line 198
    :goto_1
    iget-object p0, p0, Lpc2;->W:Ljava/lang/Object;

    .line 199
    .line 200
    return-object p0

    .line 201
    :catchall_0
    move-exception p0

    .line 202
    monitor-exit v3

    .line 203
    throw p0
.end method
