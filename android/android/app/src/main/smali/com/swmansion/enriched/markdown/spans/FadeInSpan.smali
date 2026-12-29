.class public final Lcom/swmansion/enriched/markdown/spans/FadeInSpan;
.super Landroid/text/style/CharacterStyle;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private alpha:F


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Landroid/text/style/CharacterStyle;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final multiplyAlpha(IF)I
    .locals 1

    .line 1
    const/high16 p0, 0x3f800000    # 1.0f

    .line 2
    .line 3
    cmpl-float p0, p2, p0

    .line 4
    .line 5
    if-ltz p0, :cond_0

    .line 6
    .line 7
    return p1

    .line 8
    :cond_0
    const/4 p0, 0x0

    .line 9
    cmpg-float p0, p2, p0

    .line 10
    .line 11
    const v0, 0xffffff

    .line 12
    .line 13
    .line 14
    if-gtz p0, :cond_1

    .line 15
    .line 16
    and-int/2addr p1, v0

    .line 17
    return p1

    .line 18
    :cond_1
    ushr-int/lit8 p0, p1, 0x18

    .line 19
    .line 20
    int-to-float p0, p0

    .line 21
    mul-float/2addr p0, p2

    .line 22
    float-to-int p0, p0

    .line 23
    shl-int/lit8 p0, p0, 0x18

    .line 24
    .line 25
    and-int/2addr p1, v0

    .line 26
    or-int/2addr p0, p1

    .line 27
    return p0
.end method


# virtual methods
.method public final getAlpha()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/FadeInSpan;->alpha:F

    .line 2
    .line 3
    return p0
.end method

.method public final setAlpha(F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/FadeInSpan;->alpha:F

    .line 2
    .line 3
    return-void
.end method

.method public updateDrawState(Landroid/text/TextPaint;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/graphics/Paint;->getColor()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    iget v1, p0, Lcom/swmansion/enriched/markdown/spans/FadeInSpan;->alpha:F

    .line 9
    .line 10
    invoke-direct {p0, v0, v1}, Lcom/swmansion/enriched/markdown/spans/FadeInSpan;->multiplyAlpha(IF)I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    invoke-virtual {p1, v0}, Landroid/graphics/Paint;->setColor(I)V

    .line 15
    .line 16
    .line 17
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 18
    .line 19
    const/16 v1, 0x1d

    .line 20
    .line 21
    if-lt v0, v1, :cond_0

    .line 22
    .line 23
    invoke-static {p1}, Lmj;->d(Landroid/text/TextPaint;)I

    .line 24
    .line 25
    .line 26
    move-result v0

    .line 27
    iget v1, p0, Lcom/swmansion/enriched/markdown/spans/FadeInSpan;->alpha:F

    .line 28
    .line 29
    invoke-direct {p0, v0, v1}, Lcom/swmansion/enriched/markdown/spans/FadeInSpan;->multiplyAlpha(IF)I

    .line 30
    .line 31
    .line 32
    move-result p0

    .line 33
    invoke-static {p1, p0}, Lmj;->p(Landroid/text/TextPaint;I)V

    .line 34
    .line 35
    .line 36
    :cond_0
    return-void
.end method
