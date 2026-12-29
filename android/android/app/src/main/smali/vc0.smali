.class public final Lvc0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/graphics/SurfaceTexture$OnFrameAvailableListener;


# static fields
.field public static final k:Lra0;


# instance fields
.field public final a:Lyz1;

.field public final b:Landroid/os/HandlerThread;

.field public final c:Ly21;

.field public final d:Landroid/os/Handler;

.field public final e:Ljava/util/concurrent/atomic/AtomicBoolean;

.field public final f:[F

.field public final g:[F

.field public final h:Ljava/util/LinkedHashMap;

.field public i:Z

.field public final j:Ljava/util/ArrayList;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lra0;

    .line 2
    .line 3
    const/4 v1, 0x2

    .line 4
    invoke-direct {v0, v1}, Lra0;-><init>(B)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lvc0;->k:Lra0;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lzi0;)V
    .locals 3

    .line 1
    sget-object v0, Ljava/util/Collections;->EMPTY_MAP:Ljava/util/Map;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    new-instance v0, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 7
    .line 8
    const/4 v1, 0x0

    .line 9
    invoke-direct {v0, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 10
    .line 11
    .line 12
    iput-object v0, p0, Lvc0;->e:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 13
    .line 14
    const/16 v0, 0x10

    .line 15
    .line 16
    new-array v2, v0, [F

    .line 17
    .line 18
    iput-object v2, p0, Lvc0;->f:[F

    .line 19
    .line 20
    new-array v0, v0, [F

    .line 21
    .line 22
    iput-object v0, p0, Lvc0;->g:[F

    .line 23
    .line 24
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 25
    .line 26
    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 27
    .line 28
    .line 29
    iput-object v0, p0, Lvc0;->h:Ljava/util/LinkedHashMap;

    .line 30
    .line 31
    iput-boolean v1, p0, Lvc0;->i:Z

    .line 32
    .line 33
    new-instance v0, Ljava/util/ArrayList;

    .line 34
    .line 35
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 36
    .line 37
    .line 38
    iput-object v0, p0, Lvc0;->j:Ljava/util/ArrayList;

    .line 39
    .line 40
    new-instance v0, Landroid/os/HandlerThread;

    .line 41
    .line 42
    const-string v1, "CameraX-GL Thread"

    .line 43
    .line 44
    invoke-direct {v0, v1}, Landroid/os/HandlerThread;-><init>(Ljava/lang/String;)V

    .line 45
    .line 46
    .line 47
    iput-object v0, p0, Lvc0;->b:Landroid/os/HandlerThread;

    .line 48
    .line 49
    invoke-virtual {v0}, Ljava/lang/Thread;->start()V

    .line 50
    .line 51
    .line 52
    new-instance v1, Landroid/os/Handler;

    .line 53
    .line 54
    invoke-virtual {v0}, Landroid/os/HandlerThread;->getLooper()Landroid/os/Looper;

    .line 55
    .line 56
    .line 57
    move-result-object v0

    .line 58
    invoke-direct {v1, v0}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 59
    .line 60
    .line 61
    iput-object v1, p0, Lvc0;->d:Landroid/os/Handler;

    .line 62
    .line 63
    new-instance v0, Ly21;

    .line 64
    .line 65
    invoke-direct {v0, v1}, Ly21;-><init>(Landroid/os/Handler;)V

    .line 66
    .line 67
    .line 68
    iput-object v0, p0, Lvc0;->c:Ly21;

    .line 69
    .line 70
    new-instance v0, Lyz1;

    .line 71
    .line 72
    invoke-direct {v0}, Lyz1;-><init>()V

    .line 73
    .line 74
    .line 75
    iput-object v0, p0, Lvc0;->a:Lyz1;

    .line 76
    .line 77
    :try_start_0
    invoke-virtual {p0, p1}, Lvc0;->e(Lzi0;)V
    :try_end_0
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_0

    .line 78
    .line 79
    .line 80
    return-void

    .line 81
    :catch_0
    move-exception p1

    .line 82
    invoke-virtual {p0}, Lvc0;->f()V

    .line 83
    .line 84
    .line 85
    throw p1
.end method


# virtual methods
.method public final a()V
    .locals 8

    .line 1
    iget-boolean v0, p0, Lvc0;->i:Z

    .line 2
    .line 3
    if-eqz v0, :cond_3

    .line 4
    .line 5
    sget-object v0, Lvc0;->k:Lra0;

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/ThreadLocal;->get()Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    check-cast v0, Ljava/util/Map;

    .line 12
    .line 13
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    check-cast v0, Ljava/util/Map;

    .line 17
    .line 18
    invoke-interface {v0}, Ljava/util/Map;->isEmpty()Z

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    if-eqz v0, :cond_3

    .line 23
    .line 24
    iget-object v0, p0, Lvc0;->h:Ljava/util/LinkedHashMap;

    .line 25
    .line 26
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    .line 27
    .line 28
    .line 29
    move-result-object v1

    .line 30
    invoke-interface {v1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 31
    .line 32
    .line 33
    move-result-object v1

    .line 34
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 35
    .line 36
    .line 37
    move-result v2

    .line 38
    if-eqz v2, :cond_0

    .line 39
    .line 40
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object v2

    .line 44
    check-cast v2, Lxs2;

    .line 45
    .line 46
    invoke-virtual {v2}, Lxs2;->close()V

    .line 47
    .line 48
    .line 49
    goto :goto_0

    .line 50
    :cond_0
    iget-object v1, p0, Lvc0;->j:Ljava/util/ArrayList;

    .line 51
    .line 52
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 53
    .line 54
    .line 55
    move-result v2

    .line 56
    const/4 v3, 0x0

    .line 57
    move v4, v3

    .line 58
    :goto_1
    if-ge v4, v2, :cond_1

    .line 59
    .line 60
    invoke-virtual {v1, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    move-result-object v5

    .line 64
    add-int/lit8 v4, v4, 0x1

    .line 65
    .line 66
    check-cast v5, Lee;

    .line 67
    .line 68
    iget-object v5, v5, Lee;->c:Lcn;

    .line 69
    .line 70
    new-instance v6, Ljava/lang/Exception;

    .line 71
    .line 72
    const-string v7, "Failed to snapshot: DefaultSurfaceProcessor is released."

    .line 73
    .line 74
    invoke-direct {v6, v7}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    .line 75
    .line 76
    .line 77
    invoke-virtual {v5, v6}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 78
    .line 79
    .line 80
    goto :goto_1

    .line 81
    :cond_1
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->clear()V

    .line 82
    .line 83
    .line 84
    iget-object v0, p0, Lvc0;->a:Lyz1;

    .line 85
    .line 86
    iget-object v1, v0, Lyz1;->a:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 87
    .line 88
    invoke-virtual {v1, v3}, Ljava/util/concurrent/atomic/AtomicBoolean;->getAndSet(Z)Z

    .line 89
    .line 90
    .line 91
    move-result v1

    .line 92
    if-eqz v1, :cond_2

    .line 93
    .line 94
    iget-object v1, v0, Lyz1;->c:Ljava/lang/Thread;

    .line 95
    .line 96
    invoke-static {v1}, Ld01;->c(Ljava/lang/Thread;)V

    .line 97
    .line 98
    .line 99
    invoke-virtual {v0}, Lyz1;->h()V

    .line 100
    .line 101
    .line 102
    :cond_2
    iget-object p0, p0, Lvc0;->b:Landroid/os/HandlerThread;

    .line 103
    .line 104
    invoke-virtual {p0}, Landroid/os/HandlerThread;->quit()Z

    .line 105
    .line 106
    .line 107
    :cond_3
    return-void
.end method

.method public final b(Ljava/lang/Runnable;Ljava/lang/Runnable;)V
    .locals 3

    .line 1
    :try_start_0
    iget-object v0, p0, Lvc0;->c:Ly21;

    .line 2
    .line 3
    new-instance v1, Lh;

    .line 4
    .line 5
    const/16 v2, 0xd

    .line 6
    .line 7
    invoke-direct {v1, p0, p2, p1, v2}, Lh;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {v0, v1}, Ly21;->execute(Ljava/lang/Runnable;)V
    :try_end_0
    .catch Ljava/util/concurrent/RejectedExecutionException; {:try_start_0 .. :try_end_0} :catch_0

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :catch_0
    move-exception p0

    .line 15
    const-string p1, "DefaultSurfaceProcessor"

    .line 16
    .line 17
    const-string v0, "Unable to executor runnable"

    .line 18
    .line 19
    invoke-static {p1, v0, p0}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 20
    .line 21
    .line 22
    invoke-interface {p2}, Ljava/lang/Runnable;->run()V

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method public final c(Ljava/lang/Exception;)V
    .locals 3

    .line 1
    iget-object p0, p0, Lvc0;->j:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    :goto_0
    if-ge v1, v0, :cond_0

    .line 9
    .line 10
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object v2

    .line 14
    add-int/lit8 v1, v1, 0x1

    .line 15
    .line 16
    check-cast v2, Lee;

    .line 17
    .line 18
    iget-object v2, v2, Lee;->c:Lcn;

    .line 19
    .line 20
    invoke-virtual {v2, p1}, Lcn;->d(Ljava/lang/Throwable;)Z

    .line 21
    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    invoke-virtual {p0}, Ljava/util/ArrayList;->clear()V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method public final d(Landroid/util/Size;[FI)Landroid/graphics/Bitmap;
    .locals 24

    .line 1
    move/from16 v0, p3

    .line 2
    .line 3
    invoke-virtual/range {p2 .. p2}, [F->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    check-cast v1, [F

    .line 8
    .line 9
    int-to-float v2, v0

    .line 10
    invoke-static {v2, v1}, Ljj3;->a(F[F)V

    .line 11
    .line 12
    .line 13
    invoke-static {v1}, Ljj3;->b([F)V

    .line 14
    .line 15
    .line 16
    move-object/from16 v2, p1

    .line 17
    .line 18
    invoke-static {v0, v2}, Lwy2;->i(ILandroid/util/Size;)Landroid/util/Size;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    move-object/from16 v2, p0

    .line 23
    .line 24
    iget-object v2, v2, Lvc0;->a:Lyz1;

    .line 25
    .line 26
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    invoke-virtual {v0}, Landroid/util/Size;->getWidth()I

    .line 30
    .line 31
    .line 32
    move-result v3

    .line 33
    invoke-virtual {v0}, Landroid/util/Size;->getHeight()I

    .line 34
    .line 35
    .line 36
    move-result v4

    .line 37
    mul-int/2addr v4, v3

    .line 38
    shl-int/lit8 v4, v4, 0x2

    .line 39
    .line 40
    invoke-static {v4}, Ljava/nio/ByteBuffer;->allocateDirect(I)Ljava/nio/ByteBuffer;

    .line 41
    .line 42
    .line 43
    move-result-object v11

    .line 44
    invoke-virtual {v11}, Ljava/nio/Buffer;->capacity()I

    .line 45
    .line 46
    .line 47
    move-result v3

    .line 48
    invoke-virtual {v0}, Landroid/util/Size;->getWidth()I

    .line 49
    .line 50
    .line 51
    move-result v4

    .line 52
    invoke-virtual {v0}, Landroid/util/Size;->getHeight()I

    .line 53
    .line 54
    .line 55
    move-result v5

    .line 56
    mul-int/2addr v5, v4

    .line 57
    shl-int/lit8 v5, v5, 0x2

    .line 58
    .line 59
    const/4 v4, 0x1

    .line 60
    const/4 v12, 0x0

    .line 61
    if-ne v3, v5, :cond_0

    .line 62
    .line 63
    move v3, v4

    .line 64
    goto :goto_0

    .line 65
    :cond_0
    move v3, v12

    .line 66
    :goto_0
    const-string v5, "ByteBuffer capacity is not equal to width * height * 4."

    .line 67
    .line 68
    invoke-static {v5, v3}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 69
    .line 70
    .line 71
    invoke-virtual {v11}, Ljava/nio/ByteBuffer;->isDirect()Z

    .line 72
    .line 73
    .line 74
    move-result v3

    .line 75
    const-string v5, "ByteBuffer is not direct."

    .line 76
    .line 77
    invoke-static {v5, v3}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 78
    .line 79
    .line 80
    sget-object v3, Ld01;->a:[I

    .line 81
    .line 82
    new-array v3, v4, [I

    .line 83
    .line 84
    invoke-static {v4, v3, v12}, Landroid/opengl/GLES20;->glGenTextures(I[II)V

    .line 85
    .line 86
    .line 87
    const-string v5, "glGenTextures"

    .line 88
    .line 89
    invoke-static {v5}, Ld01;->b(Ljava/lang/String;)V

    .line 90
    .line 91
    .line 92
    aget v3, v3, v12

    .line 93
    .line 94
    const v5, 0x84c1

    .line 95
    .line 96
    .line 97
    invoke-static {v5}, Landroid/opengl/GLES20;->glActiveTexture(I)V

    .line 98
    .line 99
    .line 100
    const-string v13, "glActiveTexture"

    .line 101
    .line 102
    invoke-static {v13}, Ld01;->b(Ljava/lang/String;)V

    .line 103
    .line 104
    .line 105
    const/16 v5, 0xde1

    .line 106
    .line 107
    invoke-static {v5, v3}, Landroid/opengl/GLES20;->glBindTexture(II)V

    .line 108
    .line 109
    .line 110
    const-string v14, "glBindTexture"

    .line 111
    .line 112
    invoke-static {v14}, Ld01;->b(Ljava/lang/String;)V

    .line 113
    .line 114
    .line 115
    invoke-virtual {v0}, Landroid/util/Size;->getWidth()I

    .line 116
    .line 117
    .line 118
    move-result v18

    .line 119
    invoke-virtual {v0}, Landroid/util/Size;->getHeight()I

    .line 120
    .line 121
    .line 122
    move-result v19

    .line 123
    const/16 v22, 0x1401

    .line 124
    .line 125
    const/16 v23, 0x0

    .line 126
    .line 127
    const/16 v15, 0xde1

    .line 128
    .line 129
    const/16 v16, 0x0

    .line 130
    .line 131
    const/16 v17, 0x1907

    .line 132
    .line 133
    const/16 v20, 0x0

    .line 134
    .line 135
    const/16 v21, 0x1907

    .line 136
    .line 137
    invoke-static/range {v15 .. v23}, Landroid/opengl/GLES20;->glTexImage2D(IIIIIIIILjava/nio/Buffer;)V

    .line 138
    .line 139
    .line 140
    const-string v6, "glTexImage2D"

    .line 141
    .line 142
    invoke-static {v6}, Ld01;->b(Ljava/lang/String;)V

    .line 143
    .line 144
    .line 145
    const/16 v6, 0x2800

    .line 146
    .line 147
    const/16 v7, 0x2601

    .line 148
    .line 149
    invoke-static {v5, v6, v7}, Landroid/opengl/GLES20;->glTexParameteri(III)V

    .line 150
    .line 151
    .line 152
    const/16 v6, 0x2801

    .line 153
    .line 154
    invoke-static {v5, v6, v7}, Landroid/opengl/GLES20;->glTexParameteri(III)V

    .line 155
    .line 156
    .line 157
    new-array v6, v4, [I

    .line 158
    .line 159
    invoke-static {v4, v6, v12}, Landroid/opengl/GLES20;->glGenFramebuffers(I[II)V

    .line 160
    .line 161
    .line 162
    const-string v7, "glGenFramebuffers"

    .line 163
    .line 164
    invoke-static {v7}, Ld01;->b(Ljava/lang/String;)V

    .line 165
    .line 166
    .line 167
    aget v15, v6, v12

    .line 168
    .line 169
    const v6, 0x8d40

    .line 170
    .line 171
    .line 172
    invoke-static {v6, v15}, Landroid/opengl/GLES20;->glBindFramebuffer(II)V

    .line 173
    .line 174
    .line 175
    const-string v7, "glBindFramebuffer"

    .line 176
    .line 177
    invoke-static {v7}, Ld01;->b(Ljava/lang/String;)V

    .line 178
    .line 179
    .line 180
    const v7, 0x8ce0

    .line 181
    .line 182
    .line 183
    invoke-static {v6, v7, v5, v3, v12}, Landroid/opengl/GLES20;->glFramebufferTexture2D(IIIII)V

    .line 184
    .line 185
    .line 186
    const-string v5, "glFramebufferTexture2D"

    .line 187
    .line 188
    invoke-static {v5}, Ld01;->b(Ljava/lang/String;)V

    .line 189
    .line 190
    .line 191
    const v16, 0x84c0

    .line 192
    .line 193
    .line 194
    invoke-static/range {v16 .. v16}, Landroid/opengl/GLES20;->glActiveTexture(I)V

    .line 195
    .line 196
    .line 197
    invoke-static {v13}, Ld01;->b(Ljava/lang/String;)V

    .line 198
    .line 199
    .line 200
    iget v5, v2, Lyz1;->m:I

    .line 201
    .line 202
    const v7, 0x8d65

    .line 203
    .line 204
    .line 205
    invoke-static {v7, v5}, Landroid/opengl/GLES20;->glBindTexture(II)V

    .line 206
    .line 207
    .line 208
    invoke-static {v14}, Ld01;->b(Ljava/lang/String;)V

    .line 209
    .line 210
    .line 211
    const/4 v5, 0x0

    .line 212
    iput-object v5, v2, Lyz1;->i:Landroid/view/Surface;

    .line 213
    .line 214
    invoke-virtual {v0}, Landroid/util/Size;->getWidth()I

    .line 215
    .line 216
    .line 217
    move-result v5

    .line 218
    invoke-virtual {v0}, Landroid/util/Size;->getHeight()I

    .line 219
    .line 220
    .line 221
    move-result v8

    .line 222
    invoke-static {v12, v12, v5, v8}, Landroid/opengl/GLES20;->glViewport(IIII)V

    .line 223
    .line 224
    .line 225
    invoke-virtual {v0}, Landroid/util/Size;->getWidth()I

    .line 226
    .line 227
    .line 228
    move-result v5

    .line 229
    invoke-virtual {v0}, Landroid/util/Size;->getHeight()I

    .line 230
    .line 231
    .line 232
    move-result v8

    .line 233
    invoke-static {v12, v12, v5, v8}, Landroid/opengl/GLES20;->glScissor(IIII)V

    .line 234
    .line 235
    .line 236
    iget-object v5, v2, Lyz1;->k:Lb01;

    .line 237
    .line 238
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 239
    .line 240
    .line 241
    instance-of v8, v5, Lc01;

    .line 242
    .line 243
    if-eqz v8, :cond_1

    .line 244
    .line 245
    check-cast v5, Lc01;

    .line 246
    .line 247
    iget v5, v5, Lc01;->k:I

    .line 248
    .line 249
    invoke-static {v5, v4, v12, v1, v12}, Landroid/opengl/GLES20;->glUniformMatrix4fv(IIZ[FI)V

    .line 250
    .line 251
    .line 252
    const-string v1, "glUniformMatrix4fv"

    .line 253
    .line 254
    invoke-static {v1}, Ld01;->b(Ljava/lang/String;)V

    .line 255
    .line 256
    .line 257
    :cond_1
    const/4 v1, 0x5

    .line 258
    const/4 v5, 0x4

    .line 259
    invoke-static {v1, v12, v5}, Landroid/opengl/GLES20;->glDrawArrays(III)V

    .line 260
    .line 261
    .line 262
    const-string v1, "glDrawArrays"

    .line 263
    .line 264
    invoke-static {v1}, Ld01;->b(Ljava/lang/String;)V

    .line 265
    .line 266
    .line 267
    invoke-virtual {v0}, Landroid/util/Size;->getWidth()I

    .line 268
    .line 269
    .line 270
    move-result v7

    .line 271
    invoke-virtual {v0}, Landroid/util/Size;->getHeight()I

    .line 272
    .line 273
    .line 274
    move-result v8

    .line 275
    const/16 v9, 0x1908

    .line 276
    .line 277
    const/16 v10, 0x1401

    .line 278
    .line 279
    const/4 v5, 0x0

    .line 280
    move/from16 v17, v6

    .line 281
    .line 282
    const/4 v6, 0x0

    .line 283
    move/from16 v1, v17

    .line 284
    .line 285
    invoke-static/range {v5 .. v11}, Landroid/opengl/GLES20;->glReadPixels(IIIIIILjava/nio/Buffer;)V

    .line 286
    .line 287
    .line 288
    const-string v5, "glReadPixels"

    .line 289
    .line 290
    invoke-static {v5}, Ld01;->b(Ljava/lang/String;)V

    .line 291
    .line 292
    .line 293
    invoke-static {v1, v12}, Landroid/opengl/GLES20;->glBindFramebuffer(II)V

    .line 294
    .line 295
    .line 296
    filled-new-array {v3}, [I

    .line 297
    .line 298
    .line 299
    move-result-object v1

    .line 300
    invoke-static {v4, v1, v12}, Landroid/opengl/GLES20;->glDeleteTextures(I[II)V

    .line 301
    .line 302
    .line 303
    const-string v1, "glDeleteTextures"

    .line 304
    .line 305
    invoke-static {v1}, Ld01;->b(Ljava/lang/String;)V

    .line 306
    .line 307
    .line 308
    filled-new-array {v15}, [I

    .line 309
    .line 310
    .line 311
    move-result-object v1

    .line 312
    invoke-static {v4, v1, v12}, Landroid/opengl/GLES20;->glDeleteFramebuffers(I[II)V

    .line 313
    .line 314
    .line 315
    const-string v1, "glDeleteFramebuffers"

    .line 316
    .line 317
    invoke-static {v1}, Ld01;->b(Ljava/lang/String;)V

    .line 318
    .line 319
    .line 320
    iget v1, v2, Lyz1;->m:I

    .line 321
    .line 322
    invoke-static/range {v16 .. v16}, Landroid/opengl/GLES20;->glActiveTexture(I)V

    .line 323
    .line 324
    .line 325
    invoke-static {v13}, Ld01;->b(Ljava/lang/String;)V

    .line 326
    .line 327
    .line 328
    const v2, 0x8d65

    .line 329
    .line 330
    .line 331
    invoke-static {v2, v1}, Landroid/opengl/GLES20;->glBindTexture(II)V

    .line 332
    .line 333
    .line 334
    invoke-static {v14}, Ld01;->b(Ljava/lang/String;)V

    .line 335
    .line 336
    .line 337
    invoke-virtual {v0}, Landroid/util/Size;->getWidth()I

    .line 338
    .line 339
    .line 340
    move-result v1

    .line 341
    invoke-virtual {v0}, Landroid/util/Size;->getHeight()I

    .line 342
    .line 343
    .line 344
    move-result v2

    .line 345
    sget-object v3, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;

    .line 346
    .line 347
    invoke-static {v1, v2, v3}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    .line 348
    .line 349
    .line 350
    move-result-object v1

    .line 351
    invoke-virtual {v11}, Ljava/nio/ByteBuffer;->rewind()Ljava/nio/Buffer;

    .line 352
    .line 353
    .line 354
    invoke-virtual {v0}, Landroid/util/Size;->getWidth()I

    .line 355
    .line 356
    .line 357
    move-result v0

    .line 358
    shl-int/lit8 v0, v0, 0x2

    .line 359
    .line 360
    invoke-static {v1, v11, v0}, Landroidx/camera/core/ImageProcessingUtil;->e(Landroid/graphics/Bitmap;Ljava/nio/ByteBuffer;I)V

    .line 361
    .line 362
    .line 363
    return-object v1
.end method

.method public final e(Lzi0;)V
    .locals 5

    .line 1
    sget-object v0, Ljava/util/Collections;->EMPTY_MAP:Ljava/util/Map;

    .line 2
    .line 3
    const-string v0, "Init GlRenderer"

    .line 4
    .line 5
    new-instance v1, Lcn;

    .line 6
    .line 7
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    new-instance v2, Lhe2;

    .line 11
    .line 12
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 13
    .line 14
    .line 15
    iput-object v2, v1, Lcn;->c:Lhe2;

    .line 16
    .line 17
    new-instance v2, Lfn;

    .line 18
    .line 19
    invoke-direct {v2, v1}, Lfn;-><init>(Lcn;)V

    .line 20
    .line 21
    .line 22
    iput-object v2, v1, Lcn;->b:Lfn;

    .line 23
    .line 24
    const-class v3, Lc70;

    .line 25
    .line 26
    iput-object v3, v1, Lcn;->a:Ljava/lang/Object;

    .line 27
    .line 28
    :try_start_0
    new-instance v3, Lh;

    .line 29
    .line 30
    invoke-direct {v3, p0, p1, v1}, Lh;-><init>(Lvc0;Lzi0;Lcn;)V

    .line 31
    .line 32
    .line 33
    new-instance p1, Lsc0;

    .line 34
    .line 35
    const/4 v4, 0x0

    .line 36
    invoke-direct {p1, v4}, Lsc0;-><init>(B)V

    .line 37
    .line 38
    .line 39
    invoke-virtual {p0, v3, p1}, Lvc0;->b(Ljava/lang/Runnable;Ljava/lang/Runnable;)V

    .line 40
    .line 41
    .line 42
    iput-object v0, v1, Lcn;->a:Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 43
    .line 44
    goto :goto_0

    .line 45
    :catch_0
    move-exception p0

    .line 46
    invoke-virtual {v2, p0}, Lfn;->b(Ljava/lang/Throwable;)Z

    .line 47
    .line 48
    .line 49
    :goto_0
    :try_start_1
    invoke-virtual {v2}, Lfn;->get()Ljava/lang/Object;
    :try_end_1
    .catch Ljava/util/concurrent/ExecutionException; {:try_start_1 .. :try_end_1} :catch_2
    .catch Ljava/lang/InterruptedException; {:try_start_1 .. :try_end_1} :catch_1

    .line 50
    .line 51
    .line 52
    return-void

    .line 53
    :catch_1
    move-exception p0

    .line 54
    goto :goto_1

    .line 55
    :catch_2
    move-exception p0

    .line 56
    :goto_1
    instance-of p1, p0, Ljava/util/concurrent/ExecutionException;

    .line 57
    .line 58
    if-eqz p1, :cond_0

    .line 59
    .line 60
    invoke-virtual {p0}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 61
    .line 62
    .line 63
    move-result-object p0

    .line 64
    :cond_0
    instance-of p1, p0, Ljava/lang/RuntimeException;

    .line 65
    .line 66
    if-eqz p1, :cond_1

    .line 67
    .line 68
    check-cast p0, Ljava/lang/RuntimeException;

    .line 69
    .line 70
    throw p0

    .line 71
    :cond_1
    new-instance p1, Ljava/lang/IllegalStateException;

    .line 72
    .line 73
    const-string v0, "Failed to create DefaultSurfaceProcessor"

    .line 74
    .line 75
    invoke-direct {p1, v0, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 76
    .line 77
    .line 78
    throw p1
.end method

.method public final f()V
    .locals 3

    .line 1
    iget-object v0, p0, Lvc0;->e:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    invoke-virtual {v0, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->getAndSet(Z)Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    return-void

    .line 11
    :cond_0
    new-instance v0, Lm6;

    .line 12
    .line 13
    const/16 v1, 0x11

    .line 14
    .line 15
    invoke-direct {v0, p0, v1}, Lm6;-><init>(Ljava/lang/Object;B)V

    .line 16
    .line 17
    .line 18
    new-instance v1, Lsc0;

    .line 19
    .line 20
    const/4 v2, 0x0

    .line 21
    invoke-direct {v1, v2}, Lsc0;-><init>(B)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {p0, v0, v1}, Lvc0;->b(Ljava/lang/Runnable;Ljava/lang/Runnable;)V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method public final g(Lyz2;)V
    .locals 11

    .line 1
    iget-object v0, p0, Lvc0;->j:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/ArrayList;->isEmpty()Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    if-nez p1, :cond_1

    .line 11
    .line 12
    new-instance p1, Ljava/lang/Exception;

    .line 13
    .line 14
    const-string v0, "Failed to snapshot: no JPEG Surface."

    .line 15
    .line 16
    invoke-direct {p1, v0}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    invoke-virtual {p0, p1}, Lvc0;->c(Ljava/lang/Exception;)V

    .line 20
    .line 21
    .line 22
    return-void

    .line 23
    :cond_1
    :try_start_0
    new-instance v1, Ljava/io/ByteArrayOutputStream;

    .line 24
    .line 25
    invoke-direct {v1}, Ljava/io/ByteArrayOutputStream;-><init>()V
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 26
    .line 27
    .line 28
    :try_start_1
    invoke-virtual {v0}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    const/4 v2, -0x1

    .line 33
    const/4 v3, 0x0

    .line 34
    move v4, v2

    .line 35
    move v6, v4

    .line 36
    move-object v5, v3

    .line 37
    move-object v7, v5

    .line 38
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 39
    .line 40
    .line 41
    move-result v8

    .line 42
    if-eqz v8, :cond_6

    .line 43
    .line 44
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object v8

    .line 48
    check-cast v8, Lee;

    .line 49
    .line 50
    iget v9, v8, Lee;->b:I
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 51
    .line 52
    iget v10, v8, Lee;->a:I

    .line 53
    .line 54
    if-ne v4, v9, :cond_2

    .line 55
    .line 56
    if-nez v5, :cond_4

    .line 57
    .line 58
    :cond_2
    if-eqz v5, :cond_3

    .line 59
    .line 60
    :try_start_2
    invoke-virtual {v5}, Landroid/graphics/Bitmap;->recycle()V

    .line 61
    .line 62
    .line 63
    :cond_3
    iget-object v4, p1, Lyz2;->X:Ljava/lang/Object;

    .line 64
    .line 65
    check-cast v4, Landroid/util/Size;

    .line 66
    .line 67
    iget-object v5, p1, Lyz2;->Y:Ljava/io/Serializable;

    .line 68
    .line 69
    check-cast v5, [F

    .line 70
    .line 71
    invoke-virtual {p0, v4, v5, v9}, Lvc0;->d(Landroid/util/Size;[FI)Landroid/graphics/Bitmap;

    .line 72
    .line 73
    .line 74
    move-result-object v5

    .line 75
    move v6, v2

    .line 76
    move v4, v9

    .line 77
    :cond_4
    if-eq v6, v10, :cond_5

    .line 78
    .line 79
    invoke-virtual {v1}, Ljava/io/ByteArrayOutputStream;->reset()V

    .line 80
    .line 81
    .line 82
    sget-object v6, Landroid/graphics/Bitmap$CompressFormat;->JPEG:Landroid/graphics/Bitmap$CompressFormat;

    .line 83
    .line 84
    invoke-virtual {v5, v6, v10, v1}, Landroid/graphics/Bitmap;->compress(Landroid/graphics/Bitmap$CompressFormat;ILjava/io/OutputStream;)Z

    .line 85
    .line 86
    .line 87
    invoke-virtual {v1}, Ljava/io/ByteArrayOutputStream;->toByteArray()[B

    .line 88
    .line 89
    .line 90
    move-result-object v7

    .line 91
    move v6, v10

    .line 92
    :cond_5
    iget-object v9, p1, Lyz2;->W:Ljava/lang/Object;

    .line 93
    .line 94
    check-cast v9, Landroid/view/Surface;

    .line 95
    .line 96
    invoke-static {v7}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 97
    .line 98
    .line 99
    invoke-static {v7, v9}, Landroidx/camera/core/ImageProcessingUtil;->j([BLandroid/view/Surface;)V

    .line 100
    .line 101
    .line 102
    iget-object v8, v8, Lee;->c:Lcn;

    .line 103
    .line 104
    invoke-virtual {v8, v3}, Lcn;->b(Ljava/lang/Object;)Z

    .line 105
    .line 106
    .line 107
    invoke-interface {v0}, Ljava/util/Iterator;->remove()V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 108
    .line 109
    .line 110
    goto :goto_0

    .line 111
    :cond_6
    :try_start_3
    invoke-virtual {v1}, Ljava/io/ByteArrayOutputStream;->close()V
    :try_end_3
    .catch Ljava/io/IOException; {:try_start_3 .. :try_end_3} :catch_0

    .line 112
    .line 113
    .line 114
    return-void

    .line 115
    :catchall_0
    move-exception p1

    .line 116
    :try_start_4
    invoke-virtual {v1}, Ljava/io/ByteArrayOutputStream;->close()V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 117
    .line 118
    .line 119
    goto :goto_1

    .line 120
    :catchall_1
    move-exception v0

    .line 121
    :try_start_5
    invoke-virtual {p1, v0}, Ljava/lang/Throwable;->addSuppressed(Ljava/lang/Throwable;)V

    .line 122
    .line 123
    .line 124
    :goto_1
    throw p1
    :try_end_5
    .catch Ljava/io/IOException; {:try_start_5 .. :try_end_5} :catch_0

    .line 125
    :catch_0
    move-exception p1

    .line 126
    invoke-virtual {p0, p1}, Lvc0;->c(Ljava/lang/Exception;)V

    .line 127
    .line 128
    .line 129
    return-void
.end method

.method public final onFrameAvailable(Landroid/graphics/SurfaceTexture;)V
    .locals 13

    .line 1
    const-string v1, "DefaultSurfaceProcessor"

    .line 2
    .line 3
    iget-object v0, p0, Lvc0;->e:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-nez v0, :cond_4

    .line 10
    .line 11
    :try_start_0
    invoke-virtual {p1}, Landroid/graphics/SurfaceTexture;->updateTexImage()V
    :try_end_0
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_2

    .line 12
    .line 13
    .line 14
    iget-object v4, p0, Lvc0;->f:[F

    .line 15
    .line 16
    invoke-virtual {p1, v4}, Landroid/graphics/SurfaceTexture;->getTransformMatrix([F)V

    .line 17
    .line 18
    .line 19
    iget-object v0, p0, Lvc0;->h:Ljava/util/LinkedHashMap;

    .line 20
    .line 21
    invoke-virtual {v0}, Ljava/util/LinkedHashMap;->entrySet()Ljava/util/Set;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    invoke-interface {v0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 26
    .line 27
    .line 28
    move-result-object v8

    .line 29
    const/4 v0, 0x0

    .line 30
    move-object v9, v0

    .line 31
    :goto_0
    invoke-interface {v8}, Ljava/util/Iterator;->hasNext()Z

    .line 32
    .line 33
    .line 34
    move-result v0

    .line 35
    if-eqz v0, :cond_3

    .line 36
    .line 37
    invoke-interface {v8}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    move-result-object v0

    .line 41
    check-cast v0, Ljava/util/Map$Entry;

    .line 42
    .line 43
    invoke-interface {v0}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    move-result-object v2

    .line 47
    move-object v10, v2

    .line 48
    check-cast v10, Landroid/view/Surface;

    .line 49
    .line 50
    invoke-interface {v0}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    move-result-object v0

    .line 54
    check-cast v0, Lxs2;

    .line 55
    .line 56
    iget-object v6, v0, Lxs2;->a0:[F

    .line 57
    .line 58
    const/4 v7, 0x0

    .line 59
    iget-object v2, p0, Lvc0;->g:[F

    .line 60
    .line 61
    const/4 v3, 0x0

    .line 62
    const/4 v5, 0x0

    .line 63
    invoke-static/range {v2 .. v7}, Landroid/opengl/Matrix;->multiplyMM([FI[FI[FI)V

    .line 64
    .line 65
    .line 66
    iget-short v3, v0, Lxs2;->Y:S

    .line 67
    .line 68
    const/16 v5, 0x22

    .line 69
    .line 70
    if-ne v3, v5, :cond_0

    .line 71
    .line 72
    :try_start_1
    iget-object v0, p0, Lvc0;->a:Lyz1;

    .line 73
    .line 74
    invoke-virtual {p1}, Landroid/graphics/SurfaceTexture;->getTimestamp()J

    .line 75
    .line 76
    .line 77
    move-result-wide v5

    .line 78
    invoke-virtual {v0, v5, v6, v2, v10}, Lyz1;->j(J[FLandroid/view/Surface;)V
    :try_end_1
    .catch Ljava/lang/RuntimeException; {:try_start_1 .. :try_end_1} :catch_0

    .line 79
    .line 80
    .line 81
    goto :goto_0

    .line 82
    :catch_0
    move-exception v0

    .line 83
    const-string v2, "Failed to render with OpenGL."

    .line 84
    .line 85
    invoke-static {v1, v2, v0}, Lzi3;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 86
    .line 87
    .line 88
    goto :goto_0

    .line 89
    :cond_0
    const/16 v5, 0x100

    .line 90
    .line 91
    const/4 v6, 0x0

    .line 92
    const/4 v7, 0x1

    .line 93
    if-ne v3, v5, :cond_1

    .line 94
    .line 95
    move v5, v7

    .line 96
    goto :goto_1

    .line 97
    :cond_1
    move v5, v6

    .line 98
    :goto_1
    new-instance v11, Ljava/lang/StringBuilder;

    .line 99
    .line 100
    const-string v12, "Unsupported format: "

    .line 101
    .line 102
    invoke-direct {v11, v12}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 103
    .line 104
    .line 105
    invoke-virtual {v11, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 106
    .line 107
    .line 108
    invoke-virtual {v11}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 109
    .line 110
    .line 111
    move-result-object v3

    .line 112
    invoke-static {v3, v5}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 113
    .line 114
    .line 115
    if-nez v9, :cond_2

    .line 116
    .line 117
    move v6, v7

    .line 118
    :cond_2
    const-string v3, "Only one JPEG output is supported."

    .line 119
    .line 120
    invoke-static {v3, v6}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 121
    .line 122
    .line 123
    new-instance v3, Lyz2;

    .line 124
    .line 125
    iget-object v0, v0, Lxs2;->Z:Landroid/util/Size;

    .line 126
    .line 127
    invoke-virtual {v2}, [F->clone()Ljava/lang/Object;

    .line 128
    .line 129
    .line 130
    move-result-object v2

    .line 131
    check-cast v2, [F

    .line 132
    .line 133
    invoke-direct {v3, v10, v0, v2}, Lyz2;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/io/Serializable;)V

    .line 134
    .line 135
    .line 136
    move-object v9, v3

    .line 137
    goto :goto_0

    .line 138
    :cond_3
    :try_start_2
    invoke-virtual {p0, v9}, Lvc0;->g(Lyz2;)V
    :try_end_2
    .catch Ljava/lang/RuntimeException; {:try_start_2 .. :try_end_2} :catch_1

    .line 139
    .line 140
    .line 141
    goto :goto_2

    .line 142
    :catch_1
    move-exception v0

    .line 143
    move-object p1, v0

    .line 144
    invoke-virtual {p0, p1}, Lvc0;->c(Ljava/lang/Exception;)V

    .line 145
    .line 146
    .line 147
    :cond_4
    :goto_2
    return-void

    .line 148
    :catch_2
    move-exception v0

    .line 149
    move-object p0, v0

    .line 150
    new-instance p1, Ljava/lang/StringBuilder;

    .line 151
    .line 152
    const-string v0, "Failed to updateTexImage: "

    .line 153
    .line 154
    invoke-direct {p1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 155
    .line 156
    .line 157
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 158
    .line 159
    .line 160
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 161
    .line 162
    .line 163
    move-result-object p0

    .line 164
    invoke-static {v1, p0}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 165
    .line 166
    .line 167
    return-void
.end method
