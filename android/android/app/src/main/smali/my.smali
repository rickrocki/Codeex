.class public final Lmy;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public X:B

.field public Y:Ljava/lang/Object;

.field public final synthetic Z:Ljava/lang/Object;

.field public final synthetic a0:Ljava/io/Serializable;

.field public b0:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Lnf2;Ljava/lang/String;Lcp;Lq60;)V
    .locals 1

    const/4 v0, 0x1

    iput-byte v0, p0, Lmy;->W:B

    .line 15
    iput-object p1, p0, Lmy;->Z:Ljava/lang/Object;

    iput-object p2, p0, Lmy;->a0:Ljava/io/Serializable;

    iput-object p3, p0, Lmy;->b0:Ljava/lang/Object;

    const/4 p1, 0x2

    invoke-direct {p0, p1, p4}, Lht2;-><init>(ILq60;)V

    return-void
.end method

.method public constructor <init>(Lq60;Luy;Ljava/util/ArrayList;Ljava/util/ArrayList;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-byte v0, p0, Lmy;->W:B

    .line 3
    .line 4
    iput-object p2, p0, Lmy;->Y:Ljava/lang/Object;

    .line 5
    .line 6
    iput-object p3, p0, Lmy;->Z:Ljava/lang/Object;

    .line 7
    .line 8
    iput-object p4, p0, Lmy;->a0:Ljava/io/Serializable;

    .line 9
    .line 10
    const/4 p2, 0x2

    .line 11
    invoke-direct {p0, p2, p1}, Lht2;-><init>(ILq60;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 2

    .line 1
    iget-byte p1, p0, Lmy;->W:B

    .line 2
    .line 3
    iget-object v0, p0, Lmy;->a0:Ljava/io/Serializable;

    .line 4
    .line 5
    iget-object v1, p0, Lmy;->Z:Ljava/lang/Object;

    .line 6
    .line 7
    packed-switch p1, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    new-instance p1, Lmy;

    .line 11
    .line 12
    check-cast v1, Lnf2;

    .line 13
    .line 14
    check-cast v0, Ljava/lang/String;

    .line 15
    .line 16
    iget-object p0, p0, Lmy;->b0:Ljava/lang/Object;

    .line 17
    .line 18
    check-cast p0, Lcp;

    .line 19
    .line 20
    invoke-direct {p1, v1, v0, p0, p2}, Lmy;-><init>(Lnf2;Ljava/lang/String;Lcp;Lq60;)V

    .line 21
    .line 22
    .line 23
    return-object p1

    .line 24
    :pswitch_0
    new-instance p1, Lmy;

    .line 25
    .line 26
    iget-object p0, p0, Lmy;->Y:Ljava/lang/Object;

    .line 27
    .line 28
    check-cast p0, Luy;

    .line 29
    .line 30
    check-cast v1, Ljava/util/ArrayList;

    .line 31
    .line 32
    check-cast v0, Ljava/util/ArrayList;

    .line 33
    .line 34
    invoke-direct {p1, p2, p0, v1, v0}, Lmy;-><init>(Lq60;Luy;Ljava/util/ArrayList;Ljava/util/ArrayList;)V

    .line 35
    .line 36
    .line 37
    return-object p1

    .line 38
    nop

    .line 39
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lmy;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    check-cast p1, Lp70;

    .line 6
    .line 7
    check-cast p2, Lq60;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    invoke-virtual {p0, p1, p2}, Lmy;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Lmy;

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Lmy;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :pswitch_0
    invoke-virtual {p0, p1, p2}, Lmy;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    check-cast p0, Lmy;

    .line 28
    .line 29
    invoke-virtual {p0, v1}, Lmy;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    return-object p0

    .line 34
    nop

    .line 35
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 15

    .line 1
    iget-byte v0, p0, Lmy;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lmy;->Z:Ljava/lang/Object;

    .line 4
    .line 5
    const-string v2, "call to \'resume\' before \'invoke\' with coroutine"

    .line 6
    .line 7
    sget-object v6, Lq70;->W:Lq70;

    .line 8
    .line 9
    const/4 v7, 0x2

    .line 10
    const-string v8, "CXCP"

    .line 11
    .line 12
    const/4 v3, 0x1

    .line 13
    iget-object v4, p0, Lmy;->a0:Ljava/io/Serializable;

    .line 14
    .line 15
    const/4 v9, 0x0

    .line 16
    packed-switch v0, :pswitch_data_0

    .line 17
    .line 18
    .line 19
    move-object v10, v4

    .line 20
    check-cast v10, Ljava/lang/String;

    .line 21
    .line 22
    iget-byte v0, p0, Lmy;->X:B

    .line 23
    .line 24
    const-string v11, "!"

    .line 25
    .line 26
    const-string v12, "Failed to open "

    .line 27
    .line 28
    if-eqz v0, :cond_2

    .line 29
    .line 30
    if-eq v0, v3, :cond_1

    .line 31
    .line 32
    if-ne v0, v7, :cond_0

    .line 33
    .line 34
    iget-object v0, p0, Lmy;->Y:Ljava/lang/Object;

    .line 35
    .line 36
    check-cast v0, Lb5;

    .line 37
    .line 38
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 39
    .line 40
    .line 41
    move-object/from16 v1, p1

    .line 42
    .line 43
    goto :goto_1

    .line 44
    :cond_0
    invoke-static {v2}, Lyt2;->d(Ljava/lang/String;)V

    .line 45
    .line 46
    .line 47
    move-object v6, v9

    .line 48
    goto/16 :goto_2

    .line 49
    .line 50
    :cond_1
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 51
    .line 52
    .line 53
    move-object/from16 v0, p1

    .line 54
    .line 55
    goto :goto_0

    .line 56
    :cond_2
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 57
    .line 58
    .line 59
    move-object v0, v1

    .line 60
    check-cast v0, Lnf2;

    .line 61
    .line 62
    move-object v1, v4

    .line 63
    check-cast v1, Ljava/lang/String;

    .line 64
    .line 65
    iget-object v2, p0, Lmy;->b0:Ljava/lang/Object;

    .line 66
    .line 67
    check-cast v2, Lcp;

    .line 68
    .line 69
    iput-byte v3, p0, Lmy;->X:B

    .line 70
    .line 71
    new-instance v4, Lbb2;

    .line 72
    .line 73
    invoke-direct {v4, v3}, Lbb2;-><init>(B)V

    .line 74
    .line 75
    .line 76
    move-object v3, v4

    .line 77
    new-instance v4, Lp30;

    .line 78
    .line 79
    invoke-direct {v4}, Lp30;-><init>()V

    .line 80
    .line 81
    .line 82
    move-object v5, p0

    .line 83
    invoke-virtual/range {v0 .. v5}, Lnf2;->b(Ljava/lang/String;Lcp;Lkotlin/jvm/functions/Function1;Lad0;Ls60;)Ljava/lang/Object;

    .line 84
    .line 85
    .line 86
    move-result-object v0

    .line 87
    if-eq v0, v6, :cond_5

    .line 88
    .line 89
    :goto_0
    check-cast v0, Lxz1;

    .line 90
    .line 91
    iget-object v0, v0, Lxz1;->a:Lb5;

    .line 92
    .line 93
    if-nez v0, :cond_3

    .line 94
    .line 95
    invoke-static {v10}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 96
    .line 97
    .line 98
    move-result-object v0

    .line 99
    new-instance v1, Ljava/lang/StringBuilder;

    .line 100
    .line 101
    invoke-direct {v1, v12}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 102
    .line 103
    .line 104
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 105
    .line 106
    .line 107
    invoke-virtual {v1, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 108
    .line 109
    .line 110
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 111
    .line 112
    .line 113
    move-result-object v0

    .line 114
    invoke-static {v8, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 115
    .line 116
    .line 117
    new-instance v6, Lig;

    .line 118
    .line 119
    invoke-direct {v6, v9, v9}, Lig;-><init>(Lzr;Lb5;)V

    .line 120
    .line 121
    .line 122
    goto :goto_2

    .line 123
    :cond_3
    iget-object v1, v0, Lb5;->v:Lso2;

    .line 124
    .line 125
    new-instance v2, Ls2;

    .line 126
    .line 127
    const/4 v3, 0x4

    .line 128
    invoke-direct {v2, v7, v9, v3}, Ls2;-><init>(ILq60;B)V

    .line 129
    .line 130
    .line 131
    iput-object v0, p0, Lmy;->Y:Ljava/lang/Object;

    .line 132
    .line 133
    iput-byte v7, p0, Lmy;->X:B

    .line 134
    .line 135
    invoke-static {v1, v2, p0}, Ld14;->b(Lit0;Lkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 136
    .line 137
    .line 138
    move-result-object v1

    .line 139
    if-eq v1, v6, :cond_5

    .line 140
    .line 141
    :goto_1
    check-cast v1, Lcv;

    .line 142
    .line 143
    instance-of v2, v1, Lhv;

    .line 144
    .line 145
    if-eqz v2, :cond_4

    .line 146
    .line 147
    invoke-static {v10}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 148
    .line 149
    .line 150
    move-result-object v2

    .line 151
    const-string v3, " opened successfully."

    .line 152
    .line 153
    invoke-virtual {v2, v3}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 154
    .line 155
    .line 156
    move-result-object v2

    .line 157
    invoke-static {v8, v2}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 158
    .line 159
    .line 160
    new-instance v6, Lig;

    .line 161
    .line 162
    check-cast v1, Lhv;

    .line 163
    .line 164
    iget-object v1, v1, Lhv;->a:Lzr;

    .line 165
    .line 166
    invoke-direct {v6, v1, v0}, Lig;-><init>(Lzr;Lb5;)V

    .line 167
    .line 168
    .line 169
    goto :goto_2

    .line 170
    :cond_4
    invoke-static {v10}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 171
    .line 172
    .line 173
    move-result-object v0

    .line 174
    new-instance v1, Ljava/lang/StringBuilder;

    .line 175
    .line 176
    invoke-direct {v1, v12}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 177
    .line 178
    .line 179
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 180
    .line 181
    .line 182
    invoke-virtual {v1, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 183
    .line 184
    .line 185
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 186
    .line 187
    .line 188
    move-result-object v0

    .line 189
    invoke-static {v8, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 190
    .line 191
    .line 192
    new-instance v6, Lig;

    .line 193
    .line 194
    invoke-direct {v6, v9, v9}, Lig;-><init>(Lzr;Lb5;)V

    .line 195
    .line 196
    .line 197
    :cond_5
    :goto_2
    return-object v6

    .line 198
    :pswitch_0
    check-cast v1, Ljava/util/ArrayList;

    .line 199
    .line 200
    iget-object v0, p0, Lmy;->Y:Ljava/lang/Object;

    .line 201
    .line 202
    check-cast v0, Luy;

    .line 203
    .line 204
    check-cast v4, Ljava/util/ArrayList;

    .line 205
    .line 206
    const-string v10, "CapturePipeline#submitRequestInternal: Submitting "

    .line 207
    .line 208
    iget-byte v11, p0, Lmy;->X:B

    .line 209
    .line 210
    sget-object v12, Ln13;->a:Ln13;

    .line 211
    .line 212
    const/4 v13, 0x3

    .line 213
    if-eqz v11, :cond_a

    .line 214
    .line 215
    if-eq v11, v3, :cond_9

    .line 216
    .line 217
    if-eq v11, v7, :cond_8

    .line 218
    .line 219
    if-ne v11, v13, :cond_7

    .line 220
    .line 221
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 222
    .line 223
    .line 224
    :cond_6
    move-object v6, v12

    .line 225
    goto/16 :goto_6

    .line 226
    .line 227
    :cond_7
    invoke-static {v2}, Lyt2;->d(Ljava/lang/String;)V

    .line 228
    .line 229
    .line 230
    move-object v6, v9

    .line 231
    goto/16 :goto_6

    .line 232
    .line 233
    :cond_8
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 234
    .line 235
    .line 236
    goto :goto_4

    .line 237
    :cond_9
    iget-object v2, p0, Lmy;->b0:Ljava/lang/Object;

    .line 238
    .line 239
    check-cast v2, Lmc2;

    .line 240
    .line 241
    :try_start_0
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catch Ljava/util/concurrent/CancellationException; {:try_start_0 .. :try_end_0} :catch_0

    .line 242
    .line 243
    .line 244
    move-object/from16 v3, p1

    .line 245
    .line 246
    goto :goto_3

    .line 247
    :cond_a
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 248
    .line 249
    .line 250
    invoke-static {v8}, Lzi3;->f(Ljava/lang/String;)Z

    .line 251
    .line 252
    .line 253
    move-result v2

    .line 254
    if-eqz v2, :cond_b

    .line 255
    .line 256
    const-string v2, "CapturePipeline#submitRequestInternal: Acquiring session for submitting requests"

    .line 257
    .line 258
    invoke-static {v8, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 259
    .line 260
    .line 261
    :cond_b
    new-instance v2, Lmc2;

    .line 262
    .line 263
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 264
    .line 265
    .line 266
    :try_start_1
    iget-object v11, v0, Luy;->j:Lo23;

    .line 267
    .line 268
    invoke-virtual {v11}, Lo23;->a()Lrs;

    .line 269
    .line 270
    .line 271
    move-result-object v11

    .line 272
    iput-object v2, p0, Lmy;->b0:Ljava/lang/Object;

    .line 273
    .line 274
    iput-byte v3, p0, Lmy;->X:B

    .line 275
    .line 276
    invoke-virtual {v11, p0}, Lrs;->e(Lq60;)Ljava/lang/Object;

    .line 277
    .line 278
    .line 279
    move-result-object v3

    .line 280
    if-eq v3, v6, :cond_10

    .line 281
    .line 282
    :goto_3
    check-cast v3, Ljava/lang/AutoCloseable;
    :try_end_1
    .catch Ljava/util/concurrent/CancellationException; {:try_start_1 .. :try_end_1} :catch_0

    .line 283
    .line 284
    :try_start_2
    move-object v11, v3

    .line 285
    check-cast v11, Lus;

    .line 286
    .line 287
    invoke-static {v4}, Ltx3;->b(Ljava/util/ArrayList;)Z

    .line 288
    .line 289
    .line 290
    move-result v14

    .line 291
    iput-boolean v14, v2, Lmc2;->W:Z

    .line 292
    .line 293
    if-eqz v14, :cond_c

    .line 294
    .line 295
    invoke-virtual {v11}, Lus;->o()V

    .line 296
    .line 297
    .line 298
    :cond_c
    invoke-static {v8}, Lzi3;->f(Ljava/lang/String;)Z

    .line 299
    .line 300
    .line 301
    move-result v14

    .line 302
    if-eqz v14, :cond_d

    .line 303
    .line 304
    new-instance v14, Ljava/lang/StringBuilder;

    .line 305
    .line 306
    invoke-direct {v14, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 307
    .line 308
    .line 309
    invoke-virtual {v14, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 310
    .line 311
    .line 312
    invoke-virtual {v14}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 313
    .line 314
    .line 315
    move-result-object v10

    .line 316
    invoke-static {v8, v10}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 317
    .line 318
    .line 319
    :cond_d
    invoke-virtual {v11, v4}, Lus;->p(Ljava/util/ArrayList;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 320
    .line 321
    .line 322
    :try_start_3
    invoke-static {v3, v9}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V
    :try_end_3
    .catch Ljava/util/concurrent/CancellationException; {:try_start_3 .. :try_end_3} :catch_0

    .line 323
    .line 324
    .line 325
    iget-boolean v2, v2, Lmc2;->W:Z

    .line 326
    .line 327
    if-eqz v2, :cond_6

    .line 328
    .line 329
    iput-object v9, p0, Lmy;->b0:Ljava/lang/Object;

    .line 330
    .line 331
    iput-byte v7, p0, Lmy;->X:B

    .line 332
    .line 333
    invoke-static {v1, p0}, Llv3;->h(Ljava/util/Collection;Lq60;)Ljava/lang/Object;

    .line 334
    .line 335
    .line 336
    move-result-object v1

    .line 337
    if-eq v1, v6, :cond_10

    .line 338
    .line 339
    :goto_4
    iget-object v0, v0, Luy;->m:Lxt2;

    .line 340
    .line 341
    invoke-virtual {v0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 342
    .line 343
    .line 344
    move-result-object v0

    .line 345
    check-cast v0, Lj33;

    .line 346
    .line 347
    iput-object v9, p0, Lmy;->b0:Ljava/lang/Object;

    .line 348
    .line 349
    iput-byte v13, p0, Lmy;->X:B

    .line 350
    .line 351
    invoke-virtual {v0, p0}, Lj33;->a(Ls60;)Ljava/lang/Object;

    .line 352
    .line 353
    .line 354
    move-result-object v0

    .line 355
    if-eq v0, v6, :cond_e

    .line 356
    .line 357
    move-object v0, v12

    .line 358
    :cond_e
    if-ne v0, v6, :cond_6

    .line 359
    .line 360
    goto :goto_6

    .line 361
    :catchall_0
    move-exception v0

    .line 362
    move-object v2, v0

    .line 363
    :try_start_4
    throw v2
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 364
    :catchall_1
    move-exception v0

    .line 365
    :try_start_5
    invoke-static {v3, v2}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 366
    .line 367
    .line 368
    throw v0
    :try_end_5
    .catch Ljava/util/concurrent/CancellationException; {:try_start_5 .. :try_end_5} :catch_0

    .line 369
    :catch_0
    invoke-static {}, Lzi3;->h()Z

    .line 370
    .line 371
    .line 372
    move-result v0

    .line 373
    if-eqz v0, :cond_f

    .line 374
    .line 375
    const-string v0, "CapturePipeline#submitRequestInternal: CameraGraph.Session could not be acquired, requests may need re-submission"

    .line 376
    .line 377
    invoke-static {v8, v0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 378
    .line 379
    .line 380
    :cond_f
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 381
    .line 382
    .line 383
    move-result v0

    .line 384
    const/4 v2, 0x0

    .line 385
    :goto_5
    if-ge v2, v0, :cond_6

    .line 386
    .line 387
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 388
    .line 389
    .line 390
    move-result-object v3

    .line 391
    add-int/lit8 v2, v2, 0x1

    .line 392
    .line 393
    check-cast v3, Lp30;

    .line 394
    .line 395
    new-instance v4, Lcc1;

    .line 396
    .line 397
    const-string v5, "Capture request is cancelled because camera is closed"

    .line 398
    .line 399
    invoke-direct {v4, v5, v13, v9}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 400
    .line 401
    .line 402
    invoke-virtual {v3, v4}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 403
    .line 404
    .line 405
    goto :goto_5

    .line 406
    :cond_10
    :goto_6
    return-object v6

    .line 407
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
