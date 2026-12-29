.class public final Lcom/swmansion/enriched/markdown/spans/ImageSpan;
.super Landroid/text/style/ImageSpan;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/text/style/LineHeightSpan;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;,
        Lcom/swmansion/enriched/markdown/spans/ImageSpan$Companion;,
        Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/spans/ImageSpan$Companion;

.field private static final cacheExecutor:Ljava/util/concurrent/ExecutorService;

.field private static final transparentDrawable$delegate:Lkotlin/Lazy;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/Lazy;"
        }
    .end annotation
.end field


# instance fields
.field private addedLineHeight:I

.field private final altText:Ljava/lang/String;

.field private final aspectRatio:F

.field private final borderRadiusPx:I

.field private boxHeight:I

.field private boxHeightReported:Z

.field private cachedWidth:I

.field private final capBounds:Landroid/graphics/Rect;

.field private final context:Landroid/content/Context;

.field private final dynamicBoxHeight:Z

.field private final failureColor:I

.field private final failureDrawable$delegate:Lkotlin/Lazy;

.field private final failureFontSize:F

.field private final height:I

.field private final imageUrl:Ljava/lang/String;

.field private final isInline:Z

.field private final legacySizing:Z

.field private lineAfterImage:I

.field private loadFailed:Z

.field private loadedDrawable:Landroid/graphics/drawable/Drawable;

.field private final maxHeightPx:I

.field private onBoxHeightChanged:Lsy0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lsy0;"
        }
    .end annotation
.end field

.field private final placeholderBoxHeight:I

.field private final requestHeaders:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private final requestKey:Ljava/lang/String;

.field private final requestUrl:Ljava/lang/String;

.field private final resizeMode:Ljava/lang/String;

.field private sourceDrawable:Landroid/graphics/drawable/Drawable;

.field private final sourceOverride:Lcom/swmansion/enriched/markdown/styles/ImageSourceOverride;

