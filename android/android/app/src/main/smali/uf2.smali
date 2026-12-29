.class public final Luf2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lh10;

.field public final b:Landroid/content/Context;

.field public final c:Ljava/lang/String;

.field public final d:Lsy0;

.field public final e:Ljava/util/ArrayList;

.field public final f:Ljava/util/ArrayList;

.field public g:Ljava/util/concurrent/Executor;

.field public h:Ljava/util/concurrent/Executor;

.field public i:Lvf2;

.field public final j:Leo2;

.field public final k:Ljava/util/LinkedHashSet;

.field public final l:Ljava/util/LinkedHashSet;

.field public final m:Ljava/util/ArrayList;

.field public n:Ljava/io/File;

.field public o:Ljb0;


# direct methods
.method public constructor <init>(Landroid/content/Context;)V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/util/ArrayList;

    .line 5
    .line 6
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Luf2;->e:Ljava/util/ArrayList;

    .line 10
    .line 11
    new-instance v0, Ljava/util/ArrayList;

    .line 12
    .line 13
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object v0, p0, Luf2;->f:Ljava/util/ArrayList;

    .line 17
    .line 18
    sget-object v0, Lvf2;->W:Lvf2;

    .line 19
    .line 20
    iput-object v0, p0, Luf2;->i:Lvf2;

    .line 21
    .line 22
    new-instance v0, Leo2;

    .line 23
    .line 24
    const/16 v1, 0x17

    .line 25
    .line 26
    invoke-direct {v0, v1}, Leo2;-><init>(B)V

    .line 27
    .line 28
    .line 29
    iput-object v0, p0, Luf2;->j:Leo2;

    .line 30
    .line 31
    new-instance v0, Ljava/util/LinkedHashSet;

    .line 32
    .line 33
    invoke-direct {v0}, Ljava/util/LinkedHashSet;-><init>()V

    .line 34
    .line 35
    .line 36
    iput-object v0, p0, Luf2;->k:Ljava/util/LinkedHashSet;

    .line 37
    .line 38
    new-instance v0, Ljava/util/LinkedHashSet;

    .line 39
    .line 40
    invoke-direct {v0}, Ljava/util/LinkedHashSet;-><init>()V

    .line 41
    .line 42
    .line 43
    iput-object v0, p0, Luf2;->l:Ljava/util/LinkedHashSet;

    .line 44
    .line 45
    new-instance v0, Ljava/util/ArrayList;

    .line 46
    .line 47
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 48
    .line 49
    .line 50
    iput-object v0, p0, Luf2;->m:Ljava/util/ArrayList;

    .line 51
    .line 52
    const-class v0, Lorg/asyncstorage/legacy_storage/StorageDb;

    .line 53
    .line 54
    invoke-static {v0}, Lqc2;->a(Ljava/lang/Class;)Lh10;

    .line 55
    .line 56
    .line 57
    move-result-object v0

    .line 58
    iput-object v0, p0, Luf2;->a:Lh10;

    .line 59
    .line 60
    iput-object p1, p0, Luf2;->b:Landroid/content/Context;

    .line 61
    .line 62
    const-string p1, "AsyncStorage"

    .line 63
    .line 64
    iput-object p1, p0, Luf2;->c:Ljava/lang/String;

    .line 65
    .line 66
    const/4 p1, 0x0

    .line 67
    iput-object p1, p0, Luf2;->d:Lsy0;

    .line 68
    .line 69
    return-void
.end method

.method public constructor <init>(Lh10;Ljava/lang/String;Landroid/content/Context;)V
    .locals 2

    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 70
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 71
    new-instance v0, Ljava/util/ArrayList;

    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    iput-object v0, p0, Luf2;->e:Ljava/util/ArrayList;

    .line 72
    new-instance v0, Ljava/util/ArrayList;

    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    iput-object v0, p0, Luf2;->f:Ljava/util/ArrayList;

    .line 73
    sget-object v0, Lvf2;->W:Lvf2;

    iput-object v0, p0, Luf2;->i:Lvf2;

    .line 74
    new-instance v0, Leo2;

    const/16 v1, 0x17

    invoke-direct {v0, v1}, Leo2;-><init>(B)V

    iput-object v0, p0, Luf2;->j:Leo2;

    .line 75
    new-instance v0, Ljava/util/LinkedHashSet;

    invoke-direct {v0}, Ljava/util/LinkedHashSet;-><init>()V

    iput-object v0, p0, Luf2;->k:Ljava/util/LinkedHashSet;

    .line 76
    new-instance v0, Ljava/util/LinkedHashSet;

    invoke-direct {v0}, Ljava/util/LinkedHashSet;-><init>()V

    iput-object v0, p0, Luf2;->l:Ljava/util/LinkedHashSet;

    .line 77
    new-instance v0, Ljava/util/ArrayList;

    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    iput-object v0, p0, Luf2;->m:Ljava/util/ArrayList;

    .line 78
    iput-object p1, p0, Luf2;->a:Lh10;

    .line 79
    iput-object p3, p0, Luf2;->b:Landroid/content/Context;

    .line 80
    iput-object p2, p0, Luf2;->c:Ljava/lang/String;

    .line 81
    sget-object p1, Lsl2;->W:Lsl2;

    iput-object p1, p0, Luf2;->d:Lsy0;

    return-void
