.class public final Lcz2;
.super Lfz2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public a:J

.field public b:Z

.field public c:Z

.field public d:B

.field public e:Lao2;

.field public final f:Lcc;

.field public g:Lv5;

.field public final synthetic h:Lkz2;


# direct methods
.method public constructor <init>(Lkz2;)V
    .locals 5

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcz2;->h:Lkz2;

    .line 5
    .line 6
    const-wide/16 v0, -0x1

    .line 7
    .line 8
    iput-wide v0, p0, Lcz2;->a:J

    .line 9
    .line 10
    const/4 p1, 0x0

    .line 11
    iput-byte p1, p0, Lcz2;->d:B

    .line 12
    .line 13
    new-instance v0, Lcc;

    .line 14
    .line 15
    const/16 v1, 0x9

    .line 16
    .line 17
    invoke-direct {v0, v1}, Lcc;-><init>(B)V

    .line 18
    .line 19
    .line 20
    const/16 v1, 0x14

    .line 21
    .line 22
    new-array v2, v1, [J

    .line 23
    .line 24
    iput-object v2, v0, Lcc;->Y:Ljava/lang/Object;

    .line 25
    .line 26
    new-array v1, v1, [F

    .line 27
    .line 28
    iput-object v1, v0, Lcc;->Z:Ljava/lang/Object;

    .line 29
    .line 30
    iput p1, v0, Lcc;->X:I

    .line 31
    .line 32
    const-wide/high16 v3, -0x8000000000000000L

    .line 33
    .line 34
    invoke-static {v2, v3, v4}, Ljava/util/Arrays;->fill([JJ)V

    .line 35
    .line 36
    .line 37
    iput-object v0, p0, Lcz2;->f:Lcc;

    .line 38
    .line 39
    return-void
.end method


# virtual methods
.method public final f(Lez2;)V
    .locals 0

    .line 1
    const/4 p1, 0x1

    .line 2
    iput-boolean p1, p0, Lcz2;->c:Z

    .line 3
    .line 4
    return-void
.end method

.method public final g()V
    .locals 5

    .line 1
    iget-boolean v0, p0, Lcz2;->b:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    const/4 v0, 0x1

    .line 6
    iput-byte v0, p0, Lcz2;->d:B

    .line 7
    .line 8
    const/4 v0, 0x0

    .line 9
    iput-object v0, p0, Lcz2;->g:Lv5;

    .line 10
    .line 11
    return-void

    .line 12
    :cond_0
    invoke-virtual {p0}, Lcz2;->h()V

    .line 13
    .line 14
    .line 15
    iget-object v0, p0, Lcz2;->e:Lao2;

    .line 16
    .line 17
    iget-object p0, p0, Lcz2;->h:Lkz2;

    .line 18
    .line 19
    iget-wide v1, p0, Lez2;->r0:J

    .line 20
    .line 21
    const-wide/16 v3, 0x1

    .line 22
    .line 23
    add-long/2addr v1, v3

    .line 24
    long-to-float p0, v1

    .line 25
    invoke-virtual {v0, p0}, Lao2;->a(F)V

    .line 26
    .line 27
    .line 28
    return-void
.end method

.method public final h()V
    .locals 22

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v1, v0, Lcz2;->f:Lcc;

    .line 4
    .line 5
    iget-object v2, v1, Lcc;->Z:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v2, [F

    .line 8
    .line 9
    iget-object v3, v1, Lcc;->Y:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast v3, [J

    .line 12
    .line 13
    iget-object v4, v0, Lcz2;->e:Lao2;

    .line 14
    .line 15
    if-nez v4, :cond_d

    .line 16
    .line 17
    invoke-static {}, Landroid/view/animation/AnimationUtils;->currentAnimationTimeMillis()J

    .line 18
    .line 19
    .line 20
    move-result-wide v4

    .line 21
    iget-wide v6, v0, Lcz2;->a:J

    .line 22
    .line 23
    long-to-float v6, v6

    .line 24
    iget v7, v1, Lcc;->X:I

    .line 25
    .line 26
    const/4 v8, 0x1

    .line 27
    add-int/2addr v7, v8

    .line 28
    const/16 v9, 0x14

    .line 29
    .line 30
    rem-int/2addr v7, v9

    .line 31
    iput v7, v1, Lcc;->X:I

    .line 32
    .line 33
    aput-wide v4, v3, v7

    .line 34
    .line 35
    aput v6, v2, v7

    .line 36
    .line 37
    new-instance v4, Lao2;

    .line 38
    .line 39
    new-instance v5, Lht0;

    .line 40
    .line 41
    invoke-direct {v5}, Ljava/lang/Object;-><init>()V

    .line 42
    .line 43
    .line 44
    const/4 v6, 0x0

    .line 45
    iput v6, v5, Lht0;->a:F

    .line 46
    .line 47
    invoke-direct {v4, v5}, Lao2;-><init>(Lht0;)V

    .line 48
    .line 49
    .line 50
    iput-object v4, v0, Lcz2;->e:Lao2;

    .line 51
    .line 52
    new-instance v4, Lbo2;

    .line 53
    .line 54
    invoke-direct {v4}, Lbo2;-><init>()V

    .line 55
    .line 56
    .line 57
    const-wide/high16 v10, 0x3ff0000000000000L    # 1.0

    .line 58
    .line 59
    iput-wide v10, v4, Lbo2;->b:D

    .line 60
    .line 61
    const-wide v10, 0x402c48c6001f0ac0L    # 14.142135623730951

    .line 62
    .line 63
    .line 64
    .line 65
    .line 66
    iput-wide v10, v4, Lbo2;->a:D

    .line 67
    .line 68
    const/4 v5, 0x0

    .line 69
    iput-boolean v5, v4, Lbo2;->c:Z

    .line 70
    .line 71
    iget-object v7, v0, Lcz2;->e:Lao2;

    .line 72
    .line 73
    iput-object v4, v7, Lao2;->l:Lbo2;

    .line 74
    .line 75
    iget-wide v10, v0, Lcz2;->a:J

    .line 76
    .line 77
    long-to-float v4, v10

    .line 78
    iput v4, v7, Lao2;->b:F

    .line 79
    .line 80
    iput-boolean v8, v7, Lao2;->c:Z

    .line 81
    .line 82
    iget-object v4, v7, Lao2;->k:Ljava/util/ArrayList;

    .line 83
    .line 84
    iget-boolean v7, v7, Lao2;->e:Z

    .line 85
    .line 86
    if-nez v7, :cond_e

    .line 87
    .line 88
    invoke-virtual {v4, v0}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 89
    .line 90
    .line 91
    move-result v7

    .line 92
    if-nez v7, :cond_0

    .line 93
    .line 94
    invoke-virtual {v4, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 95
    .line 96
    .line 97
    :cond_0
    iget-object v4, v0, Lcz2;->e:Lao2;

    .line 98
    .line 99
    iget v7, v1, Lcc;->X:I

    .line 100
    .line 101
    const-wide/high16 v10, -0x8000000000000000L

    .line 102
    .line 103
    if-nez v7, :cond_1

    .line 104
    .line 105
    aget-wide v12, v3, v7

    .line 106
    .line 107
    cmp-long v12, v12, v10

    .line 108
    .line 109
    if-eqz v12, :cond_c

    .line 110
    .line 111
    :cond_1
    aget-wide v12, v3, v7

    .line 112
    .line 113
    move-wide v14, v12

    .line 114
    :goto_0
    aget-wide v16, v3, v7

    .line 115
    .line 116
    cmp-long v18, v16, v10

    .line 117
    .line 118
    if-nez v18, :cond_2

    .line 119
    .line 120
    move/from16 v18, v6

    .line 121
    .line 122
    goto :goto_2

    .line 123
    :cond_2
    move/from16 v18, v6

    .line 124
    .line 125
    move/from16 v19, v7

    .line 126
    .line 127
    sub-long v6, v12, v16

    .line 128
    .line 129
    long-to-float v6, v6

    .line 130
    sub-long v14, v16, v14

    .line 131
    .line 132
    invoke-static {v14, v15}, Ljava/lang/Math;->abs(J)J

    .line 133
    .line 134
    .line 135
    move-result-wide v14

    .line 136
    long-to-float v7, v14

    .line 137
    const/high16 v14, 0x42c80000    # 100.0f

    .line 138
    .line 139
    cmpl-float v6, v6, v14

    .line 140
    .line 141
    if-gtz v6, :cond_4

    .line 142
    .line 143
    const/high16 v6, 0x42200000    # 40.0f

    .line 144
    .line 145
    cmpl-float v6, v7, v6

    .line 146
    .line 147
    if-gtz v6, :cond_4

    .line 148
    .line 149
    if-nez v19, :cond_3

    .line 150
    .line 151
    move v7, v9

    .line 152
    goto :goto_1

    .line 153
    :cond_3
    move/from16 v7, v19

    .line 154
    .line 155
    :goto_1
    sub-int/2addr v7, v8

    .line 156
    add-int/lit8 v5, v5, 0x1

    .line 157
    .line 158
    if-ge v5, v9, :cond_4

    .line 159
    .line 160
    move-wide/from16 v14, v16

    .line 161
    .line 162
    move/from16 v6, v18

    .line 163
    .line 164
    goto :goto_0

    .line 165
    :cond_4
    :goto_2
    const/4 v6, 0x2

    .line 166
    if-lt v5, v6, :cond_6

    .line 167
    .line 168
    iget v1, v1, Lcc;->X:I

    .line 169
    .line 170
    const/high16 v7, 0x447a0000    # 1000.0f

    .line 171
    .line 172
    if-ne v5, v6, :cond_8

    .line 173
    .line 174
    if-nez v1, :cond_5

    .line 175
    .line 176
    const/16 v5, 0x13

    .line 177
    .line 178
    goto :goto_3

    .line 179
    :cond_5
    add-int/lit8 v5, v1, -0x1

    .line 180
    .line 181
    :goto_3
    aget-wide v8, v3, v1

    .line 182
    .line 183
    aget-wide v10, v3, v5

    .line 184
    .line 185
    sub-long/2addr v8, v10

    .line 186
    long-to-float v3, v8

    .line 187
    cmpl-float v6, v3, v18

    .line 188
    .line 189
    if-nez v6, :cond_7

    .line 190
    .line 191
    :cond_6
    move/from16 v6, v18

    .line 192
    .line 193
    goto/16 :goto_7

    .line 194
    .line 195
    :cond_7
    aget v1, v2, v1

    .line 196
    .line 197
    aget v2, v2, v5

    .line 198
    .line 199
    sub-float/2addr v1, v2

    .line 200
    div-float/2addr v1, v3

    .line 201
    mul-float v6, v1, v7

    .line 202
    .line 203
    goto/16 :goto_7

    .line 204
    .line 205
    :cond_8
    sub-int v5, v1, v5

    .line 206
    .line 207
    add-int/lit8 v5, v5, 0x15

    .line 208
    .line 209
    rem-int/2addr v5, v9

    .line 210
    add-int/lit8 v1, v1, 0x15

    .line 211
    .line 212
    rem-int/2addr v1, v9

    .line 213
    aget-wide v10, v3, v5

    .line 214
    .line 215
    aget v6, v2, v5

    .line 216
    .line 217
    add-int/2addr v5, v8

    .line 218
    rem-int/lit8 v8, v5, 0x14

    .line 219
    .line 220
    move/from16 v12, v18

    .line 221
    .line 222
    :goto_4
    if-eq v8, v1, :cond_b

    .line 223
    .line 224
    aget-wide v14, v3, v8

    .line 225
    .line 226
    move/from16 v16, v9

    .line 227
    .line 228
    move-wide/from16 v19, v10

    .line 229
    .line 230
    sub-long v9, v14, v19

    .line 231
    .line 232
    long-to-float v9, v9

    .line 233
    cmpl-float v10, v9, v18

    .line 234
    .line 235
    if-nez v10, :cond_9

    .line 236
    .line 237
    move v15, v7

    .line 238
    :goto_5
    move-wide/from16 v10, v19

    .line 239
    .line 240
    goto :goto_6

    .line 241
    :cond_9
    aget v10, v2, v8

    .line 242
    .line 243
    invoke-static {v12}, Ljava/lang/Math;->signum(F)F

    .line 244
    .line 245
    .line 246
    move-result v11

    .line 247
    move-wide/from16 v19, v14

    .line 248
    .line 249
    const/high16 v17, 0x40000000    # 2.0f

    .line 250
    .line 251
    float-to-double v13, v11

    .line 252
    invoke-static {v12}, Ljava/lang/Math;->abs(F)F

    .line 253
    .line 254
    .line 255
    move-result v11

    .line 256
    mul-float v11, v11, v17

    .line 257
    .line 258
    move v15, v7

    .line 259
    move/from16 v21, v8

    .line 260
    .line 261
    float-to-double v7, v11

    .line 262
    invoke-static {v7, v8}, Ljava/lang/Math;->sqrt(D)D

    .line 263
    .line 264
    .line 265
    move-result-wide v7

    .line 266
    mul-double/2addr v7, v13

    .line 267
    double-to-float v7, v7

    .line 268
    sub-float v6, v10, v6

    .line 269
    .line 270
    div-float/2addr v6, v9

    .line 271
    sub-float v7, v6, v7

    .line 272
    .line 273
    invoke-static {v6}, Ljava/lang/Math;->abs(F)F

    .line 274
    .line 275
    .line 276
    move-result v6

    .line 277
    mul-float/2addr v6, v7

    .line 278
    add-float/2addr v6, v12

    .line 279
    move/from16 v8, v21

    .line 280
    .line 281
    if-ne v8, v5, :cond_a

    .line 282
    .line 283
    const/high16 v7, 0x3f000000    # 0.5f

    .line 284
    .line 285
    mul-float/2addr v6, v7

    .line 286
    :cond_a
    move v12, v6

    .line 287
    move v6, v10

    .line 288
    goto :goto_5

    .line 289
    :goto_6
    add-int/lit8 v8, v8, 0x1

    .line 290
    .line 291
    rem-int/lit8 v8, v8, 0x14

    .line 292
    .line 293
    move v7, v15

    .line 294
    move/from16 v9, v16

    .line 295
    .line 296
    goto :goto_4

    .line 297
    :cond_b
    move v15, v7

    .line 298
    const/high16 v17, 0x40000000    # 2.0f

    .line 299
    .line 300
    invoke-static {v12}, Ljava/lang/Math;->signum(F)F

    .line 301
    .line 302
    .line 303
    move-result v1

    .line 304
    float-to-double v1, v1

    .line 305
    invoke-static {v12}, Ljava/lang/Math;->abs(F)F

    .line 306
    .line 307
    .line 308
    move-result v3

    .line 309
    mul-float v3, v3, v17

    .line 310
    .line 311
    float-to-double v5, v3

    .line 312
    invoke-static {v5, v6}, Ljava/lang/Math;->sqrt(D)D

    .line 313
    .line 314
    .line 315
    move-result-wide v5

    .line 316
    mul-double/2addr v5, v1

    .line 317
    double-to-float v1, v5

    .line 318
    mul-float v6, v1, v15

    .line 319
    .line 320
    :cond_c
    :goto_7
    iput v6, v4, Lao2;->a:F

    .line 321
    .line 322
    iget-object v1, v0, Lcz2;->e:Lao2;

    .line 323
    .line 324
    iget-object v2, v0, Lcz2;->h:Lkz2;

    .line 325
    .line 326
    iget-wide v2, v2, Lez2;->r0:J

    .line 327
    .line 328
    const-wide/16 v4, 0x1

    .line 329
    .line 330
    add-long/2addr v2, v4

    .line 331
    long-to-float v2, v2

    .line 332
    iput v2, v1, Lao2;->f:F

    .line 333
    .line 334
    const/high16 v2, -0x40800000    # -1.0f

    .line 335
    .line 336
    iput v2, v1, Lao2;->g:F

    .line 337
    .line 338
    const/high16 v2, 0x40800000    # 4.0f

    .line 339
    .line 340
    iput v2, v1, Lao2;->i:F

    .line 341
    .line 342
    new-instance v2, Lbz2;

    .line 343
    .line 344
    invoke-direct {v2, v0}, Lbz2;-><init>(Lcz2;)V

    .line 345
    .line 346
    .line 347
    iget-object v0, v1, Lao2;->j:Ljava/util/ArrayList;

    .line 348
    .line 349
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 350
    .line 351
    .line 352
    move-result v1

    .line 353
    if-nez v1, :cond_d

    .line 354
    .line 355
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 356
    .line 357
    .line 358
    :cond_d
    return-void

    .line 359
    :cond_e
    const-string v0, "Error: Update listeners must be added beforethe animation."

    .line 360
    .line 361
    invoke-static {v0}, Lyt2;->e(Ljava/lang/String;)V

    .line 362
    .line 363
    .line 364
    return-void
.end method
