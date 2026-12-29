.class public final Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils;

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

.method private final applyCheckedSpans(Landroid/text/Spannable;IIIZ)V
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
    invoke-interface {p1, v0, p2, p3, p0}, Landroid/text/Spannable;->setSpan(Ljava/lang/Object;III)V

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
    invoke-interface {p1, p4, p2, p3, p0}, Landroid/text/Spannable;->setSpan(Ljava/lang/Object;III)V

    .line 21
    .line 22
    .line 23
    :cond_1
    return-void
.end method

.method private final applyDecorationsToRanges(Landroid/text/Spannable;IILjava/util/List;ZIZLcom/swmansion/enriched/markdown/styles/StyleConfig;)V
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/text/Spannable;",
            "II",
            "Ljava/util/List<",
            "Li12;",
            ">;ZIZ",
            "Lcom/swmansion/enriched/markdown/styles/StyleConfig;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-interface {p4}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 2
    .line 3
    .line 4
    move-result-object p4

    .line 5
    move v2, p2

    .line 6
    :goto_0
    invoke-interface {p4}, Ljava/util/Iterator;->hasNext()Z

    .line 7
    .line 8
    .line 9
    move-result p2

    .line 10
    if-eqz p2, :cond_2

    .line 11
    .line 12
    invoke-interface {p4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p2

    .line 16
    check-cast p2, Li12;

    .line 17
    .line 18
    iget-object v0, p2, Li12;->W:Ljava/lang/Object;

    .line 19
    .line 20
    check-cast v0, Ljava/lang/Number;

    .line 21
    .line 22
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 23
    .line 24
    .line 25
    move-result v3

    .line 26
    iget-object p2, p2, Li12;->X:Ljava/lang/Object;

    .line 27
    .line 28
    check-cast p2, Ljava/lang/Number;

    .line 29
    .line 30
    invoke-virtual {p2}, Ljava/lang/Number;->intValue()I

    .line 31
    .line 32
    .line 33
    move-result p2

    .line 34
    move-object v0, p0

    .line 35
    move-object v1, p1

    .line 36
    move v4, p6

    .line 37
    move v5, p7

    .line 38
    if-le v3, v2, :cond_1

    .line 39
    .line 40
    if-eqz p5, :cond_0

    .line 41
    .line 42
    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils;->applyCheckedSpans(Landroid/text/Spannable;IIIZ)V

    .line 43
    .line 44
    .line 45
    goto :goto_1

    .line 46
    :cond_0
    invoke-direct {v0, v1, v2, v3, p8}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils;->removeCheckedSpans(Landroid/text/Spannable;IILcom/swmansion/enriched/markdown/styles/StyleConfig;)V

    .line 47
    .line 48
    .line 49
    :cond_1
    :goto_1
    invoke-static {v2, p2}, Ljava/lang/Math;->max(II)I

    .line 50
    .line 51
    .line 52
    move-result v2

    .line 53
    move-object p0, v0

    .line 54
    move-object p1, v1

    .line 55
    move p6, v4

    .line 56
    move p7, v5

    .line 57
    goto :goto_0

    .line 58
    :cond_2
    move-object v0, p0

    .line 59
    move-object v1, p1

    .line 60
    move v4, p6

    .line 61
    move v5, p7

    .line 62
    if-ge v2, p3, :cond_4

    .line 63
    .line 64
    move v3, p3

    .line 65
    if-eqz p5, :cond_3

    .line 66
    .line 67
    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils;->applyCheckedSpans(Landroid/text/Spannable;IIIZ)V

    .line 68
    .line 69
    .line 70
    return-void

    .line 71
    :cond_3
    invoke-direct {v0, v1, v2, v3, p8}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils;->removeCheckedSpans(Landroid/text/Spannable;IILcom/swmansion/enriched/markdown/styles/StyleConfig;)V

    .line 72
    .line 73
    .line 74
    :cond_4
    return-void
.end method

.method private final removeCheckedSpans(Landroid/text/Spannable;IILcom/swmansion/enriched/markdown/styles/StyleConfig;)V
    .locals 4

    .line 1
    const-class p0, Landroid/text/style/StrikethroughSpan;

    .line 2
    .line 3
    invoke-interface {p1, p2, p3, p0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, [Landroid/text/style/StrikethroughSpan;

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    array-length v0, p0

    .line 13
    const/4 v1, 0x0

    .line 14
    move v2, v1

    .line 15
    :goto_0
    if-ge v2, v0, :cond_0

    .line 16
    .line 17
    aget-object v3, p0, v2

    .line 18
    .line 19
    invoke-interface {p1, v3}, Landroid/text/Spannable;->removeSpan(Ljava/lang/Object;)V

    .line 20
    .line 21
    .line 22
    add-int/lit8 v2, v2, 0x1

    .line 23
    .line 24
    goto :goto_0

    .line 25
    :cond_0
    const-class p0, Landroid/text/style/ForegroundColorSpan;

    .line 26
    .line 27
    invoke-interface {p1, p2, p3, p0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    check-cast p0, [Landroid/text/style/ForegroundColorSpan;

    .line 32
    .line 33
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 34
    .line 35
    .line 36
    array-length v0, p0

    .line 37
    :goto_1
    if-ge v1, v0, :cond_1

    .line 38
    .line 39
    aget-object v2, p0, v1

    .line 40
    .line 41
    invoke-interface {p1, v2}, Landroid/text/Spannable;->removeSpan(Ljava/lang/Object;)V

    .line 42
    .line 43
    .line 44
    add-int/lit8 v1, v1, 0x1

    .line 45
    .line 46
    goto :goto_1

    .line 47
    :cond_1
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getListStyle()Lcom/swmansion/enriched/markdown/styles/ListStyle;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getColor()I

    .line 52
    .line 53
    .line 54
    move-result p0

    .line 55
    if-eqz p0, :cond_2

    .line 56
    .line 57
    new-instance p4, Landroid/text/style/ForegroundColorSpan;

    .line 58
    .line 59
    invoke-direct {p4, p0}, Landroid/text/style/ForegroundColorSpan;-><init>(I)V

    .line 60
    .line 61
    .line 62
    const/16 p0, 0x21

    .line 63
    .line 64
    invoke-interface {p1, p4, p2, p3, p0}, Landroid/text/Spannable;->setSpan(Ljava/lang/Object;III)V

    .line 65
    .line 66
    .line 67
    :cond_2
    return-void
.end method

.method private static final updateTaskListItemCheckedState$toggledCopy(Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/widget/TextView;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;IZLcom/swmansion/enriched/markdown/spans/TaskListSpan;)Lcom/swmansion/enriched/markdown/spans/TaskListSpan;
    .locals 12

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTaskListStyle()Lcom/swmansion/enriched/markdown/styles/TaskListStyle;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getListStyle()Lcom/swmansion/enriched/markdown/styles/ListStyle;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    invoke-virtual/range {p5 .. p5}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getDepth()I

    .line 12
    .line 13
    .line 14
    move-result v3

    .line 15
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 16
    .line 17
    .line 18
    move-result-object v4

    .line 19
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    invoke-virtual/range {p5 .. p5}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getDrawsMarker$com_dsh_mobile_react_native_enriched_markdown_release()Z

    .line 23
    .line 24
    .line 25
    move-result v8

    .line 26
    invoke-virtual/range {p5 .. p5}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getAncestorMarkerOffset$com_dsh_mobile_react_native_enriched_markdown_release()F

    .line 27
    .line 28
    .line 29
    move-result v9

    .line 30
    invoke-virtual/range {p5 .. p5}, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->getMarkerExtraWidth$com_dsh_mobile_react_native_enriched_markdown_release()F

    .line 31
    .line 32
    .line 33
    move-result v10

    .line 34
    invoke-virtual/range {p5 .. p5}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getParentMarkerWidth$com_dsh_mobile_react_native_enriched_markdown_release()Ljava/lang/Float;

    .line 35
    .line 36
    .line 37
    move-result-object v11

    .line 38
    move-object v5, p2

    .line 39
    move v6, p3

    .line 40
    move/from16 v7, p4

    .line 41
    .line 42
    invoke-direct/range {v0 .. v11}, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;-><init>(Lcom/swmansion/enriched/markdown/styles/TaskListStyle;Lcom/swmansion/enriched/markdown/styles/ListStyle;ILandroid/content/Context;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;IZZFFLjava/lang/Float;)V

    .line 43
    .line 44
    .line 45
    return-object v0
.end method


# virtual methods
.method public final hitTest(Landroid/widget/TextView;FF)Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListHitTestResult;
    .locals 8

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/widget/TextView;->getLayout()Landroid/text/Layout;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    const/4 v0, 0x0

    .line 9
    if-eqz p0, :cond_5

    .line 10
    .line 11
    invoke-virtual {p1}, Landroid/widget/TextView;->getText()Ljava/lang/CharSequence;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    instance-of v2, v1, Landroid/text/Spanned;

    .line 16
    .line 17
    if-eqz v2, :cond_0

    .line 18
    .line 19
    check-cast v1, Landroid/text/Spanned;

    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    move-object v1, v0

    .line 23
    :goto_0
    if-eqz v1, :cond_5

    .line 24
    .line 25
    float-to-int p2, p2

    .line 26
    invoke-virtual {p1}, Landroid/widget/TextView;->getTotalPaddingLeft()I

    .line 27
    .line 28
    .line 29
    move-result v2

    .line 30
    sub-int/2addr p2, v2

    .line 31
    invoke-virtual {p1}, Landroid/view/View;->getScrollX()I

    .line 32
    .line 33
    .line 34
    move-result v2

    .line 35
    add-int/2addr v2, p2

    .line 36
    float-to-int p2, p3

    .line 37
    invoke-virtual {p1}, Landroid/widget/TextView;->getTotalPaddingTop()I

    .line 38
    .line 39
    .line 40
    move-result p3

    .line 41
    sub-int/2addr p2, p3

    .line 42
    invoke-virtual {p1}, Landroid/view/View;->getScrollY()I

    .line 43
    .line 44
    .line 45
    move-result p1

    .line 46
    add-int/2addr p1, p2

    .line 47
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getLineForVertical(I)I

    .line 48
    .line 49
    .line 50
    move-result p1

    .line 51
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getLineStart(I)I

    .line 52
    .line 53
    .line 54
    move-result p2

    .line 55
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getLineEnd(I)I

    .line 56
    .line 57
    .line 58
    move-result p3

    .line 59
    const-class v3, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 60
    .line 61
    invoke-interface {v1, p2, p3, v3}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    move-result-object p2

    .line 65
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 66
    .line 67
    .line 68
    array-length p3, p2

    .line 69
    if-nez p3, :cond_1

    .line 70
    .line 71
    move-object p3, v0

    .line 72
    goto :goto_2

    .line 73
    :cond_1
    const/4 p3, 0x0

    .line 74
    aget-object p3, p2, p3

    .line 75
    .line 76
    array-length v3, p2

    .line 77
    const/4 v4, 0x1

    .line 78
    sub-int/2addr v3, v4

    .line 79
    if-eqz v3, :cond_3

    .line 80
    .line 81
    move-object v5, p3

    .line 82
    check-cast v5, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 83
    .line 84
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getDepth()I

    .line 85
    .line 86
    .line 87
    move-result v5

    .line 88
    if-gt v4, v3, :cond_3

    .line 89
    .line 90
    :goto_1
    aget-object v6, p2, v4

    .line 91
    .line 92
    move-object v7, v6

    .line 93
    check-cast v7, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 94
    .line 95
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getDepth()I

    .line 96
    .line 97
    .line 98
    move-result v7

    .line 99
    if-ge v5, v7, :cond_2

    .line 100
    .line 101
    move-object p3, v6

    .line 102
    move v5, v7

    .line 103
    :cond_2
    if-eq v4, v3, :cond_3

    .line 104
    .line 105
    add-int/lit8 v4, v4, 0x1

    .line 106
    .line 107
    goto :goto_1

    .line 108
    :cond_3
    :goto_2
    check-cast p3, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 109
    .line 110
    if-eqz p3, :cond_5

    .line 111
    .line 112
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getParagraphDirection(I)I

    .line 113
    .line 114
    .line 115
    move-result p2

    .line 116
    const/4 v3, -0x1

    .line 117
    if-ne p2, v3, :cond_4

    .line 118
    .line 119
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getLineRight(I)F

    .line 120
    .line 121
    .line 122
    move-result p2

    .line 123
    float-to-int p2, p2

    .line 124
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getParagraphRight(I)I

    .line 125
    .line 126
    .line 127
    move-result p1

    .line 128
    sub-int/2addr p2, p1

    .line 129
    invoke-virtual {p0}, Landroid/text/Layout;->getWidth()I

    .line 130
    .line 131
    .line 132
    move-result p0

    .line 133
    sub-int/2addr p0, p2

    .line 134
    if-gt v2, p0, :cond_6

    .line 135
    .line 136
    goto :goto_3

    .line 137
    :cond_4
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getLineLeft(I)F

    .line 138
    .line 139
    .line 140
    move-result p2

    .line 141
    float-to-int p2, p2

    .line 142
    invoke-virtual {p0, p1}, Landroid/text/Layout;->getParagraphLeft(I)I

    .line 143
    .line 144
    .line 145
    move-result p0

    .line 146
    sub-int/2addr p0, p2

    .line 147
    if-lt v2, p0, :cond_6

    .line 148
    .line 149
    :cond_5
    :goto_3
    return-object v0

    .line 150
    :cond_6
    invoke-interface {v1, p3}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 151
    .line 152
    .line 153
    move-result p0

    .line 154
    invoke-interface {v1, p3}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 155
    .line 156
    .line 157
    move-result p1

    .line 158
    invoke-interface {v1, p0, p1}, Ljava/lang/CharSequence;->subSequence(II)Ljava/lang/CharSequence;

    .line 159
    .line 160
    .line 161
    move-result-object p0

    .line 162
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 163
    .line 164
    .line 165
    move-result-object p0

    .line 166
    const/16 p1, 0xa

    .line 167
    .line 168
    invoke-static {p1, p0}, Lrq2;->P(CLjava/lang/String;)Ljava/lang/String;

    .line 169
    .line 170
    .line 171
    move-result-object p0

    .line 172
    invoke-static {p0}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 173
    .line 174
    .line 175
    move-result-object p0

    .line 176
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 177
    .line 178
    .line 179
    move-result-object p0

    .line 180
    new-instance p1, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListHitTestResult;

    .line 181
    .line 182
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->getTaskIndex()I

    .line 183
    .line 184
    .line 185
    move-result p2

    .line 186
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->isChecked()Z

    .line 187
    .line 188
    .line 189
    move-result p3

    .line 190
    invoke-direct {p1, p2, p3, p0}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListHitTestResult;-><init>(IZLjava/lang/String;)V

    .line 191
    .line 192
    .line 193
    return-object p1
.end method

.method public final updateTaskListItemCheckedState(Landroid/widget/TextView;IZLcom/swmansion/enriched/markdown/styles/StyleConfig;)Z
    .locals 22

    .line 1
    move/from16 v3, p2

    .line 2
    .line 3
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual/range {p4 .. p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    invoke-virtual/range {p1 .. p1}, Landroid/widget/TextView;->getText()Ljava/lang/CharSequence;

    .line 10
    .line 11
    .line 12
    move-result-object v6

    .line 13
    instance-of v0, v6, Landroid/text/Spannable;

    .line 14
    .line 15
    const/4 v7, 0x0

    .line 16
    if-eqz v0, :cond_2

    .line 17
    .line 18
    new-instance v9, Landroid/text/SpannableStringBuilder;

    .line 19
    .line 20
    invoke-direct {v9, v6}, Landroid/text/SpannableStringBuilder;-><init>(Ljava/lang/CharSequence;)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {v9}, Landroid/text/SpannableStringBuilder;->length()I

    .line 24
    .line 25
    .line 26
    move-result v0

    .line 27
    const-class v1, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 28
    .line 29
    invoke-virtual {v9, v7, v0, v1}, Landroid/text/SpannableStringBuilder;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 34
    .line 35
    .line 36
    new-instance v1, Ljava/util/ArrayList;

    .line 37
    .line 38
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 39
    .line 40
    .line 41
    array-length v2, v0

    .line 42
    move v4, v7

    .line 43
    :goto_0
    if-ge v4, v2, :cond_1

    .line 44
    .line 45
    aget-object v5, v0, v4

    .line 46
    .line 47
    move-object v8, v5

    .line 48
    check-cast v8, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 49
    .line 50
    invoke-virtual {v8}, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->getTaskIndex()I

    .line 51
    .line 52
    .line 53
    move-result v8

    .line 54
    if-ne v8, v3, :cond_0

    .line 55
    .line 56
    invoke-virtual {v1, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 57
    .line 58
    .line 59
    :cond_0
    add-int/lit8 v4, v4, 0x1

    .line 60
    .line 61
    goto :goto_0

    .line 62
    :cond_1
    invoke-virtual {v1}, Ljava/util/ArrayList;->isEmpty()Z

    .line 63
    .line 64
    .line 65
    move-result v0

    .line 66
    if-eqz v0, :cond_3

    .line 67
    .line 68
    :cond_2
    return v7

    .line 69
    :cond_3
    invoke-virtual {v1}, Ljava/util/ArrayList;->isEmpty()Z

    .line 70
    .line 71
    .line 72
    move-result v0

    .line 73
    const/16 v17, 0x1

    .line 74
    .line 75
    if-nez v0, :cond_21

    .line 76
    .line 77
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 78
    .line 79
    .line 80
    move-result v0

    .line 81
    move v2, v7

    .line 82
    :cond_4
    if-ge v2, v0, :cond_21

    .line 83
    .line 84
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 85
    .line 86
    .line 87
    move-result-object v4

    .line 88
    add-int/lit8 v2, v2, 0x1

    .line 89
    .line 90
    check-cast v4, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 91
    .line 92
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->isChecked()Z

    .line 93
    .line 94
    .line 95
    move-result v4

    .line 96
    move/from16 v13, p3

    .line 97
    .line 98
    if-eq v4, v13, :cond_4

    .line 99
    .line 100
    invoke-static {v1}, Lp20;->y(Ljava/util/List;)Ljava/lang/Object;

    .line 101
    .line 102
    .line 103
    move-result-object v0

    .line 104
    check-cast v0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 105
    .line 106
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getDepth()I

    .line 107
    .line 108
    .line 109
    move-result v8

    .line 110
    invoke-virtual {v1}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 111
    .line 112
    .line 113
    move-result-object v0

    .line 114
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 115
    .line 116
    .line 117
    move-result v2

    .line 118
    if-eqz v2, :cond_20

    .line 119
    .line 120
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 121
    .line 122
    .line 123
    move-result-object v2

    .line 124
    check-cast v2, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 125
    .line 126
    invoke-virtual {v9, v2}, Landroid/text/SpannableStringBuilder;->getSpanStart(Ljava/lang/Object;)I

    .line 127
    .line 128
    .line 129
    move-result v2

    .line 130
    :goto_1
    move v10, v2

    .line 131
    :cond_5
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 132
    .line 133
    .line 134
    move-result v2

    .line 135
    if-eqz v2, :cond_6

    .line 136
    .line 137
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 138
    .line 139
    .line 140
    move-result-object v2

    .line 141
    check-cast v2, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 142
    .line 143
    invoke-virtual {v9, v2}, Landroid/text/SpannableStringBuilder;->getSpanStart(Ljava/lang/Object;)I

    .line 144
    .line 145
    .line 146
    move-result v2

    .line 147
    if-le v10, v2, :cond_5

    .line 148
    .line 149
    goto :goto_1

    .line 150
    :cond_6
    invoke-virtual {v1}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 151
    .line 152
    .line 153
    move-result-object v0

    .line 154
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 155
    .line 156
    .line 157
    move-result v1

    .line 158
    if-eqz v1, :cond_1f

    .line 159
    .line 160
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 161
    .line 162
    .line 163
    move-result-object v1

    .line 164
    check-cast v1, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 165
    .line 166
    invoke-virtual {v9, v1}, Landroid/text/SpannableStringBuilder;->getSpanEnd(Ljava/lang/Object;)I

    .line 167
    .line 168
    .line 169
    move-result v1

    .line 170
    :goto_2
    move v11, v1

    .line 171
    :cond_7
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 172
    .line 173
    .line 174
    move-result v1

    .line 175
    if-eqz v1, :cond_8

    .line 176
    .line 177
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 178
    .line 179
    .line 180
    move-result-object v1

    .line 181
    check-cast v1, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 182
    .line 183
    invoke-virtual {v9, v1}, Landroid/text/SpannableStringBuilder;->getSpanEnd(Ljava/lang/Object;)I

    .line 184
    .line 185
    .line 186
    move-result v1

    .line 187
    if-ge v11, v1, :cond_7

    .line 188
    .line 189
    goto :goto_2

    .line 190
    :cond_8
    new-instance v2, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 191
    .line 192
    move-object/from16 v0, p4

    .line 193
    .line 194
    invoke-direct {v2, v0}, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)V

    .line 195
    .line 196
    .line 197
    const-class v12, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 198
    .line 199
    invoke-virtual {v9, v10, v11, v12}, Landroid/text/SpannableStringBuilder;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 200
    .line 201
    .line 202
    move-result-object v1

    .line 203
    check-cast v1, [Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 204
    .line 205
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 206
    .line 207
    .line 208
    array-length v4, v1

    .line 209
    move v5, v7

    .line 210
    :goto_3
    if-ge v5, v4, :cond_a

    .line 211
    .line 212
    aget-object v14, v1, v5

    .line 213
    .line 214
    instance-of v15, v14, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 215
    .line 216
    if-eqz v15, :cond_9

    .line 217
    .line 218
    check-cast v14, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 219
    .line 220
    invoke-virtual {v14}, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->getTaskIndex()I

    .line 221
    .line 222
    .line 223
    move-result v14

    .line 224
    if-eq v14, v3, :cond_b

    .line 225
    .line 226
    :cond_9
    add-int/lit8 v5, v5, 0x1

    .line 227
    .line 228
    goto :goto_3

    .line 229
    :cond_a
    const/4 v5, -0x1

    .line 230
    :cond_b
    invoke-static {v5, v1}, Lbb;->o(I[Ljava/lang/Object;)Ljava/util/List;

    .line 231
    .line 232
    .line 233
    move-result-object v1

    .line 234
    new-instance v14, Ljava/util/ArrayList;

    .line 235
    .line 236
    const/16 v15, 0xa

    .line 237
    .line 238
    invoke-static {v1, v15}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 239
    .line 240
    .line 241
    move-result v4

    .line 242
    invoke-direct {v14, v4}, Ljava/util/ArrayList;-><init>(I)V

    .line 243
    .line 244
    .line 245
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 246
    .line 247
    .line 248
    move-result-object v1

    .line 249
    :goto_4
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 250
    .line 251
    .line 252
    move-result v4

    .line 253
    if-eqz v4, :cond_c

    .line 254
    .line 255
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 256
    .line 257
    .line 258
    move-result-object v4

    .line 259
    check-cast v4, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 260
    .line 261
    new-instance v5, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;

    .line 262
    .line 263
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 264
    .line 265
    .line 266
    invoke-virtual {v9, v4}, Landroid/text/SpannableStringBuilder;->getSpanStart(Ljava/lang/Object;)I

    .line 267
    .line 268
    .line 269
    move-result v15

    .line 270
    invoke-virtual {v9, v4}, Landroid/text/SpannableStringBuilder;->getSpanEnd(Ljava/lang/Object;)I

    .line 271
    .line 272
    .line 273
    move-result v7

    .line 274
    invoke-virtual {v9, v4}, Landroid/text/SpannableStringBuilder;->getSpanFlags(Ljava/lang/Object;)I

    .line 275
    .line 276
    .line 277
    move-result v0

    .line 278
    invoke-direct {v5, v4, v15, v7, v0}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;-><init>(Lcom/swmansion/enriched/markdown/spans/BaseListSpan;III)V

    .line 279
    .line 280
    .line 281
    invoke-virtual {v14, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 282
    .line 283
    .line 284
    goto :goto_4

    .line 285
    :cond_c
    invoke-virtual {v14}, Ljava/util/ArrayList;->size()I

    .line 286
    .line 287
    .line 288
    move-result v0

    .line 289
    const/4 v1, 0x0

    .line 290
    :goto_5
    if-ge v1, v0, :cond_d

    .line 291
    .line 292
    invoke-virtual {v14, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 293
    .line 294
    .line 295
    move-result-object v4

    .line 296
    add-int/lit8 v1, v1, 0x1

    .line 297
    .line 298
    check-cast v4, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;

    .line 299
    .line 300
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->getSpan()Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 301
    .line 302
    .line 303
    move-result-object v4

    .line 304
    invoke-virtual {v9, v4}, Landroid/text/SpannableStringBuilder;->removeSpan(Ljava/lang/Object;)V

    .line 305
    .line 306
    .line 307
    goto :goto_5

    .line 308
    :cond_d
    invoke-virtual {v14}, Ljava/util/ArrayList;->size()I

    .line 309
    .line 310
    .line 311
    move-result v7

    .line 312
    const/4 v0, 0x0

    .line 313
    :goto_6
    if-ge v0, v7, :cond_10

    .line 314
    .line 315
    invoke-virtual {v14, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 316
    .line 317
    .line 318
    move-result-object v1

    .line 319
    add-int/lit8 v15, v0, 0x1

    .line 320
    .line 321
    check-cast v1, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;

    .line 322
    .line 323
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->component1()Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 324
    .line 325
    .line 326
    move-result-object v0

    .line 327
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->component2()I

    .line 328
    .line 329
    .line 330
    move-result v4

    .line 331
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->component3()I

    .line 332
    .line 333
    .line 334
    move-result v5

    .line 335
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$ListSpanState;->component4()I

    .line 336
    .line 337
    .line 338
    move-result v1

    .line 339
    move/from16 v19, v1

    .line 340
    .line 341
    instance-of v1, v0, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 342
    .line 343
    if-eqz v1, :cond_f

    .line 344
    .line 345
    move v1, v5

    .line 346
    move-object v5, v0

    .line 347
    check-cast v5, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 348
    .line 349
    move-object/from16 v20, v0

    .line 350
    .line 351
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->getTaskIndex()I

    .line 352
    .line 353
    .line 354
    move-result v0

    .line 355
    if-ne v0, v3, :cond_e

    .line 356
    .line 357
    move v0, v13

    .line 358
    move v13, v4

    .line 359
    move v4, v0

    .line 360
    move-object/from16 v0, p4

    .line 361
    .line 362
    move/from16 v21, v7

    .line 363
    .line 364
    move/from16 v7, v19

    .line 365
    .line 366
    move-object/from16 v19, v6

    .line 367
    .line 368
    move v6, v1

    .line 369
    move-object/from16 v1, p1

    .line 370
    .line 371
    invoke-static/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils;->updateTaskListItemCheckedState$toggledCopy(Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/widget/TextView;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;IZLcom/swmansion/enriched/markdown/spans/TaskListSpan;)Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 372
    .line 373
    .line 374
    move-result-object v5

    .line 375
    move-object v0, v5

    .line 376
    goto :goto_9

    .line 377
    :cond_e
    move/from16 v21, v7

    .line 378
    .line 379
    move/from16 v7, v19

    .line 380
    .line 381
    move-object/from16 v19, v6

    .line 382
    .line 383
    move v6, v1

    .line 384
    :goto_7
    move v13, v4

    .line 385
    goto :goto_8

    .line 386
    :cond_f
    move-object/from16 v20, v0

    .line 387
    .line 388
    move/from16 v21, v7

    .line 389
    .line 390
    move/from16 v7, v19

    .line 391
    .line 392
    move-object/from16 v19, v6

    .line 393
    .line 394
    move v6, v5

    .line 395
    goto :goto_7

    .line 396
    :goto_8
    move-object/from16 v0, v20

    .line 397
    .line 398
    :goto_9
    invoke-virtual {v9, v0, v13, v6, v7}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 399
    .line 400
    .line 401
    move/from16 v13, p3

    .line 402
    .line 403
    move v0, v15

    .line 404
    move-object/from16 v6, v19

    .line 405
    .line 406
    move/from16 v7, v21

    .line 407
    .line 408
    goto :goto_6

    .line 409
    :cond_10
    move-object/from16 v19, v6

    .line 410
    .line 411
    invoke-virtual {v9}, Landroid/text/SpannableStringBuilder;->length()I

    .line 412
    .line 413
    .line 414
    move-result v0

    .line 415
    const-class v1, Lcom/swmansion/enriched/markdown/spans/ListMarkerAnchorSpan;

    .line 416
    .line 417
    const/4 v4, 0x0

    .line 418
    invoke-virtual {v9, v4, v0, v1}, Landroid/text/SpannableStringBuilder;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 419
    .line 420
    .line 421
    move-result-object v0

    .line 422
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 423
    .line 424
    .line 425
    new-instance v6, Ljava/util/ArrayList;

    .line 426
    .line 427
    invoke-direct {v6}, Ljava/util/ArrayList;-><init>()V

    .line 428
    .line 429
    .line 430
    array-length v1, v0

    .line 431
    const/4 v4, 0x0

    .line 432
    :goto_a
    if-ge v4, v1, :cond_13

    .line 433
    .line 434
    aget-object v5, v0, v4

    .line 435
    .line 436
    move-object v13, v5

    .line 437
    check-cast v13, Lcom/swmansion/enriched/markdown/spans/ListMarkerAnchorSpan;

    .line 438
    .line 439
    invoke-virtual {v13}, Lcom/swmansion/enriched/markdown/spans/ListMarkerAnchorSpan;->getMarker$com_dsh_mobile_react_native_enriched_markdown_release()Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 440
    .line 441
    .line 442
    move-result-object v13

    .line 443
    instance-of v14, v13, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 444
    .line 445
    if-eqz v14, :cond_11

    .line 446
    .line 447
    move-object v7, v13

    .line 448
    check-cast v7, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 449
    .line 450
    goto :goto_b

    .line 451
    :cond_11
    const/4 v7, 0x0

    .line 452
    :goto_b
    if-eqz v7, :cond_12

    .line 453
    .line 454
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->getTaskIndex()I

    .line 455
    .line 456
    .line 457
    move-result v7

    .line 458
    if-ne v7, v3, :cond_12

    .line 459
    .line 460
    invoke-virtual {v6, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 461
    .line 462
    .line 463
    :cond_12
    add-int/lit8 v4, v4, 0x1

    .line 464
    .line 465
    goto :goto_a

    .line 466
    :cond_13
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    .line 467
    .line 468
    .line 469
    move-result v13

    .line 470
    const/4 v0, 0x0

    .line 471
    :goto_c
    if-ge v0, v13, :cond_14

    .line 472
    .line 473
    invoke-virtual {v6, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 474
    .line 475
    .line 476
    move-result-object v1

    .line 477
    add-int/lit8 v14, v0, 0x1

    .line 478
    .line 479
    check-cast v1, Lcom/swmansion/enriched/markdown/spans/ListMarkerAnchorSpan;

    .line 480
    .line 481
    invoke-virtual {v9, v1}, Landroid/text/SpannableStringBuilder;->getSpanStart(Ljava/lang/Object;)I

    .line 482
    .line 483
    .line 484
    move-result v15

    .line 485
    invoke-virtual {v9, v1}, Landroid/text/SpannableStringBuilder;->getSpanEnd(Ljava/lang/Object;)I

    .line 486
    .line 487
    .line 488
    move-result v0

    .line 489
    invoke-virtual {v9, v1}, Landroid/text/SpannableStringBuilder;->removeSpan(Ljava/lang/Object;)V

    .line 490
    .line 491
    .line 492
    new-instance v4, Lcom/swmansion/enriched/markdown/spans/ListMarkerAnchorSpan;

    .line 493
    .line 494
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spans/ListMarkerAnchorSpan;->getMarker$com_dsh_mobile_react_native_enriched_markdown_release()Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 495
    .line 496
    .line 497
    move-result-object v1

    .line 498
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 499
    .line 500
    .line 501
    move-object v5, v1

    .line 502
    check-cast v5, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 503
    .line 504
    move-object/from16 v1, p1

    .line 505
    .line 506
    move v7, v0

    .line 507
    move-object/from16 v21, v6

    .line 508
    .line 509
    move-object/from16 v0, p4

    .line 510
    .line 511
    move-object v6, v4

    .line 512
    move/from16 v4, p3

    .line 513
    .line 514
    invoke-static/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils;->updateTaskListItemCheckedState$toggledCopy(Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/widget/TextView;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;IZLcom/swmansion/enriched/markdown/spans/TaskListSpan;)Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 515
    .line 516
    .line 517
    move-result-object v5

    .line 518
    invoke-direct {v6, v5}, Lcom/swmansion/enriched/markdown/spans/ListMarkerAnchorSpan;-><init>(Lcom/swmansion/enriched/markdown/spans/BaseListSpan;)V

    .line 519
    .line 520
    .line 521
    const/16 v0, 0x21

    .line 522
    .line 523
    invoke-virtual {v9, v6, v15, v7, v0}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 524
    .line 525
    .line 526
    move/from16 v3, p2

    .line 527
    .line 528
    move v0, v14

    .line 529
    move-object/from16 v6, v21

    .line 530
    .line 531
    goto :goto_c

    .line 532
    :cond_14
    move-object/from16 v1, p1

    .line 533
    .line 534
    invoke-virtual/range {p4 .. p4}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTaskListStyle()Lcom/swmansion/enriched/markdown/styles/TaskListStyle;

    .line 535
    .line 536
    .line 537
    move-result-object v0

    .line 538
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->getCheckedTextColor()I

    .line 539
    .line 540
    .line 541
    move-result v14

    .line 542
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->getCheckedStrikethrough()Z

    .line 543
    .line 544
    .line 545
    move-result v15

    .line 546
    invoke-virtual {v9, v10, v11, v12}, Landroid/text/SpannableStringBuilder;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 547
    .line 548
    .line 549
    move-result-object v0

    .line 550
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 551
    .line 552
    .line 553
    new-instance v2, Ljava/util/ArrayList;

    .line 554
    .line 555
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 556
    .line 557
    .line 558
    array-length v3, v0

    .line 559
    const/4 v4, 0x0

    .line 560
    :goto_d
    if-ge v4, v3, :cond_16

    .line 561
    .line 562
    aget-object v5, v0, v4

    .line 563
    .line 564
    move-object v6, v5

    .line 565
    check-cast v6, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 566
    .line 567
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getDepth()I

    .line 568
    .line 569
    .line 570
    move-result v6

    .line 571
    if-le v6, v8, :cond_15

    .line 572
    .line 573
    invoke-virtual {v2, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 574
    .line 575
    .line 576
    :cond_15
    add-int/lit8 v4, v4, 0x1

    .line 577
    .line 578
    goto :goto_d

    .line 579
    :cond_16
    const-class v0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;

    .line 580
    .line 581
    invoke-virtual {v9, v10, v11, v0}, Landroid/text/SpannableStringBuilder;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 582
    .line 583
    .line 584
    move-result-object v0

    .line 585
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 586
    .line 587
    .line 588
    invoke-static {v0}, Lbb;->E([Ljava/lang/Object;)Ljava/util/List;

    .line 589
    .line 590
    .line 591
    move-result-object v0

    .line 592
    invoke-static {v2, v0}, Lp20;->K(Ljava/util/Collection;Ljava/lang/Iterable;)Ljava/util/ArrayList;

    .line 593
    .line 594
    .line 595
    move-result-object v0

    .line 596
    new-instance v2, Ljava/util/ArrayList;

    .line 597
    .line 598
    const/16 v3, 0xa

    .line 599
    .line 600
    invoke-static {v0, v3}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 601
    .line 602
    .line 603
    move-result v4

    .line 604
    invoke-direct {v2, v4}, Ljava/util/ArrayList;-><init>(I)V

    .line 605
    .line 606
    .line 607
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 608
    .line 609
    .line 610
    move-result v4

    .line 611
    const/4 v5, 0x0

    .line 612
    :goto_e
    if-ge v5, v4, :cond_17

    .line 613
    .line 614
    invoke-virtual {v0, v5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 615
    .line 616
    .line 617
    move-result-object v6

    .line 618
    add-int/lit8 v5, v5, 0x1

    .line 619
    .line 620
    invoke-virtual {v9, v6}, Landroid/text/SpannableStringBuilder;->getSpanStart(Ljava/lang/Object;)I

    .line 621
    .line 622
    .line 623
    move-result v7

    .line 624
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 625
    .line 626
    .line 627
    move-result-object v7

    .line 628
    invoke-virtual {v9, v6}, Landroid/text/SpannableStringBuilder;->getSpanEnd(Ljava/lang/Object;)I

    .line 629
    .line 630
    .line 631
    move-result v6

    .line 632
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 633
    .line 634
    .line 635
    move-result-object v6

    .line 636
    new-instance v8, Li12;

    .line 637
    .line 638
    invoke-direct {v8, v7, v6}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 639
    .line 640
    .line 641
    invoke-virtual {v2, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 642
    .line 643
    .line 644
    goto :goto_e

    .line 645
    :cond_17
    new-instance v0, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$$inlined$sortedBy$1;

    .line 646
    .line 647
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils$updateTaskListItemCheckedState$$inlined$sortedBy$1;-><init>()V

    .line 648
    .line 649
    .line 650
    invoke-static {v2, v0}, Lp20;->Q(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/util/List;

    .line 651
    .line 652
    .line 653
    move-result-object v12

    .line 654
    move-object/from16 v8, p0

    .line 655
    .line 656
    move/from16 v13, p3

    .line 657
    .line 658
    move-object/from16 v16, p4

    .line 659
    .line 660
    invoke-direct/range {v8 .. v16}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils;->applyDecorationsToRanges(Landroid/text/Spannable;IILjava/util/List;ZIZLcom/swmansion/enriched/markdown/styles/StyleConfig;)V

    .line 661
    .line 662
    .line 663
    move-object/from16 v6, v19

    .line 664
    .line 665
    check-cast v6, Landroid/text/Spannable;

    .line 666
    .line 667
    invoke-interface {v6}, Ljava/lang/CharSequence;->length()I

    .line 668
    .line 669
    .line 670
    move-result v0

    .line 671
    const-class v2, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 672
    .line 673
    const/4 v4, 0x0

    .line 674
    invoke-interface {v6, v4, v0, v2}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 675
    .line 676
    .line 677
    move-result-object v0

    .line 678
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 679
    .line 680
    .line 681
    invoke-static {v0}, Lbb;->E([Ljava/lang/Object;)Ljava/util/List;

    .line 682
    .line 683
    .line 684
    move-result-object v0

    .line 685
    new-instance v4, Ljava/util/LinkedHashMap;

    .line 686
    .line 687
    invoke-static {v0, v3}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 688
    .line 689
    .line 690
    move-result v3

    .line 691
    invoke-static {v3}, Lfp1;->d(I)I

    .line 692
    .line 693
    .line 694
    move-result v3

    .line 695
    const/16 v5, 0x10

    .line 696
    .line 697
    if-ge v3, v5, :cond_18

    .line 698
    .line 699
    move v3, v5

    .line 700
    :cond_18
    invoke-direct {v4, v3}, Ljava/util/LinkedHashMap;-><init>(I)V

    .line 701
    .line 702
    .line 703
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 704
    .line 705
    .line 706
    move-result-object v3

    .line 707
    :goto_f
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 708
    .line 709
    .line 710
    move-result v5

    .line 711
    if-eqz v5, :cond_19

    .line 712
    .line 713
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 714
    .line 715
    .line 716
    move-result-object v5

    .line 717
    move-object v7, v5

    .line 718
    check-cast v7, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 719
    .line 720
    invoke-interface {v6, v7}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 721
    .line 722
    .line 723
    move-result v7

    .line 724
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 725
    .line 726
    .line 727
    move-result-object v7

    .line 728
    invoke-interface {v4, v5, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 729
    .line 730
    .line 731
    goto :goto_f

    .line 732
    :cond_19
    invoke-virtual {v1, v9}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 733
    .line 734
    .line 735
    invoke-virtual {v9}, Landroid/text/SpannableStringBuilder;->length()I

    .line 736
    .line 737
    .line 738
    move-result v3

    .line 739
    const/4 v5, 0x0

    .line 740
    invoke-virtual {v9, v5, v3, v2}, Landroid/text/SpannableStringBuilder;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 741
    .line 742
    .line 743
    move-result-object v2

    .line 744
    check-cast v2, [Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 745
    .line 746
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 747
    .line 748
    .line 749
    move-result-object v0

    .line 750
    :goto_10
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 751
    .line 752
    .line 753
    move-result v3

    .line 754
    if-eqz v3, :cond_1e

    .line 755
    .line 756
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 757
    .line 758
    .line 759
    move-result-object v3

    .line 760
    check-cast v3, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 761
    .line 762
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 763
    .line 764
    .line 765
    array-length v5, v2

    .line 766
    const/4 v6, 0x0

    .line 767
    :goto_11
    if-ge v6, v5, :cond_1b

    .line 768
    .line 769
    aget-object v7, v2, v6

    .line 770
    .line 771
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->getImageUrl()Ljava/lang/String;

    .line 772
    .line 773
    .line 774
    move-result-object v8

    .line 775
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->getImageUrl()Ljava/lang/String;

    .line 776
    .line 777
    .line 778
    move-result-object v10

    .line 779
    invoke-static {v8, v10}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 780
    .line 781
    .line 782
    move-result v8

    .line 783
    if-eqz v8, :cond_1a

    .line 784
    .line 785
    invoke-virtual {v9, v7}, Landroid/text/SpannableStringBuilder;->getSpanStart(Ljava/lang/Object;)I

    .line 786
    .line 787
    .line 788
    move-result v8

    .line 789
    invoke-virtual {v4, v3}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 790
    .line 791
    .line 792
    move-result-object v10

    .line 793
    check-cast v10, Ljava/lang/Integer;

    .line 794
    .line 795
    if-eqz v10, :cond_1a

    .line 796
    .line 797
    invoke-virtual {v10}, Ljava/lang/Integer;->intValue()I

    .line 798
    .line 799
    .line 800
    move-result v10

    .line 801
    if-eq v8, v10, :cond_1c

    .line 802
    .line 803
    :cond_1a
    add-int/lit8 v6, v6, 0x1

    .line 804
    .line 805
    goto :goto_11

    .line 806
    :cond_1b
    const/4 v7, 0x0

    .line 807
    :cond_1c
    if-eqz v7, :cond_1d

    .line 808
    .line 809
    move-object v3, v7

    .line 810
    :cond_1d
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 811
    .line 812
    .line 813
    const/4 v5, 0x2

    .line 814
    const/4 v6, 0x0

    .line 815
    invoke-static {v3, v1, v6, v5, v6}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->registerTextView$default(Lcom/swmansion/enriched/markdown/spans/ImageSpan;Landroid/widget/TextView;Lsy0;ILjava/lang/Object;)V

    .line 816
    .line 817
    .line 818
    goto :goto_10

    .line 819
    :cond_1e
    invoke-virtual {v1}, Landroid/view/View;->invalidate()V

    .line 820
    .line 821
    .line 822
    return v17

    .line 823
    :cond_1f
    invoke-static {}, Lw41;->i()V

    .line 824
    .line 825
    .line 826
    const/16 v18, 0x0

    .line 827
    .line 828
    return v18

    .line 829
    :cond_20
    move/from16 v18, v7

    .line 830
    .line 831
    invoke-static {}, Lw41;->i()V

    .line 832
    .line 833
    .line 834
    return v18

    .line 835
    :cond_21
    return v17
.end method
