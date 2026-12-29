.class public final Lkq0;
.super Landroid/graphics/drawable/Drawable;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/graphics/drawable/Drawable$Callback;
.implements Lvy2;
.implements Luy2;


# instance fields
.field public W:Lvy2;

.field public final X:Lnh0;

.field public final Y:[Landroid/graphics/drawable/Drawable;

.field public final Z:[Lmh0;

.field public final a0:Landroid/graphics/Rect;

.field public b0:Z

.field public c0:Z

.field public d0:Z

.field public final e0:[Landroid/graphics/drawable/Drawable;

.field public final f0:B

.field public g0:B

.field public h0:I

.field public i0:J

.field public final j0:[I

.field public final k0:[I

.field public l0:I

.field public final m0:[Z

.field public n0:I

.field public o0:Z

.field public final p0:Z


# direct methods
.method public constructor <init>([Landroid/graphics/drawable/Drawable;)V
    .locals 6

    .line 1
    invoke-direct {p0}, Landroid/graphics/drawable/Drawable;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lnh0;

    .line 5
    .line 6
    invoke-direct {v0}, Lnh0;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lkq0;->X:Lnh0;

    .line 10
    .line 11
    new-instance v0, Landroid/graphics/Rect;

    .line 12
    .line 13
    invoke-direct {v0}, Landroid/graphics/Rect;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object v0, p0, Lkq0;->a0:Landroid/graphics/Rect;

    .line 17
    .line 18
    const/4 v0, 0x0

    .line 19
    iput-boolean v0, p0, Lkq0;->b0:Z

    .line 20
    .line 21
    iput-boolean v0, p0, Lkq0;->c0:Z

    .line 22
    .line 23
    iput-boolean v0, p0, Lkq0;->d0:Z

    .line 24
    .line 25
    iput-object p1, p0, Lkq0;->Y:[Landroid/graphics/drawable/Drawable;

    .line 26
    .line 27
    move v1, v0

    .line 28
    :goto_0
    iget-object v2, p0, Lkq0;->Y:[Landroid/graphics/drawable/Drawable;

    .line 29
    .line 30
    array-length v3, v2

    .line 31
    if-ge v1, v3, :cond_0

    .line 32
    .line 33
    aget-object v2, v2, v1

    .line 34
    .line 35
    invoke-static {v2, p0, p0}, Lqz3;->c(Landroid/graphics/drawable/Drawable;Landroid/graphics/drawable/Drawable$Callback;Lvy2;)V

    .line 36
    .line 37
    .line 38
    add-int/lit8 v1, v1, 0x1

    .line 39
    .line 40
    goto :goto_0

    .line 41
    :cond_0
    array-length v1, v2

    .line 42
    new-array v1, v1, [Lmh0;

    .line 43
    .line 44
    iput-object v1, p0, Lkq0;->Z:[Lmh0;

    .line 45
    .line 46
    const/4 v1, 0x1

    .line 47
    iput-boolean v1, p0, Lkq0;->p0:Z

    .line 48
    .line 49
    array-length v2, p1

    .line 50
    if-lt v2, v1, :cond_1

    .line 51
    .line 52
    iput-object p1, p0, Lkq0;->e0:[Landroid/graphics/drawable/Drawable;

    .line 53
    .line 54
    array-length v2, p1

    .line 55
    new-array v2, v2, [I

    .line 56
    .line 57
    iput-object v2, p0, Lkq0;->j0:[I

    .line 58
    .line 59
    array-length v3, p1

    .line 60
    new-array v3, v3, [I

    .line 61
    .line 62
    iput-object v3, p0, Lkq0;->k0:[I

    .line 63
    .line 64
    const/16 v4, 0xff

    .line 65
    .line 66
    iput v4, p0, Lkq0;->l0:I

    .line 67
    .line 68
    array-length p1, p1

    .line 69
    new-array p1, p1, [Z

    .line 70
    .line 71
    iput-object p1, p0, Lkq0;->m0:[Z

    .line 72
    .line 73
    iput v0, p0, Lkq0;->n0:I

    .line 74
    .line 75
    const/4 v5, 0x2

    .line 76
    iput-byte v5, p0, Lkq0;->f0:B

    .line 77
    .line 78
    iput-byte v5, p0, Lkq0;->g0:B

    .line 79
    .line 80
    invoke-static {v2, v0}, Ljava/util/Arrays;->fill([II)V

    .line 81
    .line 82
    .line 83
    aput v4, v2, v0

    .line 84
    .line 85
    invoke-static {v3, v0}, Ljava/util/Arrays;->fill([II)V

    .line 86
    .line 87
    .line 88
    aput v4, v3, v0

    .line 89
    .line 90
    invoke-static {p1, v0}, Ljava/util/Arrays;->fill([ZZ)V

    .line 91
    .line 92
    .line 93
    aput-boolean v1, p1, v0

    .line 94
    .line 95
    return-void

    .line 96
    :cond_1
    const-string p0, "At least one layer required!"

    .line 97
    .line 98
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 99
    .line 100
    .line 101
    const/4 p0, 0x0

    .line 102
    throw p0
.end method


# virtual methods
.method public final a()V
    .locals 1

    .line 1
    iget v0, p0, Lkq0;->n0:I

    .line 2
    .line 3
    add-int/lit8 v0, v0, -0x1

    .line 4
    .line 5
    iput v0, p0, Lkq0;->n0:I

    .line 6
    .line 7
    invoke-virtual {p0}, Lkq0;->invalidateSelf()V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final b()V
    .locals 5

    .line 1
    const/4 v0, 0x2

    .line 2
    iput-byte v0, p0, Lkq0;->g0:B

    .line 3
    .line 4
    iget-object v0, p0, Lkq0;->e0:[Landroid/graphics/drawable/Drawable;

    .line 5
    .line 6
    array-length v0, v0

    .line 7
    const/4 v1, 0x0

    .line 8
    move v2, v1

    .line 9
    :goto_0
    if-ge v2, v0, :cond_1

    .line 10
    .line 11
    iget-object v3, p0, Lkq0;->m0:[Z

    .line 12
    .line 13
    aget-boolean v3, v3, v2

    .line 14
    .line 15
    if-eqz v3, :cond_0

    .line 16
    .line 17
    const/16 v3, 0xff

    .line 18
    .line 19
    goto :goto_1

    .line 20
    :cond_0
    move v3, v1

    .line 21
    :goto_1
    iget-object v4, p0, Lkq0;->k0:[I

    .line 22
    .line 23
    aput v3, v4, v2

    .line 24
    .line 25
    add-int/lit8 v2, v2, 0x1

    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_1
    invoke-virtual {p0}, Lkq0;->invalidateSelf()V

    .line 29
    .line 30
    .line 31
    return-void
.end method

.method public final c(I)Landroid/graphics/drawable/Drawable;
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    const/4 v1, 0x1

    .line 3
    if-ltz p1, :cond_0

    .line 4
    .line 5
    move v2, v1

    .line 6
    goto :goto_0

    .line 7
    :cond_0
    move v2, v0

    .line 8
    :goto_0
    invoke-static {v2}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 9
    .line 10
    .line 11
    move-result-object v2

    .line 12
    invoke-static {v2}, Llv3;->b(Ljava/lang/Boolean;)V

    .line 13
    .line 14
    .line 15
    iget-object p0, p0, Lkq0;->Y:[Landroid/graphics/drawable/Drawable;

    .line 16
    .line 17
    array-length v2, p0

    .line 18
    if-ge p1, v2, :cond_1

    .line 19
    .line 20
    move v0, v1

    .line 21
    :cond_1
    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    invoke-static {v0}, Llv3;->b(Ljava/lang/Boolean;)V

    .line 26
    .line 27
    .line 28
    aget-object p0, p0, p1

    .line 29
    .line 30
    return-object p0
.end method

.method public final d(Landroid/graphics/drawable/Drawable;I)Landroid/graphics/drawable/Drawable;
    .locals 7

    .line 1
    const/4 v0, 0x1

    .line 2
    const/4 v1, 0x0

    .line 3
    if-ltz p2, :cond_0

    .line 4
    .line 5
    move v2, v0

    .line 6
    goto :goto_0

    .line 7
    :cond_0
    move v2, v1

    .line 8
    :goto_0
    const/4 v3, 0x0

    .line 9
    if-eqz v2, :cond_b

    .line 10
    .line 11
    iget-object v2, p0, Lkq0;->Y:[Landroid/graphics/drawable/Drawable;

    .line 12
    .line 13
    array-length v4, v2

    .line 14
    if-ge p2, v4, :cond_1

    .line 15
    .line 16
    move v4, v0

    .line 17
    goto :goto_1

    .line 18
    :cond_1
    move v4, v1

    .line 19
    :goto_1
    if-eqz v4, :cond_a

    .line 20
    .line 21
    aget-object v4, v2, p2

    .line 22
    .line 23
    if-eq p1, v4, :cond_9

    .line 24
    .line 25
    if-eqz p1, :cond_2

    .line 26
    .line 27
    iget-boolean v5, p0, Lkq0;->d0:Z

    .line 28
    .line 29
    if-eqz v5, :cond_2

    .line 30
    .line 31
    invoke-virtual {p1}, Landroid/graphics/drawable/Drawable;->mutate()Landroid/graphics/drawable/Drawable;

    .line 32
    .line 33
    .line 34
    :cond_2
    aget-object v5, v2, p2

    .line 35
    .line 36
    invoke-static {v5, v3, v3}, Lqz3;->c(Landroid/graphics/drawable/Drawable;Landroid/graphics/drawable/Drawable$Callback;Lvy2;)V

    .line 37
    .line 38
    .line 39
    invoke-static {p1, v3, v3}, Lqz3;->c(Landroid/graphics/drawable/Drawable;Landroid/graphics/drawable/Drawable$Callback;Lvy2;)V

    .line 40
    .line 41
    .line 42
    if-eqz p1, :cond_8

    .line 43
    .line 44
    iget-object v3, p0, Lkq0;->X:Lnh0;

    .line 45
    .line 46
    if-eqz v3, :cond_8

    .line 47
    .line 48
    iget v5, v3, Lnh0;->a:I

    .line 49
    .line 50
    const/4 v6, -0x1

    .line 51
    if-eq v5, v6, :cond_3

    .line 52
    .line 53
    invoke-virtual {p1, v5}, Landroid/graphics/drawable/Drawable;->setAlpha(I)V

    .line 54
    .line 55
    .line 56
    :cond_3
    iget-boolean v5, v3, Lnh0;->b:Z

    .line 57
    .line 58
    if-eqz v5, :cond_4

    .line 59
    .line 60
    invoke-virtual {p1}, Landroid/graphics/drawable/Drawable;->mutate()Landroid/graphics/drawable/Drawable;

    .line 61
    .line 62
    .line 63
    iget-object v5, v3, Lnh0;->c:Landroid/graphics/ColorFilter;

    .line 64
    .line 65
    invoke-virtual {p1, v5}, Landroid/graphics/drawable/Drawable;->setColorFilter(Landroid/graphics/ColorFilter;)V

    .line 66
    .line 67
    .line 68
    :cond_4
    iget v5, v3, Lnh0;->d:I

    .line 69
    .line 70
    if-eq v5, v6, :cond_6

    .line 71
    .line 72
    if-eqz v5, :cond_5

    .line 73
    .line 74
    move v5, v0

    .line 75
    goto :goto_2

    .line 76
    :cond_5
    move v5, v1

    .line 77
    :goto_2
    invoke-virtual {p1, v5}, Landroid/graphics/drawable/Drawable;->setDither(Z)V

    .line 78
    .line 79
    .line 80
    :cond_6
    iget v3, v3, Lnh0;->e:I

    .line 81
    .line 82
    if-eq v3, v6, :cond_8

    .line 83
    .line 84
    if-nez v3, :cond_7

    .line 85
    .line 86
    move v0, v1

    .line 87
    :cond_7
    invoke-virtual {p1, v0}, Landroid/graphics/drawable/Drawable;->setFilterBitmap(Z)V

    .line 88
    .line 89
    .line 90
    :cond_8
    invoke-static {p1, p0}, Lqz3;->a(Landroid/graphics/drawable/Drawable;Landroid/graphics/drawable/Drawable;)V

    .line 91
    .line 92
    .line 93
    invoke-static {p1, p0, p0}, Lqz3;->c(Landroid/graphics/drawable/Drawable;Landroid/graphics/drawable/Drawable$Callback;Lvy2;)V

    .line 94
    .line 95
    .line 96
    iput-boolean v1, p0, Lkq0;->c0:Z

    .line 97
    .line 98
    aput-object p1, v2, p2

    .line 99
    .line 100
    invoke-virtual {p0}, Lkq0;->invalidateSelf()V

    .line 101
    .line 102
    .line 103
    :cond_9
    return-object v4

    .line 104
    :cond_a
    invoke-static {}, Lp42;->a()V

    .line 105
    .line 106
    .line 107
    return-object v3

    .line 108
    :cond_b
    invoke-static {}, Lp42;->a()V

    .line 109
    .line 110
    .line 111
    return-object v3
.end method

.method public final draw(Landroid/graphics/Canvas;)V
    .locals 12

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-byte v0, p0, Lkq0;->g0:B

    .line 5
    .line 6
    iget-object v1, p0, Lkq0;->k0:[I

    .line 7
    .line 8
    iget-object v2, p0, Lkq0;->e0:[Landroid/graphics/drawable/Drawable;

    .line 9
    .line 10
    const/4 v3, 0x2

    .line 11
    const/4 v4, 0x0

    .line 12
    const/4 v5, 0x1

    .line 13
    if-eqz v0, :cond_3

    .line 14
    .line 15
    if-eq v0, v5, :cond_0

    .line 16
    .line 17
    move v0, v5

    .line 18
    goto :goto_1

    .line 19
    :cond_0
    iget v0, p0, Lkq0;->h0:I

    .line 20
    .line 21
    if-lez v0, :cond_2

    .line 22
    .line 23
    invoke-static {}, Landroid/os/SystemClock;->uptimeMillis()J

    .line 24
    .line 25
    .line 26
    move-result-wide v6

    .line 27
    iget-wide v8, p0, Lkq0;->i0:J

    .line 28
    .line 29
    sub-long/2addr v6, v8

    .line 30
    long-to-float v0, v6

    .line 31
    iget v6, p0, Lkq0;->h0:I

    .line 32
    .line 33
    int-to-float v6, v6

    .line 34
    div-float/2addr v0, v6

    .line 35
    invoke-virtual {p0, v0}, Lkq0;->e(F)Z

    .line 36
    .line 37
    .line 38
    move-result v0

    .line 39
    if-nez v0, :cond_1

    .line 40
    .line 41
    move v3, v5

    .line 42
    :cond_1
    iput-byte v3, p0, Lkq0;->g0:B

    .line 43
    .line 44
    goto :goto_1

    .line 45
    :cond_2
    const-string p0, "Check failed."

    .line 46
    .line 47
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    return-void

    .line 51
    :cond_3
    iget-object v0, p0, Lkq0;->j0:[I

    .line 52
    .line 53
    array-length v6, v2

    .line 54
    invoke-static {v1, v4, v0, v4, v6}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 55
    .line 56
    .line 57
    invoke-static {}, Landroid/os/SystemClock;->uptimeMillis()J

    .line 58
    .line 59
    .line 60
    move-result-wide v6

    .line 61
    iput-wide v6, p0, Lkq0;->i0:J

    .line 62
    .line 63
    iget v0, p0, Lkq0;->h0:I

    .line 64
    .line 65
    if-nez v0, :cond_4

    .line 66
    .line 67
    const/high16 v0, 0x3f800000    # 1.0f

    .line 68
    .line 69
    goto :goto_0

    .line 70
    :cond_4
    const/4 v0, 0x0

    .line 71
    :goto_0
    invoke-virtual {p0, v0}, Lkq0;->e(F)Z

    .line 72
    .line 73
    .line 74
    move-result v0

    .line 75
    iget-boolean v6, p0, Lkq0;->o0:Z

    .line 76
    .line 77
    if-nez v6, :cond_5

    .line 78
    .line 79
    iget-byte v6, p0, Lkq0;->f0:B

    .line 80
    .line 81
    if-ltz v6, :cond_5

    .line 82
    .line 83
    iget-object v7, p0, Lkq0;->m0:[Z

    .line 84
    .line 85
    array-length v8, v7

    .line 86
    if-ge v6, v8, :cond_5

    .line 87
    .line 88
    aget-boolean v6, v7, v6

    .line 89
    .line 90
    if-eqz v6, :cond_5

    .line 91
    .line 92
    iput-boolean v5, p0, Lkq0;->o0:Z

    .line 93
    .line 94
    :cond_5
    if-nez v0, :cond_6

    .line 95
    .line 96
    move v3, v5

    .line 97
    :cond_6
    iput-byte v3, p0, Lkq0;->g0:B

    .line 98
    .line 99
    :goto_1
    array-length v3, v2

    .line 100
    move v6, v4

    .line 101
    :goto_2
    if-ge v6, v3, :cond_9

    .line 102
    .line 103
    aget-object v7, v2, v6

    .line 104
    .line 105
    aget v8, v1, v6

    .line 106
    .line 107
    iget v9, p0, Lkq0;->l0:I

    .line 108
    .line 109
    mul-int/2addr v8, v9

    .line 110
    int-to-double v8, v8

    .line 111
    const-wide v10, 0x406fe00000000000L    # 255.0

    .line 112
    .line 113
    .line 114
    .line 115
    .line 116
    div-double/2addr v8, v10

    .line 117
    invoke-static {v8, v9}, Ljava/lang/Math;->ceil(D)D

    .line 118
    .line 119
    .line 120
    move-result-wide v8

    .line 121
    double-to-int v8, v8

    .line 122
    if-eqz v7, :cond_8

    .line 123
    .line 124
    if-lez v8, :cond_8

    .line 125
    .line 126
    iget v9, p0, Lkq0;->n0:I

    .line 127
    .line 128
    add-int/2addr v9, v5

    .line 129
    iput v9, p0, Lkq0;->n0:I

    .line 130
    .line 131
    iget-boolean v9, p0, Lkq0;->p0:Z

    .line 132
    .line 133
    if-eqz v9, :cond_7

    .line 134
    .line 135
    invoke-virtual {v7}, Landroid/graphics/drawable/Drawable;->mutate()Landroid/graphics/drawable/Drawable;

    .line 136
    .line 137
    .line 138
    :cond_7
    invoke-virtual {v7, v8}, Landroid/graphics/drawable/Drawable;->setAlpha(I)V

    .line 139
    .line 140
    .line 141
    iget v8, p0, Lkq0;->n0:I

    .line 142
    .line 143
    add-int/lit8 v8, v8, -0x1

    .line 144
    .line 145
    iput v8, p0, Lkq0;->n0:I

    .line 146
    .line 147
    invoke-virtual {v7, p1}, Landroid/graphics/drawable/Drawable;->draw(Landroid/graphics/Canvas;)V

    .line 148
    .line 149
    .line 150
    :cond_8
    add-int/lit8 v6, v6, 0x1

    .line 151
    .line 152
    goto :goto_2

    .line 153
    :cond_9
    if-eqz v0, :cond_b

    .line 154
    .line 155
    iget-boolean p1, p0, Lkq0;->o0:Z

    .line 156
    .line 157
    if-nez p1, :cond_a

    .line 158
    .line 159
    return-void

    .line 160
    :cond_a
    iput-boolean v4, p0, Lkq0;->o0:Z

    .line 161
    .line 162
    return-void

    .line 163
    :cond_b
    invoke-virtual {p0}, Lkq0;->invalidateSelf()V

    .line 164
    .line 165
    .line 166
    return-void
.end method

.method public final e(F)Z
    .locals 9

    .line 1
    iget-object v0, p0, Lkq0;->e0:[Landroid/graphics/drawable/Drawable;

    .line 2
    .line 3
    array-length v0, v0

    .line 4
    const/4 v1, 0x1

    .line 5
    const/4 v2, 0x0

    .line 6
    move v4, v1

    .line 7
    move v3, v2

    .line 8
    :goto_0
    if-ge v3, v0, :cond_5

    .line 9
    .line 10
    iget-object v5, p0, Lkq0;->m0:[Z

    .line 11
    .line 12
    aget-boolean v5, v5, v3

    .line 13
    .line 14
    if-eqz v5, :cond_0

    .line 15
    .line 16
    move v6, v1

    .line 17
    goto :goto_1

    .line 18
    :cond_0
    const/4 v6, -0x1

    .line 19
    :goto_1
    iget-object v7, p0, Lkq0;->j0:[I

    .line 20
    .line 21
    aget v7, v7, v3

    .line 22
    .line 23
    int-to-float v7, v7

    .line 24
    const/16 v8, 0xff

    .line 25
    .line 26
    mul-int/2addr v6, v8

    .line 27
    int-to-float v6, v6

    .line 28
    mul-float/2addr v6, p1

    .line 29
    add-float/2addr v6, v7

    .line 30
    float-to-int v6, v6

    .line 31
    iget-object v7, p0, Lkq0;->k0:[I

    .line 32
    .line 33
    aput v6, v7, v3

    .line 34
    .line 35
    if-gez v6, :cond_1

    .line 36
    .line 37
    aput v2, v7, v3

    .line 38
    .line 39
    :cond_1
    aget v6, v7, v3

    .line 40
    .line 41
    if-le v6, v8, :cond_2

    .line 42
    .line 43
    aput v8, v7, v3

    .line 44
    .line 45
    :cond_2
    if-eqz v5, :cond_3

    .line 46
    .line 47
    aget v6, v7, v3

    .line 48
    .line 49
    if-ge v6, v8, :cond_3

    .line 50
    .line 51
    move v4, v2

    .line 52
    :cond_3
    if-nez v5, :cond_4

    .line 53
    .line 54
    aget v5, v7, v3

    .line 55
    .line 56
    if-lez v5, :cond_4

    .line 57
    .line 58
    move v4, v2

    .line 59
    :cond_4
    add-int/lit8 v3, v3, 0x1

    .line 60
    .line 61
    goto :goto_0

    .line 62
    :cond_5
    return v4
.end method

.method public final getAlpha()I
    .locals 0

    .line 1
    iget p0, p0, Lkq0;->l0:I

    .line 2
    .line 3
    return p0
.end method

.method public final getIntrinsicHeight()I
    .locals 5

    .line 1
    const/4 v0, -0x1

    .line 2
    const/4 v1, 0x0

    .line 3
    move v2, v0

    .line 4
    :goto_0
    iget-object v3, p0, Lkq0;->Y:[Landroid/graphics/drawable/Drawable;

    .line 5
    .line 6
    array-length v4, v3

    .line 7
    if-ge v1, v4, :cond_1

    .line 8
    .line 9
    aget-object v3, v3, v1

    .line 10
    .line 11
    if-eqz v3, :cond_0

    .line 12
    .line 13
    invoke-virtual {v3}, Landroid/graphics/drawable/Drawable;->getIntrinsicHeight()I

    .line 14
    .line 15
    .line 16
    move-result v3

    .line 17
    invoke-static {v2, v3}, Ljava/lang/Math;->max(II)I

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    :cond_0
    add-int/lit8 v1, v1, 0x1

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_1
    if-lez v2, :cond_2

    .line 25
    .line 26
    return v2

    .line 27
    :cond_2
    return v0
.end method

.method public final getIntrinsicWidth()I
    .locals 5

    .line 1
    const/4 v0, -0x1

    .line 2
    const/4 v1, 0x0

    .line 3
    move v2, v0

    .line 4
    :goto_0
    iget-object v3, p0, Lkq0;->Y:[Landroid/graphics/drawable/Drawable;

    .line 5
    .line 6
    array-length v4, v3

    .line 7
    if-ge v1, v4, :cond_1

    .line 8
    .line 9
    aget-object v3, v3, v1

    .line 10
    .line 11
    if-eqz v3, :cond_0

    .line 12
    .line 13
    invoke-virtual {v3}, Landroid/graphics/drawable/Drawable;->getIntrinsicWidth()I

    .line 14
    .line 15
    .line 16
    move-result v3

    .line 17
    invoke-static {v2, v3}, Ljava/lang/Math;->max(II)I

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    :cond_0
    add-int/lit8 v1, v1, 0x1

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_1
    if-lez v2, :cond_2

    .line 25
    .line 26
    return v2

    .line 27
    :cond_2
    return v0
.end method

.method public final getOpacity()I
    .locals 3

    .line 1
    iget-object p0, p0, Lkq0;->Y:[Landroid/graphics/drawable/Drawable;

    .line 2
    .line 3
    array-length v0, p0

    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    const/4 p0, -0x2

    .line 7
    return p0

    .line 8
    :cond_0
    const/4 v0, 0x1

    .line 9
    const/4 v1, -0x1

    .line 10
    :goto_0
    array-length v2, p0

    .line 11
    if-ge v0, v2, :cond_2

    .line 12
    .line 13
    aget-object v2, p0, v0

    .line 14
    .line 15
    if-eqz v2, :cond_1

    .line 16
    .line 17
    invoke-virtual {v2}, Landroid/graphics/drawable/Drawable;->getOpacity()I

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    invoke-static {v1, v2}, Landroid/graphics/drawable/Drawable;->resolveOpacity(II)I

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    :cond_1
    add-int/lit8 v0, v0, 0x1

    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_2
    return v1
.end method

.method public final getPadding(Landroid/graphics/Rect;)Z
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    iput v0, p1, Landroid/graphics/Rect;->left:I

    .line 3
    .line 4
    iput v0, p1, Landroid/graphics/Rect;->top:I

    .line 5
    .line 6
    iput v0, p1, Landroid/graphics/Rect;->right:I

    .line 7
    .line 8
    iput v0, p1, Landroid/graphics/Rect;->bottom:I

    .line 9
    .line 10
    :goto_0
    iget-object v1, p0, Lkq0;->Y:[Landroid/graphics/drawable/Drawable;

    .line 11
    .line 12
    array-length v2, v1

    .line 13
    if-ge v0, v2, :cond_1

    .line 14
    .line 15
    aget-object v1, v1, v0

    .line 16
    .line 17
    if-eqz v1, :cond_0

    .line 18
    .line 19
    iget-object v2, p0, Lkq0;->a0:Landroid/graphics/Rect;

    .line 20
    .line 21
    invoke-virtual {v1, v2}, Landroid/graphics/drawable/Drawable;->getPadding(Landroid/graphics/Rect;)Z

    .line 22
    .line 23
    .line 24
    iget v1, p1, Landroid/graphics/Rect;->left:I

    .line 25
    .line 26
    iget v3, v2, Landroid/graphics/Rect;->left:I

    .line 27
    .line 28
    invoke-static {v1, v3}, Ljava/lang/Math;->max(II)I

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    iput v1, p1, Landroid/graphics/Rect;->left:I

    .line 33
    .line 34
    iget v1, p1, Landroid/graphics/Rect;->top:I

    .line 35
    .line 36
    iget v3, v2, Landroid/graphics/Rect;->top:I

    .line 37
    .line 38
    invoke-static {v1, v3}, Ljava/lang/Math;->max(II)I

    .line 39
    .line 40
    .line 41
    move-result v1

    .line 42
    iput v1, p1, Landroid/graphics/Rect;->top:I

    .line 43
    .line 44
    iget v1, p1, Landroid/graphics/Rect;->right:I

    .line 45
    .line 46
    iget v3, v2, Landroid/graphics/Rect;->right:I

    .line 47
    .line 48
    invoke-static {v1, v3}, Ljava/lang/Math;->max(II)I

    .line 49
    .line 50
    .line 51
    move-result v1

    .line 52
    iput v1, p1, Landroid/graphics/Rect;->right:I

    .line 53
    .line 54
    iget v1, p1, Landroid/graphics/Rect;->bottom:I

    .line 55
    .line 56
    iget v2, v2, Landroid/graphics/Rect;->bottom:I

    .line 57
    .line 58
    invoke-static {v1, v2}, Ljava/lang/Math;->max(II)I

    .line 59
    .line 60
    .line 61
    move-result v1

    .line 62
    iput v1, p1, Landroid/graphics/Rect;->bottom:I

    .line 63
    .line 64
    :cond_0
    add-int/lit8 v0, v0, 0x1

    .line 65
    .line 66
    goto :goto_0

    .line 67
    :cond_1
    const/4 p0, 0x1

    .line 68
    return p0
.end method

.method public final getRootBounds(Landroid/graphics/RectF;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lkq0;->W:Lvy2;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-interface {v0, p1}, Lvy2;->getRootBounds(Landroid/graphics/RectF;)V

    .line 6
    .line 7
    .line 8
    return-void

    .line 9
    :cond_0
    invoke-virtual {p0}, Landroid/graphics/drawable/Drawable;->getBounds()Landroid/graphics/Rect;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-virtual {p1, p0}, Landroid/graphics/RectF;->set(Landroid/graphics/Rect;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public final getTransform(Landroid/graphics/Matrix;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lkq0;->W:Lvy2;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-interface {p0, p1}, Lvy2;->getTransform(Landroid/graphics/Matrix;)V

    .line 6
    .line 7
    .line 8
    return-void

    .line 9
    :cond_0
    invoke-virtual {p1}, Landroid/graphics/Matrix;->reset()V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public final invalidateDrawable(Landroid/graphics/drawable/Drawable;)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Lkq0;->invalidateSelf()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public final invalidateSelf()V
    .locals 1

    .line 1
    iget v0, p0, Lkq0;->n0:I

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    invoke-super {p0}, Landroid/graphics/drawable/Drawable;->invalidateSelf()V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method public final isStateful()Z
    .locals 5

    .line 1
    iget-boolean v0, p0, Lkq0;->c0:Z

    .line 2
    .line 3
    if-nez v0, :cond_3

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    iput-boolean v0, p0, Lkq0;->b0:Z

    .line 7
    .line 8
    move v1, v0

    .line 9
    :goto_0
    iget-object v2, p0, Lkq0;->Y:[Landroid/graphics/drawable/Drawable;

    .line 10
    .line 11
    array-length v3, v2

    .line 12
    const/4 v4, 0x1

    .line 13
    if-ge v1, v3, :cond_2

    .line 14
    .line 15
    aget-object v2, v2, v1

    .line 16
    .line 17
    iget-boolean v3, p0, Lkq0;->b0:Z

    .line 18
    .line 19
    if-eqz v2, :cond_0

    .line 20
    .line 21
    invoke-virtual {v2}, Landroid/graphics/drawable/Drawable;->isStateful()Z

    .line 22
    .line 23
    .line 24
    move-result v2

    .line 25
    if-nez v2, :cond_1

    .line 26
    .line 27
    :cond_0
    move v4, v0

    .line 28
    :cond_1
    or-int/2addr v3, v4

    .line 29
    iput-boolean v3, p0, Lkq0;->b0:Z

    .line 30
    .line 31
    add-int/lit8 v1, v1, 0x1

    .line 32
    .line 33
    goto :goto_0

    .line 34
    :cond_2
    iput-boolean v4, p0, Lkq0;->c0:Z

    .line 35
    .line 36
    :cond_3
    iget-boolean p0, p0, Lkq0;->b0:Z

    .line 37
    .line 38
    return p0
.end method

.method public final mutate()Landroid/graphics/drawable/Drawable;
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    :goto_0
    iget-object v1, p0, Lkq0;->Y:[Landroid/graphics/drawable/Drawable;

    .line 3
    .line 4
    array-length v2, v1

    .line 5
    if-ge v0, v2, :cond_1

    .line 6
    .line 7
    aget-object v1, v1, v0

    .line 8
    .line 9
    if-eqz v1, :cond_0

    .line 10
    .line 11
    invoke-virtual {v1}, Landroid/graphics/drawable/Drawable;->mutate()Landroid/graphics/drawable/Drawable;

    .line 12
    .line 13
    .line 14
    :cond_0
    add-int/lit8 v0, v0, 0x1

    .line 15
    .line 16
    goto :goto_0

    .line 17
    :cond_1
    const/4 v0, 0x1

    .line 18
    iput-boolean v0, p0, Lkq0;->d0:Z

    .line 19
    .line 20
    return-object p0
.end method

.method public final onBoundsChange(Landroid/graphics/Rect;)V
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    :goto_0
    iget-object v1, p0, Lkq0;->Y:[Landroid/graphics/drawable/Drawable;

    .line 3
    .line 4
    array-length v2, v1

    .line 5
    if-ge v0, v2, :cond_1

    .line 6
    .line 7
    aget-object v1, v1, v0

    .line 8
    .line 9
    if-eqz v1, :cond_0

    .line 10
    .line 11
    invoke-virtual {v1, p1}, Landroid/graphics/drawable/Drawable;->setBounds(Landroid/graphics/Rect;)V

    .line 12
    .line 13
    .line 14
    :cond_0
    add-int/lit8 v0, v0, 0x1

    .line 15
    .line 16
    goto :goto_0

    .line 17
    :cond_1
    return-void
.end method

.method public final onLevelChange(I)Z
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    move v1, v0

    .line 3
    :goto_0
    iget-object v2, p0, Lkq0;->Y:[Landroid/graphics/drawable/Drawable;

    .line 4
    .line 5
    array-length v3, v2

    .line 6
    if-ge v0, v3, :cond_1

    .line 7
    .line 8
    aget-object v2, v2, v0

    .line 9
    .line 10
    if-eqz v2, :cond_0

    .line 11
    .line 12
    invoke-virtual {v2, p1}, Landroid/graphics/drawable/Drawable;->setLevel(I)Z

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    if-eqz v2, :cond_0

    .line 17
    .line 18
    const/4 v1, 0x1

    .line 19
    :cond_0
    add-int/lit8 v0, v0, 0x1

    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_1
    return v1
.end method

.method public final onStateChange([I)Z
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    move v1, v0

    .line 3
    :goto_0
    iget-object v2, p0, Lkq0;->Y:[Landroid/graphics/drawable/Drawable;

    .line 4
    .line 5
    array-length v3, v2

    .line 6
    if-ge v0, v3, :cond_1

    .line 7
    .line 8
    aget-object v2, v2, v0

    .line 9
    .line 10
    if-eqz v2, :cond_0

    .line 11
    .line 12
    invoke-virtual {v2, p1}, Landroid/graphics/drawable/Drawable;->setState([I)Z

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    if-eqz v2, :cond_0

    .line 17
    .line 18
    const/4 v1, 0x1

    .line 19
    :cond_0
    add-int/lit8 v0, v0, 0x1

    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_1
    return v1
.end method

.method public final scheduleDrawable(Landroid/graphics/drawable/Drawable;Ljava/lang/Runnable;J)V
    .locals 0

    .line 1
    invoke-virtual {p0, p2, p3, p4}, Landroid/graphics/drawable/Drawable;->scheduleSelf(Ljava/lang/Runnable;J)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public final setAlpha(I)V
    .locals 1

    .line 1
    iget v0, p0, Lkq0;->l0:I

    .line 2
    .line 3
    if-eq v0, p1, :cond_0

    .line 4
    .line 5
    iput p1, p0, Lkq0;->l0:I

    .line 6
    .line 7
    invoke-virtual {p0}, Lkq0;->invalidateSelf()V

    .line 8
    .line 9
    .line 10
    :cond_0
    return-void
.end method

.method public final setColorFilter(Landroid/graphics/ColorFilter;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lkq0;->X:Lnh0;

    .line 2
    .line 3
    iput-object p1, v0, Lnh0;->c:Landroid/graphics/ColorFilter;

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    if-eqz p1, :cond_0

    .line 7
    .line 8
    const/4 v2, 0x1

    .line 9
    goto :goto_0

    .line 10
    :cond_0
    move v2, v1

    .line 11
    :goto_0
    iput-boolean v2, v0, Lnh0;->b:Z

    .line 12
    .line 13
    :goto_1
    iget-object v0, p0, Lkq0;->Y:[Landroid/graphics/drawable/Drawable;

    .line 14
    .line 15
    array-length v2, v0

    .line 16
    if-ge v1, v2, :cond_2

    .line 17
    .line 18
    aget-object v0, v0, v1

    .line 19
    .line 20
    if-eqz v0, :cond_1

    .line 21
    .line 22
    invoke-virtual {v0, p1}, Landroid/graphics/drawable/Drawable;->setColorFilter(Landroid/graphics/ColorFilter;)V

    .line 23
    .line 24
    .line 25
    :cond_1
    add-int/lit8 v1, v1, 0x1

    .line 26
    .line 27
    goto :goto_1

    .line 28
    :cond_2
    return-void
.end method

.method public final setDither(Z)V
    .locals 3

    .line 1
    iget-object v0, p0, Lkq0;->X:Lnh0;

    .line 2
    .line 3
    iput p1, v0, Lnh0;->d:I

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    :goto_0
    iget-object v1, p0, Lkq0;->Y:[Landroid/graphics/drawable/Drawable;

    .line 7
    .line 8
    array-length v2, v1

    .line 9
    if-ge v0, v2, :cond_1

    .line 10
    .line 11
    aget-object v1, v1, v0

    .line 12
    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    invoke-virtual {v1, p1}, Landroid/graphics/drawable/Drawable;->setDither(Z)V

    .line 16
    .line 17
    .line 18
    :cond_0
    add-int/lit8 v0, v0, 0x1

    .line 19
    .line 20
    goto :goto_0

    .line 21
    :cond_1
    return-void
.end method

.method public final setFilterBitmap(Z)V
    .locals 3

    .line 1
    iget-object v0, p0, Lkq0;->X:Lnh0;

    .line 2
    .line 3
    iput p1, v0, Lnh0;->e:I

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    :goto_0
    iget-object v1, p0, Lkq0;->Y:[Landroid/graphics/drawable/Drawable;

    .line 7
    .line 8
    array-length v2, v1

    .line 9
    if-ge v0, v2, :cond_1

    .line 10
    .line 11
    aget-object v1, v1, v0

    .line 12
    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    invoke-virtual {v1, p1}, Landroid/graphics/drawable/Drawable;->setFilterBitmap(Z)V

    .line 16
    .line 17
    .line 18
    :cond_0
    add-int/lit8 v0, v0, 0x1

    .line 19
    .line 20
    goto :goto_0

    .line 21
    :cond_1
    return-void
.end method

.method public final setHotspot(FF)V
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    :goto_0
    iget-object v1, p0, Lkq0;->Y:[Landroid/graphics/drawable/Drawable;

    .line 3
    .line 4
    array-length v2, v1

    .line 5
    if-ge v0, v2, :cond_1

    .line 6
    .line 7
    aget-object v1, v1, v0

    .line 8
    .line 9
    if-eqz v1, :cond_0

    .line 10
    .line 11
    invoke-virtual {v1, p1, p2}, Landroid/graphics/drawable/Drawable;->setHotspot(FF)V

    .line 12
    .line 13
    .line 14
    :cond_0
    add-int/lit8 v0, v0, 0x1

    .line 15
    .line 16
    goto :goto_0

    .line 17
    :cond_1
    return-void
.end method

.method public final setTransformCallback(Lvy2;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lkq0;->W:Lvy2;

    .line 2
    .line 3
    return-void
.end method

.method public final setVisible(ZZ)Z
    .locals 4

    .line 1
    invoke-super {p0, p1, p2}, Landroid/graphics/drawable/Drawable;->setVisible(ZZ)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    :goto_0
    iget-object v2, p0, Lkq0;->Y:[Landroid/graphics/drawable/Drawable;

    .line 7
    .line 8
    array-length v3, v2

    .line 9
    if-ge v1, v3, :cond_1

    .line 10
    .line 11
    aget-object v2, v2, v1

    .line 12
    .line 13
    if-eqz v2, :cond_0

    .line 14
    .line 15
    invoke-virtual {v2, p1, p2}, Landroid/graphics/drawable/Drawable;->setVisible(ZZ)Z

    .line 16
    .line 17
    .line 18
    :cond_0
    add-int/lit8 v1, v1, 0x1

    .line 19
    .line 20
    goto :goto_0

    .line 21
    :cond_1
    return v0
.end method

.method public final unscheduleDrawable(Landroid/graphics/drawable/Drawable;Ljava/lang/Runnable;)V
    .locals 0

    .line 1
    invoke-virtual {p0, p2}, Landroid/graphics/drawable/Drawable;->unscheduleSelf(Ljava/lang/Runnable;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method
