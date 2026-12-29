.class public final Lcom/swmansion/enriched/markdown/input/spans/InputBulletSpan;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/text/style/LeadingMarginSpan;
.implements Lcom/swmansion/enriched/markdown/input/formatting/MarkdownSpan;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/spans/InputBulletSpan$Companion;
    }
.end annotation


# static fields
.field private static final BULLET_SIZE_RATIO:F = 0.3f

.field public static final Companion:Lcom/swmansion/enriched/markdown/input/spans/InputBulletSpan$Companion;

.field private static final INDENT_PER_DEPTH_DP:F = 18.0f

.field private static final MARKER_WIDTH_DP:F = 18.0f

.field private static final MIN_BULLET_PX:F = 4.0f

.field private static final RING_STROKE_RATIO:F = 0.15f


# instance fields
.field private final depth:I

.field private final indentPerDepth:F

.field private final markerWidth:F


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/spans/InputBulletSpan$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/input/spans/InputBulletSpan$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/input/spans/InputBulletSpan;->Companion:Lcom/swmansion/enriched/markdown/input/spans/InputBulletSpan$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(IF)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lcom/swmansion/enriched/markdown/input/spans/InputBulletSpan;->depth:I

    .line 5
    .line 6
    const/high16 p1, 0x41900000    # 18.0f

    .line 7
    .line 8
    mul-float/2addr p2, p1

    .line 9
    iput p2, p0, Lcom/swmansion/enriched/markdown/input/spans/InputBulletSpan;->indentPerDepth:F

    .line 10
    .line 11
    iput p2, p0, Lcom/swmansion/enriched/markdown/input/spans/InputBulletSpan;->markerWidth:F

    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public drawLeadingMargin(Landroid/graphics/Canvas;Landroid/graphics/Paint;IIIIILjava/lang/CharSequence;IIZLandroid/text/Layout;)V
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    if-eqz p11, :cond_0

    .line 8
    .line 9
    instance-of v0, p8, Landroid/text/Spanned;

    .line 10
    .line 11
    if-eqz v0, :cond_1

    .line 12
    .line 13
    move-object p5, p8

    .line 14
    check-cast p5, Landroid/text/Spanned;

    .line 15
    .line 16
    invoke-interface {p5, p0}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 17
    .line 18
    .line 19
    move-result p5

    .line 20
    move/from16 v0, p9

    .line 21
    .line 22
    if-eq p5, v0, :cond_1

    .line 23
    .line 24
    :cond_0
    return-void

    .line 25
    :cond_1
    invoke-virtual {p2}, Landroid/graphics/Paint;->getTextSize()F

    .line 26
    .line 27
    .line 28
    move-result p5

    .line 29
    const v0, 0x3e99999a    # 0.3f

    .line 30
    .line 31
    .line 32
    mul-float/2addr p5, v0

    .line 33
    const/high16 v0, 0x40800000    # 4.0f

    .line 34
    .line 35
    cmpg-float v1, p5, v0

    .line 36
    .line 37
    if-gez v1, :cond_2

    .line 38
    .line 39
    move p5, v0

    .line 40
    :cond_2
    const/high16 v0, 0x40000000    # 2.0f

    .line 41
    .line 42
    div-float v1, p5, v0

    .line 43
    .line 44
    int-to-float p3, p3

    .line 45
    iget v2, p0, Lcom/swmansion/enriched/markdown/input/spans/InputBulletSpan;->depth:I

    .line 46
    .line 47
    int-to-float v2, v2

    .line 48
    iget v3, p0, Lcom/swmansion/enriched/markdown/input/spans/InputBulletSpan;->indentPerDepth:F

    .line 49
    .line 50
    mul-float/2addr v2, v3

    .line 51
    iget v3, p0, Lcom/swmansion/enriched/markdown/input/spans/InputBulletSpan;->markerWidth:F

    .line 52
    .line 53
    const/high16 v4, 0x3f000000    # 0.5f

    .line 54
    .line 55
    mul-float/2addr v3, v4

    .line 56
    add-float/2addr v3, v2

    .line 57
    int-to-float p4, p4

    .line 58
    mul-float/2addr v3, p4

    .line 59
    add-float/2addr v3, p3

    .line 60
    invoke-virtual {p2}, Landroid/graphics/Paint;->getFontMetrics()Landroid/graphics/Paint$FontMetrics;

    .line 61
    .line 62
    .line 63
    move-result-object p3

    .line 64
    int-to-float p4, p6

    .line 65
    iget v2, p3, Landroid/graphics/Paint$FontMetrics;->ascent:F

    .line 66
    .line 67
    iget p3, p3, Landroid/graphics/Paint$FontMetrics;->descent:F

    .line 68
    .line 69
    add-float/2addr v2, p3

    .line 70
    div-float/2addr v2, v0

    .line 71
    add-float/2addr v2, p4

    .line 72
    invoke-virtual {p2}, Landroid/graphics/Paint;->getStyle()Landroid/graphics/Paint$Style;

    .line 73
    .line 74
    .line 75
    move-result-object p3

    .line 76
    invoke-virtual {p2}, Landroid/graphics/Paint;->getStrokeWidth()F

    .line 77
    .line 78
    .line 79
    move-result p4

    .line 80
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/spans/InputBulletSpan;->depth:I

    .line 81
    .line 82
    const/4 v4, 0x2

    .line 83
    if-lt p0, v4, :cond_3

    .line 84
    .line 85
    move p0, v4

    .line 86
    :cond_3
    if-eqz p0, :cond_6

    .line 87
    .line 88
    const/4 v4, 0x1

    .line 89
    if-eq p0, v4, :cond_4

    .line 90
    .line 91
    sget-object p0, Landroid/graphics/Paint$Style;->FILL:Landroid/graphics/Paint$Style;

    .line 92
    .line 93
    invoke-virtual {p2, p0}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 94
    .line 95
    .line 96
    sub-float p0, v3, v1

    .line 97
    .line 98
    sub-float p5, v2, v1

    .line 99
    .line 100
    add-float/2addr v3, v1

    .line 101
    add-float/2addr v2, v1

    .line 102
    move p6, p0

    .line 103
    move-object/from16 p10, p2

    .line 104
    .line 105
    move p7, p5

    .line 106
    move/from16 p9, v2

    .line 107
    .line 108
    move p8, v3

    .line 109
    move-object p5, p1

    .line 110
    invoke-virtual/range {p5 .. p10}, Landroid/graphics/Canvas;->drawRect(FFFFLandroid/graphics/Paint;)V

    .line 111
    .line 112
    .line 113
    goto :goto_0

    .line 114
    :cond_4
    sget-object v5, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;

    .line 115
    .line 116
    invoke-virtual {p2, v5}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 117
    .line 118
    .line 119
    const v5, 0x3e19999a    # 0.15f

    .line 120
    .line 121
    .line 122
    mul-float/2addr p5, v5

    .line 123
    const/high16 v5, 0x3f800000    # 1.0f

    .line 124
    .line 125
    cmpg-float v6, p5, v5

    .line 126
    .line 127
    if-gez v6, :cond_5

    .line 128
    .line 129
    move p5, v5

    .line 130
    :cond_5
    invoke-virtual {p2, p5}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 131
    .line 132
    .line 133
    invoke-virtual {p2}, Landroid/graphics/Paint;->getStrokeWidth()F

    .line 134
    .line 135
    .line 136
    move-result p5

    .line 137
    div-float/2addr p5, v0

    .line 138
    sub-float/2addr v1, p5

    .line 139
    invoke-virtual {p1, v3, v2, v1, p2}, Landroid/graphics/Canvas;->drawCircle(FFFLandroid/graphics/Paint;)V

    .line 140
    .line 141
    .line 142
    goto :goto_0

    .line 143
    :cond_6
    sget-object p5, Landroid/graphics/Paint$Style;->FILL:Landroid/graphics/Paint$Style;

    .line 144
    .line 145
    invoke-virtual {p2, p5}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 146
    .line 147
    .line 148
    invoke-virtual {p1, v3, v2, v1, p2}, Landroid/graphics/Canvas;->drawCircle(FFFLandroid/graphics/Paint;)V

    .line 149
    .line 150
    .line 151
    :goto_0
    invoke-virtual {p2, p3}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 152
    .line 153
    .line 154
    invoke-virtual {p2, p4}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 155
    .line 156
    .line 157
    return-void
.end method

.method public final getDepth()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/spans/InputBulletSpan;->depth:I

    .line 2
    .line 3
    return p0
.end method

.method public getLeadingMargin(Z)I
    .locals 1

    .line 1
    iget p1, p0, Lcom/swmansion/enriched/markdown/input/spans/InputBulletSpan;->depth:I

    .line 2
    .line 3
    int-to-float p1, p1

    .line 4
    iget v0, p0, Lcom/swmansion/enriched/markdown/input/spans/InputBulletSpan;->indentPerDepth:F

    .line 5
    .line 6
    mul-float/2addr p1, v0

    .line 7
    iget p0, p0, Lcom/swmansion/enriched/markdown/input/spans/InputBulletSpan;->markerWidth:F

    .line 8
    .line 9
    add-float/2addr p1, p0

    .line 10
    float-to-int p0, p1

    .line 11
    return p0
.end method
