.class public final Lbp2;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public X:Lv23;

.field public Y:Ldp2;

.field public Z:Lzo2;

.field public a0:B

.field public b0:Ljava/lang/Object;

.field public c0:Ljava/lang/Object;

.field public d0:Ljava/lang/Object;

.field public e0:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Ldp2;Lq60;)V
    .locals 1

    const/4 v0, 0x1

    iput-byte v0, p0, Lbp2;->W:B

    .line 15
    iput-object p1, p0, Lbp2;->e0:Ljava/lang/Object;

    const/4 p1, 0x2

    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    return-void
.end method

.method public constructor <init>(Ldp2;Lv23;Lzo2;Lq60;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-byte v0, p0, Lbp2;->W:B

    .line 3
    .line 4
    iput-object p1, p0, Lbp2;->Y:Ldp2;

    .line 5
    .line 6
    iput-object p2, p0, Lbp2;->X:Lv23;

    .line 7
    .line 8
    iput-object p3, p0, Lbp2;->Z:Lzo2;

    .line 9
    .line 10
    const/4 p1, 0x2

    .line 11
    invoke-direct {p0, p1, p4}, Lht2;-><init>(ILq60;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 2

    .line 1
    iget-byte p1, p0, Lbp2;->W:B

    .line 2
    .line 3
    packed-switch p1, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    new-instance p1, Lbp2;

    .line 7
    .line 8
    iget-object p0, p0, Lbp2;->e0:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast p0, Ldp2;

    .line 11
    .line 12
    invoke-direct {p1, p0, p2}, Lbp2;-><init>(Ldp2;Lq60;)V

    .line 13
    .line 14
    .line 15
    return-object p1

    .line 16
    :pswitch_0
    new-instance p1, Lbp2;

    .line 17
    .line 18
    iget-object v0, p0, Lbp2;->Y:Ldp2;

    .line 19
    .line 20
    iget-object v1, p0, Lbp2;->X:Lv23;

    .line 21
    .line 22
    iget-object p0, p0, Lbp2;->Z:Lzo2;

    .line 23
    .line 24
    invoke-direct {p1, v0, v1, p0, p2}, Lbp2;-><init>(Ldp2;Lv23;Lzo2;Lq60;)V

    .line 25
    .line 26
    .line 27
    return-object p1

    .line 28
    nop

    .line 29
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lbp2;->W:B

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
    invoke-virtual {p0, p1, p2}, Lbp2;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Lbp2;

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Lbp2;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :pswitch_0
    invoke-virtual {p0, p1, p2}, Lbp2;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    check-cast p0, Lbp2;

    .line 28
    .line 29
    invoke-virtual {p0, v1}, Lbp2;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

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
    .locals 11

    .line 1
    iget-byte v0, p0, Lbp2;->W:B

    .line 2
    .line 3
    const-string v1, "call to \'resume\' before \'invoke\' with coroutine"

    .line 4
    .line 5
    sget-object v2, Lq70;->W:Lq70;

    .line 6
    .line 7
    const/4 v3, 0x1

    .line 8
    const/4 v4, 0x2

    .line 9
    sget-object v5, Ln13;->a:Ln13;

    .line 10
    .line 11
    const/4 v6, 0x0

    .line 12
    packed-switch v0, :pswitch_data_0

    .line 13
    .line 14
    .line 15
    iget-object v0, p0, Lbp2;->e0:Ljava/lang/Object;

    .line 16
    .line 17
    check-cast v0, Ldp2;

    .line 18
    .line 19
    iget-byte v7, p0, Lbp2;->a0:B

    .line 20
    .line 21
    const/4 v8, 0x3

    .line 22
    if-eqz v7, :cond_3

    .line 23
    .line 24
    if-eq v7, v3, :cond_2

    .line 25
    .line 26
    if-eq v7, v4, :cond_1

    .line 27
    .line 28
    if-ne v7, v8, :cond_0

    .line 29
    .line 30
    iget-object v0, p0, Lbp2;->d0:Ljava/lang/Object;

    .line 31
    .line 32
    check-cast v0, Ldp2;

    .line 33
    .line 34
    iget-object v1, p0, Lbp2;->c0:Ljava/lang/Object;

    .line 35
    .line 36
    check-cast v1, Lv23;

    .line 37
    .line 38
    iget-object v3, p0, Lbp2;->Z:Lzo2;

    .line 39
    .line 40
    iget-object v4, p0, Lbp2;->Y:Ldp2;

    .line 41
    .line 42
    iget-object v7, p0, Lbp2;->b0:Ljava/lang/Object;

    .line 43
    .line 44
    check-cast v7, Lju1;

    .line 45
    .line 46
    iget-object v9, p0, Lbp2;->X:Lv23;

    .line 47
    .line 48
    :try_start_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 49
    .line 50
    .line 51
    goto/16 :goto_3

    .line 52
    .line 53
    :cond_0
    invoke-static {v1}, Lyt2;->d(Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    move-object v2, v6

    .line 57
    goto/16 :goto_4

    .line 58
    .line 59
    :cond_1
    iget-object v0, p0, Lbp2;->Y:Ldp2;

    .line 60
    .line 61
    iget-object v1, p0, Lbp2;->b0:Ljava/lang/Object;

    .line 62
    .line 63
    check-cast v1, Lju1;

    .line 64
    .line 65
    iget-object v3, p0, Lbp2;->X:Lv23;

    .line 66
    .line 67
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 68
    .line 69
    .line 70
    goto :goto_1

    .line 71
    :cond_2
    iget-object v1, p0, Lbp2;->X:Lv23;

    .line 72
    .line 73
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 74
    .line 75
    .line 76
    move-object v3, v1

    .line 77
    goto :goto_0

    .line 78
    :cond_3
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 79
    .line 80
    .line 81
    iget-object p1, v0, Ldp2;->Z:Lv23;

    .line 82
    .line 83
    if-eqz p1, :cond_6

    .line 84
    .line 85
    iput-object p1, p0, Lbp2;->X:Lv23;

    .line 86
    .line 87
    iput-byte v3, p0, Lbp2;->a0:B

    .line 88
    .line 89
    invoke-interface {p1, p0}, Lv23;->c(Lht2;)Ljava/lang/Object;

    .line 90
    .line 91
    .line 92
    move-result-object v1

    .line 93
    if-eq v1, v2, :cond_7

    .line 94
    .line 95
    move-object v3, p1

    .line 96
    move-object p1, v1

    .line 97
    :goto_0
    check-cast p1, Ljava/lang/Boolean;

    .line 98
    .line 99
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 100
    .line 101
    .line 102
    move-result p1

    .line 103
    if-eqz p1, :cond_6

    .line 104
    .line 105
    iget-object v1, v0, Ldp2;->Y:Lju1;

    .line 106
    .line 107
    iput-object v3, p0, Lbp2;->X:Lv23;

    .line 108
    .line 109
    iput-object v1, p0, Lbp2;->b0:Ljava/lang/Object;

    .line 110
    .line 111
    iput-object v0, p0, Lbp2;->Y:Ldp2;

    .line 112
    .line 113
    iput-byte v4, p0, Lbp2;->a0:B

    .line 114
    .line 115
    invoke-virtual {v1, p0}, Lju1;->a(Lq60;)Ljava/lang/Object;

    .line 116
    .line 117
    .line 118
    move-result-object p1

    .line 119
    if-eq p1, v2, :cond_7

    .line 120
    .line 121
    :goto_1
    move-object v7, v1

    .line 122
    move-object v1, v3

    .line 123
    :cond_4
    :goto_2
    :try_start_1
    iget-object p1, v0, Ldp2;->a0:Ljava/util/LinkedList;

    .line 124
    .line 125
    invoke-interface {p1}, Ljava/util/Collection;->isEmpty()Z

    .line 126
    .line 127
    .line 128
    move-result p1

    .line 129
    if-nez p1, :cond_5

    .line 130
    .line 131
    iget-object p1, v0, Ldp2;->a0:Ljava/util/LinkedList;

    .line 132
    .line 133
    invoke-virtual {p1}, Ljava/util/LinkedList;->poll()Ljava/lang/Object;

    .line 134
    .line 135
    .line 136
    move-result-object p1

    .line 137
    move-object v3, p1

    .line 138
    check-cast v3, Lzo2;

    .line 139
    .line 140
    if-eqz v3, :cond_4

    .line 141
    .line 142
    iput-object v1, p0, Lbp2;->X:Lv23;

    .line 143
    .line 144
    iput-object v7, p0, Lbp2;->b0:Ljava/lang/Object;

    .line 145
    .line 146
    iput-object v0, p0, Lbp2;->Y:Ldp2;

    .line 147
    .line 148
    iput-object v3, p0, Lbp2;->Z:Lzo2;

    .line 149
    .line 150
    iput-object v1, p0, Lbp2;->c0:Ljava/lang/Object;

    .line 151
    .line 152
    iput-object v0, p0, Lbp2;->d0:Ljava/lang/Object;

    .line 153
    .line 154
    iput-byte v8, p0, Lbp2;->a0:B

    .line 155
    .line 156
    invoke-virtual {v0, v3, v1, p0}, Ldp2;->a(Lzo2;Lv23;Ls60;)Ljava/lang/Object;

    .line 157
    .line 158
    .line 159
    move-result-object p1

    .line 160
    if-eq p1, v2, :cond_7

    .line 161
    .line 162
    move-object v4, v0

    .line 163
    move-object v9, v1

    .line 164
    :goto_3
    check-cast p1, Lad0;

    .line 165
    .line 166
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 167
    .line 168
    .line 169
    new-instance v10, Lyo2;

    .line 170
    .line 171
    invoke-direct {v10, v0, p1, v3, v1}, Lyo2;-><init>(Ldp2;Lad0;Lzo2;Lv23;)V

    .line 172
    .line 173
    .line 174
    check-cast p1, Loh1;

    .line 175
    .line 176
    invoke-virtual {p1, v10}, Loh1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 177
    .line 178
    .line 179
    move-object v0, v4

    .line 180
    move-object v1, v9

    .line 181
    goto :goto_2

    .line 182
    :cond_5
    invoke-interface {v7, v6}, Lhu1;->b(Ljava/lang/Object;)V

    .line 183
    .line 184
    .line 185
    :cond_6
    move-object v2, v5

    .line 186
    goto :goto_4

    .line 187
    :catchall_0
    move-exception p0

    .line 188
    invoke-interface {v7, v6}, Lhu1;->b(Ljava/lang/Object;)V

    .line 189
    .line 190
    .line 191
    throw p0

    .line 192
    :cond_7
    :goto_4
    return-object v2

    .line 193
    :pswitch_0
    iget-object v0, p0, Lbp2;->Y:Ldp2;

    .line 194
    .line 195
    iget-object v7, p0, Lbp2;->Z:Lzo2;

    .line 196
    .line 197
    iget-byte v8, p0, Lbp2;->a0:B

    .line 198
    .line 199
    if-eqz v8, :cond_a

    .line 200
    .line 201
    if-eq v8, v3, :cond_9

    .line 202
    .line 203
    if-ne v8, v4, :cond_8

    .line 204
    .line 205
    iget-object v0, p0, Lbp2;->e0:Ljava/lang/Object;

    .line 206
    .line 207
    check-cast v0, Lzo2;

    .line 208
    .line 209
    iget-object v1, p0, Lbp2;->d0:Ljava/lang/Object;

    .line 210
    .line 211
    check-cast v1, Ldp2;

    .line 212
    .line 213
    iget-object p0, p0, Lbp2;->c0:Ljava/lang/Object;

    .line 214
    .line 215
    check-cast p0, Lhu1;

    .line 216
    .line 217
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 218
    .line 219
    .line 220
    move-object p1, v0

    .line 221
    move-object v0, v1

    .line 222
    goto/16 :goto_6

    .line 223
    .line 224
    :cond_8
    invoke-static {v1}, Lyt2;->d(Ljava/lang/String;)V

    .line 225
    .line 226
    .line 227
    move-object v2, v6

    .line 228
    goto/16 :goto_8

    .line 229
    .line 230
    :cond_9
    iget-object v1, p0, Lbp2;->e0:Ljava/lang/Object;

    .line 231
    .line 232
    check-cast v1, Ldp2;

    .line 233
    .line 234
    iget-object v3, p0, Lbp2;->d0:Ljava/lang/Object;

    .line 235
    .line 236
    check-cast v3, Lv23;

    .line 237
    .line 238
    iget-object v8, p0, Lbp2;->c0:Ljava/lang/Object;

    .line 239
    .line 240
    check-cast v8, Lzo2;

    .line 241
    .line 242
    iget-object v9, p0, Lbp2;->b0:Ljava/lang/Object;

    .line 243
    .line 244
    check-cast v9, Lmc2;

    .line 245
    .line 246
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 247
    .line 248
    .line 249
    goto :goto_5

    .line 250
    :cond_a
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 251
    .line 252
    .line 253
    new-instance v9, Lmc2;

    .line 254
    .line 255
    invoke-direct {v9}, Ljava/lang/Object;-><init>()V

    .line 256
    .line 257
    .line 258
    iput-boolean v3, v9, Lmc2;->W:Z

    .line 259
    .line 260
    iget-object p1, v0, Ldp2;->Z:Lv23;

    .line 261
    .line 262
    if-eqz p1, :cond_b

    .line 263
    .line 264
    iget-object v1, p0, Lbp2;->X:Lv23;

    .line 265
    .line 266
    invoke-static {v1, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 267
    .line 268
    .line 269
    move-result v1

    .line 270
    if-nez v1, :cond_b

    .line 271
    .line 272
    iput-object v9, p0, Lbp2;->b0:Ljava/lang/Object;

    .line 273
    .line 274
    iput-object v7, p0, Lbp2;->c0:Ljava/lang/Object;

    .line 275
    .line 276
    iput-object p1, p0, Lbp2;->d0:Ljava/lang/Object;

    .line 277
    .line 278
    iput-object v0, p0, Lbp2;->e0:Ljava/lang/Object;

    .line 279
    .line 280
    iput-byte v3, p0, Lbp2;->a0:B

    .line 281
    .line 282
    invoke-virtual {v0, v7, p1, p0}, Ldp2;->a(Lzo2;Lv23;Ls60;)Ljava/lang/Object;

    .line 283
    .line 284
    .line 285
    move-result-object v1

    .line 286
    if-eq v1, v2, :cond_d

    .line 287
    .line 288
    move-object v3, p1

    .line 289
    move-object p1, v1

    .line 290
    move-object v8, v7

    .line 291
    move-object v1, v0

    .line 292
    :goto_5
    check-cast p1, Lad0;

    .line 293
    .line 294
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 295
    .line 296
    .line 297
    new-instance v10, Lyo2;

    .line 298
    .line 299
    invoke-direct {v10, v1, p1, v8, v3}, Lyo2;-><init>(Ldp2;Lad0;Lzo2;Lv23;)V

    .line 300
    .line 301
    .line 302
    check-cast p1, Loh1;

    .line 303
    .line 304
    invoke-virtual {p1, v10}, Loh1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;

    .line 305
    .line 306
    .line 307
    const/4 p1, 0x0

    .line 308
    iput-boolean p1, v9, Lmc2;->W:Z

    .line 309
    .line 310
    :cond_b
    iget-boolean p1, v9, Lmc2;->W:Z

    .line 311
    .line 312
    if-eqz p1, :cond_c

    .line 313
    .line 314
    iget-object p1, v0, Ldp2;->Y:Lju1;

    .line 315
    .line 316
    iput-object v6, p0, Lbp2;->b0:Ljava/lang/Object;

    .line 317
    .line 318
    iput-object p1, p0, Lbp2;->c0:Ljava/lang/Object;

    .line 319
    .line 320
    iput-object v0, p0, Lbp2;->d0:Ljava/lang/Object;

    .line 321
    .line 322
    iput-object v7, p0, Lbp2;->e0:Ljava/lang/Object;

    .line 323
    .line 324
    iput-byte v4, p0, Lbp2;->a0:B

    .line 325
    .line 326
    invoke-virtual {p1, p0}, Lju1;->a(Lq60;)Ljava/lang/Object;

    .line 327
    .line 328
    .line 329
    move-result-object p0

    .line 330
    if-eq p0, v2, :cond_d

    .line 331
    .line 332
    move-object p0, p1

    .line 333
    move-object p1, v7

    .line 334
    :goto_6
    :try_start_2
    iget-object v0, v0, Ldp2;->a0:Ljava/util/LinkedList;

    .line 335
    .line 336
    invoke-virtual {v0, p1}, Ljava/util/LinkedList;->add(Ljava/lang/Object;)Z
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 337
    .line 338
    .line 339
    invoke-interface {p0, v6}, Lhu1;->b(Ljava/lang/Object;)V

    .line 340
    .line 341
    .line 342
    const-string p0, "CXCP"

    .line 343
    .line 344
    invoke-static {p0}, Lzi3;->f(Ljava/lang/String;)Z

    .line 345
    .line 346
    .line 347
    move-result p1

    .line 348
    if-eqz p1, :cond_c

    .line 349
    .line 350
    new-instance p1, Ljava/lang/StringBuilder;

    .line 351
    .line 352
    const-string v0, "StillCaptureRequestControl: failed to submit "

    .line 353
    .line 354
    invoke-direct {p1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 355
    .line 356
    .line 357
    invoke-virtual {p1, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 358
    .line 359
    .line 360
    const-string v0, ", will be retried with a future UseCaseCamera"

    .line 361
    .line 362
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 363
    .line 364
    .line 365
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 366
    .line 367
    .line 368
    move-result-object p1

    .line 369
    invoke-static {p0, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 370
    .line 371
    .line 372
    goto :goto_7

    .line 373
    :catchall_1
    move-exception p1

    .line 374
    invoke-interface {p0, v6}, Lhu1;->b(Ljava/lang/Object;)V

    .line 375
    .line 376
    .line 377
    throw p1

    .line 378
    :cond_c
    :goto_7
    move-object v2, v5

    .line 379
    :cond_d
    :goto_8
    return-object v2

    .line 380
    nop

    .line 381
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
