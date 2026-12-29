.class public final Lub1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljc2;
.implements Lnd1;


# instance fields
.field public final synthetic W:B

.field public X:Z


# direct methods
.method public constructor <init>()V
    .locals 2

    .line 1
    const/4 v0, 0x3

    .line 2
    iput-byte v0, p0, Lub1;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    const-class v0, Landroidx/camera/core/internal/compat/quirk/SurfaceOrderQuirk;

    .line 8
    .line 9
    sget-object v1, Lte0;->a:Lf82;

    .line 10
    .line 11
    invoke-virtual {v1, v0}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    if-eqz v0, :cond_0

    .line 16
    .line 17
    const/4 v0, 0x1

    .line 18
    goto :goto_0

    .line 19
    :cond_0
    const/4 v0, 0x0

    .line 20
    :goto_0
    iput-boolean v0, p0, Lub1;->X:Z

    .line 21
    .line 22
    return-void
.end method

.method public synthetic constructor <init>(BZ)V
    .locals 0

    .line 24
    iput-byte p1, p0, Lub1;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public constructor <init>(Z)V
    .locals 1

    const/4 v0, 0x2

    iput-byte v0, p0, Lub1;->W:B

    .line 23
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-boolean p1, p0, Lub1;->X:Z

    return-void
.end method


# virtual methods
.method public final a()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "SimpleImageTranscoder"

    .line 2
    .line 3
    return-object p0
.end method

