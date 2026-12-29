.class public final Lio/ratex/RaTeXView;
.super Landroid/view/View;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private color:I

.field private displayMode:Z

.field private fontSize:F

.field private latex:Ljava/lang/String;

.field private onError:Lkotlin/jvm/functions/Function1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation
.end field

.field private renderJob:Lzg1;

.field private renderer:Lio/ratex/RaTeXRenderer;

.field private final scope:Lp70;


# direct methods
.method public constructor <init>(Landroid/content/Context;)V
    .locals 6

    .line 46
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const/4 v4, 0x6

    const/4 v5, 0x0

    const/4 v2, 0x0

    const/4 v3, 0x0

    move-object v0, p0

    move-object v1, p1

    invoke-direct/range {v0 .. v5}, Lio/ratex/RaTeXView;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;IILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Landroid/util/AttributeSet;)V
    .locals 6

    .line 44
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    const/4 v4, 0x4

    const/4 v5, 0x0

    const/4 v3, 0x0

    move-object v0, p0

    move-object v1, p1

    move-object v2, p2

    invoke-direct/range {v0 .. v5}, Lio/ratex/RaTeXView;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;IILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Landroid/util/AttributeSet;I)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1, p2, p3}, Landroid/view/View;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;I)V

    .line 5
    .line 6
    .line 7
    const-string p1, ""

    .line 8
    .line 9
    iput-object p1, p0, Lio/ratex/RaTeXView;->latex:Ljava/lang/String;

    .line 10
    .line 11
    const/high16 p1, 0x41c00000    # 24.0f

    .line 12
    .line 13
    iput p1, p0, Lio/ratex/RaTeXView;->fontSize:F

    .line 14
    .line 15
    const/4 p1, 0x1

    .line 16
    iput-boolean p1, p0, Lio/ratex/RaTeXView;->displayMode:Z

    .line 17
    .line 18
    const/high16 p1, -0x1000000

    .line 19
    .line 20
    iput p1, p0, Lio/ratex/RaTeXView;->color:I

    .line 21
    .line 22
    sget-object p1, Lhg0;->a:Lec0;

    .line 23
    .line 24
    sget-object p1, Lqo1;->a:Lu21;

    .line 25
    .line 26
    invoke-static {}, Lby3;->a()Lir2;

    .line 27
    .line 28
    .line 29
    move-result-object p2

    .line 30
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    invoke-static {p1, p2}, Lqy3;->e(Le70;Lg70;)Lg70;

    .line 34
    .line 35
    .line 36
    move-result-object p1

    .line 37
    invoke-static {p1}, Lyy3;->a(Lg70;)Ln60;

    .line 38
    .line 39
    .line 40
    move-result-object p1

    .line 41
    iput-object p1, p0, Lio/ratex/RaTeXView;->scope:Lp70;

    .line 42
    .line 43
    return-void
.end method

.method public synthetic constructor <init>(Landroid/content/Context;Landroid/util/AttributeSet;IILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    and-int/lit8 p5, p4, 0x2

    if-eqz p5, :cond_0

    const/4 p2, 0x0

    :cond_0
    and-int/lit8 p4, p4, 0x4

    if-eqz p4, :cond_1

    const/4 p3, 0x0

    .line 45
    :cond_1
    invoke-direct {p0, p1, p2, p3}, Lio/ratex/RaTeXView;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;I)V

    return-void
.end method

