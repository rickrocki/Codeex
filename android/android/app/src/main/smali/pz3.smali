.class public abstract Lpz3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static a:Z


# direct methods
.method public static final a(Leg2;Lce2;Ldl0;I)I
    .locals 18

    .line 1
    move-object/from16 v0, p1

    .line 2
    .line 3
    move-object/from16 v1, p2

    .line 4
    .line 5
    invoke-virtual/range {p0 .. p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    invoke-static {v1}, Ldl0;->v(Ldl0;)Z

    .line 12
    .line 13
    .line 14
    move-result v2

    .line 15
    const/4 v3, 0x1

    .line 16
    if-nez v2, :cond_0

    .line 17
    .line 18
    return v3

    .line 19
    :cond_0
    invoke-static {v1}, Ldl0;->v(Ldl0;)Z

    .line 20
    .line 21
    .line 22
    move-result v2

    .line 23
    const/4 v4, 0x0

    .line 24
    const-string v5, "Check failed."

    .line 25
    .line 26
    if-eqz v2, :cond_e

    .line 27
    .line 28
    const/4 v2, 0x2

    .line 29
    if-eqz v0, :cond_5

    .line 30
    .line 31
    iget v6, v0, Lce2;->a:I

    .line 32
    .line 33
    iget v7, v0, Lce2;->b:I

    .line 34
    .line 35
    if-lez v7, :cond_5

    .line 36
    .line 37
    if-lez v6, :cond_5

    .line 38
    .line 39
    invoke-virtual {v1}, Ldl0;->z()V

    .line 40
    .line 41
    .line 42
    iget v8, v1, Ldl0;->a0:I

    .line 43
    .line 44
    if-eqz v8, :cond_5

    .line 45
    .line 46
    invoke-virtual {v1}, Ldl0;->z()V

    .line 47
    .line 48
    .line 49
    iget v8, v1, Ldl0;->b0:I

    .line 50
    .line 51
    if-eqz v8, :cond_5

    .line 52
    .line 53
    invoke-virtual/range {p0 .. p0}, Leg2;->a()Z

    .line 54
    .line 55
    .line 56
    move-result v8

    .line 57
    const/16 v9, 0x10e

    .line 58
    .line 59
    const/16 v10, 0x5a

    .line 60
    .line 61
    if-eqz v8, :cond_2

    .line 62
    .line 63
    invoke-virtual {v1}, Ldl0;->z()V

    .line 64
    .line 65
    .line 66
    iget v8, v1, Ldl0;->Y:I

    .line 67
    .line 68
    if-eqz v8, :cond_1

    .line 69
    .line 70
    if-eq v8, v10, :cond_1

    .line 71
    .line 72
    const/16 v11, 0xb4

    .line 73
    .line 74
    if-eq v8, v11, :cond_1

    .line 75
    .line 76
    if-eq v8, v9, :cond_1

    .line 77
    .line 78
    invoke-static {v5}, Lyt2;->d(Ljava/lang/String;)V

    .line 79
    .line 80
    .line 81
    return v4

    .line 82
    :cond_1
    move v4, v8

    .line 83
    :cond_2
    if-eq v4, v10, :cond_3

    .line 84
    .line 85
    if-eq v4, v9, :cond_3

    .line 86
    .line 87
    invoke-virtual {v1}, Ldl0;->z()V

    .line 88
    .line 89
    .line 90
    iget v4, v1, Ldl0;->a0:I

    .line 91
    .line 92
    invoke-virtual {v1}, Ldl0;->z()V

    .line 93
    .line 94
    .line 95
    iget v5, v1, Ldl0;->b0:I

    .line 96
    .line 97
    goto :goto_0

    .line 98
    :cond_3
    invoke-virtual {v1}, Ldl0;->z()V

    .line 99
    .line 100
    .line 101
    iget v4, v1, Ldl0;->b0:I

    .line 102
    .line 103
    invoke-virtual {v1}, Ldl0;->z()V

    .line 104
    .line 105
    .line 106
    iget v5, v1, Ldl0;->a0:I

    .line 107
    .line 108
    :goto_0
    int-to-float v8, v6

    .line 109
    int-to-float v9, v4

    .line 110
    div-float/2addr v8, v9

    .line 111
    int-to-float v9, v7

    .line 112
    int-to-float v10, v5

    .line 113
    div-float/2addr v9, v10

    .line 114
    cmpg-float v10, v8, v9

    .line 115
    .line 116
    if-gez v10, :cond_4

    .line 117
    .line 118
    move v10, v9

    .line 119
    goto :goto_1

    .line 120
    :cond_4
    move v10, v8

    .line 121
    :goto_1
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 122
    .line 123
    .line 124
    move-result-object v11

    .line 125
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 126
    .line 127
    .line 128
    move-result-object v12

    .line 129
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 130
    .line 131
    .line 132
    move-result-object v13

    .line 133
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 134
    .line 135
    .line 136
    move-result-object v14

    .line 137
    invoke-static {v8}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 138
    .line 139
    .line 140
    move-result-object v15

    .line 141
    invoke-static {v9}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 142
    .line 143
    .line 144
    move-result-object v16

    .line 145
    invoke-static {v10}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 146
    .line 147
    .line 148
    move-result-object v17

    .line 149
    filled-new-array/range {v11 .. v17}, [Ljava/lang/Object;

    .line 150
    .line 151
    .line 152
    move-result-object v4

    .line 153
    sget-object v5, Lgq0;->a:Lgw1;

    .line 154
    .line 155
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 156
    .line 157
    .line 158
    invoke-static {v2}, Lgw1;->g(I)Z

    .line 159
    .line 160
    .line 161
    move-result v5

    .line 162
    if-eqz v5, :cond_6

    .line 163
    .line 164
    const/4 v5, 0x7

    .line 165
    invoke-static {v4, v5}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 166
    .line 167
    .line 168
    move-result-object v4

    .line 169
    const-string v5, "Downsample - Specified size: %dx%d, image size: %dx%d ratio: %.1f x %.1f, ratio: %.3f"

    .line 170
    .line 171
    invoke-static {v5, v4}, Lgq0;->k(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 172
    .line 173
    .line 174
    move-result-object v4

    .line 175
    const-string v5, "DownsampleUtil"

    .line 176
    .line 177
    invoke-static {v5, v2, v4}, Lgw1;->i(Ljava/lang/String;ILjava/lang/String;)V

    .line 178
    .line 179
    .line 180
    goto :goto_2

    .line 181
    :cond_5
    const/high16 v10, 0x3f800000    # 1.0f

    .line 182
    .line 183
    :cond_6
    :goto_2
    invoke-virtual {v1}, Ldl0;->z()V

    .line 184
    .line 185
    .line 186
    iget-object v4, v1, Ldl0;->X:Ljc1;

    .line 187
    .line 188
    sget-object v5, Lzb0;->a:Ljc1;

    .line 189
    .line 190
    const-wide v6, 0x3fd5555560000000L    # 0.3333333432674408

    .line 191
    .line 192
    .line 193
    .line 194
    .line 195
    const-wide/high16 v8, 0x3ff0000000000000L    # 1.0

    .line 196
    .line 197
    const v11, 0x3f2aaaab

    .line 198
    .line 199
    .line 200
    if-ne v4, v5, :cond_8

    .line 201
    .line 202
    cmpl-float v4, v10, v11

    .line 203
    .line 204
    if-lez v4, :cond_7

    .line 205
    .line 206
    goto :goto_5

    .line 207
    :goto_3
    shl-int/lit8 v2, v3, 0x1

    .line 208
    .line 209
    int-to-double v4, v2

    .line 210
    div-double v4, v8, v4

    .line 211
    .line 212
    mul-double v11, v4, v6

    .line 213
    .line 214
    add-double/2addr v11, v4

    .line 215
    float-to-double v4, v10

    .line 216
    cmpg-double v4, v11, v4

    .line 217
    .line 218
    if-lez v4, :cond_9

    .line 219
    .line 220
    :cond_7
    move v3, v2

    .line 221
    goto :goto_3

    .line 222
    :cond_8
    cmpl-float v4, v10, v11

    .line 223
    .line 224
    if-gtz v4, :cond_9

    .line 225
    .line 226
    :goto_4
    int-to-double v4, v2

    .line 227
    const-wide/high16 v11, 0x4000000000000000L    # 2.0

    .line 228
    .line 229
    invoke-static {v4, v5, v11, v12}, Ljava/lang/Math;->pow(DD)D

    .line 230
    .line 231
    .line 232
    move-result-wide v11

    .line 233
    sub-double/2addr v11, v4

    .line 234
    div-double v11, v8, v11

    .line 235
    .line 236
    div-double v4, v8, v4

    .line 237
    .line 238
    mul-double/2addr v11, v6

    .line 239
    add-double/2addr v11, v4

    .line 240
    float-to-double v4, v10

    .line 241
    cmpg-double v4, v11, v4

    .line 242
    .line 243
    if-gtz v4, :cond_d

    .line 244
    .line 245
    add-int/lit8 v3, v2, -0x1

    .line 246
    .line 247
    :cond_9
    :goto_5
    invoke-virtual {v1}, Ldl0;->z()V

    .line 248
    .line 249
    .line 250
    iget v2, v1, Ldl0;->b0:I

    .line 251
    .line 252
    invoke-virtual {v1}, Ldl0;->z()V

    .line 253
    .line 254
    .line 255
    iget v4, v1, Ldl0;->a0:I

    .line 256
    .line 257
    invoke-static {v2, v4}, Ljava/lang/Math;->max(II)I

    .line 258
    .line 259
    .line 260
    move-result v2

    .line 261
    if-eqz v0, :cond_a

    .line 262
    .line 263
    const/high16 v0, 0x45000000    # 2048.0f

    .line 264
    .line 265
    goto :goto_6

    .line 266
    :cond_a
    move/from16 v11, p3

    .line 267
    .line 268
    int-to-float v0, v11

    .line 269
    :goto_6
    div-int v4, v2, v3

    .line 270
    .line 271
    int-to-float v4, v4

    .line 272
    cmpl-float v4, v4, v0

    .line 273
    .line 274
    if-lez v4, :cond_c

    .line 275
    .line 276
    invoke-virtual {v1}, Ldl0;->z()V

    .line 277
    .line 278
    .line 279
    iget-object v4, v1, Ldl0;->X:Ljc1;

    .line 280
    .line 281
    sget-object v5, Lzb0;->a:Ljc1;

    .line 282
    .line 283
    if-ne v4, v5, :cond_b

    .line 284
    .line 285
    shl-int/lit8 v3, v3, 0x1

    .line 286
    .line 287
    goto :goto_6

    .line 288
    :cond_b
    add-int/lit8 v3, v3, 0x1

    .line 289
    .line 290
    goto :goto_6

    .line 291
    :cond_c
    return v3

    .line 292
    :cond_d
    add-int/lit8 v2, v2, 0x1

    .line 293
    .line 294
    goto :goto_4

    .line 295
    :cond_e
    invoke-static {v5}, Lyt2;->d(Ljava/lang/String;)V

    .line 296
    .line 297
    .line 298
    return v4
.end method
