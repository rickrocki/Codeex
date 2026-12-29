.class Lcom/horcrux/svg/TSpanView;
.super Lcom/horcrux/svg/TextView;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field private static final FONTS:Ljava/lang/String; = "fonts/"

.field private static final OTF:Ljava/lang/String; = ".otf"

.field private static final TTF:Ljava/lang/String; = ".ttf"

.field static final additionalLigatures:Ljava/lang/String; = "\'hlig\', \'cala\', "

.field static final defaultFeatures:Ljava/lang/String; = "\'rlig\', \'liga\', \'clig\', \'calt\', \'locl\', \'ccmp\', \'mark\', \'mkmk\',\'kern\', "

.field static final disableDiscretionaryLigatures:Ljava/lang/String; = "\'liga\' 0, \'clig\' 0, \'dlig\' 0, \'hlig\' 0, \'cala\' 0, "

.field static final fontWeightTag:Ljava/lang/String; = "\'wght\' "

.field private static final radToDeg:D = 57.29577951308232

.field static final requiredFontFeatures:Ljava/lang/String; = "\'rlig\', \'liga\', \'clig\', \'calt\', \'locl\', \'ccmp\', \'mark\', \'mkmk\',"

.field private static final tau:D = 6.283185307179586


# instance fields
.field private final assets:Landroid/content/res/AssetManager;

.field private final emoji:Ljava/util/ArrayList;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/ArrayList<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private final emojiTransforms:Ljava/util/ArrayList;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/ArrayList<",
            "Landroid/graphics/Matrix;",
            ">;"
        }
    .end annotation
.end field

.field private mCachedPath:Landroid/graphics/Path;

.field mContent:Ljava/lang/String;

