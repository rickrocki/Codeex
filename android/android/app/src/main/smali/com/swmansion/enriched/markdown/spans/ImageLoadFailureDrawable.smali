.class public final Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;
.super Landroid/graphics/drawable/Drawable;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable$Companion;
    }
.end annotation


# static fields
.field public static final BLOCK_GAP_DP:F = 6.0f
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final BLOCK_GLYPH_MAX_DP:F = 32.0f
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final BLOCK_GLYPH_RATIO:F = 0.4f
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final BLOCK_TEXT_PADDING_DP:F = 8.0f
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final CHIP_CORNER_RATIO:F = 0.2f
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final CHIP_FONT_RATIO:F = 0.6f
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final CHIP_GLYPH_RATIO:F = 0.7f
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final CHIP_MAX_WIDTH_DP:F = 200.0f
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final CHIP_PADDING_RATIO:F = 0.2f
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field private static final Companion:Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable$Companion;

.field public static final FILL_ALPHA:F = 0.08f
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final GLYPH_ALPHA:F = 0.45f
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final TEXT_ALPHA:F = 0.7f
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field


# instance fields
.field private final altText:Ljava/lang/String;

.field private final borderRadius:F

.field private final boxRect:Landroid/graphics/RectF;

.field private final density:F

.field private final fillPaint:Landroid/graphics/Paint;

.field private final fontSize:F

.field private final glyphFillPaint:Landroid/graphics/Paint;

.field private final glyphPath:Landroid/graphics/Path;

.field private final glyphRect:Landroid/graphics/RectF;

.field private final glyphStrokePaint:Landroid/graphics/Paint;

.field private final isInline:Z

.field private final textPaint:Landroid/text/TextPaint;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->Companion:Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Ljava/lang/String;IFFZF)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Landroid/graphics/drawable/Drawable;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->altText:Ljava/lang/String;

    .line 8
    .line 9
    iput p3, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->fontSize:F

    .line 10
    .line 11
    iput p4, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->borderRadius:F

    .line 12
    .line 13
    iput-boolean p5, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->isInline:Z

    .line 14
    .line 15
    iput p6, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->density:F

    .line 16
    .line 17
    new-instance p1, Landroid/graphics/Paint;

    .line 18
    .line 19
    const/4 p3, 0x1

    .line 20
    invoke-direct {p1, p3}, Landroid/graphics/Paint;-><init>(I)V

    .line 21
    .line 22
    .line 23
    sget-object p4, Landroid/graphics/Paint$Style;->FILL:Landroid/graphics/Paint$Style;

    .line 24
    .line 25
    invoke-virtual {p1, p4}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 26
    .line 27
    .line 28
    sget-object p5, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->Companion:Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable$Companion;

    .line 29
    .line 30
    const p6, 0x3da3d70a    # 0.08f

    .line 31
    .line 32
    .line 33
    invoke-virtual {p5, p2, p6}, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable$Companion;->withAlpha(IF)I

    .line 34
    .line 35
    .line 36
    move-result p6

    .line 37
    invoke-virtual {p1, p6}, Landroid/graphics/Paint;->setColor(I)V

    .line 38
    .line 39
    .line 40
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->fillPaint:Landroid/graphics/Paint;

    .line 41
    .line 42
    new-instance p1, Landroid/graphics/Paint;

    .line 43
    .line 44
    invoke-direct {p1, p3}, Landroid/graphics/Paint;-><init>(I)V

    .line 45
    .line 46
    .line 47
    invoke-virtual {p1, p4}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 48
    .line 49
    .line 50
    const p4, 0x3ee66666    # 0.45f

    .line 51
    .line 52
    .line 53
    invoke-virtual {p5, p2, p4}, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable$Companion;->withAlpha(IF)I

    .line 54
    .line 55
    .line 56
    move-result p6

    .line 57
    invoke-virtual {p1, p6}, Landroid/graphics/Paint;->setColor(I)V

    .line 58
    .line 59
    .line 60
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphFillPaint:Landroid/graphics/Paint;

    .line 61
    .line 62
    new-instance p1, Landroid/graphics/Paint;

    .line 63
    .line 64
    invoke-direct {p1, p3}, Landroid/graphics/Paint;-><init>(I)V

    .line 65
    .line 66
    .line 67
    sget-object p6, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;

    .line 68
    .line 69
    invoke-virtual {p1, p6}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 70
    .line 71
    .line 72
    invoke-virtual {p5, p2, p4}, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable$Companion;->withAlpha(IF)I

    .line 73
    .line 74
    .line 75
    move-result p4

    .line 76
    invoke-virtual {p1, p4}, Landroid/graphics/Paint;->setColor(I)V

    .line 77
    .line 78
    .line 79
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphStrokePaint:Landroid/graphics/Paint;

    .line 80
    .line 81
    new-instance p1, Landroid/text/TextPaint;

    .line 82
    .line 83
    invoke-direct {p1, p3}, Landroid/text/TextPaint;-><init>(I)V

    .line 84
    .line 85
    .line 86
    const p3, 0x3f333333    # 0.7f

    .line 87
    .line 88
    .line 89
    invoke-virtual {p5, p2, p3}, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable$Companion;->withAlpha(IF)I

    .line 90
    .line 91
    .line 92
    move-result p2

    .line 93
    invoke-virtual {p1, p2}, Landroid/graphics/Paint;->setColor(I)V

    .line 94
    .line 95
    .line 96
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->textPaint:Landroid/text/TextPaint;

    .line 97
    .line 98
    new-instance p1, Landroid/graphics/RectF;

    .line 99
    .line 100
    invoke-direct {p1}, Landroid/graphics/RectF;-><init>()V

    .line 101
    .line 102
    .line 103
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->boxRect:Landroid/graphics/RectF;

    .line 104
    .line 105
    new-instance p1, Landroid/graphics/RectF;

    .line 106
    .line 107
    invoke-direct {p1}, Landroid/graphics/RectF;-><init>()V

    .line 108
    .line 109
    .line 110
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphRect:Landroid/graphics/RectF;

    .line 111
    .line 112
    new-instance p1, Landroid/graphics/Path;

    .line 113
    .line 114
    invoke-direct {p1}, Landroid/graphics/Path;-><init>()V

    .line 115
    .line 116
    .line 117
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphPath:Landroid/graphics/Path;

    .line 118
    .line 119
    return-void
