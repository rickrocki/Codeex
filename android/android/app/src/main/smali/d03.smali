.class public abstract Ld03;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Lbz3;

.field public static final b:Lmo1;

.field public static c:Landroid/graphics/Paint;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    const-string v0, "TypefaceCompat static init"

    .line 2
    .line 3
    invoke-static {v0}, Lyy3;->g(Ljava/lang/String;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-static {v0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 11
    .line 12
    const/16 v1, 0x1f

    .line 13
    .line 14
    if-lt v0, v1, :cond_0

    .line 15
    .line 16
    new-instance v0, Lj03;

    .line 17
    .line 18
    invoke-direct {v0}, Lbz3;-><init>()V

    .line 19
    .line 20
    .line 21
    sput-object v0, Ld03;->a:Lbz3;

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    const/16 v1, 0x1d

    .line 25
    .line 26
    if-lt v0, v1, :cond_1

    .line 27
    .line 28
    new-instance v0, Li03;

    .line 29
    .line 30
    invoke-direct {v0}, Lbz3;-><init>()V

    .line 31
    .line 32
    .line 33
    sput-object v0, Ld03;->a:Lbz3;

    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_1
    const/16 v1, 0x1c

    .line 37
    .line 38
    if-lt v0, v1, :cond_2

    .line 39
    .line 40
    new-instance v0, Lh03;

    .line 41
    .line 42
    invoke-direct {v0}, Lg03;-><init>()V

    .line 43
    .line 44
    .line 45
    sput-object v0, Ld03;->a:Lbz3;

    .line 46
    .line 47
    goto :goto_0

    .line 48
    :cond_2
    const/16 v1, 0x1a

    .line 49
    .line 50
    if-lt v0, v1, :cond_3

    .line 51
    .line 52
    new-instance v0, Lg03;

    .line 53
    .line 54
    invoke-direct {v0}, Lg03;-><init>()V

    .line 55
    .line 56
    .line 57
    sput-object v0, Ld03;->a:Lbz3;

    .line 58
    .line 59
    goto :goto_0

    .line 60
    :cond_3
    sget-object v0, Lf03;->c:Ljava/lang/reflect/Method;

    .line 61
    .line 62
    if-nez v0, :cond_4

    .line 63
    .line 64
    const-string v0, "TypefaceCompatApi24Impl"

    .line 65
    .line 66
    const-string v1, "Unable to collect necessary private methods.Fallback to legacy implementation."

    .line 67
    .line 68
    invoke-static {v0, v1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 69
    .line 70
    .line 71
    new-instance v0, Le03;

    .line 72
    .line 73
    invoke-direct {v0}, Lbz3;-><init>()V

    .line 74
    .line 75
    .line 76
    sput-object v0, Ld03;->a:Lbz3;

    .line 77
    .line 78
    goto :goto_0

    .line 79
    :cond_4
    new-instance v0, Lf03;

    .line 80
    .line 81
    invoke-direct {v0}, Lbz3;-><init>()V

    .line 82
    .line 83
    .line 84
    sput-object v0, Ld03;->a:Lbz3;

    .line 85
    .line 86
    :goto_0
    new-instance v0, Lmo1;

    .line 87
    .line 88
    const/16 v1, 0x10

    .line 89
    .line 90
    invoke-direct {v0, v1}, Lmo1;-><init>(I)V

    .line 91
    .line 92
    .line 93
    sput-object v0, Ld03;->b:Lmo1;

    .line 94
    .line 95
    const/4 v0, 0x0

    .line 96
    sput-object v0, Ld03;->c:Landroid/graphics/Paint;

    .line 97
    .line 98
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 99
    .line 100
    .line 101
    return-void
.end method

.method public static a(Landroid/content/Context;Lyu0;Landroid/content/res/Resources;ILjava/lang/String;IILo9;Z)Landroid/graphics/Typeface;
    .locals 14

    .line 1
    move/from16 v4, p6

    .line 2
    .line 3
    move-object/from16 v1, p7

    .line 4
    .line 5
    instance-of v2, p1, Lbv0;

    .line 6
    .line 7
    const/16 v3, 0x15

    .line 8
    .line 9
    if-eqz v2, :cond_17

    .line 10
    .line 11
    move-object v0, p1

    .line 12
    check-cast v0, Lbv0;

    .line 13
    .line 14
    const-string v2, "TypefaceCompat"

    .line 15
    .line 16
    iget-object v5, v0, Lbv0;->d:Ljava/lang/String;

    .line 17
    .line 18
    invoke-static {v5}, Landroid/text/TextUtils;->isEmpty(Ljava/lang/CharSequence;)Z

    .line 19
    .line 20
    .line 21
    move-result v6

    .line 22
    const/4 v7, 0x0

    .line 23
    const/4 v8, 0x1

    .line 24
    const/4 v9, 0x0

    .line 25
    if-nez v6, :cond_0

    .line 26
    .line 27
    invoke-static {v5}, Ld03;->c(Ljava/lang/String;)Landroid/graphics/Typeface;

    .line 28
    .line 29
    .line 30
    move-result-object v5

    .line 31
    if-nez v5, :cond_a

    .line 32
    .line 33
    :cond_0
    iget-object v5, v0, Lbv0;->a:Ljava/util/ArrayList;

    .line 34
    .line 35
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 36
    .line 37
    .line 38
    move-result v6

    .line 39
    if-ne v6, v8, :cond_1

    .line 40
    .line 41
    invoke-virtual {v5, v9}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object v2

    .line 45
    check-cast v2, Lsu0;

    .line 46
    .line 47
    iget-object v2, v2, Lsu0;->e:Ljava/lang/String;

    .line 48
    .line 49
    invoke-static {v2}, Ld03;->c(Ljava/lang/String;)Landroid/graphics/Typeface;

    .line 50
    .line 51
    .line 52
    move-result-object v5

    .line 53
    goto/16 :goto_6

    .line 54
    .line 55
    :cond_1
    sget v6, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 56
    .line 57
    const/16 v10, 0x1f

    .line 58
    .line 59
    if-lt v6, v10, :cond_2

    .line 60
    .line 61
    move v6, v9

    .line 62
    :goto_0
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 63
    .line 64
    .line 65
    move-result v10

    .line 66
    if-ge v6, v10, :cond_4

    .line 67
    .line 68
    invoke-virtual {v5, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 69
    .line 70
    .line 71
    move-result-object v10

    .line 72
    check-cast v10, Lsu0;

    .line 73
    .line 74
    iget-object v10, v10, Lsu0;->e:Ljava/lang/String;

    .line 75
    .line 76
    invoke-static {v10}, Ld03;->c(Ljava/lang/String;)Landroid/graphics/Typeface;

    .line 77
    .line 78
    .line 79
    move-result-object v10

    .line 80
    if-nez v10, :cond_3

    .line 81
    .line 82
    :cond_2
    :goto_1
    move-object v5, v7

    .line 83
    goto/16 :goto_6

    .line 84
    .line 85
    :cond_3
    add-int/lit8 v6, v6, 0x1

    .line 86
    .line 87
    goto :goto_0

    .line 88
    :cond_4
    move-object v10, v7

    .line 89
    move v6, v9

    .line 90
    :goto_2
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 91
    .line 92
    .line 93
    move-result v11

    .line 94
    if-ge v6, v11, :cond_9

    .line 95
    .line 96
    invoke-virtual {v5, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 97
    .line 98
    .line 99
    move-result-object v11

    .line 100
    check-cast v11, Lsu0;

    .line 101
    .line 102
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 103
    .line 104
    .line 105
    move-result v12

    .line 106
    sub-int/2addr v12, v8

    .line 107
    if-ne v6, v12, :cond_5

    .line 108
    .line 109
    iget-object v12, v11, Lsu0;->f:Ljava/lang/String;

    .line 110
    .line 111
    invoke-static {v12}, Landroid/text/TextUtils;->isEmpty(Ljava/lang/CharSequence;)Z

    .line 112
    .line 113
    .line 114
    move-result v12

    .line 115
    if-eqz v12, :cond_5

    .line 116
    .line 117
    iget-object v2, v11, Lsu0;->e:Ljava/lang/String;

    .line 118
    .line 119
    invoke-virtual {v10, v2}, Landroid/graphics/Typeface$CustomFallbackBuilder;->setSystemFallback(Ljava/lang/String;)Landroid/graphics/Typeface$CustomFallbackBuilder;

    .line 120
    .line 121
    .line 122
    goto :goto_5

    .line 123
    :cond_5
    iget-object v12, v11, Lsu0;->e:Ljava/lang/String;

    .line 124
    .line 125
    iget-object v13, v11, Lsu0;->f:Ljava/lang/String;

    .line 126
    .line 127
    invoke-static {v12}, Ld03;->c(Ljava/lang/String;)Landroid/graphics/Typeface;

    .line 128
    .line 129
    .line 130
    move-result-object v12

    .line 131
    invoke-static {v12}, Ld03;->d(Landroid/graphics/Typeface;)Landroid/graphics/fonts/Font;

    .line 132
    .line 133
    .line 134
    move-result-object v12

    .line 135
    if-nez v12, :cond_6

    .line 136
    .line 137
    new-instance v5, Ljava/lang/StringBuilder;

    .line 138
    .line 139
    const-string v6, "Unable identify the primary font for "

    .line 140
    .line 141
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 142
    .line 143
    .line 144
    iget-object v6, v11, Lsu0;->e:Ljava/lang/String;

    .line 145
    .line 146
    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 147
    .line 148
    .line 149
    const-string v6, ". Falling back to provider font."

    .line 150
    .line 151
    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 152
    .line 153
    .line 154
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 155
    .line 156
    .line 157
    move-result-object v5

    .line 158
    invoke-static {v2, v5}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 159
    .line 160
    .line 161
    goto :goto_1

    .line 162
    :cond_6
    invoke-static {v13}, Landroid/text/TextUtils;->isEmpty(Ljava/lang/CharSequence;)Z

    .line 163
    .line 164
    .line 165
    move-result v11

    .line 166
    if-nez v11, :cond_7

    .line 167
    .line 168
    :try_start_0
    new-instance v11, Landroid/graphics/fonts/FontFamily$Builder;

    .line 169
    .line 170
    new-instance v11, Landroid/graphics/fonts/Font$Builder;

    .line 171
    .line 172
    invoke-static {v12}, Lmg2;->c(Landroid/graphics/fonts/Font;)Landroid/graphics/fonts/Font$Builder;

    .line 173
    .line 174
    .line 175
    move-result-object v11

    .line 176
    invoke-virtual {v11, v13}, Landroid/graphics/fonts/Font$Builder;->setFontVariationSettings(Ljava/lang/String;)Landroid/graphics/fonts/Font$Builder;

    .line 177
    .line 178
    .line 179
    move-result-object v11

    .line 180
    invoke-virtual {v11}, Landroid/graphics/fonts/Font$Builder;->build()Landroid/graphics/fonts/Font;

    .line 181
    .line 182
    .line 183
    move-result-object v11

    .line 184
    new-instance v12, Landroid/graphics/fonts/FontFamily$Builder;

    .line 185
    .line 186
    invoke-direct {v12, v11}, Landroid/graphics/fonts/FontFamily$Builder;-><init>(Landroid/graphics/fonts/Font;)V

    .line 187
    .line 188
    .line 189
    invoke-virtual {v12}, Landroid/graphics/fonts/FontFamily$Builder;->build()Landroid/graphics/fonts/FontFamily;

    .line 190
    .line 191
    .line 192
    move-result-object v11
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 193
    goto :goto_3

    .line 194
    :catch_0
    const-string v5, "Failed to clone Font instance. Fall back to provider font."

    .line 195
    .line 196
    invoke-static {v2, v5}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 197
    .line 198
    .line 199
    goto :goto_1

    .line 200
    :cond_7
    new-instance v11, Landroid/graphics/fonts/FontFamily$Builder;

    .line 201
    .line 202
    invoke-direct {v11, v12}, Landroid/graphics/fonts/FontFamily$Builder;-><init>(Landroid/graphics/fonts/Font;)V

    .line 203
    .line 204
    .line 205
    invoke-virtual {v11}, Landroid/graphics/fonts/FontFamily$Builder;->build()Landroid/graphics/fonts/FontFamily;

    .line 206
    .line 207
    .line 208
    move-result-object v11

    .line 209
    :goto_3
    if-nez v10, :cond_8

    .line 210
    .line 211
    new-instance v10, Landroid/graphics/Typeface$CustomFallbackBuilder;

    .line 212
    .line 213
    invoke-direct {v10, v11}, Landroid/graphics/Typeface$CustomFallbackBuilder;-><init>(Landroid/graphics/fonts/FontFamily;)V

    .line 214
    .line 215
    .line 216
    goto :goto_4

    .line 217
    :cond_8
    invoke-virtual {v10, v11}, Landroid/graphics/Typeface$CustomFallbackBuilder;->addCustomFallback(Landroid/graphics/fonts/FontFamily;)Landroid/graphics/Typeface$CustomFallbackBuilder;

    .line 218
    .line 219
    .line 220
    :goto_4
    add-int/lit8 v6, v6, 0x1

    .line 221
    .line 222
    goto/16 :goto_2

    .line 223
    .line 224
    :cond_9
    :goto_5
    invoke-virtual {v10}, Landroid/graphics/Typeface$CustomFallbackBuilder;->build()Landroid/graphics/Typeface;

    .line 225
    .line 226
    .line 227
    move-result-object v5

    .line 228
    :cond_a
    :goto_6
    if-eqz v5, :cond_c

    .line 229
    .line 230
    if-eqz v1, :cond_b

    .line 231
    .line 232
    new-instance p0, Landroid/os/Handler;

    .line 233
    .line 234
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 235
    .line 236
    .line 237
    move-result-object v0

    .line 238
    invoke-direct {p0, v0}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 239
    .line 240
    .line 241
    new-instance v0, Lc62;

    .line 242
    .line 243
    invoke-direct {v0, v1, v5, v3}, Lc62;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 244
    .line 245
    .line 246
    invoke-virtual {p0, v0}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 247
    .line 248
    .line 249
    :cond_b
    sget-object p0, Ld03;->b:Lmo1;

    .line 250
    .line 251
    invoke-static/range {p2 .. p6}, Ld03;->b(Landroid/content/res/Resources;ILjava/lang/String;II)Ljava/lang/String;

    .line 252
    .line 253
    .line 254
    move-result-object v0

    .line 255
    invoke-virtual {p0, v0, v5}, Lmo1;->c(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 256
    .line 257
    .line 258
    return-object v5

    .line 259
    :cond_c
    if-eqz p8, :cond_d

    .line 260
    .line 261
    iget v2, v0, Lbv0;->c:I

    .line 262
    .line 263
    if-nez v2, :cond_e

    .line 264
    .line 265
    goto :goto_7

    .line 266
    :cond_d
    if-nez v1, :cond_e

    .line 267
    .line 268
    :goto_7
    move v2, v8

    .line 269
    goto :goto_8

    .line 270
    :cond_e
    move v2, v9

    .line 271
    :goto_8
    const/4 v3, -0x1

    .line 272
    if-eqz p8, :cond_f

    .line 273
    .line 274
    iget v5, v0, Lbv0;->b:I

    .line 275
    .line 276
    move v6, v5

    .line 277
    goto :goto_9

    .line 278
    :cond_f
    move v6, v3

    .line 279
    :goto_9
    new-instance v5, Landroid/os/Handler;

    .line 280
    .line 281
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 282
    .line 283
    .line 284
    move-result-object v10

    .line 285
    invoke-direct {v5, v10}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 286
    .line 287
    .line 288
    new-instance v10, Lnu0;

    .line 289
    .line 290
    const/16 v11, 0x1d

    .line 291
    .line 292
    invoke-direct {v10, v11, v9}, Lnu0;-><init>(BZ)V

    .line 293
    .line 294
    .line 295
    iput-object v1, v10, Lnu0;->X:Ljava/lang/Object;

    .line 296
    .line 297
    iget-object v0, v0, Lbv0;->a:Ljava/util/ArrayList;

    .line 298
    .line 299
    new-instance v11, Lmj3;

    .line 300
    .line 301
    new-instance v1, Llg1;

    .line 302
    .line 303
    invoke-direct {v1, v5}, Llg1;-><init>(Landroid/os/Handler;)V

    .line 304
    .line 305
    .line 306
    const/16 v5, 0xc

    .line 307
    .line 308
    invoke-direct {v11, v10, v1, v5}, Lmj3;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 309
    .line 310
    .line 311
    const/4 v5, 0x7

    .line 312
    if-eqz v2, :cond_13

    .line 313
    .line 314
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 315
    .line 316
    .line 317
    move-result v2

    .line 318
    if-gt v2, v8, :cond_12

    .line 319
    .line 320
    invoke-virtual {v0, v9}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 321
    .line 322
    .line 323
    move-result-object v0

    .line 324
    check-cast v0, Lsu0;

    .line 325
    .line 326
    sget-object v2, Lxu0;->a:Lmo1;

    .line 327
    .line 328
    filled-new-array {v0}, [Ljava/lang/Object;

    .line 329
    .line 330
    .line 331
    move-result-object v2

    .line 332
    new-instance v12, Ljava/util/ArrayList;

    .line 333
    .line 334
    invoke-direct {v12, v8}, Ljava/util/ArrayList;-><init>(I)V

    .line 335
    .line 336
    .line 337
    aget-object v2, v2, v9

    .line 338
    .line 339
    invoke-static {v2}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 340
    .line 341
    .line 342
    invoke-virtual {v12, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 343
    .line 344
    .line 345
    invoke-static {v12}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 346
    .line 347
    .line 348
    move-result-object v2

    .line 349
    invoke-static {v4, v2}, Lxu0;->a(ILjava/util/List;)Ljava/lang/String;

    .line 350
    .line 351
    .line 352
    move-result-object v2

    .line 353
    sget-object v12, Lxu0;->a:Lmo1;

    .line 354
    .line 355
    invoke-virtual {v12, v2}, Lmo1;->b(Ljava/lang/Object;)Ljava/lang/Object;

    .line 356
    .line 357
    .line 358
    move-result-object v12

    .line 359
    check-cast v12, Landroid/graphics/Typeface;

    .line 360
    .line 361
    if-eqz v12, :cond_10

    .line 362
    .line 363
    new-instance p0, Lyz0;

    .line 364
    .line 365
    invoke-direct {p0, v10, v12, v5}, Lyz0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 366
    .line 367
    .line 368
    invoke-virtual {v1, p0}, Llg1;->execute(Ljava/lang/Runnable;)V

    .line 369
    .line 370
    .line 371
    move-object v7, v12

    .line 372
    goto/16 :goto_b

    .line 373
    .line 374
    :cond_10
    if-ne v6, v3, :cond_11

    .line 375
    .line 376
    filled-new-array {v0}, [Ljava/lang/Object;

    .line 377
    .line 378
    .line 379
    move-result-object v0

    .line 380
    new-instance v1, Ljava/util/ArrayList;

    .line 381
    .line 382
    invoke-direct {v1, v8}, Ljava/util/ArrayList;-><init>(I)V

    .line 383
    .line 384
    .line 385
    aget-object v0, v0, v9

    .line 386
    .line 387
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 388
    .line 389
    .line 390
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 391
    .line 392
    .line 393
    invoke-static {v1}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 394
    .line 395
    .line 396
    move-result-object v0

    .line 397
    invoke-static {v2, p0, v0, v4}, Lxu0;->b(Ljava/lang/String;Landroid/content/Context;Ljava/util/List;I)Lwu0;

    .line 398
    .line 399
    .line 400
    move-result-object p0

    .line 401
    invoke-virtual {v11, p0}, Lmj3;->y(Lwu0;)V

    .line 402
    .line 403
    .line 404
    iget-object v7, p0, Lwu0;->a:Landroid/graphics/Typeface;

    .line 405
    .line 406
    goto/16 :goto_b

    .line 407
    .line 408
    :cond_11
    move-object v3, v0

    .line 409
    new-instance v0, Lvu0;

    .line 410
    .line 411
    const/4 v5, 0x0

    .line 412
    move-object v1, v2

    .line 413
    move-object v2, p0

    .line 414
    invoke-direct/range {v0 .. v5}, Lvu0;-><init>(Ljava/lang/String;Landroid/content/Context;Ljava/lang/Object;IB)V

    .line 415
    .line 416
    .line 417
    :try_start_1
    sget-object p0, Lxu0;->b:Ljava/util/concurrent/ThreadPoolExecutor;

    .line 418
    .line 419
    invoke-interface {p0, v0}, Ljava/util/concurrent/ExecutorService;->submit(Ljava/util/concurrent/Callable;)Ljava/util/concurrent/Future;

    .line 420
    .line 421
    .line 422
    move-result-object p0
    :try_end_1
    .catch Ljava/lang/InterruptedException; {:try_start_1 .. :try_end_1} :catch_4

    .line 423
    int-to-long v0, v6

    .line 424
    :try_start_2
    sget-object v2, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 425
    .line 426
    invoke-interface {p0, v0, v1, v2}, Ljava/util/concurrent/Future;->get(JLjava/util/concurrent/TimeUnit;)Ljava/lang/Object;

    .line 427
    .line 428
    .line 429
    move-result-object p0
    :try_end_2
    .catch Ljava/util/concurrent/ExecutionException; {:try_start_2 .. :try_end_2} :catch_3
    .catch Ljava/lang/InterruptedException; {:try_start_2 .. :try_end_2} :catch_2
    .catch Ljava/util/concurrent/TimeoutException; {:try_start_2 .. :try_end_2} :catch_1

    .line 430
    :try_start_3
    check-cast p0, Lwu0;

    .line 431
    .line 432
    invoke-virtual {v11, p0}, Lmj3;->y(Lwu0;)V

    .line 433
    .line 434
    .line 435
    iget-object v7, p0, Lwu0;->a:Landroid/graphics/Typeface;

    .line 436
    .line 437
    goto/16 :goto_b

    .line 438
    .line 439
    :catch_1
    new-instance p0, Ljava/lang/InterruptedException;

    .line 440
    .line 441
    const-string v0, "timeout"

    .line 442
    .line 443
    invoke-direct {p0, v0}, Ljava/lang/InterruptedException;-><init>(Ljava/lang/String;)V

    .line 444
    .line 445
    .line 446
    throw p0

    .line 447
    :catch_2
    move-exception v0

    .line 448
    move-object p0, v0

    .line 449
    throw p0

    .line 450
    :catch_3
    move-exception v0

    .line 451
    move-object p0, v0

    .line 452
    new-instance v0, Ljava/lang/RuntimeException;

    .line 453
    .line 454
    invoke-direct {v0, p0}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/Throwable;)V

    .line 455
    .line 456
    .line 457
    throw v0
    :try_end_3
    .catch Ljava/lang/InterruptedException; {:try_start_3 .. :try_end_3} :catch_4

    .line 458
    :catch_4
    iget-object p0, v11, Lmj3;->Y:Ljava/lang/Object;

    .line 459
    .line 460
    check-cast p0, Llg1;

    .line 461
    .line 462
    iget-object v0, v11, Lmj3;->X:Ljava/lang/Object;

    .line 463
    .line 464
    check-cast v0, Lnu0;

    .line 465
    .line 466
    new-instance v1, Le4;

    .line 467
    .line 468
    const/4 v2, -0x3

    .line 469
    invoke-direct {v1, v0, v2}, Le4;-><init>(Lnu0;I)V

    .line 470
    .line 471
    .line 472
    invoke-virtual {p0, v1}, Llg1;->execute(Ljava/lang/Runnable;)V

    .line 473
    .line 474
    .line 475
    goto/16 :goto_b

    .line 476
    .line 477
    :cond_12
    const-string p0, "Fallbacks with blocking fetches are not supported for performance reasons"

    .line 478
    .line 479
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 480
    .line 481
    .line 482
    return-object v7

    .line 483
    :cond_13
    invoke-static {v4, v0}, Lxu0;->a(ILjava/util/List;)Ljava/lang/String;

    .line 484
    .line 485
    .line 486
    move-result-object v2

    .line 487
    sget-object v3, Lxu0;->a:Lmo1;

    .line 488
    .line 489
    invoke-virtual {v3, v2}, Lmo1;->b(Ljava/lang/Object;)Ljava/lang/Object;

    .line 490
    .line 491
    .line 492
    move-result-object v3

    .line 493
    check-cast v3, Landroid/graphics/Typeface;

    .line 494
    .line 495
    if-eqz v3, :cond_14

    .line 496
    .line 497
    new-instance p0, Lyz0;

    .line 498
    .line 499
    invoke-direct {p0, v10, v3, v5}, Lyz0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 500
    .line 501
    .line 502
    invoke-virtual {v1, p0}, Llg1;->execute(Ljava/lang/Runnable;)V

    .line 503
    .line 504
    .line 505
    move-object v7, v3

    .line 506
    goto :goto_b

    .line 507
    :cond_14
    new-instance v1, Lpj0;

    .line 508
    .line 509
    invoke-direct {v1, v11, v8}, Lpj0;-><init>(Ljava/lang/Object;B)V

    .line 510
    .line 511
    .line 512
    sget-object v5, Lxu0;->c:Ljava/lang/Object;

    .line 513
    .line 514
    monitor-enter v5

    .line 515
    :try_start_4
    sget-object v3, Lxu0;->d:Lsm2;

    .line 516
    .line 517
    invoke-virtual {v3, v2}, Lsm2;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 518
    .line 519
    .line 520
    move-result-object v6

    .line 521
    check-cast v6, Ljava/util/ArrayList;

    .line 522
    .line 523
    if-eqz v6, :cond_15

    .line 524
    .line 525
    invoke-virtual {v6, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 526
    .line 527
    .line 528
    monitor-exit v5

    .line 529
    goto :goto_b

    .line 530
    :cond_15
    new-instance v6, Ljava/util/ArrayList;

    .line 531
    .line 532
    invoke-direct {v6}, Ljava/util/ArrayList;-><init>()V

    .line 533
    .line 534
    .line 535
    invoke-virtual {v6, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 536
    .line 537
    .line 538
    invoke-virtual {v3, v2, v6}, Lsm2;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 539
    .line 540
    .line 541
    monitor-exit v5
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 542
    move-object v3, v0

    .line 543
    new-instance v0, Lvu0;

    .line 544
    .line 545
    const/4 v5, 0x1

    .line 546
    move-object v1, v2

    .line 547
    move-object v2, p0

    .line 548
    invoke-direct/range {v0 .. v5}, Lvu0;-><init>(Ljava/lang/String;Landroid/content/Context;Ljava/lang/Object;IB)V

    .line 549
    .line 550
    .line 551
    sget-object p0, Lxu0;->b:Ljava/util/concurrent/ThreadPoolExecutor;

    .line 552
    .line 553
    new-instance v2, Lpj0;

    .line 554
    .line 555
    const/4 v3, 0x2

    .line 556
    invoke-direct {v2, v1, v3}, Lpj0;-><init>(Ljava/lang/Object;B)V

    .line 557
    .line 558
    .line 559
    invoke-static {}, Landroid/os/Looper;->myLooper()Landroid/os/Looper;

    .line 560
    .line 561
    .line 562
    move-result-object v1

    .line 563
    if-nez v1, :cond_16

    .line 564
    .line 565
    new-instance v1, Landroid/os/Handler;

    .line 566
    .line 567
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 568
    .line 569
    .line 570
    move-result-object v3

    .line 571
    invoke-direct {v1, v3}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 572
    .line 573
    .line 574
    goto :goto_a

    .line 575
    :cond_16
    new-instance v1, Landroid/os/Handler;

    .line 576
    .line 577
    invoke-direct {v1}, Landroid/os/Handler;-><init>()V

    .line 578
    .line 579
    .line 580
    :goto_a
    new-instance v3, Ldc0;

    .line 581
    .line 582
    invoke-direct {v3}, Ldc0;-><init>()V

    .line 583
    .line 584
    .line 585
    iput-object v0, v3, Ldc0;->X:Ljava/lang/Object;

    .line 586
    .line 587
    iput-object v2, v3, Ldc0;->Y:Ljava/lang/Object;

    .line 588
    .line 589
    iput-object v1, v3, Ldc0;->Z:Ljava/lang/Object;

    .line 590
    .line 591
    invoke-virtual {p0, v3}, Ljava/util/concurrent/ThreadPoolExecutor;->execute(Ljava/lang/Runnable;)V

    .line 592
    .line 593
    .line 594
    :goto_b
    move-object/from16 v6, p2

    .line 595
    .line 596
    goto :goto_d

    .line 597
    :goto_c
    :try_start_5
    monitor-exit v5
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 598
    throw p0

    .line 599
    :catchall_0
    move-exception v0

    .line 600
    move-object p0, v0

    .line 601
    goto :goto_c

    .line 602
    :cond_17
    sget-object v5, Ld03;->a:Lbz3;

    .line 603
    .line 604
    move-object v0, p1

    .line 605
    check-cast v0, Lzu0;

    .line 606
    .line 607
    move-object/from16 v6, p2

    .line 608
    .line 609
    invoke-virtual {v5, p0, v0, v6, v4}, Lbz3;->a(Landroid/content/Context;Lzu0;Landroid/content/res/Resources;I)Landroid/graphics/Typeface;

    .line 610
    .line 611
    .line 612
    move-result-object v7

    .line 613
    if-eqz v1, :cond_19

    .line 614
    .line 615
    if-eqz v7, :cond_18

    .line 616
    .line 617
    new-instance p0, Landroid/os/Handler;

    .line 618
    .line 619
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 620
    .line 621
    .line 622
    move-result-object v0

    .line 623
    invoke-direct {p0, v0}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 624
    .line 625
    .line 626
    new-instance v0, Lc62;

    .line 627
    .line 628
    invoke-direct {v0, v1, v7, v3}, Lc62;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 629
    .line 630
    .line 631
    invoke-virtual {p0, v0}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 632
    .line 633
    .line 634
    goto :goto_d

    .line 635
    :cond_18
    invoke-virtual {v1}, Lo9;->a()V

    .line 636
    .line 637
    .line 638
    :cond_19
    :goto_d
    if-eqz v7, :cond_1a

    .line 639
    .line 640
    sget-object p0, Ld03;->b:Lmo1;

    .line 641
    .line 642
    invoke-static/range {p2 .. p6}, Ld03;->b(Landroid/content/res/Resources;ILjava/lang/String;II)Ljava/lang/String;

    .line 643
    .line 644
    .line 645
    move-result-object v0

    .line 646
    invoke-virtual {p0, v0, v7}, Lmo1;->c(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 647
    .line 648
    .line 649
    :cond_1a
    return-object v7
.end method

.method public static b(Landroid/content/res/Resources;ILjava/lang/String;II)Ljava/lang/String;
    .locals 1

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-virtual {p0, p1}, Landroid/content/res/Resources;->getResourcePackageName(I)Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 11
    .line 12
    .line 13
    const/16 p0, 0x2d

    .line 14
    .line 15
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    invoke-virtual {v0, p3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    invoke-virtual {v0, p4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    return-object p0
.end method

.method public static c(Ljava/lang/String;)Landroid/graphics/Typeface;
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    if-eqz p0, :cond_0

    .line 3
    .line 4
    invoke-virtual {p0}, Ljava/lang/String;->isEmpty()Z

    .line 5
    .line 6
    .line 7
    move-result v1

    .line 8
    if-nez v1, :cond_0

    .line 9
    .line 10
    const/4 v1, 0x0

    .line 11
    invoke-static {p0, v1}, Landroid/graphics/Typeface;->create(Ljava/lang/String;I)Landroid/graphics/Typeface;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    sget-object v2, Landroid/graphics/Typeface;->DEFAULT:Landroid/graphics/Typeface;

    .line 16
    .line 17
    invoke-static {v2, v1}, Landroid/graphics/Typeface;->create(Landroid/graphics/Typeface;I)Landroid/graphics/Typeface;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    if-eqz p0, :cond_0

    .line 22
    .line 23
    invoke-virtual {p0, v1}, Landroid/graphics/Typeface;->equals(Ljava/lang/Object;)Z

    .line 24
    .line 25
    .line 26
    move-result v1

    .line 27
    if-nez v1, :cond_0

    .line 28
    .line 29
    return-object p0

    .line 30
    :cond_0
    return-object v0
.end method

.method public static d(Landroid/graphics/Typeface;)Landroid/graphics/fonts/Font;
    .locals 2

    .line 1
    sget-object v0, Ld03;->c:Landroid/graphics/Paint;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    new-instance v0, Landroid/graphics/Paint;

    .line 6
    .line 7
    invoke-direct {v0}, Landroid/graphics/Paint;-><init>()V

    .line 8
    .line 9
    .line 10
    sput-object v0, Ld03;->c:Landroid/graphics/Paint;

    .line 11
    .line 12
    :cond_0
    const/high16 v1, 0x41200000    # 10.0f

    .line 13
    .line 14
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 15
    .line 16
    .line 17
    sget-object v0, Ld03;->c:Landroid/graphics/Paint;

    .line 18
    .line 19
    invoke-virtual {v0, p0}, Landroid/graphics/Paint;->setTypeface(Landroid/graphics/Typeface;)Landroid/graphics/Typeface;

    .line 20
    .line 21
    .line 22
    sget-object p0, Ld03;->c:Landroid/graphics/Paint;

    .line 23
    .line 24
    invoke-static {p0}, Lmg2;->e(Landroid/graphics/Paint;)Landroid/graphics/text/PositionedGlyphs;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    invoke-static {p0}, Lmg2;->a(Landroid/graphics/text/PositionedGlyphs;)I

    .line 29
    .line 30
    .line 31
    move-result v0

    .line 32
    if-nez v0, :cond_1

    .line 33
    .line 34
    const/4 p0, 0x0

    .line 35
    return-object p0

    .line 36
    :cond_1
    invoke-static {p0}, Lmg2;->d(Landroid/graphics/text/PositionedGlyphs;)Landroid/graphics/fonts/Font;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    return-object p0
.end method