.method public final b(Ldl0;Lqq1;Leg2;Lce2;Landroid/graphics/ColorSpace;)Lg90;
    .locals 18

    .line 1
    move-object/from16 v1, p1

    .line 2
    .line 3
    move-object/from16 v0, p5

    .line 4
    .line 5
    const/16 v2, 0x55

    .line 6
    .line 7
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    const-string v3, "Out-Of-Memory during transcode"

    .line 12
    .line 13
    const-string v4, "SimpleImageTranscoder"

    .line 14
    .line 15
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    if-nez p3, :cond_0

    .line 19
    .line 20
    sget-object v5, Leg2;->b:Leg2;

    .line 21
    .line 22
    :goto_0
    move-object/from16 v6, p0

    .line 23
    .line 24
    goto :goto_1

    .line 25
    :cond_0
    move-object/from16 v5, p3

    .line 26
    .line 27
    goto :goto_0

    .line 28
    :goto_1
    iget-boolean v6, v6, Lub1;->X:Z

    .line 29
    .line 30
    const/4 v7, 0x1

    .line 31
    if-nez v6, :cond_1

    .line 32
    .line 33
    move v6, v7

    .line 34
    goto :goto_2

    .line 35
    :cond_1
    const/16 v6, 0x800

    .line 36
    .line 37
    move-object/from16 v8, p4

    .line 38
    .line 39
    invoke-static {v5, v8, v1, v6}, Lpz3;->a(Leg2;Lce2;Ldl0;I)I

    .line 40
    .line 41
    .line 42
    move-result v6

    .line 43
    :goto_2
    new-instance v8, Landroid/graphics/BitmapFactory$Options;

    .line 44
    .line 45
    invoke-direct {v8}, Landroid/graphics/BitmapFactory$Options;-><init>()V

    .line 46
    .line 47
    .line 48
    iput v6, v8, Landroid/graphics/BitmapFactory$Options;->inSampleSize:I

    .line 49
    .line 50
    if-eqz v0, :cond_2

    .line 51
    .line 52
    sget v9, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 53
    .line 54
    const/16 v10, 0x1a

    .line 55
    .line 56
    if-lt v9, v10, :cond_2

    .line 57
    .line 58
    invoke-static {v8, v0}, Lk90;->p(Landroid/graphics/BitmapFactory$Options;Landroid/graphics/ColorSpace;)V

    .line 59
    .line 60
    .line 61
    :cond_2
    const/4 v9, 0x2

    .line 62
    :try_start_0
    invoke-virtual {v1}, Ldl0;->o()Ljava/io/InputStream;

    .line 63
    .line 64
    .line 65
    move-result-object v0

    .line 66
    const/4 v10, 0x0

    .line 67
    invoke-static {v0, v10, v8}, Landroid/graphics/BitmapFactory;->decodeStream(Ljava/io/InputStream;Landroid/graphics/Rect;Landroid/graphics/BitmapFactory$Options;)Landroid/graphics/Bitmap;

    .line 68
    .line 69
    .line 70
    move-result-object v11
    :try_end_0
    .catch Ljava/lang/OutOfMemoryError; {:try_start_0 .. :try_end_0} :catch_2

    .line 71
    if-nez v11, :cond_3

    .line 72
    .line 73
    const-string v0, "Couldn\'t decode the EncodedImage InputStream ! "

    .line 74
    .line 75
    invoke-static {v4, v0}, Lgq0;->g(Ljava/lang/String;Ljava/lang/String;)V

    .line 76
    .line 77
    .line 78
    new-instance v0, Lg90;

    .line 79
    .line 80
    invoke-virtual {v1}, Ldl0;->z()V

    .line 81
    .line 82
    .line 83
    iget-object v1, v1, Ldl0;->X:Ljc1;

    .line 84
    .line 85
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 86
    .line 87
    .line 88
    invoke-direct {v0, v9, v1}, Lg90;-><init>(ILjc1;)V

    .line 89
    .line 90
    .line 91
    return-object v0

    .line 92
    :cond_3
    sget-object v0, Lph1;->a:Lae1;

    .line 93
    .line 94
    invoke-virtual {v1}, Ldl0;->z()V

    .line 95
    .line 96
    .line 97
    iget v8, v1, Ldl0;->Z:I

    .line 98
    .line 99
    invoke-static {v8}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 100
    .line 101
    .line 102
    move-result-object v8

    .line 103
    invoke-virtual {v0, v8}, Ljava/util/AbstractCollection;->contains(Ljava/lang/Object;)Z

    .line 104
    .line 105
    .line 106
    move-result v0

    .line 107
    if-eqz v0, :cond_7

    .line 108
    .line 109
    invoke-static {v5, v1}, Lph1;->a(Leg2;Ldl0;)I

    .line 110
    .line 111
    .line 112
    move-result v0

    .line 113
    new-instance v5, Landroid/graphics/Matrix;

    .line 114
    .line 115
    invoke-direct {v5}, Landroid/graphics/Matrix;-><init>()V

    .line 116
    .line 117
    .line 118
    const/high16 v8, 0x3f800000    # 1.0f

    .line 119
    .line 120
    const/high16 v12, -0x40800000    # -1.0f

    .line 121
    .line 122
    if-eq v0, v9, :cond_6

    .line 123
    .line 124
    const/4 v13, 0x7

    .line 125
    if-eq v0, v13, :cond_5

    .line 126
    .line 127
    const/4 v13, 0x4

    .line 128
    if-eq v0, v13, :cond_4

    .line 129
    .line 130
    const/4 v13, 0x5

    .line 131
    if-ne v0, v13, :cond_8

    .line 132
    .line 133
    const/high16 v0, 0x42b40000    # 90.0f

    .line 134
    .line 135
    invoke-virtual {v5, v0}, Landroid/graphics/Matrix;->setRotate(F)V

    .line 136
    .line 137
    .line 138
    invoke-virtual {v5, v12, v8}, Landroid/graphics/Matrix;->postScale(FF)Z

    .line 139
    .line 140
    .line 141
    :goto_3
    move-object/from16 v16, v5

    .line 142
    .line 143
    goto :goto_4

    .line 144
    :cond_4
    const/high16 v0, 0x43340000    # 180.0f

    .line 145
    .line 146
    invoke-virtual {v5, v0}, Landroid/graphics/Matrix;->setRotate(F)V

    .line 147
    .line 148
    .line 149
    invoke-virtual {v5, v12, v8}, Landroid/graphics/Matrix;->postScale(FF)Z

    .line 150
    .line 151
    .line 152
    goto :goto_3

    .line 153
    :cond_5
    const/high16 v0, -0x3d4c0000    # -90.0f

    .line 154
    .line 155
    invoke-virtual {v5, v0}, Landroid/graphics/Matrix;->setRotate(F)V

    .line 156
    .line 157
    .line 158
    invoke-virtual {v5, v12, v8}, Landroid/graphics/Matrix;->postScale(FF)Z

    .line 159
    .line 160
    .line 161
    goto :goto_3

    .line 162
    :cond_6
    invoke-virtual {v5, v12, v8}, Landroid/graphics/Matrix;->setScale(FF)V

    .line 163
    .line 164
    .line 165
    goto :goto_3

    .line 166
    :cond_7
    invoke-static {v5, v1}, Lph1;->b(Leg2;Ldl0;)I

    .line 167
    .line 168
    .line 169
    move-result v0

    .line 170
    if-eqz v0, :cond_8

    .line 171
    .line 172
    new-instance v10, Landroid/graphics/Matrix;

    .line 173
    .line 174
    invoke-direct {v10}, Landroid/graphics/Matrix;-><init>()V

    .line 175
    .line 176
    .line 177
    int-to-float v0, v0

    .line 178
    invoke-virtual {v10, v0}, Landroid/graphics/Matrix;->setRotate(F)V

    .line 179
    .line 180
    .line 181
    :cond_8
    move-object/from16 v16, v10

    .line 182
    .line 183
    :goto_4
    if-eqz v16, :cond_9

    .line 184
    .line 185
    :try_start_1
    invoke-virtual {v11}, Landroid/graphics/Bitmap;->getWidth()I

    .line 186
    .line 187
    .line 188
    move-result v14

    .line 189
    invoke-virtual {v11}, Landroid/graphics/Bitmap;->getHeight()I

    .line 190
    .line 191
    .line 192
    move-result v15

    .line 193
    const/16 v17, 0x0

    .line 194
    .line 195
    const/4 v12, 0x0

    .line 196
    const/4 v13, 0x0

    .line 197
    invoke-static/range {v11 .. v17}, Landroid/graphics/Bitmap;->createBitmap(Landroid/graphics/Bitmap;IIIILandroid/graphics/Matrix;Z)Landroid/graphics/Bitmap;

    .line 198
    .line 199
    .line 200
    move-result-object v0

    .line 201
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_1
    .catch Ljava/lang/OutOfMemoryError; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 202
    .line 203
    .line 204
    move-object v5, v0

    .line 205
    goto :goto_5

    .line 206
    :catchall_0
    move-exception v0

    .line 207
    move-object v5, v11

    .line 208
    goto :goto_9

    .line 209
    :catch_0
    move-exception v0

    .line 210
    move-object v5, v11

    .line 211
    goto :goto_8

    .line 212
    :cond_9
    move-object v5, v11

    .line 213
    :goto_5
    :try_start_2
    sget-object v0, Landroid/graphics/Bitmap$CompressFormat;->JPEG:Landroid/graphics/Bitmap$CompressFormat;

    .line 214
    .line 215
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 216
    .line 217
    .line 218
    move-result v2

    .line 219
    move-object/from16 v8, p2

    .line 220
    .line 221
    invoke-virtual {v5, v0, v2, v8}, Landroid/graphics/Bitmap;->compress(Landroid/graphics/Bitmap$CompressFormat;ILjava/io/OutputStream;)Z

    .line 222
    .line 223
    .line 224
    new-instance v2, Lg90;

    .line 225
    .line 226
    if-le v6, v7, :cond_a

    .line 227
    .line 228
    const/4 v6, 0x0

    .line 229
    goto :goto_6

    .line 230
    :cond_a
    move v6, v7

    .line 231
    :goto_6
    sget-object v8, Lwm2;->a:[I

    .line 232
    .line 233
    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    .line 234
    .line 235
    .line 236
    move-result v0

    .line 237
    aget v0, v8, v0

    .line 238
    .line 239
    if-eq v0, v7, :cond_d

    .line 240
    .line 241
    if-eq v0, v9, :cond_c

    .line 242
    .line 243
    const/4 v7, 0x3

    .line 244
    if-eq v0, v7, :cond_b

    .line 245
    .line 246
    sget-object v0, Lzb0;->a:Ljc1;

    .line 247
    .line 248
    goto :goto_7

    .line 249
    :cond_b
    sget-object v0, Lzb0;->f:Ljc1;

    .line 250
    .line 251
    goto :goto_7

    .line 252
    :cond_c
    sget-object v0, Lzb0;->b:Ljc1;

    .line 253
    .line 254
    goto :goto_7

    .line 255
    :cond_d
    sget-object v0, Lzb0;->a:Ljc1;

    .line 256
    .line 257
    :goto_7
    invoke-direct {v2, v6, v0}, Lg90;-><init>(ILjc1;)V
    :try_end_2
    .catch Ljava/lang/OutOfMemoryError; {:try_start_2 .. :try_end_2} :catch_1
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 258
    .line 259
    .line 260
    invoke-virtual {v5}, Landroid/graphics/Bitmap;->recycle()V

    .line 261
    .line 262
    .line 263
    invoke-virtual {v11}, Landroid/graphics/Bitmap;->recycle()V

    .line 264
    .line 265
    .line 266
    return-object v2

    .line 267
    :catch_1
    move-exception v0

    .line 268
    :goto_8
    :try_start_3
    invoke-static {v4, v3, v0}, Lgq0;->h(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 269
    .line 270
    .line 271
    new-instance v0, Lg90;

    .line 272
    .line 273
    invoke-virtual {v1}, Ldl0;->z()V

    .line 274
    .line 275
    .line 276
    iget-object v1, v1, Ldl0;->X:Ljc1;

    .line 277
    .line 278
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 279
    .line 280
    .line 281
    invoke-direct {v0, v9, v1}, Lg90;-><init>(ILjc1;)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 282
    .line 283
    .line 284
    invoke-virtual {v5}, Landroid/graphics/Bitmap;->recycle()V

    .line 285
    .line 286
    .line 287
    invoke-virtual {v11}, Landroid/graphics/Bitmap;->recycle()V

    .line 288
    .line 289
    .line 290
    return-object v0

    .line 291
    :catchall_1
    move-exception v0

    .line 292
    :goto_9
    invoke-virtual {v5}, Landroid/graphics/Bitmap;->recycle()V

    .line 293
    .line 294
    .line 295
    invoke-virtual {v11}, Landroid/graphics/Bitmap;->recycle()V

    .line 296
    .line 297
    .line 298
    throw v0

    .line 299
    :catch_2
    move-exception v0

    .line 300
    invoke-static {v4, v3, v0}, Lgq0;->h(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 301
    .line 302
    .line 303
    new-instance v0, Lg90;

    .line 304
    .line 305
    invoke-virtual {v1}, Ldl0;->z()V

    .line 306
    .line 307
    .line 308
    iget-object v1, v1, Ldl0;->X:Ljc1;

    .line 309
    .line 310
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 311
    .line 312
    .line 313
    invoke-direct {v0, v9, v1}, Lg90;-><init>(ILjc1;)V

    .line 314
    .line 315
    .line 316
    return-object v0
.end method

.method public final c(Ljc1;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object p0, Lzb0;->k:Ljc1;

    .line 5
    .line 6
    if-eq p1, p0, :cond_0

    .line 7
    .line 8
    sget-object p0, Lzb0;->a:Ljc1;

    .line 9
    .line 10
    if-eq p1, p0, :cond_0

    .line 11
    .line 12
    const/4 p0, 0x0

    .line 13
    return p0

    .line 14
    :cond_0
    const/4 p0, 0x1

    .line 15
    return p0
.end method

.method public final d(Ldl0;Leg2;Lce2;)Z
    .locals 0

    .line 1
    if-nez p2, :cond_0

    .line 2
    .line 3
    sget-object p2, Leg2;->b:Leg2;

    .line 4
    .line 5
    :cond_0
    iget-boolean p0, p0, Lub1;->X:Z

    .line 6
    .line 7
    if-eqz p0, :cond_1

    .line 8
    .line 9
    const/16 p0, 0x800

    .line 10
    .line 11
    invoke-static {p2, p3, p1, p0}, Lpz3;->a(Leg2;Lce2;Ldl0;I)I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    const/4 p1, 0x1

    .line 16
    if-le p0, p1, :cond_1

    .line 17
    .line 18
    return p1

    .line 19
    :cond_1
    const/4 p0, 0x0

    .line 20
    return p0
.end method

.method public final e(Ljc1;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public final g(Ljava/lang/UnsatisfiedLinkError;[Lmn2;)Z
    .locals 8

    .line 1
    instance-of v0, p1, Lln2;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_7

    .line 5
    .line 6
    check-cast p1, Lln2;

    .line 7
    .line 8
    iget-object v0, p1, Lln2;->W:Ljava/lang/String;

    .line 9
    .line 10
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 11
    .line 12
    .line 13
    move-result-object v2

    .line 14
    const-string v3, "SoLoader"

    .line 15
    .line 16
    if-nez v0, :cond_0

    .line 17
    .line 18
    const-string p0, "No so name provided in ULE, cannot recover"

    .line 19
    .line 20
    invoke-static {v3, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 21
    .line 22
    .line 23
    return v1

    .line 24
    :cond_0
    instance-of v4, p1, Lkn2;

    .line 25
    .line 26
    const-string v5, ", retrying for specific library "

    .line 27
    .line 28
    const-string v6, "Reunpacking BackupSoSources due to "

    .line 29
    .line 30
    const/4 v7, 0x1

    .line 31
    if-eqz v4, :cond_2

    .line 32
    .line 33
    iget-boolean p0, p0, Lub1;->X:Z

    .line 34
    .line 35
    if-eqz p0, :cond_7

    .line 36
    .line 37
    new-instance p0, Ljava/lang/StringBuilder;

    .line 38
    .line 39
    invoke-direct {p0, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    invoke-virtual {p0, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 49
    .line 50
    .line 51
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    invoke-static {v3, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 56
    .line 57
    .line 58
    :try_start_0
    array-length p0, p2

    .line 59
    move p1, v1

    .line 60
    :goto_0
    if-ge p1, p0, :cond_7

    .line 61
    .line 62
    aget-object v2, p2, p1

    .line 63
    .line 64
    instance-of v4, v2, Lqg;

    .line 65
    .line 66
    if-eqz v4, :cond_1

    .line 67
    .line 68
    check-cast v2, Lqg;

    .line 69
    .line 70
    invoke-virtual {v2, v0}, Lqg;->j(Ljava/lang/String;)Z

    .line 71
    .line 72
    .line 73
    move-result v2
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 74
    if-nez v2, :cond_6

    .line 75
    .line 76
    :cond_1
    add-int/lit8 p1, p1, 0x1

    .line 77
    .line 78
    goto :goto_0

    .line 79
    :catch_0
    move-exception p0

    .line 80
    new-instance p1, Ljava/lang/StringBuilder;

    .line 81
    .line 82
    const-string p2, "Failed to run recovery for backup so source due to: "

    .line 83
    .line 84
    invoke-direct {p1, p2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 85
    .line 86
    .line 87
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 88
    .line 89
    .line 90
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 91
    .line 92
    .line 93
    move-result-object p0

    .line 94
    invoke-static {v3, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 95
    .line 96
    .line 97
    return v1

    .line 98
    :cond_2
    if-eqz v2, :cond_7

    .line 99
    .line 100
    const-string p0, "/app/"

    .line 101
    .line 102
    invoke-virtual {v2, p0}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    .line 103
    .line 104
    .line 105
    move-result p0

    .line 106
    if-nez p0, :cond_3

    .line 107
    .line 108
    const-string p0, "/mnt/"

    .line 109
    .line 110
    invoke-virtual {v2, p0}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    .line 111
    .line 112
    .line 113
    move-result p0

    .line 114
    if-eqz p0, :cond_7

    .line 115
    .line 116
    :cond_3
    new-instance p0, Ljava/lang/StringBuilder;

    .line 117
    .line 118
    invoke-direct {p0, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 119
    .line 120
    .line 121
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 122
    .line 123
    .line 124
    invoke-virtual {p0, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 125
    .line 126
    .line 127
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 128
    .line 129
    .line 130
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 131
    .line 132
    .line 133
    move-result-object p0

    .line 134
    invoke-static {v3, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 135
    .line 136
    .line 137
    array-length p0, p2

    .line 138
    move p1, v1

    .line 139
    :goto_1
    if-ge p1, p0, :cond_7

    .line 140
    .line 141
    aget-object v2, p2, p1

    .line 142
    .line 143
    instance-of v4, v2, Lqg;

    .line 144
    .line 145
    if-nez v4, :cond_4

    .line 146
    .line 147
    add-int/lit8 p1, p1, 0x1

    .line 148
    .line 149
    goto :goto_1

    .line 150
    :cond_4
    check-cast v2, Lqg;

    .line 151
    .line 152
    :try_start_1
    new-instance p0, Ljava/lang/StringBuilder;

    .line 153
    .line 154
    invoke-direct {p0}, Ljava/lang/StringBuilder;-><init>()V

    .line 155
    .line 156
    .line 157
    const-string p1, "Preparing BackupSoSource for the first time "

    .line 158
    .line 159
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 160
    .line 161
    .line 162
    const-string p1, "BackupSoSource"

    .line 163
    .line 164
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 165
    .line 166
    .line 167
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 168
    .line 169
    .line 170
    move-result-object p0

    .line 171
    invoke-static {v3, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 172
    .line 173
    .line 174
    invoke-virtual {v2, v1}, Lqg;->d(I)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 175
    .line 176
    .line 177
    array-length p0, p2

    .line 178
    :goto_2
    if-ge v1, p0, :cond_6

    .line 179
    .line 180
    aget-object p1, p2, v1

    .line 181
    .line 182
    instance-of v0, p1, Lkf0;

    .line 183
    .line 184
    if-eqz v0, :cond_5

    .line 185
    .line 186
    instance-of v0, p1, Lqg;

    .line 187
    .line 188
    if-nez v0, :cond_5

    .line 189
    .line 190
    check-cast p1, Lkf0;

    .line 191
    .line 192
    iget v0, p1, Lkf0;->b:I

    .line 193
    .line 194
    or-int/2addr v0, v7

    .line 195
    iput v0, p1, Lkf0;->b:I

    .line 196
    .line 197
    :cond_5
    add-int/lit8 v1, v1, 0x1

    .line 198
    .line 199
    goto :goto_2

    .line 200
    :cond_6
    return v7

    .line 201
    :catch_1
    move-exception p0

    .line 202
    new-instance p1, Ljava/lang/StringBuilder;

    .line 203
    .line 204
    const-string p2, "Encountered an exception while reunpacking BackupSoSource BackupSoSource for library "

    .line 205
    .line 206
    invoke-direct {p1, p2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 207
    .line 208
    .line 209
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 210
    .line 211
    .line 212
    const-string p2, ": "

    .line 213
    .line 214
    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 215
    .line 216
    .line 217
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 218
    .line 219
    .line 220
    move-result-object p1

    .line 221
    invoke-static {v3, p1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 222
    .line 223
    .line 224
    :cond_7
    return v1
.end method

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    iget-byte v0, p0, Lub1;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-super {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0

    .line 11
    :pswitch_0
    new-instance v0, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-string v1, "Metadata{mIsReversedHorizontal="

    .line 14
    .line 15
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    iget-boolean p0, p0, Lub1;->X:Z

    .line 19
    .line 20
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    const-string p0, ", mIsReversedVertical=false, mLocation=null}"

    .line 24
    .line 25
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    return-object p0

    .line 33
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
