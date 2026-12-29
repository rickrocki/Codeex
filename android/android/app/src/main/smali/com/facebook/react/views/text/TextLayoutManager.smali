.class public final Lcom/facebook/react/views/text/TextLayoutManager;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;,
        Lcom/facebook/react/views/text/TextLayoutManager$CreateLayoutResult;,
        Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;,
        Lcom/facebook/react/views/text/TextLayoutManager$WhenMappings;
    }
.end annotation


# static fields
.field public static final AS_KEY_BASE_ATTRIBUTES:I = 0x4

.field public static final AS_KEY_CACHE_ID:I = 0x3

.field public static final AS_KEY_FRAGMENTS:I = 0x2

.field public static final AS_KEY_HASH:I = 0x0

.field public static final AS_KEY_STRING:I = 0x1

.field private static final DEFAULT_ADJUST_FONT_SIZE_TO_FIT:Z = false

.field private static final DEFAULT_INCLUDE_FONT_PADDING:Z = true

.field public static final FR_KEY_HEIGHT:I = 0x4

.field public static final FR_KEY_IS_ATTACHMENT:I = 0x2

.field public static final FR_KEY_REACT_TAG:I = 0x1

.field public static final FR_KEY_STRING:I = 0x0

.field public static final FR_KEY_TEXT_ATTRIBUTES:I = 0x5

.field public static final FR_KEY_WIDTH:I = 0x3

.field public static final INSTANCE:Lcom/facebook/react/views/text/TextLayoutManager;

.field public static final PA_KEY_ADJUST_FONT_SIZE_TO_FIT:I = 0x3

.field public static final PA_KEY_ELLIPSIZE_MODE:I = 0x1

.field public static final PA_KEY_HYPHENATION_FREQUENCY:I = 0x5

.field public static final PA_KEY_INCLUDE_FONT_PADDING:I = 0x4

.field public static final PA_KEY_LINE_BREAK:I = 0xb

.field public static final PA_KEY_MAX_NUMBER_OF_LINES:I = 0x0

.field public static final PA_KEY_MINIMUM_FONT_SCALE:I = 0xa

.field public static final PA_KEY_MINIMUM_FONT_SIZE:I = 0x6

.field public static final PA_KEY_TEXT_ALIGN_VERTICAL:I = 0x8

.field public static final PA_KEY_TEXT_BREAK_STRATEGY:I = 0x2

.field public static final PA_KEY_TEXT_WIDTH_MODE:I = 0x9

.field public static final PA_KEY_WORD_BREAK:I = 0xc

.field private static final PIXEL_WIDTH_TOLERANCE:F = 0.001f

.field private static final TAG:Ljava/lang/String;

.field private static final TEXT_WIDTH_MODE_LONGEST_LINE:Ljava/lang/String; = "longest-line"

.field private static final computeDrawingBoundingBoxMethod$delegate:Lkotlin/Lazy;

.field private static final setShiftDrawingOffsetForStartOverhangMethod$delegate:Lkotlin/Lazy;

.field private static final setUseBoundsForWidthMethod$delegate:Lkotlin/Lazy;

.field private static final tagToSpannableCache:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/Integer;",
            "Landroid/text/Spannable;",
            ">;"
        }
    .end annotation
.end field

.field private static final textPaintInstance:Ljava/lang/ThreadLocal;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/ThreadLocal<",
            "Landroid/text/TextPaint;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/views/text/TextLayoutManager;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/views/text/TextLayoutManager;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/views/text/TextLayoutManager;->INSTANCE:Lcom/facebook/react/views/text/TextLayoutManager;

    .line 7
    .line 8
    const-string v0, "TextLayoutManager"

    .line 9
    .line 10
    sput-object v0, Lcom/facebook/react/views/text/TextLayoutManager;->TAG:Ljava/lang/String;

    .line 11
    .line 12
    new-instance v0, Lcom/facebook/react/views/text/TextLayoutManager$textPaintInstance$1;

    .line 13
    .line 14
    invoke-direct {v0}, Lcom/facebook/react/views/text/TextLayoutManager$textPaintInstance$1;-><init>()V

    .line 15
    .line 16
    .line 17
    sput-object v0, Lcom/facebook/react/views/text/TextLayoutManager;->textPaintInstance:Ljava/lang/ThreadLocal;

    .line 18
    .line 19
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 20
    .line 21
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 22
    .line 23
    .line 24
    sput-object v0, Lcom/facebook/react/views/text/TextLayoutManager;->tagToSpannableCache:Ljava/util/concurrent/ConcurrentHashMap;

    .line 25
    .line 26
    new-instance v0, Lji1;

    .line 27
    .line 28
    const/16 v1, 0x16

    .line 29
    .line 30
    invoke-direct {v0, v1}, Lji1;-><init>(B)V

    .line 31
    .line 32
    .line 33
    new-instance v1, Lxt2;

    .line 34
    .line 35
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 36
    .line 37
    .line 38
    sput-object v1, Lcom/facebook/react/views/text/TextLayoutManager;->setUseBoundsForWidthMethod$delegate:Lkotlin/Lazy;

    .line 39
    .line 40
    new-instance v0, Lji1;

    .line 41
    .line 42
    const/16 v1, 0x17

    .line 43
    .line 44
    invoke-direct {v0, v1}, Lji1;-><init>(B)V

    .line 45
    .line 46
    .line 47
    new-instance v1, Lxt2;

    .line 48
    .line 49
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 50
    .line 51
    .line 52
    sput-object v1, Lcom/facebook/react/views/text/TextLayoutManager;->setShiftDrawingOffsetForStartOverhangMethod$delegate:Lkotlin/Lazy;

    .line 53
    .line 54
    new-instance v0, Lji1;

    .line 55
    .line 56
    const/16 v1, 0x18

    .line 57
    .line 58
    invoke-direct {v0, v1}, Lji1;-><init>(B)V

    .line 59
    .line 60
    .line 61
    new-instance v1, Lxt2;

    .line 62
    .line 63
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 64
    .line 65
    .line 66
    sput-object v1, Lcom/facebook/react/views/text/TextLayoutManager;->computeDrawingBoundingBoxMethod$delegate:Lkotlin/Lazy;

    .line 67
    .line 68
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

