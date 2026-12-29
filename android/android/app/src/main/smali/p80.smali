.class public final Lp80;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public X:Lty2;

.field public Y:B

.field public synthetic Z:Ljava/lang/Object;

.field public final synthetic a0:Lwf2;

.field public final synthetic b0:Lkotlin/jvm/functions/Function1;


# direct methods
.method public synthetic constructor <init>(Lwf2;Lq60;Lkotlin/jvm/functions/Function1;B)V
    .locals 0

    .line 1
    iput-byte p4, p0, Lp80;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lp80;->a0:Lwf2;

    .line 4
    .line 5
    iput-object p3, p0, Lp80;->b0:Lkotlin/jvm/functions/Function1;

    .line 6
    .line 7
    const/4 p1, 0x2

    .line 8
    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 3

    .line 1
    iget-byte v0, p0, Lp80;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    new-instance v0, Lp80;

    .line 7
    .line 8
    iget-object v1, p0, Lp80;->b0:Lkotlin/jvm/functions/Function1;

    .line 9
    .line 10
    const/4 v2, 0x1

    .line 11
    iget-object p0, p0, Lp80;->a0:Lwf2;

    .line 12
    .line 13
    invoke-direct {v0, p0, p2, v1, v2}, Lp80;-><init>(Lwf2;Lq60;Lkotlin/jvm/functions/Function1;B)V

    .line 14
    .line 15
    .line 16
    iput-object p1, v0, Lp80;->Z:Ljava/lang/Object;

    .line 17
    .line 18
    return-object v0

    .line 19
    :pswitch_0
    new-instance v0, Lp80;

    .line 20
    .line 21
    iget-object v1, p0, Lp80;->b0:Lkotlin/jvm/functions/Function1;

    .line 22
    .line 23
    const/4 v2, 0x0

    .line 24
    iget-object p0, p0, Lp80;->a0:Lwf2;

    .line 25
    .line 26
    invoke-direct {v0, p0, p2, v1, v2}, Lp80;-><init>(Lwf2;Lq60;Lkotlin/jvm/functions/Function1;B)V

    .line 27
    .line 28
    .line 29
    iput-object p1, v0, Lp80;->Z:Ljava/lang/Object;

    .line 30
    .line 31
    return-object v0

    .line 32
    nop

    .line 33
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lp80;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    check-cast p1, Lr12;

    .line 6
    .line 7
    check-cast p2, Lq60;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    invoke-virtual {p0, p1, p2}, Lp80;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Lp80;

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Lp80;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :pswitch_0
    invoke-virtual {p0, p1, p2}, Lp80;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    check-cast p0, Lp80;

    .line 28
    .line 29
    invoke-virtual {p0, v1}, Lp80;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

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
    .locals 14

    .line 1
    iget-byte v0, p0, Lp80;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    sget-object v2, Lty2;->X:Lty2;

    .line 6
    .line 7
    const-string v3, "call to \'resume\' before \'invoke\' with coroutine"

    .line 8
    .line 9
    sget-object v4, Lq70;->W:Lq70;

    .line 10
    .line 11
    const/4 v5, 0x2

    .line 12
    const/4 v6, 0x3

    .line 13
    const/4 v7, 0x4

    .line 14
    const/4 v8, 0x5

    .line 15
    iget-object v9, p0, Lp80;->a0:Lwf2;

    .line 16
    .line 17
    iget-object v10, p0, Lp80;->b0:Lkotlin/jvm/functions/Function1;

    .line 18
    .line 19
    const/4 v11, 0x1

    .line 20
    const/4 v12, 0x0

    .line 21
    packed-switch v0, :pswitch_data_0

    .line 22
    .line 23
    .line 24
    iget-byte v0, p0, Lp80;->Y:B

    .line 25
    .line 26
    if-eqz v0, :cond_5

    .line 27
    .line 28
    if-eq v0, v11, :cond_4

    .line 29
    .line 30
    if-eq v0, v5, :cond_3

    .line 31
    .line 32
    if-eq v0, v6, :cond_2

    .line 33
    .line 34
    if-eq v0, v7, :cond_1

    .line 35
    .line 36
    if-ne v0, v8, :cond_0

    .line 37
    .line 38
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 39
    .line 40
    .line 41
    goto/16 :goto_4

    .line 42
    .line 43
    :cond_0
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 44
    .line 45
    .line 46
    move-object p1, v12

    .line 47
    goto/16 :goto_4

    .line 48
    .line 49
    :cond_1
    iget-object p0, p0, Lp80;->Z:Ljava/lang/Object;

    .line 50
    .line 51
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 52
    .line 53
    .line 54
    goto/16 :goto_3

    .line 55
    .line 56
    :cond_2
    iget-object v0, p0, Lp80;->Z:Ljava/lang/Object;

    .line 57
    .line 58
    check-cast v0, Lr12;

    .line 59
    .line 60
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 61
    .line 62
    .line 63
    goto :goto_2

    .line 64
    :cond_3
    iget-object v0, p0, Lp80;->X:Lty2;

    .line 65
    .line 66
    iget-object v1, p0, Lp80;->Z:Ljava/lang/Object;

    .line 67
    .line 68
    check-cast v1, Lr12;

    .line 69
    .line 70
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 71
    .line 72
    .line 73
    goto :goto_1

    .line 74
    :cond_4
    iget-object v2, p0, Lp80;->X:Lty2;

    .line 75
    .line 76
    iget-object v0, p0, Lp80;->Z:Ljava/lang/Object;

    .line 77
    .line 78
    check-cast v0, Lr12;

    .line 79
    .line 80
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 81
    .line 82
    .line 83
    goto :goto_0

    .line 84
    :cond_5
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 85
    .line 86
    .line 87
    iget-object p1, p0, Lp80;->Z:Ljava/lang/Object;

    .line 88
    .line 89
    check-cast p1, Lr12;

    .line 90
    .line 91
    iput-object p1, p0, Lp80;->Z:Ljava/lang/Object;

    .line 92
    .line 93
    iput-object v2, p0, Lp80;->X:Lty2;

    .line 94
    .line 95
    iput-byte v11, p0, Lp80;->Y:B

    .line 96
    .line 97
    invoke-virtual {p1, p0}, Lr12;->c(Lq60;)Ljava/lang/Boolean;

    .line 98
    .line 99
    .line 100
    move-result-object v0

    .line 101
    if-eq v0, v4, :cond_8

    .line 102
    .line 103
    move-object v13, v0

    .line 104
    move-object v0, p1

    .line 105
    move-object p1, v13

    .line 106
    :goto_0
    check-cast p1, Ljava/lang/Boolean;

    .line 107
    .line 108
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 109
    .line 110
    .line 111
    move-result p1

    .line 112
    if-nez p1, :cond_7

    .line 113
    .line 114
    invoke-virtual {v9}, Lwf2;->d()Lhg1;

    .line 115
    .line 116
    .line 117
    move-result-object p1

    .line 118
    iput-object v0, p0, Lp80;->Z:Ljava/lang/Object;

    .line 119
    .line 120
    iput-object v2, p0, Lp80;->X:Lty2;

    .line 121
    .line 122
    iput-byte v5, p0, Lp80;->Y:B

    .line 123
    .line 124
    iget-object p1, p1, Lhg1;->b:Lxz2;

    .line 125
    .line 126
    invoke-virtual {p1, p0}, Lxz2;->g(Ls60;)Ljava/lang/Object;

    .line 127
    .line 128
    .line 129
    move-result-object p1

    .line 130
    if-ne p1, v4, :cond_6

    .line 131
    .line 132
    move-object v1, p1

    .line 133
    :cond_6
    if-eq v1, v4, :cond_8

    .line 134
    .line 135
    move-object v1, v0

    .line 136
    move-object v0, v2

    .line 137
    :goto_1
    move-object v2, v0

    .line 138
    move-object v0, v1

    .line 139
    :cond_7
    new-instance p1, Lo80;

    .line 140
    .line 141
    invoke-direct {p1, v12, v10, v11}, Lo80;-><init>(Lq60;Lkotlin/jvm/functions/Function1;B)V

    .line 142
    .line 143
    .line 144
    iput-object v0, p0, Lp80;->Z:Ljava/lang/Object;

    .line 145
    .line 146
    iput-object v12, p0, Lp80;->X:Lty2;

    .line 147
    .line 148
    iput-byte v6, p0, Lp80;->Y:B

    .line 149
    .line 150
    invoke-virtual {v0, v2, p1, p0}, Lr12;->e(Lty2;Lkotlin/jvm/functions/Function2;Lht2;)Ljava/lang/Object;

    .line 151
    .line 152
    .line 153
    move-result-object p1

    .line 154
    if-eq p1, v4, :cond_8

    .line 155
    .line 156
    :goto_2
    iput-object p1, p0, Lp80;->Z:Ljava/lang/Object;

    .line 157
    .line 158
    iput-byte v7, p0, Lp80;->Y:B

    .line 159
    .line 160
    invoke-virtual {v0, p0}, Lr12;->c(Lq60;)Ljava/lang/Boolean;

    .line 161
    .line 162
    .line 163
    move-result-object p0

    .line 164
    if-ne p0, v4, :cond_9

    .line 165
    .line 166
    :cond_8
    move-object p1, v4

    .line 167
    goto :goto_4

    .line 168
    :cond_9
    move-object v13, p1

    .line 169
    move-object p1, p0

    .line 170
    move-object p0, v13

    .line 171
    :goto_3
    check-cast p1, Ljava/lang/Boolean;

    .line 172
    .line 173
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 174
    .line 175
    .line 176
    move-result p1

    .line 177
    if-nez p1, :cond_a

    .line 178
    .line 179
    invoke-virtual {v9}, Lwf2;->d()Lhg1;

    .line 180
    .line 181
    .line 182
    move-result-object p1

    .line 183
    invoke-virtual {p1}, Lhg1;->a()V

    .line 184
    .line 185
    .line 186
    :cond_a
    move-object p1, p0

    .line 187
    :goto_4
    return-object p1

    .line 188
    :pswitch_0
    iget-byte v0, p0, Lp80;->Y:B

    .line 189
    .line 190
    if-eqz v0, :cond_10

    .line 191
    .line 192
    if-eq v0, v11, :cond_f

    .line 193
    .line 194
    if-eq v0, v5, :cond_e

    .line 195
    .line 196
    if-eq v0, v6, :cond_d

    .line 197
    .line 198
    if-eq v0, v7, :cond_c

    .line 199
    .line 200
    if-ne v0, v8, :cond_b

    .line 201
    .line 202
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 203
    .line 204
    .line 205
    goto/16 :goto_9

    .line 206
    .line 207
    :cond_b
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 208
    .line 209
    .line 210
    move-object p1, v12

    .line 211
    goto/16 :goto_9

    .line 212
    .line 213
    :cond_c
    iget-object p0, p0, Lp80;->Z:Ljava/lang/Object;

    .line 214
    .line 215
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 216
    .line 217
    .line 218
    goto/16 :goto_8

    .line 219
    .line 220
    :cond_d
    iget-object v0, p0, Lp80;->Z:Ljava/lang/Object;

    .line 221
    .line 222
    check-cast v0, Lr12;

    .line 223
    .line 224
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 225
    .line 226
    .line 227
    goto :goto_7

    .line 228
    :cond_e
    iget-object v0, p0, Lp80;->X:Lty2;

    .line 229
    .line 230
    iget-object v1, p0, Lp80;->Z:Ljava/lang/Object;

    .line 231
    .line 232
    check-cast v1, Lr12;

    .line 233
    .line 234
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 235
    .line 236
    .line 237
    goto :goto_6

    .line 238
    :cond_f
    iget-object v2, p0, Lp80;->X:Lty2;

    .line 239
    .line 240
    iget-object v0, p0, Lp80;->Z:Ljava/lang/Object;

    .line 241
    .line 242
    check-cast v0, Lr12;

    .line 243
    .line 244
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 245
    .line 246
    .line 247
    goto :goto_5

    .line 248
    :cond_10
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 249
    .line 250
    .line 251
    iget-object p1, p0, Lp80;->Z:Ljava/lang/Object;

    .line 252
    .line 253
    check-cast p1, Lr12;

    .line 254
    .line 255
    iput-object p1, p0, Lp80;->Z:Ljava/lang/Object;

    .line 256
    .line 257
    iput-object v2, p0, Lp80;->X:Lty2;

    .line 258
    .line 259
    iput-byte v11, p0, Lp80;->Y:B

    .line 260
    .line 261
    invoke-virtual {p1, p0}, Lr12;->c(Lq60;)Ljava/lang/Boolean;

    .line 262
    .line 263
    .line 264
    move-result-object v0

    .line 265
    if-eq v0, v4, :cond_13

    .line 266
    .line 267
    move-object v13, v0

    .line 268
    move-object v0, p1

    .line 269
    move-object p1, v13

    .line 270
    :goto_5
    check-cast p1, Ljava/lang/Boolean;

    .line 271
    .line 272
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 273
    .line 274
    .line 275
    move-result p1

    .line 276
    if-nez p1, :cond_12

    .line 277
    .line 278
    invoke-virtual {v9}, Lwf2;->d()Lhg1;

    .line 279
    .line 280
    .line 281
    move-result-object p1

    .line 282
    iput-object v0, p0, Lp80;->Z:Ljava/lang/Object;

    .line 283
    .line 284
    iput-object v2, p0, Lp80;->X:Lty2;

    .line 285
    .line 286
    iput-byte v5, p0, Lp80;->Y:B

    .line 287
    .line 288
    iget-object p1, p1, Lhg1;->b:Lxz2;

    .line 289
    .line 290
    invoke-virtual {p1, p0}, Lxz2;->g(Ls60;)Ljava/lang/Object;

    .line 291
    .line 292
    .line 293
    move-result-object p1

    .line 294
    if-ne p1, v4, :cond_11

    .line 295
    .line 296
    move-object v1, p1

    .line 297
    :cond_11
    if-eq v1, v4, :cond_13

    .line 298
    .line 299
    move-object v1, v0

    .line 300
    move-object v0, v2

    .line 301
    :goto_6
    move-object v2, v0

    .line 302
    move-object v0, v1

    .line 303
    :cond_12
    new-instance p1, Lo80;

    .line 304
    .line 305
    const/4 v1, 0x0

    .line 306
    invoke-direct {p1, v12, v10, v1}, Lo80;-><init>(Lq60;Lkotlin/jvm/functions/Function1;B)V

    .line 307
    .line 308
    .line 309
    iput-object v0, p0, Lp80;->Z:Ljava/lang/Object;

    .line 310
    .line 311
    iput-object v12, p0, Lp80;->X:Lty2;

    .line 312
    .line 313
    iput-byte v6, p0, Lp80;->Y:B

    .line 314
    .line 315
    invoke-virtual {v0, v2, p1, p0}, Lr12;->e(Lty2;Lkotlin/jvm/functions/Function2;Lht2;)Ljava/lang/Object;

    .line 316
    .line 317
    .line 318
    move-result-object p1

    .line 319
    if-eq p1, v4, :cond_13

    .line 320
    .line 321
    :goto_7
    iput-object p1, p0, Lp80;->Z:Ljava/lang/Object;

    .line 322
    .line 323
    iput-byte v7, p0, Lp80;->Y:B

    .line 324
    .line 325
    invoke-virtual {v0, p0}, Lr12;->c(Lq60;)Ljava/lang/Boolean;

    .line 326
    .line 327
    .line 328
    move-result-object p0

    .line 329
    if-ne p0, v4, :cond_14

    .line 330
    .line 331
    :cond_13
    move-object p1, v4

    .line 332
    goto :goto_9

    .line 333
    :cond_14
    move-object v13, p1

    .line 334
    move-object p1, p0

    .line 335
    move-object p0, v13

    .line 336
    :goto_8
    check-cast p1, Ljava/lang/Boolean;

    .line 337
    .line 338
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 339
    .line 340
    .line 341
    move-result p1

    .line 342
    if-nez p1, :cond_15

    .line 343
    .line 344
    invoke-virtual {v9}, Lwf2;->d()Lhg1;

    .line 345
    .line 346
    .line 347
    move-result-object p1

    .line 348
    invoke-virtual {p1}, Lhg1;->a()V

    .line 349
    .line 350
    .line 351
    :cond_15
    move-object p1, p0

    .line 352
    :goto_9
    return-object p1

    .line 353
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