.end method

.method private final centeredBaseline(F)F
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->textPaint:Landroid/text/TextPaint;

    .line 2
    .line 3
    invoke-virtual {v0}, Landroid/graphics/Paint;->descent()F

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->textPaint:Landroid/text/TextPaint;

    .line 8
    .line 9
    invoke-virtual {p0}, Landroid/graphics/Paint;->ascent()F

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    add-float/2addr p0, v0

    .line 14
    const/high16 v0, 0x40000000    # 2.0f

    .line 15
    .line 16
    div-float/2addr p0, v0

    .line 17
    sub-float/2addr p1, p0

    .line 18
    return p1
.end method

.method private final chipFontSize(I)F
    .locals 1

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->fontSize:F

    .line 2
    .line 3
    int-to-float p1, p1

    .line 4
    const v0, 0x3f19999a    # 0.6f

    .line 5
    .line 6
    .line 7
    mul-float/2addr p1, v0

    .line 8
    invoke-static {p0, p1}, Ljava/lang/Math;->min(FF)F

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    return p0
.end method

.method private final drawBlockContent(Landroid/graphics/Canvas;FF)V
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v1, v0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->textPaint:Landroid/text/TextPaint;

    .line 4
    .line 5
    iget v2, v0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->fontSize:F

    .line 6
    .line 7
    invoke-virtual {v1, v2}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 8
    .line 9
    .line 10
    iget-object v1, v0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->textPaint:Landroid/text/TextPaint;

    .line 11
    .line 12
    sget-object v2, Landroid/graphics/Paint$Align;->CENTER:Landroid/graphics/Paint$Align;

    .line 13
    .line 14
    invoke-virtual {v1, v2}, Landroid/graphics/Paint;->setTextAlign(Landroid/graphics/Paint$Align;)V

    .line 15
    .line 16
    .line 17
    const/high16 v1, 0x42000000    # 32.0f

    .line 18
    .line 19
    iget v2, v0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->density:F

    .line 20
    .line 21
    mul-float/2addr v2, v1

    .line 22
    const v1, 0x3ecccccd    # 0.4f

    .line 23
    .line 24
    .line 25
    mul-float v1, v1, p3

    .line 26
    .line 27
    invoke-static {v2, v1}, Ljava/lang/Math;->min(FF)F

    .line 28
    .line 29
    .line 30
    move-result v1

    .line 31
    iget-object v2, v0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->altText:Ljava/lang/String;

    .line 32
    .line 33
    invoke-interface {v2}, Ljava/lang/CharSequence;->length()I

    .line 34
    .line 35
    .line 36
    move-result v2

    .line 37
    const/4 v3, 0x0

    .line 38
    if-nez v2, :cond_0

    .line 39
    .line 40
    move v2, v3

    .line 41
    goto :goto_0

    .line 42
    :cond_0
    iget-object v2, v0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->textPaint:Landroid/text/TextPaint;

    .line 43
    .line 44
    invoke-virtual {v2}, Landroid/graphics/Paint;->descent()F

    .line 45
    .line 46
    .line 47
    move-result v2

    .line 48
    iget-object v4, v0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->textPaint:Landroid/text/TextPaint;

    .line 49
    .line 50
    invoke-virtual {v4}, Landroid/graphics/Paint;->ascent()F

    .line 51
    .line 52
    .line 53
    move-result v4

    .line 54
    sub-float/2addr v2, v4

    .line 55
    :goto_0
    cmpl-float v4, v2, v3

    .line 56
    .line 57
    if-lez v4, :cond_1

    .line 58
    .line 59
    const/high16 v5, 0x40c00000    # 6.0f

    .line 60
    .line 61
    iget v6, v0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->density:F

    .line 62
    .line 63
    mul-float/2addr v6, v5

    .line 64
    goto :goto_1

    .line 65
    :cond_1
    move v6, v3

    .line 66
    :goto_1
    cmpg-float v5, v2, v3

    .line 67
    .line 68
    if-eqz v5, :cond_2

    .line 69
    .line 70
    add-float v5, v1, v6

    .line 71
    .line 72
    add-float/2addr v5, v2

    .line 73
    cmpg-float v5, v5, p3

    .line 74
    .line 75
    if-lez v5, :cond_2

    .line 76
    .line 77
    const/4 v5, 0x0

    .line 78
    goto :goto_2

    .line 79
    :cond_2
    const/4 v5, 0x1

    .line 80
    :goto_2
    if-eqz v5, :cond_3

    .line 81
    .line 82
    add-float v7, v1, v6

    .line 83
    .line 84
    add-float/2addr v7, v2

    .line 85
    goto :goto_3

    .line 86
    :cond_3
    move v7, v2

    .line 87
    :goto_3
    sub-float v7, p3, v7

    .line 88
    .line 89
    const/high16 v8, 0x40000000    # 2.0f

    .line 90
    .line 91
    div-float/2addr v7, v8

    .line 92
    if-eqz v5, :cond_4

    .line 93
    .line 94
    sub-float v5, p2, v1

    .line 95
    .line 96
    div-float/2addr v5, v8

    .line 97
    move-object/from16 v9, p1

    .line 98
    .line 99
    invoke-direct {v0, v9, v5, v7, v1}, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->drawGlyph(Landroid/graphics/Canvas;FFF)V

    .line 100
    .line 101
    .line 102
    add-float/2addr v1, v6

    .line 103
    add-float/2addr v7, v1

    .line 104
    goto :goto_4

    .line 105
    :cond_4
    move-object/from16 v9, p1

    .line 106
    .line 107
    :goto_4
    if-lez v4, :cond_6

    .line 108
    .line 109
    const/high16 v1, 0x41000000    # 8.0f

    .line 110
    .line 111
    iget v4, v0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->density:F

    .line 112
    .line 113
    mul-float/2addr v4, v1

    .line 114
    mul-float/2addr v4, v8

    .line 115
    sub-float v1, p2, v4

    .line 116
    .line 117
    cmpg-float v4, v1, v3

    .line 118
    .line 119
    if-ltz v4, :cond_5

    .line 120
    .line 121
    move v3, v1

    .line 122
    :cond_5
    iget-object v1, v0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->altText:Ljava/lang/String;

    .line 123
    .line 124
    iget-object v4, v0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->textPaint:Landroid/text/TextPaint;

    .line 125
    .line 126
    sget-object v5, Landroid/text/TextUtils$TruncateAt;->END:Landroid/text/TextUtils$TruncateAt;

    .line 127
    .line 128
    invoke-static {v1, v4, v3, v5}, Landroid/text/TextUtils;->ellipsize(Ljava/lang/CharSequence;Landroid/text/TextPaint;FLandroid/text/TextUtils$TruncateAt;)Ljava/lang/CharSequence;

    .line 129
    .line 130
    .line 131
    move-result-object v10

    .line 132
    invoke-interface {v10}, Ljava/lang/CharSequence;->length()I

    .line 133
    .line 134
    .line 135
    move-result v12

    .line 136
    div-float v13, p2, v8

    .line 137
    .line 138
    div-float/2addr v2, v8

    .line 139
    add-float/2addr v2, v7

    .line 140
    invoke-direct {v0, v2}, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->centeredBaseline(F)F

    .line 141
    .line 142
    .line 143
    move-result v14

    .line 144
    iget-object v15, v0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->textPaint:Landroid/text/TextPaint;

    .line 145
    .line 146
    const/4 v11, 0x0

    .line 147
    invoke-virtual/range {v9 .. v15}, Landroid/graphics/Canvas;->drawText(Ljava/lang/CharSequence;IIFFLandroid/graphics/Paint;)V

    .line 148
    .line 149
    .line 150
    :cond_6
    return-void
