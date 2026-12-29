.class public Lza;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ld72;


# instance fields
.field public final W:B

.field public final X:Ljava/lang/Object;

.field public final Y:Ljava/lang/Object;

.field public final Z:Ljava/lang/Object;


# direct methods
.method public constructor <init>(ILyt2;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/lang/Object;

    .line 5
    .line 6
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lza;->Y:Ljava/lang/Object;

    .line 10
    .line 11
    iput-byte p1, p0, Lza;->W:B

    .line 12
    .line 13
    new-instance v0, Ljava/util/ArrayDeque;

    .line 14
    .line 15
    invoke-direct {v0, p1}, Ljava/util/ArrayDeque;-><init>(I)V

    .line 16
    .line 17
    .line 18
    iput-object v0, p0, Lza;->X:Ljava/lang/Object;

    .line 19
    .line 20
    iput-object p2, p0, Lza;->Z:Ljava/lang/Object;

    .line 21
    .line 22
    return-void
.end method

.method public constructor <init>(La90;Lc90;Le90;I)V
    .locals 0

    .line 23
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 24
    iput-object p1, p0, Lza;->X:Ljava/lang/Object;

    .line 25
    iput-object p2, p0, Lza;->Y:Ljava/lang/Object;

    .line 26
    iput-object p3, p0, Lza;->Z:Ljava/lang/Object;

    .line 27
    iput-byte p4, p0, Lza;->W:B

    return-void
.end method


# virtual methods
.method public final a()Ljava/lang/Object;
    .locals 1

    .line 1
    iget-object v0, p0, Lza;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object p0, p0, Lza;->X:Ljava/lang/Object;

    .line 5
    .line 6
    check-cast p0, Ljava/util/ArrayDeque;

    .line 7
    .line 8
    invoke-virtual {p0}, Ljava/util/ArrayDeque;->removeLast()Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    monitor-exit v0

    .line 13
    return-object p0

    .line 14
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 15
    throw p0

    .line 16
    :catchall_0
    move-exception p0

    .line 17
    goto :goto_0
.end method

.method public b(Ljava/lang/Object;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lza;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object v1, p0, Lza;->X:Ljava/lang/Object;

    .line 5
    .line 6
    check-cast v1, Ljava/util/ArrayDeque;

    .line 7
    .line 8
    invoke-virtual {v1}, Ljava/util/ArrayDeque;->size()I

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    iget-byte v2, p0, Lza;->W:B

    .line 13
    .line 14
    if-lt v1, v2, :cond_0

    .line 15
    .line 16
    invoke-virtual {p0}, Lza;->a()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    goto :goto_0

    .line 21
    :cond_0
    const/4 v1, 0x0

    .line 22
    :goto_0
    iget-object v2, p0, Lza;->X:Ljava/lang/Object;

    .line 23
    .line 24
    check-cast v2, Ljava/util/ArrayDeque;

    .line 25
    .line 26
    invoke-virtual {v2, p1}, Ljava/util/ArrayDeque;->addFirst(Ljava/lang/Object;)V

    .line 27
    .line 28
    .line 29
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 30
    iget-object p0, p0, Lza;->Z:Ljava/lang/Object;

    .line 31
    .line 32
    check-cast p0, Lyt2;

    .line 33
    .line 34
    if-eqz p0, :cond_1

    .line 35
    .line 36
    if-eqz v1, :cond_1

    .line 37
    .line 38
    check-cast v1, Lcd1;

    .line 39
    .line 40
    invoke-interface {v1}, Lqd1;->close()V

    .line 41
    .line 42
    .line 43
    :cond_1
    return-void

    .line 44
    :goto_1
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 45
    throw p0

    .line 46
    :catchall_0
    move-exception p0

    .line 47
    goto :goto_1
.end method

.method public final c()Z
    .locals 1

    .line 1
    iget-object v0, p0, Lza;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object p0, p0, Lza;->X:Ljava/lang/Object;

    .line 5
    .line 6
    check-cast p0, Ljava/util/ArrayDeque;

    .line 7
    .line 8
    invoke-virtual {p0}, Ljava/util/ArrayDeque;->isEmpty()Z

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    monitor-exit v0

    .line 13
    return p0

    .line 14
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 15
    throw p0

    .line 16
    :catchall_0
    move-exception p0

    .line 17
    goto :goto_0
.end method

.method public final get()Ljava/lang/Object;
    .locals 15

    .line 1
    iget-object v0, p0, Lza;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, La90;

    .line 4
    .line 5
    iget-object v1, p0, Lza;->Z:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v1, Le90;

    .line 8
    .line 9
    iget-object v2, p0, Lza;->Y:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast v2, Lc90;

    .line 12
    .line 13
    const/4 v3, 0x0

    .line 14
    iget-byte p0, p0, Lza;->W:B

    .line 15
    .line 16
    packed-switch p0, :pswitch_data_0

    .line 17
    .line 18
    .line 19
    new-instance v0, Ljava/lang/AssertionError;

    .line 20
    .line 21
    invoke-direct {v0, p0}, Ljava/lang/AssertionError;-><init>(I)V

    .line 22
    .line 23
    .line 24
    throw v0

    .line 25
    :pswitch_0
    iget-object p0, v1, Le90;->a:Lm23;

    .line 26
    .line 27
    iget-object p0, p0, Lm23;->c:Lok2;

    .line 28
    .line 29
    return-object p0

    .line 30
    :pswitch_1
    new-instance p0, Lw33;

    .line 31
    .line 32
    iget-object v3, v2, Lc90;->k:Ld72;

    .line 33
    .line 34
    invoke-interface {v3}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    move-result-object v3

    .line 38
    check-cast v3, Ly33;

    .line 39
    .line 40
    iget-object v0, v0, La90;->a:Ll8;

    .line 41
    .line 42
    iget-object v0, v0, Ll8;->Y:Ljava/lang/Object;

    .line 43
    .line 44
    check-cast v0, Lyt;

    .line 45
    .line 46
    invoke-static {v0}, Lrv3;->a(Ljava/lang/Object;)V

    .line 47
    .line 48
    .line 49
    iget-object v2, v2, Lc90;->j:Ld72;

    .line 50
    .line 51
    invoke-interface {v2}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    move-result-object v2

    .line 55
    check-cast v2, Lvu;

    .line 56
    .line 57
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 58
    .line 59
    .line 60
    invoke-virtual {v2}, Lvu;->a()Lf82;

    .line 61
    .line 62
    .line 63
    move-result-object v2

    .line 64
    const-class v4, Landroidx/camera/camera2/compat/quirk/ConfigureSurfaceToSecondarySessionFailQuirk;

    .line 65
    .line 66
    invoke-virtual {v2, v4}, Lf82;->a(Ljava/lang/Class;)Z

    .line 67
    .line 68
    .line 69
    move-result v4

    .line 70
    if-nez v4, :cond_0

    .line 71
    .line 72
    const-class v4, Landroidx/camera/camera2/compat/quirk/PreviewOrientationIncorrectQuirk;

    .line 73
    .line 74
    invoke-virtual {v2, v4}, Lf82;->a(Ljava/lang/Class;)Z

    .line 75
    .line 76
    .line 77
    move-result v4

    .line 78
    if-nez v4, :cond_0

    .line 79
    .line 80
    const-class v4, Landroidx/camera/camera2/compat/quirk/TextureViewIsClosedQuirk;

    .line 81
    .line 82
    invoke-virtual {v2, v4}, Lf82;->a(Ljava/lang/Class;)Z

    .line 83
    .line 84
    .line 85
    move-result v2

    .line 86
    if-nez v2, :cond_0

    .line 87
    .line 88
    sget-object v2, Liw1;->b0:Liw1;

    .line 89
    .line 90
    goto :goto_0

    .line 91
    :cond_0
    new-instance v2, Lie1;

    .line 92
    .line 93
    invoke-direct {v2}, Lie1;-><init>()V

    .line 94
    .line 95
    .line 96
    :goto_0
    iget-object v1, v1, Le90;->i:Ld72;

    .line 97
    .line 98
    invoke-interface {v1}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 99
    .line 100
    .line 101
    move-result-object v1

    .line 102
    check-cast v1, Lok2;

    .line 103
    .line 104
    invoke-direct {p0, v3, v0, v2, v1}, Lw33;-><init>(Ly33;Lyt;Lge1;Lok2;)V

    .line 105
    .line 106
    .line 107
    return-object p0

    .line 108
    :pswitch_2
    new-instance p0, Lxy;

    .line 109
    .line 110
    iget-object v0, v2, Lc90;->f:Ld72;

    .line 111
    .line 112
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 113
    .line 114
    .line 115
    move-result-object v0

    .line 116
    check-cast v0, Lxt;

    .line 117
    .line 118
    iget-object v1, v1, Le90;->f:Ld72;

    .line 119
    .line 120
    iget-object v3, v2, Lc90;->k:Ld72;

    .line 121
    .line 122
    invoke-interface {v3}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 123
    .line 124
    .line 125
    move-result-object v3

    .line 126
    check-cast v3, Ly33;

    .line 127
    .line 128
    iget-object v2, v2, Lc90;->q:Ld72;

    .line 129
    .line 130
    invoke-interface {v2}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 131
    .line 132
    .line 133
    move-result-object v2

    .line 134
    check-cast v2, Lly2;

    .line 135
    .line 136
    invoke-direct {p0, v0, v1, v3, v2}, Lxy;-><init>(Lxt;Ljavax/inject/Provider;Ly33;Lly2;)V

    .line 137
    .line 138
    .line 139
    return-object p0

    .line 140
    :pswitch_3
    new-instance p0, Lj33;

    .line 141
    .line 142
    iget-object v0, v1, Le90;->b:Ld72;

    .line 143
    .line 144
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 145
    .line 146
    .line 147
    move-result-object v0

    .line 148
    check-cast v0, Lo23;

    .line 149
    .line 150
    invoke-virtual {v2}, Lc90;->a()Liw2;

    .line 151
    .line 152
    .line 153
    move-result-object v1

    .line 154
    invoke-direct {p0, v0, v1}, Lj33;-><init>(Lo23;Liw2;)V

    .line 155
    .line 156
    .line 157
    return-object p0

    .line 158
    :pswitch_4
    move-object p0, v2

    .line 159
    new-instance v2, Lkx;

    .line 160
    .line 161
    iget-object v0, p0, Lc90;->f:Ld72;

    .line 162
    .line 163
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 164
    .line 165
    .line 166
    move-result-object v0

    .line 167
    move-object v3, v0

    .line 168
    check-cast v3, Lxt;

    .line 169
    .line 170
    iget-object v0, v1, Le90;->b:Ld72;

    .line 171
    .line 172
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 173
    .line 174
    .line 175
    move-result-object v0

    .line 176
    move-object v4, v0

    .line 177
    check-cast v4, Lo23;

    .line 178
    .line 179
    iget-object v0, p0, Lc90;->g:Ld72;

    .line 180
    .line 181
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 182
    .line 183
    .line 184
    move-result-object v0

    .line 185
    move-object v5, v0

    .line 186
    check-cast v5, Lhd3;

    .line 187
    .line 188
    iget-object v0, p0, Lc90;->k:Ld72;

    .line 189
    .line 190
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 191
    .line 192
    .line 193
    move-result-object v0

    .line 194
    move-object v6, v0

    .line 195
    check-cast v6, Ly33;

    .line 196
    .line 197
    invoke-virtual {p0}, Lc90;->a()Liw2;

    .line 198
    .line 199
    .line 200
    move-result-object v7

    .line 201
    invoke-direct/range {v2 .. v7}, Lkx;-><init>(Lxt;Lo23;Lhd3;Ly33;Liw2;)V

    .line 202
    .line 203
    .line 204
    return-object v2

    .line 205
    :pswitch_5
    move-object p0, v2

    .line 206
    new-instance v3, Luy;

    .line 207
    .line 208
    iget-object v0, v1, Le90;->d:Ld72;

    .line 209
    .line 210
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 211
    .line 212
    .line 213
    move-result-object v0

    .line 214
    move-object v4, v0

    .line 215
    check-cast v4, Lkx;

    .line 216
    .line 217
    iget-object v0, p0, Lc90;->r:Ld72;

    .line 218
    .line 219
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 220
    .line 221
    .line 222
    move-result-object v0

    .line 223
    move-object v5, v0

    .line 224
    check-cast v5, Lzs0;

    .line 225
    .line 226
    iget-object v0, p0, Lc90;->q:Ld72;

    .line 227
    .line 228
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 229
    .line 230
    .line 231
    move-result-object v0

    .line 232
    move-object v6, v0

    .line 233
    check-cast v6, Lly2;

    .line 234
    .line 235
    iget-object v0, p0, Lc90;->v:Ld72;

    .line 236
    .line 237
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 238
    .line 239
    .line 240
    move-result-object v0

    .line 241
    move-object v7, v0

    .line 242
    check-cast v7, Lh63;

    .line 243
    .line 244
    iget-object v0, p0, Lc90;->k:Ld72;

    .line 245
    .line 246
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 247
    .line 248
    .line 249
    move-result-object v0

    .line 250
    move-object v8, v0

    .line 251
    check-cast v8, Ly33;

    .line 252
    .line 253
    iget-object v0, p0, Lc90;->m:Ld72;

    .line 254
    .line 255
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 256
    .line 257
    .line 258
    move-result-object v0

    .line 259
    move-object v9, v0

    .line 260
    check-cast v9, Lm30;

    .line 261
    .line 262
    iget-object v0, p0, Lc90;->j:Ld72;

    .line 263
    .line 264
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 265
    .line 266
    .line 267
    move-result-object v0

    .line 268
    check-cast v0, Lvu;

    .line 269
    .line 270
    iget-object v2, p0, Lc90;->c:La90;

    .line 271
    .line 272
    invoke-virtual {v2}, La90;->a()Las;

    .line 273
    .line 274
    .line 275
    move-result-object v2

    .line 276
    iget-object v10, p0, Lc90;->w:Ld72;

    .line 277
    .line 278
    invoke-interface {v10}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 279
    .line 280
    .line 281
    move-result-object v10

    .line 282
    check-cast v10, Lzf1;

    .line 283
    .line 284
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 285
    .line 286
    .line 287
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 288
    .line 289
    .line 290
    invoke-virtual {v0}, Lvu;->a()Lf82;

    .line 291
    .line 292
    .line 293
    move-result-object v11

    .line 294
    const-class v12, Landroidx/camera/camera2/compat/quirk/UseTorchAsFlashQuirk;

    .line 295
    .line 296
    invoke-virtual {v11, v12}, Lf82;->a(Ljava/lang/Class;)Z

    .line 297
    .line 298
    .line 299
    move-result v11

    .line 300
    if-eqz v11, :cond_1

    .line 301
    .line 302
    new-instance v11, Lpe;

    .line 303
    .line 304
    invoke-direct {v11}, Ljava/lang/Object;-><init>()V

    .line 305
    .line 306
    .line 307
    iput-object v0, v11, Lpe;->W:Ljava/lang/Object;

    .line 308
    .line 309
    iput-object v2, v11, Lpe;->X:Ljava/lang/Object;

    .line 310
    .line 311
    iput-object v10, v11, Lpe;->Y:Ljava/lang/Object;

    .line 312
    .line 313
    new-instance v0, Lh32;

    .line 314
    .line 315
    const/16 v2, 0x11

    .line 316
    .line 317
    invoke-direct {v0, v11, v2}, Lh32;-><init>(Ljava/lang/Object;B)V

    .line 318
    .line 319
    .line 320
    new-instance v2, Lxt2;

    .line 321
    .line 322
    invoke-direct {v2, v0}, Lxt2;-><init>(Lsy0;)V

    .line 323
    .line 324
    .line 325
    iput-object v2, v11, Lpe;->Z:Ljava/lang/Object;

    .line 326
    .line 327
    :goto_1
    move-object v10, v11

    .line 328
    goto :goto_2

    .line 329
    :cond_1
    sget-object v11, Lfw1;->b0:Lfw1;

    .line 330
    .line 331
    goto :goto_1

    .line 332
    :goto_2
    iget-object v0, p0, Lc90;->f:Ld72;

    .line 333
    .line 334
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 335
    .line 336
    .line 337
    move-result-object v0

    .line 338
    move-object v11, v0

    .line 339
    check-cast v11, Lxt;

    .line 340
    .line 341
    iget-object v12, v1, Le90;->e:Ld72;

    .line 342
    .line 343
    iget-object v0, v1, Le90;->b:Ld72;

    .line 344
    .line 345
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 346
    .line 347
    .line 348
    move-result-object v0

    .line 349
    move-object v13, v0

    .line 350
    check-cast v13, Lo23;

    .line 351
    .line 352
    iget-object p0, p0, Lc90;->n:Ld72;

    .line 353
    .line 354
    invoke-interface {p0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 355
    .line 356
    .line 357
    move-result-object p0

    .line 358
    move-object v14, p0

    .line 359
    check-cast v14, Llo1;

    .line 360
    .line 361
    invoke-direct/range {v3 .. v14}, Luy;-><init>(Lkx;Lzs0;Lly2;Lh63;Ly33;Lm30;Lb43;Lxt;Ljavax/inject/Provider;Lo23;Llo1;)V

    .line 362
    .line 363
    .line 364
    return-object v3

    .line 365
    :pswitch_6
    iget-object p0, v1, Le90;->f:Ld72;

    .line 366
    .line 367
    iget-object v0, v1, Le90;->g:Ld72;

    .line 368
    .line 369
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 370
    .line 371
    .line 372
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 373
    .line 374
    .line 375
    sget-boolean v1, Lxy;->f:Z

    .line 376
    .line 377
    if-eqz v1, :cond_2

    .line 378
    .line 379
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 380
    .line 381
    .line 382
    move-result-object p0

    .line 383
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 384
    .line 385
    .line 386
    check-cast p0, Lqx;

    .line 387
    .line 388
    return-object p0

    .line 389
    :cond_2
    invoke-interface {p0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 390
    .line 391
    .line 392
    move-result-object p0

    .line 393
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 394
    .line 395
    .line 396
    check-cast p0, Lqx;

    .line 397
    .line 398
    return-object p0

    .line 399
    :pswitch_7
    move-object p0, v2

    .line 400
    move-object v2, v0

    .line 401
    new-instance v0, Le33;

    .line 402
    .line 403
    move-object v4, v1

    .line 404
    iget-object v1, v4, Le90;->h:Ld72;

    .line 405
    .line 406
    move-object v3, v2

    .line 407
    iget-object v2, v4, Le90;->e:Ld72;

    .line 408
    .line 409
    iget-object v5, v4, Le90;->b:Ld72;

    .line 410
    .line 411
    invoke-interface {v5}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 412
    .line 413
    .line 414
    move-result-object v5

    .line 415
    check-cast v5, Lo23;

    .line 416
    .line 417
    iget-object v4, v4, Le90;->j:Ld72;

    .line 418
    .line 419
    iget-object p0, p0, Lc90;->k:Ld72;

    .line 420
    .line 421
    invoke-interface {p0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 422
    .line 423
    .line 424
    move-result-object p0

    .line 425
    check-cast p0, Ly33;

    .line 426
    .line 427
    iget-object v3, v3, La90;->a:Ll8;

    .line 428
    .line 429
    iget-object v3, v3, Ll8;->b0:Ljava/lang/Object;

    .line 430
    .line 431
    move-object v6, v3

    .line 432
    check-cast v6, Luw;

    .line 433
    .line 434
    invoke-static {v6}, Lrv3;->a(Ljava/lang/Object;)V

    .line 435
    .line 436
    .line 437
    move-object v3, v5

    .line 438
    move-object v5, p0

    .line 439
    invoke-direct/range {v0 .. v6}, Le33;-><init>(Ljavax/inject/Provider;Ljavax/inject/Provider;Lo23;Ljavax/inject/Provider;Ly33;Luw;)V

    .line 440
    .line 441
    .line 442
    return-object v0

    .line 443
    :pswitch_8
    move-object v4, v1

    .line 444
    move-object p0, v2

    .line 445
    new-instance v0, Lnd0;

    .line 446
    .line 447
    iget-object v1, v4, Le90;->k:Ld72;

    .line 448
    .line 449
    iget-object p0, p0, Lc90;->k:Ld72;

    .line 450
    .line 451
    invoke-interface {p0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 452
    .line 453
    .line 454
    move-result-object p0

    .line 455
    check-cast p0, Ly33;

    .line 456
    .line 457
    invoke-direct {v0, v1, p0}, Lnd0;-><init>(Ljavax/inject/Provider;Ly33;)V

    .line 458
    .line 459
    .line 460
    return-object v0

    .line 461
    :pswitch_9
    move-object v4, v1

    .line 462
    iget-object p0, v4, Le90;->a:Lm23;

    .line 463
    .line 464
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 465
    .line 466
    .line 467
    return-object v3

    .line 468
    :pswitch_a
    move-object v4, v1

    .line 469
    move-object p0, v2

    .line 470
    iget-object v0, v4, Le90;->a:Lm23;

    .line 471
    .line 472
    iget-object p0, p0, Lc90;->C:Ld72;

    .line 473
    .line 474
    invoke-interface {p0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 475
    .line 476
    .line 477
    move-result-object p0

    .line 478
    check-cast p0, Lev;

    .line 479
    .line 480
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 481
    .line 482
    .line 483
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 484
    .line 485
    .line 486
    const-string v1, "CXCP"

    .line 487
    .line 488
    invoke-static {v1}, Lzi3;->f(Ljava/lang/String;)Z

    .line 489
    .line 490
    .line 491
    move-result v2

    .line 492
    if-eqz v2, :cond_3

    .line 493
    .line 494
    const-string v2, "Prepared UseCaseCameraContext (Deferred)"

    .line 495
    .line 496
    invoke-static {v1, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 497
    .line 498
    .line 499
    :cond_3
    new-instance v1, Ll23;

    .line 500
    .line 501
    const/4 v2, 0x0

    .line 502
    invoke-direct {v1, v0, v2}, Ll23;-><init>(Lm23;B)V

    .line 503
    .line 504
    .line 505
    new-instance v2, Ll23;

    .line 506
    .line 507
    const/4 v3, 0x1

    .line 508
    invoke-direct {v2, v0, v3}, Ll23;-><init>(Lm23;B)V

    .line 509
    .line 510
    .line 511
    iget-object v0, v0, Lm23;->b:Lp21;

    .line 512
    .line 513
    new-instance v3, Lo23;

    .line 514
    .line 515
    invoke-direct {v3, v1, p0, v0, v2}, Lo23;-><init>(Ll23;Lev;Lp21;Ll23;)V

    .line 516
    .line 517
    .line 518
    return-object v3

    .line 519
    :pswitch_b
    move-object p0, v2

    .line 520
    new-instance v4, Ls23;

    .line 521
    .line 522
    iget-object v0, v1, Le90;->b:Ld72;

    .line 523
    .line 524
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 525
    .line 526
    .line 527
    move-result-object v0

    .line 528
    move-object v5, v0

    .line 529
    check-cast v5, Lo23;

    .line 530
    .line 531
    iget-object p0, p0, Lc90;->k:Ld72;

    .line 532
    .line 533
    invoke-interface {p0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 534
    .line 535
    .line 536
    move-result-object p0

    .line 537
    move-object v6, p0

    .line 538
    check-cast v6, Ly33;

    .line 539
    .line 540
    iget-object p0, v1, Le90;->c:Ld72;

    .line 541
    .line 542
    invoke-interface {p0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 543
    .line 544
    .line 545
    move-result-object p0

    .line 546
    if-nez p0, :cond_4

    .line 547
    .line 548
    iget-object p0, v1, Le90;->l:Ld72;

    .line 549
    .line 550
    invoke-interface {p0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 551
    .line 552
    .line 553
    move-result-object p0

    .line 554
    move-object v7, p0

    .line 555
    check-cast v7, Lv23;

    .line 556
    .line 557
    iget-object v8, v1, Le90;->j:Ld72;

    .line 558
    .line 559
    iget-object v9, v1, Le90;->i:Ld72;

    .line 560
    .line 561
    iget-object v10, v1, Le90;->h:Ld72;

    .line 562
    .line 563
    invoke-direct/range {v4 .. v10}, Ls23;-><init>(Lo23;Ly33;Lv23;Ljavax/inject/Provider;Ljavax/inject/Provider;Ljavax/inject/Provider;)V

    .line 564
    .line 565
    .line 566
    return-object v4

    .line 567
    :cond_4
    invoke-static {}, Lkk;->a()V

    .line 568
    .line 569
    .line 570
    return-object v3

    .line 571
    :pswitch_data_0
    .packed-switch 0x0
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
