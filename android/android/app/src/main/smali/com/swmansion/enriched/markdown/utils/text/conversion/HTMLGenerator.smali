.class public final Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;,
        Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;,
        Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;,
        Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$WhenMappings;
    }
.end annotation


# static fields
.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;

.field private static final OBJECT_REPLACEMENT_CHAR:C = '\ufffc'

.field private static final TYPE_BLOCKQUOTE:I = 0x8

.field private static final TYPE_CODE_BLOCK:I = 0x7

.field private static final TYPE_H1:I = 0x1

.field private static final TYPE_H6:I = 0x6

.field private static final TYPE_NORMAL:I = 0x0

.field private static final TYPE_ORDERED_LIST:I = 0x9

.field private static final TYPE_TASK_LIST:I = 0xb

.field private static final TYPE_UNORDERED_LIST:I = 0xa


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;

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

.method private final alignmentToCSS(Landroid/text/Layout$Alignment;)Ljava/lang/String;
    .locals 0

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 4
    .line 5
    .line 6
    move-result p1

    .line 7
    aget p0, p0, p1

    .line 8
    .line 9
    const/4 p1, 0x1

    .line 10
    if-eq p0, p1, :cond_1

    .line 11
    .line 12
    const/4 p1, 0x2

    .line 13
    if-eq p0, p1, :cond_0

    .line 14
    .line 15
    const-string p0, "left"

    .line 16
    .line 17
    return-object p0

    .line 18
    :cond_0
    const-string p0, "right"

    .line 19
    .line 20
    return-object p0

    .line 21
    :cond_1
    const-string p0, "center"

    .line 22
    .line 23
    return-object p0
.end method

