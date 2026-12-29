.class Lcom/horcrux/svg/ViewBox;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field private static final MOS_MEET:I = 0x0

.field private static final MOS_NONE:I = 0x2

.field private static final MOS_SLICE:I = 0x1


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

.method public static getTransform(Landroid/graphics/RectF;Landroid/graphics/RectF;Ljava/lang/String;I)Landroid/graphics/Matrix;
    .locals 28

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
    move/from16 v3, p3

    .line 8
    .line 9
    iget v4, v0, Landroid/graphics/RectF;->left:F

    .line 10
    .line 11
    float-to-double v4, v4

    .line 12
    iget v6, v0, Landroid/graphics/RectF;->top:F

    .line 13
    .line 14
    float-to-double v6, v6

    .line 15
    invoke-virtual {v0}, Landroid/graphics/RectF;->width()F

    .line 16
    .line 17
    .line 18
    move-result v8

    .line 19
    float-to-double v8, v8

    .line 20
    invoke-virtual {v0}, Landroid/graphics/RectF;->height()F

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    float-to-double v10, v0

    .line 25
    iget v0, v1, Landroid/graphics/RectF;->left:F

    .line 26
    .line 27
    float-to-double v12, v0

    .line 28
    iget v0, v1, Landroid/graphics/RectF;->top:F

    .line 29
    .line 30
    float-to-double v14, v0

    .line 31
    invoke-virtual {v1}, Landroid/graphics/RectF;->width()F

    .line 32
    .line 33
    .line 34
    move-result v0

    .line 35
    float-to-double v0, v0

    .line 36
    move-wide/from16 v16, v0

    .line 37
    .line 38
    invoke-virtual/range {p1 .. p1}, Landroid/graphics/RectF;->height()F

    .line 39
    .line 40
    .line 41
    move-result v0

    .line 42
    float-to-double v0, v0

    .line 43
    move-wide/from16 p0, v0

    .line 44
    .line 45
    div-double v0, v16, v8

    .line 46
    .line 47
    move-wide/from16 v18, v4

    .line 48
    .line 49
    div-double v4, p0, v10

    .line 50
    .line 51
    mul-double v20, v18, v0

    .line 52
    .line 53
    sub-double v20, v12, v20

    .line 54
    .line 55
    mul-double v22, v6, v4

    .line 56
    .line 57
    sub-double v22, v14, v22

    .line 58
    .line 59
    move-wide/from16 v24, v6

    .line 60
    .line 61
    const/4 v6, 0x2

    .line 62
    const-wide/high16 v26, 0x4000000000000000L    # 2.0

    .line 63
    .line 64
    if-ne v3, v6, :cond_2

    .line 65
    .line 66
    invoke-static {v0, v1, v4, v5}, Ljava/lang/Math;->min(DD)D

    .line 67
    .line 68
    .line 69
    move-result-wide v0

    .line 70
    const-wide/high16 v2, 0x3ff0000000000000L    # 1.0

    .line 71
    .line 72
    cmpl-double v2, v0, v2

    .line 73
    .line 74
    if-lez v2, :cond_0

    .line 75
    .line 76
    div-double v2, v16, v0

    .line 77
    .line 78
    sub-double/2addr v2, v8

    .line 79
    div-double v2, v2, v26

    .line 80
    .line 81
    sub-double v20, v20, v2

    .line 82
    .line 83
    div-double v2, p0, v0

    .line 84
    .line 85
    sub-double/2addr v2, v10

    .line 86
    :goto_0
    div-double v2, v2, v26

    .line 87
    .line 88
    sub-double v22, v22, v2

    .line 89
    .line 90
    goto :goto_1

    .line 91
    :cond_0
    mul-double/2addr v8, v0

    .line 92
    sub-double v2, v16, v8

    .line 93
    .line 94
    div-double v2, v2, v26

    .line 95
    .line 96
    sub-double v20, v20, v2

    .line 97
    .line 98
    mul-double/2addr v10, v0

    .line 99
    sub-double v2, p0, v10

    .line 100
    .line 101
    goto :goto_0

    .line 102
    :goto_1
    move-wide v4, v0

    .line 103
    :cond_1
    :goto_2
    move-wide/from16 v2, v20

    .line 104
    .line 105
    move-wide/from16 v6, v22

    .line 106
    .line 107
    goto/16 :goto_7

    .line 108
    .line 109
    :cond_2
    const-string v6, "none"

    .line 110
    .line 111
    invoke-virtual {v2, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 112
    .line 113
    .line 114
    move-result v7

    .line 115
    if-nez v7, :cond_3

    .line 116
    .line 117
    if-nez v3, :cond_3

    .line 118
    .line 119
    invoke-static {v0, v1, v4, v5}, Ljava/lang/Math;->min(DD)D

    .line 120
    .line 121
    .line 122
    move-result-wide v0

    .line 123
    :goto_3
    move-wide v4, v0

    .line 124
    goto :goto_4

    .line 125
    :cond_3
    invoke-virtual {v2, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 126
    .line 127
    .line 128
    move-result v6

    .line 129
    if-nez v6, :cond_4

    .line 130
    .line 131
    const/4 v6, 0x1

    .line 132
    if-ne v3, v6, :cond_4

    .line 133
    .line 134
    invoke-static {v0, v1, v4, v5}, Ljava/lang/Math;->max(DD)D

    .line 135
    .line 136
    .line 137
    move-result-wide v0

    .line 138
    goto :goto_3

    .line 139
    :cond_4
    :goto_4
    mul-double v6, v18, v0

    .line 140
    .line 141
    sub-double/2addr v12, v6

    .line 142
    mul-double v6, v24, v4

    .line 143
    .line 144
    sub-double/2addr v14, v6

    .line 145
    const-string v3, "xMid"

    .line 146
    .line 147
    invoke-virtual {v2, v3}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    .line 148
    .line 149
    .line 150
    move-result v3

    .line 151
    if-eqz v3, :cond_5

    .line 152
    .line 153
    mul-double v6, v8, v0

    .line 154
    .line 155
    sub-double v6, v16, v6

    .line 156
    .line 157
    div-double v6, v6, v26

    .line 158
    .line 159
    add-double/2addr v12, v6

    .line 160
    :cond_5
    const-string v3, "xMax"

    .line 161
    .line 162
    invoke-virtual {v2, v3}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    .line 163
    .line 164
    .line 165
    move-result v3

    .line 166
    if-eqz v3, :cond_6

    .line 167
    .line 168
    mul-double/2addr v8, v0

    .line 169
    sub-double v6, v16, v8

    .line 170
    .line 171
    add-double/2addr v6, v12

    .line 172
    move-wide/from16 v20, v6

    .line 173
    .line 174
    goto :goto_5

    .line 175
    :cond_6
    move-wide/from16 v20, v12

    .line 176
    .line 177
    :goto_5
    const-string v3, "YMid"

    .line 178
    .line 179
    invoke-virtual {v2, v3}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    .line 180
    .line 181
    .line 182
    move-result v3

    .line 183
    if-eqz v3, :cond_7

    .line 184
    .line 185
    mul-double v6, v10, v4

    .line 186
    .line 187
    sub-double v6, p0, v6

    .line 188
    .line 189
    div-double v6, v6, v26

    .line 190
    .line 191
    add-double/2addr v6, v14

    .line 192
    move-wide/from16 v22, v6

    .line 193
    .line 194
    goto :goto_6

    .line 195
    :cond_7
    move-wide/from16 v22, v14

    .line 196
    .line 197
    :goto_6
    const-string v3, "YMax"

    .line 198
    .line 199
    invoke-virtual {v2, v3}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    .line 200
    .line 201
    .line 202
    move-result v2

    .line 203
    if-eqz v2, :cond_1

    .line 204
    .line 205
    mul-double/2addr v10, v4

    .line 206
    sub-double v2, p0, v10

    .line 207
    .line 208
    add-double v22, v2, v22

    .line 209
    .line 210
    goto :goto_2

    .line 211
    :goto_7
    new-instance v8, Landroid/graphics/Matrix;

    .line 212
    .line 213
    invoke-direct {v8}, Landroid/graphics/Matrix;-><init>()V

    .line 214
    .line 215
    .line 216
    double-to-float v2, v2

    .line 217
    double-to-float v3, v6

    .line 218
    invoke-virtual {v8, v2, v3}, Landroid/graphics/Matrix;->postTranslate(FF)Z

    .line 219
    .line 220
    .line 221
    double-to-float v0, v0

    .line 222
    double-to-float v1, v4

    .line 223
    invoke-virtual {v8, v0, v1}, Landroid/graphics/Matrix;->preScale(FF)Z

    .line 224
    .line 225
    .line 226
    return-object v8
.end method
