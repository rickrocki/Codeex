.class public final Lvc1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lhb0;

.field public final b:Ljb0;

.field public final c:Landroid/content/Context;

.field public final d:Lhh0;

.field public final e:Lrf0;

.field public final f:Lq90;

.field public final g:Lpe;

.field public final h:Lgw1;

.field public final i:Lq90;

.field public final j:Llf0;

.field public final k:Lhw1;

.field public final l:Lnh;

.field public final m:Lcl1;

.field public final n:La93;

.field public final o:Ljava/util/Set;

.field public final p:Lyk0;

.field public final q:Lyk0;

.field public final r:Z

.field public final s:Llf0;

.field public final t:Lmm;

.field public final u:Z

.field public final v:Liw1;

.field public final w:Lgw1;


# direct methods
.method public constructor <init>(Luc1;)V
    .locals 7

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    invoke-static {}, Lqy0;->c()V

    .line 5
    .line 6
    .line 7
    iget-object v0, p1, Luc1;->d:Lsf0;

    .line 8
    .line 9
    new-instance v1, Lmm;

    .line 10
    .line 11
    invoke-direct {v1, v0}, Lmm;-><init>(Lsf0;)V

    .line 12
    .line 13
    .line 14
    iput-object v1, p0, Lvc1;->t:Lmm;

    .line 15
    .line 16
    new-instance v0, Lhb0;

    .line 17
    .line 18
    iget-object v1, p1, Luc1;->a:Landroid/content/Context;

    .line 19
    .line 20
    const-string v2, "activity"

    .line 21
    .line 22
    invoke-virtual {v1, v2}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    if-eqz v1, :cond_4

    .line 27
    .line 28
    check-cast v1, Landroid/app/ActivityManager;

    .line 29
    .line 30
    const/4 v2, 0x0

    .line 31
    invoke-direct {v0, v1, v2}, Lhb0;-><init>(Ljava/lang/Object;B)V

    .line 32
    .line 33
    .line 34
    iput-object v0, p0, Lvc1;->a:Lhb0;

    .line 35
    .line 36
    new-instance v0, Lfj;

    .line 37
    .line 38
    sget-object v0, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 39
    .line 40
    const-class v0, Ljb0;

    .line 41
    .line 42
    monitor-enter v0

    .line 43
    :try_start_0
    sget-object v1, Ljb0;->X:Ljb0;

    .line 44
    .line 45
    if-nez v1, :cond_0

    .line 46
    .line 47
    new-instance v1, Ljb0;

    .line 48
    .line 49
    invoke-direct {v1, v2}, Ljb0;-><init>(B)V

    .line 50
    .line 51
    .line 52
    sput-object v1, Ljb0;->X:Ljb0;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 53
    .line 54
    :cond_0
    monitor-exit v0

    .line 55
    iput-object v1, p0, Lvc1;->b:Ljb0;

    .line 56
    .line 57
    iget-object v0, p1, Luc1;->a:Landroid/content/Context;

    .line 58
    .line 59
    iput-object v0, p0, Lvc1;->c:Landroid/content/Context;

    .line 60
    .line 61
    sget-object v0, Lhh0;->X:Lhh0;

    .line 62
    .line 63
    iput-object v0, p0, Lvc1;->d:Lhh0;

    .line 64
    .line 65
    new-instance v0, Lq90;

    .line 66
    .line 67
    const/4 v1, 0x1

    .line 68
    invoke-direct {v0, v1}, Lq90;-><init>(B)V

    .line 69
    .line 70
    .line 71
    iput-object v0, p0, Lvc1;->f:Lq90;

    .line 72
    .line 73
    const-class v3, Lgw1;

    .line 74
    .line 75
    monitor-enter v3

    .line 76
    :try_start_1
    sget-object v0, Lgw1;->X:Lgw1;

    .line 77
    .line 78
    if-nez v0, :cond_1

    .line 79
    .line 80
    new-instance v0, Lgw1;

    .line 81
    .line 82
    invoke-direct {v0, v2}, Lgw1;-><init>(B)V

    .line 83
    .line 84
    .line 85
    sput-object v0, Lgw1;->X:Lgw1;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 86
    .line 87
    :cond_1
    monitor-exit v3

    .line 88
    iput-object v0, p0, Lvc1;->h:Lgw1;

    .line 89
    .line 90
    sget-object v0, Lzi3;->a:Lq90;

    .line 91
    .line 92
    iput-object v0, p0, Lvc1;->i:Lq90;

    .line 93
    .line 94
    iget-object v0, p1, Luc1;->a:Landroid/content/Context;

    .line 95
    .line 96
    invoke-static {}, Lqy0;->c()V

    .line 97
    .line 98
    .line 99
    new-instance v2, Lag3;

    .line 100
    .line 101
    const/16 v3, 0xb

    .line 102
    .line 103
    invoke-direct {v2, v0, v3}, Lag3;-><init>(Landroid/content/Context;B)V

    .line 104
    .line 105
    .line 106
    new-instance v0, Llf0;

    .line 107
    .line 108
    invoke-direct {v0, v2}, Llf0;-><init>(Lag3;)V

    .line 109
    .line 110
    .line 111
    iput-object v0, p0, Lvc1;->j:Llf0;

    .line 112
    .line 113
    invoke-static {}, Lhw1;->f()Lhw1;

    .line 114
    .line 115
    .line 116
    move-result-object v2

    .line 117
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 118
    .line 119
    .line 120
    iput-object v2, p0, Lvc1;->k:Lhw1;

    .line 121
    .line 122
    invoke-static {}, Lqy0;->c()V

    .line 123
    .line 124
    .line 125
    iget-object v2, p1, Luc1;->b:Lry1;

    .line 126
    .line 127
    if-nez v2, :cond_2

    .line 128
    .line 129
    new-instance v2, Lb51;

    .line 130
    .line 131
    const/16 v4, 0x7530

    .line 132
    .line 133
    invoke-direct {v2, v4}, Lb51;-><init>(I)V

    .line 134
    .line 135
    .line 136
    :cond_2
    iput-object v2, p0, Lvc1;->l:Lnh;

    .line 137
    .line 138
    new-instance v2, Lcl1;

    .line 139
    .line 140
    new-instance v4, Lgw1;

    .line 141
    .line 142
    const/16 v5, 0x12

    .line 143
    .line 144
    invoke-direct {v4, v5}, Lgw1;-><init>(B)V

    .line 145
    .line 146
    .line 147
    new-instance v5, Lcl1;

    .line 148
    .line 149
    invoke-direct {v5, v4}, Lcl1;-><init>(Lgw1;)V

    .line 150
    .line 151
    .line 152
    invoke-direct {v2, v5}, Lcl1;-><init>(Lcl1;)V

    .line 153
    .line 154
    .line 155
    iput-object v2, p0, Lvc1;->m:Lcl1;

    .line 156
    .line 157
    new-instance v2, La93;

    .line 158
    .line 159
    const/16 v4, 0x1b

    .line 160
    .line 161
    invoke-direct {v2, v4}, La93;-><init>(B)V

    .line 162
    .line 163
    .line 164
    iput-object v2, p0, Lvc1;->n:La93;

    .line 165
    .line 166
    iget-object v2, p1, Luc1;->c:Ljava/util/HashSet;

    .line 167
    .line 168
    if-nez v2, :cond_3

    .line 169
    .line 170
    sget-object v2, Lyk0;->W:Lyk0;

    .line 171
    .line 172
    :cond_3
    iput-object v2, p0, Lvc1;->o:Ljava/util/Set;

    .line 173
    .line 174
    sget-object v2, Lyk0;->W:Lyk0;

    .line 175
    .line 176
    iput-object v2, p0, Lvc1;->p:Lyk0;

    .line 177
    .line 178
    iput-object v2, p0, Lvc1;->q:Lyk0;

    .line 179
    .line 180
    iput-boolean v1, p0, Lvc1;->r:Z

    .line 181
    .line 182
    iput-object v0, p0, Lvc1;->s:Llf0;

    .line 183
    .line 184
    iget-object v0, v5, Lcl1;->Y:Ljava/lang/Object;

    .line 185
    .line 186
    check-cast v0, Ll32;

    .line 187
    .line 188
    iget v0, v0, Ll32;->d:I

    .line 189
    .line 190
    new-instance v2, Lpe;

    .line 191
    .line 192
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 193
    .line 194
    .line 195
    new-instance v4, Lt52;

    .line 196
    .line 197
    const-string v5, "FrescoIoBoundExecutor"

    .line 198
    .line 199
    invoke-direct {v4, v5}, Lt52;-><init>(Ljava/lang/String;)V

    .line 200
    .line 201
    .line 202
    const/4 v5, 0x2

    .line 203
    invoke-static {v5, v4}, Ljava/util/concurrent/Executors;->newFixedThreadPool(ILjava/util/concurrent/ThreadFactory;)Ljava/util/concurrent/ExecutorService;

    .line 204
    .line 205
    .line 206
    move-result-object v4

    .line 207
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 208
    .line 209
    .line 210
    iput-object v4, v2, Lpe;->W:Ljava/lang/Object;

    .line 211
    .line 212
    new-instance v4, Lt52;

    .line 213
    .line 214
    const-string v5, "FrescoDecodeExecutor"

    .line 215
    .line 216
    invoke-direct {v4, v5}, Lt52;-><init>(Ljava/lang/String;)V

    .line 217
    .line 218
    .line 219
    invoke-static {v0, v4}, Ljava/util/concurrent/Executors;->newFixedThreadPool(ILjava/util/concurrent/ThreadFactory;)Ljava/util/concurrent/ExecutorService;

    .line 220
    .line 221
    .line 222
    move-result-object v4

    .line 223
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 224
    .line 225
    .line 226
    iput-object v4, v2, Lpe;->X:Ljava/lang/Object;

    .line 227
    .line 228
    new-instance v4, Lt52;

    .line 229
    .line 230
    const-string v5, "FrescoBackgroundExecutor"

    .line 231
    .line 232
    invoke-direct {v4, v5}, Lt52;-><init>(Ljava/lang/String;)V

    .line 233
    .line 234
    .line 235
    invoke-static {v0, v4}, Ljava/util/concurrent/Executors;->newFixedThreadPool(ILjava/util/concurrent/ThreadFactory;)Ljava/util/concurrent/ExecutorService;

    .line 236
    .line 237
    .line 238
    move-result-object v4

    .line 239
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 240
    .line 241
    .line 242
    iput-object v4, v2, Lpe;->Y:Ljava/lang/Object;

    .line 243
    .line 244
    new-instance v4, Lt52;

    .line 245
    .line 246
    const-string v6, "FrescoLightWeightBackgroundExecutor"

    .line 247
    .line 248
    invoke-direct {v4, v6}, Lt52;-><init>(Ljava/lang/String;)V

    .line 249
    .line 250
    .line 251
    invoke-static {v1, v4}, Ljava/util/concurrent/Executors;->newFixedThreadPool(ILjava/util/concurrent/ThreadFactory;)Ljava/util/concurrent/ExecutorService;

    .line 252
    .line 253
    .line 254
    move-result-object v4

    .line 255
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 256
    .line 257
    .line 258
    iput-object v4, v2, Lpe;->Z:Ljava/lang/Object;

    .line 259
    .line 260
    new-instance v4, Lt52;

    .line 261
    .line 262
    invoke-direct {v4, v5}, Lt52;-><init>(Ljava/lang/String;)V

    .line 263
    .line 264
    .line 265
    invoke-static {v0, v4}, Ljava/util/concurrent/Executors;->newScheduledThreadPool(ILjava/util/concurrent/ThreadFactory;)Ljava/util/concurrent/ScheduledExecutorService;

    .line 266
    .line 267
    .line 268
    move-result-object v0

    .line 269
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 270
    .line 271
    .line 272
    iput-object v2, p0, Lvc1;->g:Lpe;

    .line 273
    .line 274
    iput-boolean v1, p0, Lvc1;->u:Z

    .line 275
    .line 276
    iget-object p1, p1, Luc1;->e:Liw1;

    .line 277
    .line 278
    iput-object p1, p0, Lvc1;->v:Liw1;

    .line 279
    .line 280
    new-instance p1, Lgw1;

    .line 281
    .line 282
    invoke-direct {p1, v3}, Lgw1;-><init>(B)V

    .line 283
    .line 284
    .line 285
    iput-object p1, p0, Lvc1;->w:Lgw1;

    .line 286
    .line 287
    new-instance p1, Lrf0;

    .line 288
    .line 289
    new-instance v0, Lgw1;

    .line 290
    .line 291
    const/16 v1, 0xc

    .line 292
    .line 293
    invoke-direct {v0, v1}, Lgw1;-><init>(B)V

    .line 294
    .line 295
    .line 296
    invoke-direct {p1, v0, p0}, Lrf0;-><init>(Lgw1;Lvc1;)V

    .line 297
    .line 298
    .line 299
    iput-object p1, p0, Lvc1;->e:Lrf0;

    .line 300
    .line 301
    invoke-static {}, Lqy0;->c()V

    .line 302
    .line 303
    .line 304
    return-void

    .line 305
    :goto_0
    :try_start_2
    monitor-exit v3
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 306
    throw p0

    .line 307
    :catchall_0
    move-exception p0

    .line 308
    goto :goto_0

    .line 309
    :goto_1
    :try_start_3
    monitor-exit v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 310
    throw p0

    .line 311
    :catchall_1
    move-exception p0

    .line 312
    goto :goto_1

    .line 313
    :cond_4
    const-string p0, "Required value was null."

    .line 314
    .line 315
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 316
    .line 317
    .line 318
    const/4 p0, 0x0

    .line 319
    throw p0
.end method
