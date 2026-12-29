.class public abstract Lrz3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final a(JJ)J
    .locals 7

    .line 1
    const-wide v0, 0x3fffffffffffffffL    # 1.9999999999999998

    .line 2
    .line 3
    .line 4
    .line 5
    .line 6
    cmp-long v2, p0, v0

    .line 7
    .line 8
    const-wide v3, -0x3fffffffffffffffL    # -2.0000000000000004

    .line 9
    .line 10
    .line 11
    .line 12
    .line 13
    if-eqz v2, :cond_1

    .line 14
    .line 15
    cmp-long v2, p0, v3

    .line 16
    .line 17
    if-eqz v2, :cond_1

    .line 18
    .line 19
    cmp-long v0, p2, v0

    .line 20
    .line 21
    if-eqz v0, :cond_0

    .line 22
    .line 23
    cmp-long v0, p2, v3

    .line 24
    .line 25
    if-eqz v0, :cond_0

    .line 26
    .line 27
    add-long v1, p0, p2

    .line 28
    .line 29
    const-wide v3, -0x3fffffffffffffffL    # -2.0000000000000004

    .line 30
    .line 31
    .line 32
    .line 33
    .line 34
    const-wide v5, 0x3fffffffffffffffL    # 1.9999999999999998

    .line 35
    .line 36
    .line 37
    .line 38
    .line 39
    invoke-static/range {v1 .. v6}, Lhw3;->d(JJJ)J

    .line 40
    .line 41
    .line 42
    move-result-wide p0

    .line 43
    return-wide p0

    .line 44
    :cond_0
    return-wide p2

    .line 45
    :cond_1
    cmp-long v2, v3, p2

    .line 46
    .line 47
    if-gez v2, :cond_2

    .line 48
    .line 49
    cmp-long v0, p2, v0

    .line 50
    .line 51
    if-ltz v0, :cond_3

    .line 52
    .line 53
    :cond_2
    xor-long/2addr p2, p0

    .line 54
    const-wide/16 v0, 0x0

    .line 55
    .line 56
    cmp-long p2, p2, v0

    .line 57
    .line 58
    if-ltz p2, :cond_4

    .line 59
    .line 60
    :cond_3
    return-wide p0

    .line 61
    :cond_4
    const-wide p0, 0x7fffffffffffc0deL

    .line 62
    .line 63
    .line 64
    .line 65
    .line 66
    return-wide p0
.end method

.method public static final b(J)J
    .locals 3

    .line 1
    sget-object v0, Lti0;->X:La24;

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    shl-long/2addr p0, v1

    .line 5
    const-wide/16 v1, 0x1

    .line 6
    .line 7
    add-long/2addr p0, v1

    .line 8
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    sget v0, Lui0;->a:I

    .line 12
    .line 13
    return-wide p0
.end method

.method public static final c(J)J
    .locals 1

    .line 1
    sget-object v0, Lti0;->X:La24;

    .line 2
    .line 3
    const/4 v0, 0x1

    .line 4
    shl-long/2addr p0, v0

    .line 5
    sget v0, Lui0;->a:I

    .line 6
    .line 7
    return-wide p0
.end method

.method public static d()Ljava/lang/reflect/InvocationHandler;
    .locals 4

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v1, 0x1c

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    if-lt v0, v1, :cond_0

    .line 7
    .line 8
    invoke-static {}, Lv0;->f()Ljava/lang/ClassLoader;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    goto :goto_0

    .line 13
    :cond_0
    :try_start_0
    const-class v0, Landroid/webkit/WebView;

    .line 14
    .line 15
    const-string v1, "getFactory"

    .line 16
    .line 17
    invoke-virtual {v0, v1, v2}, Ljava/lang/Class;->getDeclaredMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    const/4 v1, 0x1

    .line 22
    invoke-virtual {v0, v1}, Ljava/lang/reflect/AccessibleObject;->setAccessible(Z)V

    .line 23
    .line 24
    .line 25
    invoke-virtual {v0, v2, v2}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v0
    :try_end_0
    .catch Ljava/lang/NoSuchMethodException; {:try_start_0 .. :try_end_0} :catch_2
    .catch Ljava/lang/reflect/InvocationTargetException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/IllegalAccessException; {:try_start_0 .. :try_end_0} :catch_0

    .line 29
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    invoke-virtual {v0}, Ljava/lang/Class;->getClassLoader()Ljava/lang/ClassLoader;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    :goto_0
    const-string v1, "org.chromium.support_lib_glue.SupportLibReflectionUtil"

    .line 38
    .line 39
    const/4 v3, 0x0

    .line 40
    invoke-static {v1, v3, v0}, Ljava/lang/Class;->forName(Ljava/lang/String;ZLjava/lang/ClassLoader;)Ljava/lang/Class;

    .line 41
    .line 42
    .line 43
    move-result-object v0

    .line 44
    const-string v1, "createWebViewProviderFactory"

    .line 45
    .line 46
    invoke-virtual {v0, v1, v2}, Ljava/lang/Class;->getDeclaredMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 47
    .line 48
    .line 49
    move-result-object v0

    .line 50
    invoke-virtual {v0, v2, v2}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    move-result-object v0

    .line 54
    check-cast v0, Ljava/lang/reflect/InvocationHandler;

    .line 55
    .line 56
    return-object v0

    .line 57
    :catch_0
    move-exception v0

    .line 58
    goto :goto_1

    .line 59
    :catch_1
    move-exception v0

    .line 60
    goto :goto_1

    .line 61
    :catch_2
    move-exception v0

    .line 62
    :goto_1
    invoke-static {v0}, Lw41;->h(Ljava/lang/Throwable;)V

    .line 63
    .line 64
    .line 65
    return-object v2