.end method

.method private final drawChipContent(Landroid/graphics/Canvas;FF)V
    .locals 11

    .line 1
    const v0, 0x3f333333    # 0.7f

    .line 2
    .line 3
    .line 4
    mul-float/2addr v0, p3

    .line 5
    const v1, 0x3e4ccccd    # 0.2f

    .line 6
    .line 7
    .line 8
    mul-float/2addr v1, p3

    .line 9
    sub-float v2, p3, v0

    .line 10
    .line 11
    const/high16 v3, 0x40000000    # 2.0f

    .line 12
    .line 13
    div-float/2addr v2, v3

    .line 14
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->altText:Ljava/lang/String;

    .line 15
    .line 16
    invoke-interface {v4}, Ljava/lang/CharSequence;->length()I

    .line 17
    .line 18
    .line 19
    move-result v4

    .line 20
    if-nez v4, :cond_0

    .line 21
    .line 22
    sub-float/2addr p2, v0

    .line 23
    div-float/2addr p2, v3

    .line 24
    invoke-direct {p0, p1, p2, v2, v0}, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->drawGlyph(Landroid/graphics/Canvas;FFF)V

    .line 25
    .line 26
    .line 27
    return-void

    .line 28
    :cond_0
    invoke-direct {p0, p1, v1, v2, v0}, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->drawGlyph(Landroid/graphics/Canvas;FFF)V

    .line 29
    .line 30
    .line 31
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->textPaint:Landroid/text/TextPaint;

    .line 32
    .line 33
    float-to-int v4, p3

    .line 34
    invoke-direct {p0, v4}, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->chipFontSize(I)F

    .line 35
    .line 36
    .line 37
    move-result v4

    .line 38
    invoke-virtual {v2, v4}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 39
    .line 40
    .line 41
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->textPaint:Landroid/text/TextPaint;

    .line 42
    .line 43
    sget-object v4, Landroid/graphics/Paint$Align;->LEFT:Landroid/graphics/Paint$Align;

    .line 44
    .line 45
    invoke-virtual {v2, v4}, Landroid/graphics/Paint;->setTextAlign(Landroid/graphics/Paint$Align;)V

    .line 46
    .line 47
    .line 48
    add-float/2addr v0, v1

    .line 49
    add-float v8, v0, v1

    .line 50
    .line 51
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->altText:Ljava/lang/String;

    .line 52
    .line 53
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->textPaint:Landroid/text/TextPaint;

    .line 54
    .line 55
    sub-float/2addr p2, v8

    .line 56
    sub-float/2addr p2, v1

    .line 57
    sget-object v1, Landroid/text/TextUtils$TruncateAt;->END:Landroid/text/TextUtils$TruncateAt;

    .line 58
    .line 59
    invoke-static {v0, v2, p2, v1}, Landroid/text/TextUtils;->ellipsize(Ljava/lang/CharSequence;Landroid/text/TextPaint;FLandroid/text/TextUtils$TruncateAt;)Ljava/lang/CharSequence;

    .line 60
    .line 61
    .line 62
    move-result-object v5

    .line 63
    invoke-interface {v5}, Ljava/lang/CharSequence;->length()I

    .line 64
    .line 65
    .line 66
    move-result v7

    .line 67
    div-float/2addr p3, v3

    .line 68
    invoke-direct {p0, p3}, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->centeredBaseline(F)F

    .line 69
    .line 70
    .line 71
    move-result v9

    .line 72
    iget-object v10, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->textPaint:Landroid/text/TextPaint;

    .line 73
    .line 74
    const/4 v6, 0x0

    .line 75
    move-object v4, p1

    .line 76
    invoke-virtual/range {v4 .. v10}, Landroid/graphics/Canvas;->drawText(Ljava/lang/CharSequence;IIFFLandroid/graphics/Paint;)V

    .line 77
    .line 78
    .line 79
    return-void
