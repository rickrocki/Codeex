.class public abstract Lcom/swmansion/enriched/markdown/spans/BaseListSpan;
.super Landroid/text/style/MetricAffectingSpan;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/text/style/LeadingMarginSpan;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/spans/BaseListSpan$Companion;
    }
.end annotation


# static fields
.field private static final BOLD_ITALIC_MASK:I = 0x3

.field public static final Companion:Lcom/swmansion/enriched/markdown/spans/BaseListSpan$Companion;

.field private static final DEFAULT_MIN_GAP:F = 4.0f


# instance fields
.field private final ancestorMarkerOffset:F

.field private final blockStyle:Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

.field private cachedHasDeeperSpanByPosition:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/Integer;",
            "Ljava/lang/Boolean;",
            ">;"
        }
    .end annotation
.end field

.field private cachedText:Ljava/lang/CharSequence;

.field private final context:Landroid/content/Context;

.field private final depth:I

.field private final drawsMarker:Z

.field private final gapWidth:F

.field private final marginLeft:F

.field private final markerExtraWidth:F

.field private final markerFontMetrics$delegate:Lkotlin/Lazy;

.field private final parentMarkerWidth:Ljava/lang/Float;

.field private final styleCache:Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->Companion:Lcom/swmansion/enriched/markdown/spans/BaseListSpan$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(ILandroid/content/Context;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;Lcom/swmansion/enriched/markdown/renderer/BlockStyle;FFZFLjava/lang/Float;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Landroid/text/style/MetricAffectingSpan;-><init>()V

    .line 11
    .line 12
    .line 13
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->depth:I

    .line 14
    .line 15
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->context:Landroid/content/Context;

    .line 16
    .line 17
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->styleCache:Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 18
    .line 19
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->blockStyle:Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 20
    .line 21
    iput p5, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->marginLeft:F

    .line 22
    .line 23
    iput p6, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->gapWidth:F

    .line 24
    .line 25
    iput-boolean p7, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->drawsMarker:Z

    .line 26
    .line 27
    iput p8, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->ancestorMarkerOffset:F

    .line 28
    .line 29
    iput-object p9, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->parentMarkerWidth:Ljava/lang/Float;

    .line 30
    .line 31
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 32
    .line 33
    invoke-direct {p1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 34
    .line 35
    .line 36
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->cachedHasDeeperSpanByPosition:Ljava/util/Map;

    .line 37
    .line 38
    new-instance p1, Lia;

    .line 39
    .line 40
    const/4 p2, 0x2

    .line 41
    invoke-direct {p1, p0, p2}, Lia;-><init>(Ljava/lang/Object;B)V

    .line 42
    .line 43
    .line 44
    new-instance p2, Lxt2;

    .line 45
    .line 46
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 47
    .line 48
    .line 49
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->markerFontMetrics$delegate:Lkotlin/Lazy;

    .line 50
    .line 51
    return-void
.end method

.method public synthetic constructor <init>(ILandroid/content/Context;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;Lcom/swmansion/enriched/markdown/renderer/BlockStyle;FFZFLjava/lang/Float;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 12

    move/from16 v0, p10

    and-int/lit8 v1, v0, 0x40

    if-eqz v1, :cond_0

    const/4 v1, 0x1

    move v9, v1

    goto :goto_0

    :cond_0
    move/from16 v9, p7

    :goto_0
    and-int/lit16 v1, v0, 0x80

    if-eqz v1, :cond_1

    const/4 v1, 0x0

    move v10, v1

    goto :goto_1

    :cond_1
    move/from16 v10, p8

    :goto_1
    and-int/lit16 v0, v0, 0x100

    if-eqz v0, :cond_2

    const/4 v0, 0x0

    move-object v11, v0

    :goto_2
    move-object v2, p0

    move v3, p1

    move-object v4, p2

    move-object v5, p3

    move-object/from16 v6, p4

    move/from16 v7, p5

    move/from16 v8, p6

    goto :goto_3

    :cond_2
    move-object/from16 v11, p9

    goto :goto_2

    .line 52
    :goto_3
    invoke-direct/range {v2 .. v11}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;-><init>(ILandroid/content/Context;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;Lcom/swmansion/enriched/markdown/renderer/BlockStyle;FFZFLjava/lang/Float;)V

    return-void
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/spans/BaseListSpan;)Landroid/graphics/Paint$FontMetrics;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->markerFontMetrics_delegate$lambda$0(Lcom/swmansion/enriched/markdown/spans/BaseListSpan;)Landroid/graphics/Paint$FontMetrics;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final applyTextStyle(Landroid/text/TextPaint;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->blockStyle:Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyle;->getFontSize()F

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    invoke-virtual {p1, v0}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 8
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
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->blockStyle:Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 25
    .line 26
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->context:Landroid/content/Context;

    .line 27
    .line 28
    invoke-static {p1, v1, v2}, Lcom/swmansion/enriched/markdown/utils/text/extensions/TextPaintExtensionsKt;->applyBlockStyleFont(Landroid/text/TextPaint;Lcom/swmansion/enriched/markdown/renderer/BlockStyle;Landroid/content/Context;)V

    .line 29
    .line 30
    .line 31
    if-eqz v0, :cond_1

    .line 32
    .line 33
    invoke-virtual {p1}, Landroid/graphics/Paint;->getTypeface()Landroid/graphics/Typeface;

    .line 34
    .line 35
    .line 36
    move-result-object v1

    .line 37
    if-eqz v1, :cond_1

    .line 38
    .line 39
    invoke-static {v1, v0}, Landroid/graphics/Typeface;->create(Landroid/graphics/Typeface;I)Landroid/graphics/Typeface;

    .line 40
    .line 41
    .line 42
    move-result-object v0

    .line 43
    invoke-virtual {p1, v0}, Landroid/graphics/Paint;->setTypeface(Landroid/graphics/Typeface;)Landroid/graphics/Typeface;

    .line 44
    .line 45
    .line 46
    :cond_1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->blockStyle:Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 47
    .line 48
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyle;->getColor()I

    .line 49
    .line 50
    .line 51
    move-result v0

    .line 52
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->styleCache:Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 53
    .line 54
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;->getColorsToPreserve()[I

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    array-length v1, p0

    .line 59
    invoke-static {p0, v1}, Ljava/util/Arrays;->copyOf([II)[I

    .line 60
    .line 61
    .line 62
    move-result-object p0

    .line 63
    invoke-static {p1, v0, p0}, Lcom/swmansion/enriched/markdown/utils/text/extensions/TextPaintExtensionsKt;->applyColorPreserving(Landroid/text/TextPaint;I[I)V

    .line 64
    .line 65
    .line 66
    return-void
.end method

.method private final hasContent(Ljava/lang/CharSequence;II)Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    if-eqz p1, :cond_2

    .line 3
    .line 4
    if-le p3, p2, :cond_2

    .line 5
    .line 6
    invoke-static {p2, p3}, Lhw3;->i(II)Lof1;

    .line 7
    .line 8
    .line 9
    move-result-object p2

    .line 10
    instance-of p3, p2, Ljava/util/Collection;

    .line 11
    .line 12
    if-eqz p3, :cond_0

    .line 13
    .line 14
    move-object p3, p2

    .line 15
    check-cast p3, Ljava/util/Collection;

    .line 16
    .line 17
    invoke-interface {p3}, Ljava/util/Collection;->isEmpty()Z

    .line 18
    .line 19
    .line 20
    move-result p3

    .line 21
    if-eqz p3, :cond_0

    .line 22
    .line 23
    return p0

    .line 24
    :cond_0
    invoke-interface {p2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 25
    .line 26
    .line 27
    move-result-object p2

    .line 28
    :cond_1
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 29
    .line 30
    .line 31
    move-result p3

    .line 32
    if-eqz p3, :cond_2

    .line 33
    .line 34
    move-object p3, p2

    .line 35
    check-cast p3, Lnf1;

    .line 36
    .line 37
    invoke-virtual {p3}, Lnf1;->nextInt()I

    .line 38
    .line 39
    .line 40
    move-result p3

    .line 41
    invoke-interface {p1, p3}, Ljava/lang/CharSequence;->charAt(I)C

    .line 42
    .line 43
    .line 44
    move-result p3

    .line 45
    invoke-static {p3}, Lcy3;->c(C)Z

    .line 46
    .line 47
    .line 48
    move-result p3

    .line 49
    if-nez p3, :cond_1

    .line 50
    .line 51
    const/4 p0, 0x1

    .line 52
    :cond_2
    return p0
.end method

.method private static final markerFontMetrics_delegate$lambda$0(Lcom/swmansion/enriched/markdown/spans/BaseListSpan;)Landroid/graphics/Paint$FontMetrics;
    .locals 3

    .line 1
    new-instance v0, Landroid/text/TextPaint;

    .line 2
    .line 3
    invoke-direct {v0}, Landroid/text/TextPaint;-><init>()V

    .line 4
    .line 5
    .line 6
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->blockStyle:Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 7
    .line 8
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->context:Landroid/content/Context;

    .line 9
    .line 10
    invoke-static {v0, v1, v2}, Lcom/swmansion/enriched/markdown/utils/text/extensions/TextPaintExtensionsKt;->applyBlockStyleFont(Landroid/text/TextPaint;Lcom/swmansion/enriched/markdown/renderer/BlockStyle;Landroid/content/Context;)V

    .line 11
    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->blockStyle:Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 14
    .line 15
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyle;->getFontSize()F

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    invoke-virtual {v0, p0}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {v0}, Landroid/graphics/Paint;->getFontMetrics()Landroid/graphics/Paint$FontMetrics;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    return-object p0
.end method

.method private final shouldSkipDrawing(Ljava/lang/CharSequence;I)Z
    .locals 6

    .line 1
    instance-of v0, p1, Landroid/text/Spanned;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    return v1

    .line 7
    :cond_0
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->cachedText:Ljava/lang/CharSequence;

    .line 8
    .line 9
    if-eq v0, p1, :cond_1

    .line 10
    .line 11
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->cachedText:Ljava/lang/CharSequence;

    .line 12
    .line 13
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->cachedHasDeeperSpanByPosition:Ljava/util/Map;

    .line 14
    .line 15
    invoke-interface {v0}, Ljava/util/Map;->clear()V

    .line 16
    .line 17
    .line 18
    :cond_1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->cachedHasDeeperSpanByPosition:Ljava/util/Map;

    .line 19
    .line 20
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 21
    .line 22
    .line 23
    move-result-object v2

    .line 24
    invoke-interface {v0, v2}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v3

    .line 28
    if-nez v3, :cond_4

    .line 29
    .line 30
    check-cast p1, Landroid/text/Spanned;

    .line 31
    .line 32
    add-int/lit8 v3, p2, 0x1

    .line 33
    .line 34
    const-class v4, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 35
    .line 36
    invoke-interface {p1, p2, v3, v4}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object p1

    .line 40
    check-cast p1, [Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 41
    .line 42
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 43
    .line 44
    .line 45
    array-length p2, p1

    .line 46
    move v3, v1

    .line 47
    :goto_0
    if-ge v3, p2, :cond_3

    .line 48
    .line 49
    aget-object v4, p1, v3

    .line 50
    .line 51
    iget v4, v4, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->depth:I

    .line 52
    .line 53
    iget v5, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->depth:I

    .line 54
    .line 55
    if-le v4, v5, :cond_2

    .line 56
    .line 57
    const/4 v1, 0x1

    .line 58
    goto :goto_1

    .line 59
    :cond_2
    add-int/lit8 v3, v3, 0x1

    .line 60
    .line 61
    goto :goto_0

    .line 62
    :cond_3
    :goto_1
    invoke-static {v1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 63
    .line 64
    .line 65
    move-result-object v3

    .line 66
    invoke-interface {v0, v2, v3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    :cond_4
    check-cast v3, Ljava/lang/Boolean;

    .line 70
    .line 71
    invoke-virtual {v3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 72
    .line 73
    .line 74
    move-result p0

    .line 75
    return p0
.end method


# virtual methods
.method public drawLeadingMargin(Landroid/graphics/Canvas;Landroid/graphics/Paint;IIIIILjava/lang/CharSequence;IIZLandroid/text/Layout;)V
    .locals 10

    .line 1
    move-object/from16 v0, p8

    .line 2
    .line 3
    move/from16 v9, p9

    .line 4
    .line 5
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->drawsMarker:Z

    .line 12
    .line 13
    if-eqz v1, :cond_1

    .line 14
    .line 15
    if-eqz p11, :cond_1

    .line 16
    .line 17
    invoke-direct {p0, v0, v9}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->shouldSkipDrawing(Ljava/lang/CharSequence;I)Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-nez v1, :cond_1

    .line 22
    .line 23
    move/from16 v1, p10

    .line 24
    .line 25
    invoke-direct {p0, v0, v9, v1}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->hasContent(Ljava/lang/CharSequence;II)Z

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    if-eqz v1, :cond_1

    .line 30
    .line 31
    instance-of v1, v0, Landroid/text/Spanned;

    .line 32
    .line 33
    if-eqz v1, :cond_0

    .line 34
    .line 35
    check-cast v0, Landroid/text/Spanned;

    .line 36
    .line 37
    invoke-interface {v0, p0}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 38
    .line 39
    .line 40
    move-result v0

    .line 41
    if-ne v0, v9, :cond_1

    .line 42
    .line 43
    :cond_0
    move-object v0, p0

    .line 44
    move-object v1, p1

    .line 45
    move-object v2, p2

    .line 46
    move v3, p3

    .line 47
    move v4, p4

    .line 48
    move v5, p5

    .line 49
    move/from16 v6, p6

    .line 50
    .line 51
    move/from16 v7, p7

    .line 52
    .line 53
    move-object/from16 v8, p12

    .line 54
    .line 55
    invoke-virtual/range {v0 .. v9}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->drawMarkerAt(Landroid/graphics/Canvas;Landroid/graphics/Paint;IIIIILandroid/text/Layout;I)V

    .line 56
    .line 57
    .line 58
    :cond_1
    return-void
.end method

.method public abstract drawMarker(Landroid/graphics/Canvas;Landroid/graphics/Paint;IIIIILandroid/text/Layout;I)V
.end method

.method public final drawMarkerAt(Landroid/graphics/Canvas;Landroid/graphics/Paint;IIIIILandroid/text/Layout;I)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p2}, Landroid/graphics/Paint;->getStyle()Landroid/graphics/Paint$Style;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    invoke-virtual {p2}, Landroid/graphics/Paint;->getColor()I

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    invoke-virtual/range {p0 .. p9}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->drawMarker(Landroid/graphics/Canvas;Landroid/graphics/Paint;IIIIILandroid/text/Layout;I)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {p2, v0}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {p2, v1}, Landroid/graphics/Paint;->setColor(I)V

    .line 22
    .line 23
    .line 24
    return-void
.end method

.method public final getAncestorMarkerOffset$com_dsh_mobile_react_native_enriched_markdown_release()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->ancestorMarkerOffset:F

    .line 2
    .line 3
    return p0
.end method

.method public getBaselineMarkerWidth$com_dsh_mobile_react_native_enriched_markdown_release()F
    .locals 0

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getMarkerWidth()F

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public final getBlockStyle()Lcom/swmansion/enriched/markdown/renderer/BlockStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->blockStyle:Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getContext()Landroid/content/Context;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->context:Landroid/content/Context;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getDepth()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->depth:I

    .line 2
    .line 3
    return p0
.end method

.method public final getDrawsMarker$com_dsh_mobile_react_native_enriched_markdown_release()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->drawsMarker:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getGapWidth()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->gapWidth:F

    .line 2
    .line 3
    return p0
.end method

.method public getLeadingMargin(Z)I
    .locals 5

    .line 1
    iget p1, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->gapWidth:F

    .line 2
    .line 3
    const/high16 v0, 0x40800000    # 4.0f

    .line 4
    .line 5
    cmpg-float v1, p1, v0

    .line 6
    .line 7
    if-gez v1, :cond_0

    .line 8
    .line 9
    move p1, v0

    .line 10
    :cond_0
    iget v0, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->depth:I

    .line 11
    .line 12
    if-nez v0, :cond_1

    .line 13
    .line 14
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getMarkerWidth()F

    .line 15
    .line 16
    .line 17
    move-result p0

    .line 18
    add-float/2addr p0, p1

    .line 19
    float-to-int p0, p0

    .line 20
    return p0

    .line 21
    :cond_1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getBaselineMarkerWidth$com_dsh_mobile_react_native_enriched_markdown_release()F

    .line 22
    .line 23
    .line 24
    move-result v0

    .line 25
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->parentMarkerWidth:Ljava/lang/Float;

    .line 26
    .line 27
    if-eqz v1, :cond_2

    .line 28
    .line 29
    invoke-virtual {v1}, Ljava/lang/Float;->floatValue()F

    .line 30
    .line 31
    .line 32
    move-result v1

    .line 33
    goto :goto_0

    .line 34
    :cond_2
    move v1, v0

    .line 35
    :goto_0
    iget v2, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->depth:I

    .line 36
    .line 37
    int-to-float v3, v2

    .line 38
    iget v4, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->marginLeft:F

    .line 39
    .line 40
    mul-float/2addr v3, v4

    .line 41
    add-float/2addr v3, v0

    .line 42
    add-float/2addr v3, p1

    .line 43
    float-to-int v0, v3

    .line 44
    add-int/lit8 v2, v2, -0x1

    .line 45
    .line 46
    int-to-float v2, v2

    .line 47
    mul-float/2addr v2, v4

    .line 48
    add-float/2addr v2, v1

    .line 49
    add-float/2addr v2, p1

    .line 50
    float-to-int p1, v2

    .line 51
    sub-int/2addr v0, p1

    .line 52
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getMarkerExtraWidth$com_dsh_mobile_react_native_enriched_markdown_release()F

    .line 53
    .line 54
    .line 55
    move-result p0

    .line 56
    float-to-int p0, p0

    .line 57
    add-int/2addr v0, p0

    .line 58
    return v0
.end method

.method public final getMarginLeft()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->marginLeft:F

    .line 2
    .line 3
    return p0
.end method

.method public getMarkerExtraWidth$com_dsh_mobile_react_native_enriched_markdown_release()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->markerExtraWidth:F

    .line 2
    .line 3
    return p0
.end method

.method public final getMarkerFontMetrics()Landroid/graphics/Paint$FontMetrics;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->markerFontMetrics$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    check-cast p0, Landroid/graphics/Paint$FontMetrics;

    .line 11
    .line 12
    return-object p0
.end method

.method public abstract getMarkerWidth()F
.end method

.method public final getParentMarkerWidth$com_dsh_mobile_react_native_enriched_markdown_release()Ljava/lang/Float;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->parentMarkerWidth:Ljava/lang/Float;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getStyleCache()Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->styleCache:Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;

    .line 2
    .line 3
    return-object p0
.end method

.method public updateDrawState(Landroid/text/TextPaint;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->applyTextStyle(Landroid/text/TextPaint;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public updateMeasureState(Landroid/text/TextPaint;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->applyTextStyle(Landroid/text/TextPaint;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method
