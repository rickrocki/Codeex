.class public final Lcom/facebook/react/views/text/internal/span/ReactOpacitySpan;
.super Landroid/text/style/CharacterStyle;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/text/style/UpdateAppearance;
.implements Lcom/facebook/react/views/text/internal/span/ReactSpan;


# instance fields
.field private final opacity:F


# direct methods
.method public constructor <init>(F)V
    .locals 0

    .line 1
    invoke-direct {p0}, Landroid/text/style/CharacterStyle;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/facebook/react/views/text/internal/span/ReactOpacitySpan;->opacity:F

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final getOpacity()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/facebook/react/views/text/internal/span/ReactOpacitySpan;->opacity:F

    .line 2
    .line 3
    return p0
.end method

.method public updateDrawState(Landroid/text/TextPaint;)V
    .locals 3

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
    invoke-static {v0}, Landroid/graphics/Color;->alpha(I)I

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    int-to-float v0, v0

    .line 13
    iget v1, p0, Lcom/facebook/react/views/text/internal/span/ReactOpacitySpan;->opacity:F

    .line 14
    .line 15
    mul-float/2addr v0, v1

    .line 16
    invoke-static {v0}, Lhj3;->b(F)I

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    invoke-virtual {p1, v0}, Landroid/graphics/Paint;->setAlpha(I)V

    .line 21
    .line 22
    .line 23
    iget v0, p1, Landroid/text/TextPaint;->bgColor:I

    .line 24
    .line 25
    if-eqz v0, :cond_0

    .line 26
    .line 27
    invoke-static {v0}, Landroid/graphics/Color;->alpha(I)I

    .line 28
    .line 29
    .line 30
    move-result v0

    .line 31
    int-to-float v0, v0

    .line 32
    iget p0, p0, Lcom/facebook/react/views/text/internal/span/ReactOpacitySpan;->opacity:F

    .line 33
    .line 34
    mul-float/2addr v0, p0

    .line 35
    invoke-static {v0}, Lhj3;->b(F)I

    .line 36
    .line 37
    .line 38
    move-result p0

    .line 39
    iget v0, p1, Landroid/text/TextPaint;->bgColor:I

    .line 40
    .line 41
    invoke-static {v0}, Landroid/graphics/Color;->red(I)I

    .line 42
    .line 43
    .line 44
    move-result v0

    .line 45
    iget v1, p1, Landroid/text/TextPaint;->bgColor:I

    .line 46
    .line 47
    invoke-static {v1}, Landroid/graphics/Color;->green(I)I

    .line 48
    .line 49
    .line 50
    move-result v1

    .line 51
    iget v2, p1, Landroid/text/TextPaint;->bgColor:I

    .line 52
    .line 53
    invoke-static {v2}, Landroid/graphics/Color;->blue(I)I

    .line 54
    .line 55
    .line 56
    move-result v2

    .line 57
    invoke-static {p0, v0, v1, v2}, Landroid/graphics/Color;->argb(IIII)I

    .line 58
    .line 59
    .line 60
    move-result p0

    .line 61
    iput p0, p1, Landroid/text/TextPaint;->bgColor:I

    .line 62
    .line 63
    :cond_0
    return-void
.end method
