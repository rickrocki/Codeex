.class public final Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;
.super Landroid/text/style/ReplacementSpan;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$Companion;,
        Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$Companion;

.field private static final ICON_SLOT_RATIO:F = 1.25f

.field private static final drawLabelPaint:Landroid/text/TextPaint;

.field private static final drawMetrics:Landroid/graphics/Paint$FontMetrics;

.field private static final iconPaint:Landroid/graphics/Paint;

.field private static final innerRect:Landroid/graphics/RectF;

.field private static final rect:Landroid/graphics/RectF;

.field private static final shapePaint:Landroid/graphics/Paint;


# instance fields
.field private final accessibilityText:Ljava/lang/String;

.field private final backgroundState:Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;

.field private ellipsizedForWidth:F

.field private ellipsizedLabel:Ljava/lang/String;

.field private final followsRunTypeface:Z

.field private final fontSize:F

.field private volatile icon:Landroid/graphics/Bitmap;

.field private final iconTint:Landroid/graphics/ColorFilter;

.field private final label:Ljava/lang/String;

.field private volatile leadingMargin:I

.field private final lineHeight:F

.field private onSlotReleased:Lsy0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lsy0;"
        }
    .end annotation
.end field

.field private final pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

.field private volatile reservesIconSlot:Z

.field private final resolved:Lcom/swmansion/enriched/markdown/styles/LinkPillContent;

.field private final typeface:Landroid/graphics/Typeface;

.field private final uiState:Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;

.field private final variant:Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;

.field private final views:Ljava/util/ArrayList;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/ArrayList<",
            "Ljava/lang/ref/WeakReference<",
            "Landroid/view/View;",
            ">;>;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->Companion:Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$Companion;

    .line 8
    .line 9
    new-instance v0, Landroid/graphics/Paint;

    .line 10
    .line 11
    const/4 v1, 0x3

    .line 12
    invoke-direct {v0, v1}, Landroid/graphics/Paint;-><init>(I)V

    .line 13
    .line 14
    .line 15
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->iconPaint:Landroid/graphics/Paint;

    .line 16
    .line 17
    new-instance v0, Landroid/graphics/Paint;

    .line 18
    .line 19
    const/4 v1, 0x1

    .line 20
    invoke-direct {v0, v1}, Landroid/graphics/Paint;-><init>(I)V

    .line 21
    .line 22
    .line 23
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->shapePaint:Landroid/graphics/Paint;

    .line 24
    .line 25
    new-instance v0, Landroid/text/TextPaint;

    .line 26
    .line 27
    invoke-direct {v0}, Landroid/text/TextPaint;-><init>()V

    .line 28
    .line 29
    .line 30
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->drawLabelPaint:Landroid/text/TextPaint;

    .line 31
    .line 32
    new-instance v0, Landroid/graphics/Paint$FontMetrics;

    .line 33
    .line 34
    invoke-direct {v0}, Landroid/graphics/Paint$FontMetrics;-><init>()V

    .line 35
    .line 36
    .line 37
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->drawMetrics:Landroid/graphics/Paint$FontMetrics;

    .line 38
    .line 39
    new-instance v0, Landroid/graphics/RectF;

    .line 40
    .line 41
    invoke-direct {v0}, Landroid/graphics/RectF;-><init>()V

    .line 42
    .line 43
    .line 44
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->rect:Landroid/graphics/RectF;

    .line 45
    .line 46
    new-instance v0, Landroid/graphics/RectF;

    .line 47
    .line 48
    invoke-direct {v0}, Landroid/graphics/RectF;-><init>()V

    .line 49
    .line 50
    .line 51
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->innerRect:Landroid/graphics/RectF;

    .line 52
    .line 53
    return-void
.end method

