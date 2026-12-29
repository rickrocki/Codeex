.class public final Lcom/swmansion/enriched/markdown/segments/SegmentHeightMeasurer;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentHeightMeasurer;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/segments/SegmentHeightMeasurer;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/segments/SegmentHeightMeasurer;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/segments/SegmentHeightMeasurer;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentHeightMeasurer;

    .line 7
    .line 8
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final measure(Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;FFIZLkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/CodeBlockWrapCursor;Lcom/swmansion/enriched/markdown/segments/BlockSlotMeasurer;FFZ)Lcom/swmansion/enriched/markdown/segments/StackMeasurement;
    .locals 19
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "+",
            "Lcom/swmansion/enriched/markdown/segments/RenderedSegment;",
            ">;",
            "Lcom/swmansion/enriched/markdown/styles/StyleConfig;",
            "Landroid/content/Context;",
            "FFIZ",
            "Lkotlin/jvm/functions/Function1;",
            "Lcom/swmansion/enriched/markdown/CodeBlockWrapCursor;",
            "Lcom/swmansion/enriched/markdown/segments/BlockSlotMeasurer;",
            "FFZ)",
            "Lcom/swmansion/enriched/markdown/segments/StackMeasurement;"
        }
    .end annotation

    .line 1
    move-object/from16 v2, p2

    .line 2
    .line 3
    move-object/from16 v3, p3

    .line 4
    .line 5
    move/from16 v4, p4

    .line 6
    .line 7
    float-to-double v0, v4

    .line 8
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 9
    .line 10
    .line 11
    move-result-wide v0

    .line 12
    double-to-float v0, v0

    .line 13
    float-to-int v0, v0

    .line 14
    const/4 v9, 0x1

    .line 15
    if-ge v0, v9, :cond_0

    .line 16
    .line 17
    move v10, v9

    .line 18
    goto :goto_0

    .line 19
    :cond_0
    move v10, v0

    .line 20
    :goto_0
    invoke-static/range {p1 .. p1}, Lq20;->e(Ljava/util/List;)I

    .line 21
    .line 22
    .line 23
    move-result v11

    .line 24
    invoke-interface/range {p1 .. p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 25
    .line 26
    .line 27
    move-result-object v12

    .line 28
    const/4 v14, 0x0

    .line 29
    move v5, v14

    .line 30
    const/4 v0, 0x0

    .line 31
    const/4 v1, 0x0

    .line 32
    :goto_1
    invoke-interface {v12}, Ljava/util/Iterator;->hasNext()Z

    .line 33
    .line 34
    .line 35
    move-result v6

    .line 36
    if-eqz v6, :cond_13

    .line 37
    .line 38
    add-int/lit8 v15, v5, 0x1

    .line 39
    .line 40
    invoke-interface {v12}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object v6

    .line 44
    check-cast v6, Lcom/swmansion/enriched/markdown/segments/RenderedSegment;

    .line 45
    .line 46
    if-ne v5, v11, :cond_1

    .line 47
    .line 48
    move/from16 v16, p7

    .line 49
    .line 50
    goto :goto_2

    .line 51
    :cond_1
    move/from16 v16, v9

    .line 52
    .line 53
    :goto_2
    instance-of v7, v6, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;

    .line 54
    .line 55
    if-eqz v7, :cond_6

    .line 56
    .line 57
    check-cast v6, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;

    .line 58
    .line 59
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;->getStyledText()Landroid/text/Spannable;

    .line 60
    .line 61
    .line 62
    move-result-object v5

    .line 63
    invoke-static {v5, v3}, Lcom/swmansion/enriched/markdown/utils/text/extensions/SpannableExtensionsKt;->replaceMathSpansWithPlaceholders(Landroid/text/Spannable;Landroid/content/Context;)V

    .line 64
    .line 65
    .line 66
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;->getStyledText()Landroid/text/Spannable;

    .line 67
    .line 68
    .line 69
    move-result-object v5

    .line 70
    move-object/from16 v7, p0

    .line 71
    .line 72
    move/from16 v9, p5

    .line 73
    .line 74
    move/from16 v13, p6

    .line 75
    .line 76
    invoke-virtual {v7, v5, v9, v10, v13}, Lcom/swmansion/enriched/markdown/segments/SegmentHeightMeasurer;->createStaticLayout(Ljava/lang/CharSequence;FII)Landroid/text/StaticLayout;

    .line 77
    .line 78
    .line 79
    move-result-object v5

    .line 80
    const/16 v17, 0x0

    .line 81
    .line 82
    invoke-virtual {v5}, Landroid/text/Layout;->getHeight()I

    .line 83
    .line 84
    .line 85
    move-result v8

    .line 86
    int-to-float v8, v8

    .line 87
    add-float/2addr v0, v8

    .line 88
    invoke-virtual {v5}, Landroid/text/StaticLayout;->getLineCount()I

    .line 89
    .line 90
    .line 91
    move-result v8

    .line 92
    invoke-static {v14, v8}, Lhw3;->i(II)Lof1;

    .line 93
    .line 94
    .line 95
    move-result-object v8

    .line 96
    invoke-virtual {v8}, Lmf1;->iterator()Ljava/util/Iterator;

    .line 97
    .line 98
    .line 99
    move-result-object v8

    .line 100
    check-cast v8, Lnf1;

    .line 101
    .line 102
    iget-boolean v14, v8, Lnf1;->Y:Z

    .line 103
    .line 104
    if-nez v14, :cond_2

    .line 105
    .line 106
    move/from16 v18, v0

    .line 107
    .line 108
    move-object/from16 v8, v17

    .line 109
    .line 110
    goto :goto_4

    .line 111
    :cond_2
    invoke-virtual {v8}, Lnf1;->nextInt()I

    .line 112
    .line 113
    .line 114
    move-result v14

    .line 115
    invoke-virtual {v5, v14}, Landroid/text/Layout;->getLineWidth(I)F

    .line 116
    .line 117
    .line 118
    move-result v14

    .line 119
    move/from16 v18, v0

    .line 120
    .line 121
    :goto_3
    iget-boolean v0, v8, Lnf1;->Y:Z

    .line 122
    .line 123
    if-eqz v0, :cond_3

    .line 124
    .line 125
    invoke-virtual {v8}, Lnf1;->nextInt()I

    .line 126
    .line 127
    .line 128
    move-result v0

    .line 129
    invoke-virtual {v5, v0}, Landroid/text/Layout;->getLineWidth(I)F

    .line 130
    .line 131
    .line 132
    move-result v0

    .line 133
    invoke-static {v14, v0}, Ljava/lang/Math;->max(FF)F

    .line 134
    .line 135
    .line 136
    move-result v14

    .line 137
    goto :goto_3

    .line 138
    :cond_3
    invoke-static {v14}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 139
    .line 140
    .line 141
    move-result-object v8

    .line 142
    :goto_4
    if-eqz v8, :cond_4

    .line 143
    .line 144
    invoke-virtual {v8}, Ljava/lang/Float;->floatValue()F

    .line 145
    .line 146
    .line 147
    move-result v0

    .line 148
    :goto_5
    move-object v8, v6

    .line 149
    goto :goto_6

    .line 150
    :cond_4
    const/4 v0, 0x0

    .line 151
    goto :goto_5

    .line 152
    :goto_6
    float-to-double v5, v0

    .line 153
    invoke-static {v5, v6}, Ljava/lang/Math;->ceil(D)D

    .line 154
    .line 155
    .line 156
    move-result-wide v5

    .line 157
    double-to-float v0, v5

    .line 158
    invoke-static {v1, v0}, Ljava/lang/Math;->max(FF)F

    .line 159
    .line 160
    .line 161
    move-result v1

    .line 162
    if-eqz v16, :cond_5

    .line 163
    .line 164
    invoke-virtual {v8}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;->getLastElementMarginBottom()F

    .line 165
    .line 166
    .line 167
    move-result v0

    .line 168
    add-float v0, v0, v18

    .line 169
    .line 170
    :goto_7
    move v5, v15

    .line 171
    :goto_8
    const/4 v9, 0x1

    .line 172
    const/4 v14, 0x0

    .line 173
    goto/16 :goto_1

    .line 174
    .line 175
    :cond_5
    move v5, v15

    .line 176
    move/from16 v0, v18

    .line 177
    .line 178
    goto :goto_8

    .line 179
    :cond_6
    const/16 v17, 0x0

    .line 180
    .line 181
    instance-of v1, v6, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Table;

    .line 182
    .line 183
    if-eqz v1, :cond_8

    .line 184
    .line 185
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTableStyle()Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 186
    .line 187
    .line 188
    move-result-object v1

    .line 189
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getMarginTop()F

    .line 190
    .line 191
    .line 192
    move-result v1

    .line 193
    float-to-int v1, v1

    .line 194
    int-to-float v1, v1

    .line 195
    add-float/2addr v0, v1

    .line 196
    sget-object v1, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->Companion:Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;

    .line 197
    .line 198
    check-cast v6, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Table;

    .line 199
    .line 200
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Table;->getNode()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 201
    .line 202
    .line 203
    move-result-object v5

    .line 204
    invoke-virtual {v1, v5, v2, v3, v4}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;->measureTableNodeHeight(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;F)F

    .line 205
    .line 206
    .line 207
    move-result v1

    .line 208
    add-float/2addr v0, v1

    .line 209
    if-eqz v16, :cond_7

    .line 210
    .line 211
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTableStyle()Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 212
    .line 213
    .line 214
    move-result-object v1

    .line 215
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getMarginBottom()F

    .line 216
    .line 217
    .line 218
    move-result v1

    .line 219
    :goto_9
    float-to-int v1, v1

    .line 220
    int-to-float v1, v1

    .line 221
    add-float/2addr v0, v1

    .line 222
    :cond_7
    :goto_a
    move v1, v4

    .line 223
    goto :goto_7

    .line 224
    :cond_8
    instance-of v1, v6, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Math;

    .line 225
    .line 226
    if-eqz v1, :cond_9

    .line 227
    .line 228
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getMathStyle()Lcom/swmansion/enriched/markdown/styles/MathStyle;

    .line 229
    .line 230
    .line 231
    move-result-object v1

    .line 232
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/MathStyle;->getMarginTop()F

    .line 233
    .line 234
    .line 235
    move-result v1

    .line 236
    float-to-int v1, v1

    .line 237
    int-to-float v1, v1

    .line 238
    add-float/2addr v0, v1

    .line 239
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 240
    .line 241
    .line 242
    move-result-object v1

    .line 243
    move-object/from16 v14, p8

    .line 244
    .line 245
    invoke-interface {v14, v1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 246
    .line 247
    .line 248
    move-result-object v1

    .line 249
    check-cast v1, Ljava/lang/Number;

    .line 250
    .line 251
    invoke-virtual {v1}, Ljava/lang/Number;->floatValue()F

    .line 252
    .line 253
    .line 254
    move-result v1

    .line 255
    add-float/2addr v0, v1

    .line 256
    if-eqz v16, :cond_7

    .line 257
    .line 258
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getMathStyle()Lcom/swmansion/enriched/markdown/styles/MathStyle;

    .line 259
    .line 260
    .line 261
    move-result-object v1

    .line 262
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/MathStyle;->getMarginBottom()F

    .line 263
    .line 264
    .line 265
    move-result v1

    .line 266
    goto :goto_9

    .line 267
    :cond_9
    instance-of v1, v6, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

    .line 268
    .line 269
    if-eqz v1, :cond_c

    .line 270
    .line 271
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getCodeBlockStyle()Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 272
    .line 273
    .line 274
    move-result-object v1

    .line 275
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getMarginTop()F

    .line 276
    .line 277
    .line 278
    move-result v1

    .line 279
    float-to-int v1, v1

    .line 280
    int-to-float v1, v1

    .line 281
    add-float v8, v0, v1

    .line 282
    .line 283
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->Companion:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;

    .line 284
    .line 285
    check-cast v6, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;

    .line 286
    .line 287
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;->getNode()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 288
    .line 289
    .line 290
    move-result-object v1

    .line 291
    if-eqz p9, :cond_a

    .line 292
    .line 293
    invoke-virtual/range {p9 .. p9}, Lcom/swmansion/enriched/markdown/CodeBlockWrapCursor;->nextIsWrapped()Z

    .line 294
    .line 295
    .line 296
    move-result v5

    .line 297
    goto :goto_b

    .line 298
    :cond_a
    const/4 v5, 0x0

    .line 299
    :goto_b
    invoke-virtual/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;->measureCodeBlockNodeHeight(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;FZ)F

    .line 300
    .line 301
    .line 302
    move-result v0

    .line 303
    add-float/2addr v0, v8

    .line 304
    if-eqz v16, :cond_b

    .line 305
    .line 306
    invoke-virtual/range {p2 .. p2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getCodeBlockStyle()Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 307
    .line 308
    .line 309
    move-result-object v1

    .line 310
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getMarginBottom()F

    .line 311
    .line 312
    .line 313
    move-result v1

    .line 314
    float-to-int v1, v1

    .line 315
    int-to-float v1, v1

    .line 316
    add-float/2addr v0, v1

    .line 317
    :cond_b
    move-object/from16 v2, p2

    .line 318
    .line 319
    move-object/from16 v3, p3

    .line 320
    .line 321
    move/from16 v1, p4

    .line 322
    .line 323
    move v4, v1

    .line 324
    goto/16 :goto_7

    .line 325
    .line 326
    :cond_c
    instance-of v1, v6, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;

    .line 327
    .line 328
    if-eqz v1, :cond_f

    .line 329
    .line 330
    if-nez p13, :cond_d

    .line 331
    .line 332
    invoke-virtual/range {p2 .. p2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getBlockquoteStyle()Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 333
    .line 334
    .line 335
    move-result-object v1

    .line 336
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getMarginTop()F

    .line 337
    .line 338
    .line 339
    move-result v1

    .line 340
    float-to-int v1, v1

    .line 341
    int-to-float v1, v1

    .line 342
    add-float/2addr v0, v1

    .line 343
    :cond_d
    move/from16 v17, v0

    .line 344
    .line 345
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->Companion:Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$Companion;

    .line 346
    .line 347
    check-cast v6, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;

    .line 348
    .line 349
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->getNode()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 350
    .line 351
    .line 352
    move-result-object v1

    .line 353
    add-float v8, p12, v17

    .line 354
    .line 355
    move-object/from16 v2, p2

    .line 356
    .line 357
    move-object/from16 v3, p3

    .line 358
    .line 359
    move/from16 v4, p4

    .line 360
    .line 361
    move-object/from16 v5, p9

    .line 362
    .line 363
    move-object/from16 v6, p10

    .line 364
    .line 365
    move/from16 v7, p11

    .line 366
    .line 367
    invoke-virtual/range {v0 .. v8}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView$Companion;->measureBlockquoteNodeHeight(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;FLcom/swmansion/enriched/markdown/CodeBlockWrapCursor;Lcom/swmansion/enriched/markdown/segments/BlockSlotMeasurer;FF)F

    .line 368
    .line 369
    .line 370
    move-result v0

    .line 371
    add-float v0, v17, v0

    .line 372
    .line 373
    if-nez p13, :cond_e

    .line 374
    .line 375
    if-eqz v16, :cond_e

    .line 376
    .line 377
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getBlockquoteStyle()Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 378
    .line 379
    .line 380
    move-result-object v3

    .line 381
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getMarginBottom()F

    .line 382
    .line 383
    .line 384
    move-result v3

    .line 385
    :goto_c
    float-to-int v3, v3

    .line 386
    :goto_d
    int-to-float v3, v3

    .line 387
    add-float/2addr v0, v3

    .line 388
    :cond_e
    move-object/from16 v3, p3

    .line 389
    .line 390
    goto/16 :goto_a

    .line 391
    .line 392
    :cond_f
    move-object/from16 v2, p2

    .line 393
    .line 394
    move/from16 v4, p4

    .line 395
    .line 396
    move-object/from16 v1, p10

    .line 397
    .line 398
    instance-of v3, v6, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;

    .line 399
    .line 400
    if-eqz v3, :cond_11

    .line 401
    .line 402
    check-cast v6, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;

    .line 403
    .line 404
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->getKind()Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 405
    .line 406
    .line 407
    move-result-object v3

    .line 408
    invoke-virtual {v3, v2}, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;->marginTop(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)I

    .line 409
    .line 410
    .line 411
    move-result v3

    .line 412
    int-to-float v3, v3

    .line 413
    add-float/2addr v0, v3

    .line 414
    if-eqz v1, :cond_10

    .line 415
    .line 416
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->getSlotId()Ljava/lang/String;

    .line 417
    .line 418
    .line 419
    move-result-object v3

    .line 420
    add-float v5, p12, v0

    .line 421
    .line 422
    move/from16 v7, p11

    .line 423
    .line 424
    invoke-interface {v1, v3, v7, v5, v4}, Lcom/swmansion/enriched/markdown/segments/BlockSlotMeasurer;->measure(Ljava/lang/String;FFF)F

    .line 425
    .line 426
    .line 427
    move-result v3

    .line 428
    float-to-int v3, v3

    .line 429
    goto :goto_e

    .line 430
    :cond_10
    const/4 v3, 0x0

    .line 431
    :goto_e
    int-to-float v3, v3

    .line 432
    add-float/2addr v0, v3

    .line 433
    if-eqz v16, :cond_e

    .line 434
    .line 435
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->getKind()Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 436
    .line 437
    .line 438
    move-result-object v3

    .line 439
    invoke-virtual {v3, v2}, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;->marginBottom(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)I

    .line 440
    .line 441
    .line 442
    move-result v3

    .line 443
    goto :goto_d

    .line 444
    :cond_11
    instance-of v3, v6, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Video;

    .line 445
    .line 446
    if-eqz v3, :cond_12

    .line 447
    .line 448
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getVideoStyle()Lcom/swmansion/enriched/markdown/styles/VideoStyle;

    .line 449
    .line 450
    .line 451
    move-result-object v3

    .line 452
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->getMarginTop()F

    .line 453
    .line 454
    .line 455
    move-result v3

    .line 456
    float-to-int v3, v3

    .line 457
    int-to-float v3, v3

    .line 458
    add-float/2addr v0, v3

    .line 459
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getVideoStyle()Lcom/swmansion/enriched/markdown/styles/VideoStyle;

    .line 460
    .line 461
    .line 462
    move-result-object v3

    .line 463
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->getResolvedAspectRatio()F

    .line 464
    .line 465
    .line 466
    move-result v3

    .line 467
    div-float v3, v4, v3

    .line 468
    .line 469
    add-float/2addr v0, v3

    .line 470
    if-eqz v16, :cond_e

    .line 471
    .line 472
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getVideoStyle()Lcom/swmansion/enriched/markdown/styles/VideoStyle;

    .line 473
    .line 474
    .line 475
    move-result-object v3

    .line 476
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/styles/VideoStyle;->getMarginBottom()F

    .line 477
    .line 478
    .line 479
    move-result v3

    .line 480
    goto :goto_c

    .line 481
    :cond_12
    invoke-static {v6}, Loy3;->c(Ljava/lang/Object;)V

    .line 482
    .line 483
    .line 484
    throw v17

    .line 485
    :cond_13
    new-instance v2, Lcom/swmansion/enriched/markdown/segments/StackMeasurement;

    .line 486
    .line 487
    invoke-direct {v2, v0, v1}, Lcom/swmansion/enriched/markdown/segments/StackMeasurement;-><init>(FF)V

    .line 488
    .line 489
    .line 490
    return-object v2
.end method

.method public static synthetic measureRootStack$default(Lcom/swmansion/enriched/markdown/segments/SegmentHeightMeasurer;Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;FFIZLkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/CodeBlockWrapCursor;Lcom/swmansion/enriched/markdown/segments/BlockSlotMeasurer;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/segments/StackMeasurement;
    .locals 1

    .line 1
    and-int/lit16 p12, p11, 0x100

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-eqz p12, :cond_0

    .line 5
    .line 6
    move-object p9, v0

    .line 7
    :cond_0
    and-int/lit16 p11, p11, 0x200

    .line 8
    .line 9
    if-eqz p11, :cond_1

    .line 10
    .line 11
    move-object p10, v0

    .line 12
    :cond_1
    invoke-virtual/range {p0 .. p10}, Lcom/swmansion/enriched/markdown/segments/SegmentHeightMeasurer;->measureRootStack(Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;FFIZLkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/CodeBlockWrapCursor;Lcom/swmansion/enriched/markdown/segments/BlockSlotMeasurer;)Lcom/swmansion/enriched/markdown/segments/StackMeasurement;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method

.method public static synthetic measureSegmentsHeight$default(Lcom/swmansion/enriched/markdown/segments/SegmentHeightMeasurer;Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;FFIZLkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/CodeBlockWrapCursor;Lcom/swmansion/enriched/markdown/segments/BlockSlotMeasurer;FFILjava/lang/Object;)F
    .locals 1

    .line 1
    and-int/lit16 p14, p13, 0x100

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-eqz p14, :cond_0

    .line 5
    .line 6
    move-object p9, v0

    .line 7
    :cond_0
    and-int/lit16 p14, p13, 0x200

    .line 8
    .line 9
    if-eqz p14, :cond_1

    .line 10
    .line 11
    move-object p10, v0

    .line 12
    :cond_1
    and-int/lit16 p14, p13, 0x400

    .line 13
    .line 14
    const/4 v0, 0x0

    .line 15
    if-eqz p14, :cond_2

    .line 16
    .line 17
    move p11, v0

    .line 18
    :cond_2
    and-int/lit16 p13, p13, 0x800

    .line 19
    .line 20
    if-eqz p13, :cond_3

    .line 21
    .line 22
    move p12, v0

    .line 23
    :cond_3
    invoke-virtual/range {p0 .. p12}, Lcom/swmansion/enriched/markdown/segments/SegmentHeightMeasurer;->measureSegmentsHeight(Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;FFIZLkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/CodeBlockWrapCursor;Lcom/swmansion/enriched/markdown/segments/BlockSlotMeasurer;FF)F

    .line 24
    .line 25
    .line 26
    move-result p0

    .line 27
    return p0
.end method


# virtual methods
.method public final createStaticLayout(Ljava/lang/CharSequence;FII)Landroid/text/StaticLayout;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Landroid/text/TextPaint;

    .line 5
    .line 6
    const/4 v0, 0x1

    .line 7
    invoke-direct {p0, v0}, Landroid/text/TextPaint;-><init>(I)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {p0, p2}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 11
    .line 12
    .line 13
    const/4 p2, 0x4

    .line 14
    const/4 v0, 0x0

    .line 15
    const/4 v1, 0x0

    .line 16
    invoke-static {p1, p3, v1, p2, v0}, Lcom/swmansion/enriched/markdown/utils/text/span/WidthAwareSpansKt;->prepareWidthAwareSpans$default(Ljava/lang/CharSequence;IZILjava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 20
    .line 21
    .line 22
    move-result p2

    .line 23
    invoke-static {p1, v1, p2, p0, p3}, Landroid/text/StaticLayout$Builder;->obtain(Ljava/lang/CharSequence;IILandroid/text/TextPaint;I)Landroid/text/StaticLayout$Builder;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    invoke-virtual {p0, v1}, Landroid/text/StaticLayout$Builder;->setIncludePad(Z)Landroid/text/StaticLayout$Builder;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    const/4 p1, 0x0

    .line 32
    const/high16 p2, 0x3f800000    # 1.0f

    .line 33
    .line 34
    invoke-virtual {p0, p1, p2}, Landroid/text/StaticLayout$Builder;->setLineSpacing(FF)Landroid/text/StaticLayout$Builder;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    invoke-virtual {p0, p4}, Landroid/text/StaticLayout$Builder;->setBreakStrategy(I)Landroid/text/StaticLayout$Builder;

    .line 39
    .line 40
    .line 41
    sget p1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 42
    .line 43
    const/16 p2, 0x1c

    .line 44
    .line 45
    if-lt p1, p2, :cond_0

    .line 46
    .line 47
    invoke-static {p0}, Ljk;->s(Landroid/text/StaticLayout$Builder;)V

    .line 48
    .line 49
    .line 50
    :cond_0
    sget-object p1, Lcom/swmansion/enriched/markdown/utils/common/BoundsForWidthUtils;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/BoundsForWidthUtils;

    .line 51
    .line 52
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/utils/common/BoundsForWidthUtils;->applyTo(Landroid/text/StaticLayout$Builder;)V

    .line 53
    .line 54
    .line 55
    invoke-virtual {p0}, Landroid/text/StaticLayout$Builder;->build()Landroid/text/StaticLayout;

    .line 56
    .line 57
    .line 58
    move-result-object p0

    .line 59
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 60
    .line 61
    .line 62
    return-object p0
.end method

.method public final measureRootStack(Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;FFIZLkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/CodeBlockWrapCursor;Lcom/swmansion/enriched/markdown/segments/BlockSlotMeasurer;)Lcom/swmansion/enriched/markdown/segments/StackMeasurement;
    .locals 14
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "+",
            "Lcom/swmansion/enriched/markdown/segments/RenderedSegment;",
            ">;",
            "Lcom/swmansion/enriched/markdown/styles/StyleConfig;",
            "Landroid/content/Context;",
            "FFIZ",
            "Lkotlin/jvm/functions/Function1;",
            "Lcom/swmansion/enriched/markdown/CodeBlockWrapCursor;",
            "Lcom/swmansion/enriched/markdown/segments/BlockSlotMeasurer;",
            ")",
            "Lcom/swmansion/enriched/markdown/segments/StackMeasurement;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual/range {p3 .. p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual/range {p8 .. p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    const/4 v12, 0x0

    .line 14
    const/4 v13, 0x0

    .line 15
    const/4 v11, 0x0

    .line 16
    move-object v0, p0

    .line 17
    move-object v1, p1

    .line 18
    move-object/from16 v2, p2

    .line 19
    .line 20
    move-object/from16 v3, p3

    .line 21
    .line 22
    move/from16 v4, p4

    .line 23
    .line 24
    move/from16 v5, p5

    .line 25
    .line 26
    move/from16 v6, p6

    .line 27
    .line 28
    move/from16 v7, p7

    .line 29
    .line 30
    move-object/from16 v8, p8

    .line 31
    .line 32
    move-object/from16 v9, p9

    .line 33
    .line 34
    move-object/from16 v10, p10

    .line 35
    .line 36
    invoke-direct/range {v0 .. v13}, Lcom/swmansion/enriched/markdown/segments/SegmentHeightMeasurer;->measure(Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;FFIZLkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/CodeBlockWrapCursor;Lcom/swmansion/enriched/markdown/segments/BlockSlotMeasurer;FFZ)Lcom/swmansion/enriched/markdown/segments/StackMeasurement;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    return-object p0
.end method

.method public final measureSegmentsHeight(Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;FFIZLkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/CodeBlockWrapCursor;Lcom/swmansion/enriched/markdown/segments/BlockSlotMeasurer;FF)F
    .locals 14
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "+",
            "Lcom/swmansion/enriched/markdown/segments/RenderedSegment;",
            ">;",
            "Lcom/swmansion/enriched/markdown/styles/StyleConfig;",
            "Landroid/content/Context;",
            "FFIZ",
            "Lkotlin/jvm/functions/Function1;",
            "Lcom/swmansion/enriched/markdown/CodeBlockWrapCursor;",
            "Lcom/swmansion/enriched/markdown/segments/BlockSlotMeasurer;",
            "FF)F"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual/range {p3 .. p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual/range {p8 .. p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    const/4 v13, 0x1

    .line 14
    move-object v0, p0

    .line 15
    move-object v1, p1

    .line 16
    move-object/from16 v2, p2

    .line 17
    .line 18
    move-object/from16 v3, p3

    .line 19
    .line 20
    move/from16 v4, p4

    .line 21
    .line 22
    move/from16 v5, p5

    .line 23
    .line 24
    move/from16 v6, p6

    .line 25
    .line 26
    move/from16 v7, p7

    .line 27
    .line 28
    move-object/from16 v8, p8

    .line 29
    .line 30
    move-object/from16 v9, p9

    .line 31
    .line 32
    move-object/from16 v10, p10

    .line 33
    .line 34
    move/from16 v11, p11

    .line 35
    .line 36
    move/from16 v12, p12

    .line 37
    .line 38
    invoke-direct/range {v0 .. v13}, Lcom/swmansion/enriched/markdown/segments/SegmentHeightMeasurer;->measure(Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;FFIZLkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/CodeBlockWrapCursor;Lcom/swmansion/enriched/markdown/segments/BlockSlotMeasurer;FFZ)Lcom/swmansion/enriched/markdown/segments/StackMeasurement;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/StackMeasurement;->getHeightPx()F

    .line 43
    .line 44
    .line 45
    move-result p0

    .line 46
    return p0
.end method
