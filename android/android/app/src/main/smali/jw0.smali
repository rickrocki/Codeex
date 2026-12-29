.class public final synthetic Ljw0;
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
    iput-byte p2, p0, Ljw0;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Ljw0;->X:Ljava/lang/Object;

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
    .locals 4

    .line 1
    iget-byte v0, p0, Ljw0;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Ljw0;->X:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p0, Lzb1;

    .line 9
    .line 10
    invoke-interface {p0}, Lzb1;->c()V

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :pswitch_0
    check-cast p0, Lig2;

    .line 15
    .line 16
    iget-object v0, p0, Lig2;->a:Ljava/lang/Object;

    .line 17
    .line 18
    monitor-enter v0

    .line 19
    :try_start_0
    iget-boolean v1, p0, Lig2;->f:Z

    .line 20
    .line 21
    if-nez v1, :cond_1

    .line 22
    .line 23
    iget-object v1, p0, Lig2;->d:Ljava/util/LinkedHashMap;

    .line 24
    .line 25
    invoke-interface {v1}, Ljava/util/Map;->isEmpty()Z

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    if-nez v1, :cond_1

    .line 30
    .line 31
    iget-object v1, p0, Lig2;->c:Lhg2;

    .line 32
    .line 33
    if-nez v1, :cond_0

    .line 34
    .line 35
    iget-object v1, p0, Lig2;->b:Landroid/content/Context;

    .line 36
    .line 37
    new-instance v2, Lhg2;

    .line 38
    .line 39
    invoke-direct {v2, p0, v1}, Lhg2;-><init>(Lig2;Landroid/content/Context;)V

    .line 40
    .line 41
    .line 42
    iput-object v2, p0, Lig2;->c:Lhg2;

    .line 43
    .line 44
    move-object v1, v2

    .line 45
    :cond_0
    invoke-virtual {v1}, Landroid/view/OrientationEventListener;->enable()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 46
    .line 47
    .line 48
    :cond_1
    monitor-exit v0

    .line 49
    return-void

    .line 50
    :catchall_0
    move-exception p0

    .line 51
    monitor-exit v0

    .line 52
    throw p0

    .line 53
    :pswitch_1
    check-cast p0, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;

    .line 54
    .line 55
    invoke-static {p0}, Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;->a(Lcom/oblador/keychain/resultHandler/ResultHandlerInteractiveBiometric;)V

    .line 56
    .line 57
    .line 58
    return-void

    .line 59
    :pswitch_2
    check-cast p0, Lcom/dsh/mobile/RestartModule;

    .line 60
    .line 61
    invoke-static {p0}, Lcom/dsh/mobile/RestartModule;->a(Lcom/dsh/mobile/RestartModule;)V

    .line 62
    .line 63
    .line 64
    return-void

    .line 65
    :pswitch_3
    check-cast p0, Lcom/facebook/react/devsupport/RedBoxDialogSurfaceDelegate;

    .line 66
    .line 67
    invoke-static {p0}, Lcom/facebook/react/devsupport/RedBoxDialogSurfaceDelegate;->b(Lcom/facebook/react/devsupport/RedBoxDialogSurfaceDelegate;)V

    .line 68
    .line 69
    .line 70
    return-void

    .line 71
    :pswitch_4
    check-cast p0, Lcom/facebook/react/packagerconnection/ReconnectingWebSocket;

    .line 72
    .line 73
    invoke-static {p0}, Lcom/facebook/react/packagerconnection/ReconnectingWebSocket;->a(Lcom/facebook/react/packagerconnection/ReconnectingWebSocket;)V

    .line 74
    .line 75
    .line 76
    return-void

    .line 77
    :pswitch_5
    check-cast p0, Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 78
    .line 79
    invoke-static {p0}, Lcom/dsh/mobile/RecentPhotoModule$observer$1;->a(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 80
    .line 81
    .line 82
    return-void

    .line 83
    :pswitch_6
    check-cast p0, Lcom/facebook/react/runtime/ReactSurfaceImpl;

    .line 84
    .line 85
    invoke-static {p0}, Lcom/facebook/react/runtime/ReactSurfaceImpl;->a(Lcom/facebook/react/runtime/ReactSurfaceImpl;)V

    .line 86
    .line 87
    .line 88
    return-void

    .line 89
    :pswitch_7
    check-cast p0, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;

    .line 90
    .line 91
    invoke-static {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;->e(Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilReq;)V

    .line 92
    .line 93
    .line 94
    return-void

    .line 95
    :pswitch_8
    check-cast p0, Lcom/facebook/react/ReactInstanceManager;

    .line 96
    .line 97
    invoke-static {p0}, Lcom/facebook/react/ReactInstanceManager;->b(Lcom/facebook/react/ReactInstanceManager;)V

    .line 98
    .line 99
    .line 100
    return-void

    .line 101
    :pswitch_9
    check-cast p0, Lcom/facebook/react/runtime/ReactInstance;

    .line 102
    .line 103
    invoke-static {p0}, Lcom/facebook/react/runtime/ReactInstance;->a(Lcom/facebook/react/runtime/ReactInstance;)V

    .line 104
    .line 105
    .line 106
    return-void

    .line 107
    :pswitch_a
    check-cast p0, Lcom/facebook/react/ReactDelegate;

    .line 108
    .line 109
    invoke-static {p0}, Lcom/facebook/react/ReactDelegate;->a(Lcom/facebook/react/ReactDelegate;)V

    .line 110
    .line 111
    .line 112
    return-void

    .line 113
    :pswitch_b
    check-cast p0, Lcom/facebook/react/modules/core/ReactChoreographer;

    .line 114
    .line 115
    invoke-static {p0}, Lcom/facebook/react/modules/core/ReactChoreographer;->c(Lcom/facebook/react/modules/core/ReactChoreographer;)V

    .line 116
    .line 117
    .line 118
    return-void

    .line 119
    :pswitch_c
    check-cast p0, Lcom/reactnativegooglesignin/RNGoogleSigninModule;

    .line 120
    .line 121
    invoke-static {p0}, Lcom/reactnativegooglesignin/RNGoogleSigninModule;->e(Lcom/reactnativegooglesignin/RNGoogleSigninModule;)V

    .line 122
    .line 123
    .line 124
    return-void

    .line 125
    :pswitch_d
    check-cast p0, Lr2;

    .line 126
    .line 127
    invoke-static {p0}, Lcom/swmansion/gesturehandler/react/RNGestureHandlerRegistry;->b(Lr2;)V

    .line 128
    .line 129
    .line 130
    return-void

    .line 131
    :pswitch_e
    check-cast p0, Ly52;

    .line 132
    .line 133
    iget-object v0, p0, Ly52;->b0:Landroidx/lifecycle/a;

    .line 134
    .line 135
    iget v1, p0, Ly52;->X:I

    .line 136
    .line 137
    const/4 v2, 0x1

    .line 138
    if-nez v1, :cond_2

    .line 139
    .line 140
    iput-boolean v2, p0, Ly52;->Y:Z

    .line 141
    .line 142
    sget-object v1, Lwk1;->ON_PAUSE:Lwk1;

    .line 143
    .line 144
    invoke-virtual {v0, v1}, Landroidx/lifecycle/a;->e(Lwk1;)V

    .line 145
    .line 146
    .line 147
    :cond_2
    iget v1, p0, Ly52;->W:I

    .line 148
    .line 149
    if-nez v1, :cond_3

    .line 150
    .line 151
    iget-boolean v1, p0, Ly52;->Y:Z

    .line 152
    .line 153
    if-eqz v1, :cond_3

    .line 154
    .line 155
    sget-object v1, Lwk1;->ON_STOP:Lwk1;

    .line 156
    .line 157
    invoke-virtual {v0, v1}, Landroidx/lifecycle/a;->e(Lwk1;)V

    .line 158
    .line 159
    .line 160
    iput-boolean v2, p0, Ly52;->Z:Z

    .line 161
    .line 162
    :cond_3
    return-void

    .line 163
    :pswitch_f
    check-cast p0, Ls42;

    .line 164
    .line 165
    invoke-virtual {p0}, Lk23;->s()V

    .line 166
    .line 167
    .line 168
    return-void

    .line 169
    :pswitch_10
    check-cast p0, Lcom/facebook/react/devsupport/PausedInDebuggerOverlayDialogManager;

    .line 170
    .line 171
    invoke-static {p0}, Lcom/facebook/react/devsupport/PausedInDebuggerOverlayDialogManager;->b(Lcom/facebook/react/devsupport/PausedInDebuggerOverlayDialogManager;)V

    .line 172
    .line 173
    .line 174
    return-void

    .line 175
    :pswitch_11
    check-cast p0, Lcom/swmansion/gesturehandler/core/PanGestureHandler;

    .line 176
    .line 177
    invoke-static {p0}, Lcom/swmansion/gesturehandler/core/PanGestureHandler;->b(Lcom/swmansion/gesturehandler/core/PanGestureHandler;)V

    .line 178
    .line 179
    .line 180
    return-void

    .line 181
    :pswitch_12
    check-cast p0, Ljb2;

    .line 182
    .line 183
    invoke-virtual {p0}, Ljb2;->c()V

    .line 184
    .line 185
    .line 186
    return-void

    .line 187
    :pswitch_13
    check-cast p0, Lsv1;

    .line 188
    .line 189
    :try_start_1
    iget-object v0, p0, Lp50;->a:Landroid/net/ConnectivityManager;

    .line 190
    .line 191
    iget-object v1, p0, Lsv1;->k:Landroid/net/Network;

    .line 192
    .line 193
    invoke-virtual {v0, v1}, Landroid/net/ConnectivityManager;->getNetworkCapabilities(Landroid/net/Network;)Landroid/net/NetworkCapabilities;

    .line 194
    .line 195
    .line 196
    move-result-object v0

    .line 197
    iput-object v0, p0, Lsv1;->l:Landroid/net/NetworkCapabilities;

    .line 198
    .line 199
    invoke-virtual {p0}, Lsv1;->e()V
    :try_end_1
    .catch Ljava/lang/SecurityException; {:try_start_1 .. :try_end_1} :catch_0

    .line 200
    .line 201
    .line 202
    :catch_0
    return-void

    .line 203
    :pswitch_14
    check-cast p0, Lcom/facebook/react/common/futures/SimpleSettableFuture;

    .line 204
    .line 205
    invoke-static {p0}, Lcom/facebook/react/bridge/queue/MessageQueueThreadImpl$Companion;->a(Lcom/facebook/react/common/futures/SimpleSettableFuture;)V

    .line 206
    .line 207
    .line 208
    return-void

    .line 209
    :pswitch_15
    check-cast p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;

    .line 210
    .line 211
    invoke-static {p0}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->c(Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;)V

    .line 212
    .line 213
    .line 214
    return-void

    .line 215
    :pswitch_16
    check-cast p0, Lcom/swmansion/reanimated/css/MainThreadCommandQueue;

    .line 216
    .line 217
    invoke-static {p0}, Lcom/swmansion/reanimated/css/MainThreadCommandQueue;->a(Lcom/swmansion/reanimated/css/MainThreadCommandQueue;)V

    .line 218
    .line 219
    .line 220
    return-void

    .line 221
    :pswitch_17
    check-cast p0, Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;

    .line 222
    .line 223
    invoke-static {p0}, Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;->b(Lcom/swmansion/gesturehandler/core/LongPressGestureHandler;)V

    .line 224
    .line 225
    .line 226
    return-void

    .line 227
    :pswitch_18
    check-cast p0, Lcl1;

    .line 228
    .line 229
    invoke-virtual {p0}, Lcl1;->l()Z

    .line 230
    .line 231
    .line 232
    move-result v0

    .line 233
    if-eqz v0, :cond_6

    .line 234
    .line 235
    invoke-virtual {p0}, Lcl1;->o()V

    .line 236
    .line 237
    .line 238
    iget-object v0, p0, Lcl1;->a0:Ljava/lang/Object;

    .line 239
    .line 240
    check-cast v0, Landroidx/camera/lifecycle/a;

    .line 241
    .line 242
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 243
    .line 244
    .line 245
    iget-object p0, p0, Lcl1;->d0:Ljava/lang/Object;

    .line 246
    .line 247
    check-cast p0, Ljava/util/HashSet;

    .line 248
    .line 249
    iget-object v1, v0, Landroidx/camera/lifecycle/a;->a:Ljava/lang/Object;

    .line 250
    .line 251
    monitor-enter v1

    .line 252
    :try_start_2
    invoke-interface {p0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 253
    .line 254
    .line 255
    move-result-object p0

    .line 256
    :cond_4
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 257
    .line 258
    .line 259
    move-result v2

    .line 260
    if-eqz v2, :cond_5

    .line 261
    .line 262
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 263
    .line 264
    .line 265
    move-result-object v2

    .line 266
    check-cast v2, Lue;

    .line 267
    .line 268
    iget-object v3, v0, Landroidx/camera/lifecycle/a;->b:Ljava/util/HashMap;

    .line 269
    .line 270
    invoke-virtual {v3, v2}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 271
    .line 272
    .line 273
    move-result v3

    .line 274
    if-eqz v3, :cond_4

    .line 275
    .line 276
    iget-object v3, v0, Landroidx/camera/lifecycle/a;->b:Ljava/util/HashMap;

    .line 277
    .line 278
    invoke-virtual {v3, v2}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 279
    .line 280
    .line 281
    move-result-object v2

    .line 282
    check-cast v2, Landroidx/camera/lifecycle/LifecycleCamera;

    .line 283
    .line 284
    invoke-virtual {v0, v2}, Landroidx/camera/lifecycle/a;->k(Landroidx/camera/lifecycle/LifecycleCamera;)V

    .line 285
    .line 286
    .line 287
    goto :goto_0

    .line 288
    :cond_5
    monitor-exit v1

    .line 289
    goto :goto_2

    .line 290
    :goto_1
    monitor-exit v1
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 291
    throw p0

    .line 292
    :catchall_1
    move-exception p0

    .line 293
    goto :goto_1

    .line 294
    :cond_6
    :goto_2
    return-void

    .line 295
    :pswitch_19
    check-cast p0, Lcom/facebook/react/modules/core/JavaTimerManager;

    .line 296
    .line 297
    invoke-static {p0}, Lcom/facebook/react/modules/core/JavaTimerManager;->d(Lcom/facebook/react/modules/core/JavaTimerManager;)V

    .line 298
    .line 299
    .line 300
    return-void

    .line 301
    :pswitch_1a
    check-cast p0, Lqb1;

    .line 302
    .line 303
    iget-object v0, p0, Lqb1;->s0:Ljava/lang/Object;

    .line 304
    .line 305
    monitor-enter v0

    .line 306
    const/4 v1, 0x0

    .line 307
    :try_start_3
    iput-object v1, p0, Lqb1;->u0:Lpb1;

    .line 308
    .line 309
    iget-object v2, p0, Lqb1;->t0:Lcd1;

    .line 310
    .line 311
    if-eqz v2, :cond_7

    .line 312
    .line 313
    iput-object v1, p0, Lqb1;->t0:Lcd1;

    .line 314
    .line 315
    invoke-virtual {p0, v2}, Lqb1;->f(Lcd1;)V

    .line 316
    .line 317
    .line 318
    :cond_7
    monitor-exit v0

    .line 319
    return-void

    .line 320
    :goto_3
    monitor-exit v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 321
    throw p0

    .line 322
    :catchall_2
    move-exception p0

    .line 323
    goto :goto_3

    .line 324
    :pswitch_1b
    check-cast p0, Lcom/swmansion/gesturehandler/core/HoverGestureHandler;

    .line 325
    .line 326
    invoke-static {p0}, Lcom/swmansion/gesturehandler/core/HoverGestureHandler;->b(Lcom/swmansion/gesturehandler/core/HoverGestureHandler;)V

    .line 327
    .line 328
    .line 329
    return-void

    .line 330
    :pswitch_1c
    check-cast p0, Landroidx/fragment/app/x;

    .line 331
    .line 332
    iget-object p0, p0, Landroidx/fragment/app/x;->n:Ljava/util/ArrayList;

    .line 333
    .line 334
    invoke-virtual {p0}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 335
    .line 336
    .line 337
    move-result-object p0

    .line 338
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 339
    .line 340
    .line 341
    move-result v0

    .line 342
    if-nez v0, :cond_8

    .line 343
    .line 344
    return-void

    .line 345
    :cond_8
    invoke-static {p0}, Lo50;->k(Ljava/util/Iterator;)Ljava/lang/ClassCastException;

    .line 346
    .line 347
    .line 348
    move-result-object p0

    .line 349
    throw p0

    .line 350
    nop

    .line 351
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
