.class public final synthetic Ly2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lnx1;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Ly2;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Ly2;->X:Ljava/lang/Object;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final i(Ljava/lang/Object;)V
    .locals 9

    .line 1
    iget-byte v0, p0, Ly2;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Ly2;->X:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p0, Lag3;

    .line 9
    .line 10
    check-cast p1, Lum1;

    .line 11
    .line 12
    iget-object v0, p0, Lag3;->Y:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast v0, Ljava/util/HashMap;

    .line 15
    .line 16
    monitor-enter v0

    .line 17
    :try_start_0
    new-instance v1, Ljava/util/HashMap;

    .line 18
    .line 19
    iget-object p0, p0, Lag3;->Y:Ljava/lang/Object;

    .line 20
    .line 21
    check-cast p0, Ljava/util/HashMap;

    .line 22
    .line 23
    invoke-direct {v1, p0}, Ljava/util/HashMap;-><init>(Ljava/util/Map;)V

    .line 24
    .line 25
    .line 26
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 27
    invoke-virtual {v1}, Ljava/util/HashMap;->entrySet()Ljava/util/Set;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    invoke-interface {p0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 36
    .line 37
    .line 38
    move-result v0

    .line 39
    if-eqz v0, :cond_0

    .line 40
    .line 41
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object v0

    .line 45
    check-cast v0, Ljava/util/Map$Entry;

    .line 46
    .line 47
    invoke-interface {v0}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    move-result-object v1

    .line 51
    check-cast v1, Ljava/util/concurrent/Executor;

    .line 52
    .line 53
    new-instance v2, Lpl0;

    .line 54
    .line 55
    const/16 v3, 0x13

    .line 56
    .line 57
    invoke-direct {v2, v0, p1, v3}, Lpl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 58
    .line 59
    .line 60
    invoke-interface {v1, v2}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 61
    .line 62
    .line 63
    goto :goto_0

    .line 64
    :cond_0
    return-void

    .line 65
    :goto_1
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 66
    throw p0

    .line 67
    :catchall_0
    move-exception p0

    .line 68
    goto :goto_1

    .line 69
    :pswitch_0
    check-cast p0, Lz2;

    .line 70
    .line 71
    check-cast p1, Lxd;

    .line 72
    .line 73
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 74
    .line 75
    .line 76
    iget-object p1, p0, Lz2;->X:Lv2;

    .line 77
    .line 78
    iget-object v0, p0, Lz2;->W:Lfq;

    .line 79
    .line 80
    invoke-interface {v0}, Lfq;->a()Lzs;

    .line 81
    .line 82
    .line 83
    move-result-object v1

    .line 84
    invoke-interface {v1}, Lzs;->h()Landroidx/lifecycle/b;

    .line 85
    .line 86
    .line 87
    move-result-object v1

    .line 88
    invoke-virtual {v1}, Landroidx/lifecycle/b;->d()Ljava/lang/Object;

    .line 89
    .line 90
    .line 91
    move-result-object v1

    .line 92
    check-cast v1, Lxd;

    .line 93
    .line 94
    const-string v2, "z2"

    .line 95
    .line 96
    invoke-interface {v0}, Lfq;->a()Lzs;

    .line 97
    .line 98
    .line 99
    move-result-object v0

    .line 100
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 101
    .line 102
    .line 103
    invoke-static {v0}, Lyj2;->b(Lzs;)Ljava/lang/String;

    .line 104
    .line 105
    .line 106
    move-result-object v0

    .line 107
    const/4 v3, 0x0

    .line 108
    const/4 v4, 0x0

    .line 109
    if-eqz v1, :cond_1

    .line 110
    .line 111
    iget v5, v1, Lxd;->a:I

    .line 112
    .line 113
    iget-object v6, v1, Lxd;->b:Lyd;

    .line 114
    .line 115
    goto :goto_2

    .line 116
    :cond_1
    move v5, v3

    .line 117
    move-object v6, v4

    .line 118
    :goto_2
    const-string v7, "Camera #"

    .line 119
    .line 120
    const-string v8, " State changed! Type: "

    .line 121
    .line 122
    invoke-static {v7, v0, v8}, Lc70;->p(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 123
    .line 124
    .line 125
    move-result-object v0

    .line 126
    invoke-static {v5}, Lc70;->y(I)Ljava/lang/String;

    .line 127
    .line 128
    .line 129
    move-result-object v5

    .line 130
    invoke-virtual {v0, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 131
    .line 132
    .line 133
    const-string v5, " | Error: "

    .line 134
    .line 135
    invoke-virtual {v0, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 136
    .line 137
    .line 138
    invoke-virtual {v0, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 139
    .line 140
    .line 141
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 142
    .line 143
    .line 144
    move-result-object v0

    .line 145
    invoke-static {v2, v0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 146
    .line 147
    .line 148
    if-eqz v1, :cond_2

    .line 149
    .line 150
    iget v0, v1, Lxd;->a:I

    .line 151
    .line 152
    goto :goto_3

    .line 153
    :cond_2
    move v0, v3

    .line 154
    :goto_3
    const/4 v2, 0x3

    .line 155
    const/4 v5, 0x1

    .line 156
    if-ne v0, v2, :cond_3

    .line 157
    .line 158
    move v3, v5

    .line 159
    :cond_3
    iget-boolean v0, p0, Lz2;->Y:Z

    .line 160
    .line 161
    if-eq v0, v3, :cond_6

    .line 162
    .line 163
    if-nez v0, :cond_4

    .line 164
    .line 165
    if-eqz v3, :cond_5

    .line 166
    .line 167
    invoke-interface {p1}, Lv2;->e()V

    .line 168
    .line 169
    .line 170
    goto :goto_4

    .line 171
    :cond_4
    if-nez v3, :cond_5

    .line 172
    .line 173
    invoke-interface {p1}, Lv2;->o()V

    .line 174
    .line 175
    .line 176
    :cond_5
    :goto_4
    iput-boolean v3, p0, Lz2;->Y:Z

    .line 177
    .line 178
    :cond_6
    if-eqz v1, :cond_7

    .line 179
    .line 180
    iget-object v0, v1, Lxd;->b:Lyd;

    .line 181
    .line 182
    goto :goto_5

    .line 183
    :cond_7
    move-object v0, v4

    .line 184
    :goto_5
    iget-object v1, p0, Lz2;->a0:Lyd;

    .line 185
    .line 186
    invoke-static {v1, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 187
    .line 188
    .line 189
    move-result v1

    .line 190
    if-nez v1, :cond_e

    .line 191
    .line 192
    if-eqz v0, :cond_b

    .line 193
    .line 194
    invoke-virtual {v0}, Lyd;->a()Lbv;

    .line 195
    .line 196
    .line 197
    move-result-object v1

    .line 198
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 199
    .line 200
    .line 201
    move-result v2

    .line 202
    if-eqz v2, :cond_a

    .line 203
    .line 204
    if-ne v2, v5, :cond_9

    .line 205
    .line 206
    new-instance v1, Ljava/lang/Error;

    .line 207
    .line 208
    const-string v2, ")"

    .line 209
    .line 210
    iget-byte v3, v0, Lyd;->a:B

    .line 211
    .line 212
    packed-switch v3, :pswitch_data_1

    .line 213
    .line 214
    .line 215
    invoke-virtual {v0}, Lyd;->a()Lbv;

    .line 216
    .line 217
    .line 218
    move-result-object v5

    .line 219
    sget-object v6, Lbv;->X:Lbv;

    .line 220
    .line 221
    if-ne v5, v6, :cond_8

    .line 222
    .line 223
    const-string v5, "Encountered an unknown critical Camera Error! ("

    .line 224
    .line 225
    :goto_6
    invoke-static {v5, v3, v2}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 226
    .line 227
    .line 228
    move-result-object v2

    .line 229
    goto :goto_7

    .line 230
    :cond_8
    const-string v5, "Encountered an unknown Camera Error! The session will restart. ("

    .line 231
    .line 232
    goto :goto_6

    .line 233
    :pswitch_1
    const-string v2, "Camera has been removed!"

    .line 234
    .line 235
    goto :goto_7

    .line 236
    :pswitch_2
    const-string v2, "Camera cannot be opened while Do-Not-Disturb mode is enabled!"

    .line 237
    .line 238
    goto :goto_7

    .line 239
    :pswitch_3
    const-string v2, "Encountered a fatal Camera error!"

    .line 240
    .line 241
    goto :goto_7

    .line 242
    :pswitch_4
    const-string v2, "Camera is disabled, probably due to a device policy!"

    .line 243
    .line 244
    goto :goto_7

    .line 245
    :pswitch_5
    const-string v2, "Failed to apply the stream configuration for the given outputs!"

    .line 246
    .line 247
    goto :goto_7

    .line 248
    :pswitch_6
    const-string v2, "Encountered an unknown recoverable error. The session will restart."

    .line 249
    .line 250
    goto :goto_7

    .line 251
    :pswitch_7
    const-string v2, "Camera device is already in use!"

    .line 252
    .line 253
    goto :goto_7

    .line 254
    :pswitch_8
    const-string v2, "The maximum number of open cameras has been reached, and more cameras cannot be opened until other instances are closed!"

    .line 255
    .line 256
    :goto_7
    invoke-direct {v1, v2, v4}, Ljava/lang/Error;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 257
    .line 258
    .line 259
    invoke-interface {p1, v1}, Lv2;->h(Ljava/lang/Error;)V

    .line 260
    .line 261
    .line 262
    goto :goto_8

    .line 263
    :cond_9
    invoke-static {v1}, Loy3;->c(Ljava/lang/Object;)V

    .line 264
    .line 265
    .line 266
    throw v4

    .line 267
    :cond_a
    invoke-interface {p1}, Lv2;->j()V

    .line 268
    .line 269
    .line 270
    goto :goto_8

    .line 271
    :cond_b
    iget-object v1, p0, Lz2;->a0:Lyd;

    .line 272
    .line 273
    if-eqz v1, :cond_c

    .line 274
    .line 275
    invoke-virtual {v1}, Lyd;->a()Lbv;

    .line 276
    .line 277
    .line 278
    move-result-object v4

    .line 279
    :cond_c
    sget-object v1, Lbv;->W:Lbv;

    .line 280
    .line 281
    if-ne v4, v1, :cond_d

    .line 282
    .line 283
    invoke-interface {p1}, Lv2;->d()V

    .line 284
    .line 285
    .line 286
    :cond_d
    :goto_8
    iput-object v0, p0, Lz2;->a0:Lyd;

    .line 287
    .line 288
    :cond_e
    return-void

    .line 289
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch

    .line 290
    .line 291
    .line 292
    .line 293
    .line 294
    .line 295
    :pswitch_data_1
    .packed-switch 0x1
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
    .end packed-switch
.end method
