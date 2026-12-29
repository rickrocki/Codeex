.class public final Lcom/swmansion/enriched/markdown/utils/text/span/BlockSpacingKt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final applyLineHeightSkippingImages(Landroid/text/SpannableStringBuilder;IIFI)V
    .locals 9

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-class v0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 5
    .line 6
    invoke-virtual {p0, p1, p2, v0}, Landroid/text/SpannableStringBuilder;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    new-instance v1, Ljava/util/ArrayList;

    .line 14
    .line 15
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 16
    .line 17
    .line 18
    array-length v2, v0

    .line 19
    const/4 v3, 0x0

    .line 20
    move v4, v3

    .line 21
    :goto_0
    if-ge v4, v2, :cond_1

    .line 22
    .line 23
    aget-object v5, v0, v4

    .line 24
    .line 25
    move-object v6, v5

    .line 26
    check-cast v6, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 27
    .line 28
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->isInline()Z

    .line 29
    .line 30
    .line 31
    move-result v6

    .line 32
    if-nez v6, :cond_0

    .line 33
    .line 34
    invoke-virtual {v1, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 35
    .line 36
    .line 37
    :cond_0
    add-int/lit8 v4, v4, 0x1

    .line 38
    .line 39
    goto :goto_0

    .line 40
    :cond_1
    new-instance v0, Ljava/util/ArrayList;

    .line 41
    .line 42
    const/16 v2, 0xa

    .line 43
    .line 44
    invoke-static {v1, v2}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 45
    .line 46
    .line 47
    move-result v4

    .line 48
    invoke-direct {v0, v4}, Ljava/util/ArrayList;-><init>(I)V

    .line 49
    .line 50
    .line 51
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 52
    .line 53
    .line 54
    move-result v4

    .line 55
    move v5, v3

    .line 56
    :goto_1
    if-ge v5, v4, :cond_2

    .line 57
    .line 58
    invoke-virtual {v1, v5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    move-result-object v6

    .line 62
    add-int/lit8 v5, v5, 0x1

    .line 63
    .line 64
    check-cast v6, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 65
    .line 66
    invoke-virtual {p0, v6}, Landroid/text/SpannableStringBuilder;->getSpanStart(Ljava/lang/Object;)I

    .line 67
    .line 68
    .line 69
    move-result v7

    .line 70
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 71
    .line 72
    .line 73
    move-result-object v7

    .line 74
    invoke-virtual {p0, v6}, Landroid/text/SpannableStringBuilder;->getSpanEnd(Ljava/lang/Object;)I

    .line 75
    .line 76
    .line 77
    move-result v6

    .line 78
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 79
    .line 80
    .line 81
    move-result-object v6

    .line 82
    new-instance v8, Li12;

    .line 83
    .line 84
    invoke-direct {v8, v7, v6}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 85
    .line 86
    .line 87
    invoke-virtual {v0, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 88
    .line 89
    .line 90
    goto :goto_1

    .line 91
    :cond_2
    const-class v1, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;

    .line 92
    .line 93
    invoke-virtual {p0, p1, p2, v1}, Landroid/text/SpannableStringBuilder;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    move-result-object v1

    .line 97
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 98
    .line 99
    .line 100
    new-instance v4, Ljava/util/ArrayList;

    .line 101
    .line 102
    array-length v5, v1

    .line 103
    invoke-direct {v4, v5}, Ljava/util/ArrayList;-><init>(I)V

    .line 104
    .line 105
    .line 106
    array-length v5, v1

    .line 107
    :goto_2
    if-ge v3, v5, :cond_3

    .line 108
    .line 109
    aget-object v6, v1, v3

    .line 110
    .line 111
    check-cast v6, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;

    .line 112
    .line 113
    invoke-virtual {p0, v6}, Landroid/text/SpannableStringBuilder;->getSpanStart(Ljava/lang/Object;)I

    .line 114
    .line 115
    .line 116
    move-result v7

    .line 117
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 118
    .line 119
    .line 120
    move-result-object v7

    .line 121
    invoke-virtual {p0, v6}, Landroid/text/SpannableStringBuilder;->getSpanEnd(Ljava/lang/Object;)I

    .line 122
    .line 123
    .line 124
    move-result v6

    .line 125
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 126
    .line 127
    .line 128
    move-result-object v6

    .line 129
    new-instance v8, Li12;

    .line 130
    .line 131
    invoke-direct {v8, v7, v6}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 132
    .line 133
    .line 134
    invoke-virtual {v4, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 135
    .line 136
    .line 137
    add-int/lit8 v3, v3, 0x1

    .line 138
    .line 139
    goto :goto_2

    .line 140
    :cond_3
    invoke-static {v0, v4}, Lp20;->K(Ljava/util/Collection;Ljava/lang/Iterable;)Ljava/util/ArrayList;

    .line 141
    .line 142
    .line 143
    move-result-object v0

    .line 144
    new-instance v1, Lcom/swmansion/enriched/markdown/utils/text/span/BlockSpacingKt$applyLineHeightSkippingImages$$inlined$sortedBy$1;

    .line 145
    .line 146
    invoke-direct {v1}, Lcom/swmansion/enriched/markdown/utils/text/span/BlockSpacingKt$applyLineHeightSkippingImages$$inlined$sortedBy$1;-><init>()V

    .line 147
    .line 148
    .line 149
    invoke-static {v0, v1}, Lp20;->Q(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/util/List;

    .line 150
    .line 151
    .line 152
    move-result-object v0

    .line 153
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 154
    .line 155
    .line 156
    move-result-object v0

    .line 157
    move v1, p1

    .line 158
    :goto_3
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 159
    .line 160
    .line 161
    move-result v3

    .line 162
    if-eqz v3, :cond_6

    .line 163
    .line 164
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 165
    .line 166
    .line 167
    move-result-object v3

    .line 168
    check-cast v3, Li12;

    .line 169
    .line 170
    iget-object v4, v3, Li12;->W:Ljava/lang/Object;

    .line 171
    .line 172
    check-cast v4, Ljava/lang/Number;

    .line 173
    .line 174
    invoke-virtual {v4}, Ljava/lang/Number;->intValue()I

    .line 175
    .line 176
    .line 177
    move-result v4

    .line 178
    iget-object v3, v3, Li12;->X:Ljava/lang/Object;

    .line 179
    .line 180
    check-cast v3, Ljava/lang/Number;

    .line 181
    .line 182
    invoke-virtual {v3}, Ljava/lang/Number;->intValue()I

    .line 183
    .line 184
    .line 185
    move-result v3

    .line 186
    if-ge v1, v4, :cond_4

    .line 187
    .line 188
    invoke-static {p3}, Lcom/swmansion/enriched/markdown/utils/text/span/BlockSpacingKt;->createLineHeightSpan(F)Landroid/text/style/LineHeightSpan;

    .line 189
    .line 190
    .line 191
    move-result-object v5

    .line 192
    invoke-virtual {p0, v5, v1, v4, p4}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 193
    .line 194
    .line 195
    :cond_4
    if-ge v3, p2, :cond_5

    .line 196
    .line 197
    invoke-virtual {p0, v3}, Landroid/text/SpannableStringBuilder;->charAt(I)C

    .line 198
    .line 199
    .line 200
    move-result v4

    .line 201
    if-ne v4, v2, :cond_5

    .line 202
    .line 203
    add-int/lit8 v3, v3, 0x1

    .line 204
    .line 205
    :cond_5
    invoke-static {v1, v3}, Ljava/lang/Math;->max(II)I

    .line 206
    .line 207
    .line 208
    move-result v1

    .line 209
    goto :goto_3

    .line 210
    :cond_6
    if-ge v1, p2, :cond_7

    .line 211
    .line 212
    invoke-static {p3}, Lcom/swmansion/enriched/markdown/utils/text/span/BlockSpacingKt;->createLineHeightSpan(F)Landroid/text/style/LineHeightSpan;

    .line 213
    .line 214
    .line 215
    move-result-object p3

    .line 216
    invoke-virtual {p0, p3, v1, p2, p4}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 217
    .line 218
    .line 219
    :cond_7
    invoke-static {p0, p1, p2, p4}, Lcom/swmansion/enriched/markdown/utils/text/span/BlockSpacingKt;->applyLinkPillLineHeight(Landroid/text/SpannableStringBuilder;III)V

    .line 220
    .line 221
    .line 222
    return-void
.end method

.method public static synthetic applyLineHeightSkippingImages$default(Landroid/text/SpannableStringBuilder;IIFIILjava/lang/Object;)V
    .locals 0

    .line 1
    and-int/lit8 p5, p5, 0x10

    .line 2
    .line 3
    if-eqz p5, :cond_0

    .line 4
    .line 5
    const/16 p4, 0x21

    .line 6
    .line 7
    :cond_0
    invoke-static {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/utils/text/span/BlockSpacingKt;->applyLineHeightSkippingImages(Landroid/text/SpannableStringBuilder;IIFI)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public static final applyLinkPillLineHeight(Landroid/text/SpannableStringBuilder;III)V
    .locals 11

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/util/HashMap;

    .line 5
    .line 6
    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    .line 7
    .line 8
    .line 9
    const-class v1, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;

    .line 10
    .line 11
    invoke-virtual {p0, p1, p2, v1}, Landroid/text/SpannableStringBuilder;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    check-cast v1, [Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;

    .line 19
    .line 20
    array-length v2, v1

    .line 21
    const/4 v3, 0x0

    .line 22
    move v4, v3

    .line 23
    :goto_0
    const/4 v5, 0x4

    .line 24
    const/16 v6, 0xa

    .line 25
    .line 26
    if-ge v4, v2, :cond_3

    .line 27
    .line 28
    aget-object v7, v1, v4

    .line 29
    .line 30
    invoke-virtual {p0, v7}, Landroid/text/SpannableStringBuilder;->getSpanStart(Ljava/lang/Object;)I

    .line 31
    .line 32
    .line 33
    move-result v8

    .line 34
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->getLineHeight()F

    .line 35
    .line 36
    .line 37
    move-result v9

    .line 38
    const/4 v10, 0x0

    .line 39
    cmpg-float v9, v9, v10

    .line 40
    .line 41
    if-lez v9, :cond_2

    .line 42
    .line 43
    if-lt v8, p1, :cond_2

    .line 44
    .line 45
    if-ge v8, p2, :cond_2

    .line 46
    .line 47
    add-int/lit8 v8, v8, -0x1

    .line 48
    .line 49
    invoke-static {p0, v6, v8, v5}, Lrq2;->z(Ljava/lang/CharSequence;CII)I

    .line 50
    .line 51
    .line 52
    move-result v5

    .line 53
    if-ge v5, p1, :cond_0

    .line 54
    .line 55
    move v5, p1

    .line 56
    goto :goto_1

    .line 57
    :cond_0
    add-int/lit8 v5, v5, 0x1

    .line 58
    .line 59
    :goto_1
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 60
    .line 61
    .line 62
    move-result-object v6

    .line 63
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 64
    .line 65
    .line 66
    move-result-object v5

    .line 67
    invoke-virtual {v0, v5}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 68
    .line 69
    .line 70
    move-result-object v5

    .line 71
    check-cast v5, Ljava/lang/Float;

    .line 72
    .line 73
    if-eqz v5, :cond_1

    .line 74
    .line 75
    invoke-virtual {v5}, Ljava/lang/Float;->floatValue()F

    .line 76
    .line 77
    .line 78
    move-result v10

    .line 79
    :cond_1
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->getLineHeight()F

    .line 80
    .line 81
    .line 82
    move-result v5

    .line 83
    invoke-static {v10, v5}, Ljava/lang/Math;->max(FF)F

    .line 84
    .line 85
    .line 86
    move-result v5

    .line 87
    invoke-static {v5}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 88
    .line 89
    .line 90
    move-result-object v5

    .line 91
    invoke-virtual {v0, v6, v5}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 92
    .line 93
    .line 94
    :cond_2
    add-int/lit8 v4, v4, 0x1

    .line 95
    .line 96
    goto :goto_0

    .line 97
    :cond_3
    invoke-virtual {v0}, Ljava/util/HashMap;->entrySet()Ljava/util/Set;

    .line 98
    .line 99
    .line 100
    move-result-object p1

    .line 101
    invoke-interface {p1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 102
    .line 103
    .line 104
    move-result-object p1

    .line 105
    :cond_4
    :goto_2
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 106
    .line 107
    .line 108
    move-result v0

    .line 109
    if-eqz v0, :cond_8

    .line 110
    .line 111
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 112
    .line 113
    .line 114
    move-result-object v0

    .line 115
    check-cast v0, Ljava/util/Map$Entry;

    .line 116
    .line 117
    invoke-interface {v0}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 118
    .line 119
    .line 120
    move-result-object v1

    .line 121
    check-cast v1, Ljava/lang/Number;

    .line 122
    .line 123
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 124
    .line 125
    .line 126
    move-result v1

    .line 127
    invoke-interface {v0}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 128
    .line 129
    .line 130
    move-result-object v0

    .line 131
    check-cast v0, Ljava/lang/Number;

    .line 132
    .line 133
    invoke-virtual {v0}, Ljava/lang/Number;->floatValue()F

    .line 134
    .line 135
    .line 136
    move-result v0

    .line 137
    invoke-static {p0, v6, v1, v5}, Lrq2;->u(Ljava/lang/CharSequence;CII)I

    .line 138
    .line 139
    .line 140
    move-result v2

    .line 141
    if-ltz v2, :cond_5

    .line 142
    .line 143
    if-ge v2, p2, :cond_5

    .line 144
    .line 145
    add-int/lit8 v2, v2, 0x1

    .line 146
    .line 147
    goto :goto_3

    .line 148
    :cond_5
    move v2, p2

    .line 149
    :goto_3
    const-class v4, Lcom/swmansion/enriched/markdown/utils/text/span/LinkPillLineHeightSpan;

    .line 150
    .line 151
    invoke-virtual {p0, v1, v2, v4}, Landroid/text/SpannableStringBuilder;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 152
    .line 153
    .line 154
    move-result-object v4

    .line 155
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 156
    .line 157
    .line 158
    array-length v7, v4

    .line 159
    move v8, v3

    .line 160
    :goto_4
    if-ge v8, v7, :cond_7

    .line 161
    .line 162
    aget-object v9, v4, v8

    .line 163
    .line 164
    check-cast v9, Lcom/swmansion/enriched/markdown/utils/text/span/LinkPillLineHeightSpan;

    .line 165
    .line 166
    invoke-virtual {p0, v9}, Landroid/text/SpannableStringBuilder;->getSpanStart(Ljava/lang/Object;)I

    .line 167
    .line 168
    .line 169
    move-result v10

    .line 170
    if-gt v10, v1, :cond_6

    .line 171
    .line 172
    invoke-virtual {p0, v9}, Landroid/text/SpannableStringBuilder;->getSpanEnd(Ljava/lang/Object;)I

    .line 173
    .line 174
    .line 175
    move-result v9

    .line 176
    if-gt v9, v1, :cond_4

    .line 177
    .line 178
    :cond_6
    add-int/lit8 v8, v8, 0x1

    .line 179
    .line 180
    goto :goto_4

    .line 181
    :cond_7
    new-instance v4, Lcom/swmansion/enriched/markdown/utils/text/span/LinkPillLineHeightSpan;

    .line 182
    .line 183
    invoke-direct {v4, v0}, Lcom/swmansion/enriched/markdown/utils/text/span/LinkPillLineHeightSpan;-><init>(F)V

    .line 184
    .line 185
    .line 186
    invoke-virtual {p0, v4, v1, v2, p3}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 187
    .line 188
    .line 189
    goto :goto_2

    .line 190
    :cond_8
    return-void
.end method

.method public static synthetic applyLinkPillLineHeight$default(Landroid/text/SpannableStringBuilder;IIIILjava/lang/Object;)V
    .locals 0

    .line 1
    and-int/lit8 p4, p4, 0x8

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    const/16 p3, 0x21

    .line 6
    .line 7
    :cond_0
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/utils/text/span/BlockSpacingKt;->applyLinkPillLineHeight(Landroid/text/SpannableStringBuilder;III)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public static final applyMarginBottom(Landroid/text/SpannableStringBuilder;F)V
    .locals 3

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Landroid/text/SpannableStringBuilder;->length()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    const-string v1, "\n"

    .line 9
    .line 10
    invoke-virtual {p0, v1}, Landroid/text/SpannableStringBuilder;->append(Ljava/lang/CharSequence;)Landroid/text/SpannableStringBuilder;

    .line 11
    .line 12
    .line 13
    new-instance v1, Lcom/swmansion/enriched/markdown/spans/MarginBottomSpan;

    .line 14
    .line 15
    invoke-direct {v1, p1}, Lcom/swmansion/enriched/markdown/spans/MarginBottomSpan;-><init>(F)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {p0}, Landroid/text/SpannableStringBuilder;->length()I

    .line 19
    .line 20
    .line 21
    move-result p1

    .line 22
    const/16 v2, 0x21

    .line 23
    .line 24
    invoke-virtual {p0, v1, v0, p1, v2}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method public static final applyMarginTop(Landroid/text/SpannableStringBuilder;IF)V
    .locals 2

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    cmpg-float v0, p2, v0

    .line 6
    .line 7
    if-lez v0, :cond_0

    .line 8
    .line 9
    if-lez p1, :cond_0

    .line 10
    .line 11
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-eqz v0, :cond_0

    .line 16
    .line 17
    const-string v0, "\n"

    .line 18
    .line 19
    invoke-virtual {p0, p1, v0}, Landroid/text/SpannableStringBuilder;->insert(ILjava/lang/CharSequence;)Landroid/text/SpannableStringBuilder;

    .line 20
    .line 21
    .line 22
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/MarginBottomSpan;

    .line 23
    .line 24
    invoke-direct {v0, p2}, Lcom/swmansion/enriched/markdown/spans/MarginBottomSpan;-><init>(F)V

    .line 25
    .line 26
    .line 27
    add-int/lit8 p2, p1, 0x1

    .line 28
    .line 29
    const/16 v1, 0x21

    .line 30
    .line 31
    invoke-virtual {p0, v0, p1, p2, v1}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 32
    .line 33
    .line 34
    :cond_0
    return-void
.end method

.method public static final createLineHeightSpan(F)Landroid/text/style/LineHeightSpan;
    .locals 1

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/LineHeightSpan;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/swmansion/enriched/markdown/spans/LineHeightSpan;-><init>(F)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method
