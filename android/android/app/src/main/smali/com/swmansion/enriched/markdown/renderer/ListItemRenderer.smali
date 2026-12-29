.class public final Lcom/swmansion/enriched/markdown/renderer/ListItemRenderer;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/renderer/NodeRenderer;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/renderer/ListItemRenderer$WhenMappings;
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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/ListItemRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 8
    .line 9
    return-void
.end method

.method private final applyCheckedDecorations(Landroid/text/SpannableStringBuilder;III)V
    .locals 9

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/ListItemRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/RendererConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTaskListStyle()Lcom/swmansion/enriched/markdown/styles/TaskListStyle;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->getCheckedTextColor()I

    .line 12
    .line 13
    .line 14
    move-result v5

    .line 15
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->getCheckedStrikethrough()Z

    .line 16
    .line 17
    .line 18
    move-result v6

    .line 19
    if-nez v5, :cond_0

    .line 20
    .line 21
    if-eqz v6, :cond_6

    .line 22
    .line 23
    :cond_0
    const-class v0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 24
    .line 25
    invoke-virtual {p1, p2, p3, v0}, Landroid/text/SpannableStringBuilder;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 30
    .line 31
    .line 32
    new-instance v1, Ljava/util/ArrayList;

    .line 33
    .line 34
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 35
    .line 36
    .line 37
    array-length v2, v0

    .line 38
    const/4 v3, 0x0

    .line 39
    move v4, v3

    .line 40
    :goto_0
    if-ge v4, v2, :cond_2

    .line 41
    .line 42
    aget-object v7, v0, v4

    .line 43
    .line 44
    move-object v8, v7

    .line 45
    check-cast v8, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 46
    .line 47
    invoke-virtual {v8}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getDepth()I

    .line 48
    .line 49
    .line 50
    move-result v8

    .line 51
    if-le v8, p4, :cond_1

    .line 52
    .line 53
    invoke-virtual {v1, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 54
    .line 55
    .line 56
    :cond_1
    add-int/lit8 v4, v4, 0x1

    .line 57
    .line 58
    goto :goto_0

    .line 59
    :cond_2
    const-class p4, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;

    .line 60
    .line 61
    invoke-virtual {p1, p2, p3, p4}, Landroid/text/SpannableStringBuilder;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    move-result-object p4

    .line 65
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 66
    .line 67
    .line 68
    invoke-static {p4}, Lbb;->E([Ljava/lang/Object;)Ljava/util/List;

    .line 69
    .line 70
    .line 71
    move-result-object p4

    .line 72
    invoke-static {v1, p4}, Lp20;->K(Ljava/util/Collection;Ljava/lang/Iterable;)Ljava/util/ArrayList;

    .line 73
    .line 74
    .line 75
    move-result-object p4

    .line 76
    new-instance v0, Ljava/util/ArrayList;

    .line 77
    .line 78
    const/16 v1, 0xa

    .line 79
    .line 80
    invoke-static {p4, v1}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 81
    .line 82
    .line 83
    move-result v1

    .line 84
    invoke-direct {v0, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 85
    .line 86
    .line 87
    invoke-virtual {p4}, Ljava/util/ArrayList;->size()I

    .line 88
    .line 89
    .line 90
    move-result v1

    .line 91
    :goto_1
    if-ge v3, v1, :cond_3

    .line 92
    .line 93
    invoke-virtual {p4, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    move-result-object v2

    .line 97
    add-int/lit8 v3, v3, 0x1

    .line 98
    .line 99
    invoke-virtual {p1, v2}, Landroid/text/SpannableStringBuilder;->getSpanStart(Ljava/lang/Object;)I

    .line 100
    .line 101
    .line 102
    move-result v4

    .line 103
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 104
    .line 105
    .line 106
    move-result-object v4

    .line 107
    invoke-virtual {p1, v2}, Landroid/text/SpannableStringBuilder;->getSpanEnd(Ljava/lang/Object;)I

    .line 108
    .line 109
    .line 110
    move-result v2

    .line 111
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 112
    .line 113
    .line 114
    move-result-object v2

    .line 115
    new-instance v7, Li12;

    .line 116
    .line 117
    invoke-direct {v7, v4, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 118
    .line 119
    .line 120
    invoke-virtual {v0, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 121
    .line 122
    .line 123
    goto :goto_1

    .line 124
    :cond_3
    new-instance p4, Lcom/swmansion/enriched/markdown/renderer/ListItemRenderer$applyCheckedDecorations$$inlined$sortedBy$1;

    .line 125
    .line 126
    invoke-direct {p4}, Lcom/swmansion/enriched/markdown/renderer/ListItemRenderer$applyCheckedDecorations$$inlined$sortedBy$1;-><init>()V

    .line 127
    .line 128
    .line 129
    invoke-static {v0, p4}, Lp20;->Q(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/util/List;

    .line 130
    .line 131
    .line 132
    move-result-object p4

    .line 133
    invoke-interface {p4}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 134
    .line 135
    .line 136
    move-result-object p4

    .line 137
    move v3, p2

    .line 138
    :goto_2
    invoke-interface {p4}, Ljava/util/Iterator;->hasNext()Z

    .line 139
    .line 140
    .line 141
    move-result p2

    .line 142
    if-eqz p2, :cond_5

    .line 143
    .line 144
    invoke-interface {p4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 145
    .line 146
    .line 147
    move-result-object p2

    .line 148
    check-cast p2, Li12;

    .line 149
    .line 150
    iget-object v0, p2, Li12;->W:Ljava/lang/Object;

    .line 151
    .line 152
    check-cast v0, Ljava/lang/Number;

    .line 153
    .line 154
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 155
    .line 156
    .line 157
    move-result v4

    .line 158
    iget-object p2, p2, Li12;->X:Ljava/lang/Object;

    .line 159
    .line 160
    check-cast p2, Ljava/lang/Number;

    .line 161
    .line 162
    invoke-virtual {p2}, Ljava/lang/Number;->intValue()I

    .line 163
    .line 164
    .line 165
    move-result p2

    .line 166
    move-object v1, p0

    .line 167
    move-object v2, p1

    .line 168
    if-le v4, v3, :cond_4

    .line 169
    .line 170
    invoke-direct/range {v1 .. v6}, Lcom/swmansion/enriched/markdown/renderer/ListItemRenderer;->applySpans(Landroid/text/SpannableStringBuilder;IIIZ)V

    .line 171
    .line 172
    .line 173
    :cond_4
    invoke-static {v3, p2}, Ljava/lang/Math;->max(II)I

    .line 174
    .line 175
    .line 176
    move-result v3

    .line 177
    move-object p0, v1

    .line 178
    move-object p1, v2

    .line 179
    goto :goto_2

    .line 180
    :cond_5
    move-object v1, p0

    .line 181
    move-object v2, p1

    .line 182
    if-ge v3, p3, :cond_6

    .line 183
    .line 184
    move v4, p3

    .line 185
    invoke-direct/range {v1 .. v6}, Lcom/swmansion/enriched/markdown/renderer/ListItemRenderer;->applySpans(Landroid/text/SpannableStringBuilder;IIIZ)V

    .line 186
    .line 187
    .line 188
    :cond_6
    return-void
.end method

.method private final applySpans(Landroid/text/SpannableStringBuilder;IIIZ)V
    .locals 1

    .line 1
    const/16 p0, 0x21

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    new-instance v0, Landroid/text/style/ForegroundColorSpan;

    .line 6
    .line 7
    invoke-direct {v0, p4}, Landroid/text/style/ForegroundColorSpan;-><init>(I)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {p1, v0, p2, p3, p0}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 11
    .line 12
    .line 13
    :cond_0
    if-eqz p5, :cond_1

    .line 14
    .line 15
    new-instance p4, Landroid/text/style/StrikethroughSpan;

    .line 16
    .line 17
    invoke-direct {p4}, Landroid/text/style/StrikethroughSpan;-><init>()V

    .line 18
    .line 19
    .line 20
    invoke-virtual {p1, p4, p2, p3, p0}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 21
    .line 22
    .line 23
    :cond_1
    return-void
.end method

.method private static final render$makeSpan(ZLcom/swmansion/enriched/markdown/renderer/ListItemRenderer;Lcom/swmansion/enriched/markdown/styles/ListStyle;ILcom/swmansion/enriched/markdown/renderer/RendererFactory;IZLcom/swmansion/enriched/markdown/renderer/BlockStyleContext;Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;Z)Lcom/swmansion/enriched/markdown/spans/BaseListSpan;
    .locals 12

    .line 1
    if-eqz p0, :cond_0

    .line 2
    .line 3
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 4
    .line 5
    iget-object p0, p1, Lcom/swmansion/enriched/markdown/renderer/ListItemRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 6
    .line 7
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/RendererConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTaskListStyle()Lcom/swmansion/enriched/markdown/styles/TaskListStyle;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    invoke-virtual/range {p4 .. p4}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getContext()Landroid/content/Context;

    .line 16
    .line 17
    .line 18
    move-result-object v4

    .line 19
    invoke-virtual/range {p4 .. p4}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getStyleCache()Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 20
    .line 21
    .line 22
    move-result-object v5

    .line 23
    invoke-virtual/range {p7 .. p7}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getAncestorMarkerOffset()F

    .line 24
    .line 25
    .line 26
    move-result v9

    .line 27
    invoke-virtual/range {p7 .. p7}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getListMarkerExtra()F

    .line 28
    .line 29
    .line 30
    move-result v10

    .line 31
    invoke-virtual/range {p7 .. p7}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getListItemMarkerWidth()Ljava/lang/Float;

    .line 32
    .line 33
    .line 34
    move-result-object v11

    .line 35
    move-object v2, p2

    .line 36
    move v3, p3

    .line 37
    move/from16 v6, p5

    .line 38
    .line 39
    move/from16 v7, p6

    .line 40
    .line 41
    move/from16 v8, p9

    .line 42
    .line 43
    invoke-direct/range {v0 .. v11}, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;-><init>(Lcom/swmansion/enriched/markdown/styles/TaskListStyle;Lcom/swmansion/enriched/markdown/styles/ListStyle;ILandroid/content/Context;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;IZZFFLjava/lang/Float;)V

    .line 44
    .line 45
    .line 46
    return-object v0

    .line 47
    :cond_0
    sget-object p0, Lcom/swmansion/enriched/markdown/renderer/ListItemRenderer$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 48
    .line 49
    invoke-virtual/range {p8 .. p8}, Ljava/lang/Enum;->ordinal()I

    .line 50
    .line 51
    .line 52
    move-result p1

    .line 53
    aget p0, p0, p1

    .line 54
    .line 55
    const/4 p1, 0x1

    .line 56
    if-eq p0, p1, :cond_2

    .line 57
    .line 58
    const/4 p1, 0x2

    .line 59
    if-ne p0, p1, :cond_1

    .line 60
    .line 61
    new-instance v1, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;

    .line 62
    .line 63
    invoke-virtual/range {p4 .. p4}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getContext()Landroid/content/Context;

    .line 64
    .line 65
    .line 66
    move-result-object v4

    .line 67
    invoke-virtual/range {p4 .. p4}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getStyleCache()Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 68
    .line 69
    .line 70
    move-result-object v5

    .line 71
    invoke-virtual/range {p7 .. p7}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getListMarkerExtra()F

    .line 72
    .line 73
    .line 74
    move-result v7

    .line 75
    invoke-virtual/range {p7 .. p7}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getAncestorMarkerOffset()F

    .line 76
    .line 77
    .line 78
    move-result v8

    .line 79
    invoke-virtual/range {p7 .. p7}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getListItemMarkerWidth()Ljava/lang/Float;

    .line 80
    .line 81
    .line 82
    move-result-object v9

    .line 83
    move-object v2, p2

    .line 84
    move v3, p3

    .line 85
    move/from16 v6, p9

    .line 86
    .line 87
    invoke-direct/range {v1 .. v9}, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;-><init>(Lcom/swmansion/enriched/markdown/styles/ListStyle;ILandroid/content/Context;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;ZFFLjava/lang/Float;)V

    .line 88
    .line 89
    .line 90
    invoke-virtual/range {p7 .. p7}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getListItemNumber()I

    .line 91
    .line 92
    .line 93
    move-result p0

    .line 94
    invoke-virtual {v1, p0}, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;->setItemNumber(I)V

    .line 95
    .line 96
    .line 97
    return-object v1

    .line 98
    :cond_1
    invoke-static/range {p8 .. p8}, Loy3;->c(Ljava/lang/Object;)V

    .line 99
    .line 100
    .line 101
    const/4 p0, 0x0

    .line 102
    throw p0

    .line 103
    :cond_2
    new-instance v1, Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan;

    .line 104
    .line 105
    invoke-virtual/range {p4 .. p4}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getContext()Landroid/content/Context;

    .line 106
    .line 107
    .line 108
    move-result-object v4

    .line 109
    invoke-virtual/range {p4 .. p4}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getStyleCache()Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 110
    .line 111
    .line 112
    move-result-object v5

    .line 113
    invoke-virtual/range {p7 .. p7}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getAncestorMarkerOffset()F

    .line 114
    .line 115
    .line 116
    move-result v7

    .line 117
    invoke-virtual/range {p7 .. p7}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getListItemMarkerWidth()Ljava/lang/Float;

    .line 118
    .line 119
    .line 120
    move-result-object v8

    .line 121
    move-object v2, p2

    .line 122
    move v3, p3

    .line 123
    move/from16 v6, p9

    .line 124
    .line 125
    invoke-direct/range {v1 .. v8}, Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan;-><init>(Lcom/swmansion/enriched/markdown/styles/ListStyle;ILandroid/content/Context;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;ZFLjava/lang/Float;)V

    .line 126
    .line 127
    .line 128
    return-object v1
.end method


# virtual methods
.method public render(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Landroid/text/SpannableStringBuilder;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/renderer/RendererFactory;)V
    .locals 23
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
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v10, p2

    .line 4
    .line 5
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    invoke-virtual/range {p5 .. p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    invoke-virtual/range {p5 .. p5}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getBlockStyleContext()Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 15
    .line 16
    .line 17
    move-result-object v7

    .line 18
    invoke-virtual {v10}, Landroid/text/SpannableStringBuilder;->length()I

    .line 19
    .line 20
    .line 21
    move-result v11

    .line 22
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getListType()Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;

    .line 23
    .line 24
    .line 25
    move-result-object v8

    .line 26
    if-eqz v8, :cond_11

    .line 27
    .line 28
    invoke-virtual/range {p1 .. p1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getAttributes()Ljava/util/Map;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    const-string v2, "isTask"

    .line 33
    .line 34
    invoke-interface {v0, v2}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    move-result-object v0

    .line 38
    const-string v2, "true"

    .line 39
    .line 40
    invoke-static {v0, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 41
    .line 42
    .line 43
    move-result v0

    .line 44
    const/4 v12, 0x0

    .line 45
    const/4 v13, 0x1

    .line 46
    if-eqz v0, :cond_0

    .line 47
    .line 48
    invoke-virtual/range {p1 .. p1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getAttributes()Ljava/util/Map;

    .line 49
    .line 50
    .line 51
    move-result-object v3

    .line 52
    const-string v4, "taskChecked"

    .line 53
    .line 54
    invoke-interface {v3, v4}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 55
    .line 56
    .line 57
    move-result-object v3

    .line 58
    invoke-static {v3, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 59
    .line 60
    .line 61
    move-result v2

    .line 62
    if-eqz v2, :cond_0

    .line 63
    .line 64
    move v6, v13

    .line 65
    goto :goto_0

    .line 66
    :cond_0
    move v6, v12

    .line 67
    :goto_0
    sget-object v2, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;->ORDERED:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;

    .line 68
    .line 69
    if-ne v8, v2, :cond_1

    .line 70
    .line 71
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->incrementListItemNumber()V

    .line 72
    .line 73
    .line 74
    :cond_1
    if-eqz v0, :cond_2

    .line 75
    .line 76
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getTaskItemCount()I

    .line 77
    .line 78
    .line 79
    move-result v2

    .line 80
    add-int/lit8 v3, v2, 0x1

    .line 81
    .line 82
    invoke-virtual {v7, v3}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setTaskItemCount(I)V

    .line 83
    .line 84
    .line 85
    :goto_1
    move v5, v2

    .line 86
    goto :goto_2

    .line 87
    :cond_2
    const/4 v2, -0x1

    .line 88
    goto :goto_1

    .line 89
    :goto_2
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getListDepth()I

    .line 90
    .line 91
    .line 92
    move-result v2

    .line 93
    add-int/lit8 v3, v2, -0x1

    .line 94
    .line 95
    iget-object v2, v1, Lcom/swmansion/enriched/markdown/renderer/ListItemRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 96
    .line 97
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/renderer/RendererConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 98
    .line 99
    .line 100
    move-result-object v2

    .line 101
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getListStyle()Lcom/swmansion/enriched/markdown/styles/ListStyle;

    .line 102
    .line 103
    .line 104
    move-result-object v2

    .line 105
    const/4 v9, 0x1

    .line 106
    move-object/from16 v4, p5

    .line 107
    .line 108
    invoke-static/range {v0 .. v9}, Lcom/swmansion/enriched/markdown/renderer/ListItemRenderer;->render$makeSpan(ZLcom/swmansion/enriched/markdown/renderer/ListItemRenderer;Lcom/swmansion/enriched/markdown/styles/ListStyle;ILcom/swmansion/enriched/markdown/renderer/RendererFactory;IZLcom/swmansion/enriched/markdown/renderer/BlockStyleContext;Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;Z)Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 109
    .line 110
    .line 111
    move-result-object v14

    .line 112
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getListItemMarkerExtra()F

    .line 113
    .line 114
    .line 115
    move-result v1

    .line 116
    invoke-virtual {v14}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getMarkerExtraWidth$com_dsh_mobile_react_native_enriched_markdown_release()F

    .line 117
    .line 118
    .line 119
    move-result v4

    .line 120
    invoke-virtual {v7, v4}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setListItemMarkerExtra(F)V

    .line 121
    .line 122
    .line 123
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getListItemMarkerWidth()Ljava/lang/Float;

    .line 124
    .line 125
    .line 126
    move-result-object v4

    .line 127
    invoke-virtual {v14}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getBaselineMarkerWidth$com_dsh_mobile_react_native_enriched_markdown_release()F

    .line 128
    .line 129
    .line 130
    move-result v9

    .line 131
    invoke-static {v9}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 132
    .line 133
    .line 134
    move-result-object v9

    .line 135
    invoke-virtual {v7, v9}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setListItemMarkerWidth(Ljava/lang/Float;)V

    .line 136
    .line 137
    .line 138
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getAccumulatedIndent()I

    .line 139
    .line 140
    .line 141
    move-result v9

    .line 142
    invoke-virtual {v14, v12}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getLeadingMargin(Z)I

    .line 143
    .line 144
    .line 145
    move-result v15

    .line 146
    add-int/2addr v15, v9

    .line 147
    invoke-virtual {v7, v15}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setAccumulatedIndent(I)V

    .line 148
    .line 149
    .line 150
    move-object/from16 v15, p1

    .line 151
    .line 152
    move-object/from16 v12, p3

    .line 153
    .line 154
    move-object/from16 v13, p4

    .line 155
    .line 156
    move/from16 v17, v0

    .line 157
    .line 158
    move-object/from16 v0, p5

    .line 159
    .line 160
    :try_start_0
    invoke-virtual {v0, v15, v10, v12, v13}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->renderChildren(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Landroid/text/SpannableStringBuilder;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 161
    .line 162
    .line 163
    invoke-virtual {v7, v9}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setAccumulatedIndent(I)V

    .line 164
    .line 165
    .line 166
    invoke-virtual {v7, v1}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setListItemMarkerExtra(F)V

    .line 167
    .line 168
    .line 169
    invoke-virtual {v7, v4}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setListItemMarkerWidth(Ljava/lang/Float;)V

    .line 170
    .line 171
    .line 172
    invoke-virtual {v10}, Landroid/text/SpannableStringBuilder;->length()I

    .line 173
    .line 174
    .line 175
    move-result v1

    .line 176
    if-eq v1, v11, :cond_11

    .line 177
    .line 178
    invoke-interface {v10}, Ljava/lang/CharSequence;->length()I

    .line 179
    .line 180
    .line 181
    move-result v1

    .line 182
    invoke-interface {v10, v11, v1}, Ljava/lang/CharSequence;->subSequence(II)Ljava/lang/CharSequence;

    .line 183
    .line 184
    .line 185
    move-result-object v1

    .line 186
    invoke-virtual {v1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 187
    .line 188
    .line 189
    move-result-object v1

    .line 190
    invoke-static {v1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 191
    .line 192
    .line 193
    move-result v1

    .line 194
    if-nez v1, :cond_11

    .line 195
    .line 196
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getListItemStarts()Ljava/util/List;

    .line 197
    .line 198
    .line 199
    move-result-object v1

    .line 200
    invoke-static {v11}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 201
    .line 202
    .line 203
    move-result-object v4

    .line 204
    invoke-interface {v1, v4}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 205
    .line 206
    .line 207
    invoke-static {v10}, Lrq2;->y(Ljava/lang/CharSequence;)C

    .line 208
    .line 209
    .line 210
    move-result v1

    .line 211
    const/16 v4, 0xa

    .line 212
    .line 213
    if-eq v1, v4, :cond_3

    .line 214
    .line 215
    const-string v1, "\n"

    .line 216
    .line 217
    invoke-virtual {v10, v1}, Landroid/text/SpannableStringBuilder;->append(Ljava/lang/CharSequence;)Landroid/text/SpannableStringBuilder;

    .line 218
    .line 219
    .line 220
    :cond_3
    invoke-virtual {v10}, Landroid/text/SpannableStringBuilder;->length()I

    .line 221
    .line 222
    .line 223
    move-result v12

    .line 224
    move v1, v11

    .line 225
    :goto_3
    if-ge v1, v12, :cond_4

    .line 226
    .line 227
    invoke-virtual {v10, v1}, Landroid/text/SpannableStringBuilder;->charAt(I)C

    .line 228
    .line 229
    .line 230
    move-result v4

    .line 231
    invoke-static {v4}, Lcy3;->c(C)Z

    .line 232
    .line 233
    .line 234
    move-result v4

    .line 235
    if-eqz v4, :cond_4

    .line 236
    .line 237
    add-int/lit8 v1, v1, 0x1

    .line 238
    .line 239
    goto :goto_3

    .line 240
    :cond_4
    if-ne v1, v12, :cond_5

    .line 241
    .line 242
    move v13, v11

    .line 243
    goto :goto_4

    .line 244
    :cond_5
    move v13, v1

    .line 245
    :goto_4
    add-int/lit8 v15, v13, 0x1

    .line 246
    .line 247
    const-class v1, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;

    .line 248
    .line 249
    invoke-virtual {v10, v13, v15, v1}, Landroid/text/SpannableStringBuilder;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 250
    .line 251
    .line 252
    move-result-object v4

    .line 253
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 254
    .line 255
    .line 256
    array-length v4, v4

    .line 257
    if-nez v4, :cond_7

    .line 258
    .line 259
    const-class v4, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 260
    .line 261
    invoke-virtual {v10, v13, v15, v4}, Landroid/text/SpannableStringBuilder;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 262
    .line 263
    .line 264
    move-result-object v4

    .line 265
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 266
    .line 267
    .line 268
    array-length v9, v4

    .line 269
    const/4 v0, 0x0

    .line 270
    :goto_5
    if-ge v0, v9, :cond_6

    .line 271
    .line 272
    aget-object v18, v4, v0

    .line 273
    .line 274
    check-cast v18, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 275
    .line 276
    move/from16 p1, v0

    .line 277
    .line 278
    invoke-virtual/range {v18 .. v18}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getDepth()I

    .line 279
    .line 280
    .line 281
    move-result v0

    .line 282
    if-gt v0, v3, :cond_7

    .line 283
    .line 284
    add-int/lit8 v0, p1, 0x1

    .line 285
    .line 286
    goto :goto_5

    .line 287
    :cond_6
    const/16 v18, 0x1

    .line 288
    .line 289
    goto :goto_6

    .line 290
    :cond_7
    const/16 v18, 0x0

    .line 291
    .line 292
    :goto_6
    invoke-virtual {v10, v11, v12, v1}, Landroid/text/SpannableStringBuilder;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 293
    .line 294
    .line 295
    move-result-object v0

    .line 296
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 297
    .line 298
    .line 299
    new-instance v1, Ljava/util/ArrayList;

    .line 300
    .line 301
    array-length v4, v0

    .line 302
    invoke-direct {v1, v4}, Ljava/util/ArrayList;-><init>(I)V

    .line 303
    .line 304
    .line 305
    array-length v4, v0

    .line 306
    const/4 v9, 0x0

    .line 307
    :goto_7
    if-ge v9, v4, :cond_8

    .line 308
    .line 309
    aget-object v19, v0, v9

    .line 310
    .line 311
    move-object/from16 p1, v0

    .line 312
    .line 313
    move-object/from16 v0, v19

    .line 314
    .line 315
    check-cast v0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;

    .line 316
    .line 317
    invoke-virtual {v10, v0}, Landroid/text/SpannableStringBuilder;->getSpanStart(Ljava/lang/Object;)I

    .line 318
    .line 319
    .line 320
    move-result v19

    .line 321
    move-object/from16 v20, v2

    .line 322
    .line 323
    invoke-static/range {v19 .. v19}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 324
    .line 325
    .line 326
    move-result-object v2

    .line 327
    invoke-virtual {v10, v0}, Landroid/text/SpannableStringBuilder;->getSpanEnd(Ljava/lang/Object;)I

    .line 328
    .line 329
    .line 330
    move-result v0

    .line 331
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 332
    .line 333
    .line 334
    move-result-object v0

    .line 335
    move/from16 v19, v3

    .line 336
    .line 337
    new-instance v3, Li12;

    .line 338
    .line 339
    invoke-direct {v3, v2, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 340
    .line 341
    .line 342
    invoke-virtual {v1, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 343
    .line 344
    .line 345
    add-int/lit8 v9, v9, 0x1

    .line 346
    .line 347
    move-object/from16 v0, p1

    .line 348
    .line 349
    move/from16 v3, v19

    .line 350
    .line 351
    move-object/from16 v2, v20

    .line 352
    .line 353
    goto :goto_7

    .line 354
    :cond_8
    move-object/from16 v20, v2

    .line 355
    .line 356
    move/from16 v19, v3

    .line 357
    .line 358
    new-instance v0, Ljava/util/ArrayList;

    .line 359
    .line 360
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 361
    .line 362
    .line 363
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 364
    .line 365
    .line 366
    move-result v2

    .line 367
    const/4 v3, 0x0

    .line 368
    :goto_8
    if-ge v3, v2, :cond_a

    .line 369
    .line 370
    invoke-virtual {v1, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 371
    .line 372
    .line 373
    move-result-object v4

    .line 374
    add-int/lit8 v3, v3, 0x1

    .line 375
    .line 376
    move-object v9, v4

    .line 377
    check-cast v9, Li12;

    .line 378
    .line 379
    move-object/from16 p1, v1

    .line 380
    .line 381
    iget-object v1, v9, Li12;->W:Ljava/lang/Object;

    .line 382
    .line 383
    check-cast v1, Ljava/lang/Number;

    .line 384
    .line 385
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 386
    .line 387
    .line 388
    move-result v1

    .line 389
    iget-object v9, v9, Li12;->X:Ljava/lang/Object;

    .line 390
    .line 391
    check-cast v9, Ljava/lang/Number;

    .line 392
    .line 393
    invoke-virtual {v9}, Ljava/lang/Number;->intValue()I

    .line 394
    .line 395
    .line 396
    move-result v9

    .line 397
    if-ge v1, v9, :cond_9

    .line 398
    .line 399
    invoke-virtual {v0, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 400
    .line 401
    .line 402
    :cond_9
    move-object/from16 v1, p1

    .line 403
    .line 404
    goto :goto_8

    .line 405
    :cond_a
    new-instance v1, Lcom/swmansion/enriched/markdown/renderer/ListItemRenderer$render$$inlined$sortedBy$1;

    .line 406
    .line 407
    invoke-direct {v1}, Lcom/swmansion/enriched/markdown/renderer/ListItemRenderer$render$$inlined$sortedBy$1;-><init>()V

    .line 408
    .line 409
    .line 410
    invoke-static {v0, v1}, Lp20;->Q(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/util/List;

    .line 411
    .line 412
    .line 413
    move-result-object v0

    .line 414
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 415
    .line 416
    .line 417
    move-result-object v21

    .line 418
    move v0, v11

    .line 419
    const/16 v16, 0x1

    .line 420
    .line 421
    :goto_9
    invoke-interface/range {v21 .. v21}, Ljava/util/Iterator;->hasNext()Z

    .line 422
    .line 423
    .line 424
    move-result v1

    .line 425
    const v2, 0x10021

    .line 426
    .line 427
    .line 428
    if-eqz v1, :cond_d

    .line 429
    .line 430
    invoke-interface/range {v21 .. v21}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 431
    .line 432
    .line 433
    move-result-object v1

    .line 434
    check-cast v1, Li12;

    .line 435
    .line 436
    iget-object v3, v1, Li12;->W:Ljava/lang/Object;

    .line 437
    .line 438
    check-cast v3, Ljava/lang/Number;

    .line 439
    .line 440
    invoke-virtual {v3}, Ljava/lang/Number;->intValue()I

    .line 441
    .line 442
    .line 443
    move-result v3

    .line 444
    iget-object v1, v1, Li12;->X:Ljava/lang/Object;

    .line 445
    .line 446
    check-cast v1, Ljava/lang/Number;

    .line 447
    .line 448
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 449
    .line 450
    .line 451
    move-result v1

    .line 452
    if-ge v0, v3, :cond_c

    .line 453
    .line 454
    if-eqz v16, :cond_b

    .line 455
    .line 456
    if-eqz v18, :cond_b

    .line 457
    .line 458
    move/from16 v22, v11

    .line 459
    .line 460
    move/from16 p1, v13

    .line 461
    .line 462
    move-object v9, v14

    .line 463
    move/from16 p3, v15

    .line 464
    .line 465
    move v11, v0

    .line 466
    move v15, v1

    .line 467
    move v14, v2

    .line 468
    move v13, v3

    .line 469
    move/from16 v0, v17

    .line 470
    .line 471
    move/from16 v3, v19

    .line 472
    .line 473
    move-object/from16 v2, v20

    .line 474
    .line 475
    move-object/from16 v17, v9

    .line 476
    .line 477
    goto :goto_a

    .line 478
    :cond_b
    const/4 v9, 0x0

    .line 479
    move-object/from16 v4, p5

    .line 480
    .line 481
    move/from16 v22, v11

    .line 482
    .line 483
    move/from16 p1, v13

    .line 484
    .line 485
    move/from16 p3, v15

    .line 486
    .line 487
    move v11, v0

    .line 488
    move v15, v1

    .line 489
    move v13, v3

    .line 490
    move/from16 v0, v17

    .line 491
    .line 492
    move/from16 v3, v19

    .line 493
    .line 494
    move-object/from16 v1, p0

    .line 495
    .line 496
    move-object/from16 v17, v14

    .line 497
    .line 498
    move v14, v2

    .line 499
    move-object/from16 v2, v20

    .line 500
    .line 501
    invoke-static/range {v0 .. v9}, Lcom/swmansion/enriched/markdown/renderer/ListItemRenderer;->render$makeSpan(ZLcom/swmansion/enriched/markdown/renderer/ListItemRenderer;Lcom/swmansion/enriched/markdown/styles/ListStyle;ILcom/swmansion/enriched/markdown/renderer/RendererFactory;IZLcom/swmansion/enriched/markdown/renderer/BlockStyleContext;Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;Z)Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 502
    .line 503
    .line 504
    move-result-object v9

    .line 505
    :goto_a
    invoke-virtual {v10, v9, v11, v13, v14}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 506
    .line 507
    .line 508
    const/16 v16, 0x0

    .line 509
    .line 510
    goto :goto_b

    .line 511
    :cond_c
    move/from16 v22, v11

    .line 512
    .line 513
    move/from16 p1, v13

    .line 514
    .line 515
    move/from16 p3, v15

    .line 516
    .line 517
    move/from16 v3, v19

    .line 518
    .line 519
    move-object/from16 v2, v20

    .line 520
    .line 521
    move v11, v0

    .line 522
    move v15, v1

    .line 523
    move/from16 v0, v17

    .line 524
    .line 525
    move-object/from16 v17, v14

    .line 526
    .line 527
    :goto_b
    invoke-static {v11, v15}, Ljava/lang/Math;->max(II)I

    .line 528
    .line 529
    .line 530
    move-result v1

    .line 531
    move/from16 v13, p1

    .line 532
    .line 533
    move/from16 v15, p3

    .line 534
    .line 535
    move-object/from16 v20, v2

    .line 536
    .line 537
    move/from16 v19, v3

    .line 538
    .line 539
    move-object/from16 v14, v17

    .line 540
    .line 541
    move/from16 v11, v22

    .line 542
    .line 543
    move/from16 v17, v0

    .line 544
    .line 545
    move v0, v1

    .line 546
    goto :goto_9

    .line 547
    :cond_d
    move/from16 v22, v11

    .line 548
    .line 549
    move/from16 p1, v13

    .line 550
    .line 551
    move/from16 p3, v15

    .line 552
    .line 553
    move/from16 v3, v19

    .line 554
    .line 555
    move v11, v0

    .line 556
    move/from16 v0, v17

    .line 557
    .line 558
    move-object/from16 v17, v14

    .line 559
    .line 560
    move v14, v2

    .line 561
    move-object/from16 v2, v20

    .line 562
    .line 563
    if-ge v11, v12, :cond_f

    .line 564
    .line 565
    if-eqz v16, :cond_e

    .line 566
    .line 567
    if-eqz v18, :cond_e

    .line 568
    .line 569
    move-object/from16 v1, p0

    .line 570
    .line 571
    move-object/from16 v2, v17

    .line 572
    .line 573
    goto :goto_c

    .line 574
    :cond_e
    const/4 v9, 0x0

    .line 575
    move-object/from16 v1, p0

    .line 576
    .line 577
    move-object/from16 v4, p5

    .line 578
    .line 579
    invoke-static/range {v0 .. v9}, Lcom/swmansion/enriched/markdown/renderer/ListItemRenderer;->render$makeSpan(ZLcom/swmansion/enriched/markdown/renderer/ListItemRenderer;Lcom/swmansion/enriched/markdown/styles/ListStyle;ILcom/swmansion/enriched/markdown/renderer/RendererFactory;IZLcom/swmansion/enriched/markdown/renderer/BlockStyleContext;Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;Z)Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 580
    .line 581
    .line 582
    move-result-object v2

    .line 583
    :goto_c
    invoke-virtual {v10, v2, v11, v12, v14}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 584
    .line 585
    .line 586
    goto :goto_d

    .line 587
    :cond_f
    move-object/from16 v1, p0

    .line 588
    .line 589
    :goto_d
    if-nez v18, :cond_10

    .line 590
    .line 591
    new-instance v2, Lcom/swmansion/enriched/markdown/spans/ListMarkerAnchorSpan;

    .line 592
    .line 593
    move-object/from16 v4, v17

    .line 594
    .line 595
    invoke-direct {v2, v4}, Lcom/swmansion/enriched/markdown/spans/ListMarkerAnchorSpan;-><init>(Lcom/swmansion/enriched/markdown/spans/BaseListSpan;)V

    .line 596
    .line 597
    .line 598
    const/16 v4, 0x21

    .line 599
    .line 600
    move/from16 v11, p1

    .line 601
    .line 602
    move/from16 v13, p3

    .line 603
    .line 604
    invoke-virtual {v10, v2, v11, v13, v4}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 605
    .line 606
    .line 607
    :cond_10
    if-eqz v0, :cond_11

    .line 608
    .line 609
    if-eqz v6, :cond_11

    .line 610
    .line 611
    move/from16 v0, v22

    .line 612
    .line 613
    invoke-direct {v1, v10, v0, v12, v3}, Lcom/swmansion/enriched/markdown/renderer/ListItemRenderer;->applyCheckedDecorations(Landroid/text/SpannableStringBuilder;III)V

    .line 614
    .line 615
    .line 616
    :cond_11
    return-void

    .line 617
    :catchall_0
    move-exception v0

    .line 618
    invoke-virtual {v7, v9}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setAccumulatedIndent(I)V

    .line 619
    .line 620
    .line 621
    invoke-virtual {v7, v1}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setListItemMarkerExtra(F)V

    .line 622
    .line 623
    .line 624
    invoke-virtual {v7, v4}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->setListItemMarkerWidth(Ljava/lang/Float;)V

    .line 625
    .line 626
    .line 627
    throw v0
.end method
