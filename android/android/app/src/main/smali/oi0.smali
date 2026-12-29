.class public final Loi0;
.super Lyz1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public n:I

.field public o:I

.field public final p:Lmj3;

.field public final q:Lmj3;

.field public final r:[F


# direct methods
.method public constructor <init>(Lmj3;Lmj3;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Lyz1;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, -0x1

    .line 5
    iput v0, p0, Loi0;->n:I

    .line 6
    .line 7
    iput v0, p0, Loi0;->o:I

    .line 8
    .line 9
    const/4 v0, 0x4

    .line 10
    new-array v0, v0, [F

    .line 11
    .line 12
    iput-object v0, p0, Loi0;->r:[F

    .line 13
    .line 14
    iput-object p1, p0, Loi0;->p:Lmj3;

    .line 15
    .line 16
    iput-object p2, p0, Loi0;->q:Lmj3;

    .line 17
    .line 18
    return-void
.end method


# virtual methods
.method public final l(JLandroid/view/Surface;Lxs2;Landroid/graphics/SurfaceTexture;Landroid/graphics/SurfaceTexture;)V
    .locals 9

    .line 1
    iget-object v0, p0, Lyz1;->a:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    invoke-static {v0, v1}, Ld01;->d(Ljava/util/concurrent/atomic/AtomicBoolean;Z)V

    .line 5
    .line 6
    .line 7
    iget-object v0, p0, Lyz1;->c:Ljava/lang/Thread;

    .line 8
    .line 9
    invoke-static {v0}, Ld01;->c(Ljava/lang/Thread;)V

    .line 10
    .line 11
    .line 12
    iget-object v0, p0, Lyz1;->b:Ljava/util/HashMap;

    .line 13
    .line 14
    invoke-virtual {v0, p3}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    const-string v2, "The surface is not registered."

    .line 19
    .line 20
    invoke-static {v2, v1}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {v0, p3}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object v1

    .line 27
    check-cast v1, Laf;

    .line 28
    .line 29
    invoke-static {v1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    sget-object v2, Ld01;->e:Laf;

    .line 33
    .line 34
    if-ne v1, v2, :cond_0

    .line 35
    .line 36
    invoke-virtual {p0, p3}, Lyz1;->b(Landroid/view/Surface;)Laf;

    .line 37
    .line 38
    .line 39
    move-result-object v1

    .line 40
    if-eqz v1, :cond_2

    .line 41
    .line 42
    invoke-virtual {v0, p3, v1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    :cond_0
    move-object v3, v1

    .line 46
    iget-object v0, v3, Laf;->a:Landroid/opengl/EGLSurface;

    .line 47
    .line 48
    iget-object v1, p0, Lyz1;->i:Landroid/view/Surface;

    .line 49
    .line 50
    if-eq p3, v1, :cond_1

    .line 51
    .line 52
    invoke-virtual {p0, v0}, Lyz1;->f(Landroid/opengl/EGLSurface;)V

    .line 53
    .line 54
    .line 55
    iput-object p3, p0, Lyz1;->i:Landroid/view/Surface;

    .line 56
    .line 57
    :cond_1
    const/high16 v1, 0x3f800000    # 1.0f

    .line 58
    .line 59
    const/4 v2, 0x0

    .line 60
    invoke-static {v2, v2, v2, v1}, Landroid/opengl/GLES20;->glClearColor(FFFF)V

    .line 61
    .line 62
    .line 63
    const/16 v1, 0x4000

    .line 64
    .line 65
    invoke-static {v1}, Landroid/opengl/GLES20;->glClear(I)V

    .line 66
    .line 67
    .line 68
    iget-object v6, p0, Loi0;->p:Lmj3;

    .line 69
    .line 70
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 71
    .line 72
    .line 73
    iget-object v1, p0, Loi0;->q:Lmj3;

    .line 74
    .line 75
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 76
    .line 77
    .line 78
    iget v7, p0, Loi0;->n:I

    .line 79
    .line 80
    const/4 v8, 0x1

    .line 81
    move-object v2, p0

    .line 82
    move-object v4, p4

    .line 83
    move-object v5, p5

    .line 84
    invoke-virtual/range {v2 .. v8}, Loi0;->m(Laf;Lxs2;Landroid/graphics/SurfaceTexture;Lmj3;IZ)V

    .line 85
    .line 86
    .line 87
    iget v7, v2, Loi0;->o:I

    .line 88
    .line 89
    const/4 v8, 0x0

    .line 90
    iget-object v6, v2, Loi0;->q:Lmj3;

    .line 91
    .line 92
    move-object v5, p6

    .line 93
    invoke-virtual/range {v2 .. v8}, Loi0;->m(Laf;Lxs2;Landroid/graphics/SurfaceTexture;Lmj3;IZ)V

    .line 94
    .line 95
    .line 96
    iget-object p0, v2, Lyz1;->d:Landroid/opengl/EGLDisplay;

    .line 97
    .line 98
    invoke-static {p0, v0, p1, p2}, Landroid/opengl/EGLExt;->eglPresentationTimeANDROID(Landroid/opengl/EGLDisplay;Landroid/opengl/EGLSurface;J)Z

    .line 99
    .line 100
    .line 101
    iget-object p0, v2, Lyz1;->d:Landroid/opengl/EGLDisplay;

    .line 102
    .line 103
    invoke-static {p0, v0}, Landroid/opengl/EGL14;->eglSwapBuffers(Landroid/opengl/EGLDisplay;Landroid/opengl/EGLSurface;)Z

    .line 104
    .line 105
    .line 106
    move-result p0

    .line 107
    if-nez p0, :cond_2

    .line 108
    .line 109
    new-instance p0, Ljava/lang/StringBuilder;

    .line 110
    .line 111
    const-string p1, "Failed to swap buffers with EGL error: 0x"

    .line 112
    .line 113
    invoke-direct {p0, p1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 114
    .line 115
    .line 116
    invoke-static {}, Landroid/opengl/EGL14;->eglGetError()I

    .line 117
    .line 118
    .line 119
    move-result p1

    .line 120
    invoke-static {p1}, Ljava/lang/Integer;->toHexString(I)Ljava/lang/String;

    .line 121
    .line 122
    .line 123
    move-result-object p1

    .line 124
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 125
    .line 126
    .line 127
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 128
    .line 129
    .line 130
    move-result-object p0

    .line 131
    const-string p1, "DualOpenGlRenderer"

    .line 132
    .line 133
    invoke-static {p1, p0}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 134
    .line 135
    .line 136
    const/4 p0, 0x0

    .line 137
    invoke-virtual {v2, p3, p0}, Lyz1;->i(Landroid/view/Surface;Z)V

    .line 138
    .line 139
    .line 140
    :cond_2
    return-void
.end method

.method public final m(Laf;Lxs2;Landroid/graphics/SurfaceTexture;Lmj3;IZ)V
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
    move-object/from16 v3, p4

    .line 8
    .line 9
    move/from16 v4, p5

    .line 10
    .line 11
    invoke-virtual {v0, v4}, Lyz1;->k(I)V

    .line 12
    .line 13
    .line 14
    iget v4, v1, Laf;->b:I

    .line 15
    .line 16
    iget v1, v1, Laf;->c:I

    .line 17
    .line 18
    const/4 v5, 0x0

    .line 19
    invoke-static {v5, v5, v4, v1}, Landroid/opengl/GLES20;->glViewport(IIII)V

    .line 20
    .line 21
    .line 22
    invoke-static {v5, v5, v4, v1}, Landroid/opengl/GLES20;->glScissor(IIII)V

    .line 23
    .line 24
    .line 25
    const/16 v6, 0x10

    .line 26
    .line 27
    new-array v9, v6, [F

    .line 28
    .line 29
    move-object/from16 v7, p3

    .line 30
    .line 31
    invoke-virtual {v7, v9}, Landroid/graphics/SurfaceTexture;->getTransformMatrix([F)V

    .line 32
    .line 33
    .line 34
    new-array v7, v6, [F

    .line 35
    .line 36
    if-eqz p6, :cond_0

    .line 37
    .line 38
    iget-object v2, v2, Lxs2;->a0:[F

    .line 39
    .line 40
    :goto_0
    move-object v11, v2

    .line 41
    goto :goto_1

    .line 42
    :cond_0
    iget-object v2, v2, Lxs2;->b0:[F

    .line 43
    .line 44
    goto :goto_0

    .line 45
    :goto_1
    const/4 v12, 0x0

    .line 46
    const/4 v8, 0x0

    .line 47
    const/4 v10, 0x0

    .line 48
    invoke-static/range {v7 .. v12}, Landroid/opengl/Matrix;->multiplyMM([FI[FI[FI)V

    .line 49
    .line 50
    .line 51
    iget-object v2, v0, Lyz1;->k:Lb01;

    .line 52
    .line 53
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 54
    .line 55
    .line 56
    iget-boolean v8, v2, Lb01;->i:Z

    .line 57
    .line 58
    instance-of v9, v2, Lc01;

    .line 59
    .line 60
    const-string v10, "glUniformMatrix4fv"

    .line 61
    .line 62
    const/4 v11, 0x1

    .line 63
    if-eqz v9, :cond_1

    .line 64
    .line 65
    move-object v9, v2

    .line 66
    check-cast v9, Lc01;

    .line 67
    .line 68
    iget v9, v9, Lc01;->k:I

    .line 69
    .line 70
    invoke-static {v9, v11, v5, v7, v5}, Landroid/opengl/GLES20;->glUniformMatrix4fv(IIZ[FI)V

    .line 71
    .line 72
    .line 73
    invoke-static {v10}, Ld01;->b(Ljava/lang/String;)V

    .line 74
    .line 75
    .line 76
    :cond_1
    new-instance v7, Landroid/util/Size;

    .line 77
    .line 78
    int-to-float v9, v4

    .line 79
    iget-object v12, v3, Lmj3;->Y:Ljava/lang/Object;

    .line 80
    .line 81
    check-cast v12, Lj12;

    .line 82
    .line 83
    iget-object v13, v12, Lj12;->a:Ljava/lang/Object;

    .line 84
    .line 85
    iget-object v14, v12, Lj12;->b:Ljava/lang/Object;

    .line 86
    .line 87
    iget-object v12, v12, Lj12;->a:Ljava/lang/Object;

    .line 88
    .line 89
    check-cast v12, Ljava/lang/Float;

    .line 90
    .line 91
    invoke-virtual {v12}, Ljava/lang/Float;->floatValue()F

    .line 92
    .line 93
    .line 94
    move-result v12

    .line 95
    mul-float/2addr v12, v9

    .line 96
    float-to-int v9, v12

    .line 97
    int-to-float v12, v1

    .line 98
    move-object v15, v14

    .line 99
    check-cast v15, Ljava/lang/Float;

    .line 100
    .line 101
    invoke-virtual {v15}, Ljava/lang/Float;->floatValue()F

    .line 102
    .line 103
    .line 104
    move-result v15

    .line 105
    mul-float/2addr v15, v12

    .line 106
    float-to-int v12, v15

    .line 107
    invoke-direct {v7, v9, v12}, Landroid/util/Size;-><init>(II)V

    .line 108
    .line 109
    .line 110
    new-instance v9, Landroid/util/Size;

    .line 111
    .line 112
    invoke-direct {v9, v4, v1}, Landroid/util/Size;-><init>(II)V

    .line 113
    .line 114
    .line 115
    new-array v1, v6, [F

    .line 116
    .line 117
    invoke-static {v1, v5}, Landroid/opengl/Matrix;->setIdentityM([FI)V

    .line 118
    .line 119
    .line 120
    new-array v4, v6, [F

    .line 121
    .line 122
    invoke-static {v4, v5}, Landroid/opengl/Matrix;->setIdentityM([FI)V

    .line 123
    .line 124
    .line 125
    new-array v6, v6, [F

    .line 126
    .line 127
    invoke-static {v6, v5}, Landroid/opengl/Matrix;->setIdentityM([FI)V

    .line 128
    .line 129
    .line 130
    invoke-virtual {v7}, Landroid/util/Size;->getWidth()I

    .line 131
    .line 132
    .line 133
    move-result v12

    .line 134
    int-to-float v12, v12

    .line 135
    invoke-virtual {v9}, Landroid/util/Size;->getWidth()I

    .line 136
    .line 137
    .line 138
    move-result v15

    .line 139
    int-to-float v15, v15

    .line 140
    div-float/2addr v12, v15

    .line 141
    invoke-virtual {v7}, Landroid/util/Size;->getHeight()I

    .line 142
    .line 143
    .line 144
    move-result v7

    .line 145
    int-to-float v7, v7

    .line 146
    invoke-virtual {v9}, Landroid/util/Size;->getHeight()I

    .line 147
    .line 148
    .line 149
    move-result v9

    .line 150
    int-to-float v9, v9

    .line 151
    div-float/2addr v7, v9

    .line 152
    const/high16 v9, 0x3f800000    # 1.0f

    .line 153
    .line 154
    invoke-static {v1, v5, v12, v7, v9}, Landroid/opengl/Matrix;->scaleM([FIFFF)V

    .line 155
    .line 156
    .line 157
    iget-object v3, v3, Lmj3;->X:Ljava/lang/Object;

    .line 158
    .line 159
    check-cast v3, Lj12;

    .line 160
    .line 161
    move-object v7, v13

    .line 162
    check-cast v7, Ljava/lang/Float;

    .line 163
    .line 164
    invoke-virtual {v7}, Ljava/lang/Float;->floatValue()F

    .line 165
    .line 166
    .line 167
    move-result v7

    .line 168
    const/4 v12, 0x0

    .line 169
    cmpl-float v7, v7, v12

    .line 170
    .line 171
    if-nez v7, :cond_2

    .line 172
    .line 173
    move-object v7, v14

    .line 174
    check-cast v7, Ljava/lang/Float;

    .line 175
    .line 176
    invoke-virtual {v7}, Ljava/lang/Float;->floatValue()F

    .line 177
    .line 178
    .line 179
    move-result v7

    .line 180
    cmpl-float v7, v7, v12

    .line 181
    .line 182
    if-eqz v7, :cond_3

    .line 183
    .line 184
    :cond_2
    iget-object v7, v3, Lj12;->a:Ljava/lang/Object;

    .line 185
    .line 186
    check-cast v7, Ljava/lang/Float;

    .line 187
    .line 188
    invoke-virtual {v7}, Ljava/lang/Float;->floatValue()F

    .line 189
    .line 190
    .line 191
    move-result v7

    .line 192
    check-cast v13, Ljava/lang/Float;

    .line 193
    .line 194
    invoke-virtual {v13}, Ljava/lang/Float;->floatValue()F

    .line 195
    .line 196
    .line 197
    move-result v13

    .line 198
    div-float/2addr v7, v13

    .line 199
    iget-object v3, v3, Lj12;->b:Ljava/lang/Object;

    .line 200
    .line 201
    check-cast v3, Ljava/lang/Float;

    .line 202
    .line 203
    invoke-virtual {v3}, Ljava/lang/Float;->floatValue()F

    .line 204
    .line 205
    .line 206
    move-result v3

    .line 207
    check-cast v14, Ljava/lang/Float;

    .line 208
    .line 209
    invoke-virtual {v14}, Ljava/lang/Float;->floatValue()F

    .line 210
    .line 211
    .line 212
    move-result v13

    .line 213
    div-float/2addr v3, v13

    .line 214
    invoke-static {v4, v5, v7, v3, v12}, Landroid/opengl/Matrix;->translateM([FIFFF)V

    .line 215
    .line 216
    .line 217
    :cond_3
    const/4 v3, 0x0

    .line 218
    const/4 v7, 0x0

    .line 219
    const/4 v13, 0x0

    .line 220
    move-object/from16 p3, v1

    .line 221
    .line 222
    move/from16 p4, v3

    .line 223
    .line 224
    move-object/from16 p5, v4

    .line 225
    .line 226
    move-object/from16 p1, v6

    .line 227
    .line 228
    move/from16 p6, v7

    .line 229
    .line 230
    move/from16 p2, v13

    .line 231
    .line 232
    invoke-static/range {p1 .. p6}, Landroid/opengl/Matrix;->multiplyMM([FI[FI[FI)V

    .line 233
    .line 234
    .line 235
    move-object/from16 v1, p1

    .line 236
    .line 237
    iget v3, v2, Lb01;->b:I

    .line 238
    .line 239
    invoke-static {v3, v11, v5, v1, v5}, Landroid/opengl/GLES20;->glUniformMatrix4fv(IIZ[FI)V

    .line 240
    .line 241
    .line 242
    invoke-static {v10}, Ld01;->b(Ljava/lang/String;)V

    .line 243
    .line 244
    .line 245
    iget v1, v2, Lb01;->c:I

    .line 246
    .line 247
    invoke-static {v1, v9}, Landroid/opengl/GLES20;->glUniform1f(IF)V

    .line 248
    .line 249
    .line 250
    const-string v1, "glUniform1f"

    .line 251
    .line 252
    invoke-static {v1}, Ld01;->b(Ljava/lang/String;)V

    .line 253
    .line 254
    .line 255
    if-eqz v8, :cond_4

    .line 256
    .line 257
    iget v3, v2, Lb01;->d:I

    .line 258
    .line 259
    invoke-static {v3, v12}, Landroid/opengl/GLES20;->glUniform1f(IF)V

    .line 260
    .line 261
    .line 262
    invoke-static {v1}, Ld01;->b(Ljava/lang/String;)V

    .line 263
    .line 264
    .line 265
    iget v3, v2, Lb01;->e:I

    .line 266
    .line 267
    invoke-static {v3, v9}, Landroid/opengl/GLES20;->glUniform1f(IF)V

    .line 268
    .line 269
    .line 270
    invoke-static {v1}, Ld01;->b(Ljava/lang/String;)V

    .line 271
    .line 272
    .line 273
    :cond_4
    iget-object v0, v0, Loi0;->r:[F

    .line 274
    .line 275
    aput v9, v0, v5

    .line 276
    .line 277
    aput v9, v0, v11

    .line 278
    .line 279
    const/4 v3, 0x2

    .line 280
    aput v9, v0, v3

    .line 281
    .line 282
    const/4 v3, 0x3

    .line 283
    aput v9, v0, v3

    .line 284
    .line 285
    if-eqz v8, :cond_5

    .line 286
    .line 287
    iget v3, v2, Lb01;->f:I

    .line 288
    .line 289
    invoke-static {v3, v12}, Landroid/opengl/GLES20;->glUniform1f(IF)V

    .line 290
    .line 291
    .line 292
    invoke-static {v1}, Ld01;->b(Ljava/lang/String;)V

    .line 293
    .line 294
    .line 295
    iget v1, v2, Lb01;->g:I

    .line 296
    .line 297
    invoke-static {v1, v11, v0, v5}, Landroid/opengl/GLES20;->glUniform4fv(II[FI)V

    .line 298
    .line 299
    .line 300
    const-string v0, "glUniform4fv"

    .line 301
    .line 302
    invoke-static {v0}, Ld01;->b(Ljava/lang/String;)V

    .line 303
    .line 304
    .line 305
    :cond_5
    const/16 v0, 0xbe2

    .line 306
    .line 307
    invoke-static {v0}, Landroid/opengl/GLES20;->glEnable(I)V

    .line 308
    .line 309
    .line 310
    const/16 v1, 0x302

    .line 311
    .line 312
    const/16 v2, 0x303

    .line 313
    .line 314
    invoke-static {v1, v2, v11, v2}, Landroid/opengl/GLES20;->glBlendFuncSeparate(IIII)V

    .line 315
    .line 316
    .line 317
    const/4 v1, 0x5

    .line 318
    const/4 v2, 0x4

    .line 319
    invoke-static {v1, v5, v2}, Landroid/opengl/GLES20;->glDrawArrays(III)V

    .line 320
    .line 321
    .line 322
    const-string v1, "glDrawArrays"

    .line 323
    .line 324
    invoke-static {v1}, Ld01;->b(Ljava/lang/String;)V

    .line 325
    .line 326
    .line 327
    invoke-static {v0}, Landroid/opengl/GLES20;->glDisable(I)V

    .line 328
    .line 329
    .line 330
    return-void
.end method
