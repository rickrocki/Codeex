.class public final Lru2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lnv0;


# instance fields
.field public final W:Ljava/util/ArrayDeque;

.field public final X:Lnu0;

.field public Y:Lpe;

.field public Z:Lxd2;

.field public final a0:Ljava/util/ArrayList;

.field public b0:Z


# direct methods
.method public constructor <init>(Lnu0;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/util/ArrayDeque;

    .line 5
    .line 6
    invoke-direct {v0}, Ljava/util/ArrayDeque;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lru2;->W:Ljava/util/ArrayDeque;

    .line 10
    .line 11
    const/4 v0, 0x0

    .line 12
    iput-boolean v0, p0, Lru2;->b0:Z

    .line 13
    .line 14
    invoke-static {}, Lny3;->a()V

    .line 15
    .line 16
    .line 17
    iput-object p1, p0, Lru2;->X:Lnu0;

    .line 18
    .line 19
    new-instance p1, Ljava/util/ArrayList;

    .line 20
    .line 21
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 22
    .line 23
    .line 24
    iput-object p1, p0, Lru2;->a0:Ljava/util/ArrayList;

    .line 25
    .line 26
    return-void
.end method


# virtual methods
.method public final a()V
    .locals 8

    .line 1
    invoke-static {}, Lny3;->a()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lcc1;

    .line 5
    .line 6
    const-string v1, "Camera is closed."

    .line 7
    .line 8
    const/4 v2, 0x3

    .line 9
    const/4 v3, 0x0

    .line 10
    invoke-direct {v0, v1, v2, v3}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 11
    .line 12
    .line 13
    iget-object v1, p0, Lru2;->W:Ljava/util/ArrayDeque;

    .line 14
    .line 15
    invoke-virtual {v1}, Ljava/util/ArrayDeque;->iterator()Ljava/util/Iterator;

    .line 16
    .line 17
    .line 18
    move-result-object v2

    .line 19
    :goto_0
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 20
    .line 21
    .line 22
    move-result v4

    .line 23
    const/16 v5, 0x1c

    .line 24
    .line 25
    if-eqz v4, :cond_0

    .line 26
    .line 27
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object v4

    .line 31
    check-cast v4, Lyf;

    .line 32
    .line 33
    iget-object v6, v4, Lyf;->c:Ljava/util/concurrent/Executor;

    .line 34
    .line 35
    new-instance v7, Lc62;

    .line 36
    .line 37
    invoke-direct {v7, v4, v0, v5}, Lc62;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 38
    .line 39
    .line 40
    invoke-interface {v6, v7}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 41
    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_0
    invoke-virtual {v1}, Ljava/util/ArrayDeque;->clear()V

    .line 45
    .line 46
    .line 47
    new-instance v1, Ljava/util/ArrayList;

    .line 48
    .line 49
    iget-object p0, p0, Lru2;->a0:Ljava/util/ArrayList;

    .line 50
    .line 51
    invoke-direct {v1, p0}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 52
    .line 53
    .line 54
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 55
    .line 56
    .line 57
    move-result p0

    .line 58
    const/4 v2, 0x0

    .line 59
    :cond_1
    :goto_1
    if-ge v2, p0, :cond_2

    .line 60
    .line 61
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    move-result-object v4

    .line 65
    add-int/lit8 v2, v2, 0x1

    .line 66
    .line 67
    check-cast v4, Lxd2;

    .line 68
    .line 69
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 70
    .line 71
    .line 72
    invoke-static {}, Lny3;->a()V

    .line 73
    .line 74
    .line 75
    iget-object v6, v4, Lxd2;->d:Lfn;

    .line 76
    .line 77
    iget-object v6, v6, Lfn;->X:Len;

    .line 78
    .line 79
    invoke-virtual {v6}, Ln0;->isDone()Z

    .line 80
    .line 81
    .line 82
    move-result v6

    .line 83
    if-nez v6, :cond_1

    .line 84
    .line 85
    invoke-static {}, Lny3;->a()V

    .line 86
    .line 87
    .line 88
    const/4 v6, 0x1

    .line 89
    iput-boolean v6, v4, Lxd2;->g:Z

    .line 90
    .line 91
    iget-object v7, v4, Lxd2;->i:Lrz;

    .line 92
    .line 93
    invoke-static {v7}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    invoke-virtual {v7, v6}, Lrz;->cancel(Z)Z

    .line 97
    .line 98
    .line 99
    iget-object v6, v4, Lxd2;->e:Lcn;

    .line 100
    .line 101
    invoke-virtual {v6, v0}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 102
    .line 103
    .line 104
    iget-object v6, v4, Lxd2;->f:Lcn;

    .line 105
    .line 106
    invoke-virtual {v6, v3}, Lcn;->b(Ljava/lang/Object;)Z

    .line 107
    .line 108
    .line 109
    invoke-static {}, Lny3;->a()V

    .line 110
    .line 111
    .line 112
    iget-object v4, v4, Lxd2;->a:Lyf;

    .line 113
    .line 114
    iget-object v6, v4, Lyf;->c:Ljava/util/concurrent/Executor;

    .line 115
    .line 116
    new-instance v7, Lc62;

    .line 117
    .line 118
    invoke-direct {v7, v4, v0, v5}, Lc62;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 119
    .line 120
    .line 121
    invoke-interface {v6, v7}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 122
    .line 123
    .line 124
    goto :goto_1

    .line 125
    :cond_2
    return-void
.end method

.method public final b()V
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-static {}, Lny3;->a()V

    .line 4
    .line 5
    .line 6
    const-string v1, "TakePictureManagerImpl"

    .line 7
    .line 8
    const-string v2, "Issue the next TakePictureRequest."

    .line 9
    .line 10
    invoke-static {v1, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 11
    .line 12
    .line 13
    iget-object v1, v0, Lru2;->Z:Lxd2;

    .line 14
    .line 15
    if-eqz v1, :cond_0

    .line 16
    .line 17
    const-string v0, "TakePictureManagerImpl"

    .line 18
    .line 19
    const-string v1, "There is already a request in-flight."

    .line 20
    .line 21
    invoke-static {v0, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 22
    .line 23
    .line 24
    return-void

    .line 25
    :cond_0
    iget-boolean v1, v0, Lru2;->b0:Z

    .line 26
    .line 27
    if-eqz v1, :cond_1

    .line 28
    .line 29
    const-string v0, "TakePictureManagerImpl"

    .line 30
    .line 31
    const-string v1, "The class is paused."

    .line 32
    .line 33
    invoke-static {v0, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 34
    .line 35
    .line 36
    return-void

    .line 37
    :cond_1
    iget-object v1, v0, Lru2;->Y:Lpe;

    .line 38
    .line 39
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 40
    .line 41
    .line 42
    invoke-static {}, Lny3;->a()V

    .line 43
    .line 44
    .line 45
    iget-object v1, v1, Lpe;->Y:Ljava/lang/Object;

    .line 46
    .line 47
    check-cast v1, Ll8;

    .line 48
    .line 49
    invoke-virtual {v1}, Ll8;->g()I

    .line 50
    .line 51
    .line 52
    move-result v1

    .line 53
    if-nez v1, :cond_2

    .line 54
    .line 55
    const-string v0, "TakePictureManagerImpl"

    .line 56
    .line 57
    const-string v1, "Too many acquire images. Close image to be able to process next."

    .line 58
    .line 59
    invoke-static {v0, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 60
    .line 61
    .line 62
    return-void

    .line 63
    :cond_2
    iget-object v1, v0, Lru2;->W:Ljava/util/ArrayDeque;

    .line 64
    .line 65
    invoke-virtual {v1}, Ljava/util/ArrayDeque;->poll()Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    move-result-object v1

    .line 69
    move-object v4, v1

    .line 70
    check-cast v4, Lyf;

    .line 71
    .line 72
    if-nez v4, :cond_3

    .line 73
    .line 74
    const-string v0, "TakePictureManagerImpl"

    .line 75
    .line 76
    const-string v1, "No new request."

    .line 77
    .line 78
    invoke-static {v0, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 79
    .line 80
    .line 81
    return-void

    .line 82
    :cond_3
    new-instance v5, Lxd2;

    .line 83
    .line 84
    invoke-direct {v5, v4, v0}, Lxd2;-><init>(Lyf;Lru2;)V

    .line 85
    .line 86
    .line 87
    iget-object v1, v0, Lru2;->Z:Lxd2;

    .line 88
    .line 89
    const/4 v8, 0x0

    .line 90
    const/4 v9, 0x1

    .line 91
    if-eqz v1, :cond_4

    .line 92
    .line 93
    move v1, v9

    .line 94
    goto :goto_0

    .line 95
    :cond_4
    move v1, v8

    .line 96
    :goto_0
    xor-int/2addr v1, v9

    .line 97
    const/4 v2, 0x0

    .line 98
    invoke-static {v2, v1}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 99
    .line 100
    .line 101
    iput-object v5, v0, Lru2;->Z:Lxd2;

    .line 102
    .line 103
    invoke-static {}, Lny3;->a()V

    .line 104
    .line 105
    .line 106
    iget-object v1, v5, Lxd2;->c:Lfn;

    .line 107
    .line 108
    new-instance v2, Lqu2;

    .line 109
    .line 110
    invoke-direct {v2, v0, v8}, Lqu2;-><init>(Lru2;B)V

    .line 111
    .line 112
    .line 113
    invoke-static {}, Lif0;->a()Lif0;

    .line 114
    .line 115
    .line 116
    move-result-object v3

    .line 117
    iget-object v1, v1, Lfn;->X:Len;

    .line 118
    .line 119
    invoke-virtual {v1, v2, v3}, Ln0;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 120
    .line 121
    .line 122
    iget-object v1, v0, Lru2;->a0:Ljava/util/ArrayList;

    .line 123
    .line 124
    invoke-virtual {v1, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 125
    .line 126
    .line 127
    invoke-static {}, Lny3;->a()V

    .line 128
    .line 129
    .line 130
    iget-object v1, v5, Lxd2;->d:Lfn;

    .line 131
    .line 132
    new-instance v2, Lc62;

    .line 133
    .line 134
    const/16 v3, 0x1b

    .line 135
    .line 136
    invoke-direct {v2, v0, v5, v3}, Lc62;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 137
    .line 138
    .line 139
    invoke-static {}, Lif0;->a()Lif0;

    .line 140
    .line 141
    .line 142
    move-result-object v3

    .line 143
    iget-object v1, v1, Lfn;->X:Len;

    .line 144
    .line 145
    invoke-virtual {v1, v2, v3}, Ln0;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 146
    .line 147
    .line 148
    iget-object v1, v0, Lru2;->Y:Lpe;

    .line 149
    .line 150
    invoke-static {}, Lny3;->a()V

    .line 151
    .line 152
    .line 153
    iget-object v6, v5, Lxd2;->c:Lfn;

    .line 154
    .line 155
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 156
    .line 157
    .line 158
    invoke-static {}, Lny3;->a()V

    .line 159
    .line 160
    .line 161
    iget-object v2, v1, Lpe;->W:Ljava/lang/Object;

    .line 162
    .line 163
    check-cast v2, Lbc1;

    .line 164
    .line 165
    new-instance v3, Ljz;

    .line 166
    .line 167
    invoke-direct {v3}, Ljz;-><init>()V

    .line 168
    .line 169
    .line 170
    filled-new-array {v3}, [Ljz;

    .line 171
    .line 172
    .line 173
    move-result-object v3

    .line 174
    new-instance v7, Lgx;

    .line 175
    .line 176
    invoke-static {v3}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 177
    .line 178
    .line 179
    move-result-object v3

    .line 180
    invoke-direct {v7, v3}, Lgx;-><init>(Ljava/util/List;)V

    .line 181
    .line 182
    .line 183
    sget-object v3, Lbc1;->Z:Lce;

    .line 184
    .line 185
    invoke-interface {v2, v3, v7}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 186
    .line 187
    .line 188
    move-result-object v2

    .line 189
    move-object v3, v2

    .line 190
    check-cast v3, Lgx;

    .line 191
    .line 192
    invoke-static {v3}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 193
    .line 194
    .line 195
    sget v7, Lpe;->a0:I

    .line 196
    .line 197
    add-int/lit8 v2, v7, 0x1

    .line 198
    .line 199
    sput v2, Lpe;->a0:I

    .line 200
    .line 201
    iget-object v2, v1, Lpe;->Z:Ljava/lang/Object;

    .line 202
    .line 203
    check-cast v2, Lae;

    .line 204
    .line 205
    new-instance v10, Ljava/util/ArrayList;

    .line 206
    .line 207
    invoke-direct {v10}, Ljava/util/ArrayList;-><init>()V

    .line 208
    .line 209
    .line 210
    invoke-virtual {v3}, Ljava/lang/Object;->hashCode()I

    .line 211
    .line 212
    .line 213
    move-result v11

    .line 214
    invoke-static {v11}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 215
    .line 216
    .line 217
    move-result-object v11

    .line 218
    iget-object v12, v3, Lgx;->a:Ljava/util/List;

    .line 219
    .line 220
    invoke-static {v12}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 221
    .line 222
    .line 223
    invoke-interface {v12}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 224
    .line 225
    .line 226
    move-result-object v12

    .line 227
    :goto_1
    invoke-interface {v12}, Ljava/util/Iterator;->hasNext()Z

    .line 228
    .line 229
    .line 230
    move-result v13

    .line 231
    if-eqz v13, :cond_e

    .line 232
    .line 233
    invoke-interface {v12}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 234
    .line 235
    .line 236
    move-result-object v13

    .line 237
    check-cast v13, Ljz;

    .line 238
    .line 239
    new-instance v14, Lhx;

    .line 240
    .line 241
    invoke-direct {v14}, Lhx;-><init>()V

    .line 242
    .line 243
    .line 244
    iget-object v15, v1, Lpe;->X:Ljava/lang/Object;

    .line 245
    .line 246
    check-cast v15, Lix;

    .line 247
    .line 248
    move/from16 v16, v8

    .line 249
    .line 250
    iget v8, v15, Lix;->c:I

    .line 251
    .line 252
    iput v8, v14, Lhx;->X:I

    .line 253
    .line 254
    iget-object v8, v15, Lix;->b:Li02;

    .line 255
    .line 256
    invoke-virtual {v14, v8}, Lhx;->e(Lb50;)V

    .line 257
    .line 258
    .line 259
    iget-object v8, v4, Lyf;->m:Ljava/util/List;

    .line 260
    .line 261
    invoke-virtual {v14, v8}, Lhx;->b(Ljava/util/Collection;)V

    .line 262
    .line 263
    .line 264
    iget-object v8, v2, Lae;->c:Lvd1;

    .line 265
    .line 266
    iget v15, v2, Lae;->g:I

    .line 267
    .line 268
    iget-object v9, v2, Lae;->h:Ljava/util/ArrayList;

    .line 269
    .line 270
    invoke-static {v8}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 271
    .line 272
    .line 273
    move-object/from16 v17, v1

    .line 274
    .line 275
    iget-object v1, v14, Lhx;->Z:Ljava/lang/Object;

    .line 276
    .line 277
    check-cast v1, Ljava/util/HashSet;

    .line 278
    .line 279
    invoke-virtual {v1, v8}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 280
    .line 281
    .line 282
    invoke-virtual {v9}, Ljava/util/ArrayList;->size()I

    .line 283
    .line 284
    .line 285
    move-result v1

    .line 286
    const/4 v8, 0x1

    .line 287
    if-le v1, v8, :cond_5

    .line 288
    .line 289
    iget-object v1, v2, Lae;->d:Lvd1;

    .line 290
    .line 291
    if-eqz v1, :cond_5

    .line 292
    .line 293
    iget-object v8, v14, Lhx;->Z:Ljava/lang/Object;

    .line 294
    .line 295
    check-cast v8, Ljava/util/HashSet;

    .line 296
    .line 297
    invoke-virtual {v8, v1}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 298
    .line 299
    .line 300
    :cond_5
    iget-object v1, v2, Lae;->e:Lvd1;

    .line 301
    .line 302
    if-eqz v1, :cond_6

    .line 303
    .line 304
    const/4 v8, 0x1

    .line 305
    goto :goto_2

    .line 306
    :cond_6
    move/from16 v8, v16

    .line 307
    .line 308
    :goto_2
    if-eqz v8, :cond_7

    .line 309
    .line 310
    invoke-static {v1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 311
    .line 312
    .line 313
    iget-object v8, v14, Lhx;->Z:Ljava/lang/Object;

    .line 314
    .line 315
    check-cast v8, Ljava/util/HashSet;

    .line 316
    .line 317
    invoke-virtual {v8, v1}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 318
    .line 319
    .line 320
    :cond_7
    invoke-static {v15}, Lzz1;->d(I)Z

    .line 321
    .line 322
    .line 323
    move-result v1

    .line 324
    if-nez v1, :cond_8

    .line 325
    .line 326
    const/16 v1, 0x20

    .line 327
    .line 328
    if-eq v15, v1, :cond_8

    .line 329
    .line 330
    move-object/from16 v18, v3

    .line 331
    .line 332
    goto :goto_6

    .line 333
    :cond_8
    const-class v1, Landroidx/camera/core/internal/compat/quirk/ImageCaptureRotationOptionQuirk;

    .line 334
    .line 335
    sget-object v8, Lte0;->a:Lf82;

    .line 336
    .line 337
    invoke-virtual {v8, v1}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 338
    .line 339
    .line 340
    move-result-object v1

    .line 341
    check-cast v1, Landroidx/camera/core/internal/compat/quirk/ImageCaptureRotationOptionQuirk;

    .line 342
    .line 343
    if-eqz v1, :cond_9

    .line 344
    .line 345
    sget-object v1, Lix;->f:Lce;

    .line 346
    .line 347
    goto :goto_3

    .line 348
    :cond_9
    sget-object v1, Lix;->f:Lce;

    .line 349
    .line 350
    iget v8, v4, Lyf;->i:I

    .line 351
    .line 352
    invoke-static {v8}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 353
    .line 354
    .line 355
    move-result-object v8

    .line 356
    invoke-virtual {v14, v1, v8}, Lhx;->d(Lce;Ljava/lang/Object;)V

    .line 357
    .line 358
    .line 359
    :goto_3
    sget-object v1, Lix;->g:Lce;

    .line 360
    .line 361
    iget-object v8, v4, Lyf;->e:Lsd0;

    .line 362
    .line 363
    if-eqz v8, :cond_a

    .line 364
    .line 365
    const/4 v8, 0x1

    .line 366
    goto :goto_4

    .line 367
    :cond_a
    move/from16 v8, v16

    .line 368
    .line 369
    :goto_4
    iget-object v15, v4, Lyf;->g:Landroid/graphics/Rect;

    .line 370
    .line 371
    move-object/from16 v18, v3

    .line 372
    .line 373
    iget-object v3, v2, Lae;->f:Landroid/util/Size;

    .line 374
    .line 375
    invoke-static {v15, v3}, Lwy2;->c(Landroid/graphics/Rect;Landroid/util/Size;)Z

    .line 376
    .line 377
    .line 378
    move-result v3

    .line 379
    if-eqz v8, :cond_c

    .line 380
    .line 381
    if-eqz v3, :cond_c

    .line 382
    .line 383
    iget v3, v4, Lyf;->k:I

    .line 384
    .line 385
    if-nez v3, :cond_b

    .line 386
    .line 387
    const/16 v3, 0x64

    .line 388
    .line 389
    goto :goto_5

    .line 390
    :cond_b
    const/16 v3, 0x5f

    .line 391
    .line 392
    goto :goto_5

    .line 393
    :cond_c
    iget v3, v4, Lyf;->j:I

    .line 394
    .line 395
    :goto_5
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 396
    .line 397
    .line 398
    move-result-object v3

    .line 399
    invoke-virtual {v14, v1, v3}, Lhx;->d(Lce;Ljava/lang/Object;)V

    .line 400
    .line 401
    .line 402
    :goto_6
    iget-object v1, v13, Ljz;->a:Lix;

    .line 403
    .line 404
    iget-object v1, v1, Lix;->b:Li02;

    .line 405
    .line 406
    invoke-virtual {v14, v1}, Lhx;->e(Lb50;)V

    .line 407
    .line 408
    .line 409
    invoke-static/range {v16 .. v16}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 410
    .line 411
    .line 412
    move-result-object v1

    .line 413
    iget-object v3, v14, Lhx;->b0:Ljava/lang/Object;

    .line 414
    .line 415
    check-cast v3, Lgu1;

    .line 416
    .line 417
    iget-object v3, v3, Lmu2;->a:Landroid/util/ArrayMap;

    .line 418
    .line 419
    invoke-virtual {v3, v11, v1}, Landroid/util/ArrayMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 420
    .line 421
    .line 422
    iget-object v1, v14, Lhx;->b0:Ljava/lang/Object;

    .line 423
    .line 424
    check-cast v1, Lgu1;

    .line 425
    .line 426
    const-string v3, "CAPTURE_CONFIG_ID_KEY"

    .line 427
    .line 428
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 429
    .line 430
    .line 431
    move-result-object v8

    .line 432
    iget-object v1, v1, Lmu2;->a:Landroid/util/ArrayMap;

    .line 433
    .line 434
    invoke-virtual {v1, v3, v8}, Landroid/util/ArrayMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 435
    .line 436
    .line 437
    iget-object v1, v2, Lae;->a:Lqq;

    .line 438
    .line 439
    invoke-virtual {v14, v1}, Lhx;->c(Lqq;)V

    .line 440
    .line 441
    .line 442
    invoke-virtual {v9}, Ljava/util/ArrayList;->size()I

    .line 443
    .line 444
    .line 445
    move-result v1

    .line 446
    const/4 v8, 0x1

    .line 447
    if-le v1, v8, :cond_d

    .line 448
    .line 449
    iget-object v1, v2, Lae;->b:Lqq;

    .line 450
    .line 451
    if-eqz v1, :cond_d

    .line 452
    .line 453
    invoke-virtual {v14, v1}, Lhx;->c(Lqq;)V

    .line 454
    .line 455
    .line 456
    :cond_d
    invoke-virtual {v14}, Lhx;->g()Lix;

    .line 457
    .line 458
    .line 459
    move-result-object v1

    .line 460
    invoke-virtual {v10, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 461
    .line 462
    .line 463
    move v9, v8

    .line 464
    move/from16 v8, v16

    .line 465
    .line 466
    move-object/from16 v1, v17

    .line 467
    .line 468
    move-object/from16 v3, v18

    .line 469
    .line 470
    goto/16 :goto_1

    .line 471
    .line 472
    :cond_e
    move/from16 v16, v8

    .line 473
    .line 474
    move v8, v9

    .line 475
    new-instance v1, Lmj3;

    .line 476
    .line 477
    const/16 v2, 0x11

    .line 478
    .line 479
    invoke-direct {v1, v10, v5, v2}, Lmj3;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 480
    .line 481
    .line 482
    new-instance v2, Lf62;

    .line 483
    .line 484
    invoke-direct/range {v2 .. v7}, Lf62;-><init>(Lgx;Lyf;Lxd2;Lfn;I)V

    .line 485
    .line 486
    .line 487
    iget-object v3, v0, Lru2;->Y:Lpe;

    .line 488
    .line 489
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 490
    .line 491
    .line 492
    invoke-static {}, Lny3;->a()V

    .line 493
    .line 494
    .line 495
    iget-object v3, v3, Lpe;->Z:Ljava/lang/Object;

    .line 496
    .line 497
    check-cast v3, Lae;

    .line 498
    .line 499
    iget-object v3, v3, Lae;->k:Lpj0;

    .line 500
    .line 501
    invoke-virtual {v3, v2}, Lpj0;->accept(Ljava/lang/Object;)V

    .line 502
    .line 503
    .line 504
    invoke-static {}, Lny3;->a()V

    .line 505
    .line 506
    .line 507
    iget-object v2, v0, Lru2;->X:Lnu0;

    .line 508
    .line 509
    iget-object v2, v2, Lnu0;->X:Ljava/lang/Object;

    .line 510
    .line 511
    check-cast v2, Lac1;

    .line 512
    .line 513
    iget-object v3, v2, Lac1;->w:Ljava/util/concurrent/atomic/AtomicReference;

    .line 514
    .line 515
    monitor-enter v3

    .line 516
    :try_start_0
    iget-object v4, v2, Lac1;->w:Ljava/util/concurrent/atomic/AtomicReference;

    .line 517
    .line 518
    invoke-virtual {v4}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 519
    .line 520
    .line 521
    move-result-object v4

    .line 522
    if-eqz v4, :cond_f

    .line 523
    .line 524
    monitor-exit v3

    .line 525
    goto :goto_7

    .line 526
    :cond_f
    iget-object v4, v2, Lac1;->w:Ljava/util/concurrent/atomic/AtomicReference;

    .line 527
    .line 528
    invoke-virtual {v2}, Lac1;->L()I

    .line 529
    .line 530
    .line 531
    move-result v2

    .line 532
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 533
    .line 534
    .line 535
    move-result-object v2

    .line 536
    invoke-virtual {v4, v2}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 537
    .line 538
    .line 539
    monitor-exit v3
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 540
    :goto_7
    iget-object v2, v0, Lru2;->X:Lnu0;

    .line 541
    .line 542
    iget-object v2, v2, Lnu0;->X:Ljava/lang/Object;

    .line 543
    .line 544
    check-cast v2, Lac1;

    .line 545
    .line 546
    invoke-static {}, Lny3;->a()V

    .line 547
    .line 548
    .line 549
    invoke-virtual {v2}, Lk23;->f()Lpr;

    .line 550
    .line 551
    .line 552
    move-result-object v3

    .line 553
    iget v4, v2, Lac1;->v:I

    .line 554
    .line 555
    iget v2, v2, Lac1;->x:I

    .line 556
    .line 557
    invoke-interface {v3, v10, v4, v2}, Lpr;->i(Ljava/util/ArrayList;II)Lom1;

    .line 558
    .line 559
    .line 560
    move-result-object v2

    .line 561
    new-instance v3, Lw41;

    .line 562
    .line 563
    const/4 v4, 0x3

    .line 564
    invoke-direct {v3, v4}, Lw41;-><init>(B)V

    .line 565
    .line 566
    .line 567
    invoke-static {}, Lif0;->a()Lif0;

    .line 568
    .line 569
    .line 570
    move-result-object v4

    .line 571
    new-instance v6, Leo2;

    .line 572
    .line 573
    const/16 v7, 0xf

    .line 574
    .line 575
    invoke-direct {v6, v3, v7}, Leo2;-><init>(Ljava/lang/Object;B)V

    .line 576
    .line 577
    .line 578
    invoke-static {v2, v6, v4}, Lxf2;->h(Lom1;Lmb;Ljava/util/concurrent/Executor;)Lrz;

    .line 579
    .line 580
    .line 581
    move-result-object v2

    .line 582
    new-instance v3, Ltk2;

    .line 583
    .line 584
    const/4 v4, 0x6

    .line 585
    invoke-direct {v3, v0, v1, v4}, Ltk2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 586
    .line 587
    .line 588
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 589
    .line 590
    .line 591
    move-result-object v0

    .line 592
    invoke-static {v2, v3, v0}, Lxf2;->a(Lom1;Ltz0;Ljava/util/concurrent/Executor;)V

    .line 593
    .line 594
    .line 595
    invoke-static {}, Lny3;->a()V

    .line 596
    .line 597
    .line 598
    iget-object v0, v5, Lxd2;->i:Lrz;

    .line 599
    .line 600
    if-eqz v0, :cond_10

    .line 601
    .line 602
    move/from16 v8, v16

    .line 603
    .line 604
    :cond_10
    const-string v0, "CaptureRequestFuture can only be set once."

    .line 605
    .line 606
    invoke-static {v0, v8}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 607
    .line 608
    .line 609
    iput-object v2, v5, Lxd2;->i:Lrz;

    .line 610
    .line 611
    return-void

    .line 612
    :goto_8
    :try_start_1
    monitor-exit v3
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 613
    throw v0

    .line 614
    :catchall_0
    move-exception v0

    .line 615
    goto :goto_8
.end method

.method public final c(Lov0;)V
    .locals 2

    .line 1
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    new-instance v0, Lqu2;

    .line 6
    .line 7
    const/4 v1, 0x1

    .line 8
    invoke-direct {v0, p0, v1}, Lqu2;-><init>(Lru2;B)V

    .line 9
    .line 10
    .line 11
    check-cast p1, Ly21;

    .line 12
    .line 13
    invoke-virtual {p1, v0}, Ly21;->execute(Ljava/lang/Runnable;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method
