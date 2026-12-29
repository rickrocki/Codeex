.class public final Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = "Companion"
.end annotation


# direct methods
.method private constructor <init>()V
    .locals 0

    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public synthetic constructor <init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$borderPx(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;)I
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;->borderPx(Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final synthetic access$buildCodeText(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;Ljava/lang/String;Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;)Landroid/text/SpannableString;
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;->buildCodeText(Ljava/lang/String;Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;)Landroid/text/SpannableString;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$contentInset(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;)I
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;->contentInset(Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final synthetic access$createCodePaint(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;Landroid/content/Context;)Landroid/text/TextPaint;
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;->createCodePaint(Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;Landroid/content/Context;)Landroid/text/TextPaint;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$dividerColor(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;I)I
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;->dividerColor(I)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final synthetic access$headerHeight(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;)I
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;->headerHeight(Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final synthetic access$secondaryColor(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;I)I
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;->secondaryColor(I)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private final borderPx(Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;)I
    .locals 0

    .line 1
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getBorderWidth()F

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    float-to-double p0, p0

    .line 6
    invoke-static {p0, p1}, Ljava/lang/Math;->ceil(D)D

    .line 7
    .line 8
    .line 9
    move-result-wide p0

    .line 10
    double-to-float p0, p0

    .line 11
    float-to-int p0, p0

    .line 12
    return p0
.end method

.method private final buildCodeText(Ljava/lang/String;Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;)Landroid/text/SpannableString;
    .locals 2

    .line 1
    new-instance p0, Landroid/text/SpannableString;

    .line 2
    .line 3
    invoke-direct {p0, p1}, Landroid/text/SpannableString;-><init>(Ljava/lang/CharSequence;)V

    .line 4
    .line 5
    .line 6
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getLineHeight()F

    .line 7
    .line 8
    .line 9
    move-result p1

    .line 10
    const/4 v0, 0x0

    .line 11
    cmpl-float p1, p1, v0

    .line 12
    .line 13
    if-lez p1, :cond_0

    .line 14
    .line 15
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 16
    .line 17
    .line 18
    move-result p1

    .line 19
    if-lez p1, :cond_0

    .line 20
    .line 21
    new-instance p1, Lcom/swmansion/enriched/markdown/spans/LineHeightSpan;

    .line 22
    .line 23
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getLineHeight()F

    .line 24
    .line 25
    .line 26
    move-result p2

    .line 27
    invoke-direct {p1, p2}, Lcom/swmansion/enriched/markdown/spans/LineHeightSpan;-><init>(F)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {p0}, Landroid/text/SpannableString;->length()I

    .line 31
    .line 32
    .line 33
    move-result p2

    .line 34
    const/16 v0, 0x21

    .line 35
    .line 36
    const/4 v1, 0x0

    .line 37
    invoke-virtual {p0, p1, v1, p2, v0}, Landroid/text/SpannableString;->setSpan(Ljava/lang/Object;III)V

    .line 38
    .line 39
    .line 40
    :cond_0
    return-object p0
.end method

.method private final contentInset(Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;)I
    .locals 0

    .line 1
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getPadding()F

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getBorderWidth()F

    .line 6
    .line 7
    .line 8
    move-result p1

    .line 9
    add-float/2addr p1, p0

    .line 10
    float-to-double p0, p1

    .line 11
    invoke-static {p0, p1}, Ljava/lang/Math;->ceil(D)D

    .line 12
    .line 13
    .line 14
    move-result-wide p0

    .line 15
    double-to-float p0, p0

    .line 16
    float-to-int p0, p0

    .line 17
    return p0
.end method

.method private final createCodePaint(Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;Landroid/content/Context;)Landroid/text/TextPaint;
    .locals 1

    .line 1
    new-instance p0, Landroid/text/TextPaint;

    .line 2
    .line 3
    const/4 v0, 0x1

    .line 4
    invoke-direct {p0, v0}, Landroid/text/TextPaint;-><init>(I)V

    .line 5
    .line 6
    .line 7
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/utils/text/extensions/TextPaintExtensionsKt;->applyCodeBlockTextStyle(Landroid/text/TextPaint;Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;Landroid/content/Context;)V

    .line 8
    .line 9
    .line 10
    return-object p0
.end method

.method private final dividerColor(I)I
    .locals 0

    .line 1
    const p0, 0xffffff

    .line 2
    .line 3
    .line 4
    and-int/2addr p1, p0

    .line 5
    const/high16 p0, 0x33000000

    .line 6
    .line 7
    or-int/2addr p1, p0

    .line 8
    return p1
.end method

.method private final headerHeight(Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;)I
    .locals 3

    .line 1
    new-instance v0, Landroid/text/TextPaint;

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    invoke-direct {v0, v1}, Landroid/text/TextPaint;-><init>(I)V

    .line 5
    .line 6
    .line 7
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getFontSize()F

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    const v2, 0x3f59999a    # 0.85f

    .line 12
    .line 13
    .line 14
    mul-float/2addr v1, v2

    .line 15
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 16
    .line 17
    .line 18
    invoke-static {}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->access$getHeaderTypeface$cp()Landroid/graphics/Typeface;

    .line 19
    .line 20
    .line 21
    move-result-object v1

    .line 22
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setTypeface(Landroid/graphics/Typeface;)Landroid/graphics/Typeface;

    .line 23
    .line 24
    .line 25
    invoke-virtual {v0}, Landroid/graphics/Paint;->getFontMetrics()Landroid/graphics/Paint$FontMetrics;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;->contentInset(Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;)I

    .line 30
    .line 31
    .line 32
    move-result p0

    .line 33
    iget p1, v0, Landroid/graphics/Paint$FontMetrics;->descent:F

    .line 34
    .line 35
    iget v0, v0, Landroid/graphics/Paint$FontMetrics;->ascent:F

    .line 36
    .line 37
    sub-float/2addr p1, v0

    .line 38
    float-to-double v0, p1

    .line 39
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 40
    .line 41
    .line 42
    move-result-wide v0

    .line 43
    double-to-float p1, v0

    .line 44
    float-to-int p1, p1

    .line 45
    add-int/2addr p0, p1

    .line 46
    return p0
.end method

.method public static synthetic measureCodeBlockNodeHeight$default(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;FZILjava/lang/Object;)F
    .locals 6

    .line 1
    and-int/lit8 p6, p6, 0x10

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    const/4 p5, 0x0

    .line 6
    :cond_0
    move-object v0, p0

    .line 7
    move-object v1, p1

    .line 8
    move-object v2, p2

    .line 9
    move-object v3, p3

    .line 10
    move v4, p4

    .line 11
    move v5, p5

    .line 12
    invoke-virtual/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;->measureCodeBlockNodeHeight(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;FZ)F

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    return p0
.end method

.method private final secondaryColor(I)I
    .locals 0

    .line 1
    const p0, 0xffffff

    .line 2
    .line 3
    .line 4
    and-int/2addr p1, p0

    .line 5
    const/high16 p0, -0x67000000

    .line 6
    .line 7
    or-int/2addr p1, p0

    .line 8
    return p1
.end method


# virtual methods
.method public final measureCodeBlockNodeHeight(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;FZ)F
    .locals 6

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
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getCodeBlockStyle()Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;

    .line 11
    .line 12
    .line 13
    move-result-object p2

    .line 14
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;->contentInset(Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;)I

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;->headerHeight(Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;)I

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    sget-object v2, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockNode;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/CodeBlockNode;

    .line 23
    .line 24
    invoke-virtual {v2, p1}, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockNode;->extractCode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object p1

    .line 28
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;->buildCodeText(Ljava/lang/String;Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;)Landroid/text/SpannableString;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 33
    .line 34
    .line 35
    move-result v2

    .line 36
    if-nez v2, :cond_0

    .line 37
    .line 38
    int-to-float p0, v1

    .line 39
    int-to-float p1, v0

    .line 40
    const/high16 p2, 0x40000000    # 2.0f

    .line 41
    .line 42
    mul-float/2addr p1, p2

    .line 43
    add-float/2addr p1, p0

    .line 44
    return p1

    .line 45
    :cond_0
    invoke-direct {p0, p2, p3}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;->createCodePaint(Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;Landroid/content/Context;)Landroid/text/TextPaint;

    .line 46
    .line 47
    .line 48
    move-result-object p3

    .line 49
    const/4 v2, 0x1

    .line 50
    const/4 v3, 0x0

    .line 51
    if-nez p5, :cond_1

    .line 52
    .line 53
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getWrap()Z

    .line 54
    .line 55
    .line 56
    move-result p5

    .line 57
    if-nez p5, :cond_1

    .line 58
    .line 59
    invoke-static {p1, p3}, Landroid/text/Layout;->getDesiredWidth(Ljava/lang/CharSequence;Landroid/text/TextPaint;)F

    .line 60
    .line 61
    .line 62
    move-result p0

    .line 63
    float-to-double p4, p0

    .line 64
    invoke-static {p4, p5}, Ljava/lang/Math;->ceil(D)D

    .line 65
    .line 66
    .line 67
    move-result-wide p4

    .line 68
    double-to-float p0, p4

    .line 69
    float-to-int p0, p0

    .line 70
    goto :goto_0

    .line 71
    :cond_1
    invoke-direct {p0, p2}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$Companion;->borderPx(Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;)I

    .line 72
    .line 73
    .line 74
    move-result p0

    .line 75
    sub-int p5, v0, p0

    .line 76
    .line 77
    if-gez p5, :cond_2

    .line 78
    .line 79
    move p5, v3

    .line 80
    :cond_2
    float-to-double v4, p4

    .line 81
    invoke-static {v4, v5}, Ljava/lang/Math;->ceil(D)D

    .line 82
    .line 83
    .line 84
    move-result-wide v4

    .line 85
    double-to-float p4, v4

    .line 86
    float-to-int p4, p4

    .line 87
    shl-int/2addr p0, v2

    .line 88
    sub-int/2addr p4, p0

    .line 89
    if-ge p4, v2, :cond_3

    .line 90
    .line 91
    move p4, v2

    .line 92
    :cond_3
    shl-int/2addr p5, v2

    .line 93
    sub-int p0, p4, p5

    .line 94
    .line 95
    :goto_0
    if-ge p0, v2, :cond_4

    .line 96
    .line 97
    move p0, v2

    .line 98
    :cond_4
    invoke-virtual {p1}, Landroid/text/SpannableString;->length()I

    .line 99
    .line 100
    .line 101
    move-result p4

    .line 102
    invoke-static {p1, v3, p4, p3, p0}, Landroid/text/StaticLayout$Builder;->obtain(Ljava/lang/CharSequence;IILandroid/text/TextPaint;I)Landroid/text/StaticLayout$Builder;

    .line 103
    .line 104
    .line 105
    move-result-object p0

    .line 106
    invoke-virtual {p0, v3}, Landroid/text/StaticLayout$Builder;->setIncludePad(Z)Landroid/text/StaticLayout$Builder;

    .line 107
    .line 108
    .line 109
    move-result-object p0

    .line 110
    const/high16 p1, 0x3f800000    # 1.0f

    .line 111
    .line 112
    const/4 p3, 0x0

    .line 113
    invoke-virtual {p0, p3, p1}, Landroid/text/StaticLayout$Builder;->setLineSpacing(FF)Landroid/text/StaticLayout$Builder;

    .line 114
    .line 115
    .line 116
    move-result-object p0

    .line 117
    invoke-virtual {p0, v3}, Landroid/text/StaticLayout$Builder;->setBreakStrategy(I)Landroid/text/StaticLayout$Builder;

    .line 118
    .line 119
    .line 120
    move-result-object p0

    .line 121
    invoke-virtual {p0, v3}, Landroid/text/StaticLayout$Builder;->setHyphenationFrequency(I)Landroid/text/StaticLayout$Builder;

    .line 122
    .line 123
    .line 124
    move-result-object p0

    .line 125
    invoke-virtual {p0}, Landroid/text/StaticLayout$Builder;->build()Landroid/text/StaticLayout;

    .line 126
    .line 127
    .line 128
    move-result-object p0

    .line 129
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 130
    .line 131
    .line 132
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getMaxHeight()F

    .line 133
    .line 134
    .line 135
    move-result p1

    .line 136
    cmpl-float p1, p1, p3

    .line 137
    .line 138
    if-lez p1, :cond_5

    .line 139
    .line 140
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getMaxHeight()F

    .line 141
    .line 142
    .line 143
    move-result p1

    .line 144
    goto :goto_1

    .line 145
    :cond_5
    const p1, 0x7f7fffff    # Float.MAX_VALUE

    .line 146
    .line 147
    .line 148
    :goto_1
    invoke-virtual {p0}, Landroid/text/Layout;->getHeight()I

    .line 149
    .line 150
    .line 151
    move-result p0

    .line 152
    int-to-float p0, p0

    .line 153
    shl-int/2addr v0, v2

    .line 154
    int-to-float p2, v0

    .line 155
    add-float/2addr p0, p2

    .line 156
    invoke-static {p0, p1}, Ljava/lang/Math;->min(FF)F

    .line 157
    .line 158
    .line 159
    move-result p0

    .line 160
    int-to-float p1, v1

    .line 161
    add-float/2addr p0, p1

    .line 162
    return p0
.end method
