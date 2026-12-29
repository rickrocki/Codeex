.class public final Ldq;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Lq60;B)V
    .locals 0

    .line 10
    iput-byte p3, p0, Ldq;->W:B

    iput-object p1, p0, Ldq;->X:Ljava/lang/Object;

    const/4 p1, 0x2

    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    return-void
.end method

.method public synthetic constructor <init>(Lq60;Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Ldq;->W:B

    .line 2
    .line 3
    iput-object p2, p0, Ldq;->X:Ljava/lang/Object;

    .line 4
    .line 5
    const/4 p2, 0x2

    .line 6
    invoke-direct {p0, p2, p1}, Lht2;-><init>(ILq60;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 1

    .line 1
    iget-byte p1, p0, Ldq;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Ldq;->X:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch p1, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    new-instance p1, Ldq;

    .line 9
    .line 10
    check-cast p0, Ly83;

    .line 11
    .line 12
    const/4 v0, 0x7

    .line 13
    invoke-direct {p1, p0, p2, v0}, Ldq;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 14
    .line 15
    .line 16
    return-object p1

    .line 17
    :pswitch_0
    new-instance p1, Ldq;

    .line 18
    .line 19
    check-cast p0, Ls23;

    .line 20
    .line 21
    const/4 v0, 0x6

    .line 22
    invoke-direct {p1, p2, p0, v0}, Ldq;-><init>(Lq60;Ljava/lang/Object;B)V

    .line 23
    .line 24
    .line 25
    return-object p1

    .line 26
    :pswitch_1
    new-instance p1, Ldq;

    .line 27
    .line 28
    check-cast p0, Llk2;

    .line 29
    .line 30
    const/4 v0, 0x5

    .line 31
    invoke-direct {p1, p0, p2, v0}, Ldq;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 32
    .line 33
    .line 34
    return-object p1

    .line 35
    :pswitch_2
    new-instance p1, Ldq;

    .line 36
    .line 37
    check-cast p0, Lv81;

    .line 38
    .line 39
    const/4 v0, 0x4

    .line 40
    invoke-direct {p1, p0, p2, v0}, Ldq;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 41
    .line 42
    .line 43
    return-object p1

    .line 44
    :pswitch_3
    new-instance p1, Ldq;

    .line 45
    .line 46
    check-cast p0, Lzs0;

    .line 47
    .line 48
    const/4 v0, 0x3

    .line 49
    invoke-direct {p1, p0, p2, v0}, Ldq;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 50
    .line 51
    .line 52
    return-object p1

    .line 53
    :pswitch_4
    new-instance p1, Ldq;

    .line 54
    .line 55
    check-cast p0, Lnd0;

    .line 56
    .line 57
    const/4 v0, 0x2

    .line 58
    invoke-direct {p1, p2, p0, v0}, Ldq;-><init>(Lq60;Ljava/lang/Object;B)V

    .line 59
    .line 60
    .line 61
    return-object p1

    .line 62
    :pswitch_5
    new-instance p1, Ldq;

    .line 63
    .line 64
    check-cast p0, Lhz;

    .line 65
    .line 66
    const/4 v0, 0x1

    .line 67
    invoke-direct {p1, p0, p2, v0}, Ldq;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 68
    .line 69
    .line 70
    return-object p1

    .line 71
    :pswitch_6
    new-instance p1, Ldq;

    .line 72
    .line 73
    check-cast p0, Leq;

    .line 74
    .line 75
    const/4 v0, 0x0

    .line 76
    invoke-direct {p1, p0, p2, v0}, Ldq;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 77
    .line 78
    .line 79
    return-object p1

    .line 80
    nop

    .line 81
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Ldq;->W:B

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
    invoke-virtual {p0, p1, p2}, Ldq;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Ldq;

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Ldq;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    return-object v1

    .line 22
    :pswitch_0
    invoke-virtual {p0, p1, p2}, Ldq;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    check-cast p0, Ldq;

    .line 27
    .line 28
    invoke-virtual {p0, v1}, Ldq;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    return-object v1

    .line 32
    :pswitch_1
    invoke-virtual {p0, p1, p2}, Ldq;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    check-cast p0, Ldq;

    .line 37
    .line 38
    invoke-virtual {p0, v1}, Ldq;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    return-object v1

    .line 42
    :pswitch_2
    invoke-virtual {p0, p1, p2}, Ldq;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    check-cast p0, Ldq;

    .line 47
    .line 48
    invoke-virtual {p0, v1}, Ldq;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    return-object v1

    .line 52
    :pswitch_3
    invoke-virtual {p0, p1, p2}, Ldq;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    check-cast p0, Ldq;

    .line 57
    .line 58
    invoke-virtual {p0, v1}, Ldq;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    return-object v1

    .line 62
    :pswitch_4
    invoke-virtual {p0, p1, p2}, Ldq;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 63
    .line 64
    .line 65
    move-result-object p0

    .line 66
    check-cast p0, Ldq;

    .line 67
    .line 68
    invoke-virtual {p0, v1}, Ldq;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 69
    .line 70
    .line 71
    return-object v1

    .line 72
    :pswitch_5
    invoke-virtual {p0, p1, p2}, Ldq;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 73
    .line 74
    .line 75
    move-result-object p0

    .line 76
    check-cast p0, Ldq;

    .line 77
    .line 78
    invoke-virtual {p0, v1}, Ldq;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 79
    .line 80
    .line 81
    return-object v1

    .line 82
    :pswitch_6
    invoke-virtual {p0, p1, p2}, Ldq;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 83
    .line 84
    .line 85
    move-result-object p0

    .line 86
    check-cast p0, Ldq;

    .line 87
    .line 88
    invoke-virtual {p0, v1}, Ldq;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 89
    .line 90
    .line 91
    return-object v1

    .line 92
    nop

    .line 93
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 9

    .line 1
    iget-byte v0, p0, Ldq;->W:B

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
    iget-object p0, p0, Ldq;->X:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast p0, Ly83;

    .line 12
    .line 13
    iget-object p0, p0, Ly83;->c:Lr2;

    .line 14
    .line 15
    invoke-virtual {p0}, Lr2;->invoke()Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    sget-object p0, Ln13;->a:Ln13;

    .line 19
    .line 20
    return-object p0

    .line 21
    :pswitch_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 22
    .line 23
    .line 24
    iget-object p1, p0, Ldq;->X:Ljava/lang/Object;

    .line 25
    .line 26
    check-cast p1, Ls23;

    .line 27
    .line 28
    iget-object p1, p1, Ls23;->h:Lvb;

    .line 29
    .line 30
    invoke-virtual {p1}, Lvb;->b()Z

    .line 31
    .line 32
    .line 33
    move-result p1

    .line 34
    if-eqz p1, :cond_0

    .line 35
    .line 36
    const-string p0, "CXCP"

    .line 37
    .line 38
    invoke-static {p0}, Lzi3;->f(Ljava/lang/String;)Z

    .line 39
    .line 40
    .line 41
    move-result p0

    .line 42
    if-eqz p0, :cond_e

    .line 43
    .line 44
    const-string p0, "CXCP"

    .line 45
    .line 46
    const-string p1, "UseCaseCamera is closed before starting the CameraGraph, skipping setup."

    .line 47
    .line 48
    invoke-static {p0, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 49
    .line 50
    .line 51
    goto/16 :goto_4

    .line 52
    .line 53
    :cond_0
    iget-object p1, p0, Ldq;->X:Ljava/lang/Object;

    .line 54
    .line 55
    check-cast p1, Ls23;

    .line 56
    .line 57
    iget-object p1, p1, Ls23;->a:Lo23;

    .line 58
    .line 59
    invoke-virtual {p1}, Lo23;->a()Lrs;

    .line 60
    .line 61
    .line 62
    move-result-object v5

    .line 63
    iget-object p1, p0, Ldq;->X:Ljava/lang/Object;

    .line 64
    .line 65
    check-cast p1, Ls23;

    .line 66
    .line 67
    iget-object p1, p1, Ls23;->a:Lo23;

    .line 68
    .line 69
    iget-object v0, p1, Lo23;->c:Lp21;

    .line 70
    .line 71
    invoke-virtual {p1}, Lo23;->a()Lrs;

    .line 72
    .line 73
    .line 74
    move-result-object v1

    .line 75
    iput-object v1, v0, Lp21;->b:Lrs;

    .line 76
    .line 77
    iget-object v0, p1, Lo23;->b:Lev;

    .line 78
    .line 79
    invoke-virtual {p1}, Lo23;->a()Lrs;

    .line 80
    .line 81
    .line 82
    move-result-object p1

    .line 83
    const-string v1, "Camera graph updated from "

    .line 84
    .line 85
    iget-object v2, v0, Lev;->b:Ljava/lang/Object;

    .line 86
    .line 87
    monitor-enter v2

    .line 88
    :try_start_0
    const-string v3, "CXCP"

    .line 89
    .line 90
    invoke-static {v3}, Lzi3;->f(Ljava/lang/String;)Z

    .line 91
    .line 92
    .line 93
    move-result v3

    .line 94
    if-eqz v3, :cond_1

    .line 95
    .line 96
    const-string v3, "CXCP"

    .line 97
    .line 98
    iget-object v4, v0, Lev;->e:Lrs;

    .line 99
    .line 100
    new-instance v6, Ljava/lang/StringBuilder;

    .line 101
    .line 102
    invoke-direct {v6, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 103
    .line 104
    .line 105
    invoke-virtual {v6, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 106
    .line 107
    .line 108
    const-string v1, " to "

    .line 109
    .line 110
    invoke-virtual {v6, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 111
    .line 112
    .line 113
    invoke-virtual {v6, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 114
    .line 115
    .line 116
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 117
    .line 118
    .line 119
    move-result-object v1

    .line 120
    invoke-static {v3, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 121
    .line 122
    .line 123
    :cond_1
    iget-object v1, v0, Lev;->g:Lft;

    .line 124
    .line 125
    sget-object v3, Lft;->Y:Lft;

    .line 126
    .line 127
    const/4 v7, 0x0

    .line 128
    if-eq v1, v3, :cond_2

    .line 129
    .line 130
    sget-object v1, Lft;->a0:Lft;

    .line 131
    .line 132
    invoke-virtual {v0, v1, v7}, Lev;->c(Lft;Lyd;)V

    .line 133
    .line 134
    .line 135
    invoke-virtual {v0, v3, v7}, Lev;->c(Lft;Lyd;)V

    .line 136
    .line 137
    .line 138
    :cond_2
    iput-object p1, v0, Lev;->e:Lrs;

    .line 139
    .line 140
    iput-object v7, v0, Lev;->f:Lrs;

    .line 141
    .line 142
    iput-object v3, v0, Lev;->g:Lft;

    .line 143
    .line 144
    iput-object v7, v0, Lev;->h:Lyd;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 145
    .line 146
    monitor-exit v2

    .line 147
    iget-object p1, v5, Lrs;->k0:Lvb;

    .line 148
    .line 149
    invoke-virtual {p1}, Lvb;->b()Z

    .line 150
    .line 151
    .line 152
    move-result p1

    .line 153
    if-nez p1, :cond_f

    .line 154
    .line 155
    new-instance p1, Ljava/lang/StringBuilder;

    .line 156
    .line 157
    invoke-direct {p1}, Ljava/lang/StringBuilder;-><init>()V

    .line 158
    .line 159
    .line 160
    invoke-virtual {p1, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 161
    .line 162
    .line 163
    const-string v0, "#start"

    .line 164
    .line 165
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 166
    .line 167
    .line 168
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 169
    .line 170
    .line 171
    move-result-object p1

    .line 172
    invoke-static {p1}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 173
    .line 174
    .line 175
    const-string p1, "CXCP"

    .line 176
    .line 177
    new-instance v0, Ljava/lang/StringBuilder;

    .line 178
    .line 179
    const-string v1, "Starting "

    .line 180
    .line 181
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 182
    .line 183
    .line 184
    invoke-virtual {v0, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 185
    .line 186
    .line 187
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 188
    .line 189
    .line 190
    move-result-object v0

    .line 191
    invoke-static {p1, v0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 192
    .line 193
    .line 194
    iget-object p1, v5, Lrs;->X:Lf21;

    .line 195
    .line 196
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 197
    .line 198
    .line 199
    const-string v0, "CXCP"

    .line 200
    .line 201
    new-instance v1, Ljava/lang/StringBuilder;

    .line 202
    .line 203
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 204
    .line 205
    .line 206
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 207
    .line 208
    .line 209
    const-string v2, " onGraphStarting"

    .line 210
    .line 211
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 212
    .line 213
    .line 214
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 215
    .line 216
    .line 217
    move-result-object v1

    .line 218
    invoke-static {v0, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 219
    .line 220
    .line 221
    iget-object v0, p1, Lf21;->e:Lso2;

    .line 222
    .line 223
    sget-object v1, Lk21;->c:Lk21;

    .line 224
    .line 225
    invoke-virtual {v0, v1}, Lso2;->i(Ljava/lang/Object;)V

    .line 226
    .line 227
    .line 228
    iget-object p1, p1, Lf21;->d:Ljava/util/List;

    .line 229
    .line 230
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 231
    .line 232
    .line 233
    move-result-object p1

    .line 234
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 235
    .line 236
    .line 237
    move-result v0

    .line 238
    if-eqz v0, :cond_3

    .line 239
    .line 240
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 241
    .line 242
    .line 243
    move-result-object v0

    .line 244
    check-cast v0, Lp21;

    .line 245
    .line 246
    iget-object v1, v0, Lp21;->a:Lev;

    .line 247
    .line 248
    invoke-virtual {v0}, Lp21;->a()Lrs;

    .line 249
    .line 250
    .line 251
    move-result-object v0

    .line 252
    sget-object v2, Lk21;->c:Lk21;

    .line 253
    .line 254
    invoke-virtual {v1, v0, v2}, Lev;->b(Lrs;Lo21;)V

    .line 255
    .line 256
    .line 257
    goto :goto_0

    .line 258
    :cond_3
    iget-object p1, v5, Lrs;->a0:Lao;

    .line 259
    .line 260
    iget-object v1, p1, Lao;->r:Ljava/lang/Object;

    .line 261
    .line 262
    monitor-enter v1

    .line 263
    :try_start_1
    invoke-virtual {p1}, Lao;->e()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 264
    .line 265
    .line 266
    monitor-exit v1

    .line 267
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 268
    .line 269
    .line 270
    iget-object p1, p0, Ldq;->X:Ljava/lang/Object;

    .line 271
    .line 272
    check-cast p1, Ls23;

    .line 273
    .line 274
    iget-object p1, p1, Ls23;->a:Lo23;

    .line 275
    .line 276
    iget-object p1, p1, Lo23;->f:Lxt2;

    .line 277
    .line 278
    invoke-virtual {p1}, Lxt2;->getValue()Ljava/lang/Object;

    .line 279
    .line 280
    .line 281
    move-result-object p1

    .line 282
    move-object v4, p1

    .line 283
    check-cast v4, Ljava/util/Map;

    .line 284
    .line 285
    iget-object p1, p0, Ldq;->X:Ljava/lang/Object;

    .line 286
    .line 287
    check-cast p1, Ls23;

    .line 288
    .line 289
    iget-object v0, p1, Ls23;->j:Lxt2;

    .line 290
    .line 291
    invoke-virtual {v0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 292
    .line 293
    .line 294
    move-result-object v0

    .line 295
    check-cast v0, Lok2;

    .line 296
    .line 297
    iget-object v1, v0, Lok2;->d:Lxt2;

    .line 298
    .line 299
    invoke-virtual {v1}, Lxt2;->getValue()Ljava/lang/Object;

    .line 300
    .line 301
    .line 302
    move-result-object v1

    .line 303
    check-cast v1, Lkk2;

    .line 304
    .line 305
    invoke-virtual {v1}, Lkk2;->c()Z

    .line 306
    .line 307
    .line 308
    move-result v1

    .line 309
    if-eqz v1, :cond_4

    .line 310
    .line 311
    invoke-virtual {v0}, Lok2;->a()Llk2;

    .line 312
    .line 313
    .line 314
    move-result-object v0

    .line 315
    goto :goto_1

    .line 316
    :cond_4
    move-object v0, v7

    .line 317
    :goto_1
    if-eqz v0, :cond_7

    .line 318
    .line 319
    iget-object v1, v0, Llk2;->g:Lix;

    .line 320
    .line 321
    iget-object v1, v1, Lix;->a:Ljava/util/ArrayList;

    .line 322
    .line 323
    invoke-static {v1}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 324
    .line 325
    .line 326
    move-result-object v1

    .line 327
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 328
    .line 329
    .line 330
    invoke-virtual {v0}, Llk2;->b()Ljava/util/List;

    .line 331
    .line 332
    .line 333
    move-result-object v0

    .line 334
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 335
    .line 336
    .line 337
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 338
    .line 339
    .line 340
    move-result-object v0

    .line 341
    :cond_5
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 342
    .line 343
    .line 344
    move-result v2

    .line 345
    if-eqz v2, :cond_6

    .line 346
    .line 347
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 348
    .line 349
    .line 350
    move-result-object v2

    .line 351
    move-object v3, v2

    .line 352
    check-cast v3, Lzc0;

    .line 353
    .line 354
    invoke-interface {v1, v3}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 355
    .line 356
    .line 357
    move-result v3

    .line 358
    if-nez v3, :cond_5

    .line 359
    .line 360
    goto :goto_2

    .line 361
    :cond_6
    move-object v2, v7

    .line 362
    :goto_2
    check-cast v2, Lzc0;

    .line 363
    .line 364
    if-eqz v2, :cond_7

    .line 365
    .line 366
    iget-object p1, p1, Ls23;->a:Lo23;

    .line 367
    .line 368
    invoke-static {v2}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 369
    .line 370
    .line 371
    move-result-object v0

    .line 372
    invoke-virtual {p1, v0}, Lo23;->b(Ljava/util/List;)Ljava/util/LinkedHashSet;

    .line 373
    .line 374
    .line 375
    move-result-object p1

    .line 376
    invoke-static {p1}, Lp20;->z(Ljava/lang/Iterable;)Ljava/lang/Object;

    .line 377
    .line 378
    .line 379
    move-result-object p1

    .line 380
    check-cast p1, Lbq2;

    .line 381
    .line 382
    :cond_7
    const-string p1, "CXCP"

    .line 383
    .line 384
    invoke-static {p1}, Lzi3;->f(Ljava/lang/String;)Z

    .line 385
    .line 386
    .line 387
    move-result p1

    .line 388
    if-eqz p1, :cond_8

    .line 389
    .line 390
    const-string p1, "CXCP"

    .line 391
    .line 392
    const-string v0, "Setting up Surfaces with UseCaseSurfaceManager"

    .line 393
    .line 394
    invoke-static {p1, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 395
    .line 396
    .line 397
    :cond_8
    iget-object p1, p0, Ldq;->X:Ljava/lang/Object;

    .line 398
    .line 399
    check-cast p1, Ls23;

    .line 400
    .line 401
    iget-object p1, p1, Ls23;->j:Lxt2;

    .line 402
    .line 403
    invoke-virtual {p1}, Lxt2;->getValue()Ljava/lang/Object;

    .line 404
    .line 405
    .line 406
    move-result-object p1

    .line 407
    check-cast p1, Lok2;

    .line 408
    .line 409
    iget-object p1, p1, Lok2;->d:Lxt2;

    .line 410
    .line 411
    invoke-virtual {p1}, Lxt2;->getValue()Ljava/lang/Object;

    .line 412
    .line 413
    .line 414
    move-result-object p1

    .line 415
    check-cast p1, Lkk2;

    .line 416
    .line 417
    invoke-virtual {p1}, Lkk2;->c()Z

    .line 418
    .line 419
    .line 420
    move-result p1

    .line 421
    if-eqz p1, :cond_d

    .line 422
    .line 423
    iget-object p1, p0, Ldq;->X:Ljava/lang/Object;

    .line 424
    .line 425
    check-cast p1, Ls23;

    .line 426
    .line 427
    iget-object p1, p1, Ls23;->i:Lxt2;

    .line 428
    .line 429
    invoke-virtual {p1}, Lxt2;->getValue()Ljava/lang/Object;

    .line 430
    .line 431
    .line 432
    move-result-object p1

    .line 433
    move-object v2, p1

    .line 434
    check-cast v2, Lw33;

    .line 435
    .line 436
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 437
    .line 438
    .line 439
    iget-object p0, p0, Ldq;->X:Ljava/lang/Object;

    .line 440
    .line 441
    check-cast p0, Ls23;

    .line 442
    .line 443
    iget-object p0, p0, Ls23;->j:Lxt2;

    .line 444
    .line 445
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 446
    .line 447
    .line 448
    move-result-object p0

    .line 449
    move-object v1, p0

    .line 450
    check-cast v1, Lok2;

    .line 451
    .line 452
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 453
    .line 454
    .line 455
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 456
    .line 457
    .line 458
    iget-object p0, v2, Lw33;->e:Ljava/lang/Object;

    .line 459
    .line 460
    monitor-enter p0

    .line 461
    :try_start_2
    iget-object p1, v2, Lw33;->f:Lbd0;

    .line 462
    .line 463
    if-nez p1, :cond_c

    .line 464
    .line 465
    iget-object p1, v2, Lw33;->i:Lp30;

    .line 466
    .line 467
    if-nez p1, :cond_b

    .line 468
    .line 469
    iget-object p1, v2, Lw33;->h:Ljava/util/LinkedHashMap;

    .line 470
    .line 471
    if-nez p1, :cond_a

    .line 472
    .line 473
    iget-object p1, v1, Lok2;->f:Lxt2;

    .line 474
    .line 475
    invoke-virtual {p1}, Lxt2;->getValue()Ljava/lang/Object;

    .line 476
    .line 477
    .line 478
    move-result-object p1

    .line 479
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 480
    .line 481
    .line 482
    move-object v3, p1

    .line 483
    check-cast v3, Ljava/util/List;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 484
    .line 485
    const/4 p1, 0x3

    .line 486
    :try_start_3
    invoke-static {v3}, Lgz3;->c(Ljava/util/List;)V
    :try_end_3
    .catch Lyc0; {:try_start_3 .. :try_end_3} :catch_0
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 487
    .line 488
    .line 489
    :try_start_4
    iget-object v0, v2, Lw33;->a:Ly33;

    .line 490
    .line 491
    iget-object v8, v0, Ly33;->a:Ln60;

    .line 492
    .line 493
    new-instance v0, Lv33;

    .line 494
    .line 495
    const/4 v6, 0x0

    .line 496
    invoke-direct/range {v0 .. v6}, Lv33;-><init>(Lok2;Lw33;Ljava/util/List;Ljava/util/Map;Lrs;Lq60;)V

    .line 497
    .line 498
    .line 499
    invoke-static {v8, v7, v0, p1}, Lwv3;->a(Lp70;Lg70;Lkotlin/jvm/functions/Function2;I)Lbd0;

    .line 500
    .line 501
    .line 502
    move-result-object p1

    .line 503
    new-instance v0, Lk92;

    .line 504
    .line 505
    const/16 v1, 0xd

    .line 506
    .line 507
    invoke-direct {v0, v3, v1}, Lk92;-><init>(Ljava/lang/Object;B)V

    .line 508
    .line 509
    .line 510
    invoke-virtual {p1, v0}, Loh1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;

    .line 511
    .line 512
    .line 513
    iput-object p1, v2, Lw33;->f:Lbd0;

    .line 514
    .line 515
    goto :goto_3

    .line 516
    :catch_0
    move-exception v0

    .line 517
    invoke-static {}, Lzi3;->j()Z

    .line 518
    .line 519
    .line 520
    move-result v3

    .line 521
    if-eqz v3, :cond_9

    .line 522
    .line 523
    const-string v3, "CXCP"

    .line 524
    .line 525
    const-string v4, "Failed to increment DeferrableSurfaces: Surfaces closed"

    .line 526
    .line 527
    invoke-static {v3, v4}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 528
    .line 529
    .line 530
    :cond_9
    iget-object v2, v2, Lw33;->a:Ly33;

    .line 531
    .line 532
    iget-object v2, v2, Ly33;->a:Ln60;

    .line 533
    .line 534
    new-instance v3, Llc;

    .line 535
    .line 536
    const/16 v4, 0xe

    .line 537
    .line 538
    invoke-direct {v3, v1, v0, v7, v4}, Llc;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 539
    .line 540
    .line 541
    invoke-static {v2, v7, v7, v3, p1}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 542
    .line 543
    .line 544
    sget-object p1, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 545
    .line 546
    invoke-static {p1}, Lhy3;->a(Ljava/lang/Object;)Lp30;

    .line 547
    .line 548
    .line 549
    move-result-object p1
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 550
    :goto_3
    monitor-exit p0

    .line 551
    sget-object p0, Lqy;->Y:Lqy;

    .line 552
    .line 553
    invoke-virtual {p1, p0}, Loh1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;

    .line 554
    .line 555
    .line 556
    goto :goto_4

    .line 557
    :cond_a
    :try_start_5
    new-instance p1, Ljava/lang/IllegalStateException;

    .line 558
    .line 559
    const-string v0, "Check failed."

    .line 560
    .line 561
    invoke-direct {p1, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 562
    .line 563
    .line 564
    throw p1

    .line 565
    :cond_b
    const-string p1, "Surfaces being setup after stopped!"

    .line 566
    .line 567
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 568
    .line 569
    invoke-direct {v0, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 570
    .line 571
    .line 572
    throw v0

    .line 573
    :cond_c
    const-string p1, "Surfaces should only be set up once!"

    .line 574
    .line 575
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 576
    .line 577
    invoke-direct {v0, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 578
    .line 579
    .line 580
    throw v0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 581
    :catchall_0
    move-exception v0

    .line 582
    move-object p1, v0

    .line 583
    monitor-exit p0

    .line 584
    throw p1

    .line 585
    :cond_d
    invoke-static {}, Lzi3;->g()Z

    .line 586
    .line 587
    .line 588
    move-result p0

    .line 589
    if-eqz p0, :cond_e

    .line 590
    .line 591
    const-string p0, "CXCP"

    .line 592
    .line 593
    const-string p1, "Unable to create capture session due to conflicting configurations"

    .line 594
    .line 595
    invoke-static {p0, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 596
    .line 597
    .line 598
    :cond_e
    :goto_4
    sget-object v7, Ln13;->a:Ln13;

    .line 599
    .line 600
    goto :goto_5

    .line 601
    :catchall_1
    move-exception v0

    .line 602
    move-object p0, v0

    .line 603
    monitor-exit v1

    .line 604
    throw p0

    .line 605
    :cond_f
    const-string p0, "Cannot start "

    .line 606
    .line 607
    const-string p1, " after calling close()"

    .line 608
    .line 609
    invoke-static {v5, p1, p0}, Lp42;->d(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 610
    .line 611
    .line 612
    :goto_5
    return-object v7

    .line 613
    :catchall_2
    move-exception v0

    .line 614
    move-object p0, v0

    .line 615
    monitor-exit v2

    .line 616
    throw p0

    .line 617
    :pswitch_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 618
    .line 619
    .line 620
    iget-object p0, p0, Ldq;->X:Ljava/lang/Object;

    .line 621
    .line 622
    check-cast p0, Llk2;

    .line 623
    .line 624
    if-eqz p0, :cond_10

    .line 625
    .line 626
    iget-object p1, p0, Llk2;->f:Ljk2;

    .line 627
    .line 628
    if-eqz p1, :cond_10

    .line 629
    .line 630
    invoke-interface {p1, p0}, Ljk2;->a(Llk2;)V

    .line 631
    .line 632
    .line 633
    :cond_10
    sget-object p0, Ln13;->a:Ln13;

    .line 634
    .line 635
    return-object p0

    .line 636
    :pswitch_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 637
    .line 638
    .line 639
    iget-object p0, p0, Ldq;->X:Ljava/lang/Object;

    .line 640
    .line 641
    check-cast p0, Lv81;

    .line 642
    .line 643
    iget-object p0, p0, Lv81;->a0:Landroid/media/MediaActionSound;

    .line 644
    .line 645
    const/4 p1, 0x0

    .line 646
    invoke-virtual {p0, p1}, Landroid/media/MediaActionSound;->load(I)V

    .line 647
    .line 648
    .line 649
    sget-object p0, Ln13;->a:Ln13;

    .line 650
    .line 651
    return-object p0

    .line 652
    :pswitch_3
    const-string v0, "CXCP"

    .line 653
    .line 654
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 655
    .line 656
    .line 657
    iget-object p0, p0, Ldq;->X:Ljava/lang/Object;

    .line 658
    .line 659
    check-cast p0, Lzs0;

    .line 660
    .line 661
    iget-object p0, p0, Lzs0;->d0:Lyb1;

    .line 662
    .line 663
    if-eqz p0, :cond_11

    .line 664
    .line 665
    invoke-interface {p0}, Lyb1;->clear()V

    .line 666
    .line 667
    .line 668
    :cond_11
    invoke-static {v0}, Lzi3;->f(Ljava/lang/String;)Z

    .line 669
    .line 670
    .line 671
    move-result p0

    .line 672
    if-eqz p0, :cond_12

    .line 673
    .line 674
    const-string p0, "screenFlashPostCapture: ScreenFlash.clear() invoked"

    .line 675
    .line 676
    invoke-static {v0, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 677
    .line 678
    .line 679
    :cond_12
    sget-object p0, Ln13;->a:Ln13;

    .line 680
    .line 681
    return-object p0

    .line 682
    :pswitch_4
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 683
    .line 684
    .line 685
    iget-object p0, p0, Ldq;->X:Ljava/lang/Object;

    .line 686
    .line 687
    check-cast p0, Lnd0;

    .line 688
    .line 689
    iget-object p0, p0, Lnd0;->c:Le33;

    .line 690
    .line 691
    if-eqz p0, :cond_13

    .line 692
    .line 693
    invoke-virtual {p0}, Le33;->close()V

    .line 694
    .line 695
    .line 696
    :cond_13
    sget-object p0, Ln13;->a:Ln13;

    .line 697
    .line 698
    return-object p0

    .line 699
    :pswitch_5
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 700
    .line 701
    .line 702
    iget-object p0, p0, Ldq;->X:Ljava/lang/Object;

    .line 703
    .line 704
    check-cast p0, Lhz;

    .line 705
    .line 706
    sget p1, Lhz;->D:I

    .line 707
    .line 708
    const/4 p1, 0x1

    .line 709
    invoke-virtual {p0, p1}, Lhz;->l(Z)V

    .line 710
    .line 711
    .line 712
    sget-object p0, Ln13;->a:Ln13;

    .line 713
    .line 714
    return-object p0

    .line 715
    :pswitch_6
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 716
    .line 717
    .line 718
    iget-object p0, p0, Ldq;->X:Ljava/lang/Object;

    .line 719
    .line 720
    check-cast p0, Leq;

    .line 721
    .line 722
    iget-object p1, p0, Leq;->b:Ljava/lang/Object;

    .line 723
    .line 724
    monitor-enter p1

    .line 725
    :try_start_6
    iget-object v0, p0, Leq;->e:Ljava/util/LinkedHashSet;

    .line 726
    .line 727
    invoke-interface {v0}, Ljava/util/Set;->isEmpty()Z

    .line 728
    .line 729
    .line 730
    move-result v0

    .line 731
    if-eqz v0, :cond_14

    .line 732
    .line 733
    iget-object v0, p0, Leq;->d:Ljava/util/LinkedHashSet;

    .line 734
    .line 735
    invoke-interface {v0}, Ljava/util/Set;->isEmpty()Z

    .line 736
    .line 737
    .line 738
    move-result v0

    .line 739
    if-eqz v0, :cond_14

    .line 740
    .line 741
    sget-object v0, Lcq;->W:Lcq;

    .line 742
    .line 743
    iput-object v0, p0, Leq;->c:Lcq;

    .line 744
    .line 745
    const-string p0, "onCameraSystemStopped"
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_4

    .line 746
    .line 747
    :try_start_7
    invoke-static {p0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_3

    .line 748
    .line 749
    .line 750
    :try_start_8
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 751
    .line 752
    .line 753
    goto :goto_6

    .line 754
    :catchall_3
    move-exception v0

    .line 755
    move-object p0, v0

    .line 756
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 757
    .line 758
    .line 759
    throw p0
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_4

    .line 760
    :cond_14
    :goto_6
    monitor-exit p1

    .line 761
    sget-object p0, Ln13;->a:Ln13;

    .line 762
    .line 763
    return-object p0

    .line 764
    :catchall_4
    move-exception v0

    .line 765
    move-object p0, v0

    .line 766
    monitor-exit p1

    .line 767
    throw p0

    .line 768
    nop

    .line 769
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
