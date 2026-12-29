.class public final Lv81;
.super Lcom/margelo/nitro/camera/HybridCameraPhotoOutputSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lvu1;


# instance fields
.field public final W:Lcom/margelo/nitro/camera/PhotoOutputOptions;

.field public final X:Lcom/margelo/nitro/camera/MediaType;

.field public Y:Lcom/margelo/nitro/camera/CameraOrientation;

.field public Z:Lac1;

.field public final a0:Landroid/media/MediaActionSound;

.field public b0:Lcom/margelo/nitro/camera/MirrorMode;


# direct methods
.method public constructor <init>(Lcom/margelo/nitro/camera/PhotoOutputOptions;)V
    .locals 3

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/camera/HybridCameraPhotoOutputSpec;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lv81;->W:Lcom/margelo/nitro/camera/PhotoOutputOptions;

    .line 5
    .line 6
    sget-object p1, Lcom/margelo/nitro/camera/MediaType;->VIDEO:Lcom/margelo/nitro/camera/MediaType;

    .line 7
    .line 8
    iput-object p1, p0, Lv81;->X:Lcom/margelo/nitro/camera/MediaType;

    .line 9
    .line 10
    sget-object p1, Lcom/margelo/nitro/camera/CameraOrientation;->UP:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 11
    .line 12
    iput-object p1, p0, Lv81;->Y:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 13
    .line 14
    sget-object p1, Lhg0;->a:Lec0;

    .line 15
    .line 16
    invoke-static {p1}, Lyy3;->a(Lg70;)Ln60;

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    new-instance v0, Landroid/media/MediaActionSound;

    .line 21
    .line 22
    invoke-direct {v0}, Landroid/media/MediaActionSound;-><init>()V

    .line 23
    .line 24
    .line 25
    iput-object v0, p0, Lv81;->a0:Landroid/media/MediaActionSound;

    .line 26
    .line 27
    sget-object v0, Lcom/margelo/nitro/camera/MirrorMode;->AUTO:Lcom/margelo/nitro/camera/MirrorMode;

    .line 28
    .line 29
    iput-object v0, p0, Lv81;->b0:Lcom/margelo/nitro/camera/MirrorMode;

    .line 30
    .line 31
    new-instance v0, Ldq;

    .line 32
    .line 33
    const/4 v1, 0x4

    .line 34
    const/4 v2, 0x0

    .line 35
    invoke-direct {v0, p0, v2, v1}, Ldq;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 36
    .line 37
    .line 38
    const/4 p0, 0x3

    .line 39
    invoke-static {p1, v2, v2, v0, p0}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 40
    .line 41
    .line 42
    return-void
.end method


# virtual methods
.method public final b()Lcom/margelo/nitro/camera/MirrorMode;
    .locals 0

    .line 1
    iget-object p0, p0, Lv81;->b0:Lcom/margelo/nitro/camera/MirrorMode;

    .line 2
    .line 3
    return-object p0
.end method

.method public final capturePhoto(Lcom/margelo/nitro/camera/CapturePhotoSettings;Lcom/margelo/nitro/camera/CapturePhotoCallbacks;)Lcom/margelo/nitro/core/Promise;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 8
    .line 9
    new-instance v1, Lt81;

    .line 10
    .line 11
    const/4 v2, 0x0

    .line 12
    invoke-direct {v1, p0, p1, p2, v2}, Lt81;-><init>(Lv81;Lcom/margelo/nitro/camera/CapturePhotoSettings;Lcom/margelo/nitro/camera/CapturePhotoCallbacks;Lq60;)V

    .line 13
    .line 14
    .line 15
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0
.end method

.method public final capturePhotoToFile(Lcom/margelo/nitro/camera/CapturePhotoSettings;Lcom/margelo/nitro/camera/CapturePhotoCallbacks;)Lcom/margelo/nitro/core/Promise;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    sget-object v0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 8
    .line 9
    new-instance v1, Lu81;

    .line 10
    .line 11
    const/4 v2, 0x0

    .line 12
    invoke-direct {v1, p0, p1, p2, v2}, Lu81;-><init>(Lv81;Lcom/margelo/nitro/camera/CapturePhotoSettings;Lcom/margelo/nitro/camera/CapturePhotoCallbacks;Lq60;)V

    .line 13
    .line 14
    .line 15
    invoke-static {v0, v1}, Lv62;->b(Lv62;Lkotlin/jvm/functions/Function1;)Lcom/margelo/nitro/core/Promise;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0
