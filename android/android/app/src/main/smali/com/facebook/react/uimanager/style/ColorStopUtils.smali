.class public final Lcom/facebook/react/uimanager/style/ColorStopUtils;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/uimanager/style/ColorStopUtils$WhenMappings;
    }
.end annotation


# static fields
.field public static final INSTANCE:Lcom/facebook/react/uimanager/style/ColorStopUtils;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/uimanager/style/ColorStopUtils;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/uimanager/style/ColorStopUtils;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/uimanager/style/ColorStopUtils;->INSTANCE:Lcom/facebook/react/uimanager/style/ColorStopUtils;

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

.method public static synthetic clipColorStops$default(Lcom/facebook/react/uimanager/style/ColorStopUtils;Ljava/util/List;FILjava/lang/Object;)Ljava/util/List;
    .locals 0

    .line 1
    and-int/lit8 p3, p3, 0x2

    .line 2
    .line 3
    if-eqz p3, :cond_0

    .line 4
    .line 5
    const/high16 p2, 0x3f800000    # 1.0f

    .line 6
    .line 7
    :cond_0
    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/uimanager/style/ColorStopUtils;->clipColorStops(Ljava/util/List;F)Ljava/util/List;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method

.method private final colorAt(Lcom/facebook/react/uimanager/style/ProcessedColorStop;Lcom/facebook/react/uimanager/style/ProcessedColorStop;F)Ljava/lang/Integer;
    .locals 4

    .line 1
    invoke-virtual {p1}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getColor()Ljava/lang/Integer;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-eqz v0, :cond_2

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    invoke-virtual {p2}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getColor()Ljava/lang/Integer;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    if-eqz v2, :cond_1

    .line 16
    .line 17
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 18
    .line 19
    .line 20
    move-result v3

    .line 21
    invoke-virtual {p1}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getPosition()Ljava/lang/Float;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    if-eqz p1, :cond_1

    .line 26
    .line 27
    invoke-virtual {p1}, Ljava/lang/Float;->floatValue()F

    .line 28
    .line 29
    .line 30
    move-result p1

    .line 31
    invoke-virtual {p2}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getPosition()Ljava/lang/Float;

    .line 32
    .line 33
    .line 34
    move-result-object p2

    .line 35
    if-eqz p2, :cond_0

    .line 36
    .line 37
    invoke-virtual {p2}, Ljava/lang/Float;->floatValue()F

    .line 38
    .line 39
    .line 40
    move-result p2

    .line 41
    sub-float/2addr p3, p1

    .line 42
    sub-float/2addr p2, p1

    .line 43
    div-float/2addr p3, p2

    .line 44
    invoke-direct {p0, v1, v3, p3}, Lcom/facebook/react/uimanager/style/ColorStopUtils;->interpolateColor(IIF)I

    .line 45
    .line 46
    .line 47
    move-result p0

    .line 48
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0

    .line 53
    :cond_0
    return-object v2

    .line 54
    :cond_1
    return-object v0

    .line 55
    :cond_2
    invoke-virtual {p2}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getColor()Ljava/lang/Integer;

    .line 56
    .line 57
    .line 58
    move-result-object p0

    .line 59
    return-object p0
.end method

.method private final interpolateColor(IIF)I
    .locals 7

    .line 1
    invoke-static {p1}, Landroid/graphics/Color;->alpha(I)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    int-to-float p0, p0

    .line 6
    const/high16 v0, 0x437f0000    # 255.0f

    .line 7
    .line 8
    div-float v1, p0, v0

    .line 9
    .line 10
    invoke-static {p2}, Landroid/graphics/Color;->alpha(I)I

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    int-to-float p0, p0

    .line 15
    div-float v3, p0, v0

    .line 16
    .line 17
    sub-float p0, v3, v1

    .line 18
    .line 19
    mul-float/2addr p0, p3

    .line 20
    add-float v4, p0, v1

    .line 21
    .line 22
    const/4 p0, 0x0

    .line 23
    cmpg-float p0, v4, p0

    .line 24
    .line 25
    if-gtz p0, :cond_0

    .line 26
    .line 27
    const/4 p0, 0x0

    .line 28
    return p0

    .line 29
    :cond_0
    mul-float/2addr v0, v4

    .line 30
    invoke-static {v0}, Lhj3;->b(F)I

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    invoke-static {p1}, Landroid/graphics/Color;->red(I)I

    .line 35
    .line 36
    .line 37
    move-result v5

    .line 38
    invoke-static {p2}, Landroid/graphics/Color;->red(I)I

    .line 39
    .line 40
    .line 41
    move-result v6

    .line 42
    move v2, p3

    .line 43
    invoke-static/range {v1 .. v6}, Lcom/facebook/react/uimanager/style/ColorStopUtils;->interpolateColor$channel(FFFFII)I

    .line 44
    .line 45
    .line 46
    move-result p3

    .line 47
    invoke-static {p1}, Landroid/graphics/Color;->green(I)I

    .line 48
    .line 49
    .line 50
    move-result v5

    .line 51
    invoke-static {p2}, Landroid/graphics/Color;->green(I)I

    .line 52
    .line 53
    .line 54
    move-result v6

    .line 55
    invoke-static/range {v1 .. v6}, Lcom/facebook/react/uimanager/style/ColorStopUtils;->interpolateColor$channel(FFFFII)I

    .line 56
    .line 57
    .line 58
    move-result v0

    .line 59
    invoke-static {p1}, Landroid/graphics/Color;->blue(I)I

    .line 60
    .line 61
    .line 62
    move-result v5

    .line 63
    invoke-static {p2}, Landroid/graphics/Color;->blue(I)I

    .line 64
    .line 65
    .line 66
    move-result v6

    .line 67
    invoke-static/range {v1 .. v6}, Lcom/facebook/react/uimanager/style/ColorStopUtils;->interpolateColor$channel(FFFFII)I

    .line 68
    .line 69
    .line 70
    move-result p1

    .line 71
    invoke-static {p0, p3, v0, p1}, Landroid/graphics/Color;->argb(IIII)I

    .line 72
    .line 73
    .line 74
    move-result p0

    .line 75
    return p0
