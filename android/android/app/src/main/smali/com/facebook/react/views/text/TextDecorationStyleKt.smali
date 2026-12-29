.class public final Lcom/facebook/react/views/text/TextDecorationStyleKt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/views/text/TextDecorationStyleKt$WhenMappings;
    }
.end annotation


# static fields
.field private static final dashedEffects:Lcom/facebook/react/views/text/TextDecorationStyleKt$dashedEffects$1;

.field private static final decorationPaint:Landroid/graphics/Paint;

.field private static final dottedEffects:Lcom/facebook/react/views/text/TextDecorationStyleKt$dottedEffects$1;

.field private static final scratchPath:Landroid/graphics/Path;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Landroid/graphics/Path;

    .line 2
    .line 3
    invoke-direct {v0}, Landroid/graphics/Path;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/views/text/TextDecorationStyleKt;->scratchPath:Landroid/graphics/Path;

    .line 7
    .line 8
    new-instance v0, Landroid/graphics/Paint;

    .line 9
    .line 10
    invoke-direct {v0}, Landroid/graphics/Paint;-><init>()V

    .line 11
    .line 12
    .line 13
    sput-object v0, Lcom/facebook/react/views/text/TextDecorationStyleKt;->decorationPaint:Landroid/graphics/Paint;

    .line 14
    .line 15
    new-instance v0, Lcom/facebook/react/views/text/TextDecorationStyleKt$dottedEffects$1;

    .line 16
    .line 17
    invoke-direct {v0}, Lcom/facebook/react/views/text/TextDecorationStyleKt$dottedEffects$1;-><init>()V

    .line 18
    .line 19
    .line 20
    sput-object v0, Lcom/facebook/react/views/text/TextDecorationStyleKt;->dottedEffects:Lcom/facebook/react/views/text/TextDecorationStyleKt$dottedEffects$1;

    .line 21
    .line 22
    new-instance v0, Lcom/facebook/react/views/text/TextDecorationStyleKt$dashedEffects$1;

    .line 23
    .line 24
    invoke-direct {v0}, Lcom/facebook/react/views/text/TextDecorationStyleKt$dashedEffects$1;-><init>()V

    .line 25
    .line 26
    .line 27
    sput-object v0, Lcom/facebook/react/views/text/TextDecorationStyleKt;->dashedEffects:Lcom/facebook/react/views/text/TextDecorationStyleKt$dashedEffects$1;

    .line 28
    .line 29
    return-void
.end method

