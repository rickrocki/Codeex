.class public final Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;,
        Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;,
        Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementParams;
    }
.end annotation


# static fields
.field private static final DEFAULT_FONT_SIZE_SP:F = 16.0f

.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;

.field private static final LAYOUT_ROUNDING_TOLERANCE_PX:F = 1.0f

.field private static final data:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/Integer;",
            "Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementParams;",
            ">;"
        }
    .end annotation
.end field

.field private static final heightBounds:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/Integer;",
            "Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;

    .line 7
    .line 8
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 9
    .line 10
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 11
    .line 12
    .line 13
    sput-object v0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->data:Ljava/util/concurrent/ConcurrentHashMap;

    .line 14
    .line 15
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 16
    .line 17
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 18
    .line 19
    .line 20
    sput-object v0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->heightBounds:Ljava/util/concurrent/ConcurrentHashMap;

    .line 21
    .line 22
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

.method public static synthetic a(FFLjava/lang/Object;Ljava/lang/Object;)Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->recordMeasure$lambda$0(FFLjava/lang/Object;Ljava/lang/Object;)Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic b(FLjava/lang/Object;Ljava/lang/Object;)Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->onLaidOut$lambda$0(FLjava/lang/Object;Ljava/lang/Object;)Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final copy(Landroid/graphics/Paint$FontMetrics;)Landroid/graphics/Paint$FontMetrics;
    .locals 1

    .line 1
    new-instance p0, Landroid/graphics/Paint$FontMetrics;

    .line 2
    .line 3
    invoke-direct {p0}, Landroid/graphics/Paint$FontMetrics;-><init>()V

    .line 4
    .line 5
    .line 6
    iget v0, p1, Landroid/graphics/Paint$FontMetrics;->top:F

    .line 7
    .line 8
    iput v0, p0, Landroid/graphics/Paint$FontMetrics;->top:F

    .line 9
    .line 10
    iget v0, p1, Landroid/graphics/Paint$FontMetrics;->ascent:F

    .line 11
    .line 12
    iput v0, p0, Landroid/graphics/Paint$FontMetrics;->ascent:F

    .line 13
    .line 14
    iget v0, p1, Landroid/graphics/Paint$FontMetrics;->descent:F

    .line 15
    .line 16
    iput v0, p0, Landroid/graphics/Paint$FontMetrics;->descent:F

    .line 17
    .line 18
    iget v0, p1, Landroid/graphics/Paint$FontMetrics;->bottom:F

    .line 19
    .line 20
    iput v0, p0, Landroid/graphics/Paint$FontMetrics;->bottom:F

    .line 21
    .line 22
    iget p1, p1, Landroid/graphics/Paint$FontMetrics;->leading:F

    .line 23
    .line 24
    iput p1, p0, Landroid/graphics/Paint$FontMetrics;->leading:F

    .line 25
    .line 26
    return-object p0
.end method

