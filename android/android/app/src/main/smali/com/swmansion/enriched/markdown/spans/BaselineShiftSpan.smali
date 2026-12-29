.class public final Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan;
.super Landroid/text/style/MetricAffectingSpan;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;
    }
.end annotation


# instance fields
.field private final baselineOffsetScale:F

.field private final fontScale:F

.field private final spanType:Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;


# direct methods
.method public constructor <init>(FFLcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;)V
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Landroid/text/style/MetricAffectingSpan;-><init>()V

    .line 5
    .line 6
    .line 7
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan;->fontScale:F

    .line 8
    .line 9
    iput p2, p0, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan;->baselineOffsetScale:F

    .line 10
    .line 11
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan;->spanType:Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;

    .line 12
    .line 13
    return-void
.end method

.method private final applyShift(Landroid/text/TextPaint;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Landroid/graphics/Paint;->getTextSize()F

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    iget v1, p0, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan;->fontScale:F

    .line 6
    .line 7
    mul-float/2addr v1, v0

    .line 8
    invoke-virtual {p1, v1}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 9
    .line 10
    .line 11
    iget v1, p1, Landroid/text/TextPaint;->baselineShift:I

    .line 12
    .line 13
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan;->baselineOffsetScale:F

    .line 14
    .line 15
    mul-float/2addr v0, p0

    .line 16
    invoke-static {v0}, Lhj3;->b(F)I

    .line 17
    .line 18
    .line 19
    move-result p0

    .line 20
    sub-int/2addr v1, p0

    .line 21
    iput v1, p1, Landroid/text/TextPaint;->baselineShift:I

    .line 22
    .line 23
    return-void
.end method


# virtual methods
.method public final getSpanType()Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan;->spanType:Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan$SpanType;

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
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan;->applyShift(Landroid/text/TextPaint;)V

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
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/BaselineShiftSpan;->applyShift(Landroid/text/TextPaint;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method
