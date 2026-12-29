.class public abstract Lb01;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:I

.field public b:I

.field public c:I

.field public d:I

.field public e:I

.field public f:I

.field public g:I

.field public h:I

.field public final i:Z


# direct methods
.method public constructor <init>(Ljava/lang/String;Ljava/lang/String;Z)V
    .locals 6

    .line 1
    const-string v0, "glAttachShader"

    .line 2
    .line 3
    const-string v1, "Could not link program: "

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    const/4 v2, -0x1

    .line 9
    iput v2, p0, Lb01;->b:I

    .line 10
    .line 11
    iput v2, p0, Lb01;->c:I

    .line 12
    .line 13
    iput v2, p0, Lb01;->d:I

    .line 14
    .line 15
    iput v2, p0, Lb01;->e:I

    .line 16
    .line 17
    iput v2, p0, Lb01;->f:I

    .line 18
    .line 19
    iput v2, p0, Lb01;->g:I

    .line 20
    .line 21
    iput v2, p0, Lb01;->h:I

    .line 22
    .line 23
    iput-boolean p3, p0, Lb01;->i:Z

    .line 24
    .line 25
    const p3, 0x8b31

    .line 26
    .line 27
    .line 28
    :try_start_0
    invoke-static {p3, p1}, Ld01;->k(ILjava/lang/String;)I

    .line 29
    .line 30
    .line 31
    move-result p1
    :try_end_0
    .catch Ljava/lang/IllegalStateException; {:try_start_0 .. :try_end_0} :catch_7
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_6

    .line 32
    const p3, 0x8b30

    .line 33
    .line 34
    .line 35
    :try_start_1
    invoke-static {p3, p2}, Ld01;->k(ILjava/lang/String;)I

    .line 36
    .line 37
    .line 38
    move-result p2
    :try_end_1
    .catch Ljava/lang/IllegalStateException; {:try_start_1 .. :try_end_1} :catch_5
    .catch Ljava/lang/IllegalArgumentException; {:try_start_1 .. :try_end_1} :catch_4

    .line 39
    :try_start_2
    invoke-static {}, Landroid/opengl/GLES20;->glCreateProgram()I

    .line 40
    .line 41
    .line 42
    move-result p3
    :try_end_2
    .catch Ljava/lang/IllegalStateException; {:try_start_2 .. :try_end_2} :catch_3
    .catch Ljava/lang/IllegalArgumentException; {:try_start_2 .. :try_end_2} :catch_2

    .line 43
    :try_start_3
    const-string v3, "glCreateProgram"

    .line 44
    .line 45
    invoke-static {v3}, Ld01;->b(Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    invoke-static {p3, p1}, Landroid/opengl/GLES20;->glAttachShader(II)V

    .line 49
    .line 50
    .line 51
    invoke-static {v0}, Ld01;->b(Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    invoke-static {p3, p2}, Landroid/opengl/GLES20;->glAttachShader(II)V

    .line 55
    .line 56
    .line 57
    invoke-static {v0}, Ld01;->b(Ljava/lang/String;)V

    .line 58
    .line 59
    .line 60
    invoke-static {p3}, Landroid/opengl/GLES20;->glLinkProgram(I)V

    .line 61
    .line 62
    .line 63
    const/4 v0, 0x1

    .line 64
    new-array v3, v0, [I

    .line 65
    .line 66
    const v4, 0x8b82

    .line 67
    .line 68
    .line 69
    const/4 v5, 0x0

    .line 70
    invoke-static {p3, v4, v3, v5}, Landroid/opengl/GLES20;->glGetProgramiv(II[II)V

    .line 71
    .line 72
    .line 73
    aget v3, v3, v5

    .line 74
    .line 75
    if-ne v3, v0, :cond_0

    .line 76
    .line 77
    iput p3, p0, Lb01;->a:I
    :try_end_3
    .catch Ljava/lang/IllegalStateException; {:try_start_3 .. :try_end_3} :catch_1
    .catch Ljava/lang/IllegalArgumentException; {:try_start_3 .. :try_end_3} :catch_0

    .line 78
    .line 79
    invoke-virtual {p0}, Lb01;->a()V

    .line 80
    .line 81
    .line 82
    return-void

    .line 83
    :cond_0
    :try_start_4
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 84
    .line 85
    new-instance v0, Ljava/lang/StringBuilder;

    .line 86
    .line 87
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 88
    .line 89
    .line 90
    invoke-static {p3}, Landroid/opengl/GLES20;->glGetProgramInfoLog(I)Ljava/lang/String;

    .line 91
    .line 92
    .line 93
    move-result-object v1

    .line 94
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 95
    .line 96
    .line 97
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 98
    .line 99
    .line 100
    move-result-object v0

    .line 101
    invoke-direct {p0, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 102
    .line 103
    .line 104
    throw p0
    :try_end_4
    .catch Ljava/lang/IllegalStateException; {:try_start_4 .. :try_end_4} :catch_1
    .catch Ljava/lang/IllegalArgumentException; {:try_start_4 .. :try_end_4} :catch_0

    .line 105
    :catch_0
    move-exception p0

    .line 106
    goto :goto_4

    .line 107
    :catch_1
    move-exception p0

    .line 108
    goto :goto_4

    .line 109
    :catch_2
    move-exception p0

    .line 110
    :goto_0
    move p3, v2

    .line 111
    goto :goto_4

    .line 112
    :catch_3
    move-exception p0

    .line 113
    goto :goto_0

    .line 114
    :catch_4
    move-exception p0

    .line 115
    :goto_1
    move p2, v2

    .line 116
    :goto_2
    move p3, p2

    .line 117
    goto :goto_4

    .line 118
    :catch_5
    move-exception p0

    .line 119
    goto :goto_1

    .line 120
    :catch_6
    move-exception p0

    .line 121
    :goto_3
    move p1, v2

    .line 122
    move p2, p1

    .line 123
    goto :goto_2

    .line 124
    :catch_7
    move-exception p0

    .line 125
    goto :goto_3

    .line 126
    :goto_4
    if-eq p1, v2, :cond_1

    .line 127
    .line 128
    invoke-static {p1}, Landroid/opengl/GLES20;->glDeleteShader(I)V

    .line 129
    .line 130
    .line 131
    :cond_1
    if-eq p2, v2, :cond_2

    .line 132
    .line 133
    invoke-static {p2}, Landroid/opengl/GLES20;->glDeleteShader(I)V

    .line 134
    .line 135
    .line 136
    :cond_2
    if-eq p3, v2, :cond_3

    .line 137
    .line 138
    invoke-static {p3}, Landroid/opengl/GLES20;->glDeleteProgram(I)V

    .line 139
    .line 140
    .line 141
    :cond_3
    throw p0
.end method


# virtual methods
.method public final a()V
    .locals 3

    .line 1
    iget v0, p0, Lb01;->a:I

    .line 2
    .line 3
    const-string v1, "aPosition"

    .line 4
    .line 5
    invoke-static {v0, v1}, Landroid/opengl/GLES20;->glGetAttribLocation(ILjava/lang/String;)I

    .line 6
    .line 7
    .line 8
    move-result v2

    .line 9
    iput v2, p0, Lb01;->h:I

    .line 10
    .line 11
    invoke-static {v2, v1}, Ld01;->e(ILjava/lang/String;)V

    .line 12
    .line 13
    .line 14
    const-string v1, "uTransMatrix"

    .line 15
    .line 16
    invoke-static {v0, v1}, Landroid/opengl/GLES20;->glGetUniformLocation(ILjava/lang/String;)I

    .line 17
    .line 18
    .line 19
    move-result v2

    .line 20
    iput v2, p0, Lb01;->b:I

    .line 21
    .line 22
    invoke-static {v2, v1}, Ld01;->e(ILjava/lang/String;)V

    .line 23
    .line 24
    .line 25
    const-string v1, "uAlphaScale"

    .line 26
    .line 27
    invoke-static {v0, v1}, Landroid/opengl/GLES20;->glGetUniformLocation(ILjava/lang/String;)I

    .line 28
    .line 29
    .line 30
    move-result v2

    .line 31
    iput v2, p0, Lb01;->c:I

    .line 32
    .line 33
    invoke-static {v2, v1}, Ld01;->e(ILjava/lang/String;)V

    .line 34
    .line 35
    .line 36
    iget-boolean v1, p0, Lb01;->i:Z

    .line 37
    .line 38
    if-eqz v1, :cond_0

    .line 39
    .line 40
    const-string v1, "uCornerRadiusRatio"

    .line 41
    .line 42
    invoke-static {v0, v1}, Landroid/opengl/GLES20;->glGetUniformLocation(ILjava/lang/String;)I

    .line 43
    .line 44
    .line 45
    move-result v2

    .line 46
    iput v2, p0, Lb01;->d:I

    .line 47
    .line 48
    invoke-static {v2, v1}, Ld01;->e(ILjava/lang/String;)V

    .line 49
    .line 50
    .line 51
    const-string v1, "uAspectRatio"

    .line 52
    .line 53
    invoke-static {v0, v1}, Landroid/opengl/GLES20;->glGetUniformLocation(ILjava/lang/String;)I

    .line 54
    .line 55
    .line 56
    move-result v2

    .line 57
    iput v2, p0, Lb01;->e:I

    .line 58
    .line 59
    invoke-static {v2, v1}, Ld01;->e(ILjava/lang/String;)V

    .line 60
    .line 61
    .line 62
    const-string v1, "uBorderWidth"

    .line 63
    .line 64
    invoke-static {v0, v1}, Landroid/opengl/GLES20;->glGetUniformLocation(ILjava/lang/String;)I

    .line 65
    .line 66
    .line 67
    move-result v2

    .line 68
    iput v2, p0, Lb01;->f:I

    .line 69
    .line 70
    invoke-static {v2, v1}, Ld01;->e(ILjava/lang/String;)V

    .line 71
    .line 72
    .line 73
    const-string v1, "uBorderColor"

    .line 74
    .line 75
    invoke-static {v0, v1}, Landroid/opengl/GLES20;->glGetUniformLocation(ILjava/lang/String;)I

    .line 76
    .line 77
    .line 78
    move-result v0

    .line 79
    iput v0, p0, Lb01;->g:I

    .line 80
    .line 81
    invoke-static {v0, v1}, Ld01;->e(ILjava/lang/String;)V

    .line 82
    .line 83
    .line 84
    :cond_0
    return-void
.end method

.method public b()V
    .locals 7

    .line 1
    iget v0, p0, Lb01;->a:I

    .line 2
    .line 3
    invoke-static {v0}, Landroid/opengl/GLES20;->glUseProgram(I)V

    .line 4
    .line 5
    .line 6
    const-string v0, "glUseProgram"

    .line 7
    .line 8
    invoke-static {v0}, Ld01;->b(Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    iget v0, p0, Lb01;->h:I

    .line 12
    .line 13
    invoke-static {v0}, Landroid/opengl/GLES20;->glEnableVertexAttribArray(I)V

    .line 14
    .line 15
    .line 16
    const-string v0, "glEnableVertexAttribArray"

    .line 17
    .line 18
    invoke-static {v0}, Ld01;->b(Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    iget v1, p0, Lb01;->h:I

    .line 22
    .line 23
    const/4 v4, 0x0

    .line 24
    sget-object v6, Ld01;->c:Ljava/nio/FloatBuffer;

    .line 25
    .line 26
    const/4 v2, 0x2

    .line 27
    const/16 v3, 0x1406

    .line 28
    .line 29
    const/4 v5, 0x0

    .line 30
    invoke-static/range {v1 .. v6}, Landroid/opengl/GLES20;->glVertexAttribPointer(IIIZILjava/nio/Buffer;)V

    .line 31
    .line 32
    .line 33
    const-string v0, "glVertexAttribPointer"

    .line 34
    .line 35
    invoke-static {v0}, Ld01;->b(Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    const/16 v0, 0x10

    .line 39
    .line 40
    new-array v0, v0, [F

    .line 41
    .line 42
    const/4 v1, 0x0

    .line 43
    invoke-static {v0, v1}, Landroid/opengl/Matrix;->setIdentityM([FI)V

    .line 44
    .line 45
    .line 46
    iget v2, p0, Lb01;->b:I

    .line 47
    .line 48
    const/4 v3, 0x1

    .line 49
    invoke-static {v2, v3, v1, v0, v1}, Landroid/opengl/GLES20;->glUniformMatrix4fv(IIZ[FI)V

    .line 50
    .line 51
    .line 52
    const-string v0, "glUniformMatrix4fv"

    .line 53
    .line 54
    invoke-static {v0}, Ld01;->b(Ljava/lang/String;)V

    .line 55
    .line 56
    .line 57
    iget v0, p0, Lb01;->c:I

    .line 58
    .line 59
    const/high16 v2, 0x3f800000    # 1.0f

    .line 60
    .line 61
    invoke-static {v0, v2}, Landroid/opengl/GLES20;->glUniform1f(IF)V

    .line 62
    .line 63
    .line 64
    const-string v0, "glUniform1f"

    .line 65
    .line 66
    invoke-static {v0}, Ld01;->b(Ljava/lang/String;)V

    .line 67
    .line 68
    .line 69
    iget-boolean v4, p0, Lb01;->i:Z

    .line 70
    .line 71
    if-eqz v4, :cond_1

    .line 72
    .line 73
    const/4 v5, 0x0

    .line 74
    if-eqz v4, :cond_0

    .line 75
    .line 76
    iget v6, p0, Lb01;->d:I

    .line 77
    .line 78
    invoke-static {v6, v5}, Landroid/opengl/GLES20;->glUniform1f(IF)V

    .line 79
    .line 80
    .line 81
    invoke-static {v0}, Ld01;->b(Ljava/lang/String;)V

    .line 82
    .line 83
    .line 84
    iget v6, p0, Lb01;->e:I

    .line 85
    .line 86
    invoke-static {v6, v2}, Landroid/opengl/GLES20;->glUniform1f(IF)V

    .line 87
    .line 88
    .line 89
    invoke-static {v0}, Ld01;->b(Ljava/lang/String;)V

    .line 90
    .line 91
    .line 92
    :cond_0
    const/4 v2, 0x4

    .line 93
    new-array v2, v2, [F

    .line 94
    .line 95
    fill-array-data v2, :array_0

    .line 96
    .line 97
    .line 98
    if-eqz v4, :cond_1

    .line 99
    .line 100
    iget v4, p0, Lb01;->f:I

    .line 101
    .line 102
    invoke-static {v4, v5}, Landroid/opengl/GLES20;->glUniform1f(IF)V

    .line 103
    .line 104
    .line 105
    invoke-static {v0}, Ld01;->b(Ljava/lang/String;)V

    .line 106
    .line 107
    .line 108
    iget p0, p0, Lb01;->g:I

    .line 109
    .line 110
    invoke-static {p0, v3, v2, v1}, Landroid/opengl/GLES20;->glUniform4fv(II[FI)V

    .line 111
    .line 112
    .line 113
    const-string p0, "glUniform4fv"

    .line 114
    .line 115
    invoke-static {p0}, Ld01;->b(Ljava/lang/String;)V

    .line 116
    .line 117
    .line 118
    :cond_1
    return-void

    .line 119
    :array_0
    .array-data 4
        0x3f800000    # 1.0f
        0x3f800000    # 1.0f
        0x3f800000    # 1.0f
        0x3f800000    # 1.0f
    .end array-data
.end method
