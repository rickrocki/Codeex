.class public final synthetic Lgs;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Ljava/lang/Object;

.field public final synthetic Z:Ljava/lang/Object;

.field public final synthetic a0:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Lhs;Landroid/content/Context;Lzd;Lti0;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-byte v0, p0, Lgs;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lgs;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    iput-object p2, p0, Lgs;->X:Ljava/lang/Object;

    .line 10
    .line 11
    iput-object p3, p0, Lgs;->Y:Ljava/lang/Object;

    .line 12
    .line 13
    iput-object p4, p0, Lgs;->a0:Ljava/lang/Object;

    .line 14
    .line 15
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 16
    iput-byte p5, p0, Lgs;->W:B

    iput-object p1, p0, Lgs;->X:Ljava/lang/Object;

    iput-object p2, p0, Lgs;->Y:Ljava/lang/Object;

    iput-object p3, p0, Lgs;->Z:Ljava/lang/Object;

    iput-object p4, p0, Lgs;->a0:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 15

    .line 1
    iget-byte v0, p0, Lgs;->W:B

    .line 2
    .line 3
    const-string v1, "%.3f ms"

    .line 4
    .line 5
    sget-object v2, Lwi0;->X:Lwi0;

    .line 6
    .line 7
    const/4 v3, 0x1

    .line 8
    const/4 v4, 0x0

    .line 9
    const-string v5, "CXCP"

    .line 10
    .line 11
    iget-object v6, p0, Lgs;->a0:Ljava/lang/Object;

    .line 12
    .line 13
    iget-object v7, p0, Lgs;->Z:Ljava/lang/Object;

    .line 14
    .line 15
    iget-object v8, p0, Lgs;->Y:Ljava/lang/Object;

    .line 16
    .line 17
    iget-object p0, p0, Lgs;->X:Ljava/lang/Object;

    .line 18
    .line 19
    packed-switch v0, :pswitch_data_0

    .line 20
    .line 21
    .line 22
    check-cast p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;

    .line 23
    .line 24
    check-cast v8, [B

    .line 25
    .line 26
    check-cast v7, Lnc2;

    .line 27
    .line 28
    check-cast v6, Lpc2;

    .line 29
    .line 30
    invoke-static {p0, v8, v7, v6}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->b(Lcom/swmansion/worklets/networking/WorkletsWebSocket;[BLnc2;Lpc2;)Ln13;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    return-object p0

    .line 35
    :pswitch_0
    check-cast p0, [I

    .line 36
    .line 37
    check-cast v8, Lkotlin/jvm/functions/Function1;

    .line 38
    .line 39
    check-cast v7, Ljava/util/ArrayList;

    .line 40
    .line 41
    check-cast v6, Lsy0;

    .line 42
    .line 43
    invoke-static {p0, v8, v7, v6}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategyKt;->a([ILkotlin/jvm/functions/Function1;Ljava/util/ArrayList;Lsy0;)Ln13;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    return-object p0

    .line 48
    :pswitch_1
    check-cast p0, Ljava/util/List;

    .line 49
    .line 50
    check-cast v8, Lcom/facebook/react/fabric/mounting/MountItemDispatcher;

    .line 51
    .line 52
    check-cast v7, Ljava/util/List;

    .line 53
    .line 54
    check-cast v6, Lj;

    .line 55
    .line 56
    invoke-static {p0, v8, v7, v6}, Lcom/facebook/react/fabric/mounting/MountItemDispatcher;->d(Ljava/util/List;Lcom/facebook/react/fabric/mounting/MountItemDispatcher;Ljava/util/List;Lj;)Ln13;

    .line 57
    .line 58
    .line 59
    move-result-object p0

    .line 60
    return-object p0

    .line 61
    :pswitch_2
    check-cast v7, Lhs;

    .line 62
    .line 63
    check-cast p0, Landroid/content/Context;

    .line 64
    .line 65
    check-cast v8, Lzd;

    .line 66
    .line 67
    check-cast v6, Lti0;

    .line 68
    .line 69
    const-string v0, "Created CameraPipe in "

    .line 70
    .line 71
    const-string v9, "Create CameraPipe"

    .line 72
    .line 73
    :try_start_0
    invoke-static {v9}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 74
    .line 75
    .line 76
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 77
    .line 78
    .line 79
    move-result-wide v9

    .line 80
    new-instance v11, Lut;

    .line 81
    .line 82
    invoke-static {p0}, Lp60;->a(Landroid/content/Context;)Landroid/content/Context;

    .line 83
    .line 84
    .line 85
    move-result-object p0

    .line 86
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 87
    .line 88
    .line 89
    new-instance v12, Lwt;

    .line 90
    .line 91
    iget-object v8, v8, Lzd;->a:Ljava/util/concurrent/Executor;

    .line 92
    .line 93
    new-instance v13, Lzj2;

    .line 94
    .line 95
    invoke-direct {v13, v8}, Lzj2;-><init>(Ljava/util/concurrent/Executor;)V

    .line 96
    .line 97
    .line 98
    const/16 v8, 0x77

    .line 99
    .line 100
    invoke-direct {v12, v13, v8}, Lwt;-><init>(Lzj2;I)V

    .line 101
    .line 102
    .line 103
    new-instance v8, Ltt;

    .line 104
    .line 105
    iget-object v7, v7, Lhs;->a:Lmj3;

    .line 106
    .line 107
    iget-object v13, v7, Lmj3;->X:Ljava/lang/Object;

    .line 108
    .line 109
    check-cast v13, Lmt;

    .line 110
    .line 111
    iget-object v7, v7, Lmj3;->Y:Ljava/lang/Object;

    .line 112
    .line 113
    check-cast v7, Lmj3;

    .line 114
    .line 115
    const/16 v14, 0x8

    .line 116
    .line 117
    invoke-direct {v8, v13, v7, v6, v14}, Ltt;-><init>(Landroid/hardware/camera2/CameraDevice$StateCallback;Lmj3;Lti0;I)V

    .line 118
    .line 119
    .line 120
    new-instance v6, Lvt;

    .line 121
    .line 122
    invoke-direct {v6}, Ljava/lang/Object;-><init>()V

    .line 123
    .line 124
    .line 125
    invoke-direct {v11, p0, v12, v8, v6}, Lut;-><init>(Landroid/content/Context;Lwt;Ltt;Lvt;)V

    .line 126
    .line 127
    .line 128
    invoke-static {v11}, Lau;->a(Lut;)Lyt;

    .line 129
    .line 130
    .line 131
    move-result-object p0

    .line 132
    invoke-static {v5}, Lzi3;->f(Ljava/lang/String;)Z

    .line 133
    .line 134
    .line 135
    move-result v6

    .line 136
    if-eqz v6, :cond_0

    .line 137
    .line 138
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 139
    .line 140
    .line 141
    move-result-wide v6

    .line 142
    sget-object v8, Lti0;->X:La24;

    .line 143
    .line 144
    sub-long/2addr v6, v9

    .line 145
    invoke-static {v6, v7, v2}, Lrz3;->g(JLwi0;)J

    .line 146
    .line 147
    .line 148
    move-result-wide v6

    .line 149
    invoke-static {v6, v7}, Lti0;->g(J)D

    .line 150
    .line 151
    .line 152
    move-result-wide v6

    .line 153
    invoke-static {v6, v7}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 154
    .line 155
    .line 156
    move-result-object v2

    .line 157
    filled-new-array {v2}, [Ljava/lang/Object;

    .line 158
    .line 159
    .line 160
    move-result-object v2

    .line 161
    invoke-static {v2, v3}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 162
    .line 163
    .line 164
    move-result-object v2

    .line 165
    invoke-static {v4, v1, v2}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 166
    .line 167
    .line 168
    move-result-object v1

    .line 169
    invoke-virtual {v0, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 170
    .line 171
    .line 172
    move-result-object v0

    .line 173
    invoke-static {v5, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 174
    .line 175
    .line 176
    :cond_0
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 177
    .line 178
    .line 179
    return-object p0

    .line 180
    :catchall_0
    move-exception p0

    .line 181
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 182
    .line 183
    .line 184
    throw p0

    .line 185
    :pswitch_3
    check-cast p0, Landroid/content/Context;

    .line 186
    .line 187
    check-cast v8, Lzd;

    .line 188
    .line 189
    check-cast v7, Lag;

    .line 190
    .line 191
    check-cast v6, Lmj3;

    .line 192
    .line 193
    const-string v0, "CameraFactoryAdapter#appComponent"

    .line 194
    .line 195
    invoke-static {v0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 196
    .line 197
    .line 198
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 199
    .line 200
    .line 201
    move-result-wide v9

    .line 202
    new-instance v0, Ll8;

    .line 203
    .line 204
    iget-object v11, v7, Lag;->a:Ljava/lang/Object;

    .line 205
    .line 206
    check-cast v11, Lxt2;

    .line 207
    .line 208
    invoke-virtual {v11}, Lxt2;->getValue()Ljava/lang/Object;

    .line 209
    .line 210
    .line 211
    move-result-object v11

    .line 212
    check-cast v11, Lyt;

    .line 213
    .line 214
    iget-object v12, v7, Lag;->e:Ljava/lang/Object;

    .line 215
    .line 216
    check-cast v12, Lvr;

    .line 217
    .line 218
    iget-object v7, v7, Lag;->d:Ljava/lang/Object;

    .line 219
    .line 220
    check-cast v7, Luw;

    .line 221
    .line 222
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 223
    .line 224
    .line 225
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 226
    .line 227
    .line 228
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 229
    .line 230
    .line 231
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 232
    .line 233
    .line 234
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 235
    .line 236
    .line 237
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 238
    .line 239
    .line 240
    iput-object p0, v0, Ll8;->W:Ljava/lang/Object;

    .line 241
    .line 242
    iput-object v8, v0, Ll8;->X:Ljava/lang/Object;

    .line 243
    .line 244
    iput-object v11, v0, Ll8;->Y:Ljava/lang/Object;

    .line 245
    .line 246
    iput-object v6, v0, Ll8;->Z:Ljava/lang/Object;

    .line 247
    .line 248
    iput-object v12, v0, Ll8;->a0:Ljava/lang/Object;

    .line 249
    .line 250
    iput-object v7, v0, Ll8;->b0:Ljava/lang/Object;

    .line 251
    .line 252
    new-instance p0, La90;

    .line 253
    .line 254
    invoke-direct {p0, v0}, La90;-><init>(Ll8;)V

    .line 255
    .line 256
    .line 257
    invoke-static {v5}, Lzi3;->f(Ljava/lang/String;)Z

    .line 258
    .line 259
    .line 260
    move-result v0

    .line 261
    if-eqz v0, :cond_1

    .line 262
    .line 263
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtimeNanos()J

    .line 264
    .line 265
    .line 266
    move-result-wide v6

    .line 267
    sget-object v0, Lti0;->X:La24;

    .line 268
    .line 269
    sub-long/2addr v6, v9

    .line 270
    invoke-static {v6, v7, v2}, Lrz3;->g(JLwi0;)J

    .line 271
    .line 272
    .line 273
    move-result-wide v6

    .line 274
    invoke-static {v6, v7}, Lti0;->g(J)D

    .line 275
    .line 276
    .line 277
    move-result-wide v6

    .line 278
    invoke-static {v6, v7}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 279
    .line 280
    .line 281
    move-result-object v0

    .line 282
    filled-new-array {v0}, [Ljava/lang/Object;

    .line 283
    .line 284
    .line 285
    move-result-object v0

    .line 286
    invoke-static {v0, v3}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 287
    .line 288
    .line 289
    move-result-object v0

    .line 290
    invoke-static {v4, v1, v0}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 291
    .line 292
    .line 293
    move-result-object v0

    .line 294
    const-string v1, "Created CameraFactoryAdapter in "

    .line 295
    .line 296
    invoke-virtual {v1, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 297
    .line 298
    .line 299
    move-result-object v0

    .line 300
    invoke-static {v5, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 301
    .line 302
    .line 303
    :cond_1
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 304
    .line 305
    .line 306
    return-object p0

    .line 307
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