.end method

.method private final drawGlyph(Landroid/graphics/Canvas;FFF)V
    .locals 7

    .line 1
    const v0, 0x3da3d70a    # 0.08f

    .line 2
    .line 3
    .line 4
    mul-float/2addr v0, p4

    .line 5
    iget v1, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->density:F

    .line 6
    .line 7
    cmpg-float v2, v0, v1

    .line 8
    .line 9
    if-ltz v2, :cond_0

    .line 10
    .line 11
    move v1, v0

    .line 12
    :cond_0
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphRect:Landroid/graphics/RectF;

    .line 13
    .line 14
    const/high16 v3, 0x40000000    # 2.0f

    .line 15
    .line 16
    div-float v3, v1, v3

    .line 17
    .line 18
    add-float v4, p2, v3

    .line 19
    .line 20
    const v5, 0x3e0f5c29    # 0.14f

    .line 21
    .line 22
    .line 23
    mul-float/2addr v5, p4

    .line 24
    add-float v6, p3, v5

    .line 25
    .line 26
    add-float/2addr p2, p4

    .line 27
    sub-float/2addr p2, v3

    .line 28
    add-float/2addr p3, p4

    .line 29
    sub-float/2addr p3, v5

    .line 30
    invoke-virtual {v2, v4, v6, p2, p3}, Landroid/graphics/RectF;->set(FFFF)V

    .line 31
    .line 32
    .line 33
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphRect:Landroid/graphics/RectF;

    .line 34
    .line 35
    invoke-virtual {p2}, Landroid/graphics/RectF;->width()F

    .line 36
    .line 37
    .line 38
    move-result p2

    .line 39
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphRect:Landroid/graphics/RectF;

    .line 40
    .line 41
    invoke-virtual {p3}, Landroid/graphics/RectF;->height()F

    .line 42
    .line 43
    .line 44
    move-result p3

    .line 45
    const v2, 0x3df5c28f    # 0.12f

    .line 46
    .line 47
    .line 48
    mul-float/2addr p4, v2

    .line 49
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphStrokePaint:Landroid/graphics/Paint;

    .line 50
    .line 51
    invoke-virtual {v2, v1}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 52
    .line 53
    .line 54
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphRect:Landroid/graphics/RectF;

    .line 55
    .line 56
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphStrokePaint:Landroid/graphics/Paint;

    .line 57
    .line 58
    invoke-virtual {p1, v2, p4, p4, v3}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V

    .line 59
    .line 60
    .line 61
    iget-object p4, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphRect:Landroid/graphics/RectF;

    .line 62
    .line 63
    iget v2, p4, Landroid/graphics/RectF;->left:F

    .line 64
    .line 65
    const v3, 0x3f1eb852    # 0.62f

    .line 66
    .line 67
    .line 68
    mul-float/2addr v3, p2

    .line 69
    add-float/2addr v3, v2

    .line 70
    add-float/2addr v3, v0

    .line 71
    iget p4, p4, Landroid/graphics/RectF;->top:F

    .line 72
    .line 73
    const v2, 0x3e3851ec    # 0.18f

    .line 74
    .line 75
    .line 76
    mul-float/2addr v2, p3

    .line 77
    add-float/2addr v2, p4

    .line 78
    add-float/2addr v2, v0

    .line 79
    iget-object p4, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphFillPaint:Landroid/graphics/Paint;

    .line 80
    .line 81
    invoke-virtual {p1, v3, v2, v0, p4}, Landroid/graphics/Canvas;->drawCircle(FFFLandroid/graphics/Paint;)V

    .line 82
    .line 83
    .line 84
    iget-object p4, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphRect:Landroid/graphics/RectF;

    .line 85
    .line 86
    iget p4, p4, Landroid/graphics/RectF;->bottom:F

    .line 87
    .line 88
    sub-float/2addr p4, v1

    .line 89
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphPath:Landroid/graphics/Path;

    .line 90
    .line 91
    invoke-virtual {v0}, Landroid/graphics/Path;->rewind()V

    .line 92
    .line 93
    .line 94
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphPath:Landroid/graphics/Path;

    .line 95
    .line 96
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphRect:Landroid/graphics/RectF;

    .line 97
    .line 98
    iget v2, v2, Landroid/graphics/RectF;->left:F

    .line 99
    .line 100
    add-float/2addr v2, v1

    .line 101
    invoke-virtual {v0, v2, p4}, Landroid/graphics/Path;->moveTo(FF)V

    .line 102
    .line 103
    .line 104
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphPath:Landroid/graphics/Path;

    .line 105
    .line 106
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphRect:Landroid/graphics/RectF;

    .line 107
    .line 108
    iget v3, v2, Landroid/graphics/RectF;->left:F

    .line 109
    .line 110
    const v4, 0x3eb851ec    # 0.36f

    .line 111
    .line 112
    .line 113
    mul-float/2addr v4, p2

    .line 114
    add-float/2addr v4, v3

    .line 115
    iget v2, v2, Landroid/graphics/RectF;->top:F

    .line 116
    .line 117
    const v3, 0x3ed70a3d    # 0.42f

    .line 118
    .line 119
    .line 120
    mul-float/2addr v3, p3

    .line 121
    add-float/2addr v3, v2

    .line 122
    invoke-virtual {v0, v4, v3}, Landroid/graphics/Path;->lineTo(FF)V

    .line 123
    .line 124
    .line 125
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphPath:Landroid/graphics/Path;

    .line 126
    .line 127
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphRect:Landroid/graphics/RectF;

    .line 128
    .line 129
    iget v3, v2, Landroid/graphics/RectF;->left:F

    .line 130
    .line 131
    const v4, 0x3f0f5c29    # 0.56f

    .line 132
    .line 133
    .line 134
    mul-float/2addr v4, p2

    .line 135
    add-float/2addr v4, v3

    .line 136
    iget v2, v2, Landroid/graphics/RectF;->top:F

    .line 137
    .line 138
    const v3, 0x3f333333    # 0.7f

    .line 139
    .line 140
    .line 141
    mul-float v5, p3, v3

    .line 142
    .line 143
    add-float/2addr v5, v2

    .line 144
    invoke-virtual {v0, v4, v5}, Landroid/graphics/Path;->lineTo(FF)V

    .line 145
    .line 146
    .line 147
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphPath:Landroid/graphics/Path;

    .line 148
    .line 149
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphRect:Landroid/graphics/RectF;

    .line 150
    .line 151
    iget v4, v2, Landroid/graphics/RectF;->left:F

    .line 152
    .line 153
    mul-float/2addr p2, v3

    .line 154
    add-float/2addr p2, v4

    .line 155
    iget v2, v2, Landroid/graphics/RectF;->top:F

    .line 156
    .line 157
    const v3, 0x3f0a3d71    # 0.54f

    .line 158
    .line 159
    .line 160
    mul-float/2addr p3, v3

    .line 161
    add-float/2addr p3, v2

    .line 162
    invoke-virtual {v0, p2, p3}, Landroid/graphics/Path;->lineTo(FF)V

    .line 163
    .line 164
    .line 165
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphPath:Landroid/graphics/Path;

    .line 166
    .line 167
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphRect:Landroid/graphics/RectF;

    .line 168
    .line 169
    iget p3, p3, Landroid/graphics/RectF;->right:F

    .line 170
    .line 171
    sub-float/2addr p3, v1

    .line 172
    invoke-virtual {p2, p3, p4}, Landroid/graphics/Path;->lineTo(FF)V

    .line 173
    .line 174
    .line 175
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphPath:Landroid/graphics/Path;

    .line 176
    .line 177
    invoke-virtual {p2}, Landroid/graphics/Path;->close()V

    .line 178
    .line 179
    .line 180
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphPath:Landroid/graphics/Path;

    .line 181
    .line 182
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->glyphFillPaint:Landroid/graphics/Paint;

    .line 183
    .line 184
    invoke-virtual {p1, p2, p0}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 185
    .line 186
    .line 187
    return-void