.method private static final drawDecorationLine(Landroid/graphics/Canvas;Landroid/graphics/Paint;FFFFFLcom/facebook/react/views/text/TextDecorationStyle;Landroid/graphics/Path;)V
    .locals 14

    .line 1
    move/from16 v1, p2

    .line 2
    .line 3
    move/from16 v3, p3

    .line 4
    .line 5
    move/from16 v2, p4

    .line 6
    .line 7
    move/from16 v0, p5

    .line 8
    .line 9
    move-object/from16 v6, p8

    .line 10
    .line 11
    sget-object v4, Lcom/facebook/react/views/text/TextDecorationStyleKt$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 12
    .line 13
    invoke-virtual/range {p7 .. p7}, Ljava/lang/Enum;->ordinal()I

    .line 14
    .line 15
    .line 16
    move-result v7

    .line 17
    aget v4, v4, v7

    .line 18
    .line 19
    const/4 v7, 0x1

    .line 20
    if-eq v4, v7, :cond_4

    .line 21
    .line 22
    const/4 v7, 0x2

    .line 23
    const/high16 v13, 0x40000000    # 2.0f

    .line 24
    .line 25
    if-eq v4, v7, :cond_3

    .line 26
    .line 27
    const/4 v7, 0x3

    .line 28
    if-eq v4, v7, :cond_2

    .line 29
    .line 30
    const/4 v7, 0x4

    .line 31
    if-eq v4, v7, :cond_2

    .line 32
    .line 33
    const/4 v7, 0x5

    .line 34
    if-ne v4, v7, :cond_1

    .line 35
    .line 36
    const/high16 v4, 0x3f800000    # 1.0f

    .line 37
    .line 38
    invoke-static {v4, v0}, Ljava/lang/Math;->max(FF)F

    .line 39
    .line 40
    .line 41
    move-result v0

    .line 42
    mul-float v7, v0, v13

    .line 43
    .line 44
    const/high16 v8, 0x3f000000    # 0.5f

    .line 45
    .line 46
    add-float/2addr v7, v8

    .line 47
    invoke-static {v7}, Lhj3;->b(F)I

    .line 48
    .line 49
    .line 50
    move-result v7

    .line 51
    int-to-float v7, v7

    .line 52
    mul-float/2addr v7, v13

    .line 53
    add-float/2addr v4, v7

    .line 54
    const/high16 v7, 0x40400000    # 3.0f

    .line 55
    .line 56
    mul-float/2addr v0, v7

    .line 57
    add-float/2addr v0, v8

    .line 58
    invoke-static {v0}, Lhj3;->b(F)I

    .line 59
    .line 60
    .line 61
    move-result v0

    .line 62
    int-to-float v0, v0

    .line 63
    add-float/2addr v0, v8

    .line 64
    invoke-virtual {v6}, Landroid/graphics/Path;->reset()V

    .line 65
    .line 66
    .line 67
    invoke-virtual {v6, v1, v2}, Landroid/graphics/Path;->moveTo(FF)V

    .line 68
    .line 69
    .line 70
    :goto_0
    cmpg-float v7, v1, v3

    .line 71
    .line 72
    if-gez v7, :cond_0

    .line 73
    .line 74
    div-float v7, v4, v13

    .line 75
    .line 76
    add-float/2addr v7, v1

    .line 77
    add-float v11, v1, v4

    .line 78
    .line 79
    add-float v8, v2, v0

    .line 80
    .line 81
    sub-float v10, v2, v0

    .line 82
    .line 83
    move v9, v7

    .line 84
    move v12, v2

    .line 85
    invoke-virtual/range {v6 .. v12}, Landroid/graphics/Path;->cubicTo(FFFFFF)V

    .line 86
    .line 87
    .line 88
    move v1, v11

    .line 89
    goto :goto_0

    .line 90
    :cond_0
    invoke-virtual {p0, v6, p1}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 91
    .line 92
    .line 93
    return-void

    .line 94
    :cond_1
    invoke-static {}, Lw41;->a()V

    .line 95
    .line 96
    .line 97
    return-void

    .line 98
    :cond_2
    invoke-virtual {v6}, Landroid/graphics/Path;->reset()V

    .line 99
    .line 100
    .line 101
    invoke-virtual {v6, v1, v2}, Landroid/graphics/Path;->moveTo(FF)V

    .line 102
    .line 103
    .line 104
    invoke-virtual {v6, v3, v2}, Landroid/graphics/Path;->lineTo(FF)V

    .line 105
    .line 106
    .line 107
    invoke-virtual {p0, v6, p1}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 108
    .line 109
    .line 110
    return-void

    .line 111
    :cond_3
    mul-float v4, p6, v13

    .line 112
    .line 113
    add-float v6, v4, v0

    .line 114
    .line 115
    move/from16 v4, p4

    .line 116
    .line 117
    move-object v0, p0

    .line 118
    move-object v5, p1

    .line 119
    invoke-virtual/range {v0 .. v5}, Landroid/graphics/Canvas;->drawLine(FFFFLandroid/graphics/Paint;)V

    .line 120
    .line 121
    .line 122
    add-float v2, p4, v6

    .line 123
    .line 124
    move v4, v2

    .line 125
    move/from16 v1, p2

    .line 126
    .line 127
    move/from16 v3, p3

    .line 128
    .line 129
    invoke-virtual/range {v0 .. v5}, Landroid/graphics/Canvas;->drawLine(FFFFLandroid/graphics/Paint;)V

    .line 130
    .line 131
    .line 132
    return-void

    .line 133
    :cond_4
    move/from16 v4, p4

    .line 134
    .line 135
    move-object v0, p0

    .line 136
    move-object v5, p1

    .line 137
    move/from16 v1, p2

    .line 138
    .line 139
    move/from16 v3, p3

    .line 140
    .line 141
    move/from16 v2, p4

    .line 142
    .line 143
    invoke-virtual/range {v0 .. v5}, Landroid/graphics/Canvas;->drawLine(FFFFLandroid/graphics/Paint;)V

    .line 144
    .line 145
    .line 146
    return-void
