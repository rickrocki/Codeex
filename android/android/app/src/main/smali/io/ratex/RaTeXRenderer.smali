.class public final Lio/ratex/RaTeXRenderer;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final displayList:Lio/ratex/DisplayList;

.field private final fontSize:F

.field private final paint:Landroid/graphics/Paint;

.field private final textPaint:Landroid/graphics/Paint;

.field private final typefaceLoader:Lkotlin/jvm/functions/Function1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Lio/ratex/DisplayList;FLkotlin/jvm/functions/Function1;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lio/ratex/DisplayList;",
            "F",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lio/ratex/RaTeXRenderer;->displayList:Lio/ratex/DisplayList;

    .line 8
    .line 9
    iput p2, p0, Lio/ratex/RaTeXRenderer;->fontSize:F

    .line 10
    .line 11
    iput-object p3, p0, Lio/ratex/RaTeXRenderer;->typefaceLoader:Lkotlin/jvm/functions/Function1;

    .line 12
    .line 13
    new-instance p1, Landroid/graphics/Paint;

    .line 14
    .line 15
    const/4 p2, 0x1

    .line 16
    invoke-direct {p1, p2}, Landroid/graphics/Paint;-><init>(I)V

    .line 17
    .line 18
    .line 19
    iput-object p1, p0, Lio/ratex/RaTeXRenderer;->paint:Landroid/graphics/Paint;

    .line 20
    .line 21
    new-instance p1, Landroid/graphics/Paint;

    .line 22
    .line 23
    invoke-direct {p1, p2}, Landroid/graphics/Paint;-><init>(I)V

    .line 24
    .line 25
    .line 26
    invoke-virtual {p1, p2}, Landroid/graphics/Paint;->setAntiAlias(Z)V

    .line 27
    .line 28
    .line 29
    iput-object p1, p0, Lio/ratex/RaTeXRenderer;->textPaint:Landroid/graphics/Paint;

    .line 30
    .line 31
    return-void
.end method

