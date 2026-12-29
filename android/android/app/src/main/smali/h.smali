.class public final synthetic Lh;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Ljava/lang/Object;

.field public final synthetic Z:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 20
    iput-byte p4, p0, Lh;->W:B

    iput-object p1, p0, Lh;->X:Ljava/lang/Object;

    iput-object p2, p0, Lh;->Y:Ljava/lang/Object;

    iput-object p3, p0, Lh;->Z:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkl0;ILjava/lang/String;Ljava/lang/Throwable;)V
    .locals 0

    .line 19
    const/16 p2, 0x12

    iput-byte p2, p0, Lh;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lh;->Y:Ljava/lang/Object;

    iput-object p3, p0, Lh;->Z:Ljava/lang/Object;

    iput-object p4, p0, Lh;->X:Ljava/lang/Object;

    return-void
.end method

.method public synthetic constructor <init>(Lqi0;Lzi0;Lcn;)V
    .locals 1

    .line 18
    const/16 v0, 0xf

    iput-byte v0, p0, Lh;->W:B

    sget-object v0, Ljava/util/Collections;->EMPTY_MAP:Ljava/util/Map;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lh;->X:Ljava/lang/Object;

    iput-object p2, p0, Lh;->Y:Ljava/lang/Object;

    iput-object p3, p0, Lh;->Z:Ljava/lang/Object;

    return-void
.end method

