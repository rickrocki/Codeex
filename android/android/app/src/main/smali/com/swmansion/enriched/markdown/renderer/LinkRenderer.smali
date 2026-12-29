.class public final Lcom/swmansion/enriched/markdown/renderer/LinkRenderer;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/renderer/NodeRenderer;


# instance fields
.field private final config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

.field private final fontProbe:Landroid/text/TextPaint;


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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/LinkRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 8
    .line 9
    new-instance p1, Landroid/text/TextPaint;

    .line 10
    .line 11
    invoke-direct {p1}, Landroid/text/TextPaint;-><init>()V

    .line 12
    .line 13
    .line 14
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/LinkRenderer;->fontProbe:Landroid/text/TextPaint;

    .line 15
    .line 16
    return-void
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;Landroid/text/Spanned;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/renderer/LinkRenderer;->render$lambda$1$3(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;Landroid/text/Spanned;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final canPresentAsPill(Landroid/text/SpannableStringBuilder;II)Z
    .locals 2

    .line 1
    const-class p0, Landroid/text/style/ReplacementSpan;

    .line 2
    .line 3
    invoke-virtual {p1, p2, p3, p0}, Landroid/text/SpannableStringBuilder;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    array-length p0, p0

    .line 11
    const/4 v0, 0x0

    .line 12
    if-nez p0, :cond_2

    .line 13
    .line 14
    const-class p0, Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;

    .line 15
    .line 16
    invoke-virtual {p1, p2, p3, p0}, Landroid/text/SpannableStringBuilder;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    array-length p0, p0

    .line 24
    if-nez p0, :cond_2

    .line 25
    .line 26
    :goto_0
    if-ge p2, p3, :cond_1

    .line 27
    .line 28
    invoke-virtual {p1, p2}, Landroid/text/SpannableStringBuilder;->charAt(I)C

    .line 29
    .line 30
    .line 31
    move-result p0

    .line 32
    const/16 v1, 0xa

    .line 33
    .line 34
    if-eq p0, v1, :cond_0

    .line 35
    .line 36
    const/16 v1, 0xd

    .line 37
    .line 38
    if-eq p0, v1, :cond_0

    .line 39
    .line 40
    const/16 v1, 0x2028

    .line 41
    .line 42
    if-eq p0, v1, :cond_0

    .line 43
    .line 44
    const/16 v1, 0x2029

    .line 45
    .line 46
    if-eq p0, v1, :cond_0

    .line 47
    .line 48
    add-int/lit8 p2, p2, 0x1

    .line 49
    .line 50
    goto :goto_0

    .line 51
    :cond_0
    return v0

    .line 52
    :cond_1
    const/4 p0, 0x1

    .line 53
    return p0

    .line 54
    :cond_2
    return v0
.end method

.method private static final render$lambda$1$3(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;Landroid/text/Spanned;)Ln13;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p1, p0}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    invoke-interface {p1, p0}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    invoke-virtual {p0, p1, v0, v1}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->resolveLeadingMargin(Landroid/text/Spanned;II)V

    .line 13
    .line 14
    .line 15
    sget-object p0, Ln13;->a:Ln13;

    .line 16
    .line 17
    return-object p0
.end method


