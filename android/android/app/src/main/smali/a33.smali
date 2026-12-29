.class public final La33;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public W:Ljava/util/List;

.field public X:Ljava/lang/Object;

.field public Y:Ljava/util/List;

.field public Z:Lmn1;

.field public a0:Lmn1;

.field public b0:Lmn1;

.field public c0:Lb4;

.field public d0:Lpj;

.field public e0:J

.field public f0:B

.field public final synthetic g0:Le33;

.field public final synthetic h0:Ljava/util/List;

.field public final synthetic i0:Ljava/util/List;

.field public final synthetic j0:Ljava/util/List;

.field public final synthetic k0:Lmn1;

.field public final synthetic l0:Lmn1;

.field public final synthetic m0:Lmn1;

.field public final synthetic n0:Lb4;

.field public final synthetic o0:Lpj;

.field public final synthetic p0:J


# direct methods
.method public constructor <init>(Le33;Ljava/util/List;Ljava/util/List;Ljava/util/List;Lmn1;Lmn1;Lmn1;Lb4;Lpj;JLq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, La33;->g0:Le33;

    .line 2
    .line 3
    iput-object p2, p0, La33;->h0:Ljava/util/List;

    .line 4
    .line 5
    iput-object p3, p0, La33;->i0:Ljava/util/List;

    .line 6
    .line 7
    iput-object p4, p0, La33;->j0:Ljava/util/List;

    .line 8
    .line 9
    iput-object p5, p0, La33;->k0:Lmn1;

    .line 10
    .line 11
    iput-object p6, p0, La33;->l0:Lmn1;

    .line 12
    .line 13
    iput-object p7, p0, La33;->m0:Lmn1;

    .line 14
    .line 15
    iput-object p8, p0, La33;->n0:Lb4;

    .line 16
    .line 17
    iput-object p9, p0, La33;->o0:Lpj;

    .line 18
    .line 19
    iput-wide p10, p0, La33;->p0:J

    .line 20
    .line 21
    const/4 p1, 0x1

    .line 22
    invoke-direct {p0, p1, p12}, Lht2;-><init>(ILq60;)V

    .line 23
    .line 24
    .line 25
    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 13

    .line 1
    new-instance v0, La33;

    .line 2
    .line 3
    iget-object v9, p0, La33;->o0:Lpj;

    .line 4
    .line 5
    iget-wide v10, p0, La33;->p0:J

    .line 6
    .line 7
    iget-object v1, p0, La33;->g0:Le33;

    .line 8
    .line 9
    iget-object v2, p0, La33;->h0:Ljava/util/List;

    .line 10
    .line 11
    iget-object v3, p0, La33;->i0:Ljava/util/List;

    .line 12
    .line 13
    iget-object v4, p0, La33;->j0:Ljava/util/List;

    .line 14
    .line 15
    iget-object v5, p0, La33;->k0:Lmn1;

    .line 16
    .line 17
    iget-object v6, p0, La33;->l0:Lmn1;

    .line 18
    .line 19
    iget-object v7, p0, La33;->m0:Lmn1;

    .line 20
    .line 21
    iget-object v8, p0, La33;->n0:Lb4;

    .line 22
    .line 23
    move-object v12, p1

    .line 24
    invoke-direct/range {v0 .. v12}, La33;-><init>(Le33;Ljava/util/List;Ljava/util/List;Ljava/util/List;Lmn1;Lmn1;Lmn1;Lb4;Lpj;JLq60;)V

    .line 25
    .line 26
    .line 27
    return-object v0
.end method

.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Lq60;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, La33;->create(Lq60;)Lq60;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, La33;

    .line 8
    .line 9
    sget-object p1, Ln13;->a:Ln13;

    .line 10
    .line 11
    invoke-virtual {p0, p1}, La33;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 20

    .line 1
    move-object/from16 v13, p0

    .line 2
    .line 3
    iget-byte v0, v13, La33;->f0:B

    .line 4
    .line 5
    const/4 v1, 0x2

    .line 6
    const/4 v2, 0x1

    .line 7
    const-string v15, "CXCP"

    .line 8
    .line 9
    const/4 v3, 0x0

    .line 10
    sget-object v4, Lq70;->W:Lq70;

    .line 11
    .line 12
    if-eqz v0, :cond_2

    .line 13
    .line 14
    if-eq v0, v2, :cond_1

    .line 15
    .line 16
    if-ne v0, v1, :cond_0

    .line 17
    .line 18
    iget-object v0, v13, La33;->b0:Lmn1;

    .line 19
    .line 20
    check-cast v0, Lus;

    .line 21
    .line 22
    iget-object v0, v13, La33;->a0:Lmn1;

    .line 23
    .line 24
    check-cast v0, Lq60;

    .line 25
    .line 26
    iget-object v0, v13, La33;->Z:Lmn1;

    .line 27
    .line 28
    check-cast v0, Lus;

    .line 29
    .line 30
    iget-object v0, v13, La33;->Y:Ljava/util/List;

    .line 31
    .line 32
    check-cast v0, Lus;

    .line 33
    .line 34
    iget-object v0, v13, La33;->X:Ljava/lang/Object;

    .line 35
    .line 36
    move-object v1, v0

    .line 37
    check-cast v1, Ljava/lang/AutoCloseable;

    .line 38
    .line 39
    iget-object v0, v13, La33;->W:Ljava/util/List;

    .line 40
    .line 41
    check-cast v0, Lo23;

    .line 42
    .line 43
    :try_start_0
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 44
    .line 45
    .line 46
    move-object/from16 v0, p1

    .line 47
    .line 48
    move-object/from16 v17, v15

    .line 49
    .line 50
    goto/16 :goto_3

    .line 51
    .line 52
    :catchall_0
    move-exception v0

    .line 53
    move-object v2, v1

    .line 54
    move-object/from16 v17, v15

    .line 55
    .line 56
    :goto_0
    move-object v1, v0

    .line 57
    goto/16 :goto_5

    .line 58
    .line 59
    :cond_0
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 60
    .line 61
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 62
    .line 63
    .line 64
    return-object v3

    .line 65
    :cond_1
    iget-wide v5, v13, La33;->e0:J

    .line 66
    .line 67
    iget-object v0, v13, La33;->d0:Lpj;

    .line 68
    .line 69
    iget-object v2, v13, La33;->c0:Lb4;

    .line 70
    .line 71
    iget-object v7, v13, La33;->b0:Lmn1;

    .line 72
    .line 73
    iget-object v8, v13, La33;->a0:Lmn1;

    .line 74
    .line 75
    iget-object v9, v13, La33;->Z:Lmn1;

    .line 76
    .line 77
    iget-object v10, v13, La33;->Y:Ljava/util/List;

    .line 78
    .line 79
    iget-object v11, v13, La33;->X:Ljava/lang/Object;

    .line 80
    .line 81
    check-cast v11, Ljava/util/List;

    .line 82
    .line 83
    iget-object v12, v13, La33;->W:Ljava/util/List;

    .line 84
    .line 85
    :try_start_1
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_1
    .catch Ljava/util/concurrent/CancellationException; {:try_start_1 .. :try_end_1} :catch_1

    .line 86
    .line 87
    .line 88
    move-object v3, v10

    .line 89
    move-object/from16 v18, v0

    .line 90
    .line 91
    move-object/from16 v0, p1

    .line 92
    .line 93
    move-object/from16 v19, v8

    .line 94
    .line 95
    move-object/from16 v8, v18

    .line 96
    .line 97
    move-object/from16 v18, v7

    .line 98
    .line 99
    move-object v7, v2

    .line 100
    move-object v2, v4

    .line 101
    move-object v4, v9

    .line 102
    move-wide v9, v5

    .line 103
    move-object/from16 v6, v18

    .line 104
    .line 105
    move-object/from16 v5, v19

    .line 106
    .line 107
    goto :goto_1

    .line 108
    :cond_2
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 109
    .line 110
    .line 111
    invoke-static {v15}, Lzi3;->f(Ljava/lang/String;)Z

    .line 112
    .line 113
    .line 114
    move-result v0

    .line 115
    if-eqz v0, :cond_3

    .line 116
    .line 117
    const-string v0, "UseCaseCameraRequestControlImpl#startFocusAndMeteringAsync"

    .line 118
    .line 119
    invoke-static {v15, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 120
    .line 121
    .line 122
    :cond_3
    iget-object v0, v13, La33;->g0:Le33;

    .line 123
    .line 124
    iget-object v12, v13, La33;->h0:Ljava/util/List;

    .line 125
    .line 126
    iget-object v11, v13, La33;->i0:Ljava/util/List;

    .line 127
    .line 128
    iget-object v10, v13, La33;->j0:Ljava/util/List;

    .line 129
    .line 130
    iget-object v9, v13, La33;->k0:Lmn1;

    .line 131
    .line 132
    iget-object v8, v13, La33;->l0:Lmn1;

    .line 133
    .line 134
    iget-object v7, v13, La33;->m0:Lmn1;

    .line 135
    .line 136
    iget-object v5, v13, La33;->n0:Lb4;

    .line 137
    .line 138
    iget-object v6, v13, La33;->o0:Lpj;

    .line 139
    .line 140
    move-object/from16 v16, v4

    .line 141
    .line 142
    iget-wide v3, v13, La33;->p0:J

    .line 143
    .line 144
    :try_start_2
    iget-object v0, v0, Le33;->c:Lo23;

    .line 145
    .line 146
    invoke-virtual {v0}, Lo23;->a()Lrs;

    .line 147
    .line 148
    .line 149
    move-result-object v0

    .line 150
    iput-object v12, v13, La33;->W:Ljava/util/List;

    .line 151
    .line 152
    iput-object v11, v13, La33;->X:Ljava/lang/Object;

    .line 153
    .line 154
    iput-object v10, v13, La33;->Y:Ljava/util/List;

    .line 155
    .line 156
    iput-object v9, v13, La33;->Z:Lmn1;

    .line 157
    .line 158
    iput-object v8, v13, La33;->a0:Lmn1;

    .line 159
    .line 160
    iput-object v7, v13, La33;->b0:Lmn1;

    .line 161
    .line 162
    iput-object v5, v13, La33;->c0:Lb4;

    .line 163
    .line 164
    iput-object v6, v13, La33;->d0:Lpj;

    .line 165
    .line 166
    iput-wide v3, v13, La33;->e0:J

    .line 167
    .line 168
    iput-byte v2, v13, La33;->f0:B

    .line 169
    .line 170
    invoke-virtual {v0, v13}, Lrs;->e(Lq60;)Ljava/lang/Object;

    .line 171
    .line 172
    .line 173
    move-result-object v0

    .line 174
    move-object/from16 v2, v16

    .line 175
    .line 176
    if-ne v0, v2, :cond_4

    .line 177
    .line 178
    move-object v15, v2

    .line 179
    goto :goto_2

    .line 180
    :cond_4
    move-object/from16 v18, v7

    .line 181
    .line 182
    move-object v7, v5

    .line 183
    move-object v5, v8

    .line 184
    move-object v8, v6

    .line 185
    move-object/from16 v6, v18

    .line 186
    .line 187
    move-wide/from16 v18, v3

    .line 188
    .line 189
    move-object v4, v9

    .line 190
    move-object v3, v10

    .line 191
    move-wide/from16 v9, v18

    .line 192
    .line 193
    :goto_1
    move-object v14, v0

    .line 194
    check-cast v14, Ljava/lang/AutoCloseable;
    :try_end_2
    .catch Ljava/util/concurrent/CancellationException; {:try_start_2 .. :try_end_2} :catch_1

    .line 195
    .line 196
    :try_start_3
    move-object v0, v14

    .line 197
    check-cast v0, Lus;

    .line 198
    .line 199
    const/4 v1, 0x0

    .line 200
    iput-object v1, v13, La33;->W:Ljava/util/List;

    .line 201
    .line 202
    iput-object v14, v13, La33;->X:Ljava/lang/Object;

    .line 203
    .line 204
    iput-object v1, v13, La33;->Y:Ljava/util/List;

    .line 205
    .line 206
    iput-object v1, v13, La33;->Z:Lmn1;

    .line 207
    .line 208
    iput-object v1, v13, La33;->a0:Lmn1;

    .line 209
    .line 210
    iput-object v1, v13, La33;->b0:Lmn1;

    .line 211
    .line 212
    iput-object v1, v13, La33;->c0:Lb4;

    .line 213
    .line 214
    iput-object v1, v13, La33;->d0:Lpj;

    .line 215
    .line 216
    const/4 v1, 0x2

    .line 217
    iput-byte v1, v13, La33;->f0:B
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_3

    .line 218
    .line 219
    move-object v1, v14

    .line 220
    const/16 v14, 0x1807

    .line 221
    .line 222
    move-object/from16 v16, v1

    .line 223
    .line 224
    move-object/from16 v17, v2

    .line 225
    .line 226
    move-object v2, v11

    .line 227
    move-object v1, v12

    .line 228
    move-wide v11, v9

    .line 229
    move-object/from16 v18, v17

    .line 230
    .line 231
    move-object/from16 v17, v15

    .line 232
    .line 233
    move-object/from16 v15, v18

    .line 234
    .line 235
    :try_start_4
    invoke-static/range {v0 .. v14}, Lus;->e(Lus;Ljava/util/List;Ljava/util/List;Ljava/util/List;Lmn1;Lmn1;Lmn1;Lb4;Lkotlin/jvm/functions/Function1;JJLs60;I)Ljava/lang/Object;

    .line 236
    .line 237
    .line 238
    move-result-object v0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 239
    if-ne v0, v15, :cond_5

    .line 240
    .line 241
    :goto_2
    return-object v15

    .line 242
    :cond_5
    move-object/from16 v1, v16

    .line 243
    .line 244
    :goto_3
    :try_start_5
    check-cast v0, Lad0;
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 245
    .line 246
    const/4 v14, 0x0

    .line 247
    :try_start_6
    invoke-static {v1, v14}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V
    :try_end_6
    .catch Ljava/util/concurrent/CancellationException; {:try_start_6 .. :try_end_6} :catch_0

    .line 248
    .line 249
    .line 250
    return-object v0

    .line 251
    :catchall_1
    move-exception v0

    .line 252
    move-object v2, v1

    .line 253
    goto/16 :goto_0

    .line 254
    .line 255
    :catchall_2
    move-exception v0

    .line 256
    :goto_4
    move-object v1, v0

    .line 257
    move-object/from16 v2, v16

    .line 258
    .line 259
    goto :goto_5

    .line 260
    :catchall_3
    move-exception v0

    .line 261
    move-object/from16 v16, v14

    .line 262
    .line 263
    move-object/from16 v17, v15

    .line 264
    .line 265
    goto :goto_4

    .line 266
    :goto_5
    :try_start_7
    throw v1
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_4

    .line 267
    :catchall_4
    move-exception v0

    .line 268
    :try_start_8
    invoke-static {v2, v1}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 269
    .line 270
    .line 271
    throw v0
    :try_end_8
    .catch Ljava/util/concurrent/CancellationException; {:try_start_8 .. :try_end_8} :catch_0

    .line 272
    :catch_0
    move-exception v0

    .line 273
    goto :goto_6

    .line 274
    :catch_1
    move-exception v0

    .line 275
    move-object/from16 v17, v15

    .line 276
    .line 277
    :goto_6
    invoke-static/range {v17 .. v17}, Lzi3;->f(Ljava/lang/String;)Z

    .line 278
    .line 279
    .line 280
    move-result v1

    .line 281
    if-eqz v1, :cond_6

    .line 282
    .line 283
    const-string v1, "Cannot acquire the CameraGraph.Session"

    .line 284
    .line 285
    move-object/from16 v2, v17

    .line 286
    .line 287
    invoke-static {v2, v1, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 288
    .line 289
    .line 290
    :cond_6
    sget-object v0, Le33;->l:Lp30;

    .line 291
    .line 292
    return-object v0
.end method
