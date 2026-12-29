.class public final Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$createIconDrawable$1;
.super Landroid/graphics/drawable/Drawable;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->createIconDrawable(Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;)Landroid/graphics/drawable/Drawable;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $icon:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;

.field private final copyGlyph:Lcom/swmansion/enriched/markdown/views/CopyGlyph;

.field private final paint:Landroid/graphics/Paint;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;)V
    .locals 2

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$createIconDrawable$1;->$icon:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;

    .line 2
    .line 3
    invoke-direct {p0}, Landroid/graphics/drawable/Drawable;-><init>()V

    .line 4
    .line 5
    .line 6
    new-instance p1, Landroid/graphics/Paint;

    .line 7
    .line 8
    const/4 v0, 0x1

    .line 9
    invoke-direct {p1, v0}, Landroid/graphics/Paint;-><init>(I)V

    .line 10
    .line 11
    .line 12
    sget-object v0, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;

    .line 13
    .line 14
    invoke-virtual {p1, v0}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 15
    .line 16
    .line 17
    const/high16 v0, 0x3fc00000    # 1.5f

    .line 18
    .line 19
    invoke-static {}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->access$getDensity$p()F

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    mul-float/2addr v1, v0

    .line 24
    invoke-virtual {p1, v1}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 25
    .line 26
    .line 27
    sget-object v0, Landroid/graphics/Paint$Join;->ROUND:Landroid/graphics/Paint$Join;

    .line 28
    .line 29
    invoke-virtual {p1, v0}, Landroid/graphics/Paint;->setStrokeJoin(Landroid/graphics/Paint$Join;)V

    .line 30
    .line 31
    .line 32
    sget-object v0, Landroid/graphics/Paint$Cap;->ROUND:Landroid/graphics/Paint$Cap;

    .line 33
    .line 34
    invoke-virtual {p1, v0}, Landroid/graphics/Paint;->setStrokeCap(Landroid/graphics/Paint$Cap;)V

    .line 35
    .line 36
    .line 37
    const v0, -0xcccccd

    .line 38
    .line 39
    .line 40
    invoke-virtual {p1, v0}, Landroid/graphics/Paint;->setColor(I)V

    .line 41
    .line 42
    .line 43
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$createIconDrawable$1;->paint:Landroid/graphics/Paint;

    .line 44
    .line 45
    new-instance p1, Lcom/swmansion/enriched/markdown/views/CopyGlyph;

    .line 46
    .line 47
    invoke-direct {p1}, Lcom/swmansion/enriched/markdown/views/CopyGlyph;-><init>()V

    .line 48
    .line 49
    .line 50
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$createIconDrawable$1;->copyGlyph:Lcom/swmansion/enriched/markdown/views/CopyGlyph;

    .line 51
    .line 52
    return-void
.end method