.method public constructor <init>(Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;Landroid/graphics/Typeface;FLjava/lang/String;Landroid/content/Context;Lcom/swmansion/enriched/markdown/styles/LinkPillContent;Ljava/util/Map;Z)V
    .locals 16
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;",
            "Landroid/graphics/Typeface;",
            "F",
            "Ljava/lang/String;",
            "Landroid/content/Context;",
            "Lcom/swmansion/enriched/markdown/styles/LinkPillContent;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;Z)V"
        }
    .end annotation

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p4

    .line 4
    .line 5
    move-object/from16 v2, p5

    .line 6
    .line 7
    move-object/from16 v3, p7

    .line 8
    .line 9
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    invoke-direct {v0}, Landroid/text/style/ReplacementSpan;-><init>()V

    .line 25
    .line 26
    .line 27
    move-object/from16 v4, p1

    .line 28
    .line 29
    iput-object v4, v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->variant:Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;

    .line 30
    .line 31
    move-object/from16 v5, p2

    .line 32
    .line 33
    iput-object v5, v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->typeface:Landroid/graphics/Typeface;

    .line 34
    .line 35
    move/from16 v5, p3

    .line 36
    .line 37
    iput v5, v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->fontSize:F

    .line 38
    .line 39
    move/from16 v5, p8

    .line 40
    .line 41
    iput-boolean v5, v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->followsRunTypeface:Z

    .line 42
    .line 43
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->getPill()Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 44
    .line 45
    .line 46
    move-result-object v4

    .line 47
    if-nez v4, :cond_0

    .line 48
    .line 49
    new-instance v5, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 50
    .line 51
    const/16 v14, 0xff

    .line 52
    .line 53
    const/4 v15, 0x0

    .line 54
    const/4 v6, 0x0

    .line 55
    const/4 v7, 0x0

    .line 56
    const/4 v8, 0x0

    .line 57
    const/4 v9, 0x0

    .line 58
    const/4 v10, 0x0

    .line 59
    const/4 v11, 0x0

    .line 60
    const/4 v12, 0x0

    .line 61
    const/4 v13, 0x0

    .line 62
    invoke-direct/range {v5 .. v15}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;-><init>(Lcom/swmansion/enriched/markdown/styles/LinkPillContent;FFFFFIFILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 63
    .line 64
    .line 65
    move-object v4, v5

    .line 66
    :cond_0
    iput-object v4, v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 67
    .line 68
    if-nez p6, :cond_1

    .line 69
    .line 70
    new-instance v5, Lcom/swmansion/enriched/markdown/styles/LinkPillContent;

    .line 71
    .line 72
    const/4 v9, 0x7

    .line 73
    const/4 v10, 0x0

    .line 74
    const/4 v6, 0x0

    .line 75
    const/4 v7, 0x0

    .line 76
    const/4 v8, 0x0

    .line 77
    invoke-direct/range {v5 .. v10}, Lcom/swmansion/enriched/markdown/styles/LinkPillContent;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Integer;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 78
    .line 79
    .line 80
    goto :goto_0

    .line 81
    :cond_1
    move-object/from16 v5, p6

    .line 82
    .line 83
    :goto_0
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->getContent()Lcom/swmansion/enriched/markdown/styles/LinkPillContent;

    .line 84
    .line 85
    .line 86
    move-result-object v6

    .line 87
    invoke-virtual {v5, v6}, Lcom/swmansion/enriched/markdown/styles/LinkPillContent;->orElse(Lcom/swmansion/enriched/markdown/styles/LinkPillContent;)Lcom/swmansion/enriched/markdown/styles/LinkPillContent;

    .line 88
    .line 89
    .line 90
    move-result-object v5

    .line 91
    iput-object v5, v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->resolved:Lcom/swmansion/enriched/markdown/styles/LinkPillContent;

    .line 92
    .line 93
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/styles/LinkPillContent;->getLabel()Ljava/lang/String;

    .line 94
    .line 95
    .line 96
    move-result-object v6

    .line 97
    invoke-virtual {v6}, Ljava/lang/String;->length()I

    .line 98
    .line 99
    .line 100
    move-result v7

    .line 101
    if-nez v7, :cond_2

    .line 102
    .line 103
    move-object v6, v1

    .line 104
    :cond_2
    const/16 v7, 0xa

    .line 105
    .line 106
    const/16 v8, 0x20

    .line 107
    .line 108
    invoke-virtual {v6, v7, v8}, Ljava/lang/String;->replace(CC)Ljava/lang/String;

    .line 109
    .line 110
    .line 111
    move-result-object v6

    .line 112
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 113
    .line 114
    .line 115
    const/16 v7, 0xd

    .line 116
    .line 117
    invoke-virtual {v6, v7, v8}, Ljava/lang/String;->replace(CC)Ljava/lang/String;

    .line 118
    .line 119
    .line 120
    move-result-object v6

    .line 121
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 122
    .line 123
    .line 124
    iput-object v6, v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->label:Ljava/lang/String;

    .line 125
    .line 126
    new-instance v7, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;

    .line 127
    .line 128
    invoke-direct {v7}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;-><init>()V

    .line 129
    .line 130
    .line 131
    iput-object v7, v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->uiState:Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;

    .line 132
    .line 133
    new-instance v7, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;

    .line 134
    .line 135
    invoke-direct {v7}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;-><init>()V

    .line 136
    .line 137
    .line 138
    iput-object v7, v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->backgroundState:Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;

    .line 139
    .line 140
    const/4 v7, -0x1

    .line 141
    iput v7, v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->leadingMargin:I

    .line 142
    .line 143
    new-instance v7, Ljava/util/ArrayList;

    .line 144
    .line 145
    invoke-direct {v7}, Ljava/util/ArrayList;-><init>()V

    .line 146
    .line 147
    .line 148
    iput-object v7, v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->views:Ljava/util/ArrayList;

    .line 149
    .line 150
    iput-object v6, v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->ellipsizedLabel:Ljava/lang/String;

    .line 151
    .line 152
    const/high16 v7, -0x40800000    # -1.0f

    .line 153
    .line 154
    iput v7, v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->ellipsizedForWidth:F

    .line 155
    .line 156
    invoke-virtual {v6, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 157
    .line 158
    .line 159
    move-result v7

    .line 160
    if-nez v7, :cond_3

    .line 161
    .line 162
    const-string v7, ", "

    .line 163
    .line 164
    invoke-static {v6, v7, v1}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 165
    .line 166
    .line 167
    move-result-object v1

    .line 168
    :cond_3
    iput-object v1, v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->accessibilityText:Ljava/lang/String;

    .line 169
    .line 170
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->getLineHeight()F

    .line 171
    .line 172
    .line 173
    move-result v6

    .line 174
    iput v6, v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->lineHeight:F

    .line 175
    .line 176
    if-eqz p6, :cond_4

    .line 177
    .line 178
    invoke-virtual/range {p6 .. p6}, Lcom/swmansion/enriched/markdown/styles/LinkPillContent;->getIconTintColor()Ljava/lang/Integer;

    .line 179
    .line 180
    .line 181
    move-result-object v6

    .line 182
    if-eqz v6, :cond_4

    .line 183
    .line 184
    invoke-virtual {v6}, Ljava/lang/Number;->intValue()I

    .line 185
    .line 186
    .line 187
    move-result v4

    .line 188
    new-instance v6, Landroid/graphics/PorterDuffColorFilter;

    .line 189
    .line 190
    sget-object v7, Landroid/graphics/PorterDuff$Mode;->SRC_IN:Landroid/graphics/PorterDuff$Mode;

    .line 191
    .line 192
    invoke-direct {v6, v4, v7}, Landroid/graphics/PorterDuffColorFilter;-><init>(ILandroid/graphics/PorterDuff$Mode;)V

    .line 193
    .line 194
    .line 195
    goto :goto_2

    .line 196
    :cond_4
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->getIconTint()Landroid/graphics/ColorFilter;

    .line 197
    .line 198
    .line 199
    move-result-object v6

    .line 200
    const/4 v4, 0x0

    .line 201
    if-eqz p6, :cond_5

    .line 202
    .line 203
    invoke-virtual/range {p6 .. p6}, Lcom/swmansion/enriched/markdown/styles/LinkPillContent;->getIconUri()Ljava/lang/String;

    .line 204
    .line 205
    .line 206
    move-result-object v7

    .line 207
    goto :goto_1

    .line 208
    :cond_5
    move-object v7, v4

    .line 209
    :goto_1
    if-eqz v7, :cond_6

    .line 210
    .line 211
    invoke-virtual {v7}, Ljava/lang/String;->length()I

    .line 212
    .line 213
    .line 214
    move-result v7

    .line 215
    if-eqz v7, :cond_6

    .line 216
    .line 217
    move-object v6, v4

    .line 218
    :cond_6
    :goto_2
    iput-object v6, v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->iconTint:Landroid/graphics/ColorFilter;

    .line 219
    .line 220
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/styles/LinkPillContent;->getIconUri()Ljava/lang/String;

    .line 221
    .line 222
    .line 223
    move-result-object v4

    .line 224
    sget-object v5, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->INSTANCE:Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;

    .line 225
    .line 226
    invoke-virtual {v5, v4}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->isRemote(Ljava/lang/String;)Z

    .line 227
    .line 228
    .line 229
    move-result v6

    .line 230
    const/4 v7, 0x0

    .line 231
    const/4 v8, 0x1

    .line 232
    if-eqz v6, :cond_7

    .line 233
    .line 234
    invoke-virtual {v5, v4, v3}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->hasFailedRecently(Ljava/lang/String;Ljava/util/Map;)Z

    .line 235
    .line 236
    .line 237
    move-result v6

    .line 238
    xor-int/2addr v6, v8

    .line 239
    iput-boolean v6, v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->reservesIconSlot:Z

    .line 240
    .line 241
    iget-boolean v6, v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->reservesIconSlot:Z

    .line 242
    .line 243
    if-eqz v6, :cond_9

    .line 244
    .line 245
    new-instance v6, Lsl1;

    .line 246
    .line 247
    invoke-direct {v6, v0, v7}, Lsl1;-><init>(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;B)V

    .line 248
    .line 249
    .line 250
    invoke-virtual {v5, v2, v4, v3, v6}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->loadRemote(Landroid/content/Context;Ljava/lang/String;Ljava/util/Map;Lkotlin/jvm/functions/Function1;)Landroid/graphics/Bitmap;

    .line 251
    .line 252
    .line 253
    move-result-object v2

    .line 254
    if-eqz v2, :cond_9

    .line 255
    .line 256
    iput-object v2, v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->icon:Landroid/graphics/Bitmap;

    .line 257
    .line 258
    goto :goto_3

    .line 259
    :cond_7
    invoke-virtual {v5, v2, v4}, Lcom/swmansion/enriched/markdown/spans/LinkPillIconCache;->load(Landroid/content/Context;Ljava/lang/String;)Landroid/graphics/Bitmap;

    .line 260
    .line 261
    .line 262
    move-result-object v2

    .line 263
    iput-object v2, v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->icon:Landroid/graphics/Bitmap;

    .line 264
    .line 265
    iget-object v2, v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->icon:Landroid/graphics/Bitmap;

    .line 266
    .line 267
    if-eqz v2, :cond_8

    .line 268
    .line 269
    move v7, v8

    .line 270
    :cond_8
    iput-boolean v7, v0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->reservesIconSlot:Z

    .line 271
    .line 272
    :cond_9
    :goto_3
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 273
    .line 274
    const/16 v3, 0x1e

    .line 275
    .line 276
    if-lt v2, v3, :cond_a

    .line 277
    .line 278
    invoke-static {v0, v1}, Lx0;->x(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;Ljava/lang/String;)V

    .line 279
    .line 280
    .line 281
    :cond_a
    return-void
.end method

.method public synthetic constructor <init>(Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;Landroid/graphics/Typeface;FLjava/lang/String;Landroid/content/Context;Lcom/swmansion/enriched/markdown/styles/LinkPillContent;Ljava/util/Map;ZILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 11

    move/from16 v0, p9

    and-int/lit8 v1, v0, 0x20

    if-eqz v1, :cond_0

    const/4 v1, 0x0

    move-object v8, v1

    goto :goto_0

    :cond_0
    move-object/from16 v8, p6

    :goto_0
    and-int/lit8 v1, v0, 0x40

    if-eqz v1, :cond_1

    .line 282
    sget-object v1, Lwk0;->W:Lwk0;

    move-object v9, v1

    goto :goto_1

    :cond_1
    move-object/from16 v9, p7

    :goto_1
    and-int/lit16 v0, v0, 0x80

    if-eqz v0, :cond_2

    const/4 v0, 0x0

    move v10, v0

    :goto_2
    move-object v2, p0

    move-object v3, p1

    move-object v4, p2

    move v5, p3

    move-object v6, p4

    move-object/from16 v7, p5

    goto :goto_3

    :cond_2
    move/from16 v10, p8

    goto :goto_2

    .line 283
    :goto_3
    invoke-direct/range {v2 .. v10}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;-><init>(Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;Landroid/graphics/Typeface;FLjava/lang/String;Landroid/content/Context;Lcom/swmansion/enriched/markdown/styles/LinkPillContent;Ljava/util/Map;Z)V

    return-void
.end method

.method private static final _init_$lambda$0(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;Landroid/graphics/Bitmap;)Ln13;
    .locals 0

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->releaseIconSlot()V

    .line 4
    .line 5
    .line 6
    goto :goto_0

    .line 7
    :cond_0
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->icon:Landroid/graphics/Bitmap;

    .line 8
    .line 9
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->invalidateViews()V

    .line 10
    .line 11
    .line 12
    :goto_0
    sget-object p0, Ln13;->a:Ln13;

    .line 13
    .line 14
    return-object p0
.end method

.method public static synthetic a(Ljava/util/ArrayList;Lkotlin/jvm/functions/Function1;)V
    .locals 0

    .line 1
    invoke-static {p1, p0}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->withHosts$lambda$1(Lkotlin/jvm/functions/Function1;Ljava/util/List;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getLeadingMargin$p(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;)I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->leadingMargin:I

    .line 2
    .line 3
    return p0
.end method

.method public static final synthetic access$repaintIn(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->repaintIn(Landroid/view/View;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final applyLabelStyle(Landroid/text/TextPaint;Landroid/graphics/Paint;)Landroid/text/TextPaint;
    .locals 3

    .line 1
    invoke-virtual {p1, p2}, Landroid/graphics/Paint;->set(Landroid/graphics/Paint;)V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->typeface:Landroid/graphics/Typeface;

    .line 5
    .line 6
    invoke-virtual {p2}, Landroid/graphics/Paint;->getTypeface()Landroid/graphics/Typeface;

    .line 7
    .line 8
    .line 9
    move-result-object p2

    .line 10
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->followsRunTypeface:Z

    .line 11
    .line 12
    const/4 v2, 0x0

    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    if-eqz p2, :cond_0

    .line 16
    .line 17
    move-object v0, p2

    .line 18
    goto :goto_1

    .line 19
    :cond_0
    invoke-virtual {v0}, Landroid/graphics/Typeface;->getStyle()I

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    if-eqz p2, :cond_1

    .line 24
    .line 25
    invoke-virtual {p2}, Landroid/graphics/Typeface;->getStyle()I

    .line 26
    .line 27
    .line 28
    move-result p2

    .line 29
    goto :goto_0

    .line 30
    :cond_1
    move p2, v2

    .line 31
    :goto_0
    and-int/lit8 p2, p2, 0x3

    .line 32
    .line 33
    or-int/2addr v1, p2

    .line 34
    invoke-virtual {v0}, Landroid/graphics/Typeface;->getStyle()I

    .line 35
    .line 36
    .line 37
    move-result p2

    .line 38
    if-eq v1, p2, :cond_2

    .line 39
    .line 40
    invoke-static {v0, v1}, Landroid/graphics/Typeface;->create(Landroid/graphics/Typeface;I)Landroid/graphics/Typeface;

    .line 41
    .line 42
    .line 43
    move-result-object v0

    .line 44
    :cond_2
    :goto_1
    invoke-virtual {p1, v0}, Landroid/graphics/Paint;->setTypeface(Landroid/graphics/Typeface;)Landroid/graphics/Typeface;

    .line 45
    .line 46
    .line 47
    iget p2, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->fontSize:F

    .line 48
    .line 49
    invoke-virtual {p1, p2}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 50
    .line 51
    .line 52
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->variant:Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;

    .line 53
    .line 54
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->getColor()I

    .line 55
    .line 56
    .line 57
    move-result p2

    .line 58
    invoke-virtual {p1, p2}, Landroid/graphics/Paint;->setColor(I)V

    .line 59
    .line 60
    .line 61
    iput v2, p1, Landroid/text/TextPaint;->bgColor:I

    .line 62
    .line 63
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->variant:Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;

    .line 64
    .line 65
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->getUnderline()Z

    .line 66
    .line 67
    .line 68
    move-result p0

    .line 69
    invoke-virtual {p1, p0}, Landroid/graphics/Paint;->setUnderlineText(Z)V

    .line 70
    .line 71
    .line 72
    invoke-virtual {p1, v2}, Landroid/graphics/Paint;->setStrikeThruText(Z)V

    .line 73
    .line 74
    .line 75
    return-object p1
.end method

.method public static synthetic b(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;Landroid/graphics/Bitmap;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->_init_$lambda$0(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;Landroid/graphics/Bitmap;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic c(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;Ljava/util/List;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->invalidateViews$lambda$0(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;Ljava/util/List;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic d(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;Ljava/util/List;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->releaseIconSlot$lambda$0(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;Ljava/util/List;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final displayedLabel(Landroid/text/TextPaint;F)Ljava/lang/String;
    .locals 2

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->ellipsizedForWidth:F

    .line 2
    .line 3
    cmpg-float v0, p2, v0

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->label:Ljava/lang/String;

    .line 8
    .line 9
    sget-object v1, Landroid/text/TextUtils$TruncateAt;->END:Landroid/text/TextUtils$TruncateAt;

    .line 10
    .line 11
    invoke-static {v0, p1, p2, v1}, Landroid/text/TextUtils;->ellipsize(Ljava/lang/CharSequence;Landroid/text/TextPaint;FLandroid/text/TextUtils$TruncateAt;)Ljava/lang/CharSequence;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->ellipsizedLabel:Ljava/lang/String;

    .line 20
    .line 21
    iput p2, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->ellipsizedForWidth:F

    .line 22
    .line 23
    :cond_0
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->ellipsizedLabel:Ljava/lang/String;

    .line 24
    .line 25
    return-object p0
.end method

.method public static synthetic e(Ljava/lang/ref/WeakReference;)Z
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->registerView$lambda$0$0(Ljava/lang/ref/WeakReference;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final getState()Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;
    .locals 2

    .line 1
    invoke-static {}, Landroid/os/Looper;->myLooper()Landroid/os/Looper;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->uiState:Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;

    .line 16
    .line 17
    return-object p0

    .line 18
    :cond_0
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->backgroundState:Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;

    .line 19
    .line 20
    return-object p0
.end method

.method private final invalidateViews()V
    .locals 2

    .line 1
    new-instance v0, Lsl1;

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    invoke-direct {v0, p0, v1}, Lsl1;-><init>(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;B)V

    .line 5
    .line 6
    .line 7
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->withHosts(Lkotlin/jvm/functions/Function1;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method private static final invalidateViews$lambda$0(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;Ljava/util/List;)Ln13;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    check-cast v0, Landroid/view/View;

    .line 19
    .line 20
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->repaintIn(Landroid/view/View;)V

    .line 21
    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 25
    .line 26
    return-object p0
.end method

.method private final reflowIn(Landroid/view/View;)Z
    .locals 3

    .line 1
    instance-of v0, p1, Landroid/widget/TextView;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    move-object v0, p1

    .line 7
    check-cast v0, Landroid/widget/TextView;

    .line 8
    .line 9
    goto :goto_0

    .line 10
    :cond_0
    move-object v0, v1

    .line 11
    :goto_0
    if-eqz v0, :cond_1

    .line 12
    .line 13
    invoke-virtual {v0}, Landroid/widget/TextView;->getText()Ljava/lang/CharSequence;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    goto :goto_1

    .line 18
    :cond_1
    move-object v0, v1

    .line 19
    :goto_1
    instance-of v2, v0, Landroid/text/Spannable;

    .line 20
    .line 21
    if-eqz v2, :cond_2

    .line 22
    .line 23
    move-object v1, v0

    .line 24
    check-cast v1, Landroid/text/Spannable;

    .line 25
    .line 26
    :cond_2
    if-eqz v1, :cond_3

    .line 27
    .line 28
    invoke-interface {v1, p0}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 29
    .line 30
    .line 31
    move-result v0

    .line 32
    goto :goto_2

    .line 33
    :cond_3
    const/4 v0, -0x1

    .line 34
    :goto_2
    if-eqz v1, :cond_4

    .line 35
    .line 36
    if-ltz v0, :cond_4

    .line 37
    .line 38
    invoke-interface {v1, p0}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 39
    .line 40
    .line 41
    move-result p1

    .line 42
    invoke-interface {v1, p0}, Landroid/text/Spanned;->getSpanFlags(Ljava/lang/Object;)I

    .line 43
    .line 44
    .line 45
    move-result v2

    .line 46
    invoke-interface {v1, p0, v0, p1, v2}, Landroid/text/Spannable;->setSpan(Ljava/lang/Object;III)V

    .line 47
    .line 48
    .line 49
    const/4 p0, 0x1

    .line 50
    return p0

    .line 51
    :cond_4
    invoke-virtual {p1}, Landroid/view/View;->invalidate()V

    .line 52
    .line 53
    .line 54
    const/4 p0, 0x0

    .line 55
    return p0
.end method

.method public static synthetic registerView$default(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;Landroid/view/View;Lsy0;ILjava/lang/Object;)V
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
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->registerView(Landroid/view/View;Lsy0;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method private static final registerView$lambda$0$0(Ljava/lang/ref/WeakReference;)Z
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    if-nez p0, :cond_0

    .line 9
    .line 10
    const/4 p0, 0x1

    .line 11
    return p0

    .line 12
    :cond_0
    const/4 p0, 0x0

    .line 13
    return p0
.end method

.method private final releaseIconSlot()V
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->reservesIconSlot:Z

    .line 3
    .line 4
    new-instance v0, Lsl1;

    .line 5
    .line 6
    const/4 v1, 0x2

    .line 7
    invoke-direct {v0, p0, v1}, Lsl1;-><init>(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;B)V

    .line 8
    .line 9
    .line 10
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->withHosts(Lkotlin/jvm/functions/Function1;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method private static final releaseIconSlot$lambda$0(Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;Ljava/util/List;)Ln13;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/util/ArrayList;

    .line 5
    .line 6
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 7
    .line 8
    .line 9
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    :cond_0
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    if-eqz v1, :cond_1

    .line 18
    .line 19
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object v1

    .line 23
    move-object v2, v1

    .line 24
    check-cast v2, Landroid/view/View;

    .line 25
    .line 26
    invoke-direct {p0, v2}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->reflowIn(Landroid/view/View;)Z

    .line 27
    .line 28
    .line 29
    move-result v2

    .line 30
    if-eqz v2, :cond_0

    .line 31
    .line 32
    invoke-interface {v0, v1}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 33
    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_1
    invoke-static {v0}, Lp20;->A(Ljava/util/List;)Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object p1

    .line 40
    check-cast p1, Landroid/view/View;

    .line 41
    .line 42
    sget-object v0, Ln13;->a:Ln13;

    .line 43
    .line 44
    if-nez p1, :cond_2

    .line 45
    .line 46
    return-object v0

    .line 47
    :cond_2
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->onSlotReleased:Lsy0;

    .line 48
    .line 49
    if-eqz p0, :cond_3

    .line 50
    .line 51
    invoke-interface {p0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    return-object v0

    .line 55
    :cond_3
    instance-of p0, p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 56
    .line 57
    if-eqz p0, :cond_4

    .line 58
    .line 59
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 60
    .line 61
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->getLayoutManager()Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextLayoutManager;

    .line 62
    .line 63
    .line 64
    move-result-object p0

    .line 65
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextLayoutManager;->invalidateLayout()V

    .line 66
    .line 67
    .line 68
    goto :goto_1

    .line 69
    :cond_4
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/utils/common/EnrichedMarkdownAncestorUtilsKt;->findEnrichedMarkdownAncestor(Landroid/view/View;)Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 70
    .line 71
    .line 72
    move-result-object p0

    .line 73
    if-eqz p0, :cond_5

    .line 74
    .line 75
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->onImageLayoutChanged()V

    .line 76
    .line 77
    .line 78
    :cond_5
    :goto_1
    return-object v0
.end method

.method private final repaintIn(Landroid/view/View;)V
    .locals 3

    .line 1
    instance-of v0, p1, Landroid/widget/TextView;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    move-object v0, p1

    .line 7
    check-cast v0, Landroid/widget/TextView;

    .line 8
    .line 9
    goto :goto_0

    .line 10
    :cond_0
    move-object v0, v1

    .line 11
    :goto_0
    if-eqz v0, :cond_1

    .line 12
    .line 13
    invoke-virtual {v0}, Landroid/widget/TextView;->getText()Ljava/lang/CharSequence;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    goto :goto_1

    .line 18
    :cond_1
    move-object v0, v1

    .line 19
    :goto_1
    instance-of v2, v0, Landroid/text/Spannable;

    .line 20
    .line 21
    if-eqz v2, :cond_2

    .line 22
    .line 23
    move-object v1, v0

    .line 24
    check-cast v1, Landroid/text/Spannable;

    .line 25
    .line 26
    :cond_2
    if-eqz v1, :cond_3

    .line 27
    .line 28
    invoke-static {v1, p0}, Lcom/swmansion/enriched/markdown/utils/text/view/TextViewSetupKt;->repaintSpan(Landroid/text/Spannable;Ljava/lang/Object;)V

    .line 29
    .line 30
    .line 31
    return-void

    .line 32
    :cond_3
    invoke-virtual {p1}, Landroid/view/View;->invalidate()V

    .line 33
    .line 34
    .line 35
    return-void
.end method

.method private final startsPill(Ljava/lang/CharSequence;I)Z
    .locals 1

    .line 1
    instance-of v0, p1, Landroid/text/Spanned;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    check-cast p1, Landroid/text/Spanned;

    .line 6
    .line 7
    goto :goto_0

    .line 8
    :cond_0
    const/4 p1, 0x0

    .line 9
    :goto_0
    if-eqz p1, :cond_1

    .line 10
    .line 11
    invoke-interface {p1, p0}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    goto :goto_1

    .line 16
    :cond_1
    const/4 p0, -0x1

    .line 17
    :goto_1
    if-ltz p0, :cond_2

    .line 18
    .line 19
    if-le p2, p0, :cond_2

    .line 20
    .line 21
    const/4 p0, 0x0

    .line 22
    return p0

    .line 23
    :cond_2
    const/4 p0, 0x1

    .line 24
    return p0
.end method

.method private final width(Landroid/graphics/Paint;)F
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->reservesIconSlot:Z

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    iget v0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->fontSize:F

    .line 7
    .line 8
    const/high16 v2, 0x3fa00000    # 1.25f

    .line 9
    .line 10
    mul-float/2addr v0, v2

    .line 11
    goto :goto_0

    .line 12
    :cond_0
    move v0, v1

    .line 13
    :goto_0
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->label:Ljava/lang/String;

    .line 14
    .line 15
    invoke-virtual {p1, v2}, Landroid/graphics/Paint;->measureText(Ljava/lang/String;)F

    .line 16
    .line 17
    .line 18
    move-result p1

    .line 19
    add-float/2addr p1, v0

    .line 20
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 21
    .line 22
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->getPaddingHorizontal()F

    .line 23
    .line 24
    .line 25
    move-result v0

    .line 26
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 27
    .line 28
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->getBorderWidth()F

    .line 29
    .line 30
    .line 31
    move-result v2

    .line 32
    add-float/2addr v2, v0

    .line 33
    const/high16 v0, 0x40000000    # 2.0f

    .line 34
    .line 35
    mul-float/2addr v2, v0

    .line 36
    add-float/2addr v2, p1

    .line 37
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->getState()Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;

    .line 38
    .line 39
    .line 40
    move-result-object p1

    .line 41
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;->getAvailableWidth()F

    .line 42
    .line 43
    .line 44
    move-result p1

    .line 45
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 46
    .line 47
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->getMaxWidth()F

    .line 48
    .line 49
    .line 50
    move-result v0

    .line 51
    cmpl-float v0, v0, v1

    .line 52
    .line 53
    if-lez v0, :cond_1

    .line 54
    .line 55
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 56
    .line 57
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->getMaxWidth()F

    .line 58
    .line 59
    .line 60
    move-result p0

    .line 61
    invoke-static {p1, p0}, Ljava/lang/Math;->min(FF)F

    .line 62
    .line 63
    .line 64
    move-result p1

    .line 65
    :cond_1
    float-to-double v0, v2

    .line 66
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 67
    .line 68
    .line 69
    move-result-wide v0

    .line 70
    double-to-float p0, v0

    .line 71
    invoke-static {p0, p1}, Ljava/lang/Math;->min(FF)F

    .line 72
    .line 73
    .line 74
    move-result p0

    .line 75
    const/high16 p1, 0x3f800000    # 1.0f

    .line 76
    .line 77
    cmpg-float v0, p0, p1

    .line 78
    .line 79
    if-gez v0, :cond_2

    .line 80
    .line 81
    return p1

    .line 82
    :cond_2
    return p0
.end method

.method private final withHosts(Lkotlin/jvm/functions/Function1;)V
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->views:Ljava/util/ArrayList;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->views:Ljava/util/ArrayList;

    .line 5
    .line 6
    new-instance v2, Ljava/util/ArrayList;

    .line 7
    .line 8
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 9
    .line 10
    .line 11
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 12
    .line 13
    .line 14
    move-result v3

    .line 15
    const/4 v4, 0x0

    .line 16
    :cond_0
    :goto_0
    if-ge v4, v3, :cond_1

    .line 17
    .line 18
    invoke-virtual {v1, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v5

    .line 22
    add-int/lit8 v4, v4, 0x1

    .line 23
    .line 24
    check-cast v5, Ljava/lang/ref/WeakReference;

    .line 25
    .line 26
    invoke-virtual {v5}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object v5

    .line 30
    check-cast v5, Landroid/view/View;

    .line 31
    .line 32
    if-eqz v5, :cond_0

    .line 33
    .line 34
    invoke-virtual {v2, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 35
    .line 36
    .line 37
    goto :goto_0

    .line 38
    :cond_1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->views:Ljava/util/ArrayList;

    .line 39
    .line 40
    invoke-virtual {p0}, Ljava/util/ArrayList;->clear()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 41
    .line 42
    .line 43
    monitor-exit v0

    .line 44
    invoke-virtual {v2}, Ljava/util/ArrayList;->isEmpty()Z

    .line 45
    .line 46
    .line 47
    move-result p0

    .line 48
    if-eqz p0, :cond_2

    .line 49
    .line 50
    return-void

    .line 51
    :cond_2
    invoke-static {}, Landroid/os/Looper;->myLooper()Landroid/os/Looper;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 56
    .line 57
    .line 58
    move-result-object v0

    .line 59
    invoke-static {p0, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 60
    .line 61
    .line 62
    move-result p0

    .line 63
    if-eqz p0, :cond_3

    .line 64
    .line 65
    invoke-interface {p1, v2}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    return-void

    .line 69
    :cond_3
    invoke-static {v2}, Lp20;->y(Ljava/util/List;)Ljava/lang/Object;

    .line 70
    .line 71
    .line 72
    move-result-object p0

    .line 73
    check-cast p0, Landroid/view/View;

    .line 74
    .line 75
    new-instance v0, Lpl0;

    .line 76
    .line 77
    const/16 v1, 0x10

    .line 78
    .line 79
    invoke-direct {v0, p1, v2, v1}, Lpl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 80
    .line 81
    .line 82
    invoke-virtual {p0, v0}, Landroid/view/View;->post(Ljava/lang/Runnable;)Z

    .line 83
    .line 84
    .line 85
    return-void

    .line 86
    :catchall_0
    move-exception p0

    .line 87
    monitor-exit v0

    .line 88
    throw p0
.end method

.method private static final withHosts$lambda$1(Lkotlin/jvm/functions/Function1;Ljava/util/List;)V
    .locals 0

    .line 1
    invoke-interface {p0, p1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public draw(Landroid/graphics/Canvas;Ljava/lang/CharSequence;IIFIIILandroid/graphics/Paint;)V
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
    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    instance-of p6, p2, Landroid/text/Spanned;

    .line 11
    .line 12
    if-eqz p6, :cond_0

    .line 13
    .line 14
    move-object p6, p2

    .line 15
    check-cast p6, Landroid/text/Spanned;

    .line 16
    .line 17
    invoke-static {p6, p3, p4}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawUtilsKt;->isConcealedBySpoiler(Landroid/text/Spanned;II)Z

    .line 18
    .line 19
    .line 20
    move-result p4

    .line 21
    if-nez p4, :cond_1

    .line 22
    .line 23
    :cond_0
    invoke-direct {p0, p2, p3}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->startsPill(Ljava/lang/CharSequence;I)Z

    .line 24
    .line 25
    .line 26
    move-result p2

    .line 27
    if-nez p2, :cond_2

    .line 28
    .line 29
    :cond_1
    return-void

    .line 30
    :cond_2
    sget-object p2, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->drawLabelPaint:Landroid/text/TextPaint;

    .line 31
    .line 32
    invoke-direct {p0, p2, p9}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->applyLabelStyle(Landroid/text/TextPaint;Landroid/graphics/Paint;)Landroid/text/TextPaint;

    .line 33
    .line 34
    .line 35
    move-result-object p2

    .line 36
    sget-object p3, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->drawMetrics:Landroid/graphics/Paint$FontMetrics;

    .line 37
    .line 38
    invoke-virtual {p2, p3}, Landroid/graphics/Paint;->getFontMetrics(Landroid/graphics/Paint$FontMetrics;)F

    .line 39
    .line 40
    .line 41
    iget-object p4, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 42
    .line 43
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->getPaddingVertical()F

    .line 44
    .line 45
    .line 46
    move-result p4

    .line 47
    iget-object p6, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 48
    .line 49
    invoke-virtual {p6}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->getBorderWidth()F

    .line 50
    .line 51
    .line 52
    move-result p6

    .line 53
    add-float/2addr p6, p4

    .line 54
    iget-object p4, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->uiState:Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;

    .line 55
    .line 56
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;->getReservedWidth()I

    .line 57
    .line 58
    .line 59
    move-result p4

    .line 60
    if-lez p4, :cond_3

    .line 61
    .line 62
    int-to-float p4, p4

    .line 63
    goto :goto_0

    .line 64
    :cond_3
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->width(Landroid/graphics/Paint;)F

    .line 65
    .line 66
    .line 67
    move-result p4

    .line 68
    :goto_0
    sget-object p8, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->rect:Landroid/graphics/RectF;

    .line 69
    .line 70
    int-to-float p7, p7

    .line 71
    iget p9, p3, Landroid/graphics/Paint$FontMetrics;->ascent:F

    .line 72
    .line 73
    add-float/2addr p9, p7

    .line 74
    sub-float/2addr p9, p6

    .line 75
    add-float/2addr p4, p5

    .line 76
    iget v0, p3, Landroid/graphics/Paint$FontMetrics;->descent:F

    .line 77
    .line 78
    add-float/2addr v0, p7

    .line 79
    add-float/2addr v0, p6

    .line 80
    invoke-virtual {p8, p5, p9, p4, v0}, Landroid/graphics/RectF;->set(FFFF)V

    .line 81
    .line 82
    .line 83
    sget-object p4, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->shapePaint:Landroid/graphics/Paint;

    .line 84
    .line 85
    sget-object p6, Landroid/graphics/Paint$Style;->FILL:Landroid/graphics/Paint$Style;

    .line 86
    .line 87
    invoke-virtual {p4, p6}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 88
    .line 89
    .line 90
    iget-object p6, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->variant:Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;

    .line 91
    .line 92
    invoke-virtual {p6}, Lcom/swmansion/enriched/markdown/styles/LinkVariantEntry;->getBackgroundColor()I

    .line 93
    .line 94
    .line 95
    move-result p6

    .line 96
    invoke-virtual {p4, p6}, Landroid/graphics/Paint;->setColor(I)V

    .line 97
    .line 98
    .line 99
    iget-object p6, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 100
    .line 101
    invoke-virtual {p6}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->getBorderRadius()F

    .line 102
    .line 103
    .line 104
    move-result p6

    .line 105
    iget-object p9, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 106
    .line 107
    invoke-virtual {p9}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->getBorderRadius()F

    .line 108
    .line 109
    .line 110
    move-result p9

    .line 111
    invoke-virtual {p1, p8, p6, p9, p4}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V

    .line 112
    .line 113
    .line 114
    iget-object p6, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 115
    .line 116
    invoke-virtual {p6}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->getBorderWidth()F

    .line 117
    .line 118
    .line 119
    move-result p6

    .line 120
    const/4 p9, 0x0

    .line 121
    cmpl-float p6, p6, p9

    .line 122
    .line 123
    const/high16 v0, 0x40000000    # 2.0f

    .line 124
    .line 125
    if-lez p6, :cond_4

    .line 126
    .line 127
    iget-object p6, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 128
    .line 129
    invoke-virtual {p6}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->getBorderColor()I

    .line 130
    .line 131
    .line 132
    move-result p6

    .line 133
    invoke-virtual {p4, p6}, Landroid/graphics/Paint;->setColor(I)V

    .line 134
    .line 135
    .line 136
    sget-object p6, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;

    .line 137
    .line 138
    invoke-virtual {p4, p6}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 139
    .line 140
    .line 141
    iget-object p6, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 142
    .line 143
    invoke-virtual {p6}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->getBorderWidth()F

    .line 144
    .line 145
    .line 146
    move-result p6

    .line 147
    invoke-virtual {p4, p6}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 148
    .line 149
    .line 150
    sget-object p6, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->innerRect:Landroid/graphics/RectF;

    .line 151
    .line 152
    invoke-virtual {p6, p8}, Landroid/graphics/RectF;->set(Landroid/graphics/RectF;)V

    .line 153
    .line 154
    .line 155
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 156
    .line 157
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->getBorderWidth()F

    .line 158
    .line 159
    .line 160
    move-result v1

    .line 161
    div-float/2addr v1, v0

    .line 162
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 163
    .line 164
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->getBorderWidth()F

    .line 165
    .line 166
    .line 167
    move-result v2

    .line 168
    div-float/2addr v2, v0

    .line 169
    invoke-virtual {p6, v1, v2}, Landroid/graphics/RectF;->inset(FF)V

    .line 170
    .line 171
    .line 172
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 173
    .line 174
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->getBorderRadius()F

    .line 175
    .line 176
    .line 177
    move-result v1

    .line 178
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 179
    .line 180
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->getBorderRadius()F

    .line 181
    .line 182
    .line 183
    move-result v2

    .line 184
    invoke-virtual {p1, p6, v1, v2, p4}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V

    .line 185
    .line 186
    .line 187
    :cond_4
    invoke-virtual {p1}, Landroid/graphics/Canvas;->save()I

    .line 188
    .line 189
    .line 190
    move-result p4

    .line 191
    invoke-virtual {p1, p8}, Landroid/graphics/Canvas;->clipRect(Landroid/graphics/RectF;)Z

    .line 192
    .line 193
    .line 194
    iget-object p6, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 195
    .line 196
    invoke-virtual {p6}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->getPaddingHorizontal()F

    .line 197
    .line 198
    .line 199
    move-result p6

    .line 200
    add-float/2addr p6, p5

    .line 201
    iget-object p5, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 202
    .line 203
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->getBorderWidth()F

    .line 204
    .line 205
    .line 206
    move-result p5

    .line 207
    add-float/2addr p5, p6

    .line 208
    iget p6, p8, Landroid/graphics/RectF;->right:F

    .line 209
    .line 210
    iget-object p8, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 211
    .line 212
    invoke-virtual {p8}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->getPaddingHorizontal()F

    .line 213
    .line 214
    .line 215
    move-result p8

    .line 216
    sub-float/2addr p6, p8

    .line 217
    iget-object p8, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 218
    .line 219
    invoke-virtual {p8}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->getBorderWidth()F

    .line 220
    .line 221
    .line 222
    move-result p8

    .line 223
    sub-float/2addr p6, p8

    .line 224
    iget-boolean p8, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->reservesIconSlot:Z

    .line 225
    .line 226
    if-eqz p8, :cond_6

    .line 227
    .line 228
    sub-float p8, p6, p5

    .line 229
    .line 230
    iget v1, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->fontSize:F

    .line 231
    .line 232
    cmpl-float p8, p8, v1

    .line 233
    .line 234
    if-ltz p8, :cond_6

    .line 235
    .line 236
    iget-object p8, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->icon:Landroid/graphics/Bitmap;

    .line 237
    .line 238
    if-eqz p8, :cond_5

    .line 239
    .line 240
    iget v1, p3, Landroid/graphics/Paint$FontMetrics;->ascent:F

    .line 241
    .line 242
    iget p3, p3, Landroid/graphics/Paint$FontMetrics;->descent:F

    .line 243
    .line 244
    add-float/2addr v1, p3

    .line 245
    iget p3, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->fontSize:F

    .line 246
    .line 247
    sub-float/2addr v1, p3

    .line 248
    div-float/2addr v1, v0

    .line 249
    add-float/2addr v1, p7

    .line 250
    invoke-virtual {p8}, Landroid/graphics/Bitmap;->getWidth()I

    .line 251
    .line 252
    .line 253
    move-result v2

    .line 254
    invoke-virtual {p8}, Landroid/graphics/Bitmap;->getHeight()I

    .line 255
    .line 256
    .line 257
    move-result v3

    .line 258
    invoke-static {v2, v3}, Ljava/lang/Math;->max(II)I

    .line 259
    .line 260
    .line 261
    move-result v2

    .line 262
    int-to-float v2, v2

    .line 263
    div-float/2addr p3, v2

    .line 264
    sget-object v2, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->innerRect:Landroid/graphics/RectF;

    .line 265
    .line 266
    invoke-virtual {p8}, Landroid/graphics/Bitmap;->getWidth()I

    .line 267
    .line 268
    .line 269
    move-result v3

    .line 270
    int-to-float v3, v3

    .line 271
    mul-float/2addr v3, p3

    .line 272
    add-float/2addr v3, p5

    .line 273
    invoke-virtual {p8}, Landroid/graphics/Bitmap;->getHeight()I

    .line 274
    .line 275
    .line 276
    move-result v4

    .line 277
    int-to-float v4, v4

    .line 278
    mul-float/2addr v4, p3

    .line 279
    add-float/2addr v4, v1

    .line 280
    invoke-virtual {v2, p5, v1, v3, v4}, Landroid/graphics/RectF;->set(FFFF)V

    .line 281
    .line 282
    .line 283
    iget p3, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->fontSize:F

    .line 284
    .line 285
    invoke-virtual {v2}, Landroid/graphics/RectF;->width()F

    .line 286
    .line 287
    .line 288
    move-result v1

    .line 289
    sub-float/2addr p3, v1

    .line 290
    div-float/2addr p3, v0

    .line 291
    iget v1, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->fontSize:F

    .line 292
    .line 293
    invoke-virtual {v2}, Landroid/graphics/RectF;->height()F

    .line 294
    .line 295
    .line 296
    move-result v3

    .line 297
    sub-float/2addr v1, v3

    .line 298
    div-float/2addr v1, v0

    .line 299
    invoke-virtual {v2, p3, v1}, Landroid/graphics/RectF;->offset(FF)V

    .line 300
    .line 301
    .line 302
    sget-object p3, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->iconPaint:Landroid/graphics/Paint;

    .line 303
    .line 304
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->iconTint:Landroid/graphics/ColorFilter;

    .line 305
    .line 306
    invoke-virtual {p3, v0}, Landroid/graphics/Paint;->setColorFilter(Landroid/graphics/ColorFilter;)Landroid/graphics/ColorFilter;

    .line 307
    .line 308
    .line 309
    const/4 v0, 0x0

    .line 310
    invoke-virtual {p1, p8, v0, v2, p3}, Landroid/graphics/Canvas;->drawBitmap(Landroid/graphics/Bitmap;Landroid/graphics/Rect;Landroid/graphics/RectF;Landroid/graphics/Paint;)V

    .line 311
    .line 312
    .line 313
    :cond_5
    iget p3, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->fontSize:F

    .line 314
    .line 315
    const/high16 p8, 0x3fa00000    # 1.25f

    .line 316
    .line 317
    mul-float/2addr p3, p8

    .line 318
    add-float/2addr p5, p3

    .line 319
    :cond_6
    sub-float/2addr p6, p5

    .line 320
    invoke-static {p9, p6}, Ljava/lang/Math;->max(FF)F

    .line 321
    .line 322
    .line 323
    move-result p3

    .line 324
    invoke-direct {p0, p2, p3}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->displayedLabel(Landroid/text/TextPaint;F)Ljava/lang/String;

    .line 325
    .line 326
    .line 327
    move-result-object p0

    .line 328
    invoke-virtual {p1, p0, p5, p7, p2}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    .line 329
    .line 330
    .line 331
    invoke-virtual {p1, p4}, Landroid/graphics/Canvas;->restoreToCount(I)V

    .line 332
    .line 333
    .line 334
    return-void
.end method

.method public final getAccessibilityText()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->accessibilityText:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLineHeight()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->lineHeight:F

    .line 2
    .line 3
    return p0
.end method

.method public getSize(Landroid/graphics/Paint;Ljava/lang/CharSequence;IILandroid/graphics/Paint$FontMetricsInt;)I
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0, p2, p3}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->startsPill(Ljava/lang/CharSequence;I)Z

    .line 8
    .line 9
    .line 10
    move-result p2

    .line 11
    if-nez p2, :cond_0

    .line 12
    .line 13
    const/4 p0, 0x0

    .line 14
    return p0

    .line 15
    :cond_0
    new-instance p2, Landroid/text/TextPaint;

    .line 16
    .line 17
    invoke-direct {p2}, Landroid/text/TextPaint;-><init>()V

    .line 18
    .line 19
    .line 20
    invoke-direct {p0, p2, p1}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->applyLabelStyle(Landroid/text/TextPaint;Landroid/graphics/Paint;)Landroid/text/TextPaint;

    .line 21
    .line 22
    .line 23
    move-result-object p1

    .line 24
    invoke-virtual {p1}, Landroid/graphics/Paint;->getFontMetricsInt()Landroid/graphics/Paint$FontMetricsInt;

    .line 25
    .line 26
    .line 27
    move-result-object p2

    .line 28
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 29
    .line 30
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->getPaddingVertical()F

    .line 31
    .line 32
    .line 33
    move-result p3

    .line 34
    iget-object p4, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->pill:Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;

    .line 35
    .line 36
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/styles/LinkPillStyle;->getBorderWidth()F

    .line 37
    .line 38
    .line 39
    move-result p4

    .line 40
    add-float/2addr p4, p3

    .line 41
    float-to-double p3, p4

    .line 42
    invoke-static {p3, p4}, Ljava/lang/Math;->ceil(D)D

    .line 43
    .line 44
    .line 45
    move-result-wide p3

    .line 46
    double-to-float p3, p3

    .line 47
    float-to-int p3, p3

    .line 48
    if-eqz p5, :cond_1

    .line 49
    .line 50
    iget p4, p5, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 51
    .line 52
    iget v0, p2, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 53
    .line 54
    sub-int/2addr v0, p3

    .line 55
    invoke-static {p4, v0}, Ljava/lang/Math;->min(II)I

    .line 56
    .line 57
    .line 58
    move-result p4

    .line 59
    iput p4, p5, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 60
    .line 61
    iget p4, p5, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 62
    .line 63
    iget p2, p2, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 64
    .line 65
    add-int/2addr p2, p3

    .line 66
    invoke-static {p4, p2}, Ljava/lang/Math;->max(II)I

    .line 67
    .line 68
    .line 69
    move-result p2

    .line 70
    iput p2, p5, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 71
    .line 72
    iget p2, p5, Landroid/graphics/Paint$FontMetricsInt;->top:I

    .line 73
    .line 74
    iget p3, p5, Landroid/graphics/Paint$FontMetricsInt;->ascent:I

    .line 75
    .line 76
    invoke-static {p2, p3}, Ljava/lang/Math;->min(II)I

    .line 77
    .line 78
    .line 79
    move-result p2

    .line 80
    iput p2, p5, Landroid/graphics/Paint$FontMetricsInt;->top:I

    .line 81
    .line 82
    iget p2, p5, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 83
    .line 84
    iget p3, p5, Landroid/graphics/Paint$FontMetricsInt;->descent:I

    .line 85
    .line 86
    invoke-static {p2, p3}, Ljava/lang/Math;->max(II)I

    .line 87
    .line 88
    .line 89
    move-result p2

    .line 90
    iput p2, p5, Landroid/graphics/Paint$FontMetricsInt;->bottom:I

    .line 91
    .line 92
    :cond_1
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->width(Landroid/graphics/Paint;)F

    .line 93
    .line 94
    .line 95
    move-result p1

    .line 96
    float-to-double p1, p1

    .line 97
    invoke-static {p1, p2}, Ljava/lang/Math;->ceil(D)D

    .line 98
    .line 99
    .line 100
    move-result-wide p1

    .line 101
    double-to-float p1, p1

    .line 102
    float-to-int p1, p1

    .line 103
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->getState()Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;

    .line 104
    .line 105
    .line 106
    move-result-object p0

    .line 107
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;->setReservedWidth(I)V

    .line 108
    .line 109
    .line 110
    return p1
.end method

.method public final prepareForMeasurement(I)Z
    .locals 2

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ge p1, v0, :cond_0

    .line 3
    .line 4
    move p1, v0

    .line 5
    :cond_0
    int-to-float p1, p1

    .line 6
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->getState()Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;->getAvailableWidth()F

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    cmpg-float v1, v1, p1

    .line 15
    .line 16
    if-nez v1, :cond_1

    .line 17
    .line 18
    const/4 p0, 0x0

    .line 19
    return p0

    .line 20
    :cond_1
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;->setAvailableWidth(F)V

    .line 21
    .line 22
    .line 23
    return v0
.end method

.method public final registerView(Landroid/view/View;Lsy0;)V
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/view/View;",
            "Lsy0;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->reservesIconSlot:Z

    .line 5
    .line 6
    if-eqz v0, :cond_3

    .line 7
    .line 8
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->icon:Landroid/graphics/Bitmap;

    .line 9
    .line 10
    if-nez v0, :cond_3

    .line 11
    .line 12
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->onSlotReleased:Lsy0;

    .line 13
    .line 14
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->views:Ljava/util/ArrayList;

    .line 15
    .line 16
    monitor-enter p2

    .line 17
    :try_start_0
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->views:Ljava/util/ArrayList;

    .line 18
    .line 19
    new-instance v1, Lcf1;

    .line 20
    .line 21
    const/4 v2, 0x5

    .line 22
    invoke-direct {v1, v2}, Lcf1;-><init>(B)V

    .line 23
    .line 24
    .line 25
    invoke-static {v0, v1}, Lv20;->r(Ljava/util/List;Lkotlin/jvm/functions/Function1;)V

    .line 26
    .line 27
    .line 28
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->views:Ljava/util/ArrayList;

    .line 29
    .line 30
    if-eqz v0, :cond_0

    .line 31
    .line 32
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 33
    .line 34
    .line 35
    move-result v1

    .line 36
    if-nez v1, :cond_2

    .line 37
    .line 38
    :cond_0
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 39
    .line 40
    .line 41
    move-result v1

    .line 42
    const/4 v2, 0x0

    .line 43
    :cond_1
    if-ge v2, v1, :cond_2

    .line 44
    .line 45
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    move-result-object v3

    .line 49
    add-int/lit8 v2, v2, 0x1

    .line 50
    .line 51
    check-cast v3, Ljava/lang/ref/WeakReference;

    .line 52
    .line 53
    invoke-virtual {v3}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 54
    .line 55
    .line 56
    move-result-object v3

    .line 57
    if-ne v3, p1, :cond_1

    .line 58
    .line 59
    goto :goto_0

    .line 60
    :cond_2
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->views:Ljava/util/ArrayList;

    .line 61
    .line 62
    new-instance v0, Ljava/lang/ref/WeakReference;

    .line 63
    .line 64
    invoke-direct {v0, p1}, Ljava/lang/ref/WeakReference;-><init>(Ljava/lang/Object;)V

    .line 65
    .line 66
    .line 67
    invoke-virtual {p0, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 68
    .line 69
    .line 70
    :goto_0
    monitor-exit p2

    .line 71
    return-void

    .line 72
    :catchall_0
    move-exception p0

    .line 73
    monitor-exit p2

    .line 74
    throw p0

    .line 75
    :cond_3
    return-void
.end method

.method public final resolveLeadingMargin(Landroid/text/Spanned;II)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-class v0, Landroid/text/style/LeadingMarginSpan;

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
    const/4 p3, 0x0

    .line 15
    move v0, p3

    .line 16
    move v1, v0

    .line 17
    :goto_0
    if-ge v0, p2, :cond_0

    .line 18
    .line 19
    aget-object v2, p1, v0

    .line 20
    .line 21
    check-cast v2, Landroid/text/style/LeadingMarginSpan;

    .line 22
    .line 23
    const/4 v3, 0x1

    .line 24
    invoke-interface {v2, v3}, Landroid/text/style/LeadingMarginSpan;->getLeadingMargin(Z)I

    .line 25
    .line 26
    .line 27
    move-result v3

    .line 28
    invoke-interface {v2, p3}, Landroid/text/style/LeadingMarginSpan;->getLeadingMargin(Z)I

    .line 29
    .line 30
    .line 31
    move-result v2

    .line 32
    invoke-static {v3, v2}, Ljava/lang/Math;->max(II)I

    .line 33
    .line 34
    .line 35
    move-result v2

    .line 36
    add-int/2addr v1, v2

    .line 37
    add-int/lit8 v0, v0, 0x1

    .line 38
    .line 39
    goto :goto_0

    .line 40
    :cond_0
    iput v1, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->leadingMargin:I

    .line 41
    .line 42
    return-void
.end method
