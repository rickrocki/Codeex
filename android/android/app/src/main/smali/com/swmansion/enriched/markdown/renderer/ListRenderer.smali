.class public final Lcom/swmansion/enriched/markdown/renderer/ListRenderer;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/renderer/NodeRenderer;


# instance fields
.field private final config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

.field private final isOrdered:Z


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/renderer/RendererConfig;Z)V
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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/ListRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 8
    .line 9
    iput-boolean p2, p0, Lcom/swmansion/enriched/markdown/renderer/ListRenderer;->isOrdered:Z

    .line 10
    .line 11
    return-void
.end method

.method private final applyItemSpacing(Landroid/text/SpannableStringBuilder;IFLcom/swmansion/enriched/markdown/renderer/BlockStyleContext;)V
    .locals 3

    .line 1
    const/4 p0, 0x0

    .line 2
    cmpg-float p0, p3, p0

    .line 3
    .line 4
    if-lez p0, :cond_2

    .line 5
    .line 6
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->getListItemStarts()Ljava/util/List;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    new-instance p4, Ljava/util/ArrayList;

    .line 11
    .line 12
    invoke-direct {p4}, Ljava/util/ArrayList;-><init>()V

    .line 13
    .line 14
    .line 15
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    :cond_0
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    if-eqz v0, :cond_1

    .line 24
    .line 25
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    move-object v1, v0

    .line 30
    check-cast v1, Ljava/lang/Number;

    .line 31
    .line 32
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 33
    .line 34
    .line 35
    move-result v1

    .line 36
    if-gt p2, v1, :cond_0

    .line 37
    .line 38
    invoke-virtual {p1}, Landroid/text/SpannableStringBuilder;->length()I

    .line 39
    .line 40
    .line 41
    move-result v2

    .line 42
    if-ge v1, v2, :cond_0

    .line 43
    .line 44
    invoke-virtual {p4, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 45
    .line 46
    .line 47
    goto :goto_0

    .line 48
    :cond_1
    invoke-static {p4}, Lp20;->Z(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    invoke-static {p0}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    invoke-static {p0}, Lp20;->P(Ljava/lang/Iterable;)Ljava/util/List;

    .line 57
    .line 58
    .line 59
    move-result-object p0

    .line 60
    invoke-static {p0}, Lp20;->v(Ljava/lang/Iterable;)Ljava/util/List;

    .line 61
    .line 62
    .line 63
    move-result-object p0

    .line 64
    invoke-interface {p0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 65
    .line 66
    .line 67
    move-result-object p0

    .line 68
    :goto_1
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 69
    .line 70
    .line 71
    move-result p2

    .line 72
    if-eqz p2, :cond_2

    .line 73
    .line 74
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 75
    .line 76
    .line 77
    move-result-object p2

    .line 78
    check-cast p2, Ljava/lang/Number;

    .line 79
    .line 80
    invoke-virtual {p2}, Ljava/lang/Number;->intValue()I

    .line 81
    .line 82
    .line 83
    move-result p2

    .line 84
    new-instance p4, Lcom/swmansion/enriched/markdown/spans/ListItemSpacingSpan;

    .line 85
    .line 86
    invoke-direct {p4, p3}, Lcom/swmansion/enriched/markdown/spans/ListItemSpacingSpan;-><init>(F)V

    .line 87
    .line 88
    .line 89
    add-int/lit8 v0, p2, -0x1

    .line 90
    .line 91
    const/16 v1, 0x21

    .line 92
    .line 93
    invoke-virtual {p1, p4, v0, p2, v1}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 94
    .line 95
    .line 96
    goto :goto_1

    .line 97
    :cond_2
    return-void
.end method

.method private final applyListSpacing(Landroid/text/SpannableStringBuilder;IILcom/swmansion/enriched/markdown/styles/ListStyle;Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Landroid/text/SpannableStringBuilder;->length()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getLineHeight()F

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    const v2, 0xff0021

    .line 10
    .line 11
    .line 12
    invoke-static {p1, p2, v0, v1, v2}, Lcom/swmansion/enriched/markdown/utils/text/span/BlockSpacingKt;->applyLineHeightSkippingImages(Landroid/text/SpannableStringBuilder;IIFI)V

    .line 13
    .line 14
    .line 15
    if-nez p3, :cond_0

    .line 16
    .line 17
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getItemSpacing()F

    .line 18
    .line 19
    .line 20
    move-result p3

    .line 21
    invoke-direct {p0, p1, p2, p3, p5}, Lcom/swmansion/enriched/markdown/renderer/ListRenderer;->applyItemSpacing(Landroid/text/SpannableStringBuilder;IFLcom/swmansion/enriched/markdown/renderer/BlockStyleContext;)V

    .line 22
    .line 23
    .line 24
    const-string p0, "\n"

    .line 25
    .line 26
    invoke-virtual {p1, p0}, Landroid/text/SpannableStringBuilder;->append(Ljava/lang/CharSequence;)Landroid/text/SpannableStringBuilder;

    .line 27
    .line 28
    .line 29
    new-instance p0, Lcom/swmansion/enriched/markdown/spans/MarginBottomSpan;

    .line 30
    .line 31
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getMarginBottom()F

    .line 32
    .line 33
    .line 34
    move-result p2

    .line 35
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/spans/MarginBottomSpan;-><init>(F)V

    .line 36
    .line 37
    .line 38
    invoke-virtual {p1}, Landroid/text/SpannableStringBuilder;->length()I

    .line 39
    .line 40
    .line 41
    move-result p2

    .line 42
    add-int/lit8 p2, p2, -0x1

    .line 43
    .line 44
    invoke-virtual {p1}, Landroid/text/SpannableStringBuilder;->length()I

    .line 45
    .line 46
    .line 47
    move-result p3

    .line 48
    const/16 p4, 0x21

    .line 49
    .line 50
    invoke-virtual {p1, p0, p2, p3, p4}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 51
    .line 52
    .line 53
    :cond_0
    return-void
.end method

.method private final markerExtraWidth(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/styles/ListStyle;ILcom/swmansion/enriched/markdown/renderer/RendererFactory;)F
    .locals 3

    .line 1
    new-instance p0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/util/ArrayList;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getChildren()Ljava/util/List;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    :cond_0
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    if-eqz v0, :cond_2

    .line 19
    .line 20
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    check-cast v0, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 25
    .line 26
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 27
    .line 28
    .line 29
    move-result-object v1

    .line 30
    sget-object v2, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->ListItem:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 31
    .line 32
    if-ne v1, v2, :cond_0

    .line 33
    .line 34
    const/16 v1, 0x64

    .line 35
    .line 36
    if-lt p3, v1, :cond_1

    .line 37
    .line 38
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getAttributes()Ljava/util/Map;

    .line 39
    .line 40
    .line 41
    move-result-object v0

    .line 42
    const-string v1, "isTask"

    .line 43
    .line 44
    invoke-interface {v0, v1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object v0

    .line 48
    const-string v1, "true"

    .line 49
    .line 50
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 51
    .line 52
    .line 53
    move-result v0

    .line 54
    if-nez v0, :cond_1

    .line 55
    .line 56
    invoke-static {p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 57
    .line 58
    .line 59
    move-result-object v0

    .line 60
    invoke-interface {p0, v0}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 61
    .line 62
    .line 63
    :cond_1
    add-int/lit8 p3, p3, 0x1

    .line 64
    .line 65
    goto :goto_0

    .line 66
    :cond_2
    sget-object p1, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;->Companion:Lcom/swmansion/enriched/markdown/spans/OrderedListSpan$Companion;

    .line 67
    .line 68
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getContext()Landroid/content/Context;

    .line 69
    .line 70
    .line 71
    move-result-object p3

    .line 72
    invoke-virtual {p1, p2, p3, p0}, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan$Companion;->measureExtraWidth(Lcom/swmansion/enriched/markdown/styles/ListStyle;Landroid/content/Context;Ljava/lang/Iterable;)F

    .line 73
    .line 74
    .line 75
    move-result p0

    .line 76
    return p0
.end method


# virtual methods
.method public render(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Landroid/text/SpannableStringBuilder;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/renderer/RendererFactory;)V
    .locals 8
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
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p2}, Landroid/text/SpannableStringBuilder;->length()I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/renderer/ListRenderer;->config:Lcom/swmansion/enriched/markdown/renderer/RendererConfig;

    .line 15
    .line 16
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/renderer/RendererConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getListStyle()Lcom/swmansion/enriched/markdown/styles/ListStyle;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/renderer/ListRenderer;->isOrdered:Z

    .line 25
    .line 26
    if-eqz v2, :cond_0

    .line 27
    .line 28
    sget-object v3, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;->ORDERED:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;

    .line 29
    .line 30
    goto :goto_0

    .line 31
    :cond_0
    sget-object v3, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;->UNORDERED:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;

    .line 32
    .line 33
    :goto_0
    const/4 v4, 0x1

    .line 34
    if-eqz v2, :cond_2

    .line 35
    .line 36
    const-string v2, "start"

    .line 37
    .line 38
    invoke-virtual {p1, v2}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getAttribute(Ljava/lang/String;)Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object v2

    .line 42
    if-eqz v2, :cond_2

    .line 43
    .line 44
    invoke-static {v2}, Lyq2;->g(Ljava/lang/String;)Ljava/lang/Integer;

    .line 45
    .line 46
    .line 47
    move-result-object v2

    .line 48
    if-eqz v2, :cond_2

    .line 49
    .line 50
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 51
    .line 52
    .line 53
    move-result v2

    .line 54
    if-gez v2, :cond_1

    .line 55
    .line 56
    const/4 v2, 0x0

    .line 57
    :cond_1
    move v4, v2

    .line 58
    :cond_2
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/renderer/ListRenderer;->isOrdered:Z

    .line 59
    .line 60
    const/4 v5, 0x0

    .line 61
    if-eqz v2, :cond_3

    .line 62
    .line 63
    invoke-direct {p0, p1, v1, v4, p5}, Lcom/swmansion/enriched/markdown/renderer/ListRenderer;->markerExtraWidth(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/styles/ListStyle;ILcom/swmansion/enriched/markdown/renderer/RendererFactory;)F

    .line 64
    .line 65
    .line 66
    move-result v2

    .line 67
    goto :goto_1

    .line 68
    :cond_3
    move v2, v5

    .line 69
    :goto_1
    new-instance v6, Lcom/swmansion/enriched/markdown/renderer/ListContextManager;

    .line 70
    .line 71
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getBlockStyleContext()Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 72
    .line 73
    .line 74
    move-result-object v7

    .line 75
    invoke-direct {v6, v7}, Lcom/swmansion/enriched/markdown/renderer/ListContextManager;-><init>(Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;)V

    .line 76
    .line 77
    .line 78
    invoke-virtual {v6, v3, v1, v4, v2}, Lcom/swmansion/enriched/markdown/renderer/ListContextManager;->enterList(Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;Lcom/swmansion/enriched/markdown/styles/ListStyle;IF)Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;

    .line 79
    .line 80
    .line 81
    move-result-object v2

    .line 82
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->getPreviousDepth()I

    .line 83
    .line 84
    .line 85
    move-result v3

    .line 86
    if-nez v3, :cond_4

    .line 87
    .line 88
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getMarginTop()F

    .line 89
    .line 90
    .line 91
    move-result v3

    .line 92
    invoke-static {p2, v0, v3}, Lcom/swmansion/enriched/markdown/utils/text/span/BlockSpacingKt;->applyMarginTop(Landroid/text/SpannableStringBuilder;IF)V

    .line 93
    .line 94
    .line 95
    :cond_4
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->getPreviousDepth()I

    .line 96
    .line 97
    .line 98
    move-result v3

    .line 99
    if-nez v3, :cond_5

    .line 100
    .line 101
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getMarginTop()F

    .line 102
    .line 103
    .line 104
    move-result v3

    .line 105
    cmpl-float v3, v3, v5

    .line 106
    .line 107
    if-lez v3, :cond_5

    .line 108
    .line 109
    add-int/lit8 v0, v0, 0x1

    .line 110
    .line 111
    :cond_5
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->getPreviousDepth()I

    .line 112
    .line 113
    .line 114
    move-result v3

    .line 115
    if-lez v3, :cond_6

    .line 116
    .line 117
    invoke-interface {p2}, Ljava/lang/CharSequence;->length()I

    .line 118
    .line 119
    .line 120
    move-result v3

    .line 121
    if-lez v3, :cond_6

    .line 122
    .line 123
    invoke-static {p2}, Lrq2;->y(Ljava/lang/CharSequence;)C

    .line 124
    .line 125
    .line 126
    move-result v3

    .line 127
    const/16 v4, 0xa

    .line 128
    .line 129
    if-eq v3, v4, :cond_6

    .line 130
    .line 131
    const-string v3, "\n"

    .line 132
    .line 133
    invoke-virtual {p2, v3}, Landroid/text/SpannableStringBuilder;->append(Ljava/lang/CharSequence;)Landroid/text/SpannableStringBuilder;

    .line 134
    .line 135
    .line 136
    :cond_6
    :try_start_0
    invoke-virtual {p5, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->renderChildren(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Landroid/text/SpannableStringBuilder;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 137
    .line 138
    .line 139
    invoke-virtual {v6, v2}, Lcom/swmansion/enriched/markdown/renderer/ListContextManager;->exitList(Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;)V

    .line 140
    .line 141
    .line 142
    invoke-virtual {p2}, Landroid/text/SpannableStringBuilder;->length()I

    .line 143
    .line 144
    .line 145
    move-result p1

    .line 146
    if-le p1, v0, :cond_7

    .line 147
    .line 148
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;->getPreviousDepth()I

    .line 149
    .line 150
    .line 151
    move-result p3

    .line 152
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/renderer/RendererFactory;->getBlockStyleContext()Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;

    .line 153
    .line 154
    .line 155
    move-result-object p5

    .line 156
    move-object p1, p2

    .line 157
    move p2, v0

    .line 158
    move-object p4, v1

    .line 159
    invoke-direct/range {p0 .. p5}, Lcom/swmansion/enriched/markdown/renderer/ListRenderer;->applyListSpacing(Landroid/text/SpannableStringBuilder;IILcom/swmansion/enriched/markdown/styles/ListStyle;Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;)V

    .line 160
    .line 161
    .line 162
    :cond_7
    return-void

    .line 163
    :catchall_0
    move-exception v0

    .line 164
    move-object p0, v0

    .line 165
    invoke-virtual {v6, v2}, Lcom/swmansion/enriched/markdown/renderer/ListContextManager;->exitList(Lcom/swmansion/enriched/markdown/renderer/ListContextManager$ListEntryState;)V

    .line 166
    .line 167
    .line 168
    throw p0
.end method
