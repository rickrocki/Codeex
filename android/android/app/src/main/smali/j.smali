.class public final synthetic Lj;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 11
    iput-byte p2, p0, Lj;->W:B

    iput-object p1, p0, Lj;->X:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lju1;Liu1;)V
    .locals 0

    .line 1
    const/16 p2, 0x16

    .line 2
    .line 3
    iput-byte p2, p0, Lj;->W:B

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    iput-object p1, p0, Lj;->X:Ljava/lang/Object;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 3

    .line 1
    iget-byte v0, p0, Lj;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    sget-object v2, Ln13;->a:Ln13;

    .line 5
    .line 6
    iget-object p0, p0, Lj;->X:Ljava/lang/Object;

    .line 7
    .line 8
    packed-switch v0, :pswitch_data_0

    .line 9
    .line 10
    .line 11
    check-cast p0, Ll8;

    .line 12
    .line 13
    iget-object p0, p0, Ll8;->b0:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast p0, Lpa;

    .line 16
    .line 17
    invoke-virtual {p0, p1}, Lpa;->addLast(Ljava/lang/Object;)V

    .line 18
    .line 19
    .line 20
    return-object v2

    .line 21
    :pswitch_0
    check-cast p0, Lcd0;

    .line 22
    .line 23
    iget-object p0, p0, Lcd0;->a0:Ljava/lang/Object;

    .line 24
    .line 25
    check-cast p0, Lpa;

    .line 26
    .line 27
    invoke-virtual {p0, p1}, Lpa;->addLast(Ljava/lang/Object;)V

    .line 28
    .line 29
    .line 30
    return-object v2

    .line 31
    :pswitch_1
    check-cast p0, Lf32;

    .line 32
    .line 33
    check-cast p1, Ljava/lang/Integer;

    .line 34
    .line 35
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 36
    .line 37
    .line 38
    move-result p1

    .line 39
    new-instance v0, Ljava/lang/StringBuilder;

    .line 40
    .line 41
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 42
    .line 43
    .line 44
    iget-object v1, p0, Lf32;->e:[Ljava/lang/String;

    .line 45
    .line 46
    aget-object v1, v1, p1

    .line 47
    .line 48
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 49
    .line 50
    .line 51
    const-string v1, ": "

    .line 52
    .line 53
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 54
    .line 55
    .line 56
    invoke-virtual {p0, p1}, Lf32;->i(I)Lak2;

    .line 57
    .line 58
    .line 59
    move-result-object p0

    .line 60
    invoke-interface {p0}, Lak2;->a()Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object p0

    .line 64
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 65
    .line 66
    .line 67
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 68
    .line 69
    .line 70
    move-result-object p0

    .line 71
    return-object p0

    .line 72
    :pswitch_2
    check-cast p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;

    .line 73
    .line 74
    check-cast p1, Ljava/util/List;

    .line 75
    .line 76
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->b(Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;Ljava/util/List;)Ln13;

    .line 77
    .line 78
    .line 79
    move-result-object p0

    .line 80
    return-object p0

    .line 81
    :pswitch_3
    check-cast p0, Lfx1;

    .line 82
    .line 83
    check-cast p1, Li10;

    .line 84
    .line 85
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 86
    .line 87
    .line 88
    iget-object p0, p0, Lfx1;->b:Ljava/util/List;

    .line 89
    .line 90
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 91
    .line 92
    .line 93
    iput-object p0, p1, Li10;->b:Ljava/util/List;

    .line 94
    .line 95
    return-object v2

    .line 96
    :pswitch_4
    check-cast p0, Lcom/swmansion/reanimated/NativeProxy;

    .line 97
    .line 98
    check-cast p1, Lsy0;

    .line 99
    .line 100
    invoke-static {p0, p1}, Lcom/swmansion/reanimated/NativeProxy;->g(Lcom/swmansion/reanimated/NativeProxy;Lsy0;)Ln13;

    .line 101
    .line 102
    .line 103
    move-result-object p0

    .line 104
    return-object p0

    .line 105
    :pswitch_5
    check-cast p0, Ljava/util/Set;

    .line 106
    .line 107
    check-cast p1, Lcom/facebook/react/bridge/ReadableArrayBuilder;

    .line 108
    .line 109
    invoke-static {p0, p1}, Lcom/facebook/react/animated/NativeAnimatedModule;->b(Ljava/util/Set;Lcom/facebook/react/bridge/ReadableArrayBuilder;)Ln13;

    .line 110
    .line 111
    .line 112
    move-result-object p0

    .line 113
    return-object p0

    .line 114
    :pswitch_6
    check-cast p0, Lju1;

    .line 115
    .line 116
    check-cast p1, Ljava/lang/Throwable;

    .line 117
    .line 118
    invoke-virtual {p0, v1}, Lju1;->b(Ljava/lang/Object;)V

    .line 119
    .line 120
    .line 121
    return-object v2

    .line 122
    :pswitch_7
    check-cast p0, Lcom/facebook/react/fabric/mounting/MountItemDispatcher;

    .line 123
    .line 124
    check-cast p1, Lcom/facebook/react/fabric/mounting/mountitems/DispatchCommandMountItem;

    .line 125
    .line 126
    invoke-static {p0, p1}, Lcom/facebook/react/fabric/mounting/MountItemDispatcher;->c(Lcom/facebook/react/fabric/mounting/MountItemDispatcher;Lcom/facebook/react/fabric/mounting/mountitems/DispatchCommandMountItem;)Ln13;

    .line 127
    .line 128
    .line 129
    move-result-object p0

    .line 130
    return-object p0

    .line 131
    :pswitch_8
    check-cast p0, Ljava/util/HashMap;

    .line 132
    .line 133
    check-cast p1, Ljava/lang/Integer;

    .line 134
    .line 135
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 136
    .line 137
    .line 138
    move-result p1

    .line 139
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/MeasurementStore;->a(Ljava/util/HashMap;I)F

    .line 140
    .line 141
    .line 142
    move-result p0

    .line 143
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 144
    .line 145
    .line 146
    move-result-object p0

    .line 147
    return-object p0

    .line 148
    :pswitch_9
    check-cast p0, Lcom/facebook/react/views/view/ReactViewGroup;

    .line 149
    .line 150
    check-cast p1, Landroid/view/View;

    .line 151
    .line 152
    invoke-static {p0, p1}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->a(Lcom/facebook/react/views/view/ReactViewGroup;Landroid/view/View;)Ljava/lang/Comparable;

    .line 153
    .line 154
    .line 155
    move-result-object p0

    .line 156
    return-object p0

    .line 157
    :pswitch_a
    check-cast p0, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;

    .line 158
    .line 159
    check-cast p1, Landroid/view/View;

    .line 160
    .line 161
    invoke-static {p0, p1}, Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;->b(Lcom/facebook/react/views/scroll/MaintainVisibleScrollPositionHelper;Landroid/view/View;)Ljava/lang/Comparable;

    .line 162
    .line 163
    .line 164
    move-result-object p0

    .line 165
    return-object p0

    .line 166
    :pswitch_b
    check-cast p0, Lsw;

    .line 167
    .line 168
    check-cast p1, Ljava/lang/Void;

    .line 169
    .line 170
    iget-object p0, p0, Lsw;->m:Lfn;

    .line 171
    .line 172
    return-object p0

    .line 173
    :pswitch_c
    check-cast p0, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 174
    .line 175
    check-cast p1, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 176
    .line 177
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->a(Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;Lcom/swmansion/enriched/markdown/input/model/BlockRange;)Ljava/lang/String;

    .line 178
    .line 179
    .line 180
    move-result-object p0

    .line 181
    return-object p0

    .line 182
    :pswitch_d
    check-cast p0, Lcom/margelo/nitro/image/HybridImageView;

    .line 183
    .line 184
    check-cast p1, Ljava/lang/Boolean;

    .line 185
    .line 186
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 187
    .line 188
    .line 189
    move-result p1

    .line 190
    invoke-static {p0, p1}, Lcom/margelo/nitro/image/HybridImageView;->l(Lcom/margelo/nitro/image/HybridImageView;Z)Ln13;

    .line 191
    .line 192
    .line 193
    move-result-object p0

    .line 194
    return-object p0

    .line 195
    :pswitch_e
    check-cast p0, Lcom/margelo/nitro/image/HybridImageLoader;

    .line 196
    .line 197
    check-cast p1, Lcom/margelo/nitro/image/HybridImageSpec;

    .line 198
    .line 199
    invoke-static {p0, p1}, Lcom/margelo/nitro/image/HybridImageLoader;->m(Lcom/margelo/nitro/image/HybridImageLoader;Lcom/margelo/nitro/image/HybridImageSpec;)Ln13;

    .line 200
    .line 201
    .line 202
    move-result-object p0

    .line 203
    return-object p0

    .line 204
    :pswitch_f
    check-cast p0, Landroid/text/Editable;

    .line 205
    .line 206
    check-cast p1, Ljava/lang/Integer;

    .line 207
    .line 208
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 209
    .line 210
    .line 211
    move-result p1

    .line 212
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/input/editing/EditPipeline;->b(Landroid/text/Editable;I)Z

    .line 213
    .line 214
    .line 215
    move-result p0

    .line 216
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 217
    .line 218
    .line 219
    move-result-object p0

    .line 220
    return-object p0

    .line 221
    :pswitch_10
    check-cast p0, Lsy0;

    .line 222
    .line 223
    check-cast p1, Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 224
    .line 225
    invoke-static {p0, p1}, Lcom/facebook/react/defaults/DefaultTurboModuleManagerDelegate$Builder;->b(Lsy0;Lcom/facebook/react/bridge/ReactApplicationContext;)Ljava/util/List;

    .line 226
    .line 227
    .line 228
    move-result-object p0

    .line 229
    return-object p0

    .line 230
    :pswitch_11
    check-cast p0, Lkotlin/jvm/functions/Function1;

    .line 231
    .line 232
    check-cast p1, Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 233
    .line 234
    invoke-static {p0, p1}, Lcom/facebook/react/defaults/DefaultTurboModuleManagerDelegate$Builder;->a(Lkotlin/jvm/functions/Function1;Lcom/facebook/react/bridge/ReactApplicationContext;)Ljava/util/List;

    .line 235
    .line 236
    .line 237
    move-result-object p0

    .line 238
    return-object p0

    .line 239
    :pswitch_12
    check-cast p0, Lma0;

    .line 240
    .line 241
    iget-object v0, p0, Lma0;->i:Lxt2;

    .line 242
    .line 243
    check-cast p1, Ljava/lang/Throwable;

    .line 244
    .line 245
    if-eqz p1, :cond_0

    .line 246
    .line 247
    iget-object p0, p0, Lma0;->g:Lna0;

    .line 248
    .line 249
    new-instance v1, Ljs0;

    .line 250
    .line 251
    invoke-direct {v1, p1}, Ljs0;-><init>(Ljava/lang/Throwable;)V

    .line 252
    .line 253
    .line 254
    invoke-virtual {p0, v1}, Lna0;->b(Lpo2;)V

    .line 255
    .line 256
    .line 257
    :cond_0
    invoke-virtual {v0}, Lxt2;->a()Z

    .line 258
    .line 259
    .line 260
    move-result p0

    .line 261
    if-eqz p0, :cond_1

    .line 262
    .line 263
    invoke-virtual {v0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 264
    .line 265
    .line 266
    move-result-object p0

    .line 267
    check-cast p0, Lqr0;

    .line 268
    .line 269
    invoke-virtual {p0}, Lqr0;->close()V

    .line 270
    .line 271
    .line 272
    :cond_1
    return-object v2

    .line 273
    :pswitch_13
    check-cast p0, Lcom/dsh/mobile/DSHTelegramLoginModule;

    .line 274
    .line 275
    check-cast p1, Landroid/net/Uri;

    .line 276
    .line 277
    invoke-static {p0, p1}, Lcom/dsh/mobile/DSHTelegramLoginModule;->c(Lcom/dsh/mobile/DSHTelegramLoginModule;Landroid/net/Uri;)Z

    .line 278
    .line 279
    .line 280
    move-result p0

    .line 281
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 282
    .line 283
    .line 284
    move-result-object p0

    .line 285
    return-object p0

    .line 286
    :pswitch_14
    check-cast p0, Lcom/dsh/mobile/DSHOutboxModule;

    .line 287
    .line 288
    check-cast p1, Ljava/util/Map;

    .line 289
    .line 290
    invoke-static {p0, p1}, Lcom/dsh/mobile/DSHOutboxModule;->b(Lcom/dsh/mobile/DSHOutboxModule;Ljava/util/Map;)Ln13;

    .line 291
    .line 292
    .line 293
    move-result-object p0

    .line 294
    return-object p0

    .line 295
    :pswitch_15
    check-cast p0, Lcn;

    .line 296
    .line 297
    check-cast p1, Ljava/lang/Throwable;

    .line 298
    .line 299
    if-eqz p1, :cond_3

    .line 300
    .line 301
    instance-of v0, p1, Ljava/util/concurrent/CancellationException;

    .line 302
    .line 303
    if-eqz v0, :cond_2

    .line 304
    .line 305
    invoke-virtual {p0}, Lcn;->c()V

    .line 306
    .line 307
    .line 308
    goto :goto_0

    .line 309
    :cond_2
    invoke-virtual {p0, p1}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 310
    .line 311
    .line 312
    goto :goto_0

    .line 313
    :cond_3
    invoke-virtual {p0, v1}, Lcn;->b(Ljava/lang/Object;)Z

    .line 314
    .line 315
    .line 316
    :goto_0
    return-object v2

    .line 317
    :pswitch_16
    check-cast p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;

    .line 318
    .line 319
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/RenderedSegment;

    .line 320
    .line 321
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->b(Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;Lcom/swmansion/enriched/markdown/segments/RenderedSegment;)Landroid/view/View;

    .line 322
    .line 323
    .line 324
    move-result-object p0

    .line 325
    return-object p0

    .line 326
    :pswitch_17
    check-cast p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 327
    .line 328
    check-cast p1, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;

    .line 329
    .line 330
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->e(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;)Ln13;

    .line 331
    .line 332
    .line 333
    move-result-object p0

    .line 334
    return-object p0

    .line 335
    :pswitch_18
    check-cast p0, Liu;

    .line 336
    .line 337
    check-cast p1, Lou;

    .line 338
    .line 339
    iget-object p1, p1, Lou;->a:Liu;

    .line 340
    .line 341
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 342
    .line 343
    .line 344
    move-result p0

    .line 345
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 346
    .line 347
    .line 348
    move-result-object p0

    .line 349
    return-object p0

    .line 350
    :pswitch_19
    check-cast p0, Ltp;

    .line 351
    .line 352
    check-cast p1, Lu2;

    .line 353
    .line 354
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 355
    .line 356
    .line 357
    iget-object p0, p0, Ltp;->f:Ll8;

    .line 358
    .line 359
    new-instance v0, Lmd2;

    .line 360
    .line 361
    invoke-direct {v0, p1}, Lmd2;-><init>(Lu2;)V

    .line 362
    .line 363
    .line 364
    iget-object p0, p0, Ll8;->a0:Ljava/lang/Object;

    .line 365
    .line 366
    check-cast p0, Lkl;

    .line 367
    .line 368
    invoke-interface {p0, v0}, Lsj2;->g(Ljava/lang/Object;)Ljava/lang/Object;

    .line 369
    .line 370
    .line 371
    return-object v2

    .line 372
    :pswitch_1a
    check-cast p0, Lod2;

    .line 373
    .line 374
    check-cast p1, Ljava/lang/Throwable;

    .line 375
    .line 376
    iget-object p0, p0, Lod2;->b:Lp30;

    .line 377
    .line 378
    invoke-virtual {p0, v2}, Loh1;->T(Ljava/lang/Object;)Z

    .line 379
    .line 380
    .line 381
    return-object v2

    .line 382
    :pswitch_1b
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 383
    .line 384
    check-cast p1, Ljava/lang/Integer;

    .line 385
    .line 386
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 387
    .line 388
    .line 389
    move-result p1

    .line 390
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$Companion;->a(Lcom/swmansion/enriched/markdown/styles/StyleConfig;I)F

    .line 391
    .line 392
    .line 393
    move-result p0

    .line 394
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 395
    .line 396
    .line 397
    move-result-object p0

    .line 398
    return-object p0

    .line 399
    :pswitch_1c
    check-cast p0, La0;

    .line 400
    .line 401
    if-ne p1, p0, :cond_4

    .line 402
    .line 403
    const-string p0, "(this Collection)"

    .line 404
    .line 405
    goto :goto_1

    .line 406
    :cond_4
    invoke-static {p1}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    .line 407
    .line 408
    .line 409
    move-result-object p0

    .line 410
    :goto_1
    return-object p0

    .line 411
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
