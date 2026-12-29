.class public final Lnf2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final i:Lhw1;


# instance fields
.field public final a:Lpv;

.field public final b:Lvp;

.field public final c:Lpe;

.field public final d:Leu2;

.field public final e:Lg5;

.field public final f:Lmc;

.field public final g:Ltt;

.field public final h:Lbx2;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lhw1;

    .line 2
    .line 3
    const/16 v1, 0x13

    .line 4
    .line 5
    invoke-direct {v0, v1}, Lhw1;-><init>(B)V

    .line 6
    .line 7
    .line 8
    sput-object v0, Lnf2;->i:Lhw1;

    .line 9
    .line 10
    return-void
.end method

.method public constructor <init>(Lpv;Lvp;Lpe;Leu2;Lg5;Lmc;Ltt;Lbx2;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 17
    .line 18
    .line 19
    iput-object p1, p0, Lnf2;->a:Lpv;

    .line 20
    .line 21
    iput-object p2, p0, Lnf2;->b:Lvp;

    .line 22
    .line 23
    iput-object p3, p0, Lnf2;->c:Lpe;

    .line 24
    .line 25
    iput-object p4, p0, Lnf2;->d:Leu2;

    .line 26
    .line 27
    iput-object p5, p0, Lnf2;->e:Lg5;

    .line 28
    .line 29
    iput-object p6, p0, Lnf2;->f:Lmc;

    .line 30
    .line 31
    iput-object p7, p0, Lnf2;->g:Ltt;

    .line 32
    .line 33
    iput-object p8, p0, Lnf2;->h:Lbx2;

    .line 34
    .line 35
    return-void
.end method


# virtual methods
.method public final a(Ljava/lang/String;Lcp;)Lig;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p1}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    new-instance v1, Ljava/lang/StringBuilder;

    .line 9
    .line 10
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 11
    .line 12
    .line 13
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 14
    .line 15
    .line 16
    const-string v2, "#openAndAwaitCameraWithRetry("

    .line 17
    .line 18
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    const-string v0, ")"

    .line 25
    .line 26
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    const-string v1, "CXCP"

    .line 34
    .line 35
    invoke-static {v1, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 36
    .line 37
    .line 38
    iget-object v0, p0, Lnf2;->h:Lbx2;

    .line 39
    .line 40
    iget-object v0, v0, Lbx2;->c:Li70;

    .line 41
    .line 42
    new-instance v1, Lmy;

    .line 43
    .line 44
    const/4 v2, 0x0

    .line 45
    invoke-direct {v1, p0, p1, p2, v2}, Lmy;-><init>(Lnf2;Ljava/lang/String;Lcp;Lq60;)V

    .line 46
    .line 47
    .line 48
    invoke-static {v0, v1}, Lvv3;->b(Lg70;Lkotlin/jvm/functions/Function2;)Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    check-cast p0, Lig;

    .line 53
    .line 54
    return-object p0
.end method

.method public final b(Ljava/lang/String;Lcp;Lkotlin/jvm/functions/Function1;Lad0;Ls60;)Ljava/lang/Object;
    .locals 29

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move-object/from16 v2, p5

    .line 6
    .line 7
    instance-of v3, v2, Lmf2;

    .line 8
    .line 9
    if-eqz v3, :cond_0

    .line 10
    .line 11
    move-object v3, v2

    .line 12
    check-cast v3, Lmf2;

    .line 13
    .line 14
    iget v4, v3, Lmf2;->g0:I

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
    iput v4, v3, Lmf2;->g0:I

    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_0
    new-instance v3, Lmf2;

    .line 27
    .line 28
    invoke-direct {v3, v0, v2}, Lmf2;-><init>(Lnf2;Ls60;)V

    .line 29
    .line 30
    .line 31
    :goto_0
    iget-object v2, v3, Lmf2;->e0:Ljava/lang/Object;

    .line 32
    .line 33
    iget v4, v3, Lmf2;->g0:I

    .line 34
    .line 35
    const/4 v6, 0x2

    .line 36
    const-string v7, "CXCP"

    .line 37
    .line 38
    iget-object v8, v0, Lnf2;->d:Leu2;

    .line 39
    .line 40
    const/4 v9, 0x3

    .line 41
    const/4 v10, 0x1

    .line 42
    sget-object v12, Lq70;->W:Lq70;

    .line 43
    .line 44
    if-eqz v4, :cond_4

    .line 45
    .line 46
    if-eq v4, v10, :cond_3

    .line 47
    .line 48
    if-eq v4, v6, :cond_2

    .line 49
    .line 50
    if-ne v4, v9, :cond_1

    .line 51
    .line 52
    iget-wide v13, v3, Lmf2;->d0:J

    .line 53
    .line 54
    iget-object v1, v3, Lmf2;->c0:Lsn;

    .line 55
    .line 56
    iget-object v4, v3, Lmf2;->b0:Ljava/lang/AutoCloseable;

    .line 57
    .line 58
    iget-object v15, v3, Lmf2;->a0:Lnc2;

    .line 59
    .line 60
    iget-object v9, v3, Lmf2;->Z:Lad0;

    .line 61
    .line 62
    iget-object v6, v3, Lmf2;->Y:Lkotlin/jvm/functions/Function1;

    .line 63
    .line 64
    iget-object v11, v3, Lmf2;->X:Lcp;

    .line 65
    .line 66
    iget-object v5, v3, Lmf2;->W:Ljava/lang/String;

    .line 67
    .line 68
    :try_start_0
    invoke-static {v2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 69
    .line 70
    .line 71
    move-wide/from16 v25, v13

    .line 72
    .line 73
    move-object v14, v1

    .line 74
    move-object v1, v12

    .line 75
    move-wide/from16 v12, v25

    .line 76
    .line 77
    move-object/from16 v25, v9

    .line 78
    .line 79
    move-object v9, v6

    .line 80
    move-object/from16 v6, v25

    .line 81
    .line 82
    move-object/from16 v26, v8

    .line 83
    .line 84
    move/from16 v25, v10

    .line 85
    .line 86
    goto/16 :goto_8

    .line 87
    .line 88
    :cond_1
    const/16 v16, 0x0

    .line 89
    .line 90
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 91
    .line 92
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 93
    .line 94
    .line 95
    return-object v16

    .line 96
    :cond_2
    iget-wide v4, v3, Lmf2;->d0:J

    .line 97
    .line 98
    iget-object v1, v3, Lmf2;->c0:Lsn;

    .line 99
    .line 100
    iget-object v6, v3, Lmf2;->b0:Ljava/lang/AutoCloseable;

    .line 101
    .line 102
    iget-object v9, v3, Lmf2;->a0:Lnc2;

    .line 103
    .line 104
    iget-object v11, v3, Lmf2;->Z:Lad0;

    .line 105
    .line 106
    iget-object v13, v3, Lmf2;->Y:Lkotlin/jvm/functions/Function1;

    .line 107
    .line 108
    iget-object v14, v3, Lmf2;->X:Lcp;

    .line 109
    .line 110
    iget-object v15, v3, Lmf2;->W:Ljava/lang/String;

    .line 111
    .line 112
    :try_start_1
    invoke-static {v2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 113
    .line 114
    .line 115
    move-object/from16 p1, v2

    .line 116
    .line 117
    move-object/from16 v26, v8

    .line 118
    .line 119
    move-object/from16 v27, v14

    .line 120
    .line 121
    move-object v14, v1

    .line 122
    move-wide v1, v4

    .line 123
    move-object v4, v6

    .line 124
    move-object v6, v13

    .line 125
    move-object v5, v15

    .line 126
    move-object v15, v9

    .line 127
    move-object v9, v11

    .line 128
    move-object/from16 v11, v27

    .line 129
    .line 130
    goto/16 :goto_3

    .line 131
    .line 132
    :catchall_0
    move-exception v0

    .line 133
    move-object v1, v0

    .line 134
    move-object v4, v6

    .line 135
    goto/16 :goto_b

    .line 136
    .line 137
    :cond_3
    const/16 v16, 0x0

    .line 138
    .line 139
    iget-wide v4, v3, Lmf2;->d0:J

    .line 140
    .line 141
    iget-object v1, v3, Lmf2;->a0:Lnc2;

    .line 142
    .line 143
    iget-object v6, v3, Lmf2;->Z:Lad0;

    .line 144
    .line 145
    iget-object v9, v3, Lmf2;->Y:Lkotlin/jvm/functions/Function1;

    .line 146
    .line 147
    iget-object v11, v3, Lmf2;->X:Lcp;

    .line 148
    .line 149
    iget-object v13, v3, Lmf2;->W:Ljava/lang/String;

    .line 150
    .line 151
    invoke-static {v2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 152
    .line 153
    .line 154
    goto :goto_1

    .line 155
    :cond_4
    const/16 v16, 0x0

    .line 156
    .line 157
    invoke-static {v2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 158
    .line 159
    .line 160
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 161
    .line 162
    .line 163
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 164
    .line 165
    .line 166
    move-result-wide v4

    .line 167
    new-instance v2, Lnc2;

    .line 168
    .line 169
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 170
    .line 171
    .line 172
    iput-object v1, v3, Lmf2;->W:Ljava/lang/String;

    .line 173
    .line 174
    move-object/from16 v6, p2

    .line 175
    .line 176
    iput-object v6, v3, Lmf2;->X:Lcp;

    .line 177
    .line 178
    move-object/from16 v9, p3

    .line 179
    .line 180
    iput-object v9, v3, Lmf2;->Y:Lkotlin/jvm/functions/Function1;

    .line 181
    .line 182
    move-object/from16 v11, p4

    .line 183
    .line 184
    iput-object v11, v3, Lmf2;->Z:Lad0;

    .line 185
    .line 186
    iput-object v2, v3, Lmf2;->a0:Lnc2;

    .line 187
    .line 188
    iput-wide v4, v3, Lmf2;->d0:J

    .line 189
    .line 190
    iput v10, v3, Lmf2;->g0:I

    .line 191
    .line 192
    new-instance v13, Lsn;

    .line 193
    .line 194
    iget-object v14, v0, Lnf2;->c:Lpe;

    .line 195
    .line 196
    invoke-direct {v13, v14, v1}, Lsn;-><init>(Lpe;Ljava/lang/String;)V

    .line 197
    .line 198
    .line 199
    if-eq v13, v12, :cond_6

    .line 200
    .line 201
    move-object/from16 v27, v13

    .line 202
    .line 203
    move-object v13, v1

    .line 204
    move-object v1, v2

    .line 205
    move-object/from16 v2, v27

    .line 206
    .line 207
    move-object/from16 v27, v11

    .line 208
    .line 209
    move-object v11, v6

    .line 210
    move-object/from16 v6, v27

    .line 211
    .line 212
    :goto_1
    check-cast v2, Ljava/lang/AutoCloseable;

    .line 213
    .line 214
    :try_start_2
    move-object v14, v2

    .line 215
    check-cast v14, Lsn;

    .line 216
    .line 217
    :goto_2
    move-object v15, v6

    .line 218
    check-cast v15, Loh1;

    .line 219
    .line 220
    invoke-virtual {v15}, Loh1;->R()Z

    .line 221
    .line 222
    .line 223
    move-result v15

    .line 224
    if-eqz v15, :cond_5

    .line 225
    .line 226
    new-instance v0, Lxz1;

    .line 227
    .line 228
    new-instance v1, Lbs;

    .line 229
    .line 230
    const/16 v3, 0xd

    .line 231
    .line 232
    invoke-direct {v1, v3}, Lbs;-><init>(I)V

    .line 233
    .line 234
    .line 235
    move-object/from16 v3, v16

    .line 236
    .line 237
    invoke-direct {v0, v3, v1, v10}, Lxz1;-><init>(Lb5;Lbs;I)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_3

    .line 238
    .line 239
    .line 240
    invoke-static {v2, v3}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 241
    .line 242
    .line 243
    return-object v0

    .line 244
    :cond_5
    :try_start_3
    iget v15, v1, Lnc2;->W:I

    .line 245
    .line 246
    add-int/2addr v15, v10

    .line 247
    iput v15, v1, Lnc2;->W:I

    .line 248
    .line 249
    iget-object v10, v0, Lnf2;->a:Lpv;

    .line 250
    .line 251
    move-object/from16 v26, v8

    .line 252
    .line 253
    iget-object v8, v0, Lnf2;->f:Lmc;

    .line 254
    .line 255
    iput-object v13, v3, Lmf2;->W:Ljava/lang/String;

    .line 256
    .line 257
    iput-object v11, v3, Lmf2;->X:Lcp;

    .line 258
    .line 259
    iput-object v9, v3, Lmf2;->Y:Lkotlin/jvm/functions/Function1;

    .line 260
    .line 261
    iput-object v6, v3, Lmf2;->Z:Lad0;

    .line 262
    .line 263
    iput-object v1, v3, Lmf2;->a0:Lnc2;

    .line 264
    .line 265
    iput-object v2, v3, Lmf2;->b0:Ljava/lang/AutoCloseable;

    .line 266
    .line 267
    iput-object v14, v3, Lmf2;->c0:Lsn;

    .line 268
    .line 269
    iput-wide v4, v3, Lmf2;->d0:J

    .line 270
    .line 271
    move-object/from16 p1, v1

    .line 272
    .line 273
    const/4 v1, 0x2

    .line 274
    iput v1, v3, Lmf2;->g0:I

    .line 275
    .line 276
    move-object/from16 v24, v3

    .line 277
    .line 278
    move-wide/from16 v20, v4

    .line 279
    .line 280
    move-object/from16 v23, v8

    .line 281
    .line 282
    move-object/from16 v17, v10

    .line 283
    .line 284
    move-object/from16 v22, v11

    .line 285
    .line 286
    move-object/from16 v18, v13

    .line 287
    .line 288
    move/from16 v19, v15

    .line 289
    .line 290
    invoke-virtual/range {v17 .. v24}, Lpv;->a(Ljava/lang/String;IJLcp;Lmc;Ls60;)Ljava/lang/Object;

    .line 291
    .line 292
    .line 293
    move-result-object v3
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_3

    .line 294
    if-ne v3, v12, :cond_7

    .line 295
    .line 296
    :cond_6
    move-object v1, v12

    .line 297
    goto/16 :goto_7

    .line 298
    .line 299
    :cond_7
    move-object v1, v9

    .line 300
    move-object v9, v6

    .line 301
    move-object v6, v1

    .line 302
    move-object/from16 v15, p1

    .line 303
    .line 304
    move-object v4, v2

    .line 305
    move-object/from16 p1, v3

    .line 306
    .line 307
    move-object/from16 v5, v18

    .line 308
    .line 309
    move-wide/from16 v1, v20

    .line 310
    .line 311
    move-object/from16 v11, v22

    .line 312
    .line 313
    move-object/from16 v3, v24

    .line 314
    .line 315
    :goto_3
    :try_start_4
    move-object/from16 v8, p1

    .line 316
    .line 317
    check-cast v8, Lxz1;

    .line 318
    .line 319
    invoke-virtual/range {v26 .. v26}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 320
    .line 321
    .line 322
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 323
    .line 324
    .line 325
    move-result-wide v17

    .line 326
    sget-object v10, Lti0;->X:La24;

    .line 327
    .line 328
    move-object v10, v12

    .line 329
    sub-long v12, v17, v1

    .line 330
    .line 331
    move-object/from16 p1, v10

    .line 332
    .line 333
    sget-object v10, Lwi0;->X:Lwi0;

    .line 334
    .line 335
    invoke-static {v12, v13, v10}, Lrz3;->g(JLwi0;)J

    .line 336
    .line 337
    .line 338
    move-result-wide v19

    .line 339
    iget-object v12, v8, Lxz1;->a:Lb5;
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 340
    .line 341
    iget-object v13, v8, Lxz1;->b:Lbs;

    .line 342
    .line 343
    if-eqz v12, :cond_8

    .line 344
    .line 345
    const/4 v12, 0x0

    .line 346
    invoke-static {v4, v12}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 347
    .line 348
    .line 349
    return-object v8

    .line 350
    :cond_8
    const/4 v12, 0x0

    .line 351
    if-nez v13, :cond_9

    .line 352
    .line 353
    :try_start_5
    const-string v0, "Camera open failed without an error. The CameraGraph may have been stopped or closed. Abandoning the camera open attempt."

    .line 354
    .line 355
    invoke-static {v7, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 356
    .line 357
    .line 358
    invoke-static {v4, v12}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 359
    .line 360
    .line 361
    return-object v8

    .line 362
    :cond_9
    :try_start_6
    iget v12, v13, Lbs;->a:I

    .line 363
    .line 364
    move-object/from16 p2, v8

    .line 365
    .line 366
    sget-object v8, Ln13;->a:Ln13;

    .line 367
    .line 368
    invoke-interface {v6, v8}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 369
    .line 370
    .line 371
    move-result-object v8

    .line 372
    check-cast v8, Ljava/lang/Boolean;

    .line 373
    .line 374
    invoke-virtual {v8}, Ljava/lang/Boolean;->booleanValue()Z

    .line 375
    .line 376
    .line 377
    move-result v22

    .line 378
    iget v8, v13, Lbs;->a:I

    .line 379
    .line 380
    iget v13, v15, Lnc2;->W:I

    .line 381
    .line 382
    move/from16 v17, v8

    .line 383
    .line 384
    iget-object v8, v0, Lnf2;->e:Lg5;

    .line 385
    .line 386
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 387
    .line 388
    .line 389
    const-string v18, "DevicePolicyManager#getCameraDisabled"
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_2

    .line 390
    .line 391
    :try_start_7
    invoke-static/range {v18 .. v18}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 392
    .line 393
    .line 394
    iget-object v8, v8, Lg5;->a:Landroid/app/admin/DevicePolicyManager;

    .line 395
    .line 396
    move/from16 v18, v13

    .line 397
    .line 398
    const/4 v13, 0x0

    .line 399
    invoke-virtual {v8, v13}, Landroid/app/admin/DevicePolicyManager;->getCameraDisabled(Landroid/content/ComponentName;)Z

    .line 400
    .line 401
    .line 402
    move-result v21
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_1

    .line 403
    :try_start_8
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 404
    .line 405
    .line 406
    iget-object v8, v0, Lnf2;->g:Ltt;

    .line 407
    .line 408
    iget-object v8, v8, Ltt;->c:Lti0;

    .line 409
    .line 410
    move-object/from16 v23, v8

    .line 411
    .line 412
    invoke-static/range {v17 .. v23}, Lhw1;->l(IIJZZLti0;)Z

    .line 413
    .line 414
    .line 415
    move-result v8

    .line 416
    move-wide/from16 p3, v1

    .line 417
    .line 418
    move-wide/from16 v1, v19

    .line 419
    .line 420
    move/from16 v13, v22

    .line 421
    .line 422
    if-eqz v8, :cond_a

    .line 423
    .line 424
    move-object/from16 v17, v14

    .line 425
    .line 426
    iget v14, v15, Lnc2;->W:I

    .line 427
    .line 428
    move-object/from16 v18, v9

    .line 429
    .line 430
    const/4 v9, 0x1

    .line 431
    if-le v14, v9, :cond_b

    .line 432
    .line 433
    goto :goto_4

    .line 434
    :cond_a
    move-object/from16 v18, v9

    .line 435
    .line 436
    move-object/from16 v17, v14

    .line 437
    .line 438
    :goto_4
    iget-object v9, v0, Lnf2;->b:Lvp;

    .line 439
    .line 440
    invoke-virtual {v9, v12, v5, v8}, Lvp;->a(ILjava/lang/String;Z)V

    .line 441
    .line 442
    .line 443
    :cond_b
    if-nez v8, :cond_c

    .line 444
    .line 445
    invoke-static {v5}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 446
    .line 447
    .line 448
    move-result-object v0

    .line 449
    iget v1, v15, Lnc2;->W:I

    .line 450
    .line 451
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 452
    .line 453
    .line 454
    move-result-wide v2

    .line 455
    sub-long v2, v2, p3

    .line 456
    .line 457
    invoke-static {v2, v3, v10}, Lrz3;->g(JLwi0;)J

    .line 458
    .line 459
    .line 460
    move-result-wide v2

    .line 461
    new-instance v5, Ljava/lang/StringBuilder;

    .line 462
    .line 463
    invoke-direct {v5}, Ljava/lang/StringBuilder;-><init>()V

    .line 464
    .line 465
    .line 466
    const-string v6, "%."

    .line 467
    .line 468
    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 469
    .line 470
    .line 471
    const/4 v6, 0x3

    .line 472
    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 473
    .line 474
    .line 475
    const-string v6, "f ms"

    .line 476
    .line 477
    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 478
    .line 479
    .line 480
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 481
    .line 482
    .line 483
    move-result-object v5

    .line 484
    invoke-static {v2, v3}, Lti0;->g(J)D

    .line 485
    .line 486
    .line 487
    move-result-wide v2

    .line 488
    new-instance v6, Ljava/lang/Double;

    .line 489
    .line 490
    invoke-direct {v6, v2, v3}, Ljava/lang/Double;-><init>(D)V

    .line 491
    .line 492
    .line 493
    filled-new-array {v6}, [Ljava/lang/Object;

    .line 494
    .line 495
    .line 496
    move-result-object v2

    .line 497
    const/4 v9, 0x1

    .line 498
    invoke-static {v2, v9}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 499
    .line 500
    .line 501
    move-result-object v2

    .line 502
    const/4 v13, 0x0

    .line 503
    invoke-static {v13, v5, v2}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 504
    .line 505
    .line 506
    move-result-object v2

    .line 507
    invoke-static {v12}, Lbs;->a(I)Ljava/lang/String;

    .line 508
    .line 509
    .line 510
    move-result-object v3

    .line 511
    new-instance v5, Ljava/lang/StringBuilder;

    .line 512
    .line 513
    invoke-direct {v5}, Ljava/lang/StringBuilder;-><init>()V

    .line 514
    .line 515
    .line 516
    const-string v6, "Failed to open camera "

    .line 517
    .line 518
    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 519
    .line 520
    .line 521
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 522
    .line 523
    .line 524
    const-string v0, " after "

    .line 525
    .line 526
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 527
    .line 528
    .line 529
    invoke-virtual {v5, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 530
    .line 531
    .line 532
    const-string v0, " attempts and "

    .line 533
    .line 534
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 535
    .line 536
    .line 537
    invoke-virtual {v5, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 538
    .line 539
    .line 540
    const-string v0, ". Last error was "

    .line 541
    .line 542
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 543
    .line 544
    .line 545
    invoke-virtual {v5, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 546
    .line 547
    .line 548
    const-string v0, "."

    .line 549
    .line 550
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 551
    .line 552
    .line 553
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 554
    .line 555
    .line 556
    move-result-object v0

    .line 557
    invoke-static {v7, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_2

    .line 558
    .line 559
    .line 560
    const/4 v13, 0x0

    .line 561
    invoke-static {v4, v13}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 562
    .line 563
    .line 564
    return-object p2

    .line 565
    :cond_c
    :try_start_9
    move-object/from16 v9, v18

    .line 566
    .line 567
    check-cast v9, Loh1;

    .line 568
    .line 569
    invoke-virtual {v9}, Loh1;->R()Z

    .line 570
    .line 571
    .line 572
    move-result v8

    .line 573
    if-eqz v8, :cond_d

    .line 574
    .line 575
    new-instance v0, Lxz1;

    .line 576
    .line 577
    new-instance v1, Lbs;

    .line 578
    .line 579
    const/16 v8, 0xd

    .line 580
    .line 581
    invoke-direct {v1, v8}, Lbs;-><init>(I)V

    .line 582
    .line 583
    .line 584
    const/4 v9, 0x1

    .line 585
    const/4 v10, 0x0

    .line 586
    invoke-direct {v0, v10, v1, v9}, Lxz1;-><init>(Lb5;Lbs;I)V
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_2

    .line 587
    .line 588
    .line 589
    invoke-static {v4, v10}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 590
    .line 591
    .line 592
    return-object v0

    .line 593
    :cond_d
    :try_start_a
    invoke-static {v12, v13}, Lhw1;->k(IZ)Z

    .line 594
    .line 595
    .line 596
    move-result v9

    .line 597
    if-nez v9, :cond_e

    .line 598
    .line 599
    sget-wide v1, Lof2;->c:J

    .line 600
    .line 601
    goto :goto_5

    .line 602
    :cond_e
    sget-object v9, Lof2;->e:[Lti0;

    .line 603
    .line 604
    const/4 v12, 0x0

    .line 605
    aget-object v12, v9, v12

    .line 606
    .line 607
    iget-wide v12, v12, Lti0;->W:J

    .line 608
    .line 609
    invoke-static {v1, v2, v12, v13}, Lti0;->c(JJ)I

    .line 610
    .line 611
    .line 612
    move-result v12

    .line 613
    if-gez v12, :cond_f

    .line 614
    .line 615
    sget-wide v1, Lof2;->d:J

    .line 616
    .line 617
    :goto_5
    const/16 v25, 0x1

    .line 618
    .line 619
    goto :goto_6

    .line 620
    :cond_f
    const/16 v25, 0x1

    .line 621
    .line 622
    aget-object v9, v9, v25

    .line 623
    .line 624
    iget-wide v12, v9, Lti0;->W:J

    .line 625
    .line 626
    invoke-static {v1, v2, v12, v13}, Lti0;->c(JJ)I

    .line 627
    .line 628
    .line 629
    move-result v1

    .line 630
    if-gez v1, :cond_10

    .line 631
    .line 632
    sget-wide v1, Lof2;->d:J

    .line 633
    .line 634
    const/4 v9, 0x4

    .line 635
    invoke-static {v9, v1, v2}, Lti0;->f(IJ)J

    .line 636
    .line 637
    .line 638
    move-result-wide v1

    .line 639
    goto :goto_6

    .line 640
    :cond_10
    sget-wide v1, Lof2;->d:J

    .line 641
    .line 642
    const/16 v9, 0x8

    .line 643
    .line 644
    invoke-static {v9, v1, v2}, Lti0;->f(IJ)J

    .line 645
    .line 646
    .line 647
    move-result-wide v1

    .line 648
    :goto_6
    iput-object v5, v3, Lmf2;->W:Ljava/lang/String;

    .line 649
    .line 650
    iput-object v11, v3, Lmf2;->X:Lcp;

    .line 651
    .line 652
    iput-object v6, v3, Lmf2;->Y:Lkotlin/jvm/functions/Function1;

    .line 653
    .line 654
    move-object/from16 v9, v18

    .line 655
    .line 656
    iput-object v9, v3, Lmf2;->Z:Lad0;

    .line 657
    .line 658
    iput-object v15, v3, Lmf2;->a0:Lnc2;

    .line 659
    .line 660
    iput-object v4, v3, Lmf2;->b0:Ljava/lang/AutoCloseable;

    .line 661
    .line 662
    move-object/from16 v14, v17

    .line 663
    .line 664
    iput-object v14, v3, Lmf2;->c0:Lsn;

    .line 665
    .line 666
    move-wide/from16 v12, p3

    .line 667
    .line 668
    iput-wide v12, v3, Lmf2;->d0:J

    .line 669
    .line 670
    const/4 v8, 0x3

    .line 671
    iput v8, v3, Lmf2;->g0:I

    .line 672
    .line 673
    invoke-virtual {v14, v1, v2, v3, v9}, Lsn;->d(JLs60;Lad0;)Ljava/lang/Object;

    .line 674
    .line 675
    .line 676
    move-result-object v2

    .line 677
    move-object/from16 v1, p1

    .line 678
    .line 679
    if-ne v2, v1, :cond_11

    .line 680
    .line 681
    :goto_7
    return-object v1

    .line 682
    :cond_11
    move-object/from16 v27, v9

    .line 683
    .line 684
    move-object v9, v6

    .line 685
    move-object/from16 v6, v27

    .line 686
    .line 687
    :goto_8
    check-cast v2, Ljava/lang/Boolean;

    .line 688
    .line 689
    invoke-virtual {v2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 690
    .line 691
    .line 692
    move-result v2

    .line 693
    if-nez v2, :cond_12

    .line 694
    .line 695
    invoke-static {v5}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 696
    .line 697
    .line 698
    move-result-object v2

    .line 699
    new-instance v8, Ljava/lang/StringBuilder;

    .line 700
    .line 701
    invoke-direct {v8}, Ljava/lang/StringBuilder;-><init>()V

    .line 702
    .line 703
    .line 704
    const-string v10, "Timeout expired, retrying camera open for camera "

    .line 705
    .line 706
    invoke-virtual {v8, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 707
    .line 708
    .line 709
    invoke-virtual {v8, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 710
    .line 711
    .line 712
    invoke-virtual {v8}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 713
    .line 714
    .line 715
    move-result-object v2

    .line 716
    invoke-static {v7, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 717
    .line 718
    .line 719
    :cond_12
    move-object v2, v4

    .line 720
    move/from16 v10, v25

    .line 721
    .line 722
    move-object/from16 v8, v26

    .line 723
    .line 724
    const/16 v16, 0x0

    .line 725
    .line 726
    move-wide/from16 v27, v12

    .line 727
    .line 728
    move-object v12, v1

    .line 729
    move-object v13, v5

    .line 730
    move-wide/from16 v4, v27

    .line 731
    .line 732
    move-object v1, v15

    .line 733
    goto/16 :goto_2

    .line 734
    .line 735
    :catchall_1
    move-exception v0

    .line 736
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 737
    .line 738
    .line 739
    throw v0
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_2

    .line 740
    :goto_9
    move-object v1, v0

    .line 741
    goto :goto_b

    .line 742
    :catchall_2
    move-exception v0

    .line 743
    goto :goto_9

    .line 744
    :goto_a
    move-object v1, v0

    .line 745
    move-object v4, v2

    .line 746
    goto :goto_b

    .line 747
    :catchall_3
    move-exception v0

    .line 748
    goto :goto_a

    .line 749
    :goto_b
    :try_start_b
    throw v1
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_4

    .line 750
    :catchall_4
    move-exception v0

    .line 751
    invoke-static {v4, v1}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 752
    .line 753
    .line 754
    throw v0
.end method
