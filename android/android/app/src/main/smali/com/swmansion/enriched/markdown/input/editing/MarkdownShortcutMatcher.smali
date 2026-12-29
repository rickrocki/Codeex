.class public final Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutMatcher;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutMatcher$Match;
    }
.end annotation


# static fields
.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutMatcher;

.field private static final MAX_ORDERED_MARKER_DIGITS:I = 0x9


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutMatcher;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutMatcher;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutMatcher;->INSTANCE:Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutMatcher;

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


# virtual methods
.method public final match(Ljava/lang/CharSequence;Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;)Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutMatcher$Match;
    .locals 3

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
    move-result p0

    .line 11
    if-eqz p0, :cond_5

    .line 12
    .line 13
    const/4 p0, 0x0

    .line 14
    invoke-interface {p1, p0}, Ljava/lang/CharSequence;->charAt(I)C

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    const/16 v1, 0x23

    .line 19
    .line 20
    if-ne v0, v1, :cond_1

    .line 21
    .line 22
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->getHeading()Z

    .line 23
    .line 24
    .line 25
    move-result p2

    .line 26
    if-eqz p2, :cond_5

    .line 27
    .line 28
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 29
    .line 30
    .line 31
    move-result p2

    .line 32
    const/4 v0, 0x6

    .line 33
    if-gt p2, v0, :cond_5

    .line 34
    .line 35
    :goto_0
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 36
    .line 37
    .line 38
    move-result p2

    .line 39
    if-ge p0, p2, :cond_0

    .line 40
    .line 41
    invoke-interface {p1, p0}, Ljava/lang/CharSequence;->charAt(I)C

    .line 42
    .line 43
    .line 44
    move-result p2

    .line 45
    if-ne p2, v1, :cond_5

    .line 46
    .line 47
    add-int/lit8 p0, p0, 0x1

    .line 48
    .line 49
    goto :goto_0

    .line 50
    :cond_0
    sget-object p0, Lcom/swmansion/enriched/markdown/input/model/BlockType;->Companion:Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;

    .line 51
    .line 52
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 53
    .line 54
    .line 55
    move-result p2

    .line 56
    invoke-virtual {p0, p2}, Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;->forHeadingLevel(I)Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 57
    .line 58
    .line 59
    move-result-object p0

    .line 60
    if-eqz p0, :cond_5

    .line 61
    .line 62
    new-instance p2, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutMatcher$Match;

    .line 63
    .line 64
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 65
    .line 66
    .line 67
    move-result p1

    .line 68
    invoke-direct {p2, p0, p1}, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutMatcher$Match;-><init>(Lcom/swmansion/enriched/markdown/input/model/BlockType;I)V

    .line 69
    .line 70
    .line 71
    return-object p2

    .line 72
    :cond_1
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 73
    .line 74
    .line 75
    move-result v1

    .line 76
    const/4 v2, 0x1

    .line 77
    if-ne v1, v2, :cond_2

    .line 78
    .line 79
    const-string v1, "-*+"

    .line 80
    .line 81
    invoke-static {v1, v0}, Lrq2;->q(Ljava/lang/CharSequence;C)Z

    .line 82
    .line 83
    .line 84
    move-result v0

    .line 85
    if-eqz v0, :cond_2

    .line 86
    .line 87
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->getUnorderedList()Z

    .line 88
    .line 89
    .line 90
    move-result p1

    .line 91
    if-eqz p1, :cond_5

    .line 92
    .line 93
    new-instance p1, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutMatcher$Match;

    .line 94
    .line 95
    sget-object p2, Lcom/swmansion/enriched/markdown/input/model/BlockType;->UNORDERED_LIST_ITEM:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 96
    .line 97
    invoke-direct {p1, p2, p0}, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutMatcher$Match;-><init>(Lcom/swmansion/enriched/markdown/input/model/BlockType;I)V

    .line 98
    .line 99
    .line 100
    return-object p1

    .line 101
    :cond_2
    invoke-static {p1}, Lrq2;->y(Ljava/lang/CharSequence;)C

    .line 102
    .line 103
    .line 104
    move-result v0

    .line 105
    const/16 v1, 0x2e

    .line 106
    .line 107
    if-eq v0, v1, :cond_3

    .line 108
    .line 109
    const/16 v1, 0x29

    .line 110
    .line 111
    if-ne v0, v1, :cond_5

    .line 112
    .line 113
    :cond_3
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 114
    .line 115
    .line 116
    move-result v0

    .line 117
    const/4 v1, 0x2

    .line 118
    if-lt v0, v1, :cond_5

    .line 119
    .line 120
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 121
    .line 122
    .line 123
    move-result v0

    .line 124
    sub-int/2addr v0, v2

    .line 125
    const/16 v1, 0x9

    .line 126
    .line 127
    if-gt v0, v1, :cond_5

    .line 128
    .line 129
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 130
    .line 131
    .line 132
    move-result v0

    .line 133
    sub-int/2addr v0, v2

    .line 134
    invoke-interface {p1, p0, v0}, Ljava/lang/CharSequence;->subSequence(II)Ljava/lang/CharSequence;

    .line 135
    .line 136
    .line 137
    move-result-object p1

    .line 138
    move v0, p0

    .line 139
    :goto_1
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 140
    .line 141
    .line 142
    move-result v1

    .line 143
    if-ge v0, v1, :cond_4

    .line 144
    .line 145
    invoke-interface {p1, v0}, Ljava/lang/CharSequence;->charAt(I)C

    .line 146
    .line 147
    .line 148
    move-result v1

    .line 149
    const/16 v2, 0x30

    .line 150
    .line 151
    if-gt v2, v1, :cond_5

    .line 152
    .line 153
    const/16 v2, 0x3a

    .line 154
    .line 155
    if-ge v1, v2, :cond_5

    .line 156
    .line 157
    add-int/lit8 v0, v0, 0x1

    .line 158
    .line 159
    goto :goto_1

    .line 160
    :cond_4
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;->getOrderedList()Z

    .line 161
    .line 162
    .line 163
    move-result p1

    .line 164
    if-eqz p1, :cond_5

    .line 165
    .line 166
    new-instance p1, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutMatcher$Match;

    .line 167
    .line 168
    sget-object p2, Lcom/swmansion/enriched/markdown/input/model/BlockType;->ORDERED_LIST_ITEM:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 169
    .line 170
    invoke-direct {p1, p2, p0}, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutMatcher$Match;-><init>(Lcom/swmansion/enriched/markdown/input/model/BlockType;I)V

    .line 171
    .line 172
    .line 173
    return-object p1

    .line 174
    :cond_5
    const/4 p0, 0x0

    .line 175
    return-object p0
.end method