.method private final appendReplacementChar(Ljava/lang/StringBuilder;Landroid/text/Spannable;ILcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;)V
    .locals 6

    .line 1
    add-int/lit8 v3, p3, 0x1

    .line 2
    .line 3
    const-class v4, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 4
    .line 5
    invoke-interface {p2, p3, v3, v4}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object v4

    .line 9
    check-cast v4, [Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 10
    .line 11
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    array-length v5, v4

    .line 15
    if-nez v5, :cond_1

    .line 16
    .line 17
    invoke-direct {p0, p2, p3, v3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->extractMathLatex(Landroid/text/Spannable;II)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v2

    .line 21
    if-eqz v2, :cond_0

    .line 22
    .line 23
    const-string v0, "<code style=\"background-color: "

    .line 24
    .line 25
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getCodeBgColor()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    const-string v0, "; color: "

    .line 36
    .line 37
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getCodeColor()Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object v0

    .line 44
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    const-string v0, "; padding: "

    .line 48
    .line 49
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 50
    .line 51
    .line 52
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getCodePadding()Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object v0

    .line 56
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 57
    .line 58
    .line 59
    const-string v0, "; border-radius: "

    .line 60
    .line 61
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 62
    .line 63
    .line 64
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getCodeBorderRadius()Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object v0

    .line 68
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 69
    .line 70
    .line 71
    const-string v0, "; font-size: "

    .line 72
    .line 73
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 74
    .line 75
    .line 76
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getCodeFontSize()Ljava/lang/String;

    .line 77
    .line 78
    .line 79
    move-result-object v0

    .line 80
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 81
    .line 82
    .line 83
    const-string v0, "; font-family: Menlo, Monaco, Consolas, monospace;\">"

    .line 84
    .line 85
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 86
    .line 87
    .line 88
    const/4 v4, 0x4

    .line 89
    const/4 v5, 0x0

    .line 90
    const/4 v3, 0x0

    .line 91
    move-object v0, p0

    .line 92
    move-object v1, p1

    .line 93
    invoke-static/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->escapeHTMLTo$default(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;Ljava/lang/StringBuilder;Ljava/lang/String;ZILjava/lang/Object;)V

    .line 94
    .line 95
    .line 96
    const-string v0, "</code>"

    .line 97
    .line 98
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 99
    .line 100
    .line 101
    :cond_0
    return-void

    .line 102
    :cond_1
    const/4 v0, 0x0

    .line 103
    aget-object v0, v4, v0

    .line 104
    .line 105
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->isInline()Z

    .line 106
    .line 107
    .line 108
    move-result v2

    .line 109
    if-eqz v2, :cond_2

    .line 110
    .line 111
    const-string v2, "<img src=\""

    .line 112
    .line 113
    invoke-virtual {p1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 114
    .line 115
    .line 116
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->getImageUrl()Ljava/lang/String;

    .line 117
    .line 118
    .line 119
    move-result-object v2

    .line 120
    const/4 v4, 0x4

    .line 121
    const/4 v5, 0x0

    .line 122
    const/4 v3, 0x0

    .line 123
    move-object v0, p0

    .line 124
    move-object v1, p1

    .line 125
    invoke-static/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->escapeHTMLTo$default(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;Ljava/lang/StringBuilder;Ljava/lang/String;ZILjava/lang/Object;)V

    .line 126
    .line 127
    .line 128
    const-string v0, "\" style=\"height: "

    .line 129
    .line 130
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 131
    .line 132
    .line 133
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getInlineImageHeight()Ljava/lang/String;

    .line 134
    .line 135
    .line 136
    move-result-object v0

    .line 137
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 138
    .line 139
    .line 140
    const-string v0, "; width: auto; vertical-align: "

    .line 141
    .line 142
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 143
    .line 144
    .line 145
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getInlineImageVerticalAlign()Ljava/lang/String;

    .line 146
    .line 147
    .line 148
    move-result-object v0

    .line 149
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 150
    .line 151
    .line 152
    const-string v0, ";\">"

    .line 153
    .line 154
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 155
    .line 156
    .line 157
    return-void

    .line 158
    :cond_2
    const-string v2, "</p><div style=\"margin-bottom: "

    .line 159
    .line 160
    invoke-virtual {p1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 161
    .line 162
    .line 163
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getImageMarginBottom()I

    .line 164
    .line 165
    .line 166
    move-result v2

    .line 167
    invoke-virtual {p1, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 168
    .line 169
    .line 170
    const-string v2, "px;\"><img src=\""

    .line 171
    .line 172
    invoke-virtual {p1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 173
    .line 174
    .line 175
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->getImageUrl()Ljava/lang/String;

    .line 176
    .line 177
    .line 178
    move-result-object v2

    .line 179
    const/4 v4, 0x4

    .line 180
    const/4 v5, 0x0

    .line 181
    const/4 v3, 0x0

    .line 182
    move-object v0, p0

    .line 183
    move-object v1, p1

    .line 184
    invoke-static/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->escapeHTMLTo$default(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;Ljava/lang/StringBuilder;Ljava/lang/String;ZILjava/lang/Object;)V

    .line 185
    .line 186
    .line 187
    const-string v0, "\" style=\"max-width: 100%; border-radius: "

    .line 188
    .line 189
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 190
    .line 191
    .line 192
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getImageBorderRadius()I

    .line 193
    .line 194
    .line 195
    move-result v0

    .line 196
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 197
    .line 198
    .line 199
    const-string v0, "px;\"></div><p>"

    .line 200
    .line 201
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 202
    .line 203
    .line 204
    return-void
.end method

.method private final appendStyledSegment(Ljava/lang/StringBuilder;Landroid/text/Spannable;IILjava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;Z)V
    .locals 17

    .line 1
    move-object/from16 v1, p1

    .line 2
    .line 3
    move-object/from16 v0, p2

    .line 4
    .line 5
    move/from16 v2, p3

    .line 6
    .line 7
    move/from16 v3, p4

    .line 8
    .line 9
    const-class v4, Lcom/swmansion/enriched/markdown/spans/StrongSpan;

    .line 10
    .line 11
    invoke-interface {v0, v2, v3, v4}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object v4

    .line 15
    check-cast v4, [Lcom/swmansion/enriched/markdown/spans/StrongSpan;

    .line 16
    .line 17
    const-class v5, Landroid/text/style/StyleSpan;

    .line 18
    .line 19
    invoke-interface {v0, v2, v3, v5}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object v5

    .line 23
    check-cast v5, [Landroid/text/style/StyleSpan;

    .line 24
    .line 25
    const-class v6, Lcom/swmansion/enriched/markdown/spans/EmphasisSpan;

    .line 26
    .line 27
    invoke-interface {v0, v2, v3, v6}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object v6

    .line 31
    check-cast v6, [Lcom/swmansion/enriched/markdown/spans/EmphasisSpan;

    .line 32
    .line 33
    const-class v7, Landroid/text/style/UnderlineSpan;

    .line 34
    .line 35
    invoke-interface {v0, v2, v3, v7}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object v7

    .line 39
    check-cast v7, [Landroid/text/style/UnderlineSpan;

    .line 40
    .line 41
    const-class v8, Lcom/swmansion/enriched/markdown/spans/StrikethroughSpan;

    .line 42
    .line 43
    invoke-interface {v0, v2, v3, v8}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    move-result-object v8

    .line 47
    check-cast v8, [Lcom/swmansion/enriched/markdown/spans/StrikethroughSpan;

    .line 48
    .line 49
    const-class v9, Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 50
    .line 51
    invoke-interface {v0, v2, v3, v9}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    move-result-object v9

    .line 55
    check-cast v9, [Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 56
    .line 57
    const-class v10, Lcom/swmansion/enriched/markdown/spans/CodeSpan;

    .line 58
    .line 59
    invoke-interface {v0, v2, v3, v10}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    move-result-object v10

    .line 63
    check-cast v10, [Lcom/swmansion/enriched/markdown/spans/CodeSpan;

    .line 64
    .line 65
    const-class v11, Lcom/swmansion/enriched/markdown/spans/HighlightSpan;

    .line 66
    .line 67
    invoke-interface {v0, v2, v3, v11}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 68
    .line 69
    .line 70
    move-result-object v0

    .line 71
    check-cast v0, [Lcom/swmansion/enriched/markdown/spans/HighlightSpan;

    .line 72
    .line 73
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 74
    .line 75
    .line 76
    array-length v2, v4

    .line 77
    const/4 v3, 0x3

    .line 78
    const/4 v12, 0x1

    .line 79
    if-nez v2, :cond_1

    .line 80
    .line 81
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 82
    .line 83
    .line 84
    array-length v2, v5

    .line 85
    const/4 v4, 0x0

    .line 86
    :goto_0
    if-ge v4, v2, :cond_0

    .line 87
    .line 88
    aget-object v13, v5, v4

    .line 89
    .line 90
    invoke-virtual {v13}, Landroid/text/style/StyleSpan;->getStyle()I

    .line 91
    .line 92
    .line 93
    move-result v14

    .line 94
    if-eq v14, v12, :cond_1

    .line 95
    .line 96
    invoke-virtual {v13}, Landroid/text/style/StyleSpan;->getStyle()I

    .line 97
    .line 98
    .line 99
    move-result v13

    .line 100
    if-eq v13, v3, :cond_1

    .line 101
    .line 102
    add-int/lit8 v4, v4, 0x1

    .line 103
    .line 104
    goto :goto_0

    .line 105
    :cond_0
    const/4 v13, 0x0

    .line 106
    goto :goto_1

    .line 107
    :cond_1
    move v13, v12

    .line 108
    :goto_1
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 109
    .line 110
    .line 111
    array-length v2, v6

    .line 112
    if-nez v2, :cond_3

    .line 113
    .line 114
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 115
    .line 116
    .line 117
    array-length v2, v5

    .line 118
    const/4 v4, 0x0

    .line 119
    :goto_2
    if-ge v4, v2, :cond_2

    .line 120
    .line 121
    aget-object v6, v5, v4

    .line 122
    .line 123
    invoke-virtual {v6}, Landroid/text/style/StyleSpan;->getStyle()I

    .line 124
    .line 125
    .line 126
    move-result v14

    .line 127
    const/4 v15, 0x2

    .line 128
    if-eq v14, v15, :cond_3

    .line 129
    .line 130
    invoke-virtual {v6}, Landroid/text/style/StyleSpan;->getStyle()I

    .line 131
    .line 132
    .line 133
    move-result v6

    .line 134
    if-eq v6, v3, :cond_3

    .line 135
    .line 136
    add-int/lit8 v4, v4, 0x1

    .line 137
    .line 138
    goto :goto_2

    .line 139
    :cond_2
    const/4 v6, 0x0

    .line 140
    goto :goto_3

    .line 141
    :cond_3
    move v6, v12

    .line 142
    :goto_3
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 143
    .line 144
    .line 145
    array-length v2, v7

    .line 146
    if-eqz v2, :cond_4

    .line 147
    .line 148
    move v7, v12

    .line 149
    goto :goto_4

    .line 150
    :cond_4
    const/4 v7, 0x0

    .line 151
    :goto_4
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 152
    .line 153
    .line 154
    array-length v2, v8

    .line 155
    if-eqz v2, :cond_5

    .line 156
    .line 157
    move v8, v12

    .line 158
    goto :goto_5

    .line 159
    :cond_5
    const/4 v8, 0x0

    .line 160
    :goto_5
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 161
    .line 162
    .line 163
    invoke-static {v9}, Lbb;->u([Ljava/lang/Object;)Ljava/lang/Object;

    .line 164
    .line 165
    .line 166
    move-result-object v2

    .line 167
    move-object v9, v2

    .line 168
    check-cast v9, Lcom/swmansion/enriched/markdown/spans/LinkSpan;

    .line 169
    .line 170
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 171
    .line 172
    .line 173
    array-length v2, v10

    .line 174
    if-eqz v2, :cond_6

    .line 175
    .line 176
    if-nez p7, :cond_6

    .line 177
    .line 178
    move v10, v12

    .line 179
    goto :goto_6

    .line 180
    :cond_6
    const/4 v10, 0x0

    .line 181
    :goto_6
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 182
    .line 183
    .line 184
    array-length v0, v0

    .line 185
    if-eqz v0, :cond_7

    .line 186
    .line 187
    move v14, v12

    .line 188
    goto :goto_7

    .line 189
    :cond_7
    const/4 v14, 0x0

    .line 190
    :goto_7
    const-string v15, "; color: "

    .line 191
    .line 192
    const-string v0, ";\">"

    .line 193
    .line 194
    if-eqz v14, :cond_9

    .line 195
    .line 196
    const-string v2, "<mark style=\"background-color: "

    .line 197
    .line 198
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 199
    .line 200
    .line 201
    invoke-virtual/range {p6 .. p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getHighlightBackgroundColor()Ljava/lang/String;

    .line 202
    .line 203
    .line 204
    move-result-object v2

    .line 205
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 206
    .line 207
    .line 208
    invoke-virtual/range {p6 .. p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getHighlightColor()Ljava/lang/String;

    .line 209
    .line 210
    .line 211
    move-result-object v2

    .line 212
    invoke-virtual/range {p6 .. p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getParagraphColor()Ljava/lang/String;

    .line 213
    .line 214
    .line 215
    move-result-object v3

    .line 216
    invoke-static {v2, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 217
    .line 218
    .line 219
    move-result v2

    .line 220
    if-nez v2, :cond_8

    .line 221
    .line 222
    invoke-virtual {v1, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 223
    .line 224
    .line 225
    invoke-virtual/range {p6 .. p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getHighlightColor()Ljava/lang/String;

    .line 226
    .line 227
    .line 228
    move-result-object v2

    .line 229
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 230
    .line 231
    .line 232
    goto :goto_8

    .line 233
    :cond_8
    const-string v2, "; color: inherit"

    .line 234
    .line 235
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 236
    .line 237
    .line 238
    :goto_8
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 239
    .line 240
    .line 241
    :cond_9
    if-eqz v9, :cond_c

    .line 242
    .line 243
    const-string v2, "<a href=\""

    .line 244
    .line 245
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 246
    .line 247
    .line 248
    move-object v2, v0

    .line 249
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;

    .line 250
    .line 251
    move-object v3, v2

    .line 252
    invoke-virtual {v9}, Lcom/swmansion/enriched/markdown/spans/LinkSpan;->getUrl()Ljava/lang/String;

    .line 253
    .line 254
    .line 255
    move-result-object v2

    .line 256
    const/4 v4, 0x4

    .line 257
    const/4 v5, 0x0

    .line 258
    move-object/from16 v16, v3

    .line 259
    .line 260
    const/4 v3, 0x0

    .line 261
    move-object/from16 v11, v16

    .line 262
    .line 263
    const/16 p2, 0x0

    .line 264
    .line 265
    invoke-static/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->escapeHTMLTo$default(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;Ljava/lang/StringBuilder;Ljava/lang/String;ZILjava/lang/Object;)V

    .line 266
    .line 267
    .line 268
    const-string v0, "\" style=\"color: "

    .line 269
    .line 270
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 271
    .line 272
    .line 273
    invoke-virtual/range {p6 .. p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getLinkColor()Ljava/lang/String;

    .line 274
    .line 275
    .line 276
    move-result-object v0

    .line 277
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 278
    .line 279
    .line 280
    const-string v0, "; text-decoration: "

    .line 281
    .line 282
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 283
    .line 284
    .line 285
    invoke-virtual/range {p6 .. p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getLinkUnderline()Z

    .line 286
    .line 287
    .line 288
    move-result v0

    .line 289
    if-eqz v0, :cond_a

    .line 290
    .line 291
    const-string v0, "underline"

    .line 292
    .line 293
    goto :goto_9

    .line 294
    :cond_a
    const-string v0, "none"

    .line 295
    .line 296
    :goto_9
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 297
    .line 298
    .line 299
    invoke-virtual/range {p6 .. p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getLinkFontFamily()Ljava/lang/String;

    .line 300
    .line 301
    .line 302
    move-result-object v0

    .line 303
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 304
    .line 305
    .line 306
    move-result v0

    .line 307
    if-lez v0, :cond_b

    .line 308
    .line 309
    const-string v0, "; font-family: \'"

    .line 310
    .line 311
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 312
    .line 313
    .line 314
    invoke-virtual/range {p6 .. p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getLinkFontFamily()Ljava/lang/String;

    .line 315
    .line 316
    .line 317
    move-result-object v0

    .line 318
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 319
    .line 320
    .line 321
    const-string v0, "\'"

    .line 322
    .line 323
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 324
    .line 325
    .line 326
    :cond_b
    invoke-virtual {v1, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 327
    .line 328
    .line 329
    goto :goto_a

    .line 330
    :cond_c
    move-object v11, v0

    .line 331
    const/16 p2, 0x0

    .line 332
    .line 333
    :goto_a
    if-eqz v10, :cond_d

    .line 334
    .line 335
    const-string v0, "<code style=\"background-color: "

    .line 336
    .line 337
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 338
    .line 339
    .line 340
    invoke-virtual/range {p6 .. p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getCodeBgColor()Ljava/lang/String;

    .line 341
    .line 342
    .line 343
    move-result-object v0

    .line 344
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 345
    .line 346
    .line 347
    invoke-virtual {v1, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 348
    .line 349
    .line 350
    invoke-virtual/range {p6 .. p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getCodeColor()Ljava/lang/String;

    .line 351
    .line 352
    .line 353
    move-result-object v0

    .line 354
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 355
    .line 356
    .line 357
    const-string v0, "; padding: "

    .line 358
    .line 359
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 360
    .line 361
    .line 362
    invoke-virtual/range {p6 .. p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getCodePadding()Ljava/lang/String;

    .line 363
    .line 364
    .line 365
    move-result-object v0

    .line 366
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 367
    .line 368
    .line 369
    const-string v0, "; border-radius: "

    .line 370
    .line 371
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 372
    .line 373
    .line 374
    invoke-virtual/range {p6 .. p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getCodeBorderRadius()Ljava/lang/String;

    .line 375
    .line 376
    .line 377
    move-result-object v0

    .line 378
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 379
    .line 380
    .line 381
    const-string v0, "; font-size: "

    .line 382
    .line 383
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 384
    .line 385
    .line 386
    invoke-virtual/range {p6 .. p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getCodeFontSize()Ljava/lang/String;

    .line 387
    .line 388
    .line 389
    move-result-object v0

    .line 390
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 391
    .line 392
    .line 393
    const-string v0, "; font-family: Menlo, Monaco, Consolas, monospace;\">"

    .line 394
    .line 395
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 396
    .line 397
    .line 398
    :cond_d
    if-eqz v13, :cond_f

    .line 399
    .line 400
    invoke-virtual/range {p6 .. p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getStrongColor()Ljava/lang/String;

    .line 401
    .line 402
    .line 403
    move-result-object v0

    .line 404
    if-eqz v0, :cond_e

    .line 405
    .line 406
    const-string v0, "<strong style=\"color: "

    .line 407
    .line 408
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 409
    .line 410
    .line 411
    invoke-virtual/range {p6 .. p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getStrongColor()Ljava/lang/String;

    .line 412
    .line 413
    .line 414
    move-result-object v0

    .line 415
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 416
    .line 417
    .line 418
    invoke-virtual {v1, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 419
    .line 420
    .line 421
    goto :goto_b

    .line 422
    :cond_e
    const-string v0, "<strong>"

    .line 423
    .line 424
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 425
    .line 426
    .line 427
    :cond_f
    :goto_b
    if-eqz v6, :cond_11

    .line 428
    .line 429
    invoke-virtual/range {p6 .. p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getEmphasisColor()Ljava/lang/String;

    .line 430
    .line 431
    .line 432
    move-result-object v0

    .line 433
    if-eqz v0, :cond_10

    .line 434
    .line 435
    const-string v0, "<em style=\"color: "

    .line 436
    .line 437
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 438
    .line 439
    .line 440
    invoke-virtual/range {p6 .. p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getEmphasisColor()Ljava/lang/String;

    .line 441
    .line 442
    .line 443
    move-result-object v0

    .line 444
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 445
    .line 446
    .line 447
    invoke-virtual {v1, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 448
    .line 449
    .line 450
    goto :goto_c

    .line 451
    :cond_10
    const-string v0, "<em>"

    .line 452
    .line 453
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 454
    .line 455
    .line 456
    :cond_11
    :goto_c
    if-eqz v8, :cond_13

    .line 457
    .line 458
    invoke-virtual/range {p6 .. p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getStrikethroughColor()Ljava/lang/String;

    .line 459
    .line 460
    .line 461
    move-result-object v0

    .line 462
    if-eqz v0, :cond_12

    .line 463
    .line 464
    const-string v0, "<s style=\"text-decoration-color: "

    .line 465
    .line 466
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 467
    .line 468
    .line 469
    invoke-virtual/range {p6 .. p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getStrikethroughColor()Ljava/lang/String;

    .line 470
    .line 471
    .line 472
    move-result-object v0

    .line 473
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 474
    .line 475
    .line 476
    invoke-virtual {v1, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 477
    .line 478
    .line 479
    goto :goto_d

    .line 480
    :cond_12
    const-string v0, "<s>"

    .line 481
    .line 482
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 483
    .line 484
    .line 485
    :cond_13
    :goto_d
    if-eqz v7, :cond_15

    .line 486
    .line 487
    if-nez v9, :cond_15

    .line 488
    .line 489
    invoke-virtual/range {p6 .. p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getUnderlineColor()Ljava/lang/String;

    .line 490
    .line 491
    .line 492
    move-result-object v0

    .line 493
    if-eqz v0, :cond_14

    .line 494
    .line 495
    const-string v0, "<u style=\"text-decoration-color: "

    .line 496
    .line 497
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 498
    .line 499
    .line 500
    invoke-virtual/range {p6 .. p6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getUnderlineColor()Ljava/lang/String;

    .line 501
    .line 502
    .line 503
    move-result-object v0

    .line 504
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 505
    .line 506
    .line 507
    invoke-virtual {v1, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 508
    .line 509
    .line 510
    goto :goto_e

    .line 511
    :cond_14
    const-string v0, "<u>"

    .line 512
    .line 513
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 514
    .line 515
    .line 516
    :cond_15
    :goto_e
    new-array v0, v12, [C

    .line 517
    .line 518
    const/16 v2, 0xa

    .line 519
    .line 520
    aput-char v2, v0, p2

    .line 521
    .line 522
    move-object/from16 v2, p5

    .line 523
    .line 524
    invoke-static {v2, v0}, Lrq2;->T(Ljava/lang/String;[C)Ljava/lang/String;

    .line 525
    .line 526
    .line 527
    move-result-object v0

    .line 528
    xor-int/lit8 v2, p7, 0x1

    .line 529
    .line 530
    move-object/from16 v3, p0

    .line 531
    .line 532
    invoke-direct {v3, v1, v0, v2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->escapeHTMLTo(Ljava/lang/StringBuilder;Ljava/lang/String;Z)V

    .line 533
    .line 534
    .line 535
    if-eqz v7, :cond_16

    .line 536
    .line 537
    if-nez v9, :cond_16

    .line 538
    .line 539
    const-string v0, "</u>"

    .line 540
    .line 541
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 542
    .line 543
    .line 544
    :cond_16
    if-eqz v8, :cond_17

    .line 545
    .line 546
    const-string v0, "</s>"

    .line 547
    .line 548
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 549
    .line 550
    .line 551
    :cond_17
    if-eqz v6, :cond_18

    .line 552
    .line 553
    const-string v0, "</em>"

    .line 554
    .line 555
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 556
    .line 557
    .line 558
    :cond_18
    if-eqz v13, :cond_19

    .line 559
    .line 560
    const-string v0, "</strong>"

    .line 561
    .line 562
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 563
    .line 564
    .line 565
    :cond_19
    if-eqz v10, :cond_1a

    .line 566
    .line 567
    const-string v0, "</code>"

    .line 568
    .line 569
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 570
    .line 571
    .line 572
    :cond_1a
    if-eqz v9, :cond_1b

    .line 573
    .line 574
    const-string v0, "</a>"

    .line 575
    .line 576
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 577
    .line 578
    .line 579
    :cond_1b
    if-eqz v14, :cond_1c

    .line 580
    .line 581
    const-string v0, "</mark>"

    .line 582
    .line 583
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 584
    .line 585
    .line 586
    :cond_1c
    return-void
.end method

.method private final closeAllBlockquotes(Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;)V
    .locals 0

    .line 1
    :goto_0
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getBlockquoteDepth()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-ltz p0, :cond_0

    .line 6
    .line 7
    const-string p0, "</blockquote>"

    .line 8
    .line 9
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 10
    .line 11
    .line 12
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getBlockquoteDepth()I

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    add-int/lit8 p0, p0, -0x1

    .line 17
    .line 18
    invoke-virtual {p2, p0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->setBlockquoteDepth(I)V

    .line 19
    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    const/4 p0, 0x0

    .line 23
    invoke-virtual {p2, p0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->setInBlockquote(Z)V

    .line 24
    .line 25
    .line 26
    return-void
.end method

.method private final closeCodeBlockIfOpen(Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;)V
    .locals 1

    .line 1
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getInCodeBlock()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    invoke-virtual {p2, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->setInCodeBlock(Z)V

    .line 9
    .line 10
    .line 11
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getCodeBlockLines()Ljava/util/ArrayList;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-direct {p0, p1, v0, p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->outputCodeBlock(Ljava/lang/StringBuilder;Ljava/util/List;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getCodeBlockLines()Ljava/util/ArrayList;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    invoke-virtual {p0}, Ljava/util/ArrayList;->clear()V

    .line 23
    .line 24
    .line 25
    :cond_0
    return-void
.end method

.method private final closeListsIfOpen(Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;)V
    .locals 1

    .line 1
    :goto_0
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getOpenListTypes()Ljava/util/ArrayList;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-interface {p0}, Ljava/util/Collection;->isEmpty()Z

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    if-nez p0, :cond_1

    .line 10
    .line 11
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getOpenListTypes()Ljava/util/ArrayList;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    invoke-static {p0}, Lp20;->G(Ljava/util/List;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    check-cast p0, Ljava/lang/Boolean;

    .line 20
    .line 21
    invoke-virtual {p0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    if-eqz p0, :cond_0

    .line 26
    .line 27
    const-string p0, "</ol>"

    .line 28
    .line 29
    goto :goto_1

    .line 30
    :cond_0
    const-string p0, "</ul>"

    .line 31
    .line 32
    :goto_1
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getOpenListTypes()Ljava/util/ArrayList;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getOpenListTypes()Ljava/util/ArrayList;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    invoke-static {v0}, Lq20;->e(Ljava/util/List;)I

    .line 44
    .line 45
    .line 46
    move-result v0

    .line 47
    invoke-virtual {p0, v0}, Ljava/util/ArrayList;->remove(I)Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    goto :goto_0

    .line 51
    :cond_1
    const/4 p0, -0x1

    .line 52
    invoke-virtual {p2, p0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->setListDepth(I)V

    .line 53
    .line 54
    .line 55
    return-void
.end method

.method private final closeRemainingContainers(Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->closeCodeBlockIfOpen(Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;)V

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->closeAllBlockquotes(Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;)V

    .line 5
    .line 6
    .line 7
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->closeListsIfOpen(Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method private final collectParagraphs(Landroid/text/Spannable;)Ljava/util/ArrayList;
    .locals 10
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/text/Spannable;",
            ")",
            "Ljava/util/ArrayList<",
            "Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    new-instance v1, Ljava/util/ArrayList;

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 8
    .line 9
    .line 10
    move-result v2

    .line 11
    div-int/lit8 v2, v2, 0x28

    .line 12
    .line 13
    const/4 v3, 0x1

    .line 14
    add-int/2addr v2, v3

    .line 15
    invoke-direct {v1, v2}, Ljava/util/ArrayList;-><init>(I)V

    .line 16
    .line 17
    .line 18
    const/4 v2, 0x0

    .line 19
    move v5, v2

    .line 20
    :goto_0
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 21
    .line 22
    .line 23
    move-result v4

    .line 24
    if-ge v5, v4, :cond_3

    .line 25
    .line 26
    const/16 v4, 0xa

    .line 27
    .line 28
    const/4 v6, 0x4

    .line 29
    invoke-static {v0, v4, v5, v6}, Lrq2;->u(Ljava/lang/CharSequence;CII)I

    .line 30
    .line 31
    .line 32
    move-result v4

    .line 33
    const/4 v6, -0x1

    .line 34
    if-ne v4, v6, :cond_0

    .line 35
    .line 36
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 37
    .line 38
    .line 39
    move-result v4

    .line 40
    :goto_1
    move v6, v4

    .line 41
    goto :goto_2

    .line 42
    :cond_0
    add-int/lit8 v4, v4, 0x1

    .line 43
    .line 44
    goto :goto_1

    .line 45
    :goto_2
    invoke-direct {p0, p1, v5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->innermostListSpan(Landroid/text/Spannable;I)Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 46
    .line 47
    .line 48
    move-result-object v4

    .line 49
    invoke-direct {p0, p1, v5, v4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->getParagraphType(Landroid/text/Spannable;ILcom/swmansion/enriched/markdown/spans/BaseListSpan;)I

    .line 50
    .line 51
    .line 52
    move-result v7

    .line 53
    invoke-direct {p0, p1, v5, v7, v4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->getDepthForType(Landroid/text/Spannable;IILcom/swmansion/enriched/markdown/spans/BaseListSpan;)I

    .line 54
    .line 55
    .line 56
    move-result v8

    .line 57
    const/16 v9, 0xb

    .line 58
    .line 59
    if-ne v7, v9, :cond_2

    .line 60
    .line 61
    instance-of v9, v4, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 62
    .line 63
    if-eqz v9, :cond_1

    .line 64
    .line 65
    check-cast v4, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 66
    .line 67
    goto :goto_3

    .line 68
    :cond_1
    const/4 v4, 0x0

    .line 69
    :goto_3
    if-eqz v4, :cond_2

    .line 70
    .line 71
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;->isChecked()Z

    .line 72
    .line 73
    .line 74
    move-result v4

    .line 75
    if-ne v4, v3, :cond_2

    .line 76
    .line 77
    move v9, v3

    .line 78
    goto :goto_4

    .line 79
    :cond_2
    move v9, v2

    .line 80
    :goto_4
    new-instance v4, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;

    .line 81
    .line 82
    invoke-direct/range {v4 .. v9}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;-><init>(IIIIZ)V

    .line 83
    .line 84
    .line 85
    invoke-virtual {v1, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 86
    .line 87
    .line 88
    move v5, v6

    .line 89
    goto :goto_0

    .line 90
    :cond_3
    return-object v1
.end method

.method private final colorToCSS(I)Ljava/lang/String;
    .locals 4

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    const-string p0, "inherit"

    .line 4
    .line 5
    return-object p0

    .line 6
    :cond_0
    shr-int/lit8 p0, p1, 0x18

    .line 7
    .line 8
    const/16 v0, 0xff

    .line 9
    .line 10
    and-int/2addr p0, v0

    .line 11
    shr-int/lit8 v1, p1, 0x10

    .line 12
    .line 13
    and-int/2addr v1, v0

    .line 14
    shr-int/lit8 v2, p1, 0x8

    .line 15
    .line 16
    and-int/2addr v2, v0

    .line 17
    and-int/2addr p1, v0

    .line 18
    if-ge p0, v0, :cond_1

    .line 19
    .line 20
    int-to-float p0, p0

    .line 21
    const/high16 v0, 0x437f0000    # 255.0f

    .line 22
    .line 23
    div-float/2addr p0, v0

    .line 24
    const-string v0, "rgba("

    .line 25
    .line 26
    const-string v3, ", "

    .line 27
    .line 28
    invoke-static {v0, v3, v1, v2, v3}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 39
    .line 40
    .line 41
    const-string p0, ")"

    .line 42
    .line 43
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 44
    .line 45
    .line 46
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object p0

    .line 50
    return-object p0

    .line 51
    :cond_1
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 56
    .line 57
    .line 58
    move-result-object v0

    .line 59
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 60
    .line 61
    .line 62
    move-result-object p1

    .line 63
    filled-new-array {p0, v0, p1}, [Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    const/4 p1, 0x3

    .line 68
    invoke-static {p0, p1}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 69
    .line 70
    .line 71
    move-result-object p0

    .line 72
    const-string p1, "#%02X%02X%02X"

    .line 73
    .line 74
    invoke-static {p1, p0}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object p0

    .line 78
    return-object p0
.end method

.method private final escapeHTMLTo(Ljava/lang/StringBuilder;Ljava/lang/String;Z)V
    .locals 12

    .line 1
    invoke-virtual {p2}, Ljava/lang/String;->length()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    const/4 v0, 0x0

    .line 6
    move v1, v0

    .line 7
    :goto_0
    if-ge v1, p0, :cond_b

    .line 8
    .line 9
    invoke-virtual {p2, v1}, Ljava/lang/String;->charAt(I)C

    .line 10
    .line 11
    .line 12
    move-result v2

    .line 13
    const/16 v3, 0x2029

    .line 14
    .line 15
    const/16 v4, 0x2028

    .line 16
    .line 17
    const/16 v5, 0x27

    .line 18
    .line 19
    const/16 v6, 0x22

    .line 20
    .line 21
    const/16 v7, 0x3e

    .line 22
    .line 23
    const/16 v8, 0x3c

    .line 24
    .line 25
    const/16 v9, 0x26

    .line 26
    .line 27
    const/16 v10, 0xa

    .line 28
    .line 29
    const/16 v11, 0xd

    .line 30
    .line 31
    if-eq v2, v9, :cond_1

    .line 32
    .line 33
    if-eq v2, v8, :cond_1

    .line 34
    .line 35
    if-eq v2, v7, :cond_1

    .line 36
    .line 37
    if-eq v2, v6, :cond_1

    .line 38
    .line 39
    if-eq v2, v5, :cond_1

    .line 40
    .line 41
    if-eqz p3, :cond_0

    .line 42
    .line 43
    if-eq v2, v11, :cond_1

    .line 44
    .line 45
    if-eq v2, v10, :cond_1

    .line 46
    .line 47
    if-eq v2, v4, :cond_1

    .line 48
    .line 49
    if-eq v2, v3, :cond_1

    .line 50
    .line 51
    :cond_0
    add-int/lit8 v1, v1, 0x1

    .line 52
    .line 53
    goto :goto_0

    .line 54
    :cond_1
    :goto_1
    if-ge v0, p0, :cond_a

    .line 55
    .line 56
    add-int/lit8 v1, v0, 0x1

    .line 57
    .line 58
    invoke-virtual {p2, v0}, Ljava/lang/String;->charAt(I)C

    .line 59
    .line 60
    .line 61
    move-result v2

    .line 62
    if-eqz p3, :cond_4

    .line 63
    .line 64
    if-eq v2, v11, :cond_2

    .line 65
    .line 66
    if-eq v2, v10, :cond_2

    .line 67
    .line 68
    if-eq v2, v4, :cond_2

    .line 69
    .line 70
    if-ne v2, v3, :cond_4

    .line 71
    .line 72
    :cond_2
    if-ne v2, v11, :cond_3

    .line 73
    .line 74
    if-ge v1, p0, :cond_3

    .line 75
    .line 76
    invoke-virtual {p2, v1}, Ljava/lang/String;->charAt(I)C

    .line 77
    .line 78
    .line 79
    move-result v2

    .line 80
    if-ne v2, v10, :cond_3

    .line 81
    .line 82
    add-int/lit8 v0, v0, 0x2

    .line 83
    .line 84
    goto :goto_2

    .line 85
    :cond_3
    move v0, v1

    .line 86
    :goto_2
    const-string v1, "<br>"

    .line 87
    .line 88
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 89
    .line 90
    .line 91
    goto :goto_1

    .line 92
    :cond_4
    if-eq v2, v6, :cond_9

    .line 93
    .line 94
    if-eq v2, v8, :cond_8

    .line 95
    .line 96
    if-eq v2, v7, :cond_7

    .line 97
    .line 98
    if-eq v2, v9, :cond_6

    .line 99
    .line 100
    if-eq v2, v5, :cond_5

    .line 101
    .line 102
    invoke-virtual {p1, v2}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 103
    .line 104
    .line 105
    goto :goto_3

    .line 106
    :cond_5
    const-string v0, "&#39;"

    .line 107
    .line 108
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 109
    .line 110
    .line 111
    goto :goto_3

    .line 112
    :cond_6
    const-string v0, "&amp;"

    .line 113
    .line 114
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 115
    .line 116
    .line 117
    goto :goto_3

    .line 118
    :cond_7
    const-string v0, "&gt;"

    .line 119
    .line 120
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 121
    .line 122
    .line 123
    goto :goto_3

    .line 124
    :cond_8
    const-string v0, "&lt;"

    .line 125
    .line 126
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 127
    .line 128
    .line 129
    goto :goto_3

    .line 130
    :cond_9
    const-string v0, "&quot;"

    .line 131
    .line 132
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 133
    .line 134
    .line 135
    :goto_3
    move v0, v1

    .line 136
    goto :goto_1

    .line 137
    :cond_a
    return-void

    .line 138
    :cond_b
    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 139
    .line 140
    .line 141
    return-void
.end method

.method public static synthetic escapeHTMLTo$default(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;Ljava/lang/StringBuilder;Ljava/lang/String;ZILjava/lang/Object;)V
    .locals 0

    .line 1
    and-int/lit8 p4, p4, 0x4

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    const/4 p3, 0x0

    .line 6
    :cond_0
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->escapeHTMLTo(Ljava/lang/StringBuilder;Ljava/lang/String;Z)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method private final extractMathLatex(Landroid/text/Spannable;II)Ljava/lang/String;
    .locals 2

    .line 1
    const/4 p0, 0x0

    .line 2
    :try_start_0
    const-class v0, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;

    .line 3
    .line 4
    sget v1, Lcom/swmansion/enriched/markdown/spans/MathInlineSpan;->W:I

    .line 5
    .line 6
    invoke-interface {p1, p2, p3, v0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    array-length p2, p1

    .line 14
    if-nez p2, :cond_0

    .line 15
    .line 16
    return-object p0

    .line 17
    :cond_0
    const-string p2, "latex"

    .line 18
    .line 19
    invoke-virtual {v0, p2}, Ljava/lang/Class;->getDeclaredField(Ljava/lang/String;)Ljava/lang/reflect/Field;

    .line 20
    .line 21
    .line 22
    move-result-object p2

    .line 23
    const/4 p3, 0x1

    .line 24
    invoke-virtual {p2, p3}, Ljava/lang/reflect/AccessibleObject;->setAccessible(Z)V

    .line 25
    .line 26
    .line 27
    const/4 p3, 0x0

    .line 28
    aget-object p1, p1, p3

    .line 29
    .line 30
    invoke-virtual {p2, p1}, Ljava/lang/reflect/Field;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object p1

    .line 34
    instance-of p2, p1, Ljava/lang/String;

    .line 35
    .line 36
    if-eqz p2, :cond_1

    .line 37
    .line 38
    check-cast p1, Ljava/lang/String;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 39
    .line 40
    return-object p1

    .line 41
    :catch_0
    :cond_1
    return-object p0
.end method

.method public static synthetic generateHTML$default(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;Landroid/text/Spannable;Lcom/swmansion/enriched/markdown/styles/StyleConfig;FFZILjava/lang/Object;)Ljava/lang/String;
    .locals 1

    .line 1
    and-int/lit8 p7, p6, 0x4

    .line 2
    .line 3
    const/high16 v0, 0x3f800000    # 1.0f

    .line 4
    .line 5
    if-eqz p7, :cond_0

    .line 6
    .line 7
    move p3, v0

    .line 8
    :cond_0
    and-int/lit8 p7, p6, 0x8

    .line 9
    .line 10
    if-eqz p7, :cond_1

    .line 11
    .line 12
    move p4, v0

    .line 13
    :cond_1
    and-int/lit8 p6, p6, 0x10

    .line 14
    .line 15
    if-eqz p6, :cond_2

    .line 16
    .line 17
    const/4 p5, 0x0

    .line 18
    :cond_2
    invoke-virtual/range {p0 .. p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->generateHTML(Landroid/text/Spannable;Lcom/swmansion/enriched/markdown/styles/StyleConfig;FFZ)Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0
.end method

.method private final generateInlineHTML(Landroid/text/Spannable;IILcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;Z)Ljava/lang/String;
    .locals 8

    .line 1
    new-instance v1, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    sub-int v0, p3, p2

    .line 4
    .line 5
    add-int/lit8 v0, v0, 0x20

    .line 6
    .line 7
    invoke-direct {v1, v0}, Ljava/lang/StringBuilder;-><init>(I)V

    .line 8
    .line 9
    .line 10
    move v3, p2

    .line 11
    :goto_0
    if-ge v3, p3, :cond_3

    .line 12
    .line 13
    invoke-interface {p1, v3}, Ljava/lang/CharSequence;->charAt(I)C

    .line 14
    .line 15
    .line 16
    move-result p2

    .line 17
    const/16 v0, 0xa

    .line 18
    .line 19
    if-ne p2, v0, :cond_0

    .line 20
    .line 21
    add-int/lit8 v0, p3, -0x1

    .line 22
    .line 23
    if-ne v3, v0, :cond_0

    .line 24
    .line 25
    :goto_1
    add-int/lit8 v3, v3, 0x1

    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_0
    const v0, 0xfffc

    .line 29
    .line 30
    .line 31
    if-ne p2, v0, :cond_1

    .line 32
    .line 33
    invoke-direct {p0, v1, p1, v3, p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->appendReplacementChar(Ljava/lang/StringBuilder;Landroid/text/Spannable;ILcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;)V

    .line 34
    .line 35
    .line 36
    goto :goto_1

    .line 37
    :cond_1
    const-class p2, Ljava/lang/Object;

    .line 38
    .line 39
    invoke-interface {p1, v3, p3, p2}, Landroid/text/Spanned;->nextSpanTransition(IILjava/lang/Class;)I

    .line 40
    .line 41
    .line 42
    move-result p2

    .line 43
    invoke-static {p2, p3}, Ljava/lang/Math;->min(II)I

    .line 44
    .line 45
    .line 46
    move-result v4

    .line 47
    invoke-interface {p1, v3, v4}, Ljava/lang/CharSequence;->subSequence(II)Ljava/lang/CharSequence;

    .line 48
    .line 49
    .line 50
    move-result-object p2

    .line 51
    invoke-virtual {p2}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object v5

    .line 55
    invoke-interface {v5}, Ljava/lang/CharSequence;->length()I

    .line 56
    .line 57
    .line 58
    move-result p2

    .line 59
    if-lez p2, :cond_2

    .line 60
    .line 61
    const-string p2, "\n"

    .line 62
    .line 63
    invoke-static {v5, p2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 64
    .line 65
    .line 66
    move-result p2

    .line 67
    if-nez p2, :cond_2

    .line 68
    .line 69
    move-object v0, p0

    .line 70
    move-object v2, p1

    .line 71
    move-object v6, p4

    .line 72
    move v7, p5

    .line 73
    invoke-direct/range {v0 .. v7}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->appendStyledSegment(Ljava/lang/StringBuilder;Landroid/text/Spannable;IILjava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;Z)V

    .line 74
    .line 75
    .line 76
    goto :goto_2

    .line 77
    :cond_2
    move-object v0, p0

    .line 78
    move-object v2, p1

    .line 79
    move-object v6, p4

    .line 80
    move v7, p5

    .line 81
    :goto_2
    move-object p0, v0

    .line 82
    move-object p1, v2

    .line 83
    move v3, v4

    .line 84
    move-object p4, v6

    .line 85
    move p5, v7

    .line 86
    goto :goto_0

    .line 87
    :cond_3
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 88
    .line 89
    .line 90
    move-result-object p0

    .line 91
    return-object p0
.end method

.method public static synthetic generateTableHTML$default(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;FFILjava/lang/Object;)Ljava/lang/String;
    .locals 1

    .line 1
    and-int/lit8 p6, p5, 0x4

    .line 2
    .line 3
    const/high16 v0, 0x3f800000    # 1.0f

    .line 4
    .line 5
    if-eqz p6, :cond_0

    .line 6
    .line 7
    move p3, v0

    .line 8
    :cond_0
    and-int/lit8 p5, p5, 0x8

    .line 9
    .line 10
    if-eqz p5, :cond_1

    .line 11
    .line 12
    move p4, v0

    .line 13
    :cond_1
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->generateTableHTML(Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;FF)Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method private final getDepthForType(Landroid/text/Spannable;IILcom/swmansion/enriched/markdown/spans/BaseListSpan;)I
    .locals 2

    .line 1
    const/4 p0, 0x0

    .line 2
    packed-switch p3, :pswitch_data_0

    .line 3
    .line 4
    .line 5
    return p0

    .line 6
    :pswitch_0
    if-eqz p4, :cond_0

    .line 7
    .line 8
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getDepth()I

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    :cond_0
    return p0

    .line 13
    :pswitch_1
    add-int/lit8 p3, p2, 0x1

    .line 14
    .line 15
    const-class p4, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;

    .line 16
    .line 17
    invoke-interface {p1, p2, p3, p4}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    array-length p2, p1

    .line 25
    if-nez p2, :cond_1

    .line 26
    .line 27
    const/4 p1, 0x0

    .line 28
    goto :goto_1

    .line 29
    :cond_1
    aget-object p2, p1, p0

    .line 30
    .line 31
    check-cast p2, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;

    .line 32
    .line 33
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->getDepth()I

    .line 34
    .line 35
    .line 36
    move-result p2

    .line 37
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 38
    .line 39
    .line 40
    move-result-object p2

    .line 41
    array-length p3, p1

    .line 42
    const/4 p4, 0x1

    .line 43
    sub-int/2addr p3, p4

    .line 44
    if-gt p4, p3, :cond_3

    .line 45
    .line 46
    :goto_0
    aget-object v0, p1, p4

    .line 47
    .line 48
    check-cast v0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;

    .line 49
    .line 50
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;->getDepth()I

    .line 51
    .line 52
    .line 53
    move-result v0

    .line 54
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 55
    .line 56
    .line 57
    move-result-object v0

    .line 58
    invoke-interface {p2, v0}, Ljava/lang/Comparable;->compareTo(Ljava/lang/Object;)I

    .line 59
    .line 60
    .line 61
    move-result v1

    .line 62
    if-gez v1, :cond_2

    .line 63
    .line 64
    move-object p2, v0

    .line 65
    :cond_2
    if-eq p4, p3, :cond_3

    .line 66
    .line 67
    add-int/lit8 p4, p4, 0x1

    .line 68
    .line 69
    goto :goto_0

    .line 70
    :cond_3
    move-object p1, p2

    .line 71
    :goto_1
    if-eqz p1, :cond_4

    .line 72
    .line 73
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 74
    .line 75
    .line 76
    move-result p0

    .line 77
    :cond_4
    return p0

    .line 78
    nop

    .line 79
    :pswitch_data_0
    .packed-switch 0x8
        :pswitch_1
        :pswitch_0
        :pswitch_0
        :pswitch_0
    .end packed-switch
.end method

.method private final getParagraphType(Landroid/text/Spannable;ILcom/swmansion/enriched/markdown/spans/BaseListSpan;)I
    .locals 3

    .line 1
    add-int/lit8 p0, p2, 0x1

    .line 2
    .line 3
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    invoke-static {p0, v0}, Ljava/lang/Math;->min(II)I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    const-class v0, Lcom/swmansion/enriched/markdown/spans/CodeBlockSpan;

    .line 12
    .line 13
    invoke-interface {p1, p2, p0, v0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    array-length v0, v0

    .line 21
    if-nez v0, :cond_5

    .line 22
    .line 23
    const-class v0, Lcom/swmansion/enriched/markdown/spans/HeadingSpan;

    .line 24
    .line 25
    invoke-interface {p1, p2, p0, v0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    check-cast v0, [Lcom/swmansion/enriched/markdown/spans/HeadingSpan;

    .line 30
    .line 31
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    .line 33
    .line 34
    array-length v1, v0

    .line 35
    const/4 v2, 0x0

    .line 36
    if-nez v1, :cond_4

    .line 37
    .line 38
    const-class v0, Lcom/swmansion/enriched/markdown/spans/BlockquoteSpan;

    .line 39
    .line 40
    invoke-interface {p1, p2, p0, v0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 45
    .line 46
    .line 47
    array-length p0, p0

    .line 48
    if-nez p0, :cond_3

    .line 49
    .line 50
    instance-of p0, p3, Lcom/swmansion/enriched/markdown/spans/TaskListSpan;

    .line 51
    .line 52
    if-eqz p0, :cond_0

    .line 53
    .line 54
    const/16 p0, 0xb

    .line 55
    .line 56
    return p0

    .line 57
    :cond_0
    instance-of p0, p3, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;

    .line 58
    .line 59
    if-eqz p0, :cond_1

    .line 60
    .line 61
    const/16 p0, 0x9

    .line 62
    .line 63
    return p0

    .line 64
    :cond_1
    instance-of p0, p3, Lcom/swmansion/enriched/markdown/spans/UnorderedListSpan;

    .line 65
    .line 66
    if-eqz p0, :cond_2

    .line 67
    .line 68
    const/16 p0, 0xa

    .line 69
    .line 70
    return p0

    .line 71
    :cond_2
    return v2

    .line 72
    :cond_3
    const/16 p0, 0x8

    .line 73
    .line 74
    return p0

    .line 75
    :cond_4
    aget-object p0, v0, v2

    .line 76
    .line 77
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/HeadingSpan;->getLevel()I

    .line 78
    .line 79
    .line 80
    move-result p0

    .line 81
    const/4 p1, 0x6

    .line 82
    const/4 p2, 0x1

    .line 83
    invoke-static {p0, p2, p1}, Lhw3;->c(III)I

    .line 84
    .line 85
    .line 86
    move-result p0

    .line 87
    return p0

    .line 88
    :cond_5
    const/4 p0, 0x7

    .line 89
    return p0
.end method

.method private final handleBlockquote(Ljava/lang/StringBuilder;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;)V
    .locals 2

    .line 1
    invoke-direct {p0, p1, p5, p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->closeCodeBlockIfOpen(Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;)V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;->getDepth()I

    .line 5
    .line 6
    .line 7
    move-result p3

    .line 8
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getPreviousWasBlockquote()Z

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    if-nez v0, :cond_0

    .line 13
    .line 14
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getInBlockquote()Z

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    if-eqz v0, :cond_0

    .line 19
    .line 20
    invoke-direct {p0, p1, p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->closeAllBlockquotes(Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;)V

    .line 21
    .line 22
    .line 23
    :cond_0
    :goto_0
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getBlockquoteDepth()I

    .line 24
    .line 25
    .line 26
    move-result p0

    .line 27
    if-le p0, p3, :cond_1

    .line 28
    .line 29
    const-string p0, "</blockquote>"

    .line 30
    .line 31
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getBlockquoteDepth()I

    .line 35
    .line 36
    .line 37
    move-result p0

    .line 38
    add-int/lit8 p0, p0, -0x1

    .line 39
    .line 40
    invoke-virtual {p5, p0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->setBlockquoteDepth(I)V

    .line 41
    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_1
    :goto_1
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getBlockquoteDepth()I

    .line 45
    .line 46
    .line 47
    move-result p0

    .line 48
    const/4 v0, 0x1

    .line 49
    if-ge p0, p3, :cond_3

    .line 50
    .line 51
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getBlockquoteDepth()I

    .line 52
    .line 53
    .line 54
    move-result p0

    .line 55
    add-int/2addr p0, v0

    .line 56
    invoke-virtual {p5, p0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->setBlockquoteDepth(I)V

    .line 57
    .line 58
    .line 59
    invoke-virtual {p5, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->setInBlockquote(Z)V

    .line 60
    .line 61
    .line 62
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getBlockquoteDepth()I

    .line 63
    .line 64
    .line 65
    move-result p0

    .line 66
    const-string v0, ";\">"

    .line 67
    .line 68
    const-string v1, "px solid "

    .line 69
    .line 70
    if-nez p0, :cond_2

    .line 71
    .line 72
    const-string p0, "<blockquote style=\"background-color: "

    .line 73
    .line 74
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 75
    .line 76
    .line 77
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getBlockquoteBgColor()Ljava/lang/String;

    .line 78
    .line 79
    .line 80
    move-result-object p0

    .line 81
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 82
    .line 83
    .line 84
    const-string p0, "; border-inline-start: "

    .line 85
    .line 86
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 87
    .line 88
    .line 89
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getBlockquoteBorderWidth()I

    .line 90
    .line 91
    .line 92
    move-result p0

    .line 93
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 94
    .line 95
    .line 96
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 97
    .line 98
    .line 99
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getBlockquoteBorderColor()Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object p0

    .line 103
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 104
    .line 105
    .line 106
    const-string p0, "; padding: "

    .line 107
    .line 108
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 109
    .line 110
    .line 111
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getBlockquotePaddingVertical()Ljava/lang/String;

    .line 112
    .line 113
    .line 114
    move-result-object p0

    .line 115
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 116
    .line 117
    .line 118
    const-string p0, " "

    .line 119
    .line 120
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 121
    .line 122
    .line 123
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getBlockquoteGapWidth()I

    .line 124
    .line 125
    .line 126
    move-result p0

    .line 127
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 128
    .line 129
    .line 130
    const-string p0, "px; margin: 0 0 "

    .line 131
    .line 132
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 133
    .line 134
    .line 135
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getBlockquoteMarginBottom()I

    .line 136
    .line 137
    .line 138
    move-result p0

    .line 139
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 140
    .line 141
    .line 142
    const-string p0, "px 0; "

    .line 143
    .line 144
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 145
    .line 146
    .line 147
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getBlockquoteBorderRadiusCorners()Ljava/lang/String;

    .line 148
    .line 149
    .line 150
    move-result-object p0

    .line 151
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 152
    .line 153
    .line 154
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 155
    .line 156
    .line 157
    goto :goto_1

    .line 158
    :cond_2
    const-string p0, "<blockquote style=\"border-inline-start: "

    .line 159
    .line 160
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 161
    .line 162
    .line 163
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getBlockquoteBorderWidth()I

    .line 164
    .line 165
    .line 166
    move-result p0

    .line 167
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 168
    .line 169
    .line 170
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 171
    .line 172
    .line 173
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getBlockquoteBorderColor()Ljava/lang/String;

    .line 174
    .line 175
    .line 176
    move-result-object p0

    .line 177
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 178
    .line 179
    .line 180
    const-string p0, "; padding-inline-start: "

    .line 181
    .line 182
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 183
    .line 184
    .line 185
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getBlockquoteGapWidth()I

    .line 186
    .line 187
    .line 188
    move-result p0

    .line 189
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 190
    .line 191
    .line 192
    const-string p0, "px; margin: "

    .line 193
    .line 194
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 195
    .line 196
    .line 197
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getBlockquoteNestedMargin()Ljava/lang/String;

    .line 198
    .line 199
    .line 200
    move-result-object p0

    .line 201
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 202
    .line 203
    .line 204
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 205
    .line 206
    .line 207
    goto/16 :goto_1

    .line 208
    .line 209
    :cond_3
    const-string p0, "<p style=\"margin: "

    .line 210
    .line 211
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 212
    .line 213
    .line 214
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getBlockquoteParagraphMargin()Ljava/lang/String;

    .line 215
    .line 216
    .line 217
    move-result-object p0

    .line 218
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 219
    .line 220
    .line 221
    const-string p0, "; color: "

    .line 222
    .line 223
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 224
    .line 225
    .line 226
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getBlockquoteColor()Ljava/lang/String;

    .line 227
    .line 228
    .line 229
    move-result-object p0

    .line 230
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 231
    .line 232
    .line 233
    const-string p0, "; font-size: "

    .line 234
    .line 235
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 236
    .line 237
    .line 238
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getBlockquoteFontSize()I

    .line 239
    .line 240
    .line 241
    move-result p0

    .line 242
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 243
    .line 244
    .line 245
    const-string p0, "px;\">"

    .line 246
    .line 247
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 248
    .line 249
    .line 250
    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 251
    .line 252
    .line 253
    const-string p0, "</p>"

    .line 254
    .line 255
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 256
    .line 257
    .line 258
    invoke-virtual {p5, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->setPreviousWasBlockquote(Z)V

    .line 259
    .line 260
    .line 261
    const/4 p0, 0x0

    .line 262
    invoke-virtual {p5, p0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->setPreviousWasCodeBlock(Z)V

    .line 263
    .line 264
    .line 265
    return-void
.end method

.method private final handleCodeBlock(Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;)V
    .locals 1

    .line 1
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getInCodeBlock()Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    const/4 v0, 0x1

    .line 6
    if-nez p0, :cond_0

    .line 7
    .line 8
    invoke-virtual {p2, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->setInCodeBlock(Z)V

    .line 9
    .line 10
    .line 11
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getCodeBlockLines()Ljava/util/ArrayList;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    invoke-virtual {p0}, Ljava/util/ArrayList;->clear()V

    .line 16
    .line 17
    .line 18
    :cond_0
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getCodeBlockLines()Ljava/util/ArrayList;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    invoke-static {p1}, Lrq2;->U(Ljava/lang/String;)Ljava/lang/CharSequence;

    .line 23
    .line 24
    .line 25
    move-result-object p1

    .line 26
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object p1

    .line 30
    invoke-virtual {p0, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 31
    .line 32
    .line 33
    invoke-virtual {p2, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->setPreviousWasCodeBlock(Z)V

    .line 34
    .line 35
    .line 36
    const/4 p0, 0x0

    .line 37
    invoke-virtual {p2, p0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->setPreviousWasBlockquote(Z)V

    .line 38
    .line 39
    .line 40
    return-void
.end method

.method private final handleHeading(Ljava/lang/StringBuilder;Ljava/lang/String;ILcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;)V
    .locals 1

    .line 1
    invoke-direct {p0, p1, p5, p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->closeCodeBlockIfOpen(Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;)V

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1, p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->closeAllBlockquotes(Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;)V

    .line 5
    .line 6
    .line 7
    invoke-direct {p0, p1, p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->closeListsIfOpen(Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;)V

    .line 8
    .line 9
    .line 10
    add-int/lit8 p0, p3, -0x1

    .line 11
    .line 12
    const-string v0, "<h"

    .line 13
    .line 14
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    invoke-virtual {p1, p3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    const-string v0, " style=\"font-size: "

    .line 21
    .line 22
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getHeadingFontSizes()[I

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    aget v0, v0, p0

    .line 30
    .line 31
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    const-string v0, "px; font-weight: "

    .line 35
    .line 36
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getHeadingFontWeights()[Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    aget-object v0, v0, p0

    .line 44
    .line 45
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    const-string v0, "; color: "

    .line 49
    .line 50
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getHeadingColors()[Ljava/lang/String;

    .line 54
    .line 55
    .line 56
    move-result-object v0

    .line 57
    aget-object v0, v0, p0

    .line 58
    .line 59
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 60
    .line 61
    .line 62
    const-string v0, "; margin: 0 0 "

    .line 63
    .line 64
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 65
    .line 66
    .line 67
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getHeadingMarginBottoms()[I

    .line 68
    .line 69
    .line 70
    move-result-object p4

    .line 71
    aget p0, p4, p0

    .line 72
    .line 73
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 74
    .line 75
    .line 76
    const-string p0, "px 0;\">"

    .line 77
    .line 78
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 79
    .line 80
    .line 81
    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 82
    .line 83
    .line 84
    const-string p0, "</h"

    .line 85
    .line 86
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 87
    .line 88
    .line 89
    invoke-virtual {p1, p3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 90
    .line 91
    .line 92
    const/16 p0, 0x3e

    .line 93
    .line 94
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 95
    .line 96
    .line 97
    const/4 p0, 0x0

    .line 98
    invoke-virtual {p5, p0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->setPreviousWasBlockquote(Z)V

    .line 99
    .line 100
    .line 101
    invoke-virtual {p5, p0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->setPreviousWasCodeBlock(Z)V

    .line 102
    .line 103
    .line 104
    return-void
.end method

.method private final handleList(Ljava/lang/StringBuilder;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;)V
    .locals 8

    .line 1
    invoke-direct {p0, p1, p5, p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->closeCodeBlockIfOpen(Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;)V

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1, p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->closeAllBlockquotes(Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;)V

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;->getDepth()I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;->getType()I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    const/16 v1, 0x9

    .line 16
    .line 17
    const/4 v2, 0x1

    .line 18
    const/4 v3, 0x0

    .line 19
    if-ne v0, v1, :cond_0

    .line 20
    .line 21
    move v0, v2

    .line 22
    goto :goto_0

    .line 23
    :cond_0
    move v0, v3

    .line 24
    :goto_0
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;->getType()I

    .line 25
    .line 26
    .line 27
    move-result v1

    .line 28
    const/16 v4, 0xb

    .line 29
    .line 30
    if-ne v1, v4, :cond_1

    .line 31
    .line 32
    move v1, v2

    .line 33
    goto :goto_1

    .line 34
    :cond_1
    move v1, v3

    .line 35
    :goto_1
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getListDepth()I

    .line 36
    .line 37
    .line 38
    move-result v4

    .line 39
    const-string v5, "</ul>"

    .line 40
    .line 41
    const-string v6, "</ol>"

    .line 42
    .line 43
    if-le v4, p0, :cond_4

    .line 44
    .line 45
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getOpenListTypes()Ljava/util/ArrayList;

    .line 46
    .line 47
    .line 48
    move-result-object v4

    .line 49
    invoke-static {v4}, Lp20;->H(Ljava/util/List;)Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object v4

    .line 53
    sget-object v7, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 54
    .line 55
    invoke-static {v4, v7}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 56
    .line 57
    .line 58
    move-result v4

    .line 59
    if-eqz v4, :cond_2

    .line 60
    .line 61
    move-object v5, v6

    .line 62
    :cond_2
    invoke-virtual {p1, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 63
    .line 64
    .line 65
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getOpenListTypes()Ljava/util/ArrayList;

    .line 66
    .line 67
    .line 68
    move-result-object v4

    .line 69
    invoke-interface {v4}, Ljava/util/Collection;->isEmpty()Z

    .line 70
    .line 71
    .line 72
    move-result v4

    .line 73
    if-nez v4, :cond_3

    .line 74
    .line 75
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getOpenListTypes()Ljava/util/ArrayList;

    .line 76
    .line 77
    .line 78
    move-result-object v4

    .line 79
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getOpenListTypes()Ljava/util/ArrayList;

    .line 80
    .line 81
    .line 82
    move-result-object v5

    .line 83
    invoke-static {v5}, Lq20;->e(Ljava/util/List;)I

    .line 84
    .line 85
    .line 86
    move-result v5

    .line 87
    invoke-virtual {v4, v5}, Ljava/util/ArrayList;->remove(I)Ljava/lang/Object;

    .line 88
    .line 89
    .line 90
    :cond_3
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getListDepth()I

    .line 91
    .line 92
    .line 93
    move-result v4

    .line 94
    add-int/lit8 v4, v4, -0x1

    .line 95
    .line 96
    invoke-virtual {p5, v4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->setListDepth(I)V

    .line 97
    .line 98
    .line 99
    goto :goto_1

    .line 100
    :cond_4
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getListDepth()I

    .line 101
    .line 102
    .line 103
    move-result v4

    .line 104
    if-ne v4, p0, :cond_6

    .line 105
    .line 106
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getOpenListTypes()Ljava/util/ArrayList;

    .line 107
    .line 108
    .line 109
    move-result-object v4

    .line 110
    invoke-interface {v4}, Ljava/util/Collection;->isEmpty()Z

    .line 111
    .line 112
    .line 113
    move-result v4

    .line 114
    if-nez v4, :cond_6

    .line 115
    .line 116
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getOpenListTypes()Ljava/util/ArrayList;

    .line 117
    .line 118
    .line 119
    move-result-object v4

    .line 120
    invoke-static {v4}, Lp20;->G(Ljava/util/List;)Ljava/lang/Object;

    .line 121
    .line 122
    .line 123
    move-result-object v4

    .line 124
    check-cast v4, Ljava/lang/Boolean;

    .line 125
    .line 126
    invoke-virtual {v4}, Ljava/lang/Boolean;->booleanValue()Z

    .line 127
    .line 128
    .line 129
    move-result v4

    .line 130
    if-eq v4, v0, :cond_6

    .line 131
    .line 132
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getOpenListTypes()Ljava/util/ArrayList;

    .line 133
    .line 134
    .line 135
    move-result-object v4

    .line 136
    invoke-static {v4}, Lp20;->G(Ljava/util/List;)Ljava/lang/Object;

    .line 137
    .line 138
    .line 139
    move-result-object v4

    .line 140
    check-cast v4, Ljava/lang/Boolean;

    .line 141
    .line 142
    invoke-virtual {v4}, Ljava/lang/Boolean;->booleanValue()Z

    .line 143
    .line 144
    .line 145
    move-result v4

    .line 146
    if-eqz v4, :cond_5

    .line 147
    .line 148
    move-object v5, v6

    .line 149
    :cond_5
    invoke-virtual {p1, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 150
    .line 151
    .line 152
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getOpenListTypes()Ljava/util/ArrayList;

    .line 153
    .line 154
    .line 155
    move-result-object v4

    .line 156
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getOpenListTypes()Ljava/util/ArrayList;

    .line 157
    .line 158
    .line 159
    move-result-object v5

    .line 160
    invoke-static {v5}, Lq20;->e(Ljava/util/List;)I

    .line 161
    .line 162
    .line 163
    move-result v5

    .line 164
    invoke-virtual {v4, v5}, Ljava/util/ArrayList;->remove(I)Ljava/lang/Object;

    .line 165
    .line 166
    .line 167
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getListDepth()I

    .line 168
    .line 169
    .line 170
    move-result v4

    .line 171
    add-int/lit8 v4, v4, -0x1

    .line 172
    .line 173
    invoke-virtual {p5, v4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->setListDepth(I)V

    .line 174
    .line 175
    .line 176
    :cond_6
    :goto_2
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getListDepth()I

    .line 177
    .line 178
    .line 179
    move-result v4

    .line 180
    if-ge v4, p0, :cond_9

    .line 181
    .line 182
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getListDepth()I

    .line 183
    .line 184
    .line 185
    move-result v4

    .line 186
    add-int/2addr v4, v2

    .line 187
    invoke-virtual {p5, v4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->setListDepth(I)V

    .line 188
    .line 189
    .line 190
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getListDepth()I

    .line 191
    .line 192
    .line 193
    move-result v4

    .line 194
    if-nez v4, :cond_7

    .line 195
    .line 196
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getParagraphMarginBottom()I

    .line 197
    .line 198
    .line 199
    move-result v4

    .line 200
    const-string v5, "margin: 0 0 "

    .line 201
    .line 202
    const-string v6, "px 0; "

    .line 203
    .line 204
    invoke-static {v5, v4, v6}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 205
    .line 206
    .line 207
    move-result-object v4

    .line 208
    goto :goto_3

    .line 209
    :cond_7
    const-string v4, "margin: 0; "

    .line 210
    .line 211
    :goto_3
    const-string v5, "padding-inline-start: "

    .line 212
    .line 213
    if-eqz v0, :cond_8

    .line 214
    .line 215
    const-string v6, "<ol style=\""

    .line 216
    .line 217
    invoke-virtual {p1, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 218
    .line 219
    .line 220
    invoke-virtual {p1, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 221
    .line 222
    .line 223
    invoke-virtual {p1, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 224
    .line 225
    .line 226
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getListMarginLeft()I

    .line 227
    .line 228
    .line 229
    move-result v4

    .line 230
    invoke-virtual {p1, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 231
    .line 232
    .line 233
    const-string v4, "px;\">"

    .line 234
    .line 235
    invoke-virtual {p1, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 236
    .line 237
    .line 238
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getOpenListTypes()Ljava/util/ArrayList;

    .line 239
    .line 240
    .line 241
    move-result-object v4

    .line 242
    sget-object v5, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 243
    .line 244
    invoke-virtual {v4, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 245
    .line 246
    .line 247
    goto :goto_2

    .line 248
    :cond_8
    const-string v6, "<ul style=\""

    .line 249
    .line 250
    invoke-virtual {p1, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 251
    .line 252
    .line 253
    invoke-virtual {p1, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 254
    .line 255
    .line 256
    invoke-virtual {p1, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 257
    .line 258
    .line 259
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getListMarginLeft()I

    .line 260
    .line 261
    .line 262
    move-result v4

    .line 263
    invoke-virtual {p1, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 264
    .line 265
    .line 266
    const-string v4, "px; list-style-type: disc;\">"

    .line 267
    .line 268
    invoke-virtual {p1, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 269
    .line 270
    .line 271
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->getOpenListTypes()Ljava/util/ArrayList;

    .line 272
    .line 273
    .line 274
    move-result-object v4

    .line 275
    sget-object v5, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 276
    .line 277
    invoke-virtual {v4, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 278
    .line 279
    .line 280
    goto :goto_2

    .line 281
    :cond_9
    const-string p0, "<li style=\"margin-bottom: "

    .line 282
    .line 283
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 284
    .line 285
    .line 286
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getListMarginBottom()I

    .line 287
    .line 288
    .line 289
    move-result p0

    .line 290
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 291
    .line 292
    .line 293
    const-string p0, "px; color: "

    .line 294
    .line 295
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 296
    .line 297
    .line 298
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getListColor()Ljava/lang/String;

    .line 299
    .line 300
    .line 301
    move-result-object p0

    .line 302
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 303
    .line 304
    .line 305
    const-string p0, "; font-size: "

    .line 306
    .line 307
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 308
    .line 309
    .line 310
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getListFontSize()I

    .line 311
    .line 312
    .line 313
    move-result v0

    .line 314
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 315
    .line 316
    .line 317
    const-string v0, "px;"

    .line 318
    .line 319
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 320
    .line 321
    .line 322
    if-eqz v1, :cond_a

    .line 323
    .line 324
    const-string v0, " list-style-type: none;"

    .line 325
    .line 326
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 327
    .line 328
    .line 329
    :cond_a
    const-string v0, "\">"

    .line 330
    .line 331
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 332
    .line 333
    .line 334
    if-eqz v1, :cond_c

    .line 335
    .line 336
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getTaskCheckboxSize()I

    .line 337
    .line 338
    .line 339
    move-result v0

    .line 340
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getTaskCheckboxBorderRadius()I

    .line 341
    .line 342
    .line 343
    move-result v1

    .line 344
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;->isTaskChecked()Z

    .line 345
    .line 346
    .line 347
    move-result p3

    .line 348
    const-string v2, "px; border-radius: "

    .line 349
    .line 350
    const-string v4, "px; height: "

    .line 351
    .line 352
    const-string v5, "<span style=\"display: inline-block; width: "

    .line 353
    .line 354
    if-eqz p3, :cond_b

    .line 355
    .line 356
    invoke-virtual {p1, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 357
    .line 358
    .line 359
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 360
    .line 361
    .line 362
    invoke-virtual {p1, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 363
    .line 364
    .line 365
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 366
    .line 367
    .line 368
    invoke-virtual {p1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 369
    .line 370
    .line 371
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 372
    .line 373
    .line 374
    const-string p3, "px; background-color: "

    .line 375
    .line 376
    invoke-virtual {p1, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 377
    .line 378
    .line 379
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getTaskCheckedColor()Ljava/lang/String;

    .line 380
    .line 381
    .line 382
    move-result-object p3

    .line 383
    invoke-virtual {p1, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 384
    .line 385
    .line 386
    const-string p3, "; color: "

    .line 387
    .line 388
    invoke-virtual {p1, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 389
    .line 390
    .line 391
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getTaskCheckmarkColor()Ljava/lang/String;

    .line 392
    .line 393
    .line 394
    move-result-object p3

    .line 395
    invoke-virtual {p1, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 396
    .line 397
    .line 398
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 399
    .line 400
    .line 401
    add-int/lit8 p0, v0, -0x2

    .line 402
    .line 403
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 404
    .line 405
    .line 406
    const-string p0, "px; line-height: "

    .line 407
    .line 408
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 409
    .line 410
    .line 411
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 412
    .line 413
    .line 414
    const-string p0, "px; text-align: center; vertical-align: middle; margin-inline-end: 4px;\">&#10003;</span> "

    .line 415
    .line 416
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 417
    .line 418
    .line 419
    goto :goto_4

    .line 420
    :cond_b
    invoke-virtual {p1, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 421
    .line 422
    .line 423
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 424
    .line 425
    .line 426
    invoke-virtual {p1, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 427
    .line 428
    .line 429
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 430
    .line 431
    .line 432
    invoke-virtual {p1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 433
    .line 434
    .line 435
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 436
    .line 437
    .line 438
    const-string p0, "px; border: 1.5px solid "

    .line 439
    .line 440
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 441
    .line 442
    .line 443
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getTaskBorderColor()Ljava/lang/String;

    .line 444
    .line 445
    .line 446
    move-result-object p0

    .line 447
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 448
    .line 449
    .line 450
    const-string p0, "; vertical-align: middle; margin-inline-end: 4px;\"></span> "

    .line 451
    .line 452
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 453
    .line 454
    .line 455
    :cond_c
    :goto_4
    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 456
    .line 457
    .line 458
    const-string p0, "</li>"

    .line 459
    .line 460
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 461
    .line 462
    .line 463
    invoke-virtual {p5, v3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->setPreviousWasBlockquote(Z)V

    .line 464
    .line 465
    .line 466
    invoke-virtual {p5, v3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->setPreviousWasCodeBlock(Z)V

    .line 467
    .line 468
    .line 469
    return-void
.end method

.method private final handleNormalParagraph(Ljava/lang/StringBuilder;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p4, p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->closeCodeBlockIfOpen(Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;)V

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1, p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->closeAllBlockquotes(Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;)V

    .line 5
    .line 6
    .line 7
    invoke-direct {p0, p1, p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->closeListsIfOpen(Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;)V

    .line 8
    .line 9
    .line 10
    const-string p0, "<p style=\"margin: 0 0 "

    .line 11
    .line 12
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 13
    .line 14
    .line 15
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getParagraphMarginBottom()I

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    const-string p0, "px 0; color: "

    .line 23
    .line 24
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getParagraphColor()Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    const-string p0, "; font-size: "

    .line 35
    .line 36
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getParagraphFontSize()I

    .line 40
    .line 41
    .line 42
    move-result p0

    .line 43
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 44
    .line 45
    .line 46
    const-string p0, "px;\">"

    .line 47
    .line 48
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 49
    .line 50
    .line 51
    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 52
    .line 53
    .line 54
    const-string p0, "</p>"

    .line 55
    .line 56
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 57
    .line 58
    .line 59
    const/4 p0, 0x0

    .line 60
    invoke-virtual {p4, p0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->setPreviousWasBlockquote(Z)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {p4, p0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->setPreviousWasCodeBlock(Z)V

    .line 64
    .line 65
    .line 66
    return-void
.end method

.method private final innermostListSpan(Landroid/text/Spannable;I)Lcom/swmansion/enriched/markdown/spans/BaseListSpan;
    .locals 4

    .line 1
    add-int/lit8 p0, p2, 0x1

    .line 2
    .line 3
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    invoke-static {p0, v0}, Ljava/lang/Math;->min(II)I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    const-class v0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 12
    .line 13
    invoke-interface {p1, p2, p0, v0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    array-length p1, p0

    .line 21
    if-nez p1, :cond_0

    .line 22
    .line 23
    const/4 p0, 0x0

    .line 24
    goto :goto_1

    .line 25
    :cond_0
    const/4 p1, 0x0

    .line 26
    aget-object p1, p0, p1

    .line 27
    .line 28
    array-length p2, p0

    .line 29
    const/4 v0, 0x1

    .line 30
    sub-int/2addr p2, v0

    .line 31
    if-eqz p2, :cond_2

    .line 32
    .line 33
    move-object v1, p1

    .line 34
    check-cast v1, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 35
    .line 36
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getDepth()I

    .line 37
    .line 38
    .line 39
    move-result v1

    .line 40
    if-gt v0, p2, :cond_2

    .line 41
    .line 42
    :goto_0
    aget-object v2, p0, v0

    .line 43
    .line 44
    move-object v3, v2

    .line 45
    check-cast v3, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 46
    .line 47
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getDepth()I

    .line 48
    .line 49
    .line 50
    move-result v3

    .line 51
    if-ge v1, v3, :cond_1

    .line 52
    .line 53
    move-object p1, v2

    .line 54
    move v1, v3

    .line 55
    :cond_1
    if-eq v0, p2, :cond_2

    .line 56
    .line 57
    add-int/lit8 v0, v0, 0x1

    .line 58
    .line 59
    goto :goto_0

    .line 60
    :cond_2
    move-object p0, p1

    .line 61
    :goto_1
    check-cast p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 62
    .line 63
    return-object p0
.end method

.method private final outputCodeBlock(Ljava/lang/StringBuilder;Ljava/util/List;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/StringBuilder;",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;",
            "Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-interface {p2}, Ljava/util/List;->isEmpty()Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    const-string p0, "<pre dir=\"ltr\" style=\"background-color: "

    .line 9
    .line 10
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getCodeBlockBgColor()Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    const-string p0, "; padding: "

    .line 21
    .line 22
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getCodeBlockPadding()I

    .line 26
    .line 27
    .line 28
    move-result p0

    .line 29
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    const-string p0, "px; border-radius: "

    .line 33
    .line 34
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getCodeBlockBorderRadius()I

    .line 38
    .line 39
    .line 40
    move-result p0

    .line 41
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 42
    .line 43
    .line 44
    const-string p0, "px; margin: 0 0 "

    .line 45
    .line 46
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 47
    .line 48
    .line 49
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getCodeBlockMarginBottom()I

    .line 50
    .line 51
    .line 52
    move-result p0

    .line 53
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 54
    .line 55
    .line 56
    const-string p0, "px 0; overflow-x: auto; text-align: left;\"><code style=\"font-family: Menlo, Monaco, Consolas, monospace; font-size: "

    .line 57
    .line 58
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 59
    .line 60
    .line 61
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getCodeBlockFontSize()I

    .line 62
    .line 63
    .line 64
    move-result p0

    .line 65
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 66
    .line 67
    .line 68
    const-string p0, "px; color: "

    .line 69
    .line 70
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 71
    .line 72
    .line 73
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->getCodeBlockColor()Ljava/lang/String;

    .line 74
    .line 75
    .line 76
    move-result-object p0

    .line 77
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 78
    .line 79
    .line 80
    const-string p0, ";\">"

    .line 81
    .line 82
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 83
    .line 84
    .line 85
    invoke-interface {p2}, Ljava/util/Collection;->size()I

    .line 86
    .line 87
    .line 88
    move-result p0

    .line 89
    const/4 p3, 0x0

    .line 90
    :goto_0
    if-ge p3, p0, :cond_2

    .line 91
    .line 92
    if-lez p3, :cond_1

    .line 93
    .line 94
    const/16 v0, 0xa

    .line 95
    .line 96
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 97
    .line 98
    .line 99
    :cond_1
    invoke-interface {p2, p3}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 100
    .line 101
    .line 102
    move-result-object v0

    .line 103
    check-cast v0, Ljava/lang/String;

    .line 104
    .line 105
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 106
    .line 107
    .line 108
    add-int/lit8 p3, p3, 0x1

    .line 109
    .line 110
    goto :goto_0

    .line 111
    :cond_2
    const-string p0, "</code></pre>"

    .line 112
    .line 113
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 114
    .line 115
    .line 116
    return-void
.end method

.method private final processParagraph(Ljava/lang/StringBuilder;Landroid/text/Spannable;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;)V
    .locals 11

    .line 1
    move-object/from16 v6, p5

    .line 2
    .line 3
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;->getStart()I

    .line 4
    .line 5
    .line 6
    move-result v2

    .line 7
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;->getEnd()I

    .line 8
    .line 9
    .line 10
    move-result v3

    .line 11
    invoke-interface {p2, v2, v3}, Ljava/lang/CharSequence;->subSequence(II)Ljava/lang/CharSequence;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    invoke-virtual {v2}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v2

    .line 19
    const/4 v7, 0x1

    .line 20
    new-array v3, v7, [C

    .line 21
    .line 22
    const/4 v4, 0x0

    .line 23
    const/16 v8, 0xa

    .line 24
    .line 25
    aput-char v8, v3, v4

    .line 26
    .line 27
    invoke-static {v2, v3}, Lrq2;->T(Ljava/lang/String;[C)Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object v2

    .line 31
    invoke-interface {v2}, Ljava/lang/CharSequence;->length()I

    .line 32
    .line 33
    .line 34
    move-result v2

    .line 35
    if-nez v2, :cond_0

    .line 36
    .line 37
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;->getType()I

    .line 38
    .line 39
    .line 40
    move-result v2

    .line 41
    if-nez v2, :cond_0

    .line 42
    .line 43
    invoke-direct {p0, p1, v6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->closeAllBlockquotes(Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;)V

    .line 44
    .line 45
    .line 46
    invoke-virtual {v6, v4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->setPreviousWasBlockquote(Z)V

    .line 47
    .line 48
    .line 49
    return-void

    .line 50
    :cond_0
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;->getEnd()I

    .line 51
    .line 52
    .line 53
    move-result v2

    .line 54
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;->getStart()I

    .line 55
    .line 56
    .line 57
    move-result v3

    .line 58
    if-le v2, v3, :cond_1

    .line 59
    .line 60
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;->getEnd()I

    .line 61
    .line 62
    .line 63
    move-result v2

    .line 64
    sub-int/2addr v2, v7

    .line 65
    invoke-interface {p2, v2}, Ljava/lang/CharSequence;->charAt(I)C

    .line 66
    .line 67
    .line 68
    move-result v2

    .line 69
    if-ne v2, v8, :cond_1

    .line 70
    .line 71
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;->getEnd()I

    .line 72
    .line 73
    .line 74
    move-result v2

    .line 75
    sub-int/2addr v2, v7

    .line 76
    :goto_0
    move v3, v2

    .line 77
    goto :goto_1

    .line 78
    :cond_1
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;->getEnd()I

    .line 79
    .line 80
    .line 81
    move-result v2

    .line 82
    goto :goto_0

    .line 83
    :goto_1
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;->getType()I

    .line 84
    .line 85
    .line 86
    move-result v2

    .line 87
    const/4 v9, 0x7

    .line 88
    if-ne v2, v9, :cond_2

    .line 89
    .line 90
    move v5, v7

    .line 91
    goto :goto_2

    .line 92
    :cond_2
    move v5, v4

    .line 93
    :goto_2
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;->getStart()I

    .line 94
    .line 95
    .line 96
    move-result v2

    .line 97
    move-object v0, p0

    .line 98
    move-object v1, p2

    .line 99
    move-object v4, p4

    .line 100
    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->generateInlineHTML(Landroid/text/Spannable;IILcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;Z)Ljava/lang/String;

    .line 101
    .line 102
    .line 103
    move-result-object v2

    .line 104
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;->getType()I

    .line 105
    .line 106
    .line 107
    move-result v10

    .line 108
    if-ne v10, v9, :cond_3

    .line 109
    .line 110
    invoke-direct {p0, v2, v6}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->handleCodeBlock(Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;)V

    .line 111
    .line 112
    .line 113
    return-void

    .line 114
    :cond_3
    const/16 v1, 0x8

    .line 115
    .line 116
    if-ne v10, v1, :cond_4

    .line 117
    .line 118
    move-object v0, p0

    .line 119
    move-object v1, p1

    .line 120
    move-object v3, p3

    .line 121
    move-object v4, p4

    .line 122
    move-object v5, v6

    .line 123
    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->handleBlockquote(Ljava/lang/StringBuilder;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;)V

    .line 124
    .line 125
    .line 126
    return-void

    .line 127
    :cond_4
    const/16 v0, 0x9

    .line 128
    .line 129
    if-eq v10, v0, :cond_6

    .line 130
    .line 131
    if-eq v10, v8, :cond_6

    .line 132
    .line 133
    const/16 v0, 0xb

    .line 134
    .line 135
    if-eq v10, v0, :cond_6

    .line 136
    .line 137
    if-gt v7, v10, :cond_5

    .line 138
    .line 139
    if-ge v10, v9, :cond_5

    .line 140
    .line 141
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;->getType()I

    .line 142
    .line 143
    .line 144
    move-result v3

    .line 145
    move-object v0, p0

    .line 146
    move-object v1, p1

    .line 147
    move-object v4, p4

    .line 148
    move-object/from16 v5, p5

    .line 149
    .line 150
    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->handleHeading(Ljava/lang/StringBuilder;Ljava/lang/String;ILcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;)V

    .line 151
    .line 152
    .line 153
    return-void

    .line 154
    :cond_5
    move-object/from16 v5, p5

    .line 155
    .line 156
    move-object v4, p4

    .line 157
    invoke-direct {p0, p1, v2, p4, v5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->handleNormalParagraph(Ljava/lang/StringBuilder;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;)V

    .line 158
    .line 159
    .line 160
    return-void

    .line 161
    :cond_6
    move-object v0, p0

    .line 162
    move-object v1, p1

    .line 163
    move-object v3, p3

    .line 164
    move-object v4, p4

    .line 165
    move-object/from16 v5, p5

    .line 166
    .line 167
    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->handleList(Ljava/lang/StringBuilder;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;)V

    .line 168
    .line 169
    .line 170
    return-void
.end method


# virtual methods
.method public final generateHTML(Landroid/text/Spannable;Lcom/swmansion/enriched/markdown/styles/StyleConfig;FFZ)Ljava/lang/String;
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    const-string p0, "<html></html>"

    .line 14
    .line 15
    return-object p0

    .line 16
    :cond_0
    new-instance v4, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;

    .line 17
    .line 18
    invoke-direct {v4, p2, p3, p4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;FF)V

    .line 19
    .line 20
    .line 21
    new-instance v5, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;

    .line 22
    .line 23
    invoke-direct {v5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;-><init>()V

    .line 24
    .line 25
    .line 26
    new-instance v1, Ljava/lang/StringBuilder;

    .line 27
    .line 28
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 29
    .line 30
    .line 31
    move-result p2

    .line 32
    shl-int/lit8 p2, p2, 0x1

    .line 33
    .line 34
    invoke-direct {v1, p2}, Ljava/lang/StringBuilder;-><init>(I)V

    .line 35
    .line 36
    .line 37
    if-eqz p5, :cond_1

    .line 38
    .line 39
    const-string p2, "<html dir=\"rtl\"><div dir=\"rtl\" style=\"direction: rtl; text-align: right;\">"

    .line 40
    .line 41
    invoke-virtual {v1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 42
    .line 43
    .line 44
    goto :goto_0

    .line 45
    :cond_1
    const-string p2, "<html>"

    .line 46
    .line 47
    invoke-virtual {v1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    :goto_0
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->collectParagraphs(Landroid/text/Spannable;)Ljava/util/ArrayList;

    .line 51
    .line 52
    .line 53
    move-result-object p2

    .line 54
    invoke-virtual {p2}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 55
    .line 56
    .line 57
    move-result-object p2

    .line 58
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 59
    .line 60
    .line 61
    :goto_1
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 62
    .line 63
    .line 64
    move-result p3

    .line 65
    if-eqz p3, :cond_2

    .line 66
    .line 67
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 68
    .line 69
    .line 70
    move-result-object p3

    .line 71
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 72
    .line 73
    .line 74
    move-object v3, p3

    .line 75
    check-cast v3, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;

    .line 76
    .line 77
    move-object v0, p0

    .line 78
    move-object v2, p1

    .line 79
    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->processParagraph(Ljava/lang/StringBuilder;Landroid/text/Spannable;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$ParagraphInfo;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;)V

    .line 80
    .line 81
    .line 82
    goto :goto_1

    .line 83
    :cond_2
    move-object v0, p0

    .line 84
    invoke-direct {v0, v1, v5, v4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->closeRemainingContainers(Ljava/lang/StringBuilder;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;)V

    .line 85
    .line 86
    .line 87
    if-eqz p5, :cond_3

    .line 88
    .line 89
    const-string p0, "</div>"

    .line 90
    .line 91
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 92
    .line 93
    .line 94
    :cond_3
    const-string p0, "</html>"

    .line 95
    .line 96
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 97
    .line 98
    .line 99
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object p0

    .line 103
    return-object p0
.end method

.method public final generateTableHTML(Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;FF)Ljava/lang/String;
    .locals 24
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "+",
            "Ljava/util/List<",
            "+",
            "Lyz2;",
            ">;>;",
            "Lcom/swmansion/enriched/markdown/styles/StyleConfig;",
            "FF)",
            "Ljava/lang/String;"
        }
    .end annotation

    .line 1
    move/from16 v0, p3

    .line 2
    .line 3
    move/from16 v1, p4

    .line 4
    .line 5
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    invoke-interface/range {p1 .. p1}, Ljava/util/List;->isEmpty()Z

    .line 12
    .line 13
    .line 14
    move-result v2

    .line 15
    if-eqz v2, :cond_0

    .line 16
    .line 17
    const-string v0, ""

    .line 18
    .line 19
    return-object v0

    .line 20
    :cond_0
    invoke-virtual/range {p2 .. p2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTableStyle()Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 21
    .line 22
    .line 23
    move-result-object v2

    .line 24
    new-instance v7, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;

    .line 25
    .line 26
    move-object/from16 v3, p2

    .line 27
    .line 28
    invoke-direct {v7, v3, v0, v1}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;-><init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;FF)V

    .line 29
    .line 30
    .line 31
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getBorderColor()I

    .line 32
    .line 33
    .line 34
    move-result v3

    .line 35
    move-object/from16 v4, p0

    .line 36
    .line 37
    invoke-direct {v4, v3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->colorToCSS(I)Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object v9

    .line 41
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getBorderWidth()F

    .line 42
    .line 43
    .line 44
    move-result v3

    .line 45
    div-float/2addr v3, v1

    .line 46
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getBorderRadius()F

    .line 47
    .line 48
    .line 49
    move-result v4

    .line 50
    div-float/2addr v4, v1

    .line 51
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getFontSize()F

    .line 52
    .line 53
    .line 54
    move-result v5

    .line 55
    div-float/2addr v5, v0

    .line 56
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getCellPaddingVertical()F

    .line 57
    .line 58
    .line 59
    move-result v0

    .line 60
    div-float/2addr v0, v1

    .line 61
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getCellPaddingHorizontal()F

    .line 62
    .line 63
    .line 64
    move-result v6

    .line 65
    div-float v1, v6, v1

    .line 66
    .line 67
    sget-object v6, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->Companion:Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;

    .line 68
    .line 69
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getFontWeight()Ljava/lang/String;

    .line 70
    .line 71
    .line 72
    move-result-object v8

    .line 73
    invoke-virtual {v6, v8}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;->fontWeightToCSS(Ljava/lang/String;)Ljava/lang/String;

    .line 74
    .line 75
    .line 76
    move-result-object v10

    .line 77
    invoke-interface/range {p1 .. p1}, Ljava/util/List;->size()I

    .line 78
    .line 79
    .line 80
    move-result v6

    .line 81
    mul-int/lit16 v6, v6, 0xfa

    .line 82
    .line 83
    new-instance v11, Ljava/lang/StringBuilder;

    .line 84
    .line 85
    invoke-direct {v11, v6}, Ljava/lang/StringBuilder;-><init>(I)V

    .line 86
    .line 87
    .line 88
    const-string v6, "<table style=\"border-collapse: separate; border-spacing: 0; "

    .line 89
    .line 90
    invoke-virtual {v11, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 91
    .line 92
    .line 93
    float-to-int v12, v3

    .line 94
    new-instance v3, Ljava/lang/StringBuilder;

    .line 95
    .line 96
    const-string v13, "border: "

    .line 97
    .line 98
    invoke-direct {v3, v13}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 99
    .line 100
    .line 101
    invoke-virtual {v3, v12}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 102
    .line 103
    .line 104
    const-string v14, "px solid "

    .line 105
    .line 106
    invoke-virtual {v3, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 107
    .line 108
    .line 109
    invoke-virtual {v3, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 110
    .line 111
    .line 112
    const-string v15, "; "

    .line 113
    .line 114
    invoke-virtual {v3, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 115
    .line 116
    .line 117
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 118
    .line 119
    .line 120
    move-result-object v3

    .line 121
    invoke-virtual {v11, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 122
    .line 123
    .line 124
    float-to-int v3, v4

    .line 125
    new-instance v4, Ljava/lang/StringBuilder;

    .line 126
    .line 127
    const-string v6, "border-radius: "

    .line 128
    .line 129
    invoke-direct {v4, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 130
    .line 131
    .line 132
    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 133
    .line 134
    .line 135
    const-string v3, "px; "

    .line 136
    .line 137
    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 138
    .line 139
    .line 140
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 141
    .line 142
    .line 143
    move-result-object v4

    .line 144
    invoke-virtual {v11, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 145
    .line 146
    .line 147
    float-to-int v4, v5

    .line 148
    new-instance v5, Ljava/lang/StringBuilder;

    .line 149
    .line 150
    const-string v6, "overflow: hidden; font-size: "

    .line 151
    .line 152
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 153
    .line 154
    .line 155
    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 156
    .line 157
    .line 158
    const-string v4, "px;\">"

    .line 159
    .line 160
    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 161
    .line 162
    .line 163
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 164
    .line 165
    .line 166
    move-result-object v4

    .line 167
    invoke-virtual {v11, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 168
    .line 169
    .line 170
    invoke-interface/range {p1 .. p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 171
    .line 172
    .line 173
    move-result-object v16

    .line 174
    const/4 v4, 0x0

    .line 175
    move/from16 v17, v4

    .line 176
    .line 177
    :cond_1
    :goto_0
    invoke-interface/range {v16 .. v16}, Ljava/util/Iterator;->hasNext()Z

    .line 178
    .line 179
    .line 180
    move-result v5

    .line 181
    if-eqz v5, :cond_c

    .line 182
    .line 183
    invoke-interface/range {v16 .. v16}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 184
    .line 185
    .line 186
    move-result-object v5

    .line 187
    check-cast v5, Ljava/util/List;

    .line 188
    .line 189
    invoke-interface {v5}, Ljava/util/List;->isEmpty()Z

    .line 190
    .line 191
    .line 192
    move-result v6

    .line 193
    if-nez v6, :cond_1

    .line 194
    .line 195
    invoke-static {v5}, Lp20;->y(Ljava/util/List;)Ljava/lang/Object;

    .line 196
    .line 197
    .line 198
    move-result-object v6

    .line 199
    check-cast v6, Lyz2;

    .line 200
    .line 201
    iget-object v6, v6, Lyz2;->X:Ljava/lang/Object;

    .line 202
    .line 203
    check-cast v6, Ljava/lang/Boolean;

    .line 204
    .line 205
    invoke-virtual {v6}, Ljava/lang/Boolean;->booleanValue()Z

    .line 206
    .line 207
    .line 208
    move-result v18

    .line 209
    if-eqz v18, :cond_2

    .line 210
    .line 211
    const-string v8, "<thead>"

    .line 212
    .line 213
    invoke-virtual {v11, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 214
    .line 215
    .line 216
    goto :goto_1

    .line 217
    :cond_2
    if-nez v4, :cond_3

    .line 218
    .line 219
    const-string v4, "<tbody>"

    .line 220
    .line 221
    invoke-virtual {v11, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 222
    .line 223
    .line 224
    const/16 v19, 0x1

    .line 225
    .line 226
    goto :goto_2

    .line 227
    :cond_3
    :goto_1
    move/from16 v19, v4

    .line 228
    .line 229
    :goto_2
    const-string v4, "<tr>"

    .line 230
    .line 231
    invoke-virtual {v11, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 232
    .line 233
    .line 234
    invoke-interface {v5}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 235
    .line 236
    .line 237
    move-result-object v20

    .line 238
    :goto_3
    invoke-interface/range {v20 .. v20}, Ljava/util/Iterator;->hasNext()Z

    .line 239
    .line 240
    .line 241
    move-result v4

    .line 242
    if-eqz v4, :cond_a

    .line 243
    .line 244
    invoke-interface/range {v20 .. v20}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 245
    .line 246
    .line 247
    move-result-object v4

    .line 248
    check-cast v4, Lyz2;

    .line 249
    .line 250
    iget-object v5, v4, Lyz2;->W:Ljava/lang/Object;

    .line 251
    .line 252
    check-cast v5, Ljava/lang/CharSequence;

    .line 253
    .line 254
    iget-object v8, v4, Lyz2;->X:Ljava/lang/Object;

    .line 255
    .line 256
    check-cast v8, Ljava/lang/Boolean;

    .line 257
    .line 258
    invoke-virtual {v8}, Ljava/lang/Boolean;->booleanValue()Z

    .line 259
    .line 260
    .line 261
    move-result v8

    .line 262
    iget-object v4, v4, Lyz2;->Y:Ljava/io/Serializable;

    .line 263
    .line 264
    check-cast v4, Landroid/text/Layout$Alignment;

    .line 265
    .line 266
    sget-object v6, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;

    .line 267
    .line 268
    move-object/from16 v21, v2

    .line 269
    .line 270
    if-eqz v8, :cond_4

    .line 271
    .line 272
    invoke-virtual/range {v21 .. v21}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getHeaderBackgroundColor()I

    .line 273
    .line 274
    .line 275
    move-result v2

    .line 276
    invoke-direct {v6, v2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->colorToCSS(I)Ljava/lang/String;

    .line 277
    .line 278
    .line 279
    move-result-object v2

    .line 280
    goto :goto_4

    .line 281
    :cond_4
    rem-int/lit8 v2, v17, 0x2

    .line 282
    .line 283
    if-nez v2, :cond_5

    .line 284
    .line 285
    invoke-virtual/range {v21 .. v21}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getRowEvenBackgroundColor()I

    .line 286
    .line 287
    .line 288
    move-result v2

    .line 289
    invoke-direct {v6, v2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->colorToCSS(I)Ljava/lang/String;

    .line 290
    .line 291
    .line 292
    move-result-object v2

    .line 293
    goto :goto_4

    .line 294
    :cond_5
    invoke-virtual/range {v21 .. v21}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getRowOddBackgroundColor()I

    .line 295
    .line 296
    .line 297
    move-result v2

    .line 298
    invoke-direct {v6, v2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->colorToCSS(I)Ljava/lang/String;

    .line 299
    .line 300
    .line 301
    move-result-object v2

    .line 302
    :goto_4
    move-object/from16 v22, v7

    .line 303
    .line 304
    if-eqz v8, :cond_6

    .line 305
    .line 306
    invoke-virtual/range {v21 .. v21}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getHeaderTextColor()I

    .line 307
    .line 308
    .line 309
    move-result v7

    .line 310
    :goto_5
    invoke-direct {v6, v7}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->colorToCSS(I)Ljava/lang/String;

    .line 311
    .line 312
    .line 313
    move-result-object v7

    .line 314
    goto :goto_6

    .line 315
    :cond_6
    invoke-virtual/range {v21 .. v21}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getColor()I

    .line 316
    .line 317
    .line 318
    move-result v7

    .line 319
    goto :goto_5

    .line 320
    :goto_6
    invoke-direct {v6, v4}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->alignmentToCSS(Landroid/text/Layout$Alignment;)Ljava/lang/String;

    .line 321
    .line 322
    .line 323
    move-result-object v4

    .line 324
    if-eqz v8, :cond_7

    .line 325
    .line 326
    const-string v8, "bold"

    .line 327
    .line 328
    const-string v23, "th"

    .line 329
    .line 330
    move-object/from16 p2, v10

    .line 331
    .line 332
    :goto_7
    move-object/from16 p1, v6

    .line 333
    .line 334
    move-object/from16 v10, v23

    .line 335
    .line 336
    goto :goto_8

    .line 337
    :cond_7
    const-string v23, "td"

    .line 338
    .line 339
    move-object/from16 p2, v10

    .line 340
    .line 341
    move-object/from16 v8, p2

    .line 342
    .line 343
    goto :goto_7

    .line 344
    :goto_8
    new-instance v6, Ljava/lang/StringBuilder;

    .line 345
    .line 346
    move-object/from16 p3, v5

    .line 347
    .line 348
    const-string v5, "<"

    .line 349
    .line 350
    invoke-direct {v6, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 351
    .line 352
    .line 353
    invoke-virtual {v6, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 354
    .line 355
    .line 356
    const-string v5, " style=\""

    .line 357
    .line 358
    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 359
    .line 360
    .line 361
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 362
    .line 363
    .line 364
    move-result-object v5

    .line 365
    invoke-virtual {v11, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 366
    .line 367
    .line 368
    float-to-int v5, v0

    .line 369
    float-to-int v6, v1

    .line 370
    move/from16 v23, v0

    .line 371
    .line 372
    const-string v0, "padding: "

    .line 373
    .line 374
    move/from16 p4, v1

    .line 375
    .line 376
    const-string v1, "px "

    .line 377
    .line 378
    invoke-static {v0, v1, v5, v6, v3}, Lc70;->k(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/String;

    .line 379
    .line 380
    .line 381
    move-result-object v0

    .line 382
    invoke-virtual {v11, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 383
    .line 384
    .line 385
    new-instance v0, Ljava/lang/StringBuilder;

    .line 386
    .line 387
    const-string v1, "text-align: "

    .line 388
    .line 389
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 390
    .line 391
    .line 392
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 393
    .line 394
    .line 395
    invoke-virtual {v0, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 396
    .line 397
    .line 398
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 399
    .line 400
    .line 401
    move-result-object v0

    .line 402
    invoke-virtual {v11, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 403
    .line 404
    .line 405
    new-instance v0, Ljava/lang/StringBuilder;

    .line 406
    .line 407
    const-string v1, "background-color: "

    .line 408
    .line 409
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 410
    .line 411
    .line 412
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 413
    .line 414
    .line 415
    invoke-virtual {v0, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 416
    .line 417
    .line 418
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 419
    .line 420
    .line 421
    move-result-object v0

    .line 422
    invoke-virtual {v11, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 423
    .line 424
    .line 425
    new-instance v0, Ljava/lang/StringBuilder;

    .line 426
    .line 427
    const-string v1, "color: "

    .line 428
    .line 429
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 430
    .line 431
    .line 432
    invoke-virtual {v0, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 433
    .line 434
    .line 435
    invoke-virtual {v0, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 436
    .line 437
    .line 438
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 439
    .line 440
    .line 441
    move-result-object v0

    .line 442
    invoke-virtual {v11, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 443
    .line 444
    .line 445
    new-instance v0, Ljava/lang/StringBuilder;

    .line 446
    .line 447
    invoke-direct {v0, v13}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 448
    .line 449
    .line 450
    invoke-virtual {v0, v12}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 451
    .line 452
    .line 453
    invoke-virtual {v0, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 454
    .line 455
    .line 456
    invoke-virtual {v0, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 457
    .line 458
    .line 459
    invoke-virtual {v0, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 460
    .line 461
    .line 462
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 463
    .line 464
    .line 465
    move-result-object v0

    .line 466
    invoke-virtual {v11, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 467
    .line 468
    .line 469
    new-instance v0, Ljava/lang/StringBuilder;

    .line 470
    .line 471
    const-string v1, "font-weight: "

    .line 472
    .line 473
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 474
    .line 475
    .line 476
    invoke-virtual {v0, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 477
    .line 478
    .line 479
    const-string v1, ";\">"

    .line 480
    .line 481
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 482
    .line 483
    .line 484
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 485
    .line 486
    .line 487
    move-result-object v0

    .line 488
    invoke-virtual {v11, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 489
    .line 490
    .line 491
    invoke-interface/range {p3 .. p3}, Ljava/lang/CharSequence;->length()I

    .line 492
    .line 493
    .line 494
    move-result v0

    .line 495
    if-lez v0, :cond_9

    .line 496
    .line 497
    move-object/from16 v5, p3

    .line 498
    .line 499
    instance-of v0, v5, Landroid/text/Spannable;

    .line 500
    .line 501
    if-eqz v0, :cond_8

    .line 502
    .line 503
    move-object v4, v5

    .line 504
    check-cast v4, Landroid/text/Spannable;

    .line 505
    .line 506
    invoke-interface {v5}, Ljava/lang/CharSequence;->length()I

    .line 507
    .line 508
    .line 509
    move-result v6

    .line 510
    const/4 v8, 0x0

    .line 511
    const/4 v5, 0x0

    .line 512
    move-object v0, v3

    .line 513
    move-object/from16 v7, v22

    .line 514
    .line 515
    move-object/from16 v3, p1

    .line 516
    .line 517
    invoke-direct/range {v3 .. v8}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->generateInlineHTML(Landroid/text/Spannable;IILcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;Z)Ljava/lang/String;

    .line 518
    .line 519
    .line 520
    move-result-object v2

    .line 521
    invoke-virtual {v11, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 522
    .line 523
    .line 524
    goto :goto_9

    .line 525
    :cond_8
    move-object v0, v3

    .line 526
    const/4 v1, 0x1

    .line 527
    move-object/from16 v3, p1

    .line 528
    .line 529
    invoke-virtual {v5}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 530
    .line 531
    .line 532
    move-result-object v2

    .line 533
    invoke-direct {v3, v11, v2, v1}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->escapeHTMLTo(Ljava/lang/StringBuilder;Ljava/lang/String;Z)V

    .line 534
    .line 535
    .line 536
    goto :goto_9

    .line 537
    :cond_9
    move-object v0, v3

    .line 538
    :goto_9
    new-instance v2, Ljava/lang/StringBuilder;

    .line 539
    .line 540
    const-string v3, "</"

    .line 541
    .line 542
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 543
    .line 544
    .line 545
    invoke-virtual {v2, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 546
    .line 547
    .line 548
    const-string v3, ">"

    .line 549
    .line 550
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 551
    .line 552
    .line 553
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 554
    .line 555
    .line 556
    move-result-object v2

    .line 557
    invoke-virtual {v11, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 558
    .line 559
    .line 560
    move-object/from16 v10, p2

    .line 561
    .line 562
    move/from16 v1, p4

    .line 563
    .line 564
    move-object v3, v0

    .line 565
    move-object/from16 v2, v21

    .line 566
    .line 567
    move-object/from16 v7, v22

    .line 568
    .line 569
    move/from16 v0, v23

    .line 570
    .line 571
    goto/16 :goto_3

    .line 572
    .line 573
    :cond_a
    move/from16 v23, v0

    .line 574
    .line 575
    move/from16 p4, v1

    .line 576
    .line 577
    move-object/from16 v21, v2

    .line 578
    .line 579
    move-object v0, v3

    .line 580
    move-object/from16 v22, v7

    .line 581
    .line 582
    move-object/from16 p2, v10

    .line 583
    .line 584
    const-string v1, "</tr>"

    .line 585
    .line 586
    invoke-virtual {v11, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 587
    .line 588
    .line 589
    if-eqz v18, :cond_b

    .line 590
    .line 591
    const-string v1, "</thead>"

    .line 592
    .line 593
    invoke-virtual {v11, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 594
    .line 595
    .line 596
    goto :goto_a

    .line 597
    :cond_b
    add-int/lit8 v17, v17, 0x1

    .line 598
    .line 599
    :goto_a
    move-object/from16 v10, p2

    .line 600
    .line 601
    move/from16 v1, p4

    .line 602
    .line 603
    move-object v3, v0

    .line 604
    move/from16 v4, v19

    .line 605
    .line 606
    move-object/from16 v2, v21

    .line 607
    .line 608
    move-object/from16 v7, v22

    .line 609
    .line 610
    move/from16 v0, v23

    .line 611
    .line 612
    goto/16 :goto_0

    .line 613
    .line 614
    :cond_c
    if-eqz v4, :cond_d

    .line 615
    .line 616
    const-string v0, "</tbody>"

    .line 617
    .line 618
    invoke-virtual {v11, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 619
    .line 620
    .line 621
    :cond_d
    const-string v0, "</table>"

    .line 622
    .line 623
    invoke-virtual {v11, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 624
    .line 625
    .line 626
    invoke-virtual {v11}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 627
    .line 628
    .line 629
    move-result-object v0

    .line 630
    return-object v0
.end method
