.class public final Lr23;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ls23;

.field public Y:Z


# direct methods
.method public constructor <init>(Lq60;Ls23;)V
    .locals 1

    const/4 v0, 0x0

    iput-byte v0, p0, Lr23;->W:B

    .line 13
    iput-object p2, p0, Lr23;->X:Ls23;

    const/4 p2, 0x2

    invoke-direct {p0, p2, p1}, Lht2;-><init>(ILq60;)V

    return-void
.end method

.method public constructor <init>(Lq60;Ls23;Z)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-byte v0, p0, Lr23;->W:B

    .line 3
    .line 4
    iput-object p2, p0, Lr23;->X:Ls23;

    .line 5
    .line 6
    iput-boolean p3, p0, Lr23;->Y:Z

    .line 7
    .line 8
    const/4 p2, 0x2

    .line 9
    invoke-direct {p0, p2, p1}, Lht2;-><init>(ILq60;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 1

    .line 1
    iget-byte p1, p0, Lr23;->W:B

    .line 2
    .line 3
    iget-object v0, p0, Lr23;->X:Ls23;

    .line 4
    .line 5
    packed-switch p1, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    new-instance p1, Lr23;

    .line 9
    .line 10
    iget-boolean p0, p0, Lr23;->Y:Z

    .line 11
    .line 12
    invoke-direct {p1, p2, v0, p0}, Lr23;-><init>(Lq60;Ls23;Z)V

    .line 13
    .line 14
    .line 15
    return-object p1

    .line 16
    :pswitch_0
    new-instance p0, Lr23;

    .line 17
    .line 18
    invoke-direct {p0, p2, v0}, Lr23;-><init>(Lq60;Ls23;)V

    .line 19
    .line 20
    .line 21
    return-object p0

    .line 22
    nop

    .line 23
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lr23;->W:B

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
    invoke-virtual {p0, p1, p2}, Lr23;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Lr23;

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Lr23;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    return-object v1

    .line 22
    :pswitch_0
    invoke-virtual {p0, p1, p2}, Lr23;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    check-cast p0, Lr23;

    .line 27
    .line 28
    invoke-virtual {p0, v1}, Lr23;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    return-object p0

    .line 33
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 10

    .line 1
    iget-byte v0, p0, Lr23;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 7
    .line 8
    .line 9
    iget-object p1, p0, Lr23;->X:Ls23;

    .line 10
    .line 11
    iget-object p1, p1, Ls23;->h:Lvb;

    .line 12
    .line 13
    invoke-virtual {p1}, Lvb;->b()Z

    .line 14
    .line 15
    .line 16
    move-result p1

    .line 17
    if-eqz p1, :cond_0

    .line 18
    .line 19
    const-string p0, "CXCP"

    .line 20
    .line 21
    invoke-static {p0}, Lzi3;->f(Ljava/lang/String;)Z

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    if-eqz p0, :cond_1

    .line 26
    .line 27
    const-string p0, "CXCP"

    .line 28
    .line 29
    const-string p1, "UseCaseCamera is closed before setActiveResumeMode, skipping setup."

    .line 30
    .line 31
    invoke-static {p0, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 32
    .line 33
    .line 34
    goto :goto_0

    .line 35
    :cond_0
    iget-object p1, p0, Lr23;->X:Ls23;

    .line 36
    .line 37
    iget-object p1, p1, Ls23;->a:Lo23;

    .line 38
    .line 39
    invoke-virtual {p1}, Lo23;->a()Lrs;

    .line 40
    .line 41
    .line 42
    move-result-object p1

    .line 43
    iget-boolean p0, p0, Lr23;->Y:Z

    .line 44
    .line 45
    iget-object p1, p1, Lrs;->a0:Lao;

    .line 46
    .line 47
    iget-object v0, p1, Lao;->r:Ljava/lang/Object;

    .line 48
    .line 49
    monitor-enter v0

    .line 50
    :try_start_0
    iput-boolean p0, p1, Lao;->s:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 51
    .line 52
    monitor-exit v0

    .line 53
    :cond_1
    :goto_0
    sget-object p0, Ln13;->a:Ln13;

    .line 54
    .line 55
    return-object p0

    .line 56
    :catchall_0
    move-exception p0

    .line 57
    monitor-exit v0

    .line 58
    throw p0

    .line 59
    :pswitch_0
    sget-object v0, Lq70;->W:Lq70;

    .line 60
    .line 61
    iget-boolean v1, p0, Lr23;->Y:Z

    .line 62
    .line 63
    const/4 v2, 0x0

    .line 64
    const/4 v3, 0x1

    .line 65
    if-eqz v1, :cond_3

    .line 66
    .line 67
    if-ne v1, v3, :cond_2

    .line 68
    .line 69
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 70
    .line 71
    .line 72
    goto/16 :goto_7

    .line 73
    .line 74
    :cond_2
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 75
    .line 76
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 77
    .line 78
    .line 79
    :goto_1
    move-object v0, v2

    .line 80
    goto/16 :goto_8

    .line 81
    .line 82
    :cond_3
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 83
    .line 84
    .line 85
    const-string p1, "CXCP"

    .line 86
    .line 87
    invoke-static {p1}, Lzi3;->f(Ljava/lang/String;)Z

    .line 88
    .line 89
    .line 90
    move-result p1

    .line 91
    if-eqz p1, :cond_4

    .line 92
    .line 93
    const-string p1, "CXCP"

    .line 94
    .line 95
    iget-object v1, p0, Lr23;->X:Ls23;

    .line 96
    .line 97
    new-instance v4, Ljava/lang/StringBuilder;

    .line 98
    .line 99
    const-string v5, "Closing "

    .line 100
    .line 101
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 102
    .line 103
    .line 104
    invoke-virtual {v4, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 105
    .line 106
    .line 107
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 108
    .line 109
    .line 110
    move-result-object v1

    .line 111
    invoke-static {p1, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 112
    .line 113
    .line 114
    :cond_4
    iget-object p1, p0, Lr23;->X:Ls23;

    .line 115
    .line 116
    iget-object p1, p1, Ls23;->a:Lo23;

    .line 117
    .line 118
    iget-object v1, p1, Lo23;->e:Lxt2;

    .line 119
    .line 120
    invoke-virtual {v1}, Lxt2;->a()Z

    .line 121
    .line 122
    .line 123
    move-result v1

    .line 124
    if-eqz v1, :cond_c

    .line 125
    .line 126
    invoke-virtual {p1}, Lo23;->a()Lrs;

    .line 127
    .line 128
    .line 129
    move-result-object v1

    .line 130
    instance-of v4, v1, Ljava/lang/AutoCloseable;

    .line 131
    .line 132
    if-eqz v4, :cond_5

    .line 133
    .line 134
    invoke-virtual {v1}, Lrs;->close()V

    .line 135
    .line 136
    .line 137
    goto :goto_3

    .line 138
    :cond_5
    instance-of v4, v1, Ljava/util/concurrent/ExecutorService;

    .line 139
    .line 140
    if-eqz v4, :cond_b

    .line 141
    .line 142
    move-object v4, v1

    .line 143
    check-cast v4, Ljava/util/concurrent/ExecutorService;

    .line 144
    .line 145
    invoke-static {}, Ljava/util/concurrent/ForkJoinPool;->commonPool()Ljava/util/concurrent/ForkJoinPool;

    .line 146
    .line 147
    .line 148
    move-result-object v5

    .line 149
    if-eq v4, v5, :cond_8

    .line 150
    .line 151
    invoke-interface {v4}, Ljava/util/concurrent/ExecutorService;->isTerminated()Z

    .line 152
    .line 153
    .line 154
    move-result v5

    .line 155
    if-nez v5, :cond_8

    .line 156
    .line 157
    invoke-interface {v4}, Ljava/util/concurrent/ExecutorService;->shutdown()V

    .line 158
    .line 159
    .line 160
    const/4 v6, 0x0

    .line 161
    :cond_6
    :goto_2
    if-nez v5, :cond_7

    .line 162
    .line 163
    :try_start_1
    sget-object v7, Ljava/util/concurrent/TimeUnit;->DAYS:Ljava/util/concurrent/TimeUnit;

    .line 164
    .line 165
    const-wide/16 v8, 0x1

    .line 166
    .line 167
    invoke-interface {v4, v8, v9, v7}, Ljava/util/concurrent/ExecutorService;->awaitTermination(JLjava/util/concurrent/TimeUnit;)Z

    .line 168
    .line 169
    .line 170
    move-result v5
    :try_end_1
    .catch Ljava/lang/InterruptedException; {:try_start_1 .. :try_end_1} :catch_0

    .line 171
    goto :goto_2

    .line 172
    :catch_0
    if-nez v6, :cond_6

    .line 173
    .line 174
    invoke-interface {v4}, Ljava/util/concurrent/ExecutorService;->shutdownNow()Ljava/util/List;

    .line 175
    .line 176
    .line 177
    move v6, v3

    .line 178
    goto :goto_2

    .line 179
    :cond_7
    if-eqz v6, :cond_8

    .line 180
    .line 181
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 182
    .line 183
    .line 184
    move-result-object v4

    .line 185
    invoke-virtual {v4}, Ljava/lang/Thread;->interrupt()V

    .line 186
    .line 187
    .line 188
    :cond_8
    :goto_3
    iget-object p1, p1, Lo23;->b:Lev;

    .line 189
    .line 190
    iget-object v4, p1, Lev;->b:Ljava/lang/Object;

    .line 191
    .line 192
    monitor-enter v4

    .line 193
    :try_start_2
    iget-object v5, p1, Lev;->e:Lrs;

    .line 194
    .line 195
    invoke-static {v5, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 196
    .line 197
    .line 198
    move-result v5

    .line 199
    if-eqz v5, :cond_a

    .line 200
    .line 201
    iget-object v5, p1, Lev;->g:Lft;

    .line 202
    .line 203
    sget-object v6, Lft;->Y:Lft;

    .line 204
    .line 205
    if-ne v5, v6, :cond_9

    .line 206
    .line 207
    iput-object v2, p1, Lev;->e:Lrs;

    .line 208
    .line 209
    iput-object v2, p1, Lev;->f:Lrs;

    .line 210
    .line 211
    goto :goto_4

    .line 212
    :cond_9
    sget-object v5, Lft;->a0:Lft;

    .line 213
    .line 214
    invoke-virtual {p1, v5, v2}, Lev;->c(Lft;Lyd;)V

    .line 215
    .line 216
    .line 217
    invoke-virtual {p1, v6, v2}, Lev;->c(Lft;Lyd;)V

    .line 218
    .line 219
    .line 220
    iput-object v1, p1, Lev;->f:Lrs;

    .line 221
    .line 222
    :goto_4
    iput-object v6, p1, Lev;->g:Lft;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 223
    .line 224
    :cond_a
    monitor-exit v4

    .line 225
    goto :goto_5

    .line 226
    :catchall_1
    move-exception p0

    .line 227
    monitor-exit v4

    .line 228
    throw p0

    .line 229
    :cond_b
    invoke-static {}, Lp42;->a()V

    .line 230
    .line 231
    .line 232
    goto/16 :goto_1

    .line 233
    .line 234
    :cond_c
    :goto_5
    iget-object p1, p0, Lr23;->X:Ls23;

    .line 235
    .line 236
    iget-object p1, p1, Ls23;->i:Lxt2;

    .line 237
    .line 238
    invoke-virtual {p1}, Lxt2;->getValue()Ljava/lang/Object;

    .line 239
    .line 240
    .line 241
    move-result-object p1

    .line 242
    check-cast p1, Lw33;

    .line 243
    .line 244
    iget-object v1, p1, Lw33;->e:Ljava/lang/Object;

    .line 245
    .line 246
    monitor-enter v1

    .line 247
    :try_start_3
    iget-object v4, p1, Lw33;->i:Lp30;

    .line 248
    .line 249
    if-eqz v4, :cond_d

    .line 250
    .line 251
    invoke-static {}, Lzi3;->j()Z

    .line 252
    .line 253
    .line 254
    move-result p1

    .line 255
    if-eqz p1, :cond_f

    .line 256
    .line 257
    const-string p1, "CXCP"

    .line 258
    .line 259
    const-string v2, "UseCaseSurfaceManager is already stopping!"

    .line 260
    .line 261
    invoke-static {p1, v2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 262
    .line 263
    .line 264
    goto :goto_6

    .line 265
    :cond_d
    iget-object v4, p1, Lw33;->f:Lbd0;

    .line 266
    .line 267
    if-eqz v4, :cond_e

    .line 268
    .line 269
    invoke-virtual {v4, v2}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 270
    .line 271
    .line 272
    :cond_e
    iget-object v4, p1, Lw33;->c:Lge1;

    .line 273
    .line 274
    invoke-interface {v4}, Lge1;->b()V

    .line 275
    .line 276
    .line 277
    iput-object v2, p1, Lw33;->h:Ljava/util/LinkedHashMap;

    .line 278
    .line 279
    new-instance v4, Lp30;

    .line 280
    .line 281
    invoke-direct {v4}, Lp30;-><init>()V

    .line 282
    .line 283
    .line 284
    iput-object v4, p1, Lw33;->i:Lp30;

    .line 285
    .line 286
    invoke-virtual {p1}, Lw33;->e()V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 287
    .line 288
    .line 289
    :cond_f
    :goto_6
    monitor-exit v1

    .line 290
    iput-boolean v3, p0, Lr23;->Y:Z

    .line 291
    .line 292
    invoke-virtual {v4, p0}, Loh1;->m(Lq60;)Ljava/lang/Object;

    .line 293
    .line 294
    .line 295
    move-result-object p0

    .line 296
    if-eq p0, v0, :cond_10

    .line 297
    .line 298
    :goto_7
    sget-object v0, Ln13;->a:Ln13;

    .line 299
    .line 300
    :cond_10
    :goto_8
    return-object v0

    .line 301
    :catchall_2
    move-exception p0

    .line 302
    monitor-exit v1

    .line 303
    throw p0

    .line 304
    nop

    .line 305
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
