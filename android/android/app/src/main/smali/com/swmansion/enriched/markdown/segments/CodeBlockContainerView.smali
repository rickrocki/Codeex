.class public final Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;
.super Landroid/widget/FrameLayout;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/segments/BlockSegmentView;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;,
        Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$CopyIconDrawable;,
        Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$WrapIconDrawable;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;

.field private static final HEADER_ICON_SCALE:F = 1.08f

.field private static final HEADER_LABEL_SCALE:F = 0.85f

.field private static final headerTypeface:Landroid/graphics/Typeface;


# instance fields
.field private accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

.field private appliedTextMaxWidth:I

.field private final borderW:I

.field private code:Ljava/lang/String;

.field private final codeBlockStyle:Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

.field private final copyButton:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$copyButton$1;

.field private final dividerPaint:Landroid/graphics/Paint;

.field private dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

.field private fenceChar:Ljava/lang/String;

.field private final headerH:I

.field private horizontalClaimed:Z

.field private final inset:I

.field private language:Ljava/lang/String;

.field private final languageView:Lx9;

.field private onWrapToggle:Lkotlin/jvm/functions/Function1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation
.end field

.field private pending:Z

.field private final scrollView:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$scrollView$1;

.field private showsWrapButton:Z

.field private final tapDetector:Landroid/view/GestureDetector;

.field private final textView:Lx9;

.field private touchDownX:F

.field private touchDownY:F

.field private verticalClaimed:Z

.field private final verticalScrollView:Landroid/widget/ScrollView;

.field private final wrapButton:Lr8;

.field private final wrapIcon:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$WrapIconDrawable;

