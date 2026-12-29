.class public final Llz;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Ljava/lang/Object;

.field public final synthetic Z:Ljava/lang/Object;

.field public final synthetic a0:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 16
    iput-byte p5, p0, Llz;->W:B

    iput-object p1, p0, Llz;->X:Ljava/lang/Object;

    iput-object p2, p0, Llz;->Y:Ljava/lang/Object;

    iput-object p3, p0, Llz;->Z:Ljava/lang/Object;

    iput-object p4, p0, Llz;->a0:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public constructor <init>(Lnu0;Lmz;Ldr1;Lwq1;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-byte v0, p0, Llz;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Llz;->a0:Ljava/lang/Object;

    .line 8
    .line 9
    iput-object p2, p0, Llz;->X:Ljava/lang/Object;

    .line 10
    .line 11
    iput-object p3, p0, Llz;->Y:Ljava/lang/Object;

    .line 12
    .line 13
    iput-object p4, p0, Llz;->Z:Ljava/lang/Object;

    .line 14
    .line 15
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 21

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-byte v1, v0, Llz;->W:B

    .line 4
    .line 5
    const/4 v2, 0x4

    .line 6
    const-string v3, "NA"

    .line 7
    .line 8
    iget-object v4, v0, Llz;->a0:Ljava/lang/Object;

    .line 9
    .line 10
    iget-object v5, v0, Llz;->Z:Ljava/lang/Object;

    .line 11
    .line 12
    iget-object v6, v0, Llz;->Y:Ljava/lang/Object;

    .line 13
    .line 14
    iget-object v0, v0, Llz;->X:Ljava/lang/Object;

    .line 15
    .line 16
    packed-switch v1, :pswitch_data_0

    .line 17
    .line 18
    .line 19
    check-cast v0, Lt14;

    .line 20
    .line 21
    check-cast v6, Ltk2;

    .line 22
    .line 23
    check-cast v5, Lp14;

    .line 24
    .line 25
    check-cast v4, Lcom/google/mlkit/common/model/RemoteModel;

    .line 26
    .line 27
    sget-object v1, Ltw3;->T1:Ltw3;

    .line 28
    .line 29
    iget-object v7, v6, Ltk2;->X:Ljava/lang/Object;

    .line 30
    .line 31
    check-cast v7, Ll8;

    .line 32
    .line 33
    iput-object v1, v7, Ll8;->X:Ljava/lang/Object;

    .line 34
    .line 35
    iget-object v1, v0, Lt14;->e:Ljv2;

    .line 36
    .line 37
    invoke-virtual {v1}, Ljv2;->h()Z

    .line 38
    .line 39
    .line 40
    move-result v8

    .line 41
    if-eqz v8, :cond_0

    .line 42
    .line 43
    invoke-virtual {v1}, Ljv2;->e()Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    move-result-object v1

    .line 47
    check-cast v1, Ljava/lang/String;

    .line 48
    .line 49
    goto :goto_0

    .line 50
    :cond_0
    iget-object v1, v0, Lt14;->g:Ljava/lang/String;

    .line 51
    .line 52
    sget-object v8, Ltk1;->c:Ltk1;

    .line 53
    .line 54
    invoke-virtual {v8, v1}, Ltk1;->a(Ljava/lang/String;)Ljava/lang/String;

    .line 55
    .line 56
    .line 57
    move-result-object v1

    .line 58
    :goto_0
    invoke-virtual {v0, v3, v1}, Lt14;->c(Ljava/lang/String;Ljava/lang/String;)Lp04;

    .line 59
    .line 60
    .line 61
    move-result-object v1

    .line 62
    iput-object v1, v6, Ltk2;->Y:Ljava/lang/Object;

    .line 63
    .line 64
    iget-object v1, v0, Lt14;->d:Lcom/google/mlkit/common/sdkinternal/SharedPrefManager;

    .line 65
    .line 66
    sget-object v3, Ly14;->a:Lx01;

    .line 67
    .line 68
    iget-object v8, v5, Lp14;->d:Lcom/google/mlkit/common/sdkinternal/ModelType;

    .line 69
    .line 70
    invoke-virtual {v4}, Lcom/google/mlkit/common/model/RemoteModel;->getModelHash()Ljava/lang/String;

    .line 71
    .line 72
    .line 73
    move-result-object v9

    .line 74
    new-instance v10, Ll13;

    .line 75
    .line 76
    invoke-direct {v10}, Ljava/lang/Object;-><init>()V

    .line 77
    .line 78
    .line 79
    new-instance v11, Lpe;

    .line 80
    .line 81
    invoke-direct {v11}, Ljava/lang/Object;-><init>()V

    .line 82
    .line 83
    .line 84
    invoke-virtual {v4}, Lcom/google/mlkit/common/model/RemoteModel;->getModelNameForBackend()Ljava/lang/String;

    .line 85
    .line 86
    .line 87
    move-result-object v12

    .line 88
    iput-object v12, v11, Lpe;->W:Ljava/lang/Object;

    .line 89
    .line 90
    sget-object v12, Lcx3;->X:Lcx3;

    .line 91
    .line 92
    iput-object v12, v11, Lpe;->Y:Ljava/lang/Object;

    .line 93
    .line 94
    if-nez v9, :cond_1

    .line 95
    .line 96
    const-string v9, ""

    .line 97
    .line 98
    :cond_1
    iput-object v9, v11, Lpe;->X:Ljava/lang/Object;

    .line 99
    .line 100
    invoke-virtual {v8}, Ljava/lang/Enum;->ordinal()I

    .line 101
    .line 102
    .line 103
    move-result v8

    .line 104
    const/4 v9, 0x2

    .line 105
    if-eq v8, v9, :cond_4

    .line 106
    .line 107
    if-eq v8, v2, :cond_3

    .line 108
    .line 109
    const/4 v2, 0x5

    .line 110
    if-eq v8, v2, :cond_2

    .line 111
    .line 112
    sget-object v2, Lbx3;->X:Lbx3;

    .line 113
    .line 114
    goto :goto_1

    .line 115
    :cond_2
    sget-object v2, Lbx3;->a0:Lbx3;

    .line 116
    .line 117
    goto :goto_1

    .line 118
    :cond_3
    sget-object v2, Lbx3;->Y:Lbx3;

    .line 119
    .line 120
    goto :goto_1

    .line 121
    :cond_4
    sget-object v2, Lbx3;->Z:Lbx3;

    .line 122
    .line 123
    :goto_1
    iput-object v2, v11, Lpe;->Z:Ljava/lang/Object;

    .line 124
    .line 125
    new-instance v2, Ldx3;

    .line 126
    .line 127
    invoke-direct {v2, v11}, Ldx3;-><init>(Lpe;)V

    .line 128
    .line 129
    .line 130
    iput-object v2, v10, Ll13;->W:Ljava/lang/Object;

    .line 131
    .line 132
    new-instance v2, Lfx3;

    .line 133
    .line 134
    invoke-direct {v2, v10}, Lfx3;-><init>(Ll13;)V

    .line 135
    .line 136
    .line 137
    new-instance v8, Ll8;

    .line 138
    .line 139
    invoke-direct {v8}, Ljava/lang/Object;-><init>()V

    .line 140
    .line 141
    .line 142
    iget-object v9, v5, Lp14;->a:Lsw3;

    .line 143
    .line 144
    iput-object v9, v8, Ll8;->Y:Ljava/lang/Object;

    .line 145
    .line 146
    iget-object v9, v5, Lp14;->e:Lzw3;

    .line 147
    .line 148
    iput-object v9, v8, Ll8;->a0:Ljava/lang/Object;

    .line 149
    .line 150
    iget v9, v5, Lp14;->f:I

    .line 151
    .line 152
    int-to-long v9, v9

    .line 153
    invoke-static {v9, v10}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 154
    .line 155
    .line 156
    move-result-object v9

    .line 157
    iput-object v9, v8, Ll8;->b0:Ljava/lang/Object;

    .line 158
    .line 159
    iput-object v2, v8, Ll8;->W:Ljava/lang/Object;

    .line 160
    .line 161
    iget-boolean v2, v5, Lp14;->b:Z

    .line 162
    .line 163
    const-string v11, "Model downloaded without its beginning time recorded."

    .line 164
    .line 165
    const-string v12, "RemoteModelUtils"

    .line 166
    .line 167
    const-wide/16 v13, 0x0

    .line 168
    .line 169
    if-eqz v2, :cond_5

    .line 170
    .line 171
    invoke-virtual {v1, v4}, Lcom/google/mlkit/common/sdkinternal/SharedPrefManager;->getModelDownloadBeginTimeMs(Lcom/google/mlkit/common/model/RemoteModel;)J

    .line 172
    .line 173
    .line 174
    move-result-wide v15

    .line 175
    cmp-long v2, v15, v13

    .line 176
    .line 177
    if-nez v2, :cond_6

    .line 178
    .line 179
    invoke-virtual {v3, v12, v11}, Lx01;->e(Ljava/lang/String;Ljava/lang/String;)V

    .line 180
    .line 181
    .line 182
    :cond_5
    const-wide v19, 0x7fffffffffffffffL

    .line 183
    .line 184
    .line 185
    .line 186
    .line 187
    goto :goto_2

    .line 188
    :cond_6
    invoke-virtual {v1, v4}, Lcom/google/mlkit/common/sdkinternal/SharedPrefManager;->getModelFirstUseTimeMs(Lcom/google/mlkit/common/model/RemoteModel;)J

    .line 189
    .line 190
    .line 191
    move-result-wide v17

    .line 192
    cmp-long v2, v17, v13

    .line 193
    .line 194
    const-wide v19, 0x7fffffffffffffffL

    .line 195
    .line 196
    .line 197
    .line 198
    .line 199
    if-nez v2, :cond_7

    .line 200
    .line 201
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtime()J

    .line 202
    .line 203
    .line 204
    move-result-wide v9

    .line 205
    invoke-virtual {v1, v4, v9, v10}, Lcom/google/mlkit/common/sdkinternal/SharedPrefManager;->setModelFirstUseTimeMs(Lcom/google/mlkit/common/model/RemoteModel;J)V

    .line 206
    .line 207
    .line 208
    move-wide/from16 v17, v9

    .line 209
    .line 210
    :cond_7
    sub-long v17, v17, v15

    .line 211
    .line 212
    and-long v17, v17, v19

    .line 213
    .line 214
    invoke-static/range {v17 .. v18}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 215
    .line 216
    .line 217
    move-result-object v2

    .line 218
    iput-object v2, v8, Ll8;->X:Ljava/lang/Object;

    .line 219
    .line 220
    :goto_2
    iget-boolean v2, v5, Lp14;->c:Z

    .line 221
    .line 222
    if-eqz v2, :cond_9

    .line 223
    .line 224
    invoke-virtual {v1, v4}, Lcom/google/mlkit/common/sdkinternal/SharedPrefManager;->getModelDownloadBeginTimeMs(Lcom/google/mlkit/common/model/RemoteModel;)J

    .line 225
    .line 226
    .line 227
    move-result-wide v1

    .line 228
    cmp-long v4, v1, v13

    .line 229
    .line 230
    if-nez v4, :cond_8

    .line 231
    .line 232
    invoke-virtual {v3, v12, v11}, Lx01;->e(Ljava/lang/String;Ljava/lang/String;)V

    .line 233
    .line 234
    .line 235
    goto :goto_3

    .line 236
    :cond_8
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtime()J

    .line 237
    .line 238
    .line 239
    move-result-wide v3

    .line 240
    sub-long/2addr v3, v1

    .line 241
    and-long v3, v3, v19

    .line 242
    .line 243
    invoke-static {v3, v4}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 244
    .line 245
    .line 246
    move-result-object v1

    .line 247
    iput-object v1, v8, Ll8;->Z:Ljava/lang/Object;

    .line 248
    .line 249
    :cond_9
    :goto_3
    new-instance v1, Lax3;

    .line 250
    .line 251
    invoke-direct {v1, v8}, Lax3;-><init>(Ll8;)V

    .line 252
    .line 253
    .line 254
    iput-object v1, v7, Ll8;->Y:Ljava/lang/Object;

    .line 255
    .line 256
    iget-object v0, v0, Lt14;->c:Ls14;

    .line 257
    .line 258
    invoke-virtual {v0, v6}, Ls14;->a(Ltk2;)V

    .line 259
    .line 260
    .line 261
    return-void

    .line 262
    :pswitch_0
    check-cast v0, Lt14;

    .line 263
    .line 264
    check-cast v6, Ltk2;

    .line 265
    .line 266
    check-cast v5, Ltw3;

    .line 267
    .line 268
    check-cast v4, Ljava/lang/String;

    .line 269
    .line 270
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 271
    .line 272
    .line 273
    iget-object v1, v6, Ltk2;->X:Ljava/lang/Object;

    .line 274
    .line 275
    check-cast v1, Ll8;

    .line 276
    .line 277
    iput-object v5, v1, Ll8;->X:Ljava/lang/Object;

    .line 278
    .line 279
    iget-object v1, v1, Ll8;->W:Ljava/lang/Object;

    .line 280
    .line 281
    check-cast v1, Lq04;

    .line 282
    .line 283
    if-eqz v1, :cond_a

    .line 284
    .line 285
    iget-object v1, v1, Lq04;->d:Ljava/lang/String;

    .line 286
    .line 287
    if-eqz v1, :cond_a

    .line 288
    .line 289
    invoke-virtual {v1}, Ljava/lang/String;->isEmpty()Z

    .line 290
    .line 291
    .line 292
    move-result v2

    .line 293
    if-nez v2, :cond_a

    .line 294
    .line 295
    move-object v3, v1

    .line 296
    :cond_a
    invoke-virtual {v0, v3, v4}, Lt14;->c(Ljava/lang/String;Ljava/lang/String;)Lp04;

    .line 297
    .line 298
    .line 299
    move-result-object v1

    .line 300
    iput-object v1, v6, Ltk2;->Y:Ljava/lang/Object;

    .line 301
    .line 302
    iget-object v0, v0, Lt14;->c:Ls14;

    .line 303
    .line 304
    invoke-virtual {v0, v6}, Ls14;->a(Ltk2;)V

    .line 305
    .line 306
    .line 307
    return-void

    .line 308
    :pswitch_1
    check-cast v0, Landroid/view/View;

    .line 309
    .line 310
    check-cast v6, Lla3;

    .line 311
    .line 312
    check-cast v5, Lda3;

    .line 313
    .line 314
    invoke-static {v0, v6, v5}, Lha3;->h(Landroid/view/View;Lla3;Lda3;)V

    .line 315
    .line 316
    .line 317
    check-cast v4, Landroid/animation/ValueAnimator;

    .line 318
    .line 319
    invoke-virtual {v4}, Landroid/animation/ValueAnimator;->start()V

    .line 320
    .line 321
    .line 322
    return-void

    .line 323
    :pswitch_2
    check-cast v4, Lnu0;

    .line 324
    .line 325
    iget-object v1, v4, Lnu0;->X:Ljava/lang/Object;

    .line 326
    .line 327
    check-cast v1, Lnz;

    .line 328
    .line 329
    check-cast v6, Ldr1;

    .line 330
    .line 331
    check-cast v0, Lmz;

    .line 332
    .line 333
    if-eqz v0, :cond_b

    .line 334
    .line 335
    const/4 v3, 0x1

    .line 336
    iput-boolean v3, v1, Lnz;->v0:Z

    .line 337
    .line 338
    iget-object v0, v0, Lmz;->b:Lwq1;

    .line 339
    .line 340
    const/4 v3, 0x0

    .line 341
    invoke-virtual {v0, v3}, Lwq1;->c(Z)V

    .line 342
    .line 343
    .line 344
    iput-boolean v3, v1, Lnz;->v0:Z

    .line 345
    .line 346
    :cond_b
    invoke-virtual {v6}, Ldr1;->isEnabled()Z

    .line 347
    .line 348
    .line 349
    move-result v0

    .line 350
    if-eqz v0, :cond_c

    .line 351
    .line 352
    invoke-virtual {v6}, Ldr1;->hasSubMenu()Z

    .line 353
    .line 354
    .line 355
    move-result v0

    .line 356
    if-eqz v0, :cond_c

    .line 357
    .line 358
    check-cast v5, Lwq1;

    .line 359
    .line 360
    const/4 v0, 0x0

    .line 361
    invoke-virtual {v5, v6, v0, v2}, Lwq1;->q(Landroid/view/MenuItem;Lqr1;I)Z

    .line 362
    .line 363
    .line 364
    :cond_c
    return-void

    .line 365
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
