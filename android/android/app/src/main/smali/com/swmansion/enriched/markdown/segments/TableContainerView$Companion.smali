.class public final Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/segments/TableContainerView;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion$HeaderTypefaceSpan;
    }
.end annotation


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;)Landroid/text/SpannableStringBuilder;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;->measureTableNodeHeight$lambda$0$1$0$0(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;)Landroid/text/SpannableStringBuilder;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$computeTableDimensions(Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;F)Li12;
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;->computeTableDimensions(Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;F)Li12;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final cellHasBlockImage(Ljava/lang/CharSequence;)Z
    .locals 3

    .line 1
    instance-of p0, p1, Landroid/text/Spanned;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    check-cast p1, Landroid/text/Spanned;

    .line 6
    .line 7
    goto :goto_0

    .line 8
    :cond_0
    const/4 p1, 0x0

    .line 9
    :goto_0
    const/4 p0, 0x0

    .line 10
    if-nez p1, :cond_1

    .line 11
    .line 12
    return p0

    .line 13
    :cond_1
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    const-class v1, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 18
    .line 19
    invoke-interface {p1, p0, v0, v1}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 24
    .line 25
    .line 26
    array-length v0, p1

    .line 27
    move v1, p0

    .line 28
    :goto_1
    if-ge v1, v0, :cond_3

    .line 29
    .line 30
    aget-object v2, p1, v1

    .line 31
    .line 32
    check-cast v2, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 33
    .line 34
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->isInline()Z

    .line 35
    .line 36
    .line 37
    move-result v2

    .line 38
    if-nez v2, :cond_2

    .line 39
    .line 40
    const/4 p0, 0x1

    .line 41
    return p0

    .line 42
    :cond_2
    add-int/lit8 v1, v1, 0x1

    .line 43
    .line 44
    goto :goto_1

    .line 45
    :cond_3
    return p0
.end method

