.class public final Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;
.super Ldp0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;,
        Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$ListItemInfo;,
        Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;
    }
.end annotation


# instance fields
.field private items:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;",
            ">;"
        }
    .end annotation
.end field

.field private labels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

.field private lastLayoutHashCode:I

.field private needsRebuild:Z

.field private pendingLayoutListener:Landroid/view/ViewTreeObserver$OnGlobalLayoutListener;

.field private final textView:Landroid/widget/TextView;


# direct methods
.method public constructor <init>(Landroid/widget/TextView;)V
    .locals 18

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-direct/range {p0 .. p1}, Ldp0;-><init>(Landroid/view/View;)V

    .line 7
    .line 8
    .line 9
    move-object/from16 v1, p1

    .line 10
    .line 11
    iput-object v1, v0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->textView:Landroid/widget/TextView;

    .line 12
    .line 13
    sget-object v1, Lvk0;->W:Lvk0;

    .line 14
    .line 15
    iput-object v1, v0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->items:Ljava/util/List;

    .line 16
    .line 17
    new-instance v2, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 18
    .line 19
    const/16 v16, 0x1fff

    .line 20
    .line 21
    const/16 v17, 0x0

    .line 22
    .line 23
    const/4 v3, 0x0

    .line 24
    const/4 v4, 0x0

    .line 25
    const/4 v5, 0x0

    .line 26
    const/4 v6, 0x0

    .line 27
    const/4 v7, 0x0

    .line 28
    const/4 v8, 0x0

    .line 29
    const/4 v9, 0x0

    .line 30
    const/4 v10, 0x0

    .line 31
    const/4 v11, 0x0

    .line 32
    const/4 v12, 0x0

    .line 33
    const/4 v13, 0x0

    .line 34
    const/4 v14, 0x0

    .line 35
    const/4 v15, 0x0

    .line 36
    invoke-direct/range {v2 .. v17}, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 37
    .line 38
    .line 39
    iput-object v2, v0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->labels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 40
    .line 41
    return-void
.end method

