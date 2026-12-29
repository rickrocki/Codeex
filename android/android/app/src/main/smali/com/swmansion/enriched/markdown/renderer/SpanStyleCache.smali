.class public final Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache$Companion;

.field private static final typefaceCache:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Landroid/graphics/Typeface;",
            ">;"
        }
    .end annotation
.end field


# instance fields
.field private final assetManager:Landroid/content/res/AssetManager;

.field private final codeColor:I

.field private final codeFontFamily:Ljava/lang/String;

.field private final codeFontSize:F

.field private final colorsToPreserve:[I

.field private final compiledVariantPatterns:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Li12;",
            ">;"
        }
    .end annotation
.end field

.field private final emphasisColor:Ljava/lang/Integer;

.field private final emphasisFontFamily:Ljava/lang/String;

.field private final emphasisFontStyle:Ljava/lang/String;

.field private final highlightBackgroundColor:I

.field private final highlightColor:I

.field private final linkBackgroundColor:I

.field private final linkColor:I

.field private final linkFontFamily:Ljava/lang/String;

.field private final linkUnderline:Z

.field private final linkVariants:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;",
            ">;"
        }
    .end annotation
.end field

.field private final paragraphColor:I

.field private final spoilerColor:I

.field private final spoilerParticleDensity:F

.field private final spoilerParticleSpeed:F

.field private final spoilerSolidBorderRadius:F

.field private final strikethroughColor:I

.field private final strongColor:Ljava/lang/Integer;

.field private final strongFontFamily:Ljava/lang/String;

.field private final strongFontWeight:Ljava/lang/String;

.field private final subscriptBaselineOffsetScale:F

.field private final subscriptFontScale:F

.field private final superscriptBaselineOffsetScale:F

.field private final superscriptFontScale:F


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->Companion:Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache$Companion;

    .line 8
    .line 9
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 10
    .line 11
    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 12
    .line 13
    .line 14
    sput-object v0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->typefaceCache:Ljava/util/Map;

    .line 15
    .line 16
    return-void
.end method