.end method

.method public final f(Lcom/margelo/nitro/camera/MirrorMode;Ltu1;)Luu1;
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    sget-object v1, Lgw1;->Y:Lgw1;

    .line 4
    .line 5
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    iget-object v2, v0, Lv81;->W:Lcom/margelo/nitro/camera/PhotoOutputOptions;

    .line 9
    .line 10
    invoke-virtual {v2}, Lcom/margelo/nitro/camera/PhotoOutputOptions;->getQualityPrioritization()Lcom/margelo/nitro/camera/QualityPrioritization;

    .line 11
    .line 12
    .line 13
    move-result-object v3

    .line 14
    sget-object v4, Lq81;->a:[I

    .line 15
    .line 16
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 17
    .line 18
    .line 19
    move-result v3

    .line 20
    aget v3, v4, v3

    .line 21
    .line 22
    const/4 v4, 0x0

    .line 23
    const/4 v5, 0x1

    .line 24
    if-ne v3, v5, :cond_0

    .line 25
    .line 26
    move v3, v5

    .line 27
    goto :goto_0

    .line 28
    :cond_0
    move v3, v4

    .line 29
    :goto_0
    new-instance v6, Lb70;

    .line 30
    .line 31
    const/16 v7, 0xd

    .line 32
    .line 33
    invoke-direct {v6, v0, v7}, Lb70;-><init>(Ljava/lang/Object;B)V

    .line 34
    .line 35
    .line 36
    new-instance v7, Lde2;

    .line 37
    .line 38
    const/4 v8, 0x0

    .line 39
    invoke-direct {v7, v1, v8, v6, v3}, Lde2;-><init>(Lgw1;Lee2;Lb70;I)V

    .line 40
    .line 41
    .line 42
    new-instance v3, Lgb1;

    .line 43
    .line 44
    invoke-direct {v3, v5}, Lgb1;-><init>(B)V

    .line 45
    .line 46
    .line 47
    sget-object v6, Lrc1;->y:Lce;

    .line 48
    .line 49
    iget-object v9, v3, Lgb1;->X:Lcu1;

    .line 50
    .line 51
    invoke-virtual {v9, v6, v7}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 52
    .line 53
    .line 54
    iget-object v6, v0, Lv81;->Y:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 55
    .line 56
    invoke-static {v6}, Lpx3;->c(Lcom/margelo/nitro/camera/CameraOrientation;)I

    .line 57
    .line 58
    .line 59
    move-result v6

    .line 60
    sget-object v7, Lrc1;->r:Lce;

    .line 61
    .line 62
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 63
    .line 64
    .line 65
    move-result-object v6

    .line 66
    invoke-virtual {v9, v7, v6}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 67
    .line 68
    .line 69
    move-object/from16 v6, p2

    .line 70
    .line 71
    iget-object v6, v6, Ltu1;->e:Ljava/lang/Boolean;

    .line 72
    .line 73
    if-eqz v6, :cond_1

    .line 74
    .line 75
    invoke-virtual {v6}, Ljava/lang/Boolean;->booleanValue()Z

    .line 76
    .line 77
    .line 78
    move-result v6

    .line 79
    goto :goto_1

    .line 80
    :cond_1
    move v6, v4

    .line 81
    :goto_1
    invoke-virtual {v2}, Lcom/margelo/nitro/camera/PhotoOutputOptions;->getContainerFormat()Lcom/margelo/nitro/camera/TargetPhotoContainerFormat;

    .line 82
    .line 83
    .line 84
    move-result-object v7

    .line 85
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 86
    .line 87
    .line 88
    sget-object v10, Lbv2;->a:[I

    .line 89
    .line 90
    invoke-virtual {v7}, Ljava/lang/Enum;->ordinal()I

    .line 91
    .line 92
    .line 93
    move-result v11

    .line 94
    aget v10, v10, v11

    .line 95
    .line 96
    const/4 v11, 0x3

    .line 97
    const/4 v12, 0x2

    .line 98
    if-eq v10, v5, :cond_4

    .line 99
    .line 100
    if-eq v10, v12, :cond_3

    .line 101
    .line 102
    if-eq v10, v11, :cond_2

    .line 103
    .line 104
    const/4 v6, 0x4

    .line 105
    if-eq v10, v6, :cond_5

    .line 106
    .line 107
    invoke-static {v7}, Loy3;->c(Ljava/lang/Object;)V

    .line 108
    .line 109
    .line 110
    throw v8

    .line 111
    :cond_2
    move v6, v12

    .line 112
    goto :goto_2

    .line 113
    :cond_3
    const-string v0, "PhotoContainerFormat \"heic\" is not supported on this Device!"

    .line 114
    .line 115
    invoke-static {v0}, Lw41;->d(Ljava/lang/String;)V

    .line 116
    .line 117
    .line 118
    return-object v8

    .line 119
    :cond_4
    if-eqz v6, :cond_5

    .line 120
    .line 121
    move v6, v5

    .line 122
    goto :goto_2

    .line 123
    :cond_5
    move v6, v4

    .line 124
    :goto_2
    sget-object v7, Lbc1;->b0:Lce;

    .line 125
    .line 126
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 127
    .line 128
    .line 129
    move-result-object v10

    .line 130
    invoke-virtual {v9, v7, v10}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 131
    .line 132
    .line 133
    invoke-virtual {v2}, Lcom/margelo/nitro/camera/PhotoOutputOptions;->getQualityPrioritization()Lcom/margelo/nitro/camera/QualityPrioritization;

    .line 134
    .line 135
    .line 136
    move-result-object v7

    .line 137
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 138
    .line 139
    .line 140
    sget-object v10, Lx72;->a:[I

    .line 141
    .line 142
    invoke-virtual {v7}, Ljava/lang/Enum;->ordinal()I

    .line 143
    .line 144
    .line 145
    move-result v13

    .line 146
    aget v10, v10, v13

    .line 147
    .line 148
    if-eq v10, v5, :cond_8

    .line 149
    .line 150
    if-eq v10, v12, :cond_7

    .line 151
    .line 152
    if-ne v10, v11, :cond_6

    .line 153
    .line 154
    move v7, v4

    .line 155
    goto :goto_3

    .line 156
    :cond_6
    invoke-static {v7}, Loy3;->c(Ljava/lang/Object;)V

    .line 157
    .line 158
    .line 159
    throw v8

    .line 160
    :cond_7
    move v7, v5

    .line 161
    goto :goto_3

    .line 162
    :cond_8
    move v7, v12

    .line 163
    :goto_3
    sget-object v10, Lbc1;->X:Lce;

    .line 164
    .line 165
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 166
    .line 167
    .line 168
    move-result-object v7

    .line 169
    invoke-virtual {v9, v10, v7}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 170
    .line 171
    .line 172
    invoke-virtual {v2}, Lcom/margelo/nitro/camera/PhotoOutputOptions;->getPreviewImageTargetSize()Lcom/margelo/nitro/camera/Size;

    .line 173
    .line 174
    .line 175
    move-result-object v7

    .line 176
    if-eqz v7, :cond_9

    .line 177
    .line 178
    sget-object v7, Lbc1;->i0:Lce;

    .line 179
    .line 180
    sget-object v10, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 181
    .line 182
    invoke-virtual {v9, v7, v10}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 183
    .line 184
    .line 185
    invoke-virtual {v2}, Lcom/margelo/nitro/camera/PhotoOutputOptions;->getPreviewImageTargetSize()Lcom/margelo/nitro/camera/Size;

    .line 186
    .line 187
    .line 188
    move-result-object v7

    .line 189
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 190
    .line 191
    .line 192
    new-instance v10, Lee2;

    .line 193
    .line 194
    new-instance v11, Landroid/util/Size;

    .line 195
    .line 196
    invoke-virtual {v7}, Lcom/margelo/nitro/camera/Size;->getWidth()D

    .line 197
    .line 198
    .line 199
    move-result-wide v13

    .line 200
    double-to-int v13, v13

    .line 201
    invoke-virtual {v7}, Lcom/margelo/nitro/camera/Size;->getHeight()D

    .line 202
    .line 203
    .line 204
    move-result-wide v14

    .line 205
    double-to-int v7, v14

    .line 206
    invoke-direct {v11, v13, v7}, Landroid/util/Size;-><init>(II)V

    .line 207
    .line 208
    .line 209
    invoke-direct {v10, v11}, Lee2;-><init>(Landroid/util/Size;)V

    .line 210
    .line 211
    .line 212
    new-instance v7, Lde2;

    .line 213
    .line 214
    invoke-direct {v7, v1, v10, v8, v4}, Lde2;-><init>(Lgw1;Lee2;Lb70;I)V

    .line 215
    .line 216
    .line 217
    sget-object v1, Lbc1;->h0:Lce;

    .line 218
    .line 219
    invoke-virtual {v9, v1, v7}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 220
    .line 221
    .line 222
    :cond_9
    if-eqz v6, :cond_a

    .line 223
    .line 224
    if-ne v6, v5, :cond_c

    .line 225
    .line 226
    :cond_a
    invoke-virtual {v2}, Lcom/margelo/nitro/camera/PhotoOutputOptions;->getQuality()D

    .line 227
    .line 228
    .line 229
    move-result-wide v6

    .line 230
    const-wide/16 v10, 0x0

    .line 231
    .line 232
    cmpg-double v1, v10, v6

    .line 233
    .line 234
    if-gtz v1, :cond_d

    .line 235
    .line 236
    const-wide/high16 v10, 0x3ff0000000000000L    # 1.0

    .line 237
    .line 238
    cmpg-double v1, v6, v10

    .line 239
    .line 240
    if-gtz v1, :cond_d

    .line 241
    .line 242
    invoke-virtual {v2}, Lcom/margelo/nitro/camera/PhotoOutputOptions;->getQuality()D

    .line 243
    .line 244
    .line 245
    move-result-wide v1

    .line 246
    const-wide/high16 v6, 0x4059000000000000L    # 100.0

    .line 247
    .line 248
    mul-double/2addr v1, v6

    .line 249
    invoke-static {v1, v2}, Lhj3;->a(D)I

    .line 250
    .line 251
    .line 252
    move-result v1

    .line 253
    if-ge v1, v5, :cond_b

    .line 254
    .line 255
    move v1, v5

    .line 256
    :cond_b
    const/16 v2, 0x64

    .line 257
    .line 258
    const-string v4, "jpegQuality"

    .line 259
    .line 260
    invoke-static {v1, v5, v2, v4}, Lsv3;->c(IIILjava/lang/String;)V

    .line 261
    .line 262
    .line 263
    sget-object v2, Lbc1;->f0:Lce;

    .line 264
    .line 265
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 266
    .line 267
    .line 268
    move-result-object v1

    .line 269
    invoke-virtual {v9, v2, v1}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 270
    .line 271
    .line 272
    :cond_c
    invoke-virtual {v3}, Lgb1;->c()Lac1;

    .line 273
    .line 274
    .line 275
    move-result-object v1

    .line 276
    new-instance v2, Luu1;

    .line 277
    .line 278
    new-instance v3, Ls61;

    .line 279
    .line 280
    move-object/from16 v4, p1

    .line 281
    .line 282
    invoke-direct {v3, v0, v1, v4, v12}, Ls61;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 283
    .line 284
    .line 285
    invoke-direct {v2, v1, v3}, Luu1;-><init>(Lk23;Lsy0;)V

    .line 286
    .line 287
    .line 288
    return-object v2

    .line 289
    :cond_d
    invoke-virtual {v2}, Lcom/margelo/nitro/camera/PhotoOutputOptions;->getQuality()D

    .line 290
    .line 291
    .line 292
    move-result-wide v0

    .line 293
    new-instance v2, Ljava/lang/StringBuilder;

    .line 294
    .line 295
    const-string v3, "Photo `quality` is not within 0.0 to 1.0 range! (Received: "

    .line 296
    .line 297
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 298
    .line 299
    .line 300
    invoke-virtual {v2, v0, v1}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 301
    .line 302
    .line 303
    const-string v0, ")"

    .line 304
    .line 305
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 306
    .line 307
    .line 308
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 309
    .line 310
    .line 311
    move-result-object v0

    .line 312
    new-instance v1, Ljava/lang/IllegalArgumentException;

    .line 313
    .line 314
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 315
    .line 316
    .line 317
    move-result-object v0

    .line 318
    invoke-direct {v1, v0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 319
    .line 320
    .line 321
    throw v1
.end method

.method public final getCurrentResolution()Lcom/margelo/nitro/camera/Size;
    .locals 0

    .line 1
    iget-object p0, p0, Lv81;->Z:Lac1;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Lac1;->k()Lnu0;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast p0, Lkf;

    .line 14
    .line 15
    iget-object p0, p0, Lkf;->a:Landroid/util/Size;

    .line 16
    .line 17
    invoke-static {p0}, Lnx3;->d(Landroid/util/Size;)Lcom/margelo/nitro/camera/Size;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0

    .line 22
    :cond_0
    const/4 p0, 0x0

    .line 23
    return-object p0
.end method

.method public final getMediaType()Lcom/margelo/nitro/camera/MediaType;
    .locals 0

    .line 1
    iget-object p0, p0, Lv81;->X:Lcom/margelo/nitro/camera/MediaType;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOutputOrientation()Lcom/margelo/nitro/camera/CameraOrientation;
    .locals 0

    .line 1
    iget-object p0, p0, Lv81;->Y:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSupportsCameraCalibrationDataDelivery()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final getSupportsDepthDataDelivery()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final l()Z
    .locals 4

    .line 1
    iget-object v0, p0, Lv81;->Z:Lac1;

    .line 2
    .line 3
    if-eqz v0, :cond_2

    .line 4
    .line 5
    invoke-virtual {v0}, Lk23;->e()Lgt;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    if-eqz v0, :cond_2

    .line 10
    .line 11
    iget-object p0, p0, Lv81;->b0:Lcom/margelo/nitro/camera/MirrorMode;

    .line 12
    .line 13
    sget-object v1, Lq81;->b:[I

    .line 14
    .line 15
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 16
    .line 17
    .line 18
    move-result v2

    .line 19
    aget v1, v1, v2

    .line 20
    .line 21
    const/4 v2, 0x1

    .line 22
    if-eq v1, v2, :cond_1

    .line 23
    .line 24
    const/4 v3, 0x2

    .line 25
    if-eq v1, v3, :cond_2

    .line 26
    .line 27
    const/4 v3, 0x3

    .line 28
    if-ne v1, v3, :cond_0

    .line 29
    .line 30
    invoke-interface {v0}, Lgt;->a()Lzs;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    invoke-interface {p0}, Lzs;->W()I

    .line 35
    .line 36
    .line 37
    move-result p0

    .line 38
    if-nez p0, :cond_2

    .line 39
    .line 40
    goto :goto_0

    .line 41
    :cond_0
    invoke-static {p0}, Loy3;->c(Ljava/lang/Object;)V

    .line 42
    .line 43
    .line 44
    const/4 p0, 0x0

    .line 45
    throw p0

    .line 46
    :cond_1
    :goto_0
    return v2

    .line 47
    :cond_2
    const/4 p0, 0x0

    .line 48
    return p0
.end method

.method public final prepareSettings([Lcom/margelo/nitro/camera/CapturePhotoSettings;)Lcom/margelo/nitro/core/Promise;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object p0, Lcom/margelo/nitro/core/Promise;->Companion:Lv62;

    .line 5
    .line 6
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    new-instance p0, Lcom/margelo/nitro/core/Promise;

    .line 13
    .line 14
    invoke-direct {p0}, Lcom/margelo/nitro/core/Promise;-><init>()V

    .line 15
    .line 16
    .line 17
    sget-object p1, Ln13;->a:Ln13;

    .line 18
    .line 19
    invoke-virtual {p0, p1}, Lcom/margelo/nitro/core/Promise;->resolve(Ljava/lang/Object;)V

    .line 20
    .line 21
    .line 22
    return-object p0
.end method

.method public final setOutputOrientation(Lcom/margelo/nitro/camera/CameraOrientation;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lv81;->Y:Lcom/margelo/nitro/camera/CameraOrientation;

    .line 5
    .line 6
    iget-object p0, p0, Lv81;->Z:Lac1;

    .line 7
    .line 8
    if-eqz p0, :cond_0

    .line 9
    .line 10
    invoke-static {p1}, Lpx3;->c(Lcom/margelo/nitro/camera/CameraOrientation;)I

    .line 11
    .line 12
    .line 13
    move-result p1

    .line 14
    invoke-virtual {p0, p1}, Lac1;->O(I)V

    .line 15
    .line 16
    .line 17
    :cond_0
    return-void
.end method