.field private textPath:Lcom/horcrux/svg/TextPathView;


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReactContext;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/horcrux/svg/TextView;-><init>(Lcom/facebook/react/bridge/ReactContext;)V

    .line 2
    .line 3
    .line 4
    new-instance p1, Ljava/util/ArrayList;

    .line 5
    .line 6
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object p1, p0, Lcom/horcrux/svg/TSpanView;->emoji:Ljava/util/ArrayList;

    .line 10
    .line 11
    new-instance p1, Ljava/util/ArrayList;

    .line 12
    .line 13
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lcom/horcrux/svg/TSpanView;->emojiTransforms:Ljava/util/ArrayList;

    .line 17
    .line 18
    iget-object p1, p0, Lcom/horcrux/svg/VirtualView;->mContext:Lcom/facebook/react/bridge/ReactContext;

    .line 19
    .line 20
    invoke-virtual {p1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 21
    .line 22
    .line 23
    move-result-object p1

    .line 24
    invoke-virtual {p1}, Landroid/content/res/Resources;->getAssets()Landroid/content/res/AssetManager;

    .line 25
    .line 26
    .line 27
    move-result-object p1

    .line 28
    iput-object p1, p0, Lcom/horcrux/svg/TSpanView;->assets:Landroid/content/res/AssetManager;

    .line 29
    .line 30
    return-void
.end method

.method private applySpacingAndFeatures(Landroid/graphics/Paint;Lcom/horcrux/svg/FontData;)V
    .locals 6

    .line 1
    iget-wide v0, p2, Lcom/horcrux/svg/FontData;->letterSpacing:D

    .line 2
    .line 3
    iget-wide v2, p2, Lcom/horcrux/svg/FontData;->fontSize:D

    .line 4
    .line 5
    iget p0, p0, Lcom/horcrux/svg/VirtualView;->mScale:F

    .line 6
    .line 7
    float-to-double v4, p0

    .line 8
    mul-double/2addr v2, v4

    .line 9
    div-double v2, v0, v2

    .line 10
    .line 11
    double-to-float p0, v2

    .line 12
    invoke-virtual {p1, p0}, Landroid/graphics/Paint;->setLetterSpacing(F)V

    .line 13
    .line 14
    .line 15
    const-wide/16 v2, 0x0

    .line 16
    .line 17
    cmpl-double p0, v0, v2

    .line 18
    .line 19
    if-nez p0, :cond_0

    .line 20
    .line 21
    iget-object p0, p2, Lcom/horcrux/svg/FontData;->fontVariantLigatures:Lcom/horcrux/svg/TextProperties$FontVariantLigatures;

    .line 22
    .line 23
    sget-object v0, Lcom/horcrux/svg/TextProperties$FontVariantLigatures;->normal:Lcom/horcrux/svg/TextProperties$FontVariantLigatures;

    .line 24
    .line 25
    if-ne p0, v0, :cond_0

    .line 26
    .line 27
    new-instance p0, Ljava/lang/StringBuilder;

    .line 28
    .line 29
    const-string v0, "\'rlig\', \'liga\', \'clig\', \'calt\', \'locl\', \'ccmp\', \'mark\', \'mkmk\',\'kern\', \'hlig\', \'cala\', "

    .line 30
    .line 31
    invoke-direct {p0, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    iget-object v0, p2, Lcom/horcrux/svg/FontData;->fontFeatureSettings:Ljava/lang/String;

    .line 35
    .line 36
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    invoke-virtual {p1, p0}, Landroid/graphics/Paint;->setFontFeatureSettings(Ljava/lang/String;)V

    .line 44
    .line 45
    .line 46
    goto :goto_0

    .line 47
    :cond_0
    new-instance p0, Ljava/lang/StringBuilder;

    .line 48
    .line 49
    const-string v0, "\'rlig\', \'liga\', \'clig\', \'calt\', \'locl\', \'ccmp\', \'mark\', \'mkmk\',\'kern\', \'liga\' 0, \'clig\' 0, \'dlig\' 0, \'hlig\' 0, \'cala\' 0, "

    .line 50
    .line 51
    invoke-direct {p0, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    iget-object v0, p2, Lcom/horcrux/svg/FontData;->fontFeatureSettings:Ljava/lang/String;

    .line 55
    .line 56
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 57
    .line 58
    .line 59
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 60
    .line 61
    .line 62
    move-result-object p0

    .line 63
    invoke-virtual {p1, p0}, Landroid/graphics/Paint;->setFontFeatureSettings(Ljava/lang/String;)V

    .line 64
    .line 65
    .line 66
    :goto_0
    sget p0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 67
    .line 68
    const/16 v0, 0x1a

    .line 69
    .line 70
    if-lt p0, v0, :cond_1

    .line 71
    .line 72
    new-instance p0, Ljava/lang/StringBuilder;

    .line 73
    .line 74
    const-string v0, "\'wght\' "

    .line 75
    .line 76
    invoke-direct {p0, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 77
    .line 78
    .line 79
    iget v0, p2, Lcom/horcrux/svg/FontData;->absoluteFontWeight:I

    .line 80
    .line 81
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 82
    .line 83
    .line 84
    iget-object p2, p2, Lcom/horcrux/svg/FontData;->fontVariationSettings:Ljava/lang/String;

    .line 85
    .line 86
    invoke-virtual {p0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 87
    .line 88
    .line 89
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 90
    .line 91
    .line 92
    move-result-object p0

    .line 93
    invoke-static {p1, p0}, Lta2;->C(Landroid/graphics/Paint;Ljava/lang/String;)V

    .line 94
    .line 95
    .line 96
    :cond_1
    return-void
.end method

.method private applyTextPropertiesToPaint(Landroid/graphics/Paint;Lcom/horcrux/svg/FontData;)V
    .locals 10

    .line 1
    iget-object v0, p2, Lcom/horcrux/svg/FontData;->fontWeight:Lcom/horcrux/svg/TextProperties$FontWeight;

    .line 2
    .line 3
    sget-object v1, Lcom/horcrux/svg/TextProperties$FontWeight;->Bold:Lcom/horcrux/svg/TextProperties$FontWeight;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    const/4 v3, 0x1

    .line 7
    if-eq v0, v1, :cond_0

    .line 8
    .line 9
    iget v0, p2, Lcom/horcrux/svg/FontData;->absoluteFontWeight:I

    .line 10
    .line 11
    const/16 v1, 0x226

    .line 12
    .line 13
    if-ge v0, v1, :cond_0

    .line 14
    .line 15
    move v0, v2

    .line 16
    goto :goto_0

    .line 17
    :cond_0
    move v0, v3

    .line 18
    :goto_0
    iget-object v1, p2, Lcom/horcrux/svg/FontData;->fontStyle:Lcom/horcrux/svg/TextProperties$FontStyle;

    .line 19
    .line 20
    sget-object v4, Lcom/horcrux/svg/TextProperties$FontStyle;->italic:Lcom/horcrux/svg/TextProperties$FontStyle;

    .line 21
    .line 22
    if-ne v1, v4, :cond_1

    .line 23
    .line 24
    move v1, v3

    .line 25
    goto :goto_1

    .line 26
    :cond_1
    move v1, v2

    .line 27
    :goto_1
    if-eqz v0, :cond_3

    .line 28
    .line 29
    if-eqz v1, :cond_2

    .line 30
    .line 31
    const/4 v2, 0x3

    .line 32
    goto :goto_2

    .line 33
    :cond_2
    move v2, v3

    .line 34
    goto :goto_2

    .line 35
    :cond_3
    if-eqz v1, :cond_4

    .line 36
    .line 37
    const/4 v2, 0x2

    .line 38
    :cond_4
    :goto_2
    iget v0, p2, Lcom/horcrux/svg/FontData;->absoluteFontWeight:I

    .line 39
    .line 40
    iget-object v4, p2, Lcom/horcrux/svg/FontData;->fontFamily:Ljava/lang/String;

    .line 41
    .line 42
    const/4 v5, 0x0

    .line 43
    if-eqz v4, :cond_6

    .line 44
    .line 45
    invoke-virtual {v4}, Ljava/lang/String;->length()I

    .line 46
    .line 47
    .line 48
    move-result v6

    .line 49
    if-lez v6, :cond_6

    .line 50
    .line 51
    const-string v6, ".otf"

    .line 52
    .line 53
    const-string v7, "fonts/"

    .line 54
    .line 55
    invoke-static {v7, v4, v6}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object v6

    .line 59
    const-string v8, ".ttf"

    .line 60
    .line 61
    invoke-static {v7, v4, v8}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object v7

    .line 65
    sget v8, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 66
    .line 67
    const/16 v9, 0x1a

    .line 68
    .line 69
    if-lt v8, v9, :cond_5

    .line 70
    .line 71
    invoke-static {}, Lta2;->k()V

    .line 72
    .line 73
    .line 74
    iget-object v5, p0, Lcom/horcrux/svg/TSpanView;->assets:Landroid/content/res/AssetManager;

    .line 75
    .line 76
    new-instance v8, Landroid/graphics/Typeface$Builder;

    .line 77
    .line 78
    invoke-direct {v8, v5, v6}, Landroid/graphics/Typeface$Builder;-><init>(Landroid/content/res/AssetManager;Ljava/lang/String;)V

    .line 79
    .line 80
    .line 81
    new-instance v5, Ljava/lang/StringBuilder;

    .line 82
    .line 83
    const-string v6, "\'wght\' "

    .line 84
    .line 85
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 86
    .line 87
    .line 88
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 89
    .line 90
    .line 91
    iget-object v9, p2, Lcom/horcrux/svg/FontData;->fontVariationSettings:Ljava/lang/String;

    .line 92
    .line 93
    invoke-virtual {v5, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 94
    .line 95
    .line 96
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 97
    .line 98
    .line 99
    move-result-object v5

    .line 100
    invoke-virtual {v8, v5}, Landroid/graphics/Typeface$Builder;->setFontVariationSettings(Ljava/lang/String;)Landroid/graphics/Typeface$Builder;

    .line 101
    .line 102
    .line 103
    invoke-virtual {v8, v0}, Landroid/graphics/Typeface$Builder;->setWeight(I)Landroid/graphics/Typeface$Builder;

    .line 104
    .line 105
    .line 106
    invoke-virtual {v8, v1}, Landroid/graphics/Typeface$Builder;->setItalic(Z)Landroid/graphics/Typeface$Builder;

    .line 107
    .line 108
    .line 109
    invoke-virtual {v8}, Landroid/graphics/Typeface$Builder;->build()Landroid/graphics/Typeface;

    .line 110
    .line 111
    .line 112
    move-result-object v5

    .line 113
    if-nez v5, :cond_6

    .line 114
    .line 115
    invoke-static {}, Lta2;->k()V

    .line 116
    .line 117
    .line 118
    iget-object v5, p0, Lcom/horcrux/svg/TSpanView;->assets:Landroid/content/res/AssetManager;

    .line 119
    .line 120
    new-instance v8, Landroid/graphics/Typeface$Builder;

    .line 121
    .line 122
    invoke-direct {v8, v5, v7}, Landroid/graphics/Typeface$Builder;-><init>(Landroid/content/res/AssetManager;Ljava/lang/String;)V

    .line 123
    .line 124
    .line 125
    new-instance v5, Ljava/lang/StringBuilder;

    .line 126
    .line 127
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 128
    .line 129
    .line 130
    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 131
    .line 132
    .line 133
    iget-object v6, p2, Lcom/horcrux/svg/FontData;->fontVariationSettings:Ljava/lang/String;

    .line 134
    .line 135
    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 136
    .line 137
    .line 138
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 139
    .line 140
    .line 141
    move-result-object v5

    .line 142
    invoke-virtual {v8, v5}, Landroid/graphics/Typeface$Builder;->setFontVariationSettings(Ljava/lang/String;)Landroid/graphics/Typeface$Builder;

    .line 143
    .line 144
    .line 145
    invoke-virtual {v8, v0}, Landroid/graphics/Typeface$Builder;->setWeight(I)Landroid/graphics/Typeface$Builder;

    .line 146
    .line 147
    .line 148
    invoke-virtual {v8, v1}, Landroid/graphics/Typeface$Builder;->setItalic(Z)Landroid/graphics/Typeface$Builder;

    .line 149
    .line 150
    .line 151
    invoke-virtual {v8}, Landroid/graphics/Typeface$Builder;->build()Landroid/graphics/Typeface;

    .line 152
    .line 153
    .line 154
    move-result-object v5

    .line 155
    goto :goto_3

    .line 156
    :cond_5
    :try_start_0
    iget-object v8, p0, Lcom/horcrux/svg/TSpanView;->assets:Landroid/content/res/AssetManager;

    .line 157
    .line 158
    invoke-static {v8, v6}, Landroid/graphics/Typeface;->createFromAsset(Landroid/content/res/AssetManager;Ljava/lang/String;)Landroid/graphics/Typeface;

    .line 159
    .line 160
    .line 161
    move-result-object v5

    .line 162
    invoke-static {v5, v2}, Landroid/graphics/Typeface;->create(Landroid/graphics/Typeface;I)Landroid/graphics/Typeface;

    .line 163
    .line 164
    .line 165
    move-result-object v5
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 166
    goto :goto_3

    .line 167
    :catch_0
    :try_start_1
    iget-object v6, p0, Lcom/horcrux/svg/TSpanView;->assets:Landroid/content/res/AssetManager;

    .line 168
    .line 169
    invoke-static {v6, v7}, Landroid/graphics/Typeface;->createFromAsset(Landroid/content/res/AssetManager;Ljava/lang/String;)Landroid/graphics/Typeface;

    .line 170
    .line 171
    .line 172
    move-result-object v5

    .line 173
    invoke-static {v5, v2}, Landroid/graphics/Typeface;->create(Landroid/graphics/Typeface;I)Landroid/graphics/Typeface;

    .line 174
    .line 175
    .line 176
    move-result-object v5
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 177
    :catch_1
    :cond_6
    :goto_3
    if-nez v5, :cond_7

    .line 178
    .line 179
    :try_start_2
    invoke-static {}, Lcom/facebook/react/views/text/ReactFontManager;->getInstance()Lcom/facebook/react/views/text/ReactFontManager;

    .line 180
    .line 181
    .line 182
    move-result-object v6

    .line 183
    iget-object v7, p0, Lcom/horcrux/svg/TSpanView;->assets:Landroid/content/res/AssetManager;

    .line 184
    .line 185
    invoke-virtual {v6, v4, v2, v7}, Lcom/facebook/react/views/text/ReactFontManager;->getTypeface(Ljava/lang/String;ILandroid/content/res/AssetManager;)Landroid/graphics/Typeface;

    .line 186
    .line 187
    .line 188
    move-result-object v5
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_2

    .line 189
    :catch_2
    :cond_7
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 190
    .line 191
    const/16 v4, 0x1c

    .line 192
    .line 193
    if-lt v2, v4, :cond_8

    .line 194
    .line 195
    invoke-static {v5, v0, v1}, Ljk;->g(Landroid/graphics/Typeface;IZ)Landroid/graphics/Typeface;

    .line 196
    .line 197
    .line 198
    move-result-object v5

    .line 199
    :cond_8
    invoke-virtual {p1, v3}, Landroid/graphics/Paint;->setLinearText(Z)V

    .line 200
    .line 201
    .line 202
    invoke-virtual {p1, v3}, Landroid/graphics/Paint;->setSubpixelText(Z)V

    .line 203
    .line 204
    .line 205
    invoke-virtual {p1, v5}, Landroid/graphics/Paint;->setTypeface(Landroid/graphics/Typeface;)Landroid/graphics/Typeface;

    .line 206
    .line 207
    .line 208
    iget-wide v0, p2, Lcom/horcrux/svg/FontData;->fontSize:D

    .line 209
    .line 210
    iget p0, p0, Lcom/horcrux/svg/VirtualView;->mScale:F

    .line 211
    .line 212
    float-to-double v2, p0

    .line 213
    mul-double/2addr v0, v2

    .line 214
    double-to-float p0, v0

    .line 215
    invoke-virtual {p1, p0}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 216
    .line 217
    .line 218
    const/4 p0, 0x0

    .line 219
    invoke-virtual {p1, p0}, Landroid/graphics/Paint;->setLetterSpacing(F)V

    .line 220
    .line 221
    .line 222
    return-void
.end method

.method private drawWrappedText(Landroid/graphics/Canvas;Landroid/graphics/Paint;)V
    .locals 13

    .line 1
    invoke-virtual {p0}, Lcom/horcrux/svg/GroupView;->getTextRootGlyphContext()Lcom/horcrux/svg/GlyphContext;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {p0}, Lcom/horcrux/svg/TextView;->pushGlyphContext()V

    .line 6
    .line 7
    .line 8
    invoke-virtual {v0}, Lcom/horcrux/svg/GlyphContext;->getFont()Lcom/horcrux/svg/FontData;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    new-instance v3, Landroid/text/TextPaint;

    .line 13
    .line 14
    invoke-direct {v3, p2}, Landroid/text/TextPaint;-><init>(Landroid/graphics/Paint;)V

    .line 15
    .line 16
    .line 17
    invoke-direct {p0, v3, v1}, Lcom/horcrux/svg/TSpanView;->applyTextPropertiesToPaint(Landroid/graphics/Paint;Lcom/horcrux/svg/FontData;)V

    .line 18
    .line 19
    .line 20
    invoke-direct {p0, v3, v1}, Lcom/horcrux/svg/TSpanView;->applySpacingAndFeatures(Landroid/graphics/Paint;Lcom/horcrux/svg/FontData;)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {v0}, Lcom/horcrux/svg/GlyphContext;->getFontSize()D

    .line 24
    .line 25
    .line 26
    move-result-wide v11

    .line 27
    sget-object p2, Lcom/horcrux/svg/TSpanView$1;->$SwitchMap$com$horcrux$svg$TextProperties$TextAnchor:[I

    .line 28
    .line 29
    iget-object v1, v1, Lcom/horcrux/svg/FontData;->textAnchor:Lcom/horcrux/svg/TextProperties$TextAnchor;

    .line 30
    .line 31
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 32
    .line 33
    .line 34
    move-result v1

    .line 35
    aget p2, p2, v1

    .line 36
    .line 37
    const/4 v1, 0x2

    .line 38
    if-eq p2, v1, :cond_1

    .line 39
    .line 40
    const/4 v1, 0x3

    .line 41
    if-eq p2, v1, :cond_0

    .line 42
    .line 43
    sget-object p2, Landroid/text/Layout$Alignment;->ALIGN_NORMAL:Landroid/text/Layout$Alignment;

    .line 44
    .line 45
    goto :goto_0

    .line 46
    :cond_0
    sget-object p2, Landroid/text/Layout$Alignment;->ALIGN_OPPOSITE:Landroid/text/Layout$Alignment;

    .line 47
    .line 48
    goto :goto_0

    .line 49
    :cond_1
    sget-object p2, Landroid/text/Layout$Alignment;->ALIGN_CENTER:Landroid/text/Layout$Alignment;

    .line 50
    .line 51
    :goto_0
    new-instance v1, Landroid/text/SpannableString;

    .line 52
    .line 53
    iget-object v2, p0, Lcom/horcrux/svg/TSpanView;->mContent:Ljava/lang/String;

    .line 54
    .line 55
    invoke-direct {v1, v2}, Landroid/text/SpannableString;-><init>(Ljava/lang/CharSequence;)V

    .line 56
    .line 57
    .line 58
    iget-object v4, p0, Lcom/horcrux/svg/TextView;->mInlineSize:Lcom/horcrux/svg/SVGLength;

    .line 59
    .line 60
    invoke-virtual {p1}, Landroid/graphics/Canvas;->getWidth()I

    .line 61
    .line 62
    .line 63
    move-result v2

    .line 64
    int-to-double v5, v2

    .line 65
    iget v2, p0, Lcom/horcrux/svg/VirtualView;->mScale:F

    .line 66
    .line 67
    float-to-double v9, v2

    .line 68
    const-wide/16 v7, 0x0

    .line 69
    .line 70
    invoke-static/range {v4 .. v12}, Lcom/horcrux/svg/PropHelper;->fromRelative(Lcom/horcrux/svg/SVGLength;DDDD)D

    .line 71
    .line 72
    .line 73
    move-result-wide v4

    .line 74
    double-to-int v7, v4

    .line 75
    const/4 v5, 0x1

    .line 76
    move-object v2, p0

    .line 77
    move-object v4, p2

    .line 78
    move-object v6, v1

    .line 79
    invoke-direct/range {v2 .. v7}, Lcom/horcrux/svg/TSpanView;->getStaticLayout(Landroid/text/TextPaint;Landroid/text/Layout$Alignment;ZLandroid/text/SpannableString;I)Landroid/text/StaticLayout;

    .line 80
    .line 81
    .line 82
    move-result-object p0

    .line 83
    const/4 p2, 0x0

    .line 84
    invoke-virtual {p0, p2}, Landroid/text/Layout;->getLineAscent(I)I

    .line 85
    .line 86
    .line 87
    move-result p2

    .line 88
    const-wide/16 v3, 0x0

    .line 89
    .line 90
    invoke-virtual {v0, v3, v4}, Lcom/horcrux/svg/GlyphContext;->nextX(D)D

    .line 91
    .line 92
    .line 93
    move-result-wide v3

    .line 94
    double-to-float v1, v3

    .line 95
    invoke-virtual {v0}, Lcom/horcrux/svg/GlyphContext;->nextY()D

    .line 96
    .line 97
    .line 98
    move-result-wide v3

    .line 99
    int-to-double v5, p2

    .line 100
    add-double/2addr v3, v5

    .line 101
    double-to-float p2, v3

    .line 102
    invoke-virtual {v2}, Lcom/horcrux/svg/GroupView;->popGlyphContext()V

    .line 103
    .line 104
    .line 105
    invoke-virtual {p1}, Landroid/graphics/Canvas;->save()I

    .line 106
    .line 107
    .line 108
    invoke-virtual {p1, v1, p2}, Landroid/graphics/Canvas;->translate(FF)V

    .line 109
    .line 110
    .line 111
    invoke-virtual {p0, p1}, Landroid/text/Layout;->draw(Landroid/graphics/Canvas;)V

    .line 112
    .line 113
    .line 114
    invoke-virtual {p1}, Landroid/graphics/Canvas;->restore()V

    .line 115
    .line 116
    .line 117
    return-void
.end method

.method private getAbsoluteStartOffset(Lcom/horcrux/svg/SVGLength;DD)D
    .locals 9

    .line 1
    iget p0, p0, Lcom/horcrux/svg/VirtualView;->mScale:F

    .line 2
    .line 3
    float-to-double v5, p0

    .line 4
    const-wide/16 v3, 0x0

    .line 5
    .line 6
    move-object v0, p1

    .line 7
    move-wide v1, p2

    .line 8
    move-wide v7, p4

    .line 9
    invoke-static/range {v0 .. v8}, Lcom/horcrux/svg/PropHelper;->fromRelative(Lcom/horcrux/svg/SVGLength;DDDD)D

    .line 10
    .line 11
    .line 12
    move-result-wide p0

    .line 13
    return-wide p0
.end method

.method private getLinePath(Ljava/lang/String;Landroid/graphics/Paint;Landroid/graphics/Canvas;)Landroid/graphics/Path;
    .locals 70

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v6, p2

    .line 4
    .line 5
    move-object/from16 v7, p3

    .line 6
    .line 7
    invoke-virtual/range {p1 .. p1}, Ljava/lang/String;->length()I

    .line 8
    .line 9
    .line 10
    move-result v8

    .line 11
    new-instance v9, Landroid/graphics/Path;

    .line 12
    .line 13
    invoke-direct {v9}, Landroid/graphics/Path;-><init>()V

    .line 14
    .line 15
    .line 16
    iget-object v1, v0, Lcom/horcrux/svg/TSpanView;->emoji:Ljava/util/ArrayList;

    .line 17
    .line 18
    invoke-virtual {v1}, Ljava/util/ArrayList;->clear()V

    .line 19
    .line 20
    .line 21
    iget-object v1, v0, Lcom/horcrux/svg/TSpanView;->emojiTransforms:Ljava/util/ArrayList;

    .line 22
    .line 23
    invoke-virtual {v1}, Ljava/util/ArrayList;->clear()V

    .line 24
    .line 25
    .line 26
    if-eqz v8, :cond_1

    .line 27
    .line 28
    iget-object v1, v0, Lcom/horcrux/svg/TSpanView;->textPath:Lcom/horcrux/svg/TextPathView;

    .line 29
    .line 30
    const/4 v10, 0x0

    .line 31
    if-eqz v1, :cond_0

    .line 32
    .line 33
    const/4 v12, 0x1

    .line 34
    goto :goto_0

    .line 35
    :cond_0
    move v12, v10

    .line 36
    :goto_0
    const-wide/16 v14, 0x0

    .line 37
    .line 38
    if-eqz v12, :cond_3

    .line 39
    .line 40
    new-instance v1, Landroid/graphics/PathMeasure;

    .line 41
    .line 42
    iget-object v2, v0, Lcom/horcrux/svg/TSpanView;->textPath:Lcom/horcrux/svg/TextPathView;

    .line 43
    .line 44
    invoke-virtual {v2, v7, v6}, Lcom/horcrux/svg/TextPathView;->getTextPath(Landroid/graphics/Canvas;Landroid/graphics/Paint;)Landroid/graphics/Path;

    .line 45
    .line 46
    .line 47
    move-result-object v2

    .line 48
    invoke-direct {v1, v2, v10}, Landroid/graphics/PathMeasure;-><init>(Landroid/graphics/Path;Z)V

    .line 49
    .line 50
    .line 51
    invoke-virtual {v1}, Landroid/graphics/PathMeasure;->getLength()F

    .line 52
    .line 53
    .line 54
    move-result v2

    .line 55
    float-to-double v2, v2

    .line 56
    invoke-virtual {v1}, Landroid/graphics/PathMeasure;->isClosed()Z

    .line 57
    .line 58
    .line 59
    move-result v4

    .line 60
    cmpl-double v5, v2, v14

    .line 61
    .line 62
    if-nez v5, :cond_2

    .line 63
    .line 64
    :cond_1
    move-object v1, v9

    .line 65
    goto/16 :goto_20

    .line 66
    .line 67
    :cond_2
    move/from16 v16, v4

    .line 68
    .line 69
    goto :goto_1

    .line 70
    :cond_3
    move/from16 v16, v10

    .line 71
    .line 72
    move-wide v2, v14

    .line 73
    const/4 v1, 0x0

    .line 74
    :goto_1
    invoke-virtual {v0}, Lcom/horcrux/svg/GroupView;->getTextRootGlyphContext()Lcom/horcrux/svg/GlyphContext;

    .line 75
    .line 76
    .line 77
    move-result-object v4

    .line 78
    invoke-virtual {v4}, Lcom/horcrux/svg/GlyphContext;->getFont()Lcom/horcrux/svg/FontData;

    .line 79
    .line 80
    .line 81
    move-result-object v5

    .line 82
    invoke-direct {v0, v6, v5}, Lcom/horcrux/svg/TSpanView;->applyTextPropertiesToPaint(Landroid/graphics/Paint;Lcom/horcrux/svg/FontData;)V

    .line 83
    .line 84
    .line 85
    const/16 v17, 0x0

    .line 86
    .line 87
    new-instance v13, Lcom/horcrux/svg/GlyphPathBag;

    .line 88
    .line 89
    invoke-direct {v13, v6}, Lcom/horcrux/svg/GlyphPathBag;-><init>(Landroid/graphics/Paint;)V

    .line 90
    .line 91
    .line 92
    move-wide/from16 v18, v14

    .line 93
    .line 94
    new-array v14, v8, [Z

    .line 95
    .line 96
    invoke-virtual/range {p1 .. p1}, Ljava/lang/String;->toCharArray()[C

    .line 97
    .line 98
    .line 99
    move-result-object v15

    .line 100
    iget-wide v10, v5, Lcom/horcrux/svg/FontData;->kerning:D

    .line 101
    .line 102
    move-wide/from16 v22, v10

    .line 103
    .line 104
    iget-wide v10, v5, Lcom/horcrux/svg/FontData;->wordSpacing:D

    .line 105
    .line 106
    move-wide/from16 v24, v10

    .line 107
    .line 108
    iget-wide v10, v5, Lcom/horcrux/svg/FontData;->letterSpacing:D

    .line 109
    .line 110
    move-wide/from16 v26, v10

    .line 111
    .line 112
    iget-boolean v10, v5, Lcom/horcrux/svg/FontData;->manualKerning:Z

    .line 113
    .line 114
    cmpl-double v11, v26, v18

    .line 115
    .line 116
    if-nez v11, :cond_4

    .line 117
    .line 118
    iget-object v11, v5, Lcom/horcrux/svg/FontData;->fontVariantLigatures:Lcom/horcrux/svg/TextProperties$FontVariantLigatures;

    .line 119
    .line 120
    move-object/from16 v28, v1

    .line 121
    .line 122
    sget-object v1, Lcom/horcrux/svg/TextProperties$FontVariantLigatures;->normal:Lcom/horcrux/svg/TextProperties$FontVariantLigatures;

    .line 123
    .line 124
    if-ne v11, v1, :cond_5

    .line 125
    .line 126
    new-instance v1, Ljava/lang/StringBuilder;

    .line 127
    .line 128
    const-string v11, "\'rlig\', \'liga\', \'clig\', \'calt\', \'locl\', \'ccmp\', \'mark\', \'mkmk\',\'kern\', \'hlig\', \'cala\', "

    .line 129
    .line 130
    invoke-direct {v1, v11}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 131
    .line 132
    .line 133
    iget-object v11, v5, Lcom/horcrux/svg/FontData;->fontFeatureSettings:Ljava/lang/String;

    .line 134
    .line 135
    invoke-virtual {v1, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 136
    .line 137
    .line 138
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 139
    .line 140
    .line 141
    move-result-object v1

    .line 142
    invoke-virtual {v6, v1}, Landroid/graphics/Paint;->setFontFeatureSettings(Ljava/lang/String;)V

    .line 143
    .line 144
    .line 145
    goto :goto_2

    .line 146
    :cond_4
    move-object/from16 v28, v1

    .line 147
    .line 148
    :cond_5
    new-instance v1, Ljava/lang/StringBuilder;

    .line 149
    .line 150
    const-string v11, "\'rlig\', \'liga\', \'clig\', \'calt\', \'locl\', \'ccmp\', \'mark\', \'mkmk\',\'kern\', \'liga\' 0, \'clig\' 0, \'dlig\' 0, \'hlig\' 0, \'cala\' 0, "

    .line 151
    .line 152
    invoke-direct {v1, v11}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 153
    .line 154
    .line 155
    iget-object v11, v5, Lcom/horcrux/svg/FontData;->fontFeatureSettings:Ljava/lang/String;

    .line 156
    .line 157
    invoke-virtual {v1, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 158
    .line 159
    .line 160
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 161
    .line 162
    .line 163
    move-result-object v1

    .line 164
    invoke-virtual {v6, v1}, Landroid/graphics/Paint;->setFontFeatureSettings(Ljava/lang/String;)V

    .line 165
    .line 166
    .line 167
    :goto_2
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 168
    .line 169
    const/16 v11, 0x1a

    .line 170
    .line 171
    if-lt v1, v11, :cond_6

    .line 172
    .line 173
    new-instance v1, Ljava/lang/StringBuilder;

    .line 174
    .line 175
    const-string v11, "\'wght\' "

    .line 176
    .line 177
    invoke-direct {v1, v11}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 178
    .line 179
    .line 180
    iget v11, v5, Lcom/horcrux/svg/FontData;->absoluteFontWeight:I

    .line 181
    .line 182
    invoke-virtual {v1, v11}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 183
    .line 184
    .line 185
    iget-object v11, v5, Lcom/horcrux/svg/FontData;->fontVariationSettings:Ljava/lang/String;

    .line 186
    .line 187
    invoke-virtual {v1, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 188
    .line 189
    .line 190
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 191
    .line 192
    .line 193
    move-result-object v1

    .line 194
    invoke-static {v6, v1}, Lta2;->A(Landroid/graphics/Paint;Ljava/lang/String;)V

    .line 195
    .line 196
    .line 197
    :cond_6
    iget-object v11, v5, Lcom/horcrux/svg/FontData;->fontData:Lcom/facebook/react/bridge/ReadableMap;

    .line 198
    .line 199
    new-array v1, v8, [F

    .line 200
    .line 201
    move-wide/from16 v29, v2

    .line 202
    .line 203
    move-object/from16 v2, p1

    .line 204
    .line 205
    invoke-virtual {v6, v2, v1}, Landroid/graphics/Paint;->getTextWidths(Ljava/lang/String;[F)I

    .line 206
    .line 207
    .line 208
    iget-object v2, v5, Lcom/horcrux/svg/FontData;->textAnchor:Lcom/horcrux/svg/TextProperties$TextAnchor;

    .line 209
    .line 210
    invoke-virtual {v0}, Lcom/horcrux/svg/TextView;->getTextAnchorRoot()Lcom/horcrux/svg/TextView;

    .line 211
    .line 212
    .line 213
    move-result-object v3

    .line 214
    move-object/from16 v31, v14

    .line 215
    .line 216
    move-object/from16 v32, v15

    .line 217
    .line 218
    invoke-virtual {v3, v6}, Lcom/horcrux/svg/TextView;->getSubtreeTextChunksTotalAdvance(Landroid/graphics/Paint;)D

    .line 219
    .line 220
    .line 221
    move-result-wide v14

    .line 222
    invoke-direct {v0, v2, v14, v15}, Lcom/horcrux/svg/TSpanView;->getTextAnchorOffset(Lcom/horcrux/svg/TextProperties$TextAnchor;D)D

    .line 223
    .line 224
    .line 225
    move-result-wide v33

    .line 226
    invoke-virtual {v4}, Lcom/horcrux/svg/GlyphContext;->getFontSize()D

    .line 227
    .line 228
    .line 229
    move-result-wide v40

    .line 230
    const/16 v44, -0x1

    .line 231
    .line 232
    const-wide/high16 v45, 0x4000000000000000L    # 2.0

    .line 233
    .line 234
    if-eqz v12, :cond_b

    .line 235
    .line 236
    iget-object v3, v0, Lcom/horcrux/svg/TSpanView;->textPath:Lcom/horcrux/svg/TextPathView;

    .line 237
    .line 238
    invoke-virtual {v3}, Lcom/horcrux/svg/TextPathView;->getMidLine()Lcom/horcrux/svg/TextProperties$TextPathMidLine;

    .line 239
    .line 240
    .line 241
    move-result-object v3

    .line 242
    sget-object v5, Lcom/horcrux/svg/TextProperties$TextPathMidLine;->sharp:Lcom/horcrux/svg/TextProperties$TextPathMidLine;

    .line 243
    .line 244
    if-ne v3, v5, :cond_7

    .line 245
    .line 246
    const/16 v35, 0x1

    .line 247
    .line 248
    goto :goto_3

    .line 249
    :cond_7
    const/16 v35, 0x0

    .line 250
    .line 251
    :goto_3
    iget-object v3, v0, Lcom/horcrux/svg/TSpanView;->textPath:Lcom/horcrux/svg/TextPathView;

    .line 252
    .line 253
    invoke-virtual {v3}, Lcom/horcrux/svg/TextPathView;->getSide()Lcom/horcrux/svg/TextProperties$TextPathSide;

    .line 254
    .line 255
    .line 256
    move-result-object v3

    .line 257
    sget-object v5, Lcom/horcrux/svg/TextProperties$TextPathSide;->right:Lcom/horcrux/svg/TextProperties$TextPathSide;

    .line 258
    .line 259
    if-ne v3, v5, :cond_8

    .line 260
    .line 261
    move/from16 v36, v44

    .line 262
    .line 263
    goto :goto_4

    .line 264
    :cond_8
    const/16 v36, 0x1

    .line 265
    .line 266
    :goto_4
    iget-object v3, v0, Lcom/horcrux/svg/TSpanView;->textPath:Lcom/horcrux/svg/TextPathView;

    .line 267
    .line 268
    invoke-virtual {v3}, Lcom/horcrux/svg/TextPathView;->getStartOffset()Lcom/horcrux/svg/SVGLength;

    .line 269
    .line 270
    .line 271
    move-result-object v3

    .line 272
    move/from16 v47, v10

    .line 273
    .line 274
    move-wide/from16 v48, v14

    .line 275
    .line 276
    move-object/from16 v10, v28

    .line 277
    .line 278
    move-object v14, v2

    .line 279
    move/from16 v28, v12

    .line 280
    .line 281
    move-object v12, v4

    .line 282
    move-wide/from16 v4, v40

    .line 283
    .line 284
    move-wide/from16 v68, v29

    .line 285
    .line 286
    move-object/from16 v29, v1

    .line 287
    .line 288
    move-object v1, v3

    .line 289
    move-wide/from16 v2, v68

    .line 290
    .line 291
    invoke-direct/range {v0 .. v5}, Lcom/horcrux/svg/TSpanView;->getAbsoluteStartOffset(Lcom/horcrux/svg/SVGLength;DD)D

    .line 292
    .line 293
    .line 294
    move-result-wide v37

    .line 295
    move-object v15, v0

    .line 296
    move-wide v0, v2

    .line 297
    add-double v33, v33, v37

    .line 298
    .line 299
    if-eqz v16, :cond_a

    .line 300
    .line 301
    div-double v2, v0, v45

    .line 302
    .line 303
    move-wide/from16 v42, v4

    .line 304
    .line 305
    sget-object v4, Lcom/horcrux/svg/TextProperties$TextAnchor;->middle:Lcom/horcrux/svg/TextProperties$TextAnchor;

    .line 306
    .line 307
    if-ne v14, v4, :cond_9

    .line 308
    .line 309
    neg-double v2, v2

    .line 310
    goto :goto_5

    .line 311
    :cond_9
    move-wide/from16 v2, v18

    .line 312
    .line 313
    :goto_5
    add-double v37, v37, v2

    .line 314
    .line 315
    add-double v2, v37, v0

    .line 316
    .line 317
    move-wide/from16 v50, v33

    .line 318
    .line 319
    move/from16 v14, v35

    .line 320
    .line 321
    move-wide/from16 v52, v37

    .line 322
    .line 323
    move-wide/from16 v33, v2

    .line 324
    .line 325
    move/from16 v2, v36

    .line 326
    .line 327
    goto :goto_7

    .line 328
    :cond_a
    move-wide/from16 v42, v4

    .line 329
    .line 330
    move-wide/from16 v52, v18

    .line 331
    .line 332
    move-wide/from16 v50, v33

    .line 333
    .line 334
    move/from16 v14, v35

    .line 335
    .line 336
    move/from16 v2, v36

    .line 337
    .line 338
    :goto_6
    move-wide/from16 v33, v0

    .line 339
    .line 340
    goto :goto_7

    .line 341
    :cond_b
    move/from16 v47, v10

    .line 342
    .line 343
    move-wide/from16 v48, v14

    .line 344
    .line 345
    move-object/from16 v10, v28

    .line 346
    .line 347
    move-wide/from16 v42, v40

    .line 348
    .line 349
    move-object v15, v0

    .line 350
    move/from16 v28, v12

    .line 351
    .line 352
    move-object v12, v4

    .line 353
    move-wide/from16 v68, v29

    .line 354
    .line 355
    move-object/from16 v29, v1

    .line 356
    .line 357
    move-wide/from16 v0, v68

    .line 358
    .line 359
    move-wide/from16 v52, v18

    .line 360
    .line 361
    move-wide/from16 v50, v33

    .line 362
    .line 363
    const/4 v2, 0x1

    .line 364
    const/4 v14, 0x0

    .line 365
    goto :goto_6

    .line 366
    :goto_7
    iget-object v3, v15, Lcom/horcrux/svg/TextView;->mTextLength:Lcom/horcrux/svg/SVGLength;

    .line 367
    .line 368
    const-wide/high16 v54, 0x3ff0000000000000L    # 1.0

    .line 369
    .line 370
    if-eqz v3, :cond_e

    .line 371
    .line 372
    invoke-virtual {v7}, Landroid/graphics/Canvas;->getWidth()I

    .line 373
    .line 374
    .line 375
    move-result v5

    .line 376
    int-to-double v4, v5

    .line 377
    move-object/from16 v35, v3

    .line 378
    .line 379
    iget v3, v15, Lcom/horcrux/svg/VirtualView;->mScale:F

    .line 380
    .line 381
    move-wide/from16 v36, v4

    .line 382
    .line 383
    float-to-double v3, v3

    .line 384
    const-wide/16 v38, 0x0

    .line 385
    .line 386
    move-wide/from16 v40, v3

    .line 387
    .line 388
    invoke-static/range {v35 .. v43}, Lcom/horcrux/svg/PropHelper;->fromRelative(Lcom/horcrux/svg/SVGLength;DDDD)D

    .line 389
    .line 390
    .line 391
    move-result-wide v3

    .line 392
    cmpg-double v5, v3, v18

    .line 393
    .line 394
    if-ltz v5, :cond_d

    .line 395
    .line 396
    sget-object v5, Lcom/horcrux/svg/TSpanView$1;->$SwitchMap$com$horcrux$svg$TextProperties$TextLengthAdjust:[I

    .line 397
    .line 398
    move-wide/from16 v35, v3

    .line 399
    .line 400
    iget-object v3, v15, Lcom/horcrux/svg/TextView;->mLengthAdjust:Lcom/horcrux/svg/TextProperties$TextLengthAdjust;

    .line 401
    .line 402
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 403
    .line 404
    .line 405
    move-result v3

    .line 406
    aget v3, v5, v3

    .line 407
    .line 408
    const/4 v4, 0x2

    .line 409
    if-eq v3, v4, :cond_c

    .line 410
    .line 411
    sub-double v3, v35, v48

    .line 412
    .line 413
    add-int/lit8 v5, v8, -0x1

    .line 414
    .line 415
    move-wide/from16 v16, v3

    .line 416
    .line 417
    int-to-double v3, v5

    .line 418
    div-double v3, v16, v3

    .line 419
    .line 420
    add-double v3, v3, v26

    .line 421
    .line 422
    move-wide/from16 v26, v3

    .line 423
    .line 424
    goto :goto_8

    .line 425
    :cond_c
    div-double v54, v35, v48

    .line 426
    .line 427
    goto :goto_8

    .line 428
    :cond_d
    const-string v0, "Negative textLength value"

    .line 429
    .line 430
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 431
    .line 432
    .line 433
    return-object v17

    .line 434
    :cond_e
    :goto_8
    int-to-double v3, v2

    .line 435
    move-wide/from16 v16, v3

    .line 436
    .line 437
    mul-double v4, v54, v16

    .line 438
    .line 439
    invoke-virtual {v6}, Landroid/graphics/Paint;->getFontMetrics()Landroid/graphics/Paint$FontMetrics;

    .line 440
    .line 441
    .line 442
    move-result-object v3

    .line 443
    move/from16 v30, v14

    .line 444
    .line 445
    iget v14, v3, Landroid/graphics/Paint$FontMetrics;->descent:F

    .line 446
    .line 447
    move-object/from16 v48, v13

    .line 448
    .line 449
    float-to-double v13, v14

    .line 450
    move-object/from16 v49, v9

    .line 451
    .line 452
    iget v9, v3, Landroid/graphics/Paint$FontMetrics;->leading:F

    .line 453
    .line 454
    move-wide/from16 v56, v4

    .line 455
    .line 456
    float-to-double v4, v9

    .line 457
    add-double/2addr v4, v13

    .line 458
    move-wide/from16 v35, v4

    .line 459
    .line 460
    iget v4, v3, Landroid/graphics/Paint$FontMetrics;->ascent:F

    .line 461
    .line 462
    neg-float v4, v4

    .line 463
    add-float/2addr v4, v9

    .line 464
    float-to-double v4, v4

    .line 465
    iget v3, v3, Landroid/graphics/Paint$FontMetrics;->top:F

    .line 466
    .line 467
    neg-float v3, v3

    .line 468
    move-wide/from16 v37, v4

    .line 469
    .line 470
    float-to-double v3, v3

    .line 471
    add-double v39, v3, v35

    .line 472
    .line 473
    invoke-virtual {v15}, Lcom/horcrux/svg/TextView;->getBaselineShift()Ljava/lang/String;

    .line 474
    .line 475
    .line 476
    move-result-object v5

    .line 477
    invoke-virtual {v15}, Lcom/horcrux/svg/TextView;->getAlignmentBaseline()Lcom/horcrux/svg/TextProperties$AlignmentBaseline;

    .line 478
    .line 479
    .line 480
    move-result-object v9

    .line 481
    if-eqz v9, :cond_f

    .line 482
    .line 483
    sget-object v41, Lcom/horcrux/svg/TSpanView$1;->$SwitchMap$com$horcrux$svg$TextProperties$AlignmentBaseline:[I

    .line 484
    .line 485
    invoke-virtual {v9}, Ljava/lang/Enum;->ordinal()I

    .line 486
    .line 487
    .line 488
    move-result v58

    .line 489
    aget v41, v41, v58

    .line 490
    .line 491
    packed-switch v41, :pswitch_data_0

    .line 492
    .line 493
    .line 494
    :pswitch_0
    move-wide/from16 v3, v18

    .line 495
    .line 496
    :goto_9
    :pswitch_1
    const/16 v20, 0x0

    .line 497
    .line 498
    goto :goto_b

    .line 499
    :pswitch_2
    div-double v3, v39, v45

    .line 500
    .line 501
    goto :goto_9

    .line 502
    :pswitch_3
    move-wide/from16 v3, v35

    .line 503
    .line 504
    goto :goto_9

    .line 505
    :pswitch_4
    move-wide/from16 v3, v37

    .line 506
    .line 507
    goto :goto_9

    .line 508
    :pswitch_5
    const-wide v3, 0x3fe999999999999aL    # 0.8

    .line 509
    .line 510
    .line 511
    .line 512
    .line 513
    :goto_a
    mul-double v3, v3, v37

    .line 514
    .line 515
    goto :goto_9

    .line 516
    :pswitch_6
    const-wide/high16 v3, 0x3fe0000000000000L    # 0.5

    .line 517
    .line 518
    goto :goto_a

    .line 519
    :pswitch_7
    sub-double v3, v37, v13

    .line 520
    .line 521
    div-double v3, v3, v45

    .line 522
    .line 523
    goto :goto_9

    .line 524
    :pswitch_8
    new-instance v3, Landroid/graphics/Rect;

    .line 525
    .line 526
    invoke-direct {v3}, Landroid/graphics/Rect;-><init>()V

    .line 527
    .line 528
    .line 529
    const-string v4, "x"

    .line 530
    .line 531
    const/4 v13, 0x0

    .line 532
    const/4 v14, 0x1

    .line 533
    invoke-virtual {v6, v4, v13, v14, v3}, Landroid/graphics/Paint;->getTextBounds(Ljava/lang/String;IILandroid/graphics/Rect;)V

    .line 534
    .line 535
    .line 536
    invoke-virtual {v3}, Landroid/graphics/Rect;->height()I

    .line 537
    .line 538
    .line 539
    move-result v3

    .line 540
    int-to-double v3, v3

    .line 541
    div-double v3, v3, v45

    .line 542
    .line 543
    move/from16 v20, v13

    .line 544
    .line 545
    goto :goto_b

    .line 546
    :pswitch_9
    const/16 v20, 0x0

    .line 547
    .line 548
    neg-double v3, v13

    .line 549
    goto :goto_b

    .line 550
    :cond_f
    const/16 v20, 0x0

    .line 551
    .line 552
    move-wide/from16 v3, v18

    .line 553
    .line 554
    :goto_b
    if-eqz v5, :cond_11

    .line 555
    .line 556
    invoke-virtual {v5}, Ljava/lang/String;->isEmpty()Z

    .line 557
    .line 558
    .line 559
    move-result v13

    .line 560
    if-nez v13, :cond_11

    .line 561
    .line 562
    sget-object v13, Lcom/horcrux/svg/TSpanView$1;->$SwitchMap$com$horcrux$svg$TextProperties$AlignmentBaseline:[I

    .line 563
    .line 564
    invoke-virtual {v9}, Ljava/lang/Enum;->ordinal()I

    .line 565
    .line 566
    .line 567
    move-result v9

    .line 568
    aget v9, v13, v9

    .line 569
    .line 570
    const/16 v13, 0xe

    .line 571
    .line 572
    if-eq v9, v13, :cond_11

    .line 573
    .line 574
    const/16 v13, 0x10

    .line 575
    .line 576
    if-eq v9, v13, :cond_11

    .line 577
    .line 578
    invoke-virtual {v5}, Ljava/lang/String;->hashCode()I

    .line 579
    .line 580
    .line 581
    move-result v9

    .line 582
    sparse-switch v9, :sswitch_data_0

    .line 583
    .line 584
    .line 585
    goto :goto_c

    .line 586
    :sswitch_0
    const-string v9, "super"

    .line 587
    .line 588
    invoke-virtual {v5, v9}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 589
    .line 590
    .line 591
    move-result v9

    .line 592
    if-eqz v9, :cond_10

    .line 593
    .line 594
    const/16 v44, 0x2

    .line 595
    .line 596
    goto :goto_c

    .line 597
    :sswitch_1
    const-string v9, "sub"

    .line 598
    .line 599
    invoke-virtual {v5, v9}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 600
    .line 601
    .line 602
    move-result v9

    .line 603
    if-eqz v9, :cond_10

    .line 604
    .line 605
    const/16 v44, 0x1

    .line 606
    .line 607
    goto :goto_c

    .line 608
    :sswitch_2
    const-string v9, "baseline"

    .line 609
    .line 610
    invoke-virtual {v5, v9}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 611
    .line 612
    .line 613
    move-result v9

    .line 614
    if-eqz v9, :cond_10

    .line 615
    .line 616
    move/from16 v44, v20

    .line 617
    .line 618
    :cond_10
    :goto_c
    const-string v9, "os2"

    .line 619
    .line 620
    const-string v13, "unitsPerEm"

    .line 621
    .line 622
    const-string v14, "tables"

    .line 623
    .line 624
    packed-switch v44, :pswitch_data_1

    .line 625
    .line 626
    .line 627
    iget v9, v15, Lcom/horcrux/svg/VirtualView;->mScale:F

    .line 628
    .line 629
    float-to-double v13, v9

    .line 630
    mul-double v36, v13, v42

    .line 631
    .line 632
    move-object/from16 v35, v5

    .line 633
    .line 634
    move-wide/from16 v38, v13

    .line 635
    .line 636
    move-wide/from16 v40, v42

    .line 637
    .line 638
    invoke-static/range {v35 .. v41}, Lcom/horcrux/svg/PropHelper;->fromRelative(Ljava/lang/String;DDD)D

    .line 639
    .line 640
    .line 641
    move-result-wide v13

    .line 642
    sub-double/2addr v3, v13

    .line 643
    :cond_11
    :goto_d
    :pswitch_a
    move-wide/from16 v35, v3

    .line 644
    .line 645
    goto/16 :goto_f

    .line 646
    .line 647
    :pswitch_b
    if-eqz v11, :cond_11

    .line 648
    .line 649
    invoke-interface {v11, v14}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 650
    .line 651
    .line 652
    move-result v5

    .line 653
    if-eqz v5, :cond_11

    .line 654
    .line 655
    invoke-interface {v11, v13}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 656
    .line 657
    .line 658
    move-result v5

    .line 659
    if-eqz v5, :cond_11

    .line 660
    .line 661
    invoke-interface {v11, v13}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 662
    .line 663
    .line 664
    move-result v5

    .line 665
    invoke-interface {v11, v14}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 666
    .line 667
    .line 668
    move-result-object v11

    .line 669
    invoke-interface {v11, v9}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 670
    .line 671
    .line 672
    move-result v13

    .line 673
    if-eqz v13, :cond_12

    .line 674
    .line 675
    invoke-interface {v11, v9}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 676
    .line 677
    .line 678
    move-result-object v9

    .line 679
    const-string v11, "ySuperscriptYOffset"

    .line 680
    .line 681
    invoke-interface {v9, v11}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 682
    .line 683
    .line 684
    move-result v13

    .line 685
    if-eqz v13, :cond_12

    .line 686
    .line 687
    invoke-interface {v9, v11}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 688
    .line 689
    .line 690
    move-result-wide v13

    .line 691
    iget v9, v15, Lcom/horcrux/svg/VirtualView;->mScale:F

    .line 692
    .line 693
    move-wide/from16 v35, v3

    .line 694
    .line 695
    float-to-double v3, v9

    .line 696
    mul-double v3, v3, v42

    .line 697
    .line 698
    mul-double/2addr v3, v13

    .line 699
    int-to-double v13, v5

    .line 700
    div-double/2addr v3, v13

    .line 701
    sub-double v3, v35, v3

    .line 702
    .line 703
    goto :goto_d

    .line 704
    :cond_12
    move-wide/from16 v35, v3

    .line 705
    .line 706
    goto :goto_e

    .line 707
    :pswitch_c
    move-wide/from16 v35, v3

    .line 708
    .line 709
    if-eqz v11, :cond_14

    .line 710
    .line 711
    invoke-interface {v11, v14}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 712
    .line 713
    .line 714
    move-result v3

    .line 715
    if-eqz v3, :cond_14

    .line 716
    .line 717
    invoke-interface {v11, v13}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 718
    .line 719
    .line 720
    move-result v3

    .line 721
    if-eqz v3, :cond_14

    .line 722
    .line 723
    invoke-interface {v11, v13}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 724
    .line 725
    .line 726
    move-result v3

    .line 727
    invoke-interface {v11, v14}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 728
    .line 729
    .line 730
    move-result-object v4

    .line 731
    invoke-interface {v4, v9}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 732
    .line 733
    .line 734
    move-result v5

    .line 735
    if-eqz v5, :cond_13

    .line 736
    .line 737
    invoke-interface {v4, v9}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 738
    .line 739
    .line 740
    move-result-object v4

    .line 741
    const-string v5, "ySubscriptYOffset"

    .line 742
    .line 743
    invoke-interface {v4, v5}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 744
    .line 745
    .line 746
    move-result v9

    .line 747
    if-eqz v9, :cond_13

    .line 748
    .line 749
    invoke-interface {v4, v5}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 750
    .line 751
    .line 752
    move-result-wide v4

    .line 753
    iget v9, v15, Lcom/horcrux/svg/VirtualView;->mScale:F

    .line 754
    .line 755
    float-to-double v13, v9

    .line 756
    mul-double v13, v13, v42

    .line 757
    .line 758
    mul-double/2addr v13, v4

    .line 759
    int-to-double v3, v3

    .line 760
    div-double/2addr v13, v3

    .line 761
    add-double v3, v13, v35

    .line 762
    .line 763
    goto :goto_d

    .line 764
    :cond_13
    :goto_e
    move-wide/from16 v3, v35

    .line 765
    .line 766
    goto :goto_d

    .line 767
    :cond_14
    :goto_f
    new-instance v9, Landroid/graphics/Matrix;

    .line 768
    .line 769
    invoke-direct {v9}, Landroid/graphics/Matrix;-><init>()V

    .line 770
    .line 771
    .line 772
    new-instance v11, Landroid/graphics/Matrix;

    .line 773
    .line 774
    invoke-direct {v11}, Landroid/graphics/Matrix;-><init>()V

    .line 775
    .line 776
    .line 777
    new-instance v13, Landroid/graphics/Matrix;

    .line 778
    .line 779
    invoke-direct {v13}, Landroid/graphics/Matrix;-><init>()V

    .line 780
    .line 781
    .line 782
    const/16 v3, 0x9

    .line 783
    .line 784
    new-array v14, v3, [F

    .line 785
    .line 786
    new-array v3, v3, [F

    .line 787
    .line 788
    move/from16 v4, v20

    .line 789
    .line 790
    :goto_10
    if-ge v4, v8, :cond_24

    .line 791
    .line 792
    aget-char v5, v32, v4

    .line 793
    .line 794
    invoke-static {v5}, Ljava/lang/String;->valueOf(C)Ljava/lang/String;

    .line 795
    .line 796
    .line 797
    move-result-object v37

    .line 798
    aget-boolean v38, v31, v4

    .line 799
    .line 800
    move/from16 v39, v4

    .line 801
    .line 802
    if-eqz v38, :cond_15

    .line 803
    .line 804
    const-string v37, ""

    .line 805
    .line 806
    move/from16 v41, v8

    .line 807
    .line 808
    move-object/from16 v4, v37

    .line 809
    .line 810
    const/16 v40, 0x0

    .line 811
    .line 812
    move/from16 v37, v20

    .line 813
    .line 814
    goto :goto_12

    .line 815
    :cond_15
    move-object/from16 v4, v37

    .line 816
    .line 817
    move/from16 v21, v39

    .line 818
    .line 819
    const/16 v40, 0x0

    .line 820
    .line 821
    move/from16 v37, v20

    .line 822
    .line 823
    :goto_11
    const/16 v41, 0x1

    .line 824
    .line 825
    add-int/lit8 v15, v21, 0x1

    .line 826
    .line 827
    if-ge v15, v8, :cond_16

    .line 828
    .line 829
    aget v41, v29, v15

    .line 830
    .line 831
    cmpl-float v41, v41, v40

    .line 832
    .line 833
    if-gtz v41, :cond_16

    .line 834
    .line 835
    move/from16 v41, v8

    .line 836
    .line 837
    new-instance v8, Ljava/lang/StringBuilder;

    .line 838
    .line 839
    invoke-direct {v8}, Ljava/lang/StringBuilder;-><init>()V

    .line 840
    .line 841
    .line 842
    invoke-virtual {v8, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 843
    .line 844
    .line 845
    aget-char v4, v32, v15

    .line 846
    .line 847
    invoke-virtual {v8, v4}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 848
    .line 849
    .line 850
    invoke-virtual {v8}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 851
    .line 852
    .line 853
    move-result-object v4

    .line 854
    const/16 v21, 0x1

    .line 855
    .line 856
    aput-boolean v21, v31, v15

    .line 857
    .line 858
    move/from16 v21, v15

    .line 859
    .line 860
    move/from16 v8, v41

    .line 861
    .line 862
    const/16 v37, 0x1

    .line 863
    .line 864
    goto :goto_11

    .line 865
    :cond_16
    move/from16 v41, v8

    .line 866
    .line 867
    :goto_12
    invoke-virtual {v6, v4}, Landroid/graphics/Paint;->measureText(Ljava/lang/String;)F

    .line 868
    .line 869
    .line 870
    move-result v8

    .line 871
    float-to-double v6, v8

    .line 872
    mul-double v6, v6, v54

    .line 873
    .line 874
    if-nez v47, :cond_17

    .line 875
    .line 876
    aget v8, v29, v39

    .line 877
    .line 878
    move-wide/from16 v42, v6

    .line 879
    .line 880
    float-to-double v6, v8

    .line 881
    mul-double v6, v6, v54

    .line 882
    .line 883
    sub-double v6, v6, v42

    .line 884
    .line 885
    move-wide/from16 v22, v6

    .line 886
    .line 887
    goto :goto_13

    .line 888
    :cond_17
    move-wide/from16 v42, v6

    .line 889
    .line 890
    :goto_13
    const/16 v6, 0x20

    .line 891
    .line 892
    if-ne v5, v6, :cond_18

    .line 893
    .line 894
    const/4 v6, 0x1

    .line 895
    goto :goto_14

    .line 896
    :cond_18
    move/from16 v6, v20

    .line 897
    .line 898
    :goto_14
    if-eqz v6, :cond_19

    .line 899
    .line 900
    move-wide/from16 v7, v24

    .line 901
    .line 902
    goto :goto_15

    .line 903
    :cond_19
    move-wide/from16 v7, v18

    .line 904
    .line 905
    :goto_15
    add-double v7, v7, v26

    .line 906
    .line 907
    add-double v7, v7, v42

    .line 908
    .line 909
    if-eqz v38, :cond_1a

    .line 910
    .line 911
    move v15, v6

    .line 912
    move-wide/from16 v60, v7

    .line 913
    .line 914
    move-wide/from16 v6, v18

    .line 915
    .line 916
    goto :goto_16

    .line 917
    :cond_1a
    add-double v58, v22, v7

    .line 918
    .line 919
    move v15, v6

    .line 920
    move-wide/from16 v60, v7

    .line 921
    .line 922
    move-wide/from16 v6, v58

    .line 923
    .line 924
    :goto_16
    invoke-virtual {v12, v6, v7}, Lcom/horcrux/svg/GlyphContext;->nextX(D)D

    .line 925
    .line 926
    .line 927
    move-result-wide v6

    .line 928
    move-wide/from16 v58, v6

    .line 929
    .line 930
    invoke-virtual {v12}, Lcom/horcrux/svg/GlyphContext;->nextY()D

    .line 931
    .line 932
    .line 933
    move-result-wide v6

    .line 934
    invoke-virtual {v12}, Lcom/horcrux/svg/GlyphContext;->nextDeltaX()D

    .line 935
    .line 936
    .line 937
    move-result-wide v62

    .line 938
    invoke-virtual {v12}, Lcom/horcrux/svg/GlyphContext;->nextDeltaY()D

    .line 939
    .line 940
    .line 941
    move-result-wide v64

    .line 942
    move-object/from16 v44, v4

    .line 943
    .line 944
    move v8, v5

    .line 945
    invoke-virtual {v12}, Lcom/horcrux/svg/GlyphContext;->nextRotation()D

    .line 946
    .line 947
    .line 948
    move-result-wide v4

    .line 949
    if-nez v38, :cond_23

    .line 950
    .line 951
    if-nez v15, :cond_23

    .line 952
    .line 953
    mul-double v60, v60, v16

    .line 954
    .line 955
    mul-double v42, v42, v16

    .line 956
    .line 957
    add-double v58, v58, v62

    .line 958
    .line 959
    mul-double v58, v58, v16

    .line 960
    .line 961
    add-double v58, v58, v50

    .line 962
    .line 963
    move-wide/from16 v62, v4

    .line 964
    .line 965
    sub-double v4, v58, v60

    .line 966
    .line 967
    if-eqz v28, :cond_20

    .line 968
    .line 969
    move-wide/from16 v58, v6

    .line 970
    .line 971
    add-double v6, v4, v42

    .line 972
    .line 973
    move v15, v2

    .line 974
    move-object/from16 v38, v3

    .line 975
    .line 976
    div-double v2, v42, v45

    .line 977
    .line 978
    move-wide/from16 v42, v2

    .line 979
    .line 980
    add-double v2, v4, v42

    .line 981
    .line 982
    cmpl-double v60, v2, v33

    .line 983
    .line 984
    if-gtz v60, :cond_1b

    .line 985
    .line 986
    cmpg-double v60, v2, v52

    .line 987
    .line 988
    if-gez v60, :cond_1c

    .line 989
    .line 990
    :cond_1b
    move-wide v7, v0

    .line 991
    :goto_17
    move-object/from16 v61, v12

    .line 992
    .line 993
    move-object/from16 v2, v48

    .line 994
    .line 995
    move-object/from16 v1, v49

    .line 996
    .line 997
    move-object/from16 v0, p2

    .line 998
    .line 999
    goto/16 :goto_1f

    .line 1000
    .line 1001
    :cond_1c
    move/from16 v60, v8

    .line 1002
    .line 1003
    const/4 v8, 0x3

    .line 1004
    if-eqz v30, :cond_1d

    .line 1005
    .line 1006
    double-to-float v2, v2

    .line 1007
    invoke-virtual {v10, v2, v11, v8}, Landroid/graphics/PathMeasure;->getMatrix(FLandroid/graphics/Matrix;I)Z

    .line 1008
    .line 1009
    .line 1010
    move-object/from16 v61, v12

    .line 1011
    .line 1012
    move-object/from16 v2, v38

    .line 1013
    .line 1014
    :goto_18
    move-wide/from16 v3, v42

    .line 1015
    .line 1016
    goto :goto_1b

    .line 1017
    :cond_1d
    cmpg-double v61, v4, v18

    .line 1018
    .line 1019
    if-gez v61, :cond_1e

    .line 1020
    .line 1021
    move-object/from16 v61, v12

    .line 1022
    .line 1023
    move/from16 v12, v40

    .line 1024
    .line 1025
    invoke-virtual {v10, v12, v9, v8}, Landroid/graphics/PathMeasure;->getMatrix(FLandroid/graphics/Matrix;I)Z

    .line 1026
    .line 1027
    .line 1028
    double-to-float v4, v4

    .line 1029
    invoke-virtual {v9, v4, v12}, Landroid/graphics/Matrix;->preTranslate(FF)Z

    .line 1030
    .line 1031
    .line 1032
    const/4 v5, 0x1

    .line 1033
    goto :goto_19

    .line 1034
    :cond_1e
    move-object/from16 v61, v12

    .line 1035
    .line 1036
    double-to-float v4, v4

    .line 1037
    const/4 v5, 0x1

    .line 1038
    invoke-virtual {v10, v4, v9, v5}, Landroid/graphics/PathMeasure;->getMatrix(FLandroid/graphics/Matrix;I)Z

    .line 1039
    .line 1040
    .line 1041
    :goto_19
    double-to-float v2, v2

    .line 1042
    invoke-virtual {v10, v2, v11, v5}, Landroid/graphics/PathMeasure;->getMatrix(FLandroid/graphics/Matrix;I)Z

    .line 1043
    .line 1044
    .line 1045
    cmpl-double v2, v6, v0

    .line 1046
    .line 1047
    if-lez v2, :cond_1f

    .line 1048
    .line 1049
    double-to-float v2, v0

    .line 1050
    invoke-virtual {v10, v2, v13, v8}, Landroid/graphics/PathMeasure;->getMatrix(FLandroid/graphics/Matrix;I)Z

    .line 1051
    .line 1052
    .line 1053
    sub-double/2addr v6, v0

    .line 1054
    double-to-float v2, v6

    .line 1055
    const/4 v12, 0x0

    .line 1056
    invoke-virtual {v13, v2, v12}, Landroid/graphics/Matrix;->preTranslate(FF)Z

    .line 1057
    .line 1058
    .line 1059
    goto :goto_1a

    .line 1060
    :cond_1f
    double-to-float v2, v6

    .line 1061
    invoke-virtual {v10, v2, v13, v5}, Landroid/graphics/PathMeasure;->getMatrix(FLandroid/graphics/Matrix;I)Z

    .line 1062
    .line 1063
    .line 1064
    :goto_1a
    invoke-virtual {v9, v14}, Landroid/graphics/Matrix;->getValues([F)V

    .line 1065
    .line 1066
    .line 1067
    move-object/from16 v2, v38

    .line 1068
    .line 1069
    invoke-virtual {v13, v2}, Landroid/graphics/Matrix;->getValues([F)V

    .line 1070
    .line 1071
    .line 1072
    const/4 v3, 0x2

    .line 1073
    aget v4, v14, v3

    .line 1074
    .line 1075
    float-to-double v4, v4

    .line 1076
    const/4 v6, 0x5

    .line 1077
    aget v7, v14, v6

    .line 1078
    .line 1079
    float-to-double v7, v7

    .line 1080
    aget v12, v2, v3

    .line 1081
    .line 1082
    move-wide/from16 v66, v4

    .line 1083
    .line 1084
    float-to-double v3, v12

    .line 1085
    aget v5, v2, v6

    .line 1086
    .line 1087
    float-to-double v5, v5

    .line 1088
    sub-double v3, v3, v66

    .line 1089
    .line 1090
    sub-double/2addr v5, v7

    .line 1091
    invoke-static {v5, v6, v3, v4}, Ljava/lang/Math;->atan2(DD)D

    .line 1092
    .line 1093
    .line 1094
    move-result-wide v3

    .line 1095
    const-wide v5, 0x404ca5dc1a63c1f8L    # 57.29577951308232

    .line 1096
    .line 1097
    .line 1098
    .line 1099
    .line 1100
    mul-double/2addr v3, v5

    .line 1101
    mul-double v3, v3, v16

    .line 1102
    .line 1103
    double-to-float v3, v3

    .line 1104
    invoke-virtual {v11, v3}, Landroid/graphics/Matrix;->preRotate(F)Z

    .line 1105
    .line 1106
    .line 1107
    goto :goto_18

    .line 1108
    :goto_1b
    neg-double v3, v3

    .line 1109
    double-to-float v3, v3

    .line 1110
    add-double v4, v64, v35

    .line 1111
    .line 1112
    double-to-float v4, v4

    .line 1113
    invoke-virtual {v11, v3, v4}, Landroid/graphics/Matrix;->preTranslate(FF)Z

    .line 1114
    .line 1115
    .line 1116
    move-wide/from16 v6, v56

    .line 1117
    .line 1118
    double-to-float v3, v6

    .line 1119
    int-to-float v4, v15

    .line 1120
    invoke-virtual {v11, v3, v4}, Landroid/graphics/Matrix;->preScale(FF)Z

    .line 1121
    .line 1122
    .line 1123
    move-wide/from16 v3, v58

    .line 1124
    .line 1125
    double-to-float v3, v3

    .line 1126
    const/4 v12, 0x0

    .line 1127
    invoke-virtual {v11, v12, v3}, Landroid/graphics/Matrix;->postTranslate(FF)Z

    .line 1128
    .line 1129
    .line 1130
    :goto_1c
    move-wide/from16 v3, v62

    .line 1131
    .line 1132
    goto :goto_1d

    .line 1133
    :cond_20
    move v15, v2

    .line 1134
    move-object v2, v3

    .line 1135
    move-wide/from16 v58, v6

    .line 1136
    .line 1137
    move/from16 v60, v8

    .line 1138
    .line 1139
    move-object/from16 v61, v12

    .line 1140
    .line 1141
    move/from16 v12, v40

    .line 1142
    .line 1143
    move-wide/from16 v6, v56

    .line 1144
    .line 1145
    double-to-float v3, v4

    .line 1146
    add-double v4, v58, v64

    .line 1147
    .line 1148
    add-double v4, v4, v35

    .line 1149
    .line 1150
    double-to-float v4, v4

    .line 1151
    invoke-virtual {v11, v3, v4}, Landroid/graphics/Matrix;->setTranslate(FF)V

    .line 1152
    .line 1153
    .line 1154
    goto :goto_1c

    .line 1155
    :goto_1d
    double-to-float v3, v3

    .line 1156
    invoke-virtual {v11, v3}, Landroid/graphics/Matrix;->preRotate(F)Z

    .line 1157
    .line 1158
    .line 1159
    if-eqz v37, :cond_21

    .line 1160
    .line 1161
    new-instance v3, Landroid/graphics/Path;

    .line 1162
    .line 1163
    invoke-direct {v3}, Landroid/graphics/Path;-><init>()V

    .line 1164
    .line 1165
    .line 1166
    move-wide/from16 v56, v6

    .line 1167
    .line 1168
    move-object v6, v3

    .line 1169
    invoke-virtual/range {v44 .. v44}, Ljava/lang/String;->length()I

    .line 1170
    .line 1171
    .line 1172
    move-result v3

    .line 1173
    const/4 v4, 0x0

    .line 1174
    const/4 v5, 0x0

    .line 1175
    move-object/from16 v38, v2

    .line 1176
    .line 1177
    const/4 v2, 0x0

    .line 1178
    move-wide v7, v0

    .line 1179
    move-object/from16 v1, v44

    .line 1180
    .line 1181
    move-object/from16 v0, p2

    .line 1182
    .line 1183
    invoke-virtual/range {v0 .. v6}, Landroid/graphics/Paint;->getTextPath(Ljava/lang/String;IIFFLandroid/graphics/Path;)V

    .line 1184
    .line 1185
    .line 1186
    move-object v3, v6

    .line 1187
    move-object/from16 v2, v48

    .line 1188
    .line 1189
    goto :goto_1e

    .line 1190
    :cond_21
    move-object/from16 v38, v2

    .line 1191
    .line 1192
    move-wide/from16 v56, v6

    .line 1193
    .line 1194
    move-object/from16 v2, v48

    .line 1195
    .line 1196
    move/from16 v3, v60

    .line 1197
    .line 1198
    move-wide v7, v0

    .line 1199
    move-object/from16 v1, v44

    .line 1200
    .line 1201
    move-object/from16 v0, p2

    .line 1202
    .line 1203
    invoke-virtual {v2, v3, v1}, Lcom/horcrux/svg/GlyphPathBag;->getOrCreateAndCache(CLjava/lang/String;)Landroid/graphics/Path;

    .line 1204
    .line 1205
    .line 1206
    move-result-object v3

    .line 1207
    :goto_1e
    new-instance v4, Landroid/graphics/RectF;

    .line 1208
    .line 1209
    invoke-direct {v4}, Landroid/graphics/RectF;-><init>()V

    .line 1210
    .line 1211
    .line 1212
    const/4 v5, 0x1

    .line 1213
    invoke-virtual {v3, v4, v5}, Landroid/graphics/Path;->computeBounds(Landroid/graphics/RectF;Z)V

    .line 1214
    .line 1215
    .line 1216
    invoke-virtual {v4}, Landroid/graphics/RectF;->width()F

    .line 1217
    .line 1218
    .line 1219
    move-result v4

    .line 1220
    cmpl-float v4, v4, v12

    .line 1221
    .line 1222
    if-nez v4, :cond_22

    .line 1223
    .line 1224
    invoke-virtual/range {p3 .. p3}, Landroid/graphics/Canvas;->save()I

    .line 1225
    .line 1226
    .line 1227
    move-object/from16 v4, p3

    .line 1228
    .line 1229
    invoke-virtual {v4, v11}, Landroid/graphics/Canvas;->concat(Landroid/graphics/Matrix;)V

    .line 1230
    .line 1231
    .line 1232
    move-object/from16 v6, p0

    .line 1233
    .line 1234
    iget-object v3, v6, Lcom/horcrux/svg/TSpanView;->emoji:Ljava/util/ArrayList;

    .line 1235
    .line 1236
    invoke-virtual {v3, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1237
    .line 1238
    .line 1239
    iget-object v3, v6, Lcom/horcrux/svg/TSpanView;->emojiTransforms:Ljava/util/ArrayList;

    .line 1240
    .line 1241
    new-instance v5, Landroid/graphics/Matrix;

    .line 1242
    .line 1243
    invoke-direct {v5, v11}, Landroid/graphics/Matrix;-><init>(Landroid/graphics/Matrix;)V

    .line 1244
    .line 1245
    .line 1246
    invoke-virtual {v3, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1247
    .line 1248
    .line 1249
    invoke-virtual {v4, v1, v12, v12, v0}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    .line 1250
    .line 1251
    .line 1252
    invoke-virtual {v4}, Landroid/graphics/Canvas;->restore()V

    .line 1253
    .line 1254
    .line 1255
    move-object/from16 v1, v49

    .line 1256
    .line 1257
    goto :goto_1f

    .line 1258
    :cond_22
    invoke-virtual {v3, v11}, Landroid/graphics/Path;->transform(Landroid/graphics/Matrix;)V

    .line 1259
    .line 1260
    .line 1261
    move-object/from16 v1, v49

    .line 1262
    .line 1263
    invoke-virtual {v1, v3}, Landroid/graphics/Path;->addPath(Landroid/graphics/Path;)V

    .line 1264
    .line 1265
    .line 1266
    goto :goto_1f

    .line 1267
    :cond_23
    move-wide v7, v0

    .line 1268
    move v15, v2

    .line 1269
    move-object/from16 v38, v3

    .line 1270
    .line 1271
    goto/16 :goto_17

    .line 1272
    .line 1273
    :goto_1f
    add-int/lit8 v3, v39, 0x1

    .line 1274
    .line 1275
    move-object/from16 v49, v1

    .line 1276
    .line 1277
    move-object/from16 v48, v2

    .line 1278
    .line 1279
    move v2, v15

    .line 1280
    move-object/from16 v12, v61

    .line 1281
    .line 1282
    move-object v6, v0

    .line 1283
    move-wide v0, v7

    .line 1284
    move/from16 v8, v41

    .line 1285
    .line 1286
    move v4, v3

    .line 1287
    move-object/from16 v3, v38

    .line 1288
    .line 1289
    goto/16 :goto_10

    .line 1290
    .line 1291
    :cond_24
    move-object/from16 v1, v49

    .line 1292
    .line 1293
    :goto_20
    return-object v1

    .line 1294
    nop

    .line 1295
    :pswitch_data_0
    .packed-switch 0x2
        :pswitch_9
        :pswitch_9
        :pswitch_9
        :pswitch_0
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_4
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
    .end packed-switch

    .line 1296
    .line 1297
    .line 1298
    .line 1299
    .line 1300
    .line 1301
    .line 1302
    .line 1303
    .line 1304
    .line 1305
    .line 1306
    .line 1307
    .line 1308
    .line 1309
    .line 1310
    .line 1311
    .line 1312
    .line 1313
    .line 1314
    .line 1315
    .line 1316
    .line 1317
    .line 1318
    .line 1319
    .line 1320
    .line 1321
    .line 1322
    .line 1323
    .line 1324
    .line 1325
    .line 1326
    .line 1327
    .line 1328
    .line 1329
    :sswitch_data_0
    .sparse-switch
        -0x669119bb -> :sswitch_2
        0x1be40 -> :sswitch_1
        0x68b6f7b -> :sswitch_0
    .end sparse-switch

    .line 1330
    .line 1331
    .line 1332
    .line 1333
    .line 1334
    .line 1335
    .line 1336
    .line 1337
    .line 1338
    .line 1339
    .line 1340
    .line 1341
    .line 1342
    .line 1343
    :pswitch_data_1
    .packed-switch 0x0
        :pswitch_a
        :pswitch_c
        :pswitch_b
    .end packed-switch
.end method

.method private getStaticLayout(Landroid/text/TextPaint;Landroid/text/Layout$Alignment;ZLandroid/text/SpannableString;I)Landroid/text/StaticLayout;
    .locals 1

    .line 1
    const/4 p0, 0x0

    .line 2
    invoke-virtual {p4}, Landroid/text/SpannableString;->length()I

    .line 3
    .line 4
    .line 5
    move-result v0

    .line 6
    invoke-static {p4, p0, v0, p1, p5}, Landroid/text/StaticLayout$Builder;->obtain(Ljava/lang/CharSequence;IILandroid/text/TextPaint;I)Landroid/text/StaticLayout$Builder;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-virtual {p0, p2}, Landroid/text/StaticLayout$Builder;->setAlignment(Landroid/text/Layout$Alignment;)Landroid/text/StaticLayout$Builder;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    const/4 p1, 0x0

    .line 15
    const/high16 p2, 0x3f800000    # 1.0f

    .line 16
    .line 17
    invoke-virtual {p0, p1, p2}, Landroid/text/StaticLayout$Builder;->setLineSpacing(FF)Landroid/text/StaticLayout$Builder;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    invoke-virtual {p0, p3}, Landroid/text/StaticLayout$Builder;->setIncludePad(Z)Landroid/text/StaticLayout$Builder;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    const/4 p1, 0x1

    .line 26
    invoke-virtual {p0, p1}, Landroid/text/StaticLayout$Builder;->setBreakStrategy(I)Landroid/text/StaticLayout$Builder;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-virtual {p0, p1}, Landroid/text/StaticLayout$Builder;->setHyphenationFrequency(I)Landroid/text/StaticLayout$Builder;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    invoke-virtual {p0}, Landroid/text/StaticLayout$Builder;->build()Landroid/text/StaticLayout;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    return-object p0
.end method

.method private getTextAnchorOffset(Lcom/horcrux/svg/TextProperties$TextAnchor;D)D
    .locals 0

    .line 1
    sget-object p0, Lcom/horcrux/svg/TSpanView$1;->$SwitchMap$com$horcrux$svg$TextProperties$TextAnchor:[I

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
    const/4 p1, 0x2

    .line 10
    if-eq p0, p1, :cond_1

    .line 11
    .line 12
    const/4 p1, 0x3

    .line 13
    if-eq p0, p1, :cond_0

    .line 14
    .line 15
    const-wide/16 p0, 0x0

    .line 16
    .line 17
    return-wide p0

    .line 18
    :cond_0
    neg-double p0, p2

    .line 19
    return-wide p0

    .line 20
    :cond_1
    neg-double p0, p2

    .line 21
    const-wide/high16 p2, 0x4000000000000000L    # 2.0

    .line 22
    .line 23
    div-double/2addr p0, p2

    .line 24
    return-wide p0
.end method

.method private setupTextPath()V
    .locals 3

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    :goto_0
    if-eqz v0, :cond_1

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    const-class v2, Lcom/horcrux/svg/TextPathView;

    .line 12
    .line 13
    if-ne v1, v2, :cond_0

    .line 14
    .line 15
    check-cast v0, Lcom/horcrux/svg/TextPathView;

    .line 16
    .line 17
    iput-object v0, p0, Lcom/horcrux/svg/TSpanView;->textPath:Lcom/horcrux/svg/TextPathView;

    .line 18
    .line 19
    return-void

    .line 20
    :cond_0
    instance-of v1, v0, Lcom/horcrux/svg/TextView;

    .line 21
    .line 22
    if-eqz v1, :cond_1

    .line 23
    .line 24
    invoke-interface {v0}, Landroid/view/ViewParent;->getParent()Landroid/view/ViewParent;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    goto :goto_0

    .line 29
    :cond_1
    return-void
.end method

.method public static visualToLogical(Ljava/lang/String;)Ljava/lang/String;
    .locals 9

    .line 1
    if-eqz p0, :cond_5

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_5

    .line 8
    .line 9
    new-instance v0, Ljava/text/Bidi;

    .line 10
    .line 11
    const/4 v1, -0x2

    .line 12
    invoke-direct {v0, p0, v1}, Ljava/text/Bidi;-><init>(Ljava/lang/String;I)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {v0}, Ljava/text/Bidi;->isLeftToRight()Z

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    if-eqz v1, :cond_0

    .line 20
    .line 21
    return-object p0

    .line 22
    :cond_0
    invoke-virtual {v0}, Ljava/text/Bidi;->getRunCount()I

    .line 23
    .line 24
    .line 25
    move-result v1

    .line 26
    new-array v2, v1, [B

    .line 27
    .line 28
    new-array v3, v1, [Ljava/lang/Integer;

    .line 29
    .line 30
    const/4 v4, 0x0

    .line 31
    move v5, v4

    .line 32
    :goto_0
    if-ge v5, v1, :cond_1

    .line 33
    .line 34
    invoke-virtual {v0, v5}, Ljava/text/Bidi;->getRunLevel(I)I

    .line 35
    .line 36
    .line 37
    move-result v6

    .line 38
    int-to-byte v6, v6

    .line 39
    aput-byte v6, v2, v5

    .line 40
    .line 41
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 42
    .line 43
    .line 44
    move-result-object v6

    .line 45
    aput-object v6, v3, v5

    .line 46
    .line 47
    add-int/lit8 v5, v5, 0x1

    .line 48
    .line 49
    goto :goto_0

    .line 50
    :cond_1
    invoke-static {v2, v4, v3, v4, v1}, Ljava/text/Bidi;->reorderVisually([BI[Ljava/lang/Object;II)V

    .line 51
    .line 52
    .line 53
    new-instance v5, Ljava/lang/StringBuilder;

    .line 54
    .line 55
    invoke-direct {v5}, Ljava/lang/StringBuilder;-><init>()V

    .line 56
    .line 57
    .line 58
    :goto_1
    if-ge v4, v1, :cond_4

    .line 59
    .line 60
    aget-object v6, v3, v4

    .line 61
    .line 62
    invoke-virtual {v6}, Ljava/lang/Integer;->intValue()I

    .line 63
    .line 64
    .line 65
    move-result v6

    .line 66
    invoke-virtual {v0, v6}, Ljava/text/Bidi;->getRunStart(I)I

    .line 67
    .line 68
    .line 69
    move-result v7

    .line 70
    invoke-virtual {v0, v6}, Ljava/text/Bidi;->getRunLimit(I)I

    .line 71
    .line 72
    .line 73
    move-result v8

    .line 74
    aget-byte v6, v2, v6

    .line 75
    .line 76
    and-int/lit8 v6, v6, 0x1

    .line 77
    .line 78
    if-eqz v6, :cond_2

    .line 79
    .line 80
    :goto_2
    add-int/lit8 v8, v8, -0x1

    .line 81
    .line 82
    if-lt v8, v7, :cond_3

    .line 83
    .line 84
    invoke-virtual {p0, v8}, Ljava/lang/String;->charAt(I)C

    .line 85
    .line 86
    .line 87
    move-result v6

    .line 88
    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 89
    .line 90
    .line 91
    goto :goto_2

    .line 92
    :cond_2
    invoke-virtual {v5, p0, v7, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/CharSequence;II)Ljava/lang/StringBuilder;

    .line 93
    .line 94
    .line 95
    :cond_3
    add-int/lit8 v4, v4, 0x1

    .line 96
    .line 97
    goto :goto_1

    .line 98
    :cond_4
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 99
    .line 100
    .line 101
    move-result-object p0

    .line 102
    :cond_5
    return-object p0
.end method


# virtual methods
.method public clearCache()V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-object v0, p0, Lcom/horcrux/svg/TSpanView;->mCachedPath:Landroid/graphics/Path;

    .line 3
    .line 4
    invoke-super {p0}, Lcom/horcrux/svg/TextView;->clearCache()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public draw(Landroid/graphics/Canvas;Landroid/graphics/Paint;F)V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/horcrux/svg/TSpanView;->mContent:Ljava/lang/String;

    .line 2
    .line 3
    if-eqz v0, :cond_4

    .line 4
    .line 5
    iget-object v0, p0, Lcom/horcrux/svg/TextView;->mInlineSize:Lcom/horcrux/svg/SVGLength;

    .line 6
    .line 7
    if-eqz v0, :cond_2

    .line 8
    .line 9
    iget-wide v0, v0, Lcom/horcrux/svg/SVGLength;->value:D

    .line 10
    .line 11
    const-wide/16 v2, 0x0

    .line 12
    .line 13
    cmpl-double v0, v0, v2

    .line 14
    .line 15
    if-eqz v0, :cond_2

    .line 16
    .line 17
    iget v0, p0, Lcom/horcrux/svg/RenderableView;->fillOpacity:F

    .line 18
    .line 19
    mul-float/2addr v0, p3

    .line 20
    invoke-virtual {p0, p2, v0}, Lcom/horcrux/svg/RenderableView;->setupFillPaint(Landroid/graphics/Paint;F)Z

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    if-eqz v0, :cond_0

    .line 25
    .line 26
    invoke-direct {p0, p1, p2}, Lcom/horcrux/svg/TSpanView;->drawWrappedText(Landroid/graphics/Canvas;Landroid/graphics/Paint;)V

    .line 27
    .line 28
    .line 29
    :cond_0
    iget v0, p0, Lcom/horcrux/svg/RenderableView;->strokeOpacity:F

    .line 30
    .line 31
    mul-float/2addr p3, v0

    .line 32
    invoke-virtual {p0, p2, p3}, Lcom/horcrux/svg/RenderableView;->setupStrokePaint(Landroid/graphics/Paint;F)Z

    .line 33
    .line 34
    .line 35
    move-result p3

    .line 36
    if-eqz p3, :cond_1

    .line 37
    .line 38
    invoke-direct {p0, p1, p2}, Lcom/horcrux/svg/TSpanView;->drawWrappedText(Landroid/graphics/Canvas;Landroid/graphics/Paint;)V

    .line 39
    .line 40
    .line 41
    :cond_1
    return-void

    .line 42
    :cond_2
    iget-object v0, p0, Lcom/horcrux/svg/TSpanView;->emoji:Ljava/util/ArrayList;

    .line 43
    .line 44
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 45
    .line 46
    .line 47
    move-result v0

    .line 48
    if-lez v0, :cond_3

    .line 49
    .line 50
    invoke-virtual {p0}, Lcom/horcrux/svg/GroupView;->getTextRootGlyphContext()Lcom/horcrux/svg/GlyphContext;

    .line 51
    .line 52
    .line 53
    move-result-object v1

    .line 54
    invoke-virtual {v1}, Lcom/horcrux/svg/GlyphContext;->getFont()Lcom/horcrux/svg/FontData;

    .line 55
    .line 56
    .line 57
    move-result-object v1

    .line 58
    invoke-direct {p0, p2, v1}, Lcom/horcrux/svg/TSpanView;->applyTextPropertiesToPaint(Landroid/graphics/Paint;Lcom/horcrux/svg/FontData;)V

    .line 59
    .line 60
    .line 61
    const/4 v1, 0x0

    .line 62
    :goto_0
    if-ge v1, v0, :cond_3

    .line 63
    .line 64
    iget-object v2, p0, Lcom/horcrux/svg/TSpanView;->emoji:Ljava/util/ArrayList;

    .line 65
    .line 66
    invoke-virtual {v2, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    move-result-object v2

    .line 70
    check-cast v2, Ljava/lang/String;

    .line 71
    .line 72
    iget-object v3, p0, Lcom/horcrux/svg/TSpanView;->emojiTransforms:Ljava/util/ArrayList;

    .line 73
    .line 74
    invoke-virtual {v3, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 75
    .line 76
    .line 77
    move-result-object v3

    .line 78
    check-cast v3, Landroid/graphics/Matrix;

    .line 79
    .line 80
    invoke-virtual {p1}, Landroid/graphics/Canvas;->save()I

    .line 81
    .line 82
    .line 83
    invoke-virtual {p1, v3}, Landroid/graphics/Canvas;->concat(Landroid/graphics/Matrix;)V

    .line 84
    .line 85
    .line 86
    const/4 v3, 0x0

    .line 87
    invoke-virtual {p1, v2, v3, v3, p2}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    .line 88
    .line 89
    .line 90
    invoke-virtual {p1}, Landroid/graphics/Canvas;->restore()V

    .line 91
    .line 92
    .line 93
    add-int/lit8 v1, v1, 0x1

    .line 94
    .line 95
    goto :goto_0

    .line 96
    :cond_3
    invoke-virtual {p0, p1, p2, p3}, Lcom/horcrux/svg/GroupView;->drawPath(Landroid/graphics/Canvas;Landroid/graphics/Paint;F)V

    .line 97
    .line 98
    .line 99
    return-void

    .line 100
    :cond_4
    invoke-virtual {p0, p1, p2}, Lcom/horcrux/svg/VirtualView;->clip(Landroid/graphics/Canvas;Landroid/graphics/Paint;)V

    .line 101
    .line 102
    .line 103
    invoke-virtual {p0, p1, p2, p3}, Lcom/horcrux/svg/GroupView;->drawGroup(Landroid/graphics/Canvas;Landroid/graphics/Paint;F)V

    .line 104
    .line 105
    .line 106
    return-void
.end method

.method public getPath(Landroid/graphics/Canvas;Landroid/graphics/Paint;)Landroid/graphics/Path;
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/horcrux/svg/TSpanView;->mCachedPath:Landroid/graphics/Path;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-object v0

    .line 6
    :cond_0
    iget-object v0, p0, Lcom/horcrux/svg/TSpanView;->mContent:Ljava/lang/String;

    .line 7
    .line 8
    if-nez v0, :cond_1

    .line 9
    .line 10
    invoke-virtual {p0, p1, p2}, Lcom/horcrux/svg/TextView;->getGroupPath(Landroid/graphics/Canvas;Landroid/graphics/Paint;)Landroid/graphics/Path;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    iput-object p1, p0, Lcom/horcrux/svg/TSpanView;->mCachedPath:Landroid/graphics/Path;

    .line 15
    .line 16
    return-object p1

    .line 17
    :cond_1
    invoke-direct {p0}, Lcom/horcrux/svg/TSpanView;->setupTextPath()V

    .line 18
    .line 19
    .line 20
    invoke-virtual {p0}, Lcom/horcrux/svg/TextView;->pushGlyphContext()V

    .line 21
    .line 22
    .line 23
    iget-object v0, p0, Lcom/horcrux/svg/TSpanView;->mContent:Ljava/lang/String;

    .line 24
    .line 25
    invoke-static {v0}, Lcom/horcrux/svg/TSpanView;->visualToLogical(Ljava/lang/String;)Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    invoke-direct {p0, v0, p2, p1}, Lcom/horcrux/svg/TSpanView;->getLinePath(Ljava/lang/String;Landroid/graphics/Paint;Landroid/graphics/Canvas;)Landroid/graphics/Path;

    .line 30
    .line 31
    .line 32
    move-result-object p1

    .line 33
    iput-object p1, p0, Lcom/horcrux/svg/TSpanView;->mCachedPath:Landroid/graphics/Path;

    .line 34
    .line 35
    invoke-virtual {p0}, Lcom/horcrux/svg/GroupView;->popGlyphContext()V

    .line 36
    .line 37
    .line 38
    iget-object p0, p0, Lcom/horcrux/svg/TSpanView;->mCachedPath:Landroid/graphics/Path;

    .line 39
    .line 40
    return-object p0
.end method

.method public getSubtreeTextChunksTotalAdvance(Landroid/graphics/Paint;)D
    .locals 5

    .line 1
    iget-wide v0, p0, Lcom/horcrux/svg/TextView;->cachedAdvance:D

    .line 2
    .line 3
    invoke-static {v0, v1}, Ljava/lang/Double;->isNaN(D)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iget-wide p0, p0, Lcom/horcrux/svg/TextView;->cachedAdvance:D

    .line 10
    .line 11
    return-wide p0

    .line 12
    :cond_0
    iget-object v0, p0, Lcom/horcrux/svg/TSpanView;->mContent:Ljava/lang/String;

    .line 13
    .line 14
    const-wide/16 v1, 0x0

    .line 15
    .line 16
    if-nez v0, :cond_3

    .line 17
    .line 18
    const/4 v0, 0x0

    .line 19
    :goto_0
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 20
    .line 21
    .line 22
    move-result v3

    .line 23
    if-ge v0, v3, :cond_2

    .line 24
    .line 25
    invoke-virtual {p0, v0}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 26
    .line 27
    .line 28
    move-result-object v3

    .line 29
    instance-of v4, v3, Lcom/horcrux/svg/TextView;

    .line 30
    .line 31
    if-eqz v4, :cond_1

    .line 32
    .line 33
    check-cast v3, Lcom/horcrux/svg/TextView;

    .line 34
    .line 35
    invoke-virtual {v3, p1}, Lcom/horcrux/svg/TextView;->getSubtreeTextChunksTotalAdvance(Landroid/graphics/Paint;)D

    .line 36
    .line 37
    .line 38
    move-result-wide v3

    .line 39
    add-double/2addr v1, v3

    .line 40
    :cond_1
    add-int/lit8 v0, v0, 0x1

    .line 41
    .line 42
    goto :goto_0

    .line 43
    :cond_2
    iput-wide v1, p0, Lcom/horcrux/svg/TextView;->cachedAdvance:D

    .line 44
    .line 45
    return-wide v1

    .line 46
    :cond_3
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 47
    .line 48
    .line 49
    move-result v3

    .line 50
    if-nez v3, :cond_4

    .line 51
    .line 52
    iput-wide v1, p0, Lcom/horcrux/svg/TextView;->cachedAdvance:D

    .line 53
    .line 54
    return-wide v1

    .line 55
    :cond_4
    invoke-virtual {p0}, Lcom/horcrux/svg/GroupView;->getTextRootGlyphContext()Lcom/horcrux/svg/GlyphContext;

    .line 56
    .line 57
    .line 58
    move-result-object v1

    .line 59
    invoke-virtual {v1}, Lcom/horcrux/svg/GlyphContext;->getFont()Lcom/horcrux/svg/FontData;

    .line 60
    .line 61
    .line 62
    move-result-object v1

    .line 63
    invoke-direct {p0, p1, v1}, Lcom/horcrux/svg/TSpanView;->applyTextPropertiesToPaint(Landroid/graphics/Paint;Lcom/horcrux/svg/FontData;)V

    .line 64
    .line 65
    .line 66
    invoke-direct {p0, p1, v1}, Lcom/horcrux/svg/TSpanView;->applySpacingAndFeatures(Landroid/graphics/Paint;Lcom/horcrux/svg/FontData;)V

    .line 67
    .line 68
    .line 69
    invoke-virtual {p1, v0}, Landroid/graphics/Paint;->measureText(Ljava/lang/String;)F

    .line 70
    .line 71
    .line 72
    move-result p1

    .line 73
    float-to-double v0, p1

    .line 74
    iput-wide v0, p0, Lcom/horcrux/svg/TextView;->cachedAdvance:D

    .line 75
    .line 76
    return-wide v0
.end method

.method public hitTest([F)I
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/horcrux/svg/TSpanView;->mContent:Ljava/lang/String;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    invoke-super {p0, p1}, Lcom/horcrux/svg/GroupView;->hitTest([F)I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0

    .line 10
    :cond_0
    iget-object v0, p0, Lcom/horcrux/svg/VirtualView;->mPath:Landroid/graphics/Path;

    .line 11
    .line 12
    const/4 v1, -0x1

    .line 13
    if-eqz v0, :cond_4

    .line 14
    .line 15
    iget-boolean v0, p0, Lcom/horcrux/svg/VirtualView;->mInvertible:Z

    .line 16
    .line 17
    if-eqz v0, :cond_4

    .line 18
    .line 19
    const/4 v0, 0x2

    .line 20
    new-array v0, v0, [F

    .line 21
    .line 22
    iget-object v2, p0, Lcom/horcrux/svg/VirtualView;->mInvMatrix:Landroid/graphics/Matrix;

    .line 23
    .line 24
    invoke-virtual {v2, v0, p1}, Landroid/graphics/Matrix;->mapPoints([F[F)V

    .line 25
    .line 26
    .line 27
    const/4 p1, 0x0

    .line 28
    aget p1, v0, p1

    .line 29
    .line 30
    invoke-static {p1}, Ljava/lang/Math;->round(F)I

    .line 31
    .line 32
    .line 33
    move-result p1

    .line 34
    const/4 v2, 0x1

    .line 35
    aget v0, v0, v2

    .line 36
    .line 37
    invoke-static {v0}, Ljava/lang/Math;->round(F)I

    .line 38
    .line 39
    .line 40
    move-result v0

    .line 41
    invoke-virtual {p0}, Lcom/horcrux/svg/RenderableView;->initBounds()V

    .line 42
    .line 43
    .line 44
    iget-object v2, p0, Lcom/horcrux/svg/VirtualView;->mRegion:Landroid/graphics/Region;

    .line 45
    .line 46
    if-eqz v2, :cond_1

    .line 47
    .line 48
    invoke-virtual {v2, p1, v0}, Landroid/graphics/Region;->contains(II)Z

    .line 49
    .line 50
    .line 51
    move-result v2

    .line 52
    if-nez v2, :cond_2

    .line 53
    .line 54
    :cond_1
    iget-object v2, p0, Lcom/horcrux/svg/VirtualView;->mStrokeRegion:Landroid/graphics/Region;

    .line 55
    .line 56
    if-eqz v2, :cond_4

    .line 57
    .line 58
    invoke-virtual {v2, p1, v0}, Landroid/graphics/Region;->contains(II)Z

    .line 59
    .line 60
    .line 61
    move-result v2

    .line 62
    if-eqz v2, :cond_4

    .line 63
    .line 64
    :cond_2
    invoke-virtual {p0}, Lcom/horcrux/svg/VirtualView;->getClipPath()Landroid/graphics/Path;

    .line 65
    .line 66
    .line 67
    move-result-object v2

    .line 68
    if-eqz v2, :cond_3

    .line 69
    .line 70
    iget-object v2, p0, Lcom/horcrux/svg/VirtualView;->mClipRegion:Landroid/graphics/Region;

    .line 71
    .line 72
    invoke-virtual {v2, p1, v0}, Landroid/graphics/Region;->contains(II)Z

    .line 73
    .line 74
    .line 75
    move-result p1

    .line 76
    if-nez p1, :cond_3

    .line 77
    .line 78
    return v1

    .line 79
    :cond_3
    invoke-virtual {p0}, Landroid/view/View;->getId()I

    .line 80
    .line 81
    .line 82
    move-result p0

    .line 83
    return p0

    .line 84
    :cond_4
    return v1
.end method

.method public invalidate()V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-object v0, p0, Lcom/horcrux/svg/TSpanView;->mCachedPath:Landroid/graphics/Path;

    .line 3
    .line 4
    invoke-super {p0}, Lcom/horcrux/svg/TextView;->invalidate()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public setContent(Ljava/lang/String;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/horcrux/svg/TSpanView;->mContent:Ljava/lang/String;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/horcrux/svg/TSpanView;->invalidate()V

    .line 4
    .line 5
    .line 6
    return-void
.end method