.method public static final synthetic access$setRenderer$p(Lio/ratex/RaTeXView;Lio/ratex/RaTeXRenderer;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lio/ratex/RaTeXView;->renderer:Lio/ratex/RaTeXRenderer;

    .line 2
    .line 3
    return-void
.end method

.method private final rerender()V
    .locals 4

    .line 1
    iget-object v0, p0, Lio/ratex/RaTeXView;->renderJob:Lzg1;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    invoke-interface {v0, v1}, Lzg1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 7
    .line 8
    .line 9
    :cond_0
    iget-object v0, p0, Lio/ratex/RaTeXView;->latex:Ljava/lang/String;

    .line 10
    .line 11
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-eqz v0, :cond_1

    .line 16
    .line 17
    iput-object v1, p0, Lio/ratex/RaTeXView;->renderer:Lio/ratex/RaTeXRenderer;

    .line 18
    .line 19
    invoke-virtual {p0}, Landroid/view/View;->requestLayout()V

    .line 20
    .line 21
    .line 22
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    :cond_1
    iget-object v0, p0, Lio/ratex/RaTeXView;->scope:Lp70;

    .line 27
    .line 28
    new-instance v2, Lio/ratex/RaTeXView$rerender$1;

    .line 29
    .line 30
    invoke-direct {v2, p0, v1}, Lio/ratex/RaTeXView$rerender$1;-><init>(Lio/ratex/RaTeXView;Lq60;)V

    .line 31
    .line 32
    .line 33
    const/4 v3, 0x3

    .line 34
    invoke-static {v0, v1, v1, v2, v3}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 35
    .line 36
    .line 37
    move-result-object v0

    .line 38
    iput-object v0, p0, Lio/ratex/RaTeXView;->renderJob:Lzg1;

    .line 39
    .line 40
    return-void
.end method


# virtual methods
.method public final getColor()I
    .locals 0

    .line 1
    iget p0, p0, Lio/ratex/RaTeXView;->color:I

    .line 2
    .line 3
    return p0
.end method

.method public final getDisplayMode()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lio/ratex/RaTeXView;->displayMode:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getFontSize()F
    .locals 0

    .line 1
    iget p0, p0, Lio/ratex/RaTeXView;->fontSize:F

    .line 2
    .line 3
    return p0
.end method

.method public final getLatex()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lio/ratex/RaTeXView;->latex:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOnError()Lkotlin/jvm/functions/Function1;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lio/ratex/RaTeXView;->onError:Lkotlin/jvm/functions/Function1;

    .line 2
    .line 3
    return-object p0
.end method

.method public onAttachedToWindow()V
    .locals 2

    .line 1
    invoke-super {p0}, Landroid/view/View;->onAttachedToWindow()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lio/ratex/RaTeXView;->renderer:Lio/ratex/RaTeXRenderer;

    .line 5
    .line 6
    if-nez v0, :cond_1

    .line 7
    .line 8
    iget-object v0, p0, Lio/ratex/RaTeXView;->latex:Ljava/lang/String;

    .line 9
    .line 10
    invoke-static {v0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-nez v0, :cond_1

    .line 15
    .line 16
    iget-object v0, p0, Lio/ratex/RaTeXView;->renderJob:Lzg1;

    .line 17
    .line 18
    if-eqz v0, :cond_0

    .line 19
    .line 20
    invoke-interface {v0}, Lzg1;->d()Z

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    const/4 v1, 0x1

    .line 25
    if-ne v0, v1, :cond_0

    .line 26
    .line 27
    return-void

    .line 28
    :cond_0
    invoke-direct {p0}, Lio/ratex/RaTeXView;->rerender()V

    .line 29
    .line 30
    .line 31
    :cond_1
    return-void
.end method

.method public onDetachedFromWindow()V
    .locals 2

    .line 1
    invoke-super {p0}, Landroid/view/View;->onDetachedFromWindow()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lio/ratex/RaTeXView;->renderJob:Lzg1;

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-interface {v0, v1}, Lzg1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 10
    .line 11
    .line 12
    :cond_0
    iput-object v1, p0, Lio/ratex/RaTeXView;->renderJob:Lzg1;

    .line 13
    .line 14
    return-void
.end method

.method public onDraw(Landroid/graphics/Canvas;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/graphics/Canvas;->save()I

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0}, Landroid/view/View;->getPaddingLeft()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    int-to-float v0, v0

    .line 12
    invoke-virtual {p0}, Landroid/view/View;->getPaddingTop()I

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    int-to-float v1, v1

    .line 17
    invoke-virtual {p1, v0, v1}, Landroid/graphics/Canvas;->translate(FF)V

    .line 18
    .line 19
    .line 20
    iget-object p0, p0, Lio/ratex/RaTeXView;->renderer:Lio/ratex/RaTeXRenderer;

    .line 21
    .line 22
    if-eqz p0, :cond_0

    .line 23
    .line 24
    invoke-virtual {p0, p1}, Lio/ratex/RaTeXRenderer;->draw(Landroid/graphics/Canvas;)V

    .line 25
    .line 26
    .line 27
    :cond_0
    invoke-virtual {p1}, Landroid/graphics/Canvas;->restore()V

    .line 28
    .line 29
    .line 30
    return-void
.end method

.method public onMeasure(II)V
    .locals 4

    .line 1
    iget-object v0, p0, Lio/ratex/RaTeXView;->renderer:Lio/ratex/RaTeXRenderer;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    const/4 p1, 0x0

    .line 6
    invoke-virtual {p0, p1, p1}, Landroid/view/View;->setMeasuredDimension(II)V

    .line 7
    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    invoke-virtual {v0}, Lio/ratex/RaTeXRenderer;->getWidthPx()F

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    float-to-double v1, v1

    .line 15
    invoke-static {v1, v2}, Ljava/lang/Math;->ceil(D)D

    .line 16
    .line 17
    .line 18
    move-result-wide v1

    .line 19
    double-to-float v1, v1

    .line 20
    float-to-int v1, v1

    .line 21
    invoke-virtual {p0}, Landroid/view/View;->getPaddingLeft()I

    .line 22
    .line 23
    .line 24
    move-result v2

    .line 25
    add-int/2addr v2, v1

    .line 26
    invoke-virtual {p0}, Landroid/view/View;->getPaddingRight()I

    .line 27
    .line 28
    .line 29
    move-result v1

    .line 30
    add-int/2addr v1, v2

    .line 31
    invoke-virtual {p0}, Landroid/view/View;->getSuggestedMinimumWidth()I

    .line 32
    .line 33
    .line 34
    move-result v2

    .line 35
    invoke-static {v1, v2}, Ljava/lang/Math;->max(II)I

    .line 36
    .line 37
    .line 38
    move-result v1

    .line 39
    invoke-virtual {v0}, Lio/ratex/RaTeXRenderer;->getTotalHeightPx()F

    .line 40
    .line 41
    .line 42
    move-result v0

    .line 43
    float-to-double v2, v0

    .line 44
    invoke-static {v2, v3}, Ljava/lang/Math;->ceil(D)D

    .line 45
    .line 46
    .line 47
    move-result-wide v2

    .line 48
    double-to-float v0, v2

    .line 49
    float-to-int v0, v0

    .line 50
    invoke-virtual {p0}, Landroid/view/View;->getPaddingTop()I

    .line 51
    .line 52
    .line 53
    move-result v2

    .line 54
    add-int/2addr v2, v0

    .line 55
    invoke-virtual {p0}, Landroid/view/View;->getPaddingBottom()I

    .line 56
    .line 57
    .line 58
    move-result v0

    .line 59
    add-int/2addr v0, v2

    .line 60
    invoke-virtual {p0}, Landroid/view/View;->getSuggestedMinimumHeight()I

    .line 61
    .line 62
    .line 63
    move-result v2

    .line 64
    invoke-static {v0, v2}, Ljava/lang/Math;->max(II)I

    .line 65
    .line 66
    .line 67
    move-result v0

    .line 68
    invoke-static {v1, p1}, Landroid/view/View;->resolveSize(II)I

    .line 69
    .line 70
    .line 71
    move-result p1

    .line 72
    invoke-static {v0, p2}, Landroid/view/View;->resolveSize(II)I

    .line 73
    .line 74
    .line 75
    move-result p2

    .line 76
    invoke-virtual {p0, p1, p2}, Landroid/view/View;->setMeasuredDimension(II)V

    .line 77
    .line 78
    .line 79
    return-void
.end method

.method public final setColor(I)V
    .locals 1

    .line 1
    iget v0, p0, Lio/ratex/RaTeXView;->color:I

    .line 2
    .line 3
    if-ne v0, p1, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    iput p1, p0, Lio/ratex/RaTeXView;->color:I

    .line 7
    .line 8
    invoke-direct {p0}, Lio/ratex/RaTeXView;->rerender()V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public final setDisplayMode(Z)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lio/ratex/RaTeXView;->displayMode:Z

    .line 2
    .line 3
    if-ne v0, p1, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    iput-boolean p1, p0, Lio/ratex/RaTeXView;->displayMode:Z

    .line 7
    .line 8
    invoke-direct {p0}, Lio/ratex/RaTeXView;->rerender()V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public final setFontSize(F)V
    .locals 1

    .line 1
    iget v0, p0, Lio/ratex/RaTeXView;->fontSize:F

    .line 2
    .line 3
    cmpg-float v0, v0, p1

    .line 4
    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    iput p1, p0, Lio/ratex/RaTeXView;->fontSize:F

    .line 9
    .line 10
    invoke-direct {p0}, Lio/ratex/RaTeXView;->rerender()V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public final setLatex(Ljava/lang/String;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lio/ratex/RaTeXView;->latex:Ljava/lang/String;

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
    iput-object p1, p0, Lio/ratex/RaTeXView;->latex:Ljava/lang/String;

    .line 14
    .line 15
    invoke-direct {p0}, Lio/ratex/RaTeXView;->rerender()V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public final setOnError(Lkotlin/jvm/functions/Function1;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lio/ratex/RaTeXView;->onError:Lkotlin/jvm/functions/Function1;

    .line 2
    .line 3
    return-void
.end method