.end method

.method private static final interpolateColor$channel(FFFFII)I
    .locals 0

    .line 1
    int-to-float p4, p4

    .line 2
    mul-float/2addr p4, p0

    .line 3
    const/high16 p0, 0x3f800000    # 1.0f

    .line 4
    .line 5
    sub-float/2addr p0, p1

    .line 6
    mul-float/2addr p0, p4

    .line 7
    int-to-float p4, p5

    .line 8
    mul-float/2addr p4, p2

    .line 9
    mul-float/2addr p4, p1

    .line 10
    add-float/2addr p4, p0

    .line 11
    div-float/2addr p4, p3

    .line 12
    invoke-static {p4}, Lhj3;->b(F)I

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    return p0
.end method

.method private final processColorTransitionHints([Lcom/facebook/react/uimanager/style/ProcessedColorStop;)Ljava/util/List;
    .locals 21
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "([",
            "Lcom/facebook/react/uimanager/style/ProcessedColorStop;",
            ")",
            "Ljava/util/List<",
            "Lcom/facebook/react/uimanager/style/ProcessedColorStop;",
            ">;"
        }
    .end annotation

    .line 1
    move-object/from16 v0, p1

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    new-instance v1, Ljava/util/ArrayList;

    .line 7
    .line 8
    new-instance v2, Lna;

    .line 9
    .line 10
    const/4 v3, 0x0

    .line 11
    invoke-direct {v2, v0, v3}, Lna;-><init>([Ljava/lang/Object;Z)V

    .line 12
    .line 13
    .line 14
    invoke-direct {v1, v2}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 15
    .line 16
    .line 17
    array-length v2, v0

    .line 18
    const/4 v4, 0x1

    .line 19
    sub-int/2addr v2, v4

    .line 20
    move v6, v3

    .line 21
    move v5, v4

    .line 22
    :goto_0
    if-ge v5, v2, :cond_9

    .line 23
    .line 24
    aget-object v7, v0, v5

    .line 25
    .line 26
    invoke-virtual {v7}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getColor()Ljava/lang/Integer;

    .line 27
    .line 28
    .line 29
    move-result-object v7

    .line 30
    if-nez v7, :cond_0

    .line 31
    .line 32
    add-int v7, v5, v6

    .line 33
    .line 34
    if-lt v7, v4, :cond_0

    .line 35
    .line 36
    add-int/lit8 v8, v7, -0x1

    .line 37
    .line 38
    invoke-virtual {v1, v8}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object v9

    .line 42
    check-cast v9, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 43
    .line 44
    invoke-virtual {v9}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getPosition()Ljava/lang/Float;

    .line 45
    .line 46
    .line 47
    move-result-object v9

    .line 48
    add-int/lit8 v10, v7, 0x1

    .line 49
    .line 50
    invoke-virtual {v1, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    move-result-object v11

    .line 54
    check-cast v11, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 55
    .line 56
    invoke-virtual {v11}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getPosition()Ljava/lang/Float;

    .line 57
    .line 58
    .line 59
    move-result-object v11

    .line 60
    invoke-virtual {v1, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    move-result-object v12

    .line 64
    check-cast v12, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 65
    .line 66
    invoke-virtual {v12}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getPosition()Ljava/lang/Float;

    .line 67
    .line 68
    .line 69
    move-result-object v12

    .line 70
    if-eqz v9, :cond_0

    .line 71
    .line 72
    if-eqz v11, :cond_0

    .line 73
    .line 74
    if-eqz v12, :cond_0

    .line 75
    .line 76
    invoke-virtual {v12}, Ljava/lang/Float;->floatValue()F

    .line 77
    .line 78
    .line 79
    move-result v13

    .line 80
    invoke-virtual {v9}, Ljava/lang/Float;->floatValue()F

    .line 81
    .line 82
    .line 83
    move-result v14

    .line 84
    sub-float/2addr v13, v14

    .line 85
    invoke-virtual {v11}, Ljava/lang/Float;->floatValue()F

    .line 86
    .line 87
    .line 88
    move-result v14

    .line 89
    invoke-virtual {v12}, Ljava/lang/Float;->floatValue()F

    .line 90
    .line 91
    .line 92
    move-result v15

    .line 93
    sub-float/2addr v14, v15

    .line 94
    invoke-virtual {v11}, Ljava/lang/Float;->floatValue()F

    .line 95
    .line 96
    .line 97
    move-result v11

    .line 98
    invoke-virtual {v9}, Ljava/lang/Float;->floatValue()F

    .line 99
    .line 100
    .line 101
    move-result v15

    .line 102
    sub-float/2addr v11, v15

    .line 103
    invoke-virtual {v1, v8}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 104
    .line 105
    .line 106
    move-result-object v8

    .line 107
    check-cast v8, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 108
    .line 109
    invoke-virtual {v8}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getColor()Ljava/lang/Integer;

    .line 110
    .line 111
    .line 112
    move-result-object v8

    .line 113
    invoke-virtual {v1, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 114
    .line 115
    .line 116
    move-result-object v10

    .line 117
    check-cast v10, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 118
    .line 119
    invoke-virtual {v10}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getColor()Ljava/lang/Integer;

    .line 120
    .line 121
    .line 122
    move-result-object v10

    .line 123
    invoke-static {v13, v14}, Lcom/facebook/react/uimanager/FloatUtil;->floatsEqual(FF)Z

    .line 124
    .line 125
    .line 126
    move-result v15

    .line 127
    if-eqz v15, :cond_1

    .line 128
    .line 129
    invoke-virtual {v1, v7}, Ljava/util/ArrayList;->remove(I)Ljava/lang/Object;

    .line 130
    .line 131
    .line 132
    add-int/lit8 v6, v6, -0x1

    .line 133
    .line 134
    :cond_0
    :goto_1
    move/from16 v19, v2

    .line 135
    .line 136
    goto/16 :goto_6

    .line 137
    .line 138
    :cond_1
    const/4 v15, 0x0

    .line 139
    invoke-static {v13, v15}, Lcom/facebook/react/uimanager/FloatUtil;->floatsEqual(FF)Z

    .line 140
    .line 141
    .line 142
    move-result v16

    .line 143
    if-eqz v16, :cond_2

    .line 144
    .line 145
    invoke-virtual {v1, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 146
    .line 147
    .line 148
    move-result-object v7

    .line 149
    check-cast v7, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 150
    .line 151
    invoke-virtual {v7, v10}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->setColor(Ljava/lang/Integer;)V

    .line 152
    .line 153
    .line 154
    goto :goto_1

    .line 155
    :cond_2
    invoke-static {v14, v15}, Lcom/facebook/react/uimanager/FloatUtil;->floatsEqual(FF)Z

    .line 156
    .line 157
    .line 158
    move-result v15

    .line 159
    if-eqz v15, :cond_3

    .line 160
    .line 161
    invoke-virtual {v1, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 162
    .line 163
    .line 164
    move-result-object v7

    .line 165
    check-cast v7, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 166
    .line 167
    invoke-virtual {v7, v8}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->setColor(Ljava/lang/Integer;)V

    .line 168
    .line 169
    .line 170
    goto :goto_1

    .line 171
    :cond_3
    new-instance v15, Ljava/util/ArrayList;

    .line 172
    .line 173
    const/16 v3, 0x9

    .line 174
    .line 175
    invoke-direct {v15, v3}, Ljava/util/ArrayList;-><init>(I)V

    .line 176
    .line 177
    .line 178
    cmpl-float v3, v13, v14

    .line 179
    .line 180
    const v16, 0x3f2aaaab

    .line 181
    .line 182
    .line 183
    const v17, 0x3eaaaaab

    .line 184
    .line 185
    .line 186
    const/high16 v18, 0x41500000    # 13.0f

    .line 187
    .line 188
    if-lez v3, :cond_5

    .line 189
    .line 190
    const/4 v3, 0x0

    .line 191
    :goto_2
    const/4 v4, 0x7

    .line 192
    if-ge v3, v4, :cond_4

    .line 193
    .line 194
    new-instance v4, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 195
    .line 196
    invoke-virtual {v9}, Ljava/lang/Float;->floatValue()F

    .line 197
    .line 198
    .line 199
    move-result v19

    .line 200
    const/high16 v20, 0x40e00000    # 7.0f

    .line 201
    .line 202
    int-to-float v0, v3

    .line 203
    add-float v0, v0, v20

    .line 204
    .line 205
    div-float v0, v0, v18

    .line 206
    .line 207
    mul-float/2addr v0, v13

    .line 208
    add-float v0, v0, v19

    .line 209
    .line 210
    invoke-static {v0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 211
    .line 212
    .line 213
    move-result-object v0

    .line 214
    move/from16 v19, v2

    .line 215
    .line 216
    const/4 v2, 0x0

    .line 217
    invoke-direct {v4, v2, v0}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;-><init>(Ljava/lang/Integer;Ljava/lang/Float;)V

    .line 218
    .line 219
    .line 220
    invoke-virtual {v15, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 221
    .line 222
    .line 223
    add-int/lit8 v3, v3, 0x1

    .line 224
    .line 225
    move/from16 v2, v19

    .line 226
    .line 227
    goto :goto_2

    .line 228
    :cond_4
    move/from16 v19, v2

    .line 229
    .line 230
    const/4 v2, 0x0

    .line 231
    new-instance v0, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 232
    .line 233
    invoke-virtual {v12}, Ljava/lang/Float;->floatValue()F

    .line 234
    .line 235
    .line 236
    move-result v3

    .line 237
    mul-float v17, v17, v14

    .line 238
    .line 239
    add-float v17, v17, v3

    .line 240
    .line 241
    invoke-static/range {v17 .. v17}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 242
    .line 243
    .line 244
    move-result-object v3

    .line 245
    invoke-direct {v0, v2, v3}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;-><init>(Ljava/lang/Integer;Ljava/lang/Float;)V

    .line 246
    .line 247
    .line 248
    invoke-virtual {v15, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 249
    .line 250
    .line 251
    new-instance v0, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 252
    .line 253
    invoke-virtual {v12}, Ljava/lang/Float;->floatValue()F

    .line 254
    .line 255
    .line 256
    move-result v3

    .line 257
    mul-float v14, v14, v16

    .line 258
    .line 259
    add-float/2addr v14, v3

    .line 260
    invoke-static {v14}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 261
    .line 262
    .line 263
    move-result-object v3

    .line 264
    invoke-direct {v0, v2, v3}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;-><init>(Ljava/lang/Integer;Ljava/lang/Float;)V

    .line 265
    .line 266
    .line 267
    invoke-virtual {v15, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 268
    .line 269
    .line 270
    goto :goto_4

    .line 271
    :cond_5
    move/from16 v19, v2

    .line 272
    .line 273
    const/4 v2, 0x0

    .line 274
    new-instance v0, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 275
    .line 276
    invoke-virtual {v9}, Ljava/lang/Float;->floatValue()F

    .line 277
    .line 278
    .line 279
    move-result v3

    .line 280
    mul-float v17, v17, v13

    .line 281
    .line 282
    add-float v17, v17, v3

    .line 283
    .line 284
    invoke-static/range {v17 .. v17}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 285
    .line 286
    .line 287
    move-result-object v3

    .line 288
    invoke-direct {v0, v2, v3}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;-><init>(Ljava/lang/Integer;Ljava/lang/Float;)V

    .line 289
    .line 290
    .line 291
    invoke-virtual {v15, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 292
    .line 293
    .line 294
    new-instance v0, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 295
    .line 296
    invoke-virtual {v9}, Ljava/lang/Float;->floatValue()F

    .line 297
    .line 298
    .line 299
    move-result v3

    .line 300
    mul-float v16, v16, v13

    .line 301
    .line 302
    add-float v16, v16, v3

    .line 303
    .line 304
    invoke-static/range {v16 .. v16}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 305
    .line 306
    .line 307
    move-result-object v3

    .line 308
    invoke-direct {v0, v2, v3}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;-><init>(Ljava/lang/Integer;Ljava/lang/Float;)V

    .line 309
    .line 310
    .line 311
    invoke-virtual {v15, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 312
    .line 313
    .line 314
    const/4 v0, 0x0

    .line 315
    :goto_3
    const/4 v4, 0x7

    .line 316
    if-ge v0, v4, :cond_6

    .line 317
    .line 318
    new-instance v3, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 319
    .line 320
    invoke-virtual {v12}, Ljava/lang/Float;->floatValue()F

    .line 321
    .line 322
    .line 323
    move-result v16

    .line 324
    int-to-float v4, v0

    .line 325
    div-float v4, v4, v18

    .line 326
    .line 327
    mul-float/2addr v4, v14

    .line 328
    add-float v4, v4, v16

    .line 329
    .line 330
    invoke-static {v4}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 331
    .line 332
    .line 333
    move-result-object v4

    .line 334
    invoke-direct {v3, v2, v4}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;-><init>(Ljava/lang/Integer;Ljava/lang/Float;)V

    .line 335
    .line 336
    .line 337
    invoke-virtual {v15, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 338
    .line 339
    .line 340
    add-int/lit8 v0, v0, 0x1

    .line 341
    .line 342
    goto :goto_3

    .line 343
    :cond_6
    :goto_4
    div-float/2addr v13, v11

    .line 344
    float-to-double v2, v13

    .line 345
    invoke-static {v2, v3}, Ljava/lang/Math;->log(D)D

    .line 346
    .line 347
    .line 348
    move-result-wide v2

    .line 349
    double-to-float v0, v2

    .line 350
    float-to-double v2, v0

    .line 351
    const-wide v12, -0x4019d1bd0105c611L    # -0.6931471805599453

    .line 352
    .line 353
    .line 354
    .line 355
    .line 356
    div-double/2addr v12, v2

    .line 357
    invoke-virtual {v15}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 358
    .line 359
    .line 360
    move-result-object v0

    .line 361
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 362
    .line 363
    .line 364
    :cond_7
    :goto_5
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 365
    .line 366
    .line 367
    move-result v2

    .line 368
    if-eqz v2, :cond_8

    .line 369
    .line 370
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 371
    .line 372
    .line 373
    move-result-object v2

    .line 374
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 375
    .line 376
    .line 377
    check-cast v2, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 378
    .line 379
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getPosition()Ljava/lang/Float;

    .line 380
    .line 381
    .line 382
    move-result-object v3

    .line 383
    if-eqz v3, :cond_7

    .line 384
    .line 385
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getPosition()Ljava/lang/Float;

    .line 386
    .line 387
    .line 388
    move-result-object v3

    .line 389
    invoke-virtual {v3}, Ljava/lang/Float;->floatValue()F

    .line 390
    .line 391
    .line 392
    move-result v3

    .line 393
    invoke-virtual {v9}, Ljava/lang/Float;->floatValue()F

    .line 394
    .line 395
    .line 396
    move-result v4

    .line 397
    sub-float/2addr v3, v4

    .line 398
    div-float/2addr v3, v11

    .line 399
    float-to-double v3, v3

    .line 400
    invoke-static {v3, v4, v12, v13}, Ljava/lang/Math;->pow(DD)D

    .line 401
    .line 402
    .line 403
    move-result-wide v3

    .line 404
    double-to-float v3, v3

    .line 405
    invoke-static {v3}, Ljava/lang/Math;->abs(F)F

    .line 406
    .line 407
    .line 408
    move-result v4

    .line 409
    const v14, 0x7f7fffff    # Float.MAX_VALUE

    .line 410
    .line 411
    .line 412
    cmpg-float v4, v4, v14

    .line 413
    .line 414
    if-gtz v4, :cond_7

    .line 415
    .line 416
    invoke-static {v3}, Ljava/lang/Float;->isNaN(F)Z

    .line 417
    .line 418
    .line 419
    move-result v4

    .line 420
    if-nez v4, :cond_7

    .line 421
    .line 422
    if-eqz v8, :cond_7

    .line 423
    .line 424
    invoke-virtual {v8}, Ljava/lang/Number;->intValue()I

    .line 425
    .line 426
    .line 427
    move-result v4

    .line 428
    if-eqz v10, :cond_7

    .line 429
    .line 430
    invoke-virtual {v10}, Ljava/lang/Number;->intValue()I

    .line 431
    .line 432
    .line 433
    move-result v14

    .line 434
    invoke-static {v4, v14, v3}, Lc30;->b(IIF)I

    .line 435
    .line 436
    .line 437
    move-result v3

    .line 438
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 439
    .line 440
    .line 441
    move-result-object v3

    .line 442
    invoke-virtual {v2, v3}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->setColor(Ljava/lang/Integer;)V

    .line 443
    .line 444
    .line 445
    goto :goto_5

    .line 446
    :cond_8
    invoke-virtual {v1, v7}, Ljava/util/ArrayList;->remove(I)Ljava/lang/Object;

    .line 447
    .line 448
    .line 449
    invoke-virtual {v1, v7, v15}, Ljava/util/ArrayList;->addAll(ILjava/util/Collection;)Z

    .line 450
    .line 451
    .line 452
    add-int/lit8 v6, v6, 0x8

    .line 453
    .line 454
    :goto_6
    add-int/lit8 v5, v5, 0x1

    .line 455
    .line 456
    move-object/from16 v0, p1

    .line 457
    .line 458
    move/from16 v2, v19

    .line 459
    .line 460
    const/4 v4, 0x1

    .line 461
    goto/16 :goto_0

    .line 462
    .line 463
    :cond_9
    return-object v1
.end method

.method private final resolveColorStopPosition(Lcom/facebook/react/uimanager/LengthPercentage;F)Ljava/lang/Float;
    .locals 2

    .line 1
    const/4 p0, 0x0

    .line 2
    if-nez p1, :cond_0

    .line 3
    .line 4
    return-object p0

    .line 5
    :cond_0
    invoke-virtual {p1}, Lcom/facebook/react/uimanager/LengthPercentage;->getType()Lcom/facebook/react/uimanager/LengthPercentageType;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    sget-object v1, Lcom/facebook/react/uimanager/style/ColorStopUtils$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 10
    .line 11
    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    aget v0, v1, v0

    .line 16
    .line 17
    const/4 v1, 0x1

    .line 18
    if-eq v0, v1, :cond_2

    .line 19
    .line 20
    const/4 p2, 0x2

    .line 21
    if-ne v0, p2, :cond_1

    .line 22
    .line 23
    const/high16 p0, 0x3f800000    # 1.0f

    .line 24
    .line 25
    invoke-virtual {p1, p0}, Lcom/facebook/react/uimanager/LengthPercentage;->resolve(F)F

    .line 26
    .line 27
    .line 28
    move-result p0

    .line 29
    goto :goto_0

    .line 30
    :cond_1
    invoke-static {}, Lw41;->a()V

    .line 31
    .line 32
    .line 33
    return-object p0

    .line 34
    :cond_2
    const/4 p0, 0x0

    .line 35
    cmpl-float v0, p2, p0

    .line 36
    .line 37
    if-lez v0, :cond_3

    .line 38
    .line 39
    invoke-virtual {p1, p0}, Lcom/facebook/react/uimanager/LengthPercentage;->resolve(F)F

    .line 40
    .line 41
    .line 42
    move-result p0

    .line 43
    invoke-static {p0}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(F)F

    .line 44
    .line 45
    .line 46
    move-result p0

    .line 47
    div-float/2addr p0, p2

    .line 48
    :cond_3
    :goto_0
    const p1, -0x800001

    .line 49
    .line 50
    .line 51
    const p2, 0x7f7fffff    # Float.MAX_VALUE

    .line 52
    .line 53
    .line 54
    invoke-static {p0, p1, p2}, Lhw3;->b(FFF)F

    .line 55
    .line 56
    .line 57
    move-result p0

    .line 58
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    return-object p0
.end method


# virtual methods
.method public final clipColorStops(Ljava/util/List;F)Ljava/util/List;
    .locals 9
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/facebook/react/uimanager/style/ProcessedColorStop;",
            ">;F)",
            "Ljava/util/List<",
            "Lcom/facebook/react/uimanager/style/ProcessedColorStop;",
            ">;"
        }
    .end annotation

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-static {v0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 3
    .line 4
    .line 5
    move-result-object v1

    .line 6
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    invoke-static {p1}, Lp20;->A(Ljava/util/List;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object v2

    .line 13
    check-cast v2, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 14
    .line 15
    if-eqz v2, :cond_f

    .line 16
    .line 17
    invoke-virtual {v2}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getPosition()Ljava/lang/Float;

    .line 18
    .line 19
    .line 20
    move-result-object v2

    .line 21
    if-eqz v2, :cond_f

    .line 22
    .line 23
    invoke-virtual {v2}, Ljava/lang/Float;->floatValue()F

    .line 24
    .line 25
    .line 26
    move-result v2

    .line 27
    invoke-static {p1}, Lp20;->G(Ljava/util/List;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object v3

    .line 31
    check-cast v3, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 32
    .line 33
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getPosition()Ljava/lang/Float;

    .line 34
    .line 35
    .line 36
    move-result-object v3

    .line 37
    if-eqz v3, :cond_f

    .line 38
    .line 39
    invoke-virtual {v3}, Ljava/lang/Float;->floatValue()F

    .line 40
    .line 41
    .line 42
    move-result v3

    .line 43
    cmpl-float v2, v2, v0

    .line 44
    .line 45
    if-ltz v2, :cond_0

    .line 46
    .line 47
    cmpg-float v2, v3, p2

    .line 48
    .line 49
    if-lez v2, :cond_f

    .line 50
    .line 51
    :cond_0
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 52
    .line 53
    .line 54
    move-result-object v2

    .line 55
    const/4 v3, 0x0

    .line 56
    move v4, v3

    .line 57
    :goto_0
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 58
    .line 59
    .line 60
    move-result v5

    .line 61
    const/4 v6, -0x1

    .line 62
    if-eqz v5, :cond_2

    .line 63
    .line 64
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 65
    .line 66
    .line 67
    move-result-object v5

    .line 68
    check-cast v5, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 69
    .line 70
    invoke-virtual {v5}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getPosition()Ljava/lang/Float;

    .line 71
    .line 72
    .line 73
    move-result-object v5

    .line 74
    if-eqz v5, :cond_1

    .line 75
    .line 76
    invoke-virtual {v5}, Ljava/lang/Float;->floatValue()F

    .line 77
    .line 78
    .line 79
    move-result v5

    .line 80
    goto :goto_1

    .line 81
    :cond_1
    move v5, v0

    .line 82
    :goto_1
    cmpl-float v5, v5, v0

    .line 83
    .line 84
    if-gez v5, :cond_3

    .line 85
    .line 86
    add-int/lit8 v4, v4, 0x1

    .line 87
    .line 88
    goto :goto_0

    .line 89
    :cond_2
    move v4, v6

    .line 90
    :cond_3
    invoke-interface {p1}, Ljava/util/List;->size()I

    .line 91
    .line 92
    .line 93
    move-result v2

    .line 94
    invoke-interface {p1, v2}, Ljava/util/List;->listIterator(I)Ljava/util/ListIterator;

    .line 95
    .line 96
    .line 97
    move-result-object v2

    .line 98
    :cond_4
    invoke-interface {v2}, Ljava/util/ListIterator;->hasPrevious()Z

    .line 99
    .line 100
    .line 101
    move-result v5

    .line 102
    if-eqz v5, :cond_6

    .line 103
    .line 104
    invoke-interface {v2}, Ljava/util/ListIterator;->previous()Ljava/lang/Object;

    .line 105
    .line 106
    .line 107
    move-result-object v5

    .line 108
    check-cast v5, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 109
    .line 110
    invoke-virtual {v5}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getPosition()Ljava/lang/Float;

    .line 111
    .line 112
    .line 113
    move-result-object v5

    .line 114
    if-eqz v5, :cond_5

    .line 115
    .line 116
    invoke-virtual {v5}, Ljava/lang/Float;->floatValue()F

    .line 117
    .line 118
    .line 119
    move-result v5

    .line 120
    goto :goto_2

    .line 121
    :cond_5
    move v5, v0

    .line 122
    :goto_2
    cmpg-float v5, v5, p2

    .line 123
    .line 124
    if-gtz v5, :cond_4

    .line 125
    .line 126
    invoke-interface {v2}, Ljava/util/ListIterator;->nextIndex()I

    .line 127
    .line 128
    .line 129
    move-result v2

    .line 130
    goto :goto_3

    .line 131
    :cond_6
    move v2, v6

    .line 132
    :goto_3
    if-ne v4, v6, :cond_7

    .line 133
    .line 134
    invoke-static {p1}, Lp20;->G(Ljava/util/List;)Ljava/lang/Object;

    .line 135
    .line 136
    .line 137
    move-result-object p0

    .line 138
    check-cast p0, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 139
    .line 140
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getColor()Ljava/lang/Integer;

    .line 141
    .line 142
    .line 143
    move-result-object p0

    .line 144
    new-instance p1, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 145
    .line 146
    invoke-direct {p1, p0, v1}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;-><init>(Ljava/lang/Integer;Ljava/lang/Float;)V

    .line 147
    .line 148
    .line 149
    new-instance v0, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 150
    .line 151
    invoke-static {p2}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 152
    .line 153
    .line 154
    move-result-object p2

    .line 155
    invoke-direct {v0, p0, p2}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;-><init>(Ljava/lang/Integer;Ljava/lang/Float;)V

    .line 156
    .line 157
    .line 158
    filled-new-array {p1, v0}, [Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 159
    .line 160
    .line 161
    move-result-object p0

    .line 162
    invoke-static {p0}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 163
    .line 164
    .line 165
    move-result-object p0

    .line 166
    return-object p0

    .line 167
    :cond_7
    if-ne v2, v6, :cond_8

    .line 168
    .line 169
    invoke-static {p1}, Lp20;->y(Ljava/util/List;)Ljava/lang/Object;

    .line 170
    .line 171
    .line 172
    move-result-object p0

    .line 173
    check-cast p0, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 174
    .line 175
    invoke-virtual {p0}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getColor()Ljava/lang/Integer;

    .line 176
    .line 177
    .line 178
    move-result-object p0

    .line 179
    new-instance p1, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 180
    .line 181
    invoke-direct {p1, p0, v1}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;-><init>(Ljava/lang/Integer;Ljava/lang/Float;)V

    .line 182
    .line 183
    .line 184
    new-instance v0, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 185
    .line 186
    invoke-static {p2}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 187
    .line 188
    .line 189
    move-result-object p2

    .line 190
    invoke-direct {v0, p0, p2}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;-><init>(Ljava/lang/Integer;Ljava/lang/Float;)V

    .line 191
    .line 192
    .line 193
    filled-new-array {p1, v0}, [Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 194
    .line 195
    .line 196
    move-result-object p0

    .line 197
    invoke-static {p0}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 198
    .line 199
    .line 200
    move-result-object p0

    .line 201
    return-object p0

    .line 202
    :cond_8
    new-instance v5, Ljava/util/ArrayList;

    .line 203
    .line 204
    invoke-interface {p1}, Ljava/util/List;->size()I

    .line 205
    .line 206
    .line 207
    move-result v6

    .line 208
    invoke-direct {v5, v6}, Ljava/util/ArrayList;-><init>(I)V

    .line 209
    .line 210
    .line 211
    if-lez v4, :cond_a

    .line 212
    .line 213
    invoke-interface {p1, v4}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 214
    .line 215
    .line 216
    move-result-object v6

    .line 217
    check-cast v6, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 218
    .line 219
    invoke-virtual {v6}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getPosition()Ljava/lang/Float;

    .line 220
    .line 221
    .line 222
    move-result-object v6

    .line 223
    if-eqz v6, :cond_9

    .line 224
    .line 225
    invoke-virtual {v6}, Ljava/lang/Float;->floatValue()F

    .line 226
    .line 227
    .line 228
    move-result v6

    .line 229
    goto :goto_4

    .line 230
    :cond_9
    move v6, v0

    .line 231
    :goto_4
    cmpl-float v6, v6, v0

    .line 232
    .line 233
    if-lez v6, :cond_a

    .line 234
    .line 235
    new-instance v6, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 236
    .line 237
    add-int/lit8 v7, v4, -0x1

    .line 238
    .line 239
    invoke-interface {p1, v7}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 240
    .line 241
    .line 242
    move-result-object v7

    .line 243
    check-cast v7, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 244
    .line 245
    invoke-interface {p1, v4}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 246
    .line 247
    .line 248
    move-result-object v8

    .line 249
    check-cast v8, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 250
    .line 251
    invoke-direct {p0, v7, v8, v0}, Lcom/facebook/react/uimanager/style/ColorStopUtils;->colorAt(Lcom/facebook/react/uimanager/style/ProcessedColorStop;Lcom/facebook/react/uimanager/style/ProcessedColorStop;F)Ljava/lang/Integer;

    .line 252
    .line 253
    .line 254
    move-result-object v7

    .line 255
    invoke-direct {v6, v7, v1}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;-><init>(Ljava/lang/Integer;Ljava/lang/Float;)V

    .line 256
    .line 257
    .line 258
    invoke-virtual {v5, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 259
    .line 260
    .line 261
    :cond_a
    if-gt v4, v2, :cond_b

    .line 262
    .line 263
    :goto_5
    invoke-interface {p1, v4}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 264
    .line 265
    .line 266
    move-result-object v1

    .line 267
    invoke-virtual {v5, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 268
    .line 269
    .line 270
    if-eq v4, v2, :cond_b

    .line 271
    .line 272
    add-int/lit8 v4, v4, 0x1

    .line 273
    .line 274
    goto :goto_5

    .line 275
    :cond_b
    invoke-interface {p1}, Ljava/util/List;->size()I

    .line 276
    .line 277
    .line 278
    move-result v1

    .line 279
    const/4 v4, 0x1

    .line 280
    sub-int/2addr v1, v4

    .line 281
    if-ge v2, v1, :cond_d

    .line 282
    .line 283
    invoke-interface {p1, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 284
    .line 285
    .line 286
    move-result-object v1

    .line 287
    check-cast v1, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 288
    .line 289
    invoke-virtual {v1}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getPosition()Ljava/lang/Float;

    .line 290
    .line 291
    .line 292
    move-result-object v1

    .line 293
    if-eqz v1, :cond_c

    .line 294
    .line 295
    invoke-virtual {v1}, Ljava/lang/Float;->floatValue()F

    .line 296
    .line 297
    .line 298
    move-result v0

    .line 299
    :cond_c
    cmpg-float v0, v0, p2

    .line 300
    .line 301
    if-gez v0, :cond_d

    .line 302
    .line 303
    new-instance v0, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 304
    .line 305
    invoke-interface {p1, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 306
    .line 307
    .line 308
    move-result-object v1

    .line 309
    check-cast v1, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 310
    .line 311
    add-int/2addr v2, v4

    .line 312
    invoke-interface {p1, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 313
    .line 314
    .line 315
    move-result-object p1

    .line 316
    check-cast p1, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 317
    .line 318
    invoke-direct {p0, v1, p1, p2}, Lcom/facebook/react/uimanager/style/ColorStopUtils;->colorAt(Lcom/facebook/react/uimanager/style/ProcessedColorStop;Lcom/facebook/react/uimanager/style/ProcessedColorStop;F)Ljava/lang/Integer;

    .line 319
    .line 320
    .line 321
    move-result-object p0

    .line 322
    invoke-static {p2}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 323
    .line 324
    .line 325
    move-result-object p1

    .line 326
    invoke-direct {v0, p0, p1}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;-><init>(Ljava/lang/Integer;Ljava/lang/Float;)V

    .line 327
    .line 328
    .line 329
    invoke-virtual {v5, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 330
    .line 331
    .line 332
    :cond_d
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 333
    .line 334
    .line 335
    move-result p0

    .line 336
    if-ne p0, v4, :cond_e

    .line 337
    .line 338
    new-instance p0, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 339
    .line 340
    invoke-virtual {v5, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 341
    .line 342
    .line 343
    move-result-object p1

    .line 344
    check-cast p1, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 345
    .line 346
    invoke-virtual {p1}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getColor()Ljava/lang/Integer;

    .line 347
    .line 348
    .line 349
    move-result-object p1

    .line 350
    invoke-static {p2}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 351
    .line 352
    .line 353
    move-result-object p2

    .line 354
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;-><init>(Ljava/lang/Integer;Ljava/lang/Float;)V

    .line 355
    .line 356
    .line 357
    invoke-virtual {v5, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 358
    .line 359
    .line 360
    :cond_e
    return-object v5

    .line 361
    :cond_f
    return-object p1
.end method

.method public final getFixedColorStops(Ljava/util/List;F)Ljava/util/List;
    .locals 13
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/facebook/react/uimanager/style/ColorStop;",
            ">;F)",
            "Ljava/util/List<",
            "Lcom/facebook/react/uimanager/style/ProcessedColorStop;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p1}, Ljava/util/List;->size()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    new-array v1, v0, [Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 9
    .line 10
    const/4 v2, 0x0

    .line 11
    move v3, v2

    .line 12
    :goto_0
    const/4 v4, 0x0

    .line 13
    if-ge v3, v0, :cond_0

    .line 14
    .line 15
    new-instance v5, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 16
    .line 17
    const/4 v6, 0x3

    .line 18
    invoke-direct {v5, v4, v4, v6, v4}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;-><init>(Ljava/lang/Integer;Ljava/lang/Float;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 19
    .line 20
    .line 21
    aput-object v5, v1, v3

    .line 22
    .line 23
    add-int/lit8 v3, v3, 0x1

    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_0
    invoke-interface {p1, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object v3

    .line 30
    check-cast v3, Lcom/facebook/react/uimanager/style/ColorStop;

    .line 31
    .line 32
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/ColorStop;->getPosition()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 33
    .line 34
    .line 35
    move-result-object v3

    .line 36
    invoke-direct {p0, v3, p2}, Lcom/facebook/react/uimanager/style/ColorStopUtils;->resolveColorStopPosition(Lcom/facebook/react/uimanager/LengthPercentage;F)Ljava/lang/Float;

    .line 37
    .line 38
    .line 39
    move-result-object v3

    .line 40
    const/4 v5, 0x0

    .line 41
    if-eqz v3, :cond_1

    .line 42
    .line 43
    invoke-virtual {v3}, Ljava/lang/Float;->floatValue()F

    .line 44
    .line 45
    .line 46
    move-result v3

    .line 47
    goto :goto_1

    .line 48
    :cond_1
    move v3, v5

    .line 49
    :goto_1
    invoke-interface {p1}, Ljava/util/Collection;->size()I

    .line 50
    .line 51
    .line 52
    move-result v6

    .line 53
    move v7, v2

    .line 54
    move v8, v7

    .line 55
    :goto_2
    const/4 v9, 0x1

    .line 56
    if-ge v7, v6, :cond_6

    .line 57
    .line 58
    invoke-interface {p1, v7}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    move-result-object v10

    .line 62
    check-cast v10, Lcom/facebook/react/uimanager/style/ColorStop;

    .line 63
    .line 64
    invoke-virtual {v10}, Lcom/facebook/react/uimanager/style/ColorStop;->getPosition()Lcom/facebook/react/uimanager/LengthPercentage;

    .line 65
    .line 66
    .line 67
    move-result-object v11

    .line 68
    invoke-direct {p0, v11, p2}, Lcom/facebook/react/uimanager/style/ColorStopUtils;->resolveColorStopPosition(Lcom/facebook/react/uimanager/LengthPercentage;F)Ljava/lang/Float;

    .line 69
    .line 70
    .line 71
    move-result-object v11

    .line 72
    if-nez v11, :cond_4

    .line 73
    .line 74
    if-nez v7, :cond_2

    .line 75
    .line 76
    invoke-static {v5}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 77
    .line 78
    .line 79
    move-result-object v11

    .line 80
    goto :goto_3

    .line 81
    :cond_2
    invoke-interface {p1}, Ljava/util/List;->size()I

    .line 82
    .line 83
    .line 84
    move-result v11

    .line 85
    sub-int/2addr v11, v9

    .line 86
    if-ne v7, v11, :cond_3

    .line 87
    .line 88
    const/high16 v11, 0x3f800000    # 1.0f

    .line 89
    .line 90
    invoke-static {v11}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 91
    .line 92
    .line 93
    move-result-object v11

    .line 94
    goto :goto_3

    .line 95
    :cond_3
    move-object v11, v4

    .line 96
    :cond_4
    :goto_3
    if-eqz v11, :cond_5

    .line 97
    .line 98
    invoke-virtual {v11}, Ljava/lang/Float;->floatValue()F

    .line 99
    .line 100
    .line 101
    move-result v9

    .line 102
    invoke-static {v9, v3}, Ljava/lang/Math;->max(FF)F

    .line 103
    .line 104
    .line 105
    move-result v3

    .line 106
    invoke-static {v3}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 107
    .line 108
    .line 109
    move-result-object v9

    .line 110
    new-instance v11, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 111
    .line 112
    invoke-virtual {v10}, Lcom/facebook/react/uimanager/style/ColorStop;->getColor()Ljava/lang/Integer;

    .line 113
    .line 114
    .line 115
    move-result-object v10

    .line 116
    invoke-direct {v11, v10, v9}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;-><init>(Ljava/lang/Integer;Ljava/lang/Float;)V

    .line 117
    .line 118
    .line 119
    aput-object v11, v1, v7

    .line 120
    .line 121
    goto :goto_4

    .line 122
    :cond_5
    move v8, v9

    .line 123
    :goto_4
    add-int/lit8 v7, v7, 0x1

    .line 124
    .line 125
    goto :goto_2

    .line 126
    :cond_6
    if-eqz v8, :cond_a

    .line 127
    .line 128
    move p2, v9

    .line 129
    :goto_5
    if-ge p2, v0, :cond_a

    .line 130
    .line 131
    aget-object v3, v1, p2

    .line 132
    .line 133
    invoke-virtual {v3}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getPosition()Ljava/lang/Float;

    .line 134
    .line 135
    .line 136
    move-result-object v3

    .line 137
    aget-object v4, v1, v2

    .line 138
    .line 139
    invoke-virtual {v4}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;->getPosition()Ljava/lang/Float;

    .line 140
    .line 141
    .line 142
    move-result-object v4

    .line 143
    sub-int v5, p2, v2

    .line 144
    .line 145
    add-int/lit8 v6, v5, -0x1

    .line 146
    .line 147
    if-eqz v3, :cond_7

    .line 148
    .line 149
    if-eqz v4, :cond_7

    .line 150
    .line 151
    if-lez v6, :cond_7

    .line 152
    .line 153
    invoke-virtual {v3}, Ljava/lang/Float;->floatValue()F

    .line 154
    .line 155
    .line 156
    move-result v3

    .line 157
    invoke-virtual {v4}, Ljava/lang/Float;->floatValue()F

    .line 158
    .line 159
    .line 160
    move-result v7

    .line 161
    sub-float/2addr v3, v7

    .line 162
    int-to-float v5, v5

    .line 163
    div-float/2addr v3, v5

    .line 164
    if-gt v9, v6, :cond_8

    .line 165
    .line 166
    move v5, v9

    .line 167
    :goto_6
    add-int v7, v2, v5

    .line 168
    .line 169
    new-instance v8, Lcom/facebook/react/uimanager/style/ProcessedColorStop;

    .line 170
    .line 171
    invoke-interface {p1, v7}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 172
    .line 173
    .line 174
    move-result-object v10

    .line 175
    check-cast v10, Lcom/facebook/react/uimanager/style/ColorStop;

    .line 176
    .line 177
    invoke-virtual {v10}, Lcom/facebook/react/uimanager/style/ColorStop;->getColor()Ljava/lang/Integer;

    .line 178
    .line 179
    .line 180
    move-result-object v10

    .line 181
    invoke-virtual {v4}, Ljava/lang/Float;->floatValue()F

    .line 182
    .line 183
    .line 184
    move-result v11

    .line 185
    int-to-float v12, v5

    .line 186
    mul-float/2addr v12, v3

    .line 187
    add-float/2addr v12, v11

    .line 188
    invoke-static {v12}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 189
    .line 190
    .line 191
    move-result-object v11

    .line 192
    invoke-direct {v8, v10, v11}, Lcom/facebook/react/uimanager/style/ProcessedColorStop;-><init>(Ljava/lang/Integer;Ljava/lang/Float;)V

    .line 193
    .line 194
    .line 195
    aput-object v8, v1, v7

    .line 196
    .line 197
    if-eq v5, v6, :cond_8

    .line 198
    .line 199
    add-int/lit8 v5, v5, 0x1

    .line 200
    .line 201
    goto :goto_6

    .line 202
    :cond_7
    if-eqz v3, :cond_9

    .line 203
    .line 204
    :cond_8
    move v2, p2

    .line 205
    :cond_9
    add-int/lit8 p2, p2, 0x1

    .line 206
    .line 207
    goto :goto_5

    .line 208
    :cond_a
    invoke-direct {p0, v1}, Lcom/facebook/react/uimanager/style/ColorStopUtils;->processColorTransitionHints([Lcom/facebook/react/uimanager/style/ProcessedColorStop;)Ljava/util/List;

    .line 209
    .line 210
    .line 211
    move-result-object p0

    .line 212
    return-object p0
.end method
