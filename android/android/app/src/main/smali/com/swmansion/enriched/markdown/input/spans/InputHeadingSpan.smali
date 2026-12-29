.class public final Lcom/swmansion/enriched/markdown/input/spans/InputHeadingSpan;
.super Landroid/text/style/MetricAffectingSpan;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/text/style/LineHeightSpan;
.implements Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSpan;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/spans/InputHeadingSpan$Companion;
    }
.end annotation


# static fields
.field private static final BOLD_ITALIC_MASK:I = 0x3

.field private static final BOLD_WEIGHT_THRESHOLD:I = 0x2bc

.field public static final Companion:Lcom/swmansion/enriched/markdown/input/spans/InputHeadingSpan$Companion;


# instance fields
.field private final level:I

.field private final lineHeightPx:Ljava/lang/Float;

.field private final resolved:Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/spans/InputHeadingSpan$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/input/spans/InputHeadingSpan$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/input/spans/InputHeadingSpan;->Companion:Lcom/swmansion/enriched/markdown/input/spans/InputHeadingSpan$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(ILcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;Ljava/lang/Float;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Landroid/text/style/MetricAffectingSpan;-><init>()V

    .line 5
    .line 6
    .line 7
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/spans/InputHeadingSpan;->level:I

    .line 8
    .line 9
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/input/spans/InputHeadingSpan;->lineHeightPx:Ljava/lang/Float;

    .line 10
    .line 11
    invoke-virtual {p2, p1}, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->headingStyle(I)Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/spans/InputHeadingSpan;->resolved:Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;

    .line 16
    .line 17
    return-void
.end method

.method private final applyHeadingStyle(Landroid/text/TextPaint;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/spans/InputHeadingSpan;->resolved:Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->getFontSizePx()Ljava/lang/Float;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {v0}, Ljava/lang/Number;->floatValue()F

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    invoke-virtual {p1, v0}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 14
    .line 15
    .line 16
    :cond_0
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/spans/InputHeadingSpan;->resolved:Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;

    .line 17
    .line 18
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->getFontWeight()I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    const/4 v1, -0x1

    .line 23
    if-eq v0, v1, :cond_4

    .line 24
    .line 25
    invoke-virtual {p1}, Landroid/graphics/Paint;->getTypeface()Landroid/graphics/Typeface;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    const/4 v1, 0x0

    .line 30
    if-eqz v0, :cond_1

    .line 31
    .line 32
    invoke-virtual {v0}, Landroid/graphics/Typeface;->getStyle()I

    .line 33
    .line 34
    .line 35
    move-result v0

    .line 36
    goto :goto_0

    .line 37
    :cond_1
    move v0, v1

    .line 38
    :goto_0
    and-int/lit8 v0, v0, 0x3

    .line 39
    .line 40
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/spans/InputHeadingSpan;->resolved:Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;

    .line 41
    .line 42
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->getFontWeight()I

    .line 43
    .line 44
    .line 45
    move-result p0

    .line 46
    const/16 v2, 0x2bc

    .line 47
    .line 48
    if-lt p0, v2, :cond_2

    .line 49
    .line 50
    const/4 v1, 0x1

    .line 51
    :cond_2
    or-int/2addr v0, v1

    .line 52
    if-eqz v0, :cond_3

    .line 53
    .line 54
    invoke-virtual {p1}, Landroid/graphics/Paint;->getTypeface()Landroid/graphics/Typeface;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    invoke-static {p0, v0}, Landroid/graphics/Typeface;->create(Landroid/graphics/Typeface;I)Landroid/graphics/Typeface;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    goto :goto_1

    .line 63
    :cond_3
    invoke-virtual {p1}, Landroid/graphics/Paint;->getTypeface()Landroid/graphics/Typeface;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    :goto_1
    invoke-virtual {p1, p0}, Landroid/graphics/Paint;->setTypeface(Landroid/graphics/Typeface;)Landroid/graphics/Typeface;

    .line 68
    .line 69
    .line 70
    :cond_4
    return-void
.end method


# virtual methods
.method public chooseHeight(Ljava/lang/CharSequence;IIIILandroid/graphics/Paint$FontMetricsInt;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/spans/InputHeadingSpan;->lineHeightPx:Ljava/lang/Float;

    .line 8
    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p0}, Ljava/lang/Float;->floatValue()F

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    float-to-double p4, p0

    .line 16
    invoke-static {p4, p5}, Ljava/lang/Math;->ceil(D)D

    .line 17
    .line 18
    .line 19
    move-result-wide p4

    .line 20
    double-to-int p0, p4

    .line 21
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 22
    .line 23
    .line 24
    move-result p1

    .line 25
    invoke-static {p6, p0, p2, p3, p1}, Lcom/swmansion/enriched/markdown/utils/text/span/ApplyLineHeightKt;->applyLineHeight(Landroid/graphics/Paint$FontMetricsInt;IIII)V

    .line 26
    .line 27
    .line 28
    :cond_0
    return-void
.end method

.method public final getLevel()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/spans/InputHeadingSpan;->level:I

    .line 2
    .line 3
    return p0
.end method

.method public updateDrawState(Landroid/text/TextPaint;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/input/spans/InputHeadingSpan;->applyHeadingStyle(Landroid/text/TextPaint;)V

    .line 5
    .line 6
    .line 7
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/spans/InputHeadingSpan;->resolved:Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;

    .line 8
    .line 9
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/model/InputHeadingStyle;->getColor()Ljava/lang/Integer;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    if-eqz p0, :cond_0

    .line 14
    .line 15
    invoke-virtual {p0}, Ljava/lang/Number;->intValue()I

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    invoke-virtual {p1, p0}, Landroid/graphics/Paint;->setColor(I)V

    .line 20
    .line 21
    .line 22
    :cond_0
    return-void
.end method

.method public updateMeasureState(Landroid/text/TextPaint;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/input/spans/InputHeadingSpan;->applyHeadingStyle(Landroid/text/TextPaint;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method