.field private wrapped:Z


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->Companion:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;

    .line 8
    .line 9
    const-string v0, "sans-serif-medium"

    .line 10
    .line 11
    const/4 v1, 0x0

    .line 12
    invoke-static {v0, v1}, Landroid/graphics/Typeface;->create(Ljava/lang/String;I)Landroid/graphics/Typeface;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    sput-object v0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->headerTypeface:Landroid/graphics/Typeface;

    .line 20
    .line 21
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Lcom/swmansion/enriched/markdown/styles/StyleConfig;)V
    .locals 23

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    invoke-direct/range {p0 .. p1}, Landroid/widget/FrameLayout;-><init>(Landroid/content/Context;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual/range {p2 .. p2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getCodeBlockStyle()Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    iput-object v2, v0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->codeBlockStyle:Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 19
    .line 20
    sget-object v3, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->Companion:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;

    .line 21
    .line 22
    invoke-static {v3, v2}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;->access$contentInset(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;)I

    .line 23
    .line 24
    .line 25
    move-result v4

    .line 26
    iput v4, v0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->inset:I

    .line 27
    .line 28
    invoke-static {v3, v2}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;->access$borderPx(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;)I

    .line 29
    .line 30
    .line 31
    move-result v5

    .line 32
    iput v5, v0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->borderW:I

    .line 33
    .line 34
    invoke-static {v3, v2}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;->access$headerHeight(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;)I

    .line 35
    .line 36
    .line 37
    move-result v6

    .line 38
    iput v6, v0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->headerH:I

    .line 39
    .line 40
    new-instance v6, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 41
    .line 42
    invoke-direct {v6}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;-><init>()V

    .line 43
    .line 44
    .line 45
    iput-object v6, v0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 46
    .line 47
    new-instance v7, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 48
    .line 49
    const/16 v21, 0x1fff

    .line 50
    .line 51
    const/16 v22, 0x0

    .line 52
    .line 53
    const/4 v8, 0x0

    .line 54
    const/4 v9, 0x0

    .line 55
    const/4 v10, 0x0

    .line 56
    const/4 v11, 0x0

    .line 57
    const/4 v12, 0x0

    .line 58
    const/4 v13, 0x0

    .line 59
    const/4 v14, 0x0

    .line 60
    const/4 v15, 0x0

    .line 61
    const/16 v16, 0x0

    .line 62
    .line 63
    const/16 v17, 0x0

    .line 64
    .line 65
    const/16 v18, 0x0

    .line 66
    .line 67
    const/16 v19, 0x0

    .line 68
    .line 69
    const/16 v20, 0x0

    .line 70
    .line 71
    invoke-direct/range {v7 .. v22}, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 72
    .line 73
    .line 74
    iput-object v7, v0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 75
    .line 76
    const-string v6, ""

    .line 77
    .line 78
    iput-object v6, v0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->code:Ljava/lang/String;

    .line 79
    .line 80
    const-string v6, "`"

    .line 81
    .line 82
    iput-object v6, v0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->fenceChar:Ljava/lang/String;

    .line 83
    .line 84
    const v6, 0x7fffffff

    .line 85
    .line 86
    .line 87
    iput v6, v0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->appliedTextMaxWidth:I

    .line 88
    .line 89
    new-instance v6, Lx9;

    .line 90
    .line 91
    const/4 v7, 0x0

    .line 92
    invoke-direct {v6, v1, v7}, Lx9;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;)V

    .line 93
    .line 94
    .line 95
    const/4 v8, 0x0

    .line 96
    invoke-virtual {v6, v8}, Landroid/widget/TextView;->setIncludeFontPadding(Z)V

    .line 97
    .line 98
    .line 99
    const/high16 v9, 0x3f800000    # 1.0f

    .line 100
    .line 101
    const/4 v10, 0x0

    .line 102
    invoke-virtual {v6, v10, v9}, Landroid/widget/TextView;->setLineSpacing(FF)V

    .line 103
    .line 104
    .line 105
    invoke-virtual {v6, v8}, Landroid/widget/TextView;->setBreakStrategy(I)V

    .line 106
    .line 107
    .line 108
    invoke-virtual {v6, v8}, Landroid/widget/TextView;->setHyphenationFrequency(I)V

    .line 109
    .line 110
    .line 111
    invoke-virtual {v6, v8}, Landroid/view/View;->setLayoutDirection(I)V

    .line 112
    .line 113
    .line 114
    const/4 v9, 0x3

    .line 115
    invoke-virtual {v6, v9}, Landroid/view/View;->setTextDirection(I)V

    .line 116
    .line 117
    .line 118
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getFontSize()F

    .line 119
    .line 120
    .line 121
    move-result v9

    .line 122
    invoke-virtual {v6, v8, v9}, Lx9;->setTextSize(IF)V

    .line 123
    .line 124
    .line 125
    invoke-static {v3, v2, v1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;->access$createCodePaint(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;Landroid/content/Context;)Landroid/text/TextPaint;

    .line 126
    .line 127
    .line 128
    move-result-object v9

    .line 129
    invoke-virtual {v9}, Landroid/graphics/Paint;->getTypeface()Landroid/graphics/Typeface;

    .line 130
    .line 131
    .line 132
    move-result-object v9

    .line 133
    invoke-virtual {v6, v9}, Landroid/widget/TextView;->setTypeface(Landroid/graphics/Typeface;)V

    .line 134
    .line 135
    .line 136
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getColor()I

    .line 137
    .line 138
    .line 139
    move-result v9

    .line 140
    invoke-virtual {v6, v9}, Landroid/widget/TextView;->setTextColor(I)V

    .line 141
    .line 142
    .line 143
    sub-int v5, v4, v5

    .line 144
    .line 145
    if-gez v5, :cond_0

    .line 146
    .line 147
    move v5, v8

    .line 148
    :cond_0
    invoke-virtual {v6, v5, v4, v5, v4}, Landroid/view/View;->setPadding(IIII)V

    .line 149
    .line 150
    .line 151
    new-instance v4, Le20;

    .line 152
    .line 153
    invoke-direct {v4, v0, v8}, Le20;-><init>(Landroid/widget/FrameLayout;B)V

    .line 154
    .line 155
    .line 156
    invoke-virtual {v6, v4}, Landroid/view/View;->setOnLongClickListener(Landroid/view/View$OnLongClickListener;)V

    .line 157
    .line 158
    .line 159
    iput-object v6, v0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->textView:Lx9;

    .line 160
    .line 161
    new-instance v4, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$scrollView$1;

    .line 162
    .line 163
    invoke-direct {v4, v1, v0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$scrollView$1;-><init>(Landroid/content/Context;Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;)V

    .line 164
    .line 165
    .line 166
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getWrap()Z

    .line 167
    .line 168
    .line 169
    move-result v5

    .line 170
    const/4 v9, 0x1

    .line 171
    xor-int/2addr v5, v9

    .line 172
    invoke-virtual {v4, v5}, Landroid/view/View;->setHorizontalScrollBarEnabled(Z)V

    .line 173
    .line 174
    .line 175
    const/4 v5, 0x2

    .line 176
    invoke-virtual {v4, v5}, Landroid/view/View;->setOverScrollMode(I)V

    .line 177
    .line 178
    .line 179
    sget v11, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 180
    .line 181
    const/16 v12, 0x1d

    .line 182
    .line 183
    if-lt v11, v12, :cond_1

    .line 184
    .line 185
    new-instance v11, Landroid/graphics/drawable/GradientDrawable;

    .line 186
    .line 187
    invoke-direct {v11}, Landroid/graphics/drawable/GradientDrawable;-><init>()V

    .line 188
    .line 189
    .line 190
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getColor()I

    .line 191
    .line 192
    .line 193
    move-result v12

    .line 194
    invoke-static {v3, v12}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;->access$secondaryColor(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;I)I

    .line 195
    .line 196
    .line 197
    move-result v12

    .line 198
    invoke-virtual {v11, v12}, Landroid/graphics/drawable/GradientDrawable;->setColor(I)V

    .line 199
    .line 200
    .line 201
    invoke-virtual {v1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 202
    .line 203
    .line 204
    move-result-object v12

    .line 205
    invoke-virtual {v12}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 206
    .line 207
    .line 208
    move-result-object v12

    .line 209
    iget v12, v12, Landroid/util/DisplayMetrics;->density:F

    .line 210
    .line 211
    const/high16 v13, 0x40000000    # 2.0f

    .line 212
    .line 213
    mul-float/2addr v12, v13

    .line 214
    invoke-virtual {v11, v12}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 215
    .line 216
    .line 217
    invoke-static {v4, v11}, Lmj;->s(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$scrollView$1;Landroid/graphics/drawable/GradientDrawable;)V

    .line 218
    .line 219
    .line 220
    :cond_1
    new-instance v11, Landroid/widget/FrameLayout$LayoutParams;

    .line 221
    .line 222
    const/4 v12, -0x2

    .line 223
    invoke-direct {v11, v12, v12}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    .line 224
    .line 225
    .line 226
    invoke-virtual {v4, v6, v11}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 227
    .line 228
    .line 229
    iput-object v4, v0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->scrollView:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$scrollView$1;

    .line 230
    .line 231
    new-instance v6, Landroid/widget/ScrollView;

    .line 232
    .line 233
    invoke-direct {v6, v1}, Landroid/widget/ScrollView;-><init>(Landroid/content/Context;)V

    .line 234
    .line 235
    .line 236
    invoke-virtual {v6, v8}, Landroid/view/View;->setNestedScrollingEnabled(Z)V

    .line 237
    .line 238
    .line 239
    invoke-virtual {v6, v5}, Landroid/view/View;->setOverScrollMode(I)V

    .line 240
    .line 241
    .line 242
    new-instance v5, Landroid/widget/FrameLayout$LayoutParams;

    .line 243
    .line 244
    const/4 v11, -0x1

    .line 245
    invoke-direct {v5, v11, v12}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    .line 246
    .line 247
    .line 248
    invoke-virtual {v6, v4, v5}, Landroid/widget/ScrollView;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 249
    .line 250
    .line 251
    iput-object v6, v0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->verticalScrollView:Landroid/widget/ScrollView;

    .line 252
    .line 253
    new-instance v4, Lx9;

    .line 254
    .line 255
    invoke-direct {v4, v1, v7}, Lx9;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;)V

    .line 256
    .line 257
    .line 258
    invoke-virtual {v4, v8}, Landroid/widget/TextView;->setIncludeFontPadding(Z)V

    .line 259
    .line 260
    .line 261
    invoke-virtual {v4, v9}, Landroid/widget/TextView;->setMaxLines(I)V

    .line 262
    .line 263
    .line 264
    sget-object v5, Landroid/text/TextUtils$TruncateAt;->END:Landroid/text/TextUtils$TruncateAt;

    .line 265
    .line 266
    invoke-virtual {v4, v5}, Landroid/widget/TextView;->setEllipsize(Landroid/text/TextUtils$TruncateAt;)V

    .line 267
    .line 268
    .line 269
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getFontSize()F

    .line 270
    .line 271
    .line 272
    move-result v5

    .line 273
    const v13, 0x3f59999a    # 0.85f

    .line 274
    .line 275
    .line 276
    mul-float/2addr v5, v13

    .line 277
    invoke-virtual {v4, v8, v5}, Lx9;->setTextSize(IF)V

    .line 278
    .line 279
    .line 280
    sget-object v5, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->headerTypeface:Landroid/graphics/Typeface;

    .line 281
    .line 282
    invoke-virtual {v4, v5}, Landroid/widget/TextView;->setTypeface(Landroid/graphics/Typeface;)V

    .line 283
    .line 284
    .line 285
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getColor()I

    .line 286
    .line 287
    .line 288
    move-result v5

    .line 289
    invoke-static {v3, v5}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;->access$secondaryColor(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;I)I

    .line 290
    .line 291
    .line 292
    move-result v5

    .line 293
    invoke-virtual {v4, v5}, Landroid/widget/TextView;->setTextColor(I)V

    .line 294
    .line 295
    .line 296
    iput-object v4, v0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->languageView:Lx9;

    .line 297
    .line 298
    new-instance v5, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$copyButton$1;

    .line 299
    .line 300
    invoke-direct {v5, v1, v0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$copyButton$1;-><init>(Landroid/content/Context;Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;)V

    .line 301
    .line 302
    .line 303
    invoke-virtual {v5, v7}, Landroid/view/View;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 304
    .line 305
    .line 306
    sget-object v13, Landroid/widget/ImageView$ScaleType;->CENTER:Landroid/widget/ImageView$ScaleType;

    .line 307
    .line 308
    invoke-virtual {v5, v13}, Landroid/widget/ImageView;->setScaleType(Landroid/widget/ImageView$ScaleType;)V

    .line 309
    .line 310
    .line 311
    new-instance v14, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$CopyIconDrawable;

    .line 312
    .line 313
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getColor()I

    .line 314
    .line 315
    .line 316
    move-result v15

    .line 317
    invoke-static {v3, v15}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;->access$secondaryColor(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;I)I

    .line 318
    .line 319
    .line 320
    move-result v15

    .line 321
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getFontSize()F

    .line 322
    .line 323
    .line 324
    move-result v16

    .line 325
    const v17, 0x3f8a3d71    # 1.08f

    .line 326
    .line 327
    .line 328
    move/from16 p2, v10

    .line 329
    .line 330
    mul-float v10, v16, v17

    .line 331
    .line 332
    float-to-double v11, v10

    .line 333
    invoke-static {v11, v12}, Ljava/lang/Math;->ceil(D)D

    .line 334
    .line 335
    .line 336
    move-result-wide v10

    .line 337
    double-to-float v10, v10

    .line 338
    float-to-int v10, v10

    .line 339
    invoke-direct {v14, v15, v10}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$CopyIconDrawable;-><init>(II)V

    .line 340
    .line 341
    .line 342
    invoke-virtual {v5, v14}, Lr8;->setImageDrawable(Landroid/graphics/drawable/Drawable;)V

    .line 343
    .line 344
    .line 345
    new-instance v10, Lf20;

    .line 346
    .line 347
    invoke-direct {v10, v0, v8}, Lf20;-><init>(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;B)V

    .line 348
    .line 349
    .line 350
    invoke-virtual {v5, v10}, Landroid/view/View;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 351
    .line 352
    .line 353
    iput-object v5, v0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->copyButton:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$copyButton$1;

    .line 354
    .line 355
    new-instance v10, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$WrapIconDrawable;

    .line 356
    .line 357
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getColor()I

    .line 358
    .line 359
    .line 360
    move-result v11

    .line 361
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getFontSize()F

    .line 362
    .line 363
    .line 364
    move-result v12

    .line 365
    mul-float v12, v12, v17

    .line 366
    .line 367
    float-to-double v14, v12

    .line 368
    invoke-static {v14, v15}, Ljava/lang/Math;->ceil(D)D

    .line 369
    .line 370
    .line 371
    move-result-wide v14

    .line 372
    double-to-float v12, v14

    .line 373
    float-to-int v12, v12

    .line 374
    invoke-direct {v10, v11, v12}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$WrapIconDrawable;-><init>(II)V

    .line 375
    .line 376
    .line 377
    iput-object v10, v0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->wrapIcon:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$WrapIconDrawable;

    .line 378
    .line 379
    new-instance v11, Lr8;

    .line 380
    .line 381
    invoke-direct {v11, v1}, Lr8;-><init>(Landroid/content/Context;)V

    .line 382
    .line 383
    .line 384
    invoke-virtual {v11, v7}, Landroid/view/View;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 385
    .line 386
    .line 387
    invoke-virtual {v11, v13}, Landroid/widget/ImageView;->setScaleType(Landroid/widget/ImageView$ScaleType;)V

    .line 388
    .line 389
    .line 390
    const/16 v7, 0x8

    .line 391
    .line 392
    invoke-virtual {v11, v7}, Landroid/view/View;->setVisibility(I)V

    .line 393
    .line 394
    .line 395
    invoke-virtual {v11, v10}, Lr8;->setImageDrawable(Landroid/graphics/drawable/Drawable;)V

    .line 396
    .line 397
    .line 398
    new-instance v7, Lf20;

    .line 399
    .line 400
    invoke-direct {v7, v0, v9}, Lf20;-><init>(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;B)V

    .line 401
    .line 402
    .line 403
    invoke-virtual {v11, v7}, Landroid/view/View;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 404
    .line 405
    .line 406
    iput-object v11, v0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->wrapButton:Lr8;

    .line 407
    .line 408
    new-instance v7, Landroid/graphics/Paint;

    .line 409
    .line 410
    invoke-direct {v7, v9}, Landroid/graphics/Paint;-><init>(I)V

    .line 411
    .line 412
    .line 413
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getColor()I

    .line 414
    .line 415
    .line 416
    move-result v10

    .line 417
    invoke-static {v3, v10}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;->access$dividerColor(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;I)I

    .line 418
    .line 419
    .line 420
    move-result v3

    .line 421
    invoke-virtual {v7, v3}, Landroid/graphics/Paint;->setColor(I)V

    .line 422
    .line 423
    .line 424
    invoke-virtual {v1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 425
    .line 426
    .line 427
    move-result-object v3

    .line 428
    invoke-virtual {v3}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 429
    .line 430
    .line 431
    move-result-object v3

    .line 432
    iget v3, v3, Landroid/util/DisplayMetrics;->density:F

    .line 433
    .line 434
    invoke-virtual {v7, v3}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 435
    .line 436
    .line 437
    iput-object v7, v0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->dividerPaint:Landroid/graphics/Paint;

    .line 438
    .line 439
    new-instance v3, Landroid/view/GestureDetector;

    .line 440
    .line 441
    new-instance v7, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$tapDetector$1;

    .line 442
    .line 443
    invoke-direct {v7, v0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$tapDetector$1;-><init>(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;)V

    .line 444
    .line 445
    .line 446
    invoke-direct {v3, v1, v7}, Landroid/view/GestureDetector;-><init>(Landroid/content/Context;Landroid/view/GestureDetector$OnGestureListener;)V

    .line 447
    .line 448
    .line 449
    iput-object v3, v0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->tapDetector:Landroid/view/GestureDetector;

    .line 450
    .line 451
    invoke-virtual {v0, v8}, Landroid/view/View;->setWillNotDraw(Z)V

    .line 452
    .line 453
    .line 454
    new-instance v1, Landroid/graphics/drawable/GradientDrawable;

    .line 455
    .line 456
    invoke-direct {v1}, Landroid/graphics/drawable/GradientDrawable;-><init>()V

    .line 457
    .line 458
    .line 459
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getBackgroundColor()I

    .line 460
    .line 461
    .line 462
    move-result v3

    .line 463
    invoke-virtual {v1, v3}, Landroid/graphics/drawable/GradientDrawable;->setColor(I)V

    .line 464
    .line 465
    .line 466
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getBorderRadius()F

    .line 467
    .line 468
    .line 469
    move-result v3

    .line 470
    invoke-virtual {v1, v3}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 471
    .line 472
    .line 473
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getBorderWidth()F

    .line 474
    .line 475
    .line 476
    move-result v3

    .line 477
    cmpl-float v3, v3, p2

    .line 478
    .line 479
    if-lez v3, :cond_2

    .line 480
    .line 481
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getBorderWidth()F

    .line 482
    .line 483
    .line 484
    move-result v3

    .line 485
    float-to-double v7, v3

    .line 486
    invoke-static {v7, v8}, Ljava/lang/Math;->ceil(D)D

    .line 487
    .line 488
    .line 489
    move-result-wide v7

    .line 490
    double-to-float v3, v7

    .line 491
    float-to-int v3, v3

    .line 492
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getBorderColor()I

    .line 493
    .line 494
    .line 495
    move-result v2

    .line 496
    invoke-virtual {v1, v3, v2}, Landroid/graphics/drawable/GradientDrawable;->setStroke(II)V

    .line 497
    .line 498
    .line 499
    :cond_2
    invoke-virtual {v0, v1}, Landroid/view/View;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 500
    .line 501
    .line 502
    invoke-virtual {v0, v9}, Landroid/view/View;->setLongClickable(Z)V

    .line 503
    .line 504
    .line 505
    new-instance v1, Le20;

    .line 506
    .line 507
    invoke-direct {v1, v0, v9}, Le20;-><init>(Landroid/widget/FrameLayout;B)V

    .line 508
    .line 509
    .line 510
    invoke-virtual {v0, v1}, Landroid/view/View;->setOnLongClickListener(Landroid/view/View$OnLongClickListener;)V

    .line 511
    .line 512
    .line 513
    new-instance v1, Landroid/widget/FrameLayout$LayoutParams;

    .line 514
    .line 515
    const/4 v2, -0x1

    .line 516
    const/4 v3, -0x2

    .line 517
    invoke-direct {v1, v2, v3}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    .line 518
    .line 519
    .line 520
    invoke-virtual {v0, v6, v1}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 521
    .line 522
    .line 523
    new-instance v1, Landroid/widget/FrameLayout$LayoutParams;

    .line 524
    .line 525
    invoke-direct {v1, v3, v3}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    .line 526
    .line 527
    .line 528
    invoke-virtual {v0, v4, v1}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 529
    .line 530
    .line 531
    new-instance v1, Landroid/widget/FrameLayout$LayoutParams;

    .line 532
    .line 533
    invoke-direct {v1, v3, v3}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    .line 534
    .line 535
    .line 536
    invoke-virtual {v0, v5, v1}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 537
    .line 538
    .line 539
    new-instance v1, Landroid/widget/FrameLayout$LayoutParams;

    .line 540
    .line 541
    invoke-direct {v1, v3, v3}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    .line 542
    .line 543
    .line 544
    invoke-virtual {v0, v11, v1}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 545
    .line 546
    .line 547
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->updateWrapButtonAppearance()V

    .line 548
    .line 549
    .line 550
    return-void
.end method

.method private static final _init_$lambda$1(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;Landroid/view/View;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->showContextMenu(Landroid/view/View;)Z

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    return p0
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->copyButton$lambda$0$0(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;Landroid/view/View;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getCodeBlockStyle$p(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;)Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->codeBlockStyle:Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getHeaderTypeface$cp()Landroid/graphics/Typeface;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->headerTypeface:Landroid/graphics/Typeface;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$handleCodeBlockPress(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->handleCodeBlockPress()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$isPointInsideHeaderButton(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;FF)Z
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->isPointInsideHeaderButton(FF)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static synthetic b(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;Landroid/view/View;)Z
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->_init_$lambda$1(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;Landroid/view/View;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static synthetic c(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->showContextMenu$lambda$0$1(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final copyButton$lambda$0$0(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->copyCode()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final copyCode()V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->pending:Z

    .line 2
    .line 3
    if-nez v0, :cond_1

    .line 4
    .line 5
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->code:Ljava/lang/String;

    .line 6
    .line 7
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-eqz v0, :cond_1

    .line 12
    .line 13
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->code:Ljava/lang/String;

    .line 14
    .line 15
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->copyToClipboard(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 19
    .line 20
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->getOnCopyPress()Lkotlin/jvm/functions/Function2;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    if-eqz v0, :cond_1

    .line 25
    .line 26
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->code:Ljava/lang/String;

    .line 27
    .line 28
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->language:Ljava/lang/String;

    .line 29
    .line 30
    if-nez p0, :cond_0

    .line 31
    .line 32
    const-string p0, ""

    .line 33
    .line 34
    :cond_0
    invoke-interface {v0, v1, p0}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    :cond_1
    return-void
.end method

.method private final copyFencedMarkdown()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->code:Ljava/lang/String;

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
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockNode;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/CodeBlockNode;

    .line 11
    .line 12
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->code:Ljava/lang/String;

    .line 13
    .line 14
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->language:Ljava/lang/String;

    .line 15
    .line 16
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->fenceChar:Ljava/lang/String;

    .line 17
    .line 18
    invoke-virtual {v0, v1, v2, v3}, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockNode;->fencedMarkdown(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->copyToClipboard(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method private final copyToClipboard(Ljava/lang/String;)V
    .locals 1

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const-string v0, "clipboard"

    .line 6
    .line 7
    invoke-virtual {p0, v0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    check-cast p0, Landroid/content/ClipboardManager;

    .line 15
    .line 16
    const-string v0, "Code"

    .line 17
    .line 18
    invoke-static {v0, p1}, Landroid/content/ClipData;->newPlainText(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Landroid/content/ClipData;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    invoke-virtual {p0, p1}, Landroid/content/ClipboardManager;->setPrimaryClip(Landroid/content/ClipData;)V

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method public static synthetic d(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;Landroid/view/View;)Z
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->textView$lambda$0$0(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;Landroid/view/View;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static synthetic e(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->showContextMenu$lambda$0(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic f(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->showContextMenu$lambda$0$0(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic g(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->wrapButton$lambda$0$0(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;Landroid/view/View;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final handleCodeBlockPress()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->getEnableCodeBlockPress()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_1

    .line 8
    .line 9
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->pending:Z

    .line 10
    .line 11
    if-nez v0, :cond_1

    .line 12
    .line 13
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 14
    .line 15
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->getOnCodeBlockPress()Lkotlin/jvm/functions/Function2;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    if-eqz v0, :cond_1

    .line 20
    .line 21
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->code:Ljava/lang/String;

    .line 22
    .line 23
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->language:Ljava/lang/String;

    .line 24
    .line 25
    if-nez p0, :cond_0

    .line 26
    .line 27
    const-string p0, ""

    .line 28
    .line 29
    :cond_0
    invoke-interface {v0, v1, p0}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    :cond_1
    return-void
.end method

.method private final handleNestedHorizontalTouch(Landroid/view/MotionEvent;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getActionMasked()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x1

    .line 6
    const/4 v2, 0x0

    .line 7
    if-eqz v0, :cond_4

    .line 8
    .line 9
    if-eq v0, v1, :cond_2

    .line 10
    .line 11
    const/4 v1, 0x2

    .line 12
    if-eq v0, v1, :cond_0

    .line 13
    .line 14
    const/4 p1, 0x3

    .line 15
    if-eq v0, p1, :cond_2

    .line 16
    .line 17
    goto/16 :goto_1

    .line 18
    .line 19
    :cond_0
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getX()F

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    iget v1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->touchDownX:F

    .line 24
    .line 25
    sub-float/2addr v0, v1

    .line 26
    invoke-static {v0}, Ljava/lang/Math;->abs(F)F

    .line 27
    .line 28
    .line 29
    move-result v0

    .line 30
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getY()F

    .line 31
    .line 32
    .line 33
    move-result p1

    .line 34
    iget v1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->touchDownY:F

    .line 35
    .line 36
    sub-float/2addr p1, v1

    .line 37
    invoke-static {p1}, Ljava/lang/Math;->abs(F)F

    .line 38
    .line 39
    .line 40
    move-result p1

    .line 41
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 42
    .line 43
    .line 44
    move-result-object v1

    .line 45
    invoke-static {v1}, Landroid/view/ViewConfiguration;->get(Landroid/content/Context;)Landroid/view/ViewConfiguration;

    .line 46
    .line 47
    .line 48
    move-result-object v1

    .line 49
    invoke-virtual {v1}, Landroid/view/ViewConfiguration;->getScaledTouchSlop()I

    .line 50
    .line 51
    .line 52
    move-result v1

    .line 53
    iget-boolean v3, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->horizontalClaimed:Z

    .line 54
    .line 55
    if-eqz v3, :cond_1

    .line 56
    .line 57
    cmpl-float v3, p1, v0

    .line 58
    .line 59
    if-lez v3, :cond_1

    .line 60
    .line 61
    int-to-float v3, v1

    .line 62
    cmpl-float v3, p1, v3

    .line 63
    .line 64
    if-lez v3, :cond_1

    .line 65
    .line 66
    invoke-direct {p0, v2}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->requestNestedTouchChain(Z)V

    .line 67
    .line 68
    .line 69
    iput-boolean v2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->horizontalClaimed:Z

    .line 70
    .line 71
    :cond_1
    iget-boolean v3, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->verticalClaimed:Z

    .line 72
    .line 73
    if-eqz v3, :cond_8

    .line 74
    .line 75
    cmpl-float p1, v0, p1

    .line 76
    .line 77
    if-lez p1, :cond_8

    .line 78
    .line 79
    int-to-float p1, v1

    .line 80
    cmpl-float p1, v0, p1

    .line 81
    .line 82
    if-lez p1, :cond_8

    .line 83
    .line 84
    invoke-direct {p0, v2}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->requestNestedTouchChain(Z)V

    .line 85
    .line 86
    .line 87
    iput-boolean v2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->verticalClaimed:Z

    .line 88
    .line 89
    return-void

    .line 90
    :cond_2
    iget-boolean p1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->horizontalClaimed:Z

    .line 91
    .line 92
    if-nez p1, :cond_3

    .line 93
    .line 94
    iget-boolean p1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->verticalClaimed:Z

    .line 95
    .line 96
    if-eqz p1, :cond_8

    .line 97
    .line 98
    :cond_3
    invoke-direct {p0, v2}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->requestNestedTouchChain(Z)V

    .line 99
    .line 100
    .line 101
    iput-boolean v2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->horizontalClaimed:Z

    .line 102
    .line 103
    iput-boolean v2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->verticalClaimed:Z

    .line 104
    .line 105
    return-void

    .line 106
    :cond_4
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getX()F

    .line 107
    .line 108
    .line 109
    move-result v0

    .line 110
    iput v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->touchDownX:F

    .line 111
    .line 112
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getY()F

    .line 113
    .line 114
    .line 115
    move-result p1

    .line 116
    iput p1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->touchDownY:F

    .line 117
    .line 118
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->scrollView:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$scrollView$1;

    .line 119
    .line 120
    const/4 v0, -0x1

    .line 121
    invoke-virtual {p1, v0}, Landroid/view/View;->canScrollHorizontally(I)Z

    .line 122
    .line 123
    .line 124
    move-result p1

    .line 125
    if-nez p1, :cond_5

    .line 126
    .line 127
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->scrollView:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$scrollView$1;

    .line 128
    .line 129
    invoke-virtual {p1, v1}, Landroid/view/View;->canScrollHorizontally(I)Z

    .line 130
    .line 131
    .line 132
    move-result p1

    .line 133
    if-nez p1, :cond_5

    .line 134
    .line 135
    move p1, v2

    .line 136
    goto :goto_0

    .line 137
    :cond_5
    move p1, v1

    .line 138
    :goto_0
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->horizontalClaimed:Z

    .line 139
    .line 140
    if-nez p1, :cond_7

    .line 141
    .line 142
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->codeBlockStyle:Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 143
    .line 144
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getMaxHeight()F

    .line 145
    .line 146
    .line 147
    move-result p1

    .line 148
    const/4 v3, 0x0

    .line 149
    cmpl-float p1, p1, v3

    .line 150
    .line 151
    if-lez p1, :cond_7

    .line 152
    .line 153
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->verticalScrollView:Landroid/widget/ScrollView;

    .line 154
    .line 155
    invoke-virtual {p1, v1}, Landroid/view/View;->canScrollVertically(I)Z

    .line 156
    .line 157
    .line 158
    move-result p1

    .line 159
    if-nez p1, :cond_6

    .line 160
    .line 161
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->verticalScrollView:Landroid/widget/ScrollView;

    .line 162
    .line 163
    invoke-virtual {p1, v0}, Landroid/view/View;->canScrollVertically(I)Z

    .line 164
    .line 165
    .line 166
    move-result p1

    .line 167
    if-eqz p1, :cond_7

    .line 168
    .line 169
    :cond_6
    move v2, v1

    .line 170
    :cond_7
    iput-boolean v2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->verticalClaimed:Z

    .line 171
    .line 172
    iget-boolean p1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->horizontalClaimed:Z

    .line 173
    .line 174
    if-nez p1, :cond_9

    .line 175
    .line 176
    if-nez v2, :cond_9

    .line 177
    .line 178
    :cond_8
    :goto_1
    return-void

    .line 179
    :cond_9
    invoke-direct {p0, v1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->requestNestedTouchChain(Z)V

    .line 180
    .line 181
    .line 182
    return-void
.end method

.method private final isPointInside(Landroid/view/View;FF)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Landroid/view/View;->getLeft()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    int-to-float p0, p0

    .line 6
    cmpl-float p0, p2, p0

    .line 7
    .line 8
    if-ltz p0, :cond_0

    .line 9
    .line 10
    invoke-virtual {p1}, Landroid/view/View;->getRight()I

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    int-to-float p0, p0

    .line 15
    cmpg-float p0, p2, p0

    .line 16
    .line 17
    if-gez p0, :cond_0

    .line 18
    .line 19
    invoke-virtual {p1}, Landroid/view/View;->getTop()I

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    int-to-float p0, p0

    .line 24
    cmpl-float p0, p3, p0

    .line 25
    .line 26
    if-ltz p0, :cond_0

    .line 27
    .line 28
    invoke-virtual {p1}, Landroid/view/View;->getBottom()I

    .line 29
    .line 30
    .line 31
    move-result p0

    .line 32
    int-to-float p0, p0

    .line 33
    cmpg-float p0, p3, p0

    .line 34
    .line 35
    if-gez p0, :cond_0

    .line 36
    .line 37
    const/4 p0, 0x1

    .line 38
    return p0

    .line 39
    :cond_0
    const/4 p0, 0x0

    .line 40
    return p0
.end method

.method private final isPointInsideHeaderButton(FF)Z
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->copyButton:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$copyButton$1;

    .line 2
    .line 3
    invoke-direct {p0, v0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->isPointInside(Landroid/view/View;FF)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_1

    .line 8
    .line 9
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->wrapButton:Lr8;

    .line 10
    .line 11
    invoke-virtual {v0}, Landroid/view/View;->getVisibility()I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-nez v0, :cond_0

    .line 16
    .line 17
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->wrapButton:Lr8;

    .line 18
    .line 19
    invoke-direct {p0, v0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->isPointInside(Landroid/view/View;FF)Z

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    if-nez p0, :cond_1

    .line 24
    .line 25
    :cond_0
    const/4 p0, 0x0

    .line 26
    return p0

    .line 27
    :cond_1
    const/4 p0, 0x1

    .line 28
    return p0
.end method

.method private final rebuildCodeText()V
    .locals 11

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->Companion:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->code:Ljava/lang/String;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->codeBlockStyle:Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 6
    .line 7
    invoke-static {v0, v1, v2}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;->access$buildCodeText(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;Ljava/lang/String;Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;)Landroid/text/SpannableString;

    .line 8
    .line 9
    .line 10
    move-result-object v4

    .line 11
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->pending:Z

    .line 12
    .line 13
    if-nez v0, :cond_0

    .line 14
    .line 15
    sget-object v3, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockHighlighter;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/CodeBlockHighlighter;

    .line 16
    .line 17
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->code:Ljava/lang/String;

    .line 18
    .line 19
    iget-object v6, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->language:Ljava/lang/String;

    .line 20
    .line 21
    iget-object v7, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->codeBlockStyle:Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 22
    .line 23
    const/16 v9, 0x10

    .line 24
    .line 25
    const/4 v10, 0x0

    .line 26
    const/4 v8, 0x0

    .line 27
    invoke-static/range {v3 .. v10}, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockHighlighter;->highlight$default(Lcom/swmansion/enriched/markdown/utils/common/CodeBlockHighlighter;Landroid/text/Spannable;Ljava/lang/String;Ljava/lang/String;Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;IILjava/lang/Object;)V

    .line 28
    .line 29
    .line 30
    :cond_0
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->textView:Lx9;

    .line 31
    .line 32
    invoke-virtual {p0, v4}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 33
    .line 34
    .line 35
    return-void
.end method

.method private final requestNestedTouchChain(Z)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    :goto_0
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-interface {p0, p1}, Landroid/view/ViewParent;->requestDisallowInterceptTouchEvent(Z)V

    .line 8
    .line 9
    .line 10
    invoke-interface {p0}, Landroid/view/ViewParent;->getParent()Landroid/view/ViewParent;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    goto :goto_0

    .line 15
    :cond_0
    return-void
.end method

.method private final showContextMenu(Landroid/view/View;)Z
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->getEnableBlockContextMenu()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->pending:Z

    .line 10
    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    sget-object v0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->INSTANCE:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;

    .line 14
    .line 15
    new-instance v1, Lj;

    .line 16
    .line 17
    const/4 v2, 0x5

    .line 18
    invoke-direct {v1, p0, v2}, Lj;-><init>(Ljava/lang/Object;B)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {v0, p1, p0, v1}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->show(Landroid/view/View;Landroid/view/View;Lkotlin/jvm/functions/Function1;)V

    .line 22
    .line 23
    .line 24
    const/4 p0, 0x1

    .line 25
    return p0

    .line 26
    :cond_0
    const/4 p0, 0x0

    .line 27
    return p0
.end method

.method private static final showContextMenu$lambda$0(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;)Ln13;
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;->COPY:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;

    .line 5
    .line 6
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 7
    .line 8
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->getCopyLabel()Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    new-instance v2, Ld20;

    .line 13
    .line 14
    const/4 v3, 0x0

    .line 15
    invoke-direct {v2, p0, v3}, Ld20;-><init>(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;B)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {p1, v0, v1, v2}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;->item(Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;Ljava/lang/String;Lsy0;)V

    .line 19
    .line 20
    .line 21
    sget-object v0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;->DOCUMENT:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;

    .line 22
    .line 23
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 24
    .line 25
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->getCopyAsMarkdownLabel()Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    new-instance v2, Ld20;

    .line 30
    .line 31
    const/4 v3, 0x1

    .line 32
    invoke-direct {v2, p0, v3}, Ld20;-><init>(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;B)V

    .line 33
    .line 34
    .line 35
    invoke-virtual {p1, v0, v1, v2}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;->item(Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;Ljava/lang/String;Lsy0;)V

    .line 36
    .line 37
    .line 38
    sget-object p0, Ln13;->a:Ln13;

    .line 39
    .line 40
    return-object p0
.end method

.method private static final showContextMenu$lambda$0$0(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;)Ln13;
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->copyCode()V

    .line 2
    .line 3
    .line 4
    sget-object p0, Ln13;->a:Ln13;

    .line 5
    .line 6
    return-object p0
.end method

.method private static final showContextMenu$lambda$0$1(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;)Ln13;
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->copyFencedMarkdown()V

    .line 2
    .line 3
    .line 4
    sget-object p0, Ln13;->a:Ln13;

    .line 5
    .line 6
    return-object p0
.end method

.method private static final textView$lambda$0$0(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;Landroid/view/View;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->showContextMenu(Landroid/view/View;)Z

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    return p0
.end method

.method private final toggleWrap()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->onWrapToggle:Lkotlin/jvm/functions/Function1;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-interface {v0, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method private final updateWrapButtonAppearance()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->wrapIcon:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$WrapIconDrawable;

    .line 2
    .line 3
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->wrapped:Z

    .line 4
    .line 5
    if-eqz v1, :cond_0

    .line 6
    .line 7
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->codeBlockStyle:Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 8
    .line 9
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getColor()I

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    goto :goto_0

    .line 14
    :cond_0
    sget-object v1, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->Companion:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;

    .line 15
    .line 16
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->codeBlockStyle:Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 17
    .line 18
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getColor()I

    .line 19
    .line 20
    .line 21
    move-result v2

    .line 22
    invoke-static {v1, v2}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;->access$secondaryColor(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;I)I

    .line 23
    .line 24
    .line 25
    move-result v1

    .line 26
    :goto_0
    invoke-virtual {v0, v1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$WrapIconDrawable;->setColor(I)V

    .line 27
    .line 28
    .line 29
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->wrapButton:Lr8;

    .line 30
    .line 31
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->wrapped:Z

    .line 32
    .line 33
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 34
    .line 35
    if-eqz v1, :cond_1

    .line 36
    .line 37
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->getCodeBlockUnwrap()Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    goto :goto_1

    .line 42
    :cond_1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->getCodeBlockWrap()Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    :goto_1
    invoke-virtual {v0, p0}, Landroid/view/View;->setContentDescription(Ljava/lang/CharSequence;)V

    .line 47
    .line 48
    .line 49
    return-void
.end method

.method private static final wrapButton$lambda$0$0(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->toggleWrap()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final applyCodeBlockNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockNode;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/CodeBlockNode;

    .line 5
    .line 6
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockNode;->extractCode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->code:Ljava/lang/String;

    .line 11
    .line 12
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockNode;->fenceChar(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->fenceChar:Ljava/lang/String;

    .line 17
    .line 18
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockNode;->language(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->language:Ljava/lang/String;

    .line 23
    .line 24
    invoke-static {p1, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 25
    .line 26
    .line 27
    move-result v1

    .line 28
    if-nez v1, :cond_0

    .line 29
    .line 30
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->language:Ljava/lang/String;

    .line 31
    .line 32
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->languageView:Lx9;

    .line 33
    .line 34
    invoke-virtual {v0, p1}, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockNode;->displayLanguageName(Ljava/lang/String;)Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object p1

    .line 38
    invoke-virtual {v1, p1}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 39
    .line 40
    .line 41
    :cond_0
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->rebuildCodeText()V

    .line 42
    .line 43
    .line 44
    return-void
.end method

.method public dispatchTouchEvent(Landroid/view/MotionEvent;)Z
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->tapDetector:Landroid/view/GestureDetector;

    .line 5
    .line 6
    invoke-virtual {v0, p1}, Landroid/view/GestureDetector;->onTouchEvent(Landroid/view/MotionEvent;)Z

    .line 7
    .line 8
    .line 9
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->handleNestedHorizontalTouch(Landroid/view/MotionEvent;)V

    .line 10
    .line 11
    .line 12
    invoke-super {p0, p1}, Landroid/view/View;->dispatchTouchEvent(Landroid/view/MotionEvent;)Z

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    return p0
.end method

.method public final getAccessibilityLabels()Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getDynamicProps()Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOnWrapToggle()Lkotlin/jvm/functions/Function1;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->onWrapToggle:Lkotlin/jvm/functions/Function1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPending()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->pending:Z

    .line 2
    .line 3
    return p0
.end method

.method public getSegmentMarginBottom()I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->codeBlockStyle:Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getMarginBottom()F

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    float-to-int p0, p0

    .line 8
    return p0
.end method

.method public getSegmentMarginTop()I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->codeBlockStyle:Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getMarginTop()F

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    float-to-int p0, p0

    .line 8
    return p0
.end method

.method public final getShowsWrapButton()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->showsWrapButton:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getWrapped()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->wrapped:Z

    .line 2
    .line 3
    return p0
.end method

.method public onDraw(Landroid/graphics/Canvas;)V
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-super {p0, p1}, Landroid/view/View;->onDraw(Landroid/graphics/Canvas;)V

    .line 5
    .line 6
    .line 7
    iget v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->borderW:I

    .line 8
    .line 9
    int-to-float v2, v0

    .line 10
    iget v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->headerH:I

    .line 11
    .line 12
    int-to-float v3, v0

    .line 13
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    int-to-float v0, v0

    .line 18
    sub-float v4, v0, v2

    .line 19
    .line 20
    iget-object v6, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->dividerPaint:Landroid/graphics/Paint;

    .line 21
    .line 22
    move v5, v3

    .line 23
    move-object v1, p1

    .line 24
    invoke-virtual/range {v1 .. v6}, Landroid/graphics/Canvas;->drawLine(FFFFLandroid/graphics/Paint;)V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method public onLayout(ZIIII)V
    .locals 3

    .line 1
    sub-int/2addr p4, p2

    .line 2
    iget p1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->headerH:I

    .line 3
    .line 4
    int-to-float p1, p1

    .line 5
    iget p2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->inset:I

    .line 6
    .line 7
    int-to-float p2, p2

    .line 8
    const/high16 p3, 0x40000000    # 2.0f

    .line 9
    .line 10
    div-float/2addr p2, p3

    .line 11
    add-float/2addr p2, p1

    .line 12
    div-float/2addr p2, p3

    .line 13
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->languageView:Lx9;

    .line 14
    .line 15
    invoke-virtual {p1}, Landroid/view/View;->getMeasuredHeight()I

    .line 16
    .line 17
    .line 18
    move-result p1

    .line 19
    int-to-float p1, p1

    .line 20
    div-float/2addr p1, p3

    .line 21
    sub-float p1, p2, p1

    .line 22
    .line 23
    invoke-static {p1}, Lhj3;->b(F)I

    .line 24
    .line 25
    .line 26
    move-result p1

    .line 27
    iget-object p5, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->languageView:Lx9;

    .line 28
    .line 29
    iget v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->inset:I

    .line 30
    .line 31
    invoke-virtual {p5}, Landroid/view/View;->getMeasuredWidth()I

    .line 32
    .line 33
    .line 34
    move-result v1

    .line 35
    add-int/2addr v1, v0

    .line 36
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->languageView:Lx9;

    .line 37
    .line 38
    invoke-virtual {v2}, Landroid/view/View;->getMeasuredHeight()I

    .line 39
    .line 40
    .line 41
    move-result v2

    .line 42
    add-int/2addr v2, p1

    .line 43
    invoke-virtual {p5, v0, p1, v1, v2}, Landroid/view/View;->layout(IIII)V

    .line 44
    .line 45
    .line 46
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->copyButton:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$copyButton$1;

    .line 47
    .line 48
    invoke-virtual {p1}, Landroid/widget/ImageView;->getDrawable()Landroid/graphics/drawable/Drawable;

    .line 49
    .line 50
    .line 51
    move-result-object p1

    .line 52
    if-eqz p1, :cond_0

    .line 53
    .line 54
    invoke-virtual {p1}, Landroid/graphics/drawable/Drawable;->getIntrinsicWidth()I

    .line 55
    .line 56
    .line 57
    move-result p1

    .line 58
    goto :goto_0

    .line 59
    :cond_0
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->copyButton:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$copyButton$1;

    .line 60
    .line 61
    invoke-virtual {p1}, Landroid/view/View;->getMeasuredWidth()I

    .line 62
    .line 63
    .line 64
    move-result p1

    .line 65
    :goto_0
    iget-object p5, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->copyButton:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$copyButton$1;

    .line 66
    .line 67
    invoke-virtual {p5}, Landroid/view/View;->getMeasuredWidth()I

    .line 68
    .line 69
    .line 70
    move-result p5

    .line 71
    sub-int/2addr p5, p1

    .line 72
    div-int/lit8 p5, p5, 0x2

    .line 73
    .line 74
    const/4 p1, 0x0

    .line 75
    if-gez p5, :cond_1

    .line 76
    .line 77
    move p5, p1

    .line 78
    :cond_1
    iget v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->inset:I

    .line 79
    .line 80
    sub-int v0, p4, v0

    .line 81
    .line 82
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->copyButton:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$copyButton$1;

    .line 83
    .line 84
    invoke-virtual {v1}, Landroid/view/View;->getMeasuredWidth()I

    .line 85
    .line 86
    .line 87
    move-result v1

    .line 88
    sub-int/2addr v0, v1

    .line 89
    add-int/2addr v0, p5

    .line 90
    if-gez v0, :cond_2

    .line 91
    .line 92
    move v0, p1

    .line 93
    :cond_2
    iget-object p5, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->copyButton:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$copyButton$1;

    .line 94
    .line 95
    invoke-virtual {p5}, Landroid/view/View;->getMeasuredHeight()I

    .line 96
    .line 97
    .line 98
    move-result p5

    .line 99
    int-to-float p5, p5

    .line 100
    div-float/2addr p5, p3

    .line 101
    sub-float/2addr p2, p5

    .line 102
    invoke-static {p2}, Lhj3;->b(F)I

    .line 103
    .line 104
    .line 105
    move-result p2

    .line 106
    if-gez p2, :cond_3

    .line 107
    .line 108
    move p2, p1

    .line 109
    :cond_3
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->copyButton:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$copyButton$1;

    .line 110
    .line 111
    invoke-virtual {p3}, Landroid/view/View;->getMeasuredWidth()I

    .line 112
    .line 113
    .line 114
    move-result p5

    .line 115
    add-int/2addr p5, v0

    .line 116
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->copyButton:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$copyButton$1;

    .line 117
    .line 118
    invoke-virtual {v1}, Landroid/view/View;->getMeasuredHeight()I

    .line 119
    .line 120
    .line 121
    move-result v1

    .line 122
    add-int/2addr v1, p2

    .line 123
    invoke-virtual {p3, v0, p2, p5, v1}, Landroid/view/View;->layout(IIII)V

    .line 124
    .line 125
    .line 126
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->wrapButton:Lr8;

    .line 127
    .line 128
    invoke-virtual {p3}, Landroid/view/View;->getMeasuredWidth()I

    .line 129
    .line 130
    .line 131
    move-result p3

    .line 132
    sub-int/2addr v0, p3

    .line 133
    if-ltz v0, :cond_4

    .line 134
    .line 135
    move p1, v0

    .line 136
    :cond_4
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->wrapButton:Lr8;

    .line 137
    .line 138
    invoke-virtual {p3}, Landroid/view/View;->getMeasuredWidth()I

    .line 139
    .line 140
    .line 141
    move-result p5

    .line 142
    add-int/2addr p5, p1

    .line 143
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->wrapButton:Lr8;

    .line 144
    .line 145
    invoke-virtual {v0}, Landroid/view/View;->getMeasuredHeight()I

    .line 146
    .line 147
    .line 148
    move-result v0

    .line 149
    add-int/2addr v0, p2

    .line 150
    invoke-virtual {p3, p1, p2, p5, v0}, Landroid/view/View;->layout(IIII)V

    .line 151
    .line 152
    .line 153
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->verticalScrollView:Landroid/widget/ScrollView;

    .line 154
    .line 155
    iget p2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->borderW:I

    .line 156
    .line 157
    iget p0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->headerH:I

    .line 158
    .line 159
    sub-int/2addr p4, p2

    .line 160
    invoke-virtual {p1}, Landroid/view/View;->getMeasuredHeight()I

    .line 161
    .line 162
    .line 163
    move-result p3

    .line 164
    add-int/2addr p3, p0

    .line 165
    invoke-virtual {p1, p2, p0, p4, p3}, Landroid/view/View;->layout(IIII)V

    .line 166
    .line 167
    .line 168
    return-void
.end method

.method public onMeasure(II)V
    .locals 5

    .line 1
    invoke-static {p1}, Landroid/view/View$MeasureSpec;->getSize(I)I

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    iget p2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->borderW:I

    .line 6
    .line 7
    const/4 v0, 0x1

    .line 8
    shl-int/2addr p2, v0

    .line 9
    sub-int p2, p1, p2

    .line 10
    .line 11
    const/4 v1, 0x0

    .line 12
    if-gez p2, :cond_0

    .line 13
    .line 14
    move p2, v1

    .line 15
    :cond_0
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->wrapped:Z

    .line 16
    .line 17
    if-nez v2, :cond_1

    .line 18
    .line 19
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->codeBlockStyle:Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 20
    .line 21
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getWrap()Z

    .line 22
    .line 23
    .line 24
    move-result v2

    .line 25
    if-nez v2, :cond_1

    .line 26
    .line 27
    const v2, 0x7fffffff

    .line 28
    .line 29
    .line 30
    goto :goto_0

    .line 31
    :cond_1
    if-ge p2, v0, :cond_2

    .line 32
    .line 33
    move v2, v0

    .line 34
    goto :goto_0

    .line 35
    :cond_2
    move v2, p2

    .line 36
    :goto_0
    iget v3, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->appliedTextMaxWidth:I

    .line 37
    .line 38
    if-eq v2, v3, :cond_3

    .line 39
    .line 40
    iput v2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->appliedTextMaxWidth:I

    .line 41
    .line 42
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->textView:Lx9;

    .line 43
    .line 44
    invoke-virtual {v3, v2}, Landroid/widget/TextView;->setMaxWidth(I)V

    .line 45
    .line 46
    .line 47
    :cond_3
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->scrollView:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$scrollView$1;

    .line 48
    .line 49
    const/high16 v3, 0x40000000    # 2.0f

    .line 50
    .line 51
    invoke-static {p2, v3}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 52
    .line 53
    .line 54
    move-result p2

    .line 55
    invoke-virtual {v2, p2, v1}, Landroid/view/View;->measure(II)V

    .line 56
    .line 57
    .line 58
    iget p2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->headerH:I

    .line 59
    .line 60
    invoke-static {p2, v3}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 61
    .line 62
    .line 63
    move-result p2

    .line 64
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->copyButton:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$copyButton$1;

    .line 65
    .line 66
    invoke-virtual {v2, p2, p2}, Landroid/view/View;->measure(II)V

    .line 67
    .line 68
    .line 69
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->wrapButton:Lr8;

    .line 70
    .line 71
    invoke-virtual {v2, p2, p2}, Landroid/view/View;->measure(II)V

    .line 72
    .line 73
    .line 74
    iget-boolean p2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->showsWrapButton:Z

    .line 75
    .line 76
    iget v2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->headerH:I

    .line 77
    .line 78
    if-eqz p2, :cond_4

    .line 79
    .line 80
    shl-int/lit8 v2, v2, 0x1

    .line 81
    .line 82
    :cond_4
    iget p2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->inset:I

    .line 83
    .line 84
    shl-int/2addr p2, v0

    .line 85
    sub-int p2, p1, p2

    .line 86
    .line 87
    sub-int/2addr p2, v2

    .line 88
    if-gez p2, :cond_5

    .line 89
    .line 90
    move p2, v1

    .line 91
    :cond_5
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->languageView:Lx9;

    .line 92
    .line 93
    const/high16 v4, -0x80000000

    .line 94
    .line 95
    invoke-static {p2, v4}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 96
    .line 97
    .line 98
    move-result p2

    .line 99
    invoke-virtual {v2, p2, v1}, Landroid/view/View;->measure(II)V

    .line 100
    .line 101
    .line 102
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->codeBlockStyle:Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 103
    .line 104
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getMaxHeight()F

    .line 105
    .line 106
    .line 107
    move-result p2

    .line 108
    float-to-int p2, p2

    .line 109
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->scrollView:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$scrollView$1;

    .line 110
    .line 111
    if-lez p2, :cond_6

    .line 112
    .line 113
    invoke-virtual {v2}, Landroid/view/View;->getMeasuredHeight()I

    .line 114
    .line 115
    .line 116
    move-result v2

    .line 117
    invoke-static {v2, p2}, Ljava/lang/Math;->min(II)I

    .line 118
    .line 119
    .line 120
    move-result p2

    .line 121
    goto :goto_1

    .line 122
    :cond_6
    invoke-virtual {v2}, Landroid/view/View;->getMeasuredHeight()I

    .line 123
    .line 124
    .line 125
    move-result p2

    .line 126
    :goto_1
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->verticalScrollView:Landroid/widget/ScrollView;

    .line 127
    .line 128
    iget v4, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->borderW:I

    .line 129
    .line 130
    shl-int/2addr v4, v0

    .line 131
    sub-int v0, p1, v4

    .line 132
    .line 133
    if-ltz v0, :cond_7

    .line 134
    .line 135
    move v1, v0

    .line 136
    :cond_7
    invoke-static {v1, v3}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 137
    .line 138
    .line 139
    move-result v0

    .line 140
    invoke-static {p2, v3}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 141
    .line 142
    .line 143
    move-result v1

    .line 144
    invoke-virtual {v2, v0, v1}, Landroid/view/View;->measure(II)V

    .line 145
    .line 146
    .line 147
    iget v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->headerH:I

    .line 148
    .line 149
    add-int/2addr v0, p2

    .line 150
    invoke-virtual {p0, p1, v0}, Landroid/view/View;->setMeasuredDimension(II)V

    .line 151
    .line 152
    .line 153
    return-void
.end method

.method public final setAccessibilityLabels(Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 5
    .line 6
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 14
    .line 15
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->updateWrapButtonAppearance()V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public final setDynamicProps(Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 5
    .line 6
    return-void
.end method

.method public final setOnWrapToggle(Lkotlin/jvm/functions/Function1;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->onWrapToggle:Lkotlin/jvm/functions/Function1;

    .line 2
    .line 3
    return-void
.end method

.method public final setPending(Z)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->pending:Z

    .line 2
    .line 3
    if-ne v0, p1, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->pending:Z

    .line 7
    .line 8
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->copyButton:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$copyButton$1;

    .line 9
    .line 10
    xor-int/lit8 p1, p1, 0x1

    .line 11
    .line 12
    invoke-virtual {v0, p1}, Landroid/view/View;->setEnabled(Z)V

    .line 13
    .line 14
    .line 15
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->rebuildCodeText()V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public final setShowsWrapButton(Z)V
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    if-eqz p1, :cond_0

    .line 3
    .line 4
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->codeBlockStyle:Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 5
    .line 6
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getWrap()Z

    .line 7
    .line 8
    .line 9
    move-result p1

    .line 10
    if-nez p1, :cond_0

    .line 11
    .line 12
    const/4 p1, 0x1

    .line 13
    goto :goto_0

    .line 14
    :cond_0
    move p1, v0

    .line 15
    :goto_0
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->showsWrapButton:Z

    .line 16
    .line 17
    if-ne v1, p1, :cond_1

    .line 18
    .line 19
    return-void

    .line 20
    :cond_1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->showsWrapButton:Z

    .line 21
    .line 22
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->wrapButton:Lr8;

    .line 23
    .line 24
    if-nez p1, :cond_2

    .line 25
    .line 26
    const/16 v0, 0x8

    .line 27
    .line 28
    :cond_2
    invoke-virtual {v1, v0}, Landroid/view/View;->setVisibility(I)V

    .line 29
    .line 30
    .line 31
    invoke-virtual {p0}, Landroid/view/View;->requestLayout()V

    .line 32
    .line 33
    .line 34
    return-void
.end method

.method public final setWrapped(Z)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->wrapped:Z

    .line 2
    .line 3
    if-ne v0, p1, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->wrapped:Z

    .line 7
    .line 8
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->updateWrapButtonAppearance()V

    .line 9
    .line 10
    .line 11
    if-eqz p1, :cond_1

    .line 12
    .line 13
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->scrollView:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$scrollView$1;

    .line 14
    .line 15
    const/4 v0, 0x0

    .line 16
    invoke-virtual {p1, v0, v0}, Landroid/view/View;->scrollTo(II)V

    .line 17
    .line 18
    .line 19
    :cond_1
    invoke-virtual {p0}, Landroid/view/View;->requestLayout()V

    .line 20
    .line 21
    .line 22
    return-void
.end method
