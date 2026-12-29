.class public final Lcom/facebook/react/views/text/FontMetricsUtil;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field private static final AMPLIFICATION_FACTOR:F = 100.0f

.field private static final CAP_HEIGHT_MEASUREMENT_TEXT:Ljava/lang/String; = "T"

.field public static final INSTANCE:Lcom/facebook/react/views/text/FontMetricsUtil;

.field private static final X_HEIGHT_MEASUREMENT_TEXT:Ljava/lang/String; = "x"


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/views/text/FontMetricsUtil;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/views/text/FontMetricsUtil;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/views/text/FontMetricsUtil;->INSTANCE:Lcom/facebook/react/views/text/FontMetricsUtil;

    .line 7
    .line 8
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final getFontMetrics(Ljava/lang/CharSequence;Landroid/text/Layout;Landroid/util/DisplayMetrics;)Lcom/facebook/react/bridge/WritableArray;
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move-object/from16 v2, p2

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createArray()Lcom/facebook/react/bridge/WritableArray;

    .line 17
    .line 18
    .line 19
    move-result-object v3

    .line 20
    new-instance v4, Landroid/text/TextPaint;

    .line 21
    .line 22
    invoke-virtual {v1}, Landroid/text/Layout;->getPaint()Landroid/text/TextPaint;

    .line 23
    .line 24
    .line 25
    move-result-object v5

    .line 26
    invoke-direct {v4, v5}, Landroid/text/TextPaint;-><init>(Landroid/graphics/Paint;)V

    .line 27
    .line 28
    .line 29
    invoke-virtual {v4}, Landroid/graphics/Paint;->getTextSize()F

    .line 30
    .line 31
    .line 32
    move-result v5

    .line 33
    const/high16 v6, 0x42c80000    # 100.0f

    .line 34
    .line 35
    mul-float/2addr v5, v6

    .line 36
    invoke-virtual {v4, v5}, Landroid/graphics/Paint;->setTextSize(F)V

    .line 37
    .line 38
    .line 39
    new-instance v5, Landroid/graphics/Rect;

    .line 40
    .line 41
    invoke-direct {v5}, Landroid/graphics/Rect;-><init>()V

    .line 42
    .line 43
    .line 44
    const-string v7, "T"

    .line 45
    .line 46
    const/4 v8, 0x0

    .line 47
    const/4 v9, 0x1

    .line 48
    invoke-virtual {v4, v7, v8, v9, v5}, Landroid/graphics/Paint;->getTextBounds(Ljava/lang/String;IILandroid/graphics/Rect;)V

    .line 49
    .line 50
    .line 51
    invoke-virtual {v5}, Landroid/graphics/Rect;->height()I

    .line 52
    .line 53
    .line 54
    move-result v5

    .line 55
    int-to-float v5, v5

    .line 56
    div-float/2addr v5, v6

    .line 57
    iget v7, v2, Landroid/util/DisplayMetrics;->density:F

    .line 58
    .line 59
    div-float/2addr v5, v7

    .line 60
    new-instance v7, Landroid/graphics/Rect;

    .line 61
    .line 62
    invoke-direct {v7}, Landroid/graphics/Rect;-><init>()V

    .line 63
    .line 64
    .line 65
    const-string v10, "x"

    .line 66
    .line 67
    invoke-virtual {v4, v10, v8, v9, v7}, Landroid/graphics/Paint;->getTextBounds(Ljava/lang/String;IILandroid/graphics/Rect;)V

    .line 68
    .line 69
    .line 70
    invoke-virtual {v7}, Landroid/graphics/Rect;->height()I

    .line 71
    .line 72
    .line 73
    move-result v4

    .line 74
    int-to-float v4, v4

    .line 75
    div-float/2addr v4, v6

    .line 76
    iget v6, v2, Landroid/util/DisplayMetrics;->density:F

    .line 77
    .line 78
    div-float/2addr v4, v6

    .line 79
    invoke-virtual {v1}, Landroid/text/Layout;->getLineCount()I

    .line 80
    .line 81
    .line 82
    move-result v6

    .line 83
    :goto_0
    if-ge v8, v6, :cond_1

    .line 84
    .line 85
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 86
    .line 87
    .line 88
    move-result v7

    .line 89
    if-lez v7, :cond_0

    .line 90
    .line 91
    invoke-virtual {v1, v8}, Landroid/text/Layout;->getLineEnd(I)I

    .line 92
    .line 93
    .line 94
    move-result v7

    .line 95
    sub-int/2addr v7, v9

    .line 96
    invoke-interface {v0, v7}, Ljava/lang/CharSequence;->charAt(I)C

    .line 97
    .line 98
    .line 99
    move-result v7

    .line 100
    const/16 v11, 0xa

    .line 101
    .line 102
    if-ne v7, v11, :cond_0

    .line 103
    .line 104
    invoke-virtual {v1, v8}, Landroid/text/Layout;->getLineMax(I)F

    .line 105
    .line 106
    .line 107
    move-result v7

    .line 108
    goto :goto_1

    .line 109
    :cond_0
    invoke-virtual {v1, v8}, Landroid/text/Layout;->getLineWidth(I)F

    .line 110
    .line 111
    .line 112
    move-result v7

    .line 113
    :goto_1
    new-instance v11, Landroid/graphics/Rect;

    .line 114
    .line 115
    invoke-direct {v11}, Landroid/graphics/Rect;-><init>()V

    .line 116
    .line 117
    .line 118
    invoke-virtual {v1, v8, v11}, Landroid/text/Layout;->getLineBounds(ILandroid/graphics/Rect;)I

    .line 119
    .line 120
    .line 121
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 122
    .line 123
    .line 124
    move-result-object v12

    .line 125
    new-instance v13, Lcom/facebook/react/bridge/ReadableMapBuilder;

    .line 126
    .line 127
    invoke-direct {v13, v12}, Lcom/facebook/react/bridge/ReadableMapBuilder;-><init>(Lcom/facebook/react/bridge/WritableMap;)V

    .line 128
    .line 129
    .line 130
    invoke-virtual {v1, v8}, Landroid/text/Layout;->getLineLeft(I)F

    .line 131
    .line 132
    .line 133
    move-result v14

    .line 134
    iget v15, v2, Landroid/util/DisplayMetrics;->density:F

    .line 135
    .line 136
    div-float/2addr v14, v15

    .line 137
    float-to-double v14, v14

    .line 138
    invoke-virtual {v13, v10, v14, v15}, Lcom/facebook/react/bridge/ReadableMapBuilder;->put(Ljava/lang/String;D)V

    .line 139
    .line 140
    .line 141
    iget v14, v11, Landroid/graphics/Rect;->top:I

    .line 142
    .line 143
    int-to-float v14, v14

    .line 144
    iget v15, v2, Landroid/util/DisplayMetrics;->density:F

    .line 145
    .line 146
    div-float/2addr v14, v15

    .line 147
    float-to-double v14, v14

    .line 148
    const-string v9, "y"

    .line 149
    .line 150
    invoke-virtual {v13, v9, v14, v15}, Lcom/facebook/react/bridge/ReadableMapBuilder;->put(Ljava/lang/String;D)V

    .line 151
    .line 152
    .line 153
    iget v9, v2, Landroid/util/DisplayMetrics;->density:F

    .line 154
    .line 155
    div-float/2addr v7, v9

    .line 156
    float-to-double v14, v7

    .line 157
    const-string v7, "width"

    .line 158
    .line 159
    invoke-virtual {v13, v7, v14, v15}, Lcom/facebook/react/bridge/ReadableMapBuilder;->put(Ljava/lang/String;D)V

    .line 160
    .line 161
    .line 162
    invoke-virtual {v11}, Landroid/graphics/Rect;->height()I

    .line 163
    .line 164
    .line 165
    move-result v7

    .line 166
    int-to-float v7, v7

    .line 167
    iget v9, v2, Landroid/util/DisplayMetrics;->density:F

    .line 168
    .line 169
    div-float/2addr v7, v9

    .line 170
    float-to-double v14, v7

    .line 171
    const-string v7, "height"

    .line 172
    .line 173
    invoke-virtual {v13, v7, v14, v15}, Lcom/facebook/react/bridge/ReadableMapBuilder;->put(Ljava/lang/String;D)V

    .line 174
    .line 175
    .line 176
    invoke-virtual {v1, v8}, Landroid/text/Layout;->getLineDescent(I)I

    .line 177
    .line 178
    .line 179
    move-result v7

    .line 180
    int-to-float v7, v7

    .line 181
    iget v9, v2, Landroid/util/DisplayMetrics;->density:F

    .line 182
    .line 183
    div-float/2addr v7, v9

    .line 184
    float-to-double v14, v7

    .line 185
    const-string v7, "descender"

    .line 186
    .line 187
    invoke-virtual {v13, v7, v14, v15}, Lcom/facebook/react/bridge/ReadableMapBuilder;->put(Ljava/lang/String;D)V

    .line 188
    .line 189
    .line 190
    invoke-virtual {v1, v8}, Landroid/text/Layout;->getLineAscent(I)I

    .line 191
    .line 192
    .line 193
    move-result v7

    .line 194
    neg-int v7, v7

    .line 195
    int-to-float v7, v7

    .line 196
    iget v9, v2, Landroid/util/DisplayMetrics;->density:F

    .line 197
    .line 198
    div-float/2addr v7, v9

    .line 199
    float-to-double v14, v7

    .line 200
    const-string v7, "ascender"

    .line 201
    .line 202
    invoke-virtual {v13, v7, v14, v15}, Lcom/facebook/react/bridge/ReadableMapBuilder;->put(Ljava/lang/String;D)V

    .line 203
    .line 204
    .line 205
    invoke-virtual {v1, v8}, Landroid/text/Layout;->getLineBaseline(I)I

    .line 206
    .line 207
    .line 208
    move-result v7

    .line 209
    int-to-float v7, v7

    .line 210
    iget v9, v2, Landroid/util/DisplayMetrics;->density:F

    .line 211
    .line 212
    div-float/2addr v7, v9

    .line 213
    float-to-double v14, v7

    .line 214
    const-string v7, "baseline"

    .line 215
    .line 216
    invoke-virtual {v13, v7, v14, v15}, Lcom/facebook/react/bridge/ReadableMapBuilder;->put(Ljava/lang/String;D)V

    .line 217
    .line 218
    .line 219
    const-string v7, "capHeight"

    .line 220
    .line 221
    float-to-double v14, v5

    .line 222
    invoke-virtual {v13, v7, v14, v15}, Lcom/facebook/react/bridge/ReadableMapBuilder;->put(Ljava/lang/String;D)V

    .line 223
    .line 224
    .line 225
    const-string v7, "xHeight"

    .line 226
    .line 227
    float-to-double v14, v4

    .line 228
    invoke-virtual {v13, v7, v14, v15}, Lcom/facebook/react/bridge/ReadableMapBuilder;->put(Ljava/lang/String;D)V

    .line 229
    .line 230
    .line 231
    invoke-virtual {v1, v8}, Landroid/text/Layout;->getLineStart(I)I

    .line 232
    .line 233
    .line 234
    move-result v7

    .line 235
    invoke-virtual {v1, v8}, Landroid/text/Layout;->getLineEnd(I)I

    .line 236
    .line 237
    .line 238
    move-result v9

    .line 239
    invoke-interface {v0, v7, v9}, Ljava/lang/CharSequence;->subSequence(II)Ljava/lang/CharSequence;

    .line 240
    .line 241
    .line 242
    move-result-object v7

    .line 243
    invoke-virtual {v7}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 244
    .line 245
    .line 246
    move-result-object v7

    .line 247
    const-string v9, "text"

    .line 248
    .line 249
    invoke-virtual {v13, v9, v7}, Lcom/facebook/react/bridge/ReadableMapBuilder;->put(Ljava/lang/String;Ljava/lang/String;)V

    .line 250
    .line 251
    .line 252
    invoke-interface {v3, v12}, Lcom/facebook/react/bridge/WritableArray;->pushMap(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 253
    .line 254
    .line 255
    add-int/lit8 v8, v8, 0x1

    .line 256
    .line 257
    const/4 v9, 0x1

    .line 258
    goto/16 :goto_0

    .line 259
    .line 260
    :cond_1
    return-object v3
.end method