.end method

.method public static e(Ljava/lang/String;)J
    .locals 26

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-eqz v1, :cond_28

    .line 8
    .line 9
    const/4 v1, 0x0

    .line 10
    invoke-virtual {v0, v1}, Ljava/lang/String;->charAt(I)C

    .line 11
    .line 12
    .line 13
    move-result v4

    .line 14
    const/4 v5, 0x1

    .line 15
    const/16 v6, 0x2d

    .line 16
    .line 17
    const/16 v7, 0x2b

    .line 18
    .line 19
    if-eq v4, v7, :cond_1

    .line 20
    .line 21
    if-eq v4, v6, :cond_0

    .line 22
    .line 23
    move v4, v1

    .line 24
    :goto_0
    move v8, v4

    .line 25
    goto :goto_1

    .line 26
    :cond_0
    move v4, v5

    .line 27
    goto :goto_0

    .line 28
    :cond_1
    move v8, v1

    .line 29
    move v4, v5

    .line 30
    :goto_1
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 31
    .line 32
    .line 33
    move-result v9

    .line 34
    if-le v9, v4, :cond_27

    .line 35
    .line 36
    invoke-virtual {v0, v4}, Ljava/lang/String;->charAt(I)C

    .line 37
    .line 38
    .line 39
    move-result v9

    .line 40
    const/16 v10, 0x50

    .line 41
    .line 42
    const-string v11, ""

    .line 43
    .line 44
    if-ne v9, v10, :cond_26

    .line 45
    .line 46
    add-int/2addr v4, v5

    .line 47
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 48
    .line 49
    .line 50
    move-result v9

    .line 51
    if-eq v4, v9, :cond_25

    .line 52
    .line 53
    move v10, v1

    .line 54
    const/4 v1, 0x0

    .line 55
    const-wide/16 v12, 0x0

    .line 56
    .line 57
    const-wide/16 v14, 0x0

    .line 58
    .line 59
    const-wide/16 v16, 0x0

    .line 60
    .line 61
    :goto_2
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 62
    .line 63
    .line 64
    move-result v2

    .line 65
    if-ge v4, v2, :cond_22

    .line 66
    .line 67
    invoke-virtual {v0, v4}, Ljava/lang/String;->charAt(I)C

    .line 68
    .line 69
    .line 70
    move-result v2

    .line 71
    const/16 v3, 0x54

    .line 72
    .line 73
    if-ne v2, v3, :cond_3

    .line 74
    .line 75
    if-nez v10, :cond_2

    .line 76
    .line 77
    add-int/lit8 v4, v4, 0x1

    .line 78
    .line 79
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 80
    .line 81
    .line 82
    move-result v2

    .line 83
    if-eq v4, v2, :cond_2

    .line 84
    .line 85
    move v10, v5

    .line 86
    goto :goto_2

    .line 87
    :cond_2
    invoke-static {v11}, Lkk;->h(Ljava/lang/String;)V

    .line 88
    .line 89
    .line 90
    return-wide v16

    .line 91
    :cond_3
    sget-object v3, Ldo1;->c:Ldo1;

    .line 92
    .line 93
    move/from16 v18, v5

    .line 94
    .line 95
    invoke-virtual {v0, v4}, Ljava/lang/String;->charAt(I)C

    .line 96
    .line 97
    .line 98
    move-result v5

    .line 99
    if-eq v5, v7, :cond_5

    .line 100
    .line 101
    if-eq v5, v6, :cond_4

    .line 102
    .line 103
    move v5, v4

    .line 104
    :goto_3
    move/from16 v9, v18

    .line 105
    .line 106
    goto :goto_4

    .line 107
    :cond_4
    add-int/lit8 v5, v4, 0x1

    .line 108
    .line 109
    const/16 v19, -0x1

    .line 110
    .line 111
    move/from16 v9, v19

    .line 112
    .line 113
    goto :goto_4

    .line 114
    :cond_5
    add-int/lit8 v5, v4, 0x1

    .line 115
    .line 116
    goto :goto_3

    .line 117
    :goto_4
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 118
    .line 119
    .line 120
    move-result v6

    .line 121
    const/16 v7, 0x30

    .line 122
    .line 123
    if-ge v5, v6, :cond_6

    .line 124
    .line 125
    invoke-virtual {v0, v5}, Ljava/lang/String;->charAt(I)C

    .line 126
    .line 127
    .line 128
    move-result v6

    .line 129
    if-ne v6, v7, :cond_6

    .line 130
    .line 131
    add-int/lit8 v5, v5, 0x1

    .line 132
    .line 133
    goto :goto_4

    .line 134
    :cond_6
    move-wide/from16 v20, v16

    .line 135
    .line 136
    :goto_5
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 137
    .line 138
    .line 139
    move-result v6

    .line 140
    const/16 v7, 0x3a

    .line 141
    .line 142
    if-ge v5, v6, :cond_c

    .line 143
    .line 144
    invoke-virtual {v0, v5}, Ljava/lang/String;->charAt(I)C

    .line 145
    .line 146
    .line 147
    move-result v6

    .line 148
    move/from16 v23, v4

    .line 149
    .line 150
    const/16 v4, 0x30

    .line 151
    .line 152
    if-gt v4, v6, :cond_b

    .line 153
    .line 154
    if-ge v6, v7, :cond_b

    .line 155
    .line 156
    add-int/lit8 v6, v6, -0x30

    .line 157
    .line 158
    move v4, v8

    .line 159
    iget-wide v7, v3, Ldo1;->a:J

    .line 160
    .line 161
    cmp-long v7, v20, v7

    .line 162
    .line 163
    if-gtz v7, :cond_8

    .line 164
    .line 165
    if-nez v7, :cond_7

    .line 166
    .line 167
    int-to-long v7, v6

    .line 168
    move-wide/from16 v24, v7

    .line 169
    .line 170
    iget-wide v7, v3, Ldo1;->b:J

    .line 171
    .line 172
    cmp-long v7, v24, v7

    .line 173
    .line 174
    if-gtz v7, :cond_8

    .line 175
    .line 176
    :cond_7
    const/4 v7, 0x3

    .line 177
    shl-long v7, v20, v7

    .line 178
    .line 179
    shl-long v20, v20, v18

    .line 180
    .line 181
    add-long v7, v7, v20

    .line 182
    .line 183
    move-object/from16 v24, v3

    .line 184
    .line 185
    move/from16 v25, v4

    .line 186
    .line 187
    int-to-long v3, v6

    .line 188
    add-long v20, v7, v3

    .line 189
    .line 190
    add-int/lit8 v5, v5, 0x1

    .line 191
    .line 192
    move/from16 v4, v23

    .line 193
    .line 194
    move-object/from16 v3, v24

    .line 195
    .line 196
    move/from16 v8, v25

    .line 197
    .line 198
    goto :goto_5

    .line 199
    :cond_8
    move/from16 v25, v4

    .line 200
    .line 201
    :goto_6
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 202
    .line 203
    .line 204
    move-result v3

    .line 205
    if-ge v5, v3, :cond_9

    .line 206
    .line 207
    invoke-virtual {v0, v5}, Ljava/lang/String;->charAt(I)C

    .line 208
    .line 209
    .line 210
    move-result v3

    .line 211
    const/16 v4, 0x30

    .line 212
    .line 213
    if-gt v4, v3, :cond_9

    .line 214
    .line 215
    const/16 v4, 0x3a

    .line 216
    .line 217
    if-ge v3, v4, :cond_9

    .line 218
    .line 219
    add-int/lit8 v5, v5, 0x1

    .line 220
    .line 221
    goto :goto_6

    .line 222
    :cond_9
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 223
    .line 224
    .line 225
    move-result v3

    .line 226
    if-eq v5, v3, :cond_21

    .line 227
    .line 228
    const/16 v3, 0x2b

    .line 229
    .line 230
    if-eq v2, v3, :cond_a

    .line 231
    .line 232
    const/16 v3, 0x2d

    .line 233
    .line 234
    if-eq v2, v3, :cond_a

    .line 235
    .line 236
    const/4 v2, 0x0

    .line 237
    goto :goto_7

    .line 238
    :cond_a
    move/from16 v2, v18

    .line 239
    .line 240
    :goto_7
    add-int v4, v23, v2

    .line 241
    .line 242
    if-eq v5, v4, :cond_21

    .line 243
    .line 244
    const-wide v20, 0x3fffffffffffffffL    # 1.9999999999999998

    .line 245
    .line 246
    .line 247
    .line 248
    .line 249
    :goto_8
    move-wide/from16 v6, v20

    .line 250
    .line 251
    goto :goto_c

    .line 252
    :cond_b
    :goto_9
    move/from16 v25, v8

    .line 253
    .line 254
    goto :goto_a

    .line 255
    :cond_c
    move/from16 v23, v4

    .line 256
    .line 257
    goto :goto_9

    .line 258
    :goto_a
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 259
    .line 260
    .line 261
    move-result v3

    .line 262
    if-eq v5, v3, :cond_21

    .line 263
    .line 264
    const/16 v3, 0x2b

    .line 265
    .line 266
    if-eq v2, v3, :cond_d

    .line 267
    .line 268
    const/16 v4, 0x2d

    .line 269
    .line 270
    if-eq v2, v4, :cond_d

    .line 271
    .line 272
    const/4 v2, 0x0

    .line 273
    goto :goto_b

    .line 274
    :cond_d
    move/from16 v2, v18

    .line 275
    .line 276
    :goto_b
    add-int v2, v23, v2

    .line 277
    .line 278
    if-eq v5, v2, :cond_21

    .line 279
    .line 280
    goto :goto_8

    .line 281
    :goto_c
    invoke-virtual {v0, v5}, Ljava/lang/String;->charAt(I)C

    .line 282
    .line 283
    .line 284
    move-result v2

    .line 285
    sget-object v8, Lwi0;->Z:Lwi0;

    .line 286
    .line 287
    const/16 v3, 0x2e

    .line 288
    .line 289
    if-ne v2, v3, :cond_16

    .line 290
    .line 291
    add-int/lit8 v2, v5, 0x1

    .line 292
    .line 293
    add-int/lit8 v5, v5, 0x7

    .line 294
    .line 295
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 296
    .line 297
    .line 298
    move-result v3

    .line 299
    invoke-static {v5, v3}, Ljava/lang/Math;->min(II)I

    .line 300
    .line 301
    .line 302
    move-result v3

    .line 303
    move v5, v2

    .line 304
    const/4 v14, 0x0

    .line 305
    :goto_d
    if-ge v5, v3, :cond_e

    .line 306
    .line 307
    invoke-virtual {v0, v5}, Ljava/lang/String;->charAt(I)C

    .line 308
    .line 309
    .line 310
    move-result v15

    .line 311
    const/16 v4, 0x30

    .line 312
    .line 313
    if-gt v4, v15, :cond_e

    .line 314
    .line 315
    const/16 v4, 0x3a

    .line 316
    .line 317
    if-ge v15, v4, :cond_e

    .line 318
    .line 319
    shl-int/lit8 v4, v14, 0x3

    .line 320
    .line 321
    shl-int/lit8 v14, v14, 0x1

    .line 322
    .line 323
    add-int/2addr v4, v14

    .line 324
    add-int/lit8 v15, v15, -0x30

    .line 325
    .line 326
    add-int v14, v15, v4

    .line 327
    .line 328
    add-int/lit8 v5, v5, 0x1

    .line 329
    .line 330
    goto :goto_d

    .line 331
    :cond_e
    sub-int v3, v5, v2

    .line 332
    .line 333
    rsub-int/lit8 v3, v3, 0x6

    .line 334
    .line 335
    const/4 v4, 0x0

    .line 336
    :goto_e
    if-ge v4, v3, :cond_f

    .line 337
    .line 338
    shl-int/lit8 v15, v14, 0x3

    .line 339
    .line 340
    shl-int/lit8 v14, v14, 0x1

    .line 341
    .line 342
    add-int/2addr v14, v15

    .line 343
    add-int/lit8 v4, v4, 0x1

    .line 344
    .line 345
    goto :goto_e

    .line 346
    :cond_f
    add-int/lit8 v3, v5, 0x9

    .line 347
    .line 348
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 349
    .line 350
    .line 351
    move-result v4

    .line 352
    invoke-static {v3, v4}, Ljava/lang/Math;->min(II)I

    .line 353
    .line 354
    .line 355
    move-result v3

    .line 356
    move v4, v5

    .line 357
    const/4 v15, 0x0

    .line 358
    :goto_f
    if-ge v4, v3, :cond_10

    .line 359
    .line 360
    move/from16 v21, v3

    .line 361
    .line 362
    invoke-virtual {v0, v4}, Ljava/lang/String;->charAt(I)C

    .line 363
    .line 364
    .line 365
    move-result v3

    .line 366
    move/from16 v23, v4

    .line 367
    .line 368
    const/16 v4, 0x30

    .line 369
    .line 370
    if-gt v4, v3, :cond_11

    .line 371
    .line 372
    const/16 v4, 0x3a

    .line 373
    .line 374
    if-ge v3, v4, :cond_11

    .line 375
    .line 376
    shl-int/lit8 v4, v15, 0x3

    .line 377
    .line 378
    shl-int/lit8 v15, v15, 0x1

    .line 379
    .line 380
    add-int/2addr v4, v15

    .line 381
    add-int/lit8 v3, v3, -0x30

    .line 382
    .line 383
    add-int v15, v3, v4

    .line 384
    .line 385
    add-int/lit8 v4, v23, 0x1

    .line 386
    .line 387
    move/from16 v3, v21

    .line 388
    .line 389
    goto :goto_f

    .line 390
    :cond_10
    move/from16 v23, v4

    .line 391
    .line 392
    :cond_11
    sub-int v4, v23, v5

    .line 393
    .line 394
    rsub-int/lit8 v3, v4, 0x9

    .line 395
    .line 396
    const/4 v4, 0x0

    .line 397
    :goto_10
    if-ge v4, v3, :cond_12

    .line 398
    .line 399
    shl-int/lit8 v5, v15, 0x3

    .line 400
    .line 401
    shl-int/lit8 v15, v15, 0x1

    .line 402
    .line 403
    add-int/2addr v15, v5

    .line 404
    add-int/lit8 v4, v4, 0x1

    .line 405
    .line 406
    goto :goto_10

    .line 407
    :cond_12
    move/from16 v5, v23

    .line 408
    .line 409
    :goto_11
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 410
    .line 411
    .line 412
    move-result v3

    .line 413
    if-ge v5, v3, :cond_13

    .line 414
    .line 415
    invoke-virtual {v0, v5}, Ljava/lang/String;->charAt(I)C

    .line 416
    .line 417
    .line 418
    move-result v3

    .line 419
    const/16 v4, 0x30

    .line 420
    .line 421
    if-gt v4, v3, :cond_13

    .line 422
    .line 423
    const/16 v4, 0x3a

    .line 424
    .line 425
    if-ge v3, v4, :cond_13

    .line 426
    .line 427
    add-int/lit8 v5, v5, 0x1

    .line 428
    .line 429
    goto :goto_11

    .line 430
    :cond_13
    if-eq v5, v2, :cond_15

    .line 431
    .line 432
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 433
    .line 434
    .line 435
    move-result v2

    .line 436
    if-eq v5, v2, :cond_15

    .line 437
    .line 438
    invoke-virtual {v0, v5}, Ljava/lang/String;->charAt(I)C

    .line 439
    .line 440
    .line 441
    move-result v2

    .line 442
    const/16 v3, 0x53

    .line 443
    .line 444
    if-ne v2, v3, :cond_15

    .line 445
    .line 446
    int-to-long v2, v14

    .line 447
    const-wide/32 v21, 0x3b9aca00

    .line 448
    .line 449
    .line 450
    mul-long v2, v2, v21

    .line 451
    .line 452
    int-to-long v14, v15

    .line 453
    add-long/2addr v2, v14

    .line 454
    int-to-long v14, v9

    .line 455
    long-to-double v2, v2

    .line 456
    invoke-virtual {v8}, Ljava/lang/Enum;->ordinal()I

    .line 457
    .line 458
    .line 459
    move-result v4

    .line 460
    packed-switch v4, :pswitch_data_0

    .line 461
    .line 462
    .line 463
    const-string v2, "Unknown unit: "

    .line 464
    .line 465
    invoke-static {v8, v2}, Lkk;->m(Ljava/lang/Object;Ljava/lang/String;)V

    .line 466
    .line 467
    .line 468
    :goto_12
    move-wide/from16 v2, v16

    .line 469
    .line 470
    goto :goto_14

    .line 471
    :pswitch_0
    const-wide v21, 0x3fb61e4f765fd8aeL    # 0.0864

    .line 472
    .line 473
    .line 474
    .line 475
    .line 476
    goto :goto_13

    .line 477
    :pswitch_1
    const-wide v21, 0x3f6d7dbf487fcb92L    # 0.0036

    .line 478
    .line 479
    .line 480
    .line 481
    .line 482
    goto :goto_13

    .line 483
    :pswitch_2
    const-wide v21, 0x3f0f75104d551d69L    # 6.0E-5

    .line 484
    .line 485
    .line 486
    .line 487
    .line 488
    goto :goto_13

    .line 489
    :pswitch_3
    const-wide v21, 0x3eb0c6f7a0b5ed8dL    # 1.0E-6

    .line 490
    .line 491
    .line 492
    .line 493
    .line 494
    goto :goto_13

    .line 495
    :pswitch_4
    const-wide v21, 0x3e112e0be826d695L    # 1.0E-9

    .line 496
    .line 497
    .line 498
    .line 499
    .line 500
    goto :goto_13

    .line 501
    :pswitch_5
    const-wide v21, 0x3d719799812dea11L    # 1.0E-12

    .line 502
    .line 503
    .line 504
    .line 505
    .line 506
    goto :goto_13

    .line 507
    :pswitch_6
    const-wide v21, 0x3cd203af9ee75616L    # 1.0E-15

    .line 508
    .line 509
    .line 510
    .line 511
    .line 512
    :goto_13
    mul-double v2, v2, v21

    .line 513
    .line 514
    invoke-static {v2, v3}, Ljava/lang/Double;->isNaN(D)Z

    .line 515
    .line 516
    .line 517
    move-result v4

    .line 518
    if-nez v4, :cond_14

    .line 519
    .line 520
    invoke-static {v2, v3}, Ljava/lang/Math;->round(D)J

    .line 521
    .line 522
    .line 523
    move-result-wide v2

    .line 524
    goto :goto_14

    .line 525
    :cond_14
    const-string v2, "Cannot round NaN value."

    .line 526
    .line 527
    invoke-static {v2}, Lkk;->h(Ljava/lang/String;)V

    .line 528
    .line 529
    .line 530
    goto :goto_12

    .line 531
    :goto_14
    mul-long/2addr v2, v14

    .line 532
    move-wide v14, v2

    .line 533
    goto :goto_15

    .line 534
    :cond_15
    invoke-static {v11}, Lkk;->h(Ljava/lang/String;)V

    .line 535
    .line 536
    .line 537
    return-wide v16

    .line 538
    :cond_16
    :goto_15
    invoke-virtual {v0, v5}, Ljava/lang/String;->charAt(I)C

    .line 539
    .line 540
    .line 541
    move-result v2

    .line 542
    const/16 v3, 0x44

    .line 543
    .line 544
    sget-object v4, Lwi0;->c0:Lwi0;

    .line 545
    .line 546
    if-eq v2, v3, :cond_19

    .line 547
    .line 548
    const/16 v3, 0x48

    .line 549
    .line 550
    if-eq v2, v3, :cond_18

    .line 551
    .line 552
    const/16 v3, 0x4d

    .line 553
    .line 554
    if-eq v2, v3, :cond_17

    .line 555
    .line 556
    const/16 v3, 0x53

    .line 557
    .line 558
    if-eq v2, v3, :cond_1a

    .line 559
    .line 560
    const/4 v8, 0x0

    .line 561
    goto :goto_16

    .line 562
    :cond_17
    sget-object v8, Lwi0;->a0:Lwi0;

    .line 563
    .line 564
    goto :goto_16

    .line 565
    :cond_18
    sget-object v8, Lwi0;->b0:Lwi0;

    .line 566
    .line 567
    goto :goto_16

    .line 568
    :cond_19
    move-object v8, v4

    .line 569
    :cond_1a
    :goto_16
    if-eqz v8, :cond_20

    .line 570
    .line 571
    if-eqz v1, :cond_1b

    .line 572
    .line 573
    invoke-virtual {v1, v8}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 574
    .line 575
    .line 576
    move-result v1

    .line 577
    if-gtz v1, :cond_1b

    .line 578
    .line 579
    const-string v0, "Unexpected order of duration components"

    .line 580
    .line 581
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 582
    .line 583
    .line 584
    return-wide v16

    .line 585
    :cond_1b
    if-ne v8, v4, :cond_1d

    .line 586
    .line 587
    if-nez v10, :cond_1c

    .line 588
    .line 589
    int-to-long v1, v9

    .line 590
    invoke-static {v6, v7, v8}, Lsz3;->a(JLwi0;)J

    .line 591
    .line 592
    .line 593
    move-result-wide v3

    .line 594
    mul-long/2addr v3, v1

    .line 595
    move-wide v12, v3

    .line 596
    goto :goto_17

    .line 597
    :cond_1c
    invoke-static {v11}, Lkk;->h(Ljava/lang/String;)V

    .line 598
    .line 599
    .line 600
    return-wide v16

    .line 601
    :cond_1d
    if-eqz v10, :cond_1f

    .line 602
    .line 603
    int-to-long v1, v9

    .line 604
    invoke-static {v6, v7, v8}, Lsz3;->a(JLwi0;)J

    .line 605
    .line 606
    .line 607
    move-result-wide v3

    .line 608
    mul-long/2addr v3, v1

    .line 609
    invoke-static {v12, v13, v3, v4}, Lrz3;->a(JJ)J

    .line 610
    .line 611
    .line 612
    move-result-wide v1

    .line 613
    const-wide v3, 0x7fffffffffffc0deL

    .line 614
    .line 615
    .line 616
    .line 617
    .line 618
    cmp-long v3, v1, v3

    .line 619
    .line 620
    if-eqz v3, :cond_1e

    .line 621
    .line 622
    move-wide v12, v1

    .line 623
    :goto_17
    add-int/lit8 v4, v5, 0x1

    .line 624
    .line 625
    move-object v1, v8

    .line 626
    move/from16 v5, v18

    .line 627
    .line 628
    move/from16 v8, v25

    .line 629
    .line 630
    const/16 v6, 0x2d

    .line 631
    .line 632
    const/16 v7, 0x2b

    .line 633
    .line 634
    goto/16 :goto_2

    .line 635
    .line 636
    :cond_1e
    invoke-static {v11}, Lkk;->h(Ljava/lang/String;)V

    .line 637
    .line 638
    .line 639
    return-wide v16

    .line 640
    :cond_1f
    invoke-static {v11}, Lkk;->h(Ljava/lang/String;)V

    .line 641
    .line 642
    .line 643
    return-wide v16

    .line 644
    :cond_20
    invoke-virtual {v0, v5}, Ljava/lang/String;->charAt(I)C

    .line 645
    .line 646
    .line 647
    move-result v0

    .line 648
    new-instance v1, Ljava/lang/StringBuilder;

    .line 649
    .line 650
    const-string v2, "Unknown duration unit short name: "

    .line 651
    .line 652
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 653
    .line 654
    .line 655
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 656
    .line 657
    .line 658
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 659
    .line 660
    .line 661
    move-result-object v0

    .line 662
    new-instance v1, Ljava/lang/IllegalArgumentException;

    .line 663
    .line 664
    invoke-direct {v1, v0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 665
    .line 666
    .line 667
    throw v1

    .line 668
    :cond_21
    invoke-static {v11}, Lkk;->h(Ljava/lang/String;)V

    .line 669
    .line 670
    .line 671
    return-wide v16

    .line 672
    :cond_22
    move/from16 v18, v5

    .line 673
    .line 674
    move/from16 v25, v8

    .line 675
    .line 676
    sget-object v0, Lwi0;->Y:Lwi0;

    .line 677
    .line 678
    invoke-static {v12, v13, v0}, Lrz3;->g(JLwi0;)J

    .line 679
    .line 680
    .line 681
    move-result-wide v0

    .line 682
    sget-object v2, Lwi0;->X:Lwi0;

    .line 683
    .line 684
    invoke-static {v14, v15, v2}, Lrz3;->g(JLwi0;)J

    .line 685
    .line 686
    .line 687
    move-result-wide v2

    .line 688
    invoke-static {v0, v1, v2, v3}, Lti0;->e(JJ)J

    .line 689
    .line 690
    .line 691
    move-result-wide v0

    .line 692
    if-eqz v25, :cond_24

    .line 693
    .line 694
    sget-wide v2, Lti0;->a0:J

    .line 695
    .line 696
    cmp-long v2, v0, v2

    .line 697
    .line 698
    if-nez v2, :cond_23

    .line 699
    .line 700
    return-wide v0

    .line 701
    :cond_23
    shr-long v2, v0, v18

    .line 702
    .line 703
    neg-long v2, v2

    .line 704
    long-to-int v0, v0

    .line 705
    and-int/lit8 v0, v0, 0x1

    .line 706
    .line 707
    shl-long v2, v2, v18

    .line 708
    .line 709
    int-to-long v0, v0

    .line 710
    add-long/2addr v2, v0

    .line 711
    sget v0, Lui0;->a:I

    .line 712
    .line 713
    return-wide v2

    .line 714
    :cond_24
    return-wide v0

    .line 715
    :cond_25
    const-wide/16 v16, 0x0

    .line 716
    .line 717
    invoke-static {v11}, Lkk;->h(Ljava/lang/String;)V

    .line 718
    .line 719
    .line 720
    return-wide v16

    .line 721
    :cond_26
    const-wide/16 v16, 0x0

    .line 722
    .line 723
    invoke-static {v11}, Lkk;->h(Ljava/lang/String;)V

    .line 724
    .line 725
    .line 726
    return-wide v16

    .line 727
    :cond_27
    const-wide/16 v16, 0x0

    .line 728
    .line 729
    const-string v0, "No components"

    .line 730
    .line 731
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 732
    .line 733
    .line 734
    return-wide v16

    .line 735
    :cond_28
    const-wide/16 v16, 0x0

    .line 736
    .line 737
    const-string v0, "The string is empty"

    .line 738
    .line 739
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 740
    .line 741
    .line 742
    return-wide v16

    .line 743
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public static final f(ILwi0;)J
    .locals 2

    .line 1
    sget-object v0, Lwi0;->Z:Lwi0;

    .line 2
    .line 3
    invoke-virtual {p1, v0}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-gtz v0, :cond_0

    .line 8
    .line 9
    int-to-long v0, p0

    .line 10
    sget-object p0, Ljava/util/concurrent/TimeUnit;->NANOSECONDS:Ljava/util/concurrent/TimeUnit;

    .line 11
    .line 12
    iget-object p1, p1, Lwi0;->W:Ljava/util/concurrent/TimeUnit;

    .line 13
    .line 14
    invoke-virtual {p0, v0, v1, p1}, Ljava/util/concurrent/TimeUnit;->convert(JLjava/util/concurrent/TimeUnit;)J

    .line 15
    .line 16
    .line 17
    move-result-wide p0

    .line 18
    invoke-static {p0, p1}, Lrz3;->c(J)J

    .line 19
    .line 20
    .line 21
    move-result-wide p0

    .line 22
    return-wide p0

    .line 23
    :cond_0
    int-to-long v0, p0

    .line 24
    invoke-static {v0, v1, p1}, Lrz3;->g(JLwi0;)J

    .line 25
    .line 26
    .line 27
    move-result-wide p0

    .line 28
    return-wide p0
.end method

.method public static final g(JLwi0;)J
    .locals 7

    .line 1
    iget-object v0, p2, Lwi0;->W:Ljava/util/concurrent/TimeUnit;

    .line 2
    .line 3
    const-wide v1, 0x3ffffffffffa14bfL    # 1.9999999999138678

    .line 4
    .line 5
    .line 6
    .line 7
    .line 8
    sget-object v3, Ljava/util/concurrent/TimeUnit;->NANOSECONDS:Ljava/util/concurrent/TimeUnit;

    .line 9
    .line 10
    invoke-virtual {v0, v1, v2, v3}, Ljava/util/concurrent/TimeUnit;->convert(JLjava/util/concurrent/TimeUnit;)J

    .line 11
    .line 12
    .line 13
    move-result-wide v1

    .line 14
    neg-long v4, v1

    .line 15
    cmp-long v4, v4, p0

    .line 16
    .line 17
    if-gtz v4, :cond_0

    .line 18
    .line 19
    cmp-long v1, p0, v1

    .line 20
    .line 21
    if-gtz v1, :cond_0

    .line 22
    .line 23
    invoke-virtual {v3, p0, p1, v0}, Ljava/util/concurrent/TimeUnit;->convert(JLjava/util/concurrent/TimeUnit;)J

    .line 24
    .line 25
    .line 26
    move-result-wide p0

    .line 27
    invoke-static {p0, p1}, Lrz3;->c(J)J

    .line 28
    .line 29
    .line 30
    move-result-wide p0

    .line 31
    return-wide p0

    .line 32
    :cond_0
    sget-object v1, Lwi0;->Y:Lwi0;

    .line 33
    .line 34
    invoke-virtual {p2, v1}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 35
    .line 36
    .line 37
    move-result v1

    .line 38
    if-ltz v1, :cond_2

    .line 39
    .line 40
    invoke-static {p0, p1}, Ljava/lang/Long;->signum(J)I

    .line 41
    .line 42
    .line 43
    move-result v0

    .line 44
    int-to-long v0, v0

    .line 45
    const-wide v2, -0x7fffffffffffffffL    # -4.9E-324

    .line 46
    .line 47
    .line 48
    .line 49
    .line 50
    cmp-long v4, p0, v2

    .line 51
    .line 52
    if-gez v4, :cond_1

    .line 53
    .line 54
    move-wide p0, v2

    .line 55
    :cond_1
    invoke-static {p0, p1}, Ljava/lang/Math;->abs(J)J

    .line 56
    .line 57
    .line 58
    move-result-wide p0

    .line 59
    invoke-static {p0, p1, p2}, Lsz3;->a(JLwi0;)J

    .line 60
    .line 61
    .line 62
    move-result-wide p0

    .line 63
    mul-long/2addr p0, v0

    .line 64
    invoke-static {p0, p1}, Lrz3;->b(J)J

    .line 65
    .line 66
    .line 67
    move-result-wide p0

    .line 68
    return-wide p0

    .line 69
    :cond_2
    sget-object p2, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 70
    .line 71
    invoke-virtual {p2, p0, p1, v0}, Ljava/util/concurrent/TimeUnit;->convert(JLjava/util/concurrent/TimeUnit;)J

    .line 72
    .line 73
    .line 74
    move-result-wide v1

    .line 75
    const-wide v3, -0x3fffffffffffffffL    # -2.0000000000000004

    .line 76
    .line 77
    .line 78
    .line 79
    .line 80
    const-wide v5, 0x3fffffffffffffffL    # 1.9999999999999998

    .line 81
    .line 82
    .line 83
    .line 84
    .line 85
    invoke-static/range {v1 .. v6}, Lhw3;->d(JJJ)J

    .line 86
    .line 87
    .line 88
    move-result-wide p0

    .line 89
    invoke-static {p0, p1}, Lrz3;->b(J)J

    .line 90
    .line 91
    .line 92
    move-result-wide p0

    .line 93
    return-wide p0
.end method
