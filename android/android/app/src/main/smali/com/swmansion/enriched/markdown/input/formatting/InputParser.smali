.class public final Lcom/swmansion/enriched/markdown/input/formatting/InputParser;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/formatting/InputParser$ActiveStyle;,
        Lcom/swmansion/enriched/markdown/input/formatting/InputParser$WhenMappings;
    }
.end annotation


# static fields
.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/input/formatting/InputParser;

.field private static final PARAGRAPH_BREAK_RE:Ltc2;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/formatting/InputParser;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/input/formatting/InputParser;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/input/formatting/InputParser;->INSTANCE:Lcom/swmansion/enriched/markdown/input/formatting/InputParser;

    .line 7
    .line 8
    new-instance v0, Ltc2;

    .line 9
    .line 10
    const-string v1, "\\n[ \\t]*(?:\\n[ \\t]*)+"

    .line 11
    .line 12
    invoke-direct {v0, v1}, Ltc2;-><init>(Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    sput-object v0, Lcom/swmansion/enriched/markdown/input/formatting/InputParser;->PARAGRAPH_BREAK_RE:Ltc2;

    .line 16
    .line 17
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

.method public static synthetic a(Lhp1;)I
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/formatting/InputParser;->parseToPlainTextAndRanges$lambda$0(Lhp1;)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final nodeTypeToBlockType(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;I)Lcom/swmansion/enriched/markdown/input/model/BlockType;
    .locals 0

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/input/formatting/InputParser$WhenMappings;->$EnumSwitchMapping$0:[I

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
    const/4 p1, 0x7

    .line 10
    if-eq p0, p1, :cond_3

    .line 11
    .line 12
    const/16 p1, 0x8

    .line 13
    .line 14
    if-eq p0, p1, :cond_1

    .line 15
    .line 16
    const/16 p1, 0x9

    .line 17
    .line 18
    if-eq p0, p1, :cond_0

    .line 19
    .line 20
    const/4 p0, 0x0

    .line 21
    return-object p0

    .line 22
    :cond_0
    sget-object p0, Lcom/swmansion/enriched/markdown/input/model/BlockType;->UNORDERED_LIST_ITEM:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 23
    .line 24
    return-object p0

    .line 25
    :cond_1
    sget-object p0, Lcom/swmansion/enriched/markdown/input/model/BlockType;->Companion:Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;

    .line 26
    .line 27
    invoke-virtual {p0, p2}, Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;->forHeadingLevel(I)Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    if-nez p0, :cond_2

    .line 32
    .line 33
    sget-object p0, Lcom/swmansion/enriched/markdown/input/model/BlockType;->PARAGRAPH:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 34
    .line 35
    :cond_2
    return-object p0

    .line 36
    :cond_3
    sget-object p0, Lcom/swmansion/enriched/markdown/input/model/BlockType;->PARAGRAPH:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 37
    .line 38
    return-object p0
.end method

.method private final nodeTypeToStyleType(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;)Lcom/swmansion/enriched/markdown/input/model/StyleType;
    .locals 0

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/input/formatting/InputParser$WhenMappings;->$EnumSwitchMapping$0:[I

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
    packed-switch p0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    const/4 p0, 0x0

    .line 13
    return-object p0

    .line 14
    :pswitch_0
    sget-object p0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->SPOILER:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 15
    .line 16
    return-object p0

    .line 17
    :pswitch_1
    sget-object p0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->LINK:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 18
    .line 19
    return-object p0

    .line 20
    :pswitch_2
    sget-object p0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->STRIKETHROUGH:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 21
    .line 22
    return-object p0

    .line 23
    :pswitch_3
    sget-object p0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->UNDERLINE:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 24
    .line 25
    return-object p0

    .line 26
    :pswitch_4
    sget-object p0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->ITALIC:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 27
    .line 28
    return-object p0

    .line 29
    :pswitch_5
    sget-object p0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->BOLD:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 30
    .line 31
    return-object p0

    .line 32
    nop

    .line 33
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method private static final parseToPlainTextAndRanges$lambda$0(Lhp1;)I
    .locals 4

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    check-cast p0, Ljp1;

    .line 5
    .line 6
    iget-object p0, p0, Ljp1;->a:Ljava/util/regex/Matcher;

    .line 7
    .line 8
    invoke-virtual {p0}, Ljava/util/regex/Matcher;->group()Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    const/4 v0, 0x0

    .line 16
    move v1, v0

    .line 17
    :goto_0
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    if-ge v0, v2, :cond_1

    .line 22
    .line 23
    invoke-virtual {p0, v0}, Ljava/lang/String;->charAt(I)C

    .line 24
    .line 25
    .line 26
    move-result v2

    .line 27
    const/16 v3, 0xa

    .line 28
    .line 29
    if-ne v2, v3, :cond_0

    .line 30
    .line 31
    add-int/lit8 v1, v1, 0x1

    .line 32
    .line 33
    :cond_0
    add-int/lit8 v0, v0, 0x1

    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_1
    return v1
.end method

.method private final walkNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Ljava/lang/StringBuilder;Ljava/util/List;Ljava/util/List;Lpa;Lpa;IZ)V
    .locals 23
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;",
            "Ljava/lang/StringBuilder;",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/FormattingRange;",
            ">;",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/BlockRange;",
            ">;",
            "Lpa;",
            "Lpa;",
            "IZ)V"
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
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 8
    .line 9
    .line 10
    move-result-object v3

    .line 11
    invoke-direct {v0, v3}, Lcom/swmansion/enriched/markdown/input/formatting/InputParser;->nodeTypeToStyleType(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;)Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 12
    .line 13
    .line 14
    move-result-object v9

    .line 15
    if-eqz v9, :cond_1

    .line 16
    .line 17
    sget-object v3, Lcom/swmansion/enriched/markdown/input/model/StyleType;->LINK:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 18
    .line 19
    if-ne v9, v3, :cond_0

    .line 20
    .line 21
    const-string v3, "url"

    .line 22
    .line 23
    invoke-virtual {v1, v3}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getAttribute(Ljava/lang/String;)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v3

    .line 27
    goto :goto_0

    .line 28
    :cond_0
    const/4 v3, 0x0

    .line 29
    :goto_0
    new-instance v4, Lcom/swmansion/enriched/markdown/input/formatting/InputParser$ActiveStyle;

    .line 30
    .line 31
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->length()I

    .line 32
    .line 33
    .line 34
    move-result v5

    .line 35
    invoke-direct {v4, v9, v5, v3}, Lcom/swmansion/enriched/markdown/input/formatting/InputParser$ActiveStyle;-><init>(Lcom/swmansion/enriched/markdown/input/model/StyleType;ILjava/lang/String;)V

    .line 36
    .line 37
    .line 38
    move-object/from16 v5, p5

    .line 39
    .line 40
    invoke-virtual {v5, v4}, Lpa;->addLast(Ljava/lang/Object;)V

    .line 41
    .line 42
    .line 43
    goto :goto_1

    .line 44
    :cond_1
    move-object/from16 v5, p5

    .line 45
    .line 46
    :goto_1
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 47
    .line 48
    .line 49
    move-result-object v3

    .line 50
    sget-object v4, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->UnorderedList:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 51
    .line 52
    const/4 v12, 0x0

    .line 53
    if-eq v3, v4, :cond_2

    .line 54
    .line 55
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 56
    .line 57
    .line 58
    move-result-object v3

    .line 59
    sget-object v4, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->OrderedList:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 60
    .line 61
    if-eq v3, v4, :cond_2

    .line 62
    .line 63
    move v3, v12

    .line 64
    goto :goto_2

    .line 65
    :cond_2
    const/4 v3, 0x1

    .line 66
    :goto_2
    if-eqz v3, :cond_3

    .line 67
    .line 68
    add-int/lit8 v4, p7, 0x1

    .line 69
    .line 70
    move v7, v4

    .line 71
    goto :goto_3

    .line 72
    :cond_3
    move/from16 v7, p7

    .line 73
    .line 74
    :goto_3
    if-eqz v3, :cond_5

    .line 75
    .line 76
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 77
    .line 78
    .line 79
    move-result-object v3

    .line 80
    sget-object v4, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->OrderedList:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 81
    .line 82
    if-ne v3, v4, :cond_4

    .line 83
    .line 84
    const/4 v8, 0x1

    .line 85
    goto :goto_4

    .line 86
    :cond_4
    move v8, v12

    .line 87
    goto :goto_4

    .line 88
    :cond_5
    move/from16 v8, p8

    .line 89
    .line 90
    :goto_4
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 91
    .line 92
    .line 93
    move-result-object v3

    .line 94
    sget-object v4, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->ListItem:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 95
    .line 96
    const-string v13, "\n"

    .line 97
    .line 98
    if-ne v3, v4, :cond_6

    .line 99
    .line 100
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->length()I

    .line 101
    .line 102
    .line 103
    move-result v3

    .line 104
    if-lez v3, :cond_6

    .line 105
    .line 106
    invoke-static {v2, v13}, Lrq2;->s(Ljava/lang/CharSequence;Ljava/lang/String;)Z

    .line 107
    .line 108
    .line 109
    move-result v3

    .line 110
    if-nez v3, :cond_6

    .line 111
    .line 112
    invoke-virtual {v2, v13}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 113
    .line 114
    .line 115
    :cond_6
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 116
    .line 117
    .line 118
    move-result-object v3

    .line 119
    if-ne v3, v4, :cond_7

    .line 120
    .line 121
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->length()I

    .line 122
    .line 123
    .line 124
    move-result v3

    .line 125
    :goto_5
    move v14, v3

    .line 126
    goto :goto_6

    .line 127
    :cond_7
    const/4 v3, -0x1

    .line 128
    goto :goto_5

    .line 129
    :goto_6
    const-string v3, "level"

    .line 130
    .line 131
    invoke-virtual {v1, v3}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getAttribute(Ljava/lang/String;)Ljava/lang/String;

    .line 132
    .line 133
    .line 134
    move-result-object v3

    .line 135
    if-eqz v3, :cond_8

    .line 136
    .line 137
    invoke-static {v3}, Lyq2;->g(Ljava/lang/String;)Ljava/lang/Integer;

    .line 138
    .line 139
    .line 140
    move-result-object v3

    .line 141
    if-eqz v3, :cond_8

    .line 142
    .line 143
    invoke-virtual {v3}, Ljava/lang/Integer;->intValue()I

    .line 144
    .line 145
    .line 146
    move-result v3

    .line 147
    move v15, v3

    .line 148
    goto :goto_7

    .line 149
    :cond_8
    move v15, v12

    .line 150
    :goto_7
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 151
    .line 152
    .line 153
    move-result-object v3

    .line 154
    invoke-direct {v0, v3, v15}, Lcom/swmansion/enriched/markdown/input/formatting/InputParser;->nodeTypeToBlockType(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;I)Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 155
    .line 156
    .line 157
    move-result-object v16

    .line 158
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->length()I

    .line 159
    .line 160
    .line 161
    move-result v17

    .line 162
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 163
    .line 164
    .line 165
    move-result-object v3

    .line 166
    sget-object v4, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->Text:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 167
    .line 168
    if-ne v3, v4, :cond_9

    .line 169
    .line 170
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getContent()Ljava/lang/String;

    .line 171
    .line 172
    .line 173
    move-result-object v3

    .line 174
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 175
    .line 176
    .line 177
    goto :goto_8

    .line 178
    :cond_9
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 179
    .line 180
    .line 181
    move-result-object v3

    .line 182
    sget-object v4, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->LineBreak:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 183
    .line 184
    if-eq v3, v4, :cond_a

    .line 185
    .line 186
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 187
    .line 188
    .line 189
    move-result-object v3

    .line 190
    sget-object v4, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->SoftBreak:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 191
    .line 192
    if-ne v3, v4, :cond_b

    .line 193
    .line 194
    :cond_a
    invoke-virtual {v2, v13}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 195
    .line 196
    .line 197
    :cond_b
    :goto_8
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getChildren()Ljava/util/List;

    .line 198
    .line 199
    .line 200
    move-result-object v1

    .line 201
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 202
    .line 203
    .line 204
    move-result-object v18

    .line 205
    move v1, v12

    .line 206
    :goto_9
    invoke-interface/range {v18 .. v18}, Ljava/util/Iterator;->hasNext()Z

    .line 207
    .line 208
    .line 209
    move-result v3

    .line 210
    if-eqz v3, :cond_f

    .line 211
    .line 212
    add-int/lit8 v19, v1, 0x1

    .line 213
    .line 214
    invoke-interface/range {v18 .. v18}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 215
    .line 216
    .line 217
    move-result-object v3

    .line 218
    check-cast v3, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 219
    .line 220
    if-lez v1, :cond_e

    .line 221
    .line 222
    if-nez p7, :cond_e

    .line 223
    .line 224
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 225
    .line 226
    .line 227
    move-result-object v1

    .line 228
    invoke-static {v1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNodeKt;->isTopLevelBlock(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;)Z

    .line 229
    .line 230
    .line 231
    move-result v1

    .line 232
    if-eqz v1, :cond_e

    .line 233
    .line 234
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->length()I

    .line 235
    .line 236
    .line 237
    move-result v1

    .line 238
    if-lez v1, :cond_e

    .line 239
    .line 240
    invoke-virtual/range {p6 .. p6}, Lpa;->isEmpty()Z

    .line 241
    .line 242
    .line 243
    move-result v1

    .line 244
    if-eqz v1, :cond_c

    .line 245
    .line 246
    const/4 v1, 0x0

    .line 247
    goto :goto_a

    .line 248
    :cond_c
    invoke-virtual/range {p6 .. p6}, Lpa;->removeFirst()Ljava/lang/Object;

    .line 249
    .line 250
    .line 251
    move-result-object v1

    .line 252
    :goto_a
    check-cast v1, Ljava/lang/Integer;

    .line 253
    .line 254
    if-eqz v1, :cond_d

    .line 255
    .line 256
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 257
    .line 258
    .line 259
    move-result v1

    .line 260
    goto :goto_b

    .line 261
    :cond_d
    const/4 v1, 0x2

    .line 262
    :goto_b
    invoke-static {v1, v13}, Lzq2;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 263
    .line 264
    .line 265
    move-result-object v1

    .line 266
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 267
    .line 268
    .line 269
    :cond_e
    move-object/from16 v4, p4

    .line 270
    .line 271
    move-object/from16 v6, p6

    .line 272
    .line 273
    move-object v1, v3

    .line 274
    move-object/from16 v10, v16

    .line 275
    .line 276
    move/from16 v11, v17

    .line 277
    .line 278
    move-object/from16 v3, p3

    .line 279
    .line 280
    invoke-direct/range {v0 .. v8}, Lcom/swmansion/enriched/markdown/input/formatting/InputParser;->walkNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Ljava/lang/StringBuilder;Ljava/util/List;Ljava/util/List;Lpa;Lpa;IZ)V

    .line 281
    .line 282
    .line 283
    move-object/from16 v0, p0

    .line 284
    .line 285
    move-object/from16 v5, p5

    .line 286
    .line 287
    move-object/from16 v16, v10

    .line 288
    .line 289
    move/from16 v17, v11

    .line 290
    .line 291
    move/from16 v1, v19

    .line 292
    .line 293
    goto :goto_9

    .line 294
    :cond_f
    move-object/from16 v4, p4

    .line 295
    .line 296
    move-object/from16 v10, v16

    .line 297
    .line 298
    move/from16 v11, v17

    .line 299
    .line 300
    const/16 v16, 0x1

    .line 301
    .line 302
    if-ltz v14, :cond_12

    .line 303
    .line 304
    const/16 v0, 0xa

    .line 305
    .line 306
    const/4 v1, 0x4

    .line 307
    invoke-static {v2, v0, v14, v1}, Lrq2;->u(Ljava/lang/CharSequence;CII)I

    .line 308
    .line 309
    .line 310
    move-result v0

    .line 311
    if-gez v0, :cond_10

    .line 312
    .line 313
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->length()I

    .line 314
    .line 315
    .line 316
    move-result v0

    .line 317
    :cond_10
    if-le v0, v14, :cond_12

    .line 318
    .line 319
    add-int/lit8 v1, p7, -0x1

    .line 320
    .line 321
    const/4 v3, 0x5

    .line 322
    invoke-static {v1, v12, v3}, Lhw3;->c(III)I

    .line 323
    .line 324
    .line 325
    move-result v18

    .line 326
    if-eqz p8, :cond_11

    .line 327
    .line 328
    sget-object v1, Lcom/swmansion/enriched/markdown/input/model/BlockType;->ORDERED_LIST_ITEM:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 329
    .line 330
    :goto_c
    move/from16 v16, v14

    .line 331
    .line 332
    goto :goto_d

    .line 333
    :cond_11
    sget-object v1, Lcom/swmansion/enriched/markdown/input/model/BlockType;->UNORDERED_LIST_ITEM:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 334
    .line 335
    goto :goto_c

    .line 336
    :goto_d
    new-instance v14, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 337
    .line 338
    const/16 v20, 0x10

    .line 339
    .line 340
    const/16 v21, 0x0

    .line 341
    .line 342
    const/16 v19, 0x0

    .line 343
    .line 344
    move/from16 v17, v0

    .line 345
    .line 346
    move v12, v15

    .line 347
    move-object v15, v1

    .line 348
    invoke-direct/range {v14 .. v21}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;-><init>(Lcom/swmansion/enriched/markdown/input/model/BlockType;IIIIILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 349
    .line 350
    .line 351
    invoke-interface {v4, v14}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 352
    .line 353
    .line 354
    goto :goto_e

    .line 355
    :cond_12
    move v12, v15

    .line 356
    :goto_e
    if-eqz v9, :cond_13

    .line 357
    .line 358
    invoke-virtual/range {p5 .. p5}, Lpa;->removeLast()Ljava/lang/Object;

    .line 359
    .line 360
    .line 361
    move-result-object v0

    .line 362
    check-cast v0, Lcom/swmansion/enriched/markdown/input/formatting/InputParser$ActiveStyle;

    .line 363
    .line 364
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->length()I

    .line 365
    .line 366
    .line 367
    move-result v1

    .line 368
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/formatting/InputParser$ActiveStyle;->getStartPosition()I

    .line 369
    .line 370
    .line 371
    move-result v3

    .line 372
    if-le v1, v3, :cond_13

    .line 373
    .line 374
    new-instance v3, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 375
    .line 376
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/formatting/InputParser$ActiveStyle;->getStartPosition()I

    .line 377
    .line 378
    .line 379
    move-result v5

    .line 380
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/formatting/InputParser$ActiveStyle;->getUrl()Ljava/lang/String;

    .line 381
    .line 382
    .line 383
    move-result-object v0

    .line 384
    invoke-direct {v3, v9, v5, v1, v0}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;-><init>(Lcom/swmansion/enriched/markdown/input/model/StyleType;IILjava/lang/String;)V

    .line 385
    .line 386
    .line 387
    move-object/from16 v0, p3

    .line 388
    .line 389
    invoke-interface {v0, v3}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 390
    .line 391
    .line 392
    :cond_13
    if-eqz v10, :cond_14

    .line 393
    .line 394
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/BlockType;->PARAGRAPH:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 395
    .line 396
    if-eq v10, v0, :cond_14

    .line 397
    .line 398
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/BlockType;->Companion:Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;

    .line 399
    .line 400
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;->getLIST_ITEMS()Ljava/util/Set;

    .line 401
    .line 402
    .line 403
    move-result-object v0

    .line 404
    invoke-interface {v0, v10}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 405
    .line 406
    .line 407
    move-result v0

    .line 408
    if-nez v0, :cond_14

    .line 409
    .line 410
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->length()I

    .line 411
    .line 412
    .line 413
    move-result v0

    .line 414
    if-le v0, v11, :cond_14

    .line 415
    .line 416
    new-instance v15, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 417
    .line 418
    const/16 v21, 0x10

    .line 419
    .line 420
    const/16 v22, 0x0

    .line 421
    .line 422
    const/16 v20, 0x0

    .line 423
    .line 424
    move/from16 v18, v0

    .line 425
    .line 426
    move-object/from16 v16, v10

    .line 427
    .line 428
    move/from16 v17, v11

    .line 429
    .line 430
    move/from16 v19, v12

    .line 431
    .line 432
    invoke-direct/range {v15 .. v22}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;-><init>(Lcom/swmansion/enriched/markdown/input/model/BlockType;IIIIILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 433
    .line 434
    .line 435
    invoke-interface {v4, v15}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 436
    .line 437
    .line 438
    :cond_14
    return-void
.end method


# virtual methods
.method public final parseToPlainTextAndRanges(Ljava/lang/String;)Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;
    .locals 22

    .line 1
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->INSTANCE:Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;

    .line 5
    .line 6
    move-object/from16 v1, p1

    .line 7
    .line 8
    invoke-virtual {v0, v1}, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSerializer;->stripZwsp(Ljava/lang/String;)Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    sget-object v2, Lvk0;->W:Lvk0;

    .line 17
    .line 18
    if-nez v1, :cond_0

    .line 19
    .line 20
    new-instance v0, Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;

    .line 21
    .line 22
    const-string v1, ""

    .line 23
    .line 24
    invoke-direct {v0, v1, v2, v2}, Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;-><init>(Ljava/lang/String;Ljava/util/List;Ljava/util/List;)V

    .line 25
    .line 26
    .line 27
    return-object v0

    .line 28
    :cond_0
    sget-object v1, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend;->INSTANCE:Lcom/swmansion/enriched/markdown/input/formatting/InputRemend;

    .line 29
    .line 30
    invoke-virtual {v1, v0}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend;->complete(Ljava/lang/String;)Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v4

    .line 34
    new-instance v5, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 35
    .line 36
    const/16 v16, 0x3be

    .line 37
    .line 38
    const/16 v17, 0x0

    .line 39
    .line 40
    const/4 v6, 0x1

    .line 41
    const/4 v7, 0x0

    .line 42
    const/4 v8, 0x0

    .line 43
    const/4 v9, 0x0

    .line 44
    const/4 v10, 0x0

    .line 45
    const/4 v11, 0x0

    .line 46
    const/4 v12, 0x0

    .line 47
    const/4 v13, 0x0

    .line 48
    const/4 v14, 0x0

    .line 49
    const/4 v15, 0x0

    .line 50
    invoke-direct/range {v5 .. v17}, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;-><init>(ZZZZZZZZZZILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 51
    .line 52
    .line 53
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/Parser;->Companion:Lcom/swmansion/enriched/markdown/parser/Parser$Companion;

    .line 54
    .line 55
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/parser/Parser$Companion;->getShared()Lcom/swmansion/enriched/markdown/parser/Parser;

    .line 56
    .line 57
    .line 58
    move-result-object v3

    .line 59
    const/16 v11, 0x7c

    .line 60
    .line 61
    const/4 v12, 0x0

    .line 62
    const/4 v6, 0x0

    .line 63
    const/4 v7, 0x0

    .line 64
    const/4 v8, 0x0

    .line 65
    const/4 v9, 0x0

    .line 66
    invoke-static/range {v3 .. v12}, Lcom/swmansion/enriched/markdown/parser/Parser;->parseMarkdown$default(Lcom/swmansion/enriched/markdown/parser/Parser;Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/Md4cFlags;ZLcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Ljava/util/Set;ZILjava/lang/Object;)Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 67
    .line 68
    .line 69
    move-result-object v14

    .line 70
    if-nez v14, :cond_1

    .line 71
    .line 72
    new-instance v1, Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;

    .line 73
    .line 74
    invoke-direct {v1, v0, v2, v2}, Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;-><init>(Ljava/lang/String;Ljava/util/List;Ljava/util/List;)V

    .line 75
    .line 76
    .line 77
    return-object v1

    .line 78
    :cond_1
    new-instance v15, Ljava/lang/StringBuilder;

    .line 79
    .line 80
    invoke-direct {v15}, Ljava/lang/StringBuilder;-><init>()V

    .line 81
    .line 82
    .line 83
    new-instance v16, Ljava/util/ArrayList;

    .line 84
    .line 85
    invoke-direct/range {v16 .. v16}, Ljava/util/ArrayList;-><init>()V

    .line 86
    .line 87
    .line 88
    new-instance v17, Ljava/util/ArrayList;

    .line 89
    .line 90
    invoke-direct/range {v17 .. v17}, Ljava/util/ArrayList;-><init>()V

    .line 91
    .line 92
    .line 93
    new-instance v0, Lpa;

    .line 94
    .line 95
    sget-object v1, Lcom/swmansion/enriched/markdown/input/formatting/InputParser;->PARAGRAPH_BREAK_RE:Ltc2;

    .line 96
    .line 97
    invoke-static {v4}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 98
    .line 99
    .line 100
    move-result-object v2

    .line 101
    invoke-virtual {v2}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 102
    .line 103
    .line 104
    move-result-object v2

    .line 105
    invoke-static {v1, v2}, Ltc2;->a(Ltc2;Ljava/lang/String;)Lzr0;

    .line 106
    .line 107
    .line 108
    move-result-object v1

    .line 109
    new-instance v2, Lcf1;

    .line 110
    .line 111
    const/4 v3, 0x2

    .line 112
    invoke-direct {v2, v3}, Lcf1;-><init>(B)V

    .line 113
    .line 114
    .line 115
    new-instance v3, Lzr0;

    .line 116
    .line 117
    const/4 v4, 0x3

    .line 118
    invoke-direct {v3, v1, v2, v4}, Lzr0;-><init>(Ljava/lang/Object;Lkotlin/jvm/functions/Function1;B)V

    .line 119
    .line 120
    .line 121
    invoke-static {v3}, Lxj2;->g(Luj2;)Ljava/util/List;

    .line 122
    .line 123
    .line 124
    move-result-object v1

    .line 125
    invoke-direct {v0, v1}, Lpa;-><init>(Ljava/util/List;)V

    .line 126
    .line 127
    .line 128
    new-instance v18, Lpa;

    .line 129
    .line 130
    invoke-direct/range {v18 .. v18}, Lpa;-><init>()V

    .line 131
    .line 132
    .line 133
    const/16 v20, 0x0

    .line 134
    .line 135
    const/16 v21, 0x0

    .line 136
    .line 137
    move-object/from16 v13, p0

    .line 138
    .line 139
    move-object/from16 v19, v0

    .line 140
    .line 141
    invoke-direct/range {v13 .. v21}, Lcom/swmansion/enriched/markdown/input/formatting/InputParser;->walkNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Ljava/lang/StringBuilder;Ljava/util/List;Ljava/util/List;Lpa;Lpa;IZ)V

    .line 142
    .line 143
    .line 144
    move-object/from16 v0, v16

    .line 145
    .line 146
    move-object/from16 v1, v17

    .line 147
    .line 148
    new-instance v2, Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;

    .line 149
    .line 150
    invoke-virtual {v15}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 151
    .line 152
    .line 153
    move-result-object v3

    .line 154
    invoke-direct {v2, v3, v0, v1}, Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;-><init>(Ljava/lang/String;Ljava/util/List;Ljava/util/List;)V

    .line 155
    .line 156
    .line 157
    return-object v2
.end method