.end method


# virtual methods
.method public final a()Lwf2;
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v1, v0, Luf2;->g:Ljava/util/concurrent/Executor;

    .line 4
    .line 5
    iget-object v2, v0, Luf2;->h:Ljava/util/concurrent/Executor;

    .line 6
    .line 7
    if-nez v1, :cond_1

    .line 8
    .line 9
    if-nez v2, :cond_0

    .line 10
    .line 11
    sget-object v1, Lma;->c:Lla;

    .line 12
    .line 13
    iput-object v1, v0, Luf2;->h:Ljava/util/concurrent/Executor;

    .line 14
    .line 15
    iput-object v1, v0, Luf2;->g:Ljava/util/concurrent/Executor;

    .line 16
    .line 17
    goto :goto_0

    .line 18
    :cond_0
    iput-object v2, v0, Luf2;->g:Ljava/util/concurrent/Executor;

    .line 19
    .line 20
    goto :goto_0

    .line 21
    :cond_1
    if-nez v2, :cond_2

    .line 22
    .line 23
    iput-object v1, v0, Luf2;->h:Ljava/util/concurrent/Executor;

    .line 24
    .line 25
    :cond_2
    :goto_0
    iget-object v1, v0, Luf2;->l:Ljava/util/LinkedHashSet;

    .line 26
    .line 27
    invoke-interface {v1}, Ljava/util/Collection;->isEmpty()Z

    .line 28
    .line 29
    .line 30
    move-result v2

    .line 31
    iget-object v12, v0, Luf2;->k:Ljava/util/LinkedHashSet;

    .line 32
    .line 33
    const/16 v17, 0x0

    .line 34
    .line 35
    if-nez v2, :cond_4

    .line 36
    .line 37
    invoke-interface {v1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 38
    .line 39
    .line 40
    move-result-object v1

    .line 41
    :cond_3
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 42
    .line 43
    .line 44
    move-result v2

    .line 45
    if-eqz v2, :cond_4

    .line 46
    .line 47
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    move-result-object v2

    .line 51
    check-cast v2, Ljava/lang/Number;

    .line 52
    .line 53
    invoke-virtual {v2}, Ljava/lang/Number;->intValue()I

    .line 54
    .line 55
    .line 56
    move-result v2

    .line 57
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 58
    .line 59
    .line 60
    move-result-object v3

    .line 61
    invoke-interface {v12, v3}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 62
    .line 63
    .line 64
    move-result v3

    .line 65
    if-eqz v3, :cond_3

    .line 66
    .line 67
    const-string v0, "Inconsistency detected. A Migration was supplied to addMigration() that has a start or end version equal to a start version supplied to fallbackToDestructiveMigrationFrom(). Start version is: "

    .line 68
    .line 69
    invoke-static {v2, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 70
    .line 71
    .line 72
    move-result-object v0

    .line 73
    invoke-static {v0}, Lkk;->e(Ljava/lang/Object;)V

    .line 74
    .line 75
    .line 76
    return-object v17

    .line 77
    :cond_4
    iget-object v1, v0, Luf2;->o:Ljb0;

    .line 78
    .line 79
    if-nez v1, :cond_5

    .line 80
    .line 81
    new-instance v1, Lfw1;

    .line 82
    .line 83
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 84
    .line 85
    .line 86
    goto :goto_1

    .line 87
    :cond_5
    move-object/from16 v1, v17

    .line 88
    .line 89
    :goto_1
    iget-object v2, v0, Luf2;->n:Ljava/io/File;

    .line 90
    .line 91
    const/16 v18, 0x0

    .line 92
    .line 93
    const/4 v3, 0x1

    .line 94
    if-nez v2, :cond_6

    .line 95
    .line 96
    move/from16 v4, v18

    .line 97
    .line 98
    goto :goto_2

    .line 99
    :cond_6
    move v4, v3

    .line 100
    :goto_2
    if-eqz v1, :cond_9

    .line 101
    .line 102
    if-eqz v4, :cond_8

    .line 103
    .line 104
    if-eqz v2, :cond_7

    .line 105
    .line 106
    new-instance v5, Ltl0;

    .line 107
    .line 108
    const/16 v6, 0x18

    .line 109
    .line 110
    invoke-direct {v5, v2, v1, v6}, Ltl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 111
    .line 112
    .line 113
    move-object v1, v5

    .line 114
    goto :goto_3

    .line 115
    :cond_7
    const-string v0, "More than one of createFromAsset(), createFromInputStream(), and createFromFile() were called on this Builder, but the database can only be created using one of the three configurations."

    .line 116
    .line 117
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 118
    .line 119
    .line 120
    return-object v17

    .line 121
    :cond_8
    :goto_3
    move-object v6, v1

    .line 122
    goto :goto_4

    .line 123
    :cond_9
    move-object/from16 v6, v17

    .line 124
    .line 125
    :goto_4
    if-nez v6, :cond_a

    .line 126
    .line 127
    if-eqz v4, :cond_a

    .line 128
    .line 129
    const-string v0, "Pre-Package Database is not supported when an SQLiteDriver is configured."

    .line 130
    .line 131
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 132
    .line 133
    .line 134
    return-object v17

    .line 135
    :cond_a
    move v1, v3

    .line 136
    new-instance v3, Lpa0;

    .line 137
    .line 138
    iget-object v2, v0, Luf2;->i:Lvf2;

    .line 139
    .line 140
    iget-object v4, v0, Luf2;->b:Landroid/content/Context;

    .line 141
    .line 142
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 143
    .line 144
    .line 145
    sget-object v5, Lvf2;->W:Lvf2;

    .line 146
    .line 147
    if-eq v2, v5, :cond_b

    .line 148
    .line 149
    :goto_5
    move-object v9, v2

    .line 150
    goto :goto_7

    .line 151
    :cond_b
    const-string v2, "activity"

    .line 152
    .line 153
    invoke-virtual {v4, v2}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 154
    .line 155
    .line 156
    move-result-object v2

    .line 157
    instance-of v5, v2, Landroid/app/ActivityManager;

    .line 158
    .line 159
    if-eqz v5, :cond_c

    .line 160
    .line 161
    check-cast v2, Landroid/app/ActivityManager;

    .line 162
    .line 163
    goto :goto_6

    .line 164
    :cond_c
    move-object/from16 v2, v17

    .line 165
    .line 166
    :goto_6
    if-eqz v2, :cond_d

    .line 167
    .line 168
    invoke-virtual {v2}, Landroid/app/ActivityManager;->isLowRamDevice()Z

    .line 169
    .line 170
    .line 171
    move-result v2

    .line 172
    if-nez v2, :cond_d

    .line 173
    .line 174
    sget-object v2, Lvf2;->Y:Lvf2;

    .line 175
    .line 176
    goto :goto_5

    .line 177
    :cond_d
    sget-object v2, Lvf2;->X:Lvf2;

    .line 178
    .line 179
    goto :goto_5

    .line 180
    :goto_7
    iget-object v10, v0, Luf2;->g:Ljava/util/concurrent/Executor;

    .line 181
    .line 182
    const-string v2, "Required value was null."

    .line 183
    .line 184
    if-eqz v10, :cond_2b

    .line 185
    .line 186
    iget-object v11, v0, Luf2;->h:Ljava/util/concurrent/Executor;

    .line 187
    .line 188
    if-eqz v11, :cond_2a

    .line 189
    .line 190
    iget-object v13, v0, Luf2;->n:Ljava/io/File;

    .line 191
    .line 192
    iget-object v15, v0, Luf2;->m:Ljava/util/ArrayList;

    .line 193
    .line 194
    iget-object v2, v0, Luf2;->o:Ljb0;

    .line 195
    .line 196
    iget-object v5, v0, Luf2;->c:Ljava/lang/String;

    .line 197
    .line 198
    iget-object v7, v0, Luf2;->j:Leo2;

    .line 199
    .line 200
    iget-object v8, v0, Luf2;->e:Ljava/util/ArrayList;

    .line 201
    .line 202
    iget-object v14, v0, Luf2;->f:Ljava/util/ArrayList;

    .line 203
    .line 204
    move-object/from16 v16, v2

    .line 205
    .line 206
    invoke-direct/range {v3 .. v16}, Lpa0;-><init>(Landroid/content/Context;Ljava/lang/String;Ltr2;Leo2;Ljava/util/ArrayList;Lvf2;Ljava/util/concurrent/Executor;Ljava/util/concurrent/Executor;Ljava/util/LinkedHashSet;Ljava/io/File;Ljava/util/List;Ljava/util/List;Ljb0;)V

    .line 207
    .line 208
    .line 209
    iget-object v2, v0, Luf2;->d:Lsy0;

    .line 210
    .line 211
    if-eqz v2, :cond_e

    .line 212
    .line 213
    invoke-interface {v2}, Lsy0;->invoke()Ljava/lang/Object;

    .line 214
    .line 215
    .line 216
    move-result-object v2

    .line 217
    check-cast v2, Lwf2;

    .line 218
    .line 219
    if-eqz v2, :cond_e

    .line 220
    .line 221
    :goto_8
    move-object v6, v2

    .line 222
    goto :goto_9

    .line 223
    :cond_e
    iget-object v0, v0, Luf2;->a:Lh10;

    .line 224
    .line 225
    invoke-interface {v0}, Lf10;->a()Ljava/lang/Class;

    .line 226
    .line 227
    .line 228
    move-result-object v0

    .line 229
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 230
    .line 231
    .line 232
    invoke-static {v0}, Lei3;->a(Ljava/lang/Class;)Ljava/lang/Object;

    .line 233
    .line 234
    .line 235
    move-result-object v0

    .line 236
    move-object v2, v0

    .line 237
    check-cast v2, Lwf2;

    .line 238
    .line 239
    goto :goto_8

    .line 240
    :goto_9
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 241
    .line 242
    .line 243
    iput-boolean v1, v6, Lwf2;->j:Z

    .line 244
    .line 245
    :try_start_0
    invoke-virtual {v6}, Lwf2;->c()Lag2;

    .line 246
    .line 247
    .line 248
    move-result-object v0

    .line 249
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_0
    .catch Lrw1; {:try_start_0 .. :try_end_0} :catch_0

    .line 250
    .line 251
    .line 252
    goto :goto_a

    .line 253
    :catch_0
    move-object/from16 v0, v17

    .line 254
    .line 255
    :goto_a
    if-eqz v0, :cond_29

    .line 256
    .line 257
    new-instance v2, Ltf2;

    .line 258
    .line 259
    new-instance v4, Lrp;

    .line 260
    .line 261
    const/4 v10, 0x1

    .line 262
    const/4 v11, 0x4

    .line 263
    const/4 v5, 0x2

    .line 264
    const-class v7, Lxf2;

    .line 265
    .line 266
    const-string v8, "compatTransactionCoroutineExecute"

    .line 267
    .line 268
    const-string v9, "compatTransactionCoroutineExecute(Landroidx/room/RoomDatabase;Lkotlin/jvm/functions/Function1;Lkotlin/coroutines/Continuation;)Ljava/lang/Object;"

    .line 269
    .line 270
    invoke-direct/range {v4 .. v11}, Lrp;-><init>(ILjava/lang/Object;Ljava/lang/Class;Ljava/lang/String;Ljava/lang/String;IB)V

    .line 271
    .line 272
    .line 273
    invoke-direct {v2, v3, v0, v4}, Ltf2;-><init>(Lpa0;Lag2;Lrp;)V

    .line 274
    .line 275
    .line 276
    iput-object v2, v6, Lwf2;->e:Ltf2;

    .line 277
    .line 278
    invoke-virtual {v6}, Lwf2;->b()Lhg1;

    .line 279
    .line 280
    .line 281
    move-result-object v0

    .line 282
    iput-object v0, v6, Lwf2;->f:Lhg1;

    .line 283
    .line 284
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 285
    .line 286
    .line 287
    move-result-object v0

    .line 288
    new-instance v2, Ljava/util/LinkedHashMap;

    .line 289
    .line 290
    invoke-direct {v2}, Ljava/util/LinkedHashMap;-><init>()V

    .line 291
    .line 292
    .line 293
    invoke-virtual {v6}, Lwf2;->e()Ljava/util/Set;

    .line 294
    .line 295
    .line 296
    move-result-object v4

    .line 297
    iget-object v5, v3, Lpa0;->k:Ljava/util/List;

    .line 298
    .line 299
    invoke-interface {v5}, Ljava/util/List;->size()I

    .line 300
    .line 301
    .line 302
    move-result v7

    .line 303
    new-array v8, v7, [Z

    .line 304
    .line 305
    invoke-interface {v4}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 306
    .line 307
    .line 308
    move-result-object v4

    .line 309
    :goto_b
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 310
    .line 311
    .line 312
    move-result v9

    .line 313
    const/4 v10, -0x1

    .line 314
    if-eqz v9, :cond_12

    .line 315
    .line 316
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 317
    .line 318
    .line 319
    move-result-object v9

    .line 320
    check-cast v9, Llj1;

    .line 321
    .line 322
    invoke-interface {v5}, Ljava/util/Collection;->size()I

    .line 323
    .line 324
    .line 325
    move-result v11

    .line 326
    add-int/2addr v11, v10

    .line 327
    if-ltz v11, :cond_10

    .line 328
    .line 329
    :goto_c
    add-int/lit8 v12, v11, -0x1

    .line 330
    .line 331
    invoke-interface {v5, v11}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 332
    .line 333
    .line 334
    move-result-object v13

    .line 335
    move-object v14, v9

    .line 336
    check-cast v14, Lh10;

    .line 337
    .line 338
    invoke-virtual {v14, v13}, Lh10;->d(Ljava/lang/Object;)Z

    .line 339
    .line 340
    .line 341
    move-result v13

    .line 342
    if-eqz v13, :cond_f

    .line 343
    .line 344
    aput-boolean v1, v8, v11

    .line 345
    .line 346
    move v10, v11

    .line 347
    goto :goto_d

    .line 348
    :cond_f
    if-ltz v12, :cond_10

    .line 349
    .line 350
    move v11, v12

    .line 351
    goto :goto_c

    .line 352
    :cond_10
    :goto_d
    if-ltz v10, :cond_11

    .line 353
    .line 354
    invoke-interface {v5, v10}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 355
    .line 356
    .line 357
    move-result-object v10

    .line 358
    invoke-interface {v2, v9, v10}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 359
    .line 360
    .line 361
    goto :goto_b

    .line 362
    :cond_11
    check-cast v9, Lh10;

    .line 363
    .line 364
    invoke-virtual {v9}, Lh10;->b()Ljava/lang/String;

    .line 365
    .line 366
    .line 367
    move-result-object v0

    .line 368
    const-string v1, ") is missing in the database configuration."

    .line 369
    .line 370
    const-string v2, "A required auto migration spec ("

    .line 371
    .line 372
    invoke-static {v0, v1, v2}, Lp42;->p(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 373
    .line 374
    .line 375
    return-object v17

    .line 376
    :cond_12
    invoke-interface {v5}, Ljava/util/Collection;->size()I

    .line 377
    .line 378
    .line 379
    move-result v4

    .line 380
    add-int/2addr v4, v10

    .line 381
    if-ltz v4, :cond_14

    .line 382
    .line 383
    :goto_e
    add-int/lit8 v5, v4, -0x1

    .line 384
    .line 385
    if-ge v4, v7, :cond_13

    .line 386
    .line 387
    aget-boolean v4, v8, v4

    .line 388
    .line 389
    if-eqz v4, :cond_13

    .line 390
    .line 391
    if-ltz v5, :cond_14

    .line 392
    .line 393
    move v4, v5

    .line 394
    goto :goto_e

    .line 395
    :cond_13
    const-string v0, "Unexpected auto migration specs found. Annotate AutoMigrationSpec implementation with @ProvidedAutoMigrationSpec annotation or remove this spec from the builder."

    .line 396
    .line 397
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 398
    .line 399
    .line 400
    return-object v17

    .line 401
    :cond_14
    invoke-virtual {v6, v2}, Lwf2;->a(Ljava/util/LinkedHashMap;)Ljava/util/List;

    .line 402
    .line 403
    .line 404
    move-result-object v2

    .line 405
    invoke-interface {v2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 406
    .line 407
    .line 408
    move-result-object v2

    .line 409
    :cond_15
    :goto_f
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 410
    .line 411
    .line 412
    move-result v4

    .line 413
    if-eqz v4, :cond_18

    .line 414
    .line 415
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 416
    .line 417
    .line 418
    move-result-object v4

    .line 419
    check-cast v4, Loo1;

    .line 420
    .line 421
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 422
    .line 423
    .line 424
    iget-object v5, v3, Lpa0;->d:Leo2;

    .line 425
    .line 426
    iget-object v7, v5, Leo2;->X:Ljava/lang/Object;

    .line 427
    .line 428
    check-cast v7, Ljava/util/LinkedHashMap;

    .line 429
    .line 430
    invoke-interface {v7, v0}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 431
    .line 432
    .line 433
    move-result v8

    .line 434
    if-eqz v8, :cond_17

    .line 435
    .line 436
    invoke-virtual {v7, v0}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 437
    .line 438
    .line 439
    move-result-object v7

    .line 440
    check-cast v7, Ljava/util/Map;

    .line 441
    .line 442
    if-nez v7, :cond_16

    .line 443
    .line 444
    sget-object v7, Lwk0;->W:Lwk0;

    .line 445
    .line 446
    :cond_16
    const/4 v8, 0x2

    .line 447
    invoke-static {v8}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 448
    .line 449
    .line 450
    move-result-object v8

    .line 451
    invoke-interface {v7, v8}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 452
    .line 453
    .line 454
    move-result v7

    .line 455
    goto :goto_10

    .line 456
    :cond_17
    move/from16 v7, v18

    .line 457
    .line 458
    :goto_10
    if-nez v7, :cond_15

    .line 459
    .line 460
    invoke-virtual {v5, v4}, Leo2;->e(Loo1;)V

    .line 461
    .line 462
    .line 463
    goto :goto_f

    .line 464
    :cond_18
    invoke-virtual {v6}, Lwf2;->f()Ljava/util/LinkedHashMap;

    .line 465
    .line 466
    .line 467
    move-result-object v0

    .line 468
    iget-object v2, v3, Lpa0;->j:Ljava/util/List;

    .line 469
    .line 470
    invoke-interface {v2}, Ljava/util/List;->size()I

    .line 471
    .line 472
    .line 473
    move-result v4

    .line 474
    new-array v4, v4, [Z

    .line 475
    .line 476
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->entrySet()Ljava/util/Set;

    .line 477
    .line 478
    .line 479
    move-result-object v0

    .line 480
    invoke-interface {v0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 481
    .line 482
    .line 483
    move-result-object v0

    .line 484
    :cond_19
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 485
    .line 486
    .line 487
    move-result v5

    .line 488
    if-eqz v5, :cond_1d

    .line 489
    .line 490
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 491
    .line 492
    .line 493
    move-result-object v5

    .line 494
    check-cast v5, Ljava/util/Map$Entry;

    .line 495
    .line 496
    invoke-interface {v5}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 497
    .line 498
    .line 499
    move-result-object v7

    .line 500
    check-cast v7, Llj1;

    .line 501
    .line 502
    invoke-interface {v5}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 503
    .line 504
    .line 505
    move-result-object v5

    .line 506
    check-cast v5, Ljava/util/List;

    .line 507
    .line 508
    invoke-interface {v5}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 509
    .line 510
    .line 511
    move-result-object v5

    .line 512
    :goto_11
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 513
    .line 514
    .line 515
    move-result v8

    .line 516
    if-eqz v8, :cond_19

    .line 517
    .line 518
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 519
    .line 520
    .line 521
    move-result-object v8

    .line 522
    check-cast v8, Llj1;

    .line 523
    .line 524
    invoke-interface {v2}, Ljava/util/Collection;->size()I

    .line 525
    .line 526
    .line 527
    move-result v9

    .line 528
    add-int/2addr v9, v10

    .line 529
    if-ltz v9, :cond_1b

    .line 530
    .line 531
    :goto_12
    add-int/lit8 v11, v9, -0x1

    .line 532
    .line 533
    invoke-interface {v2, v9}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 534
    .line 535
    .line 536
    move-result-object v12

    .line 537
    move-object v13, v8

    .line 538
    check-cast v13, Lh10;

    .line 539
    .line 540
    invoke-virtual {v13, v12}, Lh10;->d(Ljava/lang/Object;)Z

    .line 541
    .line 542
    .line 543
    move-result v12

    .line 544
    if-eqz v12, :cond_1a

    .line 545
    .line 546
    aput-boolean v1, v4, v9

    .line 547
    .line 548
    goto :goto_13

    .line 549
    :cond_1a
    if-ltz v11, :cond_1b

    .line 550
    .line 551
    move v9, v11

    .line 552
    goto :goto_12

    .line 553
    :cond_1b
    move v9, v10

    .line 554
    :goto_13
    if-ltz v9, :cond_1c

    .line 555
    .line 556
    invoke-interface {v2, v9}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 557
    .line 558
    .line 559
    move-result-object v9

    .line 560
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 561
    .line 562
    .line 563
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 564
    .line 565
    .line 566
    iget-object v11, v6, Lwf2;->i:Ljava/util/LinkedHashMap;

    .line 567
    .line 568
    invoke-interface {v11, v8, v9}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 569
    .line 570
    .line 571
    goto :goto_11

    .line 572
    :cond_1c
    check-cast v8, Lh10;

    .line 573
    .line 574
    invoke-virtual {v8}, Lh10;->b()Ljava/lang/String;

    .line 575
    .line 576
    .line 577
    move-result-object v0

    .line 578
    check-cast v7, Lh10;

    .line 579
    .line 580
    invoke-virtual {v7}, Lh10;->b()Ljava/lang/String;

    .line 581
    .line 582
    .line 583
    move-result-object v1

    .line 584
    new-instance v2, Ljava/lang/StringBuilder;

    .line 585
    .line 586
    const-string v3, "A required type converter ("

    .line 587
    .line 588
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 589
    .line 590
    .line 591
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 592
    .line 593
    .line 594
    const-string v0, ") for "

    .line 595
    .line 596
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 597
    .line 598
    .line 599
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 600
    .line 601
    .line 602
    const-string v0, " is missing in the database configuration."

    .line 603
    .line 604
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 605
    .line 606
    .line 607
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 608
    .line 609
    .line 610
    move-result-object v0

    .line 611
    new-instance v1, Ljava/lang/IllegalArgumentException;

    .line 612
    .line 613
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 614
    .line 615
    .line 616
    move-result-object v0

    .line 617
    invoke-direct {v1, v0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 618
    .line 619
    .line 620
    throw v1

    .line 621
    :cond_1d
    invoke-interface {v2}, Ljava/util/Collection;->size()I

    .line 622
    .line 623
    .line 624
    move-result v0

    .line 625
    add-int/2addr v0, v10

    .line 626
    if-ltz v0, :cond_1f

    .line 627
    .line 628
    :goto_14
    add-int/lit8 v1, v0, -0x1

    .line 629
    .line 630
    aget-boolean v5, v4, v0

    .line 631
    .line 632
    if-eqz v5, :cond_1e

    .line 633
    .line 634
    if-ltz v1, :cond_1f

    .line 635
    .line 636
    move v0, v1

    .line 637
    goto :goto_14

    .line 638
    :cond_1e
    invoke-interface {v2, v0}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 639
    .line 640
    .line 641
    move-result-object v0

    .line 642
    const-string v1, "Unexpected type converter "

    .line 643
    .line 644
    const-string v2, ". Annotate TypeConverter class with @ProvidedTypeConverter annotation or remove this converter from the builder."

    .line 645
    .line 646
    invoke-static {v0, v2, v1}, Lp42;->n(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 647
    .line 648
    .line 649
    return-object v17

    .line 650
    :cond_1f
    iget-object v0, v3, Lpa0;->g:Ljava/util/concurrent/Executor;

    .line 651
    .line 652
    iput-object v0, v6, Lwf2;->c:Ljava/util/concurrent/Executor;

    .line 653
    .line 654
    new-instance v0, Lv7;

    .line 655
    .line 656
    iget-object v1, v3, Lpa0;->h:Ljava/util/concurrent/Executor;

    .line 657
    .line 658
    invoke-direct {v0, v1}, Lv7;-><init>(Ljava/util/concurrent/Executor;)V

    .line 659
    .line 660
    .line 661
    iput-object v0, v6, Lwf2;->d:Lv7;

    .line 662
    .line 663
    iget-object v0, v6, Lwf2;->c:Ljava/util/concurrent/Executor;

    .line 664
    .line 665
    if-eqz v0, :cond_28

    .line 666
    .line 667
    invoke-static {v0}, Ll04;->b(Ljava/util/concurrent/Executor;)Li70;

    .line 668
    .line 669
    .line 670
    move-result-object v0

    .line 671
    invoke-static {}, Lby3;->a()Lir2;

    .line 672
    .line 673
    .line 674
    move-result-object v1

    .line 675
    invoke-static {v0, v1}, Lqy3;->e(Le70;Lg70;)Lg70;

    .line 676
    .line 677
    .line 678
    move-result-object v0

    .line 679
    invoke-static {v0}, Lyy3;->a(Lg70;)Ln60;

    .line 680
    .line 681
    .line 682
    move-result-object v0

    .line 683
    iput-object v0, v6, Lwf2;->a:Ln60;

    .line 684
    .line 685
    iget-object v0, v0, Ln60;->W:Lg70;

    .line 686
    .line 687
    iget-object v1, v6, Lwf2;->d:Lv7;

    .line 688
    .line 689
    if-eqz v1, :cond_27

    .line 690
    .line 691
    invoke-static {v1}, Ll04;->b(Ljava/util/concurrent/Executor;)Li70;

    .line 692
    .line 693
    .line 694
    move-result-object v1

    .line 695
    invoke-interface {v0, v1}, Lg70;->E(Lg70;)Lg70;

    .line 696
    .line 697
    .line 698
    move-result-object v0

    .line 699
    iput-object v0, v6, Lwf2;->b:Lg70;

    .line 700
    .line 701
    iget-object v0, v6, Lwf2;->e:Ltf2;

    .line 702
    .line 703
    const-string v1, "connectionManager"

    .line 704
    .line 705
    if-eqz v0, :cond_26

    .line 706
    .line 707
    iget-object v0, v0, Ltf2;->g:Lur2;

    .line 708
    .line 709
    if-eqz v0, :cond_20

    .line 710
    .line 711
    :goto_15
    instance-of v2, v0, Lv32;

    .line 712
    .line 713
    if-nez v2, :cond_21

    .line 714
    .line 715
    instance-of v2, v0, Ltd0;

    .line 716
    .line 717
    if-eqz v2, :cond_20

    .line 718
    .line 719
    check-cast v0, Ltd0;

    .line 720
    .line 721
    invoke-interface {v0}, Ltd0;->d()Lur2;

    .line 722
    .line 723
    .line 724
    move-result-object v0

    .line 725
    goto :goto_15

    .line 726
    :cond_20
    move-object/from16 v0, v17

    .line 727
    .line 728
    :cond_21
    check-cast v0, Lv32;

    .line 729
    .line 730
    if-eqz v0, :cond_22

    .line 731
    .line 732
    iput-object v3, v0, Lv32;->a0:Lpa0;

    .line 733
    .line 734
    :cond_22
    iget-object v0, v6, Lwf2;->e:Ltf2;

    .line 735
    .line 736
    if-eqz v0, :cond_25

    .line 737
    .line 738
    iget-object v0, v0, Ltf2;->g:Lur2;

    .line 739
    .line 740
    if-eqz v0, :cond_24

    .line 741
    .line 742
    :goto_16
    instance-of v1, v0, Ljd;

    .line 743
    .line 744
    if-eqz v1, :cond_23

    .line 745
    .line 746
    move-object/from16 v17, v0

    .line 747
    .line 748
    goto :goto_17

    .line 749
    :cond_23
    instance-of v1, v0, Ltd0;

    .line 750
    .line 751
    if-eqz v1, :cond_24

    .line 752
    .line 753
    check-cast v0, Ltd0;

    .line 754
    .line 755
    invoke-interface {v0}, Ltd0;->d()Lur2;

    .line 756
    .line 757
    .line 758
    move-result-object v0

    .line 759
    goto :goto_16

    .line 760
    :cond_24
    :goto_17
    check-cast v17, Ljd;

    .line 761
    .line 762
    return-object v6

    .line 763
    :cond_25
    invoke-static {v1}, Lag1;->j(Ljava/lang/String;)V

    .line 764
    .line 765
    .line 766
    throw v17

    .line 767
    :cond_26
    invoke-static {v1}, Lag1;->j(Ljava/lang/String;)V

    .line 768
    .line 769
    .line 770
    throw v17

    .line 771
    :cond_27
    const-string v0, "internalTransactionExecutor"

    .line 772
    .line 773
    invoke-static {v0}, Lag1;->j(Ljava/lang/String;)V

    .line 774
    .line 775
    .line 776
    throw v17

    .line 777
    :cond_28
    const-string v0, "internalQueryExecutor"

    .line 778
    .line 779
    invoke-static {v0}, Lag1;->j(Ljava/lang/String;)V

    .line 780
    .line 781
    .line 782
    throw v17

    .line 783
    :cond_29
    new-instance v0, Ltf2;

    .line 784
    .line 785
    new-instance v1, Lbb2;

    .line 786
    .line 787
    invoke-direct {v1, v6}, Lbb2;-><init>(Lwf2;)V

    .line 788
    .line 789
    .line 790
    new-instance v4, Lrp;

    .line 791
    .line 792
    const/4 v10, 0x1

    .line 793
    const/4 v11, 0x3

    .line 794
    const/4 v5, 0x2

    .line 795
    const-class v7, Lxf2;

    .line 796
    .line 797
    const-string v8, "compatTransactionCoroutineExecute"

    .line 798
    .line 799
    const-string v9, "compatTransactionCoroutineExecute(Landroidx/room/RoomDatabase;Lkotlin/jvm/functions/Function1;Lkotlin/coroutines/Continuation;)Ljava/lang/Object;"

    .line 800
    .line 801
    invoke-direct/range {v4 .. v11}, Lrp;-><init>(ILjava/lang/Object;Ljava/lang/Class;Ljava/lang/String;Ljava/lang/String;IB)V

    .line 802
    .line 803
    .line 804
    invoke-direct {v0, v3, v1, v4}, Ltf2;-><init>(Lpa0;Lbb2;Lrp;)V

    .line 805
    .line 806
    .line 807
    throw v17

    .line 808
    :cond_2a
    invoke-static {v2}, Lkk;->h(Ljava/lang/String;)V

    .line 809
    .line 810
    .line 811
    return-object v17

    .line 812
    :cond_2b
    invoke-static {v2}, Lkk;->h(Ljava/lang/String;)V

    .line 813
    .line 814
    .line 815
    return-object v17
.end method
