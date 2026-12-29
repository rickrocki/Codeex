.class public final Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;
.super Lcom/swmansion/enriched/markdown/spans/BaseListSpan;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/spans/OrderedListSpan$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/spans/OrderedListSpan$Companion;

.field private static final sharedMarkerPaint:Landroid/text/TextPaint;


# instance fields
.field private final defaultMarkerWidth:F

.field private itemNumber:I

.field private final listStyle:Lcom/swmansion/enriched/markdown/styles/ListStyle;

.field private final markerExtraWidth:F

.field private final markerTypeface:Landroid/graphics/Typeface;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;->Companion:Lcom/swmansion/enriched/markdown/spans/OrderedListSpan$Companion;

    .line 8
    .line 9
    new-instance v0, Landroid/text/TextPaint;

    .line 10
    .line 11
    invoke-direct {v0}, Landroid/text/TextPaint;-><init>()V

    .line 12
    .line 13
    .line 14
    const/4 v1, 0x1

    .line 15
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setAntiAlias(Z)V

    .line 16
    .line 17
    .line 18
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;->sharedMarkerPaint:Landroid/text/TextPaint;

    .line 19
    .line 20
    return-void
.end method

.method public constructor <init>(Lcom/swmansion/enriched/markdown/styles/ListStyle;ILandroid/content/Context;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;ZFFLjava/lang/Float;)V
    .locals 10

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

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
    new-instance v4, Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 11
    .line 12
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getFontSize()F

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getFontFamily()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getFontWeight()Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object v2

    .line 24
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getColor()I

    .line 25
    .line 26
    .line 27
    move-result v3

    .line 28
    invoke-direct {v4, v0, v1, v2, v3}, Lcom/swmansion/enriched/markdown/renderer/BlockStyle;-><init>(FLjava/lang/String;Ljava/lang/String;I)V

    .line 29
    .line 30
    .line 31
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getMarginLeft()F

    .line 32
    .line 33
    .line 34
    move-result v5

    .line 35
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->getGapWidth()F

    .line 36
    .line 37
    .line 38
    move-result v6

    .line 39
    move-object v0, p0

    .line 40
    move v1, p2

    .line 41
    move-object v2, p3

    .line 42
    move-object v3, p4

    .line 43
    move v7, p5

    .line 44
    move/from16 v8, p7

    .line 45
    .line 46
    move-object/from16 v9, p8

    .line 47
    .line 48
    invoke-direct/range {v0 .. v9}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;-><init>(ILandroid/content/Context;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;Lcom/swmansion/enriched/markdown/renderer/BlockStyle;FFZFLjava/lang/Float;)V

    .line 49
    .line 50
    .line 51
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;->listStyle:Lcom/swmansion/enriched/markdown/styles/ListStyle;

    .line 52
    .line 53
    move/from16 p2, p6

    .line 54
    .line 55
    iput p2, p0, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;->markerExtraWidth:F

    .line 56
    .line 57
    sget-object p2, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;->Companion:Lcom/swmansion/enriched/markdown/spans/OrderedListSpan$Companion;

    .line 58
    .line 59
    invoke-static {p2, p1, p3}, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan$Companion;->access$markerTypeface(Lcom/swmansion/enriched/markdown/spans/OrderedListSpan$Companion;Lcom/swmansion/enriched/markdown/styles/ListStyle;Landroid/content/Context;)Landroid/graphics/Typeface;

    .line 60
    .line 61
    .line 62
    move-result-object p3

    .line 63
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;->markerTypeface:Landroid/graphics/Typeface;

    .line 64
    .line 65
    invoke-static {p2, p1, p3}, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan$Companion;->access$markerPaint(Lcom/swmansion/enriched/markdown/spans/OrderedListSpan$Companion;Lcom/swmansion/enriched/markdown/styles/ListStyle;Landroid/graphics/Typeface;)Landroid/text/TextPaint;

    .line 66
    .line 67
    .line 68
    move-result-object p2

    .line 69
    const-string p3, "99."

    .line 70
    .line 71
    invoke-virtual {p2, p3}, Landroid/graphics/Paint;->measureText(Ljava/lang/String;)F

    .line 72
    .line 73
    .line 74
    move-result p2

    .line 75
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/styles/ListStyle;->effectiveMarkerWidth(F)F

    .line 76
    .line 77
    .line 78
    move-result p1

    .line 79
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;->defaultMarkerWidth:F

    .line 80
    .line 81
    const/4 p1, 0x1

    .line 82
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;->itemNumber:I

    .line 83
    .line 84
    return-void
.end method

