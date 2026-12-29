.class public final Lgx2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:I

.field public final b:I

.field public c:F

.field public final d:[F

.field public e:F


# direct methods
.method public constructor <init>(II)V
    .locals 6

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lgx2;->a:I

    .line 5
    .line 6
    iput p2, p0, Lgx2;->b:I

    .line 7
    .line 8
    const/4 v0, 0x0

    .line 9
    move v1, v0

    .line 10
    move v2, v1

    .line 11
    :goto_0
    if-ge v1, p2, :cond_2

    .line 12
    .line 13
    if-lez v1, :cond_0

    .line 14
    .line 15
    move v3, v0

    .line 16
    goto :goto_1

    .line 17
    :cond_0
    const/4 v3, 0x1

    .line 18
    :goto_1
    mul-int v4, v3, p2

    .line 19
    .line 20
    sub-int v5, p2, v1

    .line 21
    .line 22
    mul-int/2addr v5, p1

    .line 23
    if-ge v4, v5, :cond_1

    .line 24
    .line 25
    add-int/lit8 v2, v2, 0x1

    .line 26
    .line 27
    add-int/lit8 v3, v3, 0x1

    .line 28
    .line 29
    goto :goto_1

    .line 30
    :cond_1
    add-int/lit8 v1, v1, 0x1

    .line 31
    .line 32
    goto :goto_0

    .line 33
    :cond_2
    new-array p1, v2, [F

    .line 34
    .line 35
    iput-object p1, p0, Lgx2;->d:[F

    .line 36
    .line 37
    return-void
.end method


# virtual methods
.method public final a(II[F)V
    .locals 18

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move/from16 v1, p1

    .line 4
    .line 5
    move/from16 v2, p2

    .line 6
    .line 7
    new-array v3, v1, [F

    .line 8
    .line 9
    const/4 v4, 0x0

    .line 10
    move v5, v4

    .line 11
    move v6, v5

    .line 12
    :goto_0
    iget-object v7, v0, Lgx2;->d:[F

    .line 13
    .line 14
    iget v9, v0, Lgx2;->b:I

    .line 15
    .line 16
    const/high16 v10, 0x3f000000    # 0.5f

    .line 17
    .line 18
    if-ge v5, v9, :cond_5

    .line 19
    .line 20
    move v11, v4

    .line 21
    :goto_1
    mul-int v12, v11, v9

    .line 22
    .line 23
    iget v13, v0, Lgx2;->a:I

    .line 24
    .line 25
    sub-int v14, v9, v5

    .line 26
    .line 27
    mul-int/2addr v14, v13

    .line 28
    if-ge v12, v14, :cond_4

    .line 29
    .line 30
    move v12, v4

    .line 31
    :goto_2
    const-wide v13, 0x400921fb54442d18L    # Math.PI

    .line 32
    .line 33
    .line 34
    .line 35
    .line 36
    move/from16 v16, v9

    .line 37
    .line 38
    if-ge v12, v1, :cond_0

    .line 39
    .line 40
    int-to-double v8, v1

    .line 41
    div-double/2addr v13, v8

    .line 42
    int-to-double v8, v11

    .line 43
    mul-double/2addr v13, v8

    .line 44
    int-to-float v8, v12

    .line 45
    add-float/2addr v8, v10

    .line 46
    float-to-double v8, v8

    .line 47
    mul-double/2addr v13, v8

    .line 48
    invoke-static {v13, v14}, Ljava/lang/Math;->cos(D)D

    .line 49
    .line 50
    .line 51
    move-result-wide v8

    .line 52
    double-to-float v8, v8

    .line 53
    aput v8, v3, v12

    .line 54
    .line 55
    add-int/lit8 v12, v12, 0x1

    .line 56
    .line 57
    move/from16 v9, v16

    .line 58
    .line 59
    goto :goto_2

    .line 60
    :cond_0
    const/4 v15, 0x0

    .line 61
    move v8, v4

    .line 62
    move v9, v15

    .line 63
    :goto_3
    if-ge v8, v2, :cond_2

    .line 64
    .line 65
    move v12, v10

    .line 66
    move/from16 v17, v11

    .line 67
    .line 68
    int-to-double v10, v2

    .line 69
    div-double v10, v13, v10

    .line 70
    .line 71
    move v14, v12

    .line 72
    int-to-double v12, v5

    .line 73
    mul-double/2addr v10, v12

    .line 74
    int-to-float v12, v8

    .line 75
    add-float/2addr v12, v14

    .line 76
    float-to-double v12, v12

    .line 77
    mul-double/2addr v10, v12

    .line 78
    invoke-static {v10, v11}, Ljava/lang/Math;->cos(D)D

    .line 79
    .line 80
    .line 81
    move-result-wide v10

    .line 82
    double-to-float v10, v10

    .line 83
    move v11, v4

    .line 84
    :goto_4
    if-ge v11, v1, :cond_1

    .line 85
    .line 86
    mul-int v12, v8, v1

    .line 87
    .line 88
    add-int/2addr v12, v11

    .line 89
    aget v12, p3, v12

    .line 90
    .line 91
    aget v13, v3, v11

    .line 92
    .line 93
    mul-float/2addr v12, v13

    .line 94
    mul-float/2addr v12, v10

    .line 95
    add-float/2addr v9, v12

    .line 96
    add-int/lit8 v11, v11, 0x1

    .line 97
    .line 98
    goto :goto_4

    .line 99
    :cond_1
    add-int/lit8 v8, v8, 0x1

    .line 100
    .line 101
    move v10, v14

    .line 102
    move/from16 v11, v17

    .line 103
    .line 104
    const-wide v13, 0x400921fb54442d18L    # Math.PI

    .line 105
    .line 106
    .line 107
    .line 108
    .line 109
    goto :goto_3

    .line 110
    :cond_2
    move v14, v10

    .line 111
    move/from16 v17, v11

    .line 112
    .line 113
    mul-int v8, v1, v2

    .line 114
    .line 115
    int-to-float v8, v8

    .line 116
    div-float/2addr v9, v8

    .line 117
    if-gtz v17, :cond_3

    .line 118
    .line 119
    if-gtz v5, :cond_3

    .line 120
    .line 121
    iput v9, v0, Lgx2;->c:F

    .line 122
    .line 123
    goto :goto_5

    .line 124
    :cond_3
    add-int/lit8 v8, v6, 0x1

    .line 125
    .line 126
    aput v9, v7, v6

    .line 127
    .line 128
    iget v6, v0, Lgx2;->e:F

    .line 129
    .line 130
    invoke-static {v9}, Ljava/lang/Math;->abs(F)F

    .line 131
    .line 132
    .line 133
    move-result v9

    .line 134
    invoke-static {v6, v9}, Ljava/lang/Math;->max(FF)F

    .line 135
    .line 136
    .line 137
    move-result v6

    .line 138
    iput v6, v0, Lgx2;->e:F

    .line 139
    .line 140
    move v6, v8

    .line 141
    :goto_5
    add-int/lit8 v11, v17, 0x1

    .line 142
    .line 143
    move v10, v14

    .line 144
    move/from16 v9, v16

    .line 145
    .line 146
    goto :goto_1

    .line 147
    :cond_4
    add-int/lit8 v5, v5, 0x1

    .line 148
    .line 149
    goto/16 :goto_0

    .line 150
    .line 151
    :cond_5
    move v14, v10

    .line 152
    const/4 v15, 0x0

    .line 153
    iget v1, v0, Lgx2;->e:F

    .line 154
    .line 155
    cmpl-float v1, v1, v15

    .line 156
    .line 157
    if-lez v1, :cond_6

    .line 158
    .line 159
    :goto_6
    array-length v1, v7

    .line 160
    if-ge v4, v1, :cond_6

    .line 161
    .line 162
    iget v1, v0, Lgx2;->e:F

    .line 163
    .line 164
    div-float v10, v14, v1

    .line 165
    .line 166
    aget v1, v7, v4

    .line 167
    .line 168
    mul-float/2addr v10, v1

    .line 169
    add-float/2addr v10, v14

    .line 170
    aput v10, v7, v4

    .line 171
    .line 172
    add-int/lit8 v4, v4, 0x1

    .line 173
    .line 174
    goto :goto_6

    .line 175
    :cond_6
    return-void
.end method

.method public final b([BII)I
    .locals 6

    .line 1
    iget-object p0, p0, Lgx2;->d:[F

    .line 2
    .line 3
    array-length v0, p0

    .line 4
    const/4 v1, 0x0

    .line 5
    :goto_0
    if-ge v1, v0, :cond_0

    .line 6
    .line 7
    aget v2, p0, v1

    .line 8
    .line 9
    shr-int/lit8 v3, p3, 0x1

    .line 10
    .line 11
    add-int/2addr v3, p2

    .line 12
    aget-byte v4, p1, v3

    .line 13
    .line 14
    const/high16 v5, 0x41700000    # 15.0f

    .line 15
    .line 16
    mul-float/2addr v2, v5

    .line 17
    invoke-static {v2}, Ljava/lang/Math;->round(F)I

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    and-int/lit8 v5, p3, 0x1

    .line 22
    .line 23
    shl-int/lit8 v5, v5, 0x2

    .line 24
    .line 25
    shl-int/2addr v2, v5

    .line 26
    or-int/2addr v4, v2

    .line 27
    int-to-byte v2, v4

    .line 28
    aput-byte v2, p1, v3

    .line 29
    .line 30
    add-int/lit8 p3, p3, 0x1

    .line 31
    .line 32
    add-int/lit8 v1, v1, 0x1

    .line 33
    .line 34
    goto :goto_0

    .line 35
    :cond_0
    return p3
.end method
