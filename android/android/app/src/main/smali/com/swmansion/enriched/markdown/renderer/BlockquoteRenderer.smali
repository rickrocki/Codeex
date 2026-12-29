.class public final Lcom/swmansion/enriched/markdown/renderer/BlockquoteRenderer;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/renderer/NodeRenderer;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/renderer/BlockquoteRenderer$BlockquoteBoundaryPaddingSpan;,
        Lcom/swmansion/enriched/markdown/renderer/BlockquoteRenderer$BlockquotePaddingSpacerSpan;
    }
.end annotation


# instance fields
.field private final config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/renderer/RendererConfig;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/BlockquoteRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 8
    .line 9
    return-void
.end method

.method private final applyLineHeightExcludingNested(Landroid/text/SpannableStringBuilder;Ljava/util/List;IIF)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/text/SpannableStringBuilder;",
            "Ljava/util/List<",
            "Li12;",
            ">;IIF)V"
        }
    .end annotation

    .line 1
    invoke-interface {p2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 6
    .line 7
    .line 8
    move-result p2

    .line 9
    const v0, 0xff0021

    .line 10
    .line 11
    .line 12
    if-eqz p2, :cond_1

    .line 13
    .line 14
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object p2

    .line 18
    check-cast p2, Li12;

    .line 19
    .line 20
    iget-object v1, p2, Li12;->W:Ljava/lang/Object;

    .line 21
    .line 22
    check-cast v1, Ljava/lang/Number;

    .line 23
    .line 24
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 25
    .line 26
    .line 27
    move-result v1

    .line 28
    iget-object p2, p2, Li12;->X:Ljava/lang/Object;

    .line 29
    .line 30
    check-cast p2, Ljava/lang/Number;

    .line 31
    .line 32
    invoke-virtual {p2}, Ljava/lang/Number;->intValue()I

    .line 33
    .line 34
    .line 35
    move-result p2

    .line 36
    if-ge p3, v1, :cond_0

    .line 37
    .line 38
    invoke-static {p1, p3, v1, p5, v0}, Lcom/swmansion/enriched/markdown/utils/text/span/BlockSpacingKt;->applyLineHeightSkippingImages(Landroid/text/SpannableStringBuilder;IIFI)V

    .line 39
    .line 40
    .line 41
    :cond_0
    move p3, p2

    .line 42
    goto :goto_0

    .line 43
    :cond_1
    if-ge p3, p4, :cond_2

    .line 44
    .line 45
    invoke-static {p1, p3, p4, p5, v0}, Lcom/swmansion/enriched/markdown/utils/text/span/BlockSpacingKt;->applyLineHeightSkippingImages(Landroid/text/SpannableStringBuilder;IIFI)V

    .line 46
    .line 47
    .line 48
    :cond_2
    return-void
.end method


# virtual methods
.method public render(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Landroid/text/SpannableStringBuilder;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/renderer/RendererFactory;)V
    .locals 17
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;",
            "Landroid/text/SpannableStringBuilder;",
            "Lkotlin/jvm/functions/Function1;",
            "Lkotlin/jvm/functions/Function1;",
            "Lcom/swmansion/enriched/markdown/renderer/RendererFactory;",
            ")V"
        }
    .end annotation

    .line 1
    move-object/from16 v1, p2

    .line 2
    .line 3
    move-object/from16 v0, p5

    .line 4
    .line 5
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    invoke-interface {v1}, Ljava/lang/CharSequence;->length()I

    .line 15
    .line 16
    .line 17
    move-result v2

    .line 18
    const-string v3, "\n"

    .line 19
    .line 20
    const/16 v4, 0xa

    .line 21
    .line 22
    if-lez v2, :cond_0

    .line 23
    .line 24
    invoke-static {v1}, Lrq2;->y(Ljava/lang/CharSequence;)C

    .line 25
    .line 26
    .line 27
    move-result v2

    .line 28
    if-eq v2, v4, :cond_0

    .line 29
    .line 30
    invoke-virtual {v1, v3}, Landroid/text/SpannableStringBuilder;->append(Ljava/lang/CharSequence;)Landroid/text/SpannableStringBuilder;

    .line 31
    .line 32
    .line 33
    :cond_0
    invoke-virtual {v1}, Landroid/text/SpannableStringBuilder;->length()I

    .line 34
    .line 35
    .line 36
    move-result v6

    .line 37
    move-object/from16 v2, p0

    .line 38
    .line 39
    iget-object v5, v2, Lcom/swmansion/enriched/markdown/renderer/BlockquoteRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 40
    .line 41
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/renderer/RendererConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 42
    .line 43
    .line 44
    move-result-object v5

    .line 45
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getBlockquoteStyle()Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 46
    .line 47
    .line 48
    move-result-object v7

    .line 49
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getBlockStyleContext()Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 50
    .line 51
    .line 52
    move-result-object v5

    .line 53
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getBlockquoteDepth()I

    .line 54
    .line 55
    .line 56
    move-result v8

    .line 57
    add-int/lit8 v9, v8, 0x1

    .line 58
    .line 59
    invoke-virtual {v5, v9}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setBlockquoteDepth(I)V

    .line 60
    .line 61
    .line 62
    invoke-virtual {v5, v7}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setBlockquoteStyle(Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;)V

    .line 63
    .line 64
    .line 65
    move-object/from16 v10, p1

    .line 66
    .line 67
    move-object/from16 v11, p3

    .line 68
    .line 69
    move-object/from16 v12, p4

    .line 70
    .line 71
    :try_start_0
    invoke-virtual {v0, v10, v1, v11, v12}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->renderChildren(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Landroid/text/SpannableStringBuilder;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 72
    .line 73
    .line 74
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->popBlockStyle()V

    .line 75
    .line 76
    .line 77
    invoke-virtual {v5, v8}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setBlockquoteDepth(I)V

    .line 78
    .line 79
    .line 80
    invoke-virtual {v1}, Landroid/text/SpannableStringBuilder;->length()I

    .line 81
    .line 82
    .line 83
    move-result v5

    .line 84
    if-eq v5, v6, :cond_6

    .line 85
    .line 86
    invoke-virtual {v1}, Landroid/text/SpannableStringBuilder;->length()I

    .line 87
    .line 88
    .line 89
    move-result v5

    .line 90
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getPadding()F

    .line 91
    .line 92
    .line 93
    move-result v10

    .line 94
    float-to-int v10, v10

    .line 95
    const/16 v11, 0x21

    .line 96
    .line 97
    if-lez v10, :cond_1

    .line 98
    .line 99
    invoke-virtual {v1, v6, v3}, Landroid/text/SpannableStringBuilder;->insert(ILjava/lang/CharSequence;)Landroid/text/SpannableStringBuilder;

    .line 100
    .line 101
    .line 102
    const/4 v3, 0x1

    .line 103
    invoke-virtual {v0, v6, v3}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->shiftDeferredSpans(II)V

    .line 104
    .line 105
    .line 106
    new-instance v3, Lcom/swmansion/enriched/markdown/renderer/BlockquoteRenderer$BlockquotePaddingSpacerSpan;

    .line 107
    .line 108
    invoke-direct {v3, v10}, Lcom/swmansion/enriched/markdown/renderer/BlockquoteRenderer$BlockquotePaddingSpacerSpan;-><init>(I)V

    .line 109
    .line 110
    .line 111
    add-int/lit8 v12, v6, 0x1

    .line 112
    .line 113
    invoke-virtual {v1, v3, v6, v12, v11}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 114
    .line 115
    .line 116
    add-int/lit8 v5, v5, 0x1

    .line 117
    .line 118
    move v3, v12

    .line 119
    goto :goto_0

    .line 120
    :cond_1
    move v3, v6

    .line 121
    :goto_0
    const-class v12, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;

    .line 122
    .line 123
    invoke-virtual {v1, v3, v5, v12}, Landroid/text/SpannableStringBuilder;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 124
    .line 125
    .line 126
    move-result-object v12

    .line 127
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 128
    .line 129
    .line 130
    new-instance v13, Ljava/util/ArrayList;

    .line 131
    .line 132
    invoke-direct {v13}, Ljava/util/ArrayList;-><init>()V

    .line 133
    .line 134
    .line 135
    array-length v14, v12

    .line 136
    const/4 v15, 0x0

    .line 137
    :goto_1
    if-ge v15, v14, :cond_3

    .line 138
    .line 139
    aget-object v11, v12, v15

    .line 140
    .line 141
    move-object/from16 v16, v11

    .line 142
    .line 143
    check-cast v16, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;

    .line 144
    .line 145
    invoke-virtual/range {v16 .. v16}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->getDepth()I

    .line 146
    .line 147
    .line 148
    move-result v4

    .line 149
    if-ne v4, v9, :cond_2

    .line 150
    .line 151
    invoke-virtual {v13, v11}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 152
    .line 153
    .line 154
    :cond_2
    add-int/lit8 v15, v15, 0x1

    .line 155
    .line 156
    goto :goto_1

    .line 157
    :cond_3
    new-instance v4, Ljava/util/ArrayList;

    .line 158
    .line 159
    const/16 v9, 0xa

    .line 160
    .line 161
    invoke-static {v13, v9}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 162
    .line 163
    .line 164
    move-result v9

    .line 165
    invoke-direct {v4, v9}, Ljava/util/ArrayList;-><init>(I)V

    .line 166
    .line 167
    .line 168
    invoke-virtual {v13}, Ljava/util/ArrayList;->size()I

    .line 169
    .line 170
    .line 171
    move-result v9

    .line 172
    const/4 v15, 0x0

    .line 173
    :goto_2
    if-ge v15, v9, :cond_4

    .line 174
    .line 175
    invoke-virtual {v13, v15}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 176
    .line 177
    .line 178
    move-result-object v11

    .line 179
    add-int/lit8 v15, v15, 0x1

    .line 180
    .line 181
    check-cast v11, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;

    .line 182
    .line 183
    invoke-virtual {v1, v11}, Landroid/text/SpannableStringBuilder;->getSpanStart(Ljava/lang/Object;)I

    .line 184
    .line 185
    .line 186
    move-result v12

    .line 187
    invoke-static {v12}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 188
    .line 189
    .line 190
    move-result-object v12

    .line 191
    invoke-virtual {v1, v11}, Landroid/text/SpannableStringBuilder;->getSpanEnd(Ljava/lang/Object;)I

    .line 192
    .line 193
    .line 194
    move-result v11

    .line 195
    invoke-static {v11}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 196
    .line 197
    .line 198
    move-result-object v11

    .line 199
    new-instance v14, Li12;

    .line 200
    .line 201
    invoke-direct {v14, v12, v11}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 202
    .line 203
    .line 204
    invoke-virtual {v4, v14}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 205
    .line 206
    .line 207
    goto :goto_2

    .line 208
    :cond_4
    new-instance v9, Lcom/swmansion/enriched/markdown/renderer/BlockquoteRenderer$render$$inlined$sortedBy$1;

    .line 209
    .line 210
    invoke-direct {v9}, Lcom/swmansion/enriched/markdown/renderer/BlockquoteRenderer$render$$inlined$sortedBy$1;-><init>()V

    .line 211
    .line 212
    .line 213
    invoke-static {v4, v9}, Lp20;->Q(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/util/List;

    .line 214
    .line 215
    .line 216
    move-result-object v4

    .line 217
    new-instance v9, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;

    .line 218
    .line 219
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getContext()Landroid/content/Context;

    .line 220
    .line 221
    .line 222
    move-result-object v11

    .line 223
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getStyleCache()Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 224
    .line 225
    .line 226
    move-result-object v0

    .line 227
    invoke-direct {v9, v7, v8, v11, v0}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;-><init>(Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;ILandroid/content/Context;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;)V

    .line 228
    .line 229
    .line 230
    const v0, 0xff0021

    .line 231
    .line 232
    .line 233
    invoke-virtual {v1, v9, v6, v5, v0}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 234
    .line 235
    .line 236
    move-object v2, v4

    .line 237
    move v4, v5

    .line 238
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getLineHeight()F

    .line 239
    .line 240
    .line 241
    move-result v5

    .line 242
    move-object/from16 v0, p0

    .line 243
    .line 244
    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/renderer/BlockquoteRenderer;->applyLineHeightExcludingNested(Landroid/text/SpannableStringBuilder;Ljava/util/List;IIF)V

    .line 245
    .line 246
    .line 247
    if-lez v10, :cond_5

    .line 248
    .line 249
    new-instance v0, Lcom/swmansion/enriched/markdown/renderer/BlockquoteRenderer$BlockquoteBoundaryPaddingSpan;

    .line 250
    .line 251
    invoke-direct {v0, v10}, Lcom/swmansion/enriched/markdown/renderer/BlockquoteRenderer$BlockquoteBoundaryPaddingSpan;-><init>(I)V

    .line 252
    .line 253
    .line 254
    const/16 v2, 0x21

    .line 255
    .line 256
    invoke-virtual {v1, v0, v3, v4, v2}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 257
    .line 258
    .line 259
    :cond_5
    if-nez v8, :cond_6

    .line 260
    .line 261
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getMarginTop()F

    .line 262
    .line 263
    .line 264
    move-result v0

    .line 265
    invoke-static {v1, v6, v0}, Lcom/swmansion/enriched/markdown/utils/text/span/BlockSpacingKt;->applyMarginTop(Landroid/text/SpannableStringBuilder;IF)V

    .line 266
    .line 267
    .line 268
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getMarginBottom()F

    .line 269
    .line 270
    .line 271
    move-result v0

    .line 272
    invoke-static {v1, v0}, Lcom/swmansion/enriched/markdown/utils/text/span/BlockSpacingKt;->applyMarginBottom(Landroid/text/SpannableStringBuilder;F)V

    .line 273
    .line 274
    .line 275
    :cond_6
    return-void

    .line 276
    :catchall_0
    move-exception v0

    .line 277
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->popBlockStyle()V

    .line 278
    .line 279
    .line 280
    invoke-virtual {v5, v8}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setBlockquoteDepth(I)V

    .line 281
    .line 282
    .line 283
    throw v0
.end method
