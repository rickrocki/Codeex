.class public final synthetic Lv5;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Lhd1;Lag3;)V
    .locals 1

    .line 13
    const/16 v0, 0x16

    iput-byte v0, p0, Lv5;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lv5;->Y:Ljava/lang/Object;

    iput-object p2, p0, Lv5;->X:Ljava/lang/Object;

    return-void
.end method

.method public synthetic constructor <init>(Lhx0;Landroid/view/View;Landroid/graphics/Rect;)V
    .locals 0

    .line 1
    const/16 p1, 0x10

    .line 2
    .line 3
    iput-byte p1, p0, Lv5;->W:B

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    iput-object p2, p0, Lv5;->X:Ljava/lang/Object;

    .line 9
    .line 10
    iput-object p3, p0, Lv5;->Y:Ljava/lang/Object;

    .line 11
    .line 12
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 14
    iput-byte p3, p0, Lv5;->W:B

    iput-object p1, p0, Lv5;->X:Ljava/lang/Object;

    iput-object p2, p0, Lv5;->Y:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method private final a()V
    .locals 6

    .line 1
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lzc0;

    .line 4
    .line 5
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p0, Ljava/lang/String;

    .line 8
    .line 9
    :try_start_0
    iget-object v1, v0, Lzc0;->e:Lfn;

    .line 10
    .line 11
    invoke-virtual {v1}, Lfn;->get()Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    const-string v1, "Surface terminated"

    .line 15
    .line 16
    sget-object v2, Lzc0;->m:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 17
    .line 18
    invoke-virtual {v2}, Ljava/util/concurrent/atomic/AtomicInteger;->decrementAndGet()I

    .line 19
    .line 20
    .line 21
    move-result v2

    .line 22
    sget-object v3, Lzc0;->l:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 23
    .line 24
    invoke-virtual {v3}, Ljava/util/concurrent/atomic/AtomicInteger;->get()I

    .line 25
    .line 26
    .line 27
    move-result v3

    .line 28
    invoke-virtual {v0, v2, v3, v1}, Lzc0;->e(IILjava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 29
    .line 30
    .line 31
    return-void

    .line 32
    :catch_0
    move-exception v1

    .line 33
    const-string v2, "DeferrableSurface"

    .line 34
    .line 35
    new-instance v3, Ljava/lang/StringBuilder;

    .line 36
    .line 37
    const-string v4, "Unexpected surface termination for "

    .line 38
    .line 39
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    const-string v4, "\nStack Trace:\n"

    .line 46
    .line 47
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 54
    .line 55
    .line 56
    move-result-object p0

    .line 57
    invoke-static {v2, p0}, Lzi3;->c(Ljava/lang/String;Ljava/lang/String;)V

    .line 58
    .line 59
    .line 60
    iget-object p0, v0, Lzc0;->a:Ljava/lang/Object;

    .line 61
    .line 62
    monitor-enter p0

    .line 63
    :try_start_1
    new-instance v2, Ljava/lang/IllegalArgumentException;

    .line 64
    .line 65
    const-string v3, "DeferrableSurface %s [closed: %b, use_count: %s] terminated with unexpected exception."

    .line 66
    .line 67
    iget-boolean v4, v0, Lzc0;->c:Z

    .line 68
    .line 69
    invoke-static {v4}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 70
    .line 71
    .line 72
    move-result-object v4

    .line 73
    iget v5, v0, Lzc0;->b:I

    .line 74
    .line 75
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 76
    .line 77
    .line 78
    move-result-object v5

    .line 79
    filled-new-array {v0, v4, v5}, [Ljava/lang/Object;

    .line 80
    .line 81
    .line 82
    move-result-object v0

    .line 83
    invoke-static {v3, v0}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 84
    .line 85
    .line 86
    move-result-object v0

    .line 87
    invoke-direct {v2, v0, v1}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 88
    .line 89
    .line 90
    throw v2

    .line 91
    :goto_0
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 92
    throw v0

    .line 93
    :catchall_0
    move-exception v0

    .line 94
    goto :goto_0
.end method


# virtual methods
.method public final run()V
    .locals 8

    .line 1
    iget-byte v0, p0, Lv5;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x2

    .line 5
    const/4 v3, 0x0

    .line 6
    const/4 v4, 0x1

    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast v0, Lzj2;

    .line 13
    .line 14
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 15
    .line 16
    check-cast p0, Lzl0;

    .line 17
    .line 18
    invoke-static {p0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    new-instance v1, Lm6;

    .line 22
    .line 23
    const/16 v2, 0x19

    .line 24
    .line 25
    invoke-direct {v1, p0, v2}, Lm6;-><init>(Ljava/lang/Object;B)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {v0, v1}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 29
    .line 30
    .line 31
    return-void

    .line 32
    :pswitch_0
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 33
    .line 34
    check-cast v0, Lbm0;

    .line 35
    .line 36
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 37
    .line 38
    check-cast p0, Lsl0;

    .line 39
    .line 40
    iget-object v0, v0, Lbm0;->m:Ljava/util/HashSet;

    .line 41
    .line 42
    invoke-virtual {v0, p0}, Ljava/util/HashSet;->remove(Ljava/lang/Object;)Z

    .line 43
    .line 44
    .line 45
    return-void

    .line 46
    :pswitch_1
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 47
    .line 48
    check-cast v0, Lqi0;

    .line 49
    .line 50
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 51
    .line 52
    check-cast p0, Lxs2;

    .line 53
    .line 54
    iget-object v1, v0, Lqi0;->c:Ly21;

    .line 55
    .line 56
    new-instance v3, Lew;

    .line 57
    .line 58
    invoke-direct {v3, v0, p0, v2}, Lew;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 59
    .line 60
    .line 61
    invoke-virtual {p0, v1, v3}, Lxs2;->e(Ly21;Lz50;)Landroid/view/Surface;

    .line 62
    .line 63
    .line 64
    move-result-object v1

    .line 65
    iget-object v2, v0, Lqi0;->a:Loi0;

    .line 66
    .line 67
    invoke-virtual {v2, v1}, Lyz1;->g(Landroid/view/Surface;)V

    .line 68
    .line 69
    .line 70
    iget-object v0, v0, Lqi0;->g:Ljava/util/LinkedHashMap;

    .line 71
    .line 72
    invoke-interface {v0, p0, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 73
    .line 74
    .line 75
    return-void

    .line 76
    :pswitch_2
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 77
    .line 78
    check-cast v0, Lqi0;

    .line 79
    .line 80
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 81
    .line 82
    check-cast p0, Lct2;

    .line 83
    .line 84
    new-instance v1, Landroid/graphics/SurfaceTexture;

    .line 85
    .line 86
    iget-object v2, v0, Lqi0;->a:Loi0;

    .line 87
    .line 88
    iget-boolean v3, p0, Lct2;->f:Z

    .line 89
    .line 90
    iget-object v5, p0, Lct2;->b:Landroid/util/Size;

    .line 91
    .line 92
    iget-object v6, v2, Lyz1;->a:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 93
    .line 94
    invoke-static {v6, v4}, Ld01;->d(Ljava/util/concurrent/atomic/AtomicBoolean;Z)V

    .line 95
    .line 96
    .line 97
    iget-object v4, v2, Lyz1;->c:Ljava/lang/Thread;

    .line 98
    .line 99
    invoke-static {v4}, Ld01;->c(Ljava/lang/Thread;)V

    .line 100
    .line 101
    .line 102
    if-eqz v3, :cond_0

    .line 103
    .line 104
    iget v2, v2, Loi0;->n:I

    .line 105
    .line 106
    goto :goto_0

    .line 107
    :cond_0
    iget v2, v2, Loi0;->o:I

    .line 108
    .line 109
    :goto_0
    invoke-direct {v1, v2}, Landroid/graphics/SurfaceTexture;-><init>(I)V

    .line 110
    .line 111
    .line 112
    invoke-virtual {v5}, Landroid/util/Size;->getWidth()I

    .line 113
    .line 114
    .line 115
    move-result v2

    .line 116
    invoke-virtual {v5}, Landroid/util/Size;->getHeight()I

    .line 117
    .line 118
    .line 119
    move-result v4

    .line 120
    invoke-virtual {v1, v2, v4}, Landroid/graphics/SurfaceTexture;->setDefaultBufferSize(II)V

    .line 121
    .line 122
    .line 123
    new-instance v2, Landroid/view/Surface;

    .line 124
    .line 125
    invoke-direct {v2, v1}, Landroid/view/Surface;-><init>(Landroid/graphics/SurfaceTexture;)V

    .line 126
    .line 127
    .line 128
    sget-object v4, Lqi0;->j:Lra0;

    .line 129
    .line 130
    invoke-virtual {v4}, Ljava/lang/ThreadLocal;->get()Ljava/lang/Object;

    .line 131
    .line 132
    .line 133
    move-result-object v4

    .line 134
    check-cast v4, Ljava/util/Map;

    .line 135
    .line 136
    invoke-static {v4}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 137
    .line 138
    .line 139
    check-cast v4, Ljava/util/Map;

    .line 140
    .line 141
    invoke-interface {v4, v1, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 142
    .line 143
    .line 144
    iget-object v4, v0, Lqi0;->c:Ly21;

    .line 145
    .line 146
    new-instance v5, Lpi0;

    .line 147
    .line 148
    invoke-direct {v5, v0, v1, v2}, Lpi0;-><init>(Lqi0;Landroid/graphics/SurfaceTexture;Landroid/view/Surface;)V

    .line 149
    .line 150
    .line 151
    invoke-virtual {p0, v2, v4, v5}, Lct2;->a(Landroid/view/Surface;Ljava/util/concurrent/Executor;Lz50;)V

    .line 152
    .line 153
    .line 154
    if-eqz v3, :cond_1

    .line 155
    .line 156
    iput-object v1, v0, Lqi0;->h:Landroid/graphics/SurfaceTexture;

    .line 157
    .line 158
    goto :goto_1

    .line 159
    :cond_1
    iput-object v1, v0, Lqi0;->i:Landroid/graphics/SurfaceTexture;

    .line 160
    .line 161
    iget-object p0, v0, Lqi0;->d:Landroid/os/Handler;

    .line 162
    .line 163
    invoke-virtual {v1, v0, p0}, Landroid/graphics/SurfaceTexture;->setOnFrameAvailableListener(Landroid/graphics/SurfaceTexture$OnFrameAvailableListener;Landroid/os/Handler;)V

    .line 164
    .line 165
    .line 166
    :goto_1
    return-void

    .line 167
    :pswitch_3
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 168
    .line 169
    check-cast v0, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 170
    .line 171
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 172
    .line 173
    check-cast p0, Ljb2;

    .line 174
    .line 175
    invoke-static {v0, p0}, Lcom/dsh/mobile/DownloaderModule;->c(Ljava/util/concurrent/atomic/AtomicBoolean;Ljb2;)V

    .line 176
    .line 177
    .line 178
    return-void

    .line 179
    :pswitch_4
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 180
    .line 181
    check-cast v0, Lcom/facebook/react/devsupport/DevSupportManagerBase;

    .line 182
    .line 183
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 184
    .line 185
    check-cast p0, Lcom/facebook/react/devsupport/interfaces/PackagerStatusCallback;

    .line 186
    .line 187
    invoke-static {v0, p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->h(Lcom/facebook/react/devsupport/DevSupportManagerBase;Lcom/facebook/react/devsupport/interfaces/PackagerStatusCallback;)V

    .line 188
    .line 189
    .line 190
    return-void

    .line 191
    :pswitch_5
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 192
    .line 193
    check-cast v0, Ljava/lang/Exception;

    .line 194
    .line 195
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 196
    .line 197
    check-cast p0, Lcom/facebook/react/devsupport/DevSupportManagerBase;

    .line 198
    .line 199
    invoke-static {v0, p0}, Lcom/facebook/react/devsupport/DevSupportManagerBase;->A(Ljava/lang/Exception;Lcom/facebook/react/devsupport/DevSupportManagerBase;)V

    .line 200
    .line 201
    .line 202
    return-void

    .line 203
    :pswitch_6
    iget-object v0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 204
    .line 205
    check-cast v0, Lhd1;

    .line 206
    .line 207
    iget-object p0, p0, Lv5;->X:Ljava/lang/Object;

    .line 208
    .line 209
    check-cast p0, Lag3;

    .line 210
    .line 211
    invoke-interface {v0, p0}, Lhd1;->b(Lid1;)V

    .line 212
    .line 213
    .line 214
    return-void

    .line 215
    :pswitch_7
    invoke-direct {p0}, Lv5;->a()V

    .line 216
    .line 217
    .line 218
    return-void

    .line 219
    :pswitch_8
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 220
    .line 221
    check-cast v0, Lvc0;

    .line 222
    .line 223
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 224
    .line 225
    check-cast p0, Lct2;

    .line 226
    .line 227
    new-instance v1, Landroid/graphics/SurfaceTexture;

    .line 228
    .line 229
    iget-object v2, v0, Lvc0;->a:Lyz1;

    .line 230
    .line 231
    iget-object v3, v2, Lyz1;->a:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 232
    .line 233
    invoke-static {v3, v4}, Ld01;->d(Ljava/util/concurrent/atomic/AtomicBoolean;Z)V

    .line 234
    .line 235
    .line 236
    iget-object v3, v2, Lyz1;->c:Ljava/lang/Thread;

    .line 237
    .line 238
    invoke-static {v3}, Ld01;->c(Ljava/lang/Thread;)V

    .line 239
    .line 240
    .line 241
    iget v2, v2, Lyz1;->m:I

    .line 242
    .line 243
    invoke-direct {v1, v2}, Landroid/graphics/SurfaceTexture;-><init>(I)V

    .line 244
    .line 245
    .line 246
    iget-object v2, p0, Lct2;->b:Landroid/util/Size;

    .line 247
    .line 248
    invoke-virtual {v2}, Landroid/util/Size;->getWidth()I

    .line 249
    .line 250
    .line 251
    move-result v3

    .line 252
    invoke-virtual {v2}, Landroid/util/Size;->getHeight()I

    .line 253
    .line 254
    .line 255
    move-result v2

    .line 256
    invoke-virtual {v1, v3, v2}, Landroid/graphics/SurfaceTexture;->setDefaultBufferSize(II)V

    .line 257
    .line 258
    .line 259
    new-instance v2, Landroid/view/Surface;

    .line 260
    .line 261
    invoke-direct {v2, v1}, Landroid/view/Surface;-><init>(Landroid/graphics/SurfaceTexture;)V

    .line 262
    .line 263
    .line 264
    sget-object v3, Lvc0;->k:Lra0;

    .line 265
    .line 266
    invoke-virtual {v3}, Ljava/lang/ThreadLocal;->get()Ljava/lang/Object;

    .line 267
    .line 268
    .line 269
    move-result-object v3

    .line 270
    check-cast v3, Ljava/util/Map;

    .line 271
    .line 272
    invoke-static {v3}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 273
    .line 274
    .line 275
    check-cast v3, Ljava/util/Map;

    .line 276
    .line 277
    invoke-interface {v3, v1, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 278
    .line 279
    .line 280
    iget-object v3, v0, Lvc0;->c:Ly21;

    .line 281
    .line 282
    new-instance v4, Lql;

    .line 283
    .line 284
    const/4 v5, 0x4

    .line 285
    invoke-direct {v4, v0, p0, v5}, Lql;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 286
    .line 287
    .line 288
    invoke-virtual {p0, v3, v4}, Lct2;->b(Ljava/util/concurrent/Executor;Lbt2;)V

    .line 289
    .line 290
    .line 291
    new-instance v4, Luc0;

    .line 292
    .line 293
    invoke-direct {v4, v0, p0, v1, v2}, Luc0;-><init>(Lvc0;Lct2;Landroid/graphics/SurfaceTexture;Landroid/view/Surface;)V

    .line 294
    .line 295
    .line 296
    invoke-virtual {p0, v2, v3, v4}, Lct2;->a(Landroid/view/Surface;Ljava/util/concurrent/Executor;Lz50;)V

    .line 297
    .line 298
    .line 299
    iget-object p0, v0, Lvc0;->d:Landroid/os/Handler;

    .line 300
    .line 301
    invoke-virtual {v1, v0, p0}, Landroid/graphics/SurfaceTexture;->setOnFrameAvailableListener(Landroid/graphics/SurfaceTexture$OnFrameAvailableListener;Landroid/os/Handler;)V

    .line 302
    .line 303
    .line 304
    return-void

    .line 305
    :pswitch_9
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 306
    .line 307
    check-cast v0, Lvc0;

    .line 308
    .line 309
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 310
    .line 311
    check-cast p0, Lxs2;

    .line 312
    .line 313
    iget-object v1, v0, Lvc0;->c:Ly21;

    .line 314
    .line 315
    new-instance v2, Lew;

    .line 316
    .line 317
    invoke-direct {v2, v0, p0, v4}, Lew;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 318
    .line 319
    .line 320
    invoke-virtual {p0, v1, v2}, Lxs2;->e(Ly21;Lz50;)Landroid/view/Surface;

    .line 321
    .line 322
    .line 323
    move-result-object v1

    .line 324
    iget-object v2, v0, Lvc0;->a:Lyz1;

    .line 325
    .line 326
    invoke-virtual {v2, v1}, Lyz1;->g(Landroid/view/Surface;)V

    .line 327
    .line 328
    .line 329
    iget-object v0, v0, Lvc0;->h:Ljava/util/LinkedHashMap;

    .line 330
    .line 331
    invoke-interface {v0, p0, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 332
    .line 333
    .line 334
    return-void

    .line 335
    :pswitch_a
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 336
    .line 337
    check-cast v0, Lvc0;

    .line 338
    .line 339
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 340
    .line 341
    check-cast p0, Lee;

    .line 342
    .line 343
    iget-object v0, v0, Lvc0;->j:Ljava/util/ArrayList;

    .line 344
    .line 345
    invoke-virtual {v0, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 346
    .line 347
    .line 348
    return-void

    .line 349
    :pswitch_b
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 350
    .line 351
    check-cast v0, Landroidx/fragment/app/g;

    .line 352
    .line 353
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 354
    .line 355
    check-cast p0, Landroid/view/ViewGroup;

    .line 356
    .line 357
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 358
    .line 359
    .line 360
    iget-object v0, v0, Landroidx/fragment/app/g;->c:Ljava/util/ArrayList;

    .line 361
    .line 362
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 363
    .line 364
    .line 365
    move-result v2

    .line 366
    :cond_2
    :goto_2
    if-ge v1, v2, :cond_3

    .line 367
    .line 368
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 369
    .line 370
    .line 371
    move-result-object v3

    .line 372
    add-int/lit8 v1, v1, 0x1

    .line 373
    .line 374
    check-cast v3, Lqc0;

    .line 375
    .line 376
    iget-object v3, v3, Landroidx/fragment/app/f;->a:Landroidx/fragment/app/e0;

    .line 377
    .line 378
    iget-object v4, v3, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 379
    .line 380
    invoke-virtual {v4}, Landroidx/fragment/app/Fragment;->getView()Landroid/view/View;

    .line 381
    .line 382
    .line 383
    move-result-object v4

    .line 384
    if-eqz v4, :cond_2

    .line 385
    .line 386
    iget v3, v3, Landroidx/fragment/app/e0;->a:I

    .line 387
    .line 388
    invoke-static {v3, v4, p0}, Lo50;->a(ILandroid/view/View;Landroid/view/ViewGroup;)V

    .line 389
    .line 390
    .line 391
    goto :goto_2

    .line 392
    :cond_3
    return-void

    .line 393
    :pswitch_c
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 394
    .line 395
    check-cast v0, Landroid/view/View;

    .line 396
    .line 397
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 398
    .line 399
    check-cast p0, Landroid/graphics/Rect;

    .line 400
    .line 401
    invoke-static {v0, p0}, Lhx0;->j(Landroid/view/View;Landroid/graphics/Rect;)V

    .line 402
    .line 403
    .line 404
    return-void

    .line 405
    :pswitch_d
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 406
    .line 407
    check-cast v0, Lcom/dsh/mobile/DSHUploadService;

    .line 408
    .line 409
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 410
    .line 411
    check-cast p0, Lcom/dsh/mobile/UploadJob;

    .line 412
    .line 413
    invoke-static {v0, p0}, Lcom/dsh/mobile/DSHUploadService;->a(Lcom/dsh/mobile/DSHUploadService;Lcom/dsh/mobile/UploadJob;)V

    .line 414
    .line 415
    .line 416
    return-void

    .line 417
    :pswitch_e
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 418
    .line 419
    check-cast v0, Ljava/lang/String;

    .line 420
    .line 421
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 422
    .line 423
    check-cast p0, Lcom/facebook/react/bridge/WritableMap;

    .line 424
    .line 425
    invoke-static {v0, p0}, Lcom/dsh/mobile/DSHUploadModule$Companion;->a(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 426
    .line 427
    .line 428
    return-void

    .line 429
    :pswitch_f
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 430
    .line 431
    check-cast v0, Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 432
    .line 433
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 434
    .line 435
    check-cast p0, Ljava/util/Map;

    .line 436
    .line 437
    invoke-static {v0, p0}, Lcom/dsh/mobile/DSHOutboxModule;->a(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/util/Map;)V

    .line 438
    .line 439
    .line 440
    return-void

    .line 441
    :pswitch_10
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 442
    .line 443
    check-cast v0, Lv50;

    .line 444
    .line 445
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 446
    .line 447
    check-cast p0, Lhx1;

    .line 448
    .line 449
    :try_start_0
    iget-object v0, v0, Lv50;->W:Lud1;

    .line 450
    .line 451
    iget-object v0, v0, Lud1;->X:Ljava/lang/Object;

    .line 452
    .line 453
    invoke-interface {p0, v0}, Lhx1;->a(Ljava/lang/Object;)V
    :try_end_0
    .catch Ljava/util/concurrent/ExecutionException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/InterruptedException; {:try_start_0 .. :try_end_0} :catch_0

    .line 454
    .line 455
    .line 456
    goto :goto_4

    .line 457
    :catch_0
    move-exception v0

    .line 458
    goto :goto_3

    .line 459
    :catch_1
    move-exception v0

    .line 460
    :goto_3
    invoke-interface {p0, v0}, Lhx1;->onError(Ljava/lang/Throwable;)V

    .line 461
    .line 462
    .line 463
    :goto_4
    return-void

    .line 464
    :pswitch_11
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 465
    .line 466
    check-cast v0, Lh40;

    .line 467
    .line 468
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 469
    .line 470
    check-cast p0, Landroidx/activity/a;

    .line 471
    .line 472
    invoke-static {v0, p0}, Lh40;->access$addObserverForBackInvoker(Lh40;Landroidx/activity/a;)V

    .line 473
    .line 474
    .line 475
    return-void

    .line 476
    :pswitch_12
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 477
    .line 478
    check-cast v0, Lsw;

    .line 479
    .line 480
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 481
    .line 482
    check-cast p0, Lcn;

    .line 483
    .line 484
    iget-object v2, v0, Lsw;->g:Lag;

    .line 485
    .line 486
    iget-object v5, v2, Lag;->j:Ljava/lang/Object;

    .line 487
    .line 488
    check-cast v5, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 489
    .line 490
    invoke-virtual {v5, v4}, Ljava/util/concurrent/atomic/AtomicBoolean;->getAndSet(Z)Z

    .line 491
    .line 492
    .line 493
    move-result v5

    .line 494
    if-nez v5, :cond_7

    .line 495
    .line 496
    iget-object v5, v2, Lag;->e:Ljava/lang/Object;

    .line 497
    .line 498
    check-cast v5, Lvr;

    .line 499
    .line 500
    iput-object v3, v5, Lvr;->a:Lyt;

    .line 501
    .line 502
    iput-boolean v1, v5, Lvr;->i:Z

    .line 503
    .line 504
    iget-object v6, v5, Lvr;->c:Ljava/lang/Object;

    .line 505
    .line 506
    monitor-enter v6

    .line 507
    :try_start_1
    iput-object v3, v5, Lvr;->d:Lwu;

    .line 508
    .line 509
    sget-object v7, Lyk0;->W:Lyk0;

    .line 510
    .line 511
    iput-object v7, v5, Lvr;->e:Ljava/util/Set;

    .line 512
    .line 513
    sget-object v7, Lvk0;->W:Lvk0;

    .line 514
    .line 515
    iput-object v7, v5, Lvr;->f:Ljava/util/List;

    .line 516
    .line 517
    iput-byte v1, v5, Lvr;->h:B

    .line 518
    .line 519
    iget-object v5, v5, Lvr;->g:Ljava/util/ArrayList;

    .line 520
    .line 521
    invoke-virtual {v5}, Ljava/util/ArrayList;->clear()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_2

    .line 522
    .line 523
    .line 524
    monitor-exit v6

    .line 525
    iget-object v5, v2, Lag;->f:Ljava/lang/Object;

    .line 526
    .line 527
    check-cast v5, Lxz2;

    .line 528
    .line 529
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 530
    .line 531
    .line 532
    const-string v6, "PipePresenceSrc"

    .line 533
    .line 534
    const-string v7, "Stopping camera ID flow collection."

    .line 535
    .line 536
    invoke-static {v6, v7}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 537
    .line 538
    .line 539
    iget-object v6, v5, Lxz2;->X:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 540
    .line 541
    invoke-virtual {v6, v4, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->compareAndSet(ZZ)Z

    .line 542
    .line 543
    .line 544
    move-result v1

    .line 545
    if-eqz v1, :cond_5

    .line 546
    .line 547
    iget-object v1, v5, Lxz2;->e0:Ljava/lang/Object;

    .line 548
    .line 549
    check-cast v1, Lgo2;

    .line 550
    .line 551
    if-eqz v1, :cond_4

    .line 552
    .line 553
    invoke-virtual {v1, v3}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 554
    .line 555
    .line 556
    :cond_4
    iput-object v3, v5, Lxz2;->e0:Ljava/lang/Object;

    .line 557
    .line 558
    :cond_5
    iget-object v1, v2, Lag;->a:Ljava/lang/Object;

    .line 559
    .line 560
    check-cast v1, Lxt2;

    .line 561
    .line 562
    invoke-virtual {v1}, Lxt2;->a()Z

    .line 563
    .line 564
    .line 565
    move-result v1

    .line 566
    if-eqz v1, :cond_7

    .line 567
    .line 568
    iget-object v1, v2, Lag;->a:Ljava/lang/Object;

    .line 569
    .line 570
    check-cast v1, Lxt2;

    .line 571
    .line 572
    invoke-virtual {v1}, Lxt2;->getValue()Ljava/lang/Object;

    .line 573
    .line 574
    .line 575
    move-result-object v1

    .line 576
    check-cast v1, Lyt;

    .line 577
    .line 578
    iget-object v2, v1, Lyt;->c:Ljava/lang/Object;

    .line 579
    .line 580
    monitor-enter v2

    .line 581
    :try_start_2
    iget-boolean v5, v1, Lyt;->d:Z

    .line 582
    .line 583
    if-nez v5, :cond_6

    .line 584
    .line 585
    iget-object v5, v1, Lyt;->a:Lh90;

    .line 586
    .line 587
    iget-object v5, v5, Lh90;->e:Ld72;

    .line 588
    .line 589
    invoke-interface {v5}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 590
    .line 591
    .line 592
    move-result-object v5

    .line 593
    check-cast v5, Ldu;

    .line 594
    .line 595
    invoke-virtual {v5}, Ldu;->b()V

    .line 596
    .line 597
    .line 598
    iput-boolean v4, v1, Lyt;->d:Z
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 599
    .line 600
    monitor-exit v2

    .line 601
    goto :goto_5

    .line 602
    :cond_6
    :try_start_3
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 603
    .line 604
    const-string v0, "Check failed."

    .line 605
    .line 606
    invoke-direct {p0, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 607
    .line 608
    .line 609
    throw p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 610
    :catchall_0
    move-exception p0

    .line 611
    monitor-exit v2

    .line 612
    throw p0

    .line 613
    :cond_7
    :goto_5
    iget-object v1, v0, Lsw;->f:Landroid/os/HandlerThread;

    .line 614
    .line 615
    if-eqz v1, :cond_a

    .line 616
    .line 617
    iget-object v1, v0, Lsw;->d:Ljava/util/concurrent/Executor;

    .line 618
    .line 619
    instance-of v2, v1, Lds;

    .line 620
    .line 621
    if-eqz v2, :cond_9

    .line 622
    .line 623
    check-cast v1, Lds;

    .line 624
    .line 625
    iget-object v2, v1, Lds;->W:Ljava/lang/Object;

    .line 626
    .line 627
    monitor-enter v2

    .line 628
    :try_start_4
    iget-object v4, v1, Lds;->X:Ljava/util/concurrent/ScheduledThreadPoolExecutor;

    .line 629
    .line 630
    invoke-interface {v4}, Ljava/util/concurrent/ExecutorService;->isShutdown()Z

    .line 631
    .line 632
    .line 633
    move-result v4

    .line 634
    if-nez v4, :cond_8

    .line 635
    .line 636
    iget-object v1, v1, Lds;->X:Ljava/util/concurrent/ScheduledThreadPoolExecutor;

    .line 637
    .line 638
    invoke-virtual {v1}, Ljava/util/concurrent/ScheduledThreadPoolExecutor;->shutdown()V

    .line 639
    .line 640
    .line 641
    :cond_8
    monitor-exit v2

    .line 642
    goto :goto_7

    .line 643
    :goto_6
    monitor-exit v2
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 644
    throw p0

    .line 645
    :catchall_1
    move-exception p0

    .line 646
    goto :goto_6

    .line 647
    :cond_9
    :goto_7
    iget-object v0, v0, Lsw;->f:Landroid/os/HandlerThread;

    .line 648
    .line 649
    invoke-virtual {v0}, Landroid/os/HandlerThread;->quit()Z

    .line 650
    .line 651
    .line 652
    :cond_a
    invoke-virtual {p0, v3}, Lcn;->b(Ljava/lang/Object;)Z

    .line 653
    .line 654
    .line 655
    return-void

    .line 656
    :catchall_2
    move-exception p0

    .line 657
    monitor-exit v6

    .line 658
    throw p0

    .line 659
    :pswitch_13
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 660
    .line 661
    check-cast v0, Lz50;

    .line 662
    .line 663
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 664
    .line 665
    check-cast p0, Lxd;

    .line 666
    .line 667
    invoke-interface {v0, p0}, Lz50;->accept(Ljava/lang/Object;)V

    .line 668
    .line 669
    .line 670
    return-void

    .line 671
    :pswitch_14
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 672
    .line 673
    check-cast v0, Lwu;

    .line 674
    .line 675
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 676
    .line 677
    check-cast p0, Lgt;

    .line 678
    .line 679
    iget-object v1, v0, Lwu;->a:Ljava/lang/Object;

    .line 680
    .line 681
    monitor-enter v1

    .line 682
    :try_start_5
    iget-object v2, v0, Lwu;->c:Ljava/util/HashSet;

    .line 683
    .line 684
    invoke-virtual {v2, p0}, Ljava/util/HashSet;->remove(Ljava/lang/Object;)Z

    .line 685
    .line 686
    .line 687
    iget-object p0, v0, Lwu;->c:Ljava/util/HashSet;

    .line 688
    .line 689
    invoke-virtual {p0}, Ljava/util/HashSet;->isEmpty()Z

    .line 690
    .line 691
    .line 692
    move-result p0

    .line 693
    if-eqz p0, :cond_b

    .line 694
    .line 695
    iget-object p0, v0, Lwu;->e:Lcn;

    .line 696
    .line 697
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 698
    .line 699
    .line 700
    iget-object p0, v0, Lwu;->e:Lcn;

    .line 701
    .line 702
    invoke-virtual {p0, v3}, Lcn;->b(Ljava/lang/Object;)Z

    .line 703
    .line 704
    .line 705
    iput-object v3, v0, Lwu;->e:Lcn;

    .line 706
    .line 707
    iput-object v3, v0, Lwu;->d:Lom1;

    .line 708
    .line 709
    :cond_b
    monitor-exit v1

    .line 710
    return-void

    .line 711
    :goto_8
    monitor-exit v1
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_3

    .line 712
    throw p0

    .line 713
    :catchall_3
    move-exception p0

    .line 714
    goto :goto_8

    .line 715
    :pswitch_15
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 716
    .line 717
    check-cast v0, Lqu;

    .line 718
    .line 719
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 720
    .line 721
    check-cast p0, Liu;

    .line 722
    .line 723
    iget-object v0, v0, Lqu;->k:Ljava/util/List;

    .line 724
    .line 725
    invoke-static {v0}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 726
    .line 727
    .line 728
    move-result-object v0

    .line 729
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 730
    .line 731
    .line 732
    move-result v1

    .line 733
    if-nez v1, :cond_c

    .line 734
    .line 735
    invoke-interface {p0, v0}, Liu;->p(Ljava/util/Set;)V

    .line 736
    .line 737
    .line 738
    :cond_c
    return-void

    .line 739
    :pswitch_16
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 740
    .line 741
    check-cast v0, Lgw;

    .line 742
    .line 743
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 744
    .line 745
    check-cast p0, Landroid/hardware/camera2/CameraCaptureSession;

    .line 746
    .line 747
    iget-object v0, v0, Lgw;->a:Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;

    .line 748
    .line 749
    const/4 v1, -0x1

    .line 750
    invoke-virtual {v0, p0, v1}, Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;->onCaptureSequenceAborted(Landroid/hardware/camera2/CameraCaptureSession;I)V

    .line 751
    .line 752
    .line 753
    return-void

    .line 754
    :pswitch_17
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 755
    .line 756
    check-cast v0, Landroid/os/ParcelFileDescriptor;

    .line 757
    .line 758
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 759
    .line 760
    check-cast p0, [B

    .line 761
    .line 762
    invoke-static {v0, p0}, Lcom/facebook/react/modules/blob/BlobProvider;->a(Landroid/os/ParcelFileDescriptor;[B)V

    .line 763
    .line 764
    .line 765
    return-void

    .line 766
    :pswitch_18
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 767
    .line 768
    check-cast v0, Ltl0;

    .line 769
    .line 770
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 771
    .line 772
    check-cast p0, Ljava/lang/Throwable;

    .line 773
    .line 774
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 775
    .line 776
    .line 777
    const-string v1, "Recorder"

    .line 778
    .line 779
    const-string v2, "Error occurred after audio source started."

    .line 780
    .line 781
    invoke-static {v1, v2, p0}, Lzi3;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 782
    .line 783
    .line 784
    instance-of v1, p0, Lrc;

    .line 785
    .line 786
    if-eqz v1, :cond_d

    .line 787
    .line 788
    iget-object v0, v0, Ltl0;->X:Ljava/lang/Object;

    .line 789
    .line 790
    check-cast v0, Lew;

    .line 791
    .line 792
    invoke-virtual {v0, p0}, Lew;->accept(Ljava/lang/Object;)V

    .line 793
    .line 794
    .line 795
    :cond_d
    return-void

    .line 796
    :pswitch_19
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 797
    .line 798
    check-cast v0, Lqc;

    .line 799
    .line 800
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 801
    .line 802
    check-cast p0, Lcn;

    .line 803
    .line 804
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 805
    .line 806
    .line 807
    :try_start_6
    iget v1, v0, Lqc;->A:I

    .line 808
    .line 809
    invoke-static {v1}, Lc70;->w(I)I

    .line 810
    .line 811
    .line 812
    move-result v1

    .line 813
    if-eqz v1, :cond_e

    .line 814
    .line 815
    if-ne v1, v4, :cond_10

    .line 816
    .line 817
    :cond_e
    invoke-virtual {v0, v3}, Lqc;->i(Lwl0;)V

    .line 818
    .line 819
    .line 820
    invoke-virtual {v0}, Lqc;->l()V

    .line 821
    .line 822
    .line 823
    iget-object v1, v0, Lqc;->e:Lqm2;

    .line 824
    .line 825
    iget-object v1, v1, Lqm2;->b:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 826
    .line 827
    invoke-virtual {v1, v4}, Ljava/util/concurrent/atomic/AtomicBoolean;->getAndSet(Z)Z

    .line 828
    .line 829
    .line 830
    iget-object v1, v0, Lqc;->d:Lcl;

    .line 831
    .line 832
    iget-object v2, v1, Lcl;->b:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 833
    .line 834
    invoke-virtual {v2, v4}, Ljava/util/concurrent/atomic/AtomicBoolean;->getAndSet(Z)Z

    .line 835
    .line 836
    .line 837
    move-result v2

    .line 838
    const/4 v4, 0x3

    .line 839
    if-nez v2, :cond_f

    .line 840
    .line 841
    iget-object v2, v1, Lcl;->d:Lzj2;

    .line 842
    .line 843
    new-instance v5, Lal;

    .line 844
    .line 845
    invoke-direct {v5, v1, v4}, Lal;-><init>(Lcl;B)V

    .line 846
    .line 847
    .line 848
    invoke-virtual {v2, v5}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 849
    .line 850
    .line 851
    :cond_f
    invoke-virtual {v0}, Lqc;->h()V

    .line 852
    .line 853
    .line 854
    invoke-virtual {v0, v4}, Lqc;->k(I)V

    .line 855
    .line 856
    .line 857
    :cond_10
    invoke-virtual {p0, v3}, Lcn;->b(Ljava/lang/Object;)Z
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_4

    .line 858
    .line 859
    .line 860
    goto :goto_9

    .line 861
    :catchall_4
    move-exception v0

    .line 862
    invoke-virtual {p0, v0}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 863
    .line 864
    .line 865
    :goto_9
    return-void

    .line 866
    :pswitch_1a
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 867
    .line 868
    check-cast v0, Lqc;

    .line 869
    .line 870
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 871
    .line 872
    check-cast p0, Lwl0;

    .line 873
    .line 874
    iget v1, v0, Lqc;->A:I

    .line 875
    .line 876
    invoke-static {v1}, Lc70;->w(I)I

    .line 877
    .line 878
    .line 879
    move-result v1

    .line 880
    if-eqz v1, :cond_11

    .line 881
    .line 882
    if-eq v1, v4, :cond_11

    .line 883
    .line 884
    if-ne v1, v2, :cond_12

    .line 885
    .line 886
    const-string p0, "AudioSource is released"

    .line 887
    .line 888
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 889
    .line 890
    .line 891
    goto :goto_a

    .line 892
    :cond_11
    iget-object v1, v0, Lqc;->k:Lwl0;

    .line 893
    .line 894
    if-eq v1, p0, :cond_12

    .line 895
    .line 896
    invoke-virtual {v0, p0}, Lqc;->i(Lwl0;)V

    .line 897
    .line 898
    .line 899
    :cond_12
    :goto_a
    return-void

    .line 900
    :pswitch_1b
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 901
    .line 902
    check-cast v0, Lv7;

    .line 903
    .line 904
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 905
    .line 906
    check-cast p0, Ljava/lang/Runnable;

    .line 907
    .line 908
    :try_start_7
    invoke-interface {p0}, Ljava/lang/Runnable;->run()V
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_5

    .line 909
    .line 910
    .line 911
    invoke-virtual {v0}, Lv7;->a()V

    .line 912
    .line 913
    .line 914
    return-void

    .line 915
    :catchall_5
    move-exception p0

    .line 916
    invoke-virtual {v0}, Lv7;->a()V

    .line 917
    .line 918
    .line 919
    throw p0

    .line 920
    :pswitch_1c
    iget-object v0, p0, Lv5;->X:Ljava/lang/Object;

    .line 921
    .line 922
    check-cast v0, Lw5;

    .line 923
    .line 924
    iget-object p0, p0, Lv5;->Y:Ljava/lang/Object;

    .line 925
    .line 926
    check-cast p0, Lhd1;

    .line 927
    .line 928
    invoke-interface {p0, v0}, Lhd1;->b(Lid1;)V

    .line 929
    .line 930
    .line 931
    return-void

    .line 932
    nop

    .line 933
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
