.class public final synthetic Lpm2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lpm2;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lpm2;->X:Ljava/lang/Object;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 8

    .line 1
    iget-byte v0, p0, Lpm2;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x0

    .line 5
    iget-object p0, p0, Lpm2;->X:Ljava/lang/Object;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    check-cast p0, Lfd3;

    .line 11
    .line 12
    iget-object v0, p0, Lfd3;->d0:Lxt2;

    .line 13
    .line 14
    invoke-virtual {v0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    check-cast v0, Lbu1;

    .line 19
    .line 20
    iget-object p0, p0, Lfd3;->c0:Ljava/util/concurrent/atomic/AtomicReference;

    .line 21
    .line 22
    invoke-virtual {p0}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    invoke-virtual {v0, p0}, Landroidx/lifecycle/b;->j(Ljava/lang/Object;)V

    .line 27
    .line 28
    .line 29
    return-void

    .line 30
    :pswitch_0
    check-cast p0, Lf83;

    .line 31
    .line 32
    iget-boolean v0, p0, Lf83;->h0:Z

    .line 33
    .line 34
    if-eqz v0, :cond_1

    .line 35
    .line 36
    iput-boolean v2, p0, Lf83;->h0:Z

    .line 37
    .line 38
    iget-object p0, p0, Lf83;->k0:Lnu0;

    .line 39
    .line 40
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 41
    .line 42
    .line 43
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 44
    .line 45
    move-object v2, p0

    .line 46
    check-cast v2, Lgq2;

    .line 47
    .line 48
    invoke-static {}, Lny3;->a()V

    .line 49
    .line 50
    .line 51
    invoke-virtual {v2}, Lk23;->e()Lgt;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    if-eqz p0, :cond_1

    .line 56
    .line 57
    const-string p0, "StreamSharing"

    .line 58
    .line 59
    const-string v0, "StreamSharing.Control updateConfigAndOutput"

    .line 60
    .line 61
    invoke-static {p0, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 62
    .line 63
    .line 64
    invoke-virtual {v2}, Lk23;->g()Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object v3

    .line 68
    invoke-virtual {v2}, Lk23;->l()Lgt;

    .line 69
    .line 70
    .line 71
    move-result-object p0

    .line 72
    if-nez p0, :cond_0

    .line 73
    .line 74
    :goto_0
    move-object v4, v1

    .line 75
    goto :goto_1

    .line 76
    :cond_0
    invoke-virtual {v2}, Lk23;->l()Lgt;

    .line 77
    .line 78
    .line 79
    move-result-object p0

    .line 80
    invoke-interface {p0}, Lgt;->s()Ldt;

    .line 81
    .line 82
    .line 83
    move-result-object p0

    .line 84
    invoke-interface {p0}, Ldt;->r()Ljava/lang/String;

    .line 85
    .line 86
    .line 87
    move-result-object v1

    .line 88
    goto :goto_0

    .line 89
    :goto_1
    iget-object v5, v2, Lk23;->i:Lm33;

    .line 90
    .line 91
    iget-object v6, v2, Lk23;->j:Lqf;

    .line 92
    .line 93
    invoke-static {v6}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    iget-object v7, v2, Lk23;->k:Lqf;

    .line 97
    .line 98
    invoke-virtual/range {v2 .. v7}, Lgq2;->N(Ljava/lang/String;Ljava/lang/String;Lm33;Lqf;Lqf;)V

    .line 99
    .line 100
    .line 101
    invoke-virtual {v2}, Lk23;->s()V

    .line 102
    .line 103
    .line 104
    iget-object p0, v2, Lgq2;->w:Lf83;

    .line 105
    .line 106
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 107
    .line 108
    .line 109
    invoke-static {}, Lny3;->a()V

    .line 110
    .line 111
    .line 112
    iget-object v0, p0, Lf83;->W:Ljava/util/HashSet;

    .line 113
    .line 114
    invoke-virtual {v0}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 115
    .line 116
    .line 117
    move-result-object v0

    .line 118
    :goto_2
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 119
    .line 120
    .line 121
    move-result v1

    .line 122
    if-eqz v1, :cond_1

    .line 123
    .line 124
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 125
    .line 126
    .line 127
    move-result-object v1

    .line 128
    check-cast v1, Lk23;

    .line 129
    .line 130
    invoke-virtual {p0, v1}, Lf83;->d(Lk23;)V

    .line 131
    .line 132
    .line 133
    goto :goto_2

    .line 134
    :cond_1
    return-void

    .line 135
    :pswitch_1
    check-cast p0, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;

    .line 136
    .line 137
    invoke-static {p0}, Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;->d(Lcom/facebook/react/fabric/ViewTransitionSnapshotManager;)V

    .line 138
    .line 139
    .line 140
    return-void

    .line 141
    :pswitch_2
    check-cast p0, Lbn0;

    .line 142
    .line 143
    invoke-static {p0}, Lcom/facebook/react/uimanager/ViewManagerRegistry;->f(Lbn0;)V

    .line 144
    .line 145
    .line 146
    return-void

    .line 147
    :pswitch_3
    check-cast p0, La73;

    .line 148
    .line 149
    invoke-static {p0}, Lcom/facebook/react/uimanager/ViewManagerRegistry;->a(La73;)V

    .line 150
    .line 151
    .line 152
    return-void

    .line 153
    :pswitch_4
    check-cast p0, La73;

    .line 154
    .line 155
    invoke-static {p0}, Lcom/facebook/react/uimanager/ViewManagerRegistry;->d(La73;)V

    .line 156
    .line 157
    .line 158
    return-void

    .line 159
    :pswitch_5
    check-cast p0, Lt53;

    .line 160
    .line 161
    iget-object p0, p0, Lt53;->i:Lcn;

    .line 162
    .line 163
    invoke-virtual {p0, v1}, Lcn;->b(Ljava/lang/Object;)Z

    .line 164
    .line 165
    .line 166
    return-void

    .line 167
    :pswitch_6
    check-cast p0, Lj53;

    .line 168
    .line 169
    invoke-virtual {p0}, Lk23;->s()V

    .line 170
    .line 171
    .line 172
    return-void

    .line 173
    :pswitch_7
    check-cast p0, [Ljava/lang/Runnable;

    .line 174
    .line 175
    invoke-static {p0}, Lcom/swmansion/reanimated/Utils;->a([Ljava/lang/Runnable;)V

    .line 176
    .line 177
    .line 178
    return-void

    .line 179
    :pswitch_8
    check-cast p0, Ljava/util/concurrent/ExecutorService;

    .line 180
    .line 181
    invoke-interface {p0}, Ljava/util/concurrent/ExecutorService;->shutdownNow()Ljava/util/List;

    .line 182
    .line 183
    .line 184
    const-wide/16 v0, 0x1

    .line 185
    .line 186
    sget-object v2, Ljava/util/concurrent/TimeUnit;->SECONDS:Ljava/util/concurrent/TimeUnit;

    .line 187
    .line 188
    invoke-interface {p0, v0, v1, v2}, Ljava/util/concurrent/ExecutorService;->awaitTermination(JLjava/util/concurrent/TimeUnit;)Z

    .line 189
    .line 190
    .line 191
    return-void

    .line 192
    :pswitch_9
    check-cast p0, Landroid/os/HandlerThread;

    .line 193
    .line 194
    invoke-virtual {p0}, Landroid/os/HandlerThread;->quit()Z

    .line 195
    .line 196
    .line 197
    const-wide/16 v0, 0x3e8

    .line 198
    .line 199
    invoke-virtual {p0, v0, v1}, Ljava/lang/Thread;->join(J)V

    .line 200
    .line 201
    .line 202
    return-void

    .line 203
    :pswitch_a
    check-cast p0, Lcom/dsh/mobile/ThemeRevealModule;

    .line 204
    .line 205
    invoke-static {p0}, Lcom/dsh/mobile/ThemeRevealModule;->f(Lcom/dsh/mobile/ThemeRevealModule;)V

    .line 206
    .line 207
    .line 208
    return-void

    .line 209
    :pswitch_b
    check-cast p0, Lcom/dsh/mobile/TextSelectionClearModule;

    .line 210
    .line 211
    invoke-static {p0}, Lcom/dsh/mobile/TextSelectionClearModule;->a(Lcom/dsh/mobile/TextSelectionClearModule;)V

    .line 212
    .line 213
    .line 214
    return-void

    .line 215
    :pswitch_c
    check-cast p0, Lcom/dsh/mobile/UploadJob;

    .line 216
    .line 217
    invoke-static {p0}, Lcom/dsh/mobile/TaskKeepAliveService;->q(Lcom/dsh/mobile/UploadJob;)V

    .line 218
    .line 219
    .line 220
    return-void

    .line 221
    :pswitch_d
    check-cast p0, Lcom/swmansion/gesturehandler/core/TapGestureHandler;

    .line 222
    .line 223
    invoke-static {p0}, Lcom/swmansion/gesturehandler/core/TapGestureHandler;->b(Lcom/swmansion/gesturehandler/core/TapGestureHandler;)V

    .line 224
    .line 225
    .line 226
    return-void

    .line 227
    :pswitch_e
    check-cast p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;

    .line 228
    .line 229
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->p(Lcom/swmansion/enriched/markdown/segments/TableContainerView;)V

    .line 230
    .line 231
    .line 232
    return-void

    .line 233
    :pswitch_f
    check-cast p0, Lu80;

    .line 234
    .line 235
    invoke-virtual {p0}, Lu80;->b()V

    .line 236
    .line 237
    .line 238
    return-void

    .line 239
    :pswitch_10
    check-cast p0, Lpe;

    .line 240
    .line 241
    iget-object p0, p0, Lpe;->Z:Ljava/lang/Object;

    .line 242
    .line 243
    check-cast p0, Lri0;

    .line 244
    .line 245
    if-eqz p0, :cond_2

    .line 246
    .line 247
    invoke-virtual {p0}, Ljava/util/AbstractMap;->values()Ljava/util/Collection;

    .line 248
    .line 249
    .line 250
    move-result-object p0

    .line 251
    invoke-interface {p0}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 252
    .line 253
    .line 254
    move-result-object p0

    .line 255
    :goto_3
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 256
    .line 257
    .line 258
    move-result v0

    .line 259
    if-eqz v0, :cond_2

    .line 260
    .line 261
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 262
    .line 263
    .line 264
    move-result-object v0

    .line 265
    check-cast v0, Lts2;

    .line 266
    .line 267
    invoke-virtual {v0}, Lts2;->c()V

    .line 268
    .line 269
    .line 270
    goto :goto_3

    .line 271
    :cond_2
    return-void

    .line 272
    :pswitch_11
    check-cast p0, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;

    .line 273
    .line 274
    invoke-static {p0}, Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;->b(Lcom/facebook/react/fabric/mounting/SurfaceMountingManager;)V

    .line 275
    .line 276
    .line 277
    return-void

    .line 278
    :pswitch_12
    check-cast p0, Lzc0;

    .line 279
    .line 280
    invoke-virtual {p0}, Lzc0;->b()V

    .line 281
    .line 282
    .line 283
    return-void

    .line 284
    :pswitch_13
    check-cast p0, Lvd1;

    .line 285
    .line 286
    invoke-virtual {p0}, Lzc0;->a()V

    .line 287
    .line 288
    .line 289
    return-void

    .line 290
    :pswitch_14
    check-cast p0, Lcom/dsh/mobile/StreamModule;

    .line 291
    .line 292
    invoke-static {p0}, Lcom/dsh/mobile/StreamModule;->e(Lcom/dsh/mobile/StreamModule;)V

    .line 293
    .line 294
    .line 295
    return-void

    .line 296
    :pswitch_15
    check-cast p0, Lcom/dsh/mobile/StartupModule;

    .line 297
    .line 298
    invoke-static {p0}, Lcom/dsh/mobile/StartupModule;->a(Lcom/dsh/mobile/StartupModule;)V

    .line 299
    .line 300
    .line 301
    return-void

    .line 302
    :pswitch_16
    check-cast p0, Landroid/view/View;

    .line 303
    .line 304
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 305
    .line 306
    .line 307
    move-result-object v0

    .line 308
    const-string v1, "input_method"

    .line 309
    .line 310
    invoke-virtual {v0, v1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 311
    .line 312
    .line 313
    move-result-object v0

    .line 314
    check-cast v0, Landroid/view/inputmethod/InputMethodManager;

    .line 315
    .line 316
    invoke-virtual {v0, p0, v2}, Landroid/view/inputmethod/InputMethodManager;->showSoftInput(Landroid/view/View;I)Z

    .line 317
    .line 318
    .line 319
    return-void

    .line 320
    :pswitch_17
    check-cast p0, Leo2;

    .line 321
    .line 322
    iget-object p0, p0, Leo2;->X:Ljava/lang/Object;

    .line 323
    .line 324
    check-cast p0, Lqc;

    .line 325
    .line 326
    const/4 v0, 0x1

    .line 327
    iput-boolean v0, p0, Lqc;->p:Z

    .line 328
    .line 329
    iget v0, p0, Lqc;->A:I

    .line 330
    .line 331
    const/4 v1, 0x2

    .line 332
    if-ne v0, v1, :cond_3

    .line 333
    .line 334
    invoke-virtual {p0}, Lqc;->d()V

    .line 335
    .line 336
    .line 337
    :cond_3
    return-void

    .line 338
    nop

    .line 339
    :pswitch_data_0
    .packed-switch 0x0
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
