.class public final synthetic Lcf1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B


# direct methods
.method public synthetic constructor <init>(B)V
    .locals 0

    .line 1
    iput-byte p1, p0, Lcf1;->W:B

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 3

    .line 1
    iget-byte p0, p0, Lcf1;->W:B

    .line 2
    .line 3
    sget-object v0, Ln13;->a:Ln13;

    .line 4
    .line 5
    packed-switch p0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p1, Ljava/lang/String;

    .line 9
    .line 10
    invoke-static {p1}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlagsLocalAccessor;->b(Ljava/lang/String;)Ljava/lang/CharSequence;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0

    .line 15
    :pswitch_0
    check-cast p1, Ljava/lang/String;

    .line 16
    .line 17
    invoke-static {p1}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlagsLocalAccessor;->a(Ljava/lang/String;)Ljava/lang/CharSequence;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0

    .line 22
    :pswitch_1
    check-cast p1, Ljava/lang/Byte;

    .line 23
    .line 24
    invoke-virtual {p1}, Ljava/lang/Byte;->byteValue()B

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    invoke-static {p0}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilUtils$Companion;->a(B)Ljava/lang/CharSequence;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    return-object p0

    .line 33
    :pswitch_2
    check-cast p1, Ljava/lang/String;

    .line 34
    .line 35
    invoke-static {p1}, Lcom/ReactNativeBlobUtil/ReactNativeBlobUtilBackground$Record;->a(Ljava/lang/String;)Ljava/lang/CharSequence;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    return-object p0

    .line 40
    :pswitch_3
    check-cast p1, Ljava/util/Map;

    .line 41
    .line 42
    invoke-static {p1}, Lcom/facebook/react/ReactHost;->b(Ljava/util/Map;)Ljava/util/Map;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    return-object p0

    .line 47
    :pswitch_4
    check-cast p1, Ljava/lang/Boolean;

    .line 48
    .line 49
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 50
    .line 51
    .line 52
    move-result p0

    .line 53
    invoke-static {p0}, Lcom/facebook/react/ReactHost;->a(Z)Ln13;

    .line 54
    .line 55
    .line 56
    move-result-object p0

    .line 57
    return-object p0

    .line 58
    :pswitch_5
    check-cast p1, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;

    .line 59
    .line 60
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment;->b(Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;)Z

    .line 61
    .line 62
    .line 63
    move-result p0

    .line 64
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 65
    .line 66
    .line 67
    move-result-object p0

    .line 68
    return-object p0

    .line 69
    :pswitch_6
    check-cast p1, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;

    .line 70
    .line 71
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment;->c(Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;)Z

    .line 72
    .line 73
    .line 74
    move-result p0

    .line 75
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 76
    .line 77
    .line 78
    move-result-object p0

    .line 79
    return-object p0

    .line 80
    :pswitch_7
    check-cast p1, Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;

    .line 81
    .line 82
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/input/formatting/RangeEditAdjustment;->a(Lcom/swmansion/enriched/markdown/input/model/MutableRangeBounds;)Z

    .line 83
    .line 84
    .line 85
    move-result p0

    .line 86
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 87
    .line 88
    .line 89
    move-result-object p0

    .line 90
    return-object p0

    .line 91
    :pswitch_8
    check-cast p1, Ljava/lang/String;

    .line 92
    .line 93
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 94
    .line 95
    .line 96
    invoke-static {}, Lby3;->a()Lir2;

    .line 97
    .line 98
    .line 99
    move-result-object p0

    .line 100
    new-instance v0, Ll70;

    .line 101
    .line 102
    invoke-direct {v0, p1}, Ll70;-><init>(Ljava/lang/String;)V

    .line 103
    .line 104
    .line 105
    invoke-static {p0, v0}, Lqy3;->e(Le70;Lg70;)Lg70;

    .line 106
    .line 107
    .line 108
    move-result-object p0

    .line 109
    invoke-static {p0}, Lyy3;->a(Lg70;)Ln60;

    .line 110
    .line 111
    .line 112
    move-result-object p0

    .line 113
    return-object p0

    .line 114
    :pswitch_9
    check-cast p1, Landroid/view/View;

    .line 115
    .line 116
    invoke-static {p1}, Lcom/swmansion/gesturehandler/RNSVGHitTester$Companion;->a(Landroid/view/View;)I

    .line 117
    .line 118
    .line 119
    move-result p0

    .line 120
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 121
    .line 122
    .line 123
    move-result-object p0

    .line 124
    return-object p0

    .line 125
    :pswitch_a
    check-cast p1, Ljava/util/List;

    .line 126
    .line 127
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 128
    .line 129
    .line 130
    return-object v0

    .line 131
    :pswitch_b
    check-cast p1, Ljava/lang/Void;

    .line 132
    .line 133
    sget-object p0, Lu52;->X:Lu52;

    .line 134
    .line 135
    return-object p0

    .line 136
    :pswitch_c
    check-cast p1, Ljava/util/Map;

    .line 137
    .line 138
    invoke-static {p1}, Lcom/facebook/react/packagerconnection/PackagerConnectionSettings;->a(Ljava/util/Map;)Ljava/util/Map;

    .line 139
    .line 140
    .line 141
    move-result-object p0

    .line 142
    return-object p0

    .line 143
    :pswitch_d
    check-cast p1, Lqe2;

    .line 144
    .line 145
    invoke-static {p1}, Lcom/dsh/mobile/NetSchedulerModule;->h(Lqe2;)Lqe2;

    .line 146
    .line 147
    .line 148
    move-result-object p0

    .line 149
    return-object p0

    .line 150
    :pswitch_e
    check-cast p1, Ljava/lang/Class;

    .line 151
    .line 152
    invoke-static {p1}, Lcom/swmansion/reanimated/NativeProxy;->d(Ljava/lang/Class;)Ljava/lang/Class;

    .line 153
    .line 154
    .line 155
    move-result-object p0

    .line 156
    return-object p0

    .line 157
    :pswitch_f
    check-cast p1, Landroid/view/ViewParent;

    .line 158
    .line 159
    invoke-static {p1}, Lcom/swmansion/reanimated/NativeProxy;->a(Landroid/view/ViewParent;)Landroid/view/ViewParent;

    .line 160
    .line 161
    .line 162
    move-result-object p0

    .line 163
    return-object p0

    .line 164
    :pswitch_10
    check-cast p1, Ljava/util/Map$Entry;

    .line 165
    .line 166
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 167
    .line 168
    .line 169
    invoke-interface {p1}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 170
    .line 171
    .line 172
    move-result-object p0

    .line 173
    instance-of v0, p0, [B

    .line 174
    .line 175
    if-eqz v0, :cond_0

    .line 176
    .line 177
    check-cast p0, [B

    .line 178
    .line 179
    const/4 v0, 0x0

    .line 180
    const/16 v1, 0x38

    .line 181
    .line 182
    const-string v2, ", "

    .line 183
    .line 184
    invoke-static {p0, v2, v0, v1}, Lbb;->v([BLjava/lang/String;Lkotlin/jvm/functions/Function1;I)Ljava/lang/String;

    .line 185
    .line 186
    .line 187
    move-result-object p0

    .line 188
    goto :goto_0

    .line 189
    :cond_0
    invoke-interface {p1}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 190
    .line 191
    .line 192
    move-result-object p0

    .line 193
    invoke-static {p0}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    .line 194
    .line 195
    .line 196
    move-result-object p0

    .line 197
    :goto_0
    new-instance v0, Ljava/lang/StringBuilder;

    .line 198
    .line 199
    const-string v1, "  "

    .line 200
    .line 201
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 202
    .line 203
    .line 204
    invoke-interface {p1}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 205
    .line 206
    .line 207
    move-result-object p1

    .line 208
    check-cast p1, Ld42;

    .line 209
    .line 210
    iget-object p1, p1, Ld42;->a:Ljava/lang/String;

    .line 211
    .line 212
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 213
    .line 214
    .line 215
    const-string p1, " = "

    .line 216
    .line 217
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 218
    .line 219
    .line 220
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 221
    .line 222
    .line 223
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 224
    .line 225
    .line 226
    move-result-object p0

    .line 227
    return-object p0

    .line 228
    :pswitch_11
    check-cast p1, Ljava/lang/String;

    .line 229
    .line 230
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/spans/MathMeasureHelper;->a(Ljava/lang/String;)Landroid/graphics/Typeface;

    .line 231
    .line 232
    .line 233
    move-result-object p0

    .line 234
    return-object p0

    .line 235
    :pswitch_12
    check-cast p1, Ljava/lang/String;

    .line 236
    .line 237
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->a(Ljava/lang/String;)Landroid/graphics/Typeface;

    .line 238
    .line 239
    .line 240
    move-result-object p0

    .line 241
    return-object p0

    .line 242
    :pswitch_13
    check-cast p1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 243
    .line 244
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/renderer/MathInlineRenderer;->a(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/lang/CharSequence;

    .line 245
    .line 246
    .line 247
    move-result-object p0

    .line 248
    return-object p0

    .line 249
    :pswitch_14
    check-cast p1, Ljava/lang/String;

    .line 250
    .line 251
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->d(Ljava/lang/String;)Landroid/graphics/Typeface;

    .line 252
    .line 253
    .line 254
    move-result-object p0

    .line 255
    return-object p0

    .line 256
    :pswitch_15
    check-cast p1, Ljava/lang/Byte;

    .line 257
    .line 258
    invoke-virtual {p1}, Ljava/lang/Byte;->byteValue()B

    .line 259
    .line 260
    .line 261
    move-result p0

    .line 262
    invoke-static {p0}, Lcom/dsh/mobile/ApplicationRuntime;->c(B)Ljava/lang/CharSequence;

    .line 263
    .line 264
    .line 265
    move-result-object p0

    .line 266
    return-object p0

    .line 267
    :pswitch_16
    check-cast p1, Ljava/lang/Byte;

    .line 268
    .line 269
    invoke-virtual {p1}, Ljava/lang/Byte;->byteValue()B

    .line 270
    .line 271
    .line 272
    move-result p0

    .line 273
    invoke-static {p0}, Lcom/dsh/mobile/LoopbackTunnel$Companion;->a(B)Ljava/lang/CharSequence;

    .line 274
    .line 275
    .line 276
    move-result-object p0

    .line 277
    return-object p0

    .line 278
    :pswitch_17
    check-cast p1, Ljava/lang/ref/WeakReference;

    .line 279
    .line 280
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->e(Ljava/lang/ref/WeakReference;)Z

    .line 281
    .line 282
    .line 283
    move-result p0

    .line 284
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 285
    .line 286
    .line 287
    move-result-object p0

    .line 288
    return-object p0

    .line 289
    :pswitch_18
    check-cast p1, Ljava/util/Map$Entry;

    .line 290
    .line 291
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 292
    .line 293
    .line 294
    invoke-interface {p1}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 295
    .line 296
    .line 297
    move-result-object p0

    .line 298
    check-cast p0, Ljava/lang/String;

    .line 299
    .line 300
    invoke-interface {p1}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 301
    .line 302
    .line 303
    move-result-object p1

    .line 304
    check-cast p1, Lgi1;

    .line 305
    .line 306
    new-instance v0, Ljava/lang/StringBuilder;

    .line 307
    .line 308
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 309
    .line 310
    .line 311
    invoke-static {v0, p0}, Loq2;->a(Ljava/lang/StringBuilder;Ljava/lang/String;)V

    .line 312
    .line 313
    .line 314
    const/16 p0, 0x3a

    .line 315
    .line 316
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 317
    .line 318
    .line 319
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 320
    .line 321
    .line 322
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 323
    .line 324
    .line 325
    move-result-object p0

    .line 326
    return-object p0

    .line 327
    :pswitch_19
    check-cast p1, Li10;

    .line 328
    .line 329
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 330
    .line 331
    .line 332
    new-instance p0, Lz3;

    .line 333
    .line 334
    const/16 v1, 0x1a

    .line 335
    .line 336
    invoke-direct {p0, v1}, Lz3;-><init>(B)V

    .line 337
    .line 338
    .line 339
    new-instance v1, Lli1;

    .line 340
    .line 341
    invoke-direct {v1, p0}, Lli1;-><init>(Lsy0;)V

    .line 342
    .line 343
    .line 344
    const-string p0, "JsonPrimitive"

    .line 345
    .line 346
    invoke-static {p1, p0, v1}, Li10;->a(Li10;Ljava/lang/String;Lak2;)V

    .line 347
    .line 348
    .line 349
    new-instance p0, Lz3;

    .line 350
    .line 351
    const/16 v1, 0x1b

    .line 352
    .line 353
    invoke-direct {p0, v1}, Lz3;-><init>(B)V

    .line 354
    .line 355
    .line 356
    new-instance v1, Lli1;

    .line 357
    .line 358
    invoke-direct {v1, p0}, Lli1;-><init>(Lsy0;)V

    .line 359
    .line 360
    .line 361
    const-string p0, "JsonNull"

    .line 362
    .line 363
    invoke-static {p1, p0, v1}, Li10;->a(Li10;Ljava/lang/String;Lak2;)V

    .line 364
    .line 365
    .line 366
    new-instance p0, Lz3;

    .line 367
    .line 368
    const/16 v1, 0x1c

    .line 369
    .line 370
    invoke-direct {p0, v1}, Lz3;-><init>(B)V

    .line 371
    .line 372
    .line 373
    new-instance v1, Lli1;

    .line 374
    .line 375
    invoke-direct {v1, p0}, Lli1;-><init>(Lsy0;)V

    .line 376
    .line 377
    .line 378
    const-string p0, "JsonLiteral"

    .line 379
    .line 380
    invoke-static {p1, p0, v1}, Li10;->a(Li10;Ljava/lang/String;Lak2;)V

    .line 381
    .line 382
    .line 383
    new-instance p0, Lz3;

    .line 384
    .line 385
    const/16 v1, 0x1d

    .line 386
    .line 387
    invoke-direct {p0, v1}, Lz3;-><init>(B)V

    .line 388
    .line 389
    .line 390
    new-instance v1, Lli1;

    .line 391
    .line 392
    invoke-direct {v1, p0}, Lli1;-><init>(Lsy0;)V

    .line 393
    .line 394
    .line 395
    const-string p0, "JsonObject"

    .line 396
    .line 397
    invoke-static {p1, p0, v1}, Li10;->a(Li10;Ljava/lang/String;Lak2;)V

    .line 398
    .line 399
    .line 400
    new-instance p0, Lji1;

    .line 401
    .line 402
    const/4 v1, 0x0

    .line 403
    invoke-direct {p0, v1}, Lji1;-><init>(B)V

    .line 404
    .line 405
    .line 406
    new-instance v1, Lli1;

    .line 407
    .line 408
    invoke-direct {v1, p0}, Lli1;-><init>(Lsy0;)V

    .line 409
    .line 410
    .line 411
    const-string p0, "JsonArray"

    .line 412
    .line 413
    invoke-static {p1, p0, v1}, Li10;->a(Li10;Ljava/lang/String;Lak2;)V

    .line 414
    .line 415
    .line 416
    return-object v0

    .line 417
    :pswitch_1a
    check-cast p1, Lhp1;

    .line 418
    .line 419
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/input/formatting/InputParser;->a(Lhp1;)I

    .line 420
    .line 421
    .line 422
    move-result p0

    .line 423
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 424
    .line 425
    .line 426
    move-result-object p0

    .line 427
    return-object p0

    .line 428
    :pswitch_1b
    check-cast p1, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;

    .line 429
    .line 430
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->f(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)Ljava/lang/String;

    .line 431
    .line 432
    .line 433
    move-result-object p0

    .line 434
    return-object p0

    .line 435
    :pswitch_1c
    check-cast p1, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;

    .line 436
    .line 437
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->c(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)Ljava/lang/String;

    .line 438
    .line 439
    .line 440
    move-result-object p0

    .line 441
    return-object p0

    .line 442
    nop

    .line 443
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