.end method


# virtual methods
.method public final chipWidth(II)I
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->altText:Ljava/lang/String;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_1

    .line 8
    .line 9
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->textPaint:Landroid/text/TextPaint;

    .line 10
    .line 11
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->chipFontSize(I)F

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 16
    .line 17
    .line 18
    int-to-float v0, p1

    .line 19
    const v1, 0x3e4ccccd    # 0.2f

    .line 20
    .line 21
    .line 22
    mul-float/2addr v1, v0

    .line 23
    const v2, 0x3f333333    # 0.7f

    .line 24
    .line 25
    .line 26
    mul-float/2addr v0, v2

    .line 27
    add-float/2addr v0, v1

    .line 28
    add-float/2addr v0, v1

    .line 29
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->textPaint:Landroid/text/TextPaint;

    .line 30
    .line 31
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->altText:Ljava/lang/String;

    .line 32
    .line 33
    invoke-virtual {v2, v3}, Landroid/graphics/Paint;->measureText(Ljava/lang/String;)F

    .line 34
    .line 35
    .line 36
    move-result v2

    .line 37
    float-to-double v2, v2

    .line 38
    invoke-static {v2, v3}, Ljava/lang/Math;->ceil(D)D

    .line 39
    .line 40
    .line 41
    move-result-wide v2

    .line 42
    double-to-float v2, v2

    .line 43
    add-float/2addr v0, v2

    .line 44
    add-float/2addr v0, v1

    .line 45
    const/high16 v1, 0x43480000    # 200.0f

    .line 46
    .line 47
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->density:F

    .line 48
    .line 49
    mul-float/2addr p0, v1

    .line 50
    float-to-int p0, p0

    .line 51
    if-lez p2, :cond_0

    .line 52
    .line 53
    invoke-static {p0, p2}, Ljava/lang/Math;->min(II)I

    .line 54
    .line 55
    .line 56
    move-result p0

    .line 57
    :cond_0
    float-to-double v0, v0

    .line 58
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 59
    .line 60
    .line 61
    move-result-wide v0

    .line 62
    double-to-float p2, v0

    .line 63
    float-to-int p2, p2

    .line 64
    invoke-static {p2, p0}, Ljava/lang/Math;->min(II)I

    .line 65
    .line 66
    .line 67
    move-result p0

    .line 68
    if-ge p0, p1, :cond_2

    .line 69
    .line 70
    :cond_1
    return p1

    .line 71
    :cond_2
    return p0
