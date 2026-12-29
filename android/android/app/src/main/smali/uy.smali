.class public final Luy;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lqx;


# instance fields
.field public final a:Lkx;

.field public final b:Lzs0;

.field public final c:Lly2;

.field public final d:Lh63;

.field public final e:Ly33;

.field public final f:Lm30;

.field public final g:Lb43;

.field public final h:Lxt;

.field public final i:Ljavax/inject/Provider;

.field public final j:Lo23;

.field public final k:Llo1;

.field public final l:Lxt2;

.field public final m:Lxt2;

.field public n:I

.field public o:Ln5;


# direct methods
.method public constructor <init>(Lkx;Lzs0;Lly2;Lh63;Ly33;Lm30;Lb43;Lxt;Ljavax/inject/Provider;Lo23;Llo1;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    invoke-virtual {p10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 29
    .line 30
    .line 31
    iput-object p1, p0, Luy;->a:Lkx;

    .line 32
    .line 33
    iput-object p2, p0, Luy;->b:Lzs0;

    .line 34
    .line 35
    iput-object p3, p0, Luy;->c:Lly2;

    .line 36
    .line 37
    iput-object p4, p0, Luy;->d:Lh63;

    .line 38
    .line 39
    iput-object p5, p0, Luy;->e:Ly33;

    .line 40
    .line 41
    iput-object p6, p0, Luy;->f:Lm30;

    .line 42
    .line 43
    iput-object p7, p0, Luy;->g:Lb43;

    .line 44
    .line 45
    iput-object p8, p0, Luy;->h:Lxt;

    .line 46
    .line 47
    iput-object p9, p0, Luy;->i:Ljavax/inject/Provider;

    .line 48
    .line 49
    iput-object p10, p0, Luy;->j:Lo23;

    .line 50
    .line 51
    iput-object p11, p0, Luy;->k:Llo1;

    .line 52
    .line 53
    new-instance p1, Lrx;

    .line 54
    .line 55
    const/4 p2, 0x0

    .line 56
    invoke-direct {p1, p0, p2}, Lrx;-><init>(Luy;B)V

    .line 57
    .line 58
    .line 59
    new-instance p2, Lxt2;

    .line 60
    .line 61
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 62
    .line 63
    .line 64
    iput-object p2, p0, Luy;->l:Lxt2;

    .line 65
    .line 66
    new-instance p1, Lrx;

    .line 67
    .line 68
    const/4 p2, 0x1

    .line 69
    invoke-direct {p1, p0, p2}, Lrx;-><init>(Luy;B)V

    .line 70
    .line 71
    .line 72
    new-instance p3, Lxt2;

    .line 73
    .line 74
    invoke-direct {p3, p1}, Lxt2;-><init>(Lsy0;)V

    .line 75
    .line 76
    .line 77
    iput-object p3, p0, Luy;->m:Lxt2;

    .line 78
    .line 79
    iput p2, p0, Luy;->n:I

    .line 80
    .line 81
    return-void
.end method


# virtual methods
.method public final a(Ljava/util/ArrayList;ILyp;IIILs60;)Ljava/lang/Object;
    .locals 3

    .line 1
    sget-object v0, Lux;->X:Lux;

    .line 2
    .line 3
    sget-object v1, Lux;->Y:Lux;

    .line 4
    .line 5
    sget-object v2, Lux;->W:Lux;

    .line 6
    .line 7
    filled-new-array {v2, v0, v1}, [Lux;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    invoke-static {v0}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    move v1, p2

    .line 16
    move p2, p4

    .line 17
    move p4, p5

    .line 18
    new-instance p5, Ltx;

    .line 19
    .line 20
    invoke-direct {p5, p1, v1, p3}, Ltx;-><init>(Ljava/util/ArrayList;ILyp;)V

    .line 21
    .line 22
    .line 23
    move p3, p6

    .line 24
    move-object p6, p7

    .line 25
    move-object p1, v0

    .line 26
    invoke-virtual/range {p0 .. p6}, Luy;->h(Ljava/util/List;IIILtx;Ls60;)Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    return-object p0
.end method

.method public final b(I)V
    .locals 0

    .line 1
    iput p1, p0, Luy;->n:I

    .line 2
    .line 3
    return-void
.end method

.method public final c(II)Ley;
    .locals 1

    .line 1
    new-instance v0, Ley;

    .line 2
    .line 3
    invoke-direct {v0, p0, p1, p2}, Ley;-><init>(Luy;II)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public final d(IJLtx;Ls60;Ljava/util/List;Z)Ljava/lang/Object;
    .locals 20

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p4

    .line 4
    .line 5
    move-object/from16 v2, p5

    .line 6
    .line 7
    move-object/from16 v3, p6

    .line 8
    .line 9
    move/from16 v4, p7

    .line 10
    .line 11
    instance-of v5, v2, Lwx;

    .line 12
    .line 13
    if-eqz v5, :cond_0

    .line 14
    .line 15
    move-object v5, v2

    .line 16
    check-cast v5, Lwx;

    .line 17
    .line 18
    iget v6, v5, Lwx;->h0:I

    .line 19
    .line 20
    const/high16 v7, -0x80000000

    .line 21
    .line 22
    and-int v8, v6, v7

    .line 23
    .line 24
    if-eqz v8, :cond_0

    .line 25
    .line 26
    sub-int/2addr v6, v7

    .line 27
    iput v6, v5, Lwx;->h0:I

    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_0
    new-instance v5, Lwx;

    .line 31
    .line 32
    invoke-direct {v5, v0, v2}, Lwx;-><init>(Luy;Ls60;)V

    .line 33
    .line 34
    .line 35
    :goto_0
    iget-object v2, v5, Lwx;->f0:Ljava/lang/Object;

    .line 36
    .line 37
    sget-object v6, Lq70;->W:Lq70;

    .line 38
    .line 39
    iget v7, v5, Lwx;->h0:I

    .line 40
    .line 41
    const/4 v8, 0x4

    .line 42
    const/4 v9, 0x3

    .line 43
    const/4 v10, 0x2

    .line 44
    const/4 v12, 0x1

    .line 45
    const-string v13, "CXCP"

    .line 46
    .line 47
    const/4 v14, 0x0

    .line 48
    if-eqz v7, :cond_5

    .line 49
    .line 50
    if-eq v7, v12, :cond_4

    .line 51
    .line 52
    if-eq v7, v10, :cond_3

    .line 53
    .line 54
    if-eq v7, v9, :cond_2

    .line 55
    .line 56
    if-ne v7, v8, :cond_1

    .line 57
    .line 58
    iget-boolean v1, v5, Lwx;->d0:Z

    .line 59
    .line 60
    iget v3, v5, Lwx;->c0:I

    .line 61
    .line 62
    iget-object v4, v5, Lwx;->a0:Ljava/lang/AutoCloseable;

    .line 63
    .line 64
    iget-object v6, v5, Lwx;->Z:Ltx;

    .line 65
    .line 66
    iget-object v7, v5, Lwx;->Y:Ljava/util/List;

    .line 67
    .line 68
    iget-object v5, v5, Lwx;->X:Luy;

    .line 69
    .line 70
    :try_start_0
    invoke-static {v2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 71
    .line 72
    .line 73
    move v0, v3

    .line 74
    move-object v12, v6

    .line 75
    move-object v15, v7

    .line 76
    goto/16 :goto_b

    .line 77
    .line 78
    :cond_1
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 79
    .line 80
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 81
    .line 82
    .line 83
    return-object v14

    .line 84
    :cond_2
    iget-boolean v1, v5, Lwx;->d0:Z

    .line 85
    .line 86
    iget-boolean v3, v5, Lwx;->e0:Z

    .line 87
    .line 88
    iget v4, v5, Lwx;->c0:I

    .line 89
    .line 90
    iget-wide v10, v5, Lwx;->b0:J

    .line 91
    .line 92
    iget-object v7, v5, Lwx;->a0:Ljava/lang/AutoCloseable;

    .line 93
    .line 94
    iget-object v12, v5, Lwx;->Z:Ltx;

    .line 95
    .line 96
    iget-object v15, v5, Lwx;->Y:Ljava/util/List;

    .line 97
    .line 98
    iget-object v8, v5, Lwx;->X:Luy;

    .line 99
    .line 100
    :try_start_1
    invoke-static {v2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 101
    .line 102
    .line 103
    move v0, v4

    .line 104
    move-object v4, v7

    .line 105
    goto/16 :goto_9

    .line 106
    .line 107
    :catchall_0
    move-exception v0

    .line 108
    move-object v1, v0

    .line 109
    move-object v4, v7

    .line 110
    goto/16 :goto_d

    .line 111
    .line 112
    :cond_3
    iget-boolean v1, v5, Lwx;->d0:Z

    .line 113
    .line 114
    iget-boolean v3, v5, Lwx;->e0:Z

    .line 115
    .line 116
    iget v4, v5, Lwx;->c0:I

    .line 117
    .line 118
    iget-wide v7, v5, Lwx;->b0:J

    .line 119
    .line 120
    iget-object v10, v5, Lwx;->Z:Ltx;

    .line 121
    .line 122
    iget-object v15, v5, Lwx;->Y:Ljava/util/List;

    .line 123
    .line 124
    iget-object v11, v5, Lwx;->X:Luy;

    .line 125
    .line 126
    invoke-static {v2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 127
    .line 128
    .line 129
    move-object v12, v10

    .line 130
    move-wide/from16 v18, v7

    .line 131
    .line 132
    move-object v7, v11

    .line 133
    move-wide/from16 v10, v18

    .line 134
    .line 135
    goto/16 :goto_6

    .line 136
    .line 137
    :cond_4
    iget-boolean v1, v5, Lwx;->d0:Z

    .line 138
    .line 139
    iget-boolean v3, v5, Lwx;->e0:Z

    .line 140
    .line 141
    iget v4, v5, Lwx;->c0:I

    .line 142
    .line 143
    iget-wide v7, v5, Lwx;->b0:J

    .line 144
    .line 145
    iget-object v11, v5, Lwx;->Z:Ltx;

    .line 146
    .line 147
    iget-object v15, v5, Lwx;->Y:Ljava/util/List;

    .line 148
    .line 149
    iget-object v9, v5, Lwx;->X:Luy;

    .line 150
    .line 151
    iget-object v10, v5, Lwx;->W:Ltx;

    .line 152
    .line 153
    invoke-static {v2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 154
    .line 155
    .line 156
    move v2, v1

    .line 157
    move-object v1, v10

    .line 158
    move v10, v4

    .line 159
    move-object v4, v9

    .line 160
    move-wide v8, v7

    .line 161
    goto/16 :goto_2

    .line 162
    .line 163
    :cond_5
    invoke-static {v2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 164
    .line 165
    .line 166
    invoke-static {v13}, Lzi3;->f(Ljava/lang/String;)Z

    .line 167
    .line 168
    .line 169
    move-result v2

    .line 170
    if-eqz v2, :cond_6

    .line 171
    .line 172
    const-string v2, "CapturePipeline#aePreCaptureApplyCapture"

    .line 173
    .line 174
    invoke-static {v13, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 175
    .line 176
    .line 177
    :cond_6
    if-eqz v4, :cond_7

    .line 178
    .line 179
    iget-object v2, v0, Luy;->k:Llo1;

    .line 180
    .line 181
    if-eqz v2, :cond_7

    .line 182
    .line 183
    iget-boolean v2, v2, Llo1;->b0:Z

    .line 184
    .line 185
    if-ne v2, v12, :cond_7

    .line 186
    .line 187
    move v2, v12

    .line 188
    goto :goto_1

    .line 189
    :cond_7
    const/4 v2, 0x0

    .line 190
    :goto_1
    invoke-static {v13}, Lzi3;->f(Ljava/lang/String;)Z

    .line 191
    .line 192
    .line 193
    move-result v7

    .line 194
    if-eqz v7, :cond_8

    .line 195
    .line 196
    new-instance v7, Ljava/lang/StringBuilder;

    .line 197
    .line 198
    const-string v8, "CapturePipeline#List<PipelineTask>.invoke: tasks = "

    .line 199
    .line 200
    invoke-direct {v7, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 201
    .line 202
    .line 203
    invoke-virtual {v7, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 204
    .line 205
    .line 206
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 207
    .line 208
    .line 209
    move-result-object v7

    .line 210
    invoke-static {v13, v7}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 211
    .line 212
    .line 213
    :cond_8
    sget-object v7, Lux;->W:Lux;

    .line 214
    .line 215
    invoke-interface {v3, v7}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 216
    .line 217
    .line 218
    move-result v7

    .line 219
    if-eqz v7, :cond_18

    .line 220
    .line 221
    invoke-static {v13}, Lzi3;->f(Ljava/lang/String;)Z

    .line 222
    .line 223
    .line 224
    move-result v7

    .line 225
    if-eqz v7, :cond_9

    .line 226
    .line 227
    const-string v7, "CapturePipeline#List<PipelineTask>.invoke: starting PRE_CAPTURE"

    .line 228
    .line 229
    invoke-static {v13, v7}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 230
    .line 231
    .line 232
    :cond_9
    if-eqz v2, :cond_10

    .line 233
    .line 234
    invoke-static {v13}, Lzi3;->f(Ljava/lang/String;)Z

    .line 235
    .line 236
    .line 237
    move-result v7

    .line 238
    if-eqz v7, :cond_a

    .line 239
    .line 240
    const-string v7, "CapturePipeline#aePreCaptureApplyCapture: Disabling LLB for flash"

    .line 241
    .line 242
    invoke-static {v13, v7}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 243
    .line 244
    .line 245
    :cond_a
    iget-object v7, v0, Luy;->k:Llo1;

    .line 246
    .line 247
    if-eqz v7, :cond_b

    .line 248
    .line 249
    invoke-virtual {v7}, Llo1;->a()Lp30;

    .line 250
    .line 251
    .line 252
    move-result-object v7

    .line 253
    iput-object v1, v5, Lwx;->W:Ltx;

    .line 254
    .line 255
    iput-object v0, v5, Lwx;->X:Luy;

    .line 256
    .line 257
    iput-object v3, v5, Lwx;->Y:Ljava/util/List;

    .line 258
    .line 259
    iput-object v1, v5, Lwx;->Z:Ltx;

    .line 260
    .line 261
    move-wide/from16 v8, p2

    .line 262
    .line 263
    iput-wide v8, v5, Lwx;->b0:J

    .line 264
    .line 265
    move/from16 v10, p1

    .line 266
    .line 267
    iput v10, v5, Lwx;->c0:I

    .line 268
    .line 269
    iput-boolean v4, v5, Lwx;->e0:Z

    .line 270
    .line 271
    iput-boolean v2, v5, Lwx;->d0:Z

    .line 272
    .line 273
    iput v12, v5, Lwx;->h0:I

    .line 274
    .line 275
    invoke-virtual {v7, v5}, Loh1;->p(Lq60;)Ljava/lang/Object;

    .line 276
    .line 277
    .line 278
    move-result-object v7

    .line 279
    if-ne v7, v6, :cond_c

    .line 280
    .line 281
    goto/16 :goto_a

    .line 282
    .line 283
    :cond_b
    move/from16 v10, p1

    .line 284
    .line 285
    move-wide/from16 v8, p2

    .line 286
    .line 287
    :cond_c
    move-object v11, v1

    .line 288
    move-object v15, v3

    .line 289
    move v3, v4

    .line 290
    move-object v4, v0

    .line 291
    :goto_2
    invoke-static {v13}, Lzi3;->f(Ljava/lang/String;)Z

    .line 292
    .line 293
    .line 294
    move-result v7

    .line 295
    if-eqz v7, :cond_d

    .line 296
    .line 297
    const-string v7, "CapturePipeline#aePreCaptureApplyCapture: Disabling LLB for flash done"

    .line 298
    .line 299
    invoke-static {v13, v7}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 300
    .line 301
    .line 302
    :cond_d
    if-eqz v1, :cond_f

    .line 303
    .line 304
    iget-object v7, v0, Luy;->k:Llo1;

    .line 305
    .line 306
    invoke-virtual {v7}, Llo1;->c()I

    .line 307
    .line 308
    .line 309
    move-result v7

    .line 310
    invoke-static {}, Lcu1;->j()Lcu1;

    .line 311
    .line 312
    .line 313
    move-result-object v12

    .line 314
    iget-object v14, v1, Ltx;->c:Lyp;

    .line 315
    .line 316
    invoke-virtual {v14}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 317
    .line 318
    .line 319
    invoke-interface {v14}, Lb50;->c()Ljava/util/Set;

    .line 320
    .line 321
    .line 322
    move-result-object v16

    .line 323
    invoke-interface/range {v16 .. v16}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 324
    .line 325
    .line 326
    move-result-object v16

    .line 327
    :goto_3
    invoke-interface/range {v16 .. v16}, Ljava/util/Iterator;->hasNext()Z

    .line 328
    .line 329
    .line 330
    move-result v17

    .line 331
    if-eqz v17, :cond_e

    .line 332
    .line 333
    invoke-interface/range {v16 .. v16}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 334
    .line 335
    .line 336
    move-result-object v17

    .line 337
    move/from16 p1, v2

    .line 338
    .line 339
    move-object/from16 v2, v17

    .line 340
    .line 341
    check-cast v2, Lce;

    .line 342
    .line 343
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 344
    .line 345
    .line 346
    move/from16 p2, v3

    .line 347
    .line 348
    invoke-interface {v14, v2}, Lb50;->i(Lce;)La50;

    .line 349
    .line 350
    .line 351
    move-result-object v3

    .line 352
    move-object/from16 p3, v4

    .line 353
    .line 354
    invoke-interface {v14, v2}, Lb50;->e(Lce;)Ljava/lang/Object;

    .line 355
    .line 356
    .line 357
    move-result-object v4

    .line 358
    invoke-virtual {v12, v2, v3, v4}, Lcu1;->m(Lce;La50;Ljava/lang/Object;)V

    .line 359
    .line 360
    .line 361
    move/from16 v2, p1

    .line 362
    .line 363
    move/from16 v3, p2

    .line 364
    .line 365
    move-object/from16 v4, p3

    .line 366
    .line 367
    goto :goto_3

    .line 368
    :cond_e
    move/from16 p1, v2

    .line 369
    .line 370
    move/from16 p2, v3

    .line 371
    .line 372
    move-object/from16 p3, v4

    .line 373
    .line 374
    sget-object v2, Landroid/hardware/camera2/CaptureRequest;->CONTROL_AE_MODE:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 375
    .line 376
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 377
    .line 378
    .line 379
    new-instance v3, Ljava/lang/Integer;

    .line 380
    .line 381
    invoke-direct {v3, v7}, Ljava/lang/Integer;-><init>(I)V

    .line 382
    .line 383
    .line 384
    invoke-static {v2}, Llw3;->a(Landroid/hardware/camera2/CaptureRequest$Key;)Lce;

    .line 385
    .line 386
    .line 387
    move-result-object v2

    .line 388
    invoke-virtual {v12, v2, v3}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 389
    .line 390
    .line 391
    new-instance v2, Lyp;

    .line 392
    .line 393
    invoke-static {v12}, Li02;->d(Lb50;)Li02;

    .line 394
    .line 395
    .line 396
    move-result-object v3

    .line 397
    const/16 v4, 0x8

    .line 398
    .line 399
    invoke-direct {v2, v3, v4}, Lcg2;-><init>(Ljava/lang/Object;B)V

    .line 400
    .line 401
    .line 402
    iput-object v2, v1, Ltx;->c:Lyp;

    .line 403
    .line 404
    goto :goto_4

    .line 405
    :cond_f
    move/from16 p1, v2

    .line 406
    .line 407
    move/from16 p2, v3

    .line 408
    .line 409
    move-object/from16 p3, v4

    .line 410
    .line 411
    :goto_4
    move/from16 v1, p1

    .line 412
    .line 413
    move/from16 v4, p2

    .line 414
    .line 415
    move-object/from16 v2, p3

    .line 416
    .line 417
    goto :goto_5

    .line 418
    :cond_10
    move/from16 v10, p1

    .line 419
    .line 420
    move-wide/from16 v8, p2

    .line 421
    .line 422
    move-object v11, v1

    .line 423
    move v1, v2

    .line 424
    move-object v15, v3

    .line 425
    move-object v2, v0

    .line 426
    :goto_5
    invoke-static {v13}, Lzi3;->f(Ljava/lang/String;)Z

    .line 427
    .line 428
    .line 429
    move-result v3

    .line 430
    if-eqz v3, :cond_11

    .line 431
    .line 432
    const-string v3, "CapturePipeline#aePreCaptureApplyCapture: Acquiring session for locking 3A"

    .line 433
    .line 434
    invoke-static {v13, v3}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 435
    .line 436
    .line 437
    :cond_11
    iget-object v3, v0, Luy;->j:Lo23;

    .line 438
    .line 439
    invoke-virtual {v3}, Lo23;->a()Lrs;

    .line 440
    .line 441
    .line 442
    move-result-object v3

    .line 443
    const/4 v7, 0x0

    .line 444
    iput-object v7, v5, Lwx;->W:Ltx;

    .line 445
    .line 446
    iput-object v2, v5, Lwx;->X:Luy;

    .line 447
    .line 448
    iput-object v15, v5, Lwx;->Y:Ljava/util/List;

    .line 449
    .line 450
    iput-object v11, v5, Lwx;->Z:Ltx;

    .line 451
    .line 452
    iput-wide v8, v5, Lwx;->b0:J

    .line 453
    .line 454
    iput v10, v5, Lwx;->c0:I

    .line 455
    .line 456
    iput-boolean v4, v5, Lwx;->e0:Z

    .line 457
    .line 458
    iput-boolean v1, v5, Lwx;->d0:Z

    .line 459
    .line 460
    const/4 v7, 0x2

    .line 461
    iput v7, v5, Lwx;->h0:I

    .line 462
    .line 463
    invoke-virtual {v3, v5}, Lrs;->e(Lq60;)Ljava/lang/Object;

    .line 464
    .line 465
    .line 466
    move-result-object v3

    .line 467
    if-eq v3, v6, :cond_14

    .line 468
    .line 469
    move-object v7, v2

    .line 470
    move-object v2, v3

    .line 471
    move v3, v4

    .line 472
    move v4, v10

    .line 473
    move-object v12, v11

    .line 474
    move-wide v10, v8

    .line 475
    :goto_6
    check-cast v2, Ljava/lang/AutoCloseable;

    .line 476
    .line 477
    :try_start_2
    move-object v8, v2

    .line 478
    check-cast v8, Lus;

    .line 479
    .line 480
    invoke-static {v13}, Lzi3;->f(Ljava/lang/String;)Z

    .line 481
    .line 482
    .line 483
    move-result v9

    .line 484
    if-eqz v9, :cond_12

    .line 485
    .line 486
    const-string v9, "CapturePipeline#aePreCaptureApplyCapture: Locking 3A for capture"

    .line 487
    .line 488
    invoke-static {v13, v9}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 489
    .line 490
    .line 491
    :cond_12
    if-nez v4, :cond_13

    .line 492
    .line 493
    const/4 v9, 0x1

    .line 494
    const/4 v14, 0x1

    .line 495
    :goto_7
    const/4 v0, 0x0

    .line 496
    goto :goto_8

    .line 497
    :cond_13
    const/4 v9, 0x0

    .line 498
    const/4 v14, 0x0

    .line 499
    goto :goto_7

    .line 500
    :goto_8
    iput-object v0, v5, Lwx;->W:Ltx;

    .line 501
    .line 502
    iput-object v7, v5, Lwx;->X:Luy;

    .line 503
    .line 504
    iput-object v15, v5, Lwx;->Y:Ljava/util/List;

    .line 505
    .line 506
    iput-object v12, v5, Lwx;->Z:Ltx;

    .line 507
    .line 508
    iput-object v2, v5, Lwx;->a0:Ljava/lang/AutoCloseable;

    .line 509
    .line 510
    iput-wide v10, v5, Lwx;->b0:J

    .line 511
    .line 512
    iput v4, v5, Lwx;->c0:I

    .line 513
    .line 514
    iput-boolean v3, v5, Lwx;->e0:Z

    .line 515
    .line 516
    iput-boolean v1, v5, Lwx;->d0:Z

    .line 517
    .line 518
    const/4 v0, 0x3

    .line 519
    iput v0, v5, Lwx;->h0:I

    .line 520
    .line 521
    invoke-static {v8, v14, v9, v10, v11}, Lus;->h(Lus;ZZJ)Lp30;

    .line 522
    .line 523
    .line 524
    move-result-object v0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 525
    if-eq v0, v6, :cond_14

    .line 526
    .line 527
    move-object v8, v2

    .line 528
    move-object v2, v0

    .line 529
    move v0, v4

    .line 530
    move-object v4, v8

    .line 531
    move-object v8, v7

    .line 532
    :goto_9
    :try_start_3
    check-cast v2, Lad0;

    .line 533
    .line 534
    const/4 v7, 0x0

    .line 535
    iput-object v7, v5, Lwx;->W:Ltx;

    .line 536
    .line 537
    iput-object v8, v5, Lwx;->X:Luy;

    .line 538
    .line 539
    iput-object v15, v5, Lwx;->Y:Ljava/util/List;

    .line 540
    .line 541
    iput-object v12, v5, Lwx;->Z:Ltx;

    .line 542
    .line 543
    iput-object v4, v5, Lwx;->a0:Ljava/lang/AutoCloseable;

    .line 544
    .line 545
    iput-wide v10, v5, Lwx;->b0:J

    .line 546
    .line 547
    iput v0, v5, Lwx;->c0:I

    .line 548
    .line 549
    iput-boolean v3, v5, Lwx;->e0:Z

    .line 550
    .line 551
    iput-boolean v1, v5, Lwx;->d0:Z

    .line 552
    .line 553
    const/4 v3, 0x4

    .line 554
    iput v3, v5, Lwx;->h0:I

    .line 555
    .line 556
    check-cast v2, Loh1;

    .line 557
    .line 558
    invoke-virtual {v2, v5}, Loh1;->p(Lq60;)Ljava/lang/Object;

    .line 559
    .line 560
    .line 561
    move-result-object v2

    .line 562
    if-ne v2, v6, :cond_15

    .line 563
    .line 564
    :cond_14
    :goto_a
    return-object v6

    .line 565
    :cond_15
    move-object v5, v8

    .line 566
    :goto_b
    invoke-static {v13}, Lzi3;->f(Ljava/lang/String;)Z

    .line 567
    .line 568
    .line 569
    move-result v2

    .line 570
    if-eqz v2, :cond_16

    .line 571
    .line 572
    const-string v2, "CapturePipeline#aePreCaptureApplyCapture: Locking 3A for capture done"

    .line 573
    .line 574
    invoke-static {v13, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 575
    .line 576
    .line 577
    :cond_16
    const/4 v7, 0x0

    .line 578
    invoke-static {v4, v7}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 579
    .line 580
    .line 581
    invoke-static {v13}, Lzi3;->f(Ljava/lang/String;)Z

    .line 582
    .line 583
    .line 584
    move-result v2

    .line 585
    if-eqz v2, :cond_17

    .line 586
    .line 587
    const-string v2, "CapturePipeline#List<PipelineTask>.invoke: PRE_CAPTURE completed"

    .line 588
    .line 589
    invoke-static {v13, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 590
    .line 591
    .line 592
    :cond_17
    move v10, v0

    .line 593
    move v2, v1

    .line 594
    goto :goto_e

    .line 595
    :goto_c
    move-object v1, v0

    .line 596
    goto :goto_d

    .line 597
    :catchall_1
    move-exception v0

    .line 598
    goto :goto_c

    .line 599
    :catchall_2
    move-exception v0

    .line 600
    move-object v1, v0

    .line 601
    move-object v4, v2

    .line 602
    :goto_d
    :try_start_4
    throw v1
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_3

    .line 603
    :catchall_3
    move-exception v0

    .line 604
    invoke-static {v4, v1}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 605
    .line 606
    .line 607
    throw v0

    .line 608
    :cond_18
    move/from16 v10, p1

    .line 609
    .line 610
    move-object/from16 v5, p0

    .line 611
    .line 612
    move-object v12, v1

    .line 613
    move-object v15, v3

    .line 614
    :goto_e
    sget-object v0, Lux;->X:Lux;

    .line 615
    .line 616
    invoke-interface {v15, v0}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 617
    .line 618
    .line 619
    move-result v0

    .line 620
    if-eqz v0, :cond_1c

    .line 621
    .line 622
    invoke-static {v13}, Lzi3;->f(Ljava/lang/String;)Z

    .line 623
    .line 624
    .line 625
    move-result v0

    .line 626
    if-eqz v0, :cond_19

    .line 627
    .line 628
    const-string v0, "CapturePipeline#List<PipelineTask>.invoke: starting MAIN_CAPTURE"

    .line 629
    .line 630
    invoke-static {v13, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 631
    .line 632
    .line 633
    :cond_19
    if-eqz v12, :cond_1b

    .line 634
    .line 635
    invoke-virtual {v5, v12}, Luy;->n(Ltx;)Ljava/util/ArrayList;

    .line 636
    .line 637
    .line 638
    move-result-object v0

    .line 639
    invoke-static {v13}, Lzi3;->f(Ljava/lang/String;)Z

    .line 640
    .line 641
    .line 642
    move-result v1

    .line 643
    if-eqz v1, :cond_1a

    .line 644
    .line 645
    const-string v1, "CapturePipeline#List<PipelineTask>.invoke: MAIN_CAPTURE completed"

    .line 646
    .line 647
    invoke-static {v13, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 648
    .line 649
    .line 650
    :cond_1a
    const/4 v7, 0x0

    .line 651
    goto :goto_f

    .line 652
    :cond_1b
    const-string v0, "Required value was null."

    .line 653
    .line 654
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 655
    .line 656
    .line 657
    const/4 v7, 0x0

    .line 658
    return-object v7

    .line 659
    :cond_1c
    const/4 v7, 0x0

    .line 660
    invoke-static {v7}, Lhy3;->a(Ljava/lang/Object;)Lp30;

    .line 661
    .line 662
    .line 663
    move-result-object v0

    .line 664
    invoke-static {v0}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 665
    .line 666
    .line 667
    move-result-object v0

    .line 668
    :goto_f
    sget-object v1, Lux;->Y:Lux;

    .line 669
    .line 670
    invoke-interface {v15, v1}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 671
    .line 672
    .line 673
    move-result v1

    .line 674
    if-eqz v1, :cond_1d

    .line 675
    .line 676
    iget-object v1, v5, Luy;->e:Ly33;

    .line 677
    .line 678
    iget-object v1, v1, Ly33;->e:Ln60;

    .line 679
    .line 680
    new-instance v3, Lvx;

    .line 681
    .line 682
    const/4 v4, 0x0

    .line 683
    move-object/from16 p4, p0

    .line 684
    .line 685
    move-object/from16 p2, v0

    .line 686
    .line 687
    move/from16 p5, v2

    .line 688
    .line 689
    move-object/from16 p1, v3

    .line 690
    .line 691
    move-object/from16 p3, v4

    .line 692
    .line 693
    move/from16 p6, v10

    .line 694
    .line 695
    invoke-direct/range {p1 .. p6}, Lvx;-><init>(Ljava/util/List;Lq60;Luy;ZI)V

    .line 696
    .line 697
    .line 698
    move-object/from16 v2, p1

    .line 699
    .line 700
    const/4 v3, 0x3

    .line 701
    invoke-static {v1, v7, v7, v2, v3}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 702
    .line 703
    .line 704
    :cond_1d
    return-object v0
.end method

.method public final e(Ltx;IILjava/util/List;Ls60;)Ljava/lang/Object;
    .locals 10

    .line 1
    instance-of v0, p5, Lxx;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p5

    .line 6
    check-cast v0, Lxx;

    .line 7
    .line 8
    iget v1, v0, Lxx;->c0:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lxx;->c0:I

    .line 18
    .line 19
    :goto_0
    move-object v6, v0

    .line 20
    goto :goto_1

    .line 21
    :cond_0
    new-instance v0, Lxx;

    .line 22
    .line 23
    invoke-direct {v0, p0, p5}, Lxx;-><init>(Luy;Ls60;)V

    .line 24
    .line 25
    .line 26
    goto :goto_0

    .line 27
    :goto_1
    iget-object p5, v6, Lxx;->a0:Ljava/lang/Object;

    .line 28
    .line 29
    iget v0, v6, Lxx;->c0:I

    .line 30
    .line 31
    const/4 v1, 0x4

    .line 32
    const/4 v2, 0x3

    .line 33
    const/4 v3, 0x2

    .line 34
    const/4 v4, 0x1

    .line 35
    const/4 v5, 0x0

    .line 36
    sget-object v9, Lq70;->W:Lq70;

    .line 37
    .line 38
    if-eqz v0, :cond_4

    .line 39
    .line 40
    if-eq v0, v4, :cond_2

    .line 41
    .line 42
    if-eq v0, v3, :cond_1

    .line 43
    .line 44
    if-eq v0, v2, :cond_1

    .line 45
    .line 46
    if-eq v0, v1, :cond_1

    .line 47
    .line 48
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 49
    .line 50
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 51
    .line 52
    .line 53
    return-object v5

    .line 54
    :cond_1
    invoke-static {p5}, Lpw3;->c(Ljava/lang/Object;)V

    .line 55
    .line 56
    .line 57
    return-object p5

    .line 58
    :cond_2
    iget p3, v6, Lxx;->Z:I

    .line 59
    .line 60
    iget p2, v6, Lxx;->Y:I

    .line 61
    .line 62
    iget-object p4, v6, Lxx;->X:Ljava/util/List;

    .line 63
    .line 64
    iget-object p1, v6, Lxx;->W:Ltx;

    .line 65
    .line 66
    invoke-static {p5}, Lpw3;->c(Ljava/lang/Object;)V

    .line 67
    .line 68
    .line 69
    :cond_3
    move-object v7, p4

    .line 70
    goto :goto_2

    .line 71
    :cond_4
    invoke-static {p5}, Lpw3;->c(Ljava/lang/Object;)V

    .line 72
    .line 73
    .line 74
    iget-object p5, p0, Luy;->l:Lxt2;

    .line 75
    .line 76
    invoke-virtual {p5}, Lxt2;->getValue()Ljava/lang/Object;

    .line 77
    .line 78
    .line 79
    move-result-object p5

    .line 80
    check-cast p5, Ljava/lang/Boolean;

    .line 81
    .line 82
    invoke-virtual {p5}, Ljava/lang/Boolean;->booleanValue()Z

    .line 83
    .line 84
    .line 85
    move-result p5

    .line 86
    if-eqz p5, :cond_7

    .line 87
    .line 88
    iput-object p1, v6, Lxx;->W:Ltx;

    .line 89
    .line 90
    iput-object p4, v6, Lxx;->X:Ljava/util/List;

    .line 91
    .line 92
    iput p2, v6, Lxx;->Y:I

    .line 93
    .line 94
    iput p3, v6, Lxx;->Z:I

    .line 95
    .line 96
    iput v4, v6, Lxx;->c0:I

    .line 97
    .line 98
    invoke-virtual {p0, p3, v6}, Luy;->k(ILs60;)Ljava/lang/Object;

    .line 99
    .line 100
    .line 101
    move-result-object p5

    .line 102
    if-ne p5, v9, :cond_3

    .line 103
    .line 104
    goto :goto_4

    .line 105
    :goto_2
    check-cast p5, Ljava/lang/Boolean;

    .line 106
    .line 107
    invoke-virtual {p5}, Ljava/lang/Boolean;->booleanValue()Z

    .line 108
    .line 109
    .line 110
    move-result v8

    .line 111
    if-eqz v8, :cond_5

    .line 112
    .line 113
    const-wide p4, 0x12a05f200L

    .line 114
    .line 115
    .line 116
    .line 117
    .line 118
    goto :goto_3

    .line 119
    :cond_5
    const-wide/32 p4, 0x3b9aca00

    .line 120
    .line 121
    .line 122
    :goto_3
    if-nez v8, :cond_6

    .line 123
    .line 124
    if-eqz p2, :cond_6

    .line 125
    .line 126
    iput-object v5, v6, Lxx;->W:Ltx;

    .line 127
    .line 128
    iput-object v5, v6, Lxx;->X:Ljava/util/List;

    .line 129
    .line 130
    iput p2, v6, Lxx;->Y:I

    .line 131
    .line 132
    iput p3, v6, Lxx;->Z:I

    .line 133
    .line 134
    iput v2, v6, Lxx;->c0:I

    .line 135
    .line 136
    invoke-virtual {p0, p1, p2, v7, v6}, Luy;->f(Ltx;ILjava/util/List;Ls60;)Ljava/lang/Object;

    .line 137
    .line 138
    .line 139
    move-result-object p0

    .line 140
    if-eq p0, v9, :cond_8

    .line 141
    .line 142
    return-object p0

    .line 143
    :cond_6
    iput-object v5, v6, Lxx;->W:Ltx;

    .line 144
    .line 145
    iput-object v5, v6, Lxx;->X:Ljava/util/List;

    .line 146
    .line 147
    iput p2, v6, Lxx;->Y:I

    .line 148
    .line 149
    iput p3, v6, Lxx;->Z:I

    .line 150
    .line 151
    iput v3, v6, Lxx;->c0:I

    .line 152
    .line 153
    move-object v1, p0

    .line 154
    move-object v5, p1

    .line 155
    move v2, p2

    .line 156
    move-wide v3, p4

    .line 157
    invoke-virtual/range {v1 .. v8}, Luy;->d(IJLtx;Ls60;Ljava/util/List;Z)Ljava/lang/Object;

    .line 158
    .line 159
    .line 160
    move-result-object p0

    .line 161
    if-eq p0, v9, :cond_8

    .line 162
    .line 163
    return-object p0

    .line 164
    :cond_7
    iput-object v5, v6, Lxx;->W:Ltx;

    .line 165
    .line 166
    iput-object v5, v6, Lxx;->X:Ljava/util/List;

    .line 167
    .line 168
    iput p2, v6, Lxx;->Y:I

    .line 169
    .line 170
    iput p3, v6, Lxx;->Z:I

    .line 171
    .line 172
    iput v1, v6, Lxx;->c0:I

    .line 173
    .line 174
    invoke-virtual {p0, p1, p2, p4, v6}, Luy;->f(Ltx;ILjava/util/List;Ls60;)Ljava/lang/Object;

    .line 175
    .line 176
    .line 177
    move-result-object p0

    .line 178
    if-ne p0, v9, :cond_9

    .line 179
    .line 180
    :cond_8
    :goto_4
    return-object v9

    .line 181
    :cond_9
    return-object p0
.end method

.method public final f(Ltx;ILjava/util/List;Ls60;)Ljava/lang/Object;
    .locals 7

    .line 1
    instance-of v0, p4, Lzx;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p4

    .line 6
    check-cast v0, Lzx;

    .line 7
    .line 8
    iget v1, v0, Lzx;->c0:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lzx;->c0:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lzx;

    .line 21
    .line 22
    invoke-direct {v0, p0, p4}, Lzx;-><init>(Luy;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p4, v0, Lzx;->a0:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lzx;->c0:I

    .line 28
    .line 29
    const/4 v2, 0x1

    .line 30
    const/4 v3, 0x0

    .line 31
    const-string v4, "CXCP"

    .line 32
    .line 33
    if-eqz v1, :cond_2

    .line 34
    .line 35
    if-ne v1, v2, :cond_1

    .line 36
    .line 37
    iget-boolean p1, v0, Lzx;->Z:Z

    .line 38
    .line 39
    iget-object p2, v0, Lzx;->Y:Ltx;

    .line 40
    .line 41
    iget-object p3, v0, Lzx;->X:Ljava/util/List;

    .line 42
    .line 43
    iget-object v0, v0, Lzx;->W:Luy;

    .line 44
    .line 45
    invoke-static {p4}, Lpw3;->c(Ljava/lang/Object;)V

    .line 46
    .line 47
    .line 48
    move-object v6, p2

    .line 49
    move p2, p1

    .line 50
    move-object p1, v6

    .line 51
    goto :goto_2

    .line 52
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 53
    .line 54
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 55
    .line 56
    .line 57
    return-object v3

    .line 58
    :cond_2
    invoke-static {p4}, Lpw3;->c(Ljava/lang/Object;)V

    .line 59
    .line 60
    .line 61
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 62
    .line 63
    .line 64
    move-result p4

    .line 65
    if-eqz p4, :cond_3

    .line 66
    .line 67
    const-string p4, "CapturePipeline#defaultNoFlashCapture"

    .line 68
    .line 69
    invoke-static {v4, p4}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 70
    .line 71
    .line 72
    :cond_3
    const/4 p4, 0x0

    .line 73
    if-nez p2, :cond_4

    .line 74
    .line 75
    move p2, v2

    .line 76
    goto :goto_1

    .line 77
    :cond_4
    move p2, p4

    .line 78
    :goto_1
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 79
    .line 80
    .line 81
    move-result v1

    .line 82
    if-eqz v1, :cond_5

    .line 83
    .line 84
    new-instance v1, Ljava/lang/StringBuilder;

    .line 85
    .line 86
    const-string v5, "CapturePipeline#List<PipelineTask>.invoke: tasks = "

    .line 87
    .line 88
    invoke-direct {v1, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 89
    .line 90
    .line 91
    invoke-virtual {v1, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 92
    .line 93
    .line 94
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 95
    .line 96
    .line 97
    move-result-object v1

    .line 98
    invoke-static {v4, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 99
    .line 100
    .line 101
    :cond_5
    sget-object v1, Lux;->W:Lux;

    .line 102
    .line 103
    invoke-interface {p3, v1}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 104
    .line 105
    .line 106
    move-result v1

    .line 107
    if-eqz v1, :cond_b

    .line 108
    .line 109
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 110
    .line 111
    .line 112
    move-result v1

    .line 113
    if-eqz v1, :cond_6

    .line 114
    .line 115
    const-string v1, "CapturePipeline#List<PipelineTask>.invoke: starting PRE_CAPTURE"

    .line 116
    .line 117
    invoke-static {v4, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 118
    .line 119
    .line 120
    :cond_6
    if-eqz p2, :cond_9

    .line 121
    .line 122
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 123
    .line 124
    .line 125
    move-result v1

    .line 126
    if-eqz v1, :cond_7

    .line 127
    .line 128
    const-string v1, "CapturePipeline#defaultNoFlashCapture: Locking 3A"

    .line 129
    .line 130
    invoke-static {v4, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 131
    .line 132
    .line 133
    :cond_7
    iput-object p0, v0, Lzx;->W:Luy;

    .line 134
    .line 135
    iput-object p3, v0, Lzx;->X:Ljava/util/List;

    .line 136
    .line 137
    iput-object p1, v0, Lzx;->Y:Ltx;

    .line 138
    .line 139
    iput-boolean p2, v0, Lzx;->Z:Z

    .line 140
    .line 141
    iput v2, v0, Lzx;->c0:I

    .line 142
    .line 143
    const-wide/32 v1, 0x3b9aca00

    .line 144
    .line 145
    .line 146
    invoke-virtual {p0, v1, v2, p4, v0}, Luy;->l(JZLs60;)Ljava/lang/Object;

    .line 147
    .line 148
    .line 149
    move-result-object p4

    .line 150
    sget-object v0, Lq70;->W:Lq70;

    .line 151
    .line 152
    if-ne p4, v0, :cond_8

    .line 153
    .line 154
    return-object v0

    .line 155
    :cond_8
    move-object v0, p0

    .line 156
    :goto_2
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 157
    .line 158
    .line 159
    move-result p4

    .line 160
    if-eqz p4, :cond_a

    .line 161
    .line 162
    const-string p4, "CapturePipeline#defaultNoFlashCapture: Locking 3A done"

    .line 163
    .line 164
    invoke-static {v4, p4}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 165
    .line 166
    .line 167
    goto :goto_3

    .line 168
    :cond_9
    move-object v0, p0

    .line 169
    :cond_a
    :goto_3
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 170
    .line 171
    .line 172
    move-result p4

    .line 173
    if-eqz p4, :cond_c

    .line 174
    .line 175
    const-string p4, "CapturePipeline#List<PipelineTask>.invoke: PRE_CAPTURE completed"

    .line 176
    .line 177
    invoke-static {v4, p4}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 178
    .line 179
    .line 180
    goto :goto_4

    .line 181
    :cond_b
    move-object v0, p0

    .line 182
    :cond_c
    :goto_4
    sget-object p4, Lux;->X:Lux;

    .line 183
    .line 184
    invoke-interface {p3, p4}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 185
    .line 186
    .line 187
    move-result p4

    .line 188
    if-eqz p4, :cond_f

    .line 189
    .line 190
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 191
    .line 192
    .line 193
    move-result p4

    .line 194
    if-eqz p4, :cond_d

    .line 195
    .line 196
    const-string p4, "CapturePipeline#List<PipelineTask>.invoke: starting MAIN_CAPTURE"

    .line 197
    .line 198
    invoke-static {v4, p4}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 199
    .line 200
    .line 201
    :cond_d
    if-eqz p1, :cond_e

    .line 202
    .line 203
    invoke-virtual {v0, p1}, Luy;->n(Ltx;)Ljava/util/ArrayList;

    .line 204
    .line 205
    .line 206
    move-result-object p1

    .line 207
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 208
    .line 209
    .line 210
    move-result p4

    .line 211
    if-eqz p4, :cond_10

    .line 212
    .line 213
    const-string p4, "CapturePipeline#List<PipelineTask>.invoke: MAIN_CAPTURE completed"

    .line 214
    .line 215
    invoke-static {v4, p4}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 216
    .line 217
    .line 218
    goto :goto_5

    .line 219
    :cond_e
    const-string p0, "Required value was null."

    .line 220
    .line 221
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 222
    .line 223
    .line 224
    return-object v3

    .line 225
    :cond_f
    invoke-static {v3}, Lhy3;->a(Ljava/lang/Object;)Lp30;

    .line 226
    .line 227
    .line 228
    move-result-object p1

    .line 229
    invoke-static {p1}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 230
    .line 231
    .line 232
    move-result-object p1

    .line 233
    :cond_10
    :goto_5
    sget-object p4, Lux;->Y:Lux;

    .line 234
    .line 235
    invoke-interface {p3, p4}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 236
    .line 237
    .line 238
    move-result p3

    .line 239
    if-eqz p3, :cond_11

    .line 240
    .line 241
    iget-object p3, v0, Luy;->e:Ly33;

    .line 242
    .line 243
    iget-object p3, p3, Ly33;->e:Ln60;

    .line 244
    .line 245
    new-instance p4, Lyx;

    .line 246
    .line 247
    invoke-direct {p4, p1, v3, p2, p0}, Lyx;-><init>(Ljava/util/List;Lq60;ZLuy;)V

    .line 248
    .line 249
    .line 250
    const/4 p0, 0x3

    .line 251
    invoke-static {p3, v3, v3, p4, p0}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 252
    .line 253
    .line 254
    :cond_11
    return-object p1
.end method

.method public final g(Ls60;)Ljava/lang/Object;
    .locals 7

    .line 1
    instance-of v0, p1, Lfy;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p1

    .line 6
    check-cast v0, Lfy;

    .line 7
    .line 8
    iget v1, v0, Lfy;->Z:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lfy;->Z:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lfy;

    .line 21
    .line 22
    invoke-direct {v0, p0, p1}, Lfy;-><init>(Luy;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p1, v0, Lfy;->X:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lfy;->Z:I

    .line 28
    .line 29
    const/4 v2, 0x0

    .line 30
    const/4 v3, 0x1

    .line 31
    const-string v4, "CXCP"

    .line 32
    .line 33
    if-eqz v1, :cond_2

    .line 34
    .line 35
    if-ne v1, v3, :cond_1

    .line 36
    .line 37
    iget-object v0, v0, Lfy;->W:Luy;

    .line 38
    .line 39
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 40
    .line 41
    .line 42
    goto :goto_1

    .line 43
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 44
    .line 45
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    return-object v2

    .line 49
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 50
    .line 51
    .line 52
    iget-object p1, p0, Luy;->o:Ln5;

    .line 53
    .line 54
    if-nez p1, :cond_6

    .line 55
    .line 56
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 57
    .line 58
    .line 59
    move-result p1

    .line 60
    if-eqz p1, :cond_3

    .line 61
    .line 62
    const-string p1, "getFrameMetadata: waiting for result"

    .line 63
    .line 64
    invoke-static {v4, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 65
    .line 66
    .line 67
    :cond_3
    iput-object p0, v0, Lfy;->W:Luy;

    .line 68
    .line 69
    iput v3, v0, Lfy;->Z:I

    .line 70
    .line 71
    new-instance p1, Lp2;

    .line 72
    .line 73
    const/16 v1, 0x8

    .line 74
    .line 75
    invoke-direct {p1, v1}, Lp2;-><init>(B)V

    .line 76
    .line 77
    .line 78
    const-wide/32 v5, 0x3b9aca00

    .line 79
    .line 80
    .line 81
    invoke-virtual {p0, v5, v6, p1, v0}, Luy;->r(JLkotlin/jvm/functions/Function1;Ls60;)Ljava/lang/Object;

    .line 82
    .line 83
    .line 84
    move-result-object p1

    .line 85
    sget-object v0, Lq70;->W:Lq70;

    .line 86
    .line 87
    if-ne p1, v0, :cond_4

    .line 88
    .line 89
    return-object v0

    .line 90
    :cond_4
    move-object v0, p0

    .line 91
    :goto_1
    check-cast p1, Lsx0;

    .line 92
    .line 93
    if-eqz p1, :cond_5

    .line 94
    .line 95
    invoke-interface {p1}, Lsx0;->E()Ln5;

    .line 96
    .line 97
    .line 98
    move-result-object v2

    .line 99
    :cond_5
    iput-object v2, v0, Luy;->o:Ln5;

    .line 100
    .line 101
    :cond_6
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 102
    .line 103
    .line 104
    move-result p1

    .line 105
    if-eqz p1, :cond_7

    .line 106
    .line 107
    iget-object p1, p0, Luy;->o:Ln5;

    .line 108
    .line 109
    new-instance v0, Ljava/lang/StringBuilder;

    .line 110
    .line 111
    const-string v1, "getFrameMetadata: frameMetadata = "

    .line 112
    .line 113
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 114
    .line 115
    .line 116
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 117
    .line 118
    .line 119
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 120
    .line 121
    .line 122
    move-result-object p1

    .line 123
    invoke-static {v4, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 124
    .line 125
    .line 126
    :cond_7
    iget-object p0, p0, Luy;->o:Ln5;

    .line 127
    .line 128
    return-object p0
.end method

.method public final h(Ljava/util/List;IIILtx;Ls60;)Ljava/lang/Object;
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move/from16 v2, p2

    .line 6
    .line 7
    move/from16 v3, p3

    .line 8
    .line 9
    move/from16 v4, p4

    .line 10
    .line 11
    move-object/from16 v5, p5

    .line 12
    .line 13
    move-object/from16 v6, p6

    .line 14
    .line 15
    instance-of v7, v6, Lgy;

    .line 16
    .line 17
    if-eqz v7, :cond_0

    .line 18
    .line 19
    move-object v7, v6

    .line 20
    check-cast v7, Lgy;

    .line 21
    .line 22
    iget v8, v7, Lgy;->d0:I

    .line 23
    .line 24
    const/high16 v9, -0x80000000

    .line 25
    .line 26
    and-int v10, v8, v9

    .line 27
    .line 28
    if-eqz v10, :cond_0

    .line 29
    .line 30
    sub-int/2addr v8, v9

    .line 31
    iput v8, v7, Lgy;->d0:I

    .line 32
    .line 33
    goto :goto_0

    .line 34
    :cond_0
    new-instance v7, Lgy;

    .line 35
    .line 36
    invoke-direct {v7, v0, v6}, Lgy;-><init>(Luy;Ls60;)V

    .line 37
    .line 38
    .line 39
    :goto_0
    iget-object v6, v7, Lgy;->b0:Ljava/lang/Object;

    .line 40
    .line 41
    iget v8, v7, Lgy;->d0:I

    .line 42
    .line 43
    const/4 v9, 0x4

    .line 44
    const/4 v10, 0x2

    .line 45
    const/4 v11, 0x1

    .line 46
    const/4 v12, 0x3

    .line 47
    const/4 v13, 0x0

    .line 48
    sget-object v14, Lq70;->W:Lq70;

    .line 49
    .line 50
    if-eqz v8, :cond_3

    .line 51
    .line 52
    if-eq v8, v11, :cond_2

    .line 53
    .line 54
    if-eq v8, v10, :cond_1

    .line 55
    .line 56
    if-eq v8, v12, :cond_2

    .line 57
    .line 58
    if-eq v8, v9, :cond_2

    .line 59
    .line 60
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 61
    .line 62
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 63
    .line 64
    .line 65
    return-object v13

    .line 66
    :cond_1
    iget v1, v7, Lgy;->a0:I

    .line 67
    .line 68
    iget v2, v7, Lgy;->Z:I

    .line 69
    .line 70
    iget v3, v7, Lgy;->Y:I

    .line 71
    .line 72
    iget-object v4, v7, Lgy;->X:Ltx;

    .line 73
    .line 74
    iget-object v5, v7, Lgy;->W:Ljava/util/List;

    .line 75
    .line 76
    invoke-static {v6}, Lpw3;->c(Ljava/lang/Object;)V

    .line 77
    .line 78
    .line 79
    move-object/from16 v16, v4

    .line 80
    .line 81
    move v4, v1

    .line 82
    move-object v1, v5

    .line 83
    move-object/from16 v5, v16

    .line 84
    .line 85
    move/from16 v16, v3

    .line 86
    .line 87
    move v3, v2

    .line 88
    move/from16 v2, v16

    .line 89
    .line 90
    goto/16 :goto_2

    .line 91
    .line 92
    :cond_2
    invoke-static {v6}, Lpw3;->c(Ljava/lang/Object;)V

    .line 93
    .line 94
    .line 95
    return-object v6

    .line 96
    :cond_3
    invoke-static {v6}, Lpw3;->c(Ljava/lang/Object;)V

    .line 97
    .line 98
    .line 99
    const-string v6, "CXCP"

    .line 100
    .line 101
    invoke-static {v6}, Lzi3;->f(Ljava/lang/String;)Z

    .line 102
    .line 103
    .line 104
    move-result v8

    .line 105
    if-eqz v8, :cond_4

    .line 106
    .line 107
    new-instance v8, Ljava/lang/StringBuilder;

    .line 108
    .line 109
    const-string v15, "CapturePipeline#invokeCaptureTasks: tasks = "

    .line 110
    .line 111
    invoke-direct {v8, v15}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 112
    .line 113
    .line 114
    invoke-virtual {v8, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 115
    .line 116
    .line 117
    const-string v15, ", captureMode = "

    .line 118
    .line 119
    invoke-virtual {v8, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 120
    .line 121
    .line 122
    invoke-virtual {v8, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 123
    .line 124
    .line 125
    const-string v15, ", flashMode = "

    .line 126
    .line 127
    invoke-virtual {v8, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 128
    .line 129
    .line 130
    invoke-virtual {v8, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 131
    .line 132
    .line 133
    const-string v15, ", flashType = "

    .line 134
    .line 135
    invoke-virtual {v8, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 136
    .line 137
    .line 138
    invoke-virtual {v8, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 139
    .line 140
    .line 141
    invoke-virtual {v8}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 142
    .line 143
    .line 144
    move-result-object v8

    .line 145
    invoke-static {v6, v8}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 146
    .line 147
    .line 148
    :cond_4
    iput-object v13, v0, Luy;->o:Ln5;

    .line 149
    .line 150
    sget-object v6, Lux;->X:Lux;

    .line 151
    .line 152
    invoke-interface {v1, v6}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 153
    .line 154
    .line 155
    move-result v6

    .line 156
    if-eqz v6, :cond_5

    .line 157
    .line 158
    if-nez v5, :cond_5

    .line 159
    .line 160
    const-string v0, "Must not be null for PipelineType.MAIN_CAPTURE"

    .line 161
    .line 162
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 163
    .line 164
    .line 165
    return-object v13

    .line 166
    :cond_5
    if-ne v3, v12, :cond_6

    .line 167
    .line 168
    iput-object v13, v7, Lgy;->W:Ljava/util/List;

    .line 169
    .line 170
    iput-object v13, v7, Lgy;->X:Ltx;

    .line 171
    .line 172
    iput v2, v7, Lgy;->Y:I

    .line 173
    .line 174
    iput v3, v7, Lgy;->Z:I

    .line 175
    .line 176
    iput v4, v7, Lgy;->a0:I

    .line 177
    .line 178
    iput v11, v7, Lgy;->d0:I

    .line 179
    .line 180
    invoke-virtual {v0, v5, v2, v1, v7}, Luy;->m(Ltx;ILjava/util/List;Ls60;)Ljava/lang/Object;

    .line 181
    .line 182
    .line 183
    move-result-object v0

    .line 184
    if-eq v0, v14, :cond_9

    .line 185
    .line 186
    return-object v0

    .line 187
    :cond_6
    iput-object v1, v7, Lgy;->W:Ljava/util/List;

    .line 188
    .line 189
    iput-object v5, v7, Lgy;->X:Ltx;

    .line 190
    .line 191
    iput v2, v7, Lgy;->Y:I

    .line 192
    .line 193
    iput v3, v7, Lgy;->Z:I

    .line 194
    .line 195
    iput v4, v7, Lgy;->a0:I

    .line 196
    .line 197
    iput v10, v7, Lgy;->d0:I

    .line 198
    .line 199
    iget v6, v0, Luy;->n:I

    .line 200
    .line 201
    if-eq v6, v12, :cond_7

    .line 202
    .line 203
    if-eq v4, v11, :cond_7

    .line 204
    .line 205
    new-instance v6, Lpo;

    .line 206
    .line 207
    invoke-direct {v6, v0, v13, v11}, Lpo;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 208
    .line 209
    .line 210
    iget-object v8, v0, Luy;->g:Lb43;

    .line 211
    .line 212
    invoke-interface {v8, v6, v7}, Lb43;->c(Lpo;Lq60;)Ljava/lang/Object;

    .line 213
    .line 214
    .line 215
    move-result-object v6

    .line 216
    goto :goto_1

    .line 217
    :cond_7
    sget-object v6, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 218
    .line 219
    :goto_1
    if-eq v6, v14, :cond_9

    .line 220
    .line 221
    :goto_2
    check-cast v6, Ljava/lang/Boolean;

    .line 222
    .line 223
    invoke-virtual {v6}, Ljava/lang/Boolean;->booleanValue()Z

    .line 224
    .line 225
    .line 226
    move-result v6

    .line 227
    if-eqz v6, :cond_8

    .line 228
    .line 229
    iput-object v13, v7, Lgy;->W:Ljava/util/List;

    .line 230
    .line 231
    iput-object v13, v7, Lgy;->X:Ltx;

    .line 232
    .line 233
    iput v2, v7, Lgy;->Y:I

    .line 234
    .line 235
    iput v3, v7, Lgy;->Z:I

    .line 236
    .line 237
    iput v4, v7, Lgy;->a0:I

    .line 238
    .line 239
    iput v12, v7, Lgy;->d0:I

    .line 240
    .line 241
    move-object/from16 p1, v0

    .line 242
    .line 243
    move-object/from16 p5, v1

    .line 244
    .line 245
    move/from16 p3, v2

    .line 246
    .line 247
    move/from16 p4, v3

    .line 248
    .line 249
    move-object/from16 p2, v5

    .line 250
    .line 251
    move-object/from16 p6, v7

    .line 252
    .line 253
    invoke-virtual/range {p1 .. p6}, Luy;->p(Ltx;IILjava/util/List;Ls60;)Ljava/lang/Object;

    .line 254
    .line 255
    .line 256
    move-result-object v0

    .line 257
    if-eq v0, v14, :cond_9

    .line 258
    .line 259
    return-object v0

    .line 260
    :cond_8
    iput-object v13, v7, Lgy;->W:Ljava/util/List;

    .line 261
    .line 262
    iput-object v13, v7, Lgy;->X:Ltx;

    .line 263
    .line 264
    iput v2, v7, Lgy;->Y:I

    .line 265
    .line 266
    iput v3, v7, Lgy;->Z:I

    .line 267
    .line 268
    iput v4, v7, Lgy;->a0:I

    .line 269
    .line 270
    iput v9, v7, Lgy;->d0:I

    .line 271
    .line 272
    move-object/from16 p1, p0

    .line 273
    .line 274
    move-object/from16 p5, v1

    .line 275
    .line 276
    move/from16 p3, v2

    .line 277
    .line 278
    move/from16 p4, v3

    .line 279
    .line 280
    move-object/from16 p2, v5

    .line 281
    .line 282
    move-object/from16 p6, v7

    .line 283
    .line 284
    invoke-virtual/range {p1 .. p6}, Luy;->e(Ltx;IILjava/util/List;Ls60;)Ljava/lang/Object;

    .line 285
    .line 286
    .line 287
    move-result-object v0

    .line 288
    if-ne v0, v14, :cond_a

    .line 289
    .line 290
    :cond_9
    return-object v14

    .line 291
    :cond_a
    return-object v0
.end method

.method public final i(ILs60;)Ljava/lang/Object;
    .locals 9

    .line 1
    instance-of v0, p2, Lhy;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Lhy;

    .line 7
    .line 8
    iget v1, v0, Lhy;->a0:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lhy;->a0:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lhy;

    .line 21
    .line 22
    invoke-direct {v0, p0, p2}, Lhy;-><init>(Luy;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p2, v0, Lhy;->Y:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lhy;->a0:I

    .line 28
    .line 29
    const/4 v2, 0x3

    .line 30
    const/4 v3, 0x2

    .line 31
    const/4 v4, 0x1

    .line 32
    const-string v5, "CXCP"

    .line 33
    .line 34
    const/4 v6, 0x0

    .line 35
    sget-object v7, Lq70;->W:Lq70;

    .line 36
    .line 37
    if-eqz v1, :cond_4

    .line 38
    .line 39
    if-eq v1, v4, :cond_3

    .line 40
    .line 41
    if-eq v1, v3, :cond_2

    .line 42
    .line 43
    if-ne v1, v2, :cond_1

    .line 44
    .line 45
    iget-object p0, v0, Lhy;->X:Ljava/lang/AutoCloseable;

    .line 46
    .line 47
    :try_start_0
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 48
    .line 49
    .line 50
    goto :goto_3

    .line 51
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 52
    .line 53
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    return-object v6

    .line 57
    :cond_2
    iget p0, v0, Lhy;->W:I

    .line 58
    .line 59
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 60
    .line 61
    .line 62
    goto :goto_2

    .line 63
    :cond_3
    iget p1, v0, Lhy;->W:I

    .line 64
    .line 65
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 66
    .line 67
    .line 68
    goto :goto_1

    .line 69
    :cond_4
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 70
    .line 71
    .line 72
    iput p1, v0, Lhy;->W:I

    .line 73
    .line 74
    iput v4, v0, Lhy;->a0:I

    .line 75
    .line 76
    iget-object p2, p0, Luy;->b:Lzs0;

    .line 77
    .line 78
    invoke-virtual {p2, v0}, Lzs0;->f(Ls60;)Ljava/lang/Object;

    .line 79
    .line 80
    .line 81
    move-result-object p2

    .line 82
    if-eq p2, v7, :cond_8

    .line 83
    .line 84
    :goto_1
    invoke-static {v5}, Lzi3;->f(Ljava/lang/String;)Z

    .line 85
    .line 86
    .line 87
    move-result p2

    .line 88
    if-eqz p2, :cond_5

    .line 89
    .line 90
    const-string p2, "screenFlashPostCapture: Acquiring session for unlocking 3A"

    .line 91
    .line 92
    invoke-static {v5, p2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 93
    .line 94
    .line 95
    :cond_5
    iget-object p0, p0, Luy;->j:Lo23;

    .line 96
    .line 97
    invoke-virtual {p0}, Lo23;->a()Lrs;

    .line 98
    .line 99
    .line 100
    move-result-object p0

    .line 101
    iput p1, v0, Lhy;->W:I

    .line 102
    .line 103
    iput v3, v0, Lhy;->a0:I

    .line 104
    .line 105
    invoke-virtual {p0, v0}, Lrs;->e(Lq60;)Ljava/lang/Object;

    .line 106
    .line 107
    .line 108
    move-result-object p2

    .line 109
    if-eq p2, v7, :cond_8

    .line 110
    .line 111
    move p0, p1

    .line 112
    :goto_2
    move-object p1, p2

    .line 113
    check-cast p1, Ljava/lang/AutoCloseable;

    .line 114
    .line 115
    :try_start_1
    move-object p2, p1

    .line 116
    check-cast p2, Lus;

    .line 117
    .line 118
    invoke-static {v5}, Lzi3;->f(Ljava/lang/String;)Z

    .line 119
    .line 120
    .line 121
    move-result v1

    .line 122
    if-eqz v1, :cond_6

    .line 123
    .line 124
    const-string v1, "screenFlashPostCapture: Unlocking 3A"

    .line 125
    .line 126
    invoke-static {v5, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 127
    .line 128
    .line 129
    :cond_6
    if-eqz p0, :cond_7

    .line 130
    .line 131
    const/4 v4, 0x0

    .line 132
    :cond_7
    iput-object p1, v0, Lhy;->X:Ljava/lang/AutoCloseable;

    .line 133
    .line 134
    iput p0, v0, Lhy;->W:I

    .line 135
    .line 136
    iput v2, v0, Lhy;->a0:I

    .line 137
    .line 138
    invoke-virtual {p2, v4}, Lus;->v(Z)Lp30;

    .line 139
    .line 140
    .line 141
    move-result-object p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 142
    if-ne p0, v7, :cond_9

    .line 143
    .line 144
    :cond_8
    return-object v7

    .line 145
    :cond_9
    move-object p0, p1

    .line 146
    :goto_3
    :try_start_2
    invoke-static {v5}, Lzi3;->f(Ljava/lang/String;)Z

    .line 147
    .line 148
    .line 149
    move-result p1

    .line 150
    if-eqz p1, :cond_a

    .line 151
    .line 152
    const-string p1, "screenFlashPostCapture: Unlocking 3A done"

    .line 153
    .line 154
    invoke-static {v5, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 155
    .line 156
    .line 157
    :cond_a
    invoke-static {p0, v6}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 158
    .line 159
    .line 160
    sget-object p0, Ln13;->a:Ln13;

    .line 161
    .line 162
    return-object p0

    .line 163
    :catchall_0
    move-exception p1

    .line 164
    goto :goto_4

    .line 165
    :catchall_1
    move-exception p0

    .line 166
    move-object v8, p1

    .line 167
    move-object p1, p0

    .line 168
    move-object p0, v8

    .line 169
    :goto_4
    :try_start_3
    throw p1
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 170
    :catchall_2
    move-exception p2

    .line 171
    invoke-static {p0, p1}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 172
    .line 173
    .line 174
    throw p2
.end method

.method public final j(ILs60;)Ljava/lang/Object;
    .locals 11

    .line 1
    const-string v0, "screenFlashPreCapture: Locking 3A for capture done, result3A = "

    .line 2
    .line 3
    instance-of v1, p2, Liy;

    .line 4
    .line 5
    if-eqz v1, :cond_0

    .line 6
    .line 7
    move-object v1, p2

    .line 8
    check-cast v1, Liy;

    .line 9
    .line 10
    iget v2, v1, Liy;->a0:I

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
    iput v2, v1, Liy;->a0:I

    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    new-instance v1, Liy;

    .line 23
    .line 24
    invoke-direct {v1, p0, p2}, Liy;-><init>(Luy;Ls60;)V

    .line 25
    .line 26
    .line 27
    :goto_0
    iget-object p2, v1, Liy;->Y:Ljava/lang/Object;

    .line 28
    .line 29
    iget v2, v1, Liy;->a0:I

    .line 30
    .line 31
    const/4 v3, 0x4

    .line 32
    const/4 v4, 0x3

    .line 33
    const/4 v5, 0x2

    .line 34
    const/4 v6, 0x1

    .line 35
    const-string v7, "CXCP"

    .line 36
    .line 37
    const/4 v8, 0x0

    .line 38
    sget-object v9, Lq70;->W:Lq70;

    .line 39
    .line 40
    if-eqz v2, :cond_5

    .line 41
    .line 42
    if-eq v2, v6, :cond_4

    .line 43
    .line 44
    if-eq v2, v5, :cond_3

    .line 45
    .line 46
    if-eq v2, v4, :cond_2

    .line 47
    .line 48
    if-ne v2, v3, :cond_1

    .line 49
    .line 50
    iget-object p0, v1, Liy;->X:Ljava/lang/AutoCloseable;

    .line 51
    .line 52
    :try_start_0
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 53
    .line 54
    .line 55
    goto/16 :goto_5

    .line 56
    .line 57
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 58
    .line 59
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 60
    .line 61
    .line 62
    return-object v8

    .line 63
    :cond_2
    iget p0, v1, Liy;->W:I

    .line 64
    .line 65
    iget-object p1, v1, Liy;->X:Ljava/lang/AutoCloseable;

    .line 66
    .line 67
    :try_start_1
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 68
    .line 69
    .line 70
    goto :goto_4

    .line 71
    :cond_3
    iget p0, v1, Liy;->W:I

    .line 72
    .line 73
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 74
    .line 75
    .line 76
    goto :goto_2

    .line 77
    :cond_4
    iget p1, v1, Liy;->W:I

    .line 78
    .line 79
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 80
    .line 81
    .line 82
    goto :goto_1

    .line 83
    :cond_5
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 84
    .line 85
    .line 86
    iput p1, v1, Liy;->W:I

    .line 87
    .line 88
    iput v6, v1, Liy;->a0:I

    .line 89
    .line 90
    iget-object p2, p0, Luy;->b:Lzs0;

    .line 91
    .line 92
    invoke-virtual {p2, v1}, Lzs0;->e(Ls60;)Ljava/lang/Object;

    .line 93
    .line 94
    .line 95
    move-result-object p2

    .line 96
    if-eq p2, v9, :cond_8

    .line 97
    .line 98
    :goto_1
    iget-object p0, p0, Luy;->j:Lo23;

    .line 99
    .line 100
    invoke-virtual {p0}, Lo23;->a()Lrs;

    .line 101
    .line 102
    .line 103
    move-result-object p0

    .line 104
    iput p1, v1, Liy;->W:I

    .line 105
    .line 106
    iput v5, v1, Liy;->a0:I

    .line 107
    .line 108
    invoke-virtual {p0, v1}, Lrs;->e(Lq60;)Ljava/lang/Object;

    .line 109
    .line 110
    .line 111
    move-result-object p2

    .line 112
    if-eq p2, v9, :cond_8

    .line 113
    .line 114
    move p0, p1

    .line 115
    :goto_2
    move-object p1, p2

    .line 116
    check-cast p1, Ljava/lang/AutoCloseable;

    .line 117
    .line 118
    :try_start_2
    move-object p2, p1

    .line 119
    check-cast p2, Lus;

    .line 120
    .line 121
    invoke-static {v7}, Lzi3;->f(Ljava/lang/String;)Z

    .line 122
    .line 123
    .line 124
    move-result v2

    .line 125
    if-eqz v2, :cond_6

    .line 126
    .line 127
    const-string v2, "screenFlashPreCapture: Locking 3A for capture"

    .line 128
    .line 129
    invoke-static {v7, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 130
    .line 131
    .line 132
    :cond_6
    if-nez p0, :cond_7

    .line 133
    .line 134
    move v2, v6

    .line 135
    goto :goto_3

    .line 136
    :cond_7
    const/4 v2, 0x0

    .line 137
    :goto_3
    iput-object p1, v1, Liy;->X:Ljava/lang/AutoCloseable;

    .line 138
    .line 139
    iput p0, v1, Liy;->W:I

    .line 140
    .line 141
    iput v4, v1, Liy;->a0:I

    .line 142
    .line 143
    const-wide/32 v4, 0x77359400

    .line 144
    .line 145
    .line 146
    invoke-static {p2, v2, v6, v4, v5}, Lus;->h(Lus;ZZJ)Lp30;

    .line 147
    .line 148
    .line 149
    move-result-object p2
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 150
    if-eq p2, v9, :cond_8

    .line 151
    .line 152
    :goto_4
    move-object v10, p1

    .line 153
    move p1, p0

    .line 154
    move-object p0, v10

    .line 155
    :try_start_3
    check-cast p2, Lad0;

    .line 156
    .line 157
    iput-object p0, v1, Liy;->X:Ljava/lang/AutoCloseable;

    .line 158
    .line 159
    iput p1, v1, Liy;->W:I

    .line 160
    .line 161
    iput v3, v1, Liy;->a0:I

    .line 162
    .line 163
    invoke-interface {p2, v1}, Lad0;->K(Lq60;)Ljava/lang/Object;

    .line 164
    .line 165
    .line 166
    move-result-object p2

    .line 167
    if-ne p2, v9, :cond_9

    .line 168
    .line 169
    :cond_8
    return-object v9

    .line 170
    :cond_9
    :goto_5
    check-cast p2, Laf2;

    .line 171
    .line 172
    invoke-static {v7}, Lzi3;->f(Ljava/lang/String;)Z

    .line 173
    .line 174
    .line 175
    move-result p1

    .line 176
    if-eqz p1, :cond_a

    .line 177
    .line 178
    new-instance p1, Ljava/lang/StringBuilder;

    .line 179
    .line 180
    invoke-direct {p1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 181
    .line 182
    .line 183
    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 184
    .line 185
    .line 186
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 187
    .line 188
    .line 189
    move-result-object p1

    .line 190
    invoke-static {v7, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 191
    .line 192
    .line 193
    :cond_a
    invoke-static {p0, v8}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 194
    .line 195
    .line 196
    sget-object p0, Ln13;->a:Ln13;

    .line 197
    .line 198
    return-object p0

    .line 199
    :catchall_0
    move-exception p1

    .line 200
    goto :goto_6

    .line 201
    :catchall_1
    move-exception p0

    .line 202
    move-object v10, p1

    .line 203
    move-object p1, p0

    .line 204
    move-object p0, v10

    .line 205
    :goto_6
    :try_start_4
    throw p1
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 206
    :catchall_2
    move-exception p2

    .line 207
    invoke-static {p0, p1}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 208
    .line 209
    .line 210
    throw p2
.end method

.method public final k(ILs60;)Ljava/lang/Object;
    .locals 4

    .line 1
    instance-of v0, p2, Ljy;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Ljy;

    .line 7
    .line 8
    iget v1, v0, Ljy;->Y:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Ljy;->Y:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Ljy;

    .line 21
    .line 22
    invoke-direct {v0, p0, p2}, Ljy;-><init>(Luy;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p2, v0, Ljy;->W:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Ljy;->Y:I

    .line 28
    .line 29
    const/4 v2, 0x0

    .line 30
    const/4 v3, 0x1

    .line 31
    if-eqz v1, :cond_2

    .line 32
    .line 33
    if-ne v1, v3, :cond_1

    .line 34
    .line 35
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 36
    .line 37
    .line 38
    goto :goto_1

    .line 39
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 40
    .line 41
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 42
    .line 43
    .line 44
    const/4 p0, 0x0

    .line 45
    return-object p0

    .line 46
    :cond_2
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 47
    .line 48
    .line 49
    if-eqz p1, :cond_3

    .line 50
    .line 51
    if-eq p1, v3, :cond_5

    .line 52
    .line 53
    const/4 p0, 0x2

    .line 54
    if-eq p1, p0, :cond_6

    .line 55
    .line 56
    const/4 p0, 0x3

    .line 57
    if-eq p1, p0, :cond_6

    .line 58
    .line 59
    new-instance p0, Ljava/lang/AssertionError;

    .line 60
    .line 61
    invoke-direct {p0, p1}, Ljava/lang/AssertionError;-><init>(I)V

    .line 62
    .line 63
    .line 64
    throw p0

    .line 65
    :cond_3
    iput v3, v0, Ljy;->Y:I

    .line 66
    .line 67
    invoke-virtual {p0, v0}, Luy;->g(Ls60;)Ljava/lang/Object;

    .line 68
    .line 69
    .line 70
    move-result-object p2

    .line 71
    sget-object p0, Lq70;->W:Lq70;

    .line 72
    .line 73
    if-ne p2, p0, :cond_4

    .line 74
    .line 75
    return-object p0

    .line 76
    :cond_4
    :goto_1
    check-cast p2, Ln5;

    .line 77
    .line 78
    if-eqz p2, :cond_6

    .line 79
    .line 80
    sget-object p0, Landroid/hardware/camera2/CaptureResult;->CONTROL_AE_STATE:Landroid/hardware/camera2/CaptureResult$Key;

    .line 81
    .line 82
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 83
    .line 84
    .line 85
    iget-object p1, p2, Ln5;->W:Landroid/hardware/camera2/CaptureResult;

    .line 86
    .line 87
    invoke-virtual {p1, p0}, Landroid/hardware/camera2/CaptureResult;->get(Landroid/hardware/camera2/CaptureResult$Key;)Ljava/lang/Object;

    .line 88
    .line 89
    .line 90
    move-result-object p0

    .line 91
    check-cast p0, Ljava/lang/Integer;

    .line 92
    .line 93
    if-eqz p0, :cond_6

    .line 94
    .line 95
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 96
    .line 97
    .line 98
    move-result p0

    .line 99
    const/4 p1, 0x4

    .line 100
    if-ne p0, p1, :cond_6

    .line 101
    .line 102
    :cond_5
    move v2, v3

    .line 103
    :cond_6
    invoke-static {v2}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 104
    .line 105
    .line 106
    move-result-object p0

    .line 107
    return-object p0
.end method

.method public final l(JZLs60;)Ljava/lang/Object;
    .locals 20

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p4

    .line 4
    .line 5
    instance-of v2, v1, Lky;

    .line 6
    .line 7
    if-eqz v2, :cond_0

    .line 8
    .line 9
    move-object v2, v1

    .line 10
    check-cast v2, Lky;

    .line 11
    .line 12
    iget v3, v2, Lky;->b0:I

    .line 13
    .line 14
    const/high16 v4, -0x80000000

    .line 15
    .line 16
    and-int v5, v3, v4

    .line 17
    .line 18
    if-eqz v5, :cond_0

    .line 19
    .line 20
    sub-int/2addr v3, v4

    .line 21
    iput v3, v2, Lky;->b0:I

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    new-instance v2, Lky;

    .line 25
    .line 26
    invoke-direct {v2, v0, v1}, Lky;-><init>(Luy;Ls60;)V

    .line 27
    .line 28
    .line 29
    :goto_0
    iget-object v1, v2, Lky;->Z:Ljava/lang/Object;

    .line 30
    .line 31
    iget v3, v2, Lky;->b0:I

    .line 32
    .line 33
    const/4 v4, 0x3

    .line 34
    const/4 v5, 0x1

    .line 35
    const/4 v6, 0x2

    .line 36
    const/4 v7, 0x0

    .line 37
    sget-object v8, Lq70;->W:Lq70;

    .line 38
    .line 39
    if-eqz v3, :cond_4

    .line 40
    .line 41
    if-eq v3, v5, :cond_3

    .line 42
    .line 43
    if-eq v3, v6, :cond_2

    .line 44
    .line 45
    if-ne v3, v4, :cond_1

    .line 46
    .line 47
    invoke-static {v1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 48
    .line 49
    .line 50
    return-object v1

    .line 51
    :cond_1
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 52
    .line 53
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    return-object v7

    .line 57
    :cond_2
    iget-boolean v0, v2, Lky;->X:Z

    .line 58
    .line 59
    iget-wide v5, v2, Lky;->W:J

    .line 60
    .line 61
    iget-object v3, v2, Lky;->Y:Ljava/lang/AutoCloseable;

    .line 62
    .line 63
    :try_start_0
    invoke-static {v1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 64
    .line 65
    .line 66
    move-object v4, v2

    .line 67
    move-object v2, v8

    .line 68
    goto/16 :goto_3

    .line 69
    .line 70
    :cond_3
    iget-boolean v0, v2, Lky;->X:Z

    .line 71
    .line 72
    iget-wide v9, v2, Lky;->W:J

    .line 73
    .line 74
    invoke-static {v1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 75
    .line 76
    .line 77
    :goto_1
    move-wide v12, v9

    .line 78
    goto :goto_2

    .line 79
    :cond_4
    invoke-static {v1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 80
    .line 81
    .line 82
    iget-object v0, v0, Luy;->j:Lo23;

    .line 83
    .line 84
    invoke-virtual {v0}, Lo23;->a()Lrs;

    .line 85
    .line 86
    .line 87
    move-result-object v0

    .line 88
    move-wide/from16 v9, p1

    .line 89
    .line 90
    iput-wide v9, v2, Lky;->W:J

    .line 91
    .line 92
    move/from16 v1, p3

    .line 93
    .line 94
    iput-boolean v1, v2, Lky;->X:Z

    .line 95
    .line 96
    iput v5, v2, Lky;->b0:I

    .line 97
    .line 98
    invoke-virtual {v0, v2}, Lrs;->e(Lq60;)Ljava/lang/Object;

    .line 99
    .line 100
    .line 101
    move-result-object v0

    .line 102
    if-ne v0, v8, :cond_5

    .line 103
    .line 104
    move-object v2, v8

    .line 105
    goto :goto_4

    .line 106
    :cond_5
    move v12, v1

    .line 107
    move-object v1, v0

    .line 108
    move v0, v12

    .line 109
    goto :goto_1

    .line 110
    :goto_2
    check-cast v1, Ljava/lang/AutoCloseable;

    .line 111
    .line 112
    :try_start_1
    move-object v3, v1

    .line 113
    check-cast v3, Lus;

    .line 114
    .line 115
    move-object v5, v8

    .line 116
    new-instance v8, Lmn1;

    .line 117
    .line 118
    invoke-direct {v8, v6}, Lmn1;-><init>(I)V

    .line 119
    .line 120
    .line 121
    new-instance v11, Lsx;

    .line 122
    .line 123
    invoke-direct {v11, v0}, Lsx;-><init>(Z)V

    .line 124
    .line 125
    .line 126
    iput-object v1, v2, Lky;->Y:Ljava/lang/AutoCloseable;

    .line 127
    .line 128
    iput-wide v12, v2, Lky;->W:J

    .line 129
    .line 130
    iput-boolean v0, v2, Lky;->X:Z

    .line 131
    .line 132
    iput v6, v2, Lky;->b0:I

    .line 133
    .line 134
    const/4 v4, 0x0

    .line 135
    move-object v9, v5

    .line 136
    const/4 v5, 0x0

    .line 137
    const/4 v6, 0x0

    .line 138
    const/4 v7, 0x0

    .line 139
    move-object v15, v9

    .line 140
    const/4 v9, 0x0

    .line 141
    const/4 v10, 0x0

    .line 142
    move-object/from16 v18, v15

    .line 143
    .line 144
    const-wide/32 v14, 0x3b9aca00

    .line 145
    .line 146
    .line 147
    const/16 v17, 0x1a3f

    .line 148
    .line 149
    move-object/from16 v16, v2

    .line 150
    .line 151
    move-object/from16 v2, v18

    .line 152
    .line 153
    invoke-static/range {v3 .. v17}, Lus;->e(Lus;Ljava/util/List;Ljava/util/List;Ljava/util/List;Lmn1;Lmn1;Lmn1;Lb4;Lkotlin/jvm/functions/Function1;JJLs60;I)Ljava/lang/Object;

    .line 154
    .line 155
    .line 156
    move-result-object v3
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 157
    move-object/from16 v4, v16

    .line 158
    .line 159
    if-eq v3, v2, :cond_6

    .line 160
    .line 161
    move-object v5, v3

    .line 162
    move-object v3, v1

    .line 163
    move-object v1, v5

    .line 164
    move-wide v5, v12

    .line 165
    :goto_3
    :try_start_2
    check-cast v1, Lad0;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 166
    .line 167
    const/4 v14, 0x0

    .line 168
    invoke-static {v3, v14}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 169
    .line 170
    .line 171
    iput-object v14, v4, Lky;->Y:Ljava/lang/AutoCloseable;

    .line 172
    .line 173
    iput-wide v5, v4, Lky;->W:J

    .line 174
    .line 175
    iput-boolean v0, v4, Lky;->X:Z

    .line 176
    .line 177
    const/4 v6, 0x3

    .line 178
    iput v6, v4, Lky;->b0:I

    .line 179
    .line 180
    invoke-interface {v1, v4}, Lad0;->K(Lq60;)Ljava/lang/Object;

    .line 181
    .line 182
    .line 183
    move-result-object v0

    .line 184
    if-ne v0, v2, :cond_7

    .line 185
    .line 186
    :cond_6
    :goto_4
    return-object v2

    .line 187
    :cond_7
    return-object v0

    .line 188
    :catchall_0
    move-exception v0

    .line 189
    :goto_5
    move-object v1, v0

    .line 190
    goto :goto_7

    .line 191
    :goto_6
    move-object v3, v1

    .line 192
    goto :goto_5

    .line 193
    :catchall_1
    move-exception v0

    .line 194
    goto :goto_6

    .line 195
    :goto_7
    :try_start_3
    throw v1
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 196
    :catchall_2
    move-exception v0

    .line 197
    invoke-static {v3, v1}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 198
    .line 199
    .line 200
    throw v0
.end method

.method public final m(Ltx;ILjava/util/List;Ls60;)Ljava/lang/Object;
    .locals 5

    .line 1
    instance-of v0, p4, Lly;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p4

    .line 6
    check-cast v0, Lly;

    .line 7
    .line 8
    iget v1, v0, Lly;->c0:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lly;->c0:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lly;

    .line 21
    .line 22
    invoke-direct {v0, p0, p4}, Lly;-><init>(Luy;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p4, v0, Lly;->a0:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lly;->c0:I

    .line 28
    .line 29
    const/4 v2, 0x1

    .line 30
    const/4 v3, 0x0

    .line 31
    const-string v4, "CXCP"

    .line 32
    .line 33
    if-eqz v1, :cond_2

    .line 34
    .line 35
    if-ne v1, v2, :cond_1

    .line 36
    .line 37
    iget p2, v0, Lly;->Z:I

    .line 38
    .line 39
    iget-object p1, v0, Lly;->Y:Ltx;

    .line 40
    .line 41
    iget-object p3, v0, Lly;->X:Ljava/util/List;

    .line 42
    .line 43
    iget-object v0, v0, Lly;->W:Luy;

    .line 44
    .line 45
    invoke-static {p4}, Lpw3;->c(Ljava/lang/Object;)V

    .line 46
    .line 47
    .line 48
    goto :goto_1

    .line 49
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 50
    .line 51
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    return-object v3

    .line 55
    :cond_2
    invoke-static {p4}, Lpw3;->c(Ljava/lang/Object;)V

    .line 56
    .line 57
    .line 58
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 59
    .line 60
    .line 61
    move-result p4

    .line 62
    if-eqz p4, :cond_3

    .line 63
    .line 64
    const-string p4, "CapturePipeline#screenFlashCapture"

    .line 65
    .line 66
    invoke-static {v4, p4}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 67
    .line 68
    .line 69
    :cond_3
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 70
    .line 71
    .line 72
    move-result p4

    .line 73
    if-eqz p4, :cond_4

    .line 74
    .line 75
    new-instance p4, Ljava/lang/StringBuilder;

    .line 76
    .line 77
    const-string v1, "CapturePipeline#List<PipelineTask>.invoke: tasks = "

    .line 78
    .line 79
    invoke-direct {p4, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 80
    .line 81
    .line 82
    invoke-virtual {p4, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 83
    .line 84
    .line 85
    invoke-virtual {p4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 86
    .line 87
    .line 88
    move-result-object p4

    .line 89
    invoke-static {v4, p4}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 90
    .line 91
    .line 92
    :cond_4
    sget-object p4, Lux;->W:Lux;

    .line 93
    .line 94
    invoke-interface {p3, p4}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 95
    .line 96
    .line 97
    move-result p4

    .line 98
    if-eqz p4, :cond_7

    .line 99
    .line 100
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 101
    .line 102
    .line 103
    move-result p4

    .line 104
    if-eqz p4, :cond_5

    .line 105
    .line 106
    const-string p4, "CapturePipeline#List<PipelineTask>.invoke: starting PRE_CAPTURE"

    .line 107
    .line 108
    invoke-static {v4, p4}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 109
    .line 110
    .line 111
    :cond_5
    iput-object p0, v0, Lly;->W:Luy;

    .line 112
    .line 113
    iput-object p3, v0, Lly;->X:Ljava/util/List;

    .line 114
    .line 115
    iput-object p1, v0, Lly;->Y:Ltx;

    .line 116
    .line 117
    iput p2, v0, Lly;->Z:I

    .line 118
    .line 119
    iput v2, v0, Lly;->c0:I

    .line 120
    .line 121
    invoke-virtual {p0, p2, v0}, Luy;->j(ILs60;)Ljava/lang/Object;

    .line 122
    .line 123
    .line 124
    move-result-object p4

    .line 125
    sget-object v0, Lq70;->W:Lq70;

    .line 126
    .line 127
    if-ne p4, v0, :cond_6

    .line 128
    .line 129
    return-object v0

    .line 130
    :cond_6
    move-object v0, p0

    .line 131
    :goto_1
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 132
    .line 133
    .line 134
    move-result p4

    .line 135
    if-eqz p4, :cond_8

    .line 136
    .line 137
    const-string p4, "CapturePipeline#List<PipelineTask>.invoke: PRE_CAPTURE completed"

    .line 138
    .line 139
    invoke-static {v4, p4}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 140
    .line 141
    .line 142
    goto :goto_2

    .line 143
    :cond_7
    move-object v0, p0

    .line 144
    :cond_8
    :goto_2
    sget-object p4, Lux;->X:Lux;

    .line 145
    .line 146
    invoke-interface {p3, p4}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 147
    .line 148
    .line 149
    move-result p4

    .line 150
    if-eqz p4, :cond_b

    .line 151
    .line 152
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 153
    .line 154
    .line 155
    move-result p4

    .line 156
    if-eqz p4, :cond_9

    .line 157
    .line 158
    const-string p4, "CapturePipeline#List<PipelineTask>.invoke: starting MAIN_CAPTURE"

    .line 159
    .line 160
    invoke-static {v4, p4}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 161
    .line 162
    .line 163
    :cond_9
    if-eqz p1, :cond_a

    .line 164
    .line 165
    invoke-virtual {v0, p1}, Luy;->n(Ltx;)Ljava/util/ArrayList;

    .line 166
    .line 167
    .line 168
    move-result-object p1

    .line 169
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 170
    .line 171
    .line 172
    move-result p4

    .line 173
    if-eqz p4, :cond_c

    .line 174
    .line 175
    const-string p4, "CapturePipeline#List<PipelineTask>.invoke: MAIN_CAPTURE completed"

    .line 176
    .line 177
    invoke-static {v4, p4}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 178
    .line 179
    .line 180
    goto :goto_3

    .line 181
    :cond_a
    const-string p0, "Required value was null."

    .line 182
    .line 183
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 184
    .line 185
    .line 186
    return-object v3

    .line 187
    :cond_b
    invoke-static {v3}, Lhy3;->a(Ljava/lang/Object;)Lp30;

    .line 188
    .line 189
    .line 190
    move-result-object p1

    .line 191
    invoke-static {p1}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 192
    .line 193
    .line 194
    move-result-object p1

    .line 195
    :cond_c
    :goto_3
    sget-object p4, Lux;->Y:Lux;

    .line 196
    .line 197
    invoke-interface {p3, p4}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 198
    .line 199
    .line 200
    move-result p3

    .line 201
    if-eqz p3, :cond_d

    .line 202
    .line 203
    iget-object p3, v0, Luy;->e:Ly33;

    .line 204
    .line 205
    iget-object p3, p3, Ly33;->e:Ln60;

    .line 206
    .line 207
    new-instance p4, Lyo;

    .line 208
    .line 209
    invoke-direct {p4, p1, v3, p0, p2}, Lyo;-><init>(Ljava/util/List;Lq60;Luy;I)V

    .line 210
    .line 211
    .line 212
    const/4 p0, 0x3

    .line 213
    invoke-static {p3, v3, v3, p4, p0}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 214
    .line 215
    .line 216
    :cond_d
    return-object p1
.end method

.method public final n(Ltx;)Ljava/util/ArrayList;
    .locals 13

    .line 1
    iget-object v0, p1, Ltx;->a:Ljava/util/ArrayList;

    .line 2
    .line 3
    const-string v1, "CXCP"

    .line 4
    .line 5
    invoke-static {v1}, Lzi3;->f(Ljava/lang/String;)Z

    .line 6
    .line 7
    .line 8
    move-result v2

    .line 9
    if-eqz v2, :cond_0

    .line 10
    .line 11
    new-instance v2, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-string v3, "CapturePipeline#submitRequestInternal; Submitting "

    .line 14
    .line 15
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    const-string v3, " with CameraPipe"

    .line 22
    .line 23
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object v2

    .line 30
    invoke-static {v1, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 31
    .line 32
    .line 33
    :cond_0
    new-instance v2, Ljava/util/ArrayList;

    .line 34
    .line 35
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 36
    .line 37
    .line 38
    new-instance v3, Ljava/util/ArrayList;

    .line 39
    .line 40
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 41
    .line 42
    .line 43
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 44
    .line 45
    .line 46
    move-result v4

    .line 47
    const/4 v5, 0x0

    .line 48
    :cond_1
    :goto_0
    const/4 v6, 0x0

    .line 49
    if-ge v5, v4, :cond_3

    .line 50
    .line 51
    invoke-virtual {v0, v5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    move-result-object v7

    .line 55
    add-int/lit8 v5, v5, 0x1

    .line 56
    .line 57
    check-cast v7, Lix;

    .line 58
    .line 59
    new-instance v8, Lp30;

    .line 60
    .line 61
    invoke-direct {v8}, Lp30;-><init>()V

    .line 62
    .line 63
    .line 64
    invoke-virtual {v2, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 65
    .line 66
    .line 67
    :try_start_0
    iget-object v9, p0, Luy;->a:Lkx;

    .line 68
    .line 69
    iget v10, p1, Ltx;->b:I

    .line 70
    .line 71
    iget-object v11, p1, Ltx;->c:Lyp;

    .line 72
    .line 73
    new-instance v12, Lny;

    .line 74
    .line 75
    invoke-direct {v12, v8}, Lny;-><init>(Lp30;)V

    .line 76
    .line 77
    .line 78
    invoke-static {v12}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 79
    .line 80
    .line 81
    move-result-object v12

    .line 82
    invoke-virtual {v9, v7, v10, v11, v12}, Lkx;->a(Lix;ILyp;Ljava/util/List;)Lhd2;

    .line 83
    .line 84
    .line 85
    move-result-object v6
    :try_end_0
    .catch Ljava/lang/IllegalStateException; {:try_start_0 .. :try_end_0} :catch_0

    .line 86
    goto :goto_1

    .line 87
    :catch_0
    move-exception v7

    .line 88
    invoke-static {}, Lzi3;->h()Z

    .line 89
    .line 90
    .line 91
    move-result v9

    .line 92
    if-eqz v9, :cond_2

    .line 93
    .line 94
    const-string v9, "CapturePipeline#submitRequestInternal: configAdapter.mapToRequest failed!"

    .line 95
    .line 96
    invoke-static {v1, v9, v7}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 97
    .line 98
    .line 99
    :cond_2
    new-instance v9, Lcc1;

    .line 100
    .line 101
    invoke-virtual {v7}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 102
    .line 103
    .line 104
    move-result-object v10

    .line 105
    const-string v11, "Capture request failed with reason "

    .line 106
    .line 107
    invoke-static {v11, v10}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 108
    .line 109
    .line 110
    move-result-object v10

    .line 111
    const/4 v11, 0x2

    .line 112
    invoke-direct {v9, v10, v11, v7}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 113
    .line 114
    .line 115
    invoke-virtual {v8, v9}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 116
    .line 117
    .line 118
    :goto_1
    if-eqz v6, :cond_1

    .line 119
    .line 120
    invoke-virtual {v3, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 121
    .line 122
    .line 123
    goto :goto_0

    .line 124
    :cond_3
    invoke-virtual {v3}, Ljava/util/ArrayList;->isEmpty()Z

    .line 125
    .line 126
    .line 127
    move-result p1

    .line 128
    if-eqz p1, :cond_4

    .line 129
    .line 130
    return-object v2

    .line 131
    :cond_4
    iget-object p1, p0, Luy;->e:Ly33;

    .line 132
    .line 133
    iget-object p1, p1, Ly33;->e:Ln60;

    .line 134
    .line 135
    new-instance v0, Lmy;

    .line 136
    .line 137
    invoke-direct {v0, v6, p0, v2, v3}, Lmy;-><init>(Lq60;Luy;Ljava/util/ArrayList;Ljava/util/ArrayList;)V

    .line 138
    .line 139
    .line 140
    const/4 p0, 0x3

    .line 141
    invoke-static {p1, v6, v6, v0, p0}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 142
    .line 143
    .line 144
    return-object v2
.end method

.method public final o(IJLtx;Ls60;Ljava/util/List;Z)Ljava/lang/Object;
    .locals 21

    .line 1
    move-object/from16 v4, p0

    .line 2
    .line 3
    move/from16 v0, p1

    .line 4
    .line 5
    move-object/from16 v1, p4

    .line 6
    .line 7
    move-object/from16 v2, p5

    .line 8
    .line 9
    move-object/from16 v3, p6

    .line 10
    .line 11
    instance-of v5, v2, Lpy;

    .line 12
    .line 13
    if-eqz v5, :cond_0

    .line 14
    .line 15
    move-object v5, v2

    .line 16
    check-cast v5, Lpy;

    .line 17
    .line 18
    iget v6, v5, Lpy;->j0:I

    .line 19
    .line 20
    const/high16 v7, -0x80000000

    .line 21
    .line 22
    and-int v8, v6, v7

    .line 23
    .line 24
    if-eqz v8, :cond_0

    .line 25
    .line 26
    sub-int/2addr v6, v7

    .line 27
    iput v6, v5, Lpy;->j0:I

    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_0
    new-instance v5, Lpy;

    .line 31
    .line 32
    invoke-direct {v5, v4, v2}, Lpy;-><init>(Luy;Ls60;)V

    .line 33
    .line 34
    .line 35
    :goto_0
    iget-object v2, v5, Lpy;->h0:Ljava/lang/Object;

    .line 36
    .line 37
    sget-object v6, Lq70;->W:Lq70;

    .line 38
    .line 39
    iget v7, v5, Lpy;->j0:I

    .line 40
    .line 41
    const-string v12, "CXCP"

    .line 42
    .line 43
    const/4 v13, 0x0

    .line 44
    packed-switch v7, :pswitch_data_0

    .line 45
    .line 46
    .line 47
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 48
    .line 49
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    return-object v13

    .line 53
    :pswitch_0
    iget-boolean v0, v5, Lpy;->e0:Z

    .line 54
    .line 55
    iget-boolean v1, v5, Lpy;->d0:Z

    .line 56
    .line 57
    iget-boolean v3, v5, Lpy;->c0:Z

    .line 58
    .line 59
    iget-boolean v6, v5, Lpy;->g0:Z

    .line 60
    .line 61
    iget v7, v5, Lpy;->b0:I

    .line 62
    .line 63
    iget-object v8, v5, Lpy;->Z:Ltx;

    .line 64
    .line 65
    iget-object v10, v5, Lpy;->Y:Ljava/util/List;

    .line 66
    .line 67
    iget-object v5, v5, Lpy;->X:Luy;

    .line 68
    .line 69
    invoke-static {v2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 70
    .line 71
    .line 72
    move-object v11, v4

    .line 73
    move-object v4, v12

    .line 74
    goto/16 :goto_13

    .line 75
    .line 76
    :pswitch_1
    iget-boolean v0, v5, Lpy;->e0:Z

    .line 77
    .line 78
    iget-boolean v1, v5, Lpy;->d0:Z

    .line 79
    .line 80
    iget-boolean v3, v5, Lpy;->c0:Z

    .line 81
    .line 82
    iget-boolean v6, v5, Lpy;->g0:Z

    .line 83
    .line 84
    iget v7, v5, Lpy;->b0:I

    .line 85
    .line 86
    iget-object v8, v5, Lpy;->Z:Ltx;

    .line 87
    .line 88
    iget-object v10, v5, Lpy;->Y:Ljava/util/List;

    .line 89
    .line 90
    iget-object v5, v5, Lpy;->X:Luy;

    .line 91
    .line 92
    invoke-static {v2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 93
    .line 94
    .line 95
    move-object v11, v4

    .line 96
    move-object v4, v12

    .line 97
    goto/16 :goto_12

    .line 98
    .line 99
    :pswitch_2
    iget-boolean v0, v5, Lpy;->e0:Z

    .line 100
    .line 101
    iget-boolean v1, v5, Lpy;->d0:Z

    .line 102
    .line 103
    iget-boolean v3, v5, Lpy;->c0:Z

    .line 104
    .line 105
    iget-boolean v6, v5, Lpy;->g0:Z

    .line 106
    .line 107
    iget v7, v5, Lpy;->b0:I

    .line 108
    .line 109
    iget-object v8, v5, Lpy;->a0:Ljava/lang/AutoCloseable;

    .line 110
    .line 111
    iget-object v10, v5, Lpy;->Z:Ltx;

    .line 112
    .line 113
    iget-object v11, v5, Lpy;->Y:Ljava/util/List;

    .line 114
    .line 115
    iget-object v5, v5, Lpy;->X:Luy;

    .line 116
    .line 117
    :try_start_0
    invoke-static {v2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 118
    .line 119
    .line 120
    move-object/from16 v16, v12

    .line 121
    .line 122
    goto/16 :goto_f

    .line 123
    .line 124
    :pswitch_3
    iget-boolean v0, v5, Lpy;->e0:Z

    .line 125
    .line 126
    iget-boolean v1, v5, Lpy;->d0:Z

    .line 127
    .line 128
    iget-boolean v3, v5, Lpy;->c0:Z

    .line 129
    .line 130
    iget-boolean v7, v5, Lpy;->g0:Z

    .line 131
    .line 132
    iget-wide v10, v5, Lpy;->f0:J

    .line 133
    .line 134
    iget v8, v5, Lpy;->b0:I

    .line 135
    .line 136
    iget-object v14, v5, Lpy;->a0:Ljava/lang/AutoCloseable;

    .line 137
    .line 138
    iget-object v15, v5, Lpy;->Z:Ltx;

    .line 139
    .line 140
    iget-object v9, v5, Lpy;->Y:Ljava/util/List;

    .line 141
    .line 142
    iget-object v13, v5, Lpy;->X:Luy;

    .line 143
    .line 144
    :try_start_1
    invoke-static {v2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 145
    .line 146
    .line 147
    move-object/from16 v16, v13

    .line 148
    .line 149
    move v13, v8

    .line 150
    move-object/from16 v8, v16

    .line 151
    .line 152
    move-object/from16 v16, v12

    .line 153
    .line 154
    move-wide v11, v10

    .line 155
    move-object v10, v15

    .line 156
    goto/16 :goto_e

    .line 157
    .line 158
    :pswitch_4
    iget-boolean v0, v5, Lpy;->e0:Z

    .line 159
    .line 160
    iget-boolean v1, v5, Lpy;->d0:Z

    .line 161
    .line 162
    iget-boolean v3, v5, Lpy;->c0:Z

    .line 163
    .line 164
    iget-boolean v7, v5, Lpy;->g0:Z

    .line 165
    .line 166
    iget-wide v8, v5, Lpy;->f0:J

    .line 167
    .line 168
    iget v13, v5, Lpy;->b0:I

    .line 169
    .line 170
    iget-object v14, v5, Lpy;->Z:Ltx;

    .line 171
    .line 172
    iget-object v15, v5, Lpy;->Y:Ljava/util/List;

    .line 173
    .line 174
    iget-object v10, v5, Lpy;->X:Luy;

    .line 175
    .line 176
    invoke-static {v2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 177
    .line 178
    .line 179
    move-wide/from16 v19, v8

    .line 180
    .line 181
    move-object v8, v10

    .line 182
    move-wide/from16 v10, v19

    .line 183
    .line 184
    goto/16 :goto_b

    .line 185
    .line 186
    :pswitch_5
    iget-boolean v0, v5, Lpy;->e0:Z

    .line 187
    .line 188
    iget-boolean v1, v5, Lpy;->d0:Z

    .line 189
    .line 190
    iget-boolean v3, v5, Lpy;->c0:Z

    .line 191
    .line 192
    iget-boolean v7, v5, Lpy;->g0:Z

    .line 193
    .line 194
    iget-wide v9, v5, Lpy;->f0:J

    .line 195
    .line 196
    iget v13, v5, Lpy;->b0:I

    .line 197
    .line 198
    iget-object v14, v5, Lpy;->Z:Ltx;

    .line 199
    .line 200
    iget-object v15, v5, Lpy;->Y:Ljava/util/List;

    .line 201
    .line 202
    iget-object v8, v5, Lpy;->X:Luy;

    .line 203
    .line 204
    invoke-static {v2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 205
    .line 206
    .line 207
    goto/16 :goto_9

    .line 208
    .line 209
    :pswitch_6
    iget-boolean v0, v5, Lpy;->e0:Z

    .line 210
    .line 211
    iget-boolean v1, v5, Lpy;->d0:Z

    .line 212
    .line 213
    iget-boolean v3, v5, Lpy;->c0:Z

    .line 214
    .line 215
    iget-boolean v7, v5, Lpy;->g0:Z

    .line 216
    .line 217
    iget-wide v8, v5, Lpy;->f0:J

    .line 218
    .line 219
    iget v10, v5, Lpy;->b0:I

    .line 220
    .line 221
    iget-object v13, v5, Lpy;->Z:Ltx;

    .line 222
    .line 223
    iget-object v14, v5, Lpy;->Y:Ljava/util/List;

    .line 224
    .line 225
    iget-object v15, v5, Lpy;->X:Luy;

    .line 226
    .line 227
    iget-object v11, v5, Lpy;->W:Ltx;

    .line 228
    .line 229
    invoke-static {v2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 230
    .line 231
    .line 232
    goto/16 :goto_4

    .line 233
    .line 234
    :pswitch_7
    invoke-static {v2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 235
    .line 236
    .line 237
    invoke-static {v12}, Lzi3;->f(Ljava/lang/String;)Z

    .line 238
    .line 239
    .line 240
    move-result v2

    .line 241
    if-eqz v2, :cond_1

    .line 242
    .line 243
    const-string v2, "CapturePipeline#torchApplyCapture"

    .line 244
    .line 245
    invoke-static {v12, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 246
    .line 247
    .line 248
    :cond_1
    iget-object v2, v4, Luy;->k:Llo1;

    .line 249
    .line 250
    if-eqz v2, :cond_2

    .line 251
    .line 252
    iget-boolean v2, v2, Llo1;->b0:Z

    .line 253
    .line 254
    const/4 v7, 0x1

    .line 255
    if-ne v2, v7, :cond_2

    .line 256
    .line 257
    const/4 v2, 0x1

    .line 258
    goto :goto_1

    .line 259
    :cond_2
    const/4 v2, 0x0

    .line 260
    :goto_1
    iget-object v7, v4, Luy;->c:Lly2;

    .line 261
    .line 262
    iget-object v7, v7, Lly2;->a0:Lbu1;

    .line 263
    .line 264
    invoke-virtual {v7}, Landroidx/lifecycle/b;->d()Ljava/lang/Object;

    .line 265
    .line 266
    .line 267
    move-result-object v7

    .line 268
    check-cast v7, Ljava/lang/Integer;

    .line 269
    .line 270
    if-eqz v7, :cond_3

    .line 271
    .line 272
    invoke-virtual {v7}, Ljava/lang/Integer;->intValue()I

    .line 273
    .line 274
    .line 275
    move-result v7

    .line 276
    if-nez v7, :cond_3

    .line 277
    .line 278
    const/4 v7, 0x1

    .line 279
    goto :goto_2

    .line 280
    :cond_3
    const/4 v7, 0x0

    .line 281
    :goto_2
    if-nez v7, :cond_4

    .line 282
    .line 283
    if-eqz v0, :cond_4

    .line 284
    .line 285
    const/4 v8, 0x0

    .line 286
    goto :goto_3

    .line 287
    :cond_4
    const/4 v8, 0x1

    .line 288
    :goto_3
    invoke-static {v12}, Lzi3;->f(Ljava/lang/String;)Z

    .line 289
    .line 290
    .line 291
    move-result v9

    .line 292
    if-eqz v9, :cond_5

    .line 293
    .line 294
    new-instance v9, Ljava/lang/StringBuilder;

    .line 295
    .line 296
    const-string v10, "CapturePipeline#List<PipelineTask>.invoke: tasks = "

    .line 297
    .line 298
    invoke-direct {v9, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 299
    .line 300
    .line 301
    invoke-virtual {v9, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 302
    .line 303
    .line 304
    invoke-virtual {v9}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 305
    .line 306
    .line 307
    move-result-object v9

    .line 308
    invoke-static {v12, v9}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 309
    .line 310
    .line 311
    :cond_5
    sget-object v9, Lux;->W:Lux;

    .line 312
    .line 313
    invoke-interface {v3, v9}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 314
    .line 315
    .line 316
    move-result v9

    .line 317
    if-eqz v9, :cond_1c

    .line 318
    .line 319
    invoke-static {v12}, Lzi3;->f(Ljava/lang/String;)Z

    .line 320
    .line 321
    .line 322
    move-result v9

    .line 323
    if-eqz v9, :cond_6

    .line 324
    .line 325
    const-string v9, "CapturePipeline#List<PipelineTask>.invoke: starting PRE_CAPTURE"

    .line 326
    .line 327
    invoke-static {v12, v9}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 328
    .line 329
    .line 330
    :cond_6
    if-eqz v2, :cond_c

    .line 331
    .line 332
    invoke-static {v12}, Lzi3;->f(Ljava/lang/String;)Z

    .line 333
    .line 334
    .line 335
    move-result v9

    .line 336
    if-eqz v9, :cond_7

    .line 337
    .line 338
    const-string v9, "CapturePipeline#torchApplyCapture: Disabling LLB for flash"

    .line 339
    .line 340
    invoke-static {v12, v9}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 341
    .line 342
    .line 343
    :cond_7
    iget-object v9, v4, Luy;->k:Llo1;

    .line 344
    .line 345
    if-eqz v9, :cond_8

    .line 346
    .line 347
    invoke-virtual {v9}, Llo1;->a()Lp30;

    .line 348
    .line 349
    .line 350
    move-result-object v9

    .line 351
    iput-object v1, v5, Lpy;->W:Ltx;

    .line 352
    .line 353
    iput-object v4, v5, Lpy;->X:Luy;

    .line 354
    .line 355
    iput-object v3, v5, Lpy;->Y:Ljava/util/List;

    .line 356
    .line 357
    iput-object v1, v5, Lpy;->Z:Ltx;

    .line 358
    .line 359
    iput v0, v5, Lpy;->b0:I

    .line 360
    .line 361
    move-wide/from16 v10, p2

    .line 362
    .line 363
    iput-wide v10, v5, Lpy;->f0:J

    .line 364
    .line 365
    move/from16 v13, p7

    .line 366
    .line 367
    iput-boolean v13, v5, Lpy;->g0:Z

    .line 368
    .line 369
    iput-boolean v2, v5, Lpy;->c0:Z

    .line 370
    .line 371
    iput-boolean v7, v5, Lpy;->d0:Z

    .line 372
    .line 373
    iput-boolean v8, v5, Lpy;->e0:Z

    .line 374
    .line 375
    const/4 v14, 0x1

    .line 376
    iput v14, v5, Lpy;->j0:I

    .line 377
    .line 378
    invoke-virtual {v9, v5}, Loh1;->p(Lq60;)Ljava/lang/Object;

    .line 379
    .line 380
    .line 381
    move-result-object v9

    .line 382
    if-eq v9, v6, :cond_17

    .line 383
    .line 384
    move-wide v14, v10

    .line 385
    move v10, v0

    .line 386
    move v0, v8

    .line 387
    move-wide v8, v14

    .line 388
    move-object v11, v1

    .line 389
    move-object v14, v3

    .line 390
    move-object v15, v4

    .line 391
    move v3, v2

    .line 392
    move v1, v7

    .line 393
    move v7, v13

    .line 394
    move-object v13, v11

    .line 395
    :goto_4
    move v2, v3

    .line 396
    goto :goto_5

    .line 397
    :cond_8
    move-wide/from16 v10, p2

    .line 398
    .line 399
    move/from16 v13, p7

    .line 400
    .line 401
    move-wide v14, v10

    .line 402
    move v10, v0

    .line 403
    move v0, v8

    .line 404
    move-wide v8, v14

    .line 405
    move-object v11, v1

    .line 406
    move-object v14, v3

    .line 407
    move-object v15, v4

    .line 408
    move v1, v7

    .line 409
    move v7, v13

    .line 410
    move-object v13, v11

    .line 411
    :goto_5
    invoke-static {v12}, Lzi3;->f(Ljava/lang/String;)Z

    .line 412
    .line 413
    .line 414
    move-result v3

    .line 415
    if-eqz v3, :cond_9

    .line 416
    .line 417
    const-string v3, "CapturePipeline#torchApplyCapture: Disabling LLB for flash done"

    .line 418
    .line 419
    invoke-static {v12, v3}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 420
    .line 421
    .line 422
    :cond_9
    if-eqz v11, :cond_b

    .line 423
    .line 424
    iget-object v3, v4, Luy;->k:Llo1;

    .line 425
    .line 426
    invoke-virtual {v3}, Llo1;->c()I

    .line 427
    .line 428
    .line 429
    move-result v3

    .line 430
    move/from16 p1, v0

    .line 431
    .line 432
    invoke-static {}, Lcu1;->j()Lcu1;

    .line 433
    .line 434
    .line 435
    move-result-object v0

    .line 436
    move/from16 p2, v1

    .line 437
    .line 438
    iget-object v1, v11, Ltx;->c:Lyp;

    .line 439
    .line 440
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 441
    .line 442
    .line 443
    invoke-interface {v1}, Lb50;->c()Ljava/util/Set;

    .line 444
    .line 445
    .line 446
    move-result-object v17

    .line 447
    invoke-interface/range {v17 .. v17}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 448
    .line 449
    .line 450
    move-result-object v17

    .line 451
    :goto_6
    invoke-interface/range {v17 .. v17}, Ljava/util/Iterator;->hasNext()Z

    .line 452
    .line 453
    .line 454
    move-result v18

    .line 455
    if-eqz v18, :cond_a

    .line 456
    .line 457
    invoke-interface/range {v17 .. v17}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 458
    .line 459
    .line 460
    move-result-object v18

    .line 461
    move/from16 p3, v2

    .line 462
    .line 463
    move-object/from16 v2, v18

    .line 464
    .line 465
    check-cast v2, Lce;

    .line 466
    .line 467
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 468
    .line 469
    .line 470
    move/from16 p4, v7

    .line 471
    .line 472
    invoke-interface {v1, v2}, Lb50;->i(Lce;)La50;

    .line 473
    .line 474
    .line 475
    move-result-object v7

    .line 476
    move-wide/from16 p6, v8

    .line 477
    .line 478
    invoke-interface {v1, v2}, Lb50;->e(Lce;)Ljava/lang/Object;

    .line 479
    .line 480
    .line 481
    move-result-object v8

    .line 482
    invoke-virtual {v0, v2, v7, v8}, Lcu1;->m(Lce;La50;Ljava/lang/Object;)V

    .line 483
    .line 484
    .line 485
    move/from16 v2, p3

    .line 486
    .line 487
    move/from16 v7, p4

    .line 488
    .line 489
    move-wide/from16 v8, p6

    .line 490
    .line 491
    goto :goto_6

    .line 492
    :cond_a
    move/from16 p3, v2

    .line 493
    .line 494
    move/from16 p4, v7

    .line 495
    .line 496
    move-wide/from16 p6, v8

    .line 497
    .line 498
    sget-object v1, Landroid/hardware/camera2/CaptureRequest;->CONTROL_AE_MODE:Landroid/hardware/camera2/CaptureRequest$Key;

    .line 499
    .line 500
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 501
    .line 502
    .line 503
    new-instance v2, Ljava/lang/Integer;

    .line 504
    .line 505
    invoke-direct {v2, v3}, Ljava/lang/Integer;-><init>(I)V

    .line 506
    .line 507
    .line 508
    invoke-static {v1}, Llw3;->a(Landroid/hardware/camera2/CaptureRequest$Key;)Lce;

    .line 509
    .line 510
    .line 511
    move-result-object v1

    .line 512
    invoke-virtual {v0, v1, v2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 513
    .line 514
    .line 515
    new-instance v1, Lyp;

    .line 516
    .line 517
    invoke-static {v0}, Li02;->d(Lb50;)Li02;

    .line 518
    .line 519
    .line 520
    move-result-object v0

    .line 521
    const/16 v2, 0x8

    .line 522
    .line 523
    invoke-direct {v1, v0, v2}, Lcg2;-><init>(Ljava/lang/Object;B)V

    .line 524
    .line 525
    .line 526
    iput-object v1, v11, Ltx;->c:Lyp;

    .line 527
    .line 528
    goto :goto_7

    .line 529
    :cond_b
    move/from16 p1, v0

    .line 530
    .line 531
    move/from16 p2, v1

    .line 532
    .line 533
    move/from16 p3, v2

    .line 534
    .line 535
    move/from16 p4, v7

    .line 536
    .line 537
    move-wide/from16 p6, v8

    .line 538
    .line 539
    :goto_7
    move/from16 v8, p1

    .line 540
    .line 541
    move/from16 v7, p2

    .line 542
    .line 543
    move/from16 v3, p3

    .line 544
    .line 545
    move/from16 v2, p4

    .line 546
    .line 547
    move-wide/from16 v0, p6

    .line 548
    .line 549
    goto :goto_8

    .line 550
    :cond_c
    move-wide/from16 v10, p2

    .line 551
    .line 552
    move/from16 v13, p7

    .line 553
    .line 554
    move-object v14, v3

    .line 555
    move-object v15, v4

    .line 556
    move v3, v2

    .line 557
    move v2, v13

    .line 558
    move-object v13, v1

    .line 559
    move-wide/from16 v19, v10

    .line 560
    .line 561
    move v10, v0

    .line 562
    move-wide/from16 v0, v19

    .line 563
    .line 564
    :goto_8
    if-eqz v7, :cond_f

    .line 565
    .line 566
    invoke-static {v12}, Lzi3;->f(Ljava/lang/String;)Z

    .line 567
    .line 568
    .line 569
    move-result v9

    .line 570
    if-eqz v9, :cond_d

    .line 571
    .line 572
    const-string v9, "CapturePipeline#torchApplyCapture: Setting torch"

    .line 573
    .line 574
    invoke-static {v12, v9}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 575
    .line 576
    .line 577
    :cond_d
    iget-object v9, v4, Luy;->c:Lly2;

    .line 578
    .line 579
    const/4 v11, 0x2

    .line 580
    const/4 v4, 0x6

    .line 581
    invoke-static {v9, v11, v4}, Lly2;->d(Lly2;II)Lp30;

    .line 582
    .line 583
    .line 584
    move-result-object v9

    .line 585
    const/4 v4, 0x0

    .line 586
    iput-object v4, v5, Lpy;->W:Ltx;

    .line 587
    .line 588
    iput-object v15, v5, Lpy;->X:Luy;

    .line 589
    .line 590
    iput-object v14, v5, Lpy;->Y:Ljava/util/List;

    .line 591
    .line 592
    iput-object v13, v5, Lpy;->Z:Ltx;

    .line 593
    .line 594
    iput v10, v5, Lpy;->b0:I

    .line 595
    .line 596
    iput-wide v0, v5, Lpy;->f0:J

    .line 597
    .line 598
    iput-boolean v2, v5, Lpy;->g0:Z

    .line 599
    .line 600
    iput-boolean v3, v5, Lpy;->c0:Z

    .line 601
    .line 602
    iput-boolean v7, v5, Lpy;->d0:Z

    .line 603
    .line 604
    iput-boolean v8, v5, Lpy;->e0:Z

    .line 605
    .line 606
    iput v11, v5, Lpy;->j0:I

    .line 607
    .line 608
    invoke-virtual {v9, v5}, Loh1;->p(Lq60;)Ljava/lang/Object;

    .line 609
    .line 610
    .line 611
    move-result-object v4

    .line 612
    if-eq v4, v6, :cond_17

    .line 613
    .line 614
    move-wide/from16 v19, v0

    .line 615
    .line 616
    move v0, v8

    .line 617
    move-object v8, v15

    .line 618
    move-object v15, v14

    .line 619
    move-object v14, v13

    .line 620
    move v13, v10

    .line 621
    move-wide/from16 v9, v19

    .line 622
    .line 623
    move v1, v7

    .line 624
    move v7, v2

    .line 625
    :goto_9
    invoke-static {v12}, Lzi3;->f(Ljava/lang/String;)Z

    .line 626
    .line 627
    .line 628
    move-result v2

    .line 629
    if-eqz v2, :cond_e

    .line 630
    .line 631
    const-string v2, "CapturePipeline#torchApplyCapture: Setting torch done"

    .line 632
    .line 633
    invoke-static {v12, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 634
    .line 635
    .line 636
    :cond_e
    move v2, v7

    .line 637
    move v7, v13

    .line 638
    move-object v13, v14

    .line 639
    move-object v14, v15

    .line 640
    goto :goto_a

    .line 641
    :cond_f
    move-wide/from16 v19, v0

    .line 642
    .line 643
    move v1, v7

    .line 644
    move v7, v10

    .line 645
    move-wide/from16 v9, v19

    .line 646
    .line 647
    move v0, v8

    .line 648
    move-object v8, v15

    .line 649
    :goto_a
    if-eqz v2, :cond_13

    .line 650
    .line 651
    invoke-static {v12}, Lzi3;->f(Ljava/lang/String;)Z

    .line 652
    .line 653
    .line 654
    move-result v4

    .line 655
    if-eqz v4, :cond_10

    .line 656
    .line 657
    const-string v4, "CapturePipeline#torchApplyCapture: Locking 3A for capture"

    .line 658
    .line 659
    invoke-static {v12, v4}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 660
    .line 661
    .line 662
    :cond_10
    move-object/from16 v4, p0

    .line 663
    .line 664
    iget-object v11, v4, Luy;->j:Lo23;

    .line 665
    .line 666
    invoke-virtual {v11}, Lo23;->a()Lrs;

    .line 667
    .line 668
    .line 669
    move-result-object v11

    .line 670
    const/4 v15, 0x0

    .line 671
    iput-object v15, v5, Lpy;->W:Ltx;

    .line 672
    .line 673
    iput-object v8, v5, Lpy;->X:Luy;

    .line 674
    .line 675
    iput-object v14, v5, Lpy;->Y:Ljava/util/List;

    .line 676
    .line 677
    iput-object v13, v5, Lpy;->Z:Ltx;

    .line 678
    .line 679
    iput v7, v5, Lpy;->b0:I

    .line 680
    .line 681
    iput-wide v9, v5, Lpy;->f0:J

    .line 682
    .line 683
    iput-boolean v2, v5, Lpy;->g0:Z

    .line 684
    .line 685
    iput-boolean v3, v5, Lpy;->c0:Z

    .line 686
    .line 687
    iput-boolean v1, v5, Lpy;->d0:Z

    .line 688
    .line 689
    iput-boolean v0, v5, Lpy;->e0:Z

    .line 690
    .line 691
    const/4 v15, 0x3

    .line 692
    iput v15, v5, Lpy;->j0:I

    .line 693
    .line 694
    invoke-virtual {v11, v5}, Lrs;->e(Lq60;)Ljava/lang/Object;

    .line 695
    .line 696
    .line 697
    move-result-object v11

    .line 698
    if-eq v11, v6, :cond_17

    .line 699
    .line 700
    move-object v15, v14

    .line 701
    move-object v14, v13

    .line 702
    move v13, v7

    .line 703
    move v7, v2

    .line 704
    move-object v2, v11

    .line 705
    move-wide v10, v9

    .line 706
    :goto_b
    check-cast v2, Ljava/lang/AutoCloseable;

    .line 707
    .line 708
    :try_start_2
    move-object v9, v2

    .line 709
    check-cast v9, Lus;

    .line 710
    .line 711
    move-object/from16 v16, v12

    .line 712
    .line 713
    if-nez v13, :cond_11

    .line 714
    .line 715
    const/4 v4, 0x1

    .line 716
    const/4 v12, 0x1

    .line 717
    :goto_c
    move-object/from16 v17, v6

    .line 718
    .line 719
    const/4 v6, 0x0

    .line 720
    goto :goto_d

    .line 721
    :cond_11
    const/4 v4, 0x0

    .line 722
    const/4 v12, 0x0

    .line 723
    goto :goto_c

    .line 724
    :goto_d
    iput-object v6, v5, Lpy;->W:Ltx;

    .line 725
    .line 726
    iput-object v8, v5, Lpy;->X:Luy;

    .line 727
    .line 728
    iput-object v15, v5, Lpy;->Y:Ljava/util/List;

    .line 729
    .line 730
    iput-object v14, v5, Lpy;->Z:Ltx;

    .line 731
    .line 732
    iput-object v2, v5, Lpy;->a0:Ljava/lang/AutoCloseable;

    .line 733
    .line 734
    iput v13, v5, Lpy;->b0:I

    .line 735
    .line 736
    iput-wide v10, v5, Lpy;->f0:J

    .line 737
    .line 738
    iput-boolean v7, v5, Lpy;->g0:Z

    .line 739
    .line 740
    iput-boolean v3, v5, Lpy;->c0:Z

    .line 741
    .line 742
    iput-boolean v1, v5, Lpy;->d0:Z

    .line 743
    .line 744
    iput-boolean v0, v5, Lpy;->e0:Z

    .line 745
    .line 746
    const/4 v6, 0x4

    .line 747
    iput v6, v5, Lpy;->j0:I

    .line 748
    .line 749
    invoke-static {v9, v12, v4, v10, v11}, Lus;->h(Lus;ZZJ)Lp30;

    .line 750
    .line 751
    .line 752
    move-result-object v4
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 753
    move-object/from16 v6, v17

    .line 754
    .line 755
    if-eq v4, v6, :cond_17

    .line 756
    .line 757
    move-wide v11, v10

    .line 758
    move-object v10, v14

    .line 759
    move-object v9, v15

    .line 760
    move-object v14, v2

    .line 761
    move-object v2, v4

    .line 762
    :goto_e
    :try_start_3
    check-cast v2, Lad0;

    .line 763
    .line 764
    const/4 v15, 0x0

    .line 765
    iput-object v15, v5, Lpy;->W:Ltx;

    .line 766
    .line 767
    iput-object v8, v5, Lpy;->X:Luy;

    .line 768
    .line 769
    iput-object v9, v5, Lpy;->Y:Ljava/util/List;

    .line 770
    .line 771
    iput-object v10, v5, Lpy;->Z:Ltx;

    .line 772
    .line 773
    iput-object v14, v5, Lpy;->a0:Ljava/lang/AutoCloseable;

    .line 774
    .line 775
    iput v13, v5, Lpy;->b0:I

    .line 776
    .line 777
    iput-wide v11, v5, Lpy;->f0:J

    .line 778
    .line 779
    iput-boolean v7, v5, Lpy;->g0:Z

    .line 780
    .line 781
    iput-boolean v3, v5, Lpy;->c0:Z

    .line 782
    .line 783
    iput-boolean v1, v5, Lpy;->d0:Z

    .line 784
    .line 785
    iput-boolean v0, v5, Lpy;->e0:Z

    .line 786
    .line 787
    const/4 v4, 0x5

    .line 788
    iput v4, v5, Lpy;->j0:I

    .line 789
    .line 790
    invoke-interface {v2, v5}, Lad0;->K(Lq60;)Ljava/lang/Object;

    .line 791
    .line 792
    .line 793
    move-result-object v2
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 794
    if-eq v2, v6, :cond_17

    .line 795
    .line 796
    move v6, v7

    .line 797
    move-object v5, v8

    .line 798
    move-object v11, v9

    .line 799
    move v7, v13

    .line 800
    move-object v8, v14

    .line 801
    :goto_f
    :try_start_4
    check-cast v2, Laf2;
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 802
    .line 803
    const/4 v15, 0x0

    .line 804
    invoke-static {v8, v15}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 805
    .line 806
    .line 807
    invoke-static/range {v16 .. v16}, Lzi3;->f(Ljava/lang/String;)Z

    .line 808
    .line 809
    .line 810
    move-result v4

    .line 811
    if-eqz v4, :cond_12

    .line 812
    .line 813
    new-instance v4, Ljava/lang/StringBuilder;

    .line 814
    .line 815
    const-string v8, "CapturePipeline#torchApplyCapture: Locking 3A for capture done, result3A = "

    .line 816
    .line 817
    invoke-direct {v4, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 818
    .line 819
    .line 820
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 821
    .line 822
    .line 823
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 824
    .line 825
    .line 826
    move-result-object v2

    .line 827
    move-object/from16 v4, v16

    .line 828
    .line 829
    invoke-static {v4, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 830
    .line 831
    .line 832
    goto :goto_10

    .line 833
    :cond_12
    move-object/from16 v4, v16

    .line 834
    .line 835
    :goto_10
    move v2, v3

    .line 836
    move-object v8, v10

    .line 837
    move-object v10, v11

    .line 838
    move-object/from16 v11, p0

    .line 839
    .line 840
    goto/16 :goto_15

    .line 841
    .line 842
    :catchall_0
    move-exception v0

    .line 843
    move-object v1, v0

    .line 844
    goto :goto_11

    .line 845
    :catchall_1
    move-exception v0

    .line 846
    move-object v1, v0

    .line 847
    move-object v8, v14

    .line 848
    goto :goto_11

    .line 849
    :catchall_2
    move-exception v0

    .line 850
    move-object v1, v0

    .line 851
    move-object v8, v2

    .line 852
    :goto_11
    :try_start_5
    throw v1
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_3

    .line 853
    :catchall_3
    move-exception v0

    .line 854
    invoke-static {v8, v1}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 855
    .line 856
    .line 857
    throw v0

    .line 858
    :cond_13
    move-object v4, v12

    .line 859
    if-eqz v0, :cond_1a

    .line 860
    .line 861
    if-nez v7, :cond_15

    .line 862
    .line 863
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 864
    .line 865
    .line 866
    move-result v11

    .line 867
    if-eqz v11, :cond_14

    .line 868
    .line 869
    const-string v11, "CapturePipeline#torchApplyCapture: Locking 3A"

    .line 870
    .line 871
    invoke-static {v4, v11}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 872
    .line 873
    .line 874
    :cond_14
    const/4 v15, 0x0

    .line 875
    iput-object v15, v5, Lpy;->W:Ltx;

    .line 876
    .line 877
    iput-object v8, v5, Lpy;->X:Luy;

    .line 878
    .line 879
    iput-object v14, v5, Lpy;->Y:Ljava/util/List;

    .line 880
    .line 881
    iput-object v13, v5, Lpy;->Z:Ltx;

    .line 882
    .line 883
    iput v7, v5, Lpy;->b0:I

    .line 884
    .line 885
    iput-wide v9, v5, Lpy;->f0:J

    .line 886
    .line 887
    iput-boolean v2, v5, Lpy;->g0:Z

    .line 888
    .line 889
    iput-boolean v3, v5, Lpy;->c0:Z

    .line 890
    .line 891
    iput-boolean v1, v5, Lpy;->d0:Z

    .line 892
    .line 893
    iput-boolean v0, v5, Lpy;->e0:Z

    .line 894
    .line 895
    const/4 v11, 0x6

    .line 896
    iput v11, v5, Lpy;->j0:I

    .line 897
    .line 898
    const/4 v12, 0x1

    .line 899
    move-object/from16 v11, p0

    .line 900
    .line 901
    invoke-virtual {v11, v9, v10, v12, v5}, Luy;->l(JZLs60;)Ljava/lang/Object;

    .line 902
    .line 903
    .line 904
    move-result-object v5

    .line 905
    if-eq v5, v6, :cond_17

    .line 906
    .line 907
    move v6, v2

    .line 908
    move-object v5, v8

    .line 909
    move-object v8, v13

    .line 910
    move-object v10, v14

    .line 911
    :goto_12
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 912
    .line 913
    .line 914
    move-result v2

    .line 915
    if-eqz v2, :cond_19

    .line 916
    .line 917
    const-string v2, "CapturePipeline#torchApplyCapture: Locking 3A done"

    .line 918
    .line 919
    invoke-static {v4, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 920
    .line 921
    .line 922
    goto :goto_14

    .line 923
    :cond_15
    move-object/from16 v11, p0

    .line 924
    .line 925
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 926
    .line 927
    .line 928
    move-result v12

    .line 929
    if-eqz v12, :cond_16

    .line 930
    .line 931
    const-string v12, "CapturePipeline#torchApplyCapture: Awaiting 3A convergence"

    .line 932
    .line 933
    invoke-static {v4, v12}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 934
    .line 935
    .line 936
    :cond_16
    sget-object v12, Lqy;->X:Lqy;

    .line 937
    .line 938
    const/4 v15, 0x0

    .line 939
    iput-object v15, v5, Lpy;->W:Ltx;

    .line 940
    .line 941
    iput-object v8, v5, Lpy;->X:Luy;

    .line 942
    .line 943
    iput-object v14, v5, Lpy;->Y:Ljava/util/List;

    .line 944
    .line 945
    iput-object v13, v5, Lpy;->Z:Ltx;

    .line 946
    .line 947
    iput v7, v5, Lpy;->b0:I

    .line 948
    .line 949
    iput-wide v9, v5, Lpy;->f0:J

    .line 950
    .line 951
    iput-boolean v2, v5, Lpy;->g0:Z

    .line 952
    .line 953
    iput-boolean v3, v5, Lpy;->c0:Z

    .line 954
    .line 955
    iput-boolean v1, v5, Lpy;->d0:Z

    .line 956
    .line 957
    iput-boolean v0, v5, Lpy;->e0:Z

    .line 958
    .line 959
    const/4 v15, 0x7

    .line 960
    iput v15, v5, Lpy;->j0:I

    .line 961
    .line 962
    invoke-virtual {v11, v9, v10, v12, v5}, Luy;->r(JLkotlin/jvm/functions/Function1;Ls60;)Ljava/lang/Object;

    .line 963
    .line 964
    .line 965
    move-result-object v5

    .line 966
    if-ne v5, v6, :cond_18

    .line 967
    .line 968
    :cond_17
    return-object v6

    .line 969
    :cond_18
    move v6, v2

    .line 970
    move-object v5, v8

    .line 971
    move-object v8, v13

    .line 972
    move-object v10, v14

    .line 973
    :goto_13
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 974
    .line 975
    .line 976
    move-result v2

    .line 977
    if-eqz v2, :cond_19

    .line 978
    .line 979
    const-string v2, "CapturePipeline#torchApplyCapture: 3A convergence waiting done"

    .line 980
    .line 981
    invoke-static {v4, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 982
    .line 983
    .line 984
    :cond_19
    :goto_14
    move v2, v3

    .line 985
    goto :goto_15

    .line 986
    :cond_1a
    move-object/from16 v11, p0

    .line 987
    .line 988
    move v6, v2

    .line 989
    move v2, v3

    .line 990
    move-object v5, v8

    .line 991
    move-object v8, v13

    .line 992
    move-object v10, v14

    .line 993
    :goto_15
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 994
    .line 995
    .line 996
    move-result v3

    .line 997
    if-eqz v3, :cond_1b

    .line 998
    .line 999
    const-string v3, "CapturePipeline#List<PipelineTask>.invoke: PRE_CAPTURE completed"

    .line 1000
    .line 1001
    invoke-static {v4, v3}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 1002
    .line 1003
    .line 1004
    :cond_1b
    move v3, v6

    .line 1005
    move v6, v0

    .line 1006
    move-object v0, v5

    .line 1007
    move v5, v3

    .line 1008
    move v3, v1

    .line 1009
    goto :goto_16

    .line 1010
    :cond_1c
    move/from16 v13, p7

    .line 1011
    .line 1012
    move-object v11, v4

    .line 1013
    move-object v4, v12

    .line 1014
    move-object v10, v3

    .line 1015
    move v3, v7

    .line 1016
    move v6, v8

    .line 1017
    move v5, v13

    .line 1018
    move v7, v0

    .line 1019
    move-object v8, v1

    .line 1020
    move-object v0, v11

    .line 1021
    :goto_16
    sget-object v1, Lux;->X:Lux;

    .line 1022
    .line 1023
    invoke-interface {v10, v1}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 1024
    .line 1025
    .line 1026
    move-result v1

    .line 1027
    if-eqz v1, :cond_20

    .line 1028
    .line 1029
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 1030
    .line 1031
    .line 1032
    move-result v1

    .line 1033
    if-eqz v1, :cond_1d

    .line 1034
    .line 1035
    const-string v1, "CapturePipeline#List<PipelineTask>.invoke: starting MAIN_CAPTURE"

    .line 1036
    .line 1037
    invoke-static {v4, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 1038
    .line 1039
    .line 1040
    :cond_1d
    if-eqz v8, :cond_1f

    .line 1041
    .line 1042
    invoke-virtual {v0, v8}, Luy;->n(Ltx;)Ljava/util/ArrayList;

    .line 1043
    .line 1044
    .line 1045
    move-result-object v1

    .line 1046
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 1047
    .line 1048
    .line 1049
    move-result v8

    .line 1050
    if-eqz v8, :cond_1e

    .line 1051
    .line 1052
    const-string v8, "CapturePipeline#List<PipelineTask>.invoke: MAIN_CAPTURE completed"

    .line 1053
    .line 1054
    invoke-static {v4, v8}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 1055
    .line 1056
    .line 1057
    :cond_1e
    const/4 v15, 0x0

    .line 1058
    goto :goto_17

    .line 1059
    :cond_1f
    const-string v0, "Required value was null."

    .line 1060
    .line 1061
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 1062
    .line 1063
    .line 1064
    const/4 v15, 0x0

    .line 1065
    return-object v15

    .line 1066
    :cond_20
    const/4 v15, 0x0

    .line 1067
    invoke-static {v15}, Lhy3;->a(Ljava/lang/Object;)Lp30;

    .line 1068
    .line 1069
    .line 1070
    move-result-object v1

    .line 1071
    invoke-static {v1}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 1072
    .line 1073
    .line 1074
    move-result-object v1

    .line 1075
    :goto_17
    sget-object v4, Lux;->Y:Lux;

    .line 1076
    .line 1077
    invoke-interface {v10, v4}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 1078
    .line 1079
    .line 1080
    move-result v4

    .line 1081
    if-eqz v4, :cond_21

    .line 1082
    .line 1083
    iget-object v0, v0, Luy;->e:Ly33;

    .line 1084
    .line 1085
    iget-object v9, v0, Ly33;->e:Ln60;

    .line 1086
    .line 1087
    new-instance v0, Loy;

    .line 1088
    .line 1089
    move v8, v2

    .line 1090
    const/4 v2, 0x0

    .line 1091
    move-object v4, v11

    .line 1092
    invoke-direct/range {v0 .. v8}, Loy;-><init>(Ljava/util/List;Lq60;ZLuy;ZZIZ)V

    .line 1093
    .line 1094
    .line 1095
    const/4 v2, 0x3

    .line 1096
    invoke-static {v9, v15, v15, v0, v2}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 1097
    .line 1098
    .line 1099
    :cond_21
    return-object v1

    .line 1100
    nop

    .line 1101
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final p(Ltx;IILjava/util/List;Ls60;)Ljava/lang/Object;
    .locals 9

    .line 1
    instance-of v0, p5, Lry;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p5

    .line 6
    check-cast v0, Lry;

    .line 7
    .line 8
    iget v1, v0, Lry;->c0:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lry;->c0:I

    .line 18
    .line 19
    :goto_0
    move-object v6, v0

    .line 20
    goto :goto_1

    .line 21
    :cond_0
    new-instance v0, Lry;

    .line 22
    .line 23
    invoke-direct {v0, p0, p5}, Lry;-><init>(Luy;Ls60;)V

    .line 24
    .line 25
    .line 26
    goto :goto_0

    .line 27
    :goto_1
    iget-object p5, v6, Lry;->a0:Ljava/lang/Object;

    .line 28
    .line 29
    sget-object v0, Lq70;->W:Lq70;

    .line 30
    .line 31
    iget v1, v6, Lry;->c0:I

    .line 32
    .line 33
    const/4 v2, 0x3

    .line 34
    const/4 v3, 0x2

    .line 35
    const-string v4, "CXCP"

    .line 36
    .line 37
    const/4 v5, 0x1

    .line 38
    const/4 v7, 0x0

    .line 39
    if-eqz v1, :cond_3

    .line 40
    .line 41
    if-eq v1, v5, :cond_2

    .line 42
    .line 43
    if-eq v1, v3, :cond_1

    .line 44
    .line 45
    if-eq v1, v2, :cond_1

    .line 46
    .line 47
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 48
    .line 49
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    return-object v7

    .line 53
    :cond_1
    invoke-static {p5}, Lpw3;->c(Ljava/lang/Object;)V

    .line 54
    .line 55
    .line 56
    return-object p5

    .line 57
    :cond_2
    iget p3, v6, Lry;->Z:I

    .line 58
    .line 59
    iget p2, v6, Lry;->Y:I

    .line 60
    .line 61
    iget-object p4, v6, Lry;->X:Ljava/util/List;

    .line 62
    .line 63
    iget-object p1, v6, Lry;->W:Ltx;

    .line 64
    .line 65
    invoke-static {p5}, Lpw3;->c(Ljava/lang/Object;)V

    .line 66
    .line 67
    .line 68
    goto :goto_2

    .line 69
    :cond_3
    invoke-static {p5}, Lpw3;->c(Ljava/lang/Object;)V

    .line 70
    .line 71
    .line 72
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 73
    .line 74
    .line 75
    move-result p5

    .line 76
    if-eqz p5, :cond_4

    .line 77
    .line 78
    const-string p5, "CapturePipeline#torchAsFlashCapture"

    .line 79
    .line 80
    invoke-static {v4, p5}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 81
    .line 82
    .line 83
    :cond_4
    iget-object p5, p0, Luy;->l:Lxt2;

    .line 84
    .line 85
    invoke-virtual {p5}, Lxt2;->getValue()Ljava/lang/Object;

    .line 86
    .line 87
    .line 88
    move-result-object p5

    .line 89
    check-cast p5, Ljava/lang/Boolean;

    .line 90
    .line 91
    invoke-virtual {p5}, Ljava/lang/Boolean;->booleanValue()Z

    .line 92
    .line 93
    .line 94
    move-result p5

    .line 95
    if-eqz p5, :cond_7

    .line 96
    .line 97
    iput-object p1, v6, Lry;->W:Ltx;

    .line 98
    .line 99
    iput-object p4, v6, Lry;->X:Ljava/util/List;

    .line 100
    .line 101
    iput p2, v6, Lry;->Y:I

    .line 102
    .line 103
    iput p3, v6, Lry;->Z:I

    .line 104
    .line 105
    iput v5, v6, Lry;->c0:I

    .line 106
    .line 107
    invoke-virtual {p0, p3, v6}, Luy;->k(ILs60;)Ljava/lang/Object;

    .line 108
    .line 109
    .line 110
    move-result-object p5

    .line 111
    if-eq p5, v0, :cond_8

    .line 112
    .line 113
    :goto_2
    check-cast p5, Ljava/lang/Boolean;

    .line 114
    .line 115
    invoke-virtual {p5}, Ljava/lang/Boolean;->booleanValue()Z

    .line 116
    .line 117
    .line 118
    move-result p5

    .line 119
    if-eqz p5, :cond_7

    .line 120
    .line 121
    iget-object p5, p0, Luy;->g:Lb43;

    .line 122
    .line 123
    invoke-interface {p5}, Lb43;->d()Z

    .line 124
    .line 125
    .line 126
    move-result p5

    .line 127
    if-nez p5, :cond_6

    .line 128
    .line 129
    iget-object p5, p0, Luy;->d:Lh63;

    .line 130
    .line 131
    iget-object p5, p5, Lh63;->W:Lwb;

    .line 132
    .line 133
    iget p5, p5, Lwb;->a:I

    .line 134
    .line 135
    invoke-static {v4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 136
    .line 137
    .line 138
    move-result v1

    .line 139
    if-eqz v1, :cond_5

    .line 140
    .line 141
    new-instance v1, Ljava/lang/StringBuilder;

    .line 142
    .line 143
    const-string v2, "isInVideoUsage: videoUsage = "

    .line 144
    .line 145
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 146
    .line 147
    .line 148
    invoke-virtual {v1, p5}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 149
    .line 150
    .line 151
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 152
    .line 153
    .line 154
    move-result-object v1

    .line 155
    invoke-static {v4, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 156
    .line 157
    .line 158
    :cond_5
    if-gtz p5, :cond_6

    .line 159
    .line 160
    :goto_3
    move v8, v5

    .line 161
    goto :goto_4

    .line 162
    :cond_6
    const/4 v5, 0x0

    .line 163
    goto :goto_3

    .line 164
    :goto_4
    iput-object v7, v6, Lry;->W:Ltx;

    .line 165
    .line 166
    iput-object v7, v6, Lry;->X:Ljava/util/List;

    .line 167
    .line 168
    iput p2, v6, Lry;->Y:I

    .line 169
    .line 170
    iput p3, v6, Lry;->Z:I

    .line 171
    .line 172
    iput v3, v6, Lry;->c0:I

    .line 173
    .line 174
    const-wide v3, 0x12a05f200L

    .line 175
    .line 176
    .line 177
    .line 178
    .line 179
    move-object v1, p0

    .line 180
    move-object v5, p1

    .line 181
    move v2, p2

    .line 182
    move-object v7, p4

    .line 183
    invoke-virtual/range {v1 .. v8}, Luy;->o(IJLtx;Ls60;Ljava/util/List;Z)Ljava/lang/Object;

    .line 184
    .line 185
    .line 186
    move-result-object p0

    .line 187
    if-eq p0, v0, :cond_8

    .line 188
    .line 189
    return-object p0

    .line 190
    :cond_7
    move-object v1, p0

    .line 191
    iput-object v7, v6, Lry;->W:Ltx;

    .line 192
    .line 193
    iput-object v7, v6, Lry;->X:Ljava/util/List;

    .line 194
    .line 195
    iput p2, v6, Lry;->Y:I

    .line 196
    .line 197
    iput p3, v6, Lry;->Z:I

    .line 198
    .line 199
    iput v2, v6, Lry;->c0:I

    .line 200
    .line 201
    invoke-virtual {v1, p1, p2, p4, v6}, Luy;->f(Ltx;ILjava/util/List;Ls60;)Ljava/lang/Object;

    .line 202
    .line 203
    .line 204
    move-result-object p0

    .line 205
    if-ne p0, v0, :cond_9

    .line 206
    .line 207
    :cond_8
    return-object v0

    .line 208
    :cond_9
    return-object p0
.end method

.method public final q(JLs60;)Ljava/lang/Object;
    .locals 9

    .line 1
    instance-of v0, p3, Lsy;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p3

    .line 6
    check-cast v0, Lsy;

    .line 7
    .line 8
    iget v1, v0, Lsy;->a0:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lsy;->a0:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lsy;

    .line 21
    .line 22
    invoke-direct {v0, p0, p3}, Lsy;-><init>(Luy;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p3, v0, Lsy;->Y:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lsy;->a0:I

    .line 28
    .line 29
    const/4 v2, 0x3

    .line 30
    const/4 v3, 0x2

    .line 31
    const/4 v4, 0x1

    .line 32
    const/4 v5, 0x0

    .line 33
    sget-object v6, Lq70;->W:Lq70;

    .line 34
    .line 35
    if-eqz v1, :cond_4

    .line 36
    .line 37
    if-eq v1, v4, :cond_3

    .line 38
    .line 39
    if-eq v1, v3, :cond_2

    .line 40
    .line 41
    if-ne v1, v2, :cond_1

    .line 42
    .line 43
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 44
    .line 45
    .line 46
    return-object p3

    .line 47
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 48
    .line 49
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    return-object v5

    .line 53
    :cond_2
    iget p0, v0, Lsy;->W:I

    .line 54
    .line 55
    int-to-long p0, p0

    .line 56
    iget-object p2, v0, Lsy;->X:Ljava/lang/AutoCloseable;

    .line 57
    .line 58
    :try_start_0
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 59
    .line 60
    .line 61
    goto :goto_2

    .line 62
    :cond_3
    iget p0, v0, Lsy;->W:I

    .line 63
    .line 64
    int-to-long p1, p0

    .line 65
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 66
    .line 67
    .line 68
    goto :goto_1

    .line 69
    :cond_4
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 70
    .line 71
    .line 72
    iget-object p0, p0, Luy;->j:Lo23;

    .line 73
    .line 74
    invoke-virtual {p0}, Lo23;->a()Lrs;

    .line 75
    .line 76
    .line 77
    move-result-object p0

    .line 78
    long-to-int p3, p1

    .line 79
    iput p3, v0, Lsy;->W:I

    .line 80
    .line 81
    iput v4, v0, Lsy;->a0:I

    .line 82
    .line 83
    invoke-virtual {p0, v0}, Lrs;->e(Lq60;)Ljava/lang/Object;

    .line 84
    .line 85
    .line 86
    move-result-object p3

    .line 87
    if-eq p3, v6, :cond_5

    .line 88
    .line 89
    :goto_1
    move-object p0, p3

    .line 90
    check-cast p0, Ljava/lang/AutoCloseable;

    .line 91
    .line 92
    :try_start_1
    move-object p3, p0

    .line 93
    check-cast p3, Lus;

    .line 94
    .line 95
    iput-object p0, v0, Lsy;->X:Ljava/lang/AutoCloseable;

    .line 96
    .line 97
    long-to-int v1, p1

    .line 98
    iput v1, v0, Lsy;->W:I

    .line 99
    .line 100
    iput v3, v0, Lsy;->a0:I

    .line 101
    .line 102
    const/16 v1, 0x1d

    .line 103
    .line 104
    invoke-static {p3, p1, p2, v1}, Lus;->s(Lus;JI)Lp30;

    .line 105
    .line 106
    .line 107
    move-result-object p3
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 108
    if-eq p3, v6, :cond_5

    .line 109
    .line 110
    move-wide v7, p1

    .line 111
    move-object p2, p0

    .line 112
    move-wide p0, v7

    .line 113
    :goto_2
    :try_start_2
    check-cast p3, Lad0;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 114
    .line 115
    invoke-static {p2, v5}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 116
    .line 117
    .line 118
    iput-object v5, v0, Lsy;->X:Ljava/lang/AutoCloseable;

    .line 119
    .line 120
    long-to-int p0, p0

    .line 121
    iput p0, v0, Lsy;->W:I

    .line 122
    .line 123
    iput v2, v0, Lsy;->a0:I

    .line 124
    .line 125
    invoke-interface {p3, v0}, Lad0;->K(Lq60;)Ljava/lang/Object;

    .line 126
    .line 127
    .line 128
    move-result-object p0

    .line 129
    if-ne p0, v6, :cond_6

    .line 130
    .line 131
    :cond_5
    return-object v6

    .line 132
    :cond_6
    return-object p0

    .line 133
    :catchall_0
    move-exception p0

    .line 134
    goto :goto_3

    .line 135
    :catchall_1
    move-exception p1

    .line 136
    move-object p2, p0

    .line 137
    move-object p0, p1

    .line 138
    :goto_3
    :try_start_3
    throw p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 139
    :catchall_2
    move-exception p1

    .line 140
    invoke-static {p2, p0}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 141
    .line 142
    .line 143
    throw p1
.end method

.method public final r(JLkotlin/jvm/functions/Function1;Ls60;)Ljava/lang/Object;
    .locals 9

    .line 1
    instance-of v0, p4, Lty;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p4

    .line 6
    check-cast v0, Lty;

    .line 7
    .line 8
    iget v1, v0, Lty;->Z:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lty;->Z:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lty;

    .line 21
    .line 22
    invoke-direct {v0, p0, p4}, Lty;-><init>(Luy;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p4, v0, Lty;->X:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lty;->Z:I

    .line 28
    .line 29
    iget-object v2, p0, Luy;->f:Lm30;

    .line 30
    .line 31
    const/4 v3, 0x1

    .line 32
    const/4 v4, 0x0

    .line 33
    if-eqz v1, :cond_2

    .line 34
    .line 35
    if-ne v1, v3, :cond_1

    .line 36
    .line 37
    iget-object p0, v0, Lty;->W:Lef2;

    .line 38
    .line 39
    invoke-static {p4}, Lpw3;->c(Ljava/lang/Object;)V

    .line 40
    .line 41
    .line 42
    goto :goto_1

    .line 43
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 44
    .line 45
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    return-object v4

    .line 49
    :cond_2
    invoke-static {p4}, Lpw3;->c(Ljava/lang/Object;)V

    .line 50
    .line 51
    .line 52
    new-instance p4, Lef2;

    .line 53
    .line 54
    invoke-direct {p4, p1, p2, p3}, Lef2;-><init>(JLkotlin/jvm/functions/Function1;)V

    .line 55
    .line 56
    .line 57
    iget-object p3, p0, Luy;->e:Ly33;

    .line 58
    .line 59
    iget-object v1, p3, Ly33;->d:Lx33;

    .line 60
    .line 61
    invoke-virtual {v2, p4, v1}, Lm30;->a(Lfd2;Ljava/util/concurrent/Executor;)V

    .line 62
    .line 63
    .line 64
    iget-object p3, p3, Ly33;->e:Ln60;

    .line 65
    .line 66
    new-instance v1, Lmn;

    .line 67
    .line 68
    const/4 v5, 0x4

    .line 69
    invoke-direct {v1, p4, p0, v4, v5}, Lmn;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 70
    .line 71
    .line 72
    const/4 p0, 0x3

    .line 73
    invoke-static {p3, v4, v4, v1, p0}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 74
    .line 75
    .line 76
    const-wide/32 v6, 0xf4240

    .line 77
    .line 78
    .line 79
    div-long/2addr p1, v6

    .line 80
    new-instance p0, Lt2;

    .line 81
    .line 82
    invoke-direct {p0, p4, v4, v5}, Lt2;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 83
    .line 84
    .line 85
    iput-object p4, v0, Lty;->W:Lef2;

    .line 86
    .line 87
    iput v3, v0, Lty;->Z:I

    .line 88
    .line 89
    invoke-static {p1, p2, p0, v0}, Lvy3;->d(JLkotlin/jvm/functions/Function2;Ls60;)Ljava/lang/Object;

    .line 90
    .line 91
    .line 92
    move-result-object p0

    .line 93
    sget-object p1, Lq70;->W:Lq70;

    .line 94
    .line 95
    if-ne p0, p1, :cond_3

    .line 96
    .line 97
    return-object p1

    .line 98
    :cond_3
    move-object v8, p4

    .line 99
    move-object p4, p0

    .line 100
    move-object p0, v8

    .line 101
    :goto_1
    move-object p1, p4

    .line 102
    check-cast p1, Lsx0;

    .line 103
    .line 104
    if-nez p1, :cond_4

    .line 105
    .line 106
    invoke-virtual {v2, p0}, Lm30;->b(Lfd2;)V

    .line 107
    .line 108
    .line 109
    :cond_4
    return-object p4
.end method
