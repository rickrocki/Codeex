.class Lcom/horcrux/svg/TextLayoutAlgorithm;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/horcrux/svg/TextLayoutAlgorithm$LayoutInput;,
        Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;
    }
.end annotation


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private getSubTreeTypographicCharacterPositions(Ljava/util/ArrayList;Ljava/util/ArrayList;Ljava/lang/StringBuilder;Landroid/view/View;Lcom/horcrux/svg/TextPathView;)V
    .locals 14
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/ArrayList<",
            "Lcom/horcrux/svg/TextPathView;",
            ">;",
            "Ljava/util/ArrayList<",
            "Lcom/horcrux/svg/TextView;",
            ">;",
            "Ljava/lang/StringBuilder;",
            "Landroid/view/View;",
            "Lcom/horcrux/svg/TextPathView;",
            ")V"
        }
    .end annotation

    .line 1
    move-object/from16 v0, p4

    .line 2
    .line 3
    instance-of v1, v0, Lcom/horcrux/svg/TSpanView;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    if-eqz v1, :cond_2

    .line 7
    .line 8
    check-cast v0, Lcom/horcrux/svg/TSpanView;

    .line 9
    .line 10
    iget-object v1, v0, Lcom/horcrux/svg/TSpanView;->mContent:Ljava/lang/String;

    .line 11
    .line 12
    if-nez v1, :cond_0

    .line 13
    .line 14
    :goto_0
    invoke-virtual {v0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    if-ge v2, v1, :cond_4

    .line 19
    .line 20
    invoke-virtual {v0, v2}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 21
    .line 22
    .line 23
    move-result-object v7

    .line 24
    move-object v3, p0

    .line 25
    move-object v4, p1

    .line 26
    move-object/from16 v5, p2

    .line 27
    .line 28
    move-object/from16 v6, p3

    .line 29
    .line 30
    move-object/from16 v8, p5

    .line 31
    .line 32
    invoke-direct/range {v3 .. v8}, Lcom/horcrux/svg/TextLayoutAlgorithm;->getSubTreeTypographicCharacterPositions(Ljava/util/ArrayList;Ljava/util/ArrayList;Ljava/lang/StringBuilder;Landroid/view/View;Lcom/horcrux/svg/TextPathView;)V

    .line 33
    .line 34
    .line 35
    add-int/lit8 v2, v2, 0x1

    .line 36
    .line 37
    goto :goto_0

    .line 38
    :cond_0
    :goto_1
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 39
    .line 40
    .line 41
    move-result p0

    .line 42
    if-ge v2, p0, :cond_1

    .line 43
    .line 44
    move-object/from16 v10, p2

    .line 45
    .line 46
    invoke-virtual {v10, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 47
    .line 48
    .line 49
    move-object/from16 v8, p5

    .line 50
    .line 51
    invoke-virtual {p1, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 52
    .line 53
    .line 54
    add-int/lit8 v2, v2, 0x1

    .line 55
    .line 56
    goto :goto_1

    .line 57
    :cond_1
    move-object/from16 v11, p3

    .line 58
    .line 59
    invoke-virtual {v11, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 60
    .line 61
    .line 62
    return-void

    .line 63
    :cond_2
    move-object/from16 v10, p2

    .line 64
    .line 65
    move-object/from16 v11, p3

    .line 66
    .line 67
    move-object/from16 v8, p5

    .line 68
    .line 69
    instance-of v1, v0, Lcom/horcrux/svg/TextPathView;

    .line 70
    .line 71
    if-eqz v1, :cond_3

    .line 72
    .line 73
    check-cast v0, Lcom/horcrux/svg/TextPathView;

    .line 74
    .line 75
    move-object v13, v0

    .line 76
    goto :goto_2

    .line 77
    :cond_3
    move-object v13, v8

    .line 78
    :goto_2
    invoke-virtual {v13}, Landroid/view/ViewGroup;->getChildCount()I

    .line 79
    .line 80
    .line 81
    move-result v0

    .line 82
    if-ge v2, v0, :cond_4

    .line 83
    .line 84
    invoke-virtual {v13, v2}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 85
    .line 86
    .line 87
    move-result-object v12

    .line 88
    move-object v8, p0

    .line 89
    move-object v9, p1

    .line 90
    invoke-direct/range {v8 .. v13}, Lcom/horcrux/svg/TextLayoutAlgorithm;->getSubTreeTypographicCharacterPositions(Ljava/util/ArrayList;Ljava/util/ArrayList;Ljava/lang/StringBuilder;Landroid/view/View;Lcom/horcrux/svg/TextPathView;)V

    .line 91
    .line 92
    .line 93
    add-int/lit8 v2, v2, 0x1

    .line 94
    .line 95
    move-object/from16 v10, p2

    .line 96
    .line 97
    move-object/from16 v11, p3

    .line 98
    .line 99
    goto :goto_2

    .line 100
    :cond_4
    return-void
.end method


# virtual methods
.method public layoutText(Lcom/horcrux/svg/TextLayoutAlgorithm$LayoutInput;)[Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;
    .locals 28

    .line 1
    move-object/from16 v0, p1

    .line 2
    .line 3
    iget-object v4, v0, Lcom/horcrux/svg/TextLayoutAlgorithm$LayoutInput;->text:Lcom/horcrux/svg/TextView;

    .line 4
    .line 5
    new-instance v3, Ljava/lang/StringBuilder;

    .line 6
    .line 7
    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    .line 8
    .line 9
    .line 10
    new-instance v2, Ljava/util/ArrayList;

    .line 11
    .line 12
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 13
    .line 14
    .line 15
    new-instance v1, Ljava/util/ArrayList;

    .line 16
    .line 17
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 18
    .line 19
    .line 20
    const/4 v5, 0x0

    .line 21
    move-object/from16 v0, p0

    .line 22
    .line 23
    invoke-direct/range {v0 .. v5}, Lcom/horcrux/svg/TextLayoutAlgorithm;->getSubTreeTypographicCharacterPositions(Ljava/util/ArrayList;Ljava/util/ArrayList;Ljava/lang/StringBuilder;Landroid/view/View;Lcom/horcrux/svg/TextPathView;)V

    .line 24
    .line 25
    .line 26
    move-object v9, v1

    .line 27
    move-object v8, v4

    .line 28
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object v1

    .line 32
    invoke-virtual {v1}, Ljava/lang/String;->toCharArray()[C

    .line 33
    .line 34
    .line 35
    move-result-object v1

    .line 36
    array-length v10, v1

    .line 37
    new-array v2, v10, [Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;

    .line 38
    .line 39
    const/4 v11, 0x0

    .line 40
    move v3, v11

    .line 41
    :goto_0
    if-ge v3, v10, :cond_0

    .line 42
    .line 43
    new-instance v4, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;

    .line 44
    .line 45
    aget-char v5, v1, v3

    .line 46
    .line 47
    invoke-direct {v4, v0, v3, v5}, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;-><init>(Lcom/horcrux/svg/TextLayoutAlgorithm;IC)V

    .line 48
    .line 49
    .line 50
    aput-object v4, v2, v3

    .line 51
    .line 52
    add-int/lit8 v3, v3, 0x1

    .line 53
    .line 54
    goto :goto_0

    .line 55
    :cond_0
    if-eqz v10, :cond_26

    .line 56
    .line 57
    new-array v12, v10, [Landroid/graphics/PointF;

    .line 58
    .line 59
    move v1, v11

    .line 60
    :goto_1
    const/4 v13, 0x0

    .line 61
    if-ge v1, v10, :cond_1

    .line 62
    .line 63
    new-instance v3, Landroid/graphics/PointF;

    .line 64
    .line 65
    invoke-direct {v3, v13, v13}, Landroid/graphics/PointF;-><init>(FF)V

    .line 66
    .line 67
    .line 68
    aput-object v3, v12, v1

    .line 69
    .line 70
    add-int/lit8 v1, v1, 0x1

    .line 71
    .line 72
    goto :goto_1

    .line 73
    :cond_1
    move v1, v11

    .line 74
    :goto_2
    const/4 v14, 0x1

    .line 75
    if-ge v1, v10, :cond_3

    .line 76
    .line 77
    aget-object v3, v2, v1

    .line 78
    .line 79
    iput-boolean v14, v3, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->addressable:Z

    .line 80
    .line 81
    iput-boolean v11, v3, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->middle:Z

    .line 82
    .line 83
    if-eqz v1, :cond_2

    .line 84
    .line 85
    move v14, v11

    .line 86
    :cond_2
    iput-boolean v14, v3, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->anchoredChunk:Z

    .line 87
    .line 88
    aget-object v3, v12, v1

    .line 89
    .line 90
    invoke-virtual {v3, v13, v13}, Landroid/graphics/PointF;->set(FF)V

    .line 91
    .line 92
    .line 93
    add-int/lit8 v1, v1, 0x1

    .line 94
    .line 95
    goto :goto_2

    .line 96
    :cond_3
    new-array v3, v10, [Ljava/lang/String;

    .line 97
    .line 98
    new-array v4, v10, [Ljava/lang/String;

    .line 99
    .line 100
    new-array v5, v10, [Ljava/lang/String;

    .line 101
    .line 102
    new-array v6, v10, [Ljava/lang/String;

    .line 103
    .line 104
    new-instance v0, Lcom/horcrux/svg/TextLayoutAlgorithm$1CharacterPositioningResolver;

    .line 105
    .line 106
    const/4 v7, 0x0

    .line 107
    move-object/from16 v1, p0

    .line 108
    .line 109
    invoke-direct/range {v0 .. v7}, Lcom/horcrux/svg/TextLayoutAlgorithm$1CharacterPositioningResolver;-><init>(Lcom/horcrux/svg/TextLayoutAlgorithm;[Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;[Ljava/lang/String;[Ljava/lang/String;[Ljava/lang/String;[Ljava/lang/String;I)V

    .line 110
    .line 111
    .line 112
    move-object v0, v1

    .line 113
    new-instance v1, Landroid/graphics/PointF;

    .line 114
    .line 115
    invoke-direct {v1, v13, v13}, Landroid/graphics/PointF;-><init>(FF)V

    .line 116
    .line 117
    .line 118
    move v5, v11

    .line 119
    :goto_3
    if-ge v5, v10, :cond_6

    .line 120
    .line 121
    aget-object v6, v3, v5

    .line 122
    .line 123
    const-string v7, ""

    .line 124
    .line 125
    invoke-virtual {v6, v7}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 126
    .line 127
    .line 128
    move-result v6

    .line 129
    const-string v15, "0"

    .line 130
    .line 131
    if-eqz v6, :cond_4

    .line 132
    .line 133
    aput-object v15, v3, v5

    .line 134
    .line 135
    :cond_4
    aget-object v6, v4, v5

    .line 136
    .line 137
    invoke-virtual {v6, v7}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 138
    .line 139
    .line 140
    move-result v6

    .line 141
    if-eqz v6, :cond_5

    .line 142
    .line 143
    aput-object v15, v4, v5

    .line 144
    .line 145
    :cond_5
    iget v6, v1, Landroid/graphics/PointF;->x:F

    .line 146
    .line 147
    aget-object v7, v3, v5

    .line 148
    .line 149
    invoke-static {v7}, Ljava/lang/Float;->parseFloat(Ljava/lang/String;)F

    .line 150
    .line 151
    .line 152
    move-result v7

    .line 153
    add-float/2addr v7, v6

    .line 154
    iput v7, v1, Landroid/graphics/PointF;->x:F

    .line 155
    .line 156
    iget v6, v1, Landroid/graphics/PointF;->y:F

    .line 157
    .line 158
    aget-object v7, v4, v5

    .line 159
    .line 160
    invoke-static {v7}, Ljava/lang/Float;->parseFloat(Ljava/lang/String;)F

    .line 161
    .line 162
    .line 163
    move-result v7

    .line 164
    add-float/2addr v7, v6

    .line 165
    iput v7, v1, Landroid/graphics/PointF;->y:F

    .line 166
    .line 167
    aget-object v6, v2, v5

    .line 168
    .line 169
    aget-object v15, v12, v5

    .line 170
    .line 171
    iget v14, v15, Landroid/graphics/PointF;->x:F

    .line 172
    .line 173
    iget v11, v1, Landroid/graphics/PointF;->x:F

    .line 174
    .line 175
    add-float/2addr v14, v11

    .line 176
    float-to-double v13, v14

    .line 177
    iput-wide v13, v6, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->x:D

    .line 178
    .line 179
    iget v13, v15, Landroid/graphics/PointF;->y:F

    .line 180
    .line 181
    add-float/2addr v13, v7

    .line 182
    float-to-double v13, v13

    .line 183
    iput-wide v13, v6, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->y:D

    .line 184
    .line 185
    add-int/lit8 v5, v5, 0x1

    .line 186
    .line 187
    goto :goto_3

    .line 188
    :cond_6
    new-instance v5, Lcom/horcrux/svg/TextLayoutAlgorithm$1TextLengthResolver;

    .line 189
    .line 190
    invoke-direct {v5, v0, v2}, Lcom/horcrux/svg/TextLayoutAlgorithm$1TextLengthResolver;-><init>(Lcom/horcrux/svg/TextLayoutAlgorithm;[Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;)V

    .line 191
    .line 192
    .line 193
    invoke-static {v5, v8}, Lcom/horcrux/svg/TextLayoutAlgorithm$1TextLengthResolver;->a(Lcom/horcrux/svg/TextLayoutAlgorithm$1TextLengthResolver;Lcom/horcrux/svg/TextView;)V

    .line 194
    .line 195
    .line 196
    const/4 v11, 0x0

    .line 197
    invoke-virtual {v1, v11, v11}, Landroid/graphics/PointF;->set(FF)V

    .line 198
    .line 199
    .line 200
    const/4 v0, 0x1

    .line 201
    :cond_7
    :goto_4
    if-ge v0, v10, :cond_b

    .line 202
    .line 203
    aget-object v5, v3, v0

    .line 204
    .line 205
    if-eqz v5, :cond_8

    .line 206
    .line 207
    invoke-static {v5}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 208
    .line 209
    .line 210
    move-result-wide v5

    .line 211
    aget-object v7, v2, v0

    .line 212
    .line 213
    iget-wide v7, v7, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->x:D

    .line 214
    .line 215
    sub-double/2addr v5, v7

    .line 216
    double-to-float v5, v5

    .line 217
    iput v5, v1, Landroid/graphics/PointF;->x:F

    .line 218
    .line 219
    :cond_8
    aget-object v5, v4, v0

    .line 220
    .line 221
    if-eqz v5, :cond_9

    .line 222
    .line 223
    invoke-static {v5}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 224
    .line 225
    .line 226
    move-result-wide v5

    .line 227
    aget-object v7, v2, v0

    .line 228
    .line 229
    iget-wide v7, v7, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->y:D

    .line 230
    .line 231
    sub-double/2addr v5, v7

    .line 232
    double-to-float v5, v5

    .line 233
    iput v5, v1, Landroid/graphics/PointF;->y:F

    .line 234
    .line 235
    :cond_9
    aget-object v5, v2, v0

    .line 236
    .line 237
    iget-wide v6, v5, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->x:D

    .line 238
    .line 239
    iget v8, v1, Landroid/graphics/PointF;->x:F

    .line 240
    .line 241
    float-to-double v12, v8

    .line 242
    add-double/2addr v6, v12

    .line 243
    iput-wide v6, v5, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->x:D

    .line 244
    .line 245
    iget-wide v6, v5, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->y:D

    .line 246
    .line 247
    iget v8, v1, Landroid/graphics/PointF;->y:F

    .line 248
    .line 249
    float-to-double v12, v8

    .line 250
    add-double/2addr v6, v12

    .line 251
    iput-wide v6, v5, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->y:D

    .line 252
    .line 253
    iget-boolean v6, v5, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->middle:Z

    .line 254
    .line 255
    if-eqz v6, :cond_a

    .line 256
    .line 257
    iget-boolean v6, v5, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->anchoredChunk:Z

    .line 258
    .line 259
    if-eqz v6, :cond_a

    .line 260
    .line 261
    const/4 v6, 0x0

    .line 262
    iput-boolean v6, v5, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->anchoredChunk:Z

    .line 263
    .line 264
    :cond_a
    add-int/lit8 v0, v0, 0x1

    .line 265
    .line 266
    if-ge v0, v10, :cond_7

    .line 267
    .line 268
    aget-object v5, v2, v0

    .line 269
    .line 270
    const/4 v6, 0x1

    .line 271
    iput-boolean v6, v5, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->anchoredChunk:Z

    .line 272
    .line 273
    goto :goto_4

    .line 274
    :cond_b
    const/4 v5, 0x0

    .line 275
    const/4 v6, 0x0

    .line 276
    const-wide/high16 v7, 0x7ff0000000000000L    # Double.POSITIVE_INFINITY

    .line 277
    .line 278
    const-wide/high16 v12, -0x10000000000000L    # Double.NEGATIVE_INFINITY

    .line 279
    .line 280
    const-wide/high16 v14, 0x7ff0000000000000L    # Double.POSITIVE_INFINITY

    .line 281
    .line 282
    const-wide/high16 v17, -0x10000000000000L    # Double.NEGATIVE_INFINITY

    .line 283
    .line 284
    :goto_5
    const-wide/high16 v20, 0x4000000000000000L    # 2.0

    .line 285
    .line 286
    if-ge v5, v10, :cond_16

    .line 287
    .line 288
    const-wide/high16 v22, 0x7ff0000000000000L    # Double.POSITIVE_INFINITY

    .line 289
    .line 290
    aget-object v3, v2, v5

    .line 291
    .line 292
    iget-boolean v4, v3, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->addressable:Z

    .line 293
    .line 294
    if-nez v4, :cond_d

    .line 295
    .line 296
    move v1, v5

    .line 297
    :cond_c
    move-wide/from16 v24, v12

    .line 298
    .line 299
    goto/16 :goto_a

    .line 300
    .line 301
    :cond_d
    iget-boolean v4, v3, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->anchoredChunk:Z

    .line 302
    .line 303
    if-eqz v4, :cond_e

    .line 304
    .line 305
    move-wide v14, v7

    .line 306
    move-wide/from16 v17, v12

    .line 307
    .line 308
    move-wide/from16 v7, v22

    .line 309
    .line 310
    const-wide/high16 v12, -0x10000000000000L    # Double.NEGATIVE_INFINITY

    .line 311
    .line 312
    :cond_e
    iget-wide v0, v3, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->x:D

    .line 313
    .line 314
    move/from16 v24, v5

    .line 315
    .line 316
    iget-wide v4, v3, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->advance:D

    .line 317
    .line 318
    add-double/2addr v4, v0

    .line 319
    move-wide/from16 v26, v12

    .line 320
    .line 321
    invoke-static {v0, v1, v4, v5}, Ljava/lang/Math;->min(DD)D

    .line 322
    .line 323
    .line 324
    move-result-wide v11

    .line 325
    invoke-static {v7, v8, v11, v12}, Ljava/lang/Math;->min(DD)D

    .line 326
    .line 327
    .line 328
    move-result-wide v7

    .line 329
    invoke-static {v0, v1, v4, v5}, Ljava/lang/Math;->max(DD)D

    .line 330
    .line 331
    .line 332
    move-result-wide v0

    .line 333
    move-wide/from16 v12, v26

    .line 334
    .line 335
    invoke-static {v12, v13, v0, v1}, Ljava/lang/Math;->max(DD)D

    .line 336
    .line 337
    .line 338
    move-result-wide v12

    .line 339
    if-lez v24, :cond_f

    .line 340
    .line 341
    aget-object v0, v2, v24

    .line 342
    .line 343
    iget-boolean v0, v0, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->anchoredChunk:Z

    .line 344
    .line 345
    if-eqz v0, :cond_f

    .line 346
    .line 347
    cmpl-double v0, v14, v22

    .line 348
    .line 349
    if-eqz v0, :cond_f

    .line 350
    .line 351
    move/from16 v1, v24

    .line 352
    .line 353
    goto :goto_6

    .line 354
    :cond_f
    add-int/lit8 v0, v10, -0x1

    .line 355
    .line 356
    move/from16 v1, v24

    .line 357
    .line 358
    if-ne v1, v0, :cond_c

    .line 359
    .line 360
    :goto_6
    sget-object v0, Lcom/horcrux/svg/TextProperties$TextAnchor;->start:Lcom/horcrux/svg/TextProperties$TextAnchor;

    .line 361
    .line 362
    sget-object v4, Lcom/horcrux/svg/TextProperties$Direction;->ltr:Lcom/horcrux/svg/TextProperties$Direction;

    .line 363
    .line 364
    add-int/lit8 v4, v10, -0x1

    .line 365
    .line 366
    if-ne v1, v4, :cond_10

    .line 367
    .line 368
    move-wide v14, v7

    .line 369
    move-wide/from16 v17, v12

    .line 370
    .line 371
    :cond_10
    aget-object v5, v2, v6

    .line 372
    .line 373
    move/from16 v24, v4

    .line 374
    .line 375
    iget-wide v3, v5, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->x:D

    .line 376
    .line 377
    sget-object v5, Lcom/horcrux/svg/TextLayoutAlgorithm$1;->$SwitchMap$com$horcrux$svg$TextProperties$TextAnchor:[I

    .line 378
    .line 379
    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    .line 380
    .line 381
    .line 382
    move-result v0

    .line 383
    aget v0, v5, v0

    .line 384
    .line 385
    const/4 v5, 0x1

    .line 386
    if-eq v0, v5, :cond_13

    .line 387
    .line 388
    const/4 v5, 0x2

    .line 389
    if-eq v0, v5, :cond_12

    .line 390
    .line 391
    const/4 v5, 0x3

    .line 392
    if-eq v0, v5, :cond_11

    .line 393
    .line 394
    :goto_7
    move/from16 v0, v24

    .line 395
    .line 396
    goto :goto_8

    .line 397
    :cond_11
    sub-double v3, v3, v17

    .line 398
    .line 399
    goto :goto_7

    .line 400
    :cond_12
    add-double v25, v14, v17

    .line 401
    .line 402
    div-double v25, v25, v20

    .line 403
    .line 404
    sub-double v3, v3, v25

    .line 405
    .line 406
    goto :goto_7

    .line 407
    :cond_13
    sub-double/2addr v3, v14

    .line 408
    goto :goto_7

    .line 409
    :goto_8
    if-ne v1, v0, :cond_14

    .line 410
    .line 411
    move v5, v1

    .line 412
    goto :goto_9

    .line 413
    :cond_14
    add-int/lit8 v5, v1, -0x1

    .line 414
    .line 415
    :goto_9
    if-gt v6, v5, :cond_15

    .line 416
    .line 417
    aget-object v0, v2, v6

    .line 418
    .line 419
    move-wide/from16 v24, v12

    .line 420
    .line 421
    iget-wide v11, v0, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->x:D

    .line 422
    .line 423
    add-double/2addr v11, v3

    .line 424
    iput-wide v11, v0, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->x:D

    .line 425
    .line 426
    add-int/lit8 v6, v6, 0x1

    .line 427
    .line 428
    move-wide/from16 v12, v24

    .line 429
    .line 430
    goto :goto_9

    .line 431
    :cond_15
    move-wide/from16 v24, v12

    .line 432
    .line 433
    move v6, v1

    .line 434
    :goto_a
    add-int/lit8 v5, v1, 0x1

    .line 435
    .line 436
    move-wide/from16 v12, v24

    .line 437
    .line 438
    goto/16 :goto_5

    .line 439
    .line 440
    :cond_16
    new-instance v0, Landroid/graphics/PointF;

    .line 441
    .line 442
    const/4 v11, 0x0

    .line 443
    invoke-direct {v0, v11, v11}, Landroid/graphics/PointF;-><init>(FF)V

    .line 444
    .line 445
    .line 446
    new-instance v1, Landroid/graphics/PathMeasure;

    .line 447
    .line 448
    invoke-direct {v1}, Landroid/graphics/PathMeasure;-><init>()V

    .line 449
    .line 450
    .line 451
    const/4 v3, 0x0

    .line 452
    move-object v11, v3

    .line 453
    const/4 v5, 0x0

    .line 454
    const/4 v7, 0x0

    .line 455
    const/4 v8, 0x0

    .line 456
    :goto_b
    if-ge v5, v10, :cond_26

    .line 457
    .line 458
    invoke-virtual {v9, v5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 459
    .line 460
    .line 461
    move-result-object v12

    .line 462
    check-cast v12, Lcom/horcrux/svg/TextPathView;

    .line 463
    .line 464
    if-eqz v12, :cond_22

    .line 465
    .line 466
    aget-object v13, v2, v5

    .line 467
    .line 468
    iget-boolean v13, v13, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->addressable:Z

    .line 469
    .line 470
    if-eqz v13, :cond_22

    .line 471
    .line 472
    invoke-virtual {v12, v3, v3}, Lcom/horcrux/svg/TextPathView;->getTextPath(Landroid/graphics/Canvas;Landroid/graphics/Paint;)Landroid/graphics/Path;

    .line 473
    .line 474
    .line 475
    move-result-object v11

    .line 476
    aget-object v7, v2, v5

    .line 477
    .line 478
    iget-boolean v13, v7, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->middle:Z

    .line 479
    .line 480
    if-nez v13, :cond_20

    .line 481
    .line 482
    invoke-virtual {v12}, Lcom/horcrux/svg/TextPathView;->getSide()Lcom/horcrux/svg/TextProperties$TextPathSide;

    .line 483
    .line 484
    .line 485
    sget-object v7, Lcom/horcrux/svg/TextProperties$TextPathSide;->left:Lcom/horcrux/svg/TextProperties$TextPathSide;

    .line 486
    .line 487
    const/4 v7, 0x0

    .line 488
    invoke-virtual {v1, v11, v7}, Landroid/graphics/PathMeasure;->setPath(Landroid/graphics/Path;Z)V

    .line 489
    .line 490
    .line 491
    invoke-virtual {v1}, Landroid/graphics/PathMeasure;->getLength()F

    .line 492
    .line 493
    .line 494
    move-result v7

    .line 495
    float-to-double v13, v7

    .line 496
    invoke-virtual {v12}, Lcom/horcrux/svg/TextPathView;->getStartOffset()Lcom/horcrux/svg/SVGLength;

    .line 497
    .line 498
    .line 499
    move-result-object v7

    .line 500
    move v15, v5

    .line 501
    iget-wide v4, v7, Lcom/horcrux/svg/SVGLength;->value:D

    .line 502
    .line 503
    aget-object v7, v2, v15

    .line 504
    .line 505
    move-wide/from16 v18, v4

    .line 506
    .line 507
    iget-wide v3, v7, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->advance:D

    .line 508
    .line 509
    move-object v5, v2

    .line 510
    move-wide/from16 v22, v3

    .line 511
    .line 512
    iget-wide v2, v7, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->x:D

    .line 513
    .line 514
    div-double v22, v22, v20

    .line 515
    .line 516
    add-double v22, v22, v2

    .line 517
    .line 518
    add-double v22, v22, v18

    .line 519
    .line 520
    invoke-virtual {v1}, Landroid/graphics/PathMeasure;->isClosed()Z

    .line 521
    .line 522
    .line 523
    move-result v2

    .line 524
    const-wide/16 v18, 0x0

    .line 525
    .line 526
    if-nez v2, :cond_18

    .line 527
    .line 528
    cmpg-double v2, v22, v18

    .line 529
    .line 530
    if-ltz v2, :cond_17

    .line 531
    .line 532
    cmpl-double v2, v22, v13

    .line 533
    .line 534
    if-lez v2, :cond_18

    .line 535
    .line 536
    :cond_17
    aget-object v2, v5, v15

    .line 537
    .line 538
    const/4 v3, 0x1

    .line 539
    iput-boolean v3, v2, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->hidden:Z

    .line 540
    .line 541
    :cond_18
    invoke-virtual {v1}, Landroid/graphics/PathMeasure;->isClosed()Z

    .line 542
    .line 543
    .line 544
    move-result v2

    .line 545
    if-eqz v2, :cond_1e

    .line 546
    .line 547
    sget-object v2, Lcom/horcrux/svg/TextProperties$TextAnchor;->start:Lcom/horcrux/svg/TextProperties$TextAnchor;

    .line 548
    .line 549
    sget-object v3, Lcom/horcrux/svg/TextProperties$Direction;->ltr:Lcom/horcrux/svg/TextProperties$Direction;

    .line 550
    .line 551
    aget-object v3, v5, v6

    .line 552
    .line 553
    iget-wide v3, v3, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->x:D

    .line 554
    .line 555
    sget-object v3, Lcom/horcrux/svg/TextLayoutAlgorithm$1;->$SwitchMap$com$horcrux$svg$TextProperties$TextAnchor:[I

    .line 556
    .line 557
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 558
    .line 559
    .line 560
    move-result v2

    .line 561
    aget v2, v3, v2

    .line 562
    .line 563
    const/4 v3, 0x1

    .line 564
    if-eq v2, v3, :cond_1c

    .line 565
    .line 566
    const/4 v4, 0x2

    .line 567
    if-eq v2, v4, :cond_1a

    .line 568
    .line 569
    const/4 v3, 0x3

    .line 570
    if-ne v2, v3, :cond_1e

    .line 571
    .line 572
    neg-double v3, v13

    .line 573
    cmpg-double v2, v22, v3

    .line 574
    .line 575
    if-ltz v2, :cond_19

    .line 576
    .line 577
    cmpl-double v2, v22, v18

    .line 578
    .line 579
    if-lez v2, :cond_1e

    .line 580
    .line 581
    :cond_19
    aget-object v2, v5, v15

    .line 582
    .line 583
    const/4 v3, 0x1

    .line 584
    iput-boolean v3, v2, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->hidden:Z

    .line 585
    .line 586
    goto :goto_c

    .line 587
    :cond_1a
    neg-double v2, v13

    .line 588
    div-double v2, v2, v20

    .line 589
    .line 590
    cmpg-double v2, v22, v2

    .line 591
    .line 592
    if-ltz v2, :cond_1b

    .line 593
    .line 594
    div-double v2, v13, v20

    .line 595
    .line 596
    cmpl-double v2, v22, v2

    .line 597
    .line 598
    if-lez v2, :cond_1e

    .line 599
    .line 600
    :cond_1b
    aget-object v2, v5, v15

    .line 601
    .line 602
    const/4 v3, 0x1

    .line 603
    iput-boolean v3, v2, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->hidden:Z

    .line 604
    .line 605
    goto :goto_c

    .line 606
    :cond_1c
    cmpg-double v2, v22, v18

    .line 607
    .line 608
    if-ltz v2, :cond_1d

    .line 609
    .line 610
    cmpl-double v2, v22, v13

    .line 611
    .line 612
    if-lez v2, :cond_1f

    .line 613
    .line 614
    :cond_1d
    aget-object v2, v5, v15

    .line 615
    .line 616
    iput-boolean v3, v2, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->hidden:Z

    .line 617
    .line 618
    goto :goto_c

    .line 619
    :cond_1e
    const/4 v3, 0x1

    .line 620
    :cond_1f
    :goto_c
    rem-double v13, v22, v13

    .line 621
    .line 622
    aget-object v2, v5, v15

    .line 623
    .line 624
    iget-boolean v2, v2, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->hidden:Z

    .line 625
    .line 626
    if-nez v2, :cond_21

    .line 627
    .line 628
    const/4 v4, 0x2

    .line 629
    new-array v2, v4, [F

    .line 630
    .line 631
    new-array v7, v4, [F

    .line 632
    .line 633
    double-to-float v13, v13

    .line 634
    invoke-virtual {v1, v13, v2, v7}, Landroid/graphics/PathMeasure;->getPosTan(F[F[F)Z

    .line 635
    .line 636
    .line 637
    aget v2, v7, v3

    .line 638
    .line 639
    float-to-double v2, v2

    .line 640
    const/16 v16, 0x0

    .line 641
    .line 642
    aget v7, v7, v16

    .line 643
    .line 644
    float-to-double v13, v7

    .line 645
    invoke-static {v2, v3, v13, v14}, Ljava/lang/Math;->atan2(DD)D

    .line 646
    .line 647
    .line 648
    move-result-wide v2

    .line 649
    const-wide v13, 0x404ca5dc1a63c1f8L    # 57.29577951308232

    .line 650
    .line 651
    .line 652
    .line 653
    .line 654
    mul-double/2addr v2, v13

    .line 655
    aget-object v7, v5, v15

    .line 656
    .line 657
    iget-wide v13, v7, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->rotate:D

    .line 658
    .line 659
    add-double/2addr v13, v2

    .line 660
    iput-wide v13, v7, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->rotate:D

    .line 661
    .line 662
    goto :goto_d

    .line 663
    :cond_20
    move v15, v5

    .line 664
    move-object v5, v2

    .line 665
    add-int/lit8 v2, v15, -0x1

    .line 666
    .line 667
    aget-object v2, v5, v2

    .line 668
    .line 669
    iget-wide v13, v2, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->x:D

    .line 670
    .line 671
    iput-wide v13, v7, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->x:D

    .line 672
    .line 673
    iget-wide v13, v2, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->y:D

    .line 674
    .line 675
    iput-wide v13, v7, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->y:D

    .line 676
    .line 677
    iget-wide v2, v2, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->rotate:D

    .line 678
    .line 679
    iput-wide v2, v7, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->rotate:D

    .line 680
    .line 681
    :cond_21
    :goto_d
    const/4 v7, 0x1

    .line 682
    goto :goto_e

    .line 683
    :cond_22
    move v15, v5

    .line 684
    move-object v5, v2

    .line 685
    :goto_e
    if-nez v12, :cond_24

    .line 686
    .line 687
    aget-object v2, v5, v15

    .line 688
    .line 689
    iget-boolean v2, v2, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->addressable:Z

    .line 690
    .line 691
    if-eqz v2, :cond_24

    .line 692
    .line 693
    const/4 v2, 0x0

    .line 694
    if-eqz v7, :cond_23

    .line 695
    .line 696
    invoke-virtual {v1, v11, v2}, Landroid/graphics/PathMeasure;->setPath(Landroid/graphics/Path;Z)V

    .line 697
    .line 698
    .line 699
    const/4 v4, 0x2

    .line 700
    new-array v3, v4, [F

    .line 701
    .line 702
    invoke-virtual {v1}, Landroid/graphics/PathMeasure;->getLength()F

    .line 703
    .line 704
    .line 705
    move-result v7

    .line 706
    const/4 v12, 0x0

    .line 707
    invoke-virtual {v1, v7, v3, v12}, Landroid/graphics/PathMeasure;->getPosTan(F[F[F)Z

    .line 708
    .line 709
    .line 710
    aget v7, v3, v2

    .line 711
    .line 712
    const/4 v13, 0x1

    .line 713
    aget v3, v3, v13

    .line 714
    .line 715
    invoke-virtual {v0, v7, v3}, Landroid/graphics/PointF;->set(FF)V

    .line 716
    .line 717
    .line 718
    move v7, v2

    .line 719
    move v8, v13

    .line 720
    :cond_23
    if-eqz v8, :cond_24

    .line 721
    .line 722
    aget-object v3, v5, v15

    .line 723
    .line 724
    iget-boolean v14, v3, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->anchoredChunk:Z

    .line 725
    .line 726
    if-eqz v14, :cond_25

    .line 727
    .line 728
    move v8, v2

    .line 729
    :cond_24
    move-object/from16 p1, v5

    .line 730
    .line 731
    goto :goto_f

    .line 732
    :cond_25
    move-object/from16 p1, v5

    .line 733
    .line 734
    iget-wide v4, v3, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->x:D

    .line 735
    .line 736
    iget v14, v0, Landroid/graphics/PointF;->x:F

    .line 737
    .line 738
    float-to-double v12, v14

    .line 739
    add-double/2addr v4, v12

    .line 740
    iput-wide v4, v3, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->x:D

    .line 741
    .line 742
    iget-wide v4, v3, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->y:D

    .line 743
    .line 744
    iget v12, v0, Landroid/graphics/PointF;->y:F

    .line 745
    .line 746
    float-to-double v12, v12

    .line 747
    add-double/2addr v4, v12

    .line 748
    iput-wide v4, v3, Lcom/horcrux/svg/TextLayoutAlgorithm$CharacterInformation;->y:D

    .line 749
    .line 750
    :goto_f
    add-int/lit8 v5, v15, 0x1

    .line 751
    .line 752
    move-object/from16 v2, p1

    .line 753
    .line 754
    const/4 v3, 0x0

    .line 755
    goto/16 :goto_b

    .line 756
    .line 757
    :cond_26
    move-object/from16 p1, v2

    .line 758
    .line 759
    return-object p1
.end method
