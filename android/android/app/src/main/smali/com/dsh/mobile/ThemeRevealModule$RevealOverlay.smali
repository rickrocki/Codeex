.class final Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;
.super Landroid/view/View;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/ThemeRevealModule;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "RevealOverlay"
.end annotation


# instance fields
.field private final fullRadius:F

.field private final hole:Landroid/graphics/Path;

.field private final originX:F

.field private final originY:F

.field private radius:F

.field private final shot:Landroid/graphics/Bitmap;


# direct methods
.method public constructor <init>(Landroid/content/Context;Landroid/graphics/Bitmap;FF)V
    .locals 8

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0, p1}, Landroid/view/View;-><init>(Landroid/content/Context;)V

    .line 8
    .line 9
    .line 10
    iput-object p2, p0, Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;->shot:Landroid/graphics/Bitmap;

    .line 11
    .line 12
    iput p3, p0, Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;->originX:F

    .line 13
    .line 14
    iput p4, p0, Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;->originY:F

    .line 15
    .line 16
    new-instance p1, Landroid/graphics/Path;

    .line 17
    .line 18
    invoke-direct {p1}, Landroid/graphics/Path;-><init>()V

    .line 19
    .line 20
    .line 21
    iput-object p1, p0, Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;->hole:Landroid/graphics/Path;

    .line 22
    .line 23
    const/4 p1, 0x0

    .line 24
    invoke-virtual {p0, p1}, Landroid/view/View;->setClickable(Z)V

    .line 25
    .line 26
    .line 27
    const/4 v0, 0x2

    .line 28
    invoke-virtual {p0, v0}, Landroid/view/View;->setImportantForAccessibility(I)V

    .line 29
    .line 30
    .line 31
    invoke-virtual {p2}, Landroid/graphics/Bitmap;->getWidth()I

    .line 32
    .line 33
    .line 34
    move-result v1

    .line 35
    int-to-float v1, v1

    .line 36
    invoke-virtual {p2}, Landroid/graphics/Bitmap;->getHeight()I

    .line 37
    .line 38
    .line 39
    move-result p2

    .line 40
    int-to-float p2, p2

    .line 41
    float-to-double v2, p3

    .line 42
    float-to-double v4, p4

    .line 43
    invoke-static {v2, v3, v4, v5}, Ljava/lang/Math;->hypot(DD)D

    .line 44
    .line 45
    .line 46
    move-result-wide v2

    .line 47
    double-to-float v2, v2

    .line 48
    sub-float v3, v1, p3

    .line 49
    .line 50
    float-to-double v3, v3

    .line 51
    float-to-double v5, p4

    .line 52
    invoke-static {v3, v4, v5, v6}, Ljava/lang/Math;->hypot(DD)D

    .line 53
    .line 54
    .line 55
    move-result-wide v3

    .line 56
    double-to-float v3, v3

    .line 57
    float-to-double v4, p3

    .line 58
    sub-float v6, p2, p4

    .line 59
    .line 60
    float-to-double v6, v6

    .line 61
    invoke-static {v4, v5, v6, v7}, Ljava/lang/Math;->hypot(DD)D

    .line 62
    .line 63
    .line 64
    move-result-wide v4

    .line 65
    double-to-float v4, v4

    .line 66
    sub-float/2addr v1, p3

    .line 67
    float-to-double v5, v1

    .line 68
    sub-float/2addr p2, p4

    .line 69
    float-to-double p2, p2

    .line 70
    invoke-static {v5, v6, p2, p3}, Ljava/lang/Math;->hypot(DD)D

    .line 71
    .line 72
    .line 73
    move-result-wide p2

    .line 74
    double-to-float p2, p2

    .line 75
    const/4 p3, 0x3

    .line 76
    new-array p4, p3, [F

    .line 77
    .line 78
    aput v3, p4, p1

    .line 79
    .line 80
    const/4 v1, 0x1

    .line 81
    aput v4, p4, v1

    .line 82
    .line 83
    aput p2, p4, v0

    .line 84
    .line 85
    :goto_0
    if-ge p1, p3, :cond_0

    .line 86
    .line 87
    aget p2, p4, p1

    .line 88
    .line 89
    invoke-static {v2, p2}, Ljava/lang/Math;->max(FF)F

    .line 90
    .line 91
    .line 92
    move-result v2

    .line 93
    add-int/lit8 p1, p1, 0x1

    .line 94
    .line 95
    goto :goto_0

    .line 96
    :cond_0
    const/high16 p1, 0x40000000    # 2.0f

    .line 97
    .line 98
    add-float/2addr v2, p1

    .line 99
    iput v2, p0, Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;->fullRadius:F

    .line 100
    .line 101
    return-void
.end method


# virtual methods
.method public final getFullRadius()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;->fullRadius:F

    .line 2
    .line 3
    return p0
.end method

.method public final getRadius()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;->radius:F

    .line 2
    .line 3
    return p0
.end method

.method public onDraw(Landroid/graphics/Canvas;)V
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget v0, p0, Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;->radius:F

    .line 5
    .line 6
    const/high16 v1, 0x3f000000    # 0.5f

    .line 7
    .line 8
    cmpg-float v0, v0, v1

    .line 9
    .line 10
    const/4 v1, 0x0

    .line 11
    const/4 v2, 0x0

    .line 12
    if-gtz v0, :cond_0

    .line 13
    .line 14
    iget-object p0, p0, Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;->shot:Landroid/graphics/Bitmap;

    .line 15
    .line 16
    invoke-virtual {p1, p0, v2, v2, v1}, Landroid/graphics/Canvas;->drawBitmap(Landroid/graphics/Bitmap;FFLandroid/graphics/Paint;)V

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;->hole:Landroid/graphics/Path;

    .line 21
    .line 22
    invoke-virtual {v0}, Landroid/graphics/Path;->reset()V

    .line 23
    .line 24
    .line 25
    iget-object v0, p0, Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;->hole:Landroid/graphics/Path;

    .line 26
    .line 27
    iget v3, p0, Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;->originX:F

    .line 28
    .line 29
    iget v4, p0, Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;->originY:F

    .line 30
    .line 31
    iget v5, p0, Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;->radius:F

    .line 32
    .line 33
    sget-object v6, Landroid/graphics/Path$Direction;->CW:Landroid/graphics/Path$Direction;

    .line 34
    .line 35
    invoke-virtual {v0, v3, v4, v5, v6}, Landroid/graphics/Path;->addCircle(FFFLandroid/graphics/Path$Direction;)V

    .line 36
    .line 37
    .line 38
    invoke-virtual {p1}, Landroid/graphics/Canvas;->save()I

    .line 39
    .line 40
    .line 41
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 42
    .line 43
    iget-object v3, p0, Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;->hole:Landroid/graphics/Path;

    .line 44
    .line 45
    const/16 v4, 0x1a

    .line 46
    .line 47
    if-lt v0, v4, :cond_1

    .line 48
    .line 49
    invoke-static {p1, v3}, Lzv2;->h(Landroid/graphics/Canvas;Landroid/graphics/Path;)V

    .line 50
    .line 51
    .line 52
    goto :goto_0

    .line 53
    :cond_1
    sget-object v0, Landroid/graphics/Region$Op;->DIFFERENCE:Landroid/graphics/Region$Op;

    .line 54
    .line 55
    invoke-virtual {p1, v3, v0}, Landroid/graphics/Canvas;->clipPath(Landroid/graphics/Path;Landroid/graphics/Region$Op;)Z

    .line 56
    .line 57
    .line 58
    :goto_0
    iget-object p0, p0, Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;->shot:Landroid/graphics/Bitmap;

    .line 59
    .line 60
    invoke-virtual {p1, p0, v2, v2, v1}, Landroid/graphics/Canvas;->drawBitmap(Landroid/graphics/Bitmap;FFLandroid/graphics/Paint;)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {p1}, Landroid/graphics/Canvas;->restore()V

    .line 64
    .line 65
    .line 66
    return-void
.end method

.method public final setRadius(F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/dsh/mobile/ThemeRevealModule$RevealOverlay;->radius:F

    .line 2
    .line 3
    return-void
.end method
