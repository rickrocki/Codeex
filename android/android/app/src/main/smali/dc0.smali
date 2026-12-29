.class public final synthetic Ldc0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public X:Ljava/lang/Object;

.field public Y:Ljava/lang/Object;

.field public Z:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>()V
    .locals 1

    .line 15
    const/4 v0, 0x2

    iput-byte v0, p0, Ldc0;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public constructor <init>(Lb51;La51;Ltl0;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-byte v0, p0, Ldc0;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Ldc0;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    iput-object p2, p0, Ldc0;->X:Ljava/lang/Object;

    .line 10
    .line 11
    iput-object p3, p0, Ldc0;->Y:Ljava/lang/Object;

    .line 12
    .line 13
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 14
    iput-byte p4, p0, Ldc0;->W:B

    iput-object p1, p0, Ldc0;->X:Ljava/lang/Object;

    iput-object p2, p0, Ldc0;->Y:Ljava/lang/Object;

    iput-object p3, p0, Ldc0;->Z:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public final run()V
    .locals 6

    .line 1
    iget-byte v0, p0, Ldc0;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    packed-switch v0, :pswitch_data_0

    .line 5
    .line 6
    .line 7
    iget-object v0, p0, Ldc0;->X:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast v0, Lnu0;

    .line 10
    .line 11
    iget-object v2, v0, Lnu0;->X:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast v2, Lmv2;

    .line 14
    .line 15
    :try_start_0
    iget-object v3, p0, Ldc0;->Y:Ljava/lang/Object;

    .line 16
    .line 17
    check-cast v3, Lr60;

    .line 18
    .line 19
    iget-object p0, p0, Ldc0;->Z:Ljava/lang/Object;

    .line 20
    .line 21
    check-cast p0, Lmv2;

    .line 22
    .line 23
    invoke-interface {v3, p0}, Lr60;->a(Lmv2;)V

    .line 24
    .line 25
    .line 26
    invoke-virtual {v2, v1}, Lmv2;->g(Ljava/lang/Object;)Z

    .line 27
    .line 28
    .line 29
    move-result p0

    .line 30
    if-nez p0, :cond_0

    .line 31
    .line 32
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 33
    .line 34
    const-string v1, "Cannot set the result of a completed task."

    .line 35
    .line 36
    invoke-direct {p0, v1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    throw p0
    :try_end_0
    .catch Ljava/util/concurrent/CancellationException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 40
    :catch_0
    move-exception p0

    .line 41
    invoke-virtual {v0, p0}, Lnu0;->l(Ljava/lang/Exception;)V

    .line 42
    .line 43
    .line 44
    goto :goto_0

    .line 45
    :catch_1
    invoke-virtual {v2}, Lmv2;->f()Z

    .line 46
    .line 47
    .line 48
    move-result p0

    .line 49
    if-nez p0, :cond_0

    .line 50
    .line 51
    const-string p0, "Cannot cancel a completed task."

    .line 52
    .line 53
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    :cond_0
    :goto_0
    return-void

    .line 57
    :pswitch_0
    iget-object v0, p0, Ldc0;->X:Ljava/lang/Object;

    .line 58
    .line 59
    check-cast v0, Lzw;

    .line 60
    .line 61
    :try_start_1
    iget-object v2, v0, Lzw;->a0:Lg70;

    .line 62
    .line 63
    sget-object v3, Lhw1;->Z:Lhw1;

    .line 64
    .line 65
    invoke-interface {v2, v3}, Lg70;->x(Lf70;)Lg70;

    .line 66
    .line 67
    .line 68
    move-result-object v2

    .line 69
    new-instance v3, Lld0;

    .line 70
    .line 71
    iget-object v4, p0, Ldc0;->Y:Ljava/lang/Object;

    .line 72
    .line 73
    check-cast v4, Lwf2;

    .line 74
    .line 75
    iget-object p0, p0, Ldc0;->Z:Ljava/lang/Object;

    .line 76
    .line 77
    check-cast p0, Lo80;

    .line 78
    .line 79
    invoke-direct {v3, v4, v0, p0, v1}, Lld0;-><init>(Lwf2;Lzw;Lo80;Lq60;)V

    .line 80
    .line 81
    .line 82
    invoke-static {v2, v3}, Lvv3;->b(Lg70;Lkotlin/jvm/functions/Function2;)Ljava/lang/Object;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 83
    .line 84
    .line 85
    goto :goto_1

    .line 86
    :catchall_0
    move-exception p0

    .line 87
    invoke-virtual {v0, p0}, Lzw;->n(Ljava/lang/Throwable;)Z

    .line 88
    .line 89
    .line 90
    :goto_1
    return-void

    .line 91
    :pswitch_1
    :try_start_2
    iget-object v0, p0, Ldc0;->X:Ljava/lang/Object;

    .line 92
    .line 93
    check-cast v0, Lvu0;

    .line 94
    .line 95
    invoke-virtual {v0}, Lvu0;->call()Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    move-result-object v1
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_2

    .line 99
    :catch_2
    iget-object v0, p0, Ldc0;->Y:Ljava/lang/Object;

    .line 100
    .line 101
    check-cast v0, Lpj0;

    .line 102
    .line 103
    iget-object p0, p0, Ldc0;->Z:Ljava/lang/Object;

    .line 104
    .line 105
    check-cast p0, Landroid/os/Handler;

    .line 106
    .line 107
    new-instance v2, Lyz0;

    .line 108
    .line 109
    const/16 v3, 0xf

    .line 110
    .line 111
    invoke-direct {v2, v0, v1, v3}, Lyz0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 112
    .line 113
    .line 114
    invoke-virtual {p0, v2}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 115
    .line 116
    .line 117
    return-void

    .line 118
    :pswitch_2
    iget-object v0, p0, Ldc0;->Z:Ljava/lang/Object;

    .line 119
    .line 120
    check-cast v0, Lb51;

    .line 121
    .line 122
    iget-object v2, p0, Ldc0;->X:Ljava/lang/Object;

    .line 123
    .line 124
    check-cast v2, La51;

    .line 125
    .line 126
    iget-object p0, p0, Ldc0;->Y:Ljava/lang/Object;

    .line 127
    .line 128
    check-cast p0, Ltl0;

    .line 129
    .line 130
    :try_start_3
    invoke-virtual {v2}, Lbr0;->b()Landroid/net/Uri;

    .line 131
    .line 132
    .line 133
    move-result-object v3

    .line 134
    const/4 v4, 0x5

    .line 135
    invoke-virtual {v0, v3, v4}, Lb51;->a(Landroid/net/Uri;I)Ljava/net/HttpURLConnection;

    .line 136
    .line 137
    .line 138
    move-result-object v3
    :try_end_3
    .catch Ljava/io/IOException; {:try_start_3 .. :try_end_3} :catch_5
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 139
    :try_start_4
    iget-object v0, v0, Lb51;->c:Lcom/facebook/common/time/RealtimeSinceBootClock;

    .line 140
    .line 141
    invoke-interface {v0}, Lit1;->now()J

    .line 142
    .line 143
    .line 144
    move-result-wide v4

    .line 145
    iput-wide v4, v2, La51;->i:J

    .line 146
    .line 147
    if-eqz v3, :cond_1

    .line 148
    .line 149
    invoke-virtual {v3}, Ljava/net/URLConnection;->getInputStream()Ljava/io/InputStream;

    .line 150
    .line 151
    .line 152
    move-result-object v1

    .line 153
    const/4 v0, -0x1

    .line 154
    invoke-virtual {p0, v1, v0}, Ltl0;->N(Ljava/io/InputStream;I)V
    :try_end_4
    .catch Ljava/io/IOException; {:try_start_4 .. :try_end_4} :catch_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 155
    .line 156
    .line 157
    :cond_1
    if-eqz v1, :cond_2

    .line 158
    .line 159
    :try_start_5
    invoke-virtual {v1}, Ljava/io/InputStream;->close()V
    :try_end_5
    .catch Ljava/io/IOException; {:try_start_5 .. :try_end_5} :catch_3

    .line 160
    .line 161
    .line 162
    :catch_3
    :cond_2
    if-eqz v3, :cond_4

    .line 163
    .line 164
    goto :goto_3

    .line 165
    :catch_4
    move-exception v0

    .line 166
    goto :goto_2

    .line 167
    :catchall_1
    move-exception p0

    .line 168
    move-object v3, v1

    .line 169
    goto :goto_4

    .line 170
    :catch_5
    move-exception v0

    .line 171
    move-object v3, v1

    .line 172
    :goto_2
    :try_start_6
    invoke-virtual {p0, v0}, Ltl0;->M(Ljava/lang/Exception;)V
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_2

    .line 173
    .line 174
    .line 175
    if-eqz v1, :cond_3

    .line 176
    .line 177
    :try_start_7
    invoke-virtual {v1}, Ljava/io/InputStream;->close()V
    :try_end_7
    .catch Ljava/io/IOException; {:try_start_7 .. :try_end_7} :catch_6

    .line 178
    .line 179
    .line 180
    :catch_6
    :cond_3
    if-eqz v3, :cond_4

    .line 181
    .line 182
    :goto_3
    invoke-virtual {v3}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 183
    .line 184
    .line 185
    :cond_4
    return-void

    .line 186
    :catchall_2
    move-exception p0

    .line 187
    :goto_4
    if-eqz v1, :cond_5

    .line 188
    .line 189
    :try_start_8
    invoke-virtual {v1}, Ljava/io/InputStream;->close()V
    :try_end_8
    .catch Ljava/io/IOException; {:try_start_8 .. :try_end_8} :catch_7

    .line 190
    .line 191
    .line 192
    :catch_7
    :cond_5
    if-eqz v3, :cond_6

    .line 193
    .line 194
    invoke-virtual {v3}, Ljava/net/HttpURLConnection;->disconnect()V

    .line 195
    .line 196
    .line 197
    :cond_6
    throw p0

    .line 198
    :pswitch_3
    iget-object v0, p0, Ldc0;->X:Ljava/lang/Object;

    .line 199
    .line 200
    check-cast v0, Lfc0;

    .line 201
    .line 202
    iget-object v1, p0, Ldc0;->Y:Ljava/lang/Object;

    .line 203
    .line 204
    check-cast v1, Lzf;

    .line 205
    .line 206
    iget-object v2, v1, Lzf;->a:Ljava/lang/String;

    .line 207
    .line 208
    iget-object p0, p0, Ldc0;->Z:Ljava/lang/Object;

    .line 209
    .line 210
    check-cast p0, Lle;

    .line 211
    .line 212
    sget-object v3, Lfc0;->f:Ljava/util/logging/Logger;

    .line 213
    .line 214
    const-string v4, "Transport backend \'"

    .line 215
    .line 216
    :try_start_9
    iget-object v5, v0, Lfc0;->c:Lfs1;

    .line 217
    .line 218
    invoke-virtual {v5, v2}, Lfs1;->a(Ljava/lang/String;)Lnz2;

    .line 219
    .line 220
    .line 221
    move-result-object v5

    .line 222
    if-nez v5, :cond_7

    .line 223
    .line 224
    new-instance p0, Ljava/lang/StringBuilder;

    .line 225
    .line 226
    invoke-direct {p0, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 227
    .line 228
    .line 229
    invoke-virtual {p0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 230
    .line 231
    .line 232
    const-string v0, "\' is not registered"

    .line 233
    .line 234
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 235
    .line 236
    .line 237
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 238
    .line 239
    .line 240
    move-result-object p0

    .line 241
    invoke-virtual {v3, p0}, Ljava/util/logging/Logger;->warning(Ljava/lang/String;)V

    .line 242
    .line 243
    .line 244
    new-instance v0, Ljava/lang/IllegalArgumentException;

    .line 245
    .line 246
    invoke-direct {v0, p0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 247
    .line 248
    .line 249
    goto :goto_5

    .line 250
    :cond_7
    check-cast v5, Lpz;

    .line 251
    .line 252
    invoke-virtual {v5, p0}, Lpz;->a(Lle;)Lle;

    .line 253
    .line 254
    .line 255
    move-result-object p0

    .line 256
    iget-object v2, v0, Lfc0;->e:Lah2;

    .line 257
    .line 258
    new-instance v4, Lag3;

    .line 259
    .line 260
    const/16 v5, 0x9

    .line 261
    .line 262
    invoke-direct {v4, v0, v1, p0, v5}, Lag3;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 263
    .line 264
    .line 265
    invoke-virtual {v2, v4}, Lah2;->j(Lwt2;)Ljava/lang/Object;
    :try_end_9
    .catch Ljava/lang/Exception; {:try_start_9 .. :try_end_9} :catch_8

    .line 266
    .line 267
    .line 268
    goto :goto_5

    .line 269
    :catch_8
    move-exception p0

    .line 270
    new-instance v0, Ljava/lang/StringBuilder;

    .line 271
    .line 272
    const-string v1, "Error scheduling event "

    .line 273
    .line 274
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 275
    .line 276
    .line 277
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 278
    .line 279
    .line 280
    move-result-object p0

    .line 281
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 282
    .line 283
    .line 284
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 285
    .line 286
    .line 287
    move-result-object p0

    .line 288
    invoke-virtual {v3, p0}, Ljava/util/logging/Logger;->warning(Ljava/lang/String;)V

    .line 289
    .line 290
    .line 291
    :goto_5
    return-void

    .line 292
    nop

    .line 293
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
