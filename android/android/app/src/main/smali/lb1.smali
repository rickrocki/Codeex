.class public abstract Llb1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lhd1;


# instance fields
.field public W:Leb1;

.field public volatile X:I

.field public volatile Y:I

.field public volatile Z:I

.field public volatile a0:Z

.field public volatile b0:Z

.field public c0:Ljava/util/concurrent/Executor;

.field public d0:Lbh2;

.field public e0:Landroid/media/ImageWriter;

.field public f0:Landroid/graphics/Rect;

.field public g0:Landroid/graphics/Rect;

.field public h0:Landroid/graphics/Matrix;

.field public i0:Landroid/graphics/Matrix;

.field public j0:Ljava/nio/ByteBuffer;

.field public k0:Ljava/nio/ByteBuffer;

.field public l0:Ljava/nio/ByteBuffer;

.field public m0:Ljava/nio/ByteBuffer;

.field public n0:Ljava/nio/ByteBuffer;

.field public o0:Ljava/nio/ByteBuffer;

.field public final p0:Ljava/lang/Object;

.field public q0:Z


# direct methods
.method public constructor <init>()V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x1

    .line 5
    iput v0, p0, Llb1;->Z:I

    .line 6
    .line 7
    new-instance v1, Landroid/graphics/Rect;

    .line 8
    .line 9
    invoke-direct {v1}, Landroid/graphics/Rect;-><init>()V

    .line 10
    .line 11
    .line 12
    iput-object v1, p0, Llb1;->f0:Landroid/graphics/Rect;

    .line 13
    .line 14
    new-instance v1, Landroid/graphics/Rect;

    .line 15
    .line 16
    invoke-direct {v1}, Landroid/graphics/Rect;-><init>()V

    .line 17
    .line 18
    .line 19
    iput-object v1, p0, Llb1;->g0:Landroid/graphics/Rect;

    .line 20
    .line 21
    new-instance v1, Landroid/graphics/Matrix;

    .line 22
    .line 23
    invoke-direct {v1}, Landroid/graphics/Matrix;-><init>()V

    .line 24
    .line 25
    .line 26
    iput-object v1, p0, Llb1;->h0:Landroid/graphics/Matrix;

    .line 27
    .line 28
    new-instance v1, Landroid/graphics/Matrix;

    .line 29
    .line 30
    invoke-direct {v1}, Landroid/graphics/Matrix;-><init>()V

    .line 31
    .line 32
    .line 33
    iput-object v1, p0, Llb1;->i0:Landroid/graphics/Matrix;

    .line 34
    .line 35
    new-instance v1, Ljava/lang/Object;

    .line 36
    .line 37
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 38
    .line 39
    .line 40
    iput-object v1, p0, Llb1;->p0:Ljava/lang/Object;

    .line 41
    .line 42
    iput-boolean v0, p0, Llb1;->q0:Z

    .line 43
    .line 44
    return-void
.end method


