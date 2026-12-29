.class public final Lwy;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public X:B

.field public Y:Ljava/lang/Object;

.field public final synthetic Z:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V
    .locals 0

    .line 1
    iput-byte p4, p0, Lwy;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lwy;->Y:Ljava/lang/Object;

    .line 4
    .line 5
    iput-object p2, p0, Lwy;->Z:Ljava/lang/Object;

    .line 6
    .line 7
    const/4 p1, 0x2

    .line 8
    invoke-direct {p0, p1, p3}, Lht2;-><init>(ILq60;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Lq60;B)V
    .locals 0

    .line 12
    iput-byte p3, p0, Lwy;->W:B

    iput-object p1, p0, Lwy;->Z:Ljava/lang/Object;

    const/4 p1, 0x2

    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 2

    .line 1
    iget-byte v0, p0, Lwy;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lwy;->Z:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    new-instance p0, Lwy;

    .line 9
    .line 10
    check-cast v1, Lxz2;

    .line 11
    .line 12
    const/4 v0, 0x3

    .line 13
    invoke-direct {p0, v1, p2, v0}, Lwy;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lwy;->Y:Ljava/lang/Object;

    .line 17
    .line 18
    return-object p0

    .line 19
    :pswitch_0
    new-instance p0, Lwy;

    .line 20
    .line 21
    check-cast v1, Lpe;

    .line 22
    .line 23
    const/4 p1, 0x2

    .line 24
    invoke-direct {p0, v1, p2, p1}, Lwy;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 25
    .line 26
    .line 27
    return-object p0

    .line 28
    :pswitch_1
    new-instance p1, Lwy;

    .line 29
    .line 30
    iget-object p0, p0, Lwy;->Y:Ljava/lang/Object;

    .line 31
    .line 32
    check-cast p0, Lma0;

    .line 33
    .line 34
    check-cast v1, Lvr1;

    .line 35
    .line 36
    const/4 v0, 0x1

    .line 37
    invoke-direct {p1, p0, v1, p2, v0}, Lwy;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 38
    .line 39
    .line 40
    return-object p1

    .line 41
    :pswitch_2
    new-instance p1, Lwy;

    .line 42
    .line 43
    iget-object p0, p0, Lwy;->Y:Ljava/lang/Object;

    .line 44
    .line 45
    check-cast p0, Ljava/util/List;

    .line 46
    .line 47
    check-cast v1, Lxy;

    .line 48
    .line 49
    const/4 v0, 0x0

    .line 50
    invoke-direct {p1, p0, v1, p2, v0}, Lwy;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 51
    .line 52
    .line 53
    return-object p1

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

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lwy;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p1, Lr12;

    .line 9
    .line 10
    check-cast p2, Lq60;

    .line 11
    .line 12
    invoke-virtual {p0, p1, p2}, Lwy;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Lwy;

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Lwy;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :pswitch_0
    check-cast p1, Lp70;

    .line 24
    .line 25
    check-cast p2, Lq60;

    .line 26
    .line 27
    invoke-virtual {p0, p1, p2}, Lwy;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    check-cast p0, Lwy;

    .line 32
    .line 33
    invoke-virtual {p0, v1}, Lwy;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    return-object p0

    .line 38
    :pswitch_1
    check-cast p1, Lp70;

    .line 39
    .line 40
    check-cast p2, Lq60;

    .line 41
    .line 42
    invoke-virtual {p0, p1, p2}, Lwy;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    check-cast p0, Lwy;

    .line 47
    .line 48
    invoke-virtual {p0, v1}, Lwy;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0

    .line 53
    :pswitch_2
    check-cast p1, Lp70;

    .line 54
    .line 55
    check-cast p2, Lq60;

    .line 56
    .line 57
    invoke-virtual {p0, p1, p2}, Lwy;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    check-cast p0, Lwy;

    .line 62
    .line 63
    invoke-virtual {p0, v1}, Lwy;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    return-object p0

    .line 68
    nop

    .line 69
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 11

    .line 1
    iget-byte v0, p0, Lwy;->W:B

    .line 2
    .line 3
    const/4 v1, 0x3

    .line 4
    sget-object v2, Ln13;->a:Ln13;

    .line 5
    .line 6
    iget-object v3, p0, Lwy;->Z:Ljava/lang/Object;

    .line 7
    .line 8
    const-string v4, "call to \'resume\' before \'invoke\' with coroutine"

    .line 9
    .line 10
    sget-object v5, Lq70;->W:Lq70;

    .line 11
    .line 12
    const/4 v6, 0x1

    .line 13
    const/4 v7, 0x2

    .line 14
    const/4 v8, 0x0

    .line 15
    packed-switch v0, :pswitch_data_0

    .line 16
    .line 17
    .line 18
    iget-byte v0, p0, Lwy;->X:B

    .line 19
    .line 20
    if-eqz v0, :cond_2

    .line 21
    .line 22
    if-eq v0, v6, :cond_1

    .line 23
    .line 24
    if-ne v0, v7, :cond_0

    .line 25
    .line 26
    :try_start_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catch Landroid/database/SQLException; {:try_start_0 .. :try_end_0} :catch_0

    .line 27
    .line 28
    .line 29
    goto :goto_1

    .line 30
    :cond_0
    invoke-static {v4}, Lyt2;->d(Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    move-object v5, v8

    .line 34
    goto :goto_2

    .line 35
    :cond_1
    iget-object v0, p0, Lwy;->Y:Ljava/lang/Object;

    .line 36
    .line 37
    check-cast v0, Lr12;

    .line 38
    .line 39
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 40
    .line 41
    .line 42
    goto :goto_0

    .line 43
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 44
    .line 45
    .line 46
    iget-object p1, p0, Lwy;->Y:Ljava/lang/Object;

    .line 47
    .line 48
    move-object v0, p1

    .line 49
    check-cast v0, Lr12;

    .line 50
    .line 51
    iput-object v0, p0, Lwy;->Y:Ljava/lang/Object;

    .line 52
    .line 53
    iput-byte v6, p0, Lwy;->X:B

    .line 54
    .line 55
    invoke-virtual {v0, p0}, Lr12;->c(Lq60;)Ljava/lang/Boolean;

    .line 56
    .line 57
    .line 58
    move-result-object p1

    .line 59
    if-eq p1, v5, :cond_4

    .line 60
    .line 61
    :goto_0
    check-cast p1, Ljava/lang/Boolean;

    .line 62
    .line 63
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 64
    .line 65
    .line 66
    move-result p1

    .line 67
    if-nez p1, :cond_3

    .line 68
    .line 69
    :try_start_1
    sget-object p1, Lty2;->X:Lty2;

    .line 70
    .line 71
    new-instance v1, Lmn;

    .line 72
    .line 73
    check-cast v3, Lxz2;

    .line 74
    .line 75
    const/16 v2, 0x11

    .line 76
    .line 77
    invoke-direct {v1, v3, v8, v2}, Lmn;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 78
    .line 79
    .line 80
    iput-object v8, p0, Lwy;->Y:Ljava/lang/Object;

    .line 81
    .line 82
    iput-byte v7, p0, Lwy;->X:B

    .line 83
    .line 84
    invoke-virtual {v0, p1, v1, p0}, Lr12;->e(Lty2;Lkotlin/jvm/functions/Function2;Lht2;)Ljava/lang/Object;

    .line 85
    .line 86
    .line 87
    move-result-object p1

    .line 88
    if-eq p1, v5, :cond_4

    .line 89
    .line 90
    :goto_1
    move-object v5, p1

    .line 91
    check-cast v5, Ljava/util/Set;
    :try_end_1
    .catch Landroid/database/SQLException; {:try_start_1 .. :try_end_1} :catch_0

    .line 92
    .line 93
    goto :goto_2

    .line 94
    :catch_0
    :cond_3
    sget-object v5, Lyk0;->W:Lyk0;

    .line 95
    .line 96
    :cond_4
    :goto_2
    return-object v5

    .line 97
    :pswitch_0
    check-cast v3, Lpe;

    .line 98
    .line 99
    iget-byte v0, p0, Lwy;->X:B

    .line 100
    .line 101
    if-eqz v0, :cond_7

    .line 102
    .line 103
    if-eq v0, v6, :cond_6

    .line 104
    .line 105
    if-ne v0, v7, :cond_5

    .line 106
    .line 107
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 108
    .line 109
    .line 110
    goto :goto_5

    .line 111
    :cond_5
    invoke-static {v4}, Lyt2;->d(Ljava/lang/String;)V

    .line 112
    .line 113
    .line 114
    :goto_3
    move-object v2, v8

    .line 115
    goto :goto_6

    .line 116
    :cond_6
    iget-object v0, p0, Lwy;->Y:Ljava/lang/Object;

    .line 117
    .line 118
    check-cast v0, Lmn;

    .line 119
    .line 120
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 121
    .line 122
    .line 123
    goto :goto_4

    .line 124
    :cond_7
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 125
    .line 126
    .line 127
    iget-object p1, v3, Lpe;->Z:Ljava/lang/Object;

    .line 128
    .line 129
    check-cast p1, Lnu0;

    .line 130
    .line 131
    iget-object p1, p1, Lnu0;->X:Ljava/lang/Object;

    .line 132
    .line 133
    check-cast p1, Ljava/util/concurrent/atomic/AtomicInteger;

    .line 134
    .line 135
    invoke-virtual {p1}, Ljava/util/concurrent/atomic/AtomicInteger;->get()I

    .line 136
    .line 137
    .line 138
    move-result p1

    .line 139
    if-lez p1, :cond_b

    .line 140
    .line 141
    :cond_8
    iget-object p1, v3, Lpe;->W:Ljava/lang/Object;

    .line 142
    .line 143
    check-cast p1, Lp70;

    .line 144
    .line 145
    invoke-interface {p1}, Lp70;->f()Lg70;

    .line 146
    .line 147
    .line 148
    move-result-object p1

    .line 149
    invoke-static {p1}, Lyh3;->a(Lg70;)V

    .line 150
    .line 151
    .line 152
    iget-object p1, v3, Lpe;->X:Ljava/lang/Object;

    .line 153
    .line 154
    move-object v0, p1

    .line 155
    check-cast v0, Lmn;

    .line 156
    .line 157
    iget-object p1, v3, Lpe;->Y:Ljava/lang/Object;

    .line 158
    .line 159
    check-cast p1, Lkl;

    .line 160
    .line 161
    iput-object v0, p0, Lwy;->Y:Ljava/lang/Object;

    .line 162
    .line 163
    iput-byte v6, p0, Lwy;->X:B

    .line 164
    .line 165
    invoke-virtual {p1, p0}, Lkl;->B(Lq60;)Ljava/lang/Object;

    .line 166
    .line 167
    .line 168
    move-result-object p1

    .line 169
    if-eq p1, v5, :cond_9

    .line 170
    .line 171
    :goto_4
    iput-object v8, p0, Lwy;->Y:Ljava/lang/Object;

    .line 172
    .line 173
    iput-byte v7, p0, Lwy;->X:B

    .line 174
    .line 175
    invoke-interface {v0, p1, p0}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 176
    .line 177
    .line 178
    move-result-object p1

    .line 179
    if-ne p1, v5, :cond_a

    .line 180
    .line 181
    :cond_9
    move-object v2, v5

    .line 182
    goto :goto_6

    .line 183
    :cond_a
    :goto_5
    iget-object p1, v3, Lpe;->Z:Ljava/lang/Object;

    .line 184
    .line 185
    check-cast p1, Lnu0;

    .line 186
    .line 187
    iget-object p1, p1, Lnu0;->X:Ljava/lang/Object;

    .line 188
    .line 189
    check-cast p1, Ljava/util/concurrent/atomic/AtomicInteger;

    .line 190
    .line 191
    invoke-virtual {p1}, Ljava/util/concurrent/atomic/AtomicInteger;->decrementAndGet()I

    .line 192
    .line 193
    .line 194
    move-result p1

    .line 195
    if-nez p1, :cond_8

    .line 196
    .line 197
    goto :goto_6

    .line 198
    :cond_b
    const-string p0, "Check failed."

    .line 199
    .line 200
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 201
    .line 202
    .line 203
    goto :goto_3

    .line 204
    :goto_6
    return-object v2

    .line 205
    :pswitch_1
    check-cast v3, Lvr1;

    .line 206
    .line 207
    iget-object v0, p0, Lwy;->Y:Ljava/lang/Object;

    .line 208
    .line 209
    check-cast v0, Lma0;

    .line 210
    .line 211
    iget-byte v2, p0, Lwy;->X:B

    .line 212
    .line 213
    if-eqz v2, :cond_e

    .line 214
    .line 215
    if-eq v2, v6, :cond_d

    .line 216
    .line 217
    if-eq v2, v7, :cond_c

    .line 218
    .line 219
    if-eq v2, v1, :cond_d

    .line 220
    .line 221
    invoke-static {v4}, Lyt2;->d(Ljava/lang/String;)V

    .line 222
    .line 223
    .line 224
    :goto_7
    move-object p1, v8

    .line 225
    goto/16 :goto_a

    .line 226
    .line 227
    :cond_c
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 228
    .line 229
    .line 230
    goto :goto_8

    .line 231
    :cond_d
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 232
    .line 233
    .line 234
    goto :goto_a

    .line 235
    :cond_e
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 236
    .line 237
    .line 238
    iget-object p1, v0, Lma0;->g:Lna0;

    .line 239
    .line 240
    invoke-virtual {p1}, Lna0;->a()Lpo2;

    .line 241
    .line 242
    .line 243
    move-result-object p1

    .line 244
    instance-of v2, p1, Ll90;

    .line 245
    .line 246
    if-eqz v2, :cond_f

    .line 247
    .line 248
    iget-object p1, v3, Lvr1;->a:Lkotlin/jvm/functions/Function2;

    .line 249
    .line 250
    iget-object v1, v3, Lvr1;->d:Lg70;

    .line 251
    .line 252
    iput-byte v6, p0, Lwy;->X:B

    .line 253
    .line 254
    invoke-virtual {v0}, Lma0;->c()Lan2;

    .line 255
    .line 256
    .line 257
    move-result-object v2

    .line 258
    new-instance v3, Lja0;

    .line 259
    .line 260
    invoke-direct {v3, v0, v1, p1, v8}, Lja0;-><init>(Lma0;Lg70;Lkotlin/jvm/functions/Function2;Lq60;)V

    .line 261
    .line 262
    .line 263
    invoke-virtual {v2, v3, p0}, Lan2;->b(Lkotlin/jvm/functions/Function1;Lq60;)Ljava/lang/Object;

    .line 264
    .line 265
    .line 266
    move-result-object p1

    .line 267
    if-ne p1, v5, :cond_14

    .line 268
    .line 269
    goto :goto_9

    .line 270
    :cond_f
    instance-of v2, p1, Lxa2;

    .line 271
    .line 272
    if-nez v2, :cond_12

    .line 273
    .line 274
    instance-of v2, p1, Lh13;

    .line 275
    .line 276
    if-nez v2, :cond_12

    .line 277
    .line 278
    instance-of p0, p1, Ljs0;

    .line 279
    .line 280
    if-nez p0, :cond_11

    .line 281
    .line 282
    instance-of p0, p1, Lkw1;

    .line 283
    .line 284
    if-eqz p0, :cond_10

    .line 285
    .line 286
    const-string p0, "This is a bug in DataStore. Please file a bug at: https://issuetracker.google.com/issues/new?component=907884&template=1466542"

    .line 287
    .line 288
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 289
    .line 290
    .line 291
    goto :goto_7

    .line 292
    :cond_10
    invoke-static {}, Lw41;->a()V

    .line 293
    .line 294
    .line 295
    goto :goto_7

    .line 296
    :cond_11
    check-cast p1, Ljs0;

    .line 297
    .line 298
    iget-object p0, p1, Ljs0;->b:Ljava/lang/Throwable;

    .line 299
    .line 300
    throw p0

    .line 301
    :cond_12
    iget-object v2, v3, Lvr1;->c:Lpo2;

    .line 302
    .line 303
    if-ne p1, v2, :cond_15

    .line 304
    .line 305
    iput-byte v7, p0, Lwy;->X:B

    .line 306
    .line 307
    invoke-virtual {v0, p0}, Lma0;->f(Ls60;)Ljava/lang/Object;

    .line 308
    .line 309
    .line 310
    move-result-object p1

    .line 311
    if-eq p1, v5, :cond_13

    .line 312
    .line 313
    :goto_8
    iget-object p1, v3, Lvr1;->a:Lkotlin/jvm/functions/Function2;

    .line 314
    .line 315
    iget-object v2, v3, Lvr1;->d:Lg70;

    .line 316
    .line 317
    iput-byte v1, p0, Lwy;->X:B

    .line 318
    .line 319
    invoke-virtual {v0}, Lma0;->c()Lan2;

    .line 320
    .line 321
    .line 322
    move-result-object v1

    .line 323
    new-instance v3, Lja0;

    .line 324
    .line 325
    invoke-direct {v3, v0, v2, p1, v8}, Lja0;-><init>(Lma0;Lg70;Lkotlin/jvm/functions/Function2;Lq60;)V

    .line 326
    .line 327
    .line 328
    invoke-virtual {v1, v3, p0}, Lan2;->b(Lkotlin/jvm/functions/Function1;Lq60;)Ljava/lang/Object;

    .line 329
    .line 330
    .line 331
    move-result-object p1

    .line 332
    if-ne p1, v5, :cond_14

    .line 333
    .line 334
    :cond_13
    :goto_9
    move-object p1, v5

    .line 335
    :cond_14
    :goto_a
    return-object p1

    .line 336
    :cond_15
    check-cast p1, Lxa2;

    .line 337
    .line 338
    iget-object p0, p1, Lxa2;->b:Ljava/lang/Throwable;

    .line 339
    .line 340
    throw p0

    .line 341
    :pswitch_2
    check-cast v3, Lxy;

    .line 342
    .line 343
    iget-object v0, v3, Lxy;->c:Lly2;

    .line 344
    .line 345
    iget-byte v3, p0, Lwy;->X:B

    .line 346
    .line 347
    const/4 v9, 0x6

    .line 348
    const-string v10, "CXCP"

    .line 349
    .line 350
    if-eqz v3, :cond_19

    .line 351
    .line 352
    if-eq v3, v6, :cond_18

    .line 353
    .line 354
    if-eq v3, v7, :cond_17

    .line 355
    .line 356
    if-ne v3, v1, :cond_16

    .line 357
    .line 358
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 359
    .line 360
    .line 361
    goto :goto_d

    .line 362
    :cond_16
    invoke-static {v4}, Lyt2;->d(Ljava/lang/String;)V

    .line 363
    .line 364
    .line 365
    move-object v2, v8

    .line 366
    goto :goto_e

    .line 367
    :cond_17
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 368
    .line 369
    .line 370
    goto :goto_c

    .line 371
    :cond_18
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 372
    .line 373
    .line 374
    goto :goto_b

    .line 375
    :cond_19
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 376
    .line 377
    .line 378
    iget-object p1, p0, Lwy;->Y:Ljava/lang/Object;

    .line 379
    .line 380
    check-cast p1, Ljava/util/List;

    .line 381
    .line 382
    iput-byte v6, p0, Lwy;->X:B

    .line 383
    .line 384
    invoke-static {p1, p0}, Llv3;->h(Ljava/util/Collection;Lq60;)Ljava/lang/Object;

    .line 385
    .line 386
    .line 387
    move-result-object p1

    .line 388
    if-eq p1, v5, :cond_1b

    .line 389
    .line 390
    :goto_b
    invoke-static {v10}, Lzi3;->f(Ljava/lang/String;)Z

    .line 391
    .line 392
    .line 393
    move-result p1

    .line 394
    if-eqz p1, :cond_1a

    .line 395
    .line 396
    const-string p1, "Re-enable Torch to correct the Torch state"

    .line 397
    .line 398
    invoke-static {v10, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 399
    .line 400
    .line 401
    :cond_1a
    const/4 p1, 0x0

    .line 402
    invoke-static {v0, p1, v9}, Lly2;->d(Lly2;II)Lp30;

    .line 403
    .line 404
    .line 405
    move-result-object p1

    .line 406
    iput-byte v7, p0, Lwy;->X:B

    .line 407
    .line 408
    invoke-virtual {p1, p0}, Loh1;->p(Lq60;)Ljava/lang/Object;

    .line 409
    .line 410
    .line 411
    move-result-object p1

    .line 412
    if-eq p1, v5, :cond_1b

    .line 413
    .line 414
    :goto_c
    invoke-static {v0, v7, v9}, Lly2;->d(Lly2;II)Lp30;

    .line 415
    .line 416
    .line 417
    move-result-object p1

    .line 418
    iput-byte v1, p0, Lwy;->X:B

    .line 419
    .line 420
    invoke-virtual {p1, p0}, Loh1;->p(Lq60;)Ljava/lang/Object;

    .line 421
    .line 422
    .line 423
    move-result-object p0

    .line 424
    if-ne p0, v5, :cond_1c

    .line 425
    .line 426
    :cond_1b
    move-object v2, v5

    .line 427
    goto :goto_e

    .line 428
    :cond_1c
    :goto_d
    invoke-static {v10}, Lzi3;->f(Ljava/lang/String;)Z

    .line 429
    .line 430
    .line 431
    move-result p0

    .line 432
    if-eqz p0, :cond_1d

    .line 433
    .line 434
    const-string p0, "Re-enable Torch to correct the Torch state, done"

    .line 435
    .line 436
    invoke-static {v10, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 437
    .line 438
    .line 439
    :cond_1d
    :goto_e
    return-object v2

    .line 440
    nop

    .line 441
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