# virtual methods
.method public draw(Landroid/graphics/Canvas;)V
    .locals 8

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    invoke-virtual {v0}, Landroid/graphics/Rect;->width()I

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    int-to-float v0, v0

    .line 13
    const/high16 v1, 0x41c00000    # 24.0f

    .line 14
    .line 15
    div-float/2addr v0, v1

    .line 16
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$createIconDrawable$1;->$icon:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;

    .line 17
    .line 18
    sget-object v2, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;->COPY:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;

    .line 19
    .line 20
    if-ne v1, v2, :cond_0

    .line 21
    .line 22
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$createIconDrawable$1;->copyGlyph:Lcom/swmansion/enriched/markdown/views/CopyGlyph;

    .line 23
    .line 24
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    invoke-virtual {v1}, Landroid/graphics/Rect;->width()I

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    int-to-float v1, v1

    .line 33
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$createIconDrawable$1;->paint:Landroid/graphics/Paint;

    .line 34
    .line 35
    invoke-virtual {v0, p1, v1, p0}, Lcom/swmansion/enriched/markdown/views/CopyGlyph;->draw(Landroid/graphics/Canvas;FLandroid/graphics/Paint;)V

    .line 36
    .line 37
    .line 38
    return-void

    .line 39
    :cond_0
    new-instance v1, Landroid/graphics/RectF;

    .line 40
    .line 41
    const/high16 v2, 0x40a00000    # 5.0f

    .line 42
    .line 43
    mul-float/2addr v2, v0

    .line 44
    const/high16 v3, 0x40400000    # 3.0f

    .line 45
    .line 46
    mul-float/2addr v3, v0

    .line 47
    const/high16 v4, 0x41980000    # 19.0f

    .line 48
    .line 49
    mul-float/2addr v4, v0

    .line 50
    const/high16 v5, 0x41a80000    # 21.0f

    .line 51
    .line 52
    mul-float/2addr v5, v0

    .line 53
    invoke-direct {v1, v2, v3, v4, v5}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 54
    .line 55
    .line 56
    const/high16 v2, 0x40200000    # 2.5f

    .line 57
    .line 58
    mul-float/2addr v2, v0

    .line 59
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$createIconDrawable$1;->paint:Landroid/graphics/Paint;

    .line 60
    .line 61
    invoke-virtual {p1, v1, v2, v2, v3}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V

    .line 62
    .line 63
    .line 64
    const/high16 v1, 0x41080000    # 8.5f

    .line 65
    .line 66
    mul-float v3, v0, v1

    .line 67
    .line 68
    const/high16 v1, 0x41100000    # 9.0f

    .line 69
    .line 70
    mul-float v4, v1, v0

    .line 71
    .line 72
    const/high16 v1, 0x41780000    # 15.5f

    .line 73
    .line 74
    mul-float v5, v0, v1

    .line 75
    .line 76
    iget-object v7, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$createIconDrawable$1;->paint:Landroid/graphics/Paint;

    .line 77
    .line 78
    move v6, v4

    .line 79
    move-object v2, p1

    .line 80
    invoke-virtual/range {v2 .. v7}, Landroid/graphics/Canvas;->drawLine(FFFFLandroid/graphics/Paint;)V

    .line 81
    .line 82
    .line 83
    const/high16 p1, 0x41480000    # 12.5f

    .line 84
    .line 85
    mul-float v4, v0, p1

    .line 86
    .line 87
    iget-object v7, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$createIconDrawable$1;->paint:Landroid/graphics/Paint;

    .line 88
    .line 89
    move v6, v4

    .line 90
    invoke-virtual/range {v2 .. v7}, Landroid/graphics/Canvas;->drawLine(FFFFLandroid/graphics/Paint;)V

    .line 91
    .line 92
    .line 93
    const/high16 p1, 0x41800000    # 16.0f

    .line 94
    .line 95
    mul-float v4, p1, v0

    .line 96
    .line 97
    const/high16 p1, 0x41500000    # 13.0f

    .line 98
    .line 99
    mul-float v5, p1, v0

    .line 100
    .line 101
    iget-object v7, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$createIconDrawable$1;->paint:Landroid/graphics/Paint;

    .line 102
    .line 103
    move v6, v4

    .line 104
    invoke-virtual/range {v2 .. v7}, Landroid/graphics/Canvas;->drawLine(FFFFLandroid/graphics/Paint;)V

    .line 105
    .line 106
    .line 107
    return-void
.end method

.method public getIntrinsicHeight()I
    .locals 1

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->INSTANCE:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;

    .line 2
    .line 3
    const/high16 v0, 0x41c00000    # 24.0f

    .line 4
    .line 5
    invoke-static {p0, v0}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->access$getDp(Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;F)I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0
.end method

.method public getIntrinsicWidth()I
    .locals 1

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->INSTANCE:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;

    .line 2
    .line 3
    const/high16 v0, 0x41c00000    # 24.0f

    .line 4
    .line 5
    invoke-static {p0, v0}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->access$getDp(Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;F)I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0
.end method

.method public getOpacity()I
    .locals 0

    .line 1
    const/4 p0, -0x3

    .line 2
    return p0
.end method

.method public setAlpha(I)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$createIconDrawable$1;->paint:Landroid/graphics/Paint;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Landroid/graphics/Paint;->setAlpha(I)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setColorFilter(Landroid/graphics/ColorFilter;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$createIconDrawable$1;->paint:Landroid/graphics/Paint;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Landroid/graphics/Paint;->setColorFilter(Landroid/graphics/ColorFilter;)Landroid/graphics/ColorFilter;

    .line 4
    .line 5
    .line 6
    return-void
.end method
