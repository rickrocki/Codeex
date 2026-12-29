.class public final Ldj;
.super Lqd0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic c:B

.field public final d:Z

.field public final e:Ljava/lang/Object;

.field public final f:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Lej;Ly50;Lbj;Z)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-byte v0, p0, Ldj;->c:B

    .line 3
    .line 4
    iput-object p1, p0, Ldj;->f:Ljava/lang/Object;

    .line 5
    .line 6
    iput-object p3, p0, Ldj;->e:Ljava/lang/Object;

    .line 7
    .line 8
    iput-boolean p4, p0, Ldj;->d:Z

    .line 9
    .line 10
    invoke-direct {p0, p2}, Lqd0;-><init>(Ly50;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public synthetic constructor <init>(Ly50;Ljava/lang/Object;Ljava/lang/Object;ZB)V
    .locals 0

    .line 14
    iput-byte p5, p0, Ldj;->c:B

    invoke-direct {p0, p1}, Lqd0;-><init>(Ly50;)V

    iput-object p2, p0, Ldj;->e:Ljava/lang/Object;

    iput-object p3, p0, Ldj;->f:Ljava/lang/Object;

    iput-boolean p4, p0, Ldj;->d:Z

    return-void
.end method


# virtual methods
.method public final f(ILjava/lang/Object;)V
    .locals 10

    .line 1
    iget-byte v0, p0, Ldj;->c:B

    .line 2
    .line 3
    const/high16 v1, 0x3f800000    # 1.0f

    .line 4
    .line 5
    iget-object v2, p0, Ldj;->e:Ljava/lang/Object;

    .line 6
    .line 7
    iget-object v3, p0, Ldj;->f:Ljava/lang/Object;

    .line 8
    .line 9
    iget-boolean v4, p0, Ldj;->d:Z

    .line 10
    .line 11
    const/4 v5, 0x1

    .line 12
    iget-object p0, p0, Lqd0;->b:Ly50;

    .line 13
    .line 14
    const/4 v6, 0x0

    .line 15
    packed-switch v0, :pswitch_data_0

    .line 16
    .line 17
    .line 18
    check-cast p2, Lx10;

    .line 19
    .line 20
    if-nez p2, :cond_0

    .line 21
    .line 22
    and-int/lit8 p2, p1, 0x1

    .line 23
    .line 24
    if-ne p2, v5, :cond_3

    .line 25
    .line 26
    check-cast p0, Ldh;

    .line 27
    .line 28
    invoke-virtual {p0, p1, v6}, Ldh;->e(ILjava/lang/Object;)V

    .line 29
    .line 30
    .line 31
    goto :goto_0

    .line 32
    :cond_0
    and-int/lit8 v0, p1, 0x1

    .line 33
    .line 34
    if-ne v0, v5, :cond_3

    .line 35
    .line 36
    if-eqz v4, :cond_1

    .line 37
    .line 38
    check-cast v3, Ljq1;

    .line 39
    .line 40
    check-cast v2, Lbj;

    .line 41
    .line 42
    invoke-interface {v3, v2, p2}, Ljq1;->l(Lqm;Lx10;)Lx10;

    .line 43
    .line 44
    .line 45
    move-result-object v6

    .line 46
    :cond_1
    :try_start_0
    move-object v0, p0

    .line 47
    check-cast v0, Ldh;

    .line 48
    .line 49
    invoke-virtual {v0, v1}, Ldh;->g(F)V

    .line 50
    .line 51
    .line 52
    if-eqz v6, :cond_2

    .line 53
    .line 54
    move-object p2, v6

    .line 55
    :cond_2
    check-cast p0, Ldh;

    .line 56
    .line 57
    invoke-virtual {p0, p1, p2}, Ldh;->e(ILjava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 58
    .line 59
    .line 60
    invoke-static {v6}, Lx10;->j(Lx10;)V

    .line 61
    .line 62
    .line 63
    goto :goto_0

    .line 64
    :catchall_0
    move-exception p0

    .line 65
    invoke-static {v6}, Lx10;->j(Lx10;)V

    .line 66
    .line 67
    .line 68
    throw p0

    .line 69
    :cond_3
    :goto_0
    return-void

    .line 70
    :pswitch_0
    check-cast p2, Ldl0;

    .line 71
    .line 72
    :try_start_1
    invoke-static {}, Lqy0;->c()V

    .line 73
    .line 74
    .line 75
    and-int/lit8 v0, p1, 0x1

    .line 76
    .line 77
    if-ne v0, v5, :cond_6

    .line 78
    .line 79
    if-eqz p2, :cond_6

    .line 80
    .line 81
    and-int/lit8 v0, p1, 0xa

    .line 82
    .line 83
    if-nez v0, :cond_6

    .line 84
    .line 85
    invoke-virtual {p2}, Ldl0;->z()V

    .line 86
    .line 87
    .line 88
    iget-object v0, p2, Ldl0;->X:Ljc1;

    .line 89
    .line 90
    sget-object v5, Ljc1;->c:Ljc1;

    .line 91
    .line 92
    if-eq v0, v5, :cond_6

    .line 93
    .line 94
    iget-object v0, p2, Ldl0;->W:Lx10;

    .line 95
    .line 96
    invoke-static {v0}, Lx10;->h(Lx10;)Lx10;

    .line 97
    .line 98
    .line 99
    move-result-object v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_4

    .line 100
    if-eqz v0, :cond_5

    .line 101
    .line 102
    if-eqz v4, :cond_4

    .line 103
    .line 104
    :try_start_2
    check-cast v2, Ll13;

    .line 105
    .line 106
    check-cast v3, Ltm2;

    .line 107
    .line 108
    iget-object v2, v2, Ll13;->W:Ljava/lang/Object;

    .line 109
    .line 110
    check-cast v2, Ltl0;

    .line 111
    .line 112
    invoke-virtual {v2, v3, v0}, Ltl0;->l(Lqm;Lx10;)Lx10;

    .line 113
    .line 114
    .line 115
    move-result-object v6
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 116
    goto :goto_1

    .line 117
    :catchall_1
    move-exception p0

    .line 118
    :try_start_3
    invoke-virtual {v0}, Lx10;->close()V

    .line 119
    .line 120
    .line 121
    throw p0

    .line 122
    :cond_4
    :goto_1
    invoke-virtual {v0}, Lx10;->close()V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_4

    .line 123
    .line 124
    .line 125
    if-eqz v6, :cond_5

    .line 126
    .line 127
    :try_start_4
    new-instance v0, Ldl0;

    .line 128
    .line 129
    invoke-direct {v0, v6}, Ldl0;-><init>(Lx10;)V

    .line 130
    .line 131
    .line 132
    invoke-virtual {v0, p2}, Ldl0;->h(Ldl0;)V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_3

    .line 133
    .line 134
    .line 135
    :try_start_5
    invoke-virtual {v6}, Lx10;->close()V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_4

    .line 136
    .line 137
    .line 138
    :try_start_6
    move-object p2, p0

    .line 139
    check-cast p2, Ldh;

    .line 140
    .line 141
    invoke-virtual {p2, v1}, Ldh;->g(F)V

    .line 142
    .line 143
    .line 144
    check-cast p0, Ldh;

    .line 145
    .line 146
    invoke-virtual {p0, p1, v0}, Ldh;->e(ILjava/lang/Object;)V
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_2

    .line 147
    .line 148
    .line 149
    :try_start_7
    invoke-virtual {v0}, Ldl0;->close()V

    .line 150
    .line 151
    .line 152
    goto :goto_2

    .line 153
    :catchall_2
    move-exception p0

    .line 154
    invoke-virtual {v0}, Ldl0;->close()V

    .line 155
    .line 156
    .line 157
    throw p0

    .line 158
    :catchall_3
    move-exception p0

    .line 159
    invoke-virtual {v6}, Lx10;->close()V

    .line 160
    .line 161
    .line 162
    throw p0

    .line 163
    :cond_5
    check-cast p0, Ldh;

    .line 164
    .line 165
    invoke-virtual {p0, p1, p2}, Ldh;->e(ILjava/lang/Object;)V

    .line 166
    .line 167
    .line 168
    goto :goto_2

    .line 169
    :cond_6
    check-cast p0, Ldh;

    .line 170
    .line 171
    invoke-virtual {p0, p1, p2}, Ldh;->e(ILjava/lang/Object;)V
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_4

    .line 172
    .line 173
    .line 174
    :goto_2
    invoke-static {}, Lqy0;->c()V

    .line 175
    .line 176
    .line 177
    return-void

    .line 178
    :catchall_4
    move-exception p0

    .line 179
    invoke-static {}, Lqy0;->c()V

    .line 180
    .line 181
    .line 182
    throw p0

    .line 183
    :pswitch_1
    check-cast p2, Lx10;

    .line 184
    .line 185
    check-cast v2, Lbj;

    .line 186
    .line 187
    check-cast v3, Lej;

    .line 188
    .line 189
    iget-object v0, v3, Lej;->c:Ljava/lang/Object;

    .line 190
    .line 191
    check-cast v0, Ljq1;

    .line 192
    .line 193
    :try_start_8
    invoke-static {}, Lqy0;->c()V

    .line 194
    .line 195
    .line 196
    and-int/lit8 v3, p1, 0x1

    .line 197
    .line 198
    if-eq v3, v5, :cond_7

    .line 199
    .line 200
    const/4 v5, 0x0

    .line 201
    :cond_7
    if-nez p2, :cond_8

    .line 202
    .line 203
    if-eqz v5, :cond_f

    .line 204
    .line 205
    check-cast p0, Ldh;

    .line 206
    .line 207
    invoke-virtual {p0, p1, v6}, Ldh;->e(ILjava/lang/Object;)V

    .line 208
    .line 209
    .line 210
    goto :goto_4

    .line 211
    :cond_8
    invoke-virtual {p2}, Lx10;->o()Ljava/lang/Object;

    .line 212
    .line 213
    .line 214
    move-result-object v3

    .line 215
    check-cast v3, Lu10;

    .line 216
    .line 217
    and-int/lit8 v3, p1, 0x8

    .line 218
    .line 219
    const/16 v7, 0x8

    .line 220
    .line 221
    if-ne v3, v7, :cond_9

    .line 222
    .line 223
    check-cast p0, Ldh;

    .line 224
    .line 225
    invoke-virtual {p0, p1, p2}, Ldh;->e(ILjava/lang/Object;)V

    .line 226
    .line 227
    .line 228
    goto :goto_4

    .line 229
    :cond_9
    if-nez v5, :cond_b

    .line 230
    .line 231
    invoke-interface {v0, v2}, Ljq1;->j(Lqm;)Lx10;

    .line 232
    .line 233
    .line 234
    move-result-object v3
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_7

    .line 235
    if-eqz v3, :cond_b

    .line 236
    .line 237
    :try_start_9
    invoke-virtual {p2}, Lx10;->o()Ljava/lang/Object;

    .line 238
    .line 239
    .line 240
    move-result-object v7

    .line 241
    check-cast v7, Lu10;

    .line 242
    .line 243
    invoke-interface {v7}, Lu10;->L()Lce1;

    .line 244
    .line 245
    .line 246
    move-result-object v7

    .line 247
    invoke-virtual {v3}, Lx10;->o()Ljava/lang/Object;

    .line 248
    .line 249
    .line 250
    move-result-object v8

    .line 251
    check-cast v8, Lu10;

    .line 252
    .line 253
    invoke-interface {v8}, Lu10;->L()Lce1;

    .line 254
    .line 255
    .line 256
    move-result-object v8

    .line 257
    iget-boolean v9, v8, Lce1;->c:Z

    .line 258
    .line 259
    if-nez v9, :cond_a

    .line 260
    .line 261
    iget v8, v8, Lce1;->a:I

    .line 262
    .line 263
    iget v7, v7, Lce1;->a:I
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_5

    .line 264
    .line 265
    if-ge v8, v7, :cond_a

    .line 266
    .line 267
    :try_start_a
    invoke-virtual {v3}, Lx10;->close()V
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_7

    .line 268
    .line 269
    .line 270
    goto :goto_3

    .line 271
    :cond_a
    :try_start_b
    check-cast p0, Ldh;

    .line 272
    .line 273
    invoke-virtual {p0, p1, v3}, Ldh;->e(ILjava/lang/Object;)V
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_5

    .line 274
    .line 275
    .line 276
    :try_start_c
    invoke-virtual {v3}, Lx10;->close()V

    .line 277
    .line 278
    .line 279
    goto :goto_4

    .line 280
    :catchall_5
    move-exception p0

    .line 281
    invoke-virtual {v3}, Lx10;->close()V

    .line 282
    .line 283
    .line 284
    throw p0

    .line 285
    :cond_b
    :goto_3
    if-eqz v4, :cond_c

    .line 286
    .line 287
    invoke-interface {v0, v2, p2}, Ljq1;->l(Lqm;Lx10;)Lx10;

    .line 288
    .line 289
    .line 290
    move-result-object v6
    :try_end_c
    .catchall {:try_start_c .. :try_end_c} :catchall_7

    .line 291
    :cond_c
    if-eqz v5, :cond_d

    .line 292
    .line 293
    :try_start_d
    move-object v0, p0

    .line 294
    check-cast v0, Ldh;

    .line 295
    .line 296
    invoke-virtual {v0, v1}, Ldh;->g(F)V

    .line 297
    .line 298
    .line 299
    :cond_d
    if-eqz v6, :cond_e

    .line 300
    .line 301
    move-object p2, v6

    .line 302
    :cond_e
    check-cast p0, Ldh;

    .line 303
    .line 304
    invoke-virtual {p0, p1, p2}, Ldh;->e(ILjava/lang/Object;)V
    :try_end_d
    .catchall {:try_start_d .. :try_end_d} :catchall_6

    .line 305
    .line 306
    .line 307
    :try_start_e
    invoke-static {v6}, Lx10;->j(Lx10;)V
    :try_end_e
    .catchall {:try_start_e .. :try_end_e} :catchall_7

    .line 308
    .line 309
    .line 310
    :cond_f
    :goto_4
    invoke-static {}, Lqy0;->c()V

    .line 311
    .line 312
    .line 313
    return-void

    .line 314
    :catchall_6
    move-exception p0

    .line 315
    :try_start_f
    invoke-static {v6}, Lx10;->j(Lx10;)V

    .line 316
    .line 317
    .line 318
    throw p0
    :try_end_f
    .catchall {:try_start_f .. :try_end_f} :catchall_7

    .line 319
    :catchall_7
    move-exception p0

    .line 320
    invoke-static {}, Lqy0;->c()V

    .line 321
    .line 322
    .line 323
    throw p0

    .line 324
    nop

    .line 325
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
