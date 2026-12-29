.class public final synthetic Lzh;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lzh;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lzh;->X:Ljava/lang/Object;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 10

    .line 1
    iget-byte v0, p0, Lzh;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x0

    .line 5
    const/4 v3, 0x1

    .line 6
    iget-object p0, p0, Lzh;->X:Ljava/lang/Object;

    .line 7
    .line 8
    packed-switch v0, :pswitch_data_0

    .line 9
    .line 10
    .line 11
    check-cast p0, Ljava/util/List;

    .line 12
    .line 13
    move-object v6, p1

    .line 14
    check-cast v6, Ljava/lang/CharSequence;

    .line 15
    .line 16
    check-cast p2, Ljava/lang/Integer;

    .line 17
    .line 18
    invoke-virtual {p2}, Ljava/lang/Integer;->intValue()I

    .line 19
    .line 20
    .line 21
    move-result p1

    .line 22
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    invoke-interface {p0}, Ljava/util/Collection;->size()I

    .line 26
    .line 27
    .line 28
    move-result p2

    .line 29
    if-ne p2, v3, :cond_0

    .line 30
    .line 31
    invoke-static {p0}, Lp20;->O(Ljava/util/List;)Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    check-cast p0, Ljava/lang/String;

    .line 36
    .line 37
    const/4 p2, 0x4

    .line 38
    invoke-static {v6, p0, p1, v1, p2}, Lrq2;->v(Ljava/lang/CharSequence;Ljava/lang/String;IZI)I

    .line 39
    .line 40
    .line 41
    move-result p1

    .line 42
    if-ltz p1, :cond_d

    .line 43
    .line 44
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 45
    .line 46
    .line 47
    move-result-object p1

    .line 48
    new-instance p2, Li12;

    .line 49
    .line 50
    invoke-direct {p2, p1, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 51
    .line 52
    .line 53
    goto/16 :goto_4

    .line 54
    .line 55
    :cond_0
    new-instance p2, Lof1;

    .line 56
    .line 57
    if-gez p1, :cond_1

    .line 58
    .line 59
    move p1, v1

    .line 60
    :cond_1
    invoke-interface {v6}, Ljava/lang/CharSequence;->length()I

    .line 61
    .line 62
    .line 63
    move-result v0

    .line 64
    invoke-direct {p2, p1, v0, v3}, Lmf1;-><init>(III)V

    .line 65
    .line 66
    .line 67
    instance-of v0, v6, Ljava/lang/String;

    .line 68
    .line 69
    iget v3, p2, Lmf1;->Y:I

    .line 70
    .line 71
    iget p2, p2, Lmf1;->X:I

    .line 72
    .line 73
    if-eqz v0, :cond_7

    .line 74
    .line 75
    if-lez v3, :cond_2

    .line 76
    .line 77
    if-le p1, p2, :cond_3

    .line 78
    .line 79
    :cond_2
    if-gez v3, :cond_d

    .line 80
    .line 81
    if-gt p2, p1, :cond_d

    .line 82
    .line 83
    :cond_3
    :goto_0
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 84
    .line 85
    .line 86
    move-result-object v0

    .line 87
    :cond_4
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 88
    .line 89
    .line 90
    move-result v4

    .line 91
    if-eqz v4, :cond_5

    .line 92
    .line 93
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    move-result-object v4

    .line 97
    move-object v5, v4

    .line 98
    check-cast v5, Ljava/lang/String;

    .line 99
    .line 100
    move-object v7, v6

    .line 101
    check-cast v7, Ljava/lang/String;

    .line 102
    .line 103
    invoke-virtual {v5}, Ljava/lang/String;->length()I

    .line 104
    .line 105
    .line 106
    move-result v8

    .line 107
    invoke-virtual {v5, v1, v7, p1, v8}, Ljava/lang/String;->regionMatches(ILjava/lang/String;II)Z

    .line 108
    .line 109
    .line 110
    move-result v5

    .line 111
    if-eqz v5, :cond_4

    .line 112
    .line 113
    goto :goto_1

    .line 114
    :cond_5
    move-object v4, v2

    .line 115
    :goto_1
    check-cast v4, Ljava/lang/String;

    .line 116
    .line 117
    if-eqz v4, :cond_6

    .line 118
    .line 119
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 120
    .line 121
    .line 122
    move-result-object p0

    .line 123
    new-instance p2, Li12;

    .line 124
    .line 125
    invoke-direct {p2, p0, v4}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 126
    .line 127
    .line 128
    goto :goto_4

    .line 129
    :cond_6
    if-eq p1, p2, :cond_d

    .line 130
    .line 131
    add-int/2addr p1, v3

    .line 132
    goto :goto_0

    .line 133
    :cond_7
    if-lez v3, :cond_8

    .line 134
    .line 135
    if-le p1, p2, :cond_9

    .line 136
    .line 137
    :cond_8
    if-gez v3, :cond_d

    .line 138
    .line 139
    if-gt p2, p1, :cond_d

    .line 140
    .line 141
    :cond_9
    move v7, p1

    .line 142
    :goto_2
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 143
    .line 144
    .line 145
    move-result-object p1

    .line 146
    :cond_a
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 147
    .line 148
    .line 149
    move-result v0

    .line 150
    if-eqz v0, :cond_b

    .line 151
    .line 152
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 153
    .line 154
    .line 155
    move-result-object v0

    .line 156
    move-object v4, v0

    .line 157
    check-cast v4, Ljava/lang/String;

    .line 158
    .line 159
    const/4 v5, 0x0

    .line 160
    invoke-virtual {v4}, Ljava/lang/String;->length()I

    .line 161
    .line 162
    .line 163
    move-result v8

    .line 164
    const/4 v9, 0x0

    .line 165
    invoke-static/range {v4 .. v9}, Lrq2;->D(Ljava/lang/CharSequence;ILjava/lang/CharSequence;IIZ)Z

    .line 166
    .line 167
    .line 168
    move-result v1

    .line 169
    if-eqz v1, :cond_a

    .line 170
    .line 171
    goto :goto_3

    .line 172
    :cond_b
    move-object v0, v2

    .line 173
    :goto_3
    check-cast v0, Ljava/lang/String;

    .line 174
    .line 175
    if-eqz v0, :cond_c

    .line 176
    .line 177
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 178
    .line 179
    .line 180
    move-result-object p0

    .line 181
    new-instance p2, Li12;

    .line 182
    .line 183
    invoke-direct {p2, p0, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 184
    .line 185
    .line 186
    goto :goto_4

    .line 187
    :cond_c
    if-eq v7, p2, :cond_d

    .line 188
    .line 189
    add-int/2addr v7, v3

    .line 190
    goto :goto_2

    .line 191
    :cond_d
    move-object p2, v2

    .line 192
    :goto_4
    if-eqz p2, :cond_e

    .line 193
    .line 194
    iget-object p0, p2, Li12;->W:Ljava/lang/Object;

    .line 195
    .line 196
    iget-object p1, p2, Li12;->X:Ljava/lang/Object;

    .line 197
    .line 198
    check-cast p1, Ljava/lang/String;

    .line 199
    .line 200
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 201
    .line 202
    .line 203
    move-result p1

    .line 204
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 205
    .line 206
    .line 207
    move-result-object p1

    .line 208
    new-instance v2, Li12;

    .line 209
    .line 210
    invoke-direct {v2, p0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 211
    .line 212
    .line 213
    :cond_e
    return-object v2

    .line 214
    :pswitch_0
    check-cast p0, [C

    .line 215
    .line 216
    check-cast p1, Ljava/lang/CharSequence;

    .line 217
    .line 218
    check-cast p2, Ljava/lang/Integer;

    .line 219
    .line 220
    invoke-virtual {p2}, Ljava/lang/Integer;->intValue()I

    .line 221
    .line 222
    .line 223
    move-result p2

    .line 224
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 225
    .line 226
    .line 227
    invoke-static {p1, p0, p2, v1}, Lrq2;->w(Ljava/lang/CharSequence;[CIZ)I

    .line 228
    .line 229
    .line 230
    move-result p0

    .line 231
    if-ltz p0, :cond_f

    .line 232
    .line 233
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 234
    .line 235
    .line 236
    move-result-object p0

    .line 237
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 238
    .line 239
    .line 240
    move-result-object p1

    .line 241
    new-instance v2, Li12;

    .line 242
    .line 243
    invoke-direct {v2, p0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 244
    .line 245
    .line 246
    :cond_f
    return-object v2

    .line 247
    :pswitch_1
    check-cast p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;

    .line 248
    .line 249
    check-cast p1, Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;

    .line 250
    .line 251
    check-cast p2, Lsy0;

    .line 252
    .line 253
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;->a(Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;Lsy0;)Ln13;

    .line 254
    .line 255
    .line 256
    move-result-object p0

    .line 257
    return-object p0

    .line 258
    :pswitch_2
    check-cast p0, Lch2;

    .line 259
    .line 260
    check-cast p1, Ljava/lang/Integer;

    .line 261
    .line 262
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 263
    .line 264
    .line 265
    move-result v0

    .line 266
    check-cast p2, Le70;

    .line 267
    .line 268
    invoke-interface {p2}, Le70;->getKey()Lf70;

    .line 269
    .line 270
    .line 271
    move-result-object p1

    .line 272
    iget-object p0, p0, Lch2;->X:Lg70;

    .line 273
    .line 274
    invoke-interface {p0, p1}, Lg70;->J(Lf70;)Le70;

    .line 275
    .line 276
    .line 277
    move-result-object p0

    .line 278
    sget-object v1, La24;->Z:La24;

    .line 279
    .line 280
    if-eq p1, v1, :cond_10

    .line 281
    .line 282
    if-eq p2, p0, :cond_13

    .line 283
    .line 284
    const/high16 v0, -0x80000000

    .line 285
    .line 286
    goto :goto_6

    .line 287
    :cond_10
    move-object v1, p0

    .line 288
    check-cast v1, Lzg1;

    .line 289
    .line 290
    check-cast p2, Lzg1;

    .line 291
    .line 292
    :goto_5
    if-eqz p2, :cond_12

    .line 293
    .line 294
    if-eq p2, v1, :cond_11

    .line 295
    .line 296
    instance-of p0, p2, Lmi2;

    .line 297
    .line 298
    if-nez p0, :cond_16

    .line 299
    .line 300
    :cond_11
    move-object v2, p2

    .line 301
    :cond_12
    if-ne v2, v1, :cond_15

    .line 302
    .line 303
    if-eqz v1, :cond_14

    .line 304
    .line 305
    :cond_13
    add-int/lit8 v0, v0, 0x1

    .line 306
    .line 307
    :cond_14
    :goto_6
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 308
    .line 309
    .line 310
    move-result-object p0

    .line 311
    return-object p0

    .line 312
    :cond_15
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 313
    .line 314
    new-instance p1, Ljava/lang/StringBuilder;

    .line 315
    .line 316
    const-string p2, "Flow invariant is violated:\n\t\tEmission from another coroutine is detected.\n\t\tChild of "

    .line 317
    .line 318
    invoke-direct {p1, p2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 319
    .line 320
    .line 321
    invoke-virtual {p1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 322
    .line 323
    .line 324
    const-string p2, ", expected child of "

    .line 325
    .line 326
    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 327
    .line 328
    .line 329
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 330
    .line 331
    .line 332
    const-string p2, ".\n\t\tFlowCollector is not thread-safe and concurrent emissions are prohibited.\n\t\tTo mitigate this restriction please use \'channelFlow\' builder instead of \'flow\'"

    .line 333
    .line 334
    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 335
    .line 336
    .line 337
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 338
    .line 339
    .line 340
    move-result-object p1

    .line 341
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 342
    .line 343
    .line 344
    move-result-object p1

    .line 345
    invoke-direct {p0, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 346
    .line 347
    .line 348
    throw p0

    .line 349
    :cond_16
    check-cast p2, Lmi2;

    .line 350
    .line 351
    sget-object p0, Lfb;->a:Lsun/misc/Unsafe;

    .line 352
    .line 353
    sget-wide v3, Loh1;->W:J

    .line 354
    .line 355
    invoke-virtual {p0, p2, v3, v4}, Lsun/misc/Unsafe;->getObjectVolatile(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 356
    .line 357
    .line 358
    move-result-object p0

    .line 359
    check-cast p0, Lu00;

    .line 360
    .line 361
    if-eqz p0, :cond_17

    .line 362
    .line 363
    invoke-interface {p0}, Lu00;->getParent()Lzg1;

    .line 364
    .line 365
    .line 366
    move-result-object p0

    .line 367
    move-object p2, p0

    .line 368
    goto :goto_5

    .line 369
    :cond_17
    move-object p2, v2

    .line 370
    goto :goto_5

    .line 371
    :pswitch_3
    check-cast p0, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;

    .line 372
    .line 373
    check-cast p1, Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;

    .line 374
    .line 375
    check-cast p2, Lsy0;

    .line 376
    .line 377
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;->a(Lcom/swmansion/enriched/markdown/spoiler/ParticleStrategy;Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;Lsy0;)Ln13;

    .line 378
    .line 379
    .line 380
    move-result-object p0

    .line 381
    return-object p0

    .line 382
    :pswitch_4
    check-cast p0, Lcom/swmansion/reanimated/NativeProxy;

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
    check-cast p2, Lcom/facebook/react/bridge/JavaOnlyMap;

    .line 391
    .line 392
    invoke-static {p0, p1, p2}, Lcom/swmansion/reanimated/NativeProxy;->c(Lcom/swmansion/reanimated/NativeProxy;ILcom/facebook/react/bridge/JavaOnlyMap;)Ln13;

    .line 393
    .line 394
    .line 395
    move-result-object p0

    .line 396
    return-object p0

    .line 397
    :pswitch_5
    check-cast p0, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;

    .line 398
    .line 399
    check-cast p1, Landroid/view/View;

    .line 400
    .line 401
    check-cast p2, Lcom/swmansion/enriched/markdown/segments/RenderedSegment;

    .line 402
    .line 403
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;->a(Lcom/swmansion/enriched/markdown/segments/ContainerNodeView;Landroid/view/View;Lcom/swmansion/enriched/markdown/segments/RenderedSegment;)Ln13;

    .line 404
    .line 405
    .line 406
    move-result-object p0

    .line 407
    return-object p0

    .line 408
    :pswitch_6
    check-cast p0, Ljava/util/ArrayList;

    .line 409
    .line 410
    check-cast p1, Ljava/lang/Integer;

    .line 411
    .line 412
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 413
    .line 414
    .line 415
    move-result p1

    .line 416
    check-cast p2, Lcom/facebook/react/bridge/ReadableMap;

    .line 417
    .line 418
    invoke-static {p0, p1, p2}, Lcom/facebook/react/fabric/mounting/mountitems/BatchedAnimatedPropsMountItem;->a(Ljava/util/ArrayList;ILcom/facebook/react/bridge/ReadableMap;)Ln13;

    .line 419
    .line 420
    .line 421
    move-result-object p0

    .line 422
    return-object p0

    .line 423
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