.method public constructor <init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)V
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getAssetManager$com_dsh_mobile_react_native_enriched_markdown_release()Landroid/content/res/AssetManager;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->assetManager:Landroid/content/res/AssetManager;

    .line 12
    .line 13
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->buildColorsToPreserve(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)[I

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->colorsToPreserve:[I

    .line 18
    .line 19
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getStrongStyle()Lcom/swmansion/enriched/markdown/styles/StrongStyle;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/StrongStyle;->getFontFamily()Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->strongFontFamily:Ljava/lang/String;

    .line 28
    .line 29
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getStrongStyle()Lcom/swmansion/enriched/markdown/styles/StrongStyle;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/StrongStyle;->getFontWeight()Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->strongFontWeight:Ljava/lang/String;

    .line 38
    .line 39
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getStrongStyle()Lcom/swmansion/enriched/markdown/styles/StrongStyle;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/StrongStyle;->getColor()Ljava/lang/Integer;

    .line 44
    .line 45
    .line 46
    move-result-object v0

    .line 47
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->strongColor:Ljava/lang/Integer;

    .line 48
    .line 49
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getEmphasisStyle()Lcom/swmansion/enriched/markdown/styles/EmphasisStyle;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/EmphasisStyle;->getFontFamily()Ljava/lang/String;

    .line 54
    .line 55
    .line 56
    move-result-object v0

    .line 57
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->emphasisFontFamily:Ljava/lang/String;

    .line 58
    .line 59
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getEmphasisStyle()Lcom/swmansion/enriched/markdown/styles/EmphasisStyle;

    .line 60
    .line 61
    .line 62
    move-result-object v0

    .line 63
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/EmphasisStyle;->getFontStyle()Ljava/lang/String;

    .line 64
    .line 65
    .line 66
    move-result-object v0

    .line 67
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->emphasisFontStyle:Ljava/lang/String;

    .line 68
    .line 69
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getEmphasisStyle()Lcom/swmansion/enriched/markdown/styles/EmphasisStyle;

    .line 70
    .line 71
    .line 72
    move-result-object v0

    .line 73
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/EmphasisStyle;->getColor()Ljava/lang/Integer;

    .line 74
    .line 75
    .line 76
    move-result-object v0

    .line 77
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->emphasisColor:Ljava/lang/Integer;

    .line 78
    .line 79
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getStrikethroughStyle()Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;

    .line 80
    .line 81
    .line 82
    move-result-object v0

    .line 83
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;->getColor()I

    .line 84
    .line 85
    .line 86
    move-result v0

    .line 87
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->strikethroughColor:I

    .line 88
    .line 89
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getLinkStyle()Lcom/swmansion/enriched/markdown/styles/LinkStyle;

    .line 90
    .line 91
    .line 92
    move-result-object v0

    .line 93
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/LinkStyle;->getFontFamily()Ljava/lang/String;

    .line 94
    .line 95
    .line 96
    move-result-object v0

    .line 97
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->linkFontFamily:Ljava/lang/String;

    .line 98
    .line 99
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getLinkStyle()Lcom/swmansion/enriched/markdown/styles/LinkStyle;

    .line 100
    .line 101
    .line 102
    move-result-object v0

    .line 103
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/LinkStyle;->getColor()I

    .line 104
    .line 105
    .line 106
    move-result v0

    .line 107
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->linkColor:I

    .line 108
    .line 109
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getLinkStyle()Lcom/swmansion/enriched/markdown/styles/LinkStyle;

    .line 110
    .line 111
    .line 112
    move-result-object v0

    .line 113
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/LinkStyle;->getUnderline()Z

    .line 114
    .line 115
    .line 116
    move-result v0

    .line 117
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->linkUnderline:Z

    .line 118
    .line 119
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getLinkStyle()Lcom/swmansion/enriched/markdown/styles/LinkStyle;

    .line 120
    .line 121
    .line 122
    move-result-object v0

    .line 123
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/LinkStyle;->getBackgroundColor()I

    .line 124
    .line 125
    .line 126
    move-result v0

    .line 127
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->linkBackgroundColor:I

    .line 128
    .line 129
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getLinkVariants()Ljava/util/List;

    .line 130
    .line 131
    .line 132
    move-result-object v0

    .line 133
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->linkVariants:Ljava/util/List;

    .line 134
    .line 135
    new-instance v1, Ljava/util/ArrayList;

    .line 136
    .line 137
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 138
    .line 139
    .line 140
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 141
    .line 142
    .line 143
    move-result-object v0

    .line 144
    :cond_0
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 145
    .line 146
    .line 147
    move-result v2

    .line 148
    if-eqz v2, :cond_1

    .line 149
    .line 150
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 151
    .line 152
    .line 153
    move-result-object v2

    .line 154
    check-cast v2, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;

    .line 155
    .line 156
    :try_start_0
    new-instance v3, Ltc2;

    .line 157
    .line 158
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->getPattern()Ljava/lang/String;

    .line 159
    .line 160
    .line 161
    move-result-object v4

    .line 162
    invoke-direct {v3, v4}, Ltc2;-><init>(Ljava/lang/String;)V

    .line 163
    .line 164
    .line 165
    new-instance v4, Li12;

    .line 166
    .line 167
    invoke-direct {v4, v3, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 168
    .line 169
    .line 170
    goto :goto_1

    .line 171
    :catch_0
    const/4 v4, 0x0

    .line 172
    :goto_1
    if-eqz v4, :cond_0

    .line 173
    .line 174
    invoke-virtual {v1, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 175
    .line 176
    .line 177
    goto :goto_0

    .line 178
    :cond_1
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->compiledVariantPatterns:Ljava/util/List;

    .line 179
    .line 180
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getCodeStyle()Lcom/swmansion/enriched/markdown/styles/CodeStyle;

    .line 181
    .line 182
    .line 183
    move-result-object v0

    .line 184
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/CodeStyle;->getFontFamily()Ljava/lang/String;

    .line 185
    .line 186
    .line 187
    move-result-object v0

    .line 188
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->codeFontFamily:Ljava/lang/String;

    .line 189
    .line 190
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getCodeStyle()Lcom/swmansion/enriched/markdown/styles/CodeStyle;

    .line 191
    .line 192
    .line 193
    move-result-object v0

    .line 194
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/CodeStyle;->getFontSize()F

    .line 195
    .line 196
    .line 197
    move-result v0

    .line 198
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->codeFontSize:F

    .line 199
    .line 200
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getCodeStyle()Lcom/swmansion/enriched/markdown/styles/CodeStyle;

    .line 201
    .line 202
    .line 203
    move-result-object v0

    .line 204
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/CodeStyle;->getColor()I

    .line 205
    .line 206
    .line 207
    move-result v0

    .line 208
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->codeColor:I

    .line 209
    .line 210
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getSpoilerStyle()Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;

    .line 211
    .line 212
    .line 213
    move-result-object v0

    .line 214
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;->getColor()I

    .line 215
    .line 216
    .line 217
    move-result v0

    .line 218
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->spoilerColor:I

    .line 219
    .line 220
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getSpoilerStyle()Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;

    .line 221
    .line 222
    .line 223
    move-result-object v0

    .line 224
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;->getParticleDensity()F

    .line 225
    .line 226
    .line 227
    move-result v0

    .line 228
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->spoilerParticleDensity:F

    .line 229
    .line 230
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getSpoilerStyle()Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;

    .line 231
    .line 232
    .line 233
    move-result-object v0

    .line 234
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;->getParticleSpeed()F

    .line 235
    .line 236
    .line 237
    move-result v0

    .line 238
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->spoilerParticleSpeed:F

    .line 239
    .line 240
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getSpoilerStyle()Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;

    .line 241
    .line 242
    .line 243
    move-result-object v0

    .line 244
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;->getSolidBorderRadius()F

    .line 245
    .line 246
    .line 247
    move-result v0

    .line 248
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->spoilerSolidBorderRadius:F

    .line 249
    .line 250
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getSuperscriptStyle()Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;

    .line 251
    .line 252
    .line 253
    move-result-object v0

    .line 254
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;->getFontScale()F

    .line 255
    .line 256
    .line 257
    move-result v0

    .line 258
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->superscriptFontScale:F

    .line 259
    .line 260
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getSuperscriptStyle()Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;

    .line 261
    .line 262
    .line 263
    move-result-object v0

    .line 264
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/SuperscriptStyle;->getBaselineOffsetScale()F

    .line 265
    .line 266
    .line 267
    move-result v0

    .line 268
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->superscriptBaselineOffsetScale:F

    .line 269
    .line 270
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getSubscriptStyle()Lcom/swmansion/enriched/markdown/styles/SubscriptStyle;

    .line 271
    .line 272
    .line 273
    move-result-object v0

    .line 274
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/SubscriptStyle;->getFontScale()F

    .line 275
    .line 276
    .line 277
    move-result v0

    .line 278
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->subscriptFontScale:F

    .line 279
    .line 280
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getSubscriptStyle()Lcom/swmansion/enriched/markdown/styles/SubscriptStyle;

    .line 281
    .line 282
    .line 283
    move-result-object v0

    .line 284
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/SubscriptStyle;->getBaselineOffsetScale()F

    .line 285
    .line 286
    .line 287
    move-result v0

    .line 288
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->subscriptBaselineOffsetScale:F

    .line 289
    .line 290
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getHighlightStyle()Lcom/swmansion/enriched/markdown/styles/HighlightStyle;

    .line 291
    .line 292
    .line 293
    move-result-object v0

    .line 294
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;->getColor()I

    .line 295
    .line 296
    .line 297
    move-result v0

    .line 298
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->highlightColor:I

    .line 299
    .line 300
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getHighlightStyle()Lcom/swmansion/enriched/markdown/styles/HighlightStyle;

    .line 301
    .line 302
    .line 303
    move-result-object v0

    .line 304
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;->getBackgroundColor()I

    .line 305
    .line 306
    .line 307
    move-result v0

    .line 308
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->highlightBackgroundColor:I

    .line 309
    .line 310
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getParagraphStyle()Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 311
    .line 312
    .line 313
    move-result-object p1

    .line 314
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->getColor()I

    .line 315
    .line 316
    .line 317
    move-result p1

    .line 318
    iput p1, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->paragraphColor:I

    .line 319
    .line 320
    return-void
.end method

.method public static final synthetic access$getTypefaceCache$cp()Ljava/util/Map;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->typefaceCache:Ljava/util/Map;

    .line 2
    .line 3
    return-object v0
.end method

.method private final buildColorsToPreserve(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)[I
    .locals 5

    .line 1
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getParagraphStyle()Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->getColor()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    invoke-static {}, Lq20;->c()Lxl1;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getStrongStyle()Lcom/swmansion/enriched/markdown/styles/StrongStyle;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/StrongStyle;->getColor()Ljava/lang/Integer;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    const/4 v2, 0x0

    .line 22
    if-eqz v1, :cond_2

    .line 23
    .line 24
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 25
    .line 26
    .line 27
    move-result v3

    .line 28
    if-eqz v3, :cond_0

    .line 29
    .line 30
    if-ne v3, p0, :cond_1

    .line 31
    .line 32
    :cond_0
    move-object v1, v2

    .line 33
    :cond_1
    if-eqz v1, :cond_2

    .line 34
    .line 35
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 36
    .line 37
    .line 38
    move-result v1

    .line 39
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 40
    .line 41
    .line 42
    move-result-object v1

    .line 43
    invoke-virtual {v0, v1}, Lxl1;->add(Ljava/lang/Object;)Z

    .line 44
    .line 45
    .line 46
    :cond_2
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getEmphasisStyle()Lcom/swmansion/enriched/markdown/styles/EmphasisStyle;

    .line 47
    .line 48
    .line 49
    move-result-object v1

    .line 50
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/EmphasisStyle;->getColor()Ljava/lang/Integer;

    .line 51
    .line 52
    .line 53
    move-result-object v1

    .line 54
    if-eqz v1, :cond_5

    .line 55
    .line 56
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 57
    .line 58
    .line 59
    move-result v3

    .line 60
    if-eqz v3, :cond_3

    .line 61
    .line 62
    if-ne v3, p0, :cond_4

    .line 63
    .line 64
    :cond_3
    move-object v1, v2

    .line 65
    :cond_4
    if-eqz v1, :cond_5

    .line 66
    .line 67
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 68
    .line 69
    .line 70
    move-result v1

    .line 71
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 72
    .line 73
    .line 74
    move-result-object v1

    .line 75
    invoke-virtual {v0, v1}, Lxl1;->add(Ljava/lang/Object;)Z

    .line 76
    .line 77
    .line 78
    :cond_5
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getLinkStyle()Lcom/swmansion/enriched/markdown/styles/LinkStyle;

    .line 79
    .line 80
    .line 81
    move-result-object v1

    .line 82
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/LinkStyle;->getColor()I

    .line 83
    .line 84
    .line 85
    move-result v1

    .line 86
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 87
    .line 88
    .line 89
    move-result-object v3

    .line 90
    if-eqz v1, :cond_6

    .line 91
    .line 92
    if-ne v1, p0, :cond_7

    .line 93
    .line 94
    :cond_6
    move-object v3, v2

    .line 95
    :cond_7
    if-eqz v3, :cond_8

    .line 96
    .line 97
    invoke-virtual {v3}, Ljava/lang/Number;->intValue()I

    .line 98
    .line 99
    .line 100
    move-result v1

    .line 101
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 102
    .line 103
    .line 104
    move-result-object v1

    .line 105
    invoke-virtual {v0, v1}, Lxl1;->add(Ljava/lang/Object;)Z

    .line 106
    .line 107
    .line 108
    :cond_8
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getLinkVariants()Ljava/util/List;

    .line 109
    .line 110
    .line 111
    move-result-object v1

    .line 112
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 113
    .line 114
    .line 115
    move-result-object v1

    .line 116
    :cond_9
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 117
    .line 118
    .line 119
    move-result v3

    .line 120
    if-eqz v3, :cond_c

    .line 121
    .line 122
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 123
    .line 124
    .line 125
    move-result-object v3

    .line 126
    check-cast v3, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;

    .line 127
    .line 128
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->getColor()I

    .line 129
    .line 130
    .line 131
    move-result v3

    .line 132
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 133
    .line 134
    .line 135
    move-result-object v4

    .line 136
    if-eqz v3, :cond_a

    .line 137
    .line 138
    if-ne v3, p0, :cond_b

    .line 139
    .line 140
    :cond_a
    move-object v4, v2

    .line 141
    :cond_b
    if-eqz v4, :cond_9

    .line 142
    .line 143
    invoke-virtual {v4}, Ljava/lang/Number;->intValue()I

    .line 144
    .line 145
    .line 146
    move-result v3

    .line 147
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 148
    .line 149
    .line 150
    move-result-object v3

    .line 151
    invoke-virtual {v0, v3}, Lxl1;->add(Ljava/lang/Object;)Z

    .line 152
    .line 153
    .line 154
    goto :goto_0

    .line 155
    :cond_c
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getCodeStyle()Lcom/swmansion/enriched/markdown/styles/CodeStyle;

    .line 156
    .line 157
    .line 158
    move-result-object v1

    .line 159
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/CodeStyle;->getColor()I

    .line 160
    .line 161
    .line 162
    move-result v1

    .line 163
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 164
    .line 165
    .line 166
    move-result-object v3

    .line 167
    if-eqz v1, :cond_d

    .line 168
    .line 169
    if-ne v1, p0, :cond_e

    .line 170
    .line 171
    :cond_d
    move-object v3, v2

    .line 172
    :cond_e
    if-eqz v3, :cond_f

    .line 173
    .line 174
    invoke-virtual {v3}, Ljava/lang/Number;->intValue()I

    .line 175
    .line 176
    .line 177
    move-result v1

    .line 178
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 179
    .line 180
    .line 181
    move-result-object v1

    .line 182
    invoke-virtual {v0, v1}, Lxl1;->add(Ljava/lang/Object;)Z

    .line 183
    .line 184
    .line 185
    :cond_f
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTaskListStyle()Lcom/swmansion/enriched/markdown/styles/TaskListStyle;

    .line 186
    .line 187
    .line 188
    move-result-object p1

    .line 189
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->getCheckedTextColor()I

    .line 190
    .line 191
    .line 192
    move-result p1

    .line 193
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 194
    .line 195
    .line 196
    move-result-object v1

    .line 197
    if-eqz p1, :cond_10

    .line 198
    .line 199
    if-eq p1, p0, :cond_10

    .line 200
    .line 201
    move-object v2, v1

    .line 202
    :cond_10
    if-eqz v2, :cond_11

    .line 203
    .line 204
    invoke-virtual {v2}, Ljava/lang/Number;->intValue()I

    .line 205
    .line 206
    .line 207
    move-result p0

    .line 208
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 209
    .line 210
    .line 211
    move-result-object p0

    .line 212
    invoke-virtual {v0, p0}, Lxl1;->add(Ljava/lang/Object;)Z

    .line 213
    .line 214
    .line 215
    :cond_11
    invoke-static {v0}, Lq20;->b(Lxl1;)Lxl1;

    .line 216
    .line 217
    .line 218
    move-result-object p0

    .line 219
    invoke-static {p0}, Lp20;->V(Ljava/util/AbstractList;)[I

    .line 220
    .line 221
    .line 222
    move-result-object p0

    .line 223
    return-object p0
.end method


# virtual methods
.method public final getCodeColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->codeColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getCodeFontFamily()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->codeFontFamily:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCodeFontSize()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->codeFontSize:F

    .line 2
    .line 3
    return p0
.end method

.method public final getColorsToPreserve()[I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->colorsToPreserve:[I

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEmphasisColor()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->emphasisColor:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEmphasisColorFor(II)I
    .locals 0

    .line 1
    if-ne p2, p1, :cond_1

    .line 2
    .line 3
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->emphasisColor:Ljava/lang/Integer;

    .line 4
    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    return p0

    .line 12
    :cond_0
    return p1

    .line 13
    :cond_1
    return p2
.end method

.method public final getEmphasisFontFamily()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->emphasisFontFamily:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEmphasisFontStyle()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->emphasisFontStyle:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getHighlightBackgroundColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->highlightBackgroundColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getHighlightColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->highlightColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getHighlightColorFor(I)I
    .locals 1

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->highlightColor:I

    .line 2
    .line 3
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->paragraphColor:I

    .line 4
    .line 5
    if-ne v0, p0, :cond_0

    .line 6
    .line 7
    return p1

    .line 8
    :cond_0
    return v0
.end method

.method public final getLinkBackgroundColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->linkBackgroundColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getLinkColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->linkColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getLinkFontFamily()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->linkFontFamily:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLinkUnderline()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->linkUnderline:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getLinkVariants()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->linkVariants:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSpoilerColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->spoilerColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getSpoilerParticleDensity()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->spoilerParticleDensity:F

    .line 2
    .line 3
    return p0
.end method

.method public final getSpoilerParticleSpeed()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->spoilerParticleSpeed:F

    .line 2
    .line 3
    return p0
.end method

.method public final getSpoilerSolidBorderRadius()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->spoilerSolidBorderRadius:F

    .line 2
    .line 3
    return p0
.end method

.method public final getStrikethroughColor()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->strikethroughColor:I

    .line 2
    .line 3
    return p0
.end method

.method public final getStrongColor()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->strongColor:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getStrongColorFor(I)I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->strongColor:Ljava/lang/Integer;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0

    .line 10
    :cond_0
    return p1
.end method

.method public final getStrongFontFamily()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->strongFontFamily:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getStrongFontWeight()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->strongFontWeight:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSubscriptBaselineOffsetScale()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->subscriptBaselineOffsetScale:F

    .line 2
    .line 3
    return p0
.end method

.method public final getSubscriptFontScale()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->subscriptFontScale:F

    .line 2
    .line 3
    return p0
.end method

.method public final getSuperscriptBaselineOffsetScale()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->superscriptBaselineOffsetScale:F

    .line 2
    .line 3
    return p0
.end method

.method public final getSuperscriptFontScale()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->superscriptFontScale:F

    .line 2
    .line 3
    return p0
.end method

.method public final getTypeface(Ljava/lang/String;I)Landroid/graphics/Typeface;
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->typefaceCache:Ljava/util/Map;

    .line 5
    .line 6
    new-instance v1, Ljava/lang/StringBuilder;

    .line 7
    .line 8
    const-string v2, "family|"

    .line 9
    .line 10
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 14
    .line 15
    .line 16
    const-string v2, "|"

    .line 17
    .line 18
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    invoke-virtual {v1, p2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    invoke-interface {v0, v1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object v2

    .line 32
    if-nez v2, :cond_2

    .line 33
    .line 34
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 35
    .line 36
    .line 37
    move-result v2

    .line 38
    const/4 v3, 0x0

    .line 39
    if-gtz v2, :cond_0

    .line 40
    .line 41
    move-object p1, v3

    .line 42
    :cond_0
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->assetManager:Landroid/content/res/AssetManager;

    .line 43
    .line 44
    const/4 v2, -0x1

    .line 45
    invoke-static {v3, v2, v2, p1, p0}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->applyStyles(Landroid/graphics/Typeface;IILjava/lang/String;Landroid/content/res/AssetManager;)Landroid/graphics/Typeface;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    if-nez p2, :cond_1

    .line 50
    .line 51
    :goto_0
    move-object v2, p0

    .line 52
    goto :goto_1

    .line 53
    :cond_1
    invoke-static {p0, p2}, Landroid/graphics/Typeface;->create(Landroid/graphics/Typeface;I)Landroid/graphics/Typeface;

    .line 54
    .line 55
    .line 56
    move-result-object p0

    .line 57
    goto :goto_0

    .line 58
    :goto_1
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 59
    .line 60
    .line 61
    invoke-interface {v0, v1, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    :cond_2
    check-cast v2, Landroid/graphics/Typeface;

    .line 65
    .line 66
    return-object v2
.end method

.method public final resolvedVariantForUrl(Ljava/lang/String;)Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->compiledVariantPatterns:Ljava/util/List;

    .line 5
    .line 6
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    const/4 v1, 0x0

    .line 11
    if-nez v0, :cond_2

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->compiledVariantPatterns:Ljava/util/List;

    .line 14
    .line 15
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    :cond_0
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
    move-object v2, v0

    .line 30
    check-cast v2, Li12;

    .line 31
    .line 32
    iget-object v2, v2, Li12;->W:Ljava/lang/Object;

    .line 33
    .line 34
    check-cast v2, Ltc2;

    .line 35
    .line 36
    iget-object v2, v2, Ltc2;->W:Ljava/util/regex/Pattern;

    .line 37
    .line 38
    invoke-virtual {v2, p1}, Ljava/util/regex/Pattern;->matcher(Ljava/lang/CharSequence;)Ljava/util/regex/Matcher;

    .line 39
    .line 40
    .line 41
    move-result-object v2

    .line 42
    invoke-virtual {v2}, Ljava/util/regex/Matcher;->find()Z

    .line 43
    .line 44
    .line 45
    move-result v2

    .line 46
    if-eqz v2, :cond_0

    .line 47
    .line 48
    goto :goto_0

    .line 49
    :cond_1
    move-object v0, v1

    .line 50
    :goto_0
    check-cast v0, Li12;

    .line 51
    .line 52
    if-eqz v0, :cond_2

    .line 53
    .line 54
    iget-object p0, v0, Li12;->X:Ljava/lang/Object;

    .line 55
    .line 56
    check-cast p0, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;

    .line 57
    .line 58
    return-object p0

    .line 59
    :cond_2
    return-object v1
.end method
