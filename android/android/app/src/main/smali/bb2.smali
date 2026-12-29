.class public final synthetic Lbb2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B


# direct methods
.method public synthetic constructor <init>(B)V
    .locals 0

    .line 8
    iput-byte p1, p0, Lbb2;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lwf2;)V
    .locals 0

    .line 1
    const/4 p1, 0x2

    .line 2
    iput-byte p1, p0, Lbb2;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 4

    .line 1
    iget-byte p0, p0, Lbb2;->W:B

    .line 2
    .line 3
    sget-object v0, Ln13;->a:Ln13;

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    packed-switch p0, :pswitch_data_0

    .line 7
    .line 8
    .line 9
    check-cast p1, Lyq;

    .line 10
    .line 11
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    sget p0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 15
    .line 16
    const/16 v0, 0x1d

    .line 17
    .line 18
    const/4 v1, 0x0

    .line 19
    if-lt p0, v0, :cond_5

    .line 20
    .line 21
    instance-of p0, p1, Le23;

    .line 22
    .line 23
    if-eqz p0, :cond_0

    .line 24
    .line 25
    move-object p0, p1

    .line 26
    check-cast p0, Le23;

    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_0
    move-object p0, v1

    .line 30
    :goto_0
    if-eqz p0, :cond_1

    .line 31
    .line 32
    const-class v0, Ln5;

    .line 33
    .line 34
    invoke-interface {p0, v0}, Le23;->c(Ljava/lang/Class;)Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    move-result-object v0

    .line 38
    check-cast v0, Ln5;

    .line 39
    .line 40
    if-eqz v0, :cond_1

    .line 41
    .line 42
    invoke-static {}, Lu0;->d()Landroid/hardware/camera2/CaptureResult$Key;

    .line 43
    .line 44
    .line 45
    move-result-object v2

    .line 46
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 47
    .line 48
    .line 49
    iget-object v0, v0, Ln5;->W:Landroid/hardware/camera2/CaptureResult;

    .line 50
    .line 51
    invoke-virtual {v0, v2}, Landroid/hardware/camera2/CaptureResult;->get(Landroid/hardware/camera2/CaptureResult$Key;)Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    move-result-object v0

    .line 55
    check-cast v0, Ljava/lang/String;

    .line 56
    .line 57
    if-nez v0, :cond_4

    .line 58
    .line 59
    :cond_1
    if-eqz p0, :cond_2

    .line 60
    .line 61
    const-class v0, Landroid/hardware/camera2/CaptureResult;

    .line 62
    .line 63
    invoke-interface {p0, v0}, Le23;->c(Ljava/lang/Class;)Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    check-cast p0, Landroid/hardware/camera2/CaptureResult;

    .line 68
    .line 69
    if-eqz p0, :cond_2

    .line 70
    .line 71
    invoke-static {}, Lu0;->d()Landroid/hardware/camera2/CaptureResult$Key;

    .line 72
    .line 73
    .line 74
    move-result-object v0

    .line 75
    invoke-virtual {p0, v0}, Landroid/hardware/camera2/CaptureResult;->get(Landroid/hardware/camera2/CaptureResult$Key;)Ljava/lang/Object;

    .line 76
    .line 77
    .line 78
    move-result-object p0

    .line 79
    check-cast p0, Ljava/lang/String;

    .line 80
    .line 81
    move-object v0, p0

    .line 82
    goto :goto_1

    .line 83
    :cond_2
    move-object v0, v1

    .line 84
    :goto_1
    if-nez v0, :cond_4

    .line 85
    .line 86
    invoke-interface {p1}, Lyq;->l()Landroid/hardware/camera2/CaptureResult;

    .line 87
    .line 88
    .line 89
    move-result-object p0

    .line 90
    if-eqz p0, :cond_3

    .line 91
    .line 92
    invoke-static {}, Lu0;->d()Landroid/hardware/camera2/CaptureResult$Key;

    .line 93
    .line 94
    .line 95
    move-result-object p1

    .line 96
    invoke-virtual {p0, p1}, Landroid/hardware/camera2/CaptureResult;->get(Landroid/hardware/camera2/CaptureResult$Key;)Ljava/lang/Object;

    .line 97
    .line 98
    .line 99
    move-result-object p0

    .line 100
    move-object v0, p0

    .line 101
    check-cast v0, Ljava/lang/String;

    .line 102
    .line 103
    goto :goto_2

    .line 104
    :cond_3
    move-object v0, v1

    .line 105
    :cond_4
    :goto_2
    if-eqz v0, :cond_5

    .line 106
    .line 107
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 108
    .line 109
    .line 110
    move-result p0

    .line 111
    if-eqz p0, :cond_5

    .line 112
    .line 113
    move-object v1, v0

    .line 114
    :cond_5
    return-object v1

    .line 115
    :pswitch_0
    check-cast p1, Lqb3;

    .line 116
    .line 117
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 118
    .line 119
    .line 120
    return-object p1

    .line 121
    :pswitch_1
    check-cast p1, Lk23;

    .line 122
    .line 123
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 124
    .line 125
    .line 126
    iget-object p0, p1, Lk23;->i:Lm33;

    .line 127
    .line 128
    return-object p0

    .line 129
    :pswitch_2
    check-cast p1, Lzr2;

    .line 130
    .line 131
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 132
    .line 133
    .line 134
    new-instance p0, Lvk2;

    .line 135
    .line 136
    invoke-direct {p0}, Lvk2;-><init>()V

    .line 137
    .line 138
    .line 139
    :goto_3
    invoke-virtual {p1}, Lzr2;->p()Z

    .line 140
    .line 141
    .line 142
    move-result v0

    .line 143
    if-eqz v0, :cond_6

    .line 144
    .line 145
    invoke-virtual {p1, v1}, Lzr2;->getLong(I)J

    .line 146
    .line 147
    .line 148
    move-result-wide v2

    .line 149
    long-to-int v0, v2

    .line 150
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 151
    .line 152
    .line 153
    move-result-object v0

    .line 154
    invoke-virtual {p0, v0}, Lvk2;->add(Ljava/lang/Object;)Z

    .line 155
    .line 156
    .line 157
    goto :goto_3

    .line 158
    :cond_6
    invoke-static {p0}, Lwk2;->a(Lvk2;)Lvk2;

    .line 159
    .line 160
    .line 161
    move-result-object p0

    .line 162
    return-object p0

    .line 163
    :pswitch_3
    check-cast p1, Lzr2;

    .line 164
    .line 165
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 166
    .line 167
    .line 168
    invoke-virtual {p1}, Lzr2;->p()Z

    .line 169
    .line 170
    .line 171
    move-result p0

    .line 172
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 173
    .line 174
    .line 175
    move-result-object p0

    .line 176
    return-object p0

    .line 177
    :pswitch_4
    check-cast p1, Ljava/util/List;

    .line 178
    .line 179
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->a(Ljava/util/List;)Ljava/lang/CharSequence;

    .line 180
    .line 181
    .line 182
    move-result-object p0

    .line 183
    return-object p0

    .line 184
    :pswitch_5
    check-cast p1, Ljava/util/List;

    .line 185
    .line 186
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->e(Ljava/util/List;)Ljava/lang/CharSequence;

    .line 187
    .line 188
    .line 189
    move-result-object p0

    .line 190
    return-object p0

    .line 191
    :pswitch_6
    check-cast p1, Lrr2;

    .line 192
    .line 193
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 194
    .line 195
    .line 196
    const-string p0, "DELETE FROM entries"

    .line 197
    .line 198
    invoke-virtual {p1, p0}, Lrr2;->d(Ljava/lang/String;)Lzr2;

    .line 199
    .line 200
    .line 201
    move-result-object p0

    .line 202
    :try_start_0
    invoke-virtual {p0}, Lzr2;->p()Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 203
    .line 204
    .line 205
    invoke-interface {p0}, Ljava/lang/AutoCloseable;->close()V

    .line 206
    .line 207
    .line 208
    return-object v0

    .line 209
    :catchall_0
    move-exception p1

    .line 210
    invoke-interface {p0}, Ljava/lang/AutoCloseable;->close()V

    .line 211
    .line 212
    .line 213
    throw p1

    .line 214
    :pswitch_7
    check-cast p1, Lrr2;

    .line 215
    .line 216
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 217
    .line 218
    .line 219
    const-string p0, "DELETE FROM Storage"

    .line 220
    .line 221
    invoke-virtual {p1, p0}, Lrr2;->d(Ljava/lang/String;)Lzr2;

    .line 222
    .line 223
    .line 224
    move-result-object p0

    .line 225
    :try_start_1
    invoke-virtual {p0}, Lzr2;->p()Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 226
    .line 227
    .line 228
    invoke-interface {p0}, Ljava/lang/AutoCloseable;->close()V

    .line 229
    .line 230
    .line 231
    return-object v0

    .line 232
    :catchall_1
    move-exception p1

    .line 233
    invoke-interface {p0}, Ljava/lang/AutoCloseable;->close()V

    .line 234
    .line 235
    .line 236
    throw p1

    .line 237
    :pswitch_8
    check-cast p1, Lrr2;

    .line 238
    .line 239
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 240
    .line 241
    .line 242
    const-string p0, "SELECT `key` FROM entries"

    .line 243
    .line 244
    invoke-virtual {p1, p0}, Lrr2;->d(Ljava/lang/String;)Lzr2;

    .line 245
    .line 246
    .line 247
    move-result-object p0

    .line 248
    :try_start_2
    new-instance p1, Ljava/util/ArrayList;

    .line 249
    .line 250
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 251
    .line 252
    .line 253
    :goto_4
    invoke-virtual {p0}, Lzr2;->p()Z

    .line 254
    .line 255
    .line 256
    move-result v0

    .line 257
    if-eqz v0, :cond_7

    .line 258
    .line 259
    invoke-virtual {p0, v1}, Lzr2;->j(I)Ljava/lang/String;

    .line 260
    .line 261
    .line 262
    move-result-object v0

    .line 263
    invoke-virtual {p1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 264
    .line 265
    .line 266
    goto :goto_4

    .line 267
    :cond_7
    invoke-interface {p0}, Ljava/lang/AutoCloseable;->close()V

    .line 268
    .line 269
    .line 270
    return-object p1

    .line 271
    :catchall_2
    move-exception p1

    .line 272
    invoke-interface {p0}, Ljava/lang/AutoCloseable;->close()V

    .line 273
    .line 274
    .line 275
    throw p1

    .line 276
    :pswitch_9
    check-cast p1, Lrr2;

    .line 277
    .line 278
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 279
    .line 280
    .line 281
    const-string p0, "SELECT `key` FROM Storage"

    .line 282
    .line 283
    invoke-virtual {p1, p0}, Lrr2;->d(Ljava/lang/String;)Lzr2;

    .line 284
    .line 285
    .line 286
    move-result-object p0

    .line 287
    :try_start_3
    new-instance p1, Ljava/util/ArrayList;

    .line 288
    .line 289
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 290
    .line 291
    .line 292
    :goto_5
    invoke-virtual {p0}, Lzr2;->p()Z

    .line 293
    .line 294
    .line 295
    move-result v0

    .line 296
    if-eqz v0, :cond_8

    .line 297
    .line 298
    invoke-virtual {p0, v1}, Lzr2;->j(I)Ljava/lang/String;

    .line 299
    .line 300
    .line 301
    move-result-object v0

    .line 302
    invoke-virtual {p1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_3

    .line 303
    .line 304
    .line 305
    goto :goto_5

    .line 306
    :cond_8
    invoke-interface {p0}, Ljava/lang/AutoCloseable;->close()V

    .line 307
    .line 308
    .line 309
    return-object p1

    .line 310
    :catchall_3
    move-exception p1

    .line 311
    invoke-interface {p0}, Ljava/lang/AutoCloseable;->close()V

    .line 312
    .line 313
    .line 314
    throw p1

    .line 315
    :pswitch_a
    check-cast p1, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

    .line 316
    .line 317
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;->a(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;)Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;

    .line 318
    .line 319
    .line 320
    move-result-object p0

    .line 321
    return-object p0

    .line 322
    :pswitch_b
    check-cast p1, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

    .line 323
    .line 324
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;->b(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;)Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;

    .line 325
    .line 326
    .line 327
    move-result-object p0

    .line 328
    return-object p0

    .line 329
    :pswitch_c
    if-nez p1, :cond_9

    .line 330
    .line 331
    const/4 v1, 0x1

    .line 332
    :cond_9
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 333
    .line 334
    .line 335
    move-result-object p0

    .line 336
    return-object p0

    .line 337
    :pswitch_d
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 338
    .line 339
    .line 340
    sget-object p0, Lc32;->a:Le0;

    .line 341
    .line 342
    invoke-virtual {p0}, Le0;->a()Ljava/util/Random;

    .line 343
    .line 344
    .line 345
    move-result-object p0

    .line 346
    const/high16 p1, 0x7fff0000

    .line 347
    .line 348
    invoke-virtual {p0, p1}, Ljava/util/Random;->nextInt(I)I

    .line 349
    .line 350
    .line 351
    move-result p0

    .line 352
    const/high16 p1, 0x10000

    .line 353
    .line 354
    add-int/2addr p0, p1

    .line 355
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 356
    .line 357
    .line 358
    move-result-object p0

    .line 359
    return-object p0

    .line 360
    :pswitch_e
    check-cast p1, Lpa0;

    .line 361
    .line 362
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 363
    .line 364
    .line 365
    new-instance p0, Lrw1;

    .line 366
    .line 367
    invoke-direct {p0, v1}, Lrw1;-><init>(I)V

    .line 368
    .line 369
    .line 370
    throw p0

    .line 371
    :pswitch_f
    check-cast p1, Ln13;

    .line 372
    .line 373
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 374
    .line 375
    .line 376
    sget-object p0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 377
    .line 378
    return-object p0

    .line 379
    :pswitch_10
    check-cast p1, Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;

    .line 380
    .line 381
    invoke-static {p1}, Lcom/facebook/react/common/mapbuffer/ReadableMapBuffer;->b(Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;)Ljava/lang/CharSequence;

    .line 382
    .line 383
    .line 384
    move-result-object p0

    .line 385
    return-object p0

    .line 386
    nop

    .line 387
    :pswitch_data_0
    .packed-switch 0x0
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
