.class public final synthetic Ld30;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B


# direct methods
.method public synthetic constructor <init>(B)V
    .locals 0

    .line 1
    iput-byte p1, p0, Ld30;->W:B

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte p0, p0, Ld30;->W:B

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    const/4 v1, 0x1

    .line 5
    packed-switch p0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p1, Landroid/view/ViewGroup;

    .line 9
    .line 10
    check-cast p2, Landroid/view/MotionEvent;

    .line 11
    .line 12
    invoke-static {p1, p2}, Lcom/swmansion/reanimated/pseudoSelectors/TouchHoverCoordinator;->a(Landroid/view/ViewGroup;Landroid/view/MotionEvent;)Ln13;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0

    .line 17
    :pswitch_0
    check-cast p1, Lax2;

    .line 18
    .line 19
    check-cast p2, Le70;

    .line 20
    .line 21
    instance-of p0, p2, Lww2;

    .line 22
    .line 23
    if-eqz p0, :cond_0

    .line 24
    .line 25
    check-cast p2, Lww2;

    .line 26
    .line 27
    iget-object p0, p1, Lax2;->a:Lg70;

    .line 28
    .line 29
    iget-object p0, p2, Lww2;->X:Ljava/lang/ThreadLocal;

    .line 30
    .line 31
    invoke-virtual {p0}, Ljava/lang/ThreadLocal;->get()Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    iget-object v1, p2, Lww2;->W:Ljava/lang/Object;

    .line 36
    .line 37
    invoke-virtual {p0, v1}, Ljava/lang/ThreadLocal;->set(Ljava/lang/Object;)V

    .line 38
    .line 39
    .line 40
    iget-object p0, p1, Lax2;->b:[Ljava/lang/Object;

    .line 41
    .line 42
    iget v1, p1, Lax2;->d:I

    .line 43
    .line 44
    aput-object v0, p0, v1

    .line 45
    .line 46
    iget-object p0, p1, Lax2;->c:[Lww2;

    .line 47
    .line 48
    add-int/lit8 v0, v1, 0x1

    .line 49
    .line 50
    iput v0, p1, Lax2;->d:I

    .line 51
    .line 52
    aput-object p2, p0, v1

    .line 53
    .line 54
    :cond_0
    return-object p1

    .line 55
    :pswitch_1
    check-cast p1, Lww2;

    .line 56
    .line 57
    check-cast p2, Le70;

    .line 58
    .line 59
    if-eqz p1, :cond_1

    .line 60
    .line 61
    move-object v0, p1

    .line 62
    goto :goto_0

    .line 63
    :cond_1
    instance-of p0, p2, Lww2;

    .line 64
    .line 65
    if-eqz p0, :cond_2

    .line 66
    .line 67
    move-object v0, p2

    .line 68
    check-cast v0, Lww2;

    .line 69
    .line 70
    :cond_2
    :goto_0
    return-object v0

    .line 71
    :pswitch_2
    check-cast p2, Le70;

    .line 72
    .line 73
    instance-of p0, p2, Lww2;

    .line 74
    .line 75
    if-eqz p0, :cond_6

    .line 76
    .line 77
    instance-of p0, p1, Ljava/lang/Integer;

    .line 78
    .line 79
    if-eqz p0, :cond_3

    .line 80
    .line 81
    move-object v0, p1

    .line 82
    check-cast v0, Ljava/lang/Integer;

    .line 83
    .line 84
    :cond_3
    if-eqz v0, :cond_4

    .line 85
    .line 86
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 87
    .line 88
    .line 89
    move-result p0

    .line 90
    goto :goto_1

    .line 91
    :cond_4
    move p0, v1

    .line 92
    :goto_1
    if-nez p0, :cond_5

    .line 93
    .line 94
    move-object p1, p2

    .line 95
    goto :goto_2

    .line 96
    :cond_5
    add-int/2addr p0, v1

    .line 97
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 98
    .line 99
    .line 100
    move-result-object p1

    .line 101
    :cond_6
    :goto_2
    return-object p1

    .line 102
    :pswitch_3
    check-cast p1, Landroid/widget/TextView;

    .line 103
    .line 104
    check-cast p2, Landroid/graphics/drawable/Drawable;

    .line 105
    .line 106
    invoke-static {p1, p2}, Lcom/swmansion/enriched/markdown/utils/text/view/TextSelectionColorsKt;->b(Landroid/widget/TextView;Landroid/graphics/drawable/Drawable;)Ln13;

    .line 107
    .line 108
    .line 109
    move-result-object p0

    .line 110
    return-object p0

    .line 111
    :pswitch_4
    check-cast p1, Landroid/widget/TextView;

    .line 112
    .line 113
    check-cast p2, Landroid/graphics/drawable/Drawable;

    .line 114
    .line 115
    invoke-static {p1, p2}, Lcom/swmansion/enriched/markdown/utils/text/view/TextSelectionColorsKt;->c(Landroid/widget/TextView;Landroid/graphics/drawable/Drawable;)Ln13;

    .line 116
    .line 117
    .line 118
    move-result-object p0

    .line 119
    return-object p0

    .line 120
    :pswitch_5
    check-cast p1, Landroid/widget/TextView;

    .line 121
    .line 122
    check-cast p2, Landroid/graphics/drawable/Drawable;

    .line 123
    .line 124
    invoke-static {p1, p2}, Lcom/swmansion/enriched/markdown/utils/text/view/TextSelectionColorsKt;->a(Landroid/widget/TextView;Landroid/graphics/drawable/Drawable;)Ln13;

    .line 125
    .line 126
    .line 127
    move-result-object p0

    .line 128
    return-object p0

    .line 129
    :pswitch_6
    check-cast p1, Ljava/lang/Integer;

    .line 130
    .line 131
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 132
    .line 133
    .line 134
    move-result p0

    .line 135
    check-cast p2, Le70;

    .line 136
    .line 137
    add-int/2addr p0, v1

    .line 138
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 139
    .line 140
    .line 141
    move-result-object p0

    .line 142
    return-object p0

    .line 143
    :pswitch_7
    check-cast p1, Landroid/view/View;

    .line 144
    .line 145
    check-cast p2, Lhb3;

    .line 146
    .line 147
    invoke-static {p1, p2}, Lcom/facebook/react/devsupport/LogBoxDialog;->b(Landroid/view/View;Lhb3;)Lhb3;

    .line 148
    .line 149
    .line 150
    move-result-object p0

    .line 151
    return-object p0

    .line 152
    :pswitch_8
    invoke-static {p1, p2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 153
    .line 154
    .line 155
    move-result p0

    .line 156
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 157
    .line 158
    .line 159
    move-result-object p0

    .line 160
    return-object p0

    .line 161
    :pswitch_9
    check-cast p1, Lcom/facebook/react/bridge/ReadableMap;

    .line 162
    .line 163
    check-cast p2, Ljava/lang/String;

    .line 164
    .line 165
    invoke-static {p1, p2}, Lcom/facebook/react/bridge/DynamicFromMap;->f(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)D

    .line 166
    .line 167
    .line 168
    move-result-wide p0

    .line 169
    invoke-static {p0, p1}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 170
    .line 171
    .line 172
    move-result-object p0

    .line 173
    return-object p0

    .line 174
    :pswitch_a
    check-cast p1, Lcom/facebook/react/bridge/ReadableMap;

    .line 175
    .line 176
    check-cast p2, Ljava/lang/String;

    .line 177
    .line 178
    invoke-static {p1, p2}, Lcom/facebook/react/bridge/DynamicFromMap;->a(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Z

    .line 179
    .line 180
    .line 181
    move-result p0

    .line 182
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 183
    .line 184
    .line 185
    move-result-object p0

    .line 186
    return-object p0

    .line 187
    :pswitch_b
    check-cast p1, Lcom/facebook/react/bridge/ReadableMap;

    .line 188
    .line 189
    check-cast p2, Ljava/lang/String;

    .line 190
    .line 191
    invoke-static {p1, p2}, Lcom/facebook/react/bridge/DynamicFromMap;->b(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    .line 192
    .line 193
    .line 194
    move-result-object p0

    .line 195
    return-object p0

    .line 196
    :pswitch_c
    check-cast p1, Lcom/facebook/react/bridge/ReadableMap;

    .line 197
    .line 198
    check-cast p2, Ljava/lang/String;

    .line 199
    .line 200
    invoke-static {p1, p2}, Lcom/facebook/react/bridge/DynamicFromMap;->d(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableType;

    .line 201
    .line 202
    .line 203
    move-result-object p0

    .line 204
    return-object p0

    .line 205
    :pswitch_d
    check-cast p1, Lcom/facebook/react/bridge/ReadableMap;

    .line 206
    .line 207
    check-cast p2, Ljava/lang/String;

    .line 208
    .line 209
    invoke-static {p1, p2}, Lcom/facebook/react/bridge/DynamicFromMap;->h(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/String;

    .line 210
    .line 211
    .line 212
    move-result-object p0

    .line 213
    return-object p0

    .line 214
    :pswitch_e
    check-cast p1, Lcom/facebook/react/bridge/ReadableMap;

    .line 215
    .line 216
    check-cast p2, Ljava/lang/String;

    .line 217
    .line 218
    invoke-static {p1, p2}, Lcom/facebook/react/bridge/DynamicFromMap;->e(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Z

    .line 219
    .line 220
    .line 221
    move-result p0

    .line 222
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 223
    .line 224
    .line 225
    move-result-object p0

    .line 226
    return-object p0

    .line 227
    :pswitch_f
    check-cast p1, Lcom/facebook/react/bridge/ReadableMap;

    .line 228
    .line 229
    check-cast p2, Ljava/lang/String;

    .line 230
    .line 231
    invoke-static {p1, p2}, Lcom/facebook/react/bridge/DynamicFromMap;->c(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)I

    .line 232
    .line 233
    .line 234
    move-result p0

    .line 235
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 236
    .line 237
    .line 238
    move-result-object p0

    .line 239
    return-object p0

    .line 240
    :pswitch_10
    check-cast p1, Lcom/facebook/react/bridge/ReadableMap;

    .line 241
    .line 242
    check-cast p2, Ljava/lang/String;

    .line 243
    .line 244
    invoke-static {p1, p2}, Lcom/facebook/react/bridge/DynamicFromMap;->g(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 245
    .line 246
    .line 247
    move-result-object p0

    .line 248
    return-object p0

    .line 249
    :pswitch_11
    check-cast p1, Lvr1;

    .line 250
    .line 251
    check-cast p2, Ljava/lang/Throwable;

    .line 252
    .line 253
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 254
    .line 255
    .line 256
    iget-object p0, p1, Lvr1;->b:Lp30;

    .line 257
    .line 258
    if-nez p2, :cond_7

    .line 259
    .line 260
    new-instance p2, Ljava/util/concurrent/CancellationException;

    .line 261
    .line 262
    const-string p1, "DataStore scope was cancelled before updateData could complete"

    .line 263
    .line 264
    invoke-direct {p2, p1}, Ljava/util/concurrent/CancellationException;-><init>(Ljava/lang/String;)V

    .line 265
    .line 266
    .line 267
    :cond_7
    invoke-virtual {p0, p2}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 268
    .line 269
    .line 270
    sget-object p0, Ln13;->a:Ln13;

    .line 271
    .line 272
    return-object p0

    .line 273
    :pswitch_12
    check-cast p1, Lg70;

    .line 274
    .line 275
    check-cast p2, Le70;

    .line 276
    .line 277
    invoke-interface {p1, p2}, Lg70;->E(Lg70;)Lg70;

    .line 278
    .line 279
    .line 280
    move-result-object p0

    .line 281
    return-object p0

    .line 282
    :pswitch_13
    check-cast p1, Lg70;

    .line 283
    .line 284
    check-cast p2, Le70;

    .line 285
    .line 286
    invoke-interface {p1, p2}, Lg70;->E(Lg70;)Lg70;

    .line 287
    .line 288
    .line 289
    move-result-object p0

    .line 290
    return-object p0

    .line 291
    :pswitch_14
    check-cast p1, Ljava/lang/Boolean;

    .line 292
    .line 293
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 294
    .line 295
    .line 296
    move-result p0

    .line 297
    check-cast p2, Le70;

    .line 298
    .line 299
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 300
    .line 301
    .line 302
    move-result-object p0

    .line 303
    return-object p0

    .line 304
    :pswitch_15
    check-cast p1, Lg70;

    .line 305
    .line 306
    check-cast p2, Le70;

    .line 307
    .line 308
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 309
    .line 310
    .line 311
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 312
    .line 313
    .line 314
    invoke-interface {p2}, Le70;->getKey()Lf70;

    .line 315
    .line 316
    .line 317
    move-result-object p0

    .line 318
    invoke-interface {p1, p0}, Lg70;->x(Lf70;)Lg70;

    .line 319
    .line 320
    .line 321
    move-result-object p0

    .line 322
    sget-object p1, Ltk0;->W:Ltk0;

    .line 323
    .line 324
    if-eq p0, p1, :cond_a

    .line 325
    .line 326
    sget-object v0, Lhw1;->Z:Lhw1;

    .line 327
    .line 328
    invoke-interface {p0, v0}, Lg70;->J(Lf70;)Le70;

    .line 329
    .line 330
    .line 331
    move-result-object v1

    .line 332
    check-cast v1, Li70;

    .line 333
    .line 334
    if-nez v1, :cond_8

    .line 335
    .line 336
    new-instance p1, Le30;

    .line 337
    .line 338
    invoke-direct {p1, p2, p0}, Le30;-><init>(Le70;Lg70;)V

    .line 339
    .line 340
    .line 341
    :goto_3
    move-object p2, p1

    .line 342
    goto :goto_4

    .line 343
    :cond_8
    invoke-interface {p0, v0}, Lg70;->x(Lf70;)Lg70;

    .line 344
    .line 345
    .line 346
    move-result-object p0

    .line 347
    if-ne p0, p1, :cond_9

    .line 348
    .line 349
    new-instance p0, Le30;

    .line 350
    .line 351
    invoke-direct {p0, v1, p2}, Le30;-><init>(Le70;Lg70;)V

    .line 352
    .line 353
    .line 354
    move-object p2, p0

    .line 355
    goto :goto_4

    .line 356
    :cond_9
    new-instance p1, Le30;

    .line 357
    .line 358
    new-instance v0, Le30;

    .line 359
    .line 360
    invoke-direct {v0, p2, p0}, Le30;-><init>(Le70;Lg70;)V

    .line 361
    .line 362
    .line 363
    invoke-direct {p1, v1, v0}, Le30;-><init>(Le70;Lg70;)V

    .line 364
    .line 365
    .line 366
    goto :goto_3

    .line 367
    :cond_a
    :goto_4
    return-object p2

    .line 368
    :pswitch_16
    check-cast p1, Ljava/lang/String;

    .line 369
    .line 370
    check-cast p2, Le70;

    .line 371
    .line 372
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 373
    .line 374
    .line 375
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 376
    .line 377
    .line 378
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 379
    .line 380
    .line 381
    move-result p0

    .line 382
    if-nez p0, :cond_b

    .line 383
    .line 384
    invoke-virtual {p2}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 385
    .line 386
    .line 387
    move-result-object p0

    .line 388
    goto :goto_5

    .line 389
    :cond_b
    new-instance p0, Ljava/lang/StringBuilder;

    .line 390
    .line 391
    invoke-direct {p0, p1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 392
    .line 393
    .line 394
    const-string p1, ", "

    .line 395
    .line 396
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 397
    .line 398
    .line 399
    invoke-virtual {p0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 400
    .line 401
    .line 402
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 403
    .line 404
    .line 405
    move-result-object p0

    .line 406
    :goto_5
    return-object p0

    .line 407
    :pswitch_data_0
    .packed-switch 0x0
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