.method private final computeTableDimensions(Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;F)Li12;
    .locals 19
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "+",
            "Ljava/util/List<",
            "+",
            "Ljava/lang/CharSequence;",
            ">;>;",
            "Lcom/swmansion/enriched/markdown/styles/StyleConfig;",
            "Landroid/content/Context;",
            "F)",
            "Li12;"
        }
    .end annotation

    .line 1
    invoke-virtual/range {p2 .. p2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTableStyle()Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual/range {p3 .. p3}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    invoke-virtual {v1}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    iget v1, v1, Landroid/util/DisplayMetrics;->density:F

    .line 14
    .line 15
    const/high16 v2, 0x42700000    # 60.0f

    .line 16
    .line 17
    mul-float/2addr v2, v1

    .line 18
    invoke-static {v2}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 19
    .line 20
    .line 21
    move-result-object v2

    .line 22
    const/high16 v3, 0x43960000    # 300.0f

    .line 23
    .line 24
    mul-float/2addr v1, v3

    .line 25
    invoke-static {v1}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    check-cast v2, Ljava/lang/Number;

    .line 30
    .line 31
    invoke-virtual {v2}, Ljava/lang/Number;->floatValue()F

    .line 32
    .line 33
    .line 34
    move-result v2

    .line 35
    check-cast v1, Ljava/lang/Number;

    .line 36
    .line 37
    invoke-virtual {v1}, Ljava/lang/Number;->floatValue()F

    .line 38
    .line 39
    .line 40
    move-result v1

    .line 41
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getCellPaddingHorizontal()F

    .line 42
    .line 43
    .line 44
    move-result v3

    .line 45
    const/high16 v4, 0x40000000    # 2.0f

    .line 46
    .line 47
    mul-float/2addr v3, v4

    .line 48
    invoke-static {v3}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 49
    .line 50
    .line 51
    move-result-object v3

    .line 52
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getCellPaddingVertical()F

    .line 53
    .line 54
    .line 55
    move-result v5

    .line 56
    mul-float/2addr v5, v4

    .line 57
    invoke-static {v5}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 58
    .line 59
    .line 60
    move-result-object v4

    .line 61
    check-cast v3, Ljava/lang/Number;

    .line 62
    .line 63
    invoke-virtual {v3}, Ljava/lang/Number;->floatValue()F

    .line 64
    .line 65
    .line 66
    move-result v3

    .line 67
    check-cast v4, Ljava/lang/Number;

    .line 68
    .line 69
    invoke-virtual {v4}, Ljava/lang/Number;->floatValue()F

    .line 70
    .line 71
    .line 72
    move-result v4

    .line 73
    new-instance v5, Landroid/text/TextPaint;

    .line 74
    .line 75
    const/4 v6, 0x1

    .line 76
    invoke-direct {v5, v6}, Landroid/text/TextPaint;-><init>(I)V

    .line 77
    .line 78
    .line 79
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getFontSize()F

    .line 80
    .line 81
    .line 82
    move-result v7

    .line 83
    invoke-virtual {v5, v7}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 84
    .line 85
    .line 86
    invoke-virtual/range {p2 .. p2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTableTypeface()Landroid/graphics/Typeface;

    .line 87
    .line 88
    .line 89
    move-result-object v7

    .line 90
    invoke-virtual {v5, v7}, Landroid/graphics/Paint;->setTypeface(Landroid/graphics/Typeface;)Landroid/graphics/Typeface;

    .line 91
    .line 92
    .line 93
    invoke-interface/range {p1 .. p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 94
    .line 95
    .line 96
    move-result-object v7

    .line 97
    invoke-interface {v7}, Ljava/util/Iterator;->hasNext()Z

    .line 98
    .line 99
    .line 100
    move-result v8

    .line 101
    if-nez v8, :cond_0

    .line 102
    .line 103
    const/4 v8, 0x0

    .line 104
    goto :goto_1

    .line 105
    :cond_0
    invoke-interface {v7}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 106
    .line 107
    .line 108
    move-result-object v8

    .line 109
    check-cast v8, Ljava/util/List;

    .line 110
    .line 111
    invoke-interface {v8}, Ljava/util/List;->size()I

    .line 112
    .line 113
    .line 114
    move-result v8

    .line 115
    invoke-static {v8}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 116
    .line 117
    .line 118
    move-result-object v8

    .line 119
    :cond_1
    :goto_0
    invoke-interface {v7}, Ljava/util/Iterator;->hasNext()Z

    .line 120
    .line 121
    .line 122
    move-result v10

    .line 123
    if-eqz v10, :cond_2

    .line 124
    .line 125
    invoke-interface {v7}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 126
    .line 127
    .line 128
    move-result-object v10

    .line 129
    check-cast v10, Ljava/util/List;

    .line 130
    .line 131
    invoke-interface {v10}, Ljava/util/List;->size()I

    .line 132
    .line 133
    .line 134
    move-result v10

    .line 135
    invoke-static {v10}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 136
    .line 137
    .line 138
    move-result-object v10

    .line 139
    invoke-interface {v8, v10}, Ljava/lang/Comparable;->compareTo(Ljava/lang/Object;)I

    .line 140
    .line 141
    .line 142
    move-result v11

    .line 143
    if-gez v11, :cond_1

    .line 144
    .line 145
    move-object v8, v10

    .line 146
    goto :goto_0

    .line 147
    :cond_2
    :goto_1
    const/4 v7, 0x0

    .line 148
    if-eqz v8, :cond_3

    .line 149
    .line 150
    invoke-virtual {v8}, Ljava/lang/Integer;->intValue()I

    .line 151
    .line 152
    .line 153
    move-result v8

    .line 154
    goto :goto_2

    .line 155
    :cond_3
    move v8, v7

    .line 156
    :goto_2
    new-array v10, v8, [F

    .line 157
    .line 158
    invoke-interface/range {p1 .. p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 159
    .line 160
    .line 161
    move-result-object v11

    .line 162
    :cond_4
    invoke-interface {v11}, Ljava/util/Iterator;->hasNext()Z

    .line 163
    .line 164
    .line 165
    move-result v12

    .line 166
    if-eqz v12, :cond_a

    .line 167
    .line 168
    invoke-interface {v11}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 169
    .line 170
    .line 171
    move-result-object v12

    .line 172
    check-cast v12, Ljava/util/List;

    .line 173
    .line 174
    invoke-interface {v12}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 175
    .line 176
    .line 177
    move-result-object v12

    .line 178
    move v14, v7

    .line 179
    :goto_3
    invoke-interface {v12}, Ljava/util/Iterator;->hasNext()Z

    .line 180
    .line 181
    .line 182
    move-result v15

    .line 183
    if-eqz v15, :cond_4

    .line 184
    .line 185
    invoke-interface {v12}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 186
    .line 187
    .line 188
    move-result-object v15

    .line 189
    add-int/lit8 v16, v14, 0x1

    .line 190
    .line 191
    if-ltz v14, :cond_9

    .line 192
    .line 193
    check-cast v15, Ljava/lang/CharSequence;

    .line 194
    .line 195
    const/16 p0, 0x0

    .line 196
    .line 197
    float-to-int v13, v1

    .line 198
    invoke-static {v15, v13, v7}, Lcom/swmansion/enriched/markdown/utils/text/span/WidthAwareSpansKt;->prepareWidthAwareSpans(Ljava/lang/CharSequence;IZ)Z

    .line 199
    .line 200
    .line 201
    const/16 p2, 0x0

    .line 202
    .line 203
    invoke-interface {v15}, Ljava/lang/CharSequence;->length()I

    .line 204
    .line 205
    .line 206
    move-result v9

    .line 207
    invoke-static {v15, v7, v9, v5, v13}, Landroid/text/StaticLayout$Builder;->obtain(Ljava/lang/CharSequence;IILandroid/text/TextPaint;I)Landroid/text/StaticLayout$Builder;

    .line 208
    .line 209
    .line 210
    move-result-object v9

    .line 211
    invoke-virtual {v9, v7}, Landroid/text/StaticLayout$Builder;->setIncludePad(Z)Landroid/text/StaticLayout$Builder;

    .line 212
    .line 213
    .line 214
    move-result-object v9

    .line 215
    sget-object v13, Lcom/swmansion/enriched/markdown/utils/common/BoundsForWidthUtils;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/BoundsForWidthUtils;

    .line 216
    .line 217
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 218
    .line 219
    .line 220
    invoke-virtual {v13, v9}, Lcom/swmansion/enriched/markdown/utils/common/BoundsForWidthUtils;->applyTo(Landroid/text/StaticLayout$Builder;)V

    .line 221
    .line 222
    .line 223
    invoke-virtual {v9}, Landroid/text/StaticLayout$Builder;->build()Landroid/text/StaticLayout;

    .line 224
    .line 225
    .line 226
    move-result-object v9

    .line 227
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 228
    .line 229
    .line 230
    invoke-virtual {v9}, Landroid/text/StaticLayout;->getLineCount()I

    .line 231
    .line 232
    .line 233
    move-result v13

    .line 234
    invoke-static {v7, v13}, Lhw3;->i(II)Lof1;

    .line 235
    .line 236
    .line 237
    move-result-object v13

    .line 238
    invoke-interface {v13}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 239
    .line 240
    .line 241
    move-result-object v13

    .line 242
    invoke-interface {v13}, Ljava/util/Iterator;->hasNext()Z

    .line 243
    .line 244
    .line 245
    move-result v17

    .line 246
    if-nez v17, :cond_5

    .line 247
    .line 248
    move-object/from16 v6, p2

    .line 249
    .line 250
    goto :goto_5

    .line 251
    :cond_5
    move-object/from16 v17, v13

    .line 252
    .line 253
    check-cast v17, Lnf1;

    .line 254
    .line 255
    invoke-virtual/range {v17 .. v17}, Lnf1;->nextInt()I

    .line 256
    .line 257
    .line 258
    move-result v7

    .line 259
    invoke-virtual {v9, v7}, Landroid/text/Layout;->getLineWidth(I)F

    .line 260
    .line 261
    .line 262
    move-result v7

    .line 263
    :goto_4
    invoke-interface {v13}, Ljava/util/Iterator;->hasNext()Z

    .line 264
    .line 265
    .line 266
    move-result v18

    .line 267
    if-eqz v18, :cond_6

    .line 268
    .line 269
    invoke-virtual/range {v17 .. v17}, Lnf1;->nextInt()I

    .line 270
    .line 271
    .line 272
    move-result v6

    .line 273
    invoke-virtual {v9, v6}, Landroid/text/Layout;->getLineWidth(I)F

    .line 274
    .line 275
    .line 276
    move-result v6

    .line 277
    invoke-static {v7, v6}, Ljava/lang/Math;->max(FF)F

    .line 278
    .line 279
    .line 280
    move-result v7

    .line 281
    goto :goto_4

    .line 282
    :cond_6
    invoke-static {v7}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 283
    .line 284
    .line 285
    move-result-object v6

    .line 286
    :goto_5
    if-eqz v6, :cond_7

    .line 287
    .line 288
    invoke-virtual {v6}, Ljava/lang/Float;->floatValue()F

    .line 289
    .line 290
    .line 291
    move-result v6

    .line 292
    goto :goto_6

    .line 293
    :cond_7
    move/from16 v6, p0

    .line 294
    .line 295
    :goto_6
    sget-object v7, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->Companion:Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;

    .line 296
    .line 297
    invoke-direct {v7, v15}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;->cellHasBlockImage(Ljava/lang/CharSequence;)Z

    .line 298
    .line 299
    .line 300
    move-result v7

    .line 301
    if-eqz v7, :cond_8

    .line 302
    .line 303
    move v6, v1

    .line 304
    goto :goto_7

    .line 305
    :cond_8
    float-to-double v6, v6

    .line 306
    invoke-static {v6, v7}, Ljava/lang/Math;->ceil(D)D

    .line 307
    .line 308
    .line 309
    move-result-wide v6

    .line 310
    double-to-float v6, v6

    .line 311
    :goto_7
    aget v7, v10, v14

    .line 312
    .line 313
    add-float/2addr v6, v3

    .line 314
    invoke-static {v6, v2}, Ljava/lang/Math;->max(FF)F

    .line 315
    .line 316
    .line 317
    move-result v6

    .line 318
    add-float v9, v1, v3

    .line 319
    .line 320
    invoke-static {v6, v9}, Ljava/lang/Math;->min(FF)F

    .line 321
    .line 322
    .line 323
    move-result v6

    .line 324
    invoke-static {v7, v6}, Ljava/lang/Math;->max(FF)F

    .line 325
    .line 326
    .line 327
    move-result v6

    .line 328
    aput v6, v10, v14

    .line 329
    .line 330
    move/from16 v14, v16

    .line 331
    .line 332
    const/4 v7, 0x0

    .line 333
    goto/16 :goto_3

    .line 334
    .line 335
    :cond_9
    const/16 p2, 0x0

    .line 336
    .line 337
    invoke-static {}, Lq20;->l()V

    .line 338
    .line 339
    .line 340
    throw p2

    .line 341
    :cond_a
    const/16 p0, 0x0

    .line 342
    .line 343
    const/16 p2, 0x0

    .line 344
    .line 345
    cmpl-float v1, p4, p0

    .line 346
    .line 347
    if-lez v1, :cond_c

    .line 348
    .line 349
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getBorderWidth()F

    .line 350
    .line 351
    .line 352
    move-result v0

    .line 353
    sub-float v0, p4, v0

    .line 354
    .line 355
    move/from16 v2, p0

    .line 356
    .line 357
    const/4 v1, 0x0

    .line 358
    :goto_8
    if-ge v1, v8, :cond_b

    .line 359
    .line 360
    aget v6, v10, v1

    .line 361
    .line 362
    add-float/2addr v2, v6

    .line 363
    add-int/lit8 v1, v1, 0x1

    .line 364
    .line 365
    goto :goto_8

    .line 366
    :cond_b
    cmpl-float v1, v2, p0

    .line 367
    .line 368
    if-lez v1, :cond_c

    .line 369
    .line 370
    cmpg-float v1, v2, v0

    .line 371
    .line 372
    if-gez v1, :cond_c

    .line 373
    .line 374
    div-float/2addr v0, v2

    .line 375
    const/4 v1, 0x0

    .line 376
    :goto_9
    if-ge v1, v8, :cond_c

    .line 377
    .line 378
    aget v2, v10, v1

    .line 379
    .line 380
    mul-float/2addr v2, v0

    .line 381
    aput v2, v10, v1

    .line 382
    .line 383
    add-int/lit8 v1, v1, 0x1

    .line 384
    .line 385
    goto :goto_9

    .line 386
    :cond_c
    new-instance v0, Ljava/util/ArrayList;

    .line 387
    .line 388
    const/16 v1, 0xa

    .line 389
    .line 390
    move-object/from16 v2, p1

    .line 391
    .line 392
    invoke-static {v2, v1}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 393
    .line 394
    .line 395
    move-result v6

    .line 396
    invoke-direct {v0, v6}, Ljava/util/ArrayList;-><init>(I)V

    .line 397
    .line 398
    .line 399
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 400
    .line 401
    .line 402
    move-result-object v2

    .line 403
    :goto_a
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 404
    .line 405
    .line 406
    move-result v6

    .line 407
    if-eqz v6, :cond_13

    .line 408
    .line 409
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 410
    .line 411
    .line 412
    move-result-object v6

    .line 413
    check-cast v6, Ljava/util/List;

    .line 414
    .line 415
    new-instance v7, Ljava/util/ArrayList;

    .line 416
    .line 417
    invoke-static {v6, v1}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 418
    .line 419
    .line 420
    move-result v8

    .line 421
    invoke-direct {v7, v8}, Ljava/util/ArrayList;-><init>(I)V

    .line 422
    .line 423
    .line 424
    invoke-interface {v6}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 425
    .line 426
    .line 427
    move-result-object v6

    .line 428
    const/4 v8, 0x0

    .line 429
    :goto_b
    invoke-interface {v6}, Ljava/util/Iterator;->hasNext()Z

    .line 430
    .line 431
    .line 432
    move-result v9

    .line 433
    if-eqz v9, :cond_f

    .line 434
    .line 435
    invoke-interface {v6}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 436
    .line 437
    .line 438
    move-result-object v9

    .line 439
    add-int/lit8 v11, v8, 0x1

    .line 440
    .line 441
    if-ltz v8, :cond_e

    .line 442
    .line 443
    check-cast v9, Ljava/lang/CharSequence;

    .line 444
    .line 445
    aget v8, v10, v8

    .line 446
    .line 447
    sub-float/2addr v8, v3

    .line 448
    float-to-int v8, v8

    .line 449
    const/4 v12, 0x1

    .line 450
    if-ge v8, v12, :cond_d

    .line 451
    .line 452
    move v8, v12

    .line 453
    :cond_d
    const/4 v13, 0x4

    .line 454
    move-object/from16 v14, p2

    .line 455
    .line 456
    const/4 v15, 0x0

    .line 457
    invoke-static {v9, v8, v15, v13, v14}, Lcom/swmansion/enriched/markdown/utils/text/span/WidthAwareSpansKt;->prepareWidthAwareSpans$default(Ljava/lang/CharSequence;IZILjava/lang/Object;)Z

    .line 458
    .line 459
    .line 460
    invoke-interface {v9}, Ljava/lang/CharSequence;->length()I

    .line 461
    .line 462
    .line 463
    move-result v13

    .line 464
    invoke-static {v9, v15, v13, v5, v8}, Landroid/text/StaticLayout$Builder;->obtain(Ljava/lang/CharSequence;IILandroid/text/TextPaint;I)Landroid/text/StaticLayout$Builder;

    .line 465
    .line 466
    .line 467
    move-result-object v8

    .line 468
    invoke-virtual {v8, v15}, Landroid/text/StaticLayout$Builder;->setIncludePad(Z)Landroid/text/StaticLayout$Builder;

    .line 469
    .line 470
    .line 471
    move-result-object v8

    .line 472
    sget-object v9, Lcom/swmansion/enriched/markdown/utils/common/BoundsForWidthUtils;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/BoundsForWidthUtils;

    .line 473
    .line 474
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 475
    .line 476
    .line 477
    invoke-virtual {v9, v8}, Lcom/swmansion/enriched/markdown/utils/common/BoundsForWidthUtils;->applyTo(Landroid/text/StaticLayout$Builder;)V

    .line 478
    .line 479
    .line 480
    invoke-virtual {v8}, Landroid/text/StaticLayout$Builder;->build()Landroid/text/StaticLayout;

    .line 481
    .line 482
    .line 483
    move-result-object v8

    .line 484
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 485
    .line 486
    .line 487
    invoke-virtual {v8}, Landroid/text/Layout;->getHeight()I

    .line 488
    .line 489
    .line 490
    move-result v8

    .line 491
    int-to-float v8, v8

    .line 492
    float-to-double v8, v8

    .line 493
    invoke-static {v8, v9}, Ljava/lang/Math;->ceil(D)D

    .line 494
    .line 495
    .line 496
    move-result-wide v8

    .line 497
    double-to-float v8, v8

    .line 498
    add-float/2addr v8, v4

    .line 499
    invoke-static {v8}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 500
    .line 501
    .line 502
    move-result-object v8

    .line 503
    invoke-interface {v7, v8}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 504
    .line 505
    .line 506
    move v8, v11

    .line 507
    const/16 p2, 0x0

    .line 508
    .line 509
    goto :goto_b

    .line 510
    :cond_e
    invoke-static {}, Lq20;->l()V

    .line 511
    .line 512
    .line 513
    const/4 v14, 0x0

    .line 514
    throw v14

    .line 515
    :cond_f
    move-object/from16 v14, p2

    .line 516
    .line 517
    invoke-interface {v7}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 518
    .line 519
    .line 520
    move-result-object v6

    .line 521
    invoke-interface {v6}, Ljava/util/Iterator;->hasNext()Z

    .line 522
    .line 523
    .line 524
    move-result v7

    .line 525
    if-nez v7, :cond_10

    .line 526
    .line 527
    move-object v6, v14

    .line 528
    goto :goto_d

    .line 529
    :cond_10
    invoke-interface {v6}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 530
    .line 531
    .line 532
    move-result-object v7

    .line 533
    check-cast v7, Ljava/lang/Number;

    .line 534
    .line 535
    invoke-virtual {v7}, Ljava/lang/Number;->floatValue()F

    .line 536
    .line 537
    .line 538
    move-result v7

    .line 539
    :goto_c
    invoke-interface {v6}, Ljava/util/Iterator;->hasNext()Z

    .line 540
    .line 541
    .line 542
    move-result v8

    .line 543
    if-eqz v8, :cond_11

    .line 544
    .line 545
    invoke-interface {v6}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 546
    .line 547
    .line 548
    move-result-object v8

    .line 549
    check-cast v8, Ljava/lang/Number;

    .line 550
    .line 551
    invoke-virtual {v8}, Ljava/lang/Number;->floatValue()F

    .line 552
    .line 553
    .line 554
    move-result v8

    .line 555
    invoke-static {v7, v8}, Ljava/lang/Math;->max(FF)F

    .line 556
    .line 557
    .line 558
    move-result v7

    .line 559
    goto :goto_c

    .line 560
    :cond_11
    invoke-static {v7}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 561
    .line 562
    .line 563
    move-result-object v6

    .line 564
    :goto_d
    if-eqz v6, :cond_12

    .line 565
    .line 566
    invoke-virtual {v6}, Ljava/lang/Float;->floatValue()F

    .line 567
    .line 568
    .line 569
    move-result v6

    .line 570
    goto :goto_e

    .line 571
    :cond_12
    move/from16 v6, p0

    .line 572
    .line 573
    :goto_e
    invoke-static {v6}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 574
    .line 575
    .line 576
    move-result-object v6

    .line 577
    invoke-interface {v0, v6}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 578
    .line 579
    .line 580
    move-object/from16 p2, v14

    .line 581
    .line 582
    goto/16 :goto_a

    .line 583
    .line 584
    :cond_13
    invoke-static {v10}, Lbb;->D([F)Ljava/util/List;

    .line 585
    .line 586
    .line 587
    move-result-object v1

    .line 588
    new-instance v2, Li12;

    .line 589
    .line 590
    invoke-direct {v2, v1, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 591
    .line 592
    .line 593
    return-object v2
.end method

.method public static synthetic computeTableDimensions$default(Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;FILjava/lang/Object;)Li12;
    .locals 0

    .line 1
    and-int/lit8 p5, p5, 0x8

    .line 2
    .line 3
    if-eqz p5, :cond_0

    .line 4
    .line 5
    const/4 p4, 0x0

    .line 6
    :cond_0
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;->computeTableDimensions(Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;F)Li12;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0
.end method

.method public static synthetic measureTableNodeHeight$default(Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;FILjava/lang/Object;)F
    .locals 0

    .line 1
    and-int/lit8 p5, p5, 0x8

    .line 2
    .line 3
    if-eqz p5, :cond_0

    .line 4
    .line 5
    const/4 p4, 0x0

    .line 6
    :cond_0
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;->measureTableNodeHeight(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;F)F

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    return p0
.end method

.method private static final measureTableNodeHeight$lambda$0$1$0$0(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;)Landroid/text/SpannableStringBuilder;
    .locals 8

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/renderer/Renderer;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/renderer/Renderer;-><init>()V

    .line 4
    .line 5
    .line 6
    const/4 v4, 0x4

    .line 7
    const/4 v5, 0x0

    .line 8
    const/4 v3, 0x0

    .line 9
    move-object v1, p1

    .line 10
    move-object v2, p2

    .line 11
    invoke-static/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/renderer/Renderer;->configure$default(Lcom/swmansion/enriched/markdown/renderer/Renderer;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;ILjava/lang/Object;)V

    .line 12
    .line 13
    .line 14
    invoke-static {p0}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    const/16 v6, 0x18

    .line 19
    .line 20
    const/4 v7, 0x0

    .line 21
    const/4 v2, 0x0

    .line 22
    const/4 v4, 0x0

    .line 23
    const/4 v5, 0x0

    .line 24
    invoke-static/range {v0 .. v7}, Lcom/swmansion/enriched/markdown/renderer/Renderer;->renderContent$default(Lcom/swmansion/enriched/markdown/renderer/Renderer;Ljava/util/List;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/renderer/BlockquoteTextRenderer;IILjava/lang/Object;)Landroid/text/SpannableStringBuilder;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    return-object p0
.end method


# virtual methods
.method public final measureTableNodeHeight(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;F)F
    .locals 23

    .line 1
    move-object/from16 v0, p2

    .line 2
    .line 3
    move-object/from16 v1, p3

    .line 4
    .line 5
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTableStyle()Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTableHeaderTypeface()Landroid/graphics/Typeface;

    .line 19
    .line 20
    .line 21
    move-result-object v3

    .line 22
    if-nez v3, :cond_0

    .line 23
    .line 24
    sget-object v3, Landroid/graphics/Typeface;->DEFAULT_BOLD:Landroid/graphics/Typeface;

    .line 25
    .line 26
    :cond_0
    invoke-virtual/range {p1 .. p1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getChildren()Ljava/util/List;

    .line 27
    .line 28
    .line 29
    move-result-object v4

    .line 30
    new-instance v5, Ljava/util/ArrayList;

    .line 31
    .line 32
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 33
    .line 34
    .line 35
    invoke-interface {v4}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 36
    .line 37
    .line 38
    move-result-object v4

    .line 39
    :goto_0
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 40
    .line 41
    .line 42
    move-result v6

    .line 43
    if-eqz v6, :cond_7

    .line 44
    .line 45
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    move-result-object v6

    .line 49
    check-cast v6, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 50
    .line 51
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getChildren()Ljava/util/List;

    .line 52
    .line 53
    .line 54
    move-result-object v9

    .line 55
    new-instance v10, Ljava/util/ArrayList;

    .line 56
    .line 57
    invoke-direct {v10}, Ljava/util/ArrayList;-><init>()V

    .line 58
    .line 59
    .line 60
    invoke-interface {v9}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 61
    .line 62
    .line 63
    move-result-object v9

    .line 64
    :cond_1
    :goto_1
    invoke-interface {v9}, Ljava/util/Iterator;->hasNext()Z

    .line 65
    .line 66
    .line 67
    move-result v11

    .line 68
    if-eqz v11, :cond_2

    .line 69
    .line 70
    invoke-interface {v9}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 71
    .line 72
    .line 73
    move-result-object v11

    .line 74
    move-object v12, v11

    .line 75
    check-cast v12, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 76
    .line 77
    invoke-virtual {v12}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 78
    .line 79
    .line 80
    move-result-object v12

    .line 81
    sget-object v13, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->TableRow:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 82
    .line 83
    if-ne v12, v13, :cond_1

    .line 84
    .line 85
    invoke-virtual {v10, v11}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 86
    .line 87
    .line 88
    goto :goto_1

    .line 89
    :cond_2
    new-instance v9, Ljava/util/ArrayList;

    .line 90
    .line 91
    const/16 v11, 0xa

    .line 92
    .line 93
    invoke-static {v10, v11}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 94
    .line 95
    .line 96
    move-result v12

    .line 97
    invoke-direct {v9, v12}, Ljava/util/ArrayList;-><init>(I)V

    .line 98
    .line 99
    .line 100
    invoke-virtual {v10}, Ljava/util/ArrayList;->size()I

    .line 101
    .line 102
    .line 103
    move-result v12

    .line 104
    const/4 v13, 0x0

    .line 105
    :goto_2
    if-ge v13, v12, :cond_6

    .line 106
    .line 107
    invoke-virtual {v10, v13}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 108
    .line 109
    .line 110
    move-result-object v14

    .line 111
    add-int/lit8 v13, v13, 0x1

    .line 112
    .line 113
    check-cast v14, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 114
    .line 115
    invoke-virtual {v14}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getChildren()Ljava/util/List;

    .line 116
    .line 117
    .line 118
    move-result-object v14

    .line 119
    new-instance v15, Ljava/util/ArrayList;

    .line 120
    .line 121
    const/16 p1, 0x1

    .line 122
    .line 123
    invoke-static {v14, v11}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 124
    .line 125
    .line 126
    move-result v7

    .line 127
    invoke-direct {v15, v7}, Ljava/util/ArrayList;-><init>(I)V

    .line 128
    .line 129
    .line 130
    invoke-interface {v14}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 131
    .line 132
    .line 133
    move-result-object v7

    .line 134
    :goto_3
    invoke-interface {v7}, Ljava/util/Iterator;->hasNext()Z

    .line 135
    .line 136
    .line 137
    move-result v14

    .line 138
    if-eqz v14, :cond_5

    .line 139
    .line 140
    invoke-interface {v7}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 141
    .line 142
    .line 143
    move-result-object v14

    .line 144
    check-cast v14, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 145
    .line 146
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 147
    .line 148
    .line 149
    move-result-object v11

    .line 150
    sget-object v8, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->TableHead:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 151
    .line 152
    if-eq v11, v8, :cond_3

    .line 153
    .line 154
    invoke-virtual {v14}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 155
    .line 156
    .line 157
    move-result-object v8

    .line 158
    sget-object v11, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->TableHeaderCell:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 159
    .line 160
    if-eq v8, v11, :cond_3

    .line 161
    .line 162
    const/4 v8, 0x0

    .line 163
    goto :goto_4

    .line 164
    :cond_3
    move/from16 v8, p1

    .line 165
    .line 166
    :goto_4
    new-instance v16, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 167
    .line 168
    sget-object v17, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->Paragraph:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 169
    .line 170
    invoke-virtual {v14}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getChildren()Ljava/util/List;

    .line 171
    .line 172
    .line 173
    move-result-object v20

    .line 174
    const/16 v21, 0x6

    .line 175
    .line 176
    const/16 v22, 0x0

    .line 177
    .line 178
    const/16 v18, 0x0

    .line 179
    .line 180
    const/16 v19, 0x0

    .line 181
    .line 182
    invoke-direct/range {v16 .. v22}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;-><init>(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;Ljava/lang/String;Ljava/util/Map;Ljava/util/List;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 183
    .line 184
    .line 185
    move-object/from16 v11, v16

    .line 186
    .line 187
    invoke-virtual {v0, v2, v8}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->tableCellParagraphStyle(Lcom/swmansion/enriched/markdown/styles/TableStyle;Z)Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 188
    .line 189
    .line 190
    move-result-object v14

    .line 191
    move-object/from16 v16, v2

    .line 192
    .line 193
    new-instance v2, Ls61;

    .line 194
    .line 195
    move-object/from16 v17, v4

    .line 196
    .line 197
    const/4 v4, 0x4

    .line 198
    invoke-direct {v2, v11, v0, v1, v4}, Ls61;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 199
    .line 200
    .line 201
    invoke-virtual {v0, v14, v2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->withParagraphOverride(Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;Lsy0;)Ljava/lang/Object;

    .line 202
    .line 203
    .line 204
    move-result-object v2

    .line 205
    check-cast v2, Landroid/text/SpannableStringBuilder;

    .line 206
    .line 207
    invoke-static {v2, v1}, Lcom/swmansion/enriched/markdown/utils/text/extensions/SpannableExtensionsKt;->replaceMathSpansWithPlaceholders(Landroid/text/Spannable;Landroid/content/Context;)V

    .line 208
    .line 209
    .line 210
    if-eqz v8, :cond_4

    .line 211
    .line 212
    invoke-interface {v2}, Ljava/lang/CharSequence;->length()I

    .line 213
    .line 214
    .line 215
    move-result v4

    .line 216
    if-lez v4, :cond_4

    .line 217
    .line 218
    new-instance v4, Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion$HeaderTypefaceSpan;

    .line 219
    .line 220
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 221
    .line 222
    .line 223
    invoke-direct {v4, v3}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion$HeaderTypefaceSpan;-><init>(Landroid/graphics/Typeface;)V

    .line 224
    .line 225
    .line 226
    invoke-virtual {v2}, Landroid/text/SpannableStringBuilder;->length()I

    .line 227
    .line 228
    .line 229
    move-result v8

    .line 230
    const/16 v11, 0x21

    .line 231
    .line 232
    const/4 v14, 0x0

    .line 233
    invoke-virtual {v2, v4, v14, v8, v11}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 234
    .line 235
    .line 236
    :cond_4
    invoke-virtual {v15, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 237
    .line 238
    .line 239
    move-object/from16 v2, v16

    .line 240
    .line 241
    move-object/from16 v4, v17

    .line 242
    .line 243
    goto :goto_3

    .line 244
    :cond_5
    invoke-virtual {v9, v15}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 245
    .line 246
    .line 247
    const/16 v11, 0xa

    .line 248
    .line 249
    goto/16 :goto_2

    .line 250
    .line 251
    :cond_6
    invoke-static {v9, v5}, Lv20;->o(Ljava/lang/Iterable;Ljava/util/AbstractCollection;)V

    .line 252
    .line 253
    .line 254
    goto/16 :goto_0

    .line 255
    .line 256
    :cond_7
    move-object/from16 v16, v2

    .line 257
    .line 258
    const/16 p1, 0x1

    .line 259
    .line 260
    invoke-virtual {v5}, Ljava/util/ArrayList;->isEmpty()Z

    .line 261
    .line 262
    .line 263
    move-result v2

    .line 264
    const/4 v3, 0x0

    .line 265
    if-eqz v2, :cond_8

    .line 266
    .line 267
    return v3

    .line 268
    :cond_8
    invoke-virtual/range {v16 .. v16}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getHorizontalOverflow()F

    .line 269
    .line 270
    .line 271
    move-result v2

    .line 272
    float-to-double v6, v2

    .line 273
    invoke-static {v6, v7}, Ljava/lang/Math;->ceil(D)D

    .line 274
    .line 275
    .line 276
    move-result-wide v6

    .line 277
    double-to-int v2, v6

    .line 278
    const/4 v14, 0x0

    .line 279
    invoke-static {v2, v14}, Ljava/lang/Math;->max(II)I

    .line 280
    .line 281
    .line 282
    move-result v2

    .line 283
    cmpl-float v4, p4, v3

    .line 284
    .line 285
    if-lez v4, :cond_9

    .line 286
    .line 287
    shl-int/lit8 v2, v2, 0x1

    .line 288
    .line 289
    int-to-float v2, v2

    .line 290
    sub-float v2, p4, v2

    .line 291
    .line 292
    cmpg-float v4, v2, v3

    .line 293
    .line 294
    if-ltz v4, :cond_9

    .line 295
    .line 296
    move v3, v2

    .line 297
    :cond_9
    move-object/from16 v2, p0

    .line 298
    .line 299
    invoke-direct {v2, v5, v0, v1, v3}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;->computeTableDimensions(Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;F)Li12;

    .line 300
    .line 301
    .line 302
    move-result-object v0

    .line 303
    iget-object v0, v0, Li12;->X:Ljava/lang/Object;

    .line 304
    .line 305
    check-cast v0, Ljava/util/List;

    .line 306
    .line 307
    invoke-static {v0}, Lp20;->R(Ljava/lang/Iterable;)F

    .line 308
    .line 309
    .line 310
    move-result v0

    .line 311
    invoke-virtual/range {v16 .. v16}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getBorderWidth()F

    .line 312
    .line 313
    .line 314
    move-result v1

    .line 315
    add-float/2addr v1, v0

    .line 316
    return v1
.end method