.method public static synthetic a()Ljava/lang/reflect/Method;
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/views/text/TextLayoutManager;->setUseBoundsForWidthMethod_delegate$lambda$0()Ljava/lang/reflect/Method;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method public static final adjustSpannableFontToFit(Landroid/text/Spannable;FLuc3;FLuc3;FFIZIIIILandroid/text/Layout$Alignment;ILandroid/text/TextPaint;)V
    .locals 20

    move-object/from16 v1, p0

    move-object/from16 v14, p15

    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual/range {p4 .. p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual/range {p13 .. p13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {v14}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1
    sget-object v0, Lcom/facebook/react/views/text/TextLayoutManager;->INSTANCE:Lcom/facebook/react/views/text/TextLayoutManager;

    invoke-direct {v0, v1, v14}, Lcom/facebook/react/views/text/TextLayoutManager;->isBoring(Landroid/text/Spannable;Landroid/text/TextPaint;)Landroid/text/BoringLayout$Metrics;

    move-result-object v0

    .line 2
    invoke-interface {v1}, Ljava/lang/CharSequence;->length()I

    move-result v2

    const/4 v3, 0x0

    const-class v4, Lcom/facebook/react/views/text/internal/span/ReactAbsoluteSizeSpan;

    invoke-interface {v1, v3, v2, v4}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    move-result-object v2

    check-cast v2, [Lcom/facebook/react/views/text/internal/span/ReactAbsoluteSizeSpan;

    .line 3
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    array-length v5, v2

    move v6, v3

    move v7, v6

    :goto_0
    if-ge v6, v5, :cond_0

    aget-object v8, v2, v6

    .line 4
    invoke-virtual {v8}, Landroid/text/style/AbsoluteSizeSpan;->getSize()I

    move-result v8

    invoke-static {v7, v8}, Ljava/lang/Math;->max(II)I

    move-result v7

    add-int/lit8 v6, v6, 0x1

    goto :goto_0

    .line 5
    :cond_0
    sget-object v2, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    const/4 v5, 0x4

    invoke-virtual {v2, v5}, Lcom/facebook/react/uimanager/PixelUtil;->dpToPx(I)F

    move-result v2

    float-to-int v2, v2

    .line 6
    invoke-static/range {p5 .. p5}, Ljava/lang/Float;->isNaN(F)Z

    move-result v5

    if-nez v5, :cond_1

    move/from16 v5, p5

    float-to-int v2, v5

    goto :goto_1

    .line 7
    :cond_1
    invoke-static/range {p6 .. p6}, Ljava/lang/Float;->isNaN(F)Z

    move-result v5

    if-nez v5, :cond_2

    const/4 v5, 0x0

    cmpl-float v5, p6, v5

    if-lez v5, :cond_2

    int-to-float v5, v7

    mul-float v5, v5, p6

    float-to-int v5, v5

    .line 8
    invoke-static {v5, v2}, Ljava/lang/Math;->max(II)I

    move-result v2

    .line 9
    :cond_2
    :goto_1
    invoke-static {v7, v2}, Ljava/lang/Math;->max(II)I

    move-result v5

    move v7, v2

    move v6, v5

    :goto_2
    add-int v8, v7, v5

    const/4 v9, 0x1

    add-int/2addr v8, v9

    .line 10
    div-int/lit8 v8, v8, 0x2

    int-to-float v10, v8

    int-to-float v6, v6

    div-float/2addr v10, v6

    .line 11
    invoke-virtual {v14}, Landroid/graphics/Paint;->getTextSize()F

    move-result v6

    mul-float/2addr v6, v10

    float-to-int v6, v6

    invoke-static {v6, v2}, Ljava/lang/Math;->max(II)I

    move-result v6

    int-to-float v6, v6

    invoke-virtual {v14, v6}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 12
    invoke-interface {v1}, Ljava/lang/CharSequence;->length()I

    move-result v6

    invoke-interface {v1, v3, v6, v4}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    move-result-object v6

    check-cast v6, [Lcom/facebook/react/views/text/internal/span/ReactAbsoluteSizeSpan;

    .line 13
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    array-length v11, v6

    move v12, v3

    :goto_3
    if-ge v12, v11, :cond_3

    aget-object v13, v6, v12

    .line 14
    new-instance v3, Lcom/facebook/react/views/text/internal/span/ReactAbsoluteSizeSpan;

    invoke-virtual {v13}, Landroid/text/style/AbsoluteSizeSpan;->getSize()I

    move-result v9

    int-to-float v9, v9

    mul-float/2addr v9, v10

    float-to-int v9, v9

    invoke-static {v9, v2}, Ljava/lang/Math;->max(II)I

    move-result v9

    invoke-direct {v3, v9}, Lcom/facebook/react/views/text/internal/span/ReactAbsoluteSizeSpan;-><init>(I)V

    .line 15
    invoke-interface {v1, v13}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    move-result v9

    move-object/from16 p6, v0

    .line 16
    invoke-interface {v1, v13}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    move-result v0

    move/from16 v16, v2

    .line 17
    invoke-interface {v1, v13}, Landroid/text/Spanned;->getSpanFlags(Ljava/lang/Object;)I

    move-result v2

    .line 18
    invoke-interface {v1, v3, v9, v0, v2}, Landroid/text/Spannable;->setSpan(Ljava/lang/Object;III)V

    .line 19
    invoke-interface {v1, v13}, Landroid/text/Spannable;->removeSpan(Ljava/lang/Object;)V

    add-int/lit8 v12, v12, 0x1

    move-object/from16 v0, p6

    move/from16 v2, v16

    goto :goto_3

    :cond_3
    move-object/from16 p6, v0

    move/from16 v16, v2

    if-eqz p6, :cond_4

    .line 20
    sget-object v0, Lcom/facebook/react/views/text/TextLayoutManager;->INSTANCE:Lcom/facebook/react/views/text/TextLayoutManager;

    invoke-direct {v0, v1, v14}, Lcom/facebook/react/views/text/TextLayoutManager;->isBoring(Landroid/text/Spannable;Landroid/text/TextPaint;)Landroid/text/BoringLayout$Metrics;

    move-result-object v0

    move-object v2, v0

    goto :goto_4

    :cond_4
    move-object/from16 v2, p6

    .line 21
    :goto_4
    sget-object v0, Lcom/facebook/react/views/text/TextLayoutManager;->INSTANCE:Lcom/facebook/react/views/text/TextLayoutManager;

    const/4 v12, 0x0

    const/4 v13, -0x1

    move/from16 v3, p1

    move/from16 v6, p9

    move/from16 v9, p12

    move-object/from16 v10, p13

    move/from16 v11, p14

    move/from16 v18, v5

    move v15, v7

    move/from16 v19, v8

    move/from16 v17, v16

    move/from16 v5, p8

    move/from16 v7, p10

    move/from16 v8, p11

    move-object/from16 v16, v4

    move-object/from16 v4, p2

    invoke-virtual/range {v0 .. v14}, Lcom/facebook/react/views/text/TextLayoutManager;->createLayout$ReactAndroid(Landroid/text/Spannable;Landroid/text/BoringLayout$Metrics;FLuc3;ZIIIILandroid/text/Layout$Alignment;ILandroid/text/TextUtils$TruncateAt;ILandroid/text/TextPaint;)Landroid/text/Layout;

    move-result-object v0

    move/from16 v5, v18

    if-ne v15, v5, :cond_5

    return-void

    .line 22
    :cond_5
    invoke-interface/range {p0 .. p0}, Ljava/lang/CharSequence;->length()I

    move-result v1

    const/4 v3, 0x1

    if-ne v1, v3, :cond_6

    const/4 v1, 0x0

    invoke-virtual {v0, v1}, Landroid/text/Layout;->getLineWidth(I)F

    move-result v4

    cmpl-float v4, v4, p1

    if-lez v4, :cond_7

    move v4, v3

    goto :goto_5

    :cond_6
    const/4 v1, 0x0

    :cond_7
    move v4, v1

    .line 23
    :goto_5
    sget-object v6, Luc3;->W:Luc3;

    move-object/from16 v7, p4

    if-eq v7, v6, :cond_8

    invoke-virtual {v0}, Landroid/text/Layout;->getHeight()I

    move-result v6

    int-to-float v6, v6

    cmpl-float v6, v6, p3

    if-lez v6, :cond_8

    move v6, v3

    goto :goto_6

    :cond_8
    move v6, v1

    :goto_6
    const/4 v8, -0x1

    move/from16 v9, p7

    if-eq v9, v8, :cond_9

    if-eqz v9, :cond_9

    .line 24
    invoke-virtual {v0}, Landroid/text/Layout;->getLineCount()I

    move-result v0

    if-le v0, v9, :cond_9

    move v0, v3

    :goto_7
    move/from16 v8, v17

    move/from16 v10, v19

    goto :goto_8

    :cond_9
    move v0, v1

    goto :goto_7

    :goto_8
    if-le v10, v8, :cond_c

    if-nez v0, :cond_a

    if-nez v6, :cond_a

    if-eqz v4, :cond_c

    :cond_a
    sub-int/2addr v5, v15

    if-ne v5, v3, :cond_b

    move v0, v15

    goto :goto_9

    :cond_b
    move v0, v10

    :goto_9
    move v5, v0

    goto :goto_a

    :cond_c
    move v15, v10

    :goto_a
    move-object/from16 v14, p15

    move v3, v1

    move-object v0, v2

    move v2, v8

    move v6, v10

    move v7, v15

    move-object/from16 v4, v16

    move-object/from16 v1, p0

    goto/16 :goto_2
.end method

.method public static synthetic b()Ljava/lang/reflect/Method;
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/views/text/TextLayoutManager;->computeDrawingBoundingBoxMethod_delegate$lambda$0()Ljava/lang/reflect/Method;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method private final buildLayout(Landroid/text/Spannable;IZIIIILandroid/text/Layout$Alignment;ILandroid/text/TextUtils$TruncateAt;ILandroid/text/TextPaint;ZZ)Landroid/text/Layout;
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 3
    .line 4
    .line 5
    move-result v1

    .line 6
    move-object v2, p12

    .line 7
    invoke-static {p1, v0, v1, p12, p2}, Landroid/text/StaticLayout$Builder;->obtain(Ljava/lang/CharSequence;IILandroid/text/TextPaint;I)Landroid/text/StaticLayout$Builder;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    invoke-virtual {p1, p8}, Landroid/text/StaticLayout$Builder;->setAlignment(Landroid/text/Layout$Alignment;)Landroid/text/StaticLayout$Builder;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    const/4 p2, 0x0

    .line 16
    const/high16 v0, 0x3f800000    # 1.0f

    .line 17
    .line 18
    invoke-virtual {p1, p2, v0}, Landroid/text/StaticLayout$Builder;->setLineSpacing(FF)Landroid/text/StaticLayout$Builder;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    invoke-virtual {p1, p3}, Landroid/text/StaticLayout$Builder;->setIncludePad(Z)Landroid/text/StaticLayout$Builder;

    .line 23
    .line 24
    .line 25
    move-result-object p1

    .line 26
    invoke-virtual {p1, p4}, Landroid/text/StaticLayout$Builder;->setBreakStrategy(I)Landroid/text/StaticLayout$Builder;

    .line 27
    .line 28
    .line 29
    move-result-object p1

    .line 30
    invoke-virtual {p1, p5}, Landroid/text/StaticLayout$Builder;->setHyphenationFrequency(I)Landroid/text/StaticLayout$Builder;

    .line 31
    .line 32
    .line 33
    move-result-object p1

    .line 34
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    const/4 p2, -0x1

    .line 38
    if-eq p11, p2, :cond_0

    .line 39
    .line 40
    if-eqz p11, :cond_0

    .line 41
    .line 42
    invoke-virtual {p1, p10}, Landroid/text/StaticLayout$Builder;->setEllipsize(Landroid/text/TextUtils$TruncateAt;)Landroid/text/StaticLayout$Builder;

    .line 43
    .line 44
    .line 45
    move-result-object p2

    .line 46
    invoke-virtual {p2, p11}, Landroid/text/StaticLayout$Builder;->setMaxLines(I)Landroid/text/StaticLayout$Builder;

    .line 47
    .line 48
    .line 49
    :cond_0
    sget p2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 50
    .line 51
    const/16 p3, 0x1a

    .line 52
    .line 53
    if-lt p2, p3, :cond_1

    .line 54
    .line 55
    invoke-virtual {p1, p9}, Landroid/text/StaticLayout$Builder;->setJustificationMode(I)Landroid/text/StaticLayout$Builder;

    .line 56
    .line 57
    .line 58
    :cond_1
    const/16 p3, 0x1c

    .line 59
    .line 60
    if-lt p2, p3, :cond_2

    .line 61
    .line 62
    const/4 p3, 0x1

    .line 63
    invoke-virtual {p1, p3}, Landroid/text/StaticLayout$Builder;->setUseLineSpacingFromFallbacks(Z)Landroid/text/StaticLayout$Builder;

    .line 64
    .line 65
    .line 66
    :cond_2
    const/16 p3, 0x21

    .line 67
    .line 68
    if-lt p2, p3, :cond_4

    .line 69
    .line 70
    if-nez p6, :cond_3

    .line 71
    .line 72
    if-eqz p7, :cond_4

    .line 73
    .line 74
    :cond_3
    new-instance p3, Landroid/graphics/text/LineBreakConfig$Builder;

    .line 75
    .line 76
    invoke-direct {p3}, Landroid/graphics/text/LineBreakConfig$Builder;-><init>()V

    .line 77
    .line 78
    .line 79
    invoke-virtual {p3, p6}, Landroid/graphics/text/LineBreakConfig$Builder;->setLineBreakStyle(I)Landroid/graphics/text/LineBreakConfig$Builder;

    .line 80
    .line 81
    .line 82
    move-result-object p3

    .line 83
    invoke-virtual {p3, p7}, Landroid/graphics/text/LineBreakConfig$Builder;->setLineBreakWordStyle(I)Landroid/graphics/text/LineBreakConfig$Builder;

    .line 84
    .line 85
    .line 86
    move-result-object p3

    .line 87
    invoke-virtual {p3}, Landroid/graphics/text/LineBreakConfig$Builder;->build()Landroid/graphics/text/LineBreakConfig;

    .line 88
    .line 89
    .line 90
    move-result-object p3

    .line 91
    invoke-virtual {p1, p3}, Landroid/text/StaticLayout$Builder;->setLineBreakConfig(Landroid/graphics/text/LineBreakConfig;)Landroid/text/StaticLayout$Builder;

    .line 92
    .line 93
    .line 94
    :cond_4
    const/16 p3, 0x23

    .line 95
    .line 96
    if-lt p2, p3, :cond_5

    .line 97
    .line 98
    move/from16 p2, p13

    .line 99
    .line 100
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/views/text/TextLayoutManager;->setUseBoundsForWidth(Landroid/text/StaticLayout$Builder;Z)Landroid/text/StaticLayout$Builder;

    .line 101
    .line 102
    .line 103
    move/from16 p2, p14

    .line 104
    .line 105
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/views/text/TextLayoutManager;->setShiftDrawingOffsetForStartOverhang(Landroid/text/StaticLayout$Builder;Z)Landroid/text/StaticLayout$Builder;

    .line 106
    .line 107
    .line 108
    :cond_5
    invoke-virtual {p1}, Landroid/text/StaticLayout$Builder;->build()Landroid/text/StaticLayout;

    .line 109
    .line 110
    .line 111
    move-result-object p0

    .line 112
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 113
    .line 114
    .line 115
    return-object p0
.end method

.method public static synthetic buildLayout$default(Lcom/facebook/react/views/text/TextLayoutManager;Landroid/text/Spannable;IZIIIILandroid/text/Layout$Alignment;ILandroid/text/TextUtils$TruncateAt;ILandroid/text/TextPaint;ZZILjava/lang/Object;)Landroid/text/Layout;
    .locals 16

    .line 1
    move/from16 v0, p15

    .line 2
    .line 3
    and-int/lit16 v0, v0, 0x2000

    .line 4
    .line 5
    move/from16 v14, p13

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    move v15, v14

    .line 10
    :goto_0
    move-object/from16 v1, p0

    .line 11
    .line 12
    move-object/from16 v2, p1

    .line 13
    .line 14
    move/from16 v3, p2

    .line 15
    .line 16
    move/from16 v4, p3

    .line 17
    .line 18
    move/from16 v5, p4

    .line 19
    .line 20
    move/from16 v6, p5

    .line 21
    .line 22
    move/from16 v7, p6

    .line 23
    .line 24
    move/from16 v8, p7

    .line 25
    .line 26
    move-object/from16 v9, p8

    .line 27
    .line 28
    move/from16 v10, p9

    .line 29
    .line 30
    move-object/from16 v11, p10

    .line 31
    .line 32
    move/from16 v12, p11

    .line 33
    .line 34
    move-object/from16 v13, p12

    .line 35
    .line 36
    goto :goto_1

    .line 37
    :cond_0
    move/from16 v15, p14

    .line 38
    .line 39
    goto :goto_0

    .line 40
    :goto_1
    invoke-direct/range {v1 .. v15}, Lcom/facebook/react/views/text/TextLayoutManager;->buildLayout(Landroid/text/Spannable;IZIIIILandroid/text/Layout$Alignment;ILandroid/text/TextUtils$TruncateAt;ILandroid/text/TextPaint;ZZ)Landroid/text/Layout;

    .line 41
    .line 42
    .line 43
    move-result-object v0

    .line 44
    return-object v0
.end method

.method private final buildSpannableFromFragments(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;Landroid/text/SpannableStringBuilder;Ljava/util/List;[ILcom/facebook/react/views/text/TextEffectRegistry;)V
    .locals 26
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/res/AssetManager;",
            "I",
            "Lcom/facebook/react/common/mapbuffer/MapBuffer;",
            "Landroid/text/SpannableStringBuilder;",
            "Ljava/util/List<",
            "Lcom/facebook/react/views/text/internal/span/SetSpanOperation;",
            ">;[I",
            "Lcom/facebook/react/views/text/TextEffectRegistry;",
            ")V"
        }
    .end annotation

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p5

    .line 4
    .line 5
    move-object/from16 v2, p7

    .line 6
    .line 7
    invoke-interface/range {p3 .. p3}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getCount()I

    .line 8
    .line 9
    .line 10
    move-result v3

    .line 11
    sget-object v4, Lvk0;->W:Lvk0;

    .line 12
    .line 13
    const/4 v5, 0x0

    .line 14
    move v6, v5

    .line 15
    move v7, v6

    .line 16
    :goto_0
    if-ge v6, v3, :cond_15

    .line 17
    .line 18
    move-object/from16 v8, p3

    .line 19
    .line 20
    invoke-interface {v8, v6}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getMapBuffer(I)Lcom/facebook/react/common/mapbuffer/MapBuffer;

    .line 21
    .line 22
    .line 23
    move-result-object v9

    .line 24
    invoke-virtual/range {p4 .. p4}, Landroid/text/SpannableStringBuilder;->length()I

    .line 25
    .line 26
    .line 27
    move-result v10

    .line 28
    sget-object v11, Lcom/facebook/react/views/text/TextAttributeProps;->Companion:Lcom/facebook/react/views/text/TextAttributeProps$Companion;

    .line 29
    .line 30
    const/4 v12, 0x5

    .line 31
    invoke-interface {v9, v12}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getMapBuffer(I)Lcom/facebook/react/common/mapbuffer/MapBuffer;

    .line 32
    .line 33
    .line 34
    move-result-object v12

    .line 35
    invoke-virtual {v11, v12}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->fromMapBuffer(Lcom/facebook/react/common/mapbuffer/MapBuffer;)Lcom/facebook/react/views/text/TextAttributeProps;

    .line 36
    .line 37
    .line 38
    move-result-object v11

    .line 39
    sget-object v12, Lcom/facebook/react/views/text/TextTransform;->Companion:Lcom/facebook/react/views/text/TextTransform$Companion;

    .line 40
    .line 41
    invoke-interface {v9, v5}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getString(I)Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v13

    .line 45
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextTransform$ReactAndroid()Lcom/facebook/react/views/text/TextTransform;

    .line 46
    .line 47
    .line 48
    move-result-object v14

    .line 49
    invoke-virtual {v12, v13, v14}, Lcom/facebook/react/views/text/TextTransform$Companion;->apply(Ljava/lang/String;Lcom/facebook/react/views/text/TextTransform;)Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object v12

    .line 53
    move-object/from16 v13, p4

    .line 54
    .line 55
    invoke-virtual {v13, v12}, Landroid/text/SpannableStringBuilder;->append(Ljava/lang/CharSequence;)Landroid/text/SpannableStringBuilder;

    .line 56
    .line 57
    .line 58
    invoke-virtual {v13}, Landroid/text/SpannableStringBuilder;->length()I

    .line 59
    .line 60
    .line 61
    move-result v12

    .line 62
    const/4 v14, 0x1

    .line 63
    invoke-interface {v9, v14}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->contains(I)Z

    .line 64
    .line 65
    .line 66
    move-result v15

    .line 67
    const/4 v5, -0x1

    .line 68
    if-eqz v15, :cond_0

    .line 69
    .line 70
    invoke-interface {v9, v14}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getInt(I)I

    .line 71
    .line 72
    .line 73
    move-result v15

    .line 74
    :goto_1
    move/from16 v16, v14

    .line 75
    .line 76
    goto :goto_2

    .line 77
    :cond_0
    move v15, v5

    .line 78
    goto :goto_1

    .line 79
    :goto_2
    const/4 v14, 0x2

    .line 80
    invoke-interface {v9, v14}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->contains(I)Z

    .line 81
    .line 82
    .line 83
    move-result v17

    .line 84
    if-eqz v17, :cond_1

    .line 85
    .line 86
    invoke-interface {v9, v14}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getBoolean(I)Z

    .line 87
    .line 88
    .line 89
    move-result v14

    .line 90
    if-eqz v14, :cond_1

    .line 91
    .line 92
    new-instance v5, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;

    .line 93
    .line 94
    invoke-virtual {v13}, Landroid/text/SpannableStringBuilder;->length()I

    .line 95
    .line 96
    .line 97
    move-result v12

    .line 98
    add-int/lit8 v12, v12, -0x1

    .line 99
    .line 100
    invoke-virtual {v13}, Landroid/text/SpannableStringBuilder;->length()I

    .line 101
    .line 102
    .line 103
    move-result v14

    .line 104
    move/from16 v16, v3

    .line 105
    .line 106
    new-instance v3, Lcom/facebook/react/views/text/internal/span/TextInlineViewPlaceholderSpan;

    .line 107
    .line 108
    const/4 v8, 0x3

    .line 109
    move/from16 v17, v7

    .line 110
    .line 111
    invoke-interface {v9, v8}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getDouble(I)D

    .line 112
    .line 113
    .line 114
    move-result-wide v7

    .line 115
    invoke-virtual {v0, v7, v8}, Lcom/facebook/react/views/text/TextLayoutManager;->inlineViewSizeToPixels$ReactAndroid(D)I

    .line 116
    .line 117
    .line 118
    move-result v7

    .line 119
    const/4 v8, 0x4

    .line 120
    invoke-interface {v9, v8}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getDouble(I)D

    .line 121
    .line 122
    .line 123
    move-result-wide v8

    .line 124
    invoke-virtual {v0, v8, v9}, Lcom/facebook/react/views/text/TextLayoutManager;->inlineViewSizeToPixels$ReactAndroid(D)I

    .line 125
    .line 126
    .line 127
    move-result v8

    .line 128
    invoke-direct {v3, v15, v7, v8}, Lcom/facebook/react/views/text/internal/span/TextInlineViewPlaceholderSpan;-><init>(III)V

    .line 129
    .line 130
    .line 131
    invoke-direct {v5, v12, v14, v3}, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;-><init>(IILjava/lang/Object;)V

    .line 132
    .line 133
    .line 134
    invoke-interface {v1, v5}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 135
    .line 136
    .line 137
    goto/16 :goto_5

    .line 138
    .line 139
    :cond_1
    move/from16 v16, v3

    .line 140
    .line 141
    move/from16 v17, v7

    .line 142
    .line 143
    if-lt v12, v10, :cond_11

    .line 144
    .line 145
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getRole()Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$Role;

    .line 146
    .line 147
    .line 148
    move-result-object v3

    .line 149
    if-eqz v3, :cond_2

    .line 150
    .line 151
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getRole()Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$Role;

    .line 152
    .line 153
    .line 154
    move-result-object v3

    .line 155
    sget-object v7, Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$Role;->LINK:Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$Role;

    .line 156
    .line 157
    if-ne v3, v7, :cond_4

    .line 158
    .line 159
    goto :goto_3

    .line 160
    :cond_2
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getAccessibilityRole()Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$AccessibilityRole;

    .line 161
    .line 162
    .line 163
    move-result-object v3

    .line 164
    sget-object v7, Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$AccessibilityRole;->LINK:Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$AccessibilityRole;

    .line 165
    .line 166
    if-ne v3, v7, :cond_4

    .line 167
    .line 168
    :goto_3
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->enablePreparedTextLayout()Z

    .line 169
    .line 170
    .line 171
    move-result v3

    .line 172
    if-eqz v3, :cond_3

    .line 173
    .line 174
    new-instance v3, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;

    .line 175
    .line 176
    new-instance v7, Lcom/facebook/react/views/text/internal/span/ReactLinkSpan;

    .line 177
    .line 178
    invoke-direct {v7, v6}, Lcom/facebook/react/views/text/internal/span/ReactLinkSpan;-><init>(I)V

    .line 179
    .line 180
    .line 181
    invoke-direct {v3, v10, v12, v7}, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;-><init>(IILjava/lang/Object;)V

    .line 182
    .line 183
    .line 184
    invoke-interface {v1, v3}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 185
    .line 186
    .line 187
    goto :goto_4

    .line 188
    :cond_3
    new-instance v3, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;

    .line 189
    .line 190
    new-instance v7, Lcom/facebook/react/views/text/internal/span/ReactClickableSpan;

    .line 191
    .line 192
    invoke-direct {v7, v15}, Lcom/facebook/react/views/text/internal/span/ReactClickableSpan;-><init>(I)V

    .line 193
    .line 194
    .line 195
    invoke-direct {v3, v10, v12, v7}, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;-><init>(IILjava/lang/Object;)V

    .line 196
    .line 197
    .line 198
    invoke-interface {v1, v3}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 199
    .line 200
    .line 201
    :cond_4
    :goto_4
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->isColorSet()Z

    .line 202
    .line 203
    .line 204
    move-result v3

    .line 205
    if-eqz v3, :cond_5

    .line 206
    .line 207
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getColor()Ljava/lang/Integer;

    .line 208
    .line 209
    .line 210
    move-result-object v3

    .line 211
    if-eqz v3, :cond_5

    .line 212
    .line 213
    invoke-virtual {v3}, Ljava/lang/Number;->intValue()I

    .line 214
    .line 215
    .line 216
    move-result v3

    .line 217
    new-instance v7, Lcom/facebook/react/views/text/internal/span/ReactForegroundColorSpan;

    .line 218
    .line 219
    invoke-direct {v7, v3}, Lcom/facebook/react/views/text/internal/span/ReactForegroundColorSpan;-><init>(I)V

    .line 220
    .line 221
    .line 222
    new-instance v3, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;

    .line 223
    .line 224
    invoke-direct {v3, v10, v12, v7}, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;-><init>(IILjava/lang/Object;)V

    .line 225
    .line 226
    .line 227
    invoke-interface {v1, v3}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 228
    .line 229
    .line 230
    :cond_5
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->isBackgroundColorSet()Z

    .line 231
    .line 232
    .line 233
    move-result v3

    .line 234
    if-eqz v3, :cond_6

    .line 235
    .line 236
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getBackgroundColor()Ljava/lang/Integer;

    .line 237
    .line 238
    .line 239
    move-result-object v3

    .line 240
    if-eqz v3, :cond_6

    .line 241
    .line 242
    invoke-virtual {v3}, Ljava/lang/Number;->intValue()I

    .line 243
    .line 244
    .line 245
    move-result v3

    .line 246
    new-instance v7, Lcom/facebook/react/views/text/internal/span/ReactBackgroundColorSpan;

    .line 247
    .line 248
    invoke-direct {v7, v3}, Lcom/facebook/react/views/text/internal/span/ReactBackgroundColorSpan;-><init>(I)V

    .line 249
    .line 250
    .line 251
    new-instance v3, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;

    .line 252
    .line 253
    invoke-direct {v3, v10, v12, v7}, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;-><init>(IILjava/lang/Object;)V

    .line 254
    .line 255
    .line 256
    invoke-interface {v1, v3}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 257
    .line 258
    .line 259
    :cond_6
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getOpacity()F

    .line 260
    .line 261
    .line 262
    move-result v3

    .line 263
    invoke-static {v3}, Ljava/lang/Float;->isNaN(F)Z

    .line 264
    .line 265
    .line 266
    move-result v3

    .line 267
    if-nez v3, :cond_7

    .line 268
    .line 269
    new-instance v3, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;

    .line 270
    .line 271
    new-instance v7, Lcom/facebook/react/views/text/internal/span/ReactOpacitySpan;

    .line 272
    .line 273
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getOpacity()F

    .line 274
    .line 275
    .line 276
    move-result v8

    .line 277
    invoke-direct {v7, v8}, Lcom/facebook/react/views/text/internal/span/ReactOpacitySpan;-><init>(F)V

    .line 278
    .line 279
    .line 280
    invoke-direct {v3, v10, v12, v7}, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;-><init>(IILjava/lang/Object;)V

    .line 281
    .line 282
    .line 283
    invoke-interface {v1, v3}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 284
    .line 285
    .line 286
    :cond_7
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getLetterSpacing()F

    .line 287
    .line 288
    .line 289
    move-result v3

    .line 290
    invoke-static {v3}, Ljava/lang/Float;->isNaN(F)Z

    .line 291
    .line 292
    .line 293
    move-result v3

    .line 294
    if-nez v3, :cond_8

    .line 295
    .line 296
    new-instance v3, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;

    .line 297
    .line 298
    new-instance v7, Lcom/facebook/react/views/text/internal/span/CustomLetterSpacingSpan;

    .line 299
    .line 300
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getLetterSpacing()F

    .line 301
    .line 302
    .line 303
    move-result v8

    .line 304
    invoke-direct {v7, v8}, Lcom/facebook/react/views/text/internal/span/CustomLetterSpacingSpan;-><init>(F)V

    .line 305
    .line 306
    .line 307
    invoke-direct {v3, v10, v12, v7}, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;-><init>(IILjava/lang/Object;)V

    .line 308
    .line 309
    .line 310
    invoke-interface {v1, v3}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 311
    .line 312
    .line 313
    :cond_8
    new-instance v3, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;

    .line 314
    .line 315
    new-instance v7, Lcom/facebook/react/views/text/internal/span/ReactAbsoluteSizeSpan;

    .line 316
    .line 317
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontSize()I

    .line 318
    .line 319
    .line 320
    move-result v8

    .line 321
    invoke-direct {v7, v8}, Lcom/facebook/react/views/text/internal/span/ReactAbsoluteSizeSpan;-><init>(I)V

    .line 322
    .line 323
    .line 324
    invoke-direct {v3, v10, v12, v7}, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;-><init>(IILjava/lang/Object;)V

    .line 325
    .line 326
    .line 327
    invoke-interface {v1, v3}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 328
    .line 329
    .line 330
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontStyle()I

    .line 331
    .line 332
    .line 333
    move-result v3

    .line 334
    if-ne v3, v5, :cond_9

    .line 335
    .line 336
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontWeight()I

    .line 337
    .line 338
    .line 339
    move-result v3

    .line 340
    if-ne v3, v5, :cond_9

    .line 341
    .line 342
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontFeatureSettings()Ljava/lang/String;

    .line 343
    .line 344
    .line 345
    move-result-object v3

    .line 346
    if-nez v3, :cond_9

    .line 347
    .line 348
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontVariationSettings()Ljava/lang/String;

    .line 349
    .line 350
    .line 351
    move-result-object v3

    .line 352
    if-nez v3, :cond_9

    .line 353
    .line 354
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontFamily()Ljava/lang/String;

    .line 355
    .line 356
    .line 357
    move-result-object v3

    .line 358
    if-eqz v3, :cond_a

    .line 359
    .line 360
    :cond_9
    new-instance v3, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;

    .line 361
    .line 362
    new-instance v18, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;

    .line 363
    .line 364
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontStyle()I

    .line 365
    .line 366
    .line 367
    move-result v19

    .line 368
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontWeight()I

    .line 369
    .line 370
    .line 371
    move-result v20

    .line 372
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontFeatureSettings()Ljava/lang/String;

    .line 373
    .line 374
    .line 375
    move-result-object v21

    .line 376
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontVariationSettings()Ljava/lang/String;

    .line 377
    .line 378
    .line 379
    move-result-object v22

    .line 380
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontFamily()Ljava/lang/String;

    .line 381
    .line 382
    .line 383
    move-result-object v23

    .line 384
    move-object/from16 v24, p1

    .line 385
    .line 386
    move/from16 v25, p2

    .line 387
    .line 388
    invoke-direct/range {v18 .. v25}, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;-><init>(IILjava/lang/String;Ljava/lang/String;Ljava/lang/String;Landroid/content/res/AssetManager;I)V

    .line 389
    .line 390
    .line 391
    move-object/from16 v5, v18

    .line 392
    .line 393
    invoke-direct {v3, v10, v12, v5}, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;-><init>(IILjava/lang/Object;)V

    .line 394
    .line 395
    .line 396
    invoke-interface {v1, v3}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 397
    .line 398
    .line 399
    :cond_a
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->isUnderlineTextDecorationSet()Z

    .line 400
    .line 401
    .line 402
    move-result v3

    .line 403
    if-eqz v3, :cond_b

    .line 404
    .line 405
    new-instance v3, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;

    .line 406
    .line 407
    new-instance v5, Lcom/facebook/react/views/text/internal/span/ReactUnderlineSpan;

    .line 408
    .line 409
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextDecorationColor$ReactAndroid()I

    .line 410
    .line 411
    .line 412
    move-result v7

    .line 413
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextDecorationStyle$ReactAndroid()Lcom/facebook/react/views/text/TextDecorationStyle;

    .line 414
    .line 415
    .line 416
    move-result-object v8

    .line 417
    invoke-direct {v5, v7, v8}, Lcom/facebook/react/views/text/internal/span/ReactUnderlineSpan;-><init>(ILcom/facebook/react/views/text/TextDecorationStyle;)V

    .line 418
    .line 419
    .line 420
    invoke-direct {v3, v10, v12, v5}, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;-><init>(IILjava/lang/Object;)V

    .line 421
    .line 422
    .line 423
    invoke-interface {v1, v3}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 424
    .line 425
    .line 426
    :cond_b
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->isLineThroughTextDecorationSet()Z

    .line 427
    .line 428
    .line 429
    move-result v3

    .line 430
    if-eqz v3, :cond_c

    .line 431
    .line 432
    new-instance v3, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;

    .line 433
    .line 434
    new-instance v5, Lcom/facebook/react/views/text/internal/span/ReactStrikethroughSpan;

    .line 435
    .line 436
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextDecorationColor$ReactAndroid()I

    .line 437
    .line 438
    .line 439
    move-result v7

    .line 440
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextDecorationStyle$ReactAndroid()Lcom/facebook/react/views/text/TextDecorationStyle;

    .line 441
    .line 442
    .line 443
    move-result-object v8

    .line 444
    invoke-direct {v5, v7, v8}, Lcom/facebook/react/views/text/internal/span/ReactStrikethroughSpan;-><init>(ILcom/facebook/react/views/text/TextDecorationStyle;)V

    .line 445
    .line 446
    .line 447
    invoke-direct {v3, v10, v12, v5}, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;-><init>(IILjava/lang/Object;)V

    .line 448
    .line 449
    .line 450
    invoke-interface {v1, v3}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 451
    .line 452
    .line 453
    :cond_c
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextShadowOffsetDx()F

    .line 454
    .line 455
    .line 456
    move-result v3

    .line 457
    const/4 v5, 0x0

    .line 458
    cmpg-float v3, v3, v5

    .line 459
    .line 460
    if-nez v3, :cond_d

    .line 461
    .line 462
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextShadowOffsetDy()F

    .line 463
    .line 464
    .line 465
    move-result v3

    .line 466
    cmpg-float v3, v3, v5

    .line 467
    .line 468
    if-nez v3, :cond_d

    .line 469
    .line 470
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextShadowRadius()F

    .line 471
    .line 472
    .line 473
    move-result v3

    .line 474
    cmpg-float v3, v3, v5

    .line 475
    .line 476
    if-eqz v3, :cond_e

    .line 477
    .line 478
    :cond_d
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextShadowColor()I

    .line 479
    .line 480
    .line 481
    move-result v3

    .line 482
    invoke-static {v3}, Landroid/graphics/Color;->alpha(I)I

    .line 483
    .line 484
    .line 485
    move-result v3

    .line 486
    if-eqz v3, :cond_e

    .line 487
    .line 488
    new-instance v3, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;

    .line 489
    .line 490
    new-instance v5, Lcom/facebook/react/views/text/internal/span/ShadowStyleSpan;

    .line 491
    .line 492
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextShadowOffsetDx()F

    .line 493
    .line 494
    .line 495
    move-result v7

    .line 496
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextShadowOffsetDy()F

    .line 497
    .line 498
    .line 499
    move-result v8

    .line 500
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextShadowRadius()F

    .line 501
    .line 502
    .line 503
    move-result v9

    .line 504
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextShadowColor()I

    .line 505
    .line 506
    .line 507
    move-result v14

    .line 508
    invoke-direct {v5, v7, v8, v9, v14}, Lcom/facebook/react/views/text/internal/span/ShadowStyleSpan;-><init>(FFFI)V

    .line 509
    .line 510
    .line 511
    invoke-direct {v3, v10, v12, v5}, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;-><init>(IILjava/lang/Object;)V

    .line 512
    .line 513
    .line 514
    invoke-interface {v1, v3}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 515
    .line 516
    .line 517
    :cond_e
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getLineHeight()F

    .line 518
    .line 519
    .line 520
    move-result v3

    .line 521
    invoke-static {v3}, Ljava/lang/Float;->isNaN(F)Z

    .line 522
    .line 523
    .line 524
    move-result v3

    .line 525
    if-nez v3, :cond_f

    .line 526
    .line 527
    new-instance v3, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;

    .line 528
    .line 529
    new-instance v5, Lcom/facebook/react/views/text/internal/span/CustomLineHeightSpan;

    .line 530
    .line 531
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getLineHeight()F

    .line 532
    .line 533
    .line 534
    move-result v7

    .line 535
    invoke-direct {v5, v7}, Lcom/facebook/react/views/text/internal/span/CustomLineHeightSpan;-><init>(F)V

    .line 536
    .line 537
    .line 538
    invoke-direct {v3, v10, v12, v5}, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;-><init>(IILjava/lang/Object;)V

    .line 539
    .line 540
    .line 541
    invoke-interface {v1, v3}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 542
    .line 543
    .line 544
    :cond_f
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->enablePreparedTextLayout()Z

    .line 545
    .line 546
    .line 547
    move-result v3

    .line 548
    if-eqz v3, :cond_10

    .line 549
    .line 550
    new-instance v3, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;

    .line 551
    .line 552
    new-instance v5, Lcom/facebook/react/views/text/internal/span/ReactFragmentIndexSpan;

    .line 553
    .line 554
    invoke-direct {v5, v6}, Lcom/facebook/react/views/text/internal/span/ReactFragmentIndexSpan;-><init>(I)V

    .line 555
    .line 556
    .line 557
    invoke-direct {v3, v10, v12, v5}, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;-><init>(IILjava/lang/Object;)V

    .line 558
    .line 559
    .line 560
    invoke-interface {v1, v3}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 561
    .line 562
    .line 563
    if-eqz p6, :cond_11

    .line 564
    .line 565
    aput v15, p6, v6

    .line 566
    .line 567
    goto :goto_5

    .line 568
    :cond_10
    new-instance v3, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;

    .line 569
    .line 570
    new-instance v5, Lcom/facebook/react/views/text/internal/span/ReactTagSpan;

    .line 571
    .line 572
    invoke-direct {v5, v15}, Lcom/facebook/react/views/text/internal/span/ReactTagSpan;-><init>(I)V

    .line 573
    .line 574
    .line 575
    invoke-direct {v3, v10, v12, v5}, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;-><init>(IILjava/lang/Object;)V

    .line 576
    .line 577
    .line 578
    invoke-interface {v1, v3}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 579
    .line 580
    .line 581
    :cond_11
    :goto_5
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextEffects$ReactAndroid()Ljava/util/List;

    .line 582
    .line 583
    .line 584
    move-result-object v3

    .line 585
    invoke-static {v3, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 586
    .line 587
    .line 588
    move-result v5

    .line 589
    if-nez v5, :cond_14

    .line 590
    .line 591
    invoke-interface {v4}, Ljava/util/Collection;->isEmpty()Z

    .line 592
    .line 593
    .line 594
    move-result v5

    .line 595
    if-nez v5, :cond_13

    .line 596
    .line 597
    if-eqz v2, :cond_13

    .line 598
    .line 599
    invoke-interface {v4}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 600
    .line 601
    .line 602
    move-result-object v4

    .line 603
    :cond_12
    :goto_6
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 604
    .line 605
    .line 606
    move-result v5

    .line 607
    if-eqz v5, :cond_13

    .line 608
    .line 609
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 610
    .line 611
    .line 612
    move-result-object v5

    .line 613
    check-cast v5, Lcom/facebook/react/views/text/TextAttributeProps$TextEffectEntry;

    .line 614
    .line 615
    invoke-virtual {v5}, Lcom/facebook/react/views/text/TextAttributeProps$TextEffectEntry;->getProps()Ljava/lang/String;

    .line 616
    .line 617
    .line 618
    move-result-object v7

    .line 619
    invoke-direct {v0, v7}, Lcom/facebook/react/views/text/TextLayoutManager;->jsonStringToReadableMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 620
    .line 621
    .line 622
    move-result-object v7

    .line 623
    invoke-virtual {v5}, Lcom/facebook/react/views/text/TextAttributeProps$TextEffectEntry;->getName()Ljava/lang/String;

    .line 624
    .line 625
    .line 626
    move-result-object v5

    .line 627
    invoke-virtual {v2, v5, v7}, Lcom/facebook/react/views/text/TextEffectRegistry;->createSpan$ReactAndroid(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)Lcom/facebook/react/views/text/internal/span/TextEffectSpan;

    .line 628
    .line 629
    .line 630
    move-result-object v5

    .line 631
    if-eqz v5, :cond_12

    .line 632
    .line 633
    new-instance v7, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;

    .line 634
    .line 635
    move/from16 v8, v17

    .line 636
    .line 637
    invoke-direct {v7, v8, v10, v5}, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;-><init>(IILjava/lang/Object;)V

    .line 638
    .line 639
    .line 640
    invoke-interface {v1, v7}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 641
    .line 642
    .line 643
    goto :goto_6

    .line 644
    :cond_13
    move-object v4, v3

    .line 645
    move v7, v10

    .line 646
    goto :goto_7

    .line 647
    :cond_14
    move/from16 v8, v17

    .line 648
    .line 649
    move v7, v8

    .line 650
    :goto_7
    add-int/lit8 v6, v6, 0x1

    .line 651
    .line 652
    move/from16 v3, v16

    .line 653
    .line 654
    const/4 v5, 0x0

    .line 655
    goto/16 :goto_0

    .line 656
    .line 657
    :cond_15
    move-object/from16 v13, p4

    .line 658
    .line 659
    move v8, v7

    .line 660
    invoke-interface {v4}, Ljava/util/Collection;->isEmpty()Z

    .line 661
    .line 662
    .line 663
    move-result v3

    .line 664
    if-nez v3, :cond_17

    .line 665
    .line 666
    if-eqz v2, :cond_17

    .line 667
    .line 668
    invoke-interface {v4}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 669
    .line 670
    .line 671
    move-result-object v3

    .line 672
    :cond_16
    :goto_8
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 673
    .line 674
    .line 675
    move-result v4

    .line 676
    if-eqz v4, :cond_17

    .line 677
    .line 678
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 679
    .line 680
    .line 681
    move-result-object v4

    .line 682
    check-cast v4, Lcom/facebook/react/views/text/TextAttributeProps$TextEffectEntry;

    .line 683
    .line 684
    invoke-virtual {v4}, Lcom/facebook/react/views/text/TextAttributeProps$TextEffectEntry;->getProps()Ljava/lang/String;

    .line 685
    .line 686
    .line 687
    move-result-object v5

    .line 688
    invoke-direct {v0, v5}, Lcom/facebook/react/views/text/TextLayoutManager;->jsonStringToReadableMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 689
    .line 690
    .line 691
    move-result-object v5

    .line 692
    invoke-virtual {v4}, Lcom/facebook/react/views/text/TextAttributeProps$TextEffectEntry;->getName()Ljava/lang/String;

    .line 693
    .line 694
    .line 695
    move-result-object v4

    .line 696
    invoke-virtual {v2, v4, v5}, Lcom/facebook/react/views/text/TextEffectRegistry;->createSpan$ReactAndroid(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)Lcom/facebook/react/views/text/internal/span/TextEffectSpan;

    .line 697
    .line 698
    .line 699
    move-result-object v4

    .line 700
    if-eqz v4, :cond_16

    .line 701
    .line 702
    new-instance v5, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;

    .line 703
    .line 704
    invoke-virtual {v13}, Landroid/text/SpannableStringBuilder;->length()I

    .line 705
    .line 706
    .line 707
    move-result v6

    .line 708
    invoke-direct {v5, v8, v6, v4}, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;-><init>(IILjava/lang/Object;)V

    .line 709
    .line 710
    .line 711
    invoke-interface {v1, v5}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 712
    .line 713
    .line 714
    goto :goto_8

    .line 715
    :cond_17
    return-void
.end method

.method private final buildSpannableFromFragmentsOptimized(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;[ILcom/facebook/react/views/text/TextEffectRegistry;)Landroid/text/Spannable;
    .locals 25

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p5

    .line 4
    .line 5
    new-instance v2, Ljava/lang/StringBuilder;

    .line 6
    .line 7
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 8
    .line 9
    .line 10
    new-instance v3, Ljava/util/ArrayList;

    .line 11
    .line 12
    invoke-interface/range {p3 .. p3}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getCount()I

    .line 13
    .line 14
    .line 15
    move-result v4

    .line 16
    invoke-direct {v3, v4}, Ljava/util/ArrayList;-><init>(I)V

    .line 17
    .line 18
    .line 19
    invoke-interface/range {p3 .. p3}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getCount()I

    .line 20
    .line 21
    .line 22
    move-result v4

    .line 23
    const/4 v5, 0x0

    .line 24
    move v6, v5

    .line 25
    :goto_0
    if-ge v6, v4, :cond_4

    .line 26
    .line 27
    move-object/from16 v8, p3

    .line 28
    .line 29
    invoke-interface {v8, v6}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getMapBuffer(I)Lcom/facebook/react/common/mapbuffer/MapBuffer;

    .line 30
    .line 31
    .line 32
    move-result-object v9

    .line 33
    sget-object v10, Lcom/facebook/react/views/text/TextAttributeProps;->Companion:Lcom/facebook/react/views/text/TextAttributeProps$Companion;

    .line 34
    .line 35
    const/4 v11, 0x5

    .line 36
    invoke-interface {v9, v11}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getMapBuffer(I)Lcom/facebook/react/common/mapbuffer/MapBuffer;

    .line 37
    .line 38
    .line 39
    move-result-object v11

    .line 40
    invoke-virtual {v10, v11}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->fromMapBuffer(Lcom/facebook/react/common/mapbuffer/MapBuffer;)Lcom/facebook/react/views/text/TextAttributeProps;

    .line 41
    .line 42
    .line 43
    move-result-object v13

    .line 44
    sget-object v10, Lcom/facebook/react/views/text/TextTransform;->Companion:Lcom/facebook/react/views/text/TextTransform$Companion;

    .line 45
    .line 46
    invoke-interface {v9, v5}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getString(I)Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v11

    .line 50
    invoke-virtual {v13}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextTransform$ReactAndroid()Lcom/facebook/react/views/text/TextTransform;

    .line 51
    .line 52
    .line 53
    move-result-object v12

    .line 54
    invoke-virtual {v10, v11, v12}, Lcom/facebook/react/views/text/TextTransform$Companion;->apply(Ljava/lang/String;Lcom/facebook/react/views/text/TextTransform;)Ljava/lang/String;

    .line 55
    .line 56
    .line 57
    move-result-object v10

    .line 58
    invoke-virtual {v2, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 59
    .line 60
    .line 61
    new-instance v12, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;

    .line 62
    .line 63
    invoke-virtual {v10}, Ljava/lang/String;->length()I

    .line 64
    .line 65
    .line 66
    move-result v14

    .line 67
    const/4 v10, 0x1

    .line 68
    invoke-interface {v9, v10}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->contains(I)Z

    .line 69
    .line 70
    .line 71
    move-result v11

    .line 72
    if-eqz v11, :cond_0

    .line 73
    .line 74
    invoke-interface {v9, v10}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getInt(I)I

    .line 75
    .line 76
    .line 77
    move-result v7

    .line 78
    move v15, v7

    .line 79
    goto :goto_1

    .line 80
    :cond_0
    const/4 v15, -0x1

    .line 81
    :goto_1
    const/4 v7, 0x2

    .line 82
    invoke-interface {v9, v7}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->contains(I)Z

    .line 83
    .line 84
    .line 85
    move-result v11

    .line 86
    if-eqz v11, :cond_1

    .line 87
    .line 88
    invoke-interface {v9, v7}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getBoolean(I)Z

    .line 89
    .line 90
    .line 91
    move-result v7

    .line 92
    if-eqz v7, :cond_1

    .line 93
    .line 94
    move/from16 v16, v10

    .line 95
    .line 96
    goto :goto_2

    .line 97
    :cond_1
    move/from16 v16, v5

    .line 98
    .line 99
    :goto_2
    const/4 v7, 0x3

    .line 100
    invoke-interface {v9, v7}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->contains(I)Z

    .line 101
    .line 102
    .line 103
    move-result v10

    .line 104
    const-wide/high16 v17, 0x7ff8000000000000L    # Double.NaN

    .line 105
    .line 106
    if-eqz v10, :cond_2

    .line 107
    .line 108
    invoke-interface {v9, v7}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getDouble(I)D

    .line 109
    .line 110
    .line 111
    move-result-wide v10

    .line 112
    goto :goto_3

    .line 113
    :cond_2
    move-wide/from16 v10, v17

    .line 114
    .line 115
    :goto_3
    const/4 v7, 0x4

    .line 116
    invoke-interface {v9, v7}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->contains(I)Z

    .line 117
    .line 118
    .line 119
    move-result v19

    .line 120
    if-eqz v19, :cond_3

    .line 121
    .line 122
    invoke-interface {v9, v7}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getDouble(I)D

    .line 123
    .line 124
    .line 125
    move-result-wide v17

    .line 126
    :cond_3
    move-wide/from16 v19, v17

    .line 127
    .line 128
    move-wide/from16 v17, v10

    .line 129
    .line 130
    invoke-direct/range {v12 .. v20}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;-><init>(Lcom/facebook/react/views/text/TextAttributeProps;IIZDD)V

    .line 131
    .line 132
    .line 133
    invoke-virtual {v3, v12}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 134
    .line 135
    .line 136
    add-int/lit8 v6, v6, 0x1

    .line 137
    .line 138
    goto :goto_0

    .line 139
    :cond_4
    new-instance v4, Landroid/text/SpannableString;

    .line 140
    .line 141
    invoke-direct {v4, v2}, Landroid/text/SpannableString;-><init>(Ljava/lang/CharSequence;)V

    .line 142
    .line 143
    .line 144
    invoke-interface {v3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 145
    .line 146
    .line 147
    move-result-object v2

    .line 148
    sget-object v3, Lvk0;->W:Lvk0;

    .line 149
    .line 150
    move v6, v5

    .line 151
    move v8, v6

    .line 152
    :goto_4
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 153
    .line 154
    .line 155
    move-result v9

    .line 156
    if-eqz v9, :cond_1c

    .line 157
    .line 158
    add-int/lit8 v9, v5, 0x1

    .line 159
    .line 160
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 161
    .line 162
    .line 163
    move-result-object v11

    .line 164
    check-cast v11, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;

    .line 165
    .line 166
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getLength()I

    .line 167
    .line 168
    .line 169
    move-result v12

    .line 170
    add-int/2addr v12, v6

    .line 171
    if-nez v6, :cond_5

    .line 172
    .line 173
    const/16 v13, 0x12

    .line 174
    .line 175
    goto :goto_5

    .line 176
    :cond_5
    const/16 v13, 0x22

    .line 177
    .line 178
    :goto_5
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->isAttachment()Z

    .line 179
    .line 180
    .line 181
    move-result v14

    .line 182
    if-eqz v14, :cond_6

    .line 183
    .line 184
    new-instance v5, Lcom/facebook/react/views/text/internal/span/TextInlineViewPlaceholderSpan;

    .line 185
    .line 186
    invoke-virtual {v11}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getReactTag()I

    .line 187
    .line 188
    .line 189
    move-result v14

    .line 190
    move-object v15, v11

    .line 191
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getWidth()D

    .line 192
    .line 193
    .line 194
    move-result-wide v10

    .line 195
    invoke-virtual {v0, v10, v11}, Lcom/facebook/react/views/text/TextLayoutManager;->inlineViewSizeToPixels$ReactAndroid(D)I

    .line 196
    .line 197
    .line 198
    move-result v10

    .line 199
    move/from16 v16, v8

    .line 200
    .line 201
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getHeight()D

    .line 202
    .line 203
    .line 204
    move-result-wide v7

    .line 205
    invoke-virtual {v0, v7, v8}, Lcom/facebook/react/views/text/TextLayoutManager;->inlineViewSizeToPixels$ReactAndroid(D)I

    .line 206
    .line 207
    .line 208
    move-result v7

    .line 209
    invoke-direct {v5, v14, v10, v7}, Lcom/facebook/react/views/text/internal/span/TextInlineViewPlaceholderSpan;-><init>(III)V

    .line 210
    .line 211
    .line 212
    invoke-virtual {v4, v5, v6, v12, v13}, Landroid/text/SpannableString;->setSpan(Ljava/lang/Object;III)V

    .line 213
    .line 214
    .line 215
    goto/16 :goto_9

    .line 216
    .line 217
    :cond_6
    move/from16 v16, v8

    .line 218
    .line 219
    move-object v15, v11

    .line 220
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 221
    .line 222
    .line 223
    move-result-object v7

    .line 224
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->getRole()Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$Role;

    .line 225
    .line 226
    .line 227
    move-result-object v7

    .line 228
    if-eqz v7, :cond_7

    .line 229
    .line 230
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 231
    .line 232
    .line 233
    move-result-object v7

    .line 234
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->getRole()Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$Role;

    .line 235
    .line 236
    .line 237
    move-result-object v7

    .line 238
    sget-object v8, Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$Role;->LINK:Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$Role;

    .line 239
    .line 240
    if-ne v7, v8, :cond_9

    .line 241
    .line 242
    goto :goto_6

    .line 243
    :cond_7
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 244
    .line 245
    .line 246
    move-result-object v7

    .line 247
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->getAccessibilityRole()Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$AccessibilityRole;

    .line 248
    .line 249
    .line 250
    move-result-object v7

    .line 251
    sget-object v8, Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$AccessibilityRole;->LINK:Lcom/facebook/react/uimanager/ReactAccessibilityDelegate$AccessibilityRole;

    .line 252
    .line 253
    if-ne v7, v8, :cond_9

    .line 254
    .line 255
    :goto_6
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->enablePreparedTextLayout()Z

    .line 256
    .line 257
    .line 258
    move-result v7

    .line 259
    if-eqz v7, :cond_8

    .line 260
    .line 261
    new-instance v7, Lcom/facebook/react/views/text/internal/span/ReactLinkSpan;

    .line 262
    .line 263
    invoke-direct {v7, v5}, Lcom/facebook/react/views/text/internal/span/ReactLinkSpan;-><init>(I)V

    .line 264
    .line 265
    .line 266
    invoke-virtual {v4, v7, v6, v12, v13}, Landroid/text/SpannableString;->setSpan(Ljava/lang/Object;III)V

    .line 267
    .line 268
    .line 269
    goto :goto_7

    .line 270
    :cond_8
    new-instance v7, Lcom/facebook/react/views/text/internal/span/ReactClickableSpan;

    .line 271
    .line 272
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getReactTag()I

    .line 273
    .line 274
    .line 275
    move-result v8

    .line 276
    invoke-direct {v7, v8}, Lcom/facebook/react/views/text/internal/span/ReactClickableSpan;-><init>(I)V

    .line 277
    .line 278
    .line 279
    invoke-virtual {v4, v7, v6, v12, v13}, Landroid/text/SpannableString;->setSpan(Ljava/lang/Object;III)V

    .line 280
    .line 281
    .line 282
    :cond_9
    :goto_7
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 283
    .line 284
    .line 285
    move-result-object v7

    .line 286
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->isColorSet()Z

    .line 287
    .line 288
    .line 289
    move-result v7

    .line 290
    const/4 v8, 0x0

    .line 291
    if-eqz v7, :cond_b

    .line 292
    .line 293
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 294
    .line 295
    .line 296
    move-result-object v7

    .line 297
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->getColor()Ljava/lang/Integer;

    .line 298
    .line 299
    .line 300
    move-result-object v7

    .line 301
    if-eqz v7, :cond_a

    .line 302
    .line 303
    invoke-virtual {v7}, Ljava/lang/Number;->intValue()I

    .line 304
    .line 305
    .line 306
    move-result v7

    .line 307
    new-instance v10, Lcom/facebook/react/views/text/internal/span/ReactForegroundColorSpan;

    .line 308
    .line 309
    invoke-direct {v10, v7}, Lcom/facebook/react/views/text/internal/span/ReactForegroundColorSpan;-><init>(I)V

    .line 310
    .line 311
    .line 312
    goto :goto_8

    .line 313
    :cond_a
    move-object v10, v8

    .line 314
    :goto_8
    invoke-virtual {v4, v10, v6, v12, v13}, Landroid/text/SpannableString;->setSpan(Ljava/lang/Object;III)V

    .line 315
    .line 316
    .line 317
    :cond_b
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 318
    .line 319
    .line 320
    move-result-object v7

    .line 321
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->isBackgroundColorSet()Z

    .line 322
    .line 323
    .line 324
    move-result v7

    .line 325
    if-eqz v7, :cond_d

    .line 326
    .line 327
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 328
    .line 329
    .line 330
    move-result-object v7

    .line 331
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->getBackgroundColor()Ljava/lang/Integer;

    .line 332
    .line 333
    .line 334
    move-result-object v7

    .line 335
    if-eqz v7, :cond_c

    .line 336
    .line 337
    invoke-virtual {v7}, Ljava/lang/Number;->intValue()I

    .line 338
    .line 339
    .line 340
    move-result v7

    .line 341
    new-instance v8, Lcom/facebook/react/views/text/internal/span/ReactBackgroundColorSpan;

    .line 342
    .line 343
    invoke-direct {v8, v7}, Lcom/facebook/react/views/text/internal/span/ReactBackgroundColorSpan;-><init>(I)V

    .line 344
    .line 345
    .line 346
    :cond_c
    invoke-virtual {v4, v8, v6, v12, v13}, Landroid/text/SpannableString;->setSpan(Ljava/lang/Object;III)V

    .line 347
    .line 348
    .line 349
    :cond_d
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 350
    .line 351
    .line 352
    move-result-object v7

    .line 353
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->getOpacity()F

    .line 354
    .line 355
    .line 356
    move-result v7

    .line 357
    invoke-static {v7}, Ljava/lang/Float;->isNaN(F)Z

    .line 358
    .line 359
    .line 360
    move-result v7

    .line 361
    if-nez v7, :cond_e

    .line 362
    .line 363
    new-instance v7, Lcom/facebook/react/views/text/internal/span/ReactOpacitySpan;

    .line 364
    .line 365
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 366
    .line 367
    .line 368
    move-result-object v8

    .line 369
    invoke-virtual {v8}, Lcom/facebook/react/views/text/TextAttributeProps;->getOpacity()F

    .line 370
    .line 371
    .line 372
    move-result v8

    .line 373
    invoke-direct {v7, v8}, Lcom/facebook/react/views/text/internal/span/ReactOpacitySpan;-><init>(F)V

    .line 374
    .line 375
    .line 376
    invoke-virtual {v4, v7, v6, v12, v13}, Landroid/text/SpannableString;->setSpan(Ljava/lang/Object;III)V

    .line 377
    .line 378
    .line 379
    :cond_e
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 380
    .line 381
    .line 382
    move-result-object v7

    .line 383
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->getLetterSpacing()F

    .line 384
    .line 385
    .line 386
    move-result v7

    .line 387
    invoke-static {v7}, Ljava/lang/Float;->isNaN(F)Z

    .line 388
    .line 389
    .line 390
    move-result v7

    .line 391
    if-nez v7, :cond_f

    .line 392
    .line 393
    new-instance v7, Lcom/facebook/react/views/text/internal/span/CustomLetterSpacingSpan;

    .line 394
    .line 395
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 396
    .line 397
    .line 398
    move-result-object v8

    .line 399
    invoke-virtual {v8}, Lcom/facebook/react/views/text/TextAttributeProps;->getLetterSpacing()F

    .line 400
    .line 401
    .line 402
    move-result v8

    .line 403
    invoke-direct {v7, v8}, Lcom/facebook/react/views/text/internal/span/CustomLetterSpacingSpan;-><init>(F)V

    .line 404
    .line 405
    .line 406
    invoke-virtual {v4, v7, v6, v12, v13}, Landroid/text/SpannableString;->setSpan(Ljava/lang/Object;III)V

    .line 407
    .line 408
    .line 409
    :cond_f
    new-instance v7, Lcom/facebook/react/views/text/internal/span/ReactAbsoluteSizeSpan;

    .line 410
    .line 411
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 412
    .line 413
    .line 414
    move-result-object v8

    .line 415
    invoke-virtual {v8}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontSize()I

    .line 416
    .line 417
    .line 418
    move-result v8

    .line 419
    invoke-direct {v7, v8}, Lcom/facebook/react/views/text/internal/span/ReactAbsoluteSizeSpan;-><init>(I)V

    .line 420
    .line 421
    .line 422
    invoke-virtual {v4, v7, v6, v12, v13}, Landroid/text/SpannableString;->setSpan(Ljava/lang/Object;III)V

    .line 423
    .line 424
    .line 425
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 426
    .line 427
    .line 428
    move-result-object v7

    .line 429
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontStyle()I

    .line 430
    .line 431
    .line 432
    move-result v7

    .line 433
    const/4 v11, -0x1

    .line 434
    if-ne v7, v11, :cond_10

    .line 435
    .line 436
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 437
    .line 438
    .line 439
    move-result-object v7

    .line 440
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontWeight()I

    .line 441
    .line 442
    .line 443
    move-result v7

    .line 444
    if-ne v7, v11, :cond_10

    .line 445
    .line 446
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 447
    .line 448
    .line 449
    move-result-object v7

    .line 450
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontFeatureSettings()Ljava/lang/String;

    .line 451
    .line 452
    .line 453
    move-result-object v7

    .line 454
    if-nez v7, :cond_10

    .line 455
    .line 456
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 457
    .line 458
    .line 459
    move-result-object v7

    .line 460
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontVariationSettings()Ljava/lang/String;

    .line 461
    .line 462
    .line 463
    move-result-object v7

    .line 464
    if-nez v7, :cond_10

    .line 465
    .line 466
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 467
    .line 468
    .line 469
    move-result-object v7

    .line 470
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontFamily()Ljava/lang/String;

    .line 471
    .line 472
    .line 473
    move-result-object v7

    .line 474
    if-eqz v7, :cond_11

    .line 475
    .line 476
    :cond_10
    new-instance v17, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;

    .line 477
    .line 478
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 479
    .line 480
    .line 481
    move-result-object v7

    .line 482
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontStyle()I

    .line 483
    .line 484
    .line 485
    move-result v18

    .line 486
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 487
    .line 488
    .line 489
    move-result-object v7

    .line 490
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontWeight()I

    .line 491
    .line 492
    .line 493
    move-result v19

    .line 494
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 495
    .line 496
    .line 497
    move-result-object v7

    .line 498
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontFeatureSettings()Ljava/lang/String;

    .line 499
    .line 500
    .line 501
    move-result-object v20

    .line 502
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 503
    .line 504
    .line 505
    move-result-object v7

    .line 506
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontVariationSettings()Ljava/lang/String;

    .line 507
    .line 508
    .line 509
    move-result-object v21

    .line 510
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 511
    .line 512
    .line 513
    move-result-object v7

    .line 514
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontFamily()Ljava/lang/String;

    .line 515
    .line 516
    .line 517
    move-result-object v22

    .line 518
    move-object/from16 v23, p1

    .line 519
    .line 520
    move/from16 v24, p2

    .line 521
    .line 522
    invoke-direct/range {v17 .. v24}, Lcom/facebook/react/views/text/internal/span/CustomStyleSpan;-><init>(IILjava/lang/String;Ljava/lang/String;Ljava/lang/String;Landroid/content/res/AssetManager;I)V

    .line 523
    .line 524
    .line 525
    move-object/from16 v7, v17

    .line 526
    .line 527
    invoke-virtual {v4, v7, v6, v12, v13}, Landroid/text/SpannableString;->setSpan(Ljava/lang/Object;III)V

    .line 528
    .line 529
    .line 530
    :cond_11
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 531
    .line 532
    .line 533
    move-result-object v7

    .line 534
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->isUnderlineTextDecorationSet()Z

    .line 535
    .line 536
    .line 537
    move-result v7

    .line 538
    if-eqz v7, :cond_12

    .line 539
    .line 540
    new-instance v7, Lcom/facebook/react/views/text/internal/span/ReactUnderlineSpan;

    .line 541
    .line 542
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 543
    .line 544
    .line 545
    move-result-object v8

    .line 546
    invoke-virtual {v8}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextDecorationColor$ReactAndroid()I

    .line 547
    .line 548
    .line 549
    move-result v8

    .line 550
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 551
    .line 552
    .line 553
    move-result-object v10

    .line 554
    invoke-virtual {v10}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextDecorationStyle$ReactAndroid()Lcom/facebook/react/views/text/TextDecorationStyle;

    .line 555
    .line 556
    .line 557
    move-result-object v10

    .line 558
    invoke-direct {v7, v8, v10}, Lcom/facebook/react/views/text/internal/span/ReactUnderlineSpan;-><init>(ILcom/facebook/react/views/text/TextDecorationStyle;)V

    .line 559
    .line 560
    .line 561
    invoke-virtual {v4, v7, v6, v12, v13}, Landroid/text/SpannableString;->setSpan(Ljava/lang/Object;III)V

    .line 562
    .line 563
    .line 564
    :cond_12
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 565
    .line 566
    .line 567
    move-result-object v7

    .line 568
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->isLineThroughTextDecorationSet()Z

    .line 569
    .line 570
    .line 571
    move-result v7

    .line 572
    if-eqz v7, :cond_13

    .line 573
    .line 574
    new-instance v7, Lcom/facebook/react/views/text/internal/span/ReactStrikethroughSpan;

    .line 575
    .line 576
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 577
    .line 578
    .line 579
    move-result-object v8

    .line 580
    invoke-virtual {v8}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextDecorationColor$ReactAndroid()I

    .line 581
    .line 582
    .line 583
    move-result v8

    .line 584
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 585
    .line 586
    .line 587
    move-result-object v10

    .line 588
    invoke-virtual {v10}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextDecorationStyle$ReactAndroid()Lcom/facebook/react/views/text/TextDecorationStyle;

    .line 589
    .line 590
    .line 591
    move-result-object v10

    .line 592
    invoke-direct {v7, v8, v10}, Lcom/facebook/react/views/text/internal/span/ReactStrikethroughSpan;-><init>(ILcom/facebook/react/views/text/TextDecorationStyle;)V

    .line 593
    .line 594
    .line 595
    invoke-virtual {v4, v7, v6, v12, v13}, Landroid/text/SpannableString;->setSpan(Ljava/lang/Object;III)V

    .line 596
    .line 597
    .line 598
    :cond_13
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 599
    .line 600
    .line 601
    move-result-object v7

    .line 602
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextShadowOffsetDx()F

    .line 603
    .line 604
    .line 605
    move-result v7

    .line 606
    const/4 v8, 0x0

    .line 607
    cmpg-float v7, v7, v8

    .line 608
    .line 609
    if-nez v7, :cond_14

    .line 610
    .line 611
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 612
    .line 613
    .line 614
    move-result-object v7

    .line 615
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextShadowOffsetDy()F

    .line 616
    .line 617
    .line 618
    move-result v7

    .line 619
    cmpg-float v7, v7, v8

    .line 620
    .line 621
    if-nez v7, :cond_14

    .line 622
    .line 623
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 624
    .line 625
    .line 626
    move-result-object v7

    .line 627
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextShadowRadius()F

    .line 628
    .line 629
    .line 630
    move-result v7

    .line 631
    cmpg-float v7, v7, v8

    .line 632
    .line 633
    if-eqz v7, :cond_15

    .line 634
    .line 635
    :cond_14
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 636
    .line 637
    .line 638
    move-result-object v7

    .line 639
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextShadowColor()I

    .line 640
    .line 641
    .line 642
    move-result v7

    .line 643
    invoke-static {v7}, Landroid/graphics/Color;->alpha(I)I

    .line 644
    .line 645
    .line 646
    move-result v7

    .line 647
    if-eqz v7, :cond_15

    .line 648
    .line 649
    new-instance v7, Lcom/facebook/react/views/text/internal/span/ShadowStyleSpan;

    .line 650
    .line 651
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 652
    .line 653
    .line 654
    move-result-object v8

    .line 655
    invoke-virtual {v8}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextShadowOffsetDx()F

    .line 656
    .line 657
    .line 658
    move-result v8

    .line 659
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 660
    .line 661
    .line 662
    move-result-object v10

    .line 663
    invoke-virtual {v10}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextShadowOffsetDy()F

    .line 664
    .line 665
    .line 666
    move-result v10

    .line 667
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 668
    .line 669
    .line 670
    move-result-object v14

    .line 671
    invoke-virtual {v14}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextShadowRadius()F

    .line 672
    .line 673
    .line 674
    move-result v14

    .line 675
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 676
    .line 677
    .line 678
    move-result-object v17

    .line 679
    invoke-virtual/range {v17 .. v17}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextShadowColor()I

    .line 680
    .line 681
    .line 682
    move-result v11

    .line 683
    invoke-direct {v7, v8, v10, v14, v11}, Lcom/facebook/react/views/text/internal/span/ShadowStyleSpan;-><init>(FFFI)V

    .line 684
    .line 685
    .line 686
    invoke-virtual {v4, v7, v6, v12, v13}, Landroid/text/SpannableString;->setSpan(Ljava/lang/Object;III)V

    .line 687
    .line 688
    .line 689
    :cond_15
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 690
    .line 691
    .line 692
    move-result-object v7

    .line 693
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps;->getLineHeight()F

    .line 694
    .line 695
    .line 696
    move-result v7

    .line 697
    invoke-static {v7}, Ljava/lang/Float;->isNaN(F)Z

    .line 698
    .line 699
    .line 700
    move-result v7

    .line 701
    if-nez v7, :cond_16

    .line 702
    .line 703
    new-instance v7, Lcom/facebook/react/views/text/internal/span/CustomLineHeightSpan;

    .line 704
    .line 705
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 706
    .line 707
    .line 708
    move-result-object v8

    .line 709
    invoke-virtual {v8}, Lcom/facebook/react/views/text/TextAttributeProps;->getLineHeight()F

    .line 710
    .line 711
    .line 712
    move-result v8

    .line 713
    invoke-direct {v7, v8}, Lcom/facebook/react/views/text/internal/span/CustomLineHeightSpan;-><init>(F)V

    .line 714
    .line 715
    .line 716
    invoke-virtual {v4, v7, v6, v12, v13}, Landroid/text/SpannableString;->setSpan(Ljava/lang/Object;III)V

    .line 717
    .line 718
    .line 719
    :cond_16
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->enablePreparedTextLayout()Z

    .line 720
    .line 721
    .line 722
    move-result v7

    .line 723
    if-eqz v7, :cond_17

    .line 724
    .line 725
    new-instance v7, Lcom/facebook/react/views/text/internal/span/ReactFragmentIndexSpan;

    .line 726
    .line 727
    invoke-direct {v7, v5}, Lcom/facebook/react/views/text/internal/span/ReactFragmentIndexSpan;-><init>(I)V

    .line 728
    .line 729
    .line 730
    invoke-virtual {v4, v7, v6, v12, v13}, Landroid/text/SpannableString;->setSpan(Ljava/lang/Object;III)V

    .line 731
    .line 732
    .line 733
    if-eqz p4, :cond_18

    .line 734
    .line 735
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getReactTag()I

    .line 736
    .line 737
    .line 738
    move-result v7

    .line 739
    aput v7, p4, v5

    .line 740
    .line 741
    goto :goto_9

    .line 742
    :cond_17
    new-instance v5, Lcom/facebook/react/views/text/internal/span/ReactTagSpan;

    .line 743
    .line 744
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getReactTag()I

    .line 745
    .line 746
    .line 747
    move-result v7

    .line 748
    invoke-direct {v5, v7}, Lcom/facebook/react/views/text/internal/span/ReactTagSpan;-><init>(I)V

    .line 749
    .line 750
    .line 751
    invoke-virtual {v4, v5, v6, v12, v13}, Landroid/text/SpannableString;->setSpan(Ljava/lang/Object;III)V

    .line 752
    .line 753
    .line 754
    :cond_18
    :goto_9
    invoke-virtual {v15}, Lcom/facebook/react/views/text/TextLayoutManager$FragmentAttributes;->getProps()Lcom/facebook/react/views/text/TextAttributeProps;

    .line 755
    .line 756
    .line 757
    move-result-object v5

    .line 758
    invoke-virtual {v5}, Lcom/facebook/react/views/text/TextAttributeProps;->getTextEffects$ReactAndroid()Ljava/util/List;

    .line 759
    .line 760
    .line 761
    move-result-object v5

    .line 762
    invoke-static {v5, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 763
    .line 764
    .line 765
    move-result v7

    .line 766
    if-nez v7, :cond_1b

    .line 767
    .line 768
    invoke-interface {v3}, Ljava/util/Collection;->isEmpty()Z

    .line 769
    .line 770
    .line 771
    move-result v7

    .line 772
    if-nez v7, :cond_1a

    .line 773
    .line 774
    if-eqz v1, :cond_1a

    .line 775
    .line 776
    invoke-interface {v3}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 777
    .line 778
    .line 779
    move-result-object v3

    .line 780
    :cond_19
    :goto_a
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 781
    .line 782
    .line 783
    move-result v7

    .line 784
    if-eqz v7, :cond_1a

    .line 785
    .line 786
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 787
    .line 788
    .line 789
    move-result-object v7

    .line 790
    check-cast v7, Lcom/facebook/react/views/text/TextAttributeProps$TextEffectEntry;

    .line 791
    .line 792
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps$TextEffectEntry;->getProps()Ljava/lang/String;

    .line 793
    .line 794
    .line 795
    move-result-object v8

    .line 796
    invoke-direct {v0, v8}, Lcom/facebook/react/views/text/TextLayoutManager;->jsonStringToReadableMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 797
    .line 798
    .line 799
    move-result-object v8

    .line 800
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextAttributeProps$TextEffectEntry;->getName()Ljava/lang/String;

    .line 801
    .line 802
    .line 803
    move-result-object v7

    .line 804
    invoke-virtual {v1, v7, v8}, Lcom/facebook/react/views/text/TextEffectRegistry;->createSpan$ReactAndroid(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)Lcom/facebook/react/views/text/internal/span/TextEffectSpan;

    .line 805
    .line 806
    .line 807
    move-result-object v7

    .line 808
    if-eqz v7, :cond_19

    .line 809
    .line 810
    move/from16 v8, v16

    .line 811
    .line 812
    const/16 v10, 0x22

    .line 813
    .line 814
    invoke-virtual {v4, v7, v8, v6, v10}, Landroid/text/SpannableString;->setSpan(Ljava/lang/Object;III)V

    .line 815
    .line 816
    .line 817
    goto :goto_a

    .line 818
    :cond_1a
    move-object v3, v5

    .line 819
    move v8, v6

    .line 820
    goto :goto_b

    .line 821
    :cond_1b
    move/from16 v8, v16

    .line 822
    .line 823
    :goto_b
    move v5, v9

    .line 824
    move v6, v12

    .line 825
    goto/16 :goto_4

    .line 826
    .line 827
    :cond_1c
    invoke-interface {v3}, Ljava/util/Collection;->isEmpty()Z

    .line 828
    .line 829
    .line 830
    move-result v2

    .line 831
    if-nez v2, :cond_1e

    .line 832
    .line 833
    if-eqz v1, :cond_1e

    .line 834
    .line 835
    invoke-interface {v3}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 836
    .line 837
    .line 838
    move-result-object v2

    .line 839
    :cond_1d
    :goto_c
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 840
    .line 841
    .line 842
    move-result v3

    .line 843
    if-eqz v3, :cond_1e

    .line 844
    .line 845
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 846
    .line 847
    .line 848
    move-result-object v3

    .line 849
    check-cast v3, Lcom/facebook/react/views/text/TextAttributeProps$TextEffectEntry;

    .line 850
    .line 851
    invoke-virtual {v3}, Lcom/facebook/react/views/text/TextAttributeProps$TextEffectEntry;->getProps()Ljava/lang/String;

    .line 852
    .line 853
    .line 854
    move-result-object v5

    .line 855
    invoke-direct {v0, v5}, Lcom/facebook/react/views/text/TextLayoutManager;->jsonStringToReadableMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;

    .line 856
    .line 857
    .line 858
    move-result-object v5

    .line 859
    invoke-virtual {v3}, Lcom/facebook/react/views/text/TextAttributeProps$TextEffectEntry;->getName()Ljava/lang/String;

    .line 860
    .line 861
    .line 862
    move-result-object v3

    .line 863
    invoke-virtual {v1, v3, v5}, Lcom/facebook/react/views/text/TextEffectRegistry;->createSpan$ReactAndroid(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)Lcom/facebook/react/views/text/internal/span/TextEffectSpan;

    .line 864
    .line 865
    .line 866
    move-result-object v3

    .line 867
    if-eqz v3, :cond_1d

    .line 868
    .line 869
    const/16 v10, 0x22

    .line 870
    .line 871
    invoke-virtual {v4, v3, v8, v6, v10}, Landroid/text/SpannableString;->setSpan(Ljava/lang/Object;III)V

    .line 872
    .line 873
    .line 874
    goto :goto_c

    .line 875
    :cond_1e
    return-object v4
.end method

.method public static synthetic c()Ljava/lang/reflect/Method;
    .locals 1

    .line 1
    invoke-static {}, Lcom/facebook/react/views/text/TextLayoutManager;->setShiftDrawingOffsetForStartOverhangMethod_delegate$lambda$0()Ljava/lang/reflect/Method;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method private final calculateHeight(Landroid/text/Layout;FLuc3;I)F
    .locals 0

    .line 1
    sget-object p0, Luc3;->X:Luc3;

    .line 2
    .line 3
    if-eq p3, p0, :cond_1

    .line 4
    .line 5
    add-int/lit8 p4, p4, -0x1

    .line 6
    .line 7
    invoke-virtual {p1, p4}, Landroid/text/Layout;->getLineBottom(I)I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    int-to-float p0, p0

    .line 12
    sget-object p1, Luc3;->Y:Luc3;

    .line 13
    .line 14
    if-ne p3, p1, :cond_0

    .line 15
    .line 16
    cmpl-float p1, p0, p2

    .line 17
    .line 18
    if-gtz p1, :cond_1

    .line 19
    .line 20
    :cond_0
    return p0

    .line 21
    :cond_1
    return p2
.end method

.method private final calculateLineCount(Landroid/text/Layout;I)I
    .locals 0

    .line 1
    const/4 p0, -0x1

    .line 2
    if-eq p2, p0, :cond_0

    .line 3
    .line 4
    if-eqz p2, :cond_0

    .line 5
    .line 6
    invoke-virtual {p1}, Landroid/text/Layout;->getLineCount()I

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    invoke-static {p2, p0}, Ljava/lang/Math;->min(II)I

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    return p0

    .line 15
    :cond_0
    invoke-virtual {p1}, Landroid/text/Layout;->getLineCount()I

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    return p0
.end method

.method private final calculateWidth(Landroid/text/Layout;Landroid/text/Spanned;FLuc3;I)F
    .locals 0

    .line 1
    sget-object p0, Luc3;->X:Luc3;

    .line 2
    .line 3
    if-ne p4, p0, :cond_0

    .line 4
    .line 5
    return p3

    .line 6
    :cond_0
    invoke-virtual {p1}, Landroid/text/Layout;->getWidth()I

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    int-to-float p0, p0

    .line 11
    return p0
.end method

.method private final computeDrawingBoundingBox(Landroid/text/Layout;)Landroid/graphics/RectF;
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    :try_start_0
    invoke-direct {p0}, Lcom/facebook/react/views/text/TextLayoutManager;->getComputeDrawingBoundingBoxMethod()Ljava/lang/reflect/Method;

    .line 3
    .line 4
    .line 5
    move-result-object p0

    .line 6
    if-eqz p0, :cond_0

    .line 7
    .line 8
    invoke-virtual {p0, p1, v0}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    goto :goto_0

    .line 13
    :cond_0
    move-object p0, v0

    .line 14
    :goto_0
    instance-of p1, p0, Landroid/graphics/RectF;

    .line 15
    .line 16
    if-eqz p1, :cond_1

    .line 17
    .line 18
    check-cast p0, Landroid/graphics/RectF;
    :try_end_0
    .catch Ljava/lang/ReflectiveOperationException; {:try_start_0 .. :try_end_0} :catch_0

    .line 19
    .line 20
    return-object p0

    .line 21
    :catch_0
    :cond_1
    return-object v0
.end method

.method private static final computeDrawingBoundingBoxMethod_delegate$lambda$0()Ljava/lang/reflect/Method;
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    :try_start_0
    const-class v1, Landroid/text/Layout;

    .line 3
    .line 4
    const-string v2, "computeDrawingBoundingBox"

    .line 5
    .line 6
    invoke-virtual {v1, v2, v0}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 7
    .line 8
    .line 9
    move-result-object v0
    :try_end_0
    .catch Ljava/lang/ReflectiveOperationException; {:try_start_0 .. :try_end_0} :catch_0

    .line 10
    :catch_0
    return-object v0
.end method

.method private final createLayout(Landroid/text/Spannable;Landroid/text/TextPaint;Lcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/common/mapbuffer/MapBuffer;FLuc3;FLuc3;)Lcom/facebook/react/views/text/TextLayoutManager$CreateLayoutResult;
    .locals 32

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p3

    .line 4
    .line 5
    move-object/from16 v15, p4

    .line 6
    .line 7
    invoke-direct/range {p0 .. p2}, Lcom/facebook/react/views/text/TextLayoutManager;->isBoring(Landroid/text/Spannable;Landroid/text/TextPaint;)Landroid/text/BoringLayout$Metrics;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    sget-object v3, Lcom/facebook/react/views/text/TextAttributeProps;->Companion:Lcom/facebook/react/views/text/TextAttributeProps$Companion;

    .line 12
    .line 13
    const/4 v4, 0x2

    .line 14
    invoke-interface {v15, v4}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getString(I)Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object v4

    .line 18
    invoke-virtual {v3, v4}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getTextBreakStrategy(Ljava/lang/String;)I

    .line 19
    .line 20
    .line 21
    move-result v25

    .line 22
    const/4 v4, 0x4

    .line 23
    invoke-interface {v15, v4}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->contains(I)Z

    .line 24
    .line 25
    .line 26
    move-result v5

    .line 27
    const/4 v6, 0x1

    .line 28
    if-eqz v5, :cond_0

    .line 29
    .line 30
    invoke-interface {v15, v4}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getBoolean(I)Z

    .line 31
    .line 32
    .line 33
    move-result v4

    .line 34
    move/from16 v24, v4

    .line 35
    .line 36
    goto :goto_0

    .line 37
    :cond_0
    move/from16 v24, v6

    .line 38
    .line 39
    :goto_0
    const/4 v4, 0x5

    .line 40
    invoke-interface {v15, v4}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getString(I)Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object v4

    .line 44
    invoke-virtual {v3, v4}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getHyphenationFrequency(Ljava/lang/String;)I

    .line 45
    .line 46
    .line 47
    move-result v7

    .line 48
    const/16 v4, 0xb

    .line 49
    .line 50
    invoke-interface {v15, v4}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->contains(I)Z

    .line 51
    .line 52
    .line 53
    move-result v5

    .line 54
    const/4 v8, 0x0

    .line 55
    if-eqz v5, :cond_1

    .line 56
    .line 57
    invoke-interface {v15, v4}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getString(I)Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object v4

    .line 61
    goto :goto_1

    .line 62
    :cond_1
    move-object v4, v8

    .line 63
    :goto_1
    invoke-virtual {v3, v4}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getLineBreakStyle$ReactAndroid(Ljava/lang/String;)I

    .line 64
    .line 65
    .line 66
    move-result v27

    .line 67
    const/16 v4, 0xc

    .line 68
    .line 69
    invoke-interface {v15, v4}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->contains(I)Z

    .line 70
    .line 71
    .line 72
    move-result v5

    .line 73
    if-eqz v5, :cond_2

    .line 74
    .line 75
    invoke-interface {v15, v4}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getString(I)Ljava/lang/String;

    .line 76
    .line 77
    .line 78
    move-result-object v4

    .line 79
    goto :goto_2

    .line 80
    :cond_2
    move-object v4, v8

    .line 81
    :goto_2
    invoke-virtual {v3, v4}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getLineBreakWordStyle$ReactAndroid(Ljava/lang/String;)I

    .line 82
    .line 83
    .line 84
    move-result v9

    .line 85
    const/4 v4, 0x3

    .line 86
    invoke-interface {v15, v4}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->contains(I)Z

    .line 87
    .line 88
    .line 89
    move-result v5

    .line 90
    const/4 v10, 0x0

    .line 91
    if-eqz v5, :cond_3

    .line 92
    .line 93
    invoke-interface {v15, v4}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getBoolean(I)Z

    .line 94
    .line 95
    .line 96
    move-result v4

    .line 97
    goto :goto_3

    .line 98
    :cond_3
    move v4, v10

    .line 99
    :goto_3
    invoke-interface {v15, v10}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->contains(I)Z

    .line 100
    .line 101
    .line 102
    move-result v5

    .line 103
    if-eqz v5, :cond_4

    .line 104
    .line 105
    invoke-interface {v15, v10}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getInt(I)I

    .line 106
    .line 107
    .line 108
    move-result v5

    .line 109
    :goto_4
    move/from16 v23, v5

    .line 110
    .line 111
    goto :goto_5

    .line 112
    :cond_4
    const/4 v5, -0x1

    .line 113
    goto :goto_4

    .line 114
    :goto_5
    invoke-interface {v15, v6}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->contains(I)Z

    .line 115
    .line 116
    .line 117
    move-result v5

    .line 118
    if-eqz v5, :cond_5

    .line 119
    .line 120
    invoke-interface {v15, v6}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getString(I)Ljava/lang/String;

    .line 121
    .line 122
    .line 123
    move-result-object v5

    .line 124
    invoke-virtual {v3, v5}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getEllipsizeMode(Ljava/lang/String;)Landroid/text/TextUtils$TruncateAt;

    .line 125
    .line 126
    .line 127
    move-result-object v8

    .line 128
    :cond_5
    move-object v11, v8

    .line 129
    invoke-direct {v0, v1}, Lcom/facebook/react/views/text/TextLayoutManager;->getTextAlignmentAttr(Lcom/facebook/react/common/mapbuffer/MapBuffer;)Ljava/lang/String;

    .line 130
    .line 131
    .line 132
    move-result-object v3

    .line 133
    move-object/from16 v5, p1

    .line 134
    .line 135
    invoke-direct {v0, v1, v5, v3}, Lcom/facebook/react/views/text/TextLayoutManager;->getTextAlignment(Lcom/facebook/react/common/mapbuffer/MapBuffer;Landroid/text/Spannable;Ljava/lang/String;)Landroid/text/Layout$Alignment;

    .line 136
    .line 137
    .line 138
    move-result-object v10

    .line 139
    invoke-direct {v0, v3}, Lcom/facebook/react/views/text/TextLayoutManager;->getTextJustificationMode(Ljava/lang/String;)I

    .line 140
    .line 141
    .line 142
    move-result v30

    .line 143
    if-eqz v4, :cond_8

    .line 144
    .line 145
    const/4 v1, 0x6

    .line 146
    invoke-interface {v15, v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->contains(I)Z

    .line 147
    .line 148
    .line 149
    move-result v3

    .line 150
    const/high16 v4, 0x7fc00000    # Float.NaN

    .line 151
    .line 152
    if-eqz v3, :cond_6

    .line 153
    .line 154
    invoke-interface {v15, v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getDouble(I)D

    .line 155
    .line 156
    .line 157
    move-result-wide v12

    .line 158
    double-to-float v1, v12

    .line 159
    move/from16 v21, v1

    .line 160
    .line 161
    goto :goto_6

    .line 162
    :cond_6
    move/from16 v21, v4

    .line 163
    .line 164
    :goto_6
    const/16 v1, 0xa

    .line 165
    .line 166
    invoke-interface {v15, v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->contains(I)Z

    .line 167
    .line 168
    .line 169
    move-result v3

    .line 170
    if-eqz v3, :cond_7

    .line 171
    .line 172
    invoke-interface {v15, v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getDouble(I)D

    .line 173
    .line 174
    .line 175
    move-result-wide v3

    .line 176
    double-to-float v4, v3

    .line 177
    :cond_7
    move/from16 v22, v4

    .line 178
    .line 179
    sget-object v18, Luc3;->X:Luc3;

    .line 180
    .line 181
    move-object/from16 v31, p2

    .line 182
    .line 183
    move/from16 v17, p5

    .line 184
    .line 185
    move/from16 v19, p7

    .line 186
    .line 187
    move-object/from16 v20, p8

    .line 188
    .line 189
    move-object/from16 v16, v5

    .line 190
    .line 191
    move/from16 v26, v7

    .line 192
    .line 193
    move/from16 v28, v9

    .line 194
    .line 195
    move-object/from16 v29, v10

    .line 196
    .line 197
    invoke-static/range {v16 .. v31}, Lcom/facebook/react/views/text/TextLayoutManager;->adjustSpannableFontToFit(Landroid/text/Spannable;FLuc3;FLuc3;FFIZIIIILandroid/text/Layout$Alignment;ILandroid/text/TextPaint;)V

    .line 198
    .line 199
    .line 200
    :cond_8
    move-object/from16 v1, p1

    .line 201
    .line 202
    move-object/from16 v14, p2

    .line 203
    .line 204
    move/from16 v3, p5

    .line 205
    .line 206
    move-object/from16 v4, p6

    .line 207
    .line 208
    move-object v12, v11

    .line 209
    move/from16 v13, v23

    .line 210
    .line 211
    move/from16 v5, v24

    .line 212
    .line 213
    move/from16 v6, v25

    .line 214
    .line 215
    move/from16 v8, v27

    .line 216
    .line 217
    move/from16 v11, v30

    .line 218
    .line 219
    invoke-virtual/range {v0 .. v14}, Lcom/facebook/react/views/text/TextLayoutManager;->createLayout$ReactAndroid(Landroid/text/Spannable;Landroid/text/BoringLayout$Metrics;FLuc3;ZIIIILandroid/text/Layout$Alignment;ILandroid/text/TextUtils$TruncateAt;ILandroid/text/TextPaint;)Landroid/text/Layout;

    .line 220
    .line 221
    .line 222
    move-result-object v2

    .line 223
    move/from16 v24, v5

    .line 224
    .line 225
    move/from16 v25, v6

    .line 226
    .line 227
    move/from16 v30, v11

    .line 228
    .line 229
    move-object v11, v12

    .line 230
    move v12, v13

    .line 231
    sget-object v1, Luc3;->Y:Luc3;

    .line 232
    .line 233
    move-object/from16 v4, p6

    .line 234
    .line 235
    if-ne v4, v1, :cond_9

    .line 236
    .line 237
    const/16 v1, 0x9

    .line 238
    .line 239
    invoke-interface {v15, v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->contains(I)Z

    .line 240
    .line 241
    .line 242
    move-result v3

    .line 243
    if-eqz v3, :cond_9

    .line 244
    .line 245
    invoke-interface {v15, v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getString(I)Ljava/lang/String;

    .line 246
    .line 247
    .line 248
    move-result-object v1

    .line 249
    const-string v3, "longest-line"

    .line 250
    .line 251
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 252
    .line 253
    .line 254
    move-result v1

    .line 255
    if-eqz v1, :cond_9

    .line 256
    .line 257
    invoke-direct {v0, v2, v12}, Lcom/facebook/react/views/text/TextLayoutManager;->calculateLineCount(Landroid/text/Layout;I)I

    .line 258
    .line 259
    .line 260
    move-result v1

    .line 261
    invoke-virtual {v0, v2, v1}, Lcom/facebook/react/views/text/TextLayoutManager;->longestLineWidth$ReactAndroid(Landroid/text/Layout;I)F

    .line 262
    .line 263
    .line 264
    move-result v3

    .line 265
    float-to-double v3, v3

    .line 266
    invoke-static {v3, v4}, Ljava/lang/Math;->ceil(D)D

    .line 267
    .line 268
    .line 269
    move-result-wide v3

    .line 270
    double-to-float v3, v3

    .line 271
    float-to-int v3, v3

    .line 272
    const/4 v4, 0x1

    .line 273
    invoke-static {v4, v3}, Ljava/lang/Math;->max(II)I

    .line 274
    .line 275
    .line 276
    move-result v3

    .line 277
    invoke-virtual {v2}, Landroid/text/Layout;->getWidth()I

    .line 278
    .line 279
    .line 280
    move-result v4

    .line 281
    if-ge v3, v4, :cond_9

    .line 282
    .line 283
    const/16 v16, 0x2000

    .line 284
    .line 285
    const/16 v17, 0x0

    .line 286
    .line 287
    const/4 v14, 0x0

    .line 288
    const/4 v15, 0x0

    .line 289
    move/from16 p3, v1

    .line 290
    .line 291
    move-object v1, v0

    .line 292
    move/from16 v0, p3

    .line 293
    .line 294
    move-object/from16 v13, p2

    .line 295
    .line 296
    move-object/from16 p3, v2

    .line 297
    .line 298
    move v6, v7

    .line 299
    move v7, v8

    .line 300
    move v8, v9

    .line 301
    move-object v9, v10

    .line 302
    move/from16 v4, v24

    .line 303
    .line 304
    move/from16 v5, v25

    .line 305
    .line 306
    move/from16 v10, v30

    .line 307
    .line 308
    move-object/from16 v2, p1

    .line 309
    .line 310
    invoke-static/range {v1 .. v17}, Lcom/facebook/react/views/text/TextLayoutManager;->buildLayout$default(Lcom/facebook/react/views/text/TextLayoutManager;Landroid/text/Spannable;IZIIIILandroid/text/Layout$Alignment;ILandroid/text/TextUtils$TruncateAt;ILandroid/text/TextPaint;ZZILjava/lang/Object;)Landroid/text/Layout;

    .line 311
    .line 312
    .line 313
    move-result-object v2

    .line 314
    invoke-direct {v1, v2, v12}, Lcom/facebook/react/views/text/TextLayoutManager;->calculateLineCount(Landroid/text/Layout;I)I

    .line 315
    .line 316
    .line 317
    move-result v1

    .line 318
    if-ne v1, v0, :cond_a

    .line 319
    .line 320
    goto :goto_7

    .line 321
    :cond_9
    move-object/from16 p3, v2

    .line 322
    .line 323
    move/from16 v5, v25

    .line 324
    .line 325
    move/from16 v10, v30

    .line 326
    .line 327
    :cond_a
    move-object/from16 v2, p3

    .line 328
    .line 329
    :goto_7
    new-instance v0, Lcom/facebook/react/views/text/TextLayoutManager$CreateLayoutResult;

    .line 330
    .line 331
    invoke-direct {v0, v2, v5, v10}, Lcom/facebook/react/views/text/TextLayoutManager$CreateLayoutResult;-><init>(Landroid/text/Layout;II)V

    .line 332
    .line 333
    .line 334
    return-object v0
.end method

.method private static final createLayout$lambda$0(Landroid/text/Spannable;ZIIIILandroid/text/Layout$Alignment;ILandroid/text/TextUtils$TruncateAt;ILandroid/text/TextPaint;ZI)Landroid/text/Layout;
    .locals 18

    .line 1
    sget-object v1, Lcom/facebook/react/views/text/TextLayoutManager;->INSTANCE:Lcom/facebook/react/views/text/TextLayoutManager;

    .line 2
    .line 3
    const/16 v16, 0x2000

    .line 4
    .line 5
    const/16 v17, 0x0

    .line 6
    .line 7
    const/4 v15, 0x0

    .line 8
    move-object/from16 v2, p0

    .line 9
    .line 10
    move/from16 v4, p1

    .line 11
    .line 12
    move/from16 v5, p2

    .line 13
    .line 14
    move/from16 v6, p3

    .line 15
    .line 16
    move/from16 v7, p4

    .line 17
    .line 18
    move/from16 v8, p5

    .line 19
    .line 20
    move-object/from16 v9, p6

    .line 21
    .line 22
    move/from16 v10, p7

    .line 23
    .line 24
    move-object/from16 v11, p8

    .line 25
    .line 26
    move/from16 v12, p9

    .line 27
    .line 28
    move-object/from16 v13, p10

    .line 29
    .line 30
    move/from16 v14, p11

    .line 31
    .line 32
    move/from16 v3, p12

    .line 33
    .line 34
    invoke-static/range {v1 .. v17}, Lcom/facebook/react/views/text/TextLayoutManager;->buildLayout$default(Lcom/facebook/react/views/text/TextLayoutManager;Landroid/text/Spannable;IZIIIILandroid/text/Layout$Alignment;ILandroid/text/TextUtils$TruncateAt;ILandroid/text/TextPaint;ZZILjava/lang/Object;)Landroid/text/Layout;

    .line 35
    .line 36
    .line 37
    move-result-object v0

    .line 38
    return-object v0
.end method

.method private final createLayoutForMeasurement(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/common/mapbuffer/MapBuffer;FLuc3;FLuc3;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;Lcom/facebook/react/views/text/TextEffectRegistry;)Landroid/text/Layout;
    .locals 9

    .line 1
    move-object v0, p0

    .line 2
    move-object v1, p1

    .line 3
    move v2, p2

    .line 4
    move-object v3, p3

    .line 5
    move-object/from16 v4, p9

    .line 6
    .line 7
    move-object/from16 v5, p10

    .line 8
    .line 9
    invoke-virtual/range {v0 .. v5}, Lcom/facebook/react/views/text/TextLayoutManager;->getOrCreateSpannableForText$ReactAndroid(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;Lcom/facebook/react/views/text/TextEffectRegistry;)Landroid/text/Spannable;

    .line 10
    .line 11
    .line 12
    move-result-object v4

    .line 13
    const/4 v5, 0x3

    .line 14
    invoke-interface {p3, v5}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->contains(I)Z

    .line 15
    .line 16
    .line 17
    move-result v5

    .line 18
    if-eqz v5, :cond_0

    .line 19
    .line 20
    const-class p1, Lcom/facebook/react/views/text/internal/span/ReactTextPaintHolderSpan;

    .line 21
    .line 22
    const/4 p2, 0x0

    .line 23
    invoke-interface {v4, p2, p2, p1}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object p1

    .line 27
    check-cast p1, [Lcom/facebook/react/views/text/internal/span/ReactTextPaintHolderSpan;

    .line 28
    .line 29
    aget-object p1, p1, p2

    .line 30
    .line 31
    invoke-virtual {p1}, Lcom/facebook/react/views/text/internal/span/ReactTextPaintHolderSpan;->getTextPaint()Landroid/text/TextPaint;

    .line 32
    .line 33
    .line 34
    move-result-object p1

    .line 35
    :goto_0
    move-object v0, p0

    .line 36
    move-object v2, p1

    .line 37
    move-object v3, p3

    .line 38
    move v5, p5

    .line 39
    move-object v6, p6

    .line 40
    move/from16 v7, p7

    .line 41
    .line 42
    move-object/from16 v8, p8

    .line 43
    .line 44
    move-object v1, v4

    .line 45
    move-object v4, p4

    .line 46
    goto :goto_1

    .line 47
    :cond_0
    sget-object v5, Lcom/facebook/react/views/text/TextAttributeProps;->Companion:Lcom/facebook/react/views/text/TextAttributeProps$Companion;

    .line 48
    .line 49
    const/4 v6, 0x4

    .line 50
    invoke-interface {p3, v6}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getMapBuffer(I)Lcom/facebook/react/common/mapbuffer/MapBuffer;

    .line 51
    .line 52
    .line 53
    move-result-object v6

    .line 54
    invoke-virtual {v5, v6}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->fromMapBuffer(Lcom/facebook/react/common/mapbuffer/MapBuffer;)Lcom/facebook/react/views/text/TextAttributeProps;

    .line 55
    .line 56
    .line 57
    move-result-object v5

    .line 58
    invoke-direct {p0, v5, p1, p2}, Lcom/facebook/react/views/text/TextLayoutManager;->scratchPaintWithAttributes(Lcom/facebook/react/views/text/TextAttributeProps;Landroid/content/res/AssetManager;I)Landroid/text/TextPaint;

    .line 59
    .line 60
    .line 61
    move-result-object p1

    .line 62
    goto :goto_0

    .line 63
    :goto_1
    invoke-direct/range {v0 .. v8}, Lcom/facebook/react/views/text/TextLayoutManager;->createLayout(Landroid/text/Spannable;Landroid/text/TextPaint;Lcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/common/mapbuffer/MapBuffer;FLuc3;FLuc3;)Lcom/facebook/react/views/text/TextLayoutManager$CreateLayoutResult;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    invoke-virtual {p0}, Lcom/facebook/react/views/text/TextLayoutManager$CreateLayoutResult;->getLayout()Landroid/text/Layout;

    .line 68
    .line 69
    .line 70
    move-result-object p0

    .line 71
    return-object p0
.end method

.method public static synthetic createLayoutForMeasurement$default(Lcom/facebook/react/views/text/TextLayoutManager;Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/common/mapbuffer/MapBuffer;FLuc3;FLuc3;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;Lcom/facebook/react/views/text/TextEffectRegistry;ILjava/lang/Object;)Landroid/text/Layout;
    .locals 12

    .line 1
    move/from16 v0, p11

    .line 2
    .line 3
    and-int/lit16 v0, v0, 0x200

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    move-object v11, v0

    .line 9
    :goto_0
    move-object v1, p0

    .line 10
    move-object v2, p1

    .line 11
    move v3, p2

    .line 12
    move-object v4, p3

    .line 13
    move-object/from16 v5, p4

    .line 14
    .line 15
    move/from16 v6, p5

    .line 16
    .line 17
    move-object/from16 v7, p6

    .line 18
    .line 19
    move/from16 v8, p7

    .line 20
    .line 21
    move-object/from16 v9, p8

    .line 22
    .line 23
    move-object/from16 v10, p9

    .line 24
    .line 25
    goto :goto_1

    .line 26
    :cond_0
    move-object/from16 v11, p10

    .line 27
    .line 28
    goto :goto_0

    .line 29
    :goto_1
    invoke-direct/range {v1 .. v11}, Lcom/facebook/react/views/text/TextLayoutManager;->createLayoutForMeasurement(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/common/mapbuffer/MapBuffer;FLuc3;FLuc3;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;Lcom/facebook/react/views/text/TextEffectRegistry;)Landroid/text/Layout;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    return-object p0
.end method

.method public static final createPreparedLayout(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/ReadableMapBuffer;Lcom/facebook/react/common/mapbuffer/ReadableMapBuffer;FLuc3;FLuc3;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;Lcom/facebook/react/views/text/TextEffectRegistry;)Lcom/facebook/react/views/text/PreparedLayout;
    .locals 11

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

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
    invoke-virtual/range {p5 .. p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual/range {p7 .. p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    const/4 v0, 0x2

    .line 17
    invoke-virtual {p2, v0}, Lcom/facebook/react/common/mapbuffer/ReadableMapBuffer;->getMapBuffer(I)Lcom/facebook/react/common/mapbuffer/ReadableMapBuffer;

    .line 18
    .line 19
    .line 20
    move-result-object v7

    .line 21
    invoke-virtual {v7}, Lcom/facebook/react/common/mapbuffer/ReadableMapBuffer;->getCount()I

    .line 22
    .line 23
    .line 24
    move-result v0

    .line 25
    new-array v9, v0, [I

    .line 26
    .line 27
    sget-object v0, Lcom/facebook/react/views/text/TextLayoutManager;->INSTANCE:Lcom/facebook/react/views/text/TextLayoutManager;

    .line 28
    .line 29
    move-object v5, p0

    .line 30
    move v6, p1

    .line 31
    move-object/from16 v8, p8

    .line 32
    .line 33
    move-object/from16 v10, p9

    .line 34
    .line 35
    move-object v4, v0

    .line 36
    invoke-direct/range {v4 .. v10}, Lcom/facebook/react/views/text/TextLayoutManager;->createSpannableFromAttributedString(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;[ILcom/facebook/react/views/text/TextEffectRegistry;)Landroid/text/Spannable;

    .line 37
    .line 38
    .line 39
    move-result-object v1

    .line 40
    sget-object v2, Lcom/facebook/react/views/text/TextAttributeProps;->Companion:Lcom/facebook/react/views/text/TextAttributeProps$Companion;

    .line 41
    .line 42
    const/4 v4, 0x4

    .line 43
    invoke-virtual {p2, v4}, Lcom/facebook/react/common/mapbuffer/ReadableMapBuffer;->getMapBuffer(I)Lcom/facebook/react/common/mapbuffer/ReadableMapBuffer;

    .line 44
    .line 45
    .line 46
    move-result-object v4

    .line 47
    invoke-virtual {v2, v4}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->fromMapBuffer(Lcom/facebook/react/common/mapbuffer/MapBuffer;)Lcom/facebook/react/views/text/TextAttributeProps;

    .line 48
    .line 49
    .line 50
    move-result-object v10

    .line 51
    invoke-direct {v0, v10, p0, p1}, Lcom/facebook/react/views/text/TextLayoutManager;->newPaintWithAttributes(Lcom/facebook/react/views/text/TextAttributeProps;Landroid/content/res/AssetManager;I)Landroid/text/TextPaint;

    .line 52
    .line 53
    .line 54
    move-result-object v2

    .line 55
    move-object v3, p2

    .line 56
    move-object v4, p3

    .line 57
    move v5, p4

    .line 58
    move-object/from16 v6, p5

    .line 59
    .line 60
    move/from16 v7, p6

    .line 61
    .line 62
    move-object/from16 v8, p7

    .line 63
    .line 64
    invoke-direct/range {v0 .. v8}, Lcom/facebook/react/views/text/TextLayoutManager;->createLayout(Landroid/text/Spannable;Landroid/text/TextPaint;Lcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/common/mapbuffer/MapBuffer;FLuc3;FLuc3;)Lcom/facebook/react/views/text/TextLayoutManager$CreateLayoutResult;

    .line 65
    .line 66
    .line 67
    move-result-object v6

    .line 68
    move-object v7, v1

    .line 69
    const/4 v1, 0x0

    .line 70
    invoke-virtual {p3, v1}, Lcom/facebook/react/common/mapbuffer/ReadableMapBuffer;->contains(I)Z

    .line 71
    .line 72
    .line 73
    move-result v3

    .line 74
    if-eqz v3, :cond_0

    .line 75
    .line 76
    invoke-virtual {p3, v1}, Lcom/facebook/react/common/mapbuffer/ReadableMapBuffer;->getInt(I)I

    .line 77
    .line 78
    .line 79
    move-result v1

    .line 80
    :goto_0
    move v5, v1

    .line 81
    goto :goto_1

    .line 82
    :cond_0
    const/4 v1, -0x1

    .line 83
    goto :goto_0

    .line 84
    :goto_1
    invoke-virtual {v6}, Lcom/facebook/react/views/text/TextLayoutManager$CreateLayoutResult;->getLayout()Landroid/text/Layout;

    .line 85
    .line 86
    .line 87
    move-result-object v1

    .line 88
    move-object v2, p3

    .line 89
    move/from16 v3, p6

    .line 90
    .line 91
    move-object/from16 v4, p7

    .line 92
    .line 93
    invoke-direct/range {v0 .. v5}, Lcom/facebook/react/views/text/TextLayoutManager;->getVerticalOffset(Landroid/text/Layout;Lcom/facebook/react/common/mapbuffer/ReadableMapBuffer;FLuc3;I)F

    .line 94
    .line 95
    .line 96
    move-result v0

    .line 97
    new-instance v1, Lcom/facebook/react/views/text/PreparedLayout;

    .line 98
    .line 99
    invoke-virtual {v6}, Lcom/facebook/react/views/text/TextLayoutManager$CreateLayoutResult;->getLayout()Landroid/text/Layout;

    .line 100
    .line 101
    .line 102
    move-result-object v2

    .line 103
    invoke-virtual {v6}, Lcom/facebook/react/views/text/TextLayoutManager$CreateLayoutResult;->getTextBreakStrategy()I

    .line 104
    .line 105
    .line 106
    move-result v3

    .line 107
    invoke-virtual {v6}, Lcom/facebook/react/views/text/TextLayoutManager$CreateLayoutResult;->getJustificationMode()I

    .line 108
    .line 109
    .line 110
    move-result v4

    .line 111
    move p3, v0

    .line 112
    move-object p0, v1

    .line 113
    move-object p1, v2

    .line 114
    move/from16 p5, v3

    .line 115
    .line 116
    move/from16 p6, v4

    .line 117
    .line 118
    move p2, v5

    .line 119
    move-object/from16 p8, v7

    .line 120
    .line 121
    move-object p4, v9

    .line 122
    move-object/from16 p7, v10

    .line 123
    .line 124
    invoke-direct/range {p0 .. p8}, Lcom/facebook/react/views/text/PreparedLayout;-><init>(Landroid/text/Layout;IF[IIILcom/facebook/react/views/text/TextAttributeProps;Ljava/lang/CharSequence;)V

    .line 125
    .line 126
    .line 127
    move-object v0, p0

    .line 128
    return-object v0
.end method

.method public static final createPreparedLayout(Landroid/content/res/AssetManager;Lcom/facebook/react/common/mapbuffer/ReadableMapBuffer;Lcom/facebook/react/common/mapbuffer/ReadableMapBuffer;FLuc3;FLuc3;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;Lcom/facebook/react/views/text/TextEffectRegistry;)Lcom/facebook/react/views/text/PreparedLayout;
    .locals 10

    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual/range {p6 .. p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const/4 v1, 0x0

    move-object v0, p0

    move-object v2, p1

    move-object v3, p2

    move v4, p3

    move-object v5, p4

    move v6, p5

    move-object/from16 v7, p6

    move-object/from16 v8, p7

    move-object/from16 v9, p8

    .line 129
    invoke-static/range {v0 .. v9}, Lcom/facebook/react/views/text/TextLayoutManager;->createPreparedLayout(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/ReadableMapBuffer;Lcom/facebook/react/common/mapbuffer/ReadableMapBuffer;FLuc3;FLuc3;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;Lcom/facebook/react/views/text/TextEffectRegistry;)Lcom/facebook/react/views/text/PreparedLayout;

    move-result-object p0

    return-object p0
.end method

.method public static synthetic createPreparedLayout$default(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/ReadableMapBuffer;Lcom/facebook/react/common/mapbuffer/ReadableMapBuffer;FLuc3;FLuc3;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;Lcom/facebook/react/views/text/TextEffectRegistry;ILjava/lang/Object;)Lcom/facebook/react/views/text/PreparedLayout;
    .locals 11

    .line 1
    move/from16 v0, p10

    .line 2
    .line 3
    and-int/lit16 v0, v0, 0x200

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    move-object v10, v0

    .line 9
    :goto_0
    move-object v1, p0

    .line 10
    move v2, p1

    .line 11
    move-object v3, p2

    .line 12
    move-object v4, p3

    .line 13
    move v5, p4

    .line 14
    move-object/from16 v6, p5

    .line 15
    .line 16
    move/from16 v7, p6

    .line 17
    .line 18
    move-object/from16 v8, p7

    .line 19
    .line 20
    move-object/from16 v9, p8

    .line 21
    .line 22
    goto :goto_1

    .line 23
    :cond_0
    move-object/from16 v10, p9

    .line 24
    .line 25
    goto :goto_0

    .line 26
    :goto_1
    invoke-static/range {v1 .. v10}, Lcom/facebook/react/views/text/TextLayoutManager;->createPreparedLayout(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/ReadableMapBuffer;Lcom/facebook/react/common/mapbuffer/ReadableMapBuffer;FLuc3;FLuc3;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;Lcom/facebook/react/views/text/TextEffectRegistry;)Lcom/facebook/react/views/text/PreparedLayout;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    return-object p0
.end method

.method public static synthetic createPreparedLayout$default(Landroid/content/res/AssetManager;Lcom/facebook/react/common/mapbuffer/ReadableMapBuffer;Lcom/facebook/react/common/mapbuffer/ReadableMapBuffer;FLuc3;FLuc3;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;Lcom/facebook/react/views/text/TextEffectRegistry;ILjava/lang/Object;)Lcom/facebook/react/views/text/PreparedLayout;
    .locals 10

    move/from16 v0, p9

    and-int/lit16 v0, v0, 0x100

    if-eqz v0, :cond_0

    const/4 v0, 0x0

    move-object v9, v0

    :goto_0
    move-object v1, p0

    move-object v2, p1

    move-object v3, p2

    move v4, p3

    move-object v5, p4

    move v6, p5

    move-object/from16 v7, p6

    move-object/from16 v8, p7

    goto :goto_1

    :cond_0
    move-object/from16 v9, p8

    goto :goto_0

    .line 31
    :goto_1
    invoke-static/range {v1 .. v9}, Lcom/facebook/react/views/text/TextLayoutManager;->createPreparedLayout(Landroid/content/res/AssetManager;Lcom/facebook/react/common/mapbuffer/ReadableMapBuffer;Lcom/facebook/react/common/mapbuffer/ReadableMapBuffer;FLuc3;FLuc3;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;Lcom/facebook/react/views/text/TextEffectRegistry;)Lcom/facebook/react/views/text/PreparedLayout;

    move-result-object p0

    return-object p0
.end method

.method private final createSpannableFromAttributedString(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;[ILcom/facebook/react/views/text/TextEffectRegistry;)Landroid/text/Spannable;
    .locals 9

    .line 1
    invoke-static {}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->enableAndroidTextMeasurementOptimizations()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    move-object v1, p0

    .line 6
    move-object v2, p1

    .line 7
    move v3, p2

    .line 8
    move-object v4, p3

    .line 9
    move-object v5, p5

    .line 10
    move-object v6, p6

    .line 11
    if-eqz v0, :cond_1

    .line 12
    .line 13
    invoke-direct/range {v1 .. v6}, Lcom/facebook/react/views/text/TextLayoutManager;->buildSpannableFromFragmentsOptimized(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;[ILcom/facebook/react/views/text/TextEffectRegistry;)Landroid/text/Spannable;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    if-eqz p4, :cond_0

    .line 18
    .line 19
    invoke-interface {p4, p0}, Lcom/facebook/react/views/text/ReactTextViewManagerCallback;->onPostProcessSpannable(Landroid/text/Spannable;)V

    .line 20
    .line 21
    .line 22
    :cond_0
    return-object p0

    .line 23
    :cond_1
    new-instance p0, Landroid/text/SpannableStringBuilder;

    .line 24
    .line 25
    invoke-direct {p0}, Landroid/text/SpannableStringBuilder;-><init>()V

    .line 26
    .line 27
    .line 28
    move-object v8, v6

    .line 29
    new-instance v6, Ljava/util/ArrayList;

    .line 30
    .line 31
    invoke-direct {v6}, Ljava/util/ArrayList;-><init>()V

    .line 32
    .line 33
    .line 34
    move-object v7, v5

    .line 35
    move-object v5, p0

    .line 36
    invoke-direct/range {v1 .. v8}, Lcom/facebook/react/views/text/TextLayoutManager;->buildSpannableFromFragments(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;Landroid/text/SpannableStringBuilder;Ljava/util/List;[ILcom/facebook/react/views/text/TextEffectRegistry;)V

    .line 37
    .line 38
    .line 39
    invoke-interface {v6}, Ljava/util/Collection;->size()I

    .line 40
    .line 41
    .line 42
    move-result p0

    .line 43
    const/4 p1, 0x0

    .line 44
    :goto_0
    if-ge p1, p0, :cond_2

    .line 45
    .line 46
    invoke-interface {v6}, Ljava/util/List;->size()I

    .line 47
    .line 48
    .line 49
    move-result p2

    .line 50
    sub-int/2addr p2, p1

    .line 51
    add-int/lit8 p2, p2, -0x1

    .line 52
    .line 53
    invoke-interface {v6, p2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 54
    .line 55
    .line 56
    move-result-object p2

    .line 57
    check-cast p2, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;

    .line 58
    .line 59
    invoke-virtual {p2, v5, p1}, Lcom/facebook/react/views/text/internal/span/SetSpanOperation;->execute(Landroid/text/SpannableStringBuilder;I)V

    .line 60
    .line 61
    .line 62
    add-int/lit8 p1, p1, 0x1

    .line 63
    .line 64
    goto :goto_0

    .line 65
    :cond_2
    if-eqz p4, :cond_3

    .line 66
    .line 67
    invoke-interface {p4, v5}, Lcom/facebook/react/views/text/ReactTextViewManagerCallback;->onPostProcessSpannable(Landroid/text/Spannable;)V

    .line 68
    .line 69
    .line 70
    :cond_3
    return-object v5
.end method

.method public static synthetic createSpannableFromAttributedString$default(Lcom/facebook/react/views/text/TextLayoutManager;Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;[ILcom/facebook/react/views/text/TextEffectRegistry;ILjava/lang/Object;)Landroid/text/Spannable;
    .locals 7

    .line 1
    and-int/lit8 p7, p7, 0x20

    .line 2
    .line 3
    if-eqz p7, :cond_0

    .line 4
    .line 5
    const/4 p6, 0x0

    .line 6
    :cond_0
    move-object v0, p0

    .line 7
    move-object v1, p1

    .line 8
    move v2, p2

    .line 9
    move-object v3, p3

    .line 10
    move-object v4, p4

    .line 11
    move-object v5, p5

    .line 12
    move-object v6, p6

    .line 13
    invoke-direct/range {v0 .. v6}, Lcom/facebook/react/views/text/TextLayoutManager;->createSpannableFromAttributedString(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;[ILcom/facebook/react/views/text/TextEffectRegistry;)Landroid/text/Spannable;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public static synthetic d(Landroid/text/Spannable;ZIIIILandroid/text/Layout$Alignment;ILandroid/text/TextUtils$TruncateAt;ILandroid/text/TextPaint;ZI)Landroid/text/Layout;
    .locals 0

    .line 1
    invoke-static/range {p0 .. p12}, Lcom/facebook/react/views/text/TextLayoutManager;->createLayout$lambda$0(Landroid/text/Spannable;ZIIIILandroid/text/Layout$Alignment;ILandroid/text/TextUtils$TruncateAt;ILandroid/text/TextPaint;ZI)Landroid/text/Layout;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final floorPixelWidth(F)I
    .locals 0

    .line 1
    const p0, 0x3a83126f    # 0.001f

    .line 2
    .line 3
    .line 4
    add-float/2addr p1, p0

    .line 5
    float-to-double p0, p1

    .line 6
    invoke-static {p0, p1}, Ljava/lang/Math;->floor(D)D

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

.method private final getComputeDrawingBoundingBoxMethod()Ljava/lang/reflect/Method;
    .locals 0

    .line 1
    sget-object p0, Lcom/facebook/react/views/text/TextLayoutManager;->computeDrawingBoundingBoxMethod$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ljava/lang/reflect/Method;

    .line 8
    .line 9
    return-object p0
.end method

.method private final getSetShiftDrawingOffsetForStartOverhangMethod()Ljava/lang/reflect/Method;
    .locals 0

    .line 1
    sget-object p0, Lcom/facebook/react/views/text/TextLayoutManager;->setShiftDrawingOffsetForStartOverhangMethod$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ljava/lang/reflect/Method;

    .line 8
    .line 9
    return-object p0
.end method

.method private final getSetUseBoundsForWidthMethod()Ljava/lang/reflect/Method;
    .locals 0

    .line 1
    sget-object p0, Lcom/facebook/react/views/text/TextLayoutManager;->setUseBoundsForWidthMethod$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ljava/lang/reflect/Method;

    .line 8
    .line 9
    return-object p0
.end method

.method private final getTextAlignment(Lcom/facebook/react/common/mapbuffer/MapBuffer;Landroid/text/Spannable;Ljava/lang/String;)Landroid/text/Layout$Alignment;
    .locals 2

    .line 1
    invoke-virtual {p0, p1}, Lcom/facebook/react/views/text/TextLayoutManager;->isRTL(Lcom/facebook/react/common/mapbuffer/MapBuffer;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    sget-object p1, Landroid/text/TextDirectionHeuristics;->FIRSTSTRONG_LTR:Landroid/text/TextDirectionHeuristic;

    .line 6
    .line 7
    invoke-interface {p2}, Ljava/lang/CharSequence;->length()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    const/4 v1, 0x0

    .line 12
    invoke-interface {p1, p2, v1, v0}, Landroid/text/TextDirectionHeuristic;->isRtl(Ljava/lang/CharSequence;II)Z

    .line 13
    .line 14
    .line 15
    move-result p1

    .line 16
    if-eq p0, p1, :cond_0

    .line 17
    .line 18
    const/4 v1, 0x1

    .line 19
    :cond_0
    if-eqz v1, :cond_1

    .line 20
    .line 21
    sget-object p0, Landroid/text/Layout$Alignment;->ALIGN_OPPOSITE:Landroid/text/Layout$Alignment;

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_1
    sget-object p0, Landroid/text/Layout$Alignment;->ALIGN_NORMAL:Landroid/text/Layout$Alignment;

    .line 25
    .line 26
    :goto_0
    if-eqz p3, :cond_6

    .line 27
    .line 28
    invoke-virtual {p3}, Ljava/lang/String;->hashCode()I

    .line 29
    .line 30
    .line 31
    move-result p1

    .line 32
    const p2, -0x514d33ab

    .line 33
    .line 34
    .line 35
    if-eq p1, p2, :cond_5

    .line 36
    .line 37
    const p2, 0x188db

    .line 38
    .line 39
    .line 40
    if-eq p1, p2, :cond_2

    .line 41
    .line 42
    const p2, 0x677c21c

    .line 43
    .line 44
    .line 45
    if-ne p1, p2, :cond_6

    .line 46
    .line 47
    const-string p1, "right"

    .line 48
    .line 49
    invoke-virtual {p3, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 50
    .line 51
    .line 52
    move-result p1

    .line 53
    if-nez p1, :cond_3

    .line 54
    .line 55
    goto :goto_1

    .line 56
    :cond_2
    const-string p1, "end"

    .line 57
    .line 58
    invoke-virtual {p3, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 59
    .line 60
    .line 61
    move-result p1

    .line 62
    if-eqz p1, :cond_6

    .line 63
    .line 64
    :cond_3
    if-eqz v1, :cond_4

    .line 65
    .line 66
    sget-object p0, Landroid/text/Layout$Alignment;->ALIGN_NORMAL:Landroid/text/Layout$Alignment;

    .line 67
    .line 68
    return-object p0

    .line 69
    :cond_4
    sget-object p0, Landroid/text/Layout$Alignment;->ALIGN_OPPOSITE:Landroid/text/Layout$Alignment;

    .line 70
    .line 71
    return-object p0

    .line 72
    :cond_5
    const-string p1, "center"

    .line 73
    .line 74
    invoke-virtual {p3, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 75
    .line 76
    .line 77
    move-result p1

    .line 78
    if-nez p1, :cond_7

    .line 79
    .line 80
    :cond_6
    :goto_1
    return-object p0

    .line 81
    :cond_7
    sget-object p0, Landroid/text/Layout$Alignment;->ALIGN_CENTER:Landroid/text/Layout$Alignment;

    .line 82
    .line 83
    return-object p0
.end method

.method private final getTextAlignmentAttr(Lcom/facebook/react/common/mapbuffer/MapBuffer;)Ljava/lang/String;
    .locals 2

    .line 1
    const/4 p0, 0x2

    .line 2
    invoke-interface {p1, p0}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->contains(I)Z

    .line 3
    .line 4
    .line 5
    move-result v0

    .line 6
    const/4 v1, 0x0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    return-object v1

    .line 10
    :cond_0
    invoke-interface {p1, p0}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getMapBuffer(I)Lcom/facebook/react/common/mapbuffer/MapBuffer;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    invoke-interface {p0}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getCount()I

    .line 15
    .line 16
    .line 17
    move-result p1

    .line 18
    if-eqz p1, :cond_1

    .line 19
    .line 20
    const/4 p1, 0x0

    .line 21
    invoke-interface {p0, p1}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getMapBuffer(I)Lcom/facebook/react/common/mapbuffer/MapBuffer;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    const/4 p1, 0x5

    .line 26
    invoke-interface {p0, p1}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getMapBuffer(I)Lcom/facebook/react/common/mapbuffer/MapBuffer;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    const/16 p1, 0xc

    .line 31
    .line 32
    invoke-interface {p0, p1}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->contains(I)Z

    .line 33
    .line 34
    .line 35
    move-result v0

    .line 36
    if-eqz v0, :cond_1

    .line 37
    .line 38
    invoke-interface {p0, p1}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getString(I)Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0

    .line 43
    :cond_1
    return-object v1
.end method

.method public static final getTextGravity(Lcom/facebook/react/common/mapbuffer/MapBuffer;Landroid/text/Spannable;)I
    .locals 5

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    sget-object v0, Lcom/facebook/react/views/text/TextLayoutManager;->INSTANCE:Lcom/facebook/react/views/text/TextLayoutManager;

    .line 8
    .line 9
    invoke-direct {v0, p0}, Lcom/facebook/react/views/text/TextLayoutManager;->getTextAlignmentAttr(Lcom/facebook/react/common/mapbuffer/MapBuffer;)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    invoke-direct {v0, p0, p1, v1}, Lcom/facebook/react/views/text/TextLayoutManager;->getTextAlignment(Lcom/facebook/react/common/mapbuffer/MapBuffer;Landroid/text/Spannable;Ljava/lang/String;)Landroid/text/Layout$Alignment;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    sget-object v0, Landroid/text/TextDirectionHeuristics;->FIRSTSTRONG_LTR:Landroid/text/TextDirectionHeuristic;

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
    invoke-interface {v0, p1, v2, v1}, Landroid/text/TextDirectionHeuristic;->isRtl(Ljava/lang/CharSequence;II)Z

    .line 25
    .line 26
    .line 27
    move-result p1

    .line 28
    sget-object v0, Lcom/facebook/react/views/text/TextLayoutManager$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 29
    .line 30
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    aget p0, v0, p0

    .line 35
    .line 36
    const/4 v0, 0x5

    .line 37
    const/4 v1, 0x3

    .line 38
    const/4 v3, 0x1

    .line 39
    if-eq p0, v3, :cond_3

    .line 40
    .line 41
    const/4 v4, 0x2

    .line 42
    if-eq p0, v4, :cond_1

    .line 43
    .line 44
    if-ne p0, v1, :cond_0

    .line 45
    .line 46
    return v3

    .line 47
    :cond_0
    invoke-static {}, Lw41;->a()V

    .line 48
    .line 49
    .line 50
    return v2

    .line 51
    :cond_1
    if-eqz p1, :cond_2

    .line 52
    .line 53
    return v1

    .line 54
    :cond_2
    return v0

    .line 55
    :cond_3
    if-eqz p1, :cond_4

    .line 56
    .line 57
    return v0

    .line 58
    :cond_4
    return v1
.end method

.method private final getTextJustificationMode(Ljava/lang/String;)I
    .locals 1

    .line 1
    sget p0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v0, 0x1a

    .line 4
    .line 5
    if-ge p0, v0, :cond_0

    .line 6
    .line 7
    const/4 p0, -0x1

    .line 8
    return p0

    .line 9
    :cond_0
    if-eqz p1, :cond_1

    .line 10
    .line 11
    const-string p0, "justified"

    .line 12
    .line 13
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    if-eqz p0, :cond_1

    .line 18
    .line 19
    const/4 p0, 0x1

    .line 20
    return p0

    .line 21
    :cond_1
    const/4 p0, 0x0

    .line 22
    return p0
.end method

.method private final getVerticalOffset(Landroid/text/Layout;Lcom/facebook/react/common/mapbuffer/ReadableMapBuffer;FLuc3;I)F
    .locals 2

    .line 1
    const/16 v0, 0x8

    .line 2
    .line 3
    invoke-virtual {p2, v0}, Lcom/facebook/react/common/mapbuffer/ReadableMapBuffer;->contains(I)Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    invoke-virtual {p2, v0}, Lcom/facebook/react/common/mapbuffer/ReadableMapBuffer;->getString(I)Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object p2

    .line 13
    goto :goto_0

    .line 14
    :cond_0
    const/4 p2, 0x0

    .line 15
    :goto_0
    const/4 v0, 0x0

    .line 16
    if-eqz p2, :cond_1

    .line 17
    .line 18
    invoke-virtual {p1}, Landroid/text/Layout;->getHeight()I

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    invoke-direct {p0, p1, p5}, Lcom/facebook/react/views/text/TextLayoutManager;->calculateLineCount(Landroid/text/Layout;I)I

    .line 23
    .line 24
    .line 25
    move-result p5

    .line 26
    invoke-direct {p0, p1, p3, p4, p5}, Lcom/facebook/react/views/text/TextLayoutManager;->calculateHeight(Landroid/text/Layout;FLuc3;I)F

    .line 27
    .line 28
    .line 29
    move-result p0

    .line 30
    int-to-float p1, v1

    .line 31
    cmpl-float p3, p1, p0

    .line 32
    .line 33
    if-gtz p3, :cond_1

    .line 34
    .line 35
    invoke-virtual {p2}, Ljava/lang/String;->hashCode()I

    .line 36
    .line 37
    .line 38
    move-result p3

    .line 39
    sparse-switch p3, :sswitch_data_0

    .line 40
    .line 41
    .line 42
    goto :goto_1

    .line 43
    :sswitch_0
    const-string p0, "auto"

    .line 44
    .line 45
    invoke-virtual {p2, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 46
    .line 47
    .line 48
    move-result p0

    .line 49
    if-nez p0, :cond_1

    .line 50
    .line 51
    goto :goto_1

    .line 52
    :sswitch_1
    const-string p0, "top"

    .line 53
    .line 54
    invoke-virtual {p2, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 55
    .line 56
    .line 57
    move-result p0

    .line 58
    if-eqz p0, :cond_2

    .line 59
    .line 60
    :cond_1
    return v0

    .line 61
    :sswitch_2
    const-string p3, "center"

    .line 62
    .line 63
    invoke-virtual {p2, p3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 64
    .line 65
    .line 66
    move-result p3

    .line 67
    if-eqz p3, :cond_2

    .line 68
    .line 69
    sub-float/2addr p0, p1

    .line 70
    const/high16 p1, 0x40000000    # 2.0f

    .line 71
    .line 72
    div-float/2addr p0, p1

    .line 73
    return p0

    .line 74
    :sswitch_3
    const-string p3, "bottom"

    .line 75
    .line 76
    invoke-virtual {p2, p3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 77
    .line 78
    .line 79
    move-result p3

    .line 80
    if-nez p3, :cond_3

    .line 81
    .line 82
    :cond_2
    :goto_1
    const-string p0, "Invalid textAlignVertical: "

    .line 83
    .line 84
    invoke-virtual {p0, p2}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 85
    .line 86
    .line 87
    move-result-object p0

    .line 88
    const-string p1, "ReactNative"

    .line 89
    .line 90
    invoke-static {p1, p0}, Lgq0;->w(Ljava/lang/String;Ljava/lang/String;)V

    .line 91
    .line 92
    .line 93
    return v0

    .line 94
    :cond_3
    sub-float/2addr p0, p1

    .line 95
    return p0

    .line 96
    nop

    .line 97
    :sswitch_data_0
    .sparse-switch
        -0x527265d5 -> :sswitch_3
        -0x514d33ab -> :sswitch_2
        0x1c155 -> :sswitch_1
        0x2dddaf -> :sswitch_0
    .end sparse-switch
.end method

.method private final isBoring(Landroid/text/Spannable;Landroid/text/TextPaint;)Landroid/text/BoringLayout$Metrics;
    .locals 1

    .line 1
    sget p0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v0, 0x21

    .line 4
    .line 5
    if-ge p0, v0, :cond_0

    .line 6
    .line 7
    invoke-static {p1, p2}, Landroid/text/BoringLayout;->isBoring(Ljava/lang/CharSequence;Landroid/text/TextPaint;)Landroid/text/BoringLayout$Metrics;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    goto :goto_0

    .line 12
    :cond_0
    sget-object p0, Landroid/text/TextDirectionHeuristics;->FIRSTSTRONG_LTR:Landroid/text/TextDirectionHeuristic;

    .line 13
    .line 14
    invoke-static {p1, p2}, Llw2;->a(Landroid/text/Spannable;Landroid/text/TextPaint;)Landroid/text/BoringLayout$Metrics;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    :goto_0
    if-eqz p0, :cond_1

    .line 19
    .line 20
    iget p1, p0, Landroid/text/BoringLayout$Metrics;->width:I

    .line 21
    .line 22
    if-ltz p1, :cond_1

    .line 23
    .line 24
    return-object p0

    .line 25
    :cond_1
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method

.method private final jsonArrayToReadableArray(Lorg/json/JSONArray;)Lcom/facebook/react/bridge/JavaOnlyArray;
    .locals 4

    .line 1
    new-instance v0, Lcom/facebook/react/bridge/JavaOnlyArray;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/bridge/JavaOnlyArray;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-virtual {p1}, Lorg/json/JSONArray;->length()I

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    const/4 v2, 0x0

    .line 11
    :goto_0
    if-ge v2, v1, :cond_0

    .line 12
    .line 13
    invoke-virtual {p1, v2}, Lorg/json/JSONArray;->get(I)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object v3

    .line 17
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    invoke-direct {p0, v0, v3}, Lcom/facebook/react/views/text/TextLayoutManager;->pushJsonValue(Lcom/facebook/react/bridge/JavaOnlyArray;Ljava/lang/Object;)V

    .line 21
    .line 22
    .line 23
    add-int/lit8 v2, v2, 0x1

    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_0
    return-object v0
.end method

.method private final jsonObjectToReadableMap(Lorg/json/JSONObject;)Lcom/facebook/react/bridge/JavaOnlyMap;
    .locals 4

    .line 1
    new-instance v0, Lcom/facebook/react/bridge/JavaOnlyMap;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/bridge/JavaOnlyMap;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-virtual {p1}, Lorg/json/JSONObject;->keys()Ljava/util/Iterator;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 11
    .line 12
    .line 13
    move-result v2

    .line 14
    if-eqz v2, :cond_0

    .line 15
    .line 16
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v2

    .line 20
    check-cast v2, Ljava/lang/String;

    .line 21
    .line 22
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    invoke-virtual {p1, v2}, Lorg/json/JSONObject;->get(Ljava/lang/String;)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v3

    .line 29
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 30
    .line 31
    .line 32
    invoke-direct {p0, v0, v2, v3}, Lcom/facebook/react/views/text/TextLayoutManager;->putJsonValue(Lcom/facebook/react/bridge/JavaOnlyMap;Ljava/lang/String;Ljava/lang/Object;)V

    .line 33
    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_0
    return-object v0
.end method

.method private final jsonStringToReadableMap(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableMap;
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    if-nez p1, :cond_0

    .line 3
    .line 4
    return-object v0

    .line 5
    :cond_0
    :try_start_0
    new-instance v1, Lorg/json/JSONObject;

    .line 6
    .line 7
    invoke-direct {v1, p1}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    invoke-direct {p0, v1}, Lcom/facebook/react/views/text/TextLayoutManager;->jsonObjectToReadableMap(Lorg/json/JSONObject;)Lcom/facebook/react/bridge/JavaOnlyMap;

    .line 11
    .line 12
    .line 13
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 14
    return-object p0

    .line 15
    :catch_0
    return-object v0
.end method

.method public static final measureLines(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/common/mapbuffer/MapBuffer;FFLcom/facebook/react/views/text/ReactTextViewManagerCallback;Lcom/facebook/react/views/text/TextEffectRegistry;)Lcom/facebook/react/bridge/WritableArray;
    .locals 11

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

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
    sget-object v0, Lcom/facebook/react/views/text/TextLayoutManager;->INSTANCE:Lcom/facebook/react/views/text/TextLayoutManager;

    .line 11
    .line 12
    sget-object v6, Luc3;->X:Luc3;

    .line 13
    .line 14
    move-object v8, v6

    .line 15
    move-object v1, p0

    .line 16
    move v2, p1

    .line 17
    move-object v3, p2

    .line 18
    move-object v4, p3

    .line 19
    move v5, p4

    .line 20
    move/from16 v7, p5

    .line 21
    .line 22
    move-object/from16 v9, p6

    .line 23
    .line 24
    move-object/from16 v10, p7

    .line 25
    .line 26
    invoke-direct/range {v0 .. v10}, Lcom/facebook/react/views/text/TextLayoutManager;->createLayoutForMeasurement(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/common/mapbuffer/MapBuffer;FLuc3;FLuc3;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;Lcom/facebook/react/views/text/TextEffectRegistry;)Landroid/text/Layout;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-virtual {p0}, Landroid/text/Layout;->getText()Ljava/lang/CharSequence;

    .line 31
    .line 32
    .line 33
    move-result-object p1

    .line 34
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    invoke-static {}, Lcom/facebook/react/uimanager/DisplayMetricsHolder;->getScreenDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 38
    .line 39
    .line 40
    move-result-object p2

    .line 41
    invoke-static {p1, p0, p2}, Lcom/facebook/react/views/text/FontMetricsUtil;->getFontMetrics(Ljava/lang/CharSequence;Landroid/text/Layout;Landroid/util/DisplayMetrics;)Lcom/facebook/react/bridge/WritableArray;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    return-object p0
.end method

.method public static final measureLines(Landroid/content/res/AssetManager;Lcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/common/mapbuffer/MapBuffer;FFLcom/facebook/react/views/text/ReactTextViewManagerCallback;Lcom/facebook/react/views/text/TextEffectRegistry;)Lcom/facebook/react/bridge/WritableArray;
    .locals 8

    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const/4 v1, 0x0

    move-object v0, p0

    move-object v2, p1

    move-object v3, p2

    move v4, p3

    move v5, p4

    move-object v6, p5

    move-object v7, p6

    .line 46
    invoke-static/range {v0 .. v7}, Lcom/facebook/react/views/text/TextLayoutManager;->measureLines(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/common/mapbuffer/MapBuffer;FFLcom/facebook/react/views/text/ReactTextViewManagerCallback;Lcom/facebook/react/views/text/TextEffectRegistry;)Lcom/facebook/react/bridge/WritableArray;

    move-result-object p0

    return-object p0
.end method

.method public static synthetic measureLines$default(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/common/mapbuffer/MapBuffer;FFLcom/facebook/react/views/text/ReactTextViewManagerCallback;Lcom/facebook/react/views/text/TextEffectRegistry;ILjava/lang/Object;)Lcom/facebook/react/bridge/WritableArray;
    .locals 9

    .line 1
    move/from16 v0, p8

    .line 2
    .line 3
    and-int/lit16 v0, v0, 0x80

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    move-object v8, v0

    .line 9
    :goto_0
    move-object v1, p0

    .line 10
    move v2, p1

    .line 11
    move-object v3, p2

    .line 12
    move-object v4, p3

    .line 13
    move v5, p4

    .line 14
    move v6, p5

    .line 15
    move-object v7, p6

    .line 16
    goto :goto_1

    .line 17
    :cond_0
    move-object/from16 v8, p7

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :goto_1
    invoke-static/range {v1 .. v8}, Lcom/facebook/react/views/text/TextLayoutManager;->measureLines(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/common/mapbuffer/MapBuffer;FFLcom/facebook/react/views/text/ReactTextViewManagerCallback;Lcom/facebook/react/views/text/TextEffectRegistry;)Lcom/facebook/react/bridge/WritableArray;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    return-object p0
.end method

.method public static synthetic measureLines$default(Landroid/content/res/AssetManager;Lcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/common/mapbuffer/MapBuffer;FFLcom/facebook/react/views/text/ReactTextViewManagerCallback;Lcom/facebook/react/views/text/TextEffectRegistry;ILjava/lang/Object;)Lcom/facebook/react/bridge/WritableArray;
    .locals 7

    and-int/lit8 p7, p7, 0x40

    if-eqz p7, :cond_0

    const/4 p6, 0x0

    :cond_0
    move-object v0, p0

    move-object v1, p1

    move-object v2, p2

    move v3, p3

    move v4, p4

    move-object v5, p5

    move-object v6, p6

    .line 25
    invoke-static/range {v0 .. v6}, Lcom/facebook/react/views/text/TextLayoutManager;->measureLines(Landroid/content/res/AssetManager;Lcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/common/mapbuffer/MapBuffer;FFLcom/facebook/react/views/text/ReactTextViewManagerCallback;Lcom/facebook/react/views/text/TextEffectRegistry;)Lcom/facebook/react/bridge/WritableArray;

    move-result-object p0

    return-object p0
.end method

.method public static final measurePreparedLayout(Lcom/facebook/react/views/text/PreparedLayout;FLuc3;FLuc3;)[F
    .locals 8

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p0}, Lcom/facebook/react/views/text/PreparedLayout;->getLayout()Landroid/text/Layout;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    invoke-virtual {v1}, Landroid/text/Layout;->getText()Ljava/lang/CharSequence;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    move-object v2, v0

    .line 22
    check-cast v2, Landroid/text/Spanned;

    .line 23
    .line 24
    invoke-virtual {p0}, Lcom/facebook/react/views/text/PreparedLayout;->getMaximumNumberOfLines()I

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    move v3, v0

    .line 29
    sget-object v0, Lcom/facebook/react/views/text/TextLayoutManager;->INSTANCE:Lcom/facebook/react/views/text/TextLayoutManager;

    .line 30
    .line 31
    invoke-direct {v0, v1, v3}, Lcom/facebook/react/views/text/TextLayoutManager;->calculateLineCount(Landroid/text/Layout;I)I

    .line 32
    .line 33
    .line 34
    move-result v4

    .line 35
    move v3, p1

    .line 36
    move v5, v4

    .line 37
    move-object v4, p2

    .line 38
    invoke-direct/range {v0 .. v5}, Lcom/facebook/react/views/text/TextLayoutManager;->calculateWidth(Landroid/text/Layout;Landroid/text/Spanned;FLuc3;I)F

    .line 39
    .line 40
    .line 41
    move-result v3

    .line 42
    move v4, v5

    .line 43
    invoke-direct {v0, v1, p3, p4, v4}, Lcom/facebook/react/views/text/TextLayoutManager;->calculateHeight(Landroid/text/Layout;FLuc3;I)F

    .line 44
    .line 45
    .line 46
    move-result p1

    .line 47
    new-instance p2, Ljava/util/ArrayList;

    .line 48
    .line 49
    invoke-direct {p2}, Ljava/util/ArrayList;-><init>()V

    .line 50
    .line 51
    .line 52
    sget-object p3, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 53
    .line 54
    invoke-virtual {p3, v3}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(F)F

    .line 55
    .line 56
    .line 57
    move-result p4

    .line 58
    invoke-static {p4}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 59
    .line 60
    .line 61
    move-result-object p4

    .line 62
    invoke-virtual {p2, p4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 63
    .line 64
    .line 65
    invoke-virtual {p3, p1}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(F)F

    .line 66
    .line 67
    .line 68
    move-result p1

    .line 69
    invoke-static {p1}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 70
    .line 71
    .line 72
    move-result-object p1

    .line 73
    invoke-virtual {p2, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 74
    .line 75
    .line 76
    new-instance v7, Lcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;

    .line 77
    .line 78
    invoke-direct {v7}, Lcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;-><init>()V

    .line 79
    .line 80
    .line 81
    const/4 p1, 0x0

    .line 82
    move v5, p1

    .line 83
    :cond_0
    :goto_0
    invoke-interface {v2}, Ljava/lang/CharSequence;->length()I

    .line 84
    .line 85
    .line 86
    move-result p3

    .line 87
    if-ge v5, p3, :cond_1

    .line 88
    .line 89
    invoke-virtual {p0}, Lcom/facebook/react/views/text/PreparedLayout;->getVerticalOffset()F

    .line 90
    .line 91
    .line 92
    move-result v6

    .line 93
    invoke-direct/range {v0 .. v7}, Lcom/facebook/react/views/text/TextLayoutManager;->nextAttachmentMetrics(Landroid/text/Layout;Landroid/text/Spanned;FIIFLcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;)I

    .line 94
    .line 95
    .line 96
    move-result v5

    .line 97
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;->getWasFound()Z

    .line 98
    .line 99
    .line 100
    move-result p3

    .line 101
    if-eqz p3, :cond_0

    .line 102
    .line 103
    sget-object p3, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 104
    .line 105
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;->getTop()F

    .line 106
    .line 107
    .line 108
    move-result p4

    .line 109
    invoke-virtual {p3, p4}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(F)F

    .line 110
    .line 111
    .line 112
    move-result p4

    .line 113
    invoke-static {p4}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 114
    .line 115
    .line 116
    move-result-object p4

    .line 117
    invoke-virtual {p2, p4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 118
    .line 119
    .line 120
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;->getLeft()F

    .line 121
    .line 122
    .line 123
    move-result p4

    .line 124
    invoke-virtual {p3, p4}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(F)F

    .line 125
    .line 126
    .line 127
    move-result p4

    .line 128
    invoke-static {p4}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 129
    .line 130
    .line 131
    move-result-object p4

    .line 132
    invoke-virtual {p2, p4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 133
    .line 134
    .line 135
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;->getWidth()F

    .line 136
    .line 137
    .line 138
    move-result p4

    .line 139
    invoke-virtual {p3, p4}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(F)F

    .line 140
    .line 141
    .line 142
    move-result p4

    .line 143
    invoke-static {p4}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 144
    .line 145
    .line 146
    move-result-object p4

    .line 147
    invoke-virtual {p2, p4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 148
    .line 149
    .line 150
    invoke-virtual {v7}, Lcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;->getHeight()F

    .line 151
    .line 152
    .line 153
    move-result p4

    .line 154
    invoke-virtual {p3, p4}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(F)F

    .line 155
    .line 156
    .line 157
    move-result p3

    .line 158
    invoke-static {p3}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 159
    .line 160
    .line 161
    move-result-object p3

    .line 162
    invoke-virtual {p2, p3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 163
    .line 164
    .line 165
    goto :goto_0

    .line 166
    :cond_1
    invoke-virtual {p2}, Ljava/util/ArrayList;->size()I

    .line 167
    .line 168
    .line 169
    move-result p0

    .line 170
    new-array p0, p0, [F

    .line 171
    .line 172
    invoke-interface {p2}, Ljava/util/Collection;->size()I

    .line 173
    .line 174
    .line 175
    move-result p3

    .line 176
    :goto_1
    if-ge p1, p3, :cond_2

    .line 177
    .line 178
    invoke-virtual {p2, p1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 179
    .line 180
    .line 181
    move-result-object p4

    .line 182
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 183
    .line 184
    .line 185
    check-cast p4, Ljava/lang/Number;

    .line 186
    .line 187
    invoke-virtual {p4}, Ljava/lang/Number;->floatValue()F

    .line 188
    .line 189
    .line 190
    move-result p4

    .line 191
    aput p4, p0, p1

    .line 192
    .line 193
    add-int/lit8 p1, p1, 0x1

    .line 194
    .line 195
    goto :goto_1

    .line 196
    :cond_2
    return-object p0
.end method

.method public static final measureText(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/common/mapbuffer/MapBuffer;FLuc3;FLuc3;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;[FLcom/facebook/react/views/text/TextEffectRegistry;)J
    .locals 11

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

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
    invoke-virtual/range {p5 .. p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual/range {p7 .. p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    sget-object v0, Lcom/facebook/react/views/text/TextLayoutManager;->INSTANCE:Lcom/facebook/react/views/text/TextLayoutManager;

    .line 17
    .line 18
    move-object v1, p0

    .line 19
    move v2, p1

    .line 20
    move-object v3, p2

    .line 21
    move-object v4, p3

    .line 22
    move v5, p4

    .line 23
    move-object/from16 v6, p5

    .line 24
    .line 25
    move/from16 v7, p6

    .line 26
    .line 27
    move-object/from16 v8, p7

    .line 28
    .line 29
    move-object/from16 v9, p8

    .line 30
    .line 31
    move-object/from16 v10, p10

    .line 32
    .line 33
    invoke-direct/range {v0 .. v10}, Lcom/facebook/react/views/text/TextLayoutManager;->createLayoutForMeasurement(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/common/mapbuffer/MapBuffer;FLuc3;FLuc3;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;Lcom/facebook/react/views/text/TextEffectRegistry;)Landroid/text/Layout;

    .line 34
    .line 35
    .line 36
    move-result-object p1

    .line 37
    const/4 p0, 0x0

    .line 38
    invoke-interface {p3, p0}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->contains(I)Z

    .line 39
    .line 40
    .line 41
    move-result p2

    .line 42
    if-eqz p2, :cond_0

    .line 43
    .line 44
    invoke-interface {p3, p0}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getInt(I)I

    .line 45
    .line 46
    .line 47
    move-result p2

    .line 48
    goto :goto_0

    .line 49
    :cond_0
    const/4 p2, -0x1

    .line 50
    :goto_0
    invoke-virtual {p1}, Landroid/text/Layout;->getText()Ljava/lang/CharSequence;

    .line 51
    .line 52
    .line 53
    move-result-object p3

    .line 54
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 55
    .line 56
    .line 57
    move-object v2, p3

    .line 58
    check-cast v2, Landroid/text/Spanned;

    .line 59
    .line 60
    invoke-direct {v0, p1, p2}, Lcom/facebook/react/views/text/TextLayoutManager;->calculateLineCount(Landroid/text/Layout;I)I

    .line 61
    .line 62
    .line 63
    move-result v5

    .line 64
    move-object v1, p1

    .line 65
    move v3, p4

    .line 66
    move-object/from16 v4, p5

    .line 67
    .line 68
    invoke-direct/range {v0 .. v5}, Lcom/facebook/react/views/text/TextLayoutManager;->calculateWidth(Landroid/text/Layout;Landroid/text/Spanned;FLuc3;I)F

    .line 69
    .line 70
    .line 71
    move-result p3

    .line 72
    move/from16 v7, p6

    .line 73
    .line 74
    move-object/from16 v8, p7

    .line 75
    .line 76
    move-object p2, v2

    .line 77
    invoke-direct {v0, p1, v7, v8, v5}, Lcom/facebook/react/views/text/TextLayoutManager;->calculateHeight(Landroid/text/Layout;FLuc3;I)F

    .line 78
    .line 79
    .line 80
    move-result v0

    .line 81
    if-eqz p9, :cond_2

    .line 82
    .line 83
    new-instance p4, Lcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;

    .line 84
    .line 85
    invoke-direct {p4}, Lcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;-><init>()V

    .line 86
    .line 87
    .line 88
    move v1, p0

    .line 89
    :cond_1
    :goto_1
    invoke-interface {p2}, Ljava/lang/CharSequence;->length()I

    .line 90
    .line 91
    .line 92
    move-result v2

    .line 93
    if-ge p0, v2, :cond_2

    .line 94
    .line 95
    sget-object v2, Lcom/facebook/react/views/text/TextLayoutManager;->INSTANCE:Lcom/facebook/react/views/text/TextLayoutManager;

    .line 96
    .line 97
    const/4 v3, 0x0

    .line 98
    move/from16 p5, p0

    .line 99
    .line 100
    move-object/from16 p7, p4

    .line 101
    .line 102
    move-object p0, v2

    .line 103
    move/from16 p6, v3

    .line 104
    .line 105
    move p4, v5

    .line 106
    invoke-direct/range {p0 .. p7}, Lcom/facebook/react/views/text/TextLayoutManager;->nextAttachmentMetrics(Landroid/text/Layout;Landroid/text/Spanned;FIIFLcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;)I

    .line 107
    .line 108
    .line 109
    move-result p0

    .line 110
    move-object/from16 p4, p7

    .line 111
    .line 112
    invoke-virtual {p4}, Lcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;->getWasFound()Z

    .line 113
    .line 114
    .line 115
    move-result v2

    .line 116
    if-eqz v2, :cond_1

    .line 117
    .line 118
    sget-object v2, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 119
    .line 120
    invoke-virtual {p4}, Lcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;->getTop()F

    .line 121
    .line 122
    .line 123
    move-result v3

    .line 124
    invoke-virtual {v2, v3}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(F)F

    .line 125
    .line 126
    .line 127
    move-result v3

    .line 128
    aput v3, p9, v1

    .line 129
    .line 130
    add-int/lit8 v3, v1, 0x1

    .line 131
    .line 132
    invoke-virtual {p4}, Lcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;->getLeft()F

    .line 133
    .line 134
    .line 135
    move-result v4

    .line 136
    invoke-virtual {v2, v4}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(F)F

    .line 137
    .line 138
    .line 139
    move-result v2

    .line 140
    aput v2, p9, v3

    .line 141
    .line 142
    add-int/lit8 v1, v1, 0x2

    .line 143
    .line 144
    goto :goto_1

    .line 145
    :cond_2
    sget-object p0, Lcom/facebook/react/uimanager/PixelUtil;->INSTANCE:Lcom/facebook/react/uimanager/PixelUtil;

    .line 146
    .line 147
    invoke-virtual {p0, p3}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(F)F

    .line 148
    .line 149
    .line 150
    move-result p1

    .line 151
    invoke-virtual {p0, v0}, Lcom/facebook/react/uimanager/PixelUtil;->pxToDp(F)F

    .line 152
    .line 153
    .line 154
    move-result p0

    .line 155
    invoke-static {p1, p0}, Lb04;->c(FF)J

    .line 156
    .line 157
    .line 158
    move-result-wide p0

    .line 159
    return-wide p0
.end method

.method public static final measureText(Landroid/content/res/AssetManager;Lcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/common/mapbuffer/MapBuffer;FLuc3;FLuc3;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;[FLcom/facebook/react/views/text/TextEffectRegistry;)J
    .locals 11

    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual/range {p6 .. p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const/4 v1, 0x0

    move-object v0, p0

    move-object v2, p1

    move-object v3, p2

    move v4, p3

    move-object v5, p4

    move/from16 v6, p5

    move-object/from16 v7, p6

    move-object/from16 v8, p7

    move-object/from16 v9, p8

    move-object/from16 v10, p9

    .line 160
    invoke-static/range {v0 .. v10}, Lcom/facebook/react/views/text/TextLayoutManager;->measureText(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/common/mapbuffer/MapBuffer;FLuc3;FLuc3;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;[FLcom/facebook/react/views/text/TextEffectRegistry;)J

    move-result-wide p0

    return-wide p0
.end method

.method public static synthetic measureText$default(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/common/mapbuffer/MapBuffer;FLuc3;FLuc3;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;[FLcom/facebook/react/views/text/TextEffectRegistry;ILjava/lang/Object;)J
    .locals 12

    .line 1
    move/from16 v0, p11

    .line 2
    .line 3
    and-int/lit16 v0, v0, 0x400

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    move-object v11, v0

    .line 9
    :goto_0
    move-object v1, p0

    .line 10
    move v2, p1

    .line 11
    move-object v3, p2

    .line 12
    move-object v4, p3

    .line 13
    move/from16 v5, p4

    .line 14
    .line 15
    move-object/from16 v6, p5

    .line 16
    .line 17
    move/from16 v7, p6

    .line 18
    .line 19
    move-object/from16 v8, p7

    .line 20
    .line 21
    move-object/from16 v9, p8

    .line 22
    .line 23
    move-object/from16 v10, p9

    .line 24
    .line 25
    goto :goto_1

    .line 26
    :cond_0
    move-object/from16 v11, p10

    .line 27
    .line 28
    goto :goto_0

    .line 29
    :goto_1
    invoke-static/range {v1 .. v11}, Lcom/facebook/react/views/text/TextLayoutManager;->measureText(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/common/mapbuffer/MapBuffer;FLuc3;FLuc3;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;[FLcom/facebook/react/views/text/TextEffectRegistry;)J

    .line 30
    .line 31
    .line 32
    move-result-wide p0

    .line 33
    return-wide p0
.end method

.method public static synthetic measureText$default(Landroid/content/res/AssetManager;Lcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/common/mapbuffer/MapBuffer;FLuc3;FLuc3;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;[FLcom/facebook/react/views/text/TextEffectRegistry;ILjava/lang/Object;)J
    .locals 11

    move/from16 v0, p10

    and-int/lit16 v0, v0, 0x200

    if-eqz v0, :cond_0

    const/4 v0, 0x0

    move-object v10, v0

    :goto_0
    move-object v1, p0

    move-object v2, p1

    move-object v3, p2

    move v4, p3

    move-object v5, p4

    move/from16 v6, p5

    move-object/from16 v7, p6

    move-object/from16 v8, p7

    move-object/from16 v9, p8

    goto :goto_1

    :cond_0
    move-object/from16 v10, p9

    goto :goto_0

    .line 34
    :goto_1
    invoke-static/range {v1 .. v10}, Lcom/facebook/react/views/text/TextLayoutManager;->measureText(Landroid/content/res/AssetManager;Lcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/common/mapbuffer/MapBuffer;FLuc3;FLuc3;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;[FLcom/facebook/react/views/text/TextEffectRegistry;)J

    move-result-wide p0

    return-wide p0
.end method

.method private final newPaintWithAttributes(Lcom/facebook/react/views/text/TextAttributeProps;Landroid/content/res/AssetManager;I)Landroid/text/TextPaint;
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
    invoke-static {}, Lcom/facebook/react/uimanager/DisplayMetricsHolder;->getScreenDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    iget v0, v0, Landroid/util/DisplayMetrics;->density:F

    .line 12
    .line 13
    iput v0, p0, Landroid/text/TextPaint;->density:F

    .line 14
    .line 15
    invoke-static {p0, p1, p2, p3}, Lcom/facebook/react/views/text/TextLayoutManager;->updateTextPaint(Landroid/text/TextPaint;Lcom/facebook/react/views/text/TextAttributeProps;Landroid/content/res/AssetManager;I)V

    .line 16
    .line 17
    .line 18
    return-object p0
.end method

.method private final nextAttachmentMetrics(Landroid/text/Layout;Landroid/text/Spanned;FIIFLcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;)I
    .locals 6

    .line 1
    invoke-interface {p2}, Ljava/lang/CharSequence;->length()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    const-class p3, Lcom/facebook/react/views/text/internal/span/TextInlineViewPlaceholderSpan;

    .line 6
    .line 7
    invoke-interface {p2, p5, p0, p3}, Landroid/text/Spanned;->nextSpanTransition(IILjava/lang/Class;)I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    invoke-interface {p2, p5, p0, p3}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p3

    .line 15
    check-cast p3, [Lcom/facebook/react/views/text/internal/span/TextInlineViewPlaceholderSpan;

    .line 16
    .line 17
    array-length p5, p3

    .line 18
    const/4 v0, 0x0

    .line 19
    if-nez p5, :cond_0

    .line 20
    .line 21
    invoke-virtual {p7, v0}, Lcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;->setWasFound(Z)V

    .line 22
    .line 23
    .line 24
    return p0

    .line 25
    :cond_0
    array-length p5, p3

    .line 26
    const/4 v1, 0x1

    .line 27
    if-ne p5, v1, :cond_1

    .line 28
    .line 29
    move p5, v1

    .line 30
    goto :goto_0

    .line 31
    :cond_1
    move p5, v0

    .line 32
    :goto_0
    invoke-static {p5}, Ldv3;->a(Z)V

    .line 33
    .line 34
    .line 35
    aget-object p3, p3, v0

    .line 36
    .line 37
    invoke-interface {p2, p3}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 38
    .line 39
    .line 40
    move-result p2

    .line 41
    invoke-virtual {p1, p2}, Landroid/text/Layout;->getLineForOffset(I)I

    .line 42
    .line 43
    .line 44
    move-result p5

    .line 45
    invoke-virtual {p1, p5}, Landroid/text/Layout;->getEllipsisCount(I)I

    .line 46
    .line 47
    .line 48
    move-result v2

    .line 49
    if-lez v2, :cond_2

    .line 50
    .line 51
    move v2, v1

    .line 52
    goto :goto_1

    .line 53
    :cond_2
    move v2, v0

    .line 54
    :goto_1
    if-gt p5, p4, :cond_7

    .line 55
    .line 56
    if-eqz v2, :cond_3

    .line 57
    .line 58
    invoke-virtual {p1, p5}, Landroid/text/Layout;->getLineStart(I)I

    .line 59
    .line 60
    .line 61
    move-result p4

    .line 62
    invoke-virtual {p1, p5}, Landroid/text/Layout;->getEllipsisStart(I)I

    .line 63
    .line 64
    .line 65
    move-result v2

    .line 66
    add-int/2addr v2, p4

    .line 67
    if-ge p2, v2, :cond_7

    .line 68
    .line 69
    :cond_3
    invoke-virtual {p3}, Lcom/facebook/react/views/text/internal/span/TextInlineViewPlaceholderSpan;->getWidth()I

    .line 70
    .line 71
    .line 72
    move-result p4

    .line 73
    int-to-float p4, p4

    .line 74
    invoke-virtual {p3}, Lcom/facebook/react/views/text/internal/span/TextInlineViewPlaceholderSpan;->getHeight()I

    .line 75
    .line 76
    .line 77
    move-result v2

    .line 78
    int-to-float v2, v2

    .line 79
    invoke-virtual {p1, p2}, Landroid/text/Layout;->isRtlCharAt(I)Z

    .line 80
    .line 81
    .line 82
    move-result v3

    .line 83
    invoke-virtual {p1, p5}, Landroid/text/Layout;->getParagraphDirection(I)I

    .line 84
    .line 85
    .line 86
    move-result v4

    .line 87
    const/4 v5, -0x1

    .line 88
    if-ne v4, v5, :cond_4

    .line 89
    .line 90
    move v0, v1

    .line 91
    :cond_4
    if-ne v0, v3, :cond_5

    .line 92
    .line 93
    invoke-virtual {p1, p2}, Landroid/text/Layout;->getPrimaryHorizontal(I)F

    .line 94
    .line 95
    .line 96
    move-result p2

    .line 97
    goto :goto_2

    .line 98
    :cond_5
    invoke-virtual {p1, p2}, Landroid/text/Layout;->getSecondaryHorizontal(I)F

    .line 99
    .line 100
    .line 101
    move-result p2

    .line 102
    :goto_2
    if-eqz v3, :cond_6

    .line 103
    .line 104
    sub-float/2addr p2, p4

    .line 105
    :cond_6
    invoke-virtual {p1, p5}, Landroid/text/Layout;->getLineBaseline(I)I

    .line 106
    .line 107
    .line 108
    move-result p1

    .line 109
    int-to-float p1, p1

    .line 110
    sub-float/2addr p1, v2

    .line 111
    invoke-virtual {p7, p1}, Lcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;->setTop(F)V

    .line 112
    .line 113
    .line 114
    invoke-virtual {p7, p2}, Lcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;->setLeft(F)V

    .line 115
    .line 116
    .line 117
    goto :goto_3

    .line 118
    :cond_7
    const/high16 p1, 0x7fc00000    # Float.NaN

    .line 119
    .line 120
    invoke-virtual {p7, p1}, Lcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;->setTop(F)V

    .line 121
    .line 122
    .line 123
    invoke-virtual {p7, p1}, Lcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;->setLeft(F)V

    .line 124
    .line 125
    .line 126
    :goto_3
    invoke-virtual {p7}, Lcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;->getTop()F

    .line 127
    .line 128
    .line 129
    move-result p1

    .line 130
    add-float/2addr p1, p6

    .line 131
    invoke-virtual {p7, p1}, Lcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;->setTop(F)V

    .line 132
    .line 133
    .line 134
    invoke-virtual {p7, v1}, Lcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;->setWasFound(Z)V

    .line 135
    .line 136
    .line 137
    invoke-virtual {p3}, Lcom/facebook/react/views/text/internal/span/TextInlineViewPlaceholderSpan;->getWidth()I

    .line 138
    .line 139
    .line 140
    move-result p1

    .line 141
    int-to-float p1, p1

    .line 142
    invoke-virtual {p7, p1}, Lcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;->setWidth(F)V

    .line 143
    .line 144
    .line 145
    invoke-virtual {p3}, Lcom/facebook/react/views/text/internal/span/TextInlineViewPlaceholderSpan;->getHeight()I

    .line 146
    .line 147
    .line 148
    move-result p1

    .line 149
    int-to-float p1, p1

    .line 150
    invoke-virtual {p7, p1}, Lcom/facebook/react/views/text/TextLayoutManager$AttachmentMetrics;->setHeight(F)V

    .line 151
    .line 152
    .line 153
    return p0
.end method

.method private final pushJsonValue(Lcom/facebook/react/bridge/JavaOnlyArray;Ljava/lang/Object;)V
    .locals 2

    .line 1
    sget-object v0, Lorg/json/JSONObject;->NULL:Ljava/lang/Object;

    .line 2
    .line 3
    invoke-static {p2, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {p1}, Lcom/facebook/react/bridge/JavaOnlyArray;->pushNull()V

    .line 10
    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    instance-of v0, p2, Ljava/lang/Boolean;

    .line 14
    .line 15
    if-eqz v0, :cond_1

    .line 16
    .line 17
    check-cast p2, Ljava/lang/Boolean;

    .line 18
    .line 19
    invoke-virtual {p2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    invoke-virtual {p1, p0}, Lcom/facebook/react/bridge/JavaOnlyArray;->pushBoolean(Z)V

    .line 24
    .line 25
    .line 26
    return-void

    .line 27
    :cond_1
    instance-of v0, p2, Ljava/lang/Number;

    .line 28
    .line 29
    if-eqz v0, :cond_2

    .line 30
    .line 31
    check-cast p2, Ljava/lang/Number;

    .line 32
    .line 33
    invoke-virtual {p2}, Ljava/lang/Number;->doubleValue()D

    .line 34
    .line 35
    .line 36
    move-result-wide v0

    .line 37
    invoke-virtual {p1, v0, v1}, Lcom/facebook/react/bridge/JavaOnlyArray;->pushDouble(D)V

    .line 38
    .line 39
    .line 40
    return-void

    .line 41
    :cond_2
    instance-of v0, p2, Ljava/lang/String;

    .line 42
    .line 43
    if-eqz v0, :cond_3

    .line 44
    .line 45
    check-cast p2, Ljava/lang/String;

    .line 46
    .line 47
    invoke-virtual {p1, p2}, Lcom/facebook/react/bridge/JavaOnlyArray;->pushString(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    return-void

    .line 51
    :cond_3
    instance-of v0, p2, Lorg/json/JSONObject;

    .line 52
    .line 53
    if-eqz v0, :cond_4

    .line 54
    .line 55
    check-cast p2, Lorg/json/JSONObject;

    .line 56
    .line 57
    invoke-direct {p0, p2}, Lcom/facebook/react/views/text/TextLayoutManager;->jsonObjectToReadableMap(Lorg/json/JSONObject;)Lcom/facebook/react/bridge/JavaOnlyMap;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    invoke-virtual {p1, p0}, Lcom/facebook/react/bridge/JavaOnlyArray;->pushMap(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 62
    .line 63
    .line 64
    return-void

    .line 65
    :cond_4
    instance-of v0, p2, Lorg/json/JSONArray;

    .line 66
    .line 67
    if-eqz v0, :cond_5

    .line 68
    .line 69
    check-cast p2, Lorg/json/JSONArray;

    .line 70
    .line 71
    invoke-direct {p0, p2}, Lcom/facebook/react/views/text/TextLayoutManager;->jsonArrayToReadableArray(Lorg/json/JSONArray;)Lcom/facebook/react/bridge/JavaOnlyArray;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    invoke-virtual {p1, p0}, Lcom/facebook/react/bridge/JavaOnlyArray;->pushArray(Lcom/facebook/react/bridge/ReadableArray;)V

    .line 76
    .line 77
    .line 78
    return-void

    .line 79
    :cond_5
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 80
    .line 81
    .line 82
    move-result-object p0

    .line 83
    invoke-virtual {p0}, Ljava/lang/Class;->getName()Ljava/lang/String;

    .line 84
    .line 85
    .line 86
    move-result-object p0

    .line 87
    const-string p1, "Unsupported text effect prop type: "

    .line 88
    .line 89
    invoke-virtual {p1, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 90
    .line 91
    .line 92
    move-result-object p0

    .line 93
    const-string p1, "ReactNative"

    .line 94
    .line 95
    invoke-static {p1, p0}, Lgq0;->w(Ljava/lang/String;Ljava/lang/String;)V

    .line 96
    .line 97
    .line 98
    return-void
.end method

.method private final putJsonValue(Lcom/facebook/react/bridge/JavaOnlyMap;Ljava/lang/String;Ljava/lang/Object;)V
    .locals 2

    .line 1
    sget-object v0, Lorg/json/JSONObject;->NULL:Ljava/lang/Object;

    .line 2
    .line 3
    invoke-static {p3, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {p1, p2}, Lcom/facebook/react/bridge/JavaOnlyMap;->putNull(Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    return-void

    .line 13
    :cond_0
    instance-of v0, p3, Ljava/lang/Boolean;

    .line 14
    .line 15
    if-eqz v0, :cond_1

    .line 16
    .line 17
    check-cast p3, Ljava/lang/Boolean;

    .line 18
    .line 19
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    invoke-virtual {p1, p2, p0}, Lcom/facebook/react/bridge/JavaOnlyMap;->putBoolean(Ljava/lang/String;Z)V

    .line 24
    .line 25
    .line 26
    return-void

    .line 27
    :cond_1
    instance-of v0, p3, Ljava/lang/Number;

    .line 28
    .line 29
    if-eqz v0, :cond_2

    .line 30
    .line 31
    check-cast p3, Ljava/lang/Number;

    .line 32
    .line 33
    invoke-virtual {p3}, Ljava/lang/Number;->doubleValue()D

    .line 34
    .line 35
    .line 36
    move-result-wide v0

    .line 37
    invoke-virtual {p1, p2, v0, v1}, Lcom/facebook/react/bridge/JavaOnlyMap;->putDouble(Ljava/lang/String;D)V

    .line 38
    .line 39
    .line 40
    return-void

    .line 41
    :cond_2
    instance-of v0, p3, Ljava/lang/String;

    .line 42
    .line 43
    if-eqz v0, :cond_3

    .line 44
    .line 45
    check-cast p3, Ljava/lang/String;

    .line 46
    .line 47
    invoke-virtual {p1, p2, p3}, Lcom/facebook/react/bridge/JavaOnlyMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    return-void

    .line 51
    :cond_3
    instance-of v0, p3, Lorg/json/JSONObject;

    .line 52
    .line 53
    if-eqz v0, :cond_4

    .line 54
    .line 55
    check-cast p3, Lorg/json/JSONObject;

    .line 56
    .line 57
    invoke-direct {p0, p3}, Lcom/facebook/react/views/text/TextLayoutManager;->jsonObjectToReadableMap(Lorg/json/JSONObject;)Lcom/facebook/react/bridge/JavaOnlyMap;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    invoke-virtual {p1, p2, p0}, Lcom/facebook/react/bridge/JavaOnlyMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 62
    .line 63
    .line 64
    return-void

    .line 65
    :cond_4
    instance-of v0, p3, Lorg/json/JSONArray;

    .line 66
    .line 67
    if-eqz v0, :cond_5

    .line 68
    .line 69
    check-cast p3, Lorg/json/JSONArray;

    .line 70
    .line 71
    invoke-direct {p0, p3}, Lcom/facebook/react/views/text/TextLayoutManager;->jsonArrayToReadableArray(Lorg/json/JSONArray;)Lcom/facebook/react/bridge/JavaOnlyArray;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    invoke-virtual {p1, p2, p0}, Lcom/facebook/react/bridge/JavaOnlyMap;->putArray(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 76
    .line 77
    .line 78
    return-void

    .line 79
    :cond_5
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 80
    .line 81
    .line 82
    move-result-object p0

    .line 83
    invoke-virtual {p0}, Ljava/lang/Class;->getName()Ljava/lang/String;

    .line 84
    .line 85
    .line 86
    move-result-object p0

    .line 87
    new-instance p1, Ljava/lang/StringBuilder;

    .line 88
    .line 89
    const-string p3, "Unsupported text effect prop type for key "

    .line 90
    .line 91
    invoke-direct {p1, p3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 92
    .line 93
    .line 94
    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 95
    .line 96
    .line 97
    const-string p2, ": "

    .line 98
    .line 99
    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 100
    .line 101
    .line 102
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 103
    .line 104
    .line 105
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 106
    .line 107
    .line 108
    move-result-object p0

    .line 109
    const-string p1, "ReactNative"

    .line 110
    .line 111
    invoke-static {p1, p0}, Lgq0;->w(Ljava/lang/String;Ljava/lang/String;)V

    .line 112
    .line 113
    .line 114
    return-void
.end method

.method public static final resetTextPaint(Landroid/text/TextPaint;F)V
    .locals 2

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    invoke-virtual {p0, v0}, Landroid/graphics/Paint;->setTypeface(Landroid/graphics/Typeface;)Landroid/graphics/Typeface;

    .line 6
    .line 7
    .line 8
    invoke-virtual {p0, p1}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 9
    .line 10
    .line 11
    const/4 p1, 0x0

    .line 12
    invoke-virtual {p0, p1}, Landroid/graphics/Paint;->setLetterSpacing(F)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {p0, v0}, Landroid/graphics/Paint;->setFontFeatureSettings(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    const/4 v1, 0x0

    .line 19
    invoke-virtual {p0, v1}, Landroid/graphics/Paint;->setFakeBoldText(Z)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {p0, p1}, Landroid/graphics/Paint;->setTextSkewX(F)V

    .line 23
    .line 24
    .line 25
    invoke-virtual {p0, v1}, Landroid/graphics/Paint;->setSubpixelText(Z)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {p0, v1}, Landroid/graphics/Paint;->setLinearText(Z)V

    .line 29
    .line 30
    .line 31
    sget-object p1, Lcom/facebook/react/views/text/ReactTypefaceUtils;->INSTANCE:Lcom/facebook/react/views/text/ReactTypefaceUtils;

    .line 32
    .line 33
    invoke-virtual {p1, p0, v0}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->applyFontVariationSettings$ReactAndroid(Landroid/graphics/Paint;Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    return-void
.end method

.method private final scratchPaintWithAttributes(Lcom/facebook/react/views/text/TextAttributeProps;Landroid/content/res/AssetManager;I)Landroid/text/TextPaint;
    .locals 1

    .line 1
    sget-object p0, Lcom/facebook/react/views/text/TextLayoutManager;->textPaintInstance:Ljava/lang/ThreadLocal;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/ThreadLocal;->get()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    check-cast p0, Landroid/text/TextPaint;

    .line 10
    .line 11
    const/high16 v0, 0x41400000    # 12.0f

    .line 12
    .line 13
    invoke-static {p0, v0}, Lcom/facebook/react/views/text/TextLayoutManager;->resetTextPaint(Landroid/text/TextPaint;F)V

    .line 14
    .line 15
    .line 16
    invoke-static {p0, p1, p2, p3}, Lcom/facebook/react/views/text/TextLayoutManager;->updateTextPaint(Landroid/text/TextPaint;Lcom/facebook/react/views/text/TextAttributeProps;Landroid/content/res/AssetManager;I)V

    .line 17
    .line 18
    .line 19
    return-object p0

    .line 20
    :cond_0
    const-string p0, "Required value was null."

    .line 21
    .line 22
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0
.end method

.method private final setShiftDrawingOffsetForStartOverhang(Landroid/text/StaticLayout$Builder;Z)Landroid/text/StaticLayout$Builder;
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    :try_start_0
    invoke-direct {p0}, Lcom/facebook/react/views/text/TextLayoutManager;->getSetShiftDrawingOffsetForStartOverhangMethod()Ljava/lang/reflect/Method;

    .line 3
    .line 4
    .line 5
    move-result-object p0

    .line 6
    if-eqz p0, :cond_0

    .line 7
    .line 8
    invoke-static {p2}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 9
    .line 10
    .line 11
    move-result-object p2

    .line 12
    filled-new-array {p2}, [Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p2

    .line 16
    invoke-virtual {p0, p1, p2}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    goto :goto_0

    .line 21
    :cond_0
    move-object p0, v0

    .line 22
    :goto_0
    instance-of p1, p0, Landroid/text/StaticLayout$Builder;

    .line 23
    .line 24
    if-eqz p1, :cond_1

    .line 25
    .line 26
    check-cast p0, Landroid/text/StaticLayout$Builder;
    :try_end_0
    .catch Ljava/lang/ReflectiveOperationException; {:try_start_0 .. :try_end_0} :catch_0

    .line 27
    .line 28
    return-object p0

    .line 29
    :catch_0
    :cond_1
    return-object v0
.end method

.method private static final setShiftDrawingOffsetForStartOverhangMethod_delegate$lambda$0()Ljava/lang/reflect/Method;
    .locals 3

    .line 1
    :try_start_0
    const-class v0, Landroid/text/StaticLayout$Builder;

    .line 2
    .line 3
    const-string v1, "setShiftDrawingOffsetForStartOverhang"

    .line 4
    .line 5
    sget-object v2, Ljava/lang/Boolean;->TYPE:Ljava/lang/Class;

    .line 6
    .line 7
    filled-new-array {v2}, [Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    invoke-virtual {v0, v1, v2}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 12
    .line 13
    .line 14
    move-result-object v0
    :try_end_0
    .catch Ljava/lang/ReflectiveOperationException; {:try_start_0 .. :try_end_0} :catch_0

    .line 15
    return-object v0

    .line 16
    :catch_0
    const/4 v0, 0x0

    .line 17
    return-object v0
.end method

.method private final setUseBoundsForWidth(Landroid/text/StaticLayout$Builder;Z)Landroid/text/StaticLayout$Builder;
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    :try_start_0
    invoke-direct {p0}, Lcom/facebook/react/views/text/TextLayoutManager;->getSetUseBoundsForWidthMethod()Ljava/lang/reflect/Method;

    .line 3
    .line 4
    .line 5
    move-result-object p0

    .line 6
    if-eqz p0, :cond_0

    .line 7
    .line 8
    invoke-static {p2}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 9
    .line 10
    .line 11
    move-result-object p2

    .line 12
    filled-new-array {p2}, [Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p2

    .line 16
    invoke-virtual {p0, p1, p2}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    goto :goto_0

    .line 21
    :cond_0
    move-object p0, v0

    .line 22
    :goto_0
    instance-of p1, p0, Landroid/text/StaticLayout$Builder;

    .line 23
    .line 24
    if-eqz p1, :cond_1

    .line 25
    .line 26
    check-cast p0, Landroid/text/StaticLayout$Builder;
    :try_end_0
    .catch Ljava/lang/ReflectiveOperationException; {:try_start_0 .. :try_end_0} :catch_0

    .line 27
    .line 28
    return-object p0

    .line 29
    :catch_0
    :cond_1
    return-object v0
.end method

.method private static final setUseBoundsForWidthMethod_delegate$lambda$0()Ljava/lang/reflect/Method;
    .locals 3

    .line 1
    :try_start_0
    const-class v0, Landroid/text/StaticLayout$Builder;

    .line 2
    .line 3
    const-string v1, "setUseBoundsForWidth"

    .line 4
    .line 5
    sget-object v2, Ljava/lang/Boolean;->TYPE:Ljava/lang/Class;

    .line 6
    .line 7
    filled-new-array {v2}, [Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    invoke-virtual {v0, v1, v2}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 12
    .line 13
    .line 14
    move-result-object v0
    :try_end_0
    .catch Ljava/lang/ReflectiveOperationException; {:try_start_0 .. :try_end_0} :catch_0

    .line 15
    return-object v0

    .line 16
    :catch_0
    const/4 v0, 0x0

    .line 17
    return-object v0
.end method

.method public static final updateTextPaint(Landroid/text/TextPaint;Lcom/facebook/react/views/text/TextAttributeProps;Landroid/content/res/AssetManager;I)V
    .locals 5

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p1}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontSize()I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    const/4 v1, -0x1

    .line 15
    if-eq v0, v1, :cond_0

    .line 16
    .line 17
    invoke-virtual {p1}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontSize()I

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    int-to-float v0, v0

    .line 22
    invoke-virtual {p0, v0}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 23
    .line 24
    .line 25
    :cond_0
    invoke-virtual {p1}, Lcom/facebook/react/views/text/TextAttributeProps;->isLetterSpacingSet$ReactAndroid()Z

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    if-eqz v0, :cond_1

    .line 30
    .line 31
    invoke-virtual {p1}, Lcom/facebook/react/views/text/TextAttributeProps;->getLetterSpacing()F

    .line 32
    .line 33
    .line 34
    move-result v0

    .line 35
    invoke-virtual {p0, v0}, Landroid/graphics/Paint;->setLetterSpacing(F)V

    .line 36
    .line 37
    .line 38
    :cond_1
    invoke-virtual {p1}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontStyle()I

    .line 39
    .line 40
    .line 41
    move-result v0

    .line 42
    const/4 v2, 0x0

    .line 43
    if-ne v0, v1, :cond_2

    .line 44
    .line 45
    invoke-virtual {p1}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontWeight()I

    .line 46
    .line 47
    .line 48
    move-result v0

    .line 49
    if-ne v0, v1, :cond_2

    .line 50
    .line 51
    invoke-virtual {p1}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontFeatureSettings()Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object v0

    .line 55
    if-nez v0, :cond_2

    .line 56
    .line 57
    invoke-virtual {p1}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontVariationSettings()Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object v0

    .line 61
    if-nez v0, :cond_2

    .line 62
    .line 63
    invoke-virtual {p1}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontFamily()Ljava/lang/String;

    .line 64
    .line 65
    .line 66
    move-result-object v0

    .line 67
    if-nez v0, :cond_2

    .line 68
    .line 69
    invoke-static {v2, p3}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->applyFontWeightAdjustment(Landroid/graphics/Typeface;I)Landroid/graphics/Typeface;

    .line 70
    .line 71
    .line 72
    move-result-object p2

    .line 73
    if-eqz p2, :cond_6

    .line 74
    .line 75
    invoke-virtual {p0, p2}, Landroid/graphics/Paint;->setTypeface(Landroid/graphics/Typeface;)Landroid/graphics/Typeface;

    .line 76
    .line 77
    .line 78
    goto :goto_2

    .line 79
    :cond_2
    invoke-virtual {p1}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontStyle()I

    .line 80
    .line 81
    .line 82
    move-result v0

    .line 83
    invoke-virtual {p1}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontWeight()I

    .line 84
    .line 85
    .line 86
    move-result v3

    .line 87
    invoke-virtual {p1}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontFamily()Ljava/lang/String;

    .line 88
    .line 89
    .line 90
    move-result-object v4

    .line 91
    invoke-static {v2, v0, v3, v4, p2}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->applyStyles(Landroid/graphics/Typeface;IILjava/lang/String;Landroid/content/res/AssetManager;)Landroid/graphics/Typeface;

    .line 92
    .line 93
    .line 94
    move-result-object p2

    .line 95
    invoke-static {p2, p3}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->applyFontWeightAdjustment(Landroid/graphics/Typeface;I)Landroid/graphics/Typeface;

    .line 96
    .line 97
    .line 98
    move-result-object p3

    .line 99
    invoke-virtual {p0, p3}, Landroid/graphics/Paint;->setTypeface(Landroid/graphics/Typeface;)Landroid/graphics/Typeface;

    .line 100
    .line 101
    .line 102
    invoke-virtual {p1}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontStyle()I

    .line 103
    .line 104
    .line 105
    move-result p3

    .line 106
    const/4 v0, 0x1

    .line 107
    if-eq p3, v1, :cond_5

    .line 108
    .line 109
    invoke-virtual {p1}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontStyle()I

    .line 110
    .line 111
    .line 112
    move-result p3

    .line 113
    invoke-virtual {p2}, Landroid/graphics/Typeface;->getStyle()I

    .line 114
    .line 115
    .line 116
    move-result v1

    .line 117
    if-eq p3, v1, :cond_5

    .line 118
    .line 119
    invoke-virtual {p1}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontStyle()I

    .line 120
    .line 121
    .line 122
    move-result p3

    .line 123
    invoke-virtual {p2}, Landroid/graphics/Typeface;->getStyle()I

    .line 124
    .line 125
    .line 126
    move-result p2

    .line 127
    not-int p2, p2

    .line 128
    and-int/2addr p3, p2

    .line 129
    and-int/lit8 p2, p3, 0x1

    .line 130
    .line 131
    if-eqz p2, :cond_3

    .line 132
    .line 133
    move p2, v0

    .line 134
    goto :goto_0

    .line 135
    :cond_3
    const/4 p2, 0x0

    .line 136
    :goto_0
    invoke-virtual {p0, p2}, Landroid/graphics/Paint;->setFakeBoldText(Z)V

    .line 137
    .line 138
    .line 139
    and-int/lit8 p3, p3, 0x2

    .line 140
    .line 141
    if-eqz p3, :cond_4

    .line 142
    .line 143
    const/high16 p2, -0x41800000    # -0.25f

    .line 144
    .line 145
    goto :goto_1

    .line 146
    :cond_4
    const/4 p2, 0x0

    .line 147
    :goto_1
    invoke-virtual {p0, p2}, Landroid/graphics/Paint;->setTextSkewX(F)V

    .line 148
    .line 149
    .line 150
    :cond_5
    invoke-virtual {p0, v0}, Landroid/graphics/Paint;->setSubpixelText(Z)V

    .line 151
    .line 152
    .line 153
    invoke-virtual {p0, v0}, Landroid/graphics/Paint;->setLinearText(Z)V

    .line 154
    .line 155
    .line 156
    :cond_6
    :goto_2
    invoke-virtual {p1}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontFeatureSettings()Ljava/lang/String;

    .line 157
    .line 158
    .line 159
    move-result-object p2

    .line 160
    invoke-virtual {p0, p2}, Landroid/graphics/Paint;->setFontFeatureSettings(Ljava/lang/String;)V

    .line 161
    .line 162
    .line 163
    sget-object p2, Lcom/facebook/react/views/text/ReactTypefaceUtils;->INSTANCE:Lcom/facebook/react/views/text/ReactTypefaceUtils;

    .line 164
    .line 165
    invoke-virtual {p1}, Lcom/facebook/react/views/text/TextAttributeProps;->getFontVariationSettings()Ljava/lang/String;

    .line 166
    .line 167
    .line 168
    move-result-object p1

    .line 169
    invoke-virtual {p2, p0, p1}, Lcom/facebook/react/views/text/ReactTypefaceUtils;->applyFontVariationSettings$ReactAndroid(Landroid/graphics/Paint;Ljava/lang/String;)V

    .line 170
    .line 171
    .line 172
    return-void
.end method


# virtual methods
.method public final adjustLayoutForRtlRightOverhang$ReactAndroid(Landroid/text/Layout;ILkotlin/jvm/functions/Function1;)Landroid/text/Layout;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/text/Layout;",
            "I",
            "Lkotlin/jvm/functions/Function1;",
            ")",
            "Landroid/text/Layout;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0, p1}, Lcom/facebook/react/views/text/TextLayoutManager;->getRtlRightOverhang$ReactAndroid(Landroid/text/Layout;)I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    const/4 v0, 0x1

    .line 12
    if-gt v0, p0, :cond_0

    .line 13
    .line 14
    if-ge p0, p2, :cond_0

    .line 15
    .line 16
    sub-int/2addr p2, p0

    .line 17
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    invoke-interface {p3, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    check-cast p0, Landroid/text/Layout;

    .line 26
    .line 27
    return-object p0

    .line 28
    :cond_0
    return-object p1
.end method

.method public final createLayout$ReactAndroid(Landroid/text/Spannable;Landroid/text/BoringLayout$Metrics;FLuc3;ZIIIILandroid/text/Layout$Alignment;ILandroid/text/TextUtils$TruncateAt;ILandroid/text/TextPaint;)Landroid/text/Layout;
    .locals 18

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v6, p2

    .line 4
    .line 5
    move/from16 v0, p3

    .line 6
    .line 7
    move-object/from16 v2, p4

    .line 8
    .line 9
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    invoke-virtual/range {p10 .. p10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    invoke-virtual/range {p14 .. p14}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    sget-object v3, Luc3;->X:Luc3;

    .line 22
    .line 23
    if-eqz v6, :cond_2

    .line 24
    .line 25
    sget-object v4, Luc3;->W:Luc3;

    .line 26
    .line 27
    if-eq v2, v4, :cond_0

    .line 28
    .line 29
    iget v4, v6, Landroid/text/BoringLayout$Metrics;->width:I

    .line 30
    .line 31
    invoke-direct {v1, v0}, Lcom/facebook/react/views/text/TextLayoutManager;->floorPixelWidth(F)I

    .line 32
    .line 33
    .line 34
    move-result v5

    .line 35
    if-gt v4, v5, :cond_2

    .line 36
    .line 37
    :cond_0
    if-ne v2, v3, :cond_1

    .line 38
    .line 39
    float-to-double v0, v0

    .line 40
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 41
    .line 42
    .line 43
    move-result-wide v0

    .line 44
    double-to-float v0, v0

    .line 45
    float-to-int v0, v0

    .line 46
    :goto_0
    move v2, v0

    .line 47
    goto :goto_1

    .line 48
    :cond_1
    iget v0, v6, Landroid/text/BoringLayout$Metrics;->width:I

    .line 49
    .line 50
    goto :goto_0

    .line 51
    :goto_1
    const/high16 v4, 0x3f800000    # 1.0f

    .line 52
    .line 53
    const/4 v5, 0x0

    .line 54
    move-object/from16 v0, p1

    .line 55
    .line 56
    move/from16 v7, p5

    .line 57
    .line 58
    move-object/from16 v3, p10

    .line 59
    .line 60
    move-object/from16 v1, p14

    .line 61
    .line 62
    invoke-static/range {v0 .. v7}, Landroid/text/BoringLayout;->make(Ljava/lang/CharSequence;Landroid/text/TextPaint;ILandroid/text/Layout$Alignment;FFLandroid/text/BoringLayout$Metrics;Z)Landroid/text/BoringLayout;

    .line 63
    .line 64
    .line 65
    move-result-object v0

    .line 66
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 67
    .line 68
    .line 69
    return-object v0

    .line 70
    :cond_2
    move-object/from16 v4, p1

    .line 71
    .line 72
    if-ne v2, v3, :cond_3

    .line 73
    .line 74
    float-to-double v5, v0

    .line 75
    invoke-static {v5, v6}, Ljava/lang/Math;->ceil(D)D

    .line 76
    .line 77
    .line 78
    move-result-wide v5

    .line 79
    double-to-float v0, v5

    .line 80
    float-to-int v0, v0

    .line 81
    :goto_2
    move-object/from16 v11, p14

    .line 82
    .line 83
    goto :goto_3

    .line 84
    :cond_3
    sget-object v5, Luc3;->Y:Luc3;

    .line 85
    .line 86
    if-ne v2, v5, :cond_4

    .line 87
    .line 88
    if-eqz p2, :cond_4

    .line 89
    .line 90
    invoke-direct {v1, v0}, Lcom/facebook/react/views/text/TextLayoutManager;->floorPixelWidth(F)I

    .line 91
    .line 92
    .line 93
    move-result v0

    .line 94
    goto :goto_2

    .line 95
    :cond_4
    move-object/from16 v11, p14

    .line 96
    .line 97
    invoke-static {v4, v11}, Landroid/text/Layout;->getDesiredWidth(Ljava/lang/CharSequence;Landroid/text/TextPaint;)F

    .line 98
    .line 99
    .line 100
    move-result v6

    .line 101
    float-to-double v6, v6

    .line 102
    invoke-static {v6, v7}, Ljava/lang/Math;->ceil(D)D

    .line 103
    .line 104
    .line 105
    move-result-wide v6

    .line 106
    double-to-float v6, v6

    .line 107
    float-to-int v6, v6

    .line 108
    if-ne v2, v5, :cond_5

    .line 109
    .line 110
    invoke-direct {v1, v0}, Lcom/facebook/react/views/text/TextLayoutManager;->floorPixelWidth(F)I

    .line 111
    .line 112
    .line 113
    move-result v0

    .line 114
    invoke-static {v6, v0}, Ljava/lang/Math;->min(II)I

    .line 115
    .line 116
    .line 117
    move-result v0

    .line 118
    goto :goto_3

    .line 119
    :cond_5
    move v0, v6

    .line 120
    :goto_3
    const/4 v5, 0x0

    .line 121
    if-ne v2, v3, :cond_6

    .line 122
    .line 123
    sget-object v2, Landroid/text/TextDirectionHeuristics;->ANYRTL_LTR:Landroid/text/TextDirectionHeuristic;

    .line 124
    .line 125
    invoke-interface {v4}, Ljava/lang/CharSequence;->length()I

    .line 126
    .line 127
    .line 128
    move-result v3

    .line 129
    invoke-interface {v2, v4, v5, v3}, Landroid/text/TextDirectionHeuristic;->isRtl(Ljava/lang/CharSequence;II)Z

    .line 130
    .line 131
    .line 132
    move-result v2

    .line 133
    if-eqz v2, :cond_6

    .line 134
    .line 135
    const/4 v5, 0x1

    .line 136
    :cond_6
    move v12, v5

    .line 137
    const/16 v16, 0x2000

    .line 138
    .line 139
    const/16 v17, 0x0

    .line 140
    .line 141
    const/4 v15, 0x0

    .line 142
    move/from16 v5, p6

    .line 143
    .line 144
    move/from16 v6, p7

    .line 145
    .line 146
    move/from16 v7, p8

    .line 147
    .line 148
    move/from16 v8, p9

    .line 149
    .line 150
    move-object/from16 v9, p10

    .line 151
    .line 152
    move/from16 v10, p11

    .line 153
    .line 154
    move v3, v0

    .line 155
    move-object v2, v4

    .line 156
    move-object v13, v11

    .line 157
    move v14, v12

    .line 158
    move/from16 v4, p5

    .line 159
    .line 160
    move-object/from16 v11, p12

    .line 161
    .line 162
    move/from16 v12, p13

    .line 163
    .line 164
    invoke-static/range {v1 .. v17}, Lcom/facebook/react/views/text/TextLayoutManager;->buildLayout$default(Lcom/facebook/react/views/text/TextLayoutManager;Landroid/text/Spannable;IZIIIILandroid/text/Layout$Alignment;ILandroid/text/TextUtils$TruncateAt;ILandroid/text/TextPaint;ZZILjava/lang/Object;)Landroid/text/Layout;

    .line 165
    .line 166
    .line 167
    move-result-object v15

    .line 168
    move v2, v3

    .line 169
    move v12, v14

    .line 170
    if-eqz v12, :cond_8

    .line 171
    .line 172
    invoke-virtual {v1, v15}, Lcom/facebook/react/views/text/TextLayoutManager;->hasMixedParagraphDirections$ReactAndroid(Landroid/text/Layout;)Z

    .line 173
    .line 174
    .line 175
    move-result v0

    .line 176
    if-eqz v0, :cond_7

    .line 177
    .line 178
    const/4 v14, 0x0

    .line 179
    move/from16 v3, p5

    .line 180
    .line 181
    move/from16 v4, p6

    .line 182
    .line 183
    move/from16 v5, p7

    .line 184
    .line 185
    move/from16 v6, p8

    .line 186
    .line 187
    move/from16 v7, p9

    .line 188
    .line 189
    move-object/from16 v8, p10

    .line 190
    .line 191
    move/from16 v9, p11

    .line 192
    .line 193
    move-object/from16 v10, p12

    .line 194
    .line 195
    move/from16 v11, p13

    .line 196
    .line 197
    move-object v0, v1

    .line 198
    move v13, v12

    .line 199
    move-object/from16 v1, p1

    .line 200
    .line 201
    move-object/from16 v12, p14

    .line 202
    .line 203
    invoke-direct/range {v0 .. v14}, Lcom/facebook/react/views/text/TextLayoutManager;->buildLayout(Landroid/text/Spannable;IZIIIILandroid/text/Layout$Alignment;ILandroid/text/TextUtils$TruncateAt;ILandroid/text/TextPaint;ZZ)Landroid/text/Layout;

    .line 204
    .line 205
    .line 206
    move-result-object v0

    .line 207
    return-object v0

    .line 208
    :cond_7
    move-object v13, v1

    .line 209
    move v14, v2

    .line 210
    new-instance v0, Lmw2;

    .line 211
    .line 212
    move-object/from16 v1, p1

    .line 213
    .line 214
    move/from16 v2, p5

    .line 215
    .line 216
    move/from16 v3, p6

    .line 217
    .line 218
    move/from16 v4, p7

    .line 219
    .line 220
    move/from16 v5, p8

    .line 221
    .line 222
    move/from16 v6, p9

    .line 223
    .line 224
    move-object/from16 v7, p10

    .line 225
    .line 226
    move/from16 v8, p11

    .line 227
    .line 228
    move-object/from16 v9, p12

    .line 229
    .line 230
    move/from16 v10, p13

    .line 231
    .line 232
    move-object/from16 v11, p14

    .line 233
    .line 234
    invoke-direct/range {v0 .. v12}, Lmw2;-><init>(Landroid/text/Spannable;ZIIIILandroid/text/Layout$Alignment;ILandroid/text/TextUtils$TruncateAt;ILandroid/text/TextPaint;Z)V

    .line 235
    .line 236
    .line 237
    invoke-virtual {v13, v15, v14, v0}, Lcom/facebook/react/views/text/TextLayoutManager;->adjustLayoutForRtlRightOverhang$ReactAndroid(Landroid/text/Layout;ILkotlin/jvm/functions/Function1;)Landroid/text/Layout;

    .line 238
    .line 239
    .line 240
    move-result-object v0

    .line 241
    return-object v0

    .line 242
    :cond_8
    return-object v15
.end method

.method public final deleteCachedSpannableForTag(I)V
    .locals 0

    .line 1
    sget-object p0, Lcom/facebook/react/views/text/TextLayoutManager;->tagToSpannableCache:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    invoke-virtual {p0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final getOrCreateSpannableForText(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;)Landroid/text/Spannable;
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const/4 v5, 0x0

    .line 8
    move-object v0, p0

    .line 9
    move-object v1, p1

    .line 10
    move v2, p2

    .line 11
    move-object v3, p3

    .line 12
    move-object v4, p4

    .line 13
    invoke-virtual/range {v0 .. v5}, Lcom/facebook/react/views/text/TextLayoutManager;->getOrCreateSpannableForText$ReactAndroid(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;Lcom/facebook/react/views/text/TextEffectRegistry;)Landroid/text/Spannable;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public final getOrCreateSpannableForText(Landroid/content/res/AssetManager;Lcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;)Landroid/text/Spannable;
    .locals 1

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const/4 v0, 0x0

    .line 18
    invoke-virtual {p0, p1, p2, p3, v0}, Lcom/facebook/react/views/text/TextLayoutManager;->getOrCreateSpannableForText$ReactAndroid(Landroid/content/res/AssetManager;Lcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;Lcom/facebook/react/views/text/TextEffectRegistry;)Landroid/text/Spannable;

    move-result-object p0

    return-object p0
.end method

.method public final getOrCreateSpannableForText$ReactAndroid(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;Lcom/facebook/react/views/text/TextEffectRegistry;)Landroid/text/Spannable;
    .locals 8

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const/4 v0, 0x3

    .line 8
    invoke-interface {p3, v0}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->contains(I)Z

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    if-eqz v1, :cond_1

    .line 13
    .line 14
    invoke-interface {p3, v0}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getInt(I)I

    .line 15
    .line 16
    .line 17
    move-result p0

    .line 18
    sget-object p1, Lcom/facebook/react/views/text/TextLayoutManager;->tagToSpannableCache:Ljava/util/concurrent/ConcurrentHashMap;

    .line 19
    .line 20
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    invoke-virtual {p1, p0}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    if-eqz p0, :cond_0

    .line 29
    .line 30
    check-cast p0, Landroid/text/Spannable;

    .line 31
    .line 32
    return-object p0

    .line 33
    :cond_0
    const-string p0, "Required value was null."

    .line 34
    .line 35
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    const/4 p0, 0x0

    .line 39
    return-object p0

    .line 40
    :cond_1
    const/4 v0, 0x2

    .line 41
    invoke-interface {p3, v0}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getMapBuffer(I)Lcom/facebook/react/common/mapbuffer/MapBuffer;

    .line 42
    .line 43
    .line 44
    move-result-object v4

    .line 45
    const/4 v6, 0x0

    .line 46
    move-object v1, p0

    .line 47
    move-object v2, p1

    .line 48
    move v3, p2

    .line 49
    move-object v5, p4

    .line 50
    move-object v7, p5

    .line 51
    invoke-direct/range {v1 .. v7}, Lcom/facebook/react/views/text/TextLayoutManager;->createSpannableFromAttributedString(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;[ILcom/facebook/react/views/text/TextEffectRegistry;)Landroid/text/Spannable;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    return-object p0
.end method

.method public final getOrCreateSpannableForText$ReactAndroid(Landroid/content/res/AssetManager;Lcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;Lcom/facebook/react/views/text/TextEffectRegistry;)Landroid/text/Spannable;
    .locals 6

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const/4 v2, 0x0

    move-object v0, p0

    move-object v1, p1

    move-object v3, p2

    move-object v4, p3

    move-object v5, p4

    .line 56
    invoke-virtual/range {v0 .. v5}, Lcom/facebook/react/views/text/TextLayoutManager;->getOrCreateSpannableForText$ReactAndroid(Landroid/content/res/AssetManager;ILcom/facebook/react/common/mapbuffer/MapBuffer;Lcom/facebook/react/views/text/ReactTextViewManagerCallback;Lcom/facebook/react/views/text/TextEffectRegistry;)Landroid/text/Spannable;

    move-result-object p0

    return-object p0
.end method

.method public final getRtlRightOverhang$ReactAndroid(Landroid/text/Layout;)I
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 5
    .line 6
    const/16 v1, 0x23

    .line 7
    .line 8
    const/4 v2, 0x0

    .line 9
    if-lt v0, v1, :cond_5

    .line 10
    .line 11
    invoke-virtual {p1}, Landroid/text/Layout;->getLineCount()I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-eqz v0, :cond_5

    .line 16
    .line 17
    invoke-virtual {p1}, Landroid/text/Layout;->getLineCount()I

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    invoke-static {v2, v0}, Lhw3;->i(II)Lof1;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    instance-of v1, v0, Ljava/util/Collection;

    .line 26
    .line 27
    if-eqz v1, :cond_0

    .line 28
    .line 29
    move-object v1, v0

    .line 30
    check-cast v1, Ljava/util/Collection;

    .line 31
    .line 32
    invoke-interface {v1}, Ljava/util/Collection;->isEmpty()Z

    .line 33
    .line 34
    .line 35
    move-result v1

    .line 36
    if-nez v1, :cond_2

    .line 37
    .line 38
    :cond_0
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 39
    .line 40
    .line 41
    move-result-object v0

    .line 42
    :cond_1
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 43
    .line 44
    .line 45
    move-result v1

    .line 46
    if-eqz v1, :cond_2

    .line 47
    .line 48
    move-object v1, v0

    .line 49
    check-cast v1, Lnf1;

    .line 50
    .line 51
    invoke-virtual {v1}, Lnf1;->nextInt()I

    .line 52
    .line 53
    .line 54
    move-result v1

    .line 55
    invoke-virtual {p1, v1}, Landroid/text/Layout;->getParagraphDirection(I)I

    .line 56
    .line 57
    .line 58
    move-result v1

    .line 59
    const/4 v3, -0x1

    .line 60
    if-eq v1, v3, :cond_1

    .line 61
    .line 62
    goto :goto_0

    .line 63
    :cond_2
    invoke-direct {p0, p1}, Lcom/facebook/react/views/text/TextLayoutManager;->computeDrawingBoundingBox(Landroid/text/Layout;)Landroid/graphics/RectF;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    if-nez p0, :cond_3

    .line 68
    .line 69
    return v2

    .line 70
    :cond_3
    iget p0, p0, Landroid/graphics/RectF;->right:F

    .line 71
    .line 72
    invoke-virtual {p1}, Landroid/text/Layout;->getWidth()I

    .line 73
    .line 74
    .line 75
    move-result p1

    .line 76
    int-to-float p1, p1

    .line 77
    sub-float/2addr p0, p1

    .line 78
    float-to-double p0, p0

    .line 79
    invoke-static {p0, p1}, Ljava/lang/Math;->ceil(D)D

    .line 80
    .line 81
    .line 82
    move-result-wide p0

    .line 83
    double-to-float p0, p0

    .line 84
    float-to-int p0, p0

    .line 85
    if-gez p0, :cond_4

    .line 86
    .line 87
    return v2

    .line 88
    :cond_4
    return p0

    .line 89
    :cond_5
    :goto_0
    return v2
.end method

.method public final hasMixedParagraphDirections$ReactAndroid(Landroid/text/Layout;)Z
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget p0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 5
    .line 6
    const/16 v0, 0x23

    .line 7
    .line 8
    const/4 v1, 0x0

    .line 9
    if-lt p0, v0, :cond_2

    .line 10
    .line 11
    invoke-virtual {p1}, Landroid/text/Layout;->getLineCount()I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    if-eqz p0, :cond_2

    .line 16
    .line 17
    invoke-virtual {p1, v1}, Landroid/text/Layout;->getParagraphDirection(I)I

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    invoke-virtual {p1}, Landroid/text/Layout;->getLineCount()I

    .line 22
    .line 23
    .line 24
    move-result v0

    .line 25
    const/4 v2, 0x1

    .line 26
    invoke-static {v2, v0}, Lhw3;->i(II)Lof1;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    instance-of v3, v0, Ljava/util/Collection;

    .line 31
    .line 32
    if-eqz v3, :cond_0

    .line 33
    .line 34
    move-object v3, v0

    .line 35
    check-cast v3, Ljava/util/Collection;

    .line 36
    .line 37
    invoke-interface {v3}, Ljava/util/Collection;->isEmpty()Z

    .line 38
    .line 39
    .line 40
    move-result v3

    .line 41
    if-eqz v3, :cond_0

    .line 42
    .line 43
    return v1

    .line 44
    :cond_0
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 45
    .line 46
    .line 47
    move-result-object v0

    .line 48
    :cond_1
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 49
    .line 50
    .line 51
    move-result v3

    .line 52
    if-eqz v3, :cond_2

    .line 53
    .line 54
    move-object v3, v0

    .line 55
    check-cast v3, Lnf1;

    .line 56
    .line 57
    invoke-virtual {v3}, Lnf1;->nextInt()I

    .line 58
    .line 59
    .line 60
    move-result v3

    .line 61
    invoke-virtual {p1, v3}, Landroid/text/Layout;->getParagraphDirection(I)I

    .line 62
    .line 63
    .line 64
    move-result v3

    .line 65
    if-eq v3, p0, :cond_1

    .line 66
    .line 67
    return v2

    .line 68
    :cond_2
    return v1
.end method

.method public final inlineViewSizeToPixels$ReactAndroid(D)I
    .locals 0

    .line 1
    invoke-static {p1, p2}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(D)F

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
    double-to-int p0, p0

    .line 11
    return p0
.end method

.method public final isRTL(Lcom/facebook/react/common/mapbuffer/MapBuffer;)Z
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x2

    .line 5
    invoke-interface {p1, p0}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->contains(I)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    const/4 v1, 0x0

    .line 10
    if-nez v0, :cond_0

    .line 11
    .line 12
    return v1

    .line 13
    :cond_0
    invoke-interface {p1, p0}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getMapBuffer(I)Lcom/facebook/react/common/mapbuffer/MapBuffer;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-interface {p0}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getCount()I

    .line 18
    .line 19
    .line 20
    move-result p1

    .line 21
    if-nez p1, :cond_1

    .line 22
    .line 23
    return v1

    .line 24
    :cond_1
    invoke-interface {p0, v1}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getMapBuffer(I)Lcom/facebook/react/common/mapbuffer/MapBuffer;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    const/4 p1, 0x5

    .line 29
    invoke-interface {p0, p1}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getMapBuffer(I)Lcom/facebook/react/common/mapbuffer/MapBuffer;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    const/16 p1, 0x17

    .line 34
    .line 35
    invoke-interface {p0, p1}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->contains(I)Z

    .line 36
    .line 37
    .line 38
    move-result v0

    .line 39
    if-nez v0, :cond_2

    .line 40
    .line 41
    return v1

    .line 42
    :cond_2
    sget-object v0, Lcom/facebook/react/views/text/TextAttributeProps;->Companion:Lcom/facebook/react/views/text/TextAttributeProps$Companion;

    .line 43
    .line 44
    invoke-interface {p0, p1}, Lcom/facebook/react/common/mapbuffer/MapBuffer;->getString(I)Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object p0

    .line 48
    invoke-virtual {v0, p0}, Lcom/facebook/react/views/text/TextAttributeProps$Companion;->getLayoutDirection(Ljava/lang/String;)I

    .line 49
    .line 50
    .line 51
    move-result p0

    .line 52
    const/4 p1, 0x1

    .line 53
    if-ne p0, p1, :cond_3

    .line 54
    .line 55
    return p1

    .line 56
    :cond_3
    return v1
.end method

.method public final longestLineWidth$ReactAndroid(Landroid/text/Layout;I)F
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x0

    .line 5
    const/4 v0, 0x0

    .line 6
    :goto_0
    if-ge v0, p2, :cond_1

    .line 7
    .line 8
    invoke-virtual {p1, v0}, Landroid/text/Layout;->getLineEnd(I)I

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    if-lez v1, :cond_0

    .line 13
    .line 14
    invoke-virtual {p1}, Landroid/text/Layout;->getText()Ljava/lang/CharSequence;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    add-int/lit8 v1, v1, -0x1

    .line 19
    .line 20
    invoke-interface {v2, v1}, Ljava/lang/CharSequence;->charAt(I)C

    .line 21
    .line 22
    .line 23
    move-result v1

    .line 24
    const/16 v2, 0xa

    .line 25
    .line 26
    if-ne v1, v2, :cond_0

    .line 27
    .line 28
    invoke-virtual {p1, v0}, Landroid/text/Layout;->getLineMax(I)F

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    goto :goto_1

    .line 33
    :cond_0
    invoke-virtual {p1, v0}, Landroid/text/Layout;->getLineWidth(I)F

    .line 34
    .line 35
    .line 36
    move-result v1

    .line 37
    :goto_1
    invoke-static {p0, v1}, Ljava/lang/Math;->max(FF)F

    .line 38
    .line 39
    .line 40
    move-result p0

    .line 41
    add-int/lit8 v0, v0, 0x1

    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_1
    return p0
.end method

.method public final setCachedSpannableForTag(ILandroid/text/Spannable;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object p0, Lcom/facebook/react/views/text/TextLayoutManager;->tagToSpannableCache:Ljava/util/concurrent/ConcurrentHashMap;

    .line 5
    .line 6
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    invoke-interface {p0, p1, p2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    return-void
.end method
