.class public final Lcom/swmansion/enriched/markdown/input/formatting/InputRemend;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;
    }
.end annotation


# static fields
.field private static final DELIMITER_PAIRS:[Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;

.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/input/formatting/InputRemend;


# direct methods
.method static constructor <clinit>()V
    .locals 15

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend;->INSTANCE:Lcom/swmansion/enriched/markdown/input/formatting/InputRemend;

    .line 7
    .line 8
    new-instance v1, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;

    .line 9
    .line 10
    const-string v0, "***"

    .line 11
    .line 12
    const/4 v2, 0x1

    .line 13
    invoke-direct {v1, v0, v0, v2, v2}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;-><init>(Ljava/lang/String;Ljava/lang/String;ZZ)V

    .line 14
    .line 15
    .line 16
    move v0, v2

    .line 17
    new-instance v2, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;

    .line 18
    .line 19
    const-string v3, "**"

    .line 20
    .line 21
    invoke-direct {v2, v3, v3, v0, v0}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;-><init>(Ljava/lang/String;Ljava/lang/String;ZZ)V

    .line 22
    .line 23
    .line 24
    new-instance v3, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;

    .line 25
    .line 26
    const-string v4, "*"

    .line 27
    .line 28
    invoke-direct {v3, v4, v4, v0, v0}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;-><init>(Ljava/lang/String;Ljava/lang/String;ZZ)V

    .line 29
    .line 30
    .line 31
    new-instance v4, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;

    .line 32
    .line 33
    const-string v5, "_"

    .line 34
    .line 35
    invoke-direct {v4, v5, v5, v0, v0}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;-><init>(Ljava/lang/String;Ljava/lang/String;ZZ)V

    .line 36
    .line 37
    .line 38
    new-instance v5, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;

    .line 39
    .line 40
    const-string v6, "~~"

    .line 41
    .line 42
    invoke-direct {v5, v6, v6, v0, v0}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;-><init>(Ljava/lang/String;Ljava/lang/String;ZZ)V

    .line 43
    .line 44
    .line 45
    new-instance v6, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;

    .line 46
    .line 47
    const/16 v12, 0x8

    .line 48
    .line 49
    const/4 v13, 0x0

    .line 50
    const-string v8, "||"

    .line 51
    .line 52
    const-string v9, "||"

    .line 53
    .line 54
    const/4 v10, 0x1

    .line 55
    const/4 v11, 0x0

    .line 56
    move-object v7, v6

    .line 57
    invoke-direct/range {v7 .. v13}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;-><init>(Ljava/lang/String;Ljava/lang/String;ZZILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 58
    .line 59
    .line 60
    new-instance v7, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;

    .line 61
    .line 62
    const-string v8, "`"

    .line 63
    .line 64
    const-string v9, "`"

    .line 65
    .line 66
    invoke-direct/range {v7 .. v13}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;-><init>(Ljava/lang/String;Ljava/lang/String;ZZILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 67
    .line 68
    .line 69
    new-instance v8, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;

    .line 70
    .line 71
    const/16 v13, 0x8

    .line 72
    .line 73
    const/4 v14, 0x0

    .line 74
    const-string v9, "["

    .line 75
    .line 76
    const-string v10, "]"

    .line 77
    .line 78
    const/4 v12, 0x0

    .line 79
    invoke-direct/range {v8 .. v14}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;-><init>(Ljava/lang/String;Ljava/lang/String;ZZILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 80
    .line 81
    .line 82
    filled-new-array/range {v1 .. v8}, [Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;

    .line 83
    .line 84
    .line 85
    move-result-object v0

    .line 86
    sput-object v0, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend;->DELIMITER_PAIRS:[Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;

    .line 87
    .line 88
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

.method private final closingFor(Ljava/lang/String;)Ljava/lang/String;
    .locals 4

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend;->DELIMITER_PAIRS:[Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;

    .line 2
    .line 3
    array-length v0, p0

    .line 4
    const/4 v1, 0x0

    .line 5
    :goto_0
    if-ge v1, v0, :cond_0

    .line 6
    .line 7
    aget-object v2, p0, v1

    .line 8
    .line 9
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;->getOpen()Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v3

    .line 13
    invoke-static {v3, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    move-result v3

    .line 17
    if-nez v3, :cond_1

    .line 18
    .line 19
    add-int/lit8 v1, v1, 0x1

    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    const/4 v2, 0x0

    .line 23
    :cond_1
    if-eqz v2, :cond_2

    .line 24
    .line 25
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;->getClose()Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    if-eqz p0, :cond_2

    .line 30
    .line 31
    return-object p0

    .line 32
    :cond_2
    return-object p1
.end method

.method private final flankingLevelAt(Ljava/lang/String;I)I
    .locals 1

    .line 1
    const/4 p0, 0x0

    .line 2
    if-ltz p2, :cond_2

    .line 3
    .line 4
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-ge p2, v0, :cond_2

    .line 9
    .line 10
    invoke-virtual {p1, p2}, Ljava/lang/String;->charAt(I)C

    .line 11
    .line 12
    .line 13
    move-result p1

    .line 14
    invoke-static {p1}, Lcy3;->c(C)Z

    .line 15
    .line 16
    .line 17
    move-result p2

    .line 18
    if-eqz p2, :cond_0

    .line 19
    .line 20
    return p0

    .line 21
    :cond_0
    invoke-static {p1}, Ljava/lang/Character;->isLetterOrDigit(C)Z

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    if-eqz p0, :cond_1

    .line 26
    .line 27
    const/4 p0, 0x2

    .line 28
    return p0

    .line 29
    :cond_1
    const/4 p0, 0x1

    .line 30
    :cond_2
    return p0
.end method

.method private final isEmphasisOpener(Ljava/lang/String;ILjava/lang/String;)Z
    .locals 2

    .line 1
    add-int/lit8 v0, p2, -0x1

    .line 2
    .line 3
    invoke-direct {p0, p1, v0}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend;->flankingLevelAt(Ljava/lang/String;I)I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    invoke-virtual {p3}, Ljava/lang/String;->length()I

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    add-int/2addr v1, p2

    .line 12
    invoke-direct {p0, p1, v1}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend;->flankingLevelAt(Ljava/lang/String;I)I

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    const-string p1, "_"

    .line 17
    .line 18
    invoke-virtual {p3, p1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 19
    .line 20
    .line 21
    move-result p1

    .line 22
    const/4 p2, 0x0

    .line 23
    if-eqz p1, :cond_0

    .line 24
    .line 25
    const/4 p1, 0x2

    .line 26
    if-ne v0, p1, :cond_0

    .line 27
    .line 28
    if-ne p0, p1, :cond_0

    .line 29
    .line 30
    return p2

    .line 31
    :cond_0
    if-lez p0, :cond_1

    .line 32
    .line 33
    if-lt p0, v0, :cond_1

    .line 34
    .line 35
    const/4 p0, 0x1

    .line 36
    return p0

    .line 37
    :cond_1
    return p2
.end method


# virtual methods
.method public final complete(Ljava/lang/String;)Ljava/lang/String;
    .locals 13

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-eqz v0, :cond_10

    .line 9
    .line 10
    new-instance v0, Ljava/util/ArrayList;

    .line 11
    .line 12
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 13
    .line 14
    .line 15
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    const/4 v2, 0x0

    .line 20
    move v3, v2

    .line 21
    move v4, v3

    .line 22
    :cond_0
    :goto_0
    if-ge v3, v1, :cond_d

    .line 23
    .line 24
    invoke-virtual {p1, v3}, Ljava/lang/String;->charAt(I)C

    .line 25
    .line 26
    .line 27
    move-result v5

    .line 28
    const/16 v6, 0x5c

    .line 29
    .line 30
    if-ne v5, v6, :cond_1

    .line 31
    .line 32
    add-int/lit8 v6, v3, 0x1

    .line 33
    .line 34
    if-ge v6, v1, :cond_1

    .line 35
    .line 36
    add-int/lit8 v3, v3, 0x2

    .line 37
    .line 38
    goto :goto_0

    .line 39
    :cond_1
    const/16 v6, 0x5d

    .line 40
    .line 41
    const/4 v7, 0x1

    .line 42
    if-ne v5, v6, :cond_3

    .line 43
    .line 44
    if-nez v4, :cond_3

    .line 45
    .line 46
    add-int/lit8 v6, v3, 0x1

    .line 47
    .line 48
    if-ge v6, v1, :cond_3

    .line 49
    .line 50
    invoke-virtual {p1, v6}, Ljava/lang/String;->charAt(I)C

    .line 51
    .line 52
    .line 53
    move-result v6

    .line 54
    const/16 v8, 0x28

    .line 55
    .line 56
    if-ne v6, v8, :cond_3

    .line 57
    .line 58
    const-string v4, "["

    .line 59
    .line 60
    invoke-interface {v0, v4}, Ljava/util/List;->lastIndexOf(Ljava/lang/Object;)I

    .line 61
    .line 62
    .line 63
    move-result v4

    .line 64
    const/4 v5, -0x1

    .line 65
    if-eq v4, v5, :cond_2

    .line 66
    .line 67
    invoke-interface {v0}, Ljava/util/List;->size()I

    .line 68
    .line 69
    .line 70
    move-result v5

    .line 71
    invoke-interface {v0, v4, v5}, Ljava/util/List;->subList(II)Ljava/util/List;

    .line 72
    .line 73
    .line 74
    move-result-object v4

    .line 75
    invoke-interface {v4}, Ljava/util/List;->clear()V

    .line 76
    .line 77
    .line 78
    :cond_2
    add-int/lit8 v3, v3, 0x2

    .line 79
    .line 80
    move v4, v7

    .line 81
    goto :goto_0

    .line 82
    :cond_3
    if-eqz v4, :cond_4

    .line 83
    .line 84
    const/16 v6, 0x29

    .line 85
    .line 86
    if-ne v5, v6, :cond_c

    .line 87
    .line 88
    add-int/lit8 v3, v3, 0x1

    .line 89
    .line 90
    move v4, v2

    .line 91
    goto :goto_0

    .line 92
    :cond_4
    sget-object v5, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend;->DELIMITER_PAIRS:[Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;

    .line 93
    .line 94
    array-length v6, v5

    .line 95
    move v8, v2

    .line 96
    :goto_1
    if-ge v8, v6, :cond_b

    .line 97
    .line 98
    aget-object v9, v5, v8

    .line 99
    .line 100
    invoke-virtual {v9}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;->getOpen()Ljava/lang/String;

    .line 101
    .line 102
    .line 103
    move-result-object v10

    .line 104
    invoke-virtual {v10}, Ljava/lang/String;->length()I

    .line 105
    .line 106
    .line 107
    move-result v10

    .line 108
    add-int/2addr v10, v3

    .line 109
    if-gt v10, v1, :cond_a

    .line 110
    .line 111
    invoke-virtual {p1, v3, v10}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 112
    .line 113
    .line 114
    move-result-object v11

    .line 115
    invoke-virtual {v9}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;->getSymmetric()Z

    .line 116
    .line 117
    .line 118
    move-result v12

    .line 119
    if-eqz v12, :cond_7

    .line 120
    .line 121
    invoke-virtual {v9}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;->getOpen()Ljava/lang/String;

    .line 122
    .line 123
    .line 124
    move-result-object v12

    .line 125
    invoke-virtual {v11, v12}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 126
    .line 127
    .line 128
    move-result v11

    .line 129
    if-eqz v11, :cond_a

    .line 130
    .line 131
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 132
    .line 133
    .line 134
    move-result v5

    .line 135
    if-nez v5, :cond_5

    .line 136
    .line 137
    invoke-static {v0}, Lp20;->G(Ljava/util/List;)Ljava/lang/Object;

    .line 138
    .line 139
    .line 140
    move-result-object v5

    .line 141
    invoke-virtual {v9}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;->getOpen()Ljava/lang/String;

    .line 142
    .line 143
    .line 144
    move-result-object v6

    .line 145
    invoke-static {v5, v6}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 146
    .line 147
    .line 148
    move-result v5

    .line 149
    if-eqz v5, :cond_5

    .line 150
    .line 151
    invoke-interface {v0}, Ljava/util/List;->size()I

    .line 152
    .line 153
    .line 154
    move-result v3

    .line 155
    sub-int/2addr v3, v7

    .line 156
    invoke-interface {v0, v3}, Ljava/util/List;->remove(I)Ljava/lang/Object;

    .line 157
    .line 158
    .line 159
    goto :goto_2

    .line 160
    :cond_5
    invoke-virtual {v9}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;->getFlanking()Z

    .line 161
    .line 162
    .line 163
    move-result v5

    .line 164
    if-eqz v5, :cond_6

    .line 165
    .line 166
    invoke-virtual {v9}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;->getOpen()Ljava/lang/String;

    .line 167
    .line 168
    .line 169
    move-result-object v5

    .line 170
    invoke-direct {p0, p1, v3, v5}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend;->isEmphasisOpener(Ljava/lang/String;ILjava/lang/String;)Z

    .line 171
    .line 172
    .line 173
    move-result v3

    .line 174
    if-eqz v3, :cond_8

    .line 175
    .line 176
    :cond_6
    invoke-virtual {v9}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;->getOpen()Ljava/lang/String;

    .line 177
    .line 178
    .line 179
    move-result-object v3

    .line 180
    invoke-interface {v0, v3}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 181
    .line 182
    .line 183
    goto :goto_2

    .line 184
    :cond_7
    invoke-virtual {v9}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;->getOpen()Ljava/lang/String;

    .line 185
    .line 186
    .line 187
    move-result-object v12

    .line 188
    invoke-virtual {v11, v12}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 189
    .line 190
    .line 191
    move-result v11

    .line 192
    if-eqz v11, :cond_9

    .line 193
    .line 194
    invoke-virtual {v9}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;->getOpen()Ljava/lang/String;

    .line 195
    .line 196
    .line 197
    move-result-object v3

    .line 198
    invoke-interface {v0, v3}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 199
    .line 200
    .line 201
    :cond_8
    :goto_2
    move v3, v10

    .line 202
    goto :goto_3

    .line 203
    :cond_9
    invoke-virtual {v9}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;->getClose()Ljava/lang/String;

    .line 204
    .line 205
    .line 206
    move-result-object v10

    .line 207
    invoke-virtual {v10}, Ljava/lang/String;->length()I

    .line 208
    .line 209
    .line 210
    move-result v10

    .line 211
    add-int/2addr v10, v3

    .line 212
    if-gt v10, v1, :cond_a

    .line 213
    .line 214
    invoke-virtual {p1, v3, v10}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 215
    .line 216
    .line 217
    move-result-object v11

    .line 218
    invoke-virtual {v9}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;->getClose()Ljava/lang/String;

    .line 219
    .line 220
    .line 221
    move-result-object v12

    .line 222
    invoke-virtual {v11, v12}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 223
    .line 224
    .line 225
    move-result v11

    .line 226
    if-eqz v11, :cond_a

    .line 227
    .line 228
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 229
    .line 230
    .line 231
    move-result v3

    .line 232
    if-nez v3, :cond_8

    .line 233
    .line 234
    invoke-static {v0}, Lp20;->G(Ljava/util/List;)Ljava/lang/Object;

    .line 235
    .line 236
    .line 237
    move-result-object v3

    .line 238
    invoke-virtual {v9}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend$DelimiterPair;->getOpen()Ljava/lang/String;

    .line 239
    .line 240
    .line 241
    move-result-object v5

    .line 242
    invoke-static {v3, v5}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 243
    .line 244
    .line 245
    move-result v3

    .line 246
    if-eqz v3, :cond_8

    .line 247
    .line 248
    invoke-interface {v0}, Ljava/util/List;->size()I

    .line 249
    .line 250
    .line 251
    move-result v3

    .line 252
    sub-int/2addr v3, v7

    .line 253
    invoke-interface {v0, v3}, Ljava/util/List;->remove(I)Ljava/lang/Object;

    .line 254
    .line 255
    .line 256
    goto :goto_2

    .line 257
    :cond_a
    add-int/lit8 v8, v8, 0x1

    .line 258
    .line 259
    goto/16 :goto_1

    .line 260
    .line 261
    :cond_b
    move v7, v2

    .line 262
    :goto_3
    if-nez v7, :cond_0

    .line 263
    .line 264
    :cond_c
    add-int/lit8 v3, v3, 0x1

    .line 265
    .line 266
    goto/16 :goto_0

    .line 267
    .line 268
    :cond_d
    new-instance v1, Ljava/lang/StringBuilder;

    .line 269
    .line 270
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 271
    .line 272
    .line 273
    if-eqz v4, :cond_e

    .line 274
    .line 275
    const-string v2, ")"

    .line 276
    .line 277
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 278
    .line 279
    .line 280
    :cond_e
    invoke-static {v0}, Lp20;->N(Ljava/lang/Iterable;)Ljava/util/List;

    .line 281
    .line 282
    .line 283
    move-result-object v0

    .line 284
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 285
    .line 286
    .line 287
    move-result-object v0

    .line 288
    :goto_4
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 289
    .line 290
    .line 291
    move-result v2

    .line 292
    if-eqz v2, :cond_f

    .line 293
    .line 294
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 295
    .line 296
    .line 297
    move-result-object v2

    .line 298
    check-cast v2, Ljava/lang/String;

    .line 299
    .line 300
    invoke-direct {p0, v2}, Lcom/swmansion/enriched/markdown/input/formatting/InputRemend;->closingFor(Ljava/lang/String;)Ljava/lang/String;

    .line 301
    .line 302
    .line 303
    move-result-object v2

    .line 304
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 305
    .line 306
    .line 307
    goto :goto_4

    .line 308
    :cond_f
    invoke-interface {v1}, Ljava/lang/CharSequence;->length()I

    .line 309
    .line 310
    .line 311
    move-result p0

    .line 312
    if-nez p0, :cond_11

    .line 313
    .line 314
    :cond_10
    return-object p1

    .line 315
    :cond_11
    new-instance p0, Ljava/lang/StringBuilder;

    .line 316
    .line 317
    invoke-direct {p0, p1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 318
    .line 319
    .line 320
    invoke-virtual {p0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 321
    .line 322
    .line 323
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 324
    .line 325
    .line 326
    move-result-object p0

    .line 327
    return-object p0
.end method