.end method

.method public static final drawSpannedDecoration(IILandroid/graphics/Canvas;Landroid/text/Layout;ILcom/facebook/react/views/text/TextDecorationStyle;Lkotlin/jvm/functions/Function3;)V
    .locals 16
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(II",
            "Landroid/graphics/Canvas;",
            "Landroid/text/Layout;",
            "I",
            "Lcom/facebook/react/views/text/TextDecorationStyle;",
            "Lkotlin/jvm/functions/Function3;",
            ")V"
        }
    .end annotation

    .line 1
    move/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p3

    .line 4
    .line 5
    move-object/from16 v9, p5

    .line 6
    .line 7
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual/range {p6 .. p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-virtual {v1}, Landroid/text/Layout;->getLineCount()I

    .line 20
    .line 21
    .line 22
    move-result v2

    .line 23
    if-eqz v2, :cond_d

    .line 24
    .line 25
    invoke-static {v1}, Lcom/facebook/react/views/text/TextDecorationStyleKt;->visibleTextEnd(Landroid/text/Layout;)I

    .line 26
    .line 27
    .line 28
    move-result v2

    .line 29
    invoke-static {v0, v2}, Ljava/lang/Math;->min(II)I

    .line 30
    .line 31
    .line 32
    move-result v11

    .line 33
    move/from16 v3, p1

    .line 34
    .line 35
    invoke-static {v3, v2}, Ljava/lang/Math;->min(II)I

    .line 36
    .line 37
    .line 38
    move-result v12

    .line 39
    if-ge v11, v12, :cond_d

    .line 40
    .line 41
    invoke-virtual {v1}, Landroid/text/Layout;->getPaint()Landroid/text/TextPaint;

    .line 42
    .line 43
    .line 44
    move-result-object v13

    .line 45
    invoke-virtual {v13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 46
    .line 47
    .line 48
    if-eqz p4, :cond_0

    .line 49
    .line 50
    move/from16 v0, p4

    .line 51
    .line 52
    goto :goto_1

    .line 53
    :cond_0
    invoke-virtual {v1}, Landroid/text/Layout;->getText()Ljava/lang/CharSequence;

    .line 54
    .line 55
    .line 56
    move-result-object v2

    .line 57
    instance-of v3, v2, Landroid/text/Spanned;

    .line 58
    .line 59
    const/4 v4, 0x0

    .line 60
    if-eqz v3, :cond_1

    .line 61
    .line 62
    check-cast v2, Landroid/text/Spanned;

    .line 63
    .line 64
    goto :goto_0

    .line 65
    :cond_1
    move-object v2, v4

    .line 66
    :goto_0
    if-eqz v2, :cond_2

    .line 67
    .line 68
    add-int/lit8 v3, v0, 0x1

    .line 69
    .line 70
    const-class v4, Landroid/text/style/ForegroundColorSpan;

    .line 71
    .line 72
    invoke-interface {v2, v0, v3, v4}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 73
    .line 74
    .line 75
    move-result-object v0

    .line 76
    move-object v4, v0

    .line 77
    check-cast v4, [Landroid/text/style/ForegroundColorSpan;

    .line 78
    .line 79
    :cond_2
    if-eqz v4, :cond_3

    .line 80
    .line 81
    array-length v0, v4

    .line 82
    if-eqz v0, :cond_3

    .line 83
    .line 84
    invoke-static {v4}, Lbb;->y([Ljava/lang/Object;)Ljava/lang/Object;

    .line 85
    .line 86
    .line 87
    move-result-object v0

    .line 88
    check-cast v0, Landroid/text/style/ForegroundColorSpan;

    .line 89
    .line 90
    invoke-virtual {v0}, Landroid/text/style/ForegroundColorSpan;->getForegroundColor()I

    .line 91
    .line 92
    .line 93
    move-result v0

    .line 94
    goto :goto_1

    .line 95
    :cond_3
    invoke-virtual {v13}, Landroid/graphics/Paint;->getColor()I

    .line 96
    .line 97
    .line 98
    move-result v0

    .line 99
    :goto_1
    sget-object v2, Lcom/facebook/react/views/text/TextDecorationStyle;->SOLID:Lcom/facebook/react/views/text/TextDecorationStyle;

    .line 100
    .line 101
    const v3, 0x3dcccccd    # 0.1f

    .line 102
    .line 103
    .line 104
    const/16 v4, 0x1d

    .line 105
    .line 106
    if-eq v9, v2, :cond_5

    .line 107
    .line 108
    sget-object v2, Lcom/facebook/react/views/text/TextDecorationStyle;->DOUBLE:Lcom/facebook/react/views/text/TextDecorationStyle;

    .line 109
    .line 110
    if-eq v9, v2, :cond_5

    .line 111
    .line 112
    const/high16 v2, 0x3fc00000    # 1.5f

    .line 113
    .line 114
    iget v5, v13, Landroid/text/TextPaint;->density:F

    .line 115
    .line 116
    mul-float/2addr v5, v2

    .line 117
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 118
    .line 119
    if-lt v2, v4, :cond_4

    .line 120
    .line 121
    invoke-static {v13}, Ltp1;->a(Landroid/text/TextPaint;)F

    .line 122
    .line 123
    .line 124
    move-result v2

    .line 125
    invoke-static {v2, v5}, Ljava/lang/Math;->max(FF)F

    .line 126
    .line 127
    .line 128
    move-result v2

    .line 129
    :goto_2
    move v7, v2

    .line 130
    goto :goto_3

    .line 131
    :cond_4
    invoke-virtual {v13}, Landroid/graphics/Paint;->getFontMetrics()Landroid/graphics/Paint$FontMetrics;

    .line 132
    .line 133
    .line 134
    move-result-object v2

    .line 135
    iget v2, v2, Landroid/graphics/Paint$FontMetrics;->descent:F

    .line 136
    .line 137
    mul-float/2addr v2, v3

    .line 138
    invoke-static {v2, v5}, Ljava/lang/Math;->max(FF)F

    .line 139
    .line 140
    .line 141
    move-result v2

    .line 142
    goto :goto_2

    .line 143
    :cond_5
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 144
    .line 145
    if-lt v2, v4, :cond_6

    .line 146
    .line 147
    invoke-static {v13}, Ltp1;->a(Landroid/text/TextPaint;)F

    .line 148
    .line 149
    .line 150
    move-result v2

    .line 151
    goto :goto_2

    .line 152
    :cond_6
    invoke-virtual {v13}, Landroid/graphics/Paint;->getFontMetrics()Landroid/graphics/Paint$FontMetrics;

    .line 153
    .line 154
    .line 155
    move-result-object v2

    .line 156
    iget v2, v2, Landroid/graphics/Paint$FontMetrics;->descent:F

    .line 157
    .line 158
    mul-float/2addr v2, v3

    .line 159
    goto :goto_2

    .line 160
    :goto_3
    sget-object v2, Lcom/facebook/react/views/text/TextDecorationStyleKt;->decorationPaint:Landroid/graphics/Paint;

    .line 161
    .line 162
    invoke-virtual {v2, v13}, Landroid/graphics/Paint;->set(Landroid/graphics/Paint;)V

    .line 163
    .line 164
    .line 165
    invoke-virtual {v2, v0}, Landroid/graphics/Paint;->setColor(I)V

    .line 166
    .line 167
    .line 168
    invoke-virtual {v2, v7}, Landroid/graphics/Paint;->setStrokeWidth(F)V

    .line 169
    .line 170
    .line 171
    sget-object v0, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;

    .line 172
    .line 173
    invoke-virtual {v2, v0}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V

    .line 174
    .line 175
    .line 176
    const/4 v0, 0x1

    .line 177
    invoke-virtual {v2, v0}, Landroid/graphics/Paint;->setAntiAlias(Z)V

    .line 178
    .line 179
    .line 180
    sget-object v3, Lcom/facebook/react/views/text/TextDecorationStyle;->DOTTED:Lcom/facebook/react/views/text/TextDecorationStyle;

    .line 181
    .line 182
    if-eq v9, v3, :cond_7

    .line 183
    .line 184
    sget-object v4, Lcom/facebook/react/views/text/TextDecorationStyle;->DASHED:Lcom/facebook/react/views/text/TextDecorationStyle;

    .line 185
    .line 186
    if-ne v9, v4, :cond_a

    .line 187
    .line 188
    sget-object v4, Lcom/facebook/react/views/text/TextDecorationStyleKt;->dashedEffects:Lcom/facebook/react/views/text/TextDecorationStyleKt$dashedEffects$1;

    .line 189
    .line 190
    goto :goto_4

    .line 191
    :cond_7
    sget-object v4, Lcom/facebook/react/views/text/TextDecorationStyleKt;->dottedEffects:Lcom/facebook/react/views/text/TextDecorationStyleKt$dottedEffects$1;

    .line 192
    .line 193
    :goto_4
    invoke-static {v7}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 194
    .line 195
    .line 196
    move-result-object v5

    .line 197
    invoke-interface {v4, v5}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 198
    .line 199
    .line 200
    move-result-object v6

    .line 201
    if-nez v6, :cond_9

    .line 202
    .line 203
    const/high16 v6, 0x40000000    # 2.0f

    .line 204
    .line 205
    const/4 v8, 0x0

    .line 206
    const/4 v10, 0x2

    .line 207
    if-ne v9, v3, :cond_8

    .line 208
    .line 209
    new-array v3, v10, [F

    .line 210
    .line 211
    aput v7, v3, v8

    .line 212
    .line 213
    mul-float/2addr v6, v7

    .line 214
    aput v6, v3, v0

    .line 215
    .line 216
    goto :goto_5

    .line 217
    :cond_8
    new-array v3, v10, [F

    .line 218
    .line 219
    const/high16 v10, 0x40800000    # 4.0f

    .line 220
    .line 221
    mul-float/2addr v10, v7

    .line 222
    aput v10, v3, v8

    .line 223
    .line 224
    mul-float/2addr v6, v7

    .line 225
    aput v6, v3, v0

    .line 226
    .line 227
    :goto_5
    new-instance v6, Landroid/graphics/DashPathEffect;

    .line 228
    .line 229
    const/4 v0, 0x0

    .line 230
    invoke-direct {v6, v3, v0}, Landroid/graphics/DashPathEffect;-><init>([FF)V

    .line 231
    .line 232
    .line 233
    invoke-interface {v4, v5, v6}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 234
    .line 235
    .line 236
    :cond_9
    check-cast v6, Landroid/graphics/PathEffect;

    .line 237
    .line 238
    invoke-virtual {v2, v6}, Landroid/graphics/Paint;->setPathEffect(Landroid/graphics/PathEffect;)Landroid/graphics/PathEffect;

    .line 239
    .line 240
    .line 241
    :cond_a
    invoke-virtual {v1, v11}, Landroid/text/Layout;->getLineForOffset(I)I

    .line 242
    .line 243
    .line 244
    move-result v0

    .line 245
    invoke-virtual {v1, v12}, Landroid/text/Layout;->getLineForOffset(I)I

    .line 246
    .line 247
    .line 248
    move-result v14

    .line 249
    if-gt v0, v14, :cond_d

    .line 250
    .line 251
    move v15, v0

    .line 252
    :goto_6
    invoke-virtual {v1, v15}, Landroid/text/Layout;->getLineBaseline(I)I

    .line 253
    .line 254
    .line 255
    move-result v2

    .line 256
    int-to-float v2, v2

    .line 257
    if-ne v15, v0, :cond_b

    .line 258
    .line 259
    invoke-virtual {v1, v11}, Landroid/text/Layout;->getPrimaryHorizontal(I)F

    .line 260
    .line 261
    .line 262
    move-result v3

    .line 263
    goto :goto_7

    .line 264
    :cond_b
    invoke-virtual {v1, v15}, Landroid/text/Layout;->getLineLeft(I)F

    .line 265
    .line 266
    .line 267
    move-result v3

    .line 268
    :goto_7
    if-ne v15, v14, :cond_c

    .line 269
    .line 270
    invoke-virtual {v1, v12}, Landroid/text/Layout;->getPrimaryHorizontal(I)F

    .line 271
    .line 272
    .line 273
    move-result v4

    .line 274
    goto :goto_8

    .line 275
    :cond_c
    invoke-virtual {v1, v15}, Landroid/text/Layout;->getLineRight(I)F

    .line 276
    .line 277
    .line 278
    move-result v4

    .line 279
    :goto_8
    invoke-static {v3, v4}, Ljava/lang/Math;->min(FF)F

    .line 280
    .line 281
    .line 282
    move-result v5

    .line 283
    invoke-static {v3, v4}, Ljava/lang/Math;->max(FF)F

    .line 284
    .line 285
    .line 286
    move-result v3

    .line 287
    move v4, v5

    .line 288
    move v5, v3

    .line 289
    sget-object v3, Lcom/facebook/react/views/text/TextDecorationStyleKt;->decorationPaint:Landroid/graphics/Paint;

    .line 290
    .line 291
    invoke-static {v2}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 292
    .line 293
    .line 294
    move-result-object v2

    .line 295
    invoke-static {v7}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 296
    .line 297
    .line 298
    move-result-object v6

    .line 299
    move-object/from16 v8, p6

    .line 300
    .line 301
    invoke-interface {v8, v3, v2, v6}, Lkotlin/jvm/functions/Function3;->a(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 302
    .line 303
    .line 304
    move-result-object v2

    .line 305
    check-cast v2, Ljava/lang/Number;

    .line 306
    .line 307
    invoke-virtual {v2}, Ljava/lang/Number;->floatValue()F

    .line 308
    .line 309
    .line 310
    move-result v6

    .line 311
    iget v8, v13, Landroid/text/TextPaint;->density:F

    .line 312
    .line 313
    sget-object v10, Lcom/facebook/react/views/text/TextDecorationStyleKt;->scratchPath:Landroid/graphics/Path;

    .line 314
    .line 315
    move-object/from16 v2, p2

    .line 316
    .line 317
    invoke-static/range {v2 .. v10}, Lcom/facebook/react/views/text/TextDecorationStyleKt;->drawDecorationLine(Landroid/graphics/Canvas;Landroid/graphics/Paint;FFFFFLcom/facebook/react/views/text/TextDecorationStyle;Landroid/graphics/Path;)V

    .line 318
    .line 319
    .line 320
    if-eq v15, v14, :cond_d

    .line 321
    .line 322
    add-int/lit8 v15, v15, 0x1

    .line 323
    .line 324
    move-object/from16 v9, p5

    .line 325
    .line 326
    goto :goto_6

    .line 327
    :cond_d
    return-void
.end method

.method private static final visibleTextEnd(Landroid/text/Layout;)I
    .locals 4

    .line 1
    invoke-virtual {p0}, Landroid/text/Layout;->getLineCount()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    add-int/lit8 v0, v0, -0x1

    .line 6
    .line 7
    invoke-virtual {p0, v0}, Landroid/text/Layout;->getLineStart(I)I

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    invoke-virtual {p0, v0}, Landroid/text/Layout;->getLineEnd(I)I

    .line 12
    .line 13
    .line 14
    move-result v2

    .line 15
    invoke-virtual {p0, v0}, Landroid/text/Layout;->getEllipsisStart(I)I

    .line 16
    .line 17
    .line 18
    move-result v3

    .line 19
    invoke-virtual {p0, v0}, Landroid/text/Layout;->getEllipsisCount(I)I

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    if-lez p0, :cond_0

    .line 24
    .line 25
    add-int/2addr p0, v3

    .line 26
    sub-int v0, v2, v1

    .line 27
    .line 28
    if-ne p0, v0, :cond_0

    .line 29
    .line 30
    add-int/2addr v1, v3

    .line 31
    return v1

    .line 32
    :cond_0
    return v2
.end method
