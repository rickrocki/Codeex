.class public final synthetic Lk6;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:I

.field public final synthetic Y:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(ILjava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lk6;->W:B

    .line 2
    .line 3
    iput p1, p0, Lk6;->X:I

    .line 4
    .line 5
    iput-object p2, p0, Lk6;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;IB)V
    .locals 0

    .line 11
    iput-byte p3, p0, Lk6;->W:B

    iput-object p1, p0, Lk6;->Y:Ljava/lang/Object;

    iput p2, p0, Lk6;->X:I

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public final run()V
    .locals 5

    .line 1
    iget-byte v0, p0, Lk6;->W:B

    .line 2
    .line 3
    iget v1, p0, Lk6;->X:I

    .line 4
    .line 5
    iget-object p0, p0, Lk6;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    check-cast p0, Landroid/app/NotificationManager;

    .line 11
    .line 12
    invoke-static {p0, v1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->f(Landroid/app/NotificationManager;I)V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :pswitch_0
    check-cast p0, Lyf;

    .line 17
    .line 18
    iget-object v0, p0, Lyf;->e:Lsd0;

    .line 19
    .line 20
    if-eqz v0, :cond_0

    .line 21
    .line 22
    invoke-virtual {v0, v1}, Lsd0;->b(I)V

    .line 23
    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_0
    iget-object p0, p0, Lyf;->d:Lrd0;

    .line 27
    .line 28
    if-eqz p0, :cond_1

    .line 29
    .line 30
    invoke-virtual {p0, v1}, Lrd0;->a(I)V

    .line 31
    .line 32
    .line 33
    :cond_1
    :goto_0
    return-void

    .line 34
    :pswitch_1
    check-cast p0, Lgg2;

    .line 35
    .line 36
    iget-object v0, p0, Lgg2;->c:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 37
    .line 38
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 39
    .line 40
    .line 41
    move-result v0

    .line 42
    if-eqz v0, :cond_2

    .line 43
    .line 44
    iget-object p0, p0, Lgg2;->a:Lri2;

    .line 45
    .line 46
    iget-object p0, p0, Lri2;->W:Ljava/lang/Object;

    .line 47
    .line 48
    check-cast p0, Lk23;

    .line 49
    .line 50
    invoke-virtual {p0, v1}, Lk23;->x(I)V

    .line 51
    .line 52
    .line 53
    :cond_2
    return-void

    .line 54
    :pswitch_2
    check-cast p0, Ldc2;

    .line 55
    .line 56
    iget v0, p0, Ldc2;->r0:I

    .line 57
    .line 58
    iput v1, p0, Ldc2;->r0:I

    .line 59
    .line 60
    const-string v2, "Recorder"

    .line 61
    .line 62
    if-eq v0, v1, :cond_8

    .line 63
    .line 64
    invoke-static {v1}, Les2;->y(I)Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object v0

    .line 68
    const-string v3, "Video source has transitioned to state: "

    .line 69
    .line 70
    invoke-virtual {v3, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 71
    .line 72
    .line 73
    move-result-object v0

    .line 74
    invoke-static {v2, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 75
    .line 76
    .line 77
    const/4 v0, 0x4

    .line 78
    const/4 v2, 0x1

    .line 79
    if-ne v1, v0, :cond_3

    .line 80
    .line 81
    iget-object v0, p0, Ldc2;->u:Lhf;

    .line 82
    .line 83
    if-eqz v0, :cond_9

    .line 84
    .line 85
    iput-boolean v2, p0, Ldc2;->f0:Z

    .line 86
    .line 87
    goto :goto_1

    .line 88
    :cond_3
    const/4 v3, 0x3

    .line 89
    const/4 v4, 0x0

    .line 90
    if-ne v1, v3, :cond_7

    .line 91
    .line 92
    iput-boolean v4, p0, Ldc2;->f0:Z

    .line 93
    .line 94
    iget-object v1, p0, Ldc2;->F:Landroid/view/Surface;

    .line 95
    .line 96
    const/4 v3, 0x0

    .line 97
    if-nez v1, :cond_6

    .line 98
    .line 99
    iget-object v0, p0, Ldc2;->l0:Lbc2;

    .line 100
    .line 101
    if-eqz v0, :cond_5

    .line 102
    .line 103
    iget-boolean v1, v0, Lbc2;->d:Z

    .line 104
    .line 105
    if-nez v1, :cond_4

    .line 106
    .line 107
    iput-boolean v2, v0, Lbc2;->d:Z

    .line 108
    .line 109
    iget-object v1, v0, Lbc2;->f:Ljava/util/concurrent/ScheduledFuture;

    .line 110
    .line 111
    if-eqz v1, :cond_4

    .line 112
    .line 113
    invoke-interface {v1, v4}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 114
    .line 115
    .line 116
    iput-object v3, v0, Lbc2;->f:Ljava/util/concurrent/ScheduledFuture;

    .line 117
    .line 118
    :cond_4
    iput-object v3, p0, Ldc2;->l0:Lbc2;

    .line 119
    .line 120
    :cond_5
    invoke-virtual {p0, v4}, Ldc2;->A(Z)V

    .line 121
    .line 122
    .line 123
    goto :goto_1

    .line 124
    :cond_6
    iput-boolean v2, p0, Ldc2;->e0:Z

    .line 125
    .line 126
    iget-object v1, p0, Ldc2;->u:Lhf;

    .line 127
    .line 128
    if-eqz v1, :cond_9

    .line 129
    .line 130
    invoke-virtual {p0}, Ldc2;->M()Z

    .line 131
    .line 132
    .line 133
    move-result v1

    .line 134
    if-nez v1, :cond_9

    .line 135
    .line 136
    iget-object v1, p0, Ldc2;->u:Lhf;

    .line 137
    .line 138
    invoke-virtual {p0, v1, v0, v3}, Ldc2;->x(Lhf;ILjava/lang/Exception;)V

    .line 139
    .line 140
    .line 141
    goto :goto_1

    .line 142
    :cond_7
    const/4 v0, 0x2

    .line 143
    if-ne v1, v0, :cond_9

    .line 144
    .line 145
    iget-object v0, p0, Ldc2;->d0:Ljava/util/concurrent/ScheduledFuture;

    .line 146
    .line 147
    if-eqz v0, :cond_9

    .line 148
    .line 149
    invoke-interface {v0, v4}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 150
    .line 151
    .line 152
    move-result v0

    .line 153
    if-eqz v0, :cond_9

    .line 154
    .line 155
    iget-object p0, p0, Ldc2;->J:Lbm0;

    .line 156
    .line 157
    if-eqz p0, :cond_9

    .line 158
    .line 159
    invoke-static {p0}, Ldc2;->w(Lbm0;)V

    .line 160
    .line 161
    .line 162
    goto :goto_1

    .line 163
    :cond_8
    invoke-static {v1}, Les2;->y(I)Ljava/lang/String;

    .line 164
    .line 165
    .line 166
    move-result-object p0

    .line 167
    const-string v0, "Video source transitions to the same state: "

    .line 168
    .line 169
    invoke-virtual {v0, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 170
    .line 171
    .line 172
    move-result-object p0

    .line 173
    invoke-static {v2, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 174
    .line 175
    .line 176
    :cond_9
    :goto_1
    return-void

    .line 177
    :pswitch_3
    check-cast p0, Lcom/facebook/react/uimanager/ReactRoot;

    .line 178
    .line 179
    invoke-static {v1, p0}, Lcom/facebook/react/ReactInstanceManager;->e(ILcom/facebook/react/uimanager/ReactRoot;)V

    .line 180
    .line 181
    .line 182
    return-void

    .line 183
    :pswitch_4
    check-cast p0, Ljava/lang/ref/WeakReference;

    .line 184
    .line 185
    invoke-static {p0, v1}, Lcom/facebook/react/runtime/ReactHostImpl;->g(Ljava/lang/ref/WeakReference;I)V

    .line 186
    .line 187
    .line 188
    return-void

    .line 189
    :pswitch_5
    check-cast p0, Lzl0;

    .line 190
    .line 191
    iget-boolean v0, p0, Lzl0;->j:Z

    .line 192
    .line 193
    iget-object p0, p0, Lzl0;->l:Lbm0;

    .line 194
    .line 195
    if-eqz v0, :cond_a

    .line 196
    .line 197
    iget-object p0, p0, Lbm0;->a:Ljava/lang/String;

    .line 198
    .line 199
    const-string v0, "Receives input frame after codec is reset."

    .line 200
    .line 201
    invoke-static {p0, v0}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 202
    .line 203
    .line 204
    goto :goto_2

    .line 205
    :cond_a
    iget v0, p0, Lbm0;->E:I

    .line 206
    .line 207
    invoke-static {v0}, Lc70;->w(I)I

    .line 208
    .line 209
    .line 210
    move-result v0

    .line 211
    packed-switch v0, :pswitch_data_1

    .line 212
    .line 213
    .line 214
    iget p0, p0, Lbm0;->E:I

    .line 215
    .line 216
    invoke-static {p0}, Lo50;->y(I)Ljava/lang/String;

    .line 217
    .line 218
    .line 219
    move-result-object p0

    .line 220
    const-string v0, "Unknown state: "

    .line 221
    .line 222
    invoke-virtual {v0, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 223
    .line 224
    .line 225
    move-result-object p0

    .line 226
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 227
    .line 228
    .line 229
    goto :goto_2

    .line 230
    :pswitch_6
    iget-object v0, p0, Lbm0;->k:Ljava/util/ArrayDeque;

    .line 231
    .line 232
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 233
    .line 234
    .line 235
    move-result-object v1

    .line 236
    invoke-virtual {v0, v1}, Ljava/util/ArrayDeque;->offer(Ljava/lang/Object;)Z

    .line 237
    .line 238
    .line 239
    invoke-virtual {p0}, Lbm0;->d()V

    .line 240
    .line 241
    .line 242
    :goto_2
    :pswitch_7
    return-void

    .line 243
    :pswitch_8
    check-cast p0, Lcom/facebook/react/views/debuggingoverlay/DebuggingOverlay;

    .line 244
    .line 245
    invoke-static {p0, v1}, Lcom/facebook/react/views/debuggingoverlay/DebuggingOverlay;->a(Lcom/facebook/react/views/debuggingoverlay/DebuggingOverlay;I)V

    .line 246
    .line 247
    .line 248
    return-void

    .line 249
    :pswitch_9
    check-cast p0, Lcom/dsh/mobile/DebugProfilerModule;

    .line 250
    .line 251
    invoke-static {p0, v1}, Lcom/dsh/mobile/DebugProfilerModule$registerBroadcast$next$1;->c(Lcom/dsh/mobile/DebugProfilerModule;I)V

    .line 252
    .line 253
    .line 254
    return-void

    .line 255
    :pswitch_a
    check-cast p0, Lrq;

    .line 256
    .line 257
    iget-object p0, p0, Lrq;->b:Ljava/lang/Object;

    .line 258
    .line 259
    check-cast p0, Ll8;

    .line 260
    .line 261
    iget-object p0, p0, Ll8;->W:Ljava/lang/Object;

    .line 262
    .line 263
    check-cast p0, Lf62;

    .line 264
    .line 265
    if-eqz p0, :cond_b

    .line 266
    .line 267
    invoke-virtual {p0, v1}, Lf62;->a(I)V

    .line 268
    .line 269
    .line 270
    :cond_b
    return-void

    .line 271
    :pswitch_b
    check-cast p0, Lqq;

    .line 272
    .line 273
    invoke-virtual {p0, v1}, Lqq;->a(I)V

    .line 274
    .line 275
    .line 276
    return-void

    .line 277
    :pswitch_c
    check-cast p0, Lcl;

    .line 278
    .line 279
    iget v0, p0, Lcl;->l:I

    .line 280
    .line 281
    if-eq v0, v1, :cond_c

    .line 282
    .line 283
    iget v2, p0, Lcl;->h:I

    .line 284
    .line 285
    div-int/2addr v1, v2

    .line 286
    mul-int/2addr v1, v2

    .line 287
    iput v1, p0, Lcl;->l:I

    .line 288
    .line 289
    const-string v1, "Update buffer size from "

    .line 290
    .line 291
    const-string v2, " to "

    .line 292
    .line 293
    invoke-static {v1, v0, v2}, Lc70;->o(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 294
    .line 295
    .line 296
    move-result-object v0

    .line 297
    iget p0, p0, Lcl;->l:I

    .line 298
    .line 299
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 300
    .line 301
    .line 302
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 303
    .line 304
    .line 305
    move-result-object p0

    .line 306
    const-string v0, "BufferedAudioStream"

    .line 307
    .line 308
    invoke-static {v0, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 309
    .line 310
    .line 311
    :cond_c
    return-void

    .line 312
    :pswitch_d
    check-cast p0, Ljava/lang/Runnable;

    .line 313
    .line 314
    invoke-static {v1}, Landroid/os/Process;->setThreadPriority(I)V

    .line 315
    .line 316
    .line 317
    invoke-interface {p0}, Ljava/lang/Runnable;->run()V

    .line 318
    .line 319
    .line 320
    return-void

    .line 321
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_d
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch

    .line 322
    .line 323
    .line 324
    .line 325
    .line 326
    .line 327
    .line 328
    .line 329
    .line 330
    .line 331
    .line 332
    .line 333
    .line 334
    .line 335
    .line 336
    .line 337
    .line 338
    .line 339
    .line 340
    .line 341
    .line 342
    .line 343
    .line 344
    .line 345
    .line 346
    .line 347
    .line 348
    .line 349
    :pswitch_data_1
    .packed-switch 0x0
        :pswitch_7
        :pswitch_6
        :pswitch_6
        :pswitch_6
        :pswitch_6
        :pswitch_6
        :pswitch_6
        :pswitch_7
        :pswitch_7
    .end packed-switch
.end method
