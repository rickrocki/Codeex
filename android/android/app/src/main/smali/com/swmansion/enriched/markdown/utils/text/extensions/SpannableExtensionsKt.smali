.class public final Lcom/swmansion/enriched/markdown/utils/text/extensions/SpannableExtensionsKt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final isInlineImage(Landroid/text/SpannableStringBuilder;)Z
    .locals 2

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    const/4 v1, 0x0

    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    return v1

    .line 12
    :cond_0
    invoke-static {p0}, Lrq2;->y(Ljava/lang/CharSequence;)C

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    const/16 v0, 0xa

    .line 17
    .line 18
    if-eq p0, v0, :cond_1

    .line 19
    .line 20
    const/16 v0, 0x200b

    .line 21
    .line 22
    if-eq p0, v0, :cond_1

    .line 23
    .line 24
    const/4 p0, 0x1

    .line 25
    return p0

    .line 26
    :cond_1
    return v1
.end method

.method public static final replaceMathSpansWithPlaceholders(Landroid/text/Spannable;Landroid/content/Context;)V
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    :try_start_0
    const-class v1, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;

    .line 10
    .line 11
    sget v2, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->W:I

    .line 12
    .line 13
    const-class v2, Lcom/swmansion/enriched/markdown/spans/MathInlinePlaceholderSpan;

    .line 14
    .line 15
    sget v3, Lcom/swmansion/enriched/markdown/spans/MathInlinePlaceholderSpan;->W:I

    .line 16
    .line 17
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 18
    .line 19
    .line 20
    move-result v3

    .line 21
    const/4 v4, 0x0

    .line 22
    invoke-interface {v0, v4, v3, v1}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v3

    .line 26
    if-eqz v3, :cond_3

    .line 27
    .line 28
    array-length v5, v3

    .line 29
    if-eqz v5, :cond_3

    .line 30
    .line 31
    const-string v5, "fontSize"

    .line 32
    .line 33
    invoke-virtual {v1, v5}, Ljava/lang/Class;->getDeclaredField(Ljava/lang/String;)Ljava/lang/reflect/Field;

    .line 34
    .line 35
    .line 36
    move-result-object v5

    .line 37
    const/4 v6, 0x1

    .line 38
    invoke-virtual {v5, v6}, Ljava/lang/reflect/AccessibleObject;->setAccessible(Z)V

    .line 39
    .line 40
    .line 41
    const-string v7, "latex"

    .line 42
    .line 43
    invoke-virtual {v1, v7}, Ljava/lang/Class;->getDeclaredField(Ljava/lang/String;)Ljava/lang/reflect/Field;

    .line 44
    .line 45
    .line 46
    move-result-object v1

    .line 47
    invoke-virtual {v1, v6}, Ljava/lang/reflect/AccessibleObject;->setAccessible(Z)V

    .line 48
    .line 49
    .line 50
    new-instance v6, Ljava/util/ArrayList;

    .line 51
    .line 52
    array-length v7, v3

    .line 53
    invoke-direct {v6, v7}, Ljava/util/ArrayList;-><init>(I)V

    .line 54
    .line 55
    .line 56
    array-length v7, v3

    .line 57
    move v8, v4

    .line 58
    :goto_0
    if-ge v8, v7, :cond_0

    .line 59
    .line 60
    aget-object v9, v3, v8

    .line 61
    .line 62
    new-instance v10, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;

    .line 63
    .line 64
    invoke-virtual {v5, v9}, Ljava/lang/reflect/Field;->getFloat(Ljava/lang/Object;)F

    .line 65
    .line 66
    .line 67
    move-result v11

    .line 68
    invoke-virtual {v1, v9}, Ljava/lang/reflect/Field;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 69
    .line 70
    .line 71
    move-result-object v9

    .line 72
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 73
    .line 74
    .line 75
    move-object v12, v9

    .line 76
    check-cast v12, Ljava/lang/String;

    .line 77
    .line 78
    const/4 v14, 0x4

    .line 79
    const/4 v15, 0x0

    .line 80
    const/4 v13, 0x0

    .line 81
    invoke-direct/range {v10 .. v15}, Lcom/swmansion/enriched/markdown/spans/MathMeasureRequest;-><init>(FLjava/lang/String;Lcom/swmansion/enriched/markdown/spans/MathRenderMode;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 82
    .line 83
    .line 84
    invoke-interface {v6, v10}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 85
    .line 86
    .line 87
    add-int/lit8 v8, v8, 0x1

    .line 88
    .line 89
    goto :goto_0

    .line 90
    :cond_0
    const-class v1, Lcom/swmansion/enriched/markdown/spans/MathMeasureHelper;

    .line 91
    .line 92
    sget-object v5, Lcom/swmansion/enriched/markdown/spans/MathMeasureHelper;->INSTANCE:Lcom/swmansion/enriched/markdown/spans/MathMeasureHelper;

    .line 93
    .line 94
    const-string v5, "measure"

    .line 95
    .line 96
    const-class v7, Landroid/content/Context;

    .line 97
    .line 98
    const-class v8, Ljava/util/List;

    .line 99
    .line 100
    filled-new-array {v7, v8}, [Ljava/lang/Class;

    .line 101
    .line 102
    .line 103
    move-result-object v7

    .line 104
    invoke-virtual {v1, v5, v7}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 105
    .line 106
    .line 107
    move-result-object v1

    .line 108
    move-object/from16 v5, p1

    .line 109
    .line 110
    filled-new-array {v5, v6}, [Ljava/lang/Object;

    .line 111
    .line 112
    .line 113
    move-result-object v5

    .line 114
    const/4 v6, 0x0

    .line 115
    invoke-virtual {v1, v6, v5}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 116
    .line 117
    .line 118
    move-result-object v1

    .line 119
    instance-of v5, v1, Ljava/util/List;

    .line 120
    .line 121
    if-eqz v5, :cond_1

    .line 122
    .line 123
    move-object v6, v1

    .line 124
    check-cast v6, Ljava/util/List;

    .line 125
    .line 126
    :cond_1
    if-eqz v6, :cond_3

    .line 127
    .line 128
    const-class v1, Lcom/swmansion/enriched/markdown/spans/MathMetrics;

    .line 129
    .line 130
    filled-new-array {v1}, [Ljava/lang/Class;

    .line 131
    .line 132
    .line 133
    move-result-object v1

    .line 134
    invoke-virtual {v2, v1}, Ljava/lang/Class;->getConstructor([Ljava/lang/Class;)Ljava/lang/reflect/Constructor;

    .line 135
    .line 136
    .line 137
    move-result-object v1

    .line 138
    array-length v2, v3

    .line 139
    move v5, v4

    .line 140
    :goto_1
    if-ge v4, v2, :cond_3

    .line 141
    .line 142
    aget-object v7, v3, v4

    .line 143
    .line 144
    add-int/lit8 v8, v5, 0x1

    .line 145
    .line 146
    invoke-static {v5, v6}, Lp20;->B(ILjava/util/List;)Ljava/lang/Object;

    .line 147
    .line 148
    .line 149
    move-result-object v5

    .line 150
    check-cast v5, Lcom/swmansion/enriched/markdown/spans/MathMetrics;

    .line 151
    .line 152
    if-eqz v5, :cond_2

    .line 153
    .line 154
    invoke-interface {v0, v7}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 155
    .line 156
    .line 157
    move-result v9

    .line 158
    invoke-interface {v0, v7}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 159
    .line 160
    .line 161
    move-result v10

    .line 162
    invoke-interface {v0, v7}, Landroid/text/Spanned;->getSpanFlags(Ljava/lang/Object;)I

    .line 163
    .line 164
    .line 165
    move-result v11

    .line 166
    const/4 v12, -0x1

    .line 167
    if-eq v9, v12, :cond_2

    .line 168
    .line 169
    if-eq v10, v12, :cond_2

    .line 170
    .line 171
    invoke-interface {v0, v7}, Landroid/text/Spannable;->removeSpan(Ljava/lang/Object;)V

    .line 172
    .line 173
    .line 174
    filled-new-array {v5}, [Ljava/lang/Object;

    .line 175
    .line 176
    .line 177
    move-result-object v5

    .line 178
    invoke-virtual {v1, v5}, Ljava/lang/reflect/Constructor;->newInstance([Ljava/lang/Object;)Ljava/lang/Object;

    .line 179
    .line 180
    .line 181
    move-result-object v5

    .line 182
    invoke-interface {v0, v5, v9, v10, v11}, Landroid/text/Spannable;->setSpan(Ljava/lang/Object;III)V
    :try_end_0
    .catch Ljava/lang/ClassNotFoundException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 183
    .line 184
    .line 185
    :cond_2
    add-int/lit8 v4, v4, 0x1

    .line 186
    .line 187
    move v5, v8

    .line 188
    goto :goto_1

    .line 189
    :catch_0
    move-exception v0

    .line 190
    const-string v1, "MathSpan"

    .line 191
    .line 192
    const-string v2, "Failed to replace math spans"

    .line 193
    .line 194
    invoke-static {v1, v2, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 195
    .line 196
    .line 197
    :catch_1
    :cond_3
    return-void
.end method
