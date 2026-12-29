.class public final Lpo;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public X:Z

.field public final synthetic Y:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Lq60;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lpo;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lpo;->Y:Ljava/lang/Object;

    .line 4
    .line 5
    const/4 p1, 0x1

    .line 6
    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 2

    .line 1
    iget-byte v0, p0, Lpo;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lpo;->Y:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    new-instance v0, Lpo;

    .line 9
    .line 10
    check-cast p0, Le33;

    .line 11
    .line 12
    const/4 v1, 0x5

    .line 13
    invoke-direct {v0, p0, p1, v1}, Lpo;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 14
    .line 15
    .line 16
    return-object v0

    .line 17
    :pswitch_0
    new-instance v0, Lpo;

    .line 18
    .line 19
    check-cast p0, Lr51;

    .line 20
    .line 21
    const/4 v1, 0x4

    .line 22
    invoke-direct {v0, p0, p1, v1}, Lpo;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 23
    .line 24
    .line 25
    return-object v0

    .line 26
    :pswitch_1
    new-instance v0, Lpo;

    .line 27
    .line 28
    check-cast p0, Lja0;

    .line 29
    .line 30
    const/4 v1, 0x3

    .line 31
    invoke-direct {v0, p0, p1, v1}, Lpo;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 32
    .line 33
    .line 34
    return-object v0

    .line 35
    :pswitch_2
    new-instance v0, Lpo;

    .line 36
    .line 37
    check-cast p0, Lkl2;

    .line 38
    .line 39
    const/4 v1, 0x2

    .line 40
    invoke-direct {v0, p0, p1, v1}, Lpo;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 41
    .line 42
    .line 43
    return-object v0

    .line 44
    :pswitch_3
    new-instance v0, Lpo;

    .line 45
    .line 46
    check-cast p0, Luy;

    .line 47
    .line 48
    const/4 v1, 0x1

    .line 49
    invoke-direct {v0, p0, p1, v1}, Lpo;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 50
    .line 51
    .line 52
    return-object v0

    .line 53
    :pswitch_4
    new-instance v0, Lpo;

    .line 54
    .line 55
    check-cast p0, Loo;

    .line 56
    .line 57
    const/4 v1, 0x0

    .line 58
    invoke-direct {v0, p0, p1, v1}, Lpo;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 59
    .line 60
    .line 61
    return-object v0

    .line 62
    nop

    .line 63
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lpo;->W:B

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
    invoke-virtual {p0, p1}, Lpo;->create(Lq60;)Lq60;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    check-cast p0, Lpo;

    .line 15
    .line 16
    invoke-virtual {p0, v1}, Lpo;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0

    .line 21
    :pswitch_0
    invoke-virtual {p0, p1}, Lpo;->create(Lq60;)Lq60;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    check-cast p0, Lpo;

    .line 26
    .line 27
    invoke-virtual {p0, v1}, Lpo;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    return-object p0

    .line 32
    :pswitch_1
    invoke-virtual {p0, p1}, Lpo;->create(Lq60;)Lq60;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    check-cast p0, Lpo;

    .line 37
    .line 38
    invoke-virtual {p0, v1}, Lpo;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0

    .line 43
    :pswitch_2
    invoke-virtual {p0, p1}, Lpo;->create(Lq60;)Lq60;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    check-cast p0, Lpo;

    .line 48
    .line 49
    invoke-virtual {p0, v1}, Lpo;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    return-object p0

    .line 54
    :pswitch_3
    invoke-virtual {p0, p1}, Lpo;->create(Lq60;)Lq60;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    check-cast p0, Lpo;

    .line 59
    .line 60
    invoke-virtual {p0, v1}, Lpo;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    move-result-object p0

    .line 64
    return-object p0

    .line 65
    :pswitch_4
    invoke-virtual {p0, p1}, Lpo;->create(Lq60;)Lq60;

    .line 66
    .line 67
    .line 68
    move-result-object p0

    .line 69
    check-cast p0, Lpo;

    .line 70
    .line 71
    invoke-virtual {p0, v1}, Lpo;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    return-object p0

    .line 76
    nop

    .line 77
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 7

    .line 1
    iget-byte v0, p0, Lpo;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    iget-object v2, p0, Lpo;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    const-string v3, "call to \'resume\' before \'invoke\' with coroutine"

    .line 8
    .line 9
    sget-object v4, Lq70;->W:Lq70;

    .line 10
    .line 11
    const/4 v5, 0x1

    .line 12
    const/4 v6, 0x0

    .line 13
    packed-switch v0, :pswitch_data_0

    .line 14
    .line 15
    .line 16
    iget-boolean v0, p0, Lpo;->X:Z

    .line 17
    .line 18
    const-string v1, "CXCP"

    .line 19
    .line 20
    if-eqz v0, :cond_1

    .line 21
    .line 22
    if-ne v0, v5, :cond_0

    .line 23
    .line 24
    :try_start_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catch Ljava/util/concurrent/CancellationException; {:try_start_0 .. :try_end_0} :catch_0

    .line 25
    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_0
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    move-object v4, v6

    .line 32
    goto :goto_1

    .line 33
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 34
    .line 35
    .line 36
    invoke-static {v1}, Lzi3;->f(Ljava/lang/String;)Z

    .line 37
    .line 38
    .line 39
    move-result p1

    .line 40
    if-eqz p1, :cond_2

    .line 41
    .line 42
    const-string p1, "UseCaseCameraRequestControlImpl#setTorchOnAsync"

    .line 43
    .line 44
    invoke-static {v1, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 45
    .line 46
    .line 47
    :cond_2
    check-cast v2, Le33;

    .line 48
    .line 49
    :try_start_1
    iget-object p1, v2, Le33;->c:Lo23;

    .line 50
    .line 51
    invoke-virtual {p1}, Lo23;->a()Lrs;

    .line 52
    .line 53
    .line 54
    move-result-object p1

    .line 55
    iput-boolean v5, p0, Lpo;->X:Z

    .line 56
    .line 57
    invoke-virtual {p1, p0}, Lrs;->e(Lq60;)Ljava/lang/Object;

    .line 58
    .line 59
    .line 60
    move-result-object p1

    .line 61
    if-eq p1, v4, :cond_4

    .line 62
    .line 63
    :goto_0
    check-cast p1, Ljava/lang/AutoCloseable;
    :try_end_1
    .catch Ljava/util/concurrent/CancellationException; {:try_start_1 .. :try_end_1} :catch_0

    .line 64
    .line 65
    :try_start_2
    move-object p0, p1

    .line 66
    check-cast p0, Lus;

    .line 67
    .line 68
    invoke-virtual {p0}, Lus;->j()Lp30;

    .line 69
    .line 70
    .line 71
    move-result-object v4
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 72
    :try_start_3
    invoke-static {p1, v6}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V
    :try_end_3
    .catch Ljava/util/concurrent/CancellationException; {:try_start_3 .. :try_end_3} :catch_0

    .line 73
    .line 74
    .line 75
    goto :goto_1

    .line 76
    :catchall_0
    move-exception p0

    .line 77
    :try_start_4
    throw p0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 78
    :catchall_1
    move-exception v0

    .line 79
    :try_start_5
    invoke-static {p1, p0}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 80
    .line 81
    .line 82
    throw v0
    :try_end_5
    .catch Ljava/util/concurrent/CancellationException; {:try_start_5 .. :try_end_5} :catch_0

    .line 83
    :catch_0
    move-exception p0

    .line 84
    invoke-static {v1}, Lzi3;->f(Ljava/lang/String;)Z

    .line 85
    .line 86
    .line 87
    move-result p1

    .line 88
    if-eqz p1, :cond_3

    .line 89
    .line 90
    const-string p1, "Cannot acquire the CameraGraph.Session"

    .line 91
    .line 92
    invoke-static {v1, p1, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 93
    .line 94
    .line 95
    :cond_3
    sget-object v4, Le33;->l:Lp30;

    .line 96
    .line 97
    :cond_4
    :goto_1
    return-object v4

    .line 98
    :pswitch_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 99
    .line 100
    .line 101
    iget-boolean p1, p0, Lpo;->X:Z

    .line 102
    .line 103
    if-eqz p1, :cond_5

    .line 104
    .line 105
    if-eq p1, v5, :cond_6

    .line 106
    .line 107
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 108
    .line 109
    .line 110
    move-object v1, v6

    .line 111
    goto :goto_2

    .line 112
    :cond_5
    check-cast v2, Lr51;

    .line 113
    .line 114
    iget-object p1, v2, Lr51;->W:Lfq;

    .line 115
    .line 116
    invoke-interface {p1}, Lfq;->b()Lpr;

    .line 117
    .line 118
    .line 119
    move-result-object p1

    .line 120
    invoke-interface {p1}, Lpr;->e()Lom1;

    .line 121
    .line 122
    .line 123
    move-result-object p1

    .line 124
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 125
    .line 126
    .line 127
    iput-boolean v5, p0, Lpo;->X:Z

    .line 128
    .line 129
    invoke-static {p1, p0}, Lzz1;->a(Lom1;Lht2;)Ljava/lang/Object;

    .line 130
    .line 131
    .line 132
    move-result-object p0

    .line 133
    if-ne p0, v4, :cond_6

    .line 134
    .line 135
    move-object v1, v4

    .line 136
    :cond_6
    :goto_2
    return-object v1

    .line 137
    :pswitch_1
    iget-boolean v0, p0, Lpo;->X:Z

    .line 138
    .line 139
    if-eqz v0, :cond_8

    .line 140
    .line 141
    if-ne v0, v5, :cond_7

    .line 142
    .line 143
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 144
    .line 145
    .line 146
    goto :goto_3

    .line 147
    :cond_7
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 148
    .line 149
    .line 150
    move-object p1, v6

    .line 151
    goto :goto_3

    .line 152
    :cond_8
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 153
    .line 154
    .line 155
    check-cast v2, Lja0;

    .line 156
    .line 157
    iput-boolean v5, p0, Lpo;->X:Z

    .line 158
    .line 159
    invoke-virtual {v2, p0}, Lja0;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 160
    .line 161
    .line 162
    move-result-object p1

    .line 163
    if-ne p1, v4, :cond_9

    .line 164
    .line 165
    move-object p1, v4

    .line 166
    :cond_9
    :goto_3
    return-object p1

    .line 167
    :pswitch_2
    iget-boolean v0, p0, Lpo;->X:Z

    .line 168
    .line 169
    if-eqz v0, :cond_b

    .line 170
    .line 171
    if-ne v0, v5, :cond_a

    .line 172
    .line 173
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 174
    .line 175
    .line 176
    goto :goto_7

    .line 177
    :cond_a
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 178
    .line 179
    .line 180
    :goto_4
    move-object v1, v6

    .line 181
    goto :goto_7

    .line 182
    :cond_b
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 183
    .line 184
    .line 185
    check-cast v2, Lkl2;

    .line 186
    .line 187
    iput-boolean v5, p0, Lpo;->X:Z

    .line 188
    .line 189
    iget-object p0, v2, Lkl2;->d:Lxt2;

    .line 190
    .line 191
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 192
    .line 193
    .line 194
    move-result-object p0

    .line 195
    check-cast p0, Landroid/content/SharedPreferences;

    .line 196
    .line 197
    invoke-interface {p0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    .line 198
    .line 199
    .line 200
    move-result-object p0

    .line 201
    iget-object p1, v2, Lkl2;->e:Ljava/util/Set;

    .line 202
    .line 203
    if-nez p1, :cond_c

    .line 204
    .line 205
    invoke-interface {p0}, Landroid/content/SharedPreferences$Editor;->clear()Landroid/content/SharedPreferences$Editor;

    .line 206
    .line 207
    .line 208
    goto :goto_6

    .line 209
    :cond_c
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 210
    .line 211
    .line 212
    move-result-object v0

    .line 213
    :goto_5
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 214
    .line 215
    .line 216
    move-result v3

    .line 217
    if-eqz v3, :cond_d

    .line 218
    .line 219
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 220
    .line 221
    .line 222
    move-result-object v3

    .line 223
    check-cast v3, Ljava/lang/String;

    .line 224
    .line 225
    invoke-interface {p0, v3}, Landroid/content/SharedPreferences$Editor;->remove(Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    .line 226
    .line 227
    .line 228
    goto :goto_5

    .line 229
    :cond_d
    :goto_6
    invoke-interface {p0}, Landroid/content/SharedPreferences$Editor;->commit()Z

    .line 230
    .line 231
    .line 232
    move-result p0

    .line 233
    if-eqz p0, :cond_10

    .line 234
    .line 235
    iget-object p0, v2, Lkl2;->d:Lxt2;

    .line 236
    .line 237
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 238
    .line 239
    .line 240
    move-result-object p0

    .line 241
    check-cast p0, Landroid/content/SharedPreferences;

    .line 242
    .line 243
    invoke-interface {p0}, Landroid/content/SharedPreferences;->getAll()Ljava/util/Map;

    .line 244
    .line 245
    .line 246
    move-result-object p0

    .line 247
    invoke-interface {p0}, Ljava/util/Map;->isEmpty()Z

    .line 248
    .line 249
    .line 250
    move-result p0

    .line 251
    if-eqz p0, :cond_e

    .line 252
    .line 253
    iget-object p0, v2, Lkl2;->c:Landroid/content/Context;

    .line 254
    .line 255
    const-string v0, "RN_KEYCHAIN"

    .line 256
    .line 257
    invoke-virtual {p0, v0}, Landroid/content/Context;->deleteSharedPreferences(Ljava/lang/String;)Z

    .line 258
    .line 259
    .line 260
    :cond_e
    if-eqz p1, :cond_f

    .line 261
    .line 262
    invoke-interface {p1}, Ljava/util/Set;->clear()V

    .line 263
    .line 264
    .line 265
    :cond_f
    if-ne v1, v4, :cond_11

    .line 266
    .line 267
    move-object v1, v4

    .line 268
    goto :goto_7

    .line 269
    :cond_10
    const-string p0, "Unable to delete migrated keys from SharedPreferences."

    .line 270
    .line 271
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 272
    .line 273
    .line 274
    goto :goto_4

    .line 275
    :cond_11
    :goto_7
    return-object v1

    .line 276
    :pswitch_3
    iget-boolean v0, p0, Lpo;->X:Z

    .line 277
    .line 278
    if-eqz v0, :cond_13

    .line 279
    .line 280
    if-ne v0, v5, :cond_12

    .line 281
    .line 282
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 283
    .line 284
    .line 285
    goto :goto_8

    .line 286
    :cond_12
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 287
    .line 288
    .line 289
    move-object p1, v6

    .line 290
    goto :goto_8

    .line 291
    :cond_13
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 292
    .line 293
    .line 294
    check-cast v2, Luy;

    .line 295
    .line 296
    iput-boolean v5, p0, Lpo;->X:Z

    .line 297
    .line 298
    invoke-virtual {v2, p0}, Luy;->g(Ls60;)Ljava/lang/Object;

    .line 299
    .line 300
    .line 301
    move-result-object p1

    .line 302
    if-ne p1, v4, :cond_14

    .line 303
    .line 304
    move-object p1, v4

    .line 305
    :cond_14
    :goto_8
    return-object p1

    .line 306
    :pswitch_4
    iget-boolean v0, p0, Lpo;->X:Z

    .line 307
    .line 308
    if-eqz v0, :cond_16

    .line 309
    .line 310
    if-ne v0, v5, :cond_15

    .line 311
    .line 312
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 313
    .line 314
    .line 315
    goto :goto_9

    .line 316
    :cond_15
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 317
    .line 318
    .line 319
    move-object v1, v6

    .line 320
    goto :goto_9

    .line 321
    :cond_16
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 322
    .line 323
    .line 324
    check-cast v2, Loo;

    .line 325
    .line 326
    iput-boolean v5, p0, Lpo;->X:Z

    .line 327
    .line 328
    iget-object p1, v2, Loo;->l:Lp30;

    .line 329
    .line 330
    invoke-virtual {p1, p0}, Loh1;->m(Lq60;)Ljava/lang/Object;

    .line 331
    .line 332
    .line 333
    move-result-object p0

    .line 334
    if-eq p0, v4, :cond_17

    .line 335
    .line 336
    move-object p0, v1

    .line 337
    :cond_17
    if-ne p0, v4, :cond_18

    .line 338
    .line 339
    move-object v1, v4

    .line 340
    :cond_18
    :goto_9
    return-object v1

    .line 341
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