.method public synthetic constructor <init>(Lqq;Lpq;Ltd2;Ljava/lang/Object;B)V
    .locals 0

    .line 17
    iput-byte p5, p0, Lh;->W:B

    iput-object p1, p0, Lh;->X:Ljava/lang/Object;

    iput-object p3, p0, Lh;->Y:Ljava/lang/Object;

    iput-object p4, p0, Lh;->Z:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lvc0;Lzi0;Lcn;)V
    .locals 1

    .line 1
    const/16 v0, 0xc

    .line 2
    .line 3
    iput-byte v0, p0, Lh;->W:B

    .line 4
    .line 5
    sget-object v0, Ljava/util/Collections;->EMPTY_MAP:Ljava/util/Map;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lh;->X:Ljava/lang/Object;

    .line 11
    .line 12
    iput-object p2, p0, Lh;->Y:Ljava/lang/Object;

    .line 13
    .line 14
    iput-object p3, p0, Lh;->Z:Ljava/lang/Object;

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 6

    .line 1
    iget-byte v0, p0, Lh;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/16 v2, 0x8

    .line 5
    .line 6
    const/4 v3, 0x0

    .line 7
    const/4 v4, 0x1

    .line 8
    packed-switch v0, :pswitch_data_0

    .line 9
    .line 10
    .line 11
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast v0, Lcom/facebook/react/devsupport/PausedInDebuggerOverlayDialogManager;

    .line 14
    .line 15
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 16
    .line 17
    check-cast v1, Ljava/lang/String;

    .line 18
    .line 19
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 20
    .line 21
    check-cast p0, Lcom/facebook/react/devsupport/interfaces/DevSupportManager$PausedInDebuggerOverlayCommandListener;

    .line 22
    .line 23
    invoke-static {v0, v1, p0}, Lcom/facebook/react/devsupport/PausedInDebuggerOverlayDialogManager;->c(Lcom/facebook/react/devsupport/PausedInDebuggerOverlayDialogManager;Ljava/lang/String;Lcom/facebook/react/devsupport/interfaces/DevSupportManager$PausedInDebuggerOverlayCommandListener;)V

    .line 24
    .line 25
    .line 26
    return-void

    .line 27
    :pswitch_0
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 28
    .line 29
    check-cast v0, Ljava/lang/String;

    .line 30
    .line 31
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 32
    .line 33
    check-cast v1, Lcom/dsh/mobile/MediaPlayerActivity;

    .line 34
    .line 35
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 36
    .line 37
    check-cast p0, Ljava/lang/String;

    .line 38
    .line 39
    invoke-static {v0, v1, p0}, Lcom/dsh/mobile/MediaPlayerActivity;->r(Ljava/lang/String;Lcom/dsh/mobile/MediaPlayerActivity;Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    return-void

    .line 43
    :pswitch_1
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 44
    .line 45
    check-cast v0, Lcom/dsh/mobile/LoopbackTunnel;

    .line 46
    .line 47
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 48
    .line 49
    check-cast v1, Ljava/net/ServerSocket;

    .line 50
    .line 51
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 52
    .line 53
    check-cast p0, Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 54
    .line 55
    invoke-static {v0, v1, p0}, Lcom/dsh/mobile/LoopbackTunnel;->b(Lcom/dsh/mobile/LoopbackTunnel;Ljava/net/ServerSocket;Lcom/dsh/mobile/LoopbackTunnel$Target;)V

    .line 56
    .line 57
    .line 58
    return-void

    .line 59
    :pswitch_2
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 60
    .line 61
    check-cast v0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 62
    .line 63
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 64
    .line 65
    check-cast v1, Landroid/widget/TextView;

    .line 66
    .line 67
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 68
    .line 69
    check-cast p0, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;

    .line 70
    .line 71
    invoke-static {v0, v1, p0}, Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;->a(Lcom/swmansion/enriched/markdown/spans/LinkSpan;Landroid/widget/TextView;Lcom/swmansion/enriched/markdown/utils/text/view/LinkLongPressMovementMethod;)V

    .line 72
    .line 73
    .line 74
    return-void

    .line 75
    :pswitch_3
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 76
    .line 77
    check-cast v0, Landroid/content/Context;

    .line 78
    .line 79
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 80
    .line 81
    check-cast v1, Landroid/os/Handler;

    .line 82
    .line 83
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 84
    .line 85
    check-cast p0, Lkotlin/jvm/functions/Function1;

    .line 86
    .line 87
    invoke-static {v0, v1, p0}, Lcom/dsh/mobile/KeepAliveConfigStore;->d(Landroid/content/Context;Landroid/os/Handler;Lkotlin/jvm/functions/Function1;)V

    .line 88
    .line 89
    .line 90
    return-void

    .line 91
    :pswitch_4
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 92
    .line 93
    check-cast v0, Lac1;

    .line 94
    .line 95
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 96
    .line 97
    check-cast v1, Ljava/util/concurrent/Executor;

    .line 98
    .line 99
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 100
    .line 101
    check-cast p0, Lrd0;

    .line 102
    .line 103
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 104
    .line 105
    .line 106
    move-result-object v2

    .line 107
    invoke-static {}, Landroid/os/Looper;->myLooper()Landroid/os/Looper;

    .line 108
    .line 109
    .line 110
    move-result-object v4

    .line 111
    if-eq v2, v4, :cond_0

    .line 112
    .line 113
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 114
    .line 115
    .line 116
    move-result-object v2

    .line 117
    new-instance v3, Lh;

    .line 118
    .line 119
    const/16 v4, 0x18

    .line 120
    .line 121
    invoke-direct {v3, v0, v1, p0, v4}, Lh;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 122
    .line 123
    .line 124
    check-cast v2, Ly21;

    .line 125
    .line 126
    invoke-virtual {v2, v3}, Ly21;->execute(Ljava/lang/Runnable;)V

    .line 127
    .line 128
    .line 129
    goto :goto_0

    .line 130
    :cond_0
    invoke-virtual {v0, v1, p0, v3, v3}, Lac1;->P(Ljava/util/concurrent/Executor;Lrd0;Lsd0;Ltl0;)V

    .line 131
    .line 132
    .line 133
    :goto_0
    return-void

    .line 134
    :pswitch_5
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 135
    .line 136
    check-cast v0, Lcom/facebook/react/jstasks/HeadlessJsTaskContext;

    .line 137
    .line 138
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 139
    .line 140
    check-cast v1, Lcom/facebook/react/jstasks/HeadlessJsTaskConfig;

    .line 141
    .line 142
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 143
    .line 144
    check-cast p0, Lcom/facebook/react/HeadlessJsTaskService;

    .line 145
    .line 146
    invoke-static {v0, v1, p0}, Lcom/facebook/react/HeadlessJsTaskService;->a(Lcom/facebook/react/jstasks/HeadlessJsTaskContext;Lcom/facebook/react/jstasks/HeadlessJsTaskConfig;Lcom/facebook/react/HeadlessJsTaskService;)V

    .line 147
    .line 148
    .line 149
    return-void

    .line 150
    :pswitch_6
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 151
    .line 152
    check-cast v0, Ljava/util/ArrayList;

    .line 153
    .line 154
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 155
    .line 156
    check-cast v1, Lcom/dsh/mobile/FilePickerModule;

    .line 157
    .line 158
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 159
    .line 160
    check-cast p0, Lcom/facebook/react/bridge/Promise;

    .line 161
    .line 162
    invoke-static {v0, v1, p0}, Lcom/dsh/mobile/FilePickerModule;->a(Ljava/util/ArrayList;Lcom/dsh/mobile/FilePickerModule;Lcom/facebook/react/bridge/Promise;)V

    .line 163
    .line 164
    .line 165
    return-void

    .line 166
    :pswitch_7
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 167
    .line 168
    check-cast v0, Lzl0;

    .line 169
    .line 170
    iget-object v3, p0, Lh;->Y:Ljava/lang/Object;

    .line 171
    .line 172
    check-cast v3, Ljava/util/concurrent/Executor;

    .line 173
    .line 174
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 175
    .line 176
    check-cast p0, Lkl0;

    .line 177
    .line 178
    iget-object v0, v0, Lzl0;->l:Lbm0;

    .line 179
    .line 180
    iget v4, v0, Lbm0;->E:I

    .line 181
    .line 182
    if-eq v4, v2, :cond_1

    .line 183
    .line 184
    :try_start_0
    invoke-static {p0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 185
    .line 186
    .line 187
    new-instance v2, Lxl0;

    .line 188
    .line 189
    invoke-direct {v2, p0, v1}, Lxl0;-><init>(Lkl0;B)V

    .line 190
    .line 191
    .line 192
    invoke-interface {v3, v2}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V
    :try_end_0
    .catch Ljava/util/concurrent/RejectedExecutionException; {:try_start_0 .. :try_end_0} :catch_0

    .line 193
    .line 194
    .line 195
    goto :goto_1

    .line 196
    :catch_0
    move-exception p0

    .line 197
    iget-object v0, v0, Lbm0;->a:Ljava/lang/String;

    .line 198
    .line 199
    const-string v1, "Unable to post to the supplied executor."

    .line 200
    .line 201
    invoke-static {v0, v1, p0}, Lzi3;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 202
    .line 203
    .line 204
    :cond_1
    :goto_1
    return-void

    .line 205
    :pswitch_8
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 206
    .line 207
    check-cast v0, Lwl0;

    .line 208
    .line 209
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 210
    .line 211
    check-cast v1, Lhx1;

    .line 212
    .line 213
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 214
    .line 215
    check-cast p0, Ljava/util/concurrent/Executor;

    .line 216
    .line 217
    iget-object v2, v0, Lwl0;->W:Ljava/util/LinkedHashMap;

    .line 218
    .line 219
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 220
    .line 221
    .line 222
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 223
    .line 224
    .line 225
    invoke-interface {v2, v1, p0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 226
    .line 227
    .line 228
    iget-object v0, v0, Lwl0;->X:Lzk;

    .line 229
    .line 230
    new-instance v2, Lpl0;

    .line 231
    .line 232
    const/4 v3, 0x3

    .line 233
    invoke-direct {v2, v1, v0, v3}, Lpl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 234
    .line 235
    .line 236
    invoke-interface {p0, v2}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 237
    .line 238
    .line 239
    return-void

    .line 240
    :pswitch_9
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 241
    .line 242
    check-cast v0, Lbm0;

    .line 243
    .line 244
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 245
    .line 246
    check-cast v1, Ljava/util/ArrayList;

    .line 247
    .line 248
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 249
    .line 250
    check-cast p0, Ljava/lang/Runnable;

    .line 251
    .line 252
    const-string v3, "mMediaCodec.stop()"

    .line 253
    .line 254
    iget v5, v0, Lbm0;->E:I

    .line 255
    .line 256
    if-eq v5, v2, :cond_5

    .line 257
    .line 258
    invoke-virtual {v1}, Ljava/util/ArrayList;->isEmpty()Z

    .line 259
    .line 260
    .line 261
    move-result v1

    .line 262
    if-nez v1, :cond_2

    .line 263
    .line 264
    iget-object v1, v0, Lbm0;->a:Ljava/lang/String;

    .line 265
    .line 266
    const-string v2, "encoded data and input buffers are returned"

    .line 267
    .line 268
    invoke-static {v1, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 269
    .line 270
    .line 271
    :cond_2
    iget-object v1, v0, Lbm0;->f:Lgl0;

    .line 272
    .line 273
    instance-of v1, v1, Lam0;

    .line 274
    .line 275
    if-eqz v1, :cond_4

    .line 276
    .line 277
    iget-boolean v1, v0, Lbm0;->B:Z

    .line 278
    .line 279
    if-nez v1, :cond_4

    .line 280
    .line 281
    const-class v1, Landroidx/camera/video/internal/compat/quirk/StopCodecAfterSurfaceRemovalCrashMediaServerQuirk;

    .line 282
    .line 283
    sget-object v2, Lve0;->a:Lf82;

    .line 284
    .line 285
    invoke-virtual {v2, v1}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 286
    .line 287
    .line 288
    move-result-object v1

    .line 289
    if-nez v1, :cond_4

    .line 290
    .line 291
    iget-boolean v1, v0, Lbm0;->s:Z

    .line 292
    .line 293
    iget-object v2, v0, Lbm0;->a:Ljava/lang/String;

    .line 294
    .line 295
    if-eqz v1, :cond_3

    .line 296
    .line 297
    invoke-static {v2, v3}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 298
    .line 299
    .line 300
    iget-object v1, v0, Lbm0;->e:Landroid/media/MediaCodec;

    .line 301
    .line 302
    invoke-virtual {v1}, Landroid/media/MediaCodec;->stop()V

    .line 303
    .line 304
    .line 305
    goto :goto_2

    .line 306
    :cond_3
    const-string v1, "mMediaCodec.flush()"

    .line 307
    .line 308
    invoke-static {v2, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 309
    .line 310
    .line 311
    iget-object v1, v0, Lbm0;->e:Landroid/media/MediaCodec;

    .line 312
    .line 313
    invoke-virtual {v1}, Landroid/media/MediaCodec;->flush()V

    .line 314
    .line 315
    .line 316
    :goto_2
    iput-boolean v4, v0, Lbm0;->A:Z

    .line 317
    .line 318
    goto :goto_3

    .line 319
    :cond_4
    iget-object v1, v0, Lbm0;->a:Ljava/lang/String;

    .line 320
    .line 321
    invoke-static {v1, v3}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 322
    .line 323
    .line 324
    iget-object v1, v0, Lbm0;->e:Landroid/media/MediaCodec;

    .line 325
    .line 326
    invoke-virtual {v1}, Landroid/media/MediaCodec;->stop()V

    .line 327
    .line 328
    .line 329
    :cond_5
    :goto_3
    invoke-interface {p0}, Ljava/lang/Runnable;->run()V

    .line 330
    .line 331
    .line 332
    iget p0, v0, Lbm0;->E:I

    .line 333
    .line 334
    const/4 v1, 0x7

    .line 335
    if-ne p0, v1, :cond_6

    .line 336
    .line 337
    invoke-virtual {v0}, Lbm0;->g()V

    .line 338
    .line 339
    .line 340
    goto :goto_4

    .line 341
    :cond_6
    iget-boolean v1, v0, Lbm0;->A:Z

    .line 342
    .line 343
    if-nez v1, :cond_7

    .line 344
    .line 345
    invoke-virtual {v0}, Lbm0;->i()V

    .line 346
    .line 347
    .line 348
    :cond_7
    invoke-virtual {v0, v4}, Lbm0;->l(I)V

    .line 349
    .line 350
    .line 351
    const/4 v1, 0x5

    .line 352
    const/4 v2, 0x6

    .line 353
    if-eq p0, v1, :cond_8

    .line 354
    .line 355
    if-ne p0, v2, :cond_9

    .line 356
    .line 357
    :cond_8
    const-wide/16 v3, -0x1

    .line 358
    .line 359
    invoke-virtual {v0, v3, v4}, Lbm0;->n(J)V

    .line 360
    .line 361
    .line 362
    if-ne p0, v2, :cond_9

    .line 363
    .line 364
    invoke-virtual {v0, v3, v4}, Lbm0;->f(J)V

    .line 365
    .line 366
    .line 367
    :cond_9
    :goto_4
    return-void

    .line 368
    :pswitch_a
    iget-object v0, p0, Lh;->Y:Ljava/lang/Object;

    .line 369
    .line 370
    check-cast v0, Lkl0;

    .line 371
    .line 372
    iget-object v1, p0, Lh;->Z:Ljava/lang/Object;

    .line 373
    .line 374
    check-cast v1, Ljava/lang/String;

    .line 375
    .line 376
    iget-object p0, p0, Lh;->X:Ljava/lang/Object;

    .line 377
    .line 378
    check-cast p0, Ljava/lang/Throwable;

    .line 379
    .line 380
    new-instance v2, Lzk0;

    .line 381
    .line 382
    invoke-direct {v2, v1, p0}, Ljava/lang/Exception;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 383
    .line 384
    .line 385
    invoke-interface {v0, v2}, Lkl0;->v(Lzk0;)V

    .line 386
    .line 387
    .line 388
    return-void

    .line 389
    :pswitch_b
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 390
    .line 391
    check-cast v0, Lo11;

    .line 392
    .line 393
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 394
    .line 395
    check-cast v1, La04;

    .line 396
    .line 397
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 398
    .line 399
    check-cast p0, Ljava/util/concurrent/ThreadPoolExecutor;

    .line 400
    .line 401
    :try_start_1
    iget-object v0, v0, Lo11;->a:Landroid/content/Context;

    .line 402
    .line 403
    invoke-static {v0}, Lfz3;->a(Landroid/content/Context;)Luu0;

    .line 404
    .line 405
    .line 406
    move-result-object v0

    .line 407
    if-eqz v0, :cond_a

    .line 408
    .line 409
    iget-object v2, v0, Luu0;->a:Lbk0;

    .line 410
    .line 411
    check-cast v2, Ltu0;

    .line 412
    .line 413
    iget-object v3, v2, Ltu0;->c:Ljava/lang/Object;

    .line 414
    .line 415
    monitor-enter v3
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 416
    :try_start_2
    iput-object p0, v2, Ltu0;->e:Ljava/util/concurrent/ThreadPoolExecutor;

    .line 417
    .line 418
    monitor-exit v3
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 419
    :try_start_3
    iget-object v0, v0, Luu0;->a:Lbk0;

    .line 420
    .line 421
    new-instance v2, Ldk0;

    .line 422
    .line 423
    invoke-direct {v2, v1, p0}, Ldk0;-><init>(La04;Ljava/util/concurrent/ThreadPoolExecutor;)V

    .line 424
    .line 425
    .line 426
    invoke-interface {v0, v2}, Lbk0;->a(La04;)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 427
    .line 428
    .line 429
    goto :goto_6

    .line 430
    :goto_5
    :try_start_4
    monitor-exit v3
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 431
    :try_start_5
    throw v0

    .line 432
    :catchall_0
    move-exception v0

    .line 433
    goto :goto_5

    .line 434
    :cond_a
    new-instance v0, Ljava/lang/RuntimeException;

    .line 435
    .line 436
    const-string v2, "EmojiCompat font provider not available on this device."

    .line 437
    .line 438
    invoke-direct {v0, v2}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 439
    .line 440
    .line 441
    throw v0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 442
    :catchall_1
    move-exception v0

    .line 443
    invoke-virtual {v1, v0}, La04;->b(Ljava/lang/Throwable;)V

    .line 444
    .line 445
    .line 446
    invoke-virtual {p0}, Ljava/util/concurrent/ThreadPoolExecutor;->shutdown()V

    .line 447
    .line 448
    .line 449
    :goto_6
    return-void

    .line 450
    :pswitch_c
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 451
    .line 452
    check-cast v0, Lqi0;

    .line 453
    .line 454
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 455
    .line 456
    check-cast v1, Ljava/lang/Runnable;

    .line 457
    .line 458
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 459
    .line 460
    check-cast p0, Ljava/lang/Runnable;

    .line 461
    .line 462
    iget-boolean v0, v0, Lqi0;->e:Z

    .line 463
    .line 464
    if-eqz v0, :cond_b

    .line 465
    .line 466
    invoke-interface {v1}, Ljava/lang/Runnable;->run()V

    .line 467
    .line 468
    .line 469
    goto :goto_7

    .line 470
    :cond_b
    invoke-interface {p0}, Ljava/lang/Runnable;->run()V

    .line 471
    .line 472
    .line 473
    :goto_7
    return-void

    .line 474
    :pswitch_d
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 475
    .line 476
    check-cast v0, Lqi0;

    .line 477
    .line 478
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 479
    .line 480
    check-cast v1, Lzi0;

    .line 481
    .line 482
    sget-object v2, Ljava/util/Collections;->EMPTY_MAP:Ljava/util/Map;

    .line 483
    .line 484
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 485
    .line 486
    check-cast p0, Lcn;

    .line 487
    .line 488
    :try_start_6
    iget-object v0, v0, Lqi0;->a:Loi0;

    .line 489
    .line 490
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 491
    .line 492
    .line 493
    invoke-virtual {v0, v1, v4}, Lyz1;->e(Lzi0;Z)Lqe;

    .line 494
    .line 495
    .line 496
    invoke-static {}, Ld01;->h()I

    .line 497
    .line 498
    .line 499
    move-result v1

    .line 500
    iput v1, v0, Loi0;->n:I

    .line 501
    .line 502
    invoke-static {}, Ld01;->h()I

    .line 503
    .line 504
    .line 505
    move-result v1

    .line 506
    iput v1, v0, Loi0;->o:I

    .line 507
    .line 508
    invoke-virtual {p0, v3}, Lcn;->b(Ljava/lang/Object;)Z
    :try_end_6
    .catch Ljava/lang/RuntimeException; {:try_start_6 .. :try_end_6} :catch_1

    .line 509
    .line 510
    .line 511
    goto :goto_8

    .line 512
    :catch_1
    move-exception v0

    .line 513
    invoke-virtual {p0, v0}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 514
    .line 515
    .line 516
    :goto_8
    return-void

    .line 517
    :pswitch_e
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 518
    .line 519
    check-cast v0, Ljava/lang/String;

    .line 520
    .line 521
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 522
    .line 523
    check-cast v1, Lcom/facebook/react/bridge/Promise;

    .line 524
    .line 525
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 526
    .line 527
    check-cast p0, [B

    .line 528
    .line 529
    invoke-static {v0, v1, p0}, Lcom/dsh/mobile/DownloaderModule;->f(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;[B)V

    .line 530
    .line 531
    .line 532
    return-void

    .line 533
    :pswitch_f
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 534
    .line 535
    check-cast v0, Lvc0;

    .line 536
    .line 537
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 538
    .line 539
    check-cast v1, Ljava/lang/Runnable;

    .line 540
    .line 541
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 542
    .line 543
    check-cast p0, Ljava/lang/Runnable;

    .line 544
    .line 545
    iget-boolean v0, v0, Lvc0;->i:Z

    .line 546
    .line 547
    if-eqz v0, :cond_c

    .line 548
    .line 549
    invoke-interface {v1}, Ljava/lang/Runnable;->run()V

    .line 550
    .line 551
    .line 552
    goto :goto_9

    .line 553
    :cond_c
    invoke-interface {p0}, Ljava/lang/Runnable;->run()V

    .line 554
    .line 555
    .line 556
    :goto_9
    return-void

    .line 557
    :pswitch_10
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 558
    .line 559
    check-cast v0, Lvc0;

    .line 560
    .line 561
    iget-object v2, p0, Lh;->Y:Ljava/lang/Object;

    .line 562
    .line 563
    check-cast v2, Lzi0;

    .line 564
    .line 565
    sget-object v4, Ljava/util/Collections;->EMPTY_MAP:Ljava/util/Map;

    .line 566
    .line 567
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 568
    .line 569
    check-cast p0, Lcn;

    .line 570
    .line 571
    :try_start_7
    iget-object v0, v0, Lvc0;->a:Lyz1;

    .line 572
    .line 573
    invoke-virtual {v0, v2, v1}, Lyz1;->e(Lzi0;Z)Lqe;

    .line 574
    .line 575
    .line 576
    invoke-virtual {p0, v3}, Lcn;->b(Ljava/lang/Object;)Z
    :try_end_7
    .catch Ljava/lang/RuntimeException; {:try_start_7 .. :try_end_7} :catch_2

    .line 577
    .line 578
    .line 579
    goto :goto_a

    .line 580
    :catch_2
    move-exception v0

    .line 581
    invoke-virtual {p0, v0}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 582
    .line 583
    .line 584
    :goto_a
    return-void

    .line 585
    :pswitch_11
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 586
    .line 587
    check-cast v0, Landroidx/fragment/app/e0;

    .line 588
    .line 589
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 590
    .line 591
    check-cast v1, Landroidx/fragment/app/e0;

    .line 592
    .line 593
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 594
    .line 595
    check-cast p0, Landroidx/fragment/app/g;

    .line 596
    .line 597
    iget-object v0, v0, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 598
    .line 599
    iget-object v1, v1, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 600
    .line 601
    iget-boolean p0, p0, Landroidx/fragment/app/g;->o:Z

    .line 602
    .line 603
    sget-object v2, Lax0;->a:Lfx0;

    .line 604
    .line 605
    if-eqz p0, :cond_d

    .line 606
    .line 607
    invoke-virtual {v1}, Landroidx/fragment/app/Fragment;->getEnterTransitionCallback()Lcl2;

    .line 608
    .line 609
    .line 610
    goto :goto_b

    .line 611
    :cond_d
    invoke-virtual {v0}, Landroidx/fragment/app/Fragment;->getEnterTransitionCallback()Lcl2;

    .line 612
    .line 613
    .line 614
    :goto_b
    return-void

    .line 615
    :pswitch_12
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 616
    .line 617
    check-cast v0, Landroid/view/ViewGroup;

    .line 618
    .line 619
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 620
    .line 621
    check-cast v1, Landroid/view/View;

    .line 622
    .line 623
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 624
    .line 625
    check-cast p0, Landroidx/fragment/app/c;

    .line 626
    .line 627
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 628
    .line 629
    .line 630
    invoke-virtual {v0, v1}, Landroid/view/ViewGroup;->endViewTransition(Landroid/view/View;)V

    .line 631
    .line 632
    .line 633
    iget-object v0, p0, Landroidx/fragment/app/c;->c:Landroidx/fragment/app/d;

    .line 634
    .line 635
    iget-object v0, v0, Landroidx/fragment/app/f;->a:Landroidx/fragment/app/e0;

    .line 636
    .line 637
    invoke-virtual {v0, p0}, Landroidx/fragment/app/e0;->c(Lxn2;)V

    .line 638
    .line 639
    .line 640
    return-void

    .line 641
    :pswitch_13
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 642
    .line 643
    check-cast v0, Lcom/facebook/react/bridge/Promise;

    .line 644
    .line 645
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 646
    .line 647
    check-cast v1, Lcom/dsh/mobile/DSHVoiceNoteModule;

    .line 648
    .line 649
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 650
    .line 651
    check-cast p0, Ljava/lang/String;

    .line 652
    .line 653
    invoke-static {v0, v1, p0}, Lcom/dsh/mobile/DSHVoiceNoteModule;->d(Lcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/DSHVoiceNoteModule;Ljava/lang/String;)V

    .line 654
    .line 655
    .line 656
    return-void

    .line 657
    :pswitch_14
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 658
    .line 659
    check-cast v0, Lcom/facebook/react/bridge/Promise;

    .line 660
    .line 661
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 662
    .line 663
    check-cast v1, Lcom/dsh/mobile/CompositionModule;

    .line 664
    .line 665
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 666
    .line 667
    check-cast p0, Landroid/app/Activity;

    .line 668
    .line 669
    invoke-static {v0, v1, p0}, Lcom/dsh/mobile/CompositionModule;->a(Lcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/CompositionModule;Landroid/app/Activity;)V

    .line 670
    .line 671
    .line 672
    return-void

    .line 673
    :pswitch_15
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 674
    .line 675
    check-cast v0, Ljava/lang/String;

    .line 676
    .line 677
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 678
    .line 679
    check-cast v1, Lcom/facebook/react/bridge/Promise;

    .line 680
    .line 681
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 682
    .line 683
    check-cast p0, Lcom/dsh/mobile/CipherModule;

    .line 684
    .line 685
    invoke-static {v0, v1, p0}, Lcom/dsh/mobile/CipherModule;->d(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/CipherModule;)V

    .line 686
    .line 687
    .line 688
    return-void

    .line 689
    :pswitch_16
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 690
    .line 691
    check-cast v0, Ldt;

    .line 692
    .line 693
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 694
    .line 695
    check-cast v1, Lnu;

    .line 696
    .line 697
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 698
    .line 699
    check-cast p0, Ljava/lang/String;

    .line 700
    .line 701
    :try_start_8
    invoke-interface {v0}, Lzs;->h()Landroidx/lifecycle/b;

    .line 702
    .line 703
    .line 704
    move-result-object v0

    .line 705
    invoke-virtual {v0, v1}, Landroidx/lifecycle/b;->f(Lnx1;)V
    :try_end_8
    .catch Ljava/lang/RuntimeException; {:try_start_8 .. :try_end_8} :catch_3

    .line 706
    .line 707
    .line 708
    goto :goto_c

    .line 709
    :catch_3
    move-exception v0

    .line 710
    const-string v1, "CameraPresencePrvdr"

    .line 711
    .line 712
    const-string v2, "Failed to observe camera state for camera: "

    .line 713
    .line 714
    invoke-virtual {v2, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 715
    .line 716
    .line 717
    move-result-object p0

    .line 718
    invoke-static {v1, p0, v0}, Lzi3;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 719
    .line 720
    .line 721
    :goto_c
    return-void

    .line 722
    :pswitch_17
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 723
    .line 724
    check-cast v0, Lqq;

    .line 725
    .line 726
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 727
    .line 728
    check-cast v1, Ltd2;

    .line 729
    .line 730
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 731
    .line 732
    check-cast p0, Lhw1;

    .line 733
    .line 734
    invoke-static {v1}, Lpq;->c(Ltd2;)I

    .line 735
    .line 736
    .line 737
    move-result v1

    .line 738
    invoke-virtual {v0, v1, p0}, Lqq;->c(ILhw1;)V

    .line 739
    .line 740
    .line 741
    return-void

    .line 742
    :pswitch_18
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 743
    .line 744
    check-cast v0, Lqq;

    .line 745
    .line 746
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 747
    .line 748
    check-cast v1, Ltd2;

    .line 749
    .line 750
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 751
    .line 752
    check-cast p0, Lyy;

    .line 753
    .line 754
    invoke-static {v1}, Lpq;->c(Ltd2;)I

    .line 755
    .line 756
    .line 757
    move-result v1

    .line 758
    invoke-virtual {v0, v1, p0}, Lqq;->b(ILyq;)V

    .line 759
    .line 760
    .line 761
    return-void

    .line 762
    :pswitch_19
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 763
    .line 764
    check-cast v0, Lrl;

    .line 765
    .line 766
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 767
    .line 768
    check-cast v1, Ltm2;

    .line 769
    .line 770
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 771
    .line 772
    check-cast p0, Ldl0;

    .line 773
    .line 774
    iget-object v2, v0, Lrl;->g:Leo2;

    .line 775
    .line 776
    :try_start_9
    invoke-virtual {v0, v1, p0}, Lrl;->e(Ltm2;Ldl0;)V
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_2

    .line 777
    .line 778
    .line 779
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 780
    .line 781
    .line 782
    invoke-virtual {v2, v1, p0}, Leo2;->t(Ltm2;Ldl0;)V

    .line 783
    .line 784
    .line 785
    invoke-virtual {p0}, Ldl0;->close()V

    .line 786
    .line 787
    .line 788
    return-void

    .line 789
    :catchall_2
    move-exception v0

    .line 790
    :try_start_a
    throw v0
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_3

    .line 791
    :catchall_3
    move-exception v0

    .line 792
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 793
    .line 794
    .line 795
    invoke-virtual {v2, v1, p0}, Leo2;->t(Ltm2;Ldl0;)V

    .line 796
    .line 797
    .line 798
    invoke-virtual {p0}, Ldl0;->close()V

    .line 799
    .line 800
    .line 801
    throw v0

    .line 802
    :pswitch_1a
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 803
    .line 804
    check-cast v0, Lcl;

    .line 805
    .line 806
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 807
    .line 808
    check-cast v1, Leo2;

    .line 809
    .line 810
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 811
    .line 812
    check-cast p0, Lzj2;

    .line 813
    .line 814
    iget-object v0, v0, Lcl;->g:Lwc;

    .line 815
    .line 816
    iget-object v2, v0, Lwc;->d:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 817
    .line 818
    invoke-virtual {v2}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 819
    .line 820
    .line 821
    move-result v2

    .line 822
    xor-int/2addr v2, v4

    .line 823
    const-string v3, "AudioStream can not be started when setCallback."

    .line 824
    .line 825
    invoke-static {v3, v2}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 826
    .line 827
    .line 828
    invoke-virtual {v0}, Lwc;->a()V

    .line 829
    .line 830
    .line 831
    iput-object v1, v0, Lwc;->h:Leo2;

    .line 832
    .line 833
    iput-object p0, v0, Lwc;->i:Lzj2;

    .line 834
    .line 835
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 836
    .line 837
    const/16 v2, 0x1d

    .line 838
    .line 839
    if-lt v1, v2, :cond_10

    .line 840
    .line 841
    iget-object v1, v0, Lwc;->k:Lvc;

    .line 842
    .line 843
    if-eqz v1, :cond_e

    .line 844
    .line 845
    iget-object v2, v0, Lwc;->a:Landroid/media/AudioRecord;

    .line 846
    .line 847
    invoke-static {v2, v1}, Ly6;->p(Landroid/media/AudioRecord;Lvc;)V

    .line 848
    .line 849
    .line 850
    :cond_e
    iget-object v1, v0, Lwc;->k:Lvc;

    .line 851
    .line 852
    if-nez v1, :cond_f

    .line 853
    .line 854
    new-instance v1, Lvc;

    .line 855
    .line 856
    invoke-direct {v1, v0}, Lvc;-><init>(Lwc;)V

    .line 857
    .line 858
    .line 859
    iput-object v1, v0, Lwc;->k:Lvc;

    .line 860
    .line 861
    :cond_f
    iget-object v0, v0, Lwc;->a:Landroid/media/AudioRecord;

    .line 862
    .line 863
    invoke-static {v0, p0, v1}, Ly6;->j(Landroid/media/AudioRecord;Lzj2;Lvc;)V

    .line 864
    .line 865
    .line 866
    :cond_10
    return-void

    .line 867
    :pswitch_1b
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 868
    .line 869
    check-cast v0, Lqc;

    .line 870
    .line 871
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 872
    .line 873
    check-cast v1, Lzj2;

    .line 874
    .line 875
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 876
    .line 877
    check-cast p0, Ltl0;

    .line 878
    .line 879
    iget v2, v0, Lqc;->A:I

    .line 880
    .line 881
    invoke-static {v2}, Lc70;->w(I)I

    .line 882
    .line 883
    .line 884
    move-result v2

    .line 885
    if-eqz v2, :cond_12

    .line 886
    .line 887
    if-eq v2, v4, :cond_11

    .line 888
    .line 889
    const/4 p0, 0x2

    .line 890
    if-ne v2, p0, :cond_13

    .line 891
    .line 892
    :cond_11
    const-string p0, "The audio recording callback must be registered before the audio source is started."

    .line 893
    .line 894
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 895
    .line 896
    .line 897
    goto :goto_d

    .line 898
    :cond_12
    iput-object v1, v0, Lqc;->i:Lzj2;

    .line 899
    .line 900
    iput-object p0, v0, Lqc;->j:Ltl0;

    .line 901
    .line 902
    :cond_13
    :goto_d
    return-void

    .line 903
    :pswitch_1c
    iget-object v0, p0, Lh;->X:Ljava/lang/Object;

    .line 904
    .line 905
    check-cast v0, Ljava/lang/Throwable;

    .line 906
    .line 907
    iget-object v1, p0, Lh;->Y:Ljava/lang/Object;

    .line 908
    .line 909
    check-cast v1, Li;

    .line 910
    .line 911
    iget-object p0, p0, Lh;->Z:Ljava/lang/Object;

    .line 912
    .line 913
    check-cast p0, Ljava/util/List;

    .line 914
    .line 915
    if-eqz v0, :cond_14

    .line 916
    .line 917
    iget-object p0, v1, Li;->b:Lhx1;

    .line 918
    .line 919
    invoke-interface {p0, v0}, Lhx1;->onError(Ljava/lang/Throwable;)V

    .line 920
    .line 921
    .line 922
    goto :goto_e

    .line 923
    :cond_14
    iget-object v0, v1, Li;->b:Lhx1;

    .line 924
    .line 925
    invoke-interface {v0, p0}, Lhx1;->a(Ljava/lang/Object;)V

    .line 926
    .line 927
    .line 928
    :goto_e
    return-void

    .line 929
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1c
        :pswitch_1b
        :pswitch_1a
        :pswitch_19
        :pswitch_18
        :pswitch_17
        :pswitch_16
        :pswitch_15
        :pswitch_14
        :pswitch_13
        :pswitch_12
        :pswitch_11
        :pswitch_10
        :pswitch_f
        :pswitch_e
        :pswitch_d
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
