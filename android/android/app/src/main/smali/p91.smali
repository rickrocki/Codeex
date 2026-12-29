.class public final synthetic Lp91;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ls91;


# direct methods
.method public synthetic constructor <init>(Ls91;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lp91;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lp91;->X:Ls91;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 8

    .line 1
    iget-byte v0, p0, Lp91;->W:B

    .line 2
    .line 3
    const/4 v1, 0x3

    .line 4
    const-wide/16 v2, 0x0

    .line 5
    .line 6
    const/4 v4, 0x1

    .line 7
    const/4 v5, 0x0

    .line 8
    const/4 v6, 0x0

    .line 9
    iget-object p0, p0, Lp91;->X:Ls91;

    .line 10
    .line 11
    packed-switch v0, :pswitch_data_0

    .line 12
    .line 13
    .line 14
    iget-object v0, p0, Ls91;->Z:Lgc2;

    .line 15
    .line 16
    if-eqz v0, :cond_0

    .line 17
    .line 18
    invoke-virtual {v0}, Lgc2;->close()V

    .line 19
    .line 20
    .line 21
    iput-boolean v5, p0, Ls91;->b0:Z

    .line 22
    .line 23
    iput-object v6, p0, Ls91;->Z:Lgc2;

    .line 24
    .line 25
    iput-wide v2, p0, Ls91;->c0:D

    .line 26
    .line 27
    iput-wide v2, p0, Ls91;->d0:D

    .line 28
    .line 29
    sget-object v6, Ln13;->a:Ln13;

    .line 30
    .line 31
    goto :goto_0

    .line 32
    :cond_0
    const-string p0, "Not currently recording!"

    .line 33
    .line 34
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 35
    .line 36
    .line 37
    :goto_0
    return-object v6

    .line 38
    :pswitch_0
    iget-object v0, p0, Ls91;->Z:Lgc2;

    .line 39
    .line 40
    if-eqz v0, :cond_1

    .line 41
    .line 42
    iput-boolean v4, p0, Ls91;->a0:Z

    .line 43
    .line 44
    invoke-virtual {v0}, Lgc2;->close()V

    .line 45
    .line 46
    .line 47
    iput-boolean v5, p0, Ls91;->b0:Z

    .line 48
    .line 49
    iput-object v6, p0, Ls91;->Z:Lgc2;

    .line 50
    .line 51
    iput-wide v2, p0, Ls91;->c0:D

    .line 52
    .line 53
    iput-wide v2, p0, Ls91;->d0:D

    .line 54
    .line 55
    sget-object v6, Ln13;->a:Ln13;

    .line 56
    .line 57
    goto :goto_1

    .line 58
    :cond_1
    const-string p0, "Not currently recording!"

    .line 59
    .line 60
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 61
    .line 62
    .line 63
    :goto_1
    return-object v6

    .line 64
    :pswitch_1
    iget-object v0, p0, Ls91;->Z:Lgc2;

    .line 65
    .line 66
    if-eqz v0, :cond_7

    .line 67
    .line 68
    iget-object v2, v0, Lgc2;->W:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 69
    .line 70
    invoke-virtual {v2}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 71
    .line 72
    .line 73
    move-result v2

    .line 74
    if-nez v2, :cond_6

    .line 75
    .line 76
    iget-object v2, v0, Lgc2;->X:Ldc2;

    .line 77
    .line 78
    const-string v3, "Called pause() from invalid state: "

    .line 79
    .line 80
    const-string v5, "pause() called on a recording that is no longer active: "

    .line 81
    .line 82
    iget-object v7, v2, Ldc2;->j:Ljava/lang/Object;

    .line 83
    .line 84
    monitor-enter v7

    .line 85
    :try_start_0
    iget-object v6, v2, Ldc2;->s:Lhf;

    .line 86
    .line 87
    invoke-static {v0, v6}, Ldc2;->u(Lgc2;Lhf;)Z

    .line 88
    .line 89
    .line 90
    move-result v6

    .line 91
    if-nez v6, :cond_2

    .line 92
    .line 93
    iget-object v6, v2, Ldc2;->r:Lhf;

    .line 94
    .line 95
    invoke-static {v0, v6}, Ldc2;->u(Lgc2;Lhf;)Z

    .line 96
    .line 97
    .line 98
    move-result v6

    .line 99
    if-nez v6, :cond_2

    .line 100
    .line 101
    const-string v1, "Recorder"

    .line 102
    .line 103
    new-instance v2, Ljava/lang/StringBuilder;

    .line 104
    .line 105
    invoke-direct {v2, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 106
    .line 107
    .line 108
    iget-object v0, v0, Lgc2;->Z:Lir0;

    .line 109
    .line 110
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 111
    .line 112
    .line 113
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 114
    .line 115
    .line 116
    move-result-object v0

    .line 117
    invoke-static {v1, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 118
    .line 119
    .line 120
    monitor-exit v7

    .line 121
    goto :goto_3

    .line 122
    :cond_2
    iget-object v0, v2, Ldc2;->o:Lcc2;

    .line 123
    .line 124
    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    .line 125
    .line 126
    .line 127
    move-result v0

    .line 128
    if-eqz v0, :cond_5

    .line 129
    .line 130
    if-eq v0, v4, :cond_3

    .line 131
    .line 132
    if-eq v0, v1, :cond_5

    .line 133
    .line 134
    const/4 v1, 0x4

    .line 135
    if-ne v0, v1, :cond_4

    .line 136
    .line 137
    sget-object v0, Lcc2;->b0:Lcc2;

    .line 138
    .line 139
    invoke-virtual {v2, v0}, Ldc2;->I(Lcc2;)V

    .line 140
    .line 141
    .line 142
    iget-object v0, v2, Ldc2;->r:Lhf;

    .line 143
    .line 144
    iget-object v1, v2, Ldc2;->d:Lzj2;

    .line 145
    .line 146
    new-instance v3, Lvb2;

    .line 147
    .line 148
    invoke-direct {v3, v2, v0, v4}, Lvb2;-><init>(Ldc2;Lhf;B)V

    .line 149
    .line 150
    .line 151
    invoke-virtual {v1, v3}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 152
    .line 153
    .line 154
    goto :goto_2

    .line 155
    :cond_3
    sget-object v0, Lcc2;->Y:Lcc2;

    .line 156
    .line 157
    invoke-virtual {v2, v0}, Ldc2;->I(Lcc2;)V

    .line 158
    .line 159
    .line 160
    :cond_4
    :goto_2
    monitor-exit v7
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 161
    :goto_3
    iput-boolean v4, p0, Ls91;->b0:Z

    .line 162
    .line 163
    sget-object v6, Ln13;->a:Ln13;

    .line 164
    .line 165
    goto :goto_5

    .line 166
    :cond_5
    :try_start_1
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 167
    .line 168
    new-instance v0, Ljava/lang/StringBuilder;

    .line 169
    .line 170
    invoke-direct {v0, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 171
    .line 172
    .line 173
    iget-object v1, v2, Ldc2;->o:Lcc2;

    .line 174
    .line 175
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 176
    .line 177
    .line 178
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 179
    .line 180
    .line 181
    move-result-object v0

    .line 182
    invoke-direct {p0, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 183
    .line 184
    .line 185
    throw p0

    .line 186
    :goto_4
    monitor-exit v7
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 187
    throw p0

    .line 188
    :catchall_0
    move-exception p0

    .line 189
    goto :goto_4

    .line 190
    :cond_6
    const-string p0, "The recording has been stopped."

    .line 191
    .line 192
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 193
    .line 194
    .line 195
    goto :goto_5

    .line 196
    :cond_7
    const-string p0, "Not currently recording!"

    .line 197
    .line 198
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 199
    .line 200
    .line 201
    :goto_5
    return-object v6

    .line 202
    :pswitch_2
    iget-object v0, p0, Ls91;->Z:Lgc2;

    .line 203
    .line 204
    if-eqz v0, :cond_d

    .line 205
    .line 206
    iget-object v2, v0, Lgc2;->W:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 207
    .line 208
    invoke-virtual {v2}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 209
    .line 210
    .line 211
    move-result v2

    .line 212
    if-nez v2, :cond_c

    .line 213
    .line 214
    iget-object v2, v0, Lgc2;->X:Ldc2;

    .line 215
    .line 216
    const-string v3, "Called resume() from invalid state: "

    .line 217
    .line 218
    const-string v4, "resume() called on a recording that is no longer active: "

    .line 219
    .line 220
    iget-object v7, v2, Ldc2;->j:Ljava/lang/Object;

    .line 221
    .line 222
    monitor-enter v7

    .line 223
    :try_start_2
    iget-object v6, v2, Ldc2;->s:Lhf;

    .line 224
    .line 225
    invoke-static {v0, v6}, Ldc2;->u(Lgc2;Lhf;)Z

    .line 226
    .line 227
    .line 228
    move-result v6

    .line 229
    if-nez v6, :cond_8

    .line 230
    .line 231
    iget-object v6, v2, Ldc2;->r:Lhf;

    .line 232
    .line 233
    invoke-static {v0, v6}, Ldc2;->u(Lgc2;Lhf;)Z

    .line 234
    .line 235
    .line 236
    move-result v6

    .line 237
    if-nez v6, :cond_8

    .line 238
    .line 239
    const-string v1, "Recorder"

    .line 240
    .line 241
    new-instance v2, Ljava/lang/StringBuilder;

    .line 242
    .line 243
    invoke-direct {v2, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 244
    .line 245
    .line 246
    iget-object v0, v0, Lgc2;->Z:Lir0;

    .line 247
    .line 248
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 249
    .line 250
    .line 251
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 252
    .line 253
    .line 254
    move-result-object v0

    .line 255
    invoke-static {v1, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 256
    .line 257
    .line 258
    monitor-exit v7

    .line 259
    goto :goto_7

    .line 260
    :cond_8
    iget-object v0, v2, Ldc2;->o:Lcc2;

    .line 261
    .line 262
    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    .line 263
    .line 264
    .line 265
    move-result v0

    .line 266
    if-eqz v0, :cond_b

    .line 267
    .line 268
    const/4 v4, 0x5

    .line 269
    if-eq v0, v4, :cond_a

    .line 270
    .line 271
    const/4 v4, 0x2

    .line 272
    if-eq v0, v4, :cond_9

    .line 273
    .line 274
    if-eq v0, v1, :cond_b

    .line 275
    .line 276
    goto :goto_6

    .line 277
    :cond_9
    sget-object v0, Lcc2;->X:Lcc2;

    .line 278
    .line 279
    invoke-virtual {v2, v0}, Ldc2;->I(Lcc2;)V

    .line 280
    .line 281
    .line 282
    goto :goto_6

    .line 283
    :cond_a
    sget-object v0, Lcc2;->a0:Lcc2;

    .line 284
    .line 285
    invoke-virtual {v2, v0}, Ldc2;->I(Lcc2;)V

    .line 286
    .line 287
    .line 288
    iget-object v0, v2, Ldc2;->r:Lhf;

    .line 289
    .line 290
    iget-object v1, v2, Ldc2;->d:Lzj2;

    .line 291
    .line 292
    new-instance v3, Lvb2;

    .line 293
    .line 294
    invoke-direct {v3, v2, v0, v5}, Lvb2;-><init>(Ldc2;Lhf;B)V

    .line 295
    .line 296
    .line 297
    invoke-virtual {v1, v3}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 298
    .line 299
    .line 300
    :goto_6
    monitor-exit v7
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 301
    :goto_7
    iput-boolean v5, p0, Ls91;->b0:Z

    .line 302
    .line 303
    sget-object v6, Ln13;->a:Ln13;

    .line 304
    .line 305
    goto :goto_9

    .line 306
    :cond_b
    :try_start_3
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 307
    .line 308
    new-instance v0, Ljava/lang/StringBuilder;

    .line 309
    .line 310
    invoke-direct {v0, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 311
    .line 312
    .line 313
    iget-object v1, v2, Ldc2;->o:Lcc2;

    .line 314
    .line 315
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 316
    .line 317
    .line 318
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 319
    .line 320
    .line 321
    move-result-object v0

    .line 322
    invoke-direct {p0, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 323
    .line 324
    .line 325
    throw p0

    .line 326
    :goto_8
    monitor-exit v7
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 327
    throw p0

    .line 328
    :catchall_1
    move-exception p0

    .line 329
    goto :goto_8

    .line 330
    :cond_c
    const-string p0, "The recording has been stopped."

    .line 331
    .line 332
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 333
    .line 334
    .line 335
    goto :goto_9

    .line 336
    :cond_d
    const-string p0, "Not currently recording!"

    .line 337
    .line 338
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 339
    .line 340
    .line 341
    :goto_9
    return-object v6

    .line 342
    nop

    .line 343
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