.method private final getMeasureByIdInternal(Landroid/content/Context;Ljava/lang/Integer;FLcom/facebook/react/bridge/ReadableMap;)J
    .locals 9

    .line 1
    if-nez p2, :cond_0

    .line 2
    .line 3
    invoke-direct {p0, p1, p3, p4}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->initialMeasure(Landroid/content/Context;FLcom/facebook/react/bridge/ReadableMap;)J

    .line 4
    .line 5
    .line 6
    move-result-wide p0

    .line 7
    return-wide p0

    .line 8
    :cond_0
    sget-object v0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->data:Ljava/util/concurrent/ConcurrentHashMap;

    .line 9
    .line 10
    invoke-virtual {v0, p2}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    move-object v2, v1

    .line 15
    check-cast v2, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementParams;

    .line 16
    .line 17
    if-nez v2, :cond_1

    .line 18
    .line 19
    invoke-direct {p0, p1, p3, p4}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->initialMeasure(Landroid/content/Context;FLcom/facebook/react/bridge/ReadableMap;)J

    .line 20
    .line 21
    .line 22
    move-result-wide p0

    .line 23
    return-wide p0

    .line 24
    :cond_1
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementParams;->getCachedWidth()F

    .line 25
    .line 26
    .line 27
    move-result p1

    .line 28
    cmpg-float p1, p3, p1

    .line 29
    .line 30
    if-nez p1, :cond_2

    .line 31
    .line 32
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementParams;->getCachedSize()J

    .line 33
    .line 34
    .line 35
    move-result-wide p0

    .line 36
    return-wide p0

    .line 37
    :cond_2
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementParams;->getInput()Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;

    .line 38
    .line 39
    .line 40
    move-result-object p1

    .line 41
    invoke-direct {p0, p3, p1}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->measure(FLcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;)J

    .line 42
    .line 43
    .line 44
    move-result-wide v4

    .line 45
    const/4 v7, 0x4

    .line 46
    const/4 v8, 0x0

    .line 47
    const/4 v6, 0x0

    .line 48
    move v3, p3

    .line 49
    invoke-static/range {v2 .. v8}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementParams;->copy$default(Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementParams;FJLcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementParams;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    invoke-interface {v0, p2, p0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 54
    .line 55
    .line 56
    return-wide v4
.end method

.method private final initialMeasure(Landroid/content/Context;FLcom/facebook/react/bridge/ReadableMap;)J
    .locals 10

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/input/formatting/InputParser;->INSTANCE:Lcom/swmansion/enriched/markdown/input/formatting/InputParser;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz p3, :cond_0

    .line 5
    .line 6
    const-string v2, "defaultValue"

    .line 7
    .line 8
    invoke-interface {p3, v2}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object v2

    .line 12
    goto :goto_0

    .line 13
    :cond_0
    move-object v2, v1

    .line 14
    :goto_0
    if-nez v2, :cond_1

    .line 15
    .line 16
    const-string v2, ""

    .line 17
    .line 18
    :cond_1
    invoke-virtual {v0, v2}, Lcom/swmansion/enriched/markdown/input/formatting/InputParser;->parseToPlainTextAndRanges(Ljava/lang/String;)Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    new-instance v5, Lcom/facebook/react/views/text/TextAttributes;

    .line 23
    .line 24
    invoke-direct {v5}, Lcom/facebook/react/views/text/TextAttributes;-><init>()V

    .line 25
    .line 26
    .line 27
    if-eqz p3, :cond_2

    .line 28
    .line 29
    const-string v2, "fontSize"

    .line 30
    .line 31
    invoke-direct {p0, p3, v2}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->positiveFloat(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/Float;

    .line 32
    .line 33
    .line 34
    move-result-object v2

    .line 35
    if-eqz v2, :cond_2

    .line 36
    .line 37
    invoke-virtual {v2}, Ljava/lang/Float;->floatValue()F

    .line 38
    .line 39
    .line 40
    move-result v2

    .line 41
    goto :goto_1

    .line 42
    :cond_2
    const/high16 v2, 0x41800000    # 16.0f

    .line 43
    .line 44
    :goto_1
    invoke-virtual {v5, v2}, Lcom/facebook/react/views/text/TextAttributes;->setFontSize(F)V

    .line 45
    .line 46
    .line 47
    if-eqz p3, :cond_3

    .line 48
    .line 49
    const-string v2, "lineHeight"

    .line 50
    .line 51
    invoke-direct {p0, p3, v2}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->positiveFloat(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/Float;

    .line 52
    .line 53
    .line 54
    move-result-object v2

    .line 55
    if-eqz v2, :cond_3

    .line 56
    .line 57
    invoke-virtual {v2}, Ljava/lang/Number;->floatValue()F

    .line 58
    .line 59
    .line 60
    move-result v2

    .line 61
    invoke-virtual {v5, v2}, Lcom/facebook/react/views/text/TextAttributes;->setLineHeight(F)V

    .line 62
    .line 63
    .line 64
    :cond_3
    new-instance v9, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 65
    .line 66
    invoke-virtual {p1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 67
    .line 68
    .line 69
    move-result-object p1

    .line 70
    invoke-virtual {p1}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 71
    .line 72
    .line 73
    move-result-object p1

    .line 74
    iget p1, p1, Landroid/util/DisplayMetrics;->density:F

    .line 75
    .line 76
    invoke-direct {v9, p1}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;-><init>(F)V

    .line 77
    .line 78
    .line 79
    invoke-virtual {v9, v5}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->setBodyTextAttributes(Lcom/facebook/react/views/text/TextAttributes;)V

    .line 80
    .line 81
    .line 82
    if-eqz p3, :cond_4

    .line 83
    .line 84
    const-string p1, "markdownStyle"

    .line 85
    .line 86
    invoke-interface {p3, p1}, Lcom/facebook/react/bridge/ReadableMap;->getMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 87
    .line 88
    .line 89
    move-result-object p1

    .line 90
    if-eqz p1, :cond_4

    .line 91
    .line 92
    sget-object v2, Lcom/swmansion/enriched/markdown/utils/input/MarkdownStyleParser;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/input/MarkdownStyleParser;

    .line 93
    .line 94
    invoke-virtual {v2, p1}, Lcom/swmansion/enriched/markdown/utils/input/MarkdownStyleParser;->parse(Lcom/facebook/react/bridge/ReadableMap;)Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;

    .line 95
    .line 96
    .line 97
    move-result-object p1

    .line 98
    invoke-virtual {v9, p1}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->updateStyle(Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;)Z

    .line 99
    .line 100
    .line 101
    :cond_4
    new-instance v6, Landroid/text/TextPaint;

    .line 102
    .line 103
    invoke-direct {v6}, Landroid/text/TextPaint;-><init>()V

    .line 104
    .line 105
    .line 106
    invoke-virtual {v5}, Lcom/facebook/react/views/text/TextAttributes;->getEffectiveFontSize()I

    .line 107
    .line 108
    .line 109
    move-result p1

    .line 110
    int-to-float p1, p1

    .line 111
    invoke-virtual {v6, p1}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 112
    .line 113
    .line 114
    const/4 p1, 0x1

    .line 115
    invoke-virtual {v6, p1}, Landroid/graphics/Paint;->setAntiAlias(Z)V

    .line 116
    .line 117
    .line 118
    new-instance v2, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;

    .line 119
    .line 120
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;->getPlainText()Ljava/lang/String;

    .line 121
    .line 122
    .line 123
    move-result-object v3

    .line 124
    if-eqz p3, :cond_5

    .line 125
    .line 126
    const-string p1, "placeholder"

    .line 127
    .line 128
    invoke-interface {p3, p1}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 129
    .line 130
    .line 131
    move-result-object v1

    .line 132
    :cond_5
    move-object v4, v1

    .line 133
    invoke-static {v6, v5}, Lcom/swmansion/enriched/markdown/input/spans/InputLineHeightSpanKt;->bodyLineMinimumFontMetrics(Landroid/graphics/Paint;Lcom/facebook/react/views/text/TextAttributes;)Landroid/graphics/Paint$FontMetrics;

    .line 134
    .line 135
    .line 136
    move-result-object v7

    .line 137
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/formatting/ParseResult;->getBlockRanges()Ljava/util/List;

    .line 138
    .line 139
    .line 140
    move-result-object v8

    .line 141
    invoke-direct/range {v2 .. v9}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;-><init>(Ljava/lang/CharSequence;Ljava/lang/String;Lcom/facebook/react/views/text/TextAttributes;Landroid/text/TextPaint;Landroid/graphics/Paint$FontMetrics;Ljava/util/List;Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;)V

    .line 142
    .line 143
    .line 144
    invoke-direct {p0, p2, v2}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->measure(FLcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;)J

    .line 145
    .line 146
    .line 147
    move-result-wide p0

    .line 148
    return-wide p0
.end method

.method private final measure(FLcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;)J
    .locals 9

    .line 1
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->component1()Ljava/lang/CharSequence;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->component2()Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->component3()Lcom/facebook/react/views/text/TextAttributes;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->component4()Landroid/text/TextPaint;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->component5()Landroid/graphics/Paint$FontMetrics;

    .line 18
    .line 19
    .line 20
    move-result-object v3

    .line 21
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->component6()Ljava/util/List;

    .line 22
    .line 23
    .line 24
    move-result-object v4

    .line 25
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;->component7()Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 26
    .line 27
    .line 28
    move-result-object p2

    .line 29
    const/4 v5, 0x0

    .line 30
    const/4 v6, 0x1

    .line 31
    if-eqz p0, :cond_0

    .line 32
    .line 33
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 34
    .line 35
    .line 36
    move-result v7

    .line 37
    if-eqz v7, :cond_0

    .line 38
    .line 39
    move v7, v6

    .line 40
    goto :goto_0

    .line 41
    :cond_0
    move v7, v5

    .line 42
    :goto_0
    new-instance v8, Landroid/text/SpannableStringBuilder;

    .line 43
    .line 44
    if-nez v7, :cond_2

    .line 45
    .line 46
    if-nez v0, :cond_1

    .line 47
    .line 48
    const-string p0, ""

    .line 49
    .line 50
    goto :goto_1

    .line 51
    :cond_1
    move-object p0, v0

    .line 52
    :cond_2
    :goto_1
    invoke-direct {v8, p0}, Landroid/text/SpannableStringBuilder;-><init>(Ljava/lang/CharSequence;)V

    .line 53
    .line 54
    .line 55
    invoke-static {v8, v1}, Lcom/swmansion/enriched/markdown/input/spans/InputLineHeightSpanKt;->applyBodyLineHeightSpan(Landroid/text/Spannable;Lcom/facebook/react/views/text/TextAttributes;)V

    .line 56
    .line 57
    .line 58
    if-eqz v7, :cond_3

    .line 59
    .line 60
    invoke-virtual {p2, v8, v4}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->applyBlockFormatting(Landroid/text/Spannable;Ljava/util/List;)V

    .line 61
    .line 62
    .line 63
    :cond_3
    float-to-int p0, p1

    .line 64
    if-gez p0, :cond_4

    .line 65
    .line 66
    move p0, v5

    .line 67
    :cond_4
    invoke-virtual {v8}, Landroid/text/SpannableStringBuilder;->length()I

    .line 68
    .line 69
    .line 70
    move-result p2

    .line 71
    invoke-static {v8, v5, p2, v2, p0}, Landroid/text/StaticLayout$Builder;->obtain(Ljava/lang/CharSequence;IILandroid/text/TextPaint;I)Landroid/text/StaticLayout$Builder;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    invoke-virtual {p0, v6}, Landroid/text/StaticLayout$Builder;->setIncludePad(Z)Landroid/text/StaticLayout$Builder;

    .line 76
    .line 77
    .line 78
    move-result-object p0

    .line 79
    const/4 p2, 0x0

    .line 80
    const/high16 v0, 0x3f800000    # 1.0f

    .line 81
    .line 82
    invoke-virtual {p0, p2, v0}, Landroid/text/StaticLayout$Builder;->setLineSpacing(FF)Landroid/text/StaticLayout$Builder;

    .line 83
    .line 84
    .line 85
    move-result-object p0

    .line 86
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 87
    .line 88
    .line 89
    sget p2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 90
    .line 91
    const/16 v0, 0x1d

    .line 92
    .line 93
    if-lt p2, v0, :cond_5

    .line 94
    .line 95
    invoke-virtual {p0, v6}, Landroid/text/StaticLayout$Builder;->setBreakStrategy(I)Landroid/text/StaticLayout$Builder;

    .line 96
    .line 97
    .line 98
    :cond_5
    const/16 v0, 0x1c

    .line 99
    .line 100
    if-lt p2, v0, :cond_6

    .line 101
    .line 102
    invoke-static {p0}, Ljk;->s(Landroid/text/StaticLayout$Builder;)V

    .line 103
    .line 104
    .line 105
    :cond_6
    const/16 v0, 0x23

    .line 106
    .line 107
    if-lt p2, v0, :cond_7

    .line 108
    .line 109
    invoke-static {p0, v3}, Lb7;->m(Landroid/text/StaticLayout$Builder;Landroid/graphics/Paint$FontMetrics;)V

    .line 110
    .line 111
    .line 112
    :cond_7
    invoke-virtual {p0}, Landroid/text/StaticLayout$Builder;->build()Landroid/text/StaticLayout;

    .line 113
    .line 114
    .line 115
    move-result-object p0

    .line 116
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 117
    .line 118
    .line 119
    invoke-virtual {p0}, Landroid/text/Layout;->getHeight()I

    .line 120
    .line 121
    .line 122
    move-result p0

    .line 123
    int-to-float p0, p0

    .line 124
    invoke-static {p0}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 125
    .line 126
    .line 127
    move-result p0

    .line 128
    invoke-static {p1}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 129
    .line 130
    .line 131
    move-result p1

    .line 132
    invoke-static {p1, p0}, Lb04;->c(FF)J

    .line 133
    .line 134
    .line 135
    move-result-wide p0

    .line 136
    return-wide p0
.end method

.method private static final onLaidOut$lambda$0(FLjava/lang/Object;Ljava/lang/Object;)Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;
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
    move-object v0, p2

    .line 8
    check-cast v0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;

    .line 9
    .line 10
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->getMeasuredHeight()F

    .line 11
    .line 12
    .line 13
    move-result p1

    .line 14
    sub-float p1, p0, p1

    .line 15
    .line 16
    invoke-static {p1}, Ljava/lang/Math;->abs(F)F

    .line 17
    .line 18
    .line 19
    move-result p1

    .line 20
    const/high16 p2, 0x3f800000    # 1.0f

    .line 21
    .line 22
    cmpg-float p1, p1, p2

    .line 23
    .line 24
    if-gtz p1, :cond_0

    .line 25
    .line 26
    const/4 p1, 0x1

    .line 27
    goto :goto_0

    .line 28
    :cond_0
    const/4 p1, 0x0

    .line 29
    :goto_0
    if-eqz p1, :cond_1

    .line 30
    .line 31
    const/4 p0, 0x0

    .line 32
    :goto_1
    move-object v3, p0

    .line 33
    goto :goto_2

    .line 34
    :cond_1
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    goto :goto_1

    .line 39
    :goto_2
    const/4 v4, 0x3

    .line 40
    const/4 v5, 0x0

    .line 41
    const/4 v1, 0x0

    .line 42
    const/4 v2, 0x0

    .line 43
    invoke-static/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->copy$default(Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;FFLjava/lang/Float;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    return-object p0
.end method

.method private final positiveFloat(Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)Ljava/lang/Float;
    .locals 1

    .line 1
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    const/4 v0, 0x0

    .line 6
    if-eqz p0, :cond_0

    .line 7
    .line 8
    invoke-interface {p1, p2}, Lcom/facebook/react/bridge/ReadableMap;->getDouble(Ljava/lang/String;)D

    .line 9
    .line 10
    .line 11
    move-result-wide p0

    .line 12
    double-to-float p0, p0

    .line 13
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-virtual {p0}, Ljava/lang/Number;->floatValue()F

    .line 18
    .line 19
    .line 20
    move-result p1

    .line 21
    const/4 p2, 0x0

    .line 22
    cmpl-float p1, p1, p2

    .line 23
    .line 24
    if-lez p1, :cond_0

    .line 25
    .line 26
    return-object p0

    .line 27
    :cond_0
    return-object v0
.end method

.method private final recordMeasure(ILuc3;FF)V
    .locals 0

    .line 1
    sget-object p0, Luc3;->W:Luc3;

    .line 2
    .line 3
    if-ne p2, p0, :cond_0

    .line 4
    .line 5
    const/high16 p3, 0x7f800000    # Float.POSITIVE_INFINITY

    .line 6
    .line 7
    :cond_0
    sget-object p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->heightBounds:Ljava/util/concurrent/ConcurrentHashMap;

    .line 8
    .line 9
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    new-instance p2, Lef1;

    .line 14
    .line 15
    invoke-direct {p2, p3, p4}, Lef1;-><init>(FF)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {p0, p1, p2}, Ljava/util/concurrent/ConcurrentHashMap;->compute(Ljava/lang/Object;Ljava/util/function/BiFunction;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method private static final recordMeasure$lambda$0(FFLjava/lang/Object;Ljava/lang/Object;)Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;
    .locals 1

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    check-cast p3, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;

    .line 5
    .line 6
    const/4 p2, 0x0

    .line 7
    if-eqz p3, :cond_0

    .line 8
    .line 9
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->getLaidOutHeight()Ljava/lang/Float;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    invoke-virtual {p3}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->getMeasuredHeight()F

    .line 16
    .line 17
    .line 18
    move-result p3

    .line 19
    cmpg-float p3, p3, p1

    .line 20
    .line 21
    if-nez p3, :cond_0

    .line 22
    .line 23
    move-object p2, v0

    .line 24
    :cond_0
    new-instance p3, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;

    .line 25
    .line 26
    invoke-direct {p3, p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;-><init>(FFLjava/lang/Float;)V

    .line 27
    .line 28
    .line 29
    return-object p3
.end method


# virtual methods
.method public final getMaxHeight(I)Ljava/lang/Float;
    .locals 0

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->heightBounds:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    invoke-virtual {p0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    check-cast p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;

    .line 12
    .line 13
    if-eqz p0, :cond_1

    .line 14
    .line 15
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->getLaidOutHeight()Ljava/lang/Float;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    if-eqz p1, :cond_0

    .line 20
    .line 21
    invoke-virtual {p1}, Ljava/lang/Float;->floatValue()F

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    goto :goto_0

    .line 26
    :cond_0
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$HeightBounds;->getMaxHeight()F

    .line 27
    .line 28
    .line 29
    move-result p0

    .line 30
    :goto_0
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    return-object p0

    .line 35
    :cond_1
    const/4 p0, 0x0

    .line 36
    return-object p0
.end method

.method public final getMeasureById(Landroid/content/Context;Ljava/lang/Integer;FFLuc3;Lcom/facebook/react/bridge/ReadableMap;)J
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1, p2, p3, p6}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->getMeasureByIdInternal(Landroid/content/Context;Ljava/lang/Integer;FLcom/facebook/react/bridge/ReadableMap;)J

    .line 5
    .line 6
    .line 7
    move-result-wide v0

    .line 8
    sget-object p1, Luc3;->Y:Luc3;

    .line 9
    .line 10
    const-wide v2, 0xffffffffL

    .line 11
    .line 12
    .line 13
    .line 14
    .line 15
    if-ne p5, p1, :cond_1

    .line 16
    .line 17
    and-long v4, v0, v2

    .line 18
    .line 19
    long-to-int p1, v4

    .line 20
    invoke-static {p1}, Ljava/lang/Float;->intBitsToFloat(I)F

    .line 21
    .line 22
    .line 23
    move-result p1

    .line 24
    invoke-static {p4}, Lcom/facebook/react/uimanager/PixelUtil;->toDIPFromPixel(F)F

    .line 25
    .line 26
    .line 27
    move-result p3

    .line 28
    invoke-static {v0, v1}, Lb04;->b(J)F

    .line 29
    .line 30
    .line 31
    move-result p6

    .line 32
    cmpl-float v0, p1, p3

    .line 33
    .line 34
    if-lez v0, :cond_0

    .line 35
    .line 36
    move p1, p3

    .line 37
    :cond_0
    invoke-static {p6, p1}, Lb04;->c(FF)J

    .line 38
    .line 39
    .line 40
    move-result-wide v0

    .line 41
    :cond_1
    if-eqz p2, :cond_2

    .line 42
    .line 43
    invoke-virtual {p2}, Ljava/lang/Integer;->intValue()I

    .line 44
    .line 45
    .line 46
    move-result p1

    .line 47
    and-long/2addr v2, v0

    .line 48
    long-to-int p2, v2

    .line 49
    invoke-static {p2}, Ljava/lang/Float;->intBitsToFloat(I)F

    .line 50
    .line 51
    .line 52
    move-result p2

    .line 53
    invoke-static {p2}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(F)F

    .line 54
    .line 55
    .line 56
    move-result p2

    .line 57
    invoke-direct {p0, p1, p5, p4, p2}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->recordMeasure(ILuc3;FF)V

    .line 58
    .line 59
    .line 60
    :cond_2
    return-wide v0
.end method

.method public final onLaidOut(IF)V
    .locals 1

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->heightBounds:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    new-instance v0, Ldf1;

    .line 8
    .line 9
    invoke-direct {v0, p2}, Ldf1;-><init>(F)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {p0, p1, v0}, Ljava/util/concurrent/ConcurrentHashMap;->computeIfPresent(Ljava/lang/Object;Ljava/util/function/BiFunction;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public final release(I)V
    .locals 1

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->data:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {p0, v0}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    sget-object p0, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->heightBounds:Ljava/util/concurrent/ConcurrentHashMap;

    .line 11
    .line 12
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    invoke-virtual {p0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method public final store$com_dsh_mobile_react_native_enriched_markdown_release(ILandroid/text/Editable;Lcom/facebook/react/views/text/TextAttributes;Ljava/lang/String;Landroid/text/TextPaint;Landroid/graphics/Paint$FontMetrics;Ljava/util/List;Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;)Z
    .locals 16
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(I",
            "Landroid/text/Editable;",
            "Lcom/facebook/react/views/text/TextAttributes;",
            "Ljava/lang/String;",
            "Landroid/text/TextPaint;",
            "Landroid/graphics/Paint$FontMetrics;",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/BlockRange;",
            ">;",
            "Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;",
            ")Z"
        }
    .end annotation

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p2

    .line 4
    .line 5
    move-object/from16 v2, p6

    .line 6
    .line 7
    invoke-virtual/range {p3 .. p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual/range {p5 .. p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual/range {p7 .. p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual/range {p8 .. p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    sget-object v3, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->data:Ljava/util/concurrent/ConcurrentHashMap;

    .line 20
    .line 21
    invoke-static/range {p1 .. p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 22
    .line 23
    .line 24
    move-result-object v4

    .line 25
    invoke-virtual {v3, v4}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v4

    .line 29
    check-cast v4, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementParams;

    .line 30
    .line 31
    if-eqz v4, :cond_0

    .line 32
    .line 33
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementParams;->getCachedWidth()F

    .line 34
    .line 35
    .line 36
    move-result v4

    .line 37
    goto :goto_0

    .line 38
    :cond_0
    const/4 v4, 0x0

    .line 39
    :goto_0
    invoke-static/range {p1 .. p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 40
    .line 41
    .line 42
    move-result-object v5

    .line 43
    invoke-virtual {v3, v5}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    move-result-object v3

    .line 47
    check-cast v3, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementParams;

    .line 48
    .line 49
    if-eqz v3, :cond_1

    .line 50
    .line 51
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementParams;->getCachedSize()J

    .line 52
    .line 53
    .line 54
    move-result-wide v5

    .line 55
    goto :goto_1

    .line 56
    :cond_1
    const-wide/16 v5, 0x0

    .line 57
    .line 58
    :goto_1
    const/4 v3, 0x0

    .line 59
    if-eqz v1, :cond_2

    .line 60
    .line 61
    new-instance v7, Landroid/text/SpannableStringBuilder;

    .line 62
    .line 63
    invoke-direct {v7, v1}, Landroid/text/SpannableStringBuilder;-><init>(Ljava/lang/CharSequence;)V

    .line 64
    .line 65
    .line 66
    move-object v9, v7

    .line 67
    goto :goto_2

    .line 68
    :cond_2
    move-object v9, v3

    .line 69
    :goto_2
    invoke-static/range {p3 .. p3}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputViewKt;->copy(Lcom/facebook/react/views/text/TextAttributes;)Lcom/facebook/react/views/text/TextAttributes;

    .line 70
    .line 71
    .line 72
    move-result-object v11

    .line 73
    new-instance v12, Landroid/text/TextPaint;

    .line 74
    .line 75
    move-object/from16 v1, p5

    .line 76
    .line 77
    invoke-direct {v12, v1}, Landroid/text/TextPaint;-><init>(Landroid/graphics/Paint;)V

    .line 78
    .line 79
    .line 80
    if-eqz v2, :cond_3

    .line 81
    .line 82
    invoke-direct {v0, v2}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->copy(Landroid/graphics/Paint$FontMetrics;)Landroid/graphics/Paint$FontMetrics;

    .line 83
    .line 84
    .line 85
    move-result-object v3

    .line 86
    :cond_3
    move-object v13, v3

    .line 87
    new-instance v14, Ljava/util/ArrayList;

    .line 88
    .line 89
    const/16 v1, 0xa

    .line 90
    .line 91
    move-object/from16 v2, p7

    .line 92
    .line 93
    invoke-static {v2, v1}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 94
    .line 95
    .line 96
    move-result v1

    .line 97
    invoke-direct {v14, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 98
    .line 99
    .line 100
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 101
    .line 102
    .line 103
    move-result-object v1

    .line 104
    :goto_3
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 105
    .line 106
    .line 107
    move-result v2

    .line 108
    if-eqz v2, :cond_4

    .line 109
    .line 110
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 111
    .line 112
    .line 113
    move-result-object v2

    .line 114
    check-cast v2, Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 115
    .line 116
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/input/model/BlockRange;->copy()Lcom/swmansion/enriched/markdown/input/model/BlockRange;

    .line 117
    .line 118
    .line 119
    move-result-object v2

    .line 120
    invoke-interface {v14, v2}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 121
    .line 122
    .line 123
    goto :goto_3

    .line 124
    :cond_4
    invoke-virtual/range {p8 .. p8}, Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;->copy$com_dsh_mobile_react_native_enriched_markdown_release()Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;

    .line 125
    .line 126
    .line 127
    move-result-object v15

    .line 128
    new-instance v8, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;

    .line 129
    .line 130
    move-object/from16 v10, p4

    .line 131
    .line 132
    invoke-direct/range {v8 .. v15}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;-><init>(Ljava/lang/CharSequence;Ljava/lang/String;Lcom/facebook/react/views/text/TextAttributes;Landroid/text/TextPaint;Landroid/graphics/Paint$FontMetrics;Ljava/util/List;Lcom/swmansion/enriched/markdown/input/formatting/InputFormatter;)V

    .line 133
    .line 134
    .line 135
    invoke-direct {v0, v4, v8}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->measure(FLcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;)J

    .line 136
    .line 137
    .line 138
    move-result-wide v0

    .line 139
    sget-object v2, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->data:Ljava/util/concurrent/ConcurrentHashMap;

    .line 140
    .line 141
    invoke-static/range {p1 .. p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 142
    .line 143
    .line 144
    move-result-object v3

    .line 145
    new-instance v7, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementParams;

    .line 146
    .line 147
    invoke-direct {v7, v4, v0, v1, v8}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementParams;-><init>(FJLcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore$MeasurementInput;)V

    .line 148
    .line 149
    .line 150
    invoke-interface {v2, v3, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 151
    .line 152
    .line 153
    cmp-long v0, v0, v5

    .line 154
    .line 155
    if-eqz v0, :cond_5

    .line 156
    .line 157
    const/4 v0, 0x1

    .line 158
    return v0

    .line 159
    :cond_5
    const/4 v0, 0x0

    .line 160
    return v0
.end method
