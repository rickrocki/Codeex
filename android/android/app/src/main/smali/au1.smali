.class public final Lau1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public a:[J

.field public b:[I

.field public c:[Ljava/lang/Object;

.field public d:I

.field public e:I

.field public f:I


# virtual methods
.method public final a(I)Z
    .locals 18

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-static/range {p1 .. p1}, Ljava/lang/Integer;->hashCode(I)I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    const v2, -0x3361d2af    # -8.2930312E7f

    .line 8
    .line 9
    .line 10
    mul-int/2addr v1, v2

    .line 11
    shl-int/lit8 v2, v1, 0x10

    .line 12
    .line 13
    xor-int/2addr v1, v2

    .line 14
    and-int/lit8 v2, v1, 0x7f

    .line 15
    .line 16
    iget v3, v0, Lau1;->d:I

    .line 17
    .line 18
    ushr-int/lit8 v1, v1, 0x7

    .line 19
    .line 20
    and-int/2addr v1, v3

    .line 21
    const/4 v4, 0x0

    .line 22
    move v5, v4

    .line 23
    :goto_0
    iget-object v6, v0, Lau1;->a:[J

    .line 24
    .line 25
    shr-int/lit8 v7, v1, 0x3

    .line 26
    .line 27
    and-int/lit8 v8, v1, 0x7

    .line 28
    .line 29
    shl-int/lit8 v8, v8, 0x3

    .line 30
    .line 31
    aget-wide v9, v6, v7

    .line 32
    .line 33
    ushr-long/2addr v9, v8

    .line 34
    const/4 v11, 0x1

    .line 35
    add-int/2addr v7, v11

    .line 36
    aget-wide v12, v6, v7

    .line 37
    .line 38
    rsub-int/lit8 v6, v8, 0x40

    .line 39
    .line 40
    shl-long/2addr v12, v6

    .line 41
    int-to-long v6, v8

    .line 42
    neg-long v6, v6

    .line 43
    const/16 v8, 0x3f

    .line 44
    .line 45
    shr-long/2addr v6, v8

    .line 46
    and-long/2addr v12, v6

    .line 47
    or-long/2addr v9, v12

    .line 48
    int-to-long v6, v2

    .line 49
    const-wide v12, 0x101010101010101L

    .line 50
    .line 51
    .line 52
    .line 53
    .line 54
    mul-long/2addr v6, v12

    .line 55
    xor-long/2addr v6, v9

    .line 56
    sub-long v12, v6, v12

    .line 57
    .line 58
    not-long v6, v6

    .line 59
    and-long/2addr v12, v6

    .line 60
    const-wide v6, -0x7f7f7f7f7f7f7f80L    # -2.937446524422997E-306

    .line 61
    .line 62
    .line 63
    .line 64
    .line 65
    and-long/2addr v12, v6

    .line 66
    :goto_1
    const-wide/16 v14, 0x0

    .line 67
    .line 68
    cmp-long v8, v12, v14

    .line 69
    .line 70
    if-eqz v8, :cond_0

    .line 71
    .line 72
    invoke-static {v12, v13}, Ljava/lang/Long;->numberOfTrailingZeros(J)I

    .line 73
    .line 74
    .line 75
    move-result v8

    .line 76
    shr-int/lit8 v8, v8, 0x3

    .line 77
    .line 78
    add-int/2addr v8, v1

    .line 79
    and-int/2addr v8, v3

    .line 80
    iget-object v14, v0, Lau1;->b:[I

    .line 81
    .line 82
    aget v14, v14, v8

    .line 83
    .line 84
    move/from16 v15, p1

    .line 85
    .line 86
    if-eq v14, v15, :cond_1

    .line 87
    .line 88
    const-wide/16 v16, 0x1

    .line 89
    .line 90
    sub-long v16, v12, v16

    .line 91
    .line 92
    and-long v12, v12, v16

    .line 93
    .line 94
    goto :goto_1

    .line 95
    :cond_0
    not-long v12, v9

    .line 96
    const/4 v8, 0x6

    .line 97
    shl-long/2addr v12, v8

    .line 98
    and-long/2addr v9, v12

    .line 99
    and-long/2addr v9, v6

    .line 100
    cmp-long v6, v9, v14

    .line 101
    .line 102
    if-eqz v6, :cond_3

    .line 103
    .line 104
    const/4 v8, -0x1

    .line 105
    :cond_1
    if-ltz v8, :cond_2

    .line 106
    .line 107
    return v11

    .line 108
    :cond_2
    return v4

    .line 109
    :cond_3
    add-int/lit8 v5, v5, 0x8

    .line 110
    .line 111
    add-int/2addr v1, v5

    .line 112
    and-int/2addr v1, v3

    .line 113
    goto :goto_0
.end method

.method public final b(I)I
    .locals 9

    .line 1
    iget v0, p0, Lau1;->d:I

    .line 2
    .line 3
    and-int/2addr p1, v0

    .line 4
    const/4 v1, 0x0

    .line 5
    :goto_0
    iget-object v2, p0, Lau1;->a:[J

    .line 6
    .line 7
    shr-int/lit8 v3, p1, 0x3

    .line 8
    .line 9
    and-int/lit8 v4, p1, 0x7

    .line 10
    .line 11
    shl-int/lit8 v4, v4, 0x3

    .line 12
    .line 13
    aget-wide v5, v2, v3

    .line 14
    .line 15
    ushr-long/2addr v5, v4

    .line 16
    add-int/lit8 v3, v3, 0x1

    .line 17
    .line 18
    aget-wide v7, v2, v3

    .line 19
    .line 20
    rsub-int/lit8 v2, v4, 0x40

    .line 21
    .line 22
    shl-long/2addr v7, v2

    .line 23
    int-to-long v2, v4

    .line 24
    neg-long v2, v2

    .line 25
    const/16 v4, 0x3f

    .line 26
    .line 27
    shr-long/2addr v2, v4

    .line 28
    and-long/2addr v7, v2

    .line 29
    or-long/2addr v5, v7

    .line 30
    not-long v2, v5

    .line 31
    const/4 v4, 0x7

    .line 32
    shl-long/2addr v2, v4

    .line 33
    and-long/2addr v5, v2

    .line 34
    const-wide v2, -0x7f7f7f7f7f7f7f80L    # -2.937446524422997E-306

    .line 35
    .line 36
    .line 37
    .line 38
    .line 39
    and-long/2addr v5, v2

    .line 40
    const-wide/16 v2, 0x0

    .line 41
    .line 42
    cmp-long v2, v5, v2

    .line 43
    .line 44
    if-eqz v2, :cond_0

    .line 45
    .line 46
    invoke-static {v5, v6}, Ljava/lang/Long;->numberOfTrailingZeros(J)I

    .line 47
    .line 48
    .line 49
    move-result p0

    .line 50
    shr-int/lit8 p0, p0, 0x3

    .line 51
    .line 52
    add-int/2addr p1, p0

    .line 53
    and-int/2addr p1, v0

    .line 54
    return p1

    .line 55
    :cond_0
    add-int/lit8 v1, v1, 0x8

    .line 56
    .line 57
    add-int/2addr p1, v1

    .line 58
    and-int/2addr p1, v0

    .line 59
    goto :goto_0
.end method

.method public final c(I)Ljava/lang/Object;
    .locals 13

    .line 1
    invoke-static {p1}, Ljava/lang/Integer;->hashCode(I)I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const v1, -0x3361d2af    # -8.2930312E7f

    .line 6
    .line 7
    .line 8
    mul-int/2addr v0, v1

    .line 9
    shl-int/lit8 v1, v0, 0x10

    .line 10
    .line 11
    xor-int/2addr v0, v1

    .line 12
    and-int/lit8 v1, v0, 0x7f

    .line 13
    .line 14
    iget v2, p0, Lau1;->d:I

    .line 15
    .line 16
    ushr-int/lit8 v0, v0, 0x7

    .line 17
    .line 18
    and-int/2addr v0, v2

    .line 19
    const/4 v3, 0x0

    .line 20
    :goto_0
    iget-object v4, p0, Lau1;->a:[J

    .line 21
    .line 22
    shr-int/lit8 v5, v0, 0x3

    .line 23
    .line 24
    and-int/lit8 v6, v0, 0x7

    .line 25
    .line 26
    shl-int/lit8 v6, v6, 0x3

    .line 27
    .line 28
    aget-wide v7, v4, v5

    .line 29
    .line 30
    ushr-long/2addr v7, v6

    .line 31
    add-int/lit8 v5, v5, 0x1

    .line 32
    .line 33
    aget-wide v9, v4, v5

    .line 34
    .line 35
    rsub-int/lit8 v4, v6, 0x40

    .line 36
    .line 37
    shl-long/2addr v9, v4

    .line 38
    int-to-long v4, v6

    .line 39
    neg-long v4, v4

    .line 40
    const/16 v6, 0x3f

    .line 41
    .line 42
    shr-long/2addr v4, v6

    .line 43
    and-long/2addr v9, v4

    .line 44
    or-long/2addr v7, v9

    .line 45
    int-to-long v4, v1

    .line 46
    const-wide v9, 0x101010101010101L

    .line 47
    .line 48
    .line 49
    .line 50
    .line 51
    mul-long/2addr v4, v9

    .line 52
    xor-long/2addr v4, v7

    .line 53
    sub-long v9, v4, v9

    .line 54
    .line 55
    not-long v4, v4

    .line 56
    and-long/2addr v9, v4

    .line 57
    const-wide v4, -0x7f7f7f7f7f7f7f80L    # -2.937446524422997E-306

    .line 58
    .line 59
    .line 60
    .line 61
    .line 62
    and-long/2addr v9, v4

    .line 63
    :goto_1
    const-wide/16 v11, 0x0

    .line 64
    .line 65
    cmp-long v6, v9, v11

    .line 66
    .line 67
    if-eqz v6, :cond_0

    .line 68
    .line 69
    invoke-static {v9, v10}, Ljava/lang/Long;->numberOfTrailingZeros(J)I

    .line 70
    .line 71
    .line 72
    move-result v6

    .line 73
    shr-int/lit8 v6, v6, 0x3

    .line 74
    .line 75
    add-int/2addr v6, v0

    .line 76
    and-int/2addr v6, v2

    .line 77
    iget-object v11, p0, Lau1;->b:[I

    .line 78
    .line 79
    aget v11, v11, v6

    .line 80
    .line 81
    if-eq v11, p1, :cond_1

    .line 82
    .line 83
    const-wide/16 v11, 0x1

    .line 84
    .line 85
    sub-long v11, v9, v11

    .line 86
    .line 87
    and-long/2addr v9, v11

    .line 88
    goto :goto_1

    .line 89
    :cond_0
    not-long v9, v7

    .line 90
    const/4 v6, 0x6

    .line 91
    shl-long/2addr v9, v6

    .line 92
    and-long/2addr v7, v9

    .line 93
    and-long/2addr v7, v4

    .line 94
    cmp-long v4, v7, v11

    .line 95
    .line 96
    if-eqz v4, :cond_3

    .line 97
    .line 98
    const/4 v6, -0x1

    .line 99
    :cond_1
    if-ltz v6, :cond_2

    .line 100
    .line 101
    iget-object p0, p0, Lau1;->c:[Ljava/lang/Object;

    .line 102
    .line 103
    aget-object p0, p0, v6

    .line 104
    .line 105
    return-object p0

    .line 106
    :cond_2
    const/4 p0, 0x0

    .line 107
    return-object p0

    .line 108
    :cond_3
    add-int/lit8 v3, v3, 0x8

    .line 109
    .line 110
    add-int/2addr v0, v3

    .line 111
    and-int/2addr v0, v2

    .line 112
    goto :goto_0
.end method

.method public final d(I)V
    .locals 10

    .line 1
    const/4 v0, 0x0

    .line 2
    const/4 v1, 0x7

    .line 3
    if-lez p1, :cond_1

    .line 4
    .line 5
    if-lez p1, :cond_0

    .line 6
    .line 7
    const/4 v0, -0x1

    .line 8
    invoke-static {p1}, Ljava/lang/Integer;->numberOfLeadingZeros(I)I

    .line 9
    .line 10
    .line 11
    move-result p1

    .line 12
    ushr-int/2addr v0, p1

    .line 13
    :cond_0
    invoke-static {v1, v0}, Ljava/lang/Math;->max(II)I

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    :cond_1
    iput v0, p0, Lau1;->d:I

    .line 18
    .line 19
    if-nez v0, :cond_2

    .line 20
    .line 21
    sget-object p1, Lli3;->a:[J

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_2
    add-int/lit8 p1, v0, 0xf

    .line 25
    .line 26
    and-int/lit8 p1, p1, -0x8

    .line 27
    .line 28
    shr-int/lit8 p1, p1, 0x3

    .line 29
    .line 30
    new-array p1, p1, [J

    .line 31
    .line 32
    invoke-static {p1}, Lbb;->r([J)V

    .line 33
    .line 34
    .line 35
    :goto_0
    iput-object p1, p0, Lau1;->a:[J

    .line 36
    .line 37
    shr-int/lit8 v2, v0, 0x3

    .line 38
    .line 39
    and-int/lit8 v3, v0, 0x7

    .line 40
    .line 41
    shl-int/lit8 v3, v3, 0x3

    .line 42
    .line 43
    aget-wide v4, p1, v2

    .line 44
    .line 45
    const-wide/16 v6, 0xff

    .line 46
    .line 47
    shl-long/2addr v6, v3

    .line 48
    not-long v8, v6

    .line 49
    and-long/2addr v4, v8

    .line 50
    or-long/2addr v4, v6

    .line 51
    aput-wide v4, p1, v2

    .line 52
    .line 53
    iget p1, p0, Lau1;->d:I

    .line 54
    .line 55
    if-ne p1, v1, :cond_3

    .line 56
    .line 57
    const/4 p1, 0x6

    .line 58
    goto :goto_1

    .line 59
    :cond_3
    div-int/lit8 v1, p1, 0x8

    .line 60
    .line 61
    sub-int/2addr p1, v1

    .line 62
    :goto_1
    iget v1, p0, Lau1;->e:I

    .line 63
    .line 64
    sub-int/2addr p1, v1

    .line 65
    iput p1, p0, Lau1;->f:I

    .line 66
    .line 67
    new-array p1, v0, [I

    .line 68
    .line 69
    iput-object p1, p0, Lau1;->b:[I

    .line 70
    .line 71
    new-array p1, v0, [Ljava/lang/Object;

    .line 72
    .line 73
    iput-object p1, p0, Lau1;->c:[Ljava/lang/Object;

    .line 74
    .line 75
    return-void
.end method

.method public final e(I)Ljava/lang/Object;
    .locals 13

    .line 1
    invoke-static {p1}, Ljava/lang/Integer;->hashCode(I)I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const v1, -0x3361d2af    # -8.2930312E7f

    .line 6
    .line 7
    .line 8
    mul-int/2addr v0, v1

    .line 9
    shl-int/lit8 v1, v0, 0x10

    .line 10
    .line 11
    xor-int/2addr v0, v1

    .line 12
    and-int/lit8 v1, v0, 0x7f

    .line 13
    .line 14
    iget v2, p0, Lau1;->d:I

    .line 15
    .line 16
    ushr-int/lit8 v0, v0, 0x7

    .line 17
    .line 18
    and-int/2addr v0, v2

    .line 19
    const/4 v3, 0x0

    .line 20
    :goto_0
    iget-object v4, p0, Lau1;->a:[J

    .line 21
    .line 22
    shr-int/lit8 v5, v0, 0x3

    .line 23
    .line 24
    and-int/lit8 v6, v0, 0x7

    .line 25
    .line 26
    shl-int/lit8 v6, v6, 0x3

    .line 27
    .line 28
    aget-wide v7, v4, v5

    .line 29
    .line 30
    ushr-long/2addr v7, v6

    .line 31
    add-int/lit8 v5, v5, 0x1

    .line 32
    .line 33
    aget-wide v9, v4, v5

    .line 34
    .line 35
    rsub-int/lit8 v4, v6, 0x40

    .line 36
    .line 37
    shl-long/2addr v9, v4

    .line 38
    int-to-long v4, v6

    .line 39
    neg-long v4, v4

    .line 40
    const/16 v6, 0x3f

    .line 41
    .line 42
    shr-long/2addr v4, v6

    .line 43
    and-long/2addr v9, v4

    .line 44
    or-long/2addr v7, v9

    .line 45
    int-to-long v4, v1

    .line 46
    const-wide v9, 0x101010101010101L

    .line 47
    .line 48
    .line 49
    .line 50
    .line 51
    mul-long/2addr v4, v9

    .line 52
    xor-long/2addr v4, v7

    .line 53
    sub-long v9, v4, v9

    .line 54
    .line 55
    not-long v4, v4

    .line 56
    and-long/2addr v9, v4

    .line 57
    const-wide v4, -0x7f7f7f7f7f7f7f80L    # -2.937446524422997E-306

    .line 58
    .line 59
    .line 60
    .line 61
    .line 62
    and-long/2addr v9, v4

    .line 63
    :goto_1
    const-wide/16 v11, 0x0

    .line 64
    .line 65
    cmp-long v6, v9, v11

    .line 66
    .line 67
    if-eqz v6, :cond_0

    .line 68
    .line 69
    invoke-static {v9, v10}, Ljava/lang/Long;->numberOfTrailingZeros(J)I

    .line 70
    .line 71
    .line 72
    move-result v6

    .line 73
    shr-int/lit8 v6, v6, 0x3

    .line 74
    .line 75
    add-int/2addr v6, v0

    .line 76
    and-int/2addr v6, v2

    .line 77
    iget-object v11, p0, Lau1;->b:[I

    .line 78
    .line 79
    aget v11, v11, v6

    .line 80
    .line 81
    if-eq v11, p1, :cond_1

    .line 82
    .line 83
    const-wide/16 v11, 0x1

    .line 84
    .line 85
    sub-long v11, v9, v11

    .line 86
    .line 87
    and-long/2addr v9, v11

    .line 88
    goto :goto_1

    .line 89
    :cond_0
    not-long v9, v7

    .line 90
    const/4 v6, 0x6

    .line 91
    shl-long/2addr v9, v6

    .line 92
    and-long/2addr v7, v9

    .line 93
    and-long/2addr v7, v4

    .line 94
    cmp-long v4, v7, v11

    .line 95
    .line 96
    if-eqz v4, :cond_3

    .line 97
    .line 98
    const/4 v6, -0x1

    .line 99
    :cond_1
    const/4 p1, 0x0

    .line 100
    if-ltz v6, :cond_2

    .line 101
    .line 102
    iget v0, p0, Lau1;->e:I

    .line 103
    .line 104
    add-int/lit8 v0, v0, -0x1

    .line 105
    .line 106
    iput v0, p0, Lau1;->e:I

    .line 107
    .line 108
    iget-object v0, p0, Lau1;->a:[J

    .line 109
    .line 110
    iget v1, p0, Lau1;->d:I

    .line 111
    .line 112
    shr-int/lit8 v2, v6, 0x3

    .line 113
    .line 114
    and-int/lit8 v3, v6, 0x7

    .line 115
    .line 116
    shl-int/lit8 v3, v3, 0x3

    .line 117
    .line 118
    aget-wide v4, v0, v2

    .line 119
    .line 120
    const-wide/16 v7, 0xff

    .line 121
    .line 122
    shl-long/2addr v7, v3

    .line 123
    not-long v7, v7

    .line 124
    and-long/2addr v4, v7

    .line 125
    const-wide/16 v7, 0xfe

    .line 126
    .line 127
    shl-long/2addr v7, v3

    .line 128
    or-long/2addr v4, v7

    .line 129
    aput-wide v4, v0, v2

    .line 130
    .line 131
    add-int/lit8 v2, v6, -0x7

    .line 132
    .line 133
    and-int/2addr v2, v1

    .line 134
    and-int/lit8 v1, v1, 0x7

    .line 135
    .line 136
    add-int/2addr v2, v1

    .line 137
    shr-int/lit8 v2, v2, 0x3

    .line 138
    .line 139
    aput-wide v4, v0, v2

    .line 140
    .line 141
    iget-object p0, p0, Lau1;->c:[Ljava/lang/Object;

    .line 142
    .line 143
    aget-object v0, p0, v6

    .line 144
    .line 145
    aput-object p1, p0, v6

    .line 146
    .line 147
    return-object v0

    .line 148
    :cond_2
    return-object p1

    .line 149
    :cond_3
    add-int/lit8 v3, v3, 0x8

    .line 150
    .line 151
    add-int/2addr v0, v3

    .line 152
    and-int/2addr v0, v2

    .line 153
    goto/16 :goto_0
.end method

.method public final equals(Ljava/lang/Object;)Z
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    if-ne v1, v0, :cond_0

    .line 7
    .line 8
    return v2

    .line 9
    :cond_0
    instance-of v3, v1, Lau1;

    .line 10
    .line 11
    const/4 v4, 0x0

    .line 12
    if-nez v3, :cond_1

    .line 13
    .line 14
    return v4

    .line 15
    :cond_1
    check-cast v1, Lau1;

    .line 16
    .line 17
    iget v3, v1, Lau1;->e:I

    .line 18
    .line 19
    iget v5, v0, Lau1;->e:I

    .line 20
    .line 21
    if-eq v3, v5, :cond_2

    .line 22
    .line 23
    return v4

    .line 24
    :cond_2
    iget-object v3, v0, Lau1;->b:[I

    .line 25
    .line 26
    iget-object v5, v0, Lau1;->c:[Ljava/lang/Object;

    .line 27
    .line 28
    iget-object v0, v0, Lau1;->a:[J

    .line 29
    .line 30
    array-length v6, v0

    .line 31
    add-int/lit8 v6, v6, -0x2

    .line 32
    .line 33
    if-ltz v6, :cond_8

    .line 34
    .line 35
    move v7, v4

    .line 36
    :goto_0
    aget-wide v8, v0, v7

    .line 37
    .line 38
    not-long v10, v8

    .line 39
    const/4 v12, 0x7

    .line 40
    shl-long/2addr v10, v12

    .line 41
    and-long/2addr v10, v8

    .line 42
    const-wide v12, -0x7f7f7f7f7f7f7f80L    # -2.937446524422997E-306

    .line 43
    .line 44
    .line 45
    .line 46
    .line 47
    and-long/2addr v10, v12

    .line 48
    cmp-long v10, v10, v12

    .line 49
    .line 50
    if-eqz v10, :cond_7

    .line 51
    .line 52
    sub-int v10, v7, v6

    .line 53
    .line 54
    not-int v10, v10

    .line 55
    ushr-int/lit8 v10, v10, 0x1f

    .line 56
    .line 57
    const/16 v11, 0x8

    .line 58
    .line 59
    rsub-int/lit8 v10, v10, 0x8

    .line 60
    .line 61
    move v12, v4

    .line 62
    :goto_1
    if-ge v12, v10, :cond_6

    .line 63
    .line 64
    const-wide/16 v13, 0xff

    .line 65
    .line 66
    and-long/2addr v13, v8

    .line 67
    const-wide/16 v15, 0x80

    .line 68
    .line 69
    cmp-long v13, v13, v15

    .line 70
    .line 71
    if-gez v13, :cond_5

    .line 72
    .line 73
    shl-int/lit8 v13, v7, 0x3

    .line 74
    .line 75
    add-int/2addr v13, v12

    .line 76
    aget v14, v3, v13

    .line 77
    .line 78
    aget-object v13, v5, v13

    .line 79
    .line 80
    if-nez v13, :cond_4

    .line 81
    .line 82
    invoke-virtual {v1, v14}, Lau1;->c(I)Ljava/lang/Object;

    .line 83
    .line 84
    .line 85
    move-result-object v13

    .line 86
    if-nez v13, :cond_3

    .line 87
    .line 88
    invoke-virtual {v1, v14}, Lau1;->a(I)Z

    .line 89
    .line 90
    .line 91
    move-result v13

    .line 92
    if-nez v13, :cond_5

    .line 93
    .line 94
    :cond_3
    return v4

    .line 95
    :cond_4
    invoke-virtual {v1, v14}, Lau1;->c(I)Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    move-result-object v14

    .line 99
    invoke-virtual {v13, v14}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 100
    .line 101
    .line 102
    move-result v13

    .line 103
    if-nez v13, :cond_5

    .line 104
    .line 105
    return v4

    .line 106
    :cond_5
    shr-long/2addr v8, v11

    .line 107
    add-int/lit8 v12, v12, 0x1

    .line 108
    .line 109
    goto :goto_1

    .line 110
    :cond_6
    if-ne v10, v11, :cond_8

    .line 111
    .line 112
    :cond_7
    if-eq v7, v6, :cond_8

    .line 113
    .line 114
    add-int/lit8 v7, v7, 0x1

    .line 115
    .line 116
    goto :goto_0

    .line 117
    :cond_8
    return v2
.end method

.method public final f(ILjava/lang/Object;)V
    .locals 38

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move/from16 v1, p1

    .line 4
    .line 5
    invoke-static {v1}, Ljava/lang/Integer;->hashCode(I)I

    .line 6
    .line 7
    .line 8
    move-result v2

    .line 9
    const v3, -0x3361d2af    # -8.2930312E7f

    .line 10
    .line 11
    .line 12
    mul-int/2addr v2, v3

    .line 13
    shl-int/lit8 v4, v2, 0x10

    .line 14
    .line 15
    xor-int/2addr v2, v4

    .line 16
    ushr-int/lit8 v4, v2, 0x7

    .line 17
    .line 18
    and-int/lit8 v2, v2, 0x7f

    .line 19
    .line 20
    iget v5, v0, Lau1;->d:I

    .line 21
    .line 22
    and-int v6, v4, v5

    .line 23
    .line 24
    const/4 v8, 0x0

    .line 25
    :goto_0
    iget-object v9, v0, Lau1;->a:[J

    .line 26
    .line 27
    shr-int/lit8 v10, v6, 0x3

    .line 28
    .line 29
    and-int/lit8 v11, v6, 0x7

    .line 30
    .line 31
    shl-int/lit8 v11, v11, 0x3

    .line 32
    .line 33
    aget-wide v12, v9, v10

    .line 34
    .line 35
    ushr-long/2addr v12, v11

    .line 36
    const/4 v14, 0x1

    .line 37
    add-int/2addr v10, v14

    .line 38
    aget-wide v15, v9, v10

    .line 39
    .line 40
    rsub-int/lit8 v9, v11, 0x40

    .line 41
    .line 42
    shl-long/2addr v15, v9

    .line 43
    int-to-long v9, v11

    .line 44
    neg-long v9, v9

    .line 45
    const/16 v11, 0x3f

    .line 46
    .line 47
    shr-long/2addr v9, v11

    .line 48
    and-long/2addr v15, v9

    .line 49
    or-long/2addr v12, v15

    .line 50
    int-to-long v9, v2

    .line 51
    const-wide v15, 0x101010101010101L

    .line 52
    .line 53
    .line 54
    .line 55
    .line 56
    mul-long v17, v9, v15

    .line 57
    .line 58
    move/from16 v19, v8

    .line 59
    .line 60
    const/4 v11, 0x0

    .line 61
    xor-long v7, v12, v17

    .line 62
    .line 63
    sub-long v15, v7, v15

    .line 64
    .line 65
    not-long v7, v7

    .line 66
    and-long/2addr v15, v7

    .line 67
    const-wide v7, -0x7f7f7f7f7f7f7f80L    # -2.937446524422997E-306

    .line 68
    .line 69
    .line 70
    .line 71
    .line 72
    and-long/2addr v15, v7

    .line 73
    :goto_1
    const-wide/16 v17, 0x0

    .line 74
    .line 75
    cmp-long v20, v15, v17

    .line 76
    .line 77
    if-eqz v20, :cond_0

    .line 78
    .line 79
    invoke-static/range {v15 .. v16}, Ljava/lang/Long;->numberOfTrailingZeros(J)I

    .line 80
    .line 81
    .line 82
    move-result v17

    .line 83
    shr-int/lit8 v17, v17, 0x3

    .line 84
    .line 85
    add-int v17, v6, v17

    .line 86
    .line 87
    and-int v17, v17, v5

    .line 88
    .line 89
    move/from16 v20, v3

    .line 90
    .line 91
    iget-object v3, v0, Lau1;->b:[I

    .line 92
    .line 93
    aget v3, v3, v17

    .line 94
    .line 95
    if-eq v3, v1, :cond_f

    .line 96
    .line 97
    const-wide/16 v17, 0x1

    .line 98
    .line 99
    sub-long v17, v15, v17

    .line 100
    .line 101
    and-long v15, v15, v17

    .line 102
    .line 103
    move/from16 v3, v20

    .line 104
    .line 105
    goto :goto_1

    .line 106
    :cond_0
    move/from16 v20, v3

    .line 107
    .line 108
    move-wide v15, v7

    .line 109
    not-long v7, v12

    .line 110
    const/4 v3, 0x6

    .line 111
    shl-long/2addr v7, v3

    .line 112
    and-long/2addr v12, v7

    .line 113
    and-long/2addr v12, v15

    .line 114
    cmp-long v7, v12, v17

    .line 115
    .line 116
    const/16 v8, 0x8

    .line 117
    .line 118
    if-eqz v7, :cond_10

    .line 119
    .line 120
    invoke-virtual {v0, v4}, Lau1;->b(I)I

    .line 121
    .line 122
    .line 123
    move-result v2

    .line 124
    iget v5, v0, Lau1;->f:I

    .line 125
    .line 126
    const-wide/16 v12, 0xff

    .line 127
    .line 128
    const/4 v3, 0x7

    .line 129
    if-nez v5, :cond_d

    .line 130
    .line 131
    iget-object v5, v0, Lau1;->a:[J

    .line 132
    .line 133
    shr-int/lit8 v18, v2, 0x3

    .line 134
    .line 135
    aget-wide v18, v5, v18

    .line 136
    .line 137
    and-int/lit8 v5, v2, 0x7

    .line 138
    .line 139
    shl-int/lit8 v5, v5, 0x3

    .line 140
    .line 141
    shr-long v18, v18, v5

    .line 142
    .line 143
    and-long v18, v18, v12

    .line 144
    .line 145
    const-wide/16 v21, 0xfe

    .line 146
    .line 147
    cmp-long v5, v18, v21

    .line 148
    .line 149
    if-eqz v5, :cond_d

    .line 150
    .line 151
    iget v2, v0, Lau1;->d:I

    .line 152
    .line 153
    if-le v2, v8, :cond_9

    .line 154
    .line 155
    iget v5, v0, Lau1;->e:I

    .line 156
    .line 157
    const-wide/16 v18, 0x80

    .line 158
    .line 159
    int-to-long v6, v5

    .line 160
    const/4 v5, 0x5

    .line 161
    shl-long/2addr v6, v5

    .line 162
    move-wide/from16 v23, v9

    .line 163
    .line 164
    move v10, v8

    .line 165
    int-to-long v8, v2

    .line 166
    const-wide/16 v25, 0x19

    .line 167
    .line 168
    mul-long v8, v8, v25

    .line 169
    .line 170
    const-wide/high16 v25, -0x8000000000000000L

    .line 171
    .line 172
    xor-long v6, v6, v25

    .line 173
    .line 174
    xor-long v8, v8, v25

    .line 175
    .line 176
    invoke-static {v6, v7, v8, v9}, Ljava/lang/Long;->compare(JJ)I

    .line 177
    .line 178
    .line 179
    move-result v2

    .line 180
    if-gtz v2, :cond_8

    .line 181
    .line 182
    iget-object v2, v0, Lau1;->a:[J

    .line 183
    .line 184
    iget v5, v0, Lau1;->d:I

    .line 185
    .line 186
    iget-object v6, v0, Lau1;->b:[I

    .line 187
    .line 188
    iget-object v7, v0, Lau1;->c:[Ljava/lang/Object;

    .line 189
    .line 190
    add-int/lit8 v8, v5, 0x7

    .line 191
    .line 192
    shr-int/lit8 v8, v8, 0x3

    .line 193
    .line 194
    move v9, v11

    .line 195
    :goto_2
    if-ge v9, v8, :cond_1

    .line 196
    .line 197
    aget-wide v27, v2, v9

    .line 198
    .line 199
    move/from16 v30, v10

    .line 200
    .line 201
    move/from16 v29, v11

    .line 202
    .line 203
    and-long v10, v27, v15

    .line 204
    .line 205
    move-wide/from16 v27, v12

    .line 206
    .line 207
    not-long v12, v10

    .line 208
    ushr-long/2addr v10, v3

    .line 209
    add-long/2addr v12, v10

    .line 210
    const-wide v10, -0x101010101010102L

    .line 211
    .line 212
    .line 213
    .line 214
    .line 215
    and-long/2addr v12, v10

    .line 216
    aput-wide v12, v2, v9

    .line 217
    .line 218
    add-int/lit8 v9, v9, 0x1

    .line 219
    .line 220
    move-wide/from16 v12, v27

    .line 221
    .line 222
    move/from16 v11, v29

    .line 223
    .line 224
    move/from16 v10, v30

    .line 225
    .line 226
    goto :goto_2

    .line 227
    :cond_1
    move/from16 v30, v10

    .line 228
    .line 229
    move/from16 v29, v11

    .line 230
    .line 231
    move-wide/from16 v27, v12

    .line 232
    .line 233
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 234
    .line 235
    .line 236
    array-length v8, v2

    .line 237
    add-int/lit8 v9, v8, -0x1

    .line 238
    .line 239
    add-int/lit8 v8, v8, -0x2

    .line 240
    .line 241
    aget-wide v10, v2, v8

    .line 242
    .line 243
    const-wide v12, 0xffffffffffffffL

    .line 244
    .line 245
    .line 246
    .line 247
    .line 248
    and-long/2addr v10, v12

    .line 249
    const-wide/high16 v15, -0x100000000000000L

    .line 250
    .line 251
    or-long/2addr v10, v15

    .line 252
    aput-wide v10, v2, v8

    .line 253
    .line 254
    aget-wide v10, v2, v29

    .line 255
    .line 256
    aput-wide v10, v2, v9

    .line 257
    .line 258
    move/from16 v8, v29

    .line 259
    .line 260
    :goto_3
    if-eq v8, v5, :cond_6

    .line 261
    .line 262
    shr-int/lit8 v9, v8, 0x3

    .line 263
    .line 264
    aget-wide v10, v2, v9

    .line 265
    .line 266
    and-int/lit8 v15, v8, 0x7

    .line 267
    .line 268
    shl-int/lit8 v15, v15, 0x3

    .line 269
    .line 270
    shr-long/2addr v10, v15

    .line 271
    and-long v10, v10, v27

    .line 272
    .line 273
    cmp-long v16, v10, v18

    .line 274
    .line 275
    if-eqz v16, :cond_2

    .line 276
    .line 277
    cmp-long v10, v10, v21

    .line 278
    .line 279
    if-eqz v10, :cond_3

    .line 280
    .line 281
    :cond_2
    add-int/lit8 v8, v8, 0x1

    .line 282
    .line 283
    goto :goto_3

    .line 284
    :cond_3
    aget v10, v6, v8

    .line 285
    .line 286
    invoke-static {v10}, Ljava/lang/Integer;->hashCode(I)I

    .line 287
    .line 288
    .line 289
    move-result v10

    .line 290
    mul-int v10, v10, v20

    .line 291
    .line 292
    shl-int/lit8 v11, v10, 0x10

    .line 293
    .line 294
    xor-int/2addr v10, v11

    .line 295
    ushr-int/lit8 v11, v10, 0x7

    .line 296
    .line 297
    invoke-virtual {v0, v11}, Lau1;->b(I)I

    .line 298
    .line 299
    .line 300
    move-result v16

    .line 301
    and-int/2addr v11, v5

    .line 302
    sub-int v31, v16, v11

    .line 303
    .line 304
    and-int v31, v31, v5

    .line 305
    .line 306
    move-wide/from16 v32, v12

    .line 307
    .line 308
    div-int/lit8 v12, v31, 0x8

    .line 309
    .line 310
    sub-int v11, v8, v11

    .line 311
    .line 312
    and-int/2addr v11, v5

    .line 313
    div-int/lit8 v11, v11, 0x8

    .line 314
    .line 315
    if-ne v12, v11, :cond_4

    .line 316
    .line 317
    and-int/lit8 v10, v10, 0x7f

    .line 318
    .line 319
    int-to-long v10, v10

    .line 320
    aget-wide v12, v2, v9

    .line 321
    .line 322
    move/from16 v31, v14

    .line 323
    .line 324
    move/from16 v34, v15

    .line 325
    .line 326
    shl-long v14, v27, v34

    .line 327
    .line 328
    not-long v14, v14

    .line 329
    and-long/2addr v12, v14

    .line 330
    shl-long v10, v10, v34

    .line 331
    .line 332
    or-long/2addr v12, v10

    .line 333
    aput-wide v12, v2, v9

    .line 334
    .line 335
    array-length v9, v2

    .line 336
    add-int/lit8 v9, v9, -0x1

    .line 337
    .line 338
    aget-wide v10, v2, v29

    .line 339
    .line 340
    and-long v10, v10, v32

    .line 341
    .line 342
    or-long v10, v10, v25

    .line 343
    .line 344
    aput-wide v10, v2, v9

    .line 345
    .line 346
    add-int/lit8 v8, v8, 0x1

    .line 347
    .line 348
    :goto_4
    move/from16 v14, v31

    .line 349
    .line 350
    move-wide/from16 v12, v32

    .line 351
    .line 352
    goto :goto_3

    .line 353
    :cond_4
    move/from16 v31, v14

    .line 354
    .line 355
    move/from16 v34, v15

    .line 356
    .line 357
    shr-int/lit8 v11, v16, 0x3

    .line 358
    .line 359
    aget-wide v12, v2, v11

    .line 360
    .line 361
    and-int/lit8 v14, v16, 0x7

    .line 362
    .line 363
    shl-int/lit8 v14, v14, 0x3

    .line 364
    .line 365
    shr-long v35, v12, v14

    .line 366
    .line 367
    and-long v35, v35, v27

    .line 368
    .line 369
    cmp-long v15, v35, v18

    .line 370
    .line 371
    if-nez v15, :cond_5

    .line 372
    .line 373
    and-int/lit8 v10, v10, 0x7f

    .line 374
    .line 375
    move v15, v4

    .line 376
    int-to-long v3, v10

    .line 377
    move-wide/from16 v36, v3

    .line 378
    .line 379
    shl-long v3, v27, v14

    .line 380
    .line 381
    not-long v3, v3

    .line 382
    and-long/2addr v12, v3

    .line 383
    shl-long v3, v36, v14

    .line 384
    .line 385
    or-long/2addr v12, v3

    .line 386
    aput-wide v12, v2, v11

    .line 387
    .line 388
    aget-wide v3, v2, v9

    .line 389
    .line 390
    shl-long v12, v27, v34

    .line 391
    .line 392
    not-long v10, v12

    .line 393
    and-long/2addr v3, v10

    .line 394
    shl-long v10, v18, v34

    .line 395
    .line 396
    or-long/2addr v3, v10

    .line 397
    aput-wide v3, v2, v9

    .line 398
    .line 399
    aget v3, v6, v8

    .line 400
    .line 401
    aput v3, v6, v16

    .line 402
    .line 403
    aput v29, v6, v8

    .line 404
    .line 405
    aget-object v3, v7, v8

    .line 406
    .line 407
    aput-object v3, v7, v16

    .line 408
    .line 409
    const/4 v3, 0x0

    .line 410
    aput-object v3, v7, v8

    .line 411
    .line 412
    goto :goto_5

    .line 413
    :cond_5
    move v15, v4

    .line 414
    and-int/lit8 v10, v10, 0x7f

    .line 415
    .line 416
    int-to-long v3, v10

    .line 417
    shl-long v9, v27, v14

    .line 418
    .line 419
    not-long v9, v9

    .line 420
    and-long/2addr v12, v9

    .line 421
    shl-long/2addr v3, v14

    .line 422
    or-long/2addr v12, v3

    .line 423
    aput-wide v12, v2, v11

    .line 424
    .line 425
    aget v3, v6, v16

    .line 426
    .line 427
    aget v4, v6, v8

    .line 428
    .line 429
    aput v4, v6, v16

    .line 430
    .line 431
    aput v3, v6, v8

    .line 432
    .line 433
    aget-object v3, v7, v16

    .line 434
    .line 435
    aget-object v4, v7, v8

    .line 436
    .line 437
    aput-object v4, v7, v16

    .line 438
    .line 439
    aput-object v3, v7, v8

    .line 440
    .line 441
    add-int/lit8 v8, v8, -0x1

    .line 442
    .line 443
    :goto_5
    array-length v3, v2

    .line 444
    add-int/lit8 v3, v3, -0x1

    .line 445
    .line 446
    aget-wide v9, v2, v29

    .line 447
    .line 448
    and-long v9, v9, v32

    .line 449
    .line 450
    or-long v9, v9, v25

    .line 451
    .line 452
    aput-wide v9, v2, v3

    .line 453
    .line 454
    add-int/lit8 v8, v8, 0x1

    .line 455
    .line 456
    move v4, v15

    .line 457
    goto :goto_4

    .line 458
    :cond_6
    move v15, v4

    .line 459
    move/from16 v31, v14

    .line 460
    .line 461
    iget v2, v0, Lau1;->d:I

    .line 462
    .line 463
    const/4 v3, 0x7

    .line 464
    if-ne v2, v3, :cond_7

    .line 465
    .line 466
    const/4 v3, 0x6

    .line 467
    goto :goto_6

    .line 468
    :cond_7
    div-int/lit8 v3, v2, 0x8

    .line 469
    .line 470
    sub-int v3, v2, v3

    .line 471
    .line 472
    :goto_6
    iget v2, v0, Lau1;->e:I

    .line 473
    .line 474
    sub-int/2addr v3, v2

    .line 475
    iput v3, v0, Lau1;->f:I

    .line 476
    .line 477
    goto/16 :goto_c

    .line 478
    .line 479
    :cond_8
    :goto_7
    move v15, v4

    .line 480
    move/from16 v29, v11

    .line 481
    .line 482
    move-wide/from16 v27, v12

    .line 483
    .line 484
    move/from16 v31, v14

    .line 485
    .line 486
    goto :goto_8

    .line 487
    :cond_9
    move-wide/from16 v23, v9

    .line 488
    .line 489
    const-wide/16 v18, 0x80

    .line 490
    .line 491
    goto :goto_7

    .line 492
    :goto_8
    iget v2, v0, Lau1;->d:I

    .line 493
    .line 494
    if-nez v2, :cond_a

    .line 495
    .line 496
    const/4 v3, 0x6

    .line 497
    goto :goto_9

    .line 498
    :cond_a
    shl-int/lit8 v3, v2, 0x1

    .line 499
    .line 500
    add-int/lit8 v3, v3, 0x1

    .line 501
    .line 502
    :goto_9
    iget-object v4, v0, Lau1;->a:[J

    .line 503
    .line 504
    iget-object v5, v0, Lau1;->b:[I

    .line 505
    .line 506
    iget-object v6, v0, Lau1;->c:[Ljava/lang/Object;

    .line 507
    .line 508
    invoke-virtual {v0, v3}, Lau1;->d(I)V

    .line 509
    .line 510
    .line 511
    iget-object v3, v0, Lau1;->a:[J

    .line 512
    .line 513
    iget-object v7, v0, Lau1;->b:[I

    .line 514
    .line 515
    iget-object v8, v0, Lau1;->c:[Ljava/lang/Object;

    .line 516
    .line 517
    iget v9, v0, Lau1;->d:I

    .line 518
    .line 519
    move/from16 v10, v29

    .line 520
    .line 521
    :goto_a
    if-ge v10, v2, :cond_c

    .line 522
    .line 523
    shr-int/lit8 v11, v10, 0x3

    .line 524
    .line 525
    aget-wide v11, v4, v11

    .line 526
    .line 527
    and-int/lit8 v13, v10, 0x7

    .line 528
    .line 529
    shl-int/lit8 v13, v13, 0x3

    .line 530
    .line 531
    shr-long/2addr v11, v13

    .line 532
    and-long v11, v11, v27

    .line 533
    .line 534
    cmp-long v11, v11, v18

    .line 535
    .line 536
    if-gez v11, :cond_b

    .line 537
    .line 538
    aget v11, v5, v10

    .line 539
    .line 540
    invoke-static {v11}, Ljava/lang/Integer;->hashCode(I)I

    .line 541
    .line 542
    .line 543
    move-result v12

    .line 544
    mul-int v12, v12, v20

    .line 545
    .line 546
    shl-int/lit8 v13, v12, 0x10

    .line 547
    .line 548
    xor-int/2addr v12, v13

    .line 549
    ushr-int/lit8 v13, v12, 0x7

    .line 550
    .line 551
    invoke-virtual {v0, v13}, Lau1;->b(I)I

    .line 552
    .line 553
    .line 554
    move-result v13

    .line 555
    and-int/lit8 v12, v12, 0x7f

    .line 556
    .line 557
    move v14, v2

    .line 558
    int-to-long v1, v12

    .line 559
    shr-int/lit8 v12, v13, 0x3

    .line 560
    .line 561
    and-int/lit8 v16, v13, 0x7

    .line 562
    .line 563
    shl-int/lit8 v16, v16, 0x3

    .line 564
    .line 565
    aget-wide v21, v3, v12

    .line 566
    .line 567
    move-wide/from16 v25, v1

    .line 568
    .line 569
    shl-long v1, v27, v16

    .line 570
    .line 571
    not-long v1, v1

    .line 572
    and-long v21, v21, v1

    .line 573
    .line 574
    shl-long v1, v25, v16

    .line 575
    .line 576
    or-long v21, v21, v1

    .line 577
    .line 578
    aput-wide v21, v3, v12

    .line 579
    .line 580
    add-int/lit8 v1, v13, -0x7

    .line 581
    .line 582
    and-int/2addr v1, v9

    .line 583
    const/16 v35, 0x7

    .line 584
    .line 585
    and-int/lit8 v2, v9, 0x7

    .line 586
    .line 587
    add-int/2addr v1, v2

    .line 588
    shr-int/lit8 v1, v1, 0x3

    .line 589
    .line 590
    aput-wide v21, v3, v1

    .line 591
    .line 592
    aput v11, v7, v13

    .line 593
    .line 594
    aget-object v1, v6, v10

    .line 595
    .line 596
    aput-object v1, v8, v13

    .line 597
    .line 598
    goto :goto_b

    .line 599
    :cond_b
    move v14, v2

    .line 600
    :goto_b
    add-int/lit8 v10, v10, 0x1

    .line 601
    .line 602
    move v2, v14

    .line 603
    goto :goto_a

    .line 604
    :cond_c
    :goto_c
    invoke-virtual {v0, v15}, Lau1;->b(I)I

    .line 605
    .line 606
    .line 607
    move-result v1

    .line 608
    move/from16 v17, v1

    .line 609
    .line 610
    goto :goto_d

    .line 611
    :cond_d
    move-wide/from16 v23, v9

    .line 612
    .line 613
    move/from16 v29, v11

    .line 614
    .line 615
    move-wide/from16 v27, v12

    .line 616
    .line 617
    move/from16 v31, v14

    .line 618
    .line 619
    const-wide/16 v18, 0x80

    .line 620
    .line 621
    move/from16 v17, v2

    .line 622
    .line 623
    :goto_d
    iget v1, v0, Lau1;->e:I

    .line 624
    .line 625
    add-int/lit8 v1, v1, 0x1

    .line 626
    .line 627
    iput v1, v0, Lau1;->e:I

    .line 628
    .line 629
    iget v1, v0, Lau1;->f:I

    .line 630
    .line 631
    iget-object v2, v0, Lau1;->a:[J

    .line 632
    .line 633
    shr-int/lit8 v3, v17, 0x3

    .line 634
    .line 635
    aget-wide v4, v2, v3

    .line 636
    .line 637
    and-int/lit8 v6, v17, 0x7

    .line 638
    .line 639
    shl-int/lit8 v6, v6, 0x3

    .line 640
    .line 641
    shr-long v7, v4, v6

    .line 642
    .line 643
    and-long v7, v7, v27

    .line 644
    .line 645
    cmp-long v7, v7, v18

    .line 646
    .line 647
    if-nez v7, :cond_e

    .line 648
    .line 649
    move/from16 v7, v31

    .line 650
    .line 651
    goto :goto_e

    .line 652
    :cond_e
    move/from16 v7, v29

    .line 653
    .line 654
    :goto_e
    sub-int/2addr v1, v7

    .line 655
    iput v1, v0, Lau1;->f:I

    .line 656
    .line 657
    iget v1, v0, Lau1;->d:I

    .line 658
    .line 659
    shl-long v12, v27, v6

    .line 660
    .line 661
    not-long v7, v12

    .line 662
    and-long/2addr v4, v7

    .line 663
    shl-long v9, v23, v6

    .line 664
    .line 665
    or-long/2addr v4, v9

    .line 666
    aput-wide v4, v2, v3

    .line 667
    .line 668
    add-int/lit8 v3, v17, -0x7

    .line 669
    .line 670
    and-int/2addr v3, v1

    .line 671
    const/16 v35, 0x7

    .line 672
    .line 673
    and-int/lit8 v1, v1, 0x7

    .line 674
    .line 675
    add-int/2addr v3, v1

    .line 676
    shr-int/lit8 v3, v3, 0x3

    .line 677
    .line 678
    aput-wide v4, v2, v3

    .line 679
    .line 680
    :cond_f
    iget-object v1, v0, Lau1;->b:[I

    .line 681
    .line 682
    aput p1, v1, v17

    .line 683
    .line 684
    iget-object v0, v0, Lau1;->c:[Ljava/lang/Object;

    .line 685
    .line 686
    aput-object p2, v0, v17

    .line 687
    .line 688
    return-void

    .line 689
    :cond_10
    move/from16 v30, v8

    .line 690
    .line 691
    add-int/lit8 v8, v19, 0x8

    .line 692
    .line 693
    add-int/2addr v6, v8

    .line 694
    and-int/2addr v6, v5

    .line 695
    move/from16 v1, p1

    .line 696
    .line 697
    move/from16 v3, v20

    .line 698
    .line 699
    goto/16 :goto_0
.end method

.method public final hashCode()I
    .locals 15

    .line 1
    iget-object v0, p0, Lau1;->b:[I

    .line 2
    .line 3
    iget-object v1, p0, Lau1;->c:[Ljava/lang/Object;

    .line 4
    .line 5
    iget-object p0, p0, Lau1;->a:[J

    .line 6
    .line 7
    array-length v2, p0

    .line 8
    add-int/lit8 v2, v2, -0x2

    .line 9
    .line 10
    const/4 v3, 0x0

    .line 11
    if-ltz v2, :cond_5

    .line 12
    .line 13
    move v4, v3

    .line 14
    move v5, v4

    .line 15
    :goto_0
    aget-wide v6, p0, v4

    .line 16
    .line 17
    not-long v8, v6

    .line 18
    const/4 v10, 0x7

    .line 19
    shl-long/2addr v8, v10

    .line 20
    and-long/2addr v8, v6

    .line 21
    const-wide v10, -0x7f7f7f7f7f7f7f80L    # -2.937446524422997E-306

    .line 22
    .line 23
    .line 24
    .line 25
    .line 26
    and-long/2addr v8, v10

    .line 27
    cmp-long v8, v8, v10

    .line 28
    .line 29
    if-eqz v8, :cond_3

    .line 30
    .line 31
    sub-int v8, v4, v2

    .line 32
    .line 33
    not-int v8, v8

    .line 34
    ushr-int/lit8 v8, v8, 0x1f

    .line 35
    .line 36
    const/16 v9, 0x8

    .line 37
    .line 38
    rsub-int/lit8 v8, v8, 0x8

    .line 39
    .line 40
    move v10, v3

    .line 41
    :goto_1
    if-ge v10, v8, :cond_2

    .line 42
    .line 43
    const-wide/16 v11, 0xff

    .line 44
    .line 45
    and-long/2addr v11, v6

    .line 46
    const-wide/16 v13, 0x80

    .line 47
    .line 48
    cmp-long v11, v11, v13

    .line 49
    .line 50
    if-gez v11, :cond_1

    .line 51
    .line 52
    shl-int/lit8 v11, v4, 0x3

    .line 53
    .line 54
    add-int/2addr v11, v10

    .line 55
    aget v12, v0, v11

    .line 56
    .line 57
    aget-object v11, v1, v11

    .line 58
    .line 59
    invoke-static {v12}, Ljava/lang/Integer;->hashCode(I)I

    .line 60
    .line 61
    .line 62
    move-result v12

    .line 63
    if-eqz v11, :cond_0

    .line 64
    .line 65
    invoke-virtual {v11}, Ljava/lang/Object;->hashCode()I

    .line 66
    .line 67
    .line 68
    move-result v11

    .line 69
    goto :goto_2

    .line 70
    :cond_0
    move v11, v3

    .line 71
    :goto_2
    xor-int/2addr v12, v11

    .line 72
    add-int/2addr v5, v12

    .line 73
    :cond_1
    shr-long/2addr v6, v9

    .line 74
    add-int/lit8 v10, v10, 0x1

    .line 75
    .line 76
    goto :goto_1

    .line 77
    :cond_2
    if-eq v8, v9, :cond_3

    .line 78
    .line 79
    return v5

    .line 80
    :cond_3
    if-eq v4, v2, :cond_4

    .line 81
    .line 82
    add-int/lit8 v4, v4, 0x1

    .line 83
    .line 84
    goto :goto_0

    .line 85
    :cond_4
    return v5

    .line 86
    :cond_5
    return v3
.end method

.method public final toString()Ljava/lang/String;
    .locals 18

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget v1, v0, Lau1;->e:I

    .line 4
    .line 5
    if-nez v1, :cond_0

    .line 6
    .line 7
    const-string v0, "{}"

    .line 8
    .line 9
    return-object v0

    .line 10
    :cond_0
    new-instance v1, Ljava/lang/StringBuilder;

    .line 11
    .line 12
    const-string v2, "{"

    .line 13
    .line 14
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    iget-object v2, v0, Lau1;->b:[I

    .line 18
    .line 19
    iget-object v3, v0, Lau1;->c:[Ljava/lang/Object;

    .line 20
    .line 21
    iget-object v4, v0, Lau1;->a:[J

    .line 22
    .line 23
    array-length v5, v4

    .line 24
    add-int/lit8 v5, v5, -0x2

    .line 25
    .line 26
    if-ltz v5, :cond_5

    .line 27
    .line 28
    const/4 v6, 0x0

    .line 29
    move v7, v6

    .line 30
    move v8, v7

    .line 31
    :goto_0
    aget-wide v9, v4, v7

    .line 32
    .line 33
    not-long v11, v9

    .line 34
    const/4 v13, 0x7

    .line 35
    shl-long/2addr v11, v13

    .line 36
    and-long/2addr v11, v9

    .line 37
    const-wide v13, -0x7f7f7f7f7f7f7f80L    # -2.937446524422997E-306

    .line 38
    .line 39
    .line 40
    .line 41
    .line 42
    and-long/2addr v11, v13

    .line 43
    cmp-long v11, v11, v13

    .line 44
    .line 45
    if-eqz v11, :cond_4

    .line 46
    .line 47
    sub-int v11, v7, v5

    .line 48
    .line 49
    not-int v11, v11

    .line 50
    ushr-int/lit8 v11, v11, 0x1f

    .line 51
    .line 52
    const/16 v12, 0x8

    .line 53
    .line 54
    rsub-int/lit8 v11, v11, 0x8

    .line 55
    .line 56
    move v13, v6

    .line 57
    :goto_1
    if-ge v13, v11, :cond_3

    .line 58
    .line 59
    const-wide/16 v14, 0xff

    .line 60
    .line 61
    and-long/2addr v14, v9

    .line 62
    const-wide/16 v16, 0x80

    .line 63
    .line 64
    cmp-long v14, v14, v16

    .line 65
    .line 66
    if-gez v14, :cond_2

    .line 67
    .line 68
    shl-int/lit8 v14, v7, 0x3

    .line 69
    .line 70
    add-int/2addr v14, v13

    .line 71
    aget v15, v2, v14

    .line 72
    .line 73
    aget-object v14, v3, v14

    .line 74
    .line 75
    invoke-virtual {v1, v15}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 76
    .line 77
    .line 78
    const-string v15, "="

    .line 79
    .line 80
    invoke-virtual {v1, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 81
    .line 82
    .line 83
    if-ne v14, v0, :cond_1

    .line 84
    .line 85
    const-string v14, "(this)"

    .line 86
    .line 87
    :cond_1
    invoke-virtual {v1, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 88
    .line 89
    .line 90
    add-int/lit8 v8, v8, 0x1

    .line 91
    .line 92
    iget v14, v0, Lau1;->e:I

    .line 93
    .line 94
    if-ge v8, v14, :cond_2

    .line 95
    .line 96
    const-string v14, ", "

    .line 97
    .line 98
    invoke-virtual {v1, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 99
    .line 100
    .line 101
    :cond_2
    shr-long/2addr v9, v12

    .line 102
    add-int/lit8 v13, v13, 0x1

    .line 103
    .line 104
    goto :goto_1

    .line 105
    :cond_3
    if-ne v11, v12, :cond_5

    .line 106
    .line 107
    :cond_4
    if-eq v7, v5, :cond_5

    .line 108
    .line 109
    add-int/lit8 v7, v7, 0x1

    .line 110
    .line 111
    goto :goto_0

    .line 112
    :cond_5
    const/16 v0, 0x7d

    .line 113
    .line 114
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 115
    .line 116
    .line 117
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 118
    .line 119
    .line 120
    move-result-object v0

    .line 121
    return-object v0
.end method
