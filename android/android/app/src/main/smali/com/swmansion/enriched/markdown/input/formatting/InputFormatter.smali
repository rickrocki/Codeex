.class public final Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;
    }
.end annotation


# instance fields
.field private final blockHandlers:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Lcom/swmansion/enriched/markdown/input/model/BlockType;",
            "Lcom/swmansion/enriched/markdown/input/styles/BlockHandler;",
            ">;"
        }
    .end annotation
.end field

.field private bodyTextAttributes:Lcom/facebook/react/views/text/TextAttributes;

.field private final displayDensity:F

.field private final handlers:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Lcom/swmansion/enriched/markdown/input/model/StyleType;",
            "Lcom/swmansion/enriched/markdown/input/styles/StyleHandler;",
            ">;"
        }
    .end annotation
.end field

.field private style:Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;


# direct methods
.method public constructor <init>()V
    .locals 3

    .line 162
    const/4 v0, 0x1

    const/4 v1, 0x0

    const/4 v2, 0x0

    invoke-direct {p0, v2, v0, v1}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;-><init>(FILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(F)V
    .locals 7

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->displayDensity:F

    .line 5
    .line 6
    sget-object p1, Lcom/swmansion/enriched/markdown/input/model/StyleType;->BOLD:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 7
    .line 8
    new-instance v0, Lcom/swmansion/enriched/markdown/input/styles/BoldStyleHandler;

    .line 9
    .line 10
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/input/styles/BoldStyleHandler;-><init>()V

    .line 11
    .line 12
    .line 13
    new-instance v1, Li12;

    .line 14
    .line 15
    invoke-direct {v1, p1, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 16
    .line 17
    .line 18
    sget-object p1, Lcom/swmansion/enriched/markdown/input/model/StyleType;->ITALIC:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 19
    .line 20
    new-instance v0, Lcom/swmansion/enriched/markdown/input/styles/ItalicStyleHandler;

    .line 21
    .line 22
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/input/styles/ItalicStyleHandler;-><init>()V

    .line 23
    .line 24
    .line 25
    new-instance v2, Li12;

    .line 26
    .line 27
    invoke-direct {v2, p1, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 28
    .line 29
    .line 30
    sget-object p1, Lcom/swmansion/enriched/markdown/input/model/StyleType;->UNDERLINE:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 31
    .line 32
    new-instance v0, Lcom/swmansion/enriched/markdown/input/styles/UnderlineStyleHandler;

    .line 33
    .line 34
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/input/styles/UnderlineStyleHandler;-><init>()V

    .line 35
    .line 36
    .line 37
    new-instance v3, Li12;

    .line 38
    .line 39
    invoke-direct {v3, p1, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 40
    .line 41
    .line 42
    sget-object p1, Lcom/swmansion/enriched/markdown/input/model/StyleType;->STRIKETHROUGH:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 43
    .line 44
    new-instance v0, Lcom/swmansion/enriched/markdown/input/styles/StrikethroughStyleHandler;

    .line 45
    .line 46
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/input/styles/StrikethroughStyleHandler;-><init>()V

    .line 47
    .line 48
    .line 49
    new-instance v4, Li12;

    .line 50
    .line 51
    invoke-direct {v4, p1, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 52
    .line 53
    .line 54
    sget-object p1, Lcom/swmansion/enriched/markdown/input/model/StyleType;->LINK:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 55
    .line 56
    new-instance v0, Lcom/swmansion/enriched/markdown/input/styles/LinkStyleHandler;

    .line 57
    .line 58
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/input/styles/LinkStyleHandler;-><init>()V

    .line 59
    .line 60
    .line 61
    new-instance v5, Li12;

    .line 62
    .line 63
    invoke-direct {v5, p1, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 64
    .line 65
    .line 66
    sget-object p1, Lcom/swmansion/enriched/markdown/input/model/StyleType;->SPOILER:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 67
    .line 68
    new-instance v0, Lcom/swmansion/enriched/markdown/input/styles/SpoilerStyleHandler;

    .line 69
    .line 70
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/input/styles/SpoilerStyleHandler;-><init>()V

    .line 71
    .line 72
    .line 73
    new-instance v6, Li12;

    .line 74
    .line 75
    invoke-direct {v6, p1, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 76
    .line 77
    .line 78
    filled-new-array/range {v1 .. v6}, [Li12;

    .line 79
    .line 80
    .line 81
    move-result-object p1

    .line 82
    invoke-static {p1}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 83
    .line 84
    .line 85
    move-result-object p1

    .line 86
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->handlers:Ljava/util/Map;

    .line 87
    .line 88
    new-instance p1, Lxo1;

    .line 89
    .line 90
    invoke-direct {p1}, Lxo1;-><init>()V

    .line 91
    .line 92
    .line 93
    new-instance v0, Lcom/swmansion/enriched/markdown/input/styles/HeadingBlockHandler;

    .line 94
    .line 95
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/input/styles/HeadingBlockHandler;-><init>()V

    .line 96
    .line 97
    .line 98
    sget-object v1, Lcom/swmansion/enriched/markdown/input/model/BlockType;->Companion:Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;

    .line 99
    .line 100
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;->getHEADINGS()Ljava/util/List;

    .line 101
    .line 102
    .line 103
    move-result-object v1

    .line 104
    invoke-interface {v1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 105
    .line 106
    .line 107
    move-result-object v1

    .line 108
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 109
    .line 110
    .line 111
    move-result v2

    .line 112
    if-eqz v2, :cond_0

    .line 113
    .line 114
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 115
    .line 116
    .line 117
    move-result-object v2

    .line 118
    check-cast v2, Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 119
    .line 120
    invoke-virtual {p1, v2, v0}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 121
    .line 122
    .line 123
    goto :goto_0

    .line 124
    :cond_0
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/BlockType;->UNORDERED_LIST_ITEM:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 125
    .line 126
    new-instance v1, Lcom/swmansion/enriched/markdown/input/styles/UnorderedListBlockHandler;

    .line 127
    .line 128
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->displayDensity:F

    .line 129
    .line 130
    invoke-direct {v1, v2}, Lcom/swmansion/enriched/markdown/input/styles/UnorderedListBlockHandler;-><init>(F)V

    .line 131
    .line 132
    .line 133
    invoke-virtual {p1, v0, v1}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 134
    .line 135
    .line 136
    sget-object v0, Lcom/swmansion/enriched/markdown/input/model/BlockType;->ORDERED_LIST_ITEM:Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 137
    .line 138
    new-instance v1, Lcom/swmansion/enriched/markdown/input/styles/OrderedListBlockHandler;

    .line 139
    .line 140
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->displayDensity:F

    .line 141
    .line 142
    invoke-direct {v1, v2}, Lcom/swmansion/enriched/markdown/input/styles/OrderedListBlockHandler;-><init>(F)V

    .line 143
    .line 144
    .line 145
    invoke-virtual {p1, v0, v1}, Lxo1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 146
    .line 147
    .line 148
    invoke-virtual {p1}, Lxo1;->c()Lxo1;

    .line 149
    .line 150
    .line 151
    move-result-object p1

    .line 152
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->blockHandlers:Ljava/util/Map;

    .line 153
    .line 154
    new-instance p1, Lcom/facebook/react/views/text/TextAttributes;

    .line 155
    .line 156
    invoke-direct {p1}, Lcom/facebook/react/views/text/TextAttributes;-><init>()V

    .line 157
    .line 158
    .line 159
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->bodyTextAttributes:Lcom/facebook/react/views/text/TextAttributes;

    .line 160
    .line 161
    return-void
.end method

.method public synthetic constructor <init>(FILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    and-int/lit8 p2, p2, 0x1

    if-eqz p2, :cond_0

    const/high16 p1, 0x3f800000    # 1.0f

    .line 163
    :cond_0
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;-><init>(F)V

    return-void
.end method


# virtual methods
.method public final applyBlockFormatting(Landroid/text/Spannable;Ljava/util/List;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/text/Spannable;",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/BlockRange;",
            ">;)V"
        }
    .end annotation

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const/4 v0, 0x0

    .line 366
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    move-result v1

    invoke-virtual {p0, p1, p2, v0, v1}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->applyBlockFormatting(Landroid/text/Spannable;Ljava/util/List;II)V

    return-void
.end method

.method public final applyBlockFormatting(Landroid/text/Spannable;Ljava/util/List;II)V
    .locals 11
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/text/Spannable;",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/BlockRange;",
            ">;II)V"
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
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->style:Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;

    .line 8
    .line 9
    if-eqz v0, :cond_10

    .line 10
    .line 11
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->blockHandlers:Ljava/util/Map;

    .line 12
    .line 13
    invoke-interface {v1}, Ljava/util/Map;->isEmpty()Z

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    if-nez v1, :cond_10

    .line 18
    .line 19
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    const/4 v2, 0x0

    .line 24
    invoke-static {p3, v2, v1}, Lhw3;->c(III)I

    .line 25
    .line 26
    .line 27
    move-result p3

    .line 28
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    invoke-static {p4, p3, v1}, Lhw3;->c(III)I

    .line 33
    .line 34
    .line 35
    move-result p4

    .line 36
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->blockHandlers:Ljava/util/Map;

    .line 37
    .line 38
    invoke-interface {v1}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 39
    .line 40
    .line 41
    move-result-object v1

    .line 42
    new-instance v3, Ljava/util/ArrayList;

    .line 43
    .line 44
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 45
    .line 46
    .line 47
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 48
    .line 49
    .line 50
    move-result-object v1

    .line 51
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 52
    .line 53
    .line 54
    move-result v4

    .line 55
    if-eqz v4, :cond_0

    .line 56
    .line 57
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 58
    .line 59
    .line 60
    move-result-object v4

    .line 61
    check-cast v4, Lcom/swmansion/enriched/markdown/input/styles/BlockHandler;

    .line 62
    .line 63
    invoke-interface {v4}, Lcom/swmansion/enriched/markdown/input/styles/BlockHandler;->spanClasses()Ljava/util/List;

    .line 64
    .line 65
    .line 66
    move-result-object v4

    .line 67
    invoke-static {v4, v3}, Lv20;->o(Ljava/lang/Iterable;Ljava/util/AbstractCollection;)V

    .line 68
    .line 69
    .line 70
    goto :goto_0

    .line 71
    :cond_0
    invoke-static {v3}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 72
    .line 73
    .line 74
    move-result-object v1

    .line 75
    const-class v3, Ljava/lang/Object;

    .line 76
    .line 77
    invoke-interface {p1, p3, p4, v3}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 78
    .line 79
    .line 80
    move-result-object v3

    .line 81
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 82
    .line 83
    .line 84
    new-instance v4, Ljava/util/ArrayList;

    .line 85
    .line 86
    invoke-direct {v4}, Ljava/util/ArrayList;-><init>()V

    .line 87
    .line 88
    .line 89
    array-length v5, v3

    .line 90
    move v6, v2

    .line 91
    :goto_1
    if-ge v6, v5, :cond_3

    .line 92
    .line 93
    aget-object v7, v3, v6

    .line 94
    .line 95
    instance-of v8, v7, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSpan;

    .line 96
    .line 97
    if-eqz v8, :cond_2

    .line 98
    .line 99
    invoke-interface {v1}, Ljava/util/Collection;->isEmpty()Z

    .line 100
    .line 101
    .line 102
    move-result v8

    .line 103
    if-nez v8, :cond_2

    .line 104
    .line 105
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 106
    .line 107
    .line 108
    move-result-object v8

    .line 109
    :cond_1
    invoke-interface {v8}, Ljava/util/Iterator;->hasNext()Z

    .line 110
    .line 111
    .line 112
    move-result v9

    .line 113
    if-eqz v9, :cond_2

    .line 114
    .line 115
    invoke-interface {v8}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 116
    .line 117
    .line 118
    move-result-object v9

    .line 119
    check-cast v9, Ljava/lang/Class;

    .line 120
    .line 121
    invoke-virtual {v9, v7}, Ljava/lang/Class;->isInstance(Ljava/lang/Object;)Z

    .line 122
    .line 123
    .line 124
    move-result v9

    .line 125
    if-eqz v9, :cond_1

    .line 126
    .line 127
    invoke-virtual {v4, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 128
    .line 129
    .line 130
    :cond_2
    add-int/lit8 v6, v6, 0x1

    .line 131
    .line 132
    goto :goto_1

    .line 133
    :cond_3
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 134
    .line 135
    .line 136
    move-result v1

    .line 137
    move v3, v2

    .line 138
    :goto_2
    if-ge v3, v1, :cond_4

    .line 139
    .line 140
    invoke-virtual {v4, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 141
    .line 142
    .line 143
    move-result-object v5

    .line 144
    add-int/lit8 v3, v3, 0x1

    .line 145
    .line 146
    invoke-interface {p1, v5}, Landroid/text/Spannable;->removeSpan(Ljava/lang/Object;)V

    .line 147
    .line 148
    .line 149
    goto :goto_2

    .line 150
    :cond_4
    invoke-interface {p2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 151
    .line 152
    .line 153
    move-result-object p2

    .line 154
    :cond_5
    :goto_3
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 155
    .line 156
    .line 157
    move-result v1

    .line 158
    if-eqz v1, :cond_10

    .line 159
    .line 160
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 161
    .line 162
    .line 163
    move-result-object v1

    .line 164
    check-cast v1, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 165
    .line 166
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getLength()I

    .line 167
    .line 168
    .line 169
    move-result v3

    .line 170
    const/4 v4, 0x1

    .line 171
    if-nez v3, :cond_6

    .line 172
    .line 173
    sget-object v3, Lcom/swmansion/enriched/markdown/input/model/BlockType;->Companion:Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;

    .line 174
    .line 175
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/input/model/BlockType$Companion;->getANCHORED()Ljava/util/Set;

    .line 176
    .line 177
    .line 178
    move-result-object v3

    .line 179
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 180
    .line 181
    .line 182
    move-result-object v5

    .line 183
    invoke-interface {v3, v5}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 184
    .line 185
    .line 186
    move-result v3

    .line 187
    if-eqz v3, :cond_6

    .line 188
    .line 189
    move v3, v4

    .line 190
    goto :goto_4

    .line 191
    :cond_6
    move v3, v2

    .line 192
    :goto_4
    if-nez v3, :cond_7

    .line 193
    .line 194
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 195
    .line 196
    .line 197
    move-result v5

    .line 198
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getEnd()I

    .line 199
    .line 200
    .line 201
    move-result v6

    .line 202
    if-ge v5, v6, :cond_5

    .line 203
    .line 204
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 205
    .line 206
    .line 207
    move-result v5

    .line 208
    if-ltz v5, :cond_5

    .line 209
    .line 210
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getEnd()I

    .line 211
    .line 212
    .line 213
    move-result v5

    .line 214
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 215
    .line 216
    .line 217
    move-result v6

    .line 218
    if-gt v5, v6, :cond_5

    .line 219
    .line 220
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getEnd()I

    .line 221
    .line 222
    .line 223
    move-result v5

    .line 224
    if-le v5, p3, :cond_5

    .line 225
    .line 226
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 227
    .line 228
    .line 229
    move-result v5

    .line 230
    if-lt v5, p4, :cond_8

    .line 231
    .line 232
    goto :goto_3

    .line 233
    :cond_7
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 234
    .line 235
    .line 236
    move-result v5

    .line 237
    if-ltz v5, :cond_5

    .line 238
    .line 239
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 240
    .line 241
    .line 242
    move-result v5

    .line 243
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 244
    .line 245
    .line 246
    move-result v6

    .line 247
    if-gt v5, v6, :cond_5

    .line 248
    .line 249
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 250
    .line 251
    .line 252
    move-result v5

    .line 253
    if-lt v5, p3, :cond_5

    .line 254
    .line 255
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 256
    .line 257
    .line 258
    move-result v5

    .line 259
    if-gt v5, p4, :cond_5

    .line 260
    .line 261
    :cond_8
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->blockHandlers:Ljava/util/Map;

    .line 262
    .line 263
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getType()Lcom/swmansion/enriched/markdown/input/model/BlockType;

    .line 264
    .line 265
    .line 266
    move-result-object v6

    .line 267
    invoke-interface {v5, v6}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 268
    .line 269
    .line 270
    move-result-object v5

    .line 271
    check-cast v5, Lcom/swmansion/enriched/markdown/input/styles/BlockHandler;

    .line 272
    .line 273
    if-eqz v5, :cond_5

    .line 274
    .line 275
    if-eqz v3, :cond_9

    .line 276
    .line 277
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 278
    .line 279
    .line 280
    move-result v6

    .line 281
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 282
    .line 283
    .line 284
    move-result v7

    .line 285
    if-ge v6, v7, :cond_9

    .line 286
    .line 287
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 288
    .line 289
    .line 290
    move-result v6

    .line 291
    add-int/2addr v6, v4

    .line 292
    goto :goto_5

    .line 293
    :cond_9
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getEnd()I

    .line 294
    .line 295
    .line 296
    move-result v6

    .line 297
    :goto_5
    if-eqz v3, :cond_a

    .line 298
    .line 299
    const/16 v3, 0x12

    .line 300
    .line 301
    goto :goto_6

    .line 302
    :cond_a
    const/16 v3, 0x21

    .line 303
    .line 304
    :goto_6
    iget-object v7, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->bodyTextAttributes:Lcom/facebook/react/views/text/TextAttributes;

    .line 305
    .line 306
    invoke-interface {v5, v1, v0, v7}, Lcom/swmansion/enriched/markdown/input/styles/BlockHandler;->createSpans(Lcom/swmansion/enriched/markdown/input/model/BlockRange;Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;Lcom/facebook/react/views/text/TextAttributes;)Ljava/util/List;

    .line 307
    .line 308
    .line 309
    move-result-object v5

    .line 310
    invoke-interface {v5}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 311
    .line 312
    .line 313
    move-result-object v5

    .line 314
    :cond_b
    :goto_7
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 315
    .line 316
    .line 317
    move-result v7

    .line 318
    if-eqz v7, :cond_5

    .line 319
    .line 320
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 321
    .line 322
    .line 323
    move-result-object v7

    .line 324
    instance-of v8, v7, Lcom/swmansion/enriched/markdown/input/spans/InputListItemSpacingSpan;

    .line 325
    .line 326
    if-eqz v8, :cond_d

    .line 327
    .line 328
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 329
    .line 330
    .line 331
    move-result v9

    .line 332
    add-int/2addr v9, v4

    .line 333
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getEnd()I

    .line 334
    .line 335
    .line 336
    move-result v10

    .line 337
    if-le v9, v10, :cond_c

    .line 338
    .line 339
    move v9, v10

    .line 340
    :cond_c
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 341
    .line 342
    .line 343
    move-result v10

    .line 344
    if-le v9, v10, :cond_e

    .line 345
    .line 346
    move v9, v10

    .line 347
    goto :goto_8

    .line 348
    :cond_d
    move v9, v6

    .line 349
    :cond_e
    :goto_8
    if-eqz v8, :cond_f

    .line 350
    .line 351
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 352
    .line 353
    .line 354
    move-result v8

    .line 355
    if-le v9, v8, :cond_b

    .line 356
    .line 357
    :cond_f
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->getStart()I

    .line 358
    .line 359
    .line 360
    move-result v8

    .line 361
    invoke-interface {p1, v7, v8, v9, v3}, Landroid/text/Spannable;->setSpan(Ljava/lang/Object;III)V

    .line 362
    .line 363
    .line 364
    goto :goto_7

    .line 365
    :cond_10
    return-void
.end method

.method public final applyFormatting(Landroid/text/Spannable;Ljava/util/List;)V
    .locals 13
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/text/Spannable;",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/FormattingRange;",
            ">;)V"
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
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->style:Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;

    .line 8
    .line 9
    if-eqz v0, :cond_1b

    .line 10
    .line 11
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->blockHandlers:Ljava/util/Map;

    .line 12
    .line 13
    invoke-interface {v1}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    new-instance v2, Ljava/util/ArrayList;

    .line 18
    .line 19
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 20
    .line 21
    .line 22
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 27
    .line 28
    .line 29
    move-result v3

    .line 30
    if-eqz v3, :cond_0

    .line 31
    .line 32
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    move-result-object v3

    .line 36
    check-cast v3, Lcom/swmansion/enriched/markdown/input/styles/BlockHandler;

    .line 37
    .line 38
    invoke-interface {v3}, Lcom/swmansion/enriched/markdown/input/styles/BlockHandler;->spanClasses()Ljava/util/List;

    .line 39
    .line 40
    .line 41
    move-result-object v3

    .line 42
    invoke-static {v3, v2}, Lv20;->o(Ljava/lang/Iterable;Ljava/util/AbstractCollection;)V

    .line 43
    .line 44
    .line 45
    goto :goto_0

    .line 46
    :cond_0
    invoke-static {v2}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 47
    .line 48
    .line 49
    move-result-object v1

    .line 50
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 51
    .line 52
    .line 53
    move-result v2

    .line 54
    const-class v3, Landroid/text/style/CharacterStyle;

    .line 55
    .line 56
    const/4 v4, 0x0

    .line 57
    invoke-interface {p1, v4, v2, v3}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 58
    .line 59
    .line 60
    move-result-object v2

    .line 61
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 62
    .line 63
    .line 64
    new-instance v3, Ljava/util/ArrayList;

    .line 65
    .line 66
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 67
    .line 68
    .line 69
    array-length v5, v2

    .line 70
    move v6, v4

    .line 71
    :goto_1
    if-ge v6, v5, :cond_2

    .line 72
    .line 73
    aget-object v7, v2, v6

    .line 74
    .line 75
    instance-of v8, v7, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSpan;

    .line 76
    .line 77
    if-eqz v8, :cond_1

    .line 78
    .line 79
    invoke-virtual {v3, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 80
    .line 81
    .line 82
    :cond_1
    add-int/lit8 v6, v6, 0x1

    .line 83
    .line 84
    goto :goto_1

    .line 85
    :cond_2
    new-instance v2, Ljava/util/ArrayList;

    .line 86
    .line 87
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 88
    .line 89
    .line 90
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 91
    .line 92
    .line 93
    move-result v5

    .line 94
    move v6, v4

    .line 95
    :goto_2
    if-ge v6, v5, :cond_5

    .line 96
    .line 97
    invoke-virtual {v3, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 98
    .line 99
    .line 100
    move-result-object v7

    .line 101
    add-int/lit8 v6, v6, 0x1

    .line 102
    .line 103
    move-object v8, v7

    .line 104
    check-cast v8, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSpan;

    .line 105
    .line 106
    invoke-interface {v1}, Ljava/util/Collection;->isEmpty()Z

    .line 107
    .line 108
    .line 109
    move-result v9

    .line 110
    if-nez v9, :cond_4

    .line 111
    .line 112
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 113
    .line 114
    .line 115
    move-result-object v9

    .line 116
    :cond_3
    invoke-interface {v9}, Ljava/util/Iterator;->hasNext()Z

    .line 117
    .line 118
    .line 119
    move-result v10

    .line 120
    if-eqz v10, :cond_4

    .line 121
    .line 122
    invoke-interface {v9}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 123
    .line 124
    .line 125
    move-result-object v10

    .line 126
    check-cast v10, Ljava/lang/Class;

    .line 127
    .line 128
    invoke-virtual {v10, v8}, Ljava/lang/Class;->isInstance(Ljava/lang/Object;)Z

    .line 129
    .line 130
    .line 131
    move-result v10

    .line 132
    if-eqz v10, :cond_3

    .line 133
    .line 134
    goto :goto_2

    .line 135
    :cond_4
    invoke-virtual {v2, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 136
    .line 137
    .line 138
    goto :goto_2

    .line 139
    :cond_5
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->handlers:Ljava/util/Map;

    .line 140
    .line 141
    sget-object v3, Lcom/swmansion/enriched/markdown/input/model/StyleType;->LINK:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 142
    .line 143
    invoke-interface {v1, v3}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 144
    .line 145
    .line 146
    move-result-object v1

    .line 147
    check-cast v1, Lcom/swmansion/enriched/markdown/input/styles/StyleHandler;

    .line 148
    .line 149
    const/4 v3, 0x0

    .line 150
    if-eqz v1, :cond_6

    .line 151
    .line 152
    invoke-interface {v1}, Lcom/swmansion/enriched/markdown/input/styles/StyleHandler;->spanClasses()Ljava/util/List;

    .line 153
    .line 154
    .line 155
    move-result-object v1

    .line 156
    goto :goto_3

    .line 157
    :cond_6
    move-object v1, v3

    .line 158
    :goto_3
    if-nez v1, :cond_7

    .line 159
    .line 160
    sget-object v1, Lvk0;->W:Lvk0;

    .line 161
    .line 162
    :cond_7
    invoke-static {v1}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 163
    .line 164
    .line 165
    move-result-object v1

    .line 166
    new-instance v5, Ljava/util/ArrayList;

    .line 167
    .line 168
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 169
    .line 170
    .line 171
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 172
    .line 173
    .line 174
    move-result v6

    .line 175
    move v7, v4

    .line 176
    :cond_8
    :goto_4
    if-ge v7, v6, :cond_a

    .line 177
    .line 178
    invoke-virtual {v2, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 179
    .line 180
    .line 181
    move-result-object v8

    .line 182
    add-int/lit8 v7, v7, 0x1

    .line 183
    .line 184
    move-object v9, v8

    .line 185
    check-cast v9, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSpan;

    .line 186
    .line 187
    invoke-interface {v1}, Ljava/util/Collection;->isEmpty()Z

    .line 188
    .line 189
    .line 190
    move-result v10

    .line 191
    if-nez v10, :cond_8

    .line 192
    .line 193
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 194
    .line 195
    .line 196
    move-result-object v10

    .line 197
    :cond_9
    invoke-interface {v10}, Ljava/util/Iterator;->hasNext()Z

    .line 198
    .line 199
    .line 200
    move-result v11

    .line 201
    if-eqz v11, :cond_8

    .line 202
    .line 203
    invoke-interface {v10}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 204
    .line 205
    .line 206
    move-result-object v11

    .line 207
    check-cast v11, Ljava/lang/Class;

    .line 208
    .line 209
    invoke-virtual {v11, v9}, Ljava/lang/Class;->isInstance(Ljava/lang/Object;)Z

    .line 210
    .line 211
    .line 212
    move-result v11

    .line 213
    if-eqz v11, :cond_9

    .line 214
    .line 215
    invoke-virtual {v5, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 216
    .line 217
    .line 218
    goto :goto_4

    .line 219
    :cond_a
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 220
    .line 221
    .line 222
    move-result v1

    .line 223
    move v6, v4

    .line 224
    :goto_5
    if-ge v6, v1, :cond_b

    .line 225
    .line 226
    invoke-virtual {v5, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 227
    .line 228
    .line 229
    move-result-object v7

    .line 230
    add-int/lit8 v6, v6, 0x1

    .line 231
    .line 232
    check-cast v7, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSpan;

    .line 233
    .line 234
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 235
    .line 236
    .line 237
    check-cast v7, Landroid/text/style/CharacterStyle;

    .line 238
    .line 239
    invoke-interface {p1, v7}, Landroid/text/Spannable;->removeSpan(Ljava/lang/Object;)V

    .line 240
    .line 241
    .line 242
    goto :goto_5

    .line 243
    :cond_b
    new-instance v1, Ljava/util/ArrayList;

    .line 244
    .line 245
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 246
    .line 247
    .line 248
    invoke-interface {p2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 249
    .line 250
    .line 251
    move-result-object p2

    .line 252
    :cond_c
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 253
    .line 254
    .line 255
    move-result v6

    .line 256
    if-eqz v6, :cond_d

    .line 257
    .line 258
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 259
    .line 260
    .line 261
    move-result-object v6

    .line 262
    check-cast v6, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 263
    .line 264
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getStart()I

    .line 265
    .line 266
    .line 267
    move-result v7

    .line 268
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 269
    .line 270
    .line 271
    move-result v8

    .line 272
    if-ge v7, v8, :cond_c

    .line 273
    .line 274
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getStart()I

    .line 275
    .line 276
    .line 277
    move-result v7

    .line 278
    if-ltz v7, :cond_c

    .line 279
    .line 280
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 281
    .line 282
    .line 283
    move-result v7

    .line 284
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 285
    .line 286
    .line 287
    move-result v8

    .line 288
    if-gt v7, v8, :cond_c

    .line 289
    .line 290
    iget-object v7, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->handlers:Ljava/util/Map;

    .line 291
    .line 292
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getType()Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 293
    .line 294
    .line 295
    move-result-object v8

    .line 296
    invoke-interface {v7, v8}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 297
    .line 298
    .line 299
    move-result-object v7

    .line 300
    check-cast v7, Lcom/swmansion/enriched/markdown/input/styles/StyleHandler;

    .line 301
    .line 302
    if-eqz v7, :cond_c

    .line 303
    .line 304
    invoke-interface {v7, v6, v0}, Lcom/swmansion/enriched/markdown/input/styles/StyleHandler;->createSpans(Lcom/swmansion/enriched/markdown/input/model/FormattingRange;Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;)Ljava/util/List;

    .line 305
    .line 306
    .line 307
    move-result-object v7

    .line 308
    invoke-interface {v7}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 309
    .line 310
    .line 311
    move-result-object v7

    .line 312
    :goto_6
    invoke-interface {v7}, Ljava/util/Iterator;->hasNext()Z

    .line 313
    .line 314
    .line 315
    move-result v8

    .line 316
    if-eqz v8, :cond_c

    .line 317
    .line 318
    invoke-interface {v7}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 319
    .line 320
    .line 321
    move-result-object v8

    .line 322
    check-cast v8, Landroid/text/style/CharacterStyle;

    .line 323
    .line 324
    new-instance v9, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;

    .line 325
    .line 326
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getStart()I

    .line 327
    .line 328
    .line 329
    move-result v10

    .line 330
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getEnd()I

    .line 331
    .line 332
    .line 333
    move-result v11

    .line 334
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 335
    .line 336
    .line 337
    move-result-object v8

    .line 338
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;->getUrl()Ljava/lang/String;

    .line 339
    .line 340
    .line 341
    move-result-object v12

    .line 342
    invoke-direct {v9, v10, v11, v8, v12}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;-><init>(IILjava/lang/Class;Ljava/lang/String;)V

    .line 343
    .line 344
    .line 345
    invoke-virtual {v1, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 346
    .line 347
    .line 348
    goto :goto_6

    .line 349
    :cond_d
    new-instance p2, Ljava/util/ArrayList;

    .line 350
    .line 351
    invoke-direct {p2}, Ljava/util/ArrayList;-><init>()V

    .line 352
    .line 353
    .line 354
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 355
    .line 356
    .line 357
    move-result v6

    .line 358
    move v7, v4

    .line 359
    :cond_e
    :goto_7
    if-ge v7, v6, :cond_f

    .line 360
    .line 361
    invoke-virtual {v2, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 362
    .line 363
    .line 364
    move-result-object v8

    .line 365
    add-int/lit8 v7, v7, 0x1

    .line 366
    .line 367
    move-object v9, v8

    .line 368
    check-cast v9, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSpan;

    .line 369
    .line 370
    invoke-virtual {v5, v9}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 371
    .line 372
    .line 373
    move-result v9

    .line 374
    if-nez v9, :cond_e

    .line 375
    .line 376
    invoke-virtual {p2, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 377
    .line 378
    .line 379
    goto :goto_7

    .line 380
    :cond_f
    new-instance v2, Ljava/util/ArrayList;

    .line 381
    .line 382
    const/16 v5, 0xa

    .line 383
    .line 384
    invoke-static {p2, v5}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 385
    .line 386
    .line 387
    move-result v6

    .line 388
    invoke-direct {v2, v6}, Ljava/util/ArrayList;-><init>(I)V

    .line 389
    .line 390
    .line 391
    invoke-virtual {p2}, Ljava/util/ArrayList;->size()I

    .line 392
    .line 393
    .line 394
    move-result v6

    .line 395
    move v7, v4

    .line 396
    :goto_8
    if-ge v7, v6, :cond_10

    .line 397
    .line 398
    invoke-virtual {p2, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 399
    .line 400
    .line 401
    move-result-object v8

    .line 402
    add-int/lit8 v7, v7, 0x1

    .line 403
    .line 404
    check-cast v8, Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSpan;

    .line 405
    .line 406
    new-instance v9, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;

    .line 407
    .line 408
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 409
    .line 410
    .line 411
    move-object v10, v8

    .line 412
    check-cast v10, Landroid/text/style/CharacterStyle;

    .line 413
    .line 414
    invoke-interface {p1, v10}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 415
    .line 416
    .line 417
    move-result v11

    .line 418
    invoke-interface {p1, v10}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 419
    .line 420
    .line 421
    move-result v12

    .line 422
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 423
    .line 424
    .line 425
    move-result-object v8

    .line 426
    invoke-direct {v9, v11, v12, v8, v3}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;-><init>(IILjava/lang/Class;Ljava/lang/String;)V

    .line 427
    .line 428
    .line 429
    new-instance v8, Li12;

    .line 430
    .line 431
    invoke-direct {v8, v9, v10}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 432
    .line 433
    .line 434
    invoke-virtual {v2, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 435
    .line 436
    .line 437
    goto :goto_8

    .line 438
    :cond_10
    invoke-static {v1}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 439
    .line 440
    .line 441
    move-result-object p2

    .line 442
    new-instance v6, Ljava/util/ArrayList;

    .line 443
    .line 444
    invoke-static {v2, v5}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 445
    .line 446
    .line 447
    move-result v5

    .line 448
    invoke-direct {v6, v5}, Ljava/util/ArrayList;-><init>(I)V

    .line 449
    .line 450
    .line 451
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 452
    .line 453
    .line 454
    move-result v5

    .line 455
    move v7, v4

    .line 456
    :goto_9
    if-ge v7, v5, :cond_11

    .line 457
    .line 458
    invoke-virtual {v2, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 459
    .line 460
    .line 461
    move-result-object v8

    .line 462
    add-int/lit8 v7, v7, 0x1

    .line 463
    .line 464
    check-cast v8, Li12;

    .line 465
    .line 466
    iget-object v8, v8, Li12;->W:Ljava/lang/Object;

    .line 467
    .line 468
    check-cast v8, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;

    .line 469
    .line 470
    invoke-virtual {v6, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 471
    .line 472
    .line 473
    goto :goto_9

    .line 474
    :cond_11
    invoke-static {v6}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 475
    .line 476
    .line 477
    move-result-object v5

    .line 478
    invoke-virtual {p2, v5}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 479
    .line 480
    .line 481
    move-result v6

    .line 482
    if-nez v6, :cond_1b

    .line 483
    .line 484
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 485
    .line 486
    .line 487
    move-result v6

    .line 488
    move v7, v4

    .line 489
    :cond_12
    :goto_a
    if-ge v7, v6, :cond_13

    .line 490
    .line 491
    invoke-virtual {v2, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 492
    .line 493
    .line 494
    move-result-object v8

    .line 495
    add-int/lit8 v7, v7, 0x1

    .line 496
    .line 497
    check-cast v8, Li12;

    .line 498
    .line 499
    iget-object v9, v8, Li12;->W:Ljava/lang/Object;

    .line 500
    .line 501
    check-cast v9, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;

    .line 502
    .line 503
    iget-object v8, v8, Li12;->X:Ljava/lang/Object;

    .line 504
    .line 505
    check-cast v8, Landroid/text/style/CharacterStyle;

    .line 506
    .line 507
    invoke-interface {p2, v9}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 508
    .line 509
    .line 510
    move-result v9

    .line 511
    if-nez v9, :cond_12

    .line 512
    .line 513
    invoke-interface {p1, v8}, Landroid/text/Spannable;->removeSpan(Ljava/lang/Object;)V

    .line 514
    .line 515
    .line 516
    goto :goto_a

    .line 517
    :cond_13
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 518
    .line 519
    .line 520
    move-result p2

    .line 521
    :cond_14
    :goto_b
    if-ge v4, p2, :cond_1b

    .line 522
    .line 523
    invoke-virtual {v1, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 524
    .line 525
    .line 526
    move-result-object v2

    .line 527
    add-int/lit8 v4, v4, 0x1

    .line 528
    .line 529
    check-cast v2, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;

    .line 530
    .line 531
    invoke-interface {v5, v2}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 532
    .line 533
    .line 534
    move-result v6

    .line 535
    if-nez v6, :cond_14

    .line 536
    .line 537
    iget-object v6, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->handlers:Ljava/util/Map;

    .line 538
    .line 539
    invoke-interface {v6}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 540
    .line 541
    .line 542
    move-result-object v6

    .line 543
    invoke-interface {v6}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 544
    .line 545
    .line 546
    move-result-object v6

    .line 547
    :cond_15
    invoke-interface {v6}, Ljava/util/Iterator;->hasNext()Z

    .line 548
    .line 549
    .line 550
    move-result v7

    .line 551
    if-eqz v7, :cond_18

    .line 552
    .line 553
    invoke-interface {v6}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 554
    .line 555
    .line 556
    move-result-object v7

    .line 557
    move-object v8, v7

    .line 558
    check-cast v8, Lcom/swmansion/enriched/markdown/input/styles/StyleHandler;

    .line 559
    .line 560
    invoke-interface {v8}, Lcom/swmansion/enriched/markdown/input/styles/StyleHandler;->spanClasses()Ljava/util/List;

    .line 561
    .line 562
    .line 563
    move-result-object v8

    .line 564
    if-eqz v8, :cond_16

    .line 565
    .line 566
    invoke-interface {v8}, Ljava/util/Collection;->isEmpty()Z

    .line 567
    .line 568
    .line 569
    move-result v9

    .line 570
    if-nez v9, :cond_15

    .line 571
    .line 572
    :cond_16
    invoke-interface {v8}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 573
    .line 574
    .line 575
    move-result-object v8

    .line 576
    :cond_17
    invoke-interface {v8}, Ljava/util/Iterator;->hasNext()Z

    .line 577
    .line 578
    .line 579
    move-result v9

    .line 580
    if-eqz v9, :cond_15

    .line 581
    .line 582
    invoke-interface {v8}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 583
    .line 584
    .line 585
    move-result-object v9

    .line 586
    check-cast v9, Ljava/lang/Class;

    .line 587
    .line 588
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->getSpanClass()Ljava/lang/Class;

    .line 589
    .line 590
    .line 591
    move-result-object v10

    .line 592
    invoke-static {v9, v10}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 593
    .line 594
    .line 595
    move-result v9

    .line 596
    if-eqz v9, :cond_17

    .line 597
    .line 598
    goto :goto_c

    .line 599
    :cond_18
    move-object v7, v3

    .line 600
    :goto_c
    check-cast v7, Lcom/swmansion/enriched/markdown/input/styles/StyleHandler;

    .line 601
    .line 602
    if-eqz v7, :cond_14

    .line 603
    .line 604
    new-instance v6, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 605
    .line 606
    invoke-interface {v7}, Lcom/swmansion/enriched/markdown/input/styles/StyleHandler;->getStyleType()Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 607
    .line 608
    .line 609
    move-result-object v8

    .line 610
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->getStart()I

    .line 611
    .line 612
    .line 613
    move-result v9

    .line 614
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->getEnd()I

    .line 615
    .line 616
    .line 617
    move-result v10

    .line 618
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->getUrl()Ljava/lang/String;

    .line 619
    .line 620
    .line 621
    move-result-object v11

    .line 622
    invoke-direct {v6, v8, v9, v10, v11}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;-><init>(Lcom/swmansion/enriched/markdown/input/model/StyleType;IILjava/lang/String;)V

    .line 623
    .line 624
    .line 625
    invoke-interface {v7, v6, v0}, Lcom/swmansion/enriched/markdown/input/styles/StyleHandler;->createSpans(Lcom/swmansion/enriched/markdown/input/model/FormattingRange;Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;)Ljava/util/List;

    .line 626
    .line 627
    .line 628
    move-result-object v6

    .line 629
    invoke-interface {v6}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 630
    .line 631
    .line 632
    move-result-object v6

    .line 633
    :cond_19
    invoke-interface {v6}, Ljava/util/Iterator;->hasNext()Z

    .line 634
    .line 635
    .line 636
    move-result v7

    .line 637
    if-eqz v7, :cond_1a

    .line 638
    .line 639
    invoke-interface {v6}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 640
    .line 641
    .line 642
    move-result-object v7

    .line 643
    move-object v8, v7

    .line 644
    check-cast v8, Landroid/text/style/CharacterStyle;

    .line 645
    .line 646
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 647
    .line 648
    .line 649
    move-result-object v8

    .line 650
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->getSpanClass()Ljava/lang/Class;

    .line 651
    .line 652
    .line 653
    move-result-object v9

    .line 654
    invoke-virtual {v8, v9}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 655
    .line 656
    .line 657
    move-result v8

    .line 658
    if-eqz v8, :cond_19

    .line 659
    .line 660
    goto :goto_d

    .line 661
    :cond_1a
    move-object v7, v3

    .line 662
    :goto_d
    check-cast v7, Landroid/text/style/CharacterStyle;

    .line 663
    .line 664
    if-eqz v7, :cond_14

    .line 665
    .line 666
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->getStart()I

    .line 667
    .line 668
    .line 669
    move-result v6

    .line 670
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter$SpanDescriptor;->getEnd()I

    .line 671
    .line 672
    .line 673
    move-result v2

    .line 674
    const/16 v8, 0x21

    .line 675
    .line 676
    invoke-interface {p1, v7, v6, v2, v8}, Landroid/text/Spannable;->setSpan(Ljava/lang/Object;III)V

    .line 677
    .line 678
    .line 679
    goto/16 :goto_b

    .line 680
    .line 681
    :cond_1b
    return-void
.end method

.method public final copy$com_dsh_mobile_react_native_enriched_markdown_release()Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 2
    .line 3
    iget v1, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->displayDensity:F

    .line 4
    .line 5
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;-><init>(F)V

    .line 6
    .line 7
    .line 8
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->style:Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;

    .line 9
    .line 10
    iput-object v1, v0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->style:Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;

    .line 11
    .line 12
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->bodyTextAttributes:Lcom/facebook/react/views/text/TextAttributes;

    .line 13
    .line 14
    iput-object p0, v0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->bodyTextAttributes:Lcom/facebook/react/views/text/TextAttributes;

    .line 15
    .line 16
    return-object v0
.end method

.method public final getBlockHandlers()Ljava/util/Map;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Lcom/swmansion/enriched/markdown/input/model/BlockType;",
            "Lcom/swmansion/enriched/markdown/input/styles/BlockHandler;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->blockHandlers:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBodyTextAttributes()Lcom/facebook/react/views/text/TextAttributes;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->bodyTextAttributes:Lcom/facebook/react/views/text/TextAttributes;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getHandlers()Ljava/util/Map;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Lcom/swmansion/enriched/markdown/input/model/StyleType;",
            "Lcom/swmansion/enriched/markdown/input/styles/StyleHandler;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->handlers:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public final handlerForBlock(Lcom/swmansion/enriched/markdown/input/model/BlockType;)Lcom/swmansion/enriched/markdown/input/styles/BlockHandler;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->blockHandlers:Ljava/util/Map;

    .line 5
    .line 6
    invoke-interface {p0, p1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    check-cast p0, Lcom/swmansion/enriched/markdown/input/styles/BlockHandler;

    .line 11
    .line 12
    return-object p0
.end method

.method public final resolveHeadingFontSizePx(I)Ljava/lang/Float;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->style:Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->headingStyle(I)Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->getFontSizePx()Ljava/lang/Float;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0

    .line 16
    :cond_0
    const/4 p0, 0x0

    .line 17
    return-object p0
.end method

.method public final setBodyTextAttributes(Lcom/facebook/react/views/text/TextAttributes;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->bodyTextAttributes:Lcom/facebook/react/views/text/TextAttributes;

    .line 5
    .line 6
    return-void
.end method

.method public final updateStyle(Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;)Z
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->style:Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;

    .line 5
    .line 6
    invoke-virtual {p1, v0}, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->equals(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    const/4 p0, 0x0

    .line 13
    return p0

    .line 14
    :cond_0
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->style:Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;

    .line 15
    .line 16
    const/4 p0, 0x1

    .line 17
    return p0
.end method
