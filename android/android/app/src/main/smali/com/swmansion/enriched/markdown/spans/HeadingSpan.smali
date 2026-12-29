.class public final Lcom/swmansion/enriched/markdown/spans/HeadingSpan;
.super Landroid/text/style/MetricAffectingSpan;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/spans/HeadingSpan$Companion;
    }
.end annotation


# static fields
.field private static final BOLD_ITALIC_MASK:I = 0x3

.field public static final Companion:Lcom/swmansion/enriched/markdown/spans/HeadingSpan$Companion;


# instance fields
.field private final cachedTypeface:Landroid/graphics/Typeface;

.field private final color:I

.field private final colorsToPreserve:[I

.field private final fontSize:F

.field private final level:I


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/HeadingSpan$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/spans/HeadingSpan$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/HeadingSpan;->Companion:Lcom/swmansion/enriched/markdown/spans/HeadingSpan$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(ILcom/swmansion/enriched/markdown/styles/StyleConfig;)V
    .locals 5

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Landroid/text/style/MetricAffectingSpan;-><init>()V

    .line 5
    .line 6
    .line 7
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/HeadingSpan;->level:I

    .line 8
    .line 9
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getHeadingStyles()[Lcom/swmansion/enriched/markdown/styles/HeadingStyle;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    aget-object v0, v0, p1

    .line 14
    .line 15
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/HeadingStyle;->getFontSize()F

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iput v0, p0, Lcom/swmansion/enriched/markdown/spans/HeadingSpan;->fontSize:F

    .line 23
    .line 24
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getHeadingStyles()[Lcom/swmansion/enriched/markdown/styles/HeadingStyle;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    aget-object v0, v0, p1

    .line 29
    .line 30
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/HeadingStyle;->getColor()I

    .line 34
    .line 35
    .line 36
    move-result v0

    .line 37
    iput v0, p0, Lcom/swmansion/enriched/markdown/spans/HeadingSpan;->color:I

    .line 38
    .line 39
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getHeadingTypefaces()[Landroid/graphics/Typeface;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    aget-object p1, v0, p1

    .line 44
    .line 45
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/HeadingSpan;->cachedTypeface:Landroid/graphics/Typeface;

    .line 46
    .line 47
    invoke-static {}, Lq20;->c()Lxl1;

    .line 48
    .line 49
    .line 50
    move-result-object p1

    .line 51
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getLinkStyle()Lcom/swmansion/enriched/markdown/styles/LinkStyle;

    .line 52
    .line 53
    .line 54
    move-result-object v0

    .line 55
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/LinkStyle;->getColor()I

    .line 56
    .line 57
    .line 58
    move-result v0

    .line 59
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 60
    .line 61
    .line 62
    move-result-object v1

    .line 63
    const/4 v2, 0x0

    .line 64
    if-eqz v0, :cond_0

    .line 65
    .line 66
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getParagraphStyle()Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 67
    .line 68
    .line 69
    move-result-object v3

    .line 70
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->getColor()I

    .line 71
    .line 72
    .line 73
    move-result v3

    .line 74
    if-ne v0, v3, :cond_1

    .line 75
    .line 76
    :cond_0
    move-object v1, v2

    .line 77
    :cond_1
    if-eqz v1, :cond_2

    .line 78
    .line 79
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 80
    .line 81
    .line 82
    move-result v0

    .line 83
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 84
    .line 85
    .line 86
    move-result-object v0

    .line 87
    invoke-virtual {p1, v0}, Lxl1;->add(Ljava/lang/Object;)Z

    .line 88
    .line 89
    .line 90
    :cond_2
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getLinkVariants()Ljava/util/List;

    .line 91
    .line 92
    .line 93
    move-result-object v0

    .line 94
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 95
    .line 96
    .line 97
    move-result-object v0

    .line 98
    :cond_3
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 99
    .line 100
    .line 101
    move-result v1

    .line 102
    if-eqz v1, :cond_6

    .line 103
    .line 104
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 105
    .line 106
    .line 107
    move-result-object v1

    .line 108
    check-cast v1, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;

    .line 109
    .line 110
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->getColor()I

    .line 111
    .line 112
    .line 113
    move-result v1

    .line 114
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 115
    .line 116
    .line 117
    move-result-object v3

    .line 118
    if-eqz v1, :cond_4

    .line 119
    .line 120
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getParagraphStyle()Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 121
    .line 122
    .line 123
    move-result-object v4

    .line 124
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->getColor()I

    .line 125
    .line 126
    .line 127
    move-result v4

    .line 128
    if-ne v1, v4, :cond_5

    .line 129
    .line 130
    :cond_4
    move-object v3, v2

    .line 131
    :cond_5
    if-eqz v3, :cond_3

    .line 132
    .line 133
    invoke-virtual {v3}, Ljava/lang/Number;->intValue()I

    .line 134
    .line 135
    .line 136
    move-result v1

    .line 137
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 138
    .line 139
    .line 140
    move-result-object v1

    .line 141
    invoke-virtual {p1, v1}, Lxl1;->add(Ljava/lang/Object;)Z

    .line 142
    .line 143
    .line 144
    goto :goto_0

    .line 145
    :cond_6
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getStrongStyle()Lcom/swmansion/enriched/markdown/styles/StrongStyle;

    .line 146
    .line 147
    .line 148
    move-result-object v0

    .line 149
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/StrongStyle;->getColor()Ljava/lang/Integer;

    .line 150
    .line 151
    .line 152
    move-result-object v0

    .line 153
    if-eqz v0, :cond_9

    .line 154
    .line 155
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 156
    .line 157
    .line 158
    move-result v1

    .line 159
    if-eqz v1, :cond_7

    .line 160
    .line 161
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getParagraphStyle()Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 162
    .line 163
    .line 164
    move-result-object v3

    .line 165
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->getColor()I

    .line 166
    .line 167
    .line 168
    move-result v3

    .line 169
    if-ne v1, v3, :cond_8

    .line 170
    .line 171
    :cond_7
    move-object v0, v2

    .line 172
    :cond_8
    if-eqz v0, :cond_9

    .line 173
    .line 174
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 175
    .line 176
    .line 177
    move-result v0

    .line 178
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 179
    .line 180
    .line 181
    move-result-object v0

    .line 182
    invoke-virtual {p1, v0}, Lxl1;->add(Ljava/lang/Object;)Z

    .line 183
    .line 184
    .line 185
    :cond_9
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getEmphasisStyle()Lcom/swmansion/enriched/markdown/styles/EmphasisStyle;

    .line 186
    .line 187
    .line 188
    move-result-object v0

    .line 189
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/EmphasisStyle;->getColor()Ljava/lang/Integer;

    .line 190
    .line 191
    .line 192
    move-result-object v0

    .line 193
    if-eqz v0, :cond_b

    .line 194
    .line 195
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 196
    .line 197
    .line 198
    move-result v1

    .line 199
    if-eqz v1, :cond_a

    .line 200
    .line 201
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getParagraphStyle()Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 202
    .line 203
    .line 204
    move-result-object p2

    .line 205
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->getColor()I

    .line 206
    .line 207
    .line 208
    move-result p2

    .line 209
    if-eq v1, p2, :cond_a

    .line 210
    .line 211
    move-object v2, v0

    .line 212
    :cond_a
    if-eqz v2, :cond_b

    .line 213
    .line 214
    invoke-virtual {v2}, Ljava/lang/Number;->intValue()I

    .line 215
    .line 216
    .line 217
    move-result p2

    .line 218
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 219
    .line 220
    .line 221
    move-result-object p2

    .line 222
    invoke-virtual {p1, p2}, Lxl1;->add(Ljava/lang/Object;)Z

    .line 223
    .line 224
    .line 225
    :cond_b
    invoke-static {p1}, Lq20;->b(Lxl1;)Lxl1;

    .line 226
    .line 227
    .line 228
    move-result-object p1

    .line 229
    invoke-static {p1}, Lp20;->V(Ljava/util/AbstractList;)[I

    .line 230
    .line 231
    .line 232
    move-result-object p1

    .line 233
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/HeadingSpan;->colorsToPreserve:[I

    .line 234
    .line 235
    return-void
.end method

.method private final applyHeadingStyle(Landroid/text/TextPaint;)V
    .locals 1

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/spans/HeadingSpan;->fontSize:F

    .line 2
    .line 3
    invoke-virtual {p1, v0}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/HeadingSpan;->cachedTypeface:Landroid/graphics/Typeface;

    .line 7
    .line 8
    if-eqz p0, :cond_2

    .line 9
    .line 10
    invoke-virtual {p1}, Landroid/graphics/Paint;->getTypeface()Landroid/graphics/Typeface;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    if-eqz v0, :cond_0

    .line 15
    .line 16
    invoke-virtual {v0}, Landroid/graphics/Typeface;->getStyle()I

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    goto :goto_0

    .line 21
    :cond_0
    const/4 v0, 0x0

    .line 22
    :goto_0
    and-int/lit8 v0, v0, 0x3

    .line 23
    .line 24
    if-eqz v0, :cond_1

    .line 25
    .line 26
    invoke-static {p0, v0}, Landroid/graphics/Typeface;->create(Landroid/graphics/Typeface;I)Landroid/graphics/Typeface;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    :cond_1
    invoke-virtual {p1, p0}, Landroid/graphics/Paint;->setTypeface(Landroid/graphics/Typeface;)Landroid/graphics/Typeface;

    .line 31
    .line 32
    .line 33
    :cond_2
    return-void
.end method


# virtual methods
.method public final getLevel()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/HeadingSpan;->level:I

    .line 2
    .line 3
    return p0
.end method

.method public updateDrawState(Landroid/text/TextPaint;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/HeadingSpan;->applyHeadingStyle(Landroid/text/TextPaint;)V

    .line 5
    .line 6
    .line 7
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/HeadingSpan;->colorsToPreserve:[I

    .line 8
    .line 9
    invoke-virtual {p1}, Landroid/graphics/Paint;->getColor()I

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    invoke-static {v0, v1}, Lbb;->e([II)Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-nez v0, :cond_0

    .line 18
    .line 19
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/HeadingSpan;->color:I

    .line 20
    .line 21
    invoke-virtual {p1, p0}, Landroid/graphics/Paint;->setColor(I)V

    .line 22
    .line 23
    .line 24
    :cond_0
    return-void
.end method

.method public updateMeasureState(Landroid/text/TextPaint;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/HeadingSpan;->applyHeadingStyle(Landroid/text/TextPaint;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method