.method public synthetic constructor <init>(Lio/ratex/DisplayList;FLkotlin/jvm/functions/Function1;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    and-int/lit8 p4, p4, 0x4

    if-eqz p4, :cond_0

    const/4 p3, 0x0

    .line 32
    :cond_0
    invoke-direct {p0, p1, p2, p3}, Lio/ratex/RaTeXRenderer;-><init>(Lio/ratex/DisplayList;FLkotlin/jvm/functions/Function1;)V

    return-void
.end method

.method private final applyColor(Landroid/graphics/Paint;Lio/ratex/RaTeXColor;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Lio/ratex/RaTeXColor;->toArgb()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    invoke-virtual {p1, p0}, Landroid/graphics/Paint;->setColor(I)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method private final buildAndroidPath(Ljava/util/List;FF)Landroid/graphics/Path;
    .locals 10
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "+",
            "Lio/ratex/PathCommand;",
            ">;FF)",
            "Landroid/graphics/Path;"
        }
    .end annotation

    .line 1
    new-instance v0, Landroid/graphics/Path;

    .line 2
    .line 3
    invoke-direct {v0}, Landroid/graphics/Path;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    :cond_0
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    if-eqz v1, :cond_5

    .line 15
    .line 16
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    check-cast v1, Lio/ratex/PathCommand;

    .line 21
    .line 22
    instance-of v2, v1, Lio/ratex/PathCommand$MoveTo;

    .line 23
    .line 24
    if-eqz v2, :cond_1

    .line 25
    .line 26
    check-cast v1, Lio/ratex/PathCommand$MoveTo;

    .line 27
    .line 28
    invoke-virtual {v1}, Lio/ratex/PathCommand$MoveTo;->getX()D

    .line 29
    .line 30
    .line 31
    move-result-wide v2

    .line 32
    invoke-direct {p0, v2, v3}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 33
    .line 34
    .line 35
    move-result v2

    .line 36
    add-float/2addr v2, p2

    .line 37
    invoke-virtual {v1}, Lio/ratex/PathCommand$MoveTo;->getY()D

    .line 38
    .line 39
    .line 40
    move-result-wide v3

    .line 41
    invoke-direct {p0, v3, v4}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 42
    .line 43
    .line 44
    move-result v1

    .line 45
    add-float/2addr v1, p3

    .line 46
    invoke-virtual {v0, v2, v1}, Landroid/graphics/Path;->moveTo(FF)V

    .line 47
    .line 48
    .line 49
    goto :goto_0

    .line 50
    :cond_1
    instance-of v2, v1, Lio/ratex/PathCommand$LineTo;

    .line 51
    .line 52
    if-eqz v2, :cond_2

    .line 53
    .line 54
    check-cast v1, Lio/ratex/PathCommand$LineTo;

    .line 55
    .line 56
    invoke-virtual {v1}, Lio/ratex/PathCommand$LineTo;->getX()D

    .line 57
    .line 58
    .line 59
    move-result-wide v2

    .line 60
    invoke-direct {p0, v2, v3}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 61
    .line 62
    .line 63
    move-result v2

    .line 64
    add-float/2addr v2, p2

    .line 65
    invoke-virtual {v1}, Lio/ratex/PathCommand$LineTo;->getY()D

    .line 66
    .line 67
    .line 68
    move-result-wide v3

    .line 69
    invoke-direct {p0, v3, v4}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 70
    .line 71
    .line 72
    move-result v1

    .line 73
    add-float/2addr v1, p3

    .line 74
    invoke-virtual {v0, v2, v1}, Landroid/graphics/Path;->lineTo(FF)V

    .line 75
    .line 76
    .line 77
    goto :goto_0

    .line 78
    :cond_2
    instance-of v2, v1, Lio/ratex/PathCommand$CubicTo;

    .line 79
    .line 80
    if-eqz v2, :cond_3

    .line 81
    .line 82
    check-cast v1, Lio/ratex/PathCommand$CubicTo;

    .line 83
    .line 84
    invoke-virtual {v1}, Lio/ratex/PathCommand$CubicTo;->getX1()D

    .line 85
    .line 86
    .line 87
    move-result-wide v2

    .line 88
    invoke-direct {p0, v2, v3}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 89
    .line 90
    .line 91
    move-result v2

    .line 92
    add-float/2addr v2, p2

    .line 93
    invoke-virtual {v1}, Lio/ratex/PathCommand$CubicTo;->getY1()D

    .line 94
    .line 95
    .line 96
    move-result-wide v3

    .line 97
    invoke-direct {p0, v3, v4}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 98
    .line 99
    .line 100
    move-result v3

    .line 101
    add-float/2addr v3, p3

    .line 102
    invoke-virtual {v1}, Lio/ratex/PathCommand$CubicTo;->getX2()D

    .line 103
    .line 104
    .line 105
    move-result-wide v4

    .line 106
    invoke-direct {p0, v4, v5}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 107
    .line 108
    .line 109
    move-result v4

    .line 110
    add-float/2addr v4, p2

    .line 111
    invoke-virtual {v1}, Lio/ratex/PathCommand$CubicTo;->getY2()D

    .line 112
    .line 113
    .line 114
    move-result-wide v5

    .line 115
    invoke-direct {p0, v5, v6}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 116
    .line 117
    .line 118
    move-result v5

    .line 119
    add-float/2addr v5, p3

    .line 120
    invoke-virtual {v1}, Lio/ratex/PathCommand$CubicTo;->getX()D

    .line 121
    .line 122
    .line 123
    move-result-wide v6

    .line 124
    invoke-direct {p0, v6, v7}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 125
    .line 126
    .line 127
    move-result v6

    .line 128
    add-float/2addr v6, p2

    .line 129
    invoke-virtual {v1}, Lio/ratex/PathCommand$CubicTo;->getY()D

    .line 130
    .line 131
    .line 132
    move-result-wide v7

    .line 133
    invoke-direct {p0, v7, v8}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 134
    .line 135
    .line 136
    move-result v1

    .line 137
    add-float/2addr v1, p3

    .line 138
    move v9, v6

    .line 139
    move v6, v1

    .line 140
    move v1, v2

    .line 141
    move v2, v3

    .line 142
    move v3, v4

    .line 143
    move v4, v5

    .line 144
    move v5, v9

    .line 145
    invoke-virtual/range {v0 .. v6}, Landroid/graphics/Path;->cubicTo(FFFFFF)V

    .line 146
    .line 147
    .line 148
    goto/16 :goto_0

    .line 149
    .line 150
    :cond_3
    instance-of v2, v1, Lio/ratex/PathCommand$QuadTo;

    .line 151
    .line 152
    if-eqz v2, :cond_4

    .line 153
    .line 154
    check-cast v1, Lio/ratex/PathCommand$QuadTo;

    .line 155
    .line 156
    invoke-virtual {v1}, Lio/ratex/PathCommand$QuadTo;->getX1()D

    .line 157
    .line 158
    .line 159
    move-result-wide v2

    .line 160
    invoke-direct {p0, v2, v3}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 161
    .line 162
    .line 163
    move-result v2

    .line 164
    add-float/2addr v2, p2

    .line 165
    invoke-virtual {v1}, Lio/ratex/PathCommand$QuadTo;->getY1()D

    .line 166
    .line 167
    .line 168
    move-result-wide v3

    .line 169
    invoke-direct {p0, v3, v4}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 170
    .line 171
    .line 172
    move-result v3

    .line 173
    add-float/2addr v3, p3

    .line 174
    invoke-virtual {v1}, Lio/ratex/PathCommand$QuadTo;->getX()D

    .line 175
    .line 176
    .line 177
    move-result-wide v4

    .line 178
    invoke-direct {p0, v4, v5}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 179
    .line 180
    .line 181
    move-result v4

    .line 182
    add-float/2addr v4, p2

    .line 183
    invoke-virtual {v1}, Lio/ratex/PathCommand$QuadTo;->getY()D

    .line 184
    .line 185
    .line 186
    move-result-wide v5

    .line 187
    invoke-direct {p0, v5, v6}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 188
    .line 189
    .line 190
    move-result v1

    .line 191
    add-float/2addr v1, p3

    .line 192
    invoke-virtual {v0, v2, v3, v4, v1}, Landroid/graphics/Path;->quadTo(FFFF)V

    .line 193
    .line 194
    .line 195
    goto/16 :goto_0

    .line 196
    .line 197
    :cond_4
    sget-object v2, Lio/ratex/PathCommand$Close;->INSTANCE:Lio/ratex/PathCommand$Close;

    .line 198
    .line 199
    invoke-static {v1, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 200
    .line 201
    .line 202
    move-result v1

    .line 203
    if-eqz v1, :cond_0

    .line 204
    .line 205
    invoke-virtual {v0}, Landroid/graphics/Path;->close()V

    .line 206
    .line 207
    .line 208
    goto/16 :goto_0

    .line 209
    .line 210
    :cond_5
    return-object v0
.end method

.method public static synthetic buildAndroidPath$default(Lio/ratex/RaTeXRenderer;Ljava/util/List;FFILjava/lang/Object;)Landroid/graphics/Path;
    .locals 1

    .line 1
    and-int/lit8 p5, p4, 0x2

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-eqz p5, :cond_0

    .line 5
    .line 6
    move p2, v0

    .line 7
    :cond_0
    and-int/lit8 p4, p4, 0x4

    .line 8
    .line 9
    if-eqz p4, :cond_1

    .line 10
    .line 11
    move p3, v0

    .line 12
    :cond_1
    invoke-direct {p0, p1, p2, p3}, Lio/ratex/RaTeXRenderer;->buildAndroidPath(Ljava/util/List;FF)Landroid/graphics/Path;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method

.method private final drawGlyph(Landroid/graphics/Canvas;Lio/ratex/DisplayItem$GlyphPath;)V
    .locals 5

    .line 1
    iget-object v0, p0, Lio/ratex/RaTeXRenderer;->typefaceLoader:Lkotlin/jvm/functions/Function1;

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    invoke-virtual {p2}, Lio/ratex/DisplayItem$GlyphPath;->getFont()Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    invoke-interface {v0, v1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    check-cast v0, Landroid/graphics/Typeface;

    .line 14
    .line 15
    if-eqz v0, :cond_1

    .line 16
    .line 17
    invoke-virtual {p2}, Lio/ratex/DisplayItem$GlyphPath;->getCharCode()I

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    invoke-static {v1}, Ljava/lang/Character;->isValidCodePoint(I)Z

    .line 22
    .line 23
    .line 24
    move-result v2

    .line 25
    if-nez v2, :cond_0

    .line 26
    .line 27
    const/16 p0, 0x10

    .line 28
    .line 29
    invoke-static {p0}, Lcy3;->a(I)V

    .line 30
    .line 31
    .line 32
    invoke-static {v1, p0}, Ljava/lang/Integer;->toString(II)Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 37
    .line 38
    .line 39
    invoke-virtual {p2}, Lio/ratex/DisplayItem$GlyphPath;->getFont()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object p1

    .line 43
    new-instance p2, Ljava/lang/StringBuilder;

    .line 44
    .line 45
    const-string v0, "Invalid Unicode code point: "

    .line 46
    .line 47
    invoke-direct {p2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    invoke-virtual {p2, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    const-string v0, " (0x"

    .line 54
    .line 55
    invoke-virtual {p2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 56
    .line 57
    .line 58
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 59
    .line 60
    .line 61
    const-string p0, ") in font \'"

    .line 62
    .line 63
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 64
    .line 65
    .line 66
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 67
    .line 68
    .line 69
    const-string p0, "\' \u2014 skipping glyph"

    .line 70
    .line 71
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 72
    .line 73
    .line 74
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object p0

    .line 78
    const-string p1, "RaTeXRenderer"

    .line 79
    .line 80
    invoke-static {p1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 81
    .line 82
    .line 83
    return-void

    .line 84
    :cond_0
    invoke-virtual {p1}, Landroid/graphics/Canvas;->save()I

    .line 85
    .line 86
    .line 87
    invoke-virtual {p2}, Lio/ratex/DisplayItem$GlyphPath;->getX()D

    .line 88
    .line 89
    .line 90
    move-result-wide v2

    .line 91
    invoke-direct {p0, v2, v3}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 92
    .line 93
    .line 94
    move-result v2

    .line 95
    invoke-virtual {p2}, Lio/ratex/DisplayItem$GlyphPath;->getY()D

    .line 96
    .line 97
    .line 98
    move-result-wide v3

    .line 99
    invoke-direct {p0, v3, v4}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 100
    .line 101
    .line 102
    move-result v3

    .line 103
    invoke-virtual {p1, v2, v3}, Landroid/graphics/Canvas;->translate(FF)V

    .line 104
    .line 105
    .line 106
    invoke-static {v1}, Ljava/lang/Character;->toChars(I)[C

    .line 107
    .line 108
    .line 109
    move-result-object v1

    .line 110
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 111
    .line 112
    .line 113
    new-instance v2, Ljava/lang/String;

    .line 114
    .line 115
    invoke-direct {v2, v1}, Ljava/lang/String;-><init>([C)V

    .line 116
    .line 117
    .line 118
    iget-object v1, p0, Lio/ratex/RaTeXRenderer;->textPaint:Landroid/graphics/Paint;

    .line 119
    .line 120
    invoke-virtual {v1, v0}, Landroid/graphics/Paint;->setTypeface(Landroid/graphics/Typeface;)Landroid/graphics/Typeface;

    .line 121
    .line 122
    .line 123
    iget-object v0, p0, Lio/ratex/RaTeXRenderer;->textPaint:Landroid/graphics/Paint;

    .line 124
    .line 125
    iget v1, p0, Lio/ratex/RaTeXRenderer;->fontSize:F

    .line 126
    .line 127
    invoke-virtual {p2}, Lio/ratex/DisplayItem$GlyphPath;->getScale()D

    .line 128
    .line 129
    .line 130
    move-result-wide v3

    .line 131
    double-to-float v3, v3

    .line 132
    mul-float/2addr v1, v3

    .line 133
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 134
    .line 135
    .line 136
    iget-object v0, p0, Lio/ratex/RaTeXRenderer;->textPaint:Landroid/graphics/Paint;

    .line 137
    .line 138
    invoke-virtual {p2}, Lio/ratex/DisplayItem$GlyphPath;->getColor()Lio/ratex/RaTeXColor;

    .line 139
    .line 140
    .line 141
    move-result-object p2

    .line 142
    invoke-virtual {p2}, Lio/ratex/RaTeXColor;->toArgb()I

    .line 143
    .line 144
    .line 145
    move-result p2

    .line 146
    invoke-virtual {v0, p2}, Landroid/graphics/Paint;->setColor(I)V

    .line 147
    .line 148
    .line 149
    iget-object p2, p0, Lio/ratex/RaTeXRenderer;->textPaint:Landroid/graphics/Paint;

    .line 150
    .line 151
    sget-object v0, Landroid/graphics/Paint$Style;->FILL:Landroid/graphics/Paint$Style;

    .line 152
    .line 153
    invoke-virtual {p2, v0}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 154
    .line 155
    .line 156
    iget-object p0, p0, Lio/ratex/RaTeXRenderer;->textPaint:Landroid/graphics/Paint;

    .line 157
    .line 158
    const/4 p2, 0x0

    .line 159
    invoke-virtual {p1, v2, p2, p2, p0}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    .line 160
    .line 161
    .line 162
    invoke-virtual {p1}, Landroid/graphics/Canvas;->restore()V

    .line 163
    .line 164
    .line 165
    :cond_1
    return-void
.end method

.method private final drawLine(Landroid/graphics/Canvas;Lio/ratex/DisplayItem$Line;)V
    .locals 10

    .line 1
    invoke-virtual {p2}, Lio/ratex/DisplayItem$Line;->getThickness()D

    .line 2
    .line 3
    .line 4
    move-result-wide v0

    .line 5
    iget v2, p0, Lio/ratex/RaTeXRenderer;->fontSize:F

    .line 6
    .line 7
    float-to-double v2, v2

    .line 8
    mul-double/2addr v0, v2

    .line 9
    double-to-float v0, v0

    .line 10
    const/high16 v1, 0x3f000000    # 0.5f

    .line 11
    .line 12
    invoke-static {v1, v0}, Ljava/lang/Math;->max(FF)F

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    const/high16 v1, 0x40000000    # 2.0f

    .line 17
    .line 18
    div-float v1, v0, v1

    .line 19
    .line 20
    invoke-virtual {p2}, Lio/ratex/DisplayItem$Line;->getX()D

    .line 21
    .line 22
    .line 23
    move-result-wide v2

    .line 24
    invoke-direct {p0, v2, v3}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 25
    .line 26
    .line 27
    move-result v5

    .line 28
    invoke-virtual {p2}, Lio/ratex/DisplayItem$Line;->getY()D

    .line 29
    .line 30
    .line 31
    move-result-wide v2

    .line 32
    invoke-direct {p0, v2, v3}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 33
    .line 34
    .line 35
    move-result v2

    .line 36
    sub-float v6, v2, v1

    .line 37
    .line 38
    invoke-virtual {p2}, Lio/ratex/DisplayItem$Line;->getX()D

    .line 39
    .line 40
    .line 41
    move-result-wide v2

    .line 42
    invoke-virtual {p2}, Lio/ratex/DisplayItem$Line;->getWidth()D

    .line 43
    .line 44
    .line 45
    move-result-wide v7

    .line 46
    add-double/2addr v7, v2

    .line 47
    invoke-direct {p0, v7, v8}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 48
    .line 49
    .line 50
    move-result v7

    .line 51
    invoke-virtual {p2}, Lio/ratex/DisplayItem$Line;->getY()D

    .line 52
    .line 53
    .line 54
    move-result-wide v2

    .line 55
    invoke-direct {p0, v2, v3}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 56
    .line 57
    .line 58
    move-result v2

    .line 59
    add-float v8, v2, v1

    .line 60
    .line 61
    iget-object v1, p0, Lio/ratex/RaTeXRenderer;->paint:Landroid/graphics/Paint;

    .line 62
    .line 63
    invoke-virtual {p2}, Lio/ratex/DisplayItem$Line;->getColor()Lio/ratex/RaTeXColor;

    .line 64
    .line 65
    .line 66
    move-result-object v2

    .line 67
    invoke-direct {p0, v1, v2}, Lio/ratex/RaTeXRenderer;->applyColor(Landroid/graphics/Paint;Lio/ratex/RaTeXColor;)V

    .line 68
    .line 69
    .line 70
    invoke-virtual {p2}, Lio/ratex/DisplayItem$Line;->getDashed()Z

    .line 71
    .line 72
    .line 73
    move-result v1

    .line 74
    iget-object v2, p0, Lio/ratex/RaTeXRenderer;->paint:Landroid/graphics/Paint;

    .line 75
    .line 76
    if-eqz v1, :cond_0

    .line 77
    .line 78
    const/high16 v1, 0x40400000    # 3.0f

    .line 79
    .line 80
    mul-float/2addr v1, v0

    .line 81
    sget-object v3, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;

    .line 82
    .line 83
    invoke-virtual {v2, v3}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 84
    .line 85
    .line 86
    iget-object v2, p0, Lio/ratex/RaTeXRenderer;->paint:Landroid/graphics/Paint;

    .line 87
    .line 88
    invoke-virtual {v2, v0}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 89
    .line 90
    .line 91
    iget-object v0, p0, Lio/ratex/RaTeXRenderer;->paint:Landroid/graphics/Paint;

    .line 92
    .line 93
    sget-object v2, Landroid/graphics/Paint$Cap;->BUTT:Landroid/graphics/Paint$Cap;

    .line 94
    .line 95
    invoke-virtual {v0, v2}, Landroid/graphics/Paint;->setStrokeCap(Landroid/graphics/Paint$Cap;)V

    .line 96
    .line 97
    .line 98
    iget-object v0, p0, Lio/ratex/RaTeXRenderer;->paint:Landroid/graphics/Paint;

    .line 99
    .line 100
    new-instance v2, Landroid/graphics/DashPathEffect;

    .line 101
    .line 102
    const/4 v3, 0x2

    .line 103
    new-array v3, v3, [F

    .line 104
    .line 105
    const/4 v4, 0x0

    .line 106
    aput v1, v3, v4

    .line 107
    .line 108
    const/4 v4, 0x1

    .line 109
    aput v1, v3, v4

    .line 110
    .line 111
    const/4 v1, 0x0

    .line 112
    invoke-direct {v2, v3, v1}, Landroid/graphics/DashPathEffect;-><init>([FF)V

    .line 113
    .line 114
    .line 115
    invoke-virtual {v0, v2}, Landroid/graphics/Paint;->setPathEffect(Landroid/graphics/PathEffect;)Landroid/graphics/PathEffect;

    .line 116
    .line 117
    .line 118
    new-instance v0, Landroid/graphics/Path;

    .line 119
    .line 120
    invoke-direct {v0}, Landroid/graphics/Path;-><init>()V

    .line 121
    .line 122
    .line 123
    invoke-virtual {p2}, Lio/ratex/DisplayItem$Line;->getY()D

    .line 124
    .line 125
    .line 126
    move-result-wide v1

    .line 127
    invoke-direct {p0, v1, v2}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 128
    .line 129
    .line 130
    move-result v1

    .line 131
    invoke-virtual {v0, v5, v1}, Landroid/graphics/Path;->moveTo(FF)V

    .line 132
    .line 133
    .line 134
    invoke-virtual {p2}, Lio/ratex/DisplayItem$Line;->getY()D

    .line 135
    .line 136
    .line 137
    move-result-wide v1

    .line 138
    invoke-direct {p0, v1, v2}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 139
    .line 140
    .line 141
    move-result p2

    .line 142
    invoke-virtual {v0, v7, p2}, Landroid/graphics/Path;->lineTo(FF)V

    .line 143
    .line 144
    .line 145
    iget-object p2, p0, Lio/ratex/RaTeXRenderer;->paint:Landroid/graphics/Paint;

    .line 146
    .line 147
    invoke-virtual {p1, v0, p2}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 148
    .line 149
    .line 150
    iget-object p0, p0, Lio/ratex/RaTeXRenderer;->paint:Landroid/graphics/Paint;

    .line 151
    .line 152
    const/4 p1, 0x0

    .line 153
    invoke-virtual {p0, p1}, Landroid/graphics/Paint;->setPathEffect(Landroid/graphics/PathEffect;)Landroid/graphics/PathEffect;

    .line 154
    .line 155
    .line 156
    return-void

    .line 157
    :cond_0
    sget-object p2, Landroid/graphics/Paint$Style;->FILL:Landroid/graphics/Paint$Style;

    .line 158
    .line 159
    invoke-virtual {v2, p2}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 160
    .line 161
    .line 162
    iget-object v9, p0, Lio/ratex/RaTeXRenderer;->paint:Landroid/graphics/Paint;

    .line 163
    .line 164
    move-object v4, p1

    .line 165
    invoke-virtual/range {v4 .. v9}, Landroid/graphics/Canvas;->drawRect(FFFFLandroid/graphics/Paint;)V

    .line 166
    .line 167
    .line 168
    return-void
.end method

.method private final drawPath(Landroid/graphics/Canvas;Lio/ratex/DisplayItem$Path;)V
    .locals 4

    .line 1
    invoke-virtual {p2}, Lio/ratex/DisplayItem$Path;->getCommands()Ljava/util/List;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {p2}, Lio/ratex/DisplayItem$Path;->getX()D

    .line 6
    .line 7
    .line 8
    move-result-wide v1

    .line 9
    invoke-direct {p0, v1, v2}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    invoke-virtual {p2}, Lio/ratex/DisplayItem$Path;->getY()D

    .line 14
    .line 15
    .line 16
    move-result-wide v2

    .line 17
    invoke-direct {p0, v2, v3}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    invoke-direct {p0, v0, v1, v2}, Lio/ratex/RaTeXRenderer;->buildAndroidPath(Ljava/util/List;FF)Landroid/graphics/Path;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    iget-object v1, p0, Lio/ratex/RaTeXRenderer;->paint:Landroid/graphics/Paint;

    .line 26
    .line 27
    invoke-virtual {p2}, Lio/ratex/DisplayItem$Path;->getColor()Lio/ratex/RaTeXColor;

    .line 28
    .line 29
    .line 30
    move-result-object v2

    .line 31
    invoke-direct {p0, v1, v2}, Lio/ratex/RaTeXRenderer;->applyColor(Landroid/graphics/Paint;Lio/ratex/RaTeXColor;)V

    .line 32
    .line 33
    .line 34
    iget-object v1, p0, Lio/ratex/RaTeXRenderer;->paint:Landroid/graphics/Paint;

    .line 35
    .line 36
    invoke-virtual {p2}, Lio/ratex/DisplayItem$Path;->getFill()Z

    .line 37
    .line 38
    .line 39
    move-result p2

    .line 40
    if-eqz p2, :cond_0

    .line 41
    .line 42
    sget-object p2, Landroid/graphics/Paint$Style;->FILL:Landroid/graphics/Paint$Style;

    .line 43
    .line 44
    goto :goto_0

    .line 45
    :cond_0
    sget-object p2, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;

    .line 46
    .line 47
    :goto_0
    invoke-virtual {v1, p2}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 48
    .line 49
    .line 50
    iget-object p0, p0, Lio/ratex/RaTeXRenderer;->paint:Landroid/graphics/Paint;

    .line 51
    .line 52
    invoke-virtual {p1, v0, p0}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 53
    .line 54
    .line 55
    return-void
.end method

.method private final drawRect(Landroid/graphics/Canvas;Lio/ratex/DisplayItem$Rect;)V
    .locals 8

    .line 1
    iget-object v0, p0, Lio/ratex/RaTeXRenderer;->paint:Landroid/graphics/Paint;

    .line 2
    .line 3
    sget-object v1, Landroid/graphics/Paint$Style;->FILL:Landroid/graphics/Paint$Style;

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 6
    .line 7
    .line 8
    iget-object v0, p0, Lio/ratex/RaTeXRenderer;->paint:Landroid/graphics/Paint;

    .line 9
    .line 10
    invoke-virtual {p2}, Lio/ratex/DisplayItem$Rect;->getColor()Lio/ratex/RaTeXColor;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    invoke-direct {p0, v0, v1}, Lio/ratex/RaTeXRenderer;->applyColor(Landroid/graphics/Paint;Lio/ratex/RaTeXColor;)V

    .line 15
    .line 16
    .line 17
    invoke-virtual {p2}, Lio/ratex/DisplayItem$Rect;->getX()D

    .line 18
    .line 19
    .line 20
    move-result-wide v0

    .line 21
    invoke-direct {p0, v0, v1}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 22
    .line 23
    .line 24
    move-result v3

    .line 25
    invoke-virtual {p2}, Lio/ratex/DisplayItem$Rect;->getY()D

    .line 26
    .line 27
    .line 28
    move-result-wide v0

    .line 29
    invoke-direct {p0, v0, v1}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 30
    .line 31
    .line 32
    move-result v4

    .line 33
    invoke-virtual {p2}, Lio/ratex/DisplayItem$Rect;->getX()D

    .line 34
    .line 35
    .line 36
    move-result-wide v0

    .line 37
    invoke-virtual {p2}, Lio/ratex/DisplayItem$Rect;->getWidth()D

    .line 38
    .line 39
    .line 40
    move-result-wide v5

    .line 41
    add-double/2addr v5, v0

    .line 42
    invoke-direct {p0, v5, v6}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 43
    .line 44
    .line 45
    move-result v5

    .line 46
    invoke-virtual {p2}, Lio/ratex/DisplayItem$Rect;->getY()D

    .line 47
    .line 48
    .line 49
    move-result-wide v0

    .line 50
    invoke-virtual {p2}, Lio/ratex/DisplayItem$Rect;->getHeight()D

    .line 51
    .line 52
    .line 53
    move-result-wide v6

    .line 54
    add-double/2addr v6, v0

    .line 55
    invoke-direct {p0, v6, v7}, Lio/ratex/RaTeXRenderer;->em(D)F

    .line 56
    .line 57
    .line 58
    move-result v6

    .line 59
    iget-object v7, p0, Lio/ratex/RaTeXRenderer;->paint:Landroid/graphics/Paint;

    .line 60
    .line 61
    move-object v2, p1

    .line 62
    invoke-virtual/range {v2 .. v7}, Landroid/graphics/Canvas;->drawRect(FFFFLandroid/graphics/Paint;)V

    .line 63
    .line 64
    .line 65
    return-void
.end method

.method private final em(D)F
    .locals 2

    .line 1
    iget p0, p0, Lio/ratex/RaTeXRenderer;->fontSize:F

    .line 2
    .line 3
    float-to-double v0, p0

    .line 4
    mul-double/2addr p1, v0

    .line 5
    double-to-float p0, p1

    .line 6
    return p0
.end method

.method private final em(F)F
    .locals 0

    .line 7
    iget p0, p0, Lio/ratex/RaTeXRenderer;->fontSize:F

    mul-float/2addr p1, p0

    return p1
.end method


# virtual methods
.method public final draw(Landroid/graphics/Canvas;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/graphics/Canvas;->save()I

    .line 5
    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    invoke-virtual {p0}, Lio/ratex/RaTeXRenderer;->getGlyphVerticalBleedPx()F

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    invoke-virtual {p1, v0, v1}, Landroid/graphics/Canvas;->translate(FF)V

    .line 13
    .line 14
    .line 15
    iget-object v0, p0, Lio/ratex/RaTeXRenderer;->displayList:Lio/ratex/DisplayList;

    .line 16
    .line 17
    invoke-virtual {v0}, Lio/ratex/DisplayList;->getItems()Ljava/util/List;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    :cond_0
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    if-eqz v1, :cond_4

    .line 30
    .line 31
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object v1

    .line 35
    check-cast v1, Lio/ratex/DisplayItem;

    .line 36
    .line 37
    instance-of v2, v1, Lio/ratex/DisplayItem$GlyphPath;

    .line 38
    .line 39
    if-eqz v2, :cond_1

    .line 40
    .line 41
    check-cast v1, Lio/ratex/DisplayItem$GlyphPath;

    .line 42
    .line 43
    invoke-direct {p0, p1, v1}, Lio/ratex/RaTeXRenderer;->drawGlyph(Landroid/graphics/Canvas;Lio/ratex/DisplayItem$GlyphPath;)V

    .line 44
    .line 45
    .line 46
    goto :goto_0

    .line 47
    :cond_1
    instance-of v2, v1, Lio/ratex/DisplayItem$Line;

    .line 48
    .line 49
    if-eqz v2, :cond_2

    .line 50
    .line 51
    check-cast v1, Lio/ratex/DisplayItem$Line;

    .line 52
    .line 53
    invoke-direct {p0, p1, v1}, Lio/ratex/RaTeXRenderer;->drawLine(Landroid/graphics/Canvas;Lio/ratex/DisplayItem$Line;)V

    .line 54
    .line 55
    .line 56
    goto :goto_0

    .line 57
    :cond_2
    instance-of v2, v1, Lio/ratex/DisplayItem$Rect;

    .line 58
    .line 59
    if-eqz v2, :cond_3

    .line 60
    .line 61
    check-cast v1, Lio/ratex/DisplayItem$Rect;

    .line 62
    .line 63
    invoke-direct {p0, p1, v1}, Lio/ratex/RaTeXRenderer;->drawRect(Landroid/graphics/Canvas;Lio/ratex/DisplayItem$Rect;)V

    .line 64
    .line 65
    .line 66
    goto :goto_0

    .line 67
    :cond_3
    instance-of v2, v1, Lio/ratex/DisplayItem$Path;

    .line 68
    .line 69
    if-eqz v2, :cond_0

    .line 70
    .line 71
    check-cast v1, Lio/ratex/DisplayItem$Path;

    .line 72
    .line 73
    invoke-direct {p0, p1, v1}, Lio/ratex/RaTeXRenderer;->drawPath(Landroid/graphics/Canvas;Lio/ratex/DisplayItem$Path;)V

    .line 74
    .line 75
    .line 76
    goto :goto_0

    .line 77
    :cond_4
    invoke-virtual {p1}, Landroid/graphics/Canvas;->restore()V

    .line 78
    .line 79
    .line 80
    return-void
.end method

.method public final getDepthPx()F
    .locals 1

    .line 1
    invoke-virtual {p0}, Lio/ratex/RaTeXRenderer;->getLayoutDepthPx()F

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    invoke-virtual {p0}, Lio/ratex/RaTeXRenderer;->getGlyphVerticalBleedPx()F

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    add-float/2addr p0, v0

    .line 10
    return p0
.end method

.method public final getDisplayList()Lio/ratex/DisplayList;
    .locals 0

    .line 1
    iget-object p0, p0, Lio/ratex/RaTeXRenderer;->displayList:Lio/ratex/DisplayList;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getFontSize()F
    .locals 0

    .line 1
    iget p0, p0, Lio/ratex/RaTeXRenderer;->fontSize:F

    .line 2
    .line 3
    return p0
.end method

.method public final getGlyphVerticalBleedPx()F
    .locals 0

    .line 1
    iget-object p0, p0, Lio/ratex/RaTeXRenderer;->displayList:Lio/ratex/DisplayList;

    .line 2
    .line 3
    invoke-virtual {p0}, Lio/ratex/DisplayList;->getItems()Ljava/util/List;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-interface {p0}, Ljava/util/List;->isEmpty()Z

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    const/4 p0, 0x0

    .line 14
    return p0

    .line 15
    :cond_0
    const/high16 p0, 0x3f800000    # 1.0f

    .line 16
    .line 17
    return p0
.end method

.method public final getHeightPx()F
    .locals 1

    .line 1
    invoke-virtual {p0}, Lio/ratex/RaTeXRenderer;->getLayoutHeightPx()F

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    invoke-virtual {p0}, Lio/ratex/RaTeXRenderer;->getGlyphVerticalBleedPx()F

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    add-float/2addr p0, v0

    .line 10
    return p0
.end method

.method public final getLayoutDepthPx()F
    .locals 4

    .line 1
    iget-object v0, p0, Lio/ratex/RaTeXRenderer;->displayList:Lio/ratex/DisplayList;

    .line 2
    .line 3
    invoke-virtual {v0}, Lio/ratex/DisplayList;->getDepth()D

    .line 4
    .line 5
    .line 6
    move-result-wide v0

    .line 7
    iget p0, p0, Lio/ratex/RaTeXRenderer;->fontSize:F

    .line 8
    .line 9
    float-to-double v2, p0

    .line 10
    mul-double/2addr v0, v2

    .line 11
    double-to-float p0, v0

    .line 12
    return p0
.end method

.method public final getLayoutHeightPx()F
    .locals 4

    .line 1
    iget-object v0, p0, Lio/ratex/RaTeXRenderer;->displayList:Lio/ratex/DisplayList;

    .line 2
    .line 3
    invoke-virtual {v0}, Lio/ratex/DisplayList;->getHeight()D

    .line 4
    .line 5
    .line 6
    move-result-wide v0

    .line 7
    iget p0, p0, Lio/ratex/RaTeXRenderer;->fontSize:F

    .line 8
    .line 9
    float-to-double v2, p0

    .line 10
    mul-double/2addr v0, v2

    .line 11
    double-to-float p0, v0

    .line 12
    return p0
.end method

.method public final getTotalHeightPx()F
    .locals 1

    .line 1
    invoke-virtual {p0}, Lio/ratex/RaTeXRenderer;->getHeightPx()F

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    invoke-virtual {p0}, Lio/ratex/RaTeXRenderer;->getDepthPx()F

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    add-float/2addr p0, v0

    .line 10
    return p0
.end method

.method public final getWidthPx()F
    .locals 4

    .line 1
    iget-object v0, p0, Lio/ratex/RaTeXRenderer;->displayList:Lio/ratex/DisplayList;

    .line 2
    .line 3
    invoke-virtual {v0}, Lio/ratex/DisplayList;->getWidth()D

    .line 4
    .line 5
    .line 6
    move-result-wide v0

    .line 7
    iget p0, p0, Lio/ratex/RaTeXRenderer;->fontSize:F

    .line 8
    .line 9
    float-to-double v2, p0

    .line 10
    mul-double/2addr v0, v2

    .line 11
    double-to-float p0, v0

    .line 12
    return p0
.end method