.method public synthetic constructor <init>(Lcom/swmansion/enriched/markdown/styles/ListStyle;ILandroid/content/Context;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;ZFFLjava/lang/Float;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 11

    move/from16 v0, p9

    and-int/lit8 v1, v0, 0x10

    if-eqz v1, :cond_0

    const/4 v1, 0x1

    move v7, v1

    goto :goto_0

    :cond_0
    move/from16 v7, p5

    :goto_0
    and-int/lit8 v1, v0, 0x20

    const/4 v2, 0x0

    if-eqz v1, :cond_1

    move v8, v2

    goto :goto_1

    :cond_1
    move/from16 v8, p6

    :goto_1
    and-int/lit8 v1, v0, 0x40

    if-eqz v1, :cond_2

    move v9, v2

    goto :goto_2

    :cond_2
    move/from16 v9, p7

    :goto_2
    and-int/lit16 v0, v0, 0x80

    if-eqz v0, :cond_3

    const/4 v0, 0x0

    move-object v10, v0

    :goto_3
    move-object v2, p0

    move-object v3, p1

    move v4, p2

    move-object v5, p3

    move-object v6, p4

    goto :goto_4

    :cond_3
    move-object/from16 v10, p8

    goto :goto_3

    .line 85
    :goto_4
    invoke-direct/range {v2 .. v10}, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;-><init>(Lcom/swmansion/enriched/markdown/styles/ListStyle;ILandroid/content/Context;Lcom/swmansion/enriched/markdown/renderer/SpanStyleCache;ZFFLjava/lang/Float;)V

    return-void
.end method

.method public static final synthetic access$getSharedMarkerPaint$cp()Landroid/text/TextPaint;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;->sharedMarkerPaint:Landroid/text/TextPaint;

    .line 2
    .line 3
    return-object v0
.end method


# virtual methods
.method public drawMarker(Landroid/graphics/Canvas;Landroid/graphics/Paint;IIIIILandroid/text/Layout;I)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    sget-object p2, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;->Companion:Lcom/swmansion/enriched/markdown/spans/OrderedListSpan$Companion;

    .line 8
    .line 9
    iget-object p5, p0, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;->listStyle:Lcom/swmansion/enriched/markdown/styles/ListStyle;

    .line 10
    .line 11
    iget-object p7, p0, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;->markerTypeface:Landroid/graphics/Typeface;

    .line 12
    .line 13
    invoke-static {p2, p5, p7}, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan$Companion;->access$markerPaint(Lcom/swmansion/enriched/markdown/spans/OrderedListSpan$Companion;Lcom/swmansion/enriched/markdown/styles/ListStyle;Landroid/graphics/Typeface;)Landroid/text/TextPaint;

    .line 14
    .line 15
    .line 16
    move-result-object p2

    .line 17
    iget p5, p0, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;->itemNumber:I

    .line 18
    .line 19
    const-string p7, "."

    .line 20
    .line 21
    if-gez p4, :cond_0

    .line 22
    .line 23
    invoke-static {p5, p7}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object p5

    .line 27
    goto :goto_0

    .line 28
    :cond_0
    new-instance p8, Ljava/lang/StringBuilder;

    .line 29
    .line 30
    invoke-direct {p8}, Ljava/lang/StringBuilder;-><init>()V

    .line 31
    .line 32
    .line 33
    invoke-virtual {p8, p5}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    invoke-virtual {p8, p7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    invoke-virtual {p8}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object p5

    .line 43
    :goto_0
    invoke-virtual {p2, p5}, Landroid/graphics/Paint;->measureText(Ljava/lang/String;)F

    .line 44
    .line 45
    .line 46
    move-result p7

    .line 47
    int-to-float p3, p3

    .line 48
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getDepth()I

    .line 49
    .line 50
    .line 51
    move-result p8

    .line 52
    int-to-float p8, p8

    .line 53
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getMarginLeft()F

    .line 54
    .line 55
    .line 56
    move-result p9

    .line 57
    mul-float/2addr p9, p8

    .line 58
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->getAncestorMarkerOffset$com_dsh_mobile_react_native_enriched_markdown_release()F

    .line 59
    .line 60
    .line 61
    move-result p8

    .line 62
    add-float/2addr p8, p9

    .line 63
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;->getMarkerWidth()F

    .line 64
    .line 65
    .line 66
    move-result p0

    .line 67
    add-float/2addr p0, p8

    .line 68
    int-to-float p8, p4

    .line 69
    mul-float/2addr p0, p8

    .line 70
    add-float/2addr p0, p3

    .line 71
    if-lez p4, :cond_1

    .line 72
    .line 73
    sub-float/2addr p0, p7

    .line 74
    :cond_1
    int-to-float p3, p6

    .line 75
    invoke-virtual {p1, p5, p0, p3, p2}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    .line 76
    .line 77
    .line 78
    return-void
.end method

.method public getBaselineMarkerWidth$com_dsh_mobile_react_native_enriched_markdown_release()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;->defaultMarkerWidth:F

    .line 2
    .line 3
    return p0
.end method

.method public final getItemNumber()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;->itemNumber:I

    .line 2
    .line 3
    return p0
.end method

.method public getMarkerExtraWidth$com_dsh_mobile_react_native_enriched_markdown_release()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;->markerExtraWidth:F

    .line 2
    .line 3
    return p0
.end method

.method public getMarkerWidth()F
    .locals 1

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;->defaultMarkerWidth:F

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;->getMarkerExtraWidth$com_dsh_mobile_react_native_enriched_markdown_release()F

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    add-float/2addr p0, v0

    .line 8
    return p0
.end method

.method public final setItemNumber(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/OrderedListSpan;->itemNumber:I

    .line 2
    .line 3
    return-void
.end method
