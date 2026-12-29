.class public final Lc01;
.super Lb01;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final j:I

.field public final k:I

.field public final l:I


# direct methods
.method public constructor <init>(Lzi0;La01;Z)V
    .locals 5

    .line 103
    sget-object v0, Lbl2;->a:Ljava/lang/String;

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 104
    invoke-virtual {p1}, Lzi0;->a()Z

    move-result v0

    const/4 v1, 0x0

    const/4 v2, 0x1

    if-eqz v0, :cond_1

    .line 105
    sget-object v0, La01;->W:La01;

    if-eq p2, v0, :cond_0

    move v0, v2

    goto :goto_0

    :cond_0
    move v0, v1

    .line 106
    :goto_0
    new-instance v3, Ljava/lang/StringBuilder;

    const-string v4, "No default sampler shader available for "

    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v3, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v3

    .line 107
    invoke-static {v3, v0}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 108
    :cond_1
    invoke-virtual {p1}, Lzi0;->a()Z

    move-result v0

    .line 109
    sget-object v3, La01;->Y:La01;

    if-ne p2, v3, :cond_2

    if-eqz v0, :cond_2

    move v1, v2

    .line 110
    :cond_2
    new-instance p2, Lal2;

    invoke-direct {p2, v0, v1, p3}, Lal2;-><init>(ZZZ)V

    .line 111
    invoke-direct {p0, p1, p2, p3}, Lc01;-><init>(Lzi0;Lal2;Z)V

    return-void
.end method

.method public constructor <init>(Lzi0;Lal2;Z)V
    .locals 2

    .line 1
    const-string v0, "sTexture"

    .line 2
    .line 3
    invoke-virtual {p1}, Lzi0;->a()Z

    .line 4
    .line 5
    .line 6
    move-result p1

    .line 7
    if-eqz p1, :cond_0

    .line 8
    .line 9
    sget-object p1, Lbl2;->b:Ljava/lang/String;

    .line 10
    .line 11
    goto :goto_0

    .line 12
    :cond_0
    sget-object p1, Lbl2;->a:Ljava/lang/String;

    .line 13
    .line 14
    :goto_0
    const-string v1, "vTextureCoord"

    .line 15
    .line 16
    :try_start_0
    invoke-virtual {p2}, Lal2;->a()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object p2

    .line 20
    if-eqz p2, :cond_1

    .line 21
    .line 22
    invoke-virtual {p2, v1}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    .line 23
    .line 24
    .line 25
    move-result v1

    .line 26
    if-eqz v1, :cond_1

    .line 27
    .line 28
    invoke-virtual {p2, v0}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    .line 29
    .line 30
    .line 31
    move-result v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 32
    if-eqz v1, :cond_1

    .line 33
    .line 34
    invoke-direct {p0, p1, p2, p3}, Lb01;-><init>(Ljava/lang/String;Ljava/lang/String;Z)V

    .line 35
    .line 36
    .line 37
    const/4 p1, -0x1

    .line 38
    iput p1, p0, Lc01;->j:I

    .line 39
    .line 40
    iput p1, p0, Lc01;->k:I

    .line 41
    .line 42
    iput p1, p0, Lc01;->l:I

    .line 43
    .line 44
    invoke-virtual {p0}, Lb01;->a()V

    .line 45
    .line 46
    .line 47
    iget p1, p0, Lb01;->a:I

    .line 48
    .line 49
    invoke-static {p1, v0}, Landroid/opengl/GLES20;->glGetUniformLocation(ILjava/lang/String;)I

    .line 50
    .line 51
    .line 52
    move-result p2

    .line 53
    iput p2, p0, Lc01;->j:I

    .line 54
    .line 55
    invoke-static {p2, v0}, Ld01;->e(ILjava/lang/String;)V

    .line 56
    .line 57
    .line 58
    const-string p2, "aTextureCoord"

    .line 59
    .line 60
    invoke-static {p1, p2}, Landroid/opengl/GLES20;->glGetAttribLocation(ILjava/lang/String;)I

    .line 61
    .line 62
    .line 63
    move-result p3

    .line 64
    iput p3, p0, Lc01;->l:I

    .line 65
    .line 66
    invoke-static {p3, p2}, Ld01;->e(ILjava/lang/String;)V

    .line 67
    .line 68
    .line 69
    const-string p2, "uTexMatrix"

    .line 70
    .line 71
    invoke-static {p1, p2}, Landroid/opengl/GLES20;->glGetUniformLocation(ILjava/lang/String;)I

    .line 72
    .line 73
    .line 74
    move-result p1

    .line 75
    iput p1, p0, Lc01;->k:I

    .line 76
    .line 77
    invoke-static {p1, p2}, Ld01;->e(ILjava/lang/String;)V

    .line 78
    .line 79
    .line 80
    return-void

    .line 81
    :cond_1
    :try_start_1
    new-instance p0, Ljava/lang/IllegalArgumentException;

    .line 82
    .line 83
    const-string p1, "Invalid fragment shader"

    .line 84
    .line 85
    invoke-direct {p0, p1}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 86
    .line 87
    .line 88
    throw p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 89
    :catchall_0
    move-exception p0

    .line 90
    instance-of p1, p0, Ljava/lang/IllegalArgumentException;

    .line 91
    .line 92
    if-eqz p1, :cond_2

    .line 93
    .line 94
    throw p0

    .line 95
    :cond_2
    new-instance p1, Ljava/lang/IllegalArgumentException;

    .line 96
    .line 97
    const-string p2, "Unable retrieve fragment shader source"

    .line 98
    .line 99
    invoke-direct {p1, p2, p0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 100
    .line 101
    .line 102
    throw p1
.end method


# virtual methods
.method public final b()V
    .locals 7

    .line 1
    invoke-super {p0}, Lb01;->b()V

    .line 2
    .line 3
    .line 4
    iget v0, p0, Lc01;->j:I

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    invoke-static {v0, v1}, Landroid/opengl/GLES20;->glUniform1i(II)V

    .line 8
    .line 9
    .line 10
    iget v0, p0, Lc01;->l:I

    .line 11
    .line 12
    invoke-static {v0}, Landroid/opengl/GLES20;->glEnableVertexAttribArray(I)V

    .line 13
    .line 14
    .line 15
    const-string v0, "glEnableVertexAttribArray"

    .line 16
    .line 17
    invoke-static {v0}, Ld01;->b(Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    const/4 v4, 0x0

    .line 21
    sget-object v6, Ld01;->d:Ljava/nio/FloatBuffer;

    .line 22
    .line 23
    iget v1, p0, Lc01;->l:I

    .line 24
    .line 25
    const/4 v2, 0x2

    .line 26
    const/16 v3, 0x1406

    .line 27
    .line 28
    const/4 v5, 0x0

    .line 29
    invoke-static/range {v1 .. v6}, Landroid/opengl/GLES20;->glVertexAttribPointer(IIIZILjava/nio/Buffer;)V

    .line 30
    .line 31
    .line 32
    const-string p0, "glVertexAttribPointer"

    .line 33
    .line 34
    invoke-static {p0}, Ld01;->b(Ljava/lang/String;)V

    .line 35
    .line 36
    .line 37
    return-void
.end method