.field private viewRef:Ljava/lang/ref/WeakReference;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/ref/WeakReference<",
            "Landroid/widget/TextView;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/spans/ImageSpan$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->Companion:Lcom/swmansion/enriched/markdown/spans/ImageSpan$Companion;

    .line 8
    .line 9
    new-instance v0, Lz3;

    .line 10
    .line 11
    const/16 v1, 0x17

    .line 12
    .line 13
    invoke-direct {v0, v1}, Lz3;-><init>(B)V

    .line 14
    .line 15
    .line 16
    new-instance v1, Lxt2;

    .line 17
    .line 18
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 19
    .line 20
    .line 21
    sput-object v1, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->transparentDrawable$delegate:Lkotlin/Lazy;

    .line 22
    .line 23
    invoke-static {}, Ljava/util/concurrent/Executors;->newSingleThreadExecutor()Ljava/util/concurrent/ExecutorService;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->cacheExecutor:Ljava/util/concurrent/ExecutorService;

    .line 28
    .line 29
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Ljava/lang/String;Lcom/swmansion/enriched/markdown/styles/StyleConfig;ZLjava/lang/String;Lcom/swmansion/enriched/markdown/styles/ImageSourceOverride;)V
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    new-instance v0, Landroid/graphics/drawable/ColorDrawable;

    .line 14
    .line 15
    const/4 v1, 0x0

    .line 16
    invoke-direct {v0, v1}, Landroid/graphics/drawable/ColorDrawable;-><init>(I)V

    .line 17
    .line 18
    .line 19
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 20
    .line 21
    const/16 v3, 0x1d

    .line 22
    .line 23
    const/4 v4, 0x1

    .line 24
    if-lt v2, v3, :cond_0

    .line 25
    .line 26
    const/4 v2, 0x2

    .line 27
    goto :goto_0

    .line 28
    :cond_0
    move v2, v4

    .line 29
    :goto_0
    invoke-direct {p0, v0, p2, v2}, Landroid/text/style/ImageSpan;-><init>(Landroid/graphics/drawable/Drawable;Ljava/lang/String;I)V

    .line 30
    .line 31
    .line 32
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->context:Landroid/content/Context;

    .line 33
    .line 34
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->imageUrl:Ljava/lang/String;

    .line 35
    .line 36
    iput-boolean p4, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->isInline:Z

    .line 37
    .line 38
    iput-object p5, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->altText:Ljava/lang/String;

    .line 39
    .line 40
    iput-object p6, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->sourceOverride:Lcom/swmansion/enriched/markdown/styles/ImageSourceOverride;

    .line 41
    .line 42
    if-eqz p4, :cond_1

    .line 43
    .line 44
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getInlineImageStyle()Lcom/swmansion/enriched/markdown/styles/InlineImageStyle;

    .line 45
    .line 46
    .line 47
    move-result-object p1

    .line 48
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/InlineImageStyle;->getSize()F

    .line 49
    .line 50
    .line 51
    move-result p1

    .line 52
    :goto_1
    float-to-int p1, p1

    .line 53
    goto :goto_2

    .line 54
    :cond_1
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getImageStyle()Lcom/swmansion/enriched/markdown/styles/ImageStyle;

    .line 55
    .line 56
    .line 57
    move-result-object p1

    .line 58
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->getHeight()F

    .line 59
    .line 60
    .line 61
    move-result p1

    .line 62
    goto :goto_1

    .line 63
    :goto_2
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->height:I

    .line 64
    .line 65
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getImageStyle()Lcom/swmansion/enriched/markdown/styles/ImageStyle;

    .line 66
    .line 67
    .line 68
    move-result-object p5

    .line 69
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->getBorderRadius()F

    .line 70
    .line 71
    .line 72
    move-result p5

    .line 73
    float-to-int p5, p5

    .line 74
    iput p5, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->borderRadiusPx:I

    .line 75
    .line 76
    if-eqz p4, :cond_2

    .line 77
    .line 78
    move p5, v1

    .line 79
    goto :goto_3

    .line 80
    :cond_2
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getImageStyle()Lcom/swmansion/enriched/markdown/styles/ImageStyle;

    .line 81
    .line 82
    .line 83
    move-result-object p5

    .line 84
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->getMaxHeight()F

    .line 85
    .line 86
    .line 87
    move-result p5

    .line 88
    float-to-int p5, p5

    .line 89
    :goto_3
    iput p5, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->maxHeightPx:I

    .line 90
    .line 91
    const/4 v0, 0x0

    .line 92
    if-eqz p4, :cond_3

    .line 93
    .line 94
    move v2, v0

    .line 95
    goto :goto_4

    .line 96
    :cond_3
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getImageStyle()Lcom/swmansion/enriched/markdown/styles/ImageStyle;

    .line 97
    .line 98
    .line 99
    move-result-object v2

    .line 100
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->getAspectRatio()F

    .line 101
    .line 102
    .line 103
    move-result v2

    .line 104
    :goto_4
    iput v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->aspectRatio:F

    .line 105
    .line 106
    if-eqz p4, :cond_4

    .line 107
    .line 108
    const-string v3, ""

    .line 109
    .line 110
    goto :goto_5

    .line 111
    :cond_4
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getImageStyle()Lcom/swmansion/enriched/markdown/styles/ImageStyle;

    .line 112
    .line 113
    .line 114
    move-result-object v3

    .line 115
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->getResizeMode()Ljava/lang/String;

    .line 116
    .line 117
    .line 118
    move-result-object v3

    .line 119
    :goto_5
    iput-object v3, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->resizeMode:Ljava/lang/String;

    .line 120
    .line 121
    invoke-virtual {v3}, Ljava/lang/String;->length()I

    .line 122
    .line 123
    .line 124
    move-result v3

    .line 125
    if-nez v3, :cond_5

    .line 126
    .line 127
    move v3, v4

    .line 128
    goto :goto_6

    .line 129
    :cond_5
    move v3, v1

    .line 130
    :goto_6
    iput-boolean v3, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->legacySizing:Z

    .line 131
    .line 132
    if-nez p4, :cond_7

    .line 133
    .line 134
    if-gtz p5, :cond_6

    .line 135
    .line 136
    cmpl-float v0, v2, v0

    .line 137
    .line 138
    if-lez v0, :cond_7

    .line 139
    .line 140
    :cond_6
    move v1, v4

    .line 141
    :cond_7
    iput-boolean v1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->dynamicBoxHeight:Z

    .line 142
    .line 143
    if-nez p4, :cond_8

    .line 144
    .line 145
    if-lez p5, :cond_8

    .line 146
    .line 147
    move p1, p5

    .line 148
    :cond_8
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->boxHeight:I

    .line 149
    .line 150
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->placeholderBoxHeight:I

    .line 151
    .line 152
    if-eqz p6, :cond_9

    .line 153
    .line 154
    invoke-virtual {p6}, Lcom/swmansion/enriched/markdown/styles/ImageSourceOverride;->getUri()Ljava/lang/String;

    .line 155
    .line 156
    .line 157
    move-result-object p1

    .line 158
    if-eqz p1, :cond_9

    .line 159
    .line 160
    move-object p2, p1

    .line 161
    :cond_9
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->requestUrl:Ljava/lang/String;

    .line 162
    .line 163
    if-nez p6, :cond_a

    .line 164
    .line 165
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getImageRequestHeaders()Ljava/util/Map;

    .line 166
    .line 167
    .line 168
    move-result-object p1

    .line 169
    goto :goto_7

    .line 170
    :cond_a
    sget-object p1, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/ImageCache;

    .line 171
    .line 172
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getImageRequestHeaders()Ljava/util/Map;

    .line 173
    .line 174
    .line 175
    move-result-object p4

    .line 176
    invoke-virtual {p1, p4}, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->normalizedHeaders(Ljava/util/Map;)Ljava/util/Map;

    .line 177
    .line 178
    .line 179
    move-result-object p1

    .line 180
    invoke-virtual {p6}, Lcom/swmansion/enriched/markdown/styles/ImageSourceOverride;->getHeaders()Ljava/util/Map;

    .line 181
    .line 182
    .line 183
    move-result-object p4

    .line 184
    invoke-static {p1, p4}, Lfp1;->g(Ljava/util/Map;Ljava/util/Map;)Ljava/util/LinkedHashMap;

    .line 185
    .line 186
    .line 187
    move-result-object p1

    .line 188
    :goto_7
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->requestHeaders:Ljava/util/Map;

    .line 189
    .line 190
    sget-object p4, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/ImageCache;

    .line 191
    .line 192
    invoke-virtual {p4, p2, p1}, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->requestKey(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/String;

    .line 193
    .line 194
    .line 195
    move-result-object p1

    .line 196
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->requestKey:Ljava/lang/String;

    .line 197
    .line 198
    invoke-virtual {p4, p1}, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->hasFailed(Ljava/lang/String;)Z

    .line 199
    .line 200
    .line 201
    move-result p1

    .line 202
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->loadFailed:Z

    .line 203
    .line 204
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getParagraphStyle()Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 205
    .line 206
    .line 207
    move-result-object p1

    .line 208
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->getColor()I

    .line 209
    .line 210
    .line 211
    move-result p1

    .line 212
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->failureColor:I

    .line 213
    .line 214
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getParagraphStyle()Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 215
    .line 216
    .line 217
    move-result-object p1

    .line 218
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->getFontSize()F

    .line 219
    .line 220
    .line 221
    move-result p1

    .line 222
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->failureFontSize:F

    .line 223
    .line 224
    new-instance p1, Lia;

    .line 225
    .line 226
    const/16 p2, 0x16

    .line 227
    .line 228
    invoke-direct {p1, p0, p2}, Lia;-><init>(Ljava/lang/Object;B)V

    .line 229
    .line 230
    .line 231
    new-instance p2, Lxt2;

    .line 232
    .line 233
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 234
    .line 235
    .line 236
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->failureDrawable$delegate:Lkotlin/Lazy;

    .line 237
    .line 238
    const/4 p1, -0x1

    .line 239
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->lineAfterImage:I

    .line 240
    .line 241
    new-instance p1, Landroid/graphics/Rect;

    .line 242
    .line 243
    invoke-direct {p1}, Landroid/graphics/Rect;-><init>()V

    .line 244
    .line 245
    .line 246
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->capBounds:Landroid/graphics/Rect;

    .line 247
    .line 248
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->loadImage()V

    .line 249
    .line 250
    .line 251
    return-void
.end method

.method public synthetic constructor <init>(Landroid/content/Context;Ljava/lang/String;Lcom/swmansion/enriched/markdown/styles/StyleConfig;ZLjava/lang/String;Lcom/swmansion/enriched/markdown/styles/ImageSourceOverride;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 7

    and-int/lit8 p8, p7, 0x8

    if-eqz p8, :cond_0

    const/4 p4, 0x0

    :cond_0
    move v4, p4

    and-int/lit8 p4, p7, 0x10

    if-eqz p4, :cond_1

    .line 252
    const-string p5, ""

    :cond_1
    move-object v5, p5

    and-int/lit8 p7, p7, 0x20

    if-eqz p7, :cond_2

    const/4 p6, 0x0

    :cond_2
    move-object v0, p0

    move-object v1, p1

    move-object v2, p2

    move-object v3, p3

    move-object v6, p6

    .line 253
    invoke-direct/range {v0 .. v6}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;-><init>(Landroid/content/Context;Ljava/lang/String;Lcom/swmansion/enriched/markdown/styles/StyleConfig;ZLjava/lang/String;Lcom/swmansion/enriched/markdown/styles/ImageSourceOverride;)V

    return-void
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/spans/ImageSpan;)Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->failureDrawable_delegate$lambda$0(Lcom/swmansion/enriched/markdown/spans/ImageSpan;)Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$getCacheExecutor$cp()Ljava/util/concurrent/ExecutorService;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->cacheExecutor:Ljava/util/concurrent/ExecutorService;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getTransparentDrawable$delegate$cp()Lkotlin/Lazy;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->transparentDrawable$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$handleLoadResult(Lcom/swmansion/enriched/markdown/spans/ImageSpan;Landroid/graphics/Bitmap;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->handleLoadResult(Landroid/graphics/Bitmap;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final assignLoadedDrawable(I)V
    .locals 9

    .line 1
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->sourceDrawable:Landroid/graphics/drawable/Drawable;

    .line 2
    .line 3
    if-nez v1, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->resolveBoxHeight(I)I

    .line 7
    .line 8
    .line 9
    move-result v5

    .line 10
    iput v5, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->boxHeight:I

    .line 11
    .line 12
    sget-object v2, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/ImageCache;

    .line 13
    .line 14
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->requestKey:Ljava/lang/String;

    .line 15
    .line 16
    iget v6, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->borderRadiusPx:I

    .line 17
    .line 18
    iget-object v7, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->resizeMode:Ljava/lang/String;

    .line 19
    .line 20
    move v4, p1

    .line 21
    invoke-virtual/range {v2 .. v7}, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->getProcessed(Ljava/lang/String;IIILjava/lang/String;)Landroid/graphics/Bitmap;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    if-eqz p1, :cond_1

    .line 26
    .line 27
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->context:Landroid/content/Context;

    .line 28
    .line 29
    invoke-virtual {v0}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 34
    .line 35
    .line 36
    new-instance v1, Landroid/graphics/drawable/BitmapDrawable;

    .line 37
    .line 38
    invoke-direct {v1, v0, p1}, Landroid/graphics/drawable/BitmapDrawable;-><init>(Landroid/content/res/Resources;Landroid/graphics/Bitmap;)V

    .line 39
    .line 40
    .line 41
    iget p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->boxHeight:I

    .line 42
    .line 43
    const/4 v0, 0x0

    .line 44
    invoke-virtual {v1, v0, v0, v4, p1}, Landroid/graphics/drawable/Drawable;->setBounds(IIII)V

    .line 45
    .line 46
    .line 47
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->loadedDrawable:Landroid/graphics/drawable/Drawable;

    .line 48
    .line 49
    return-void

    .line 50
    :cond_1
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;

    .line 51
    .line 52
    iget v3, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->boxHeight:I

    .line 53
    .line 54
    iget v6, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->borderRadiusPx:I

    .line 55
    .line 56
    iget-boolean p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->isInline:Z

    .line 57
    .line 58
    xor-int/lit8 p1, p1, 0x1

    .line 59
    .line 60
    iget-object v7, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->resizeMode:Ljava/lang/String;

    .line 61
    .line 62
    iget-boolean v8, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->legacySizing:Z

    .line 63
    .line 64
    new-instance v2, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;

    .line 65
    .line 66
    move v5, v3

    .line 67
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->requestKey:Ljava/lang/String;

    .line 68
    .line 69
    invoke-direct/range {v2 .. v7}, Lcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;-><init>(Ljava/lang/String;IIILjava/lang/String;)V

    .line 70
    .line 71
    .line 72
    move v3, v8

    .line 73
    move-object v8, v2

    .line 74
    move v2, v4

    .line 75
    move v4, v6

    .line 76
    move-object v6, v7

    .line 77
    move v7, v3

    .line 78
    move v3, v5

    .line 79
    move v5, p1

    .line 80
    invoke-direct/range {v0 .. v8}, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;-><init>(Landroid/graphics/drawable/Drawable;IIIZLjava/lang/String;ZLcom/swmansion/enriched/markdown/spans/ImageSpan$CacheKey;)V

    .line 81
    .line 82
    .line 83
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->loadedDrawable:Landroid/graphics/drawable/Drawable;

    .line 84
    .line 85
    return-void
.end method

.method private final availableWidthIn(Landroid/text/Spanned;I)I
    .locals 5

    .line 1
    invoke-interface {p1, p0}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-gez v1, :cond_0

    .line 14
    .line 15
    const/4 v0, 0x0

    .line 16
    :cond_0
    if-eqz v0, :cond_3

    .line 17
    .line 18
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    invoke-interface {p1, p0}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 23
    .line 24
    .line 25
    move-result p0

    .line 26
    if-ge p0, v0, :cond_1

    .line 27
    .line 28
    move p0, v0

    .line 29
    :cond_1
    const-class v1, Landroid/text/style/LeadingMarginSpan;

    .line 30
    .line 31
    invoke-interface {p1, v0, p0, v1}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    array-length p1, p0

    .line 39
    const/4 v0, 0x0

    .line 40
    move v1, v0

    .line 41
    move v2, v1

    .line 42
    :goto_0
    if-ge v1, p1, :cond_2

    .line 43
    .line 44
    aget-object v3, p0, v1

    .line 45
    .line 46
    check-cast v3, Landroid/text/style/LeadingMarginSpan;

    .line 47
    .line 48
    const/4 v4, 0x1

    .line 49
    invoke-interface {v3, v4}, Landroid/text/style/LeadingMarginSpan;->getLeadingMargin(Z)I

    .line 50
    .line 51
    .line 52
    move-result v3

    .line 53
    add-int/2addr v2, v3

    .line 54
    add-int/lit8 v1, v1, 0x1

    .line 55
    .line 56
    goto :goto_0

    .line 57
    :cond_2
    sub-int/2addr p2, v2

    .line 58
    if-gez p2, :cond_3

    .line 59
    .line 60
    return v0

    .line 61
    :cond_3
    return p2
.end method

.method public static synthetic b()Landroid/graphics/drawable/ColorDrawable;
    .locals 1

    .line 1
    invoke-static {}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->transparentDrawable_delegate$lambda$0()Landroid/graphics/drawable/ColorDrawable;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method public static synthetic c(Lcom/swmansion/enriched/markdown/spans/ImageSpan;Landroid/widget/TextView;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->registerTextView$lambda$0(Lcom/swmansion/enriched/markdown/spans/ImageSpan;Landroid/widget/TextView;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final currentSize()Li12;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Li12;"
        }
    .end annotation

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->getDrawable()Landroid/graphics/drawable/Drawable;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    iget v0, v0, Landroid/graphics/Rect;->right:I

    .line 10
    .line 11
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->boxHeight:I

    .line 16
    .line 17
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    new-instance v1, Li12;

    .line 22
    .line 23
    invoke-direct {v1, v0, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 24
    .line 25
    .line 26
    return-object v1
.end method

.method private static final failureDrawable_delegate$lambda$0(Lcom/swmansion/enriched/markdown/spans/ImageSpan;)Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;
    .locals 7

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->altText:Ljava/lang/String;

    .line 4
    .line 5
    iget v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->failureColor:I

    .line 6
    .line 7
    iget v3, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->failureFontSize:F

    .line 8
    .line 9
    iget v4, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->borderRadiusPx:I

    .line 10
    .line 11
    int-to-float v4, v4

    .line 12
    iget-boolean v5, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->isInline:Z

    .line 13
    .line 14
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->context:Landroid/content/Context;

    .line 15
    .line 16
    invoke-virtual {p0}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-virtual {p0}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    iget v6, p0, Landroid/util/DisplayMetrics;->density:F

    .line 25
    .line 26
    invoke-direct/range {v0 .. v6}, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;-><init>(Ljava/lang/String;IFFZF)V

    .line 27
    .line 28
    .line 29
    return-object v0
.end method

.method private final getAvailableWidth(Landroid/widget/TextView;)I
    .locals 2

    .line 1
    invoke-virtual {p1}, Landroid/widget/TextView;->getLayout()Landroid/text/Layout;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    invoke-virtual {v0}, Landroid/text/Layout;->getWidth()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    goto :goto_0

    .line 12
    :cond_0
    invoke-virtual {p1}, Landroid/view/View;->getWidth()I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    invoke-virtual {p1}, Landroid/widget/TextView;->getCompoundPaddingLeft()I

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    sub-int/2addr v0, v1

    .line 21
    invoke-virtual {p1}, Landroid/widget/TextView;->getCompoundPaddingRight()I

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    sub-int/2addr v0, v1

    .line 26
    :goto_0
    if-gez v0, :cond_1

    .line 27
    .line 28
    const/4 v0, 0x0

    .line 29
    :cond_1
    invoke-virtual {p1}, Landroid/widget/TextView;->getText()Ljava/lang/CharSequence;

    .line 30
    .line 31
    .line 32
    move-result-object p1

    .line 33
    instance-of v1, p1, Landroid/text/Spanned;

    .line 34
    .line 35
    if-eqz v1, :cond_2

    .line 36
    .line 37
    check-cast p1, Landroid/text/Spanned;

    .line 38
    .line 39
    goto :goto_1

    .line 40
    :cond_2
    const/4 p1, 0x0

    .line 41
    :goto_1
    if-nez p1, :cond_3

    .line 42
    .line 43
    return v0

    .line 44
    :cond_3
    invoke-direct {p0, p1, v0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->availableWidthIn(Landroid/text/Spanned;I)I

    .line 45
    .line 46
    .line 47
    move-result p0

    .line 48
    return p0
.end method

.method private final getFailureDrawable()Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->failureDrawable$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;

    .line 8
    .line 9
    return-object p0
.end method

.method private final handleLoadResult(Landroid/graphics/Bitmap;)V
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->loadFailed:Z

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->currentSize()Li12;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    if-nez p1, :cond_1

    .line 8
    .line 9
    sget-object p1, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/ImageCache;

    .line 10
    .line 11
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->requestKey:Ljava/lang/String;

    .line 12
    .line 13
    invoke-virtual {p1, v2}, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->markFailed(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    const/4 p1, 0x1

    .line 17
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->loadFailed:Z

    .line 18
    .line 19
    if-nez v0, :cond_0

    .line 20
    .line 21
    invoke-direct {p0, v1}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->refreshForSize(Li12;)V

    .line 22
    .line 23
    .line 24
    :cond_0
    return-void

    .line 25
    :cond_1
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/ImageCache;

    .line 26
    .line 27
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->requestKey:Ljava/lang/String;

    .line 28
    .line 29
    invoke-virtual {v0, v2}, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->clearFailed(Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    const/4 v0, 0x0

    .line 33
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->loadFailed:Z

    .line 34
    .line 35
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->context:Landroid/content/Context;

    .line 36
    .line 37
    invoke-virtual {v0}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 38
    .line 39
    .line 40
    move-result-object v0

    .line 41
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 42
    .line 43
    .line 44
    new-instance v2, Landroid/graphics/drawable/BitmapDrawable;

    .line 45
    .line 46
    invoke-direct {v2, v0, p1}, Landroid/graphics/drawable/BitmapDrawable;-><init>(Landroid/content/res/Resources;Landroid/graphics/Bitmap;)V

    .line 47
    .line 48
    .line 49
    iput-object v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->sourceDrawable:Landroid/graphics/drawable/Drawable;

    .line 50
    .line 51
    invoke-direct {p0, v1}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->wrapAndAssignDrawable(Li12;)V

    .line 52
    .line 53
    .line 54
    return-void
.end method

.method private final inlineImageTop(Landroid/graphics/Paint;)F
    .locals 4

    .line 1
    const/4 v0, 0x1

    .line 2
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->capBounds:Landroid/graphics/Rect;

    .line 3
    .line 4
    const-string v2, "H"

    .line 5
    .line 6
    const/4 v3, 0x0

    .line 7
    invoke-virtual {p1, v2, v3, v0, v1}, Landroid/graphics/Paint;->getTextBounds(Ljava/lang/String;IILandroid/graphics/Rect;)V

    .line 8
    .line 9
    .line 10
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->capBounds:Landroid/graphics/Rect;

    .line 11
    .line 12
    invoke-virtual {p1}, Landroid/graphics/Rect;->height()I

    .line 13
    .line 14
    .line 15
    move-result p1

    .line 16
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->height:I

    .line 17
    .line 18
    add-int/2addr p1, p0

    .line 19
    neg-int p0, p1

    .line 20
    int-to-float p0, p0

    .line 21
    const/high16 p1, 0x40000000    # 2.0f

    .line 22
    .line 23
    div-float/2addr p0, p1

    .line 24
    return p0
.end method

.method private final intrinsicImageSize()Li12;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Li12;"
        }
    .end annotation

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 3
    .line 4
    .line 5
    move-result-object v0

    .line 6
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->sourceDrawable:Landroid/graphics/drawable/Drawable;

    .line 7
    .line 8
    if-eqz v1, :cond_0

    .line 9
    .line 10
    invoke-virtual {v1}, Landroid/graphics/drawable/Drawable;->getIntrinsicWidth()I

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    invoke-virtual {v1}, Landroid/graphics/drawable/Drawable;->getIntrinsicHeight()I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    new-instance v1, Li12;

    .line 27
    .line 28
    invoke-direct {v1, p0, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 29
    .line 30
    .line 31
    return-object v1

    .line 32
    :cond_0
    sget-object v1, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/ImageCache;

    .line 33
    .line 34
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->requestKey:Ljava/lang/String;

    .line 35
    .line 36
    invoke-virtual {v1, p0}, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->getOriginal(Ljava/lang/String;)Landroid/graphics/Bitmap;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    if-nez p0, :cond_1

    .line 41
    .line 42
    new-instance p0, Li12;

    .line 43
    .line 44
    invoke-direct {p0, v0, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    return-object p0

    .line 48
    :cond_1
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->getWidth()I

    .line 49
    .line 50
    .line 51
    move-result v0

    .line 52
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 53
    .line 54
    .line 55
    move-result-object v0

    .line 56
    invoke-virtual {p0}, Landroid/graphics/Bitmap;->getHeight()I

    .line 57
    .line 58
    .line 59
    move-result p0

    .line 60
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 61
    .line 62
    .line 63
    move-result-object p0

    .line 64
    new-instance v1, Li12;

    .line 65
    .line 66
    invoke-direct {v1, v0, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 67
    .line 68
    .line 69
    return-object v1
.end method

.method private final loadImage()V
    .locals 8

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->requestUrl:Ljava/lang/String;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->requestUrl:Ljava/lang/String;

    .line 11
    .line 12
    invoke-static {v0}, Landroid/net/Uri;->parse(Ljava/lang/String;)Landroid/net/Uri;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    invoke-virtual {v0}, Landroid/net/Uri;->getScheme()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    if-eqz v0, :cond_1

    .line 21
    .line 22
    sget-object v1, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 23
    .line 24
    invoke-virtual {v0, v1}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    goto :goto_0

    .line 32
    :cond_1
    const/4 v0, 0x0

    .line 33
    :goto_0
    const-string v1, "http"

    .line 34
    .line 35
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    move-result v1

    .line 39
    if-nez v1, :cond_4

    .line 40
    .line 41
    const-string v1, "https"

    .line 42
    .line 43
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 44
    .line 45
    .line 46
    move-result v0

    .line 47
    if-nez v0, :cond_4

    .line 48
    .line 49
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/ImageCache;

    .line 50
    .line 51
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->requestKey:Ljava/lang/String;

    .line 52
    .line 53
    invoke-virtual {v0, v1}, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->getOriginal(Ljava/lang/String;)Landroid/graphics/Bitmap;

    .line 54
    .line 55
    .line 56
    move-result-object v1

    .line 57
    if-nez v1, :cond_2

    .line 58
    .line 59
    sget-object v2, Lcom/swmansion/enriched/markdown/utils/text/LocalImageLoader;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/LocalImageLoader;

    .line 60
    .line 61
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->context:Landroid/content/Context;

    .line 62
    .line 63
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->requestUrl:Ljava/lang/String;

    .line 64
    .line 65
    const/4 v6, 0x4

    .line 66
    const/4 v7, 0x0

    .line 67
    const/4 v5, 0x0

    .line 68
    invoke-static/range {v2 .. v7}, Lcom/swmansion/enriched/markdown/utils/text/LocalImageLoader;->load$default(Lcom/swmansion/enriched/markdown/utils/text/LocalImageLoader;Landroid/content/Context;Ljava/lang/String;Ljava/lang/Integer;ILjava/lang/Object;)Landroid/graphics/Bitmap;

    .line 69
    .line 70
    .line 71
    move-result-object v2

    .line 72
    goto :goto_1

    .line 73
    :cond_2
    move-object v2, v1

    .line 74
    :goto_1
    if-eqz v2, :cond_3

    .line 75
    .line 76
    if-nez v1, :cond_3

    .line 77
    .line 78
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->requestKey:Ljava/lang/String;

    .line 79
    .line 80
    invoke-virtual {v0, v1, v2}, Lcom/swmansion/enriched/markdown/utils/text/ImageCache;->putOriginal(Ljava/lang/String;Landroid/graphics/Bitmap;)V

    .line 81
    .line 82
    .line 83
    :cond_3
    invoke-direct {p0, v2}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->handleLoadResult(Landroid/graphics/Bitmap;)V

    .line 84
    .line 85
    .line 86
    return-void

    .line 87
    :cond_4
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;

    .line 88
    .line 89
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->context:Landroid/content/Context;

    .line 90
    .line 91
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->requestUrl:Ljava/lang/String;

    .line 92
    .line 93
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->requestHeaders:Ljava/util/Map;

    .line 94
    .line 95
    new-instance v4, Lcom/swmansion/enriched/markdown/spans/ImageSpan$loadImage$1;

    .line 96
    .line 97
    invoke-direct {v4, p0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan$loadImage$1;-><init>(Ljava/lang/Object;)V

    .line 98
    .line 99
    .line 100
    invoke-virtual {v0, v1, v2, v3, v4}, Lcom/swmansion/enriched/markdown/utils/text/ImageDownloader;->download(Landroid/content/Context;Ljava/lang/String;Ljava/util/Map;Lkotlin/jvm/functions/Function1;)V

    .line 101
    .line 102
    .line 103
    return-void
.end method

.method private final notifyBoxHeightMayHaveChanged(Landroid/widget/TextView;Z)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->dynamicBoxHeight:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    if-eqz p2, :cond_3

    .line 6
    .line 7
    :cond_0
    const/4 p2, 0x1

    .line 8
    iput-boolean p2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->boxHeightReported:Z

    .line 9
    .line 10
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->onBoxHeightChanged:Lsy0;

    .line 11
    .line 12
    if-eqz p0, :cond_1

    .line 13
    .line 14
    invoke-interface {p0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :cond_1
    instance-of p0, p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 19
    .line 20
    if-eqz p0, :cond_2

    .line 21
    .line 22
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 23
    .line 24
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->getLayoutManager()Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextLayoutManager;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextLayoutManager;->invalidateLayout()V

    .line 29
    .line 30
    .line 31
    return-void

    .line 32
    :cond_2
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/utils/common/EnrichedMarkdownAncestorUtilsKt;->findEnrichedMarkdownAncestor(Landroid/view/View;)Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    if-eqz p0, :cond_3

    .line 37
    .line 38
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->onImageLayoutChanged()V

    .line 39
    .line 40
    .line 41
    :cond_3
    return-void
.end method

.method public static synthetic notifyBoxHeightMayHaveChanged$default(Lcom/swmansion/enriched/markdown/spans/ImageSpan;Landroid/widget/TextView;ZILjava/lang/Object;)V
    .locals 0

    .line 1
    and-int/lit8 p3, p3, 0x2

    .line 2
    .line 3
    if-eqz p3, :cond_0

    .line 4
    .line 5
    const/4 p2, 0x0

    .line 6
    :cond_0
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->notifyBoxHeightMayHaveChanged(Landroid/widget/TextView;Z)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method private final refreshForSize(Li12;)V
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Li12;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->currentSize()Li12;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 6
    .line 7
    .line 8
    move-result p1

    .line 9
    if-eqz p1, :cond_1

    .line 10
    .line 11
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->requestRepaint()V

    .line 12
    .line 13
    .line 14
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->viewRef:Ljava/lang/ref/WeakReference;

    .line 15
    .line 16
    if-eqz p1, :cond_0

    .line 17
    .line 18
    invoke-virtual {p1}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    check-cast p1, Landroid/widget/TextView;

    .line 23
    .line 24
    if-eqz p1, :cond_0

    .line 25
    .line 26
    const/4 v0, 0x2

    .line 27
    const/4 v1, 0x0

    .line 28
    const/4 v2, 0x0

    .line 29
    invoke-static {p0, p1, v2, v0, v1}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->notifyBoxHeightMayHaveChanged$default(Lcom/swmansion/enriched/markdown/spans/ImageSpan;Landroid/widget/TextView;ZILjava/lang/Object;)V

    .line 30
    .line 31
    .line 32
    :cond_0
    return-void

    .line 33
    :cond_1
    iget-boolean p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->isInline:Z

    .line 34
    .line 35
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->requestReflow(Z)V

    .line 36
    .line 37
    .line 38
    return-void
.end method

.method public static synthetic registerTextView$default(Lcom/swmansion/enriched/markdown/spans/ImageSpan;Landroid/widget/TextView;Lsy0;ILjava/lang/Object;)V
    .locals 0

    .line 1
    and-int/lit8 p3, p3, 0x2

    .line 2
    .line 3
    if-eqz p3, :cond_0

    .line 4
    .line 5
    const/4 p2, 0x0

    .line 6
    :cond_0
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->registerTextView(Landroid/widget/TextView;Lsy0;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method private static final registerTextView$lambda$0(Lcom/swmansion/enriched/markdown/spans/ImageSpan;Landroid/widget/TextView;)V
    .locals 3

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->getAvailableWidth(Landroid/widget/TextView;)I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    iget v1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->cachedWidth:I

    .line 6
    .line 7
    if-eq v0, v1, :cond_0

    .line 8
    .line 9
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->updateWidthAndRecreate(I)V

    .line 10
    .line 11
    .line 12
    :cond_0
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->boxHeightReported:Z

    .line 13
    .line 14
    if-nez v0, :cond_1

    .line 15
    .line 16
    iget v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->boxHeight:I

    .line 17
    .line 18
    iget v1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->placeholderBoxHeight:I

    .line 19
    .line 20
    if-eq v0, v1, :cond_1

    .line 21
    .line 22
    const/4 v0, 0x2

    .line 23
    const/4 v1, 0x0

    .line 24
    const/4 v2, 0x0

    .line 25
    invoke-static {p0, p1, v2, v0, v1}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->notifyBoxHeightMayHaveChanged$default(Lcom/swmansion/enriched/markdown/spans/ImageSpan;Landroid/widget/TextView;ZILjava/lang/Object;)V

    .line 26
    .line 27
    .line 28
    :cond_1
    return-void
.end method

.method private final requestReflow(Z)V
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->viewRef:Ljava/lang/ref/WeakReference;

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    check-cast v0, Landroid/widget/TextView;

    .line 10
    .line 11
    if-eqz v0, :cond_1

    .line 12
    .line 13
    invoke-virtual {v0}, Landroid/widget/TextView;->getText()Ljava/lang/CharSequence;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    instance-of v2, v1, Landroid/text/Spannable;

    .line 18
    .line 19
    if-eqz v2, :cond_0

    .line 20
    .line 21
    check-cast v1, Landroid/text/Spannable;

    .line 22
    .line 23
    invoke-interface {v1, p0}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 24
    .line 25
    .line 26
    move-result v2

    .line 27
    invoke-interface {v1, p0}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 28
    .line 29
    .line 30
    move-result v3

    .line 31
    const/4 v4, -0x1

    .line 32
    if-eq v2, v4, :cond_0

    .line 33
    .line 34
    if-eq v3, v4, :cond_0

    .line 35
    .line 36
    const/16 v4, 0x21

    .line 37
    .line 38
    invoke-interface {v1, p0, v2, v3, v4}, Landroid/text/Spannable;->setSpan(Ljava/lang/Object;III)V

    .line 39
    .line 40
    .line 41
    :cond_0
    invoke-virtual {v0}, Landroid/view/View;->invalidate()V

    .line 42
    .line 43
    .line 44
    invoke-virtual {v0}, Landroid/view/View;->requestLayout()V

    .line 45
    .line 46
    .line 47
    invoke-direct {p0, v0, p1}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->notifyBoxHeightMayHaveChanged(Landroid/widget/TextView;Z)V

    .line 48
    .line 49
    .line 50
    :cond_1
    return-void
.end method

.method public static synthetic requestReflow$default(Lcom/swmansion/enriched/markdown/spans/ImageSpan;ZILjava/lang/Object;)V
    .locals 0

    .line 1
    and-int/lit8 p2, p2, 0x1

    .line 2
    .line 3
    if-eqz p2, :cond_0

    .line 4
    .line 5
    const/4 p1, 0x0

    .line 6
    :cond_0
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->requestReflow(Z)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method private final requestRepaint()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->viewRef:Ljava/lang/ref/WeakReference;

    .line 2
    .line 3
    if-eqz v0, :cond_2

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    check-cast v0, Landroid/widget/TextView;

    .line 10
    .line 11
    if-eqz v0, :cond_2

    .line 12
    .line 13
    invoke-virtual {v0}, Landroid/widget/TextView;->getText()Ljava/lang/CharSequence;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    instance-of v2, v1, Landroid/text/Spannable;

    .line 18
    .line 19
    if-eqz v2, :cond_0

    .line 20
    .line 21
    check-cast v1, Landroid/text/Spannable;

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    const/4 v1, 0x0

    .line 25
    :goto_0
    if-eqz v1, :cond_1

    .line 26
    .line 27
    invoke-static {v1, p0}, Lcom/swmansion/enriched/markdown/utils/text/view/TextViewSetupKt;->repaintSpan(Landroid/text/Spannable;Ljava/lang/Object;)V

    .line 28
    .line 29
    .line 30
    return-void

    .line 31
    :cond_1
    invoke-virtual {v0}, Landroid/view/View;->invalidate()V

    .line 32
    .line 33
    .line 34
    :cond_2
    return-void
.end method

.method private final resolveBoxHeight(I)I
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->isInline:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->height:I

    .line 6
    .line 7
    return p0

    .line 8
    :cond_0
    iget v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->aspectRatio:F

    .line 9
    .line 10
    const/4 v1, 0x0

    .line 11
    cmpl-float v1, v0, v1

    .line 12
    .line 13
    const/4 v2, 0x1

    .line 14
    if-lez v1, :cond_2

    .line 15
    .line 16
    if-lez p1, :cond_2

    .line 17
    .line 18
    int-to-float p0, p1

    .line 19
    div-float/2addr p0, v0

    .line 20
    float-to-int p0, p0

    .line 21
    if-ge p0, v2, :cond_1

    .line 22
    .line 23
    return v2

    .line 24
    :cond_1
    return p0

    .line 25
    :cond_2
    iget v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->maxHeightPx:I

    .line 26
    .line 27
    if-lez v0, :cond_5

    .line 28
    .line 29
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->intrinsicImageSize()Li12;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    iget-object v1, v0, Li12;->W:Ljava/lang/Object;

    .line 34
    .line 35
    check-cast v1, Ljava/lang/Number;

    .line 36
    .line 37
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 38
    .line 39
    .line 40
    move-result v1

    .line 41
    iget-object v0, v0, Li12;->X:Ljava/lang/Object;

    .line 42
    .line 43
    check-cast v0, Ljava/lang/Number;

    .line 44
    .line 45
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 46
    .line 47
    .line 48
    move-result v0

    .line 49
    if-lez p1, :cond_4

    .line 50
    .line 51
    if-lez v1, :cond_4

    .line 52
    .line 53
    if-lez v0, :cond_4

    .line 54
    .line 55
    int-to-float p1, p1

    .line 56
    int-to-float v0, v0

    .line 57
    mul-float/2addr p1, v0

    .line 58
    int-to-float v0, v1

    .line 59
    div-float/2addr p1, v0

    .line 60
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->maxHeightPx:I

    .line 61
    .line 62
    int-to-float p0, p0

    .line 63
    invoke-static {p0, p1}, Ljava/lang/Math;->min(FF)F

    .line 64
    .line 65
    .line 66
    move-result p0

    .line 67
    float-to-int p0, p0

    .line 68
    if-ge p0, v2, :cond_3

    .line 69
    .line 70
    return v2

    .line 71
    :cond_3
    return p0

    .line 72
    :cond_4
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->maxHeightPx:I

    .line 73
    .line 74
    return p0

    .line 75
    :cond_5
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->height:I

    .line 76
    .line 77
    return p0
.end method

.method private static final transparentDrawable_delegate$lambda$0()Landroid/graphics/drawable/ColorDrawable;
    .locals 2

    .line 1
    new-instance v0, Landroid/graphics/drawable/ColorDrawable;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Landroid/graphics/drawable/ColorDrawable;-><init>(I)V

    .line 5
    .line 6
    .line 7
    return-object v0
.end method

.method private final updateWidthAndRecreate(I)V
    .locals 2

    .line 1
    if-lez p1, :cond_2

    .line 2
    .line 3
    iget v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->cachedWidth:I

    .line 4
    .line 5
    if-eq v0, p1, :cond_2

    .line 6
    .line 7
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->cachedWidth:I

    .line 8
    .line 9
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->sourceDrawable:Landroid/graphics/drawable/Drawable;

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->assignLoadedDrawable(I)V

    .line 14
    .line 15
    .line 16
    goto :goto_0

    .line 17
    :cond_0
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->dynamicBoxHeight:Z

    .line 18
    .line 19
    if-eqz v0, :cond_1

    .line 20
    .line 21
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->resolveBoxHeight(I)I

    .line 22
    .line 23
    .line 24
    move-result p1

    .line 25
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->boxHeight:I

    .line 26
    .line 27
    :cond_1
    :goto_0
    const/4 p1, 0x1

    .line 28
    const/4 v0, 0x0

    .line 29
    const/4 v1, 0x0

    .line 30
    invoke-static {p0, v1, p1, v0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->requestReflow$default(Lcom/swmansion/enriched/markdown/spans/ImageSpan;ZILjava/lang/Object;)V

    .line 31
    .line 32
    .line 33
    :cond_2
    return-void
.end method

.method private final wrapAndAssignDrawable(Li12;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Li12;",
            ")V"
        }
    .end annotation

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->isInline:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->height:I

    .line 6
    .line 7
    goto :goto_1

    .line 8
    :cond_0
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->viewRef:Ljava/lang/ref/WeakReference;

    .line 9
    .line 10
    if-eqz v0, :cond_2

    .line 11
    .line 12
    invoke-virtual {v0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    check-cast v0, Landroid/widget/TextView;

    .line 17
    .line 18
    if-eqz v0, :cond_2

    .line 19
    .line 20
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->getAvailableWidth(Landroid/widget/TextView;)I

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    if-gtz v1, :cond_1

    .line 33
    .line 34
    const/4 v0, 0x0

    .line 35
    :cond_1
    if-eqz v0, :cond_2

    .line 36
    .line 37
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 38
    .line 39
    .line 40
    move-result v0

    .line 41
    goto :goto_0

    .line 42
    :cond_2
    iget v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->cachedWidth:I

    .line 43
    .line 44
    :goto_0
    iput v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->cachedWidth:I

    .line 45
    .line 46
    :goto_1
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->assignLoadedDrawable(I)V

    .line 47
    .line 48
    .line 49
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->refreshForSize(Li12;)V

    .line 50
    .line 51
    .line 52
    return-void
.end method


# virtual methods
.method public chooseHeight(Ljava/lang/CharSequence;IIIILandroid/graphics/Paint$FontMetricsInt;)V
    .locals 0

    .line 1
    if-eqz p6, :cond_4

    .line 2
    .line 3
    iget-boolean p4, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->isInline:Z

    .line 4
    .line 5
    if-nez p4, :cond_4

    .line 6
    .line 7
    iget p4, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->lineAfterImage:I

    .line 8
    .line 9
    if-ne p2, p4, :cond_0

    .line 10
    .line 11
    iget p1, p6, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 12
    .line 13
    iget p2, p6, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 14
    .line 15
    sub-int p2, p1, p2

    .line 16
    .line 17
    iget p3, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->boxHeight:I

    .line 18
    .line 19
    if-lt p2, p3, :cond_4

    .line 20
    .line 21
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->addedLineHeight:I

    .line 22
    .line 23
    sub-int/2addr p1, p0

    .line 24
    iput p1, p6, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 25
    .line 26
    iget p1, p6, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 27
    .line 28
    sub-int/2addr p1, p0

    .line 29
    iput p1, p6, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 30
    .line 31
    return-void

    .line 32
    :cond_0
    invoke-static {p2, p3}, Lhw3;->i(II)Lof1;

    .line 33
    .line 34
    .line 35
    move-result-object p2

    .line 36
    instance-of p4, p1, Landroid/text/Spanned;

    .line 37
    .line 38
    const/4 p5, 0x0

    .line 39
    if-eqz p4, :cond_1

    .line 40
    .line 41
    check-cast p1, Landroid/text/Spanned;

    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_1
    move-object p1, p5

    .line 45
    :goto_0
    if-eqz p1, :cond_2

    .line 46
    .line 47
    invoke-interface {p1, p0}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 48
    .line 49
    .line 50
    move-result p1

    .line 51
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 52
    .line 53
    .line 54
    move-result-object p5

    .line 55
    :cond_2
    if-eqz p5, :cond_4

    .line 56
    .line 57
    invoke-virtual {p5}, Ljava/lang/Integer;->intValue()I

    .line 58
    .line 59
    .line 60
    move-result p1

    .line 61
    iget p4, p2, Lmf1;->W:I

    .line 62
    .line 63
    if-gt p4, p1, :cond_4

    .line 64
    .line 65
    iget p2, p2, Lmf1;->X:I

    .line 66
    .line 67
    if-gt p1, p2, :cond_4

    .line 68
    .line 69
    iget p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->boxHeight:I

    .line 70
    .line 71
    iget p2, p6, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 72
    .line 73
    iget p4, p6, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 74
    .line 75
    sub-int p4, p2, p4

    .line 76
    .line 77
    sub-int/2addr p1, p4

    .line 78
    if-gez p1, :cond_3

    .line 79
    .line 80
    const/4 p1, 0x0

    .line 81
    :cond_3
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->addedLineHeight:I

    .line 82
    .line 83
    add-int/2addr p2, p1

    .line 84
    iput p2, p6, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 85
    .line 86
    iget p2, p6, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 87
    .line 88
    add-int/2addr p2, p1

    .line 89
    iput p2, p6, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 90
    .line 91
    iput p3, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->lineAfterImage:I

    .line 92
    .line 93
    :cond_4
    return-void
.end method

.method public draw(Landroid/graphics/Canvas;Ljava/lang/CharSequence;IIFIIILandroid/graphics/Paint;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->getDrawable()Landroid/graphics/drawable/Drawable;

    .line 8
    .line 9
    .line 10
    move-result-object p2

    .line 11
    invoke-virtual {p1}, Landroid/graphics/Canvas;->save()I

    .line 12
    .line 13
    .line 14
    move-result p3

    .line 15
    :try_start_0
    iget-boolean p4, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->isInline:Z

    .line 16
    .line 17
    if-eqz p4, :cond_0

    .line 18
    .line 19
    int-to-float p4, p7

    .line 20
    invoke-direct {p0, p9}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->inlineImageTop(Landroid/graphics/Paint;)F

    .line 21
    .line 22
    .line 23
    move-result p0

    .line 24
    add-float/2addr p4, p0

    .line 25
    invoke-virtual {p1, p5, p4}, Landroid/graphics/Canvas;->translate(FF)V

    .line 26
    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_0
    int-to-float p0, p6

    .line 30
    invoke-virtual {p1, p5, p0}, Landroid/graphics/Canvas;->translate(FF)V

    .line 31
    .line 32
    .line 33
    :goto_0
    invoke-virtual {p2, p1}, Landroid/graphics/drawable/Drawable;->draw(Landroid/graphics/Canvas;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 34
    .line 35
    .line 36
    invoke-virtual {p1, p3}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 37
    .line 38
    .line 39
    return-void

    .line 40
    :catchall_0
    move-exception p0

    .line 41
    invoke-virtual {p1, p3}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 42
    .line 43
    .line 44
    throw p0
.end method

.method public final getAltText()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->altText:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public getDrawable()Landroid/graphics/drawable/Drawable;
    .locals 4

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->loadFailed:Z

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_3

    .line 5
    .line 6
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->isInline:Z

    .line 7
    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->getFailureDrawable()Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    iget v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->height:I

    .line 15
    .line 16
    iget v3, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->cachedWidth:I

    .line 17
    .line 18
    invoke-virtual {v0, v2, v3}, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->chipWidth(II)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    goto :goto_0

    .line 23
    :cond_0
    iget v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->cachedWidth:I

    .line 24
    .line 25
    :goto_0
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->getFailureDrawable()Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    if-gez v0, :cond_1

    .line 30
    .line 31
    move v0, v1

    .line 32
    :cond_1
    iget v3, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->boxHeight:I

    .line 33
    .line 34
    if-gez v3, :cond_2

    .line 35
    .line 36
    move v3, v1

    .line 37
    :cond_2
    invoke-virtual {v2, v1, v1, v0, v3}, Landroid/graphics/drawable/Drawable;->setBounds(IIII)V

    .line 38
    .line 39
    .line 40
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->getFailureDrawable()Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    return-object p0

    .line 45
    :cond_3
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->loadedDrawable:Landroid/graphics/drawable/Drawable;

    .line 46
    .line 47
    if-nez v0, :cond_4

    .line 48
    .line 49
    sget-object v0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->Companion:Lcom/swmansion/enriched/markdown/spans/ImageSpan$Companion;

    .line 50
    .line 51
    invoke-static {v0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan$Companion;->access$getTransparentDrawable(Lcom/swmansion/enriched/markdown/spans/ImageSpan$Companion;)Landroid/graphics/drawable/ColorDrawable;

    .line 52
    .line 53
    .line 54
    move-result-object v0

    .line 55
    :cond_4
    instance-of v2, v0, Lcom/swmansion/enriched/markdown/spans/ImageSpan$ScaledImageDrawable;

    .line 56
    .line 57
    if-nez v2, :cond_a

    .line 58
    .line 59
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->isInline:Z

    .line 60
    .line 61
    if-eqz v2, :cond_5

    .line 62
    .line 63
    iget v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->height:I

    .line 64
    .line 65
    goto :goto_1

    .line 66
    :cond_5
    iget v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->cachedWidth:I

    .line 67
    .line 68
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 69
    .line 70
    .line 71
    move-result-object v2

    .line 72
    invoke-virtual {v2}, Ljava/lang/Number;->intValue()I

    .line 73
    .line 74
    .line 75
    move-result v3

    .line 76
    if-gtz v3, :cond_6

    .line 77
    .line 78
    const/4 v2, 0x0

    .line 79
    :cond_6
    if-eqz v2, :cond_7

    .line 80
    .line 81
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 82
    .line 83
    .line 84
    move-result v2

    .line 85
    goto :goto_1

    .line 86
    :cond_7
    invoke-virtual {v0}, Landroid/graphics/drawable/Drawable;->getIntrinsicWidth()I

    .line 87
    .line 88
    .line 89
    move-result v2

    .line 90
    :goto_1
    if-gez v2, :cond_8

    .line 91
    .line 92
    move v2, v1

    .line 93
    :cond_8
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->boxHeight:I

    .line 94
    .line 95
    if-gez p0, :cond_9

    .line 96
    .line 97
    move p0, v1

    .line 98
    :cond_9
    invoke-virtual {v0, v1, v1, v2, p0}, Landroid/graphics/drawable/Drawable;->setBounds(IIII)V

    .line 99
    .line 100
    .line 101
    :cond_a
    return-object v0
.end method

.method public final getImageUrl()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->imageUrl:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public getSize(Landroid/graphics/Paint;Ljava/lang/CharSequence;IILandroid/graphics/Paint$FontMetricsInt;)I
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-boolean p2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->isInline:Z

    .line 5
    .line 6
    if-eqz p2, :cond_0

    .line 7
    .line 8
    if-eqz p5, :cond_0

    .line 9
    .line 10
    invoke-virtual {p1, p5}, Landroid/graphics/Paint;->getFontMetricsInt(Landroid/graphics/Paint$FontMetricsInt;)I

    .line 11
    .line 12
    .line 13
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->inlineImageTop(Landroid/graphics/Paint;)F

    .line 14
    .line 15
    .line 16
    move-result p1

    .line 17
    iget p2, p5, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 18
    .line 19
    float-to-double p3, p1

    .line 20
    invoke-static {p3, p4}, Ljava/lang/Math;->floor(D)D

    .line 21
    .line 22
    .line 23
    move-result-wide p3

    .line 24
    double-to-float p3, p3

    .line 25
    float-to-int p3, p3

    .line 26
    invoke-static {p2, p3}, Ljava/lang/Math;->min(II)I

    .line 27
    .line 28
    .line 29
    move-result p2

    .line 30
    iput p2, p5, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 31
    .line 32
    iget p3, p5, Landroid/graphics/Paint$FontMetricsInt;->top:I

    .line 33
    .line 34
    invoke-static {p3, p2}, Ljava/lang/Math;->min(II)I

    .line 35
    .line 36
    .line 37
    move-result p2

    .line 38
    iput p2, p5, Landroid/graphics/Paint$FontMetricsInt;->top:I

    .line 39
    .line 40
    iget p2, p5, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 41
    .line 42
    iget p3, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->height:I

    .line 43
    .line 44
    int-to-float p3, p3

    .line 45
    add-float/2addr p1, p3

    .line 46
    float-to-double p3, p1

    .line 47
    invoke-static {p3, p4}, Ljava/lang/Math;->ceil(D)D

    .line 48
    .line 49
    .line 50
    move-result-wide p3

    .line 51
    double-to-float p1, p3

    .line 52
    float-to-int p1, p1

    .line 53
    invoke-static {p2, p1}, Ljava/lang/Math;->max(II)I

    .line 54
    .line 55
    .line 56
    move-result p1

    .line 57
    iput p1, p5, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 58
    .line 59
    iget p2, p5, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 60
    .line 61
    invoke-static {p2, p1}, Ljava/lang/Math;->max(II)I

    .line 62
    .line 63
    .line 64
    move-result p1

    .line 65
    iput p1, p5, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 66
    .line 67
    :cond_0
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->getDrawable()Landroid/graphics/drawable/Drawable;

    .line 68
    .line 69
    .line 70
    move-result-object p0

    .line 71
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    iget p0, p0, Landroid/graphics/Rect;->right:I

    .line 76
    .line 77
    return p0
.end method

.method public final isInline()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->isInline:Z

    .line 2
    .line 3
    return p0
.end method

.method public final prepareForMeasurement(Landroid/text/Spanned;I)Z
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    if-gtz p2, :cond_0

    .line 6
    .line 7
    return v0

    .line 8
    :cond_0
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->availableWidthIn(Landroid/text/Spanned;I)I

    .line 9
    .line 10
    .line 11
    move-result p1

    .line 12
    iget-boolean p2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->isInline:Z

    .line 13
    .line 14
    const/4 v1, 0x1

    .line 15
    if-eqz p2, :cond_2

    .line 16
    .line 17
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->getDrawable()Landroid/graphics/drawable/Drawable;

    .line 18
    .line 19
    .line 20
    move-result-object p2

    .line 21
    invoke-virtual {p2}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 22
    .line 23
    .line 24
    move-result-object p2

    .line 25
    iget p2, p2, Landroid/graphics/Rect;->right:I

    .line 26
    .line 27
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->cachedWidth:I

    .line 28
    .line 29
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->getDrawable()Landroid/graphics/drawable/Drawable;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    iget p0, p0, Landroid/graphics/Rect;->right:I

    .line 38
    .line 39
    if-eq p0, p2, :cond_1

    .line 40
    .line 41
    return v1

    .line 42
    :cond_1
    return v0

    .line 43
    :cond_2
    if-gtz p1, :cond_3

    .line 44
    .line 45
    return v0

    .line 46
    :cond_3
    iget-boolean p2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->dynamicBoxHeight:Z

    .line 47
    .line 48
    if-eqz p2, :cond_4

    .line 49
    .line 50
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->resolveBoxHeight(I)I

    .line 51
    .line 52
    .line 53
    move-result p2

    .line 54
    goto :goto_0

    .line 55
    :cond_4
    iget p2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->boxHeight:I

    .line 56
    .line 57
    :goto_0
    iget v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->cachedWidth:I

    .line 58
    .line 59
    if-ne p1, v2, :cond_5

    .line 60
    .line 61
    iget v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->boxHeight:I

    .line 62
    .line 63
    if-eq p2, v2, :cond_6

    .line 64
    .line 65
    :cond_5
    move v0, v1

    .line 66
    :cond_6
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->cachedWidth:I

    .line 67
    .line 68
    iput p2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->boxHeight:I

    .line 69
    .line 70
    if-eqz v0, :cond_7

    .line 71
    .line 72
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->assignLoadedDrawable(I)V

    .line 73
    .line 74
    .line 75
    :cond_7
    return v0
.end method

.method public final registerTextView(Landroid/widget/TextView;Lsy0;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/widget/TextView;",
            "Lsy0;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->onBoxHeightChanged:Lsy0;

    .line 5
    .line 6
    new-instance p2, Ljava/lang/ref/WeakReference;

    .line 7
    .line 8
    invoke-direct {p2, p1}, Ljava/lang/ref/WeakReference;-><init>(Ljava/lang/Object;)V

    .line 9
    .line 10
    .line 11
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->viewRef:Ljava/lang/ref/WeakReference;

    .line 12
    .line 13
    iget-boolean p2, p0, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->isInline:Z

    .line 14
    .line 15
    if-nez p2, :cond_1

    .line 16
    .line 17
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->getAvailableWidth(Landroid/widget/TextView;)I

    .line 18
    .line 19
    .line 20
    move-result p2

    .line 21
    if-lez p2, :cond_0

    .line 22
    .line 23
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->updateWidthAndRecreate(I)V

    .line 24
    .line 25
    .line 26
    :cond_0
    new-instance p2, Lpl0;

    .line 27
    .line 28
    const/16 v0, 0xd

    .line 29
    .line 30
    invoke-direct {p2, p0, p1, v0}, Lpl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 31
    .line 32
    .line 33
    invoke-virtual {p1, p2}, Landroid/view/View;->post(Ljava/lang/Runnable;)Z

    .line 34
    .line 35
    .line 36
    :cond_1
    return-void
.end method