.method private final addSegmentedItems(Ljava/util/List;Landroid/text/Spanned;Ljava/lang/String;IILjava/util/List;II)I
    .locals 16
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;",
            ">;",
            "Landroid/text/Spanned;",
            "Ljava/lang/String;",
            "II",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;",
            ">;II)I"
        }
    .end annotation

    .line 1
    move-object/from16 v8, p1

    .line 2
    .line 3
    move-object/from16 v5, p3

    .line 4
    .line 5
    move/from16 v9, p5

    .line 6
    .line 7
    invoke-interface/range {p6 .. p6}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 8
    .line 9
    .line 10
    move-result-object v10

    .line 11
    move/from16 v3, p4

    .line 12
    .line 13
    move/from16 v1, p8

    .line 14
    .line 15
    :cond_0
    :goto_0
    invoke-interface {v10}, Ljava/util/Iterator;->hasNext()Z

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    const/4 v11, 0x0

    .line 20
    if-eqz v0, :cond_c

    .line 21
    .line 22
    invoke-interface {v10}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    move-object v12, v0

    .line 27
    check-cast v12, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;

    .line 28
    .line 29
    invoke-virtual {v12}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->getStart()I

    .line 30
    .line 31
    .line 32
    move-result v0

    .line 33
    if-lt v0, v3, :cond_0

    .line 34
    .line 35
    invoke-virtual {v12}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->getStart()I

    .line 36
    .line 37
    .line 38
    move-result v0

    .line 39
    if-ge v3, v0, :cond_2

    .line 40
    .line 41
    invoke-virtual {v12}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->getStart()I

    .line 42
    .line 43
    .line 44
    move-result v0

    .line 45
    invoke-virtual {v5, v3, v0}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object v0

    .line 49
    invoke-static {v0}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 54
    .line 55
    .line 56
    move-result-object v2

    .line 57
    invoke-interface {v2}, Ljava/lang/CharSequence;->length()I

    .line 58
    .line 59
    .line 60
    move-result v0

    .line 61
    if-lez v0, :cond_2

    .line 62
    .line 63
    move v0, v11

    .line 64
    :goto_1
    invoke-interface {v2}, Ljava/lang/CharSequence;->length()I

    .line 65
    .line 66
    .line 67
    move-result v4

    .line 68
    if-ge v0, v4, :cond_2

    .line 69
    .line 70
    invoke-interface {v2, v0}, Ljava/lang/CharSequence;->charAt(I)C

    .line 71
    .line 72
    .line 73
    move-result v4

    .line 74
    invoke-static {v4}, Ljava/lang/Character;->isLetterOrDigit(C)Z

    .line 75
    .line 76
    .line 77
    move-result v4

    .line 78
    if-eqz v4, :cond_1

    .line 79
    .line 80
    add-int/lit8 v13, v1, 0x1

    .line 81
    .line 82
    invoke-virtual {v12}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->getStart()I

    .line 83
    .line 84
    .line 85
    move-result v4

    .line 86
    move-object/from16 v0, p0

    .line 87
    .line 88
    move-object/from16 v6, p2

    .line 89
    .line 90
    move/from16 v7, p7

    .line 91
    .line 92
    invoke-direct/range {v0 .. v7}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->createTextItem(ILjava/lang/String;IILjava/lang/String;Landroid/text/Spanned;I)Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;

    .line 93
    .line 94
    .line 95
    move-result-object v1

    .line 96
    move-object v2, v0

    .line 97
    invoke-interface {v8, v1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 98
    .line 99
    .line 100
    move v1, v13

    .line 101
    goto :goto_2

    .line 102
    :cond_1
    move-object v4, v2

    .line 103
    add-int/lit8 v0, v0, 0x1

    .line 104
    .line 105
    move-object v2, v4

    .line 106
    goto :goto_1

    .line 107
    :cond_2
    move-object/from16 v2, p0

    .line 108
    .line 109
    move-object/from16 v6, p2

    .line 110
    .line 111
    :goto_2
    invoke-virtual {v12}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->getLinkUrl()Ljava/lang/String;

    .line 112
    .line 113
    .line 114
    move-result-object v0

    .line 115
    const/4 v3, 0x0

    .line 116
    if-eqz v0, :cond_6

    .line 117
    .line 118
    invoke-virtual {v12}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->getStart()I

    .line 119
    .line 120
    .line 121
    move-result v0

    .line 122
    invoke-virtual {v12}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->getEnd()I

    .line 123
    .line 124
    .line 125
    move-result v4

    .line 126
    const-class v7, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;

    .line 127
    .line 128
    invoke-interface {v6, v0, v4, v7}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 129
    .line 130
    .line 131
    move-result-object v0

    .line 132
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 133
    .line 134
    .line 135
    array-length v4, v0

    .line 136
    :goto_3
    if-ge v11, v4, :cond_4

    .line 137
    .line 138
    aget-object v7, v0, v11

    .line 139
    .line 140
    move-object v13, v7

    .line 141
    check-cast v13, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;

    .line 142
    .line 143
    invoke-interface {v6, v13}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 144
    .line 145
    .line 146
    move-result v14

    .line 147
    invoke-virtual {v12}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->getStart()I

    .line 148
    .line 149
    .line 150
    move-result v15

    .line 151
    if-ne v14, v15, :cond_3

    .line 152
    .line 153
    invoke-interface {v6, v13}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 154
    .line 155
    .line 156
    move-result v13

    .line 157
    invoke-virtual {v12}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->getEnd()I

    .line 158
    .line 159
    .line 160
    move-result v14

    .line 161
    if-eq v13, v14, :cond_5

    .line 162
    .line 163
    :cond_3
    add-int/lit8 v11, v11, 0x1

    .line 164
    .line 165
    goto :goto_3

    .line 166
    :cond_4
    move-object v7, v3

    .line 167
    :cond_5
    check-cast v7, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;

    .line 168
    .line 169
    goto :goto_4

    .line 170
    :cond_6
    move-object v7, v3

    .line 171
    :goto_4
    invoke-virtual {v12}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->getImageAltText()Ljava/lang/String;

    .line 172
    .line 173
    .line 174
    move-result-object v0

    .line 175
    if-nez v0, :cond_a

    .line 176
    .line 177
    invoke-virtual {v12}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->getSpoken()Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;

    .line 178
    .line 179
    .line 180
    move-result-object v0

    .line 181
    if-eqz v0, :cond_7

    .line 182
    .line 183
    iget-object v4, v2, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->labels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 184
    .line 185
    invoke-interface {v0, v4}, Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;->accessibilityLabel(Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;)Ljava/lang/String;

    .line 186
    .line 187
    .line 188
    move-result-object v0

    .line 189
    goto :goto_5

    .line 190
    :cond_7
    move-object v0, v3

    .line 191
    :goto_5
    if-nez v0, :cond_a

    .line 192
    .line 193
    if-eqz v7, :cond_8

    .line 194
    .line 195
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->getAccessibilityText()Ljava/lang/String;

    .line 196
    .line 197
    .line 198
    move-result-object v3

    .line 199
    :cond_8
    if-nez v3, :cond_9

    .line 200
    .line 201
    invoke-virtual {v12}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->getStart()I

    .line 202
    .line 203
    .line 204
    move-result v0

    .line 205
    invoke-virtual {v12}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->getEnd()I

    .line 206
    .line 207
    .line 208
    move-result v3

    .line 209
    iget-object v4, v2, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->labels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 210
    .line 211
    invoke-static {v6, v0, v3, v4}, Lcom/swmansion/enriched/markdown/accessibility/SpokenSpanKt;->spokenText(Landroid/text/Spanned;IILcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;)Ljava/lang/String;

    .line 212
    .line 213
    .line 214
    move-result-object v0

    .line 215
    goto :goto_6

    .line 216
    :cond_9
    move-object v0, v3

    .line 217
    :cond_a
    :goto_6
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 218
    .line 219
    .line 220
    move-result v3

    .line 221
    if-lez v3, :cond_b

    .line 222
    .line 223
    add-int/lit8 v3, v1, 0x1

    .line 224
    .line 225
    invoke-direct {v2, v1, v0, v12, v6}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->createSpanItem(ILjava/lang/String;Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;Landroid/text/Spanned;)Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;

    .line 226
    .line 227
    .line 228
    move-result-object v0

    .line 229
    invoke-interface {v8, v0}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 230
    .line 231
    .line 232
    move v1, v3

    .line 233
    :cond_b
    invoke-virtual {v12}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->getEnd()I

    .line 234
    .line 235
    .line 236
    move-result v3

    .line 237
    goto/16 :goto_0

    .line 238
    .line 239
    :cond_c
    move-object/from16 v2, p0

    .line 240
    .line 241
    move-object/from16 v6, p2

    .line 242
    .line 243
    if-ge v3, v9, :cond_e

    .line 244
    .line 245
    invoke-virtual {v5, v3, v9}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 246
    .line 247
    .line 248
    move-result-object v0

    .line 249
    invoke-static {v0}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 250
    .line 251
    .line 252
    move-result-object v0

    .line 253
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 254
    .line 255
    .line 256
    move-result-object v0

    .line 257
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 258
    .line 259
    .line 260
    move-result v4

    .line 261
    if-lez v4, :cond_e

    .line 262
    .line 263
    :goto_7
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 264
    .line 265
    .line 266
    move-result v4

    .line 267
    if-ge v11, v4, :cond_e

    .line 268
    .line 269
    invoke-interface {v0, v11}, Ljava/lang/CharSequence;->charAt(I)C

    .line 270
    .line 271
    .line 272
    move-result v4

    .line 273
    invoke-static {v4}, Ljava/lang/Character;->isLetterOrDigit(C)Z

    .line 274
    .line 275
    .line 276
    move-result v4

    .line 277
    if-eqz v4, :cond_d

    .line 278
    .line 279
    add-int/lit8 v10, v1, 0x1

    .line 280
    .line 281
    move-object v4, v2

    .line 282
    move-object v2, v0

    .line 283
    move-object v0, v4

    .line 284
    move/from16 v7, p7

    .line 285
    .line 286
    move v4, v9

    .line 287
    invoke-direct/range {v0 .. v7}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->createTextItem(ILjava/lang/String;IILjava/lang/String;Landroid/text/Spanned;I)Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;

    .line 288
    .line 289
    .line 290
    move-result-object v0

    .line 291
    invoke-interface {v8, v0}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 292
    .line 293
    .line 294
    return v10

    .line 295
    :cond_d
    add-int/lit8 v11, v11, 0x1

    .line 296
    .line 297
    move-object/from16 v6, p2

    .line 298
    .line 299
    move-object/from16 v5, p3

    .line 300
    .line 301
    move/from16 v9, p5

    .line 302
    .line 303
    move-object/from16 v2, p0

    .line 304
    .line 305
    goto :goto_7

    .line 306
    :cond_e
    return v1
.end method

.method private final appendBlockquote(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    .locals 0

    .line 1
    if-eqz p2, :cond_0

    .line 2
    .line 3
    const-string p0, ", "

    .line 4
    .line 5
    invoke-static {p1, p0, p2}, Lo50;->p(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0

    .line 10
    :cond_0
    return-object p1
.end method

.method private final applySemantics(Lg1;Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;)V
    .locals 8

    .line 1
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->getListInfo()Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$ListItemInfo;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const/4 v1, 0x1

    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$ListItemInfo;->getItemNumber()I

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    add-int/lit8 v2, v0, -0x1

    .line 13
    .line 14
    const/4 v6, 0x0

    .line 15
    const/4 v7, 0x0

    .line 16
    const/4 v3, 0x1

    .line 17
    const/4 v4, 0x0

    .line 18
    const/4 v5, 0x1

    .line 19
    invoke-static/range {v2 .. v7}, Landroid/view/accessibility/AccessibilityNodeInfo$CollectionItemInfo;->obtain(IIIIZZ)Landroid/view/accessibility/AccessibilityNodeInfo$CollectionItemInfo;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    iget-object v2, p1, Lg1;->a:Landroid/view/accessibility/AccessibilityNodeInfo;

    .line 24
    .line 25
    invoke-virtual {v2, v0}, Landroid/view/accessibility/AccessibilityNodeInfo;->setCollectionItemInfo(Landroid/view/accessibility/AccessibilityNodeInfo$CollectionItemInfo;)V

    .line 26
    .line 27
    .line 28
    :cond_0
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->blockquoteAnnouncementFor(Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;)Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->isHeading()Z

    .line 33
    .line 34
    .line 35
    move-result v2

    .line 36
    if-eqz v2, :cond_1

    .line 37
    .line 38
    invoke-virtual {p1, v1}, Lg1;->m(Z)V

    .line 39
    .line 40
    .line 41
    if-eqz v0, :cond_6

    .line 42
    .line 43
    invoke-virtual {p1, v0}, Lg1;->n(Ljava/lang/String;)V

    .line 44
    .line 45
    .line 46
    return-void

    .line 47
    :cond_1
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->isImage()Z

    .line 48
    .line 49
    .line 50
    move-result v2

    .line 51
    if-eqz v2, :cond_2

    .line 52
    .line 53
    const-string p2, "image"

    .line 54
    .line 55
    invoke-direct {p0, p2, v0}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->appendBlockquote(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object p0

    .line 59
    invoke-virtual {p1, p0}, Lg1;->n(Ljava/lang/String;)V

    .line 60
    .line 61
    .line 62
    return-void

    .line 63
    :cond_2
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->isLink()Z

    .line 64
    .line 65
    .line 66
    move-result v2

    .line 67
    if-eqz v2, :cond_4

    .line 68
    .line 69
    invoke-virtual {p1, v1}, Lg1;->k(Z)V

    .line 70
    .line 71
    .line 72
    sget-object v1, La1;->e:La1;

    .line 73
    .line 74
    invoke-virtual {p1, v1}, Lg1;->b(La1;)V

    .line 75
    .line 76
    .line 77
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->getListInfo()Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$ListItemInfo;

    .line 78
    .line 79
    .line 80
    move-result-object p2

    .line 81
    if-eqz p2, :cond_3

    .line 82
    .line 83
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->getListAnnouncement(Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$ListItemInfo;)Ljava/lang/String;

    .line 84
    .line 85
    .line 86
    move-result-object p2

    .line 87
    const-string v1, "link, "

    .line 88
    .line 89
    invoke-static {v1, p2}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 90
    .line 91
    .line 92
    move-result-object p2

    .line 93
    goto :goto_0

    .line 94
    :cond_3
    const-string p2, "link"

    .line 95
    .line 96
    :goto_0
    invoke-direct {p0, p2, v0}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->appendBlockquote(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 97
    .line 98
    .line 99
    move-result-object p0

    .line 100
    invoke-virtual {p1, p0}, Lg1;->n(Ljava/lang/String;)V

    .line 101
    .line 102
    .line 103
    return-void

    .line 104
    :cond_4
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->isListItem()Z

    .line 105
    .line 106
    .line 107
    move-result v1

    .line 108
    if-eqz v1, :cond_5

    .line 109
    .line 110
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->getListInfo()Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$ListItemInfo;

    .line 111
    .line 112
    .line 113
    move-result-object p2

    .line 114
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 115
    .line 116
    .line 117
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->getListAnnouncement(Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$ListItemInfo;)Ljava/lang/String;

    .line 118
    .line 119
    .line 120
    move-result-object p2

    .line 121
    invoke-direct {p0, p2, v0}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->appendBlockquote(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 122
    .line 123
    .line 124
    move-result-object p0

    .line 125
    invoke-virtual {p1, p0}, Lg1;->n(Ljava/lang/String;)V

    .line 126
    .line 127
    .line 128
    return-void

    .line 129
    :cond_5
    if-eqz v0, :cond_6

    .line 130
    .line 131
    invoke-virtual {p1, v0}, Lg1;->n(Ljava/lang/String;)V

    .line 132
    .line 133
    .line 134
    :cond_6
    return-void
.end method

.method private final blockquoteAnnouncementFor(Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;)Ljava/lang/String;
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->textView:Landroid/widget/TextView;

    .line 2
    .line 3
    invoke-virtual {v0}, Landroid/widget/TextView;->getText()Ljava/lang/CharSequence;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    instance-of v1, v0, Landroid/text/Spanned;

    .line 8
    .line 9
    const/4 v2, 0x0

    .line 10
    if-eqz v1, :cond_0

    .line 11
    .line 12
    check-cast v0, Landroid/text/Spanned;

    .line 13
    .line 14
    goto :goto_0

    .line 15
    :cond_0
    move-object v0, v2

    .line 16
    :goto_0
    if-nez v0, :cond_1

    .line 17
    .line 18
    return-object v2

    .line 19
    :cond_1
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    if-nez v1, :cond_2

    .line 24
    .line 25
    return-object v2

    .line 26
    :cond_2
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->getStart()I

    .line 27
    .line 28
    .line 29
    move-result p1

    .line 30
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 31
    .line 32
    .line 33
    move-result v1

    .line 34
    const/4 v3, 0x1

    .line 35
    sub-int/2addr v1, v3

    .line 36
    const/4 v4, 0x0

    .line 37
    invoke-static {p1, v4, v1}, Lhw3;->c(III)I

    .line 38
    .line 39
    .line 40
    move-result p1

    .line 41
    if-gez p1, :cond_3

    .line 42
    .line 43
    move p1, v4

    .line 44
    :cond_3
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 45
    .line 46
    .line 47
    move-result v1

    .line 48
    if-lt p1, v1, :cond_4

    .line 49
    .line 50
    return-object v2

    .line 51
    :cond_4
    add-int/lit8 v1, p1, 0x1

    .line 52
    .line 53
    const-class v5, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;

    .line 54
    .line 55
    invoke-interface {v0, p1, v1, v5}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 56
    .line 57
    .line 58
    move-result-object p1

    .line 59
    check-cast p1, [Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;

    .line 60
    .line 61
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 62
    .line 63
    .line 64
    array-length v0, p1

    .line 65
    if-nez v0, :cond_5

    .line 66
    .line 67
    return-object v2

    .line 68
    :cond_5
    array-length v0, p1

    .line 69
    if-eqz v0, :cond_9

    .line 70
    .line 71
    aget-object v0, p1, v4

    .line 72
    .line 73
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->getDepth()I

    .line 74
    .line 75
    .line 76
    move-result v0

    .line 77
    array-length v1, p1

    .line 78
    sub-int/2addr v1, v3

    .line 79
    if-gt v3, v1, :cond_7

    .line 80
    .line 81
    move v2, v3

    .line 82
    :goto_1
    aget-object v4, p1, v2

    .line 83
    .line 84
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->getDepth()I

    .line 85
    .line 86
    .line 87
    move-result v4

    .line 88
    if-ge v0, v4, :cond_6

    .line 89
    .line 90
    move v0, v4

    .line 91
    :cond_6
    if-eq v2, v1, :cond_7

    .line 92
    .line 93
    add-int/lit8 v2, v2, 0x1

    .line 94
    .line 95
    goto :goto_1

    .line 96
    :cond_7
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->labels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 97
    .line 98
    if-lt v0, v3, :cond_8

    .line 99
    .line 100
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->getNestedBlockquote()Ljava/lang/String;

    .line 101
    .line 102
    .line 103
    move-result-object p0

    .line 104
    return-object p0

    .line 105
    :cond_8
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->getBlockquote()Ljava/lang/String;

    .line 106
    .line 107
    .line 108
    move-result-object p0

    .line 109
    return-object p0

    .line 110
    :cond_9
    invoke-static {}, Lw41;->i()V

    .line 111
    .line 112
    .line 113
    return-object v2
.end method

.method private final boundsForItem(Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;)Landroid/graphics/Rect;
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->textView:Landroid/widget/TextView;

    .line 2
    .line 3
    invoke-virtual {v0}, Landroid/widget/TextView;->getLayout()Landroid/text/Layout;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    new-instance p0, Landroid/graphics/Rect;

    .line 10
    .line 11
    invoke-direct {p0}, Landroid/graphics/Rect;-><init>()V

    .line 12
    .line 13
    .line 14
    return-object p0

    .line 15
    :cond_0
    invoke-virtual {v0}, Landroid/text/Layout;->getLineCount()I

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    if-nez v1, :cond_1

    .line 20
    .line 21
    new-instance p0, Landroid/graphics/Rect;

    .line 22
    .line 23
    invoke-direct {p0}, Landroid/graphics/Rect;-><init>()V

    .line 24
    .line 25
    .line 26
    return-object p0

    .line 27
    :cond_1
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->lastVisibleLineIndex(Landroid/text/Layout;)I

    .line 28
    .line 29
    .line 30
    move-result v1

    .line 31
    invoke-direct {p0, v0, v1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->visibleLineEnd(Landroid/text/Layout;I)I

    .line 32
    .line 33
    .line 34
    move-result v1

    .line 35
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->getVisibleStart()I

    .line 36
    .line 37
    .line 38
    move-result v2

    .line 39
    const/4 v3, 0x0

    .line 40
    invoke-static {v2, v3, v1}, Lhw3;->c(III)I

    .line 41
    .line 42
    .line 43
    move-result v2

    .line 44
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->getVisibleEnd()I

    .line 45
    .line 46
    .line 47
    move-result p1

    .line 48
    invoke-static {p1, v2, v1}, Lhw3;->c(III)I

    .line 49
    .line 50
    .line 51
    move-result p1

    .line 52
    invoke-virtual {v0, v2}, Landroid/text/Layout;->getLineForOffset(I)I

    .line 53
    .line 54
    .line 55
    move-result v1

    .line 56
    add-int/lit8 v3, p1, -0x1

    .line 57
    .line 58
    invoke-static {v2, v3}, Ljava/lang/Math;->max(II)I

    .line 59
    .line 60
    .line 61
    move-result v3

    .line 62
    invoke-virtual {v0, v3}, Landroid/text/Layout;->getLineForOffset(I)I

    .line 63
    .line 64
    .line 65
    move-result v0

    .line 66
    if-ne v1, v0, :cond_2

    .line 67
    .line 68
    invoke-direct {p0, v2, p1, v1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->singleLineBounds(III)Landroid/graphics/Rect;

    .line 69
    .line 70
    .line 71
    move-result-object p0

    .line 72
    return-object p0

    .line 73
    :cond_2
    invoke-direct {p0, v2, v1, v0}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->multiLineBounds(III)Landroid/graphics/Rect;

    .line 74
    .line 75
    .line 76
    move-result-object p0

    .line 77
    return-object p0
.end method

.method private final buildItems()Ljava/util/List;
    .locals 28
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;",
            ">;"
        }
    .end annotation

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v1, v0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->textView:Landroid/widget/TextView;

    .line 4
    .line 5
    invoke-virtual {v1}, Landroid/widget/TextView;->getText()Ljava/lang/CharSequence;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    instance-of v2, v1, Landroid/text/Spanned;

    .line 10
    .line 11
    if-eqz v2, :cond_0

    .line 12
    .line 13
    check-cast v1, Landroid/text/Spanned;

    .line 14
    .line 15
    move-object v2, v1

    .line 16
    goto :goto_0

    .line 17
    :cond_0
    const/4 v2, 0x0

    .line 18
    :goto_0
    if-eqz v2, :cond_c

    .line 19
    .line 20
    invoke-interface {v2}, Ljava/lang/CharSequence;->length()I

    .line 21
    .line 22
    .line 23
    move-result v1

    .line 24
    if-eqz v1, :cond_c

    .line 25
    .line 26
    invoke-virtual {v2}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object v3

    .line 30
    invoke-virtual {v3}, Ljava/lang/String;->length()I

    .line 31
    .line 32
    .line 33
    move-result v1

    .line 34
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->visibleTextLength(I)I

    .line 35
    .line 36
    .line 37
    move-result v14

    .line 38
    new-instance v8, Ljava/util/ArrayList;

    .line 39
    .line 40
    invoke-direct {v8}, Ljava/util/ArrayList;-><init>()V

    .line 41
    .line 42
    .line 43
    invoke-direct {v0, v2}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->collectSemanticSpans(Landroid/text/Spanned;)Ljava/util/List;

    .line 44
    .line 45
    .line 46
    move-result-object v10

    .line 47
    const/4 v11, 0x0

    .line 48
    move v1, v11

    .line 49
    move v4, v1

    .line 50
    :goto_1
    if-ge v4, v14, :cond_b

    .line 51
    .line 52
    const/4 v5, 0x4

    .line 53
    const/16 v6, 0xa

    .line 54
    .line 55
    invoke-static {v3, v6, v4, v5}, Lrq2;->u(Ljava/lang/CharSequence;CII)I

    .line 56
    .line 57
    .line 58
    move-result v5

    .line 59
    const/4 v7, -0x1

    .line 60
    if-ne v5, v7, :cond_1

    .line 61
    .line 62
    invoke-virtual {v3}, Ljava/lang/String;->length()I

    .line 63
    .line 64
    .line 65
    move-result v5

    .line 66
    goto :goto_2

    .line 67
    :cond_1
    add-int/lit8 v5, v5, 0x1

    .line 68
    .line 69
    :goto_2
    invoke-static {v5, v14}, Ljava/lang/Math;->min(II)I

    .line 70
    .line 71
    .line 72
    move-result v5

    .line 73
    invoke-virtual {v3, v4, v5}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 74
    .line 75
    .line 76
    move-result-object v7

    .line 77
    invoke-static {v7}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 78
    .line 79
    .line 80
    move-result-object v7

    .line 81
    invoke-virtual {v7}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 82
    .line 83
    .line 84
    move-result-object v7

    .line 85
    invoke-virtual {v7}, Ljava/lang/String;->length()I

    .line 86
    .line 87
    .line 88
    move-result v12

    .line 89
    if-lez v12, :cond_a

    .line 90
    .line 91
    const-class v12, Lcom/swmansion/enriched/markdown/spans/HeadingSpan;

    .line 92
    .line 93
    invoke-interface {v2, v4, v5, v12}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    move-result-object v12

    .line 97
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 98
    .line 99
    .line 100
    array-length v13, v12

    .line 101
    if-nez v13, :cond_2

    .line 102
    .line 103
    const/4 v13, 0x0

    .line 104
    goto :goto_4

    .line 105
    :cond_2
    aget-object v13, v12, v11

    .line 106
    .line 107
    check-cast v13, Lcom/swmansion/enriched/markdown/spans/HeadingSpan;

    .line 108
    .line 109
    invoke-virtual {v13}, Lcom/swmansion/enriched/markdown/spans/HeadingSpan;->getLevel()I

    .line 110
    .line 111
    .line 112
    move-result v13

    .line 113
    invoke-static {v13}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 114
    .line 115
    .line 116
    move-result-object v13

    .line 117
    array-length v15, v12

    .line 118
    const/4 v9, 0x1

    .line 119
    sub-int/2addr v15, v9

    .line 120
    if-gt v9, v15, :cond_4

    .line 121
    .line 122
    :goto_3
    aget-object v17, v12, v9

    .line 123
    .line 124
    check-cast v17, Lcom/swmansion/enriched/markdown/spans/HeadingSpan;

    .line 125
    .line 126
    invoke-virtual/range {v17 .. v17}, Lcom/swmansion/enriched/markdown/spans/HeadingSpan;->getLevel()I

    .line 127
    .line 128
    .line 129
    move-result v17

    .line 130
    invoke-static/range {v17 .. v17}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 131
    .line 132
    .line 133
    move-result-object v11

    .line 134
    invoke-virtual {v13, v11}, Ljava/lang/Integer;->compareTo(Ljava/lang/Object;)I

    .line 135
    .line 136
    .line 137
    move-result v17

    .line 138
    if-gez v17, :cond_3

    .line 139
    .line 140
    move-object v13, v11

    .line 141
    :cond_3
    if-eq v9, v15, :cond_4

    .line 142
    .line 143
    add-int/lit8 v9, v9, 0x1

    .line 144
    .line 145
    goto :goto_3

    .line 146
    :cond_4
    :goto_4
    if-eqz v13, :cond_5

    .line 147
    .line 148
    invoke-virtual {v13}, Ljava/lang/Integer;->intValue()I

    .line 149
    .line 150
    .line 151
    move-result v9

    .line 152
    goto :goto_5

    .line 153
    :cond_5
    const/4 v9, 0x0

    .line 154
    :goto_5
    new-instance v11, Ljava/util/ArrayList;

    .line 155
    .line 156
    invoke-direct {v11}, Ljava/util/ArrayList;-><init>()V

    .line 157
    .line 158
    .line 159
    invoke-interface {v10}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 160
    .line 161
    .line 162
    move-result-object v12

    .line 163
    :cond_6
    :goto_6
    invoke-interface {v12}, Ljava/util/Iterator;->hasNext()Z

    .line 164
    .line 165
    .line 166
    move-result v13

    .line 167
    if-eqz v13, :cond_7

    .line 168
    .line 169
    invoke-interface {v12}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 170
    .line 171
    .line 172
    move-result-object v13

    .line 173
    move-object v15, v13

    .line 174
    check-cast v15, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;

    .line 175
    .line 176
    invoke-virtual {v15}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->getStart()I

    .line 177
    .line 178
    .line 179
    move-result v6

    .line 180
    if-ge v6, v5, :cond_6

    .line 181
    .line 182
    invoke-virtual {v15}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->getEnd()I

    .line 183
    .line 184
    .line 185
    move-result v6

    .line 186
    if-le v6, v4, :cond_6

    .line 187
    .line 188
    invoke-virtual {v11, v13}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 189
    .line 190
    .line 191
    goto :goto_6

    .line 192
    :cond_7
    new-instance v6, Ljava/util/ArrayList;

    .line 193
    .line 194
    const/16 v12, 0xa

    .line 195
    .line 196
    invoke-static {v11, v12}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 197
    .line 198
    .line 199
    move-result v12

    .line 200
    invoke-direct {v6, v12}, Ljava/util/ArrayList;-><init>(I)V

    .line 201
    .line 202
    .line 203
    invoke-virtual {v11}, Ljava/util/ArrayList;->size()I

    .line 204
    .line 205
    .line 206
    move-result v12

    .line 207
    const/4 v13, 0x0

    .line 208
    :goto_7
    if-ge v13, v12, :cond_8

    .line 209
    .line 210
    invoke-virtual {v11, v13}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 211
    .line 212
    .line 213
    move-result-object v15

    .line 214
    add-int/lit8 v13, v13, 0x1

    .line 215
    .line 216
    move-object/from16 v19, v15

    .line 217
    .line 218
    check-cast v19, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;

    .line 219
    .line 220
    invoke-virtual/range {v19 .. v19}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->getEnd()I

    .line 221
    .line 222
    .line 223
    move-result v15

    .line 224
    invoke-static {v15, v14}, Ljava/lang/Math;->min(II)I

    .line 225
    .line 226
    .line 227
    move-result v21

    .line 228
    const/16 v25, 0x1d

    .line 229
    .line 230
    const/16 v26, 0x0

    .line 231
    .line 232
    const/16 v20, 0x0

    .line 233
    .line 234
    const/16 v22, 0x0

    .line 235
    .line 236
    const/16 v23, 0x0

    .line 237
    .line 238
    const/16 v24, 0x0

    .line 239
    .line 240
    invoke-static/range {v19 .. v26}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->copy$default(Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;IILjava/lang/String;Ljava/lang/String;Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;

    .line 241
    .line 242
    .line 243
    move-result-object v15

    .line 244
    invoke-virtual {v6, v15}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 245
    .line 246
    .line 247
    goto :goto_7

    .line 248
    :cond_8
    invoke-virtual {v6}, Ljava/util/ArrayList;->isEmpty()Z

    .line 249
    .line 250
    .line 251
    move-result v11

    .line 252
    if-eqz v11, :cond_9

    .line 253
    .line 254
    add-int/lit8 v11, v1, 0x1

    .line 255
    .line 256
    move v6, v5

    .line 257
    move-object v5, v3

    .line 258
    move v3, v4

    .line 259
    move v4, v6

    .line 260
    move-object v6, v2

    .line 261
    move-object v2, v7

    .line 262
    move v7, v9

    .line 263
    invoke-direct/range {v0 .. v7}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->createTextItem(ILjava/lang/String;IILjava/lang/String;Landroid/text/Spanned;I)Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;

    .line 264
    .line 265
    .line 266
    move-result-object v1

    .line 267
    move-object v3, v5

    .line 268
    move-object v2, v6

    .line 269
    invoke-virtual {v8, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 270
    .line 271
    .line 272
    move v5, v4

    .line 273
    move-object v1, v8

    .line 274
    move v4, v11

    .line 275
    goto :goto_8

    .line 276
    :cond_9
    move-object v7, v8

    .line 277
    move v8, v1

    .line 278
    move-object v1, v7

    .line 279
    move v7, v9

    .line 280
    invoke-direct/range {v0 .. v8}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->addSegmentedItems(Ljava/util/List;Landroid/text/Spanned;Ljava/lang/String;IILjava/util/List;II)I

    .line 281
    .line 282
    .line 283
    move-result v4

    .line 284
    goto :goto_8

    .line 285
    :cond_a
    move-object/from16 v27, v8

    .line 286
    .line 287
    move v8, v1

    .line 288
    move-object/from16 v1, v27

    .line 289
    .line 290
    move v4, v8

    .line 291
    :goto_8
    move-object/from16 v0, p0

    .line 292
    .line 293
    move-object v8, v1

    .line 294
    move v1, v4

    .line 295
    move v4, v5

    .line 296
    const/4 v11, 0x0

    .line 297
    goto/16 :goto_1

    .line 298
    .line 299
    :cond_b
    move-object v1, v8

    .line 300
    invoke-virtual {v1}, Ljava/util/ArrayList;->isEmpty()Z

    .line 301
    .line 302
    .line 303
    move-result v0

    .line 304
    if-eqz v0, :cond_e

    .line 305
    .line 306
    const/4 v0, 0x0

    .line 307
    invoke-virtual {v3, v0, v14}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 308
    .line 309
    .line 310
    move-result-object v0

    .line 311
    invoke-static {v0}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 312
    .line 313
    .line 314
    move-result-object v0

    .line 315
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 316
    .line 317
    .line 318
    move-result-object v12

    .line 319
    invoke-virtual {v12}, Ljava/lang/String;->length()I

    .line 320
    .line 321
    .line 322
    move-result v0

    .line 323
    if-nez v0, :cond_d

    .line 324
    .line 325
    :cond_c
    sget-object v0, Lvk0;->W:Lvk0;

    .line 326
    .line 327
    return-object v0

    .line 328
    :cond_d
    new-instance v10, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;

    .line 329
    .line 330
    const/16 v21, 0x3f0

    .line 331
    .line 332
    const/16 v22, 0x0

    .line 333
    .line 334
    const/4 v11, 0x0

    .line 335
    const/4 v13, 0x0

    .line 336
    const/4 v15, 0x0

    .line 337
    const/16 v16, 0x0

    .line 338
    .line 339
    const/16 v17, 0x0

    .line 340
    .line 341
    const/16 v18, 0x0

    .line 342
    .line 343
    const/16 v19, 0x0

    .line 344
    .line 345
    const/16 v20, 0x0

    .line 346
    .line 347
    invoke-direct/range {v10 .. v22}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;-><init>(ILjava/lang/String;IIIIILjava/lang/String;Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$ListItemInfo;Ljava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 348
    .line 349
    .line 350
    invoke-static {v10}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 351
    .line 352
    .line 353
    move-result-object v0

    .line 354
    return-object v0

    .line 355
    :cond_e
    return-object v1
.end method

.method private final collectSemanticSpans(Landroid/text/Spanned;)Ljava/util/List;
    .locals 14
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/text/Spanned;",
            ")",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    const-class v0, Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 6
    .line 7
    const/4 v1, 0x0

    .line 8
    invoke-interface {p1, v1, p0, v0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    new-instance v0, Ljava/util/ArrayList;

    .line 16
    .line 17
    array-length v2, p0

    .line 18
    invoke-direct {v0, v2}, Ljava/util/ArrayList;-><init>(I)V

    .line 19
    .line 20
    .line 21
    array-length v2, p0

    .line 22
    move v3, v1

    .line 23
    :goto_0
    if-ge v3, v2, :cond_0

    .line 24
    .line 25
    aget-object v4, p0, v3

    .line 26
    .line 27
    check-cast v4, Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 28
    .line 29
    new-instance v5, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;

    .line 30
    .line 31
    invoke-interface {p1, v4}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 32
    .line 33
    .line 34
    move-result v6

    .line 35
    invoke-interface {p1, v4}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 36
    .line 37
    .line 38
    move-result v7

    .line 39
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->getUrl()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object v8

    .line 43
    const/16 v11, 0x18

    .line 44
    .line 45
    const/4 v12, 0x0

    .line 46
    const/4 v9, 0x0

    .line 47
    const/4 v10, 0x0

    .line 48
    invoke-direct/range {v5 .. v12}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;-><init>(IILjava/lang/String;Ljava/lang/String;Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 49
    .line 50
    .line 51
    invoke-virtual {v0, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 52
    .line 53
    .line 54
    add-int/lit8 v3, v3, 0x1

    .line 55
    .line 56
    goto :goto_0

    .line 57
    :cond_0
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 58
    .line 59
    .line 60
    move-result p0

    .line 61
    const-class v2, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 62
    .line 63
    invoke-interface {p1, v1, p0, v2}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 68
    .line 69
    .line 70
    new-instance v2, Ljava/util/ArrayList;

    .line 71
    .line 72
    array-length v3, p0

    .line 73
    invoke-direct {v2, v3}, Ljava/util/ArrayList;-><init>(I)V

    .line 74
    .line 75
    .line 76
    array-length v3, p0

    .line 77
    move v4, v1

    .line 78
    :goto_1
    if-ge v4, v3, :cond_1

    .line 79
    .line 80
    aget-object v5, p0, v4

    .line 81
    .line 82
    check-cast v5, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 83
    .line 84
    new-instance v6, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;

    .line 85
    .line 86
    invoke-interface {p1, v5}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 87
    .line 88
    .line 89
    move-result v7

    .line 90
    invoke-interface {p1, v5}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 91
    .line 92
    .line 93
    move-result v8

    .line 94
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->getAltText()Ljava/lang/String;

    .line 95
    .line 96
    .line 97
    move-result-object v10

    .line 98
    const/16 v12, 0x14

    .line 99
    .line 100
    const/4 v13, 0x0

    .line 101
    const/4 v9, 0x0

    .line 102
    const/4 v11, 0x0

    .line 103
    invoke-direct/range {v6 .. v13}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;-><init>(IILjava/lang/String;Ljava/lang/String;Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 104
    .line 105
    .line 106
    invoke-virtual {v2, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 107
    .line 108
    .line 109
    add-int/lit8 v4, v4, 0x1

    .line 110
    .line 111
    goto :goto_1

    .line 112
    :cond_1
    invoke-static {v0, v2}, Lp20;->K(Ljava/util/Collection;Ljava/lang/Iterable;)Ljava/util/ArrayList;

    .line 113
    .line 114
    .line 115
    move-result-object p0

    .line 116
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 117
    .line 118
    .line 119
    move-result v0

    .line 120
    const-class v2, Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;

    .line 121
    .line 122
    invoke-interface {p1, v1, v0, v2}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 123
    .line 124
    .line 125
    move-result-object v0

    .line 126
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 127
    .line 128
    .line 129
    new-instance v2, Ljava/util/ArrayList;

    .line 130
    .line 131
    array-length v3, v0

    .line 132
    invoke-direct {v2, v3}, Ljava/util/ArrayList;-><init>(I)V

    .line 133
    .line 134
    .line 135
    array-length v3, v0

    .line 136
    :goto_2
    if-ge v1, v3, :cond_2

    .line 137
    .line 138
    aget-object v4, v0, v1

    .line 139
    .line 140
    move-object v10, v4

    .line 141
    check-cast v10, Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;

    .line 142
    .line 143
    new-instance v5, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;

    .line 144
    .line 145
    invoke-interface {p1, v10}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 146
    .line 147
    .line 148
    move-result v6

    .line 149
    invoke-interface {p1, v10}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 150
    .line 151
    .line 152
    move-result v7

    .line 153
    const/16 v11, 0xc

    .line 154
    .line 155
    const/4 v12, 0x0

    .line 156
    const/4 v8, 0x0

    .line 157
    const/4 v9, 0x0

    .line 158
    invoke-direct/range {v5 .. v12}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;-><init>(IILjava/lang/String;Ljava/lang/String;Lcom/swmansion/enriched/markdown/accessibility/SpokenSpan;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 159
    .line 160
    .line 161
    invoke-virtual {v2, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 162
    .line 163
    .line 164
    add-int/lit8 v1, v1, 0x1

    .line 165
    .line 166
    goto :goto_2

    .line 167
    :cond_2
    invoke-static {p0, v2}, Lp20;->K(Ljava/util/Collection;Ljava/lang/Iterable;)Ljava/util/ArrayList;

    .line 168
    .line 169
    .line 170
    move-result-object p0

    .line 171
    new-instance p1, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$collectSemanticSpans$$inlined$sortedBy$1;

    .line 172
    .line 173
    invoke-direct {p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$collectSemanticSpans$$inlined$sortedBy$1;-><init>()V

    .line 174
    .line 175
    .line 176
    invoke-static {p0, p1}, Lp20;->Q(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/util/List;

    .line 177
    .line 178
    .line 179
    move-result-object p0

    .line 180
    return-object p0
.end method

.method private final createSpanItem(ILjava/lang/String;Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;Landroid/text/Spanned;)Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;
    .locals 13

    .line 1
    invoke-virtual/range {p3 .. p3}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->getImageAltText()Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x0

    .line 8
    :goto_0
    move-object v9, p0

    .line 9
    goto :goto_3

    .line 10
    :cond_0
    invoke-virtual/range {p3 .. p3}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->getStart()I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    invoke-virtual/range {p3 .. p3}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->getLinkUrl()Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    if-nez v1, :cond_1

    .line 19
    .line 20
    const/4 v1, 0x1

    .line 21
    :goto_1
    move-object/from16 v2, p4

    .line 22
    .line 23
    goto :goto_2

    .line 24
    :cond_1
    const/4 v1, 0x0

    .line 25
    goto :goto_1

    .line 26
    :goto_2
    invoke-direct {p0, v2, v0, v1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->getListInfoAt(Landroid/text/Spanned;IZ)Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$ListItemInfo;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    goto :goto_0

    .line 31
    :goto_3
    new-instance v0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;

    .line 32
    .line 33
    invoke-virtual/range {p3 .. p3}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->getStart()I

    .line 34
    .line 35
    .line 36
    move-result v3

    .line 37
    invoke-virtual/range {p3 .. p3}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->getEnd()I

    .line 38
    .line 39
    .line 40
    move-result v4

    .line 41
    invoke-virtual/range {p3 .. p3}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->getLinkUrl()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v8

    .line 45
    invoke-virtual/range {p3 .. p3}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$SpanRange;->getImageAltText()Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object v10

    .line 49
    const/16 v11, 0x70

    .line 50
    .line 51
    const/4 v12, 0x0

    .line 52
    const/4 v5, 0x0

    .line 53
    const/4 v6, 0x0

    .line 54
    const/4 v7, 0x0

    .line 55
    move v1, p1

    .line 56
    move-object v2, p2

    .line 57
    invoke-direct/range {v0 .. v12}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;-><init>(ILjava/lang/String;IIIIILjava/lang/String;Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$ListItemInfo;Ljava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 58
    .line 59
    .line 60
    return-object v0
.end method

.method private final createTextItem(ILjava/lang/String;IILjava/lang/String;Landroid/text/Spanned;I)Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;
    .locals 13

    .line 1
    move/from16 v3, p3

    .line 2
    .line 3
    move/from16 v4, p4

    .line 4
    .line 5
    move-object/from16 v0, p5

    .line 6
    .line 7
    new-instance v1, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;

    .line 8
    .line 9
    invoke-static {v0, v3, v4}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelperKt;->access$findFirstNonWhitespace(Ljava/lang/String;II)I

    .line 10
    .line 11
    .line 12
    move-result v5

    .line 13
    invoke-static {v0, v3, v4}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelperKt;->access$findLastNonWhitespace(Ljava/lang/String;II)I

    .line 14
    .line 15
    .line 16
    move-result v6

    .line 17
    if-lez p7, :cond_0

    .line 18
    .line 19
    const/4 p0, 0x0

    .line 20
    :goto_0
    move-object v9, p0

    .line 21
    goto :goto_1

    .line 22
    :cond_0
    const/4 v0, 0x1

    .line 23
    move-object/from16 v2, p6

    .line 24
    .line 25
    invoke-direct {p0, v2, v3, v0}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->getListInfoAt(Landroid/text/Spanned;IZ)Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$ListItemInfo;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    goto :goto_0

    .line 30
    :goto_1
    const/16 v11, 0x280

    .line 31
    .line 32
    const/4 v12, 0x0

    .line 33
    const/4 v8, 0x0

    .line 34
    const/4 v10, 0x0

    .line 35
    move-object v2, p2

    .line 36
    move/from16 v7, p7

    .line 37
    .line 38
    move-object v0, v1

    .line 39
    move v1, p1

    .line 40
    invoke-direct/range {v0 .. v12}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;-><init>(ILjava/lang/String;IIIIILjava/lang/String;Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$ListItemInfo;Ljava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 41
    .line 42
    .line 43
    return-object v0
.end method

.method public static synthetic d(Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->schedulePostLayoutRebuild$lambda$0(Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final distanceTo(Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;I)I
    .locals 0

    .line 1
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->getStart()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-ge p2, p0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->getStart()I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    sub-int/2addr p0, p2

    .line 12
    return p0

    .line 13
    :cond_0
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->getEnd()I

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    if-lt p2, p0, :cond_1

    .line 18
    .line 19
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->getEnd()I

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    sub-int/2addr p2, p0

    .line 24
    add-int/lit8 p2, p2, 0x1

    .line 25
    .line 26
    return p2

    .line 27
    :cond_1
    const/4 p0, 0x0

    .line 28
    return p0
.end method

.method private final getCharOffsetAt(FF)I
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->textView:Landroid/widget/TextView;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/widget/TextView;->getLayout()Landroid/text/Layout;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    const/4 v0, 0x0

    .line 8
    if-nez p0, :cond_0

    .line 9
    .line 10
    return v0

    .line 11
    :cond_0
    float-to-int p2, p2

    .line 12
    invoke-virtual {p0, p2}, Landroid/text/Layout;->getLineForVertical(I)I

    .line 13
    .line 14
    .line 15
    move-result p2

    .line 16
    invoke-virtual {p0}, Landroid/text/Layout;->getLineCount()I

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    add-int/lit8 v1, v1, -0x1

    .line 21
    .line 22
    invoke-static {p2, v0, v1}, Lhw3;->c(III)I

    .line 23
    .line 24
    .line 25
    move-result p2

    .line 26
    invoke-virtual {p0, p2, p1}, Landroid/text/Layout;->getOffsetForHorizontal(IF)I

    .line 27
    .line 28
    .line 29
    move-result p0

    .line 30
    return p0
.end method

.method private final getHitTestPriority(Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;)I
    .locals 0

    .line 1
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->isLink()Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x0

    .line 8
    return p0

    .line 9
    :cond_0
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->isImage()Z

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    if-eqz p0, :cond_1

    .line 14
    .line 15
    const/4 p0, 0x1

    .line 16
    return p0

    .line 17
    :cond_1
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->isHeading()Z

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    if-eqz p0, :cond_2

    .line 22
    .line 23
    const/4 p0, 0x2

    .line 24
    return p0

    .line 25
    :cond_2
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->isListItem()Z

    .line 26
    .line 27
    .line 28
    move-result p0

    .line 29
    if-eqz p0, :cond_3

    .line 30
    .line 31
    const/4 p0, 0x3

    .line 32
    return p0

    .line 33
    :cond_3
    const/4 p0, 0x4

    .line 34
    return p0
.end method

.method private final getListAnnouncement(Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$ListItemInfo;)Ljava/lang/String;
    .locals 2

    .line 1
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$ListItemInfo;->getDepth()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-lez v0, :cond_0

    .line 6
    .line 7
    const/4 v0, 0x1

    .line 8
    goto :goto_0

    .line 9
    :cond_0
    const/4 v0, 0x0

    .line 10
    :goto_0
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$ListItemInfo;->isOrdered()Z

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->labels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 15
    .line 16
    if-eqz v1, :cond_2

    .line 17
    .line 18
    if-eqz v0, :cond_1

    .line 19
    .line 20
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->getNestedOrderedItem()Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    goto :goto_1

    .line 25
    :cond_1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->getOrderedItem()Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    :goto_1
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$ListItemInfo;->getItemNumber()I

    .line 30
    .line 31
    .line 32
    move-result p1

    .line 33
    invoke-static {p1}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object p1

    .line 37
    const-string v0, "{n}"

    .line 38
    .line 39
    invoke-static {p0, v0, p1}, Lzq2;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    return-object p0

    .line 44
    :cond_2
    if-eqz v0, :cond_3

    .line 45
    .line 46
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->getNestedBulletPoint()Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object p0

    .line 50
    return-object p0

    .line 51
    :cond_3
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->getBulletPoint()Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    return-object p0
.end method

.method private final getListInfoAt(Landroid/text/Spanned;IZ)Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$ListItemInfo;
    .locals 9

    .line 1
    add-int/lit8 p0, p2, 0x1

    .line 2
    .line 3
    const-class v0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 4
    .line 5
    invoke-interface {p1, p2, p0, v0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    array-length v0, p0

    .line 13
    const/4 v1, 0x0

    .line 14
    const/4 v2, 0x0

    .line 15
    const/4 v3, 0x1

    .line 16
    if-nez v0, :cond_0

    .line 17
    .line 18
    move-object v0, v2

    .line 19
    goto :goto_1

    .line 20
    :cond_0
    aget-object v0, p0, v1

    .line 21
    .line 22
    array-length v4, p0

    .line 23
    sub-int/2addr v4, v3

    .line 24
    if-eqz v4, :cond_2

    .line 25
    .line 26
    move-object v5, v0

    .line 27
    check-cast v5, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 28
    .line 29
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getDepth()I

    .line 30
    .line 31
    .line 32
    move-result v5

    .line 33
    if-gt v3, v4, :cond_2

    .line 34
    .line 35
    move v6, v3

    .line 36
    :goto_0
    aget-object v7, p0, v6

    .line 37
    .line 38
    move-object v8, v7

    .line 39
    check-cast v8, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 40
    .line 41
    invoke-virtual {v8}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getDepth()I

    .line 42
    .line 43
    .line 44
    move-result v8

    .line 45
    if-ge v5, v8, :cond_1

    .line 46
    .line 47
    move-object v0, v7

    .line 48
    move v5, v8

    .line 49
    :cond_1
    if-eq v6, v4, :cond_2

    .line 50
    .line 51
    add-int/lit8 v6, v6, 0x1

    .line 52
    .line 53
    goto :goto_0

    .line 54
    :cond_2
    :goto_1
    check-cast v0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 55
    .line 56
    if-nez v0, :cond_3

    .line 57
    .line 58
    return-object v2

    .line 59
    :cond_3
    if-eqz p3, :cond_7

    .line 60
    .line 61
    invoke-interface {p1, v0}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 62
    .line 63
    .line 64
    move-result p0

    .line 65
    add-int/lit8 p3, p0, 0xa

    .line 66
    .line 67
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 68
    .line 69
    .line 70
    move-result v4

    .line 71
    invoke-static {p3, v4}, Ljava/lang/Math;->min(II)I

    .line 72
    .line 73
    .line 74
    move-result p3

    .line 75
    invoke-static {p0, p3}, Lhw3;->i(II)Lof1;

    .line 76
    .line 77
    .line 78
    move-result-object p3

    .line 79
    invoke-interface {p3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 80
    .line 81
    .line 82
    move-result-object p3

    .line 83
    :cond_4
    invoke-interface {p3}, Ljava/util/Iterator;->hasNext()Z

    .line 84
    .line 85
    .line 86
    move-result v4

    .line 87
    if-eqz v4, :cond_5

    .line 88
    .line 89
    invoke-interface {p3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 90
    .line 91
    .line 92
    move-result-object v4

    .line 93
    move-object v5, v4

    .line 94
    check-cast v5, Ljava/lang/Number;

    .line 95
    .line 96
    invoke-virtual {v5}, Ljava/lang/Number;->intValue()I

    .line 97
    .line 98
    .line 99
    move-result v5

    .line 100
    invoke-interface {p1, v5}, Ljava/lang/CharSequence;->charAt(I)C

    .line 101
    .line 102
    .line 103
    move-result v5

    .line 104
    invoke-static {v5}, Lcy3;->c(C)Z

    .line 105
    .line 106
    .line 107
    move-result v5

    .line 108
    if-nez v5, :cond_4

    .line 109
    .line 110
    goto :goto_2

    .line 111
    :cond_5
    move-object v4, v2

    .line 112
    :goto_2
    check-cast v4, Ljava/lang/Integer;

    .line 113
    .line 114
    if-eqz v4, :cond_6

    .line 115
    .line 116
    invoke-virtual {v4}, Ljava/lang/Integer;->intValue()I

    .line 117
    .line 118
    .line 119
    move-result p0

    .line 120
    :cond_6
    add-int/2addr p0, v3

    .line 121
    if-le p2, p0, :cond_7

    .line 122
    .line 123
    return-object v2

    .line 124
    :cond_7
    new-instance p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$ListItemInfo;

    .line 125
    .line 126
    instance-of p1, v0, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;

    .line 127
    .line 128
    if-eqz p1, :cond_8

    .line 129
    .line 130
    move-object v2, v0

    .line 131
    check-cast v2, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;

    .line 132
    .line 133
    :cond_8
    if-eqz v2, :cond_9

    .line 134
    .line 135
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;->getItemNumber()I

    .line 136
    .line 137
    .line 138
    move-result v1

    .line 139
    :cond_9
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getDepth()I

    .line 140
    .line 141
    .line 142
    move-result p2

    .line 143
    invoke-direct {p0, p1, v1, p2}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$ListItemInfo;-><init>(ZII)V

    .line 144
    .line 145
    .line 146
    return-object p0
.end method

.method private final lastVisibleLineIndex(Landroid/text/Layout;)I
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->textView:Landroid/widget/TextView;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/widget/TextView;->getMaxLines()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    const/4 v0, 0x1

    .line 8
    if-ge p0, v0, :cond_0

    .line 9
    .line 10
    move p0, v0

    .line 11
    :cond_0
    invoke-virtual {p1}, Landroid/text/Layout;->getLineCount()I

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    invoke-static {v1, p0}, Ljava/lang/Math;->min(II)I

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    sub-int/2addr p0, v0

    .line 20
    invoke-virtual {p1}, Landroid/text/Layout;->getLineCount()I

    .line 21
    .line 22
    .line 23
    move-result p1

    .line 24
    sub-int/2addr p1, v0

    .line 25
    const/4 v0, 0x0

    .line 26
    invoke-static {p0, v0, p1}, Lhw3;->c(III)I

    .line 27
    .line 28
    .line 29
    move-result p0

    .line 30
    return p0
.end method

.method private final multiLineBounds(III)Landroid/graphics/Rect;
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->textView:Landroid/widget/TextView;

    .line 2
    .line 3
    invoke-virtual {v0}, Landroid/widget/TextView;->getLayout()Landroid/text/Layout;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->textView:Landroid/widget/TextView;

    .line 8
    .line 9
    invoke-virtual {v1}, Landroid/view/View;->getPaddingLeft()I

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    invoke-virtual {v0, p1}, Landroid/text/Layout;->getPrimaryHorizontal(I)F

    .line 14
    .line 15
    .line 16
    move-result p1

    .line 17
    float-to-int p1, p1

    .line 18
    add-int/2addr p1, v1

    .line 19
    invoke-virtual {v0, p2}, Landroid/text/Layout;->getLineRight(I)F

    .line 20
    .line 21
    .line 22
    move-result v2

    .line 23
    float-to-int v2, v2

    .line 24
    add-int/2addr v2, v1

    .line 25
    add-int/lit8 v3, p2, 0x1

    .line 26
    .line 27
    move v4, p1

    .line 28
    if-gt v3, p3, :cond_0

    .line 29
    .line 30
    :goto_0
    invoke-virtual {v0, v3}, Landroid/text/Layout;->getLineLeft(I)F

    .line 31
    .line 32
    .line 33
    move-result v5

    .line 34
    float-to-int v5, v5

    .line 35
    add-int/2addr v5, v1

    .line 36
    invoke-static {v4, v5}, Ljava/lang/Math;->min(II)I

    .line 37
    .line 38
    .line 39
    move-result v4

    .line 40
    invoke-virtual {v0, v3}, Landroid/text/Layout;->getLineRight(I)F

    .line 41
    .line 42
    .line 43
    move-result v5

    .line 44
    float-to-int v5, v5

    .line 45
    add-int/2addr v5, v1

    .line 46
    invoke-static {v2, v5}, Ljava/lang/Math;->max(II)I

    .line 47
    .line 48
    .line 49
    move-result v2

    .line 50
    if-eq v3, p3, :cond_0

    .line 51
    .line 52
    add-int/lit8 v3, v3, 0x1

    .line 53
    .line 54
    goto :goto_0

    .line 55
    :cond_0
    new-instance v1, Landroid/graphics/Rect;

    .line 56
    .line 57
    invoke-static {p1, v4}, Ljava/lang/Math;->min(II)I

    .line 58
    .line 59
    .line 60
    move-result p1

    .line 61
    invoke-virtual {v0, p2}, Landroid/text/Layout;->getLineTop(I)I

    .line 62
    .line 63
    .line 64
    move-result p2

    .line 65
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->textView:Landroid/widget/TextView;

    .line 66
    .line 67
    invoke-virtual {v3}, Landroid/view/View;->getPaddingTop()I

    .line 68
    .line 69
    .line 70
    move-result v3

    .line 71
    add-int/2addr v3, p2

    .line 72
    invoke-virtual {v0, p3}, Landroid/text/Layout;->getLineBottom(I)I

    .line 73
    .line 74
    .line 75
    move-result p2

    .line 76
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->textView:Landroid/widget/TextView;

    .line 77
    .line 78
    invoke-virtual {p0}, Landroid/view/View;->getPaddingTop()I

    .line 79
    .line 80
    .line 81
    move-result p0

    .line 82
    add-int/2addr p0, p2

    .line 83
    invoke-direct {v1, p1, v3, v2, p0}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 84
    .line 85
    .line 86
    return-object v1
.end method

.method private final rebuildIfNeeded()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->textView:Landroid/widget/TextView;

    .line 2
    .line 3
    invoke-virtual {v0}, Landroid/widget/TextView;->getLayout()Landroid/text/Layout;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->needsRebuild:Z

    .line 10
    .line 11
    if-nez v1, :cond_1

    .line 12
    .line 13
    iget v1, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->lastLayoutHashCode:I

    .line 14
    .line 15
    invoke-virtual {v0}, Ljava/lang/Object;->hashCode()I

    .line 16
    .line 17
    .line 18
    move-result v2

    .line 19
    if-ne v1, v2, :cond_1

    .line 20
    .line 21
    :cond_0
    return-void

    .line 22
    :cond_1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->buildItems()Ljava/util/List;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->items:Ljava/util/List;

    .line 27
    .line 28
    const/4 v1, 0x0

    .line 29
    iput-boolean v1, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->needsRebuild:Z

    .line 30
    .line 31
    invoke-virtual {v0}, Ljava/lang/Object;->hashCode()I

    .line 32
    .line 33
    .line 34
    move-result v0

    .line 35
    iput v0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->lastLayoutHashCode:I

    .line 36
    .line 37
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->updateHostFocusability()V

    .line 38
    .line 39
    .line 40
    return-void
.end method

.method private final removePendingLayoutListener()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->pendingLayoutListener:Landroid/view/ViewTreeObserver$OnGlobalLayoutListener;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->pendingLayoutListener:Landroid/view/ViewTreeObserver$OnGlobalLayoutListener;

    .line 7
    .line 8
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->textView:Landroid/widget/TextView;

    .line 9
    .line 10
    invoke-virtual {p0}, Landroid/view/View;->getViewTreeObserver()Landroid/view/ViewTreeObserver;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    invoke-virtual {p0}, Landroid/view/ViewTreeObserver;->isAlive()Z

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    if-eqz v1, :cond_0

    .line 19
    .line 20
    invoke-virtual {p0, v0}, Landroid/view/ViewTreeObserver;->removeOnGlobalLayoutListener(Landroid/view/ViewTreeObserver$OnGlobalLayoutListener;)V

    .line 21
    .line 22
    .line 23
    :cond_0
    return-void
.end method

.method private final schedulePostLayoutRebuild()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->pendingLayoutListener:Landroid/view/ViewTreeObserver$OnGlobalLayoutListener;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->textView:Landroid/widget/TextView;

    .line 6
    .line 7
    invoke-virtual {v0}, Landroid/view/View;->getViewTreeObserver()Landroid/view/ViewTreeObserver;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    invoke-virtual {v0}, Landroid/view/ViewTreeObserver;->isAlive()Z

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    if-nez v1, :cond_1

    .line 16
    .line 17
    :cond_0
    return-void

    .line 18
    :cond_1
    new-instance v1, Lgp1;

    .line 19
    .line 20
    invoke-direct {v1, p0}, Lgp1;-><init>(Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;)V

    .line 21
    .line 22
    .line 23
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->pendingLayoutListener:Landroid/view/ViewTreeObserver$OnGlobalLayoutListener;

    .line 24
    .line 25
    invoke-virtual {v0, v1}, Landroid/view/ViewTreeObserver;->addOnGlobalLayoutListener(Landroid/view/ViewTreeObserver$OnGlobalLayoutListener;)V

    .line 26
    .line 27
    .line 28
    return-void
.end method

.method private static final schedulePostLayoutRebuild$lambda$0(Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->removePendingLayoutListener()V

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->needsRebuild:Z

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->rebuildIfNeeded()V

    .line 9
    .line 10
    .line 11
    invoke-virtual {p0}, Ldp0;->invalidateRoot()V

    .line 12
    .line 13
    .line 14
    :cond_0
    return-void
.end method

.method private final singleLineBounds(III)Landroid/graphics/Rect;
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->textView:Landroid/widget/TextView;

    .line 2
    .line 3
    invoke-virtual {v0}, Landroid/widget/TextView;->getLayout()Landroid/text/Layout;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0, p1}, Landroid/text/Layout;->getPrimaryHorizontal(I)F

    .line 8
    .line 9
    .line 10
    move-result p1

    .line 11
    float-to-int p1, p1

    .line 12
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->textView:Landroid/widget/TextView;

    .line 13
    .line 14
    invoke-virtual {v1}, Landroid/view/View;->getPaddingLeft()I

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    add-int/2addr v1, p1

    .line 19
    invoke-virtual {v0, p2}, Landroid/text/Layout;->getPrimaryHorizontal(I)F

    .line 20
    .line 21
    .line 22
    move-result p1

    .line 23
    float-to-int p1, p1

    .line 24
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->textView:Landroid/widget/TextView;

    .line 25
    .line 26
    invoke-virtual {p2}, Landroid/view/View;->getPaddingLeft()I

    .line 27
    .line 28
    .line 29
    move-result p2

    .line 30
    add-int/2addr p2, p1

    .line 31
    if-gt p2, v1, :cond_0

    .line 32
    .line 33
    invoke-virtual {v0, p3}, Landroid/text/Layout;->getLineRight(I)F

    .line 34
    .line 35
    .line 36
    move-result p1

    .line 37
    float-to-int p1, p1

    .line 38
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->textView:Landroid/widget/TextView;

    .line 39
    .line 40
    invoke-virtual {p2}, Landroid/view/View;->getPaddingLeft()I

    .line 41
    .line 42
    .line 43
    move-result p2

    .line 44
    add-int/2addr p2, p1

    .line 45
    :cond_0
    new-instance p1, Landroid/graphics/Rect;

    .line 46
    .line 47
    invoke-virtual {v0, p3}, Landroid/text/Layout;->getLineTop(I)I

    .line 48
    .line 49
    .line 50
    move-result v2

    .line 51
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->textView:Landroid/widget/TextView;

    .line 52
    .line 53
    invoke-virtual {v3}, Landroid/view/View;->getPaddingTop()I

    .line 54
    .line 55
    .line 56
    move-result v3

    .line 57
    add-int/2addr v3, v2

    .line 58
    invoke-virtual {v0, p3}, Landroid/text/Layout;->getLineBottom(I)I

    .line 59
    .line 60
    .line 61
    move-result p3

    .line 62
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->textView:Landroid/widget/TextView;

    .line 63
    .line 64
    invoke-virtual {p0}, Landroid/view/View;->getPaddingTop()I

    .line 65
    .line 66
    .line 67
    move-result p0

    .line 68
    add-int/2addr p0, p3

    .line 69
    invoke-direct {p1, v1, v3, p2, p0}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 70
    .line 71
    .line 72
    return-object p1
.end method

.method private final updateHostFocusability()V
    .locals 10

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->items:Ljava/util/List;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    xor-int/lit8 v1, v0, 0x1

    .line 8
    .line 9
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->textView:Landroid/widget/TextView;

    .line 10
    .line 11
    sget-object v3, Lu63;->a:Ljava/util/WeakHashMap;

    .line 12
    .line 13
    new-instance v4, Lj63;

    .line 14
    .line 15
    const/4 v7, 0x0

    .line 16
    const/4 v9, 0x0

    .line 17
    const v5, 0x7f090100

    .line 18
    .line 19
    .line 20
    const-class v6, Ljava/lang/Boolean;

    .line 21
    .line 22
    const/16 v8, 0x1c

    .line 23
    .line 24
    invoke-direct/range {v4 .. v9}, Lj63;-><init>(ILjava/lang/Class;IIB)V

    .line 25
    .line 26
    .line 27
    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    invoke-virtual {v4, v2, v0}, Lj63;->a(Landroid/view/View;Ljava/lang/Object;)V

    .line 32
    .line 33
    .line 34
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->textView:Landroid/widget/TextView;

    .line 35
    .line 36
    invoke-virtual {p0, v1}, Landroid/view/View;->setImportantForAccessibility(I)V

    .line 37
    .line 38
    .line 39
    return-void
.end method

.method private final visibleLineEnd(Landroid/text/Layout;I)I
    .locals 2

    .line 1
    invoke-virtual {p1, p2}, Landroid/text/Layout;->getLineEnd(I)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    invoke-virtual {p1, p2}, Landroid/text/Layout;->getEllipsisCount(I)I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p1, p2}, Landroid/text/Layout;->getLineStart(I)I

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    invoke-virtual {p1, p2}, Landroid/text/Layout;->getEllipsisStart(I)I

    .line 16
    .line 17
    .line 18
    move-result p1

    .line 19
    add-int/2addr p1, v1

    .line 20
    add-int/2addr v0, p1

    .line 21
    if-lt v0, p0, :cond_0

    .line 22
    .line 23
    return p1

    .line 24
    :cond_0
    return p0
.end method

.method private final visibleTextLength(I)I
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->textView:Landroid/widget/TextView;

    .line 2
    .line 3
    invoke-virtual {v0}, Landroid/widget/TextView;->getLayout()Landroid/text/Layout;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {v0}, Landroid/text/Layout;->getLineCount()I

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-nez v1, :cond_1

    .line 14
    .line 15
    :cond_0
    return p1

    .line 16
    :cond_1
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->lastVisibleLineIndex(Landroid/text/Layout;)I

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    invoke-direct {p0, v0, v1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->visibleLineEnd(Landroid/text/Layout;I)I

    .line 21
    .line 22
    .line 23
    move-result p0

    .line 24
    const/4 v0, 0x0

    .line 25
    invoke-static {v0, p0}, Ljava/lang/Math;->max(II)I

    .line 26
    .line 27
    .line 28
    move-result p0

    .line 29
    invoke-static {p1, p0}, Ljava/lang/Math;->min(II)I

    .line 30
    .line 31
    .line 32
    move-result p0

    .line 33
    return p0
.end method


# virtual methods
.method public final cleanup()V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->removePendingLayoutListener()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public final getLabels()Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->labels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 2
    .line 3
    return-object p0
.end method

.method public getVirtualViewAt(FF)I
    .locals 6

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->rebuildIfNeeded()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->items:Ljava/util/List;

    .line 5
    .line 6
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    const/4 v1, -0x1

    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    return v1

    .line 14
    :cond_0
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->getCharOffsetAt(FF)I

    .line 15
    .line 16
    .line 17
    move-result p1

    .line 18
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->items:Ljava/util/List;

    .line 19
    .line 20
    new-instance v0, Ljava/util/ArrayList;

    .line 21
    .line 22
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 23
    .line 24
    .line 25
    invoke-interface {p2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 26
    .line 27
    .line 28
    move-result-object p2

    .line 29
    :cond_1
    :goto_0
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 30
    .line 31
    .line 32
    move-result v2

    .line 33
    if-eqz v2, :cond_2

    .line 34
    .line 35
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object v2

    .line 39
    move-object v3, v2

    .line 40
    check-cast v3, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;

    .line 41
    .line 42
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->getStart()I

    .line 43
    .line 44
    .line 45
    move-result v4

    .line 46
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->getEnd()I

    .line 47
    .line 48
    .line 49
    move-result v3

    .line 50
    if-ge p1, v3, :cond_1

    .line 51
    .line 52
    if-gt v4, p1, :cond_1

    .line 53
    .line 54
    invoke-interface {v0, v2}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 55
    .line 56
    .line 57
    goto :goto_0

    .line 58
    :cond_2
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 59
    .line 60
    .line 61
    move-result-object p2

    .line 62
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 63
    .line 64
    .line 65
    move-result v0

    .line 66
    const/4 v2, 0x0

    .line 67
    if-nez v0, :cond_3

    .line 68
    .line 69
    move-object v0, v2

    .line 70
    goto :goto_1

    .line 71
    :cond_3
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 72
    .line 73
    .line 74
    move-result-object v0

    .line 75
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 76
    .line 77
    .line 78
    move-result v3

    .line 79
    if-eqz v3, :cond_6

    .line 80
    .line 81
    move-object v3, v0

    .line 82
    check-cast v3, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;

    .line 83
    .line 84
    invoke-direct {p0, v3}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->getHitTestPriority(Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;)I

    .line 85
    .line 86
    .line 87
    move-result v3

    .line 88
    :cond_4
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 89
    .line 90
    .line 91
    move-result-object v4

    .line 92
    move-object v5, v4

    .line 93
    check-cast v5, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;

    .line 94
    .line 95
    invoke-direct {p0, v5}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->getHitTestPriority(Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;)I

    .line 96
    .line 97
    .line 98
    move-result v5

    .line 99
    if-le v3, v5, :cond_5

    .line 100
    .line 101
    move-object v0, v4

    .line 102
    move v3, v5

    .line 103
    :cond_5
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 104
    .line 105
    .line 106
    move-result v4

    .line 107
    if-nez v4, :cond_4

    .line 108
    .line 109
    :cond_6
    :goto_1
    check-cast v0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;

    .line 110
    .line 111
    if-eqz v0, :cond_7

    .line 112
    .line 113
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->getId()I

    .line 114
    .line 115
    .line 116
    move-result p0

    .line 117
    return p0

    .line 118
    :cond_7
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->items:Ljava/util/List;

    .line 119
    .line 120
    invoke-interface {p2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 121
    .line 122
    .line 123
    move-result-object v4

    .line 124
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 125
    .line 126
    .line 127
    move-result p2

    .line 128
    if-eqz p2, :cond_a

    .line 129
    .line 130
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 131
    .line 132
    .line 133
    move-result-object v2

    .line 134
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 135
    .line 136
    .line 137
    move-result p2

    .line 138
    if-eqz p2, :cond_a

    .line 139
    .line 140
    move-object p2, v2

    .line 141
    check-cast p2, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;

    .line 142
    .line 143
    invoke-direct {p0, p2, p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->distanceTo(Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;I)I

    .line 144
    .line 145
    .line 146
    move-result p2

    .line 147
    :cond_8
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 148
    .line 149
    .line 150
    move-result-object v0

    .line 151
    move-object v3, v0

    .line 152
    check-cast v3, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;

    .line 153
    .line 154
    invoke-direct {p0, v3, p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->distanceTo(Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;I)I

    .line 155
    .line 156
    .line 157
    move-result v3

    .line 158
    if-le p2, v3, :cond_9

    .line 159
    .line 160
    move-object v2, v0

    .line 161
    move p2, v3

    .line 162
    :cond_9
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 163
    .line 164
    .line 165
    move-result v0

    .line 166
    if-nez v0, :cond_8

    .line 167
    .line 168
    :cond_a
    check-cast v2, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;

    .line 169
    .line 170
    if-eqz v2, :cond_b

    .line 171
    .line 172
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->getId()I

    .line 173
    .line 174
    .line 175
    move-result p0

    .line 176
    return p0

    .line 177
    :cond_b
    return v1
.end method

.method public getVisibleVirtualViews(Ljava/util/List;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Ljava/lang/Integer;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->rebuildIfNeeded()V

    .line 5
    .line 6
    .line 7
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->items:Ljava/util/List;

    .line 8
    .line 9
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-eqz v0, :cond_0

    .line 18
    .line 19
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    check-cast v0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;

    .line 24
    .line 25
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->getId()I

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    invoke-interface {p1, v0}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 34
    .line 35
    .line 36
    goto :goto_0

    .line 37
    :cond_0
    return-void
.end method

.method public final invalidateAccessibilityItems()V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->needsRebuild:Z

    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->textView:Landroid/widget/TextView;

    .line 5
    .line 6
    invoke-virtual {v0}, Landroid/widget/TextView;->getLayout()Landroid/text/Layout;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->rebuildIfNeeded()V

    .line 13
    .line 14
    .line 15
    invoke-virtual {p0}, Ldp0;->invalidateRoot()V

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->schedulePostLayoutRebuild()V

    .line 20
    .line 21
    .line 22
    return-void
.end method

.method public onPerformActionForVirtualView(IILandroid/os/Bundle;)Z
    .locals 2

    .line 1
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->items:Ljava/util/List;

    .line 2
    .line 3
    invoke-static {p1, p3}, Lp20;->B(ILjava/util/List;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    check-cast p1, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;

    .line 8
    .line 9
    const/4 p3, 0x0

    .line 10
    if-nez p1, :cond_0

    .line 11
    .line 12
    return p3

    .line 13
    :cond_0
    const/16 v0, 0x10

    .line 14
    .line 15
    if-ne p2, v0, :cond_4

    .line 16
    .line 17
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->isLink()Z

    .line 18
    .line 19
    .line 20
    move-result p2

    .line 21
    if-eqz p2, :cond_4

    .line 22
    .line 23
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->textView:Landroid/widget/TextView;

    .line 24
    .line 25
    invoke-virtual {p2}, Landroid/widget/TextView;->getText()Ljava/lang/CharSequence;

    .line 26
    .line 27
    .line 28
    move-result-object p2

    .line 29
    instance-of v0, p2, Landroid/text/Spanned;

    .line 30
    .line 31
    if-eqz v0, :cond_1

    .line 32
    .line 33
    check-cast p2, Landroid/text/Spanned;

    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_1
    const/4 p2, 0x0

    .line 37
    :goto_0
    if-nez p2, :cond_2

    .line 38
    .line 39
    return p3

    .line 40
    :cond_2
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->getStart()I

    .line 41
    .line 42
    .line 43
    move-result v0

    .line 44
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->getEnd()I

    .line 45
    .line 46
    .line 47
    move-result p1

    .line 48
    const-class v1, Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 49
    .line 50
    invoke-interface {p2, v0, p1, v1}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    move-result-object p1

    .line 54
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 55
    .line 56
    .line 57
    invoke-static {p1}, Lbb;->u([Ljava/lang/Object;)Ljava/lang/Object;

    .line 58
    .line 59
    .line 60
    move-result-object p1

    .line 61
    check-cast p1, Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 62
    .line 63
    if-nez p1, :cond_3

    .line 64
    .line 65
    return p3

    .line 66
    :cond_3
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->textView:Landroid/widget/TextView;

    .line 67
    .line 68
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->onClick(Landroid/view/View;)V

    .line 69
    .line 70
    .line 71
    const/4 p0, 0x1

    .line 72
    return p0

    .line 73
    :cond_4
    return p3
.end method

.method public onPopulateNodeForHost(Lg1;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p1, Lg1;->a:Landroid/view/accessibility/AccessibilityNodeInfo;

    .line 5
    .line 6
    invoke-super {p0, p1}, Ldp0;->onPopulateNodeForHost(Lg1;)V

    .line 7
    .line 8
    .line 9
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->rebuildIfNeeded()V

    .line 10
    .line 11
    .line 12
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->items:Ljava/util/List;

    .line 13
    .line 14
    invoke-interface {p0}, Ljava/util/Collection;->isEmpty()Z

    .line 15
    .line 16
    .line 17
    move-result p0

    .line 18
    if-nez p0, :cond_0

    .line 19
    .line 20
    const/4 p0, 0x0

    .line 21
    invoke-virtual {p1, p0}, Lg1;->o(Z)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {v0, p0}, Landroid/view/accessibility/AccessibilityNodeInfo;->setFocusable(Z)V

    .line 25
    .line 26
    .line 27
    const/4 p0, 0x0

    .line 28
    invoke-virtual {v0, p0}, Landroid/view/accessibility/AccessibilityNodeInfo;->setText(Ljava/lang/CharSequence;)V

    .line 29
    .line 30
    .line 31
    invoke-virtual {p1, p0}, Lg1;->l(Ljava/lang/CharSequence;)V

    .line 32
    .line 33
    .line 34
    :cond_0
    return-void
.end method

.method public onPopulateNodeForVirtualView(ILg1;)V
    .locals 2

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p2, Lg1;->a:Landroid/view/accessibility/AccessibilityNodeInfo;

    .line 5
    .line 6
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->items:Ljava/util/List;

    .line 7
    .line 8
    invoke-static {p1, v1}, Lp20;->B(ILjava/util/List;)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object p1

    .line 12
    check-cast p1, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;

    .line 13
    .line 14
    if-nez p1, :cond_0

    .line 15
    .line 16
    const-string p0, ""

    .line 17
    .line 18
    invoke-virtual {p2, p0}, Lg1;->l(Ljava/lang/CharSequence;)V

    .line 19
    .line 20
    .line 21
    new-instance p0, Landroid/graphics/Rect;

    .line 22
    .line 23
    invoke-direct {p0}, Landroid/graphics/Rect;-><init>()V

    .line 24
    .line 25
    .line 26
    invoke-virtual {p2, p0}, Lg1;->i(Landroid/graphics/Rect;)V

    .line 27
    .line 28
    .line 29
    return-void

    .line 30
    :cond_0
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->getText()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v1

    .line 34
    invoke-virtual {v0, v1}, Landroid/view/accessibility/AccessibilityNodeInfo;->setText(Ljava/lang/CharSequence;)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;->getText()Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object v1

    .line 41
    invoke-virtual {p2, v1}, Lg1;->l(Ljava/lang/CharSequence;)V

    .line 42
    .line 43
    .line 44
    const/4 v1, 0x1

    .line 45
    invoke-virtual {v0, v1}, Landroid/view/accessibility/AccessibilityNodeInfo;->setFocusable(Z)V

    .line 46
    .line 47
    .line 48
    invoke-virtual {p2, v1}, Lg1;->o(Z)V

    .line 49
    .line 50
    .line 51
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->boundsForItem(Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;)Landroid/graphics/Rect;

    .line 52
    .line 53
    .line 54
    move-result-object v0

    .line 55
    invoke-virtual {p2, v0}, Lg1;->i(Landroid/graphics/Rect;)V

    .line 56
    .line 57
    .line 58
    invoke-direct {p0, p2, p1}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->applySemantics(Lg1;Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper$AccessibilityItem;)V

    .line 59
    .line 60
    .line 61
    return-void
.end method

.method public final setLabels(Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->labels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 5
    .line 6
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->labels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 14
    .line 15
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/accessibility/MarkdownAccessibilityHelper;->invalidateAccessibilityItems()V

    .line 16
    .line 17
    .line 18
    return-void
.end method
