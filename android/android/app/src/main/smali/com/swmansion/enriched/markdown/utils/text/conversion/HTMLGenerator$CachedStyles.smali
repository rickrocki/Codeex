.class final Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "CachedStyles"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;


# instance fields
.field private final blockquoteBgColor:Ljava/lang/String;

.field private final blockquoteBorderColor:Ljava/lang/String;

.field private final blockquoteBorderRadiusCorners:Ljava/lang/String;

.field private final blockquoteBorderWidth:I

.field private final blockquoteColor:Ljava/lang/String;

.field private final blockquoteFontSize:I

.field private final blockquoteGapWidth:I

.field private final blockquoteMarginBottom:I

.field private final blockquoteNestedMargin:Ljava/lang/String;

.field private final blockquotePaddingVertical:Ljava/lang/String;

.field private final blockquoteParagraphMargin:Ljava/lang/String;

.field private final codeBgColor:Ljava/lang/String;

.field private final codeBlockBgColor:Ljava/lang/String;

.field private final codeBlockBorderRadius:I

.field private final codeBlockColor:Ljava/lang/String;

.field private final codeBlockFontSize:I

.field private final codeBlockMarginBottom:I

.field private final codeBlockPadding:I

.field private final codeBorderRadius:Ljava/lang/String;

.field private final codeColor:Ljava/lang/String;

.field private final codeFontSize:Ljava/lang/String;

.field private final codePadding:Ljava/lang/String;

.field private final dimDensity:F

.field private final emphasisColor:Ljava/lang/String;

.field private final fontDensity:F