.end method

.method public draw(Landroid/graphics/Canvas;)V
    .locals 5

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
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    invoke-virtual {v1}, Landroid/graphics/Rect;->height()I

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    int-to-float v1, v1

    .line 22
    const/4 v2, 0x0

    .line 23
    cmpg-float v3, v0, v2

    .line 24
    .line 25
    if-lez v3, :cond_2

    .line 26
    .line 27
    cmpg-float v3, v1, v2

    .line 28
    .line 29
    if-lez v3, :cond_2

    .line 30
    .line 31
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->boxRect:Landroid/graphics/RectF;

    .line 32
    .line 33
    invoke-virtual {v3, v2, v2, v0, v1}, Landroid/graphics/RectF;->set(FFFF)V

    .line 34
    .line 35
    .line 36
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->isInline:Z

    .line 37
    .line 38
    if-eqz v2, :cond_0

    .line 39
    .line 40
    const v2, 0x3e4ccccd    # 0.2f

    .line 41
    .line 42
    .line 43
    mul-float/2addr v2, v1

    .line 44
    goto :goto_0

    .line 45
    :cond_0
    iget v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->borderRadius:F

    .line 46
    .line 47
    :goto_0
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->boxRect:Landroid/graphics/RectF;

    .line 48
    .line 49
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->fillPaint:Landroid/graphics/Paint;

    .line 50
    .line 51
    invoke-virtual {p1, v3, v2, v2, v4}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V

    .line 52
    .line 53
    .line 54
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->isInline:Z

    .line 55
    .line 56
    if-eqz v2, :cond_1

    .line 57
    .line 58
    invoke-direct {p0, p1, v0, v1}, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->drawChipContent(Landroid/graphics/Canvas;FF)V

    .line 59
    .line 60
    .line 61
    return-void

    .line 62
    :cond_1
    invoke-direct {p0, p1, v0, v1}, Lcom/swmansion/enriched/markdown/spans/ImageLoadFailureDrawable;->drawBlockContent(Landroid/graphics/Canvas;FF)V

    .line 63
    .line 64
    .line 65
    :cond_2
    return-void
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
    return-void
.end method

.method public setColorFilter(Landroid/graphics/ColorFilter;)V
    .locals 0

    .line 1
    return-void
.end method