# virtual methods
.method public render(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Landroid/text/SpannableStringBuilder;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/renderer/RendererFactory;)V
    .locals 26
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
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move-object/from16 v2, p2

    .line 6
    .line 7
    move-object/from16 v3, p5

    .line 8
    .line 9
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    const-string v4, "url"

    .line 19
    .line 20
    invoke-virtual {v1, v4}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getAttribute(Ljava/lang/String;)Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object v6

    .line 24
    if-eqz v6, :cond_8

    .line 25
    .line 26
    const-string v4, "recognizedLink"

    .line 27
    .line 28
    invoke-virtual {v1, v4}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getAttribute(Ljava/lang/String;)Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object v4

    .line 32
    const-string v5, "true"

    .line 33
    .line 34
    invoke-static {v4, v5}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 35
    .line 36
    .line 37
    move-result v12

    .line 38
    invoke-virtual {v2}, Landroid/text/SpannableStringBuilder;->length()I

    .line 39
    .line 40
    .line 41
    move-result v4

    .line 42
    move-object/from16 v7, p3

    .line 43
    .line 44
    move-object/from16 v8, p4

    .line 45
    .line 46
    invoke-virtual {v3, v1, v2, v7, v8}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->renderChildren(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Landroid/text/SpannableStringBuilder;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;)V

    .line 47
    .line 48
    .line 49
    invoke-virtual {v2}, Landroid/text/SpannableStringBuilder;->length()I

    .line 50
    .line 51
    .line 52
    move-result v14

    .line 53
    if-le v14, v4, :cond_8

    .line 54
    .line 55
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getBlockStyleContext()Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 56
    .line 57
    .line 58
    move-result-object v5

    .line 59
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->requireBlockStyle()Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 60
    .line 61
    .line 62
    move-result-object v10

    .line 63
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getStyleCache()Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 64
    .line 65
    .line 66
    move-result-object v5

    .line 67
    invoke-virtual {v5, v6}, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->resolvedVariantForUrl(Ljava/lang/String;)Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;

    .line 68
    .line 69
    .line 70
    move-result-object v5

    .line 71
    if-eqz v5, :cond_0

    .line 72
    .line 73
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->getPill()Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 74
    .line 75
    .line 76
    move-result-object v9

    .line 77
    goto :goto_0

    .line 78
    :cond_0
    const/4 v9, 0x0

    .line 79
    :goto_0
    const/16 v11, 0x21

    .line 80
    .line 81
    const/4 v13, 0x0

    .line 82
    const/16 v24, 0x1

    .line 83
    .line 84
    if-eqz v9, :cond_4

    .line 85
    .line 86
    invoke-direct {v0, v2, v4, v14}, Lcom/swmansion/enriched/markdown/renderer/LinkRenderer;->canPresentAsPill(Landroid/text/SpannableStringBuilder;II)Z

    .line 87
    .line 88
    .line 89
    move-result v9

    .line 90
    if-eqz v9, :cond_4

    .line 91
    .line 92
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->getFontFamily()Ljava/lang/String;

    .line 93
    .line 94
    .line 95
    move-result-object v9

    .line 96
    invoke-virtual {v9}, Ljava/lang/String;->length()I

    .line 97
    .line 98
    .line 99
    move-result v15

    .line 100
    if-nez v15, :cond_1

    .line 101
    .line 102
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getStyleCache()Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 103
    .line 104
    .line 105
    move-result-object v9

    .line 106
    invoke-virtual {v9}, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->getLinkFontFamily()Ljava/lang/String;

    .line 107
    .line 108
    .line 109
    move-result-object v9

    .line 110
    :cond_1
    invoke-virtual {v9}, Ljava/lang/String;->length()I

    .line 111
    .line 112
    .line 113
    move-result v15

    .line 114
    if-nez v15, :cond_2

    .line 115
    .line 116
    invoke-virtual {v10}, Lcom/swmansion/enriched/markdown/renderer/BlockStyle;->getFontFamily()Ljava/lang/String;

    .line 117
    .line 118
    .line 119
    move-result-object v9

    .line 120
    :cond_2
    move-object/from16 v17, v9

    .line 121
    .line 122
    iget-object v9, v0, Lcom/swmansion/enriched/markdown/renderer/LinkRenderer;->fontProbe:Landroid/text/TextPaint;

    .line 123
    .line 124
    const/16 v20, 0xd

    .line 125
    .line 126
    const/16 v21, 0x0

    .line 127
    .line 128
    const/16 v16, 0x0

    .line 129
    .line 130
    const/16 v18, 0x0

    .line 131
    .line 132
    const/16 v19, 0x0

    .line 133
    .line 134
    move-object v15, v10

    .line 135
    invoke-static/range {v15 .. v21}, Lcom/swmansion/enriched/markdown/renderer/BlockStyle;->copy$default(Lcom/swmansion/enriched/markdown/renderer/BlockStyle;FLjava/lang/String;Ljava/lang/String;IILjava/lang/Object;)Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 136
    .line 137
    .line 138
    move-result-object v10

    .line 139
    move-object/from16 v25, v15

    .line 140
    .line 141
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getContext()Landroid/content/Context;

    .line 142
    .line 143
    .line 144
    move-result-object v15

    .line 145
    invoke-static {v9, v10, v15}, Lcom/swmansion/enriched/markdown/utils/text/extensions/TextPaintExtensionsKt;->applyBlockStyleFont(Landroid/text/TextPaint;Lcom/swmansion/enriched/markdown/renderer/BlockStyle;Landroid/content/Context;)V

    .line 146
    .line 147
    .line 148
    new-instance v15, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;

    .line 149
    .line 150
    invoke-virtual {v9}, Landroid/graphics/Paint;->getTypeface()Landroid/graphics/Typeface;

    .line 151
    .line 152
    .line 153
    move-result-object v17

    .line 154
    invoke-virtual/range {v17 .. v17}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 155
    .line 156
    .line 157
    invoke-virtual/range {v25 .. v25}, Lcom/swmansion/enriched/markdown/renderer/BlockStyle;->getFontSize()F

    .line 158
    .line 159
    .line 160
    move-result v18

    .line 161
    invoke-virtual {v2, v4, v14}, Landroid/text/SpannableStringBuilder;->subSequence(II)Ljava/lang/CharSequence;

    .line 162
    .line 163
    .line 164
    move-result-object v9

    .line 165
    invoke-virtual {v9}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 166
    .line 167
    .line 168
    move-result-object v19

    .line 169
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getContext()Landroid/content/Context;

    .line 170
    .line 171
    .line 172
    move-result-object v20

    .line 173
    iget-object v9, v0, Lcom/swmansion/enriched/markdown/renderer/LinkRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 174
    .line 175
    invoke-virtual {v9}, Lcom/swmansion/enriched/markdown/renderer/RendererConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 176
    .line 177
    .line 178
    move-result-object v9

    .line 179
    invoke-virtual {v9}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getLinkPillContent()Ljava/util/Map;

    .line 180
    .line 181
    .line 182
    move-result-object v9

    .line 183
    invoke-interface {v9, v6}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 184
    .line 185
    .line 186
    move-result-object v9

    .line 187
    move-object/from16 v21, v9

    .line 188
    .line 189
    check-cast v21, Lcom/swmansion/enriched/markdown/styles/LinkPillContent;

    .line 190
    .line 191
    iget-object v0, v0, Lcom/swmansion/enriched/markdown/renderer/LinkRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 192
    .line 193
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/RendererConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 194
    .line 195
    .line 196
    move-result-object v0

    .line 197
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getImageRequestHeaders()Ljava/util/Map;

    .line 198
    .line 199
    .line 200
    move-result-object v22

    .line 201
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->getFontFamily()Ljava/lang/String;

    .line 202
    .line 203
    .line 204
    move-result-object v0

    .line 205
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 206
    .line 207
    .line 208
    move-result v0

    .line 209
    if-nez v0, :cond_3

    .line 210
    .line 211
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getStyleCache()Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 212
    .line 213
    .line 214
    move-result-object v0

    .line 215
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->getLinkFontFamily()Ljava/lang/String;

    .line 216
    .line 217
    .line 218
    move-result-object v0

    .line 219
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 220
    .line 221
    .line 222
    move-result v0

    .line 223
    if-nez v0, :cond_3

    .line 224
    .line 225
    move/from16 v23, v24

    .line 226
    .line 227
    :goto_1
    move-object/from16 v16, v5

    .line 228
    .line 229
    goto :goto_2

    .line 230
    :cond_3
    move/from16 v23, v13

    .line 231
    .line 232
    goto :goto_1

    .line 233
    :goto_2
    invoke-direct/range {v15 .. v23}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;-><init>(Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;Landroid/graphics/Typeface;FLjava/lang/String;Landroid/content/Context;Lcom/swmansion/enriched/markdown/styles/LinkPillContent;Ljava/util/Map;Z)V

    .line 234
    .line 235
    .line 236
    invoke-virtual {v2, v15, v4, v14, v11}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 237
    .line 238
    .line 239
    new-instance v0, Lsl1;

    .line 240
    .line 241
    const/4 v5, 0x3

    .line 242
    invoke-direct {v0, v15, v5}, Lsl1;-><init>(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;B)V

    .line 243
    .line 244
    .line 245
    invoke-virtual {v3, v0}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->runAfterRender(Lkotlin/jvm/functions/Function1;)V

    .line 246
    .line 247
    .line 248
    goto :goto_3

    .line 249
    :cond_4
    move-object/from16 v25, v10

    .line 250
    .line 251
    :goto_3
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getStyleCache()Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 252
    .line 253
    .line 254
    move-result-object v9

    .line 255
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getContext()Landroid/content/Context;

    .line 256
    .line 257
    .line 258
    move-result-object v0

    .line 259
    if-eqz v12, :cond_7

    .line 260
    .line 261
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getChildren()Ljava/util/List;

    .line 262
    .line 263
    .line 264
    move-result-object v1

    .line 265
    if-eqz v1, :cond_5

    .line 266
    .line 267
    invoke-interface {v1}, Ljava/util/Collection;->isEmpty()Z

    .line 268
    .line 269
    .line 270
    move-result v3

    .line 271
    if-nez v3, :cond_7

    .line 272
    .line 273
    :cond_5
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 274
    .line 275
    .line 276
    move-result-object v1

    .line 277
    :cond_6
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 278
    .line 279
    .line 280
    move-result v3

    .line 281
    if-eqz v3, :cond_7

    .line 282
    .line 283
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 284
    .line 285
    .line 286
    move-result-object v3

    .line 287
    check-cast v3, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 288
    .line 289
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 290
    .line 291
    .line 292
    move-result-object v3

    .line 293
    sget-object v5, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->Code:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 294
    .line 295
    if-ne v3, v5, :cond_6

    .line 296
    .line 297
    move/from16 v13, v24

    .line 298
    .line 299
    :cond_7
    new-instance v5, Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 300
    .line 301
    move v10, v11

    .line 302
    move-object v11, v0

    .line 303
    move v0, v10

    .line 304
    move-object/from16 v10, v25

    .line 305
    .line 306
    invoke-direct/range {v5 .. v13}, Lcom/swmansion/enriched/markdown/spans/LinkSpan;-><init>(Ljava/lang/String;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;Lcom/swmansion/enriched/markdown/renderer/BlockStyle;Landroid/content/Context;ZZ)V

    .line 307
    .line 308
    .line 309
    invoke-virtual {v2, v5, v4, v14, v0}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 310
    .line 311
    .line 312
    :cond_8
    return-void
.end method
