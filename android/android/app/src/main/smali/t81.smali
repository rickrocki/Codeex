.class public final Lt81;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public W:Lmc2;

.field public X:Z

.field public Y:Z

.field public final synthetic Z:Lv81;

.field public final synthetic a0:Lcom/margelo/nitro/camera/CapturePhotoSettings;

.field public final synthetic b0:Lcom/margelo/nitro/camera/CapturePhotoCallbacks;


# direct methods
.method public constructor <init>(Lv81;Lcom/margelo/nitro/camera/CapturePhotoSettings;Lcom/margelo/nitro/camera/CapturePhotoCallbacks;Lq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lt81;->Z:Lv81;

    .line 2
    .line 3
    iput-object p2, p0, Lt81;->a0:Lcom/margelo/nitro/camera/CapturePhotoSettings;

    .line 4
    .line 5
    iput-object p3, p0, Lt81;->b0:Lcom/margelo/nitro/camera/CapturePhotoCallbacks;

    .line 6
    .line 7
    const/4 p1, 0x1

    .line 8
    invoke-direct {p0, p1, p4}, Lht2;-><init>(ILq60;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 3

    .line 1
    new-instance v0, Lt81;

    .line 2
    .line 3
    iget-object v1, p0, Lt81;->a0:Lcom/margelo/nitro/camera/CapturePhotoSettings;

    .line 4
    .line 5
    iget-object v2, p0, Lt81;->b0:Lcom/margelo/nitro/camera/CapturePhotoCallbacks;

    .line 6
    .line 7
    iget-object p0, p0, Lt81;->Z:Lv81;

    .line 8
    .line 9
    invoke-direct {v0, p0, v1, v2, p1}, Lt81;-><init>(Lv81;Lcom/margelo/nitro/camera/CapturePhotoSettings;Lcom/margelo/nitro/camera/CapturePhotoCallbacks;Lq60;)V

    .line 10
    .line 11
    .line 12
    return-object v0
.end method

.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Lq60;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lt81;->create(Lq60;)Lq60;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lt81;

    .line 8
    .line 9
    sget-object p1, Ln13;->a:Ln13;

    .line 10
    .line 11
    invoke-virtual {p0, p1}, Lt81;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 14

    .line 1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Lt81;->Y:Z

    .line 5
    .line 6
    iget-object v1, p0, Lt81;->b0:Lcom/margelo/nitro/camera/CapturePhotoCallbacks;

    .line 7
    .line 8
    const/4 v2, 0x0

    .line 9
    const/4 v3, 0x1

    .line 10
    if-eqz v0, :cond_1

    .line 11
    .line 12
    if-ne v0, v3, :cond_0

    .line 13
    .line 14
    iget-boolean v0, p0, Lt81;->X:Z

    .line 15
    .line 16
    iget-object p0, p0, Lt81;->W:Lmc2;

    .line 17
    .line 18
    goto/16 :goto_6

    .line 19
    .line 20
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 21
    .line 22
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    return-object v2

    .line 26
    :cond_1
    iget-object p1, p0, Lt81;->Z:Lv81;

    .line 27
    .line 28
    iget-object v0, p1, Lv81;->Z:Lac1;

    .line 29
    .line 30
    if-eqz v0, :cond_e

    .line 31
    .line 32
    const-string v4, "HybridCameraPhotoOutputSpec"

    .line 33
    .line 34
    const-string v5, "Capturing Photo in-memory..."

    .line 35
    .line 36
    invoke-static {v4, v5}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 37
    .line 38
    .line 39
    invoke-virtual {p1}, Lv81;->l()Z

    .line 40
    .line 41
    .line 42
    move-result v4

    .line 43
    iget-object v5, p0, Lt81;->a0:Lcom/margelo/nitro/camera/CapturePhotoSettings;

    .line 44
    .line 45
    invoke-virtual {v5}, Lcom/margelo/nitro/camera/CapturePhotoSettings;->getEnableShutterSound()Ljava/lang/Boolean;

    .line 46
    .line 47
    .line 48
    move-result-object v6

    .line 49
    if-eqz v6, :cond_2

    .line 50
    .line 51
    invoke-virtual {v6}, Ljava/lang/Boolean;->booleanValue()Z

    .line 52
    .line 53
    .line 54
    move-result v6

    .line 55
    goto :goto_0

    .line 56
    :cond_2
    move v6, v3

    .line 57
    :goto_0
    const/4 v7, 0x0

    .line 58
    if-nez v6, :cond_3

    .line 59
    .line 60
    invoke-static {}, Llj3;->e()Z

    .line 61
    .line 62
    .line 63
    move-result v6

    .line 64
    if-nez v6, :cond_3

    .line 65
    .line 66
    move v6, v7

    .line 67
    goto :goto_1

    .line 68
    :cond_3
    move v6, v3

    .line 69
    :goto_1
    invoke-virtual {v5}, Lcom/margelo/nitro/camera/CapturePhotoSettings;->getFlashMode()Lcom/margelo/nitro/camera/FlashMode;

    .line 70
    .line 71
    .line 72
    move-result-object v8

    .line 73
    const/4 v9, 0x2

    .line 74
    if-eqz v8, :cond_6

    .line 75
    .line 76
    sget-object v10, Lct0;->a:[I

    .line 77
    .line 78
    invoke-virtual {v8}, Ljava/lang/Enum;->ordinal()I

    .line 79
    .line 80
    .line 81
    move-result v11

    .line 82
    aget v10, v10, v11

    .line 83
    .line 84
    if-eq v10, v3, :cond_5

    .line 85
    .line 86
    if-eq v10, v9, :cond_6

    .line 87
    .line 88
    const/4 v9, 0x3

    .line 89
    if-ne v10, v9, :cond_4

    .line 90
    .line 91
    move v9, v7

    .line 92
    goto :goto_2

    .line 93
    :cond_4
    invoke-static {v8}, Loy3;->c(Ljava/lang/Object;)V

    .line 94
    .line 95
    .line 96
    throw v2

    .line 97
    :cond_5
    move v9, v3

    .line 98
    :cond_6
    :goto_2
    invoke-virtual {v0, v9}, Lac1;->N(I)V

    .line 99
    .line 100
    .line 101
    invoke-virtual {v5}, Lcom/margelo/nitro/camera/CapturePhotoSettings;->getLocation()Lcom/margelo/nitro/camera/HybridLocationSpec;

    .line 102
    .line 103
    .line 104
    move-result-object v8

    .line 105
    if-nez v8, :cond_d

    .line 106
    .line 107
    new-instance v5, Lmc2;

    .line 108
    .line 109
    invoke-direct {v5}, Ljava/lang/Object;-><init>()V

    .line 110
    .line 111
    .line 112
    new-instance v9, Lom0;

    .line 113
    .line 114
    invoke-direct {v9, v1, v6, p1}, Lom0;-><init>(Lcom/margelo/nitro/camera/CapturePhotoCallbacks;ZLv81;)V

    .line 115
    .line 116
    .line 117
    new-instance v10, Lr81;

    .line 118
    .line 119
    invoke-direct {v10, v1, v5, v7}, Lr81;-><init>(Lcom/margelo/nitro/camera/CapturePhotoCallbacks;Lmc2;B)V

    .line 120
    .line 121
    .line 122
    new-instance v11, Ls81;

    .line 123
    .line 124
    invoke-direct {v11, v1, v7}, Ls81;-><init>(Lcom/margelo/nitro/camera/CapturePhotoCallbacks;B)V

    .line 125
    .line 126
    .line 127
    iput-object v5, p0, Lt81;->W:Lmc2;

    .line 128
    .line 129
    iput-boolean v4, p0, Lt81;->X:Z

    .line 130
    .line 131
    iput-boolean v3, p0, Lt81;->Y:Z

    .line 132
    .line 133
    invoke-interface {p0}, Lq60;->getContext()Lg70;

    .line 134
    .line 135
    .line 136
    move-result-object p1

    .line 137
    sget-object v6, Lhw1;->Z:Lhw1;

    .line 138
    .line 139
    invoke-interface {p1, v6}, Lg70;->J(Lf70;)Le70;

    .line 140
    .line 141
    .line 142
    move-result-object p1

    .line 143
    instance-of v6, p1, Li70;

    .line 144
    .line 145
    if-eqz v6, :cond_7

    .line 146
    .line 147
    check-cast p1, Li70;

    .line 148
    .line 149
    goto :goto_3

    .line 150
    :cond_7
    move-object p1, v2

    .line 151
    :goto_3
    if-eqz p1, :cond_8

    .line 152
    .line 153
    invoke-static {p1}, Ll04;->a(Li70;)Ljava/util/concurrent/Executor;

    .line 154
    .line 155
    .line 156
    move-result-object p1

    .line 157
    goto :goto_4

    .line 158
    :cond_8
    invoke-static {}, Lif0;->a()Lif0;

    .line 159
    .line 160
    .line 161
    move-result-object p1

    .line 162
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 163
    .line 164
    .line 165
    :goto_4
    new-instance v13, Lzw;

    .line 166
    .line 167
    invoke-static {p0}, Lvh3;->b(Lq60;)Lq60;

    .line 168
    .line 169
    .line 170
    move-result-object p0

    .line 171
    invoke-direct {v13, v3, p0}, Lzw;-><init>(ILq60;)V

    .line 172
    .line 173
    .line 174
    invoke-virtual {v13}, Lzw;->t()V

    .line 175
    .line 176
    .line 177
    new-instance v12, Lpc2;

    .line 178
    .line 179
    invoke-direct {v12}, Ljava/lang/Object;-><init>()V

    .line 180
    .line 181
    .line 182
    new-instance p0, Lrd0;

    .line 183
    .line 184
    new-instance v8, Ldc1;

    .line 185
    .line 186
    invoke-direct/range {v8 .. v13}, Ldc1;-><init>(Lom0;Lr81;Ls81;Lpc2;Lzw;)V

    .line 187
    .line 188
    .line 189
    invoke-direct {p0, v8}, Lrd0;-><init>(Ldc1;)V

    .line 190
    .line 191
    .line 192
    iput-object p0, v12, Lpc2;->W:Ljava/lang/Object;

    .line 193
    .line 194
    new-instance p0, Lec1;

    .line 195
    .line 196
    invoke-direct {p0, v12, v7}, Lec1;-><init>(Lpc2;B)V

    .line 197
    .line 198
    .line 199
    invoke-virtual {v13, p0}, Lzw;->v(Lkotlin/jvm/functions/Function1;)V

    .line 200
    .line 201
    .line 202
    iget-object p0, v12, Lpc2;->W:Ljava/lang/Object;

    .line 203
    .line 204
    if-eqz p0, :cond_c

    .line 205
    .line 206
    check-cast p0, Lrd0;

    .line 207
    .line 208
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 209
    .line 210
    .line 211
    move-result-object v3

    .line 212
    invoke-static {}, Landroid/os/Looper;->myLooper()Landroid/os/Looper;

    .line 213
    .line 214
    .line 215
    move-result-object v6

    .line 216
    if-eq v3, v6, :cond_9

    .line 217
    .line 218
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 219
    .line 220
    .line 221
    move-result-object v2

    .line 222
    new-instance v3, Lh;

    .line 223
    .line 224
    const/16 v6, 0x18

    .line 225
    .line 226
    invoke-direct {v3, v0, p1, p0, v6}, Lh;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 227
    .line 228
    .line 229
    check-cast v2, Ly21;

    .line 230
    .line 231
    invoke-virtual {v2, v3}, Ly21;->execute(Ljava/lang/Runnable;)V

    .line 232
    .line 233
    .line 234
    goto :goto_5

    .line 235
    :cond_9
    invoke-virtual {v0, p1, p0, v2, v2}, Lac1;->P(Ljava/util/concurrent/Executor;Lrd0;Lsd0;Ltl0;)V

    .line 236
    .line 237
    .line 238
    :goto_5
    invoke-virtual {v13}, Lzw;->r()Ljava/lang/Object;

    .line 239
    .line 240
    .line 241
    move-result-object p1

    .line 242
    sget-object p0, Lq70;->W:Lq70;

    .line 243
    .line 244
    if-ne p1, p0, :cond_a

    .line 245
    .line 246
    return-object p0

    .line 247
    :cond_a
    move v0, v4

    .line 248
    move-object p0, v5

    .line 249
    :goto_6
    check-cast p1, Lcd1;

    .line 250
    .line 251
    iget-boolean p0, p0, Lmc2;->W:Z

    .line 252
    .line 253
    if-nez p0, :cond_b

    .line 254
    .line 255
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->getOnDidCapturePhoto()Lcom/margelo/nitro/camera/Func_void;

    .line 256
    .line 257
    .line 258
    move-result-object p0

    .line 259
    if-eqz p0, :cond_b

    .line 260
    .line 261
    invoke-interface {p0}, Lcom/margelo/nitro/camera/Func_void;->invoke()V

    .line 262
    .line 263
    .line 264
    :cond_b
    new-instance p0, Lp81;

    .line 265
    .line 266
    invoke-direct {p0, p1, v0}, Lp81;-><init>(Lcd1;Z)V

    .line 267
    .line 268
    .line 269
    return-object p0

    .line 270
    :cond_c
    const-string p0, "delegatingCallback"

    .line 271
    .line 272
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 273
    .line 274
    .line 275
    throw v2

    .line 276
    :cond_d
    invoke-virtual {v5}, Lcom/margelo/nitro/camera/CapturePhotoSettings;->getLocation()Lcom/margelo/nitro/camera/HybridLocationSpec;

    .line 277
    .line 278
    .line 279
    const-string p0, "Location is not of type `NativeLocation`!"

    .line 280
    .line 281
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 282
    .line 283
    .line 284
    return-object v2

    .line 285
    :cond_e
    const-string p0, "Photo Output is not yet attached to the CameraSession!"

    .line 286
    .line 287
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 288
    .line 289
    .line 290
    return-object v2
.end method
