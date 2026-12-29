.class public final Lov;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public W:Lpc2;

.field public X:Lpc2;

.field public Y:Lpc2;

.field public Z:Lpc2;

.field public a0:Z

.field public synthetic b0:Ljava/lang/Object;

.field public final synthetic c0:Lpv;

.field public final synthetic d0:Ljava/lang/String;

.field public final synthetic e0:Lb5;


# direct methods
.method public constructor <init>(Lpv;Ljava/lang/String;Lb5;Lq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lov;->c0:Lpv;

    .line 2
    .line 3
    iput-object p2, p0, Lov;->d0:Ljava/lang/String;

    .line 4
    .line 5
    iput-object p3, p0, Lov;->e0:Lb5;

    .line 6
    .line 7
    const/4 p1, 0x2

    .line 8
    invoke-direct {p0, p1, p4}, Lht2;-><init>(ILq60;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 3

    .line 1
    new-instance v0, Lov;

    .line 2
    .line 3
    iget-object v1, p0, Lov;->d0:Ljava/lang/String;

    .line 4
    .line 5
    iget-object v2, p0, Lov;->e0:Lb5;

    .line 6
    .line 7
    iget-object p0, p0, Lov;->c0:Lpv;

    .line 8
    .line 9
    invoke-direct {v0, p0, v1, v2, p2}, Lov;-><init>(Lpv;Ljava/lang/String;Lb5;Lq60;)V

    .line 10
    .line 11
    .line 12
    iput-object p1, v0, Lov;->b0:Ljava/lang/Object;

    .line 13
    .line 14
    return-object v0
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Lp70;

    .line 2
    .line 3
    check-cast p2, Lq60;

    .line 4
    .line 5
    invoke-virtual {p0, p1, p2}, Lov;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Lov;

    .line 10
    .line 11
    sget-object p1, Ln13;->a:Ln13;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lov;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 14

    .line 1
    iget-object v0, p0, Lov;->b0:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lp70;

    .line 4
    .line 5
    iget-boolean v1, p0, Lov;->a0:Z

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    const-string v3, "CXCP"

    .line 9
    .line 10
    iget-object v7, p0, Lov;->e0:Lb5;

    .line 11
    .line 12
    const/4 v10, 0x1

    .line 13
    const/4 v8, 0x0

    .line 14
    if-eqz v1, :cond_1

    .line 15
    .line 16
    if-ne v1, v10, :cond_0

    .line 17
    .line 18
    iget-object v1, p0, Lov;->Z:Lpc2;

    .line 19
    .line 20
    iget-object v4, p0, Lov;->Y:Lpc2;

    .line 21
    .line 22
    iget-object v5, p0, Lov;->X:Lpc2;

    .line 23
    .line 24
    iget-object v6, p0, Lov;->W:Lpc2;

    .line 25
    .line 26
    :try_start_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 27
    .line 28
    .line 29
    goto/16 :goto_1

    .line 30
    .line 31
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 32
    .line 33
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    const/4 p0, 0x0

    .line 37
    return-object p0

    .line 38
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 39
    .line 40
    .line 41
    new-instance p1, Lpc2;

    .line 42
    .line 43
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 44
    .line 45
    .line 46
    new-instance v4, Lon;

    .line 47
    .line 48
    iget-object v6, p0, Lov;->d0:Ljava/lang/String;

    .line 49
    .line 50
    const/4 v9, 0x1

    .line 51
    iget-object v5, p0, Lov;->c0:Lpv;

    .line 52
    .line 53
    invoke-direct/range {v4 .. v9}, Lon;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 54
    .line 55
    .line 56
    const/4 v1, 0x3

    .line 57
    invoke-static {v0, v8, v4, v1}, Lwv3;->a(Lp70;Lg70;Lkotlin/jvm/functions/Function2;I)Lbd0;

    .line 58
    .line 59
    .line 60
    move-result-object v4

    .line 61
    iput-object v4, p1, Lpc2;->W:Ljava/lang/Object;

    .line 62
    .line 63
    new-instance v4, Lpc2;

    .line 64
    .line 65
    invoke-direct {v4}, Ljava/lang/Object;-><init>()V

    .line 66
    .line 67
    .line 68
    new-instance v6, Lt2;

    .line 69
    .line 70
    invoke-direct {v6, v7, v8, v1}, Lt2;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 71
    .line 72
    .line 73
    invoke-static {v0, v8, v6, v1}, Lwv3;->a(Lp70;Lg70;Lkotlin/jvm/functions/Function2;I)Lbd0;

    .line 74
    .line 75
    .line 76
    move-result-object v6

    .line 77
    iput-object v6, v4, Lpc2;->W:Ljava/lang/Object;

    .line 78
    .line 79
    new-instance v6, Lpc2;

    .line 80
    .line 81
    invoke-direct {v6}, Ljava/lang/Object;-><init>()V

    .line 82
    .line 83
    .line 84
    new-instance v9, Lnv;

    .line 85
    .line 86
    const/4 v11, 0x2

    .line 87
    invoke-direct {v9, v11, v8}, Lht2;-><init>(ILq60;)V

    .line 88
    .line 89
    .line 90
    invoke-static {v0, v8, v8, v9, v1}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 91
    .line 92
    .line 93
    move-result-object v9

    .line 94
    iput-object v9, v6, Lpc2;->W:Ljava/lang/Object;

    .line 95
    .line 96
    new-instance v9, Lpc2;

    .line 97
    .line 98
    invoke-direct {v9}, Ljava/lang/Object;-><init>()V

    .line 99
    .line 100
    .line 101
    new-instance v11, Ljv;

    .line 102
    .line 103
    invoke-direct {v11, v5, v8, v2}, Ljv;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 104
    .line 105
    .line 106
    invoke-static {v0, v8, v8, v11, v1}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 107
    .line 108
    .line 109
    move-result-object v1

    .line 110
    iput-object v1, v9, Lpc2;->W:Ljava/lang/Object;

    .line 111
    .line 112
    move-object v5, v6

    .line 113
    move-object v1, v9

    .line 114
    move-object v6, p1

    .line 115
    move-object p1, v4

    .line 116
    :goto_0
    invoke-static {v0}, Lyy3;->e(Lp70;)Z

    .line 117
    .line 118
    .line 119
    move-result v4

    .line 120
    if-eqz v4, :cond_c

    .line 121
    .line 122
    :try_start_1
    new-instance v11, Lkj2;

    .line 123
    .line 124
    invoke-interface {p0}, Lq60;->getContext()Lg70;

    .line 125
    .line 126
    .line 127
    move-result-object v4

    .line 128
    invoke-direct {v11, v4}, Lkj2;-><init>(Lg70;)V

    .line 129
    .line 130
    .line 131
    iget-object v4, v6, Lpc2;->W:Ljava/lang/Object;

    .line 132
    .line 133
    check-cast v4, Lad0;

    .line 134
    .line 135
    if-eqz v4, :cond_2

    .line 136
    .line 137
    invoke-interface {v4}, Lad0;->j()Lpe;

    .line 138
    .line 139
    .line 140
    move-result-object v4

    .line 141
    new-instance v9, Lkv;

    .line 142
    .line 143
    invoke-direct {v9, v6, v8, v2}, Lkv;-><init>(Lpc2;Lq60;B)V

    .line 144
    .line 145
    .line 146
    invoke-virtual {v11, v4, v9}, Lkj2;->f(Lpe;Lkotlin/jvm/functions/Function2;)V

    .line 147
    .line 148
    .line 149
    :cond_2
    iget-object v4, p1, Lpc2;->W:Ljava/lang/Object;

    .line 150
    .line 151
    check-cast v4, Lad0;

    .line 152
    .line 153
    if-eqz v4, :cond_3

    .line 154
    .line 155
    invoke-interface {v4}, Lad0;->j()Lpe;

    .line 156
    .line 157
    .line 158
    move-result-object v4

    .line 159
    new-instance v9, Lkv;

    .line 160
    .line 161
    invoke-direct {v9, p1, v8, v10}, Lkv;-><init>(Lpc2;Lq60;B)V

    .line 162
    .line 163
    .line 164
    invoke-virtual {v11, v4, v9}, Lkj2;->f(Lpe;Lkotlin/jvm/functions/Function2;)V

    .line 165
    .line 166
    .line 167
    :cond_3
    iget-object v4, v5, Lpc2;->W:Ljava/lang/Object;

    .line 168
    .line 169
    check-cast v4, Lzg1;

    .line 170
    .line 171
    if-eqz v4, :cond_4

    .line 172
    .line 173
    invoke-interface {v4}, Lzg1;->F()Ltl0;

    .line 174
    .line 175
    .line 176
    move-result-object v12

    .line 177
    new-instance v4, Llv;

    .line 178
    .line 179
    const/4 v9, 0x0

    .line 180
    invoke-direct/range {v4 .. v9}, Llv;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 181
    .line 182
    .line 183
    invoke-virtual {v11, v12, v4}, Lkj2;->g(Ltl0;Lkotlin/jvm/functions/Function1;)V

    .line 184
    .line 185
    .line 186
    :cond_4
    iget-object v4, v1, Lpc2;->W:Ljava/lang/Object;

    .line 187
    .line 188
    check-cast v4, Lzg1;

    .line 189
    .line 190
    if-eqz v4, :cond_5

    .line 191
    .line 192
    invoke-interface {v4}, Lzg1;->F()Ltl0;

    .line 193
    .line 194
    .line 195
    move-result-object v4

    .line 196
    new-instance v9, Lmv;

    .line 197
    .line 198
    invoke-direct {v9, v1, v8, v2}, Lmv;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 199
    .line 200
    .line 201
    invoke-virtual {v11, v4, v9}, Lkj2;->g(Ltl0;Lkotlin/jvm/functions/Function1;)V

    .line 202
    .line 203
    .line 204
    :cond_5
    iput-object v0, p0, Lov;->b0:Ljava/lang/Object;

    .line 205
    .line 206
    iput-object v6, p0, Lov;->W:Lpc2;

    .line 207
    .line 208
    iput-object p1, p0, Lov;->X:Lpc2;

    .line 209
    .line 210
    iput-object v5, p0, Lov;->Y:Lpc2;

    .line 211
    .line 212
    iput-object v1, p0, Lov;->Z:Lpc2;

    .line 213
    .line 214
    iput-boolean v10, p0, Lov;->a0:Z

    .line 215
    .line 216
    invoke-static {v11, p0}, Lkj2;->c(Lkj2;Ls60;)Ljava/lang/Object;

    .line 217
    .line 218
    .line 219
    move-result-object v4
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 220
    sget-object v9, Lq70;->W:Lq70;

    .line 221
    .line 222
    if-ne v4, v9, :cond_6

    .line 223
    .line 224
    return-object v9

    .line 225
    :cond_6
    move-object v13, v5

    .line 226
    move-object v5, p1

    .line 227
    move-object p1, v4

    .line 228
    move-object v4, v13

    .line 229
    :goto_1
    :try_start_2
    check-cast p1, Lxz1;

    .line 230
    .line 231
    if-eqz p1, :cond_b

    .line 232
    .line 233
    new-instance p0, Ljava/lang/StringBuilder;

    .line 234
    .line 235
    invoke-direct {p0}, Ljava/lang/StringBuilder;-><init>()V

    .line 236
    .line 237
    .line 238
    const-string v0, "Camera open completed: "

    .line 239
    .line 240
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 241
    .line 242
    .line 243
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 244
    .line 245
    .line 246
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 247
    .line 248
    .line 249
    move-result-object p0

    .line 250
    invoke-static {v3, p0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 251
    .line 252
    .line 253
    iget-object p0, v6, Lpc2;->W:Ljava/lang/Object;

    .line 254
    .line 255
    check-cast p0, Lad0;

    .line 256
    .line 257
    if-eqz p0, :cond_7

    .line 258
    .line 259
    check-cast p0, Loh1;

    .line 260
    .line 261
    invoke-virtual {p0, v8}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 262
    .line 263
    .line 264
    :cond_7
    iget-object p0, v5, Lpc2;->W:Ljava/lang/Object;

    .line 265
    .line 266
    check-cast p0, Lad0;

    .line 267
    .line 268
    if-eqz p0, :cond_8

    .line 269
    .line 270
    check-cast p0, Loh1;

    .line 271
    .line 272
    invoke-virtual {p0, v8}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 273
    .line 274
    .line 275
    :cond_8
    iget-object p0, v4, Lpc2;->W:Ljava/lang/Object;

    .line 276
    .line 277
    check-cast p0, Lzg1;

    .line 278
    .line 279
    if-eqz p0, :cond_9

    .line 280
    .line 281
    invoke-interface {p0, v8}, Lzg1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 282
    .line 283
    .line 284
    :cond_9
    iget-object p0, v1, Lpc2;->W:Ljava/lang/Object;

    .line 285
    .line 286
    check-cast p0, Lzg1;

    .line 287
    .line 288
    if-eqz p0, :cond_a

    .line 289
    .line 290
    invoke-interface {p0, v8}, Lzg1;->e(Ljava/util/concurrent/CancellationException;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 291
    .line 292
    .line 293
    :cond_a
    return-object p1

    .line 294
    :cond_b
    move-object p1, v5

    .line 295
    move-object v5, v4

    .line 296
    goto/16 :goto_0

    .line 297
    .line 298
    :catchall_0
    move-exception v0

    .line 299
    move-object p0, v0

    .line 300
    const-string p1, "Unexpected throwable during camera opening!"

    .line 301
    .line 302
    invoke-static {v3, p1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 303
    .line 304
    .line 305
    throw p0

    .line 306
    :cond_c
    new-instance p0, Lxz1;

    .line 307
    .line 308
    new-instance p1, Lbs;

    .line 309
    .line 310
    const/16 v0, 0xc

    .line 311
    .line 312
    invoke-direct {p1, v0}, Lbs;-><init>(I)V

    .line 313
    .line 314
    .line 315
    invoke-direct {p0, v8, p1, v10}, Lxz1;-><init>(Lb5;Lbs;I)V

    .line 316
    .line 317
    .line 318
    return-object p0
.end method
