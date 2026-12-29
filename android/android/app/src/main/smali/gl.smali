.class public final Lgl;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lw83;


# instance fields
.field public W:Ljava/lang/Object;

.field public X:Lzw;

.field public final synthetic Y:Lkl;


# direct methods
.method public constructor <init>(Lkl;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lgl;->Y:Lkl;

    .line 5
    .line 6
    sget-object p1, Lml;->p:Lou0;

    .line 7
    .line 8
    iput-object p1, p0, Lgl;->W:Ljava/lang/Object;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final a(Lfj2;I)V
    .locals 0

    .line 1
    iget-object p0, p0, Lgl;->X:Lzw;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0, p1, p2}, Lzw;->a(Lfj2;I)V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method public final b(Ls60;)Ljava/lang/Object;
    .locals 15

    .line 1
    iget-object v0, p0, Lgl;->W:Ljava/lang/Object;

    .line 2
    .line 3
    sget-object v1, Lml;->p:Lou0;

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    if-eq v0, v1, :cond_0

    .line 7
    .line 8
    sget-object v1, Lml;->l:Lou0;

    .line 9
    .line 10
    if-ne v0, v1, :cond_13

    .line 11
    .line 12
    :cond_0
    sget-object v0, Lkl;->d0:Ljava/util/concurrent/atomic/AtomicReferenceFieldUpdater;

    .line 13
    .line 14
    iget-object v6, p0, Lgl;->Y:Lkl;

    .line 15
    .line 16
    invoke-virtual {v0, v6}, Ljava/util/concurrent/atomic/AtomicReferenceFieldUpdater;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    check-cast v0, Ll00;

    .line 21
    .line 22
    :goto_0
    invoke-virtual {v6}, Lkl;->u()Z

    .line 23
    .line 24
    .line 25
    move-result v1

    .line 26
    if-eqz v1, :cond_2

    .line 27
    .line 28
    sget-object v0, Lml;->l:Lou0;

    .line 29
    .line 30
    iput-object v0, p0, Lgl;->W:Ljava/lang/Object;

    .line 31
    .line 32
    invoke-virtual {v6}, Lkl;->l()Ljava/lang/Throwable;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    if-nez v0, :cond_1

    .line 37
    .line 38
    const/4 v2, 0x0

    .line 39
    goto/16 :goto_4

    .line 40
    .line 41
    :cond_1
    sget v1, Ldo2;->a:I

    .line 42
    .line 43
    throw v0

    .line 44
    :cond_2
    sget-object v1, Lkl;->a0:Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;

    .line 45
    .line 46
    invoke-virtual {v1, v6}, Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;->getAndIncrement(Ljava/lang/Object;)J

    .line 47
    .line 48
    .line 49
    move-result-wide v3

    .line 50
    sget v1, Lml;->b:I

    .line 51
    .line 52
    int-to-long v7, v1

    .line 53
    div-long v9, v3, v7

    .line 54
    .line 55
    rem-long v7, v3, v7

    .line 56
    .line 57
    long-to-int v8, v7

    .line 58
    iget-wide v11, v0, Lfj2;->Z:J

    .line 59
    .line 60
    cmp-long v1, v11, v9

    .line 61
    .line 62
    if-eqz v1, :cond_3

    .line 63
    .line 64
    invoke-virtual {v6, v9, v10, v0}, Lkl;->i(JLl00;)Ll00;

    .line 65
    .line 66
    .line 67
    move-result-object v1

    .line 68
    if-nez v1, :cond_4

    .line 69
    .line 70
    goto :goto_0

    .line 71
    :cond_3
    move-object v1, v0

    .line 72
    :cond_4
    const/4 v11, 0x0

    .line 73
    move-object v7, v1

    .line 74
    move-wide v9, v3

    .line 75
    invoke-virtual/range {v6 .. v11}, Lkl;->G(Ll00;IJLjava/lang/Object;)Ljava/lang/Object;

    .line 76
    .line 77
    .line 78
    move-result-object v0

    .line 79
    sget-object v7, Lml;->m:Lou0;

    .line 80
    .line 81
    const/4 v9, 0x0

    .line 82
    if-eq v0, v7, :cond_14

    .line 83
    .line 84
    sget-object v10, Lml;->o:Lou0;

    .line 85
    .line 86
    if-ne v0, v10, :cond_6

    .line 87
    .line 88
    invoke-virtual {v6}, Lkl;->q()J

    .line 89
    .line 90
    .line 91
    move-result-wide v7

    .line 92
    cmp-long v0, v3, v7

    .line 93
    .line 94
    if-gez v0, :cond_5

    .line 95
    .line 96
    invoke-virtual {v1}, Lx40;->a()V

    .line 97
    .line 98
    .line 99
    :cond_5
    move-object v0, v1

    .line 100
    goto :goto_0

    .line 101
    :cond_6
    sget-object v11, Lml;->n:Lou0;

    .line 102
    .line 103
    if-ne v0, v11, :cond_12

    .line 104
    .line 105
    iget-object v0, p0, Lgl;->Y:Lkl;

    .line 106
    .line 107
    invoke-static/range {p1 .. p1}, Lvh3;->b(Lq60;)Lq60;

    .line 108
    .line 109
    .line 110
    move-result-object v2

    .line 111
    invoke-static {v2}, Lvx3;->b(Lq60;)Lzw;

    .line 112
    .line 113
    .line 114
    move-result-object v11

    .line 115
    :try_start_0
    iput-object v11, p0, Lgl;->X:Lzw;

    .line 116
    .line 117
    move-object v5, p0

    .line 118
    move v2, v8

    .line 119
    invoke-virtual/range {v0 .. v5}, Lkl;->G(Ll00;IJLjava/lang/Object;)Ljava/lang/Object;

    .line 120
    .line 121
    .line 122
    move-result-object v8

    .line 123
    iget-object v12, v0, Lkl;->X:Lkotlin/jvm/functions/Function1;

    .line 124
    .line 125
    if-ne v8, v7, :cond_7

    .line 126
    .line 127
    invoke-virtual {p0, v1, v2}, Lgl;->a(Lfj2;I)V

    .line 128
    .line 129
    .line 130
    goto/16 :goto_3

    .line 131
    .line 132
    :cond_7
    if-ne v8, v10, :cond_10

    .line 133
    .line 134
    invoke-virtual {v0}, Lkl;->q()J

    .line 135
    .line 136
    .line 137
    move-result-wide v7

    .line 138
    cmp-long v2, v3, v7

    .line 139
    .line 140
    if-gez v2, :cond_8

    .line 141
    .line 142
    invoke-virtual {v1}, Lx40;->a()V

    .line 143
    .line 144
    .line 145
    :cond_8
    sget-object v1, Lkl;->d0:Ljava/util/concurrent/atomic/AtomicReferenceFieldUpdater;

    .line 146
    .line 147
    invoke-virtual {v1, v0}, Ljava/util/concurrent/atomic/AtomicReferenceFieldUpdater;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 148
    .line 149
    .line 150
    move-result-object v1

    .line 151
    check-cast v1, Ll00;

    .line 152
    .line 153
    :cond_9
    :goto_1
    invoke-virtual {v0}, Lkl;->u()Z

    .line 154
    .line 155
    .line 156
    move-result v2

    .line 157
    if-eqz v2, :cond_b

    .line 158
    .line 159
    iget-object v0, p0, Lgl;->X:Lzw;

    .line 160
    .line 161
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 162
    .line 163
    .line 164
    iput-object v9, p0, Lgl;->X:Lzw;

    .line 165
    .line 166
    sget-object v1, Lml;->l:Lou0;

    .line 167
    .line 168
    iput-object v1, p0, Lgl;->W:Ljava/lang/Object;

    .line 169
    .line 170
    invoke-virtual {v6}, Lkl;->l()Ljava/lang/Throwable;

    .line 171
    .line 172
    .line 173
    move-result-object v1

    .line 174
    if-nez v1, :cond_a

    .line 175
    .line 176
    sget-object v1, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 177
    .line 178
    invoke-virtual {v0, v1}, Lzw;->resumeWith(Ljava/lang/Object;)V

    .line 179
    .line 180
    .line 181
    goto/16 :goto_3

    .line 182
    .line 183
    :cond_a
    new-instance v2, Lye2;

    .line 184
    .line 185
    invoke-direct {v2, v1}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 186
    .line 187
    .line 188
    invoke-virtual {v0, v2}, Lzw;->resumeWith(Ljava/lang/Object;)V

    .line 189
    .line 190
    .line 191
    goto :goto_3

    .line 192
    :cond_b
    sget-object v2, Lkl;->a0:Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;

    .line 193
    .line 194
    invoke-virtual {v2, v0}, Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;->getAndIncrement(Ljava/lang/Object;)J

    .line 195
    .line 196
    .line 197
    move-result-wide v3

    .line 198
    sget v2, Lml;->b:I

    .line 199
    .line 200
    int-to-long v7, v2

    .line 201
    div-long v13, v3, v7

    .line 202
    .line 203
    rem-long v7, v3, v7

    .line 204
    .line 205
    long-to-int v2, v7

    .line 206
    iget-wide v7, v1, Lfj2;->Z:J

    .line 207
    .line 208
    cmp-long v7, v7, v13

    .line 209
    .line 210
    if-eqz v7, :cond_c

    .line 211
    .line 212
    invoke-virtual {v0, v13, v14, v1}, Lkl;->i(JLl00;)Ll00;

    .line 213
    .line 214
    .line 215
    move-result-object v7

    .line 216
    if-eqz v7, :cond_9

    .line 217
    .line 218
    move-object v1, v7

    .line 219
    :cond_c
    move-object v5, p0

    .line 220
    invoke-virtual/range {v0 .. v5}, Lkl;->G(Ll00;IJLjava/lang/Object;)Ljava/lang/Object;

    .line 221
    .line 222
    .line 223
    move-result-object v7

    .line 224
    sget-object v8, Lml;->m:Lou0;

    .line 225
    .line 226
    if-ne v7, v8, :cond_d

    .line 227
    .line 228
    invoke-virtual {p0, v1, v2}, Lgl;->a(Lfj2;I)V

    .line 229
    .line 230
    .line 231
    goto :goto_3

    .line 232
    :cond_d
    sget-object v2, Lml;->o:Lou0;

    .line 233
    .line 234
    if-ne v7, v2, :cond_e

    .line 235
    .line 236
    invoke-virtual {v0}, Lkl;->q()J

    .line 237
    .line 238
    .line 239
    move-result-wide v7

    .line 240
    cmp-long v2, v3, v7

    .line 241
    .line 242
    if-gez v2, :cond_9

    .line 243
    .line 244
    invoke-virtual {v1}, Lx40;->a()V

    .line 245
    .line 246
    .line 247
    goto :goto_1

    .line 248
    :cond_e
    sget-object v0, Lml;->n:Lou0;

    .line 249
    .line 250
    if-eq v7, v0, :cond_f

    .line 251
    .line 252
    invoke-virtual {v1}, Lx40;->a()V

    .line 253
    .line 254
    .line 255
    iput-object v7, p0, Lgl;->W:Ljava/lang/Object;

    .line 256
    .line 257
    iput-object v9, p0, Lgl;->X:Lzw;

    .line 258
    .line 259
    sget-object v0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 260
    .line 261
    if-eqz v12, :cond_11

    .line 262
    .line 263
    new-instance v9, Lel;

    .line 264
    .line 265
    invoke-direct {v9, v12, v7}, Lel;-><init>(Lkotlin/jvm/functions/Function1;Ljava/lang/Object;)V

    .line 266
    .line 267
    .line 268
    goto :goto_2

    .line 269
    :cond_f
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 270
    .line 271
    const-string v1, "unexpected"

    .line 272
    .line 273
    invoke-direct {v0, v1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 274
    .line 275
    .line 276
    throw v0

    .line 277
    :cond_10
    invoke-virtual {v1}, Lx40;->a()V

    .line 278
    .line 279
    .line 280
    iput-object v8, p0, Lgl;->W:Ljava/lang/Object;

    .line 281
    .line 282
    iput-object v9, p0, Lgl;->X:Lzw;

    .line 283
    .line 284
    sget-object v0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 285
    .line 286
    if-eqz v12, :cond_11

    .line 287
    .line 288
    new-instance v9, Lel;

    .line 289
    .line 290
    invoke-direct {v9, v12, v8}, Lel;-><init>(Lkotlin/jvm/functions/Function1;Ljava/lang/Object;)V

    .line 291
    .line 292
    .line 293
    :cond_11
    :goto_2
    invoke-virtual {v11, v0, v9}, Lzw;->c(Ljava/lang/Object;Lkotlin/jvm/functions/Function3;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 294
    .line 295
    .line 296
    :goto_3
    invoke-virtual {v11}, Lzw;->r()Ljava/lang/Object;

    .line 297
    .line 298
    .line 299
    move-result-object v0

    .line 300
    return-object v0

    .line 301
    :catchall_0
    move-exception v0

    .line 302
    invoke-virtual {v11}, Lzw;->A()V

    .line 303
    .line 304
    .line 305
    throw v0

    .line 306
    :cond_12
    invoke-virtual {v1}, Lx40;->a()V

    .line 307
    .line 308
    .line 309
    iput-object v0, p0, Lgl;->W:Ljava/lang/Object;

    .line 310
    .line 311
    :cond_13
    :goto_4
    invoke-static {v2}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 312
    .line 313
    .line 314
    move-result-object v0

    .line 315
    return-object v0

    .line 316
    :cond_14
    const-string v0, "unreachable"

    .line 317
    .line 318
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 319
    .line 320
    .line 321
    return-object v9
.end method

.method public final c()Ljava/lang/Object;
    .locals 2

    .line 1
    iget-object v0, p0, Lgl;->W:Ljava/lang/Object;

    .line 2
    .line 3
    sget-object v1, Lml;->p:Lou0;

    .line 4
    .line 5
    if-eq v0, v1, :cond_1

    .line 6
    .line 7
    iput-object v1, p0, Lgl;->W:Ljava/lang/Object;

    .line 8
    .line 9
    sget-object v1, Lml;->l:Lou0;

    .line 10
    .line 11
    if-eq v0, v1, :cond_0

    .line 12
    .line 13
    return-object v0

    .line 14
    :cond_0
    iget-object p0, p0, Lgl;->Y:Lkl;

    .line 15
    .line 16
    invoke-virtual {p0}, Lkl;->n()Ljava/lang/Throwable;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    sget v0, Ldo2;->a:I

    .line 21
    .line 22
    throw p0

    .line 23
    :cond_1
    const-string p0, "`hasNext()` has not been invoked"

    .line 24
    .line 25
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    const/4 p0, 0x0

    .line 29
    return-object p0
.end method