.field private final headingColors:[Ljava/lang/String;

.field private final headingFontSizes:[I

.field private final headingFontWeights:[Ljava/lang/String;

.field private final headingMarginBottoms:[I

.field private final highlightBackgroundColor:Ljava/lang/String;

.field private final highlightColor:Ljava/lang/String;

.field private final imageBorderRadius:I

.field private final imageMarginBottom:I

.field private final inlineImageHeight:Ljava/lang/String;

.field private final inlineImageVerticalAlign:Ljava/lang/String;

.field private final linkColor:Ljava/lang/String;

.field private final linkFontFamily:Ljava/lang/String;

.field private final linkUnderline:Z

.field private final listColor:Ljava/lang/String;

.field private final listFontSize:I

.field private final listMarginBottom:I

.field private final listMarginLeft:I

.field private final paragraphColor:Ljava/lang/String;

.field private final paragraphFontSize:I

.field private final paragraphMarginBottom:I

.field private final strikethroughColor:Ljava/lang/String;

.field private final strongColor:Ljava/lang/String;

.field private final taskBorderColor:Ljava/lang/String;

.field private final taskCheckboxBorderRadius:I

.field private final taskCheckboxSize:I

.field private final taskCheckedColor:Ljava/lang/String;

.field private final taskCheckmarkColor:Ljava/lang/String;

.field private final underlineColor:Ljava/lang/String;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->Companion:Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;FF)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->fontDensity:F

    .line 8
    .line 9
    iput p3, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->dimDensity:F

    .line 10
    .line 11
    const-string p2, "8px"

    .line 12
    .line 13
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->blockquotePaddingVertical:Ljava/lang/String;

    .line 14
    .line 15
    const-string p2, "border-start-end-radius: 8px; border-end-end-radius: 8px"

    .line 16
    .line 17
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->blockquoteBorderRadiusCorners:Ljava/lang/String;

    .line 18
    .line 19
    const-string p2, "8px 0 0 0"

    .line 20
    .line 21
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->blockquoteNestedMargin:Ljava/lang/String;

    .line 22
    .line 23
    const-string p2, "0 0 4px 0"

    .line 24
    .line 25
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->blockquoteParagraphMargin:Ljava/lang/String;

    .line 26
    .line 27
    const-string p2, "1.2em"

    .line 28
    .line 29
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->inlineImageHeight:Ljava/lang/String;

    .line 30
    .line 31
    const-string p2, "-0.2em"

    .line 32
    .line 33
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->inlineImageVerticalAlign:Ljava/lang/String;

    .line 34
    .line 35
    const-string p2, "2px 4px"

    .line 36
    .line 37
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->codePadding:Ljava/lang/String;

    .line 38
    .line 39
    const-string p2, "4px"

    .line 40
    .line 41
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->codeBorderRadius:Ljava/lang/String;

    .line 42
    .line 43
    const-string p2, "1em"

    .line 44
    .line 45
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->codeFontSize:Ljava/lang/String;

    .line 46
    .line 47
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getParagraphStyle()Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 48
    .line 49
    .line 50
    move-result-object p2

    .line 51
    sget-object p3, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->Companion:Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;

    .line 52
    .line 53
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->getColor()I

    .line 54
    .line 55
    .line 56
    move-result v0

    .line 57
    invoke-static {p3, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;->access$colorToCSS(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;I)Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object v0

    .line 61
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->paragraphColor:Ljava/lang/String;

    .line 62
    .line 63
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->getFontSize()F

    .line 64
    .line 65
    .line 66
    move-result v0

    .line 67
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->fontPx(F)I

    .line 68
    .line 69
    .line 70
    move-result v0

    .line 71
    iput v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->paragraphFontSize:I

    .line 72
    .line 73
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->getMarginBottom()F

    .line 74
    .line 75
    .line 76
    move-result p2

    .line 77
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->dimPx(F)I

    .line 78
    .line 79
    .line 80
    move-result p2

    .line 81
    iput p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->paragraphMarginBottom:I

    .line 82
    .line 83
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getCodeBlockStyle()Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 84
    .line 85
    .line 86
    move-result-object p2

    .line 87
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getColor()I

    .line 88
    .line 89
    .line 90
    move-result v0

    .line 91
    invoke-static {p3, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;->access$colorToCSS(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;I)Ljava/lang/String;

    .line 92
    .line 93
    .line 94
    move-result-object v0

    .line 95
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->codeBlockColor:Ljava/lang/String;

    .line 96
    .line 97
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getBackgroundColor()I

    .line 98
    .line 99
    .line 100
    move-result v0

    .line 101
    invoke-static {p3, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;->access$colorToCSS(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;I)Ljava/lang/String;

    .line 102
    .line 103
    .line 104
    move-result-object v0

    .line 105
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->codeBlockBgColor:Ljava/lang/String;

    .line 106
    .line 107
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getFontSize()F

    .line 108
    .line 109
    .line 110
    move-result v0

    .line 111
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->fontPx(F)I

    .line 112
    .line 113
    .line 114
    move-result v0

    .line 115
    iput v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->codeBlockFontSize:I

    .line 116
    .line 117
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getPadding()F

    .line 118
    .line 119
    .line 120
    move-result v0

    .line 121
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->dimPx(F)I

    .line 122
    .line 123
    .line 124
    move-result v0

    .line 125
    iput v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->codeBlockPadding:I

    .line 126
    .line 127
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getBorderRadius()F

    .line 128
    .line 129
    .line 130
    move-result v0

    .line 131
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->dimPx(F)I

    .line 132
    .line 133
    .line 134
    move-result v0

    .line 135
    iput v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->codeBlockBorderRadius:I

    .line 136
    .line 137
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getMarginBottom()F

    .line 138
    .line 139
    .line 140
    move-result p2

    .line 141
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->dimPx(F)I

    .line 142
    .line 143
    .line 144
    move-result p2

    .line 145
    iput p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->codeBlockMarginBottom:I

    .line 146
    .line 147
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getCodeStyle()Lcom/swmansion/enriched/markdown/styles/CodeStyle;

    .line 148
    .line 149
    .line 150
    move-result-object p2

    .line 151
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/CodeStyle;->getColor()I

    .line 152
    .line 153
    .line 154
    move-result v0

    .line 155
    invoke-static {p3, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;->access$colorToCSS(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;I)Ljava/lang/String;

    .line 156
    .line 157
    .line 158
    move-result-object v0

    .line 159
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->codeColor:Ljava/lang/String;

    .line 160
    .line 161
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/CodeStyle;->getBackgroundColor()I

    .line 162
    .line 163
    .line 164
    move-result p2

    .line 165
    invoke-static {p3, p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;->access$colorToCSS(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;I)Ljava/lang/String;

    .line 166
    .line 167
    .line 168
    move-result-object p2

    .line 169
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->codeBgColor:Ljava/lang/String;

    .line 170
    .line 171
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getBlockquoteStyle()Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;

    .line 172
    .line 173
    .line 174
    move-result-object p2

    .line 175
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getColor()I

    .line 176
    .line 177
    .line 178
    move-result v0

    .line 179
    invoke-static {p3, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;->access$colorToCSS(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;I)Ljava/lang/String;

    .line 180
    .line 181
    .line 182
    move-result-object v0

    .line 183
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->blockquoteColor:Ljava/lang/String;

    .line 184
    .line 185
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getBackgroundColor()Ljava/lang/Integer;

    .line 186
    .line 187
    .line 188
    move-result-object v0

    .line 189
    const/4 v1, 0x0

    .line 190
    if-eqz v0, :cond_0

    .line 191
    .line 192
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 193
    .line 194
    .line 195
    move-result v0

    .line 196
    goto :goto_0

    .line 197
    :cond_0
    move v0, v1

    .line 198
    :goto_0
    invoke-static {p3, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;->access$colorToCSS(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;I)Ljava/lang/String;

    .line 199
    .line 200
    .line 201
    move-result-object v0

    .line 202
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->blockquoteBgColor:Ljava/lang/String;

    .line 203
    .line 204
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getBorderColor()I

    .line 205
    .line 206
    .line 207
    move-result v0

    .line 208
    invoke-static {p3, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;->access$colorToCSS(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;I)Ljava/lang/String;

    .line 209
    .line 210
    .line 211
    move-result-object v0

    .line 212
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->blockquoteBorderColor:Ljava/lang/String;

    .line 213
    .line 214
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getBorderWidth()F

    .line 215
    .line 216
    .line 217
    move-result v0

    .line 218
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->dimPx(F)I

    .line 219
    .line 220
    .line 221
    move-result v0

    .line 222
    iput v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->blockquoteBorderWidth:I

    .line 223
    .line 224
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getGapWidth()F

    .line 225
    .line 226
    .line 227
    move-result v0

    .line 228
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->dimPx(F)I

    .line 229
    .line 230
    .line 231
    move-result v0

    .line 232
    iput v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->blockquoteGapWidth:I

    .line 233
    .line 234
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getMarginBottom()F

    .line 235
    .line 236
    .line 237
    move-result v0

    .line 238
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->dimPx(F)I

    .line 239
    .line 240
    .line 241
    move-result v0

    .line 242
    iput v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->blockquoteMarginBottom:I

    .line 243
    .line 244
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;->getFontSize()F

    .line 245
    .line 246
    .line 247
    move-result p2

    .line 248
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->fontPx(F)I

    .line 249
    .line 250
    .line 251
    move-result p2

    .line 252
    iput p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->blockquoteFontSize:I

    .line 253
    .line 254
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getListStyle()Lcom/swmansion/enriched/markdown/styles/ListStyle;

    .line 255
    .line 256
    .line 257
    move-result-object p2

    .line 258
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getColor()I

    .line 259
    .line 260
    .line 261
    move-result v0

    .line 262
    invoke-static {p3, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;->access$colorToCSS(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;I)Ljava/lang/String;

    .line 263
    .line 264
    .line 265
    move-result-object v0

    .line 266
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->listColor:Ljava/lang/String;

    .line 267
    .line 268
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getFontSize()F

    .line 269
    .line 270
    .line 271
    move-result v0

    .line 272
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->fontPx(F)I

    .line 273
    .line 274
    .line 275
    move-result v0

    .line 276
    iput v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->listFontSize:I

    .line 277
    .line 278
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getMarginBottom()F

    .line 279
    .line 280
    .line 281
    move-result v0

    .line 282
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->dimPx(F)I

    .line 283
    .line 284
    .line 285
    move-result v0

    .line 286
    iput v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->listMarginBottom:I

    .line 287
    .line 288
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getMarginLeft()F

    .line 289
    .line 290
    .line 291
    move-result p2

    .line 292
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->dimPx(F)I

    .line 293
    .line 294
    .line 295
    move-result p2

    .line 296
    iput p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->listMarginLeft:I

    .line 297
    .line 298
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTaskListStyle()Lcom/swmansion/enriched/markdown/styles/TaskListStyle;

    .line 299
    .line 300
    .line 301
    move-result-object p2

    .line 302
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->getCheckedColor()I

    .line 303
    .line 304
    .line 305
    move-result v0

    .line 306
    invoke-static {p3, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;->access$colorToCSS(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;I)Ljava/lang/String;

    .line 307
    .line 308
    .line 309
    move-result-object v0

    .line 310
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->taskCheckedColor:Ljava/lang/String;

    .line 311
    .line 312
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->getBorderColor()I

    .line 313
    .line 314
    .line 315
    move-result v0

    .line 316
    invoke-static {p3, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;->access$colorToCSS(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;I)Ljava/lang/String;

    .line 317
    .line 318
    .line 319
    move-result-object v0

    .line 320
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->taskBorderColor:Ljava/lang/String;

    .line 321
    .line 322
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->getCheckmarkColor()I

    .line 323
    .line 324
    .line 325
    move-result v0

    .line 326
    invoke-static {p3, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;->access$colorToCSS(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;I)Ljava/lang/String;

    .line 327
    .line 328
    .line 329
    move-result-object v0

    .line 330
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->taskCheckmarkColor:Ljava/lang/String;

    .line 331
    .line 332
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->getCheckboxSize()F

    .line 333
    .line 334
    .line 335
    move-result v0

    .line 336
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->dimPx(F)I

    .line 337
    .line 338
    .line 339
    move-result v0

    .line 340
    iput v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->taskCheckboxSize:I

    .line 341
    .line 342
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/TaskListStyle;->getCheckboxBorderRadius()F

    .line 343
    .line 344
    .line 345
    move-result p2

    .line 346
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->dimPx(F)I

    .line 347
    .line 348
    .line 349
    move-result p2

    .line 350
    iput p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->taskCheckboxBorderRadius:I

    .line 351
    .line 352
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getLinkStyle()Lcom/swmansion/enriched/markdown/styles/LinkStyle;

    .line 353
    .line 354
    .line 355
    move-result-object p2

    .line 356
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/LinkStyle;->getFontFamily()Ljava/lang/String;

    .line 357
    .line 358
    .line 359
    move-result-object p2

    .line 360
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->linkFontFamily:Ljava/lang/String;

    .line 361
    .line 362
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getLinkStyle()Lcom/swmansion/enriched/markdown/styles/LinkStyle;

    .line 363
    .line 364
    .line 365
    move-result-object p2

    .line 366
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/LinkStyle;->getColor()I

    .line 367
    .line 368
    .line 369
    move-result p2

    .line 370
    invoke-static {p3, p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;->access$colorToCSS(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;I)Ljava/lang/String;

    .line 371
    .line 372
    .line 373
    move-result-object p2

    .line 374
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->linkColor:Ljava/lang/String;

    .line 375
    .line 376
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getLinkStyle()Lcom/swmansion/enriched/markdown/styles/LinkStyle;

    .line 377
    .line 378
    .line 379
    move-result-object p2

    .line 380
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/LinkStyle;->getUnderline()Z

    .line 381
    .line 382
    .line 383
    move-result p2

    .line 384
    iput-boolean p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->linkUnderline:Z

    .line 385
    .line 386
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getStrongStyle()Lcom/swmansion/enriched/markdown/styles/StrongStyle;

    .line 387
    .line 388
    .line 389
    move-result-object p2

    .line 390
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/StrongStyle;->getColor()Ljava/lang/Integer;

    .line 391
    .line 392
    .line 393
    move-result-object p2

    .line 394
    const/4 v0, 0x0

    .line 395
    if-eqz p2, :cond_1

    .line 396
    .line 397
    invoke-virtual {p2}, Ljava/lang/Integer;->intValue()I

    .line 398
    .line 399
    .line 400
    move-result v2

    .line 401
    if-eqz v2, :cond_1

    .line 402
    .line 403
    invoke-virtual {p2}, Ljava/lang/Integer;->intValue()I

    .line 404
    .line 405
    .line 406
    move-result p2

    .line 407
    invoke-static {p3, p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;->access$colorToCSS(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;I)Ljava/lang/String;

    .line 408
    .line 409
    .line 410
    move-result-object p2

    .line 411
    goto :goto_1

    .line 412
    :cond_1
    move-object p2, v0

    .line 413
    :goto_1
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->strongColor:Ljava/lang/String;

    .line 414
    .line 415
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getEmphasisStyle()Lcom/swmansion/enriched/markdown/styles/EmphasisStyle;

    .line 416
    .line 417
    .line 418
    move-result-object p2

    .line 419
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/EmphasisStyle;->getColor()Ljava/lang/Integer;

    .line 420
    .line 421
    .line 422
    move-result-object p2

    .line 423
    if-eqz p2, :cond_2

    .line 424
    .line 425
    invoke-virtual {p2}, Ljava/lang/Integer;->intValue()I

    .line 426
    .line 427
    .line 428
    move-result v2

    .line 429
    if-eqz v2, :cond_2

    .line 430
    .line 431
    invoke-virtual {p2}, Ljava/lang/Integer;->intValue()I

    .line 432
    .line 433
    .line 434
    move-result p2

    .line 435
    invoke-static {p3, p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;->access$colorToCSS(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;I)Ljava/lang/String;

    .line 436
    .line 437
    .line 438
    move-result-object p2

    .line 439
    goto :goto_2

    .line 440
    :cond_2
    move-object p2, v0

    .line 441
    :goto_2
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->emphasisColor:Ljava/lang/String;

    .line 442
    .line 443
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getStrikethroughStyle()Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;

    .line 444
    .line 445
    .line 446
    move-result-object p2

    .line 447
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/StrikethroughStyle;->getColor()I

    .line 448
    .line 449
    .line 450
    move-result p2

    .line 451
    if-eqz p2, :cond_3

    .line 452
    .line 453
    invoke-static {p3, p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;->access$colorToCSS(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;I)Ljava/lang/String;

    .line 454
    .line 455
    .line 456
    move-result-object p2

    .line 457
    goto :goto_3

    .line 458
    :cond_3
    move-object p2, v0

    .line 459
    :goto_3
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->strikethroughColor:Ljava/lang/String;

    .line 460
    .line 461
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getUnderlineStyle()Lcom/swmansion/enriched/markdown/styles/UnderlineStyle;

    .line 462
    .line 463
    .line 464
    move-result-object p2

    .line 465
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/UnderlineStyle;->getColor()I

    .line 466
    .line 467
    .line 468
    move-result p2

    .line 469
    if-eqz p2, :cond_4

    .line 470
    .line 471
    invoke-static {p3, p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;->access$colorToCSS(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;I)Ljava/lang/String;

    .line 472
    .line 473
    .line 474
    move-result-object v0

    .line 475
    :cond_4
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->underlineColor:Ljava/lang/String;

    .line 476
    .line 477
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getHighlightStyle()Lcom/swmansion/enriched/markdown/styles/HighlightStyle;

    .line 478
    .line 479
    .line 480
    move-result-object p2

    .line 481
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;->getColor()I

    .line 482
    .line 483
    .line 484
    move-result p2

    .line 485
    invoke-static {p3, p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;->access$colorToCSS(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;I)Ljava/lang/String;

    .line 486
    .line 487
    .line 488
    move-result-object p2

    .line 489
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->highlightColor:Ljava/lang/String;

    .line 490
    .line 491
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getHighlightStyle()Lcom/swmansion/enriched/markdown/styles/HighlightStyle;

    .line 492
    .line 493
    .line 494
    move-result-object p2

    .line 495
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/HighlightStyle;->getBackgroundColor()I

    .line 496
    .line 497
    .line 498
    move-result p2

    .line 499
    invoke-static {p3, p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;->access$colorToCSS(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;I)Ljava/lang/String;

    .line 500
    .line 501
    .line 502
    move-result-object p2

    .line 503
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->highlightBackgroundColor:Ljava/lang/String;

    .line 504
    .line 505
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getImageStyle()Lcom/swmansion/enriched/markdown/styles/ImageStyle;

    .line 506
    .line 507
    .line 508
    move-result-object p2

    .line 509
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->getMarginBottom()F

    .line 510
    .line 511
    .line 512
    move-result p3

    .line 513
    invoke-direct {p0, p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->dimPx(F)I

    .line 514
    .line 515
    .line 516
    move-result p3

    .line 517
    iput p3, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->imageMarginBottom:I

    .line 518
    .line 519
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/ImageStyle;->getBorderRadius()F

    .line 520
    .line 521
    .line 522
    move-result p2

    .line 523
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->dimPx(F)I

    .line 524
    .line 525
    .line 526
    move-result p2

    .line 527
    iput p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->imageBorderRadius:I

    .line 528
    .line 529
    const/4 p2, 0x6

    .line 530
    new-array p3, p2, [I

    .line 531
    .line 532
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->headingFontSizes:[I

    .line 533
    .line 534
    new-array p3, p2, [Ljava/lang/String;

    .line 535
    .line 536
    move v0, v1

    .line 537
    :goto_4
    const-string v2, ""

    .line 538
    .line 539
    if-ge v0, p2, :cond_5

    .line 540
    .line 541
    aput-object v2, p3, v0

    .line 542
    .line 543
    add-int/lit8 v0, v0, 0x1

    .line 544
    .line 545
    goto :goto_4

    .line 546
    :cond_5
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->headingFontWeights:[Ljava/lang/String;

    .line 547
    .line 548
    new-array p3, p2, [Ljava/lang/String;

    .line 549
    .line 550
    :goto_5
    if-ge v1, p2, :cond_6

    .line 551
    .line 552
    aput-object v2, p3, v1

    .line 553
    .line 554
    add-int/lit8 v1, v1, 0x1

    .line 555
    .line 556
    goto :goto_5

    .line 557
    :cond_6
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->headingColors:[Ljava/lang/String;

    .line 558
    .line 559
    new-array p2, p2, [I

    .line 560
    .line 561
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->headingMarginBottoms:[I

    .line 562
    .line 563
    const/4 p2, 0x1

    .line 564
    :goto_6
    const/4 p3, 0x7

    .line 565
    if-ge p2, p3, :cond_7

    .line 566
    .line 567
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getHeadingStyles()[Lcom/swmansion/enriched/markdown/styles/HeadingStyle;

    .line 568
    .line 569
    .line 570
    move-result-object p3

    .line 571
    aget-object p3, p3, p2

    .line 572
    .line 573
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 574
    .line 575
    .line 576
    add-int/lit8 v0, p2, -0x1

    .line 577
    .line 578
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->headingFontSizes:[I

    .line 579
    .line 580
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/HeadingStyle;->getFontSize()F

    .line 581
    .line 582
    .line 583
    move-result v2

    .line 584
    invoke-direct {p0, v2}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->fontPx(F)I

    .line 585
    .line 586
    .line 587
    move-result v2

    .line 588
    aput v2, v1, v0

    .line 589
    .line 590
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->headingFontWeights:[Ljava/lang/String;

    .line 591
    .line 592
    sget-object v2, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->Companion:Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;

    .line 593
    .line 594
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/HeadingStyle;->getFontWeight()Ljava/lang/String;

    .line 595
    .line 596
    .line 597
    move-result-object v3

    .line 598
    invoke-virtual {v2, v3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;->fontWeightToCSS(Ljava/lang/String;)Ljava/lang/String;

    .line 599
    .line 600
    .line 601
    move-result-object v3

    .line 602
    aput-object v3, v1, v0

    .line 603
    .line 604
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->headingColors:[Ljava/lang/String;

    .line 605
    .line 606
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/HeadingStyle;->getColor()I

    .line 607
    .line 608
    .line 609
    move-result v3

    .line 610
    invoke-static {v2, v3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;->access$colorToCSS(Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles$Companion;I)Ljava/lang/String;

    .line 611
    .line 612
    .line 613
    move-result-object v2

    .line 614
    aput-object v2, v1, v0

    .line 615
    .line 616
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->headingMarginBottoms:[I

    .line 617
    .line 618
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/styles/HeadingStyle;->getMarginBottom()F

    .line 619
    .line 620
    .line 621
    move-result p3

    .line 622
    invoke-direct {p0, p3}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->dimPx(F)I

    .line 623
    .line 624
    .line 625
    move-result p3

    .line 626
    aput p3, v1, v0

    .line 627
    .line 628
    add-int/lit8 p2, p2, 0x1

    .line 629
    .line 630
    goto :goto_6

    .line 631
    :cond_7
    return-void
.end method

.method private final dimPx(F)I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->dimDensity:F

    .line 2
    .line 3
    div-float/2addr p1, p0

    .line 4
    float-to-int p0, p1

    .line 5
    return p0
.end method

.method private final fontPx(F)I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->fontDensity:F

    .line 2
    .line 3
    div-float/2addr p1, p0

    .line 4
    float-to-int p0, p1

    .line 5
    return p0
.end method


# virtual methods
.method public final getBlockquoteBgColor()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->blockquoteBgColor:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBlockquoteBorderColor()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->blockquoteBorderColor:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBlockquoteBorderRadiusCorners()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->blockquoteBorderRadiusCorners:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBlockquoteBorderWidth()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->blockquoteBorderWidth:I

    .line 2
    .line 3
    return p0
.end method

.method public final getBlockquoteColor()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->blockquoteColor:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBlockquoteFontSize()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->blockquoteFontSize:I

    .line 2
    .line 3
    return p0
.end method

.method public final getBlockquoteGapWidth()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->blockquoteGapWidth:I

    .line 2
    .line 3
    return p0
.end method

.method public final getBlockquoteMarginBottom()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->blockquoteMarginBottom:I

    .line 2
    .line 3
    return p0
.end method

.method public final getBlockquoteNestedMargin()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->blockquoteNestedMargin:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBlockquotePaddingVertical()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->blockquotePaddingVertical:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getBlockquoteParagraphMargin()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->blockquoteParagraphMargin:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCodeBgColor()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->codeBgColor:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCodeBlockBgColor()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->codeBlockBgColor:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCodeBlockBorderRadius()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->codeBlockBorderRadius:I

    .line 2
    .line 3
    return p0
.end method

.method public final getCodeBlockColor()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->codeBlockColor:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCodeBlockFontSize()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->codeBlockFontSize:I

    .line 2
    .line 3
    return p0
.end method

.method public final getCodeBlockMarginBottom()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->codeBlockMarginBottom:I

    .line 2
    .line 3
    return p0
.end method

.method public final getCodeBlockPadding()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->codeBlockPadding:I

    .line 2
    .line 3
    return p0
.end method

.method public final getCodeBorderRadius()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->codeBorderRadius:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCodeColor()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->codeColor:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCodeFontSize()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->codeFontSize:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCodePadding()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->codePadding:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEmphasisColor()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->emphasisColor:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getHeadingColors()[Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->headingColors:[Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getHeadingFontSizes()[I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->headingFontSizes:[I

    .line 2
    .line 3
    return-object p0
.end method

.method public final getHeadingFontWeights()[Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->headingFontWeights:[Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getHeadingMarginBottoms()[I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->headingMarginBottoms:[I

    .line 2
    .line 3
    return-object p0
.end method

.method public final getHighlightBackgroundColor()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->highlightBackgroundColor:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getHighlightColor()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->highlightColor:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getImageBorderRadius()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->imageBorderRadius:I

    .line 2
    .line 3
    return p0
.end method

.method public final getImageMarginBottom()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->imageMarginBottom:I

    .line 2
    .line 3
    return p0
.end method

.method public final getInlineImageHeight()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->inlineImageHeight:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getInlineImageVerticalAlign()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->inlineImageVerticalAlign:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLinkColor()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->linkColor:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLinkFontFamily()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->linkFontFamily:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLinkUnderline()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->linkUnderline:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getListColor()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->listColor:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getListFontSize()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->listFontSize:I

    .line 2
    .line 3
    return p0
.end method

.method public final getListMarginBottom()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->listMarginBottom:I

    .line 2
    .line 3
    return p0
.end method

.method public final getListMarginLeft()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->listMarginLeft:I

    .line 2
    .line 3
    return p0
.end method

.method public final getParagraphColor()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->paragraphColor:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getParagraphFontSize()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->paragraphFontSize:I

    .line 2
    .line 3
    return p0
.end method

.method public final getParagraphMarginBottom()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->paragraphMarginBottom:I

    .line 2
    .line 3
    return p0
.end method

.method public final getStrikethroughColor()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->strikethroughColor:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getStrongColor()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->strongColor:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTaskBorderColor()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->taskBorderColor:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTaskCheckboxBorderRadius()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->taskCheckboxBorderRadius:I

    .line 2
    .line 3
    return p0
.end method

.method public final getTaskCheckboxSize()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->taskCheckboxSize:I

    .line 2
    .line 3
    return p0
.end method

.method public final getTaskCheckedColor()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->taskCheckedColor:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTaskCheckmarkColor()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->taskCheckmarkColor:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getUnderlineColor()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$CachedStyles;->underlineColor:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method
