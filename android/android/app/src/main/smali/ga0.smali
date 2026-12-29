.class public final Lga0;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public X:B

.field public Y:Ljava/lang/Object;

.field public final synthetic Z:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Lcom/margelo/nitro/camera/TorchMode;Lr51;Lq60;)V
    .locals 1

    .line 1
    const/4 v0, 0x2

    .line 2
    iput-byte v0, p0, Lga0;->W:B

    .line 3
    .line 4
    iput-object p1, p0, Lga0;->Y:Ljava/lang/Object;

    .line 5
    .line 6
    iput-object p2, p0, Lga0;->Z:Ljava/lang/Object;

    .line 7
    .line 8
    const/4 p1, 0x1

    .line 9
    invoke-direct {p0, p1, p3}, Lht2;-><init>(ILq60;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Lq60;B)V
    .locals 0

    .line 13
    iput-byte p3, p0, Lga0;->W:B

    iput-object p1, p0, Lga0;->Z:Ljava/lang/Object;

    const/4 p1, 0x1

    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 2

    .line 1
    iget-byte v0, p0, Lga0;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lga0;->Z:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    new-instance p0, Lga0;

    .line 9
    .line 10
    check-cast v1, Le33;

    .line 11
    .line 12
    const/4 v0, 0x3

    .line 13
    invoke-direct {p0, v1, p1, v0}, Lga0;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 14
    .line 15
    .line 16
    return-object p0

    .line 17
    :pswitch_0
    new-instance v0, Lga0;

    .line 18
    .line 19
    iget-object p0, p0, Lga0;->Y:Ljava/lang/Object;

    .line 20
    .line 21
    check-cast p0, Lcom/margelo/nitro/camera/TorchMode;

    .line 22
    .line 23
    check-cast v1, Lr51;

    .line 24
    .line 25
    invoke-direct {v0, p0, v1, p1}, Lga0;-><init>(Lcom/margelo/nitro/camera/TorchMode;Lr51;Lq60;)V

    .line 26
    .line 27
    .line 28
    return-object v0

    .line 29
    :pswitch_1
    new-instance p0, Lga0;

    .line 30
    .line 31
    check-cast v1, Lmr0;

    .line 32
    .line 33
    const/4 v0, 0x1

    .line 34
    invoke-direct {p0, v1, p1, v0}, Lga0;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 35
    .line 36
    .line 37
    return-object p0

    .line 38
    :pswitch_2
    new-instance p0, Lga0;

    .line 39
    .line 40
    check-cast v1, Lma0;

    .line 41
    .line 42
    const/4 v0, 0x0

    .line 43
    invoke-direct {p0, v1, p1, v0}, Lga0;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 44
    .line 45
    .line 46
    return-object p0

    .line 47
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lga0;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    check-cast p1, Lq60;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-virtual {p0, p1}, Lga0;->create(Lq60;)Lq60;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    check-cast p0, Lga0;

    .line 15
    .line 16
    invoke-virtual {p0, v1}, Lga0;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0

    .line 21
    :pswitch_0
    invoke-virtual {p0, p1}, Lga0;->create(Lq60;)Lq60;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    check-cast p0, Lga0;

    .line 26
    .line 27
    invoke-virtual {p0, v1}, Lga0;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    return-object p0

    .line 32
    :pswitch_1
    invoke-virtual {p0, p1}, Lga0;->create(Lq60;)Lq60;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    check-cast p0, Lga0;

    .line 37
    .line 38
    invoke-virtual {p0, v1}, Lga0;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0

    .line 43
    :pswitch_2
    invoke-virtual {p0, p1}, Lga0;->create(Lq60;)Lq60;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    check-cast p0, Lga0;

    .line 48
    .line 49
    invoke-virtual {p0, v1}, Lga0;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    return-object p0

    .line 54
    nop

    .line 55
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 20

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    iget-byte v0, v1, Lga0;->W:B

    .line 4
    .line 5
    const-string v2, "call to \'resume\' before \'invoke\' with coroutine"

    .line 6
    .line 7
    sget-object v3, Lq70;->W:Lq70;

    .line 8
    .line 9
    const/4 v4, 0x1

    .line 10
    const/4 v5, 0x2

    .line 11
    iget-object v6, v1, Lga0;->Z:Ljava/lang/Object;

    .line 12
    .line 13
    const/4 v7, 0x0

    .line 14
    packed-switch v0, :pswitch_data_0

    .line 15
    .line 16
    .line 17
    check-cast v6, Le33;

    .line 18
    .line 19
    iget-object v6, v6, Le33;->c:Lo23;

    .line 20
    .line 21
    iget-byte v0, v1, Lga0;->X:B

    .line 22
    .line 23
    const-string v8, "Cannot acquire the CameraGraph.Session"

    .line 24
    .line 25
    const/4 v9, 0x4

    .line 26
    const/4 v10, 0x3

    .line 27
    const-string v11, "CXCP"

    .line 28
    .line 29
    if-eqz v0, :cond_4

    .line 30
    .line 31
    if-eq v0, v4, :cond_3

    .line 32
    .line 33
    if-eq v0, v5, :cond_2

    .line 34
    .line 35
    if-eq v0, v10, :cond_1

    .line 36
    .line 37
    if-ne v0, v9, :cond_0

    .line 38
    .line 39
    :try_start_0
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catch Ljava/util/concurrent/CancellationException; {:try_start_0 .. :try_end_0} :catch_1

    .line 40
    .line 41
    .line 42
    move-object/from16 v0, p1

    .line 43
    .line 44
    goto/16 :goto_4

    .line 45
    .line 46
    :cond_0
    invoke-static {v2}, Lyt2;->d(Ljava/lang/String;)V

    .line 47
    .line 48
    .line 49
    move-object v3, v7

    .line 50
    goto/16 :goto_8

    .line 51
    .line 52
    :cond_1
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 53
    .line 54
    .line 55
    goto :goto_3

    .line 56
    :cond_2
    iget-object v0, v1, Lga0;->Y:Ljava/lang/Object;

    .line 57
    .line 58
    move-object v2, v0

    .line 59
    check-cast v2, Ljava/lang/AutoCloseable;

    .line 60
    .line 61
    :try_start_1
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 62
    .line 63
    .line 64
    move-object/from16 v0, p1

    .line 65
    .line 66
    goto :goto_1

    .line 67
    :cond_3
    :try_start_2
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_2
    .catch Ljava/util/concurrent/CancellationException; {:try_start_2 .. :try_end_2} :catch_0

    .line 68
    .line 69
    .line 70
    move-object/from16 v0, p1

    .line 71
    .line 72
    goto :goto_0

    .line 73
    :cond_4
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 74
    .line 75
    .line 76
    invoke-static {v11}, Lzi3;->f(Ljava/lang/String;)Z

    .line 77
    .line 78
    .line 79
    move-result v0

    .line 80
    if-eqz v0, :cond_5

    .line 81
    .line 82
    const-string v0, "UseCaseCameraRequestControlImpl#cancelFocusAndMeteringAsync"

    .line 83
    .line 84
    invoke-static {v11, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 85
    .line 86
    .line 87
    :cond_5
    :try_start_3
    invoke-virtual {v6}, Lo23;->a()Lrs;

    .line 88
    .line 89
    .line 90
    move-result-object v0

    .line 91
    iput-byte v4, v1, Lga0;->X:B

    .line 92
    .line 93
    invoke-virtual {v0, v1}, Lrs;->e(Lq60;)Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    move-result-object v0

    .line 97
    if-eq v0, v3, :cond_8

    .line 98
    .line 99
    :goto_0
    move-object v2, v0

    .line 100
    check-cast v2, Ljava/lang/AutoCloseable;
    :try_end_3
    .catch Ljava/util/concurrent/CancellationException; {:try_start_3 .. :try_end_3} :catch_0

    .line 101
    .line 102
    :try_start_4
    move-object v0, v2

    .line 103
    check-cast v0, Lus;

    .line 104
    .line 105
    iput-object v2, v1, Lga0;->Y:Ljava/lang/Object;

    .line 106
    .line 107
    iput-byte v5, v1, Lga0;->X:B

    .line 108
    .line 109
    const-wide/16 v4, 0x0

    .line 110
    .line 111
    const/16 v12, 0x38

    .line 112
    .line 113
    invoke-static {v0, v4, v5, v12}, Lus;->s(Lus;JI)Lp30;

    .line 114
    .line 115
    .line 116
    move-result-object v0

    .line 117
    if-eq v0, v3, :cond_8

    .line 118
    .line 119
    :goto_1
    check-cast v0, Lad0;
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 120
    .line 121
    :try_start_5
    invoke-static {v2, v7}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V
    :try_end_5
    .catch Ljava/util/concurrent/CancellationException; {:try_start_5 .. :try_end_5} :catch_0

    .line 122
    .line 123
    .line 124
    goto :goto_2

    .line 125
    :catchall_0
    move-exception v0

    .line 126
    move-object v4, v2

    .line 127
    move-object v2, v0

    .line 128
    :try_start_6
    throw v2
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_1

    .line 129
    :catchall_1
    move-exception v0

    .line 130
    :try_start_7
    invoke-static {v4, v2}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 131
    .line 132
    .line 133
    throw v0
    :try_end_7
    .catch Ljava/util/concurrent/CancellationException; {:try_start_7 .. :try_end_7} :catch_0

    .line 134
    :catch_0
    move-exception v0

    .line 135
    invoke-static {v11}, Lzi3;->f(Ljava/lang/String;)Z

    .line 136
    .line 137
    .line 138
    move-result v2

    .line 139
    if-eqz v2, :cond_6

    .line 140
    .line 141
    invoke-static {v11, v8, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 142
    .line 143
    .line 144
    :cond_6
    sget-object v0, Le33;->l:Lp30;

    .line 145
    .line 146
    :goto_2
    iput-object v7, v1, Lga0;->Y:Ljava/lang/Object;

    .line 147
    .line 148
    iput-byte v10, v1, Lga0;->X:B

    .line 149
    .line 150
    invoke-interface {v0, v1}, Lad0;->K(Lq60;)Ljava/lang/Object;

    .line 151
    .line 152
    .line 153
    move-result-object v0

    .line 154
    if-eq v0, v3, :cond_8

    .line 155
    .line 156
    :goto_3
    :try_start_8
    invoke-virtual {v6}, Lo23;->a()Lrs;

    .line 157
    .line 158
    .line 159
    move-result-object v0

    .line 160
    iput-byte v9, v1, Lga0;->X:B

    .line 161
    .line 162
    invoke-virtual {v0, v1}, Lrs;->e(Lq60;)Ljava/lang/Object;

    .line 163
    .line 164
    .line 165
    move-result-object v0

    .line 166
    if-eq v0, v3, :cond_8

    .line 167
    .line 168
    :goto_4
    move-object v1, v0

    .line 169
    check-cast v1, Ljava/lang/AutoCloseable;
    :try_end_8
    .catch Ljava/util/concurrent/CancellationException; {:try_start_8 .. :try_end_8} :catch_1

    .line 170
    .line 171
    :try_start_9
    move-object v12, v1

    .line 172
    check-cast v12, Lus;

    .line 173
    .line 174
    sget-object v0, Lks;->a:[Landroid/hardware/camera2/params/MeteringRectangle;

    .line 175
    .line 176
    invoke-static {v0}, Lbb;->c([Ljava/lang/Object;)Ljava/util/List;

    .line 177
    .line 178
    .line 179
    move-result-object v16

    .line 180
    invoke-static {v0}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 181
    .line 182
    .line 183
    move-result-object v17

    .line 184
    invoke-virtual/range {v17 .. v17}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 185
    .line 186
    .line 187
    invoke-static {v0}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 188
    .line 189
    .line 190
    move-result-object v18

    .line 191
    invoke-virtual/range {v18 .. v18}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 192
    .line 193
    .line 194
    const/16 v19, 0x11f

    .line 195
    .line 196
    const/4 v13, 0x0

    .line 197
    const/4 v14, 0x0

    .line 198
    const/4 v15, 0x0

    .line 199
    invoke-static/range {v12 .. v19}, Lur;->d(Lus;Lb4;Lc4;Ljg;Ljava/util/List;Ljava/util/List;Ljava/util/List;I)Lad0;

    .line 200
    .line 201
    .line 202
    move-result-object v0
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_2

    .line 203
    :try_start_a
    invoke-static {v1, v7}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V
    :try_end_a
    .catch Ljava/util/concurrent/CancellationException; {:try_start_a .. :try_end_a} :catch_1

    .line 204
    .line 205
    .line 206
    :goto_5
    move-object v3, v0

    .line 207
    goto :goto_8

    .line 208
    :goto_6
    move-object v2, v0

    .line 209
    goto :goto_7

    .line 210
    :catchall_2
    move-exception v0

    .line 211
    goto :goto_6

    .line 212
    :goto_7
    :try_start_b
    throw v2
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_3

    .line 213
    :catchall_3
    move-exception v0

    .line 214
    :try_start_c
    invoke-static {v1, v2}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 215
    .line 216
    .line 217
    throw v0
    :try_end_c
    .catch Ljava/util/concurrent/CancellationException; {:try_start_c .. :try_end_c} :catch_1

    .line 218
    :catch_1
    move-exception v0

    .line 219
    invoke-static {v11}, Lzi3;->f(Ljava/lang/String;)Z

    .line 220
    .line 221
    .line 222
    move-result v1

    .line 223
    if-eqz v1, :cond_7

    .line 224
    .line 225
    invoke-static {v11, v8, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 226
    .line 227
    .line 228
    :cond_7
    sget-object v0, Le33;->l:Lp30;

    .line 229
    .line 230
    goto :goto_5

    .line 231
    :cond_8
    :goto_8
    return-object v3

    .line 232
    :pswitch_0
    check-cast v6, Lr51;

    .line 233
    .line 234
    iget-object v0, v6, Lr51;->W:Lfq;

    .line 235
    .line 236
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 237
    .line 238
    .line 239
    iget-byte v6, v1, Lga0;->X:B

    .line 240
    .line 241
    if-eqz v6, :cond_b

    .line 242
    .line 243
    if-eq v6, v4, :cond_a

    .line 244
    .line 245
    if-ne v6, v5, :cond_9

    .line 246
    .line 247
    move-object/from16 v0, p1

    .line 248
    .line 249
    goto :goto_9

    .line 250
    :cond_9
    invoke-static {v2}, Lyt2;->d(Ljava/lang/String;)V

    .line 251
    .line 252
    .line 253
    move-object v3, v7

    .line 254
    goto :goto_c

    .line 255
    :cond_a
    move-object/from16 v0, p1

    .line 256
    .line 257
    goto :goto_a

    .line 258
    :cond_b
    iget-object v2, v1, Lga0;->Y:Ljava/lang/Object;

    .line 259
    .line 260
    check-cast v2, Lcom/margelo/nitro/camera/TorchMode;

    .line 261
    .line 262
    sget-object v6, Lq51;->a:[I

    .line 263
    .line 264
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 265
    .line 266
    .line 267
    move-result v8

    .line 268
    aget v6, v6, v8

    .line 269
    .line 270
    if-eq v6, v4, :cond_d

    .line 271
    .line 272
    if-ne v6, v5, :cond_c

    .line 273
    .line 274
    invoke-interface {v0}, Lfq;->b()Lpr;

    .line 275
    .line 276
    .line 277
    move-result-object v0

    .line 278
    invoke-interface {v0, v4}, Lpr;->j(Z)Lom1;

    .line 279
    .line 280
    .line 281
    move-result-object v0

    .line 282
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 283
    .line 284
    .line 285
    iput-byte v5, v1, Lga0;->X:B

    .line 286
    .line 287
    invoke-static {v0, v1}, Lzz1;->a(Lom1;Lht2;)Ljava/lang/Object;

    .line 288
    .line 289
    .line 290
    move-result-object v0

    .line 291
    if-eq v0, v3, :cond_e

    .line 292
    .line 293
    :goto_9
    check-cast v0, Ljava/lang/Void;

    .line 294
    .line 295
    goto :goto_b

    .line 296
    :cond_c
    invoke-static {v2}, Loy3;->c(Ljava/lang/Object;)V

    .line 297
    .line 298
    .line 299
    throw v7

    .line 300
    :cond_d
    invoke-interface {v0}, Lfq;->b()Lpr;

    .line 301
    .line 302
    .line 303
    move-result-object v0

    .line 304
    const/4 v2, 0x0

    .line 305
    invoke-interface {v0, v2}, Lpr;->j(Z)Lom1;

    .line 306
    .line 307
    .line 308
    move-result-object v0

    .line 309
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 310
    .line 311
    .line 312
    iput-byte v4, v1, Lga0;->X:B

    .line 313
    .line 314
    invoke-static {v0, v1}, Lzz1;->a(Lom1;Lht2;)Ljava/lang/Object;

    .line 315
    .line 316
    .line 317
    move-result-object v0

    .line 318
    if-eq v0, v3, :cond_e

    .line 319
    .line 320
    :goto_a
    check-cast v0, Ljava/lang/Void;

    .line 321
    .line 322
    :goto_b
    sget-object v3, Ln13;->a:Ln13;

    .line 323
    .line 324
    :cond_e
    :goto_c
    return-object v3

    .line 325
    :pswitch_1
    check-cast v6, Lmr0;

    .line 326
    .line 327
    iget-byte v0, v1, Lga0;->X:B

    .line 328
    .line 329
    if-eqz v0, :cond_11

    .line 330
    .line 331
    if-eq v0, v4, :cond_10

    .line 332
    .line 333
    if-ne v0, v5, :cond_f

    .line 334
    .line 335
    iget-object v0, v1, Lga0;->Y:Ljava/lang/Object;

    .line 336
    .line 337
    move-object v1, v0

    .line 338
    check-cast v1, Ljava/io/FileInputStream;

    .line 339
    .line 340
    :try_start_d
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_d
    .catchall {:try_start_d .. :try_end_d} :catchall_4

    .line 341
    .line 342
    .line 343
    move-object/from16 v0, p1

    .line 344
    .line 345
    goto :goto_f

    .line 346
    :catchall_4
    move-exception v0

    .line 347
    move-object v2, v1

    .line 348
    :goto_d
    move-object v1, v0

    .line 349
    goto :goto_11

    .line 350
    :cond_f
    invoke-static {v2}, Lyt2;->d(Ljava/lang/String;)V

    .line 351
    .line 352
    .line 353
    move-object v3, v7

    .line 354
    goto/16 :goto_12

    .line 355
    .line 356
    :cond_10
    iget-object v0, v1, Lga0;->Y:Ljava/lang/Object;

    .line 357
    .line 358
    move-object v2, v0

    .line 359
    check-cast v2, Ljava/io/FileInputStream;

    .line 360
    .line 361
    :try_start_e
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_e
    .catchall {:try_start_e .. :try_end_e} :catchall_5

    .line 362
    .line 363
    .line 364
    move-object/from16 v0, p1

    .line 365
    .line 366
    goto :goto_e

    .line 367
    :cond_11
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 368
    .line 369
    .line 370
    :try_start_f
    new-instance v2, Ljava/io/FileInputStream;

    .line 371
    .line 372
    iget-object v0, v6, Lmr0;->a:Ljava/io/File;

    .line 373
    .line 374
    invoke-direct {v2, v0}, Ljava/io/FileInputStream;-><init>(Ljava/io/File;)V
    :try_end_f
    .catch Ljava/io/FileNotFoundException; {:try_start_f .. :try_end_f} :catch_2

    .line 375
    .line 376
    .line 377
    :try_start_10
    iput-object v2, v1, Lga0;->Y:Ljava/lang/Object;

    .line 378
    .line 379
    iput-byte v4, v1, Lga0;->X:B

    .line 380
    .line 381
    invoke-static {v2}, Liw1;->z(Ljava/io/FileInputStream;)Ldu1;

    .line 382
    .line 383
    .line 384
    move-result-object v0
    :try_end_10
    .catchall {:try_start_10 .. :try_end_10} :catchall_5

    .line 385
    if-eq v0, v3, :cond_14

    .line 386
    .line 387
    :goto_e
    :try_start_11
    invoke-static {v2, v7}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V
    :try_end_11
    .catch Ljava/io/FileNotFoundException; {:try_start_11 .. :try_end_11} :catch_2

    .line 388
    .line 389
    .line 390
    goto :goto_10

    .line 391
    :catchall_5
    move-exception v0

    .line 392
    move-object v8, v2

    .line 393
    move-object v2, v0

    .line 394
    :try_start_12
    throw v2
    :try_end_12
    .catchall {:try_start_12 .. :try_end_12} :catchall_6

    .line 395
    :catchall_6
    move-exception v0

    .line 396
    :try_start_13
    invoke-static {v8, v2}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 397
    .line 398
    .line 399
    throw v0
    :try_end_13
    .catch Ljava/io/FileNotFoundException; {:try_start_13 .. :try_end_13} :catch_2

    .line 400
    :catch_2
    iget-object v0, v6, Lmr0;->a:Ljava/io/File;

    .line 401
    .line 402
    invoke-virtual {v0}, Ljava/io/File;->exists()Z

    .line 403
    .line 404
    .line 405
    move-result v0

    .line 406
    if-eqz v0, :cond_13

    .line 407
    .line 408
    :try_start_14
    new-instance v2, Ljava/io/FileInputStream;

    .line 409
    .line 410
    iget-object v0, v6, Lmr0;->a:Ljava/io/File;

    .line 411
    .line 412
    invoke-direct {v2, v0}, Ljava/io/FileInputStream;-><init>(Ljava/io/File;)V
    :try_end_14
    .catch Ljava/lang/Exception; {:try_start_14 .. :try_end_14} :catch_3

    .line 413
    .line 414
    .line 415
    :try_start_15
    iput-object v2, v1, Lga0;->Y:Ljava/lang/Object;

    .line 416
    .line 417
    iput-byte v5, v1, Lga0;->X:B

    .line 418
    .line 419
    invoke-static {v2}, Liw1;->z(Ljava/io/FileInputStream;)Ldu1;

    .line 420
    .line 421
    .line 422
    move-result-object v0
    :try_end_15
    .catchall {:try_start_15 .. :try_end_15} :catchall_7

    .line 423
    if-eq v0, v3, :cond_14

    .line 424
    .line 425
    move-object v1, v2

    .line 426
    :goto_f
    :try_start_16
    invoke-static {v1, v7}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V
    :try_end_16
    .catch Ljava/lang/Exception; {:try_start_16 .. :try_end_16} :catch_3

    .line 427
    .line 428
    .line 429
    :goto_10
    move-object v3, v0

    .line 430
    goto :goto_12

    .line 431
    :catchall_7
    move-exception v0

    .line 432
    goto :goto_d

    .line 433
    :goto_11
    :try_start_17
    throw v1
    :try_end_17
    .catchall {:try_start_17 .. :try_end_17} :catchall_8

    .line 434
    :catchall_8
    move-exception v0

    .line 435
    :try_start_18
    invoke-static {v2, v1}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 436
    .line 437
    .line 438
    throw v0
    :try_end_18
    .catch Ljava/lang/Exception; {:try_start_18 .. :try_end_18} :catch_3

    .line 439
    :catch_3
    move-exception v0

    .line 440
    instance-of v1, v0, Ljava/io/FileNotFoundException;

    .line 441
    .line 442
    if-eqz v1, :cond_12

    .line 443
    .line 444
    iget-object v1, v6, Lmr0;->a:Ljava/io/File;

    .line 445
    .line 446
    invoke-virtual {v1}, Ljava/io/File;->getParent()Ljava/lang/String;

    .line 447
    .line 448
    .line 449
    move-result-object v1

    .line 450
    check-cast v0, Ljava/io/FileNotFoundException;

    .line 451
    .line 452
    invoke-static {v1, v0}, Ljz3;->c(Ljava/lang/String;Ljava/io/FileNotFoundException;)Ljava/lang/Exception;

    .line 453
    .line 454
    .line 455
    move-result-object v0

    .line 456
    :cond_12
    throw v0

    .line 457
    :cond_13
    new-instance v0, Ldu1;

    .line 458
    .line 459
    invoke-direct {v0, v4}, Ldu1;-><init>(Z)V

    .line 460
    .line 461
    .line 462
    goto :goto_10

    .line 463
    :cond_14
    :goto_12
    return-object v3

    .line 464
    :pswitch_2
    check-cast v6, Lma0;

    .line 465
    .line 466
    iget-byte v0, v1, Lga0;->X:B

    .line 467
    .line 468
    if-eqz v0, :cond_17

    .line 469
    .line 470
    if-eq v0, v4, :cond_16

    .line 471
    .line 472
    if-ne v0, v5, :cond_15

    .line 473
    .line 474
    iget-object v0, v1, Lga0;->Y:Ljava/lang/Object;

    .line 475
    .line 476
    check-cast v0, Ljava/lang/Throwable;

    .line 477
    .line 478
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 479
    .line 480
    .line 481
    move-object/from16 v1, p1

    .line 482
    .line 483
    goto :goto_14

    .line 484
    :cond_15
    invoke-static {v2}, Lyt2;->d(Ljava/lang/String;)V

    .line 485
    .line 486
    .line 487
    move-object v3, v7

    .line 488
    goto :goto_16

    .line 489
    :cond_16
    :try_start_19
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_19
    .catchall {:try_start_19 .. :try_end_19} :catchall_9

    .line 490
    .line 491
    .line 492
    move-object/from16 v0, p1

    .line 493
    .line 494
    goto :goto_13

    .line 495
    :cond_17
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 496
    .line 497
    .line 498
    :try_start_1a
    iput-byte v4, v1, Lga0;->X:B

    .line 499
    .line 500
    invoke-virtual {v6, v4, v1}, Lma0;->h(ZLs60;)Ljava/lang/Object;

    .line 501
    .line 502
    .line 503
    move-result-object v0

    .line 504
    if-eq v0, v3, :cond_18

    .line 505
    .line 506
    :goto_13
    check-cast v0, Lpo2;
    :try_end_1a
    .catchall {:try_start_1a .. :try_end_1a} :catchall_9

    .line 507
    .line 508
    goto :goto_15

    .line 509
    :catchall_9
    move-exception v0

    .line 510
    invoke-virtual {v6}, Lma0;->c()Lan2;

    .line 511
    .line 512
    .line 513
    move-result-object v2

    .line 514
    iput-object v0, v1, Lga0;->Y:Ljava/lang/Object;

    .line 515
    .line 516
    iput-byte v5, v1, Lga0;->X:B

    .line 517
    .line 518
    invoke-virtual {v2}, Lan2;->a()Ljava/lang/Integer;

    .line 519
    .line 520
    .line 521
    move-result-object v1

    .line 522
    if-eq v1, v3, :cond_18

    .line 523
    .line 524
    :goto_14
    check-cast v1, Ljava/lang/Number;

    .line 525
    .line 526
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 527
    .line 528
    .line 529
    move-result v1

    .line 530
    new-instance v2, Lxa2;

    .line 531
    .line 532
    invoke-direct {v2, v1, v0}, Lxa2;-><init>(ILjava/lang/Throwable;)V

    .line 533
    .line 534
    .line 535
    move-object v0, v2

    .line 536
    :goto_15
    sget-object v1, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 537
    .line 538
    new-instance v3, Li12;

    .line 539
    .line 540
    invoke-direct {v3, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 541
    .line 542
    .line 543
    :cond_18
    :goto_16
    return-object v3

    .line 544
    nop

    .line 545
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