# virtual methods
.method public a(Lid1;)Lcd1;
    .locals 0

    .line 1
    invoke-interface {p1}, Lid1;->z()Lcd1;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final b(Lid1;)V
    .locals 1

    .line 1
    :try_start_0
    invoke-virtual {p0, p1}, Llb1;->a(Lid1;)Lcd1;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    if-eqz p1, :cond_0

    .line 6
    .line 7
    invoke-virtual {p0, p1}, Llb1;->f(Lcd1;)V
    :try_end_0
    .catch Ljava/lang/IllegalStateException; {:try_start_0 .. :try_end_0} :catch_0

    .line 8
    .line 9
    .line 10
    :cond_0
    return-void

    .line 11
    :catch_0
    move-exception p0

    .line 12
    const-string p1, "ImageAnalysisAnalyzer"

    .line 13
    .line 14
    const-string v0, "Failed to acquire image."

    .line 15
    .line 16
    invoke-static {p1, v0, p0}, Lzi3;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method public final c(Lcd1;)Lom1;
    .locals 17

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v2, p1

    .line 4
    .line 5
    iget-boolean v0, v1, Llb1;->a0:Z

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    iget v0, v1, Llb1;->X:I

    .line 10
    .line 11
    move v8, v0

    .line 12
    goto :goto_0

    .line 13
    :cond_0
    const/4 v8, 0x0

    .line 14
    :goto_0
    iget-object v3, v1, Llb1;->p0:Ljava/lang/Object;

    .line 15
    .line 16
    monitor-enter v3

    .line 17
    :try_start_0
    iget-object v0, v1, Llb1;->c0:Ljava/util/concurrent/Executor;

    .line 18
    .line 19
    iget-object v10, v1, Llb1;->W:Leb1;

    .line 20
    .line 21
    iget-boolean v4, v1, Llb1;->a0:Z

    .line 22
    .line 23
    const/4 v11, 0x1

    .line 24
    if-eqz v4, :cond_1

    .line 25
    .line 26
    iget v4, v1, Llb1;->Y:I

    .line 27
    .line 28
    if-eq v8, v4, :cond_1

    .line 29
    .line 30
    move v12, v11

    .line 31
    goto :goto_1

    .line 32
    :cond_1
    const/4 v12, 0x0

    .line 33
    :goto_1
    if-eqz v12, :cond_2

    .line 34
    .line 35
    invoke-virtual {v1, v2, v8}, Llb1;->h(Lcd1;I)V

    .line 36
    .line 37
    .line 38
    :cond_2
    iget-boolean v4, v1, Llb1;->a0:Z

    .line 39
    .line 40
    const/4 v5, 0x3

    .line 41
    if-nez v4, :cond_3

    .line 42
    .line 43
    iget v4, v1, Llb1;->Z:I

    .line 44
    .line 45
    if-ne v4, v5, :cond_4

    .line 46
    .line 47
    :cond_3
    invoke-virtual/range {p0 .. p1}, Llb1;->e(Lcd1;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_3

    .line 48
    .line 49
    .line 50
    :cond_4
    move-object v4, v3

    .line 51
    :try_start_1
    iget-object v3, v1, Llb1;->d0:Lbh2;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_2

    .line 52
    .line 53
    move-object v6, v4

    .line 54
    :try_start_2
    iget-object v4, v1, Llb1;->e0:Landroid/media/ImageWriter;

    .line 55
    .line 56
    iget-object v7, v1, Llb1;->j0:Ljava/nio/ByteBuffer;

    .line 57
    .line 58
    move v13, v5

    .line 59
    iget-object v5, v1, Llb1;->k0:Ljava/nio/ByteBuffer;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 60
    .line 61
    move-object v14, v6

    .line 62
    :try_start_3
    iget-object v6, v1, Llb1;->l0:Ljava/nio/ByteBuffer;

    .line 63
    .line 64
    iget-object v15, v1, Llb1;->m0:Ljava/nio/ByteBuffer;

    .line 65
    .line 66
    move-object/from16 v16, v6

    .line 67
    .line 68
    iget-object v6, v1, Llb1;->n0:Ljava/nio/ByteBuffer;

    .line 69
    .line 70
    iget-object v9, v1, Llb1;->o0:Ljava/nio/ByteBuffer;

    .line 71
    .line 72
    monitor-exit v14
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_4

    .line 73
    if-eqz v10, :cond_e

    .line 74
    .line 75
    if-eqz v0, :cond_e

    .line 76
    .line 77
    iget-boolean v14, v1, Llb1;->q0:Z

    .line 78
    .line 79
    if-eqz v14, :cond_e

    .line 80
    .line 81
    iget v14, v1, Llb1;->Z:I

    .line 82
    .line 83
    if-eqz v3, :cond_7

    .line 84
    .line 85
    const/4 v6, 0x2

    .line 86
    if-ne v14, v6, :cond_5

    .line 87
    .line 88
    iget-boolean v4, v1, Llb1;->b0:Z

    .line 89
    .line 90
    invoke-static {v2, v3, v7, v8, v4}, Landroidx/camera/core/ImageProcessingUtil;->d(Lcd1;Lid1;Ljava/nio/ByteBuffer;IZ)Lpb1;

    .line 91
    .line 92
    .line 93
    move-result-object v3

    .line 94
    :goto_2
    move-object v2, v3

    .line 95
    goto :goto_3

    .line 96
    :cond_5
    iget v6, v1, Llb1;->Z:I

    .line 97
    .line 98
    if-ne v6, v11, :cond_9

    .line 99
    .line 100
    iget-boolean v6, v1, Llb1;->b0:Z

    .line 101
    .line 102
    if-eqz v6, :cond_6

    .line 103
    .line 104
    invoke-static {v2}, Landroidx/camera/core/ImageProcessingUtil;->a(Lcd1;)V

    .line 105
    .line 106
    .line 107
    :cond_6
    if-eqz v4, :cond_9

    .line 108
    .line 109
    if-eqz v5, :cond_9

    .line 110
    .line 111
    if-eqz v16, :cond_9

    .line 112
    .line 113
    if-eqz v15, :cond_9

    .line 114
    .line 115
    move-object v7, v15

    .line 116
    move-object/from16 v6, v16

    .line 117
    .line 118
    invoke-static/range {v2 .. v8}, Landroidx/camera/core/ImageProcessingUtil;->h(Lcd1;Lid1;Landroid/media/ImageWriter;Ljava/nio/ByteBuffer;Ljava/nio/ByteBuffer;Ljava/nio/ByteBuffer;I)Lpb1;

    .line 119
    .line 120
    .line 121
    move-result-object v3

    .line 122
    goto :goto_2

    .line 123
    :cond_7
    move-object v3, v5

    .line 124
    move-object v5, v15

    .line 125
    if-ne v14, v13, :cond_9

    .line 126
    .line 127
    iget-boolean v2, v1, Llb1;->b0:Z

    .line 128
    .line 129
    if-eqz v2, :cond_8

    .line 130
    .line 131
    invoke-static/range {p1 .. p1}, Landroidx/camera/core/ImageProcessingUtil;->a(Lcd1;)V

    .line 132
    .line 133
    .line 134
    :cond_8
    if-eqz v3, :cond_9

    .line 135
    .line 136
    if-eqz v16, :cond_9

    .line 137
    .line 138
    if-eqz v5, :cond_9

    .line 139
    .line 140
    if-eqz v6, :cond_9

    .line 141
    .line 142
    if-eqz v9, :cond_9

    .line 143
    .line 144
    move-object/from16 v2, p1

    .line 145
    .line 146
    move-object v7, v9

    .line 147
    move-object/from16 v4, v16

    .line 148
    .line 149
    invoke-static/range {v2 .. v8}, Landroidx/camera/core/ImageProcessingUtil;->i(Lcd1;Ljava/nio/ByteBuffer;Ljava/nio/ByteBuffer;Ljava/nio/ByteBuffer;Ljava/nio/ByteBuffer;Ljava/nio/ByteBuffer;I)Lpb1;

    .line 150
    .line 151
    .line 152
    move-result-object v3

    .line 153
    goto :goto_2

    .line 154
    :cond_9
    const/4 v2, 0x0

    .line 155
    :goto_3
    if-nez v2, :cond_a

    .line 156
    .line 157
    move v9, v11

    .line 158
    goto :goto_4

    .line 159
    :cond_a
    const/4 v9, 0x0

    .line 160
    :goto_4
    if-eqz v9, :cond_b

    .line 161
    .line 162
    move-object/from16 v5, p1

    .line 163
    .line 164
    goto :goto_5

    .line 165
    :cond_b
    move-object v5, v2

    .line 166
    :goto_5
    new-instance v6, Landroid/graphics/Rect;

    .line 167
    .line 168
    invoke-direct {v6}, Landroid/graphics/Rect;-><init>()V

    .line 169
    .line 170
    .line 171
    new-instance v4, Landroid/graphics/Matrix;

    .line 172
    .line 173
    invoke-direct {v4}, Landroid/graphics/Matrix;-><init>()V

    .line 174
    .line 175
    .line 176
    iget-object v2, v1, Llb1;->p0:Ljava/lang/Object;

    .line 177
    .line 178
    monitor-enter v2

    .line 179
    if-eqz v12, :cond_d

    .line 180
    .line 181
    if-eqz v9, :cond_c

    .line 182
    .line 183
    if-nez v8, :cond_d

    .line 184
    .line 185
    :cond_c
    :try_start_4
    invoke-interface/range {p1 .. p1}, Lcd1;->b()I

    .line 186
    .line 187
    .line 188
    move-result v3

    .line 189
    invoke-interface/range {p1 .. p1}, Lcd1;->a()I

    .line 190
    .line 191
    .line 192
    move-result v7

    .line 193
    invoke-interface {v5}, Lcd1;->b()I

    .line 194
    .line 195
    .line 196
    move-result v9

    .line 197
    invoke-interface {v5}, Lcd1;->a()I

    .line 198
    .line 199
    .line 200
    move-result v11

    .line 201
    invoke-virtual {v1, v3, v7, v9, v11}, Llb1;->g(IIII)V

    .line 202
    .line 203
    .line 204
    :cond_d
    iput v8, v1, Llb1;->Y:I

    .line 205
    .line 206
    iget-object v3, v1, Llb1;->g0:Landroid/graphics/Rect;

    .line 207
    .line 208
    invoke-virtual {v6, v3}, Landroid/graphics/Rect;->set(Landroid/graphics/Rect;)V

    .line 209
    .line 210
    .line 211
    iget-object v3, v1, Llb1;->i0:Landroid/graphics/Matrix;

    .line 212
    .line 213
    invoke-virtual {v4, v3}, Landroid/graphics/Matrix;->set(Landroid/graphics/Matrix;)V

    .line 214
    .line 215
    .line 216
    monitor-exit v2
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 217
    move-object v2, v0

    .line 218
    new-instance v0, Lkb1;

    .line 219
    .line 220
    move-object/from16 v3, p1

    .line 221
    .line 222
    move-object v7, v10

    .line 223
    invoke-direct/range {v0 .. v7}, Lkb1;-><init>(Llb1;Ljava/util/concurrent/Executor;Lcd1;Landroid/graphics/Matrix;Lcd1;Landroid/graphics/Rect;Leb1;)V

    .line 224
    .line 225
    .line 226
    invoke-static {v0}, Lkw3;->a(Ldn;)Lfn;

    .line 227
    .line 228
    .line 229
    move-result-object v0

    .line 230
    return-object v0

    .line 231
    :goto_6
    :try_start_5
    monitor-exit v2
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 232
    throw v0

    .line 233
    :catchall_0
    move-exception v0

    .line 234
    goto :goto_6

    .line 235
    :cond_e
    new-instance v0, Lb02;

    .line 236
    .line 237
    const-string v1, "No analyzer or executor currently set."

    .line 238
    .line 239
    invoke-direct {v0, v1}, Lb02;-><init>(Ljava/lang/String;)V

    .line 240
    .line 241
    .line 242
    new-instance v1, Lud1;

    .line 243
    .line 244
    invoke-direct {v1, v0, v11}, Lud1;-><init>(Ljava/lang/Object;B)V

    .line 245
    .line 246
    .line 247
    return-object v1

    .line 248
    :catchall_1
    move-exception v0

    .line 249
    move-object v14, v6

    .line 250
    goto :goto_7

    .line 251
    :catchall_2
    move-exception v0

    .line 252
    move-object v14, v4

    .line 253
    goto :goto_7

    .line 254
    :catchall_3
    move-exception v0

    .line 255
    move-object v14, v3

    .line 256
    :goto_7
    :try_start_6
    monitor-exit v14
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_4

    .line 257
    throw v0

    .line 258
    :catchall_4
    move-exception v0

    .line 259
    goto :goto_7
.end method

.method public d()V
    .locals 0

    .line 1
    return-void
.end method

.method public final e(Lcd1;)V
    .locals 5

    .line 1
    iget v0, p0, Llb1;->Z:I

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    const/4 v2, 0x3

    .line 5
    const/4 v3, 0x2

    .line 6
    if-eq v0, v1, :cond_0

    .line 7
    .line 8
    iget v0, p0, Llb1;->Z:I

    .line 9
    .line 10
    if-eq v0, v2, :cond_0

    .line 11
    .line 12
    iget v0, p0, Llb1;->Z:I

    .line 13
    .line 14
    if-ne v0, v3, :cond_6

    .line 15
    .line 16
    iget-object v0, p0, Llb1;->j0:Ljava/nio/ByteBuffer;

    .line 17
    .line 18
    if-nez v0, :cond_6

    .line 19
    .line 20
    invoke-interface {p1}, Lcd1;->b()I

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    invoke-interface {p1}, Lcd1;->a()I

    .line 25
    .line 26
    .line 27
    move-result p1

    .line 28
    mul-int/2addr p1, v0

    .line 29
    shl-int/2addr p1, v3

    .line 30
    invoke-static {p1}, Ljava/nio/ByteBuffer;->allocateDirect(I)Ljava/nio/ByteBuffer;

    .line 31
    .line 32
    .line 33
    move-result-object p1

    .line 34
    iput-object p1, p0, Llb1;->j0:Ljava/nio/ByteBuffer;

    .line 35
    .line 36
    return-void

    .line 37
    :cond_0
    iget-object v0, p0, Llb1;->k0:Ljava/nio/ByteBuffer;

    .line 38
    .line 39
    if-nez v0, :cond_1

    .line 40
    .line 41
    invoke-interface {p1}, Lcd1;->b()I

    .line 42
    .line 43
    .line 44
    move-result v0

    .line 45
    invoke-interface {p1}, Lcd1;->a()I

    .line 46
    .line 47
    .line 48
    move-result v1

    .line 49
    mul-int/2addr v1, v0

    .line 50
    invoke-static {v1}, Ljava/nio/ByteBuffer;->allocateDirect(I)Ljava/nio/ByteBuffer;

    .line 51
    .line 52
    .line 53
    move-result-object v0

    .line 54
    iput-object v0, p0, Llb1;->k0:Ljava/nio/ByteBuffer;

    .line 55
    .line 56
    :cond_1
    const/4 v1, 0x0

    .line 57
    invoke-virtual {v0, v1}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    .line 58
    .line 59
    .line 60
    iget-object v0, p0, Llb1;->l0:Ljava/nio/ByteBuffer;

    .line 61
    .line 62
    if-nez v0, :cond_2

    .line 63
    .line 64
    invoke-interface {p1}, Lcd1;->b()I

    .line 65
    .line 66
    .line 67
    move-result v0

    .line 68
    invoke-interface {p1}, Lcd1;->a()I

    .line 69
    .line 70
    .line 71
    move-result v4

    .line 72
    mul-int/2addr v4, v0

    .line 73
    div-int/lit8 v4, v4, 0x4

    .line 74
    .line 75
    invoke-static {v4}, Ljava/nio/ByteBuffer;->allocateDirect(I)Ljava/nio/ByteBuffer;

    .line 76
    .line 77
    .line 78
    move-result-object v0

    .line 79
    iput-object v0, p0, Llb1;->l0:Ljava/nio/ByteBuffer;

    .line 80
    .line 81
    :cond_2
    invoke-virtual {v0, v1}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    .line 82
    .line 83
    .line 84
    iget-object v0, p0, Llb1;->m0:Ljava/nio/ByteBuffer;

    .line 85
    .line 86
    if-nez v0, :cond_3

    .line 87
    .line 88
    invoke-interface {p1}, Lcd1;->b()I

    .line 89
    .line 90
    .line 91
    move-result v0

    .line 92
    invoke-interface {p1}, Lcd1;->a()I

    .line 93
    .line 94
    .line 95
    move-result v4

    .line 96
    mul-int/2addr v4, v0

    .line 97
    div-int/lit8 v4, v4, 0x4

    .line 98
    .line 99
    invoke-static {v4}, Ljava/nio/ByteBuffer;->allocateDirect(I)Ljava/nio/ByteBuffer;

    .line 100
    .line 101
    .line 102
    move-result-object v0

    .line 103
    iput-object v0, p0, Llb1;->m0:Ljava/nio/ByteBuffer;

    .line 104
    .line 105
    :cond_3
    invoke-virtual {v0, v1}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    .line 106
    .line 107
    .line 108
    iget v0, p0, Llb1;->Z:I

    .line 109
    .line 110
    if-ne v0, v2, :cond_6

    .line 111
    .line 112
    iget-object v0, p0, Llb1;->n0:Ljava/nio/ByteBuffer;

    .line 113
    .line 114
    if-nez v0, :cond_4

    .line 115
    .line 116
    invoke-interface {p1}, Lcd1;->b()I

    .line 117
    .line 118
    .line 119
    move-result v0

    .line 120
    invoke-interface {p1}, Lcd1;->a()I

    .line 121
    .line 122
    .line 123
    move-result v2

    .line 124
    mul-int/2addr v2, v0

    .line 125
    invoke-static {v2}, Ljava/nio/ByteBuffer;->allocateDirect(I)Ljava/nio/ByteBuffer;

    .line 126
    .line 127
    .line 128
    move-result-object v0

    .line 129
    iput-object v0, p0, Llb1;->n0:Ljava/nio/ByteBuffer;

    .line 130
    .line 131
    :cond_4
    invoke-virtual {v0, v1}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    .line 132
    .line 133
    .line 134
    iget-object v0, p0, Llb1;->o0:Ljava/nio/ByteBuffer;

    .line 135
    .line 136
    if-nez v0, :cond_5

    .line 137
    .line 138
    invoke-interface {p1}, Lcd1;->b()I

    .line 139
    .line 140
    .line 141
    move-result v0

    .line 142
    invoke-interface {p1}, Lcd1;->a()I

    .line 143
    .line 144
    .line 145
    move-result p1

    .line 146
    mul-int/2addr p1, v0

    .line 147
    div-int/2addr p1, v3

    .line 148
    invoke-static {p1}, Ljava/nio/ByteBuffer;->allocateDirect(I)Ljava/nio/ByteBuffer;

    .line 149
    .line 150
    .line 151
    move-result-object v0

    .line 152
    iput-object v0, p0, Llb1;->o0:Ljava/nio/ByteBuffer;

    .line 153
    .line 154
    :cond_5
    invoke-virtual {v0, v1}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    .line 155
    .line 156
    .line 157
    :cond_6
    return-void
.end method

.method public f(Lcd1;)V
    .locals 2

    .line 1
    invoke-virtual {p0, p1}, Llb1;->c(Lcd1;)Lom1;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    new-instance v0, La93;

    .line 6
    .line 7
    const/16 v1, 0x11

    .line 8
    .line 9
    invoke-direct {v0, p1, v1}, La93;-><init>(Ljava/lang/Object;B)V

    .line 10
    .line 11
    .line 12
    invoke-static {}, Lif0;->a()Lif0;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    invoke-static {p0, v0, p1}, Lxf2;->a(Lom1;Ltz0;Ljava/util/concurrent/Executor;)V

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method public final g(IIII)V
    .locals 4

    .line 1
    iget v0, p0, Llb1;->X:I

    .line 2
    .line 3
    new-instance v1, Landroid/graphics/Matrix;

    .line 4
    .line 5
    invoke-direct {v1}, Landroid/graphics/Matrix;-><init>()V

    .line 6
    .line 7
    .line 8
    if-lez v0, :cond_0

    .line 9
    .line 10
    new-instance v2, Landroid/graphics/RectF;

    .line 11
    .line 12
    int-to-float p1, p1

    .line 13
    int-to-float p2, p2

    .line 14
    const/4 v3, 0x0

    .line 15
    invoke-direct {v2, v3, v3, p1, p2}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 16
    .line 17
    .line 18
    sget-object p1, Lwy2;->a:Landroid/graphics/RectF;

    .line 19
    .line 20
    sget-object p2, Landroid/graphics/Matrix$ScaleToFit;->FILL:Landroid/graphics/Matrix$ScaleToFit;

    .line 21
    .line 22
    invoke-virtual {v1, v2, p1, p2}, Landroid/graphics/Matrix;->setRectToRect(Landroid/graphics/RectF;Landroid/graphics/RectF;Landroid/graphics/Matrix$ScaleToFit;)Z

    .line 23
    .line 24
    .line 25
    int-to-float v0, v0

    .line 26
    invoke-virtual {v1, v0}, Landroid/graphics/Matrix;->postRotate(F)Z

    .line 27
    .line 28
    .line 29
    new-instance v0, Landroid/graphics/RectF;

    .line 30
    .line 31
    int-to-float p3, p3

    .line 32
    int-to-float p4, p4

    .line 33
    invoke-direct {v0, v3, v3, p3, p4}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 34
    .line 35
    .line 36
    new-instance p3, Landroid/graphics/Matrix;

    .line 37
    .line 38
    invoke-direct {p3}, Landroid/graphics/Matrix;-><init>()V

    .line 39
    .line 40
    .line 41
    invoke-virtual {p3, p1, v0, p2}, Landroid/graphics/Matrix;->setRectToRect(Landroid/graphics/RectF;Landroid/graphics/RectF;Landroid/graphics/Matrix$ScaleToFit;)Z

    .line 42
    .line 43
    .line 44
    invoke-virtual {v1, p3}, Landroid/graphics/Matrix;->postConcat(Landroid/graphics/Matrix;)Z

    .line 45
    .line 46
    .line 47
    :cond_0
    iget-object p1, p0, Llb1;->f0:Landroid/graphics/Rect;

    .line 48
    .line 49
    new-instance p2, Landroid/graphics/RectF;

    .line 50
    .line 51
    invoke-direct {p2, p1}, Landroid/graphics/RectF;-><init>(Landroid/graphics/Rect;)V

    .line 52
    .line 53
    .line 54
    invoke-virtual {v1, p2}, Landroid/graphics/Matrix;->mapRect(Landroid/graphics/RectF;)Z

    .line 55
    .line 56
    .line 57
    new-instance p1, Landroid/graphics/Rect;

    .line 58
    .line 59
    invoke-direct {p1}, Landroid/graphics/Rect;-><init>()V

    .line 60
    .line 61
    .line 62
    invoke-virtual {p2, p1}, Landroid/graphics/RectF;->round(Landroid/graphics/Rect;)V

    .line 63
    .line 64
    .line 65
    iput-object p1, p0, Llb1;->g0:Landroid/graphics/Rect;

    .line 66
    .line 67
    iget-object p1, p0, Llb1;->i0:Landroid/graphics/Matrix;

    .line 68
    .line 69
    iget-object p0, p0, Llb1;->h0:Landroid/graphics/Matrix;

    .line 70
    .line 71
    invoke-virtual {p1, p0, v1}, Landroid/graphics/Matrix;->setConcat(Landroid/graphics/Matrix;Landroid/graphics/Matrix;)Z

    .line 72
    .line 73
    .line 74
    return-void
.end method

.method public final h(Lcd1;I)V
    .locals 8

    .line 1
    iget-object v0, p0, Llb1;->d0:Lbh2;

    .line 2
    .line 3
    if-eqz v0, :cond_2

    .line 4
    .line 5
    invoke-virtual {v0}, Lbh2;->c()V

    .line 6
    .line 7
    .line 8
    invoke-interface {p1}, Lcd1;->b()I

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    invoke-interface {p1}, Lcd1;->a()I

    .line 13
    .line 14
    .line 15
    move-result p1

    .line 16
    iget-object v1, p0, Llb1;->d0:Lbh2;

    .line 17
    .line 18
    invoke-virtual {v1}, Lbh2;->g()I

    .line 19
    .line 20
    .line 21
    move-result v4

    .line 22
    iget-object v1, p0, Llb1;->d0:Lbh2;

    .line 23
    .line 24
    invoke-virtual {v1}, Lbh2;->x()I

    .line 25
    .line 26
    .line 27
    move-result v5

    .line 28
    const/16 v1, 0x5a

    .line 29
    .line 30
    if-eq p2, v1, :cond_0

    .line 31
    .line 32
    const/16 v1, 0x10e

    .line 33
    .line 34
    if-eq p2, v1, :cond_0

    .line 35
    .line 36
    move v3, p1

    .line 37
    move v2, v0

    .line 38
    goto :goto_0

    .line 39
    :cond_0
    move v2, p1

    .line 40
    move v3, v0

    .line 41
    :goto_0
    new-instance p1, Lbh2;

    .line 42
    .line 43
    const-wide/16 v6, 0x0

    .line 44
    .line 45
    invoke-static/range {v2 .. v7}, Lzu1;->a(IIIIJ)Lw5;

    .line 46
    .line 47
    .line 48
    move-result-object p2

    .line 49
    invoke-direct {p1, p2}, Lbh2;-><init>(Lid1;)V

    .line 50
    .line 51
    .line 52
    iput-object p1, p0, Llb1;->d0:Lbh2;

    .line 53
    .line 54
    iget p1, p0, Llb1;->Z:I

    .line 55
    .line 56
    const/4 p2, 0x1

    .line 57
    if-ne p1, p2, :cond_2

    .line 58
    .line 59
    iget-object p1, p0, Llb1;->e0:Landroid/media/ImageWriter;

    .line 60
    .line 61
    if-eqz p1, :cond_1

    .line 62
    .line 63
    invoke-virtual {p1}, Landroid/media/ImageWriter;->close()V

    .line 64
    .line 65
    .line 66
    :cond_1
    iget-object p1, p0, Llb1;->d0:Lbh2;

    .line 67
    .line 68
    invoke-virtual {p1}, Lbh2;->getSurface()Landroid/view/Surface;

    .line 69
    .line 70
    .line 71
    move-result-object p1

    .line 72
    iget-object p2, p0, Llb1;->d0:Lbh2;

    .line 73
    .line 74
    invoke-virtual {p2}, Lbh2;->x()I

    .line 75
    .line 76
    .line 77
    move-result p2

    .line 78
    invoke-static {p1, p2}, Landroid/media/ImageWriter;->newInstance(Landroid/view/Surface;I)Landroid/media/ImageWriter;

    .line 79
    .line 80
    .line 81
    move-result-object p1

    .line 82
    iput-object p1, p0, Llb1;->e0:Landroid/media/ImageWriter;

    .line 83
    .line 84
    :cond_2
    return-void
.end method

.method public final i(Ljava/util/concurrent/Executor;Leb1;)V
    .locals 1

    .line 1
    if-nez p2, :cond_0

    .line 2
    .line 3
    invoke-virtual {p0}, Llb1;->d()V

    .line 4
    .line 5
    .line 6
    :cond_0
    iget-object v0, p0, Llb1;->p0:Ljava/lang/Object;

    .line 7
    .line 8
    monitor-enter v0

    .line 9
    :try_start_0
    iput-object p2, p0, Llb1;->W:Leb1;

    .line 10
    .line 11
    iput-object p1, p0, Llb1;->c0:Ljava/util/concurrent/Executor;

    .line 12
    .line 13
    monitor-exit v0

    .line 14
    return-void

    .line 15
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 16
    throw p0

    .line 17
    :catchall_0
    move-exception p0

    .line 18
    goto :goto_0
.end method

.method public final j(Landroid/graphics/Matrix;)V
    .locals 2

    .line 1
    iget-object v0, p0, Llb1;->p0:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iput-object p1, p0, Llb1;->h0:Landroid/graphics/Matrix;

    .line 5
    .line 6
    new-instance p1, Landroid/graphics/Matrix;

    .line 7
    .line 8
    iget-object v1, p0, Llb1;->h0:Landroid/graphics/Matrix;

    .line 9
    .line 10
    invoke-direct {p1, v1}, Landroid/graphics/Matrix;-><init>(Landroid/graphics/Matrix;)V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Llb1;->i0:Landroid/graphics/Matrix;

    .line 14
    .line 15
    monitor-exit v0

    .line 16
    return-void

    .line 17
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 18
    throw p0

    .line 19
    :catchall_0
    move-exception p0

    .line 20
    goto :goto_0
.end method

.method public final k(Landroid/graphics/Rect;)V
    .locals 2

    .line 1
    iget-object v0, p0, Llb1;->p0:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iput-object p1, p0, Llb1;->f0:Landroid/graphics/Rect;

    .line 5
    .line 6
    new-instance p1, Landroid/graphics/Rect;

    .line 7
    .line 8
    iget-object v1, p0, Llb1;->f0:Landroid/graphics/Rect;

    .line 9
    .line 10
    invoke-direct {p1, v1}, Landroid/graphics/Rect;-><init>(Landroid/graphics/Rect;)V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Llb1;->g0:Landroid/graphics/Rect;

    .line 14
    .line 15
    monitor-exit v0

    .line 16
    return-void

    .line 17
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 18
    throw p0

    .line 19
    :catchall_0
    move-exception p0

    .line 20
    goto :goto_0
.end method
