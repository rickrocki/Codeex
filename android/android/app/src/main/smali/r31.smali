.class public final Lr31;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ljava/util/ArrayList;

.field public final b:Lfb2;

.field public c:[Lf31;

.field public d:I

.field public e:I

.field public f:I

.field public g:I


# direct methods
.method public constructor <init>(Lo41;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/16 v0, 0x1000

    .line 5
    .line 6
    iput v0, p0, Lr31;->g:I

    .line 7
    .line 8
    new-instance v0, Ljava/util/ArrayList;

    .line 9
    .line 10
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object v0, p0, Lr31;->a:Ljava/util/ArrayList;

    .line 14
    .line 15
    new-instance v0, Lfb2;

    .line 16
    .line 17
    invoke-direct {v0, p1}, Lfb2;-><init>(Lsn2;)V

    .line 18
    .line 19
    .line 20
    iput-object v0, p0, Lr31;->b:Lfb2;

    .line 21
    .line 22
    const/16 p1, 0x8

    .line 23
    .line 24
    new-array p1, p1, [Lf31;

    .line 25
    .line 26
    iput-object p1, p0, Lr31;->c:[Lf31;

    .line 27
    .line 28
    const/4 p1, 0x7

    .line 29
    iput p1, p0, Lr31;->d:I

    .line 30
    .line 31
    return-void
.end method


# virtual methods
.method public final a(I)I
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    if-lez p1, :cond_1

    .line 3
    .line 4
    iget-object v1, p0, Lr31;->c:[Lf31;

    .line 5
    .line 6
    array-length v1, v1

    .line 7
    add-int/lit8 v1, v1, -0x1

    .line 8
    .line 9
    :goto_0
    iget v2, p0, Lr31;->d:I

    .line 10
    .line 11
    if-lt v1, v2, :cond_0

    .line 12
    .line 13
    if-lez p1, :cond_0

    .line 14
    .line 15
    iget-object v2, p0, Lr31;->c:[Lf31;

    .line 16
    .line 17
    aget-object v2, v2, v1

    .line 18
    .line 19
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    iget v2, v2, Lf31;->a:I

    .line 23
    .line 24
    sub-int/2addr p1, v2

    .line 25
    iget v3, p0, Lr31;->f:I

    .line 26
    .line 27
    sub-int/2addr v3, v2

    .line 28
    iput v3, p0, Lr31;->f:I

    .line 29
    .line 30
    iget v2, p0, Lr31;->e:I

    .line 31
    .line 32
    add-int/lit8 v2, v2, -0x1

    .line 33
    .line 34
    iput v2, p0, Lr31;->e:I

    .line 35
    .line 36
    add-int/lit8 v0, v0, 0x1

    .line 37
    .line 38
    add-int/lit8 v1, v1, -0x1

    .line 39
    .line 40
    goto :goto_0

    .line 41
    :cond_0
    iget-object p1, p0, Lr31;->c:[Lf31;

    .line 42
    .line 43
    add-int/lit8 v2, v2, 0x1

    .line 44
    .line 45
    add-int v1, v2, v0

    .line 46
    .line 47
    iget v3, p0, Lr31;->e:I

    .line 48
    .line 49
    invoke-static {p1, v2, p1, v1, v3}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 50
    .line 51
    .line 52
    iget p1, p0, Lr31;->d:I

    .line 53
    .line 54
    add-int/2addr p1, v0

    .line 55
    iput p1, p0, Lr31;->d:I

    .line 56
    .line 57
    :cond_1
    return v0
.end method

.method public final b(I)Lfm;
    .locals 2

    .line 1
    if-ltz p1, :cond_0

    .line 2
    .line 3
    sget-object v0, Lt31;->a:[Lf31;

    .line 4
    .line 5
    array-length v1, v0

    .line 6
    add-int/lit8 v1, v1, -0x1

    .line 7
    .line 8
    if-gt p1, v1, :cond_0

    .line 9
    .line 10
    aget-object p0, v0, p1

    .line 11
    .line 12
    iget-object p0, p0, Lf31;->b:Lfm;

    .line 13
    .line 14
    return-object p0

    .line 15
    :cond_0
    sget-object v0, Lt31;->a:[Lf31;

    .line 16
    .line 17
    array-length v0, v0

    .line 18
    sub-int v0, p1, v0

    .line 19
    .line 20
    iget v1, p0, Lr31;->d:I

    .line 21
    .line 22
    add-int/lit8 v1, v1, 0x1

    .line 23
    .line 24
    add-int/2addr v1, v0

    .line 25
    if-ltz v1, :cond_1

    .line 26
    .line 27
    iget-object p0, p0, Lr31;->c:[Lf31;

    .line 28
    .line 29
    array-length v0, p0

    .line 30
    if-ge v1, v0, :cond_1

    .line 31
    .line 32
    aget-object p0, p0, v1

    .line 33
    .line 34
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    iget-object p0, p0, Lf31;->b:Lfm;

    .line 38
    .line 39
    return-object p0

    .line 40
    :cond_1
    new-instance p0, Ljava/io/IOException;

    .line 41
    .line 42
    add-int/lit8 p1, p1, 0x1

    .line 43
    .line 44
    new-instance v0, Ljava/lang/StringBuilder;

    .line 45
    .line 46
    const-string v1, "Header index too large "

    .line 47
    .line 48
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 49
    .line 50
    .line 51
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 52
    .line 53
    .line 54
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 55
    .line 56
    .line 57
    move-result-object p1

    .line 58
    invoke-direct {p0, p1}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    throw p0
.end method

.method public final c(Lf31;)V
    .locals 6

    .line 1
    iget-object v0, p0, Lr31;->a:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    iget v0, p1, Lf31;->a:I

    .line 7
    .line 8
    iget v1, p0, Lr31;->g:I

    .line 9
    .line 10
    const/4 v2, 0x0

    .line 11
    if-le v0, v1, :cond_0

    .line 12
    .line 13
    iget-object p1, p0, Lr31;->c:[Lf31;

    .line 14
    .line 15
    array-length v0, p1

    .line 16
    invoke-static {p1, v2, v0}, Lbb;->p([Ljava/lang/Object;II)V

    .line 17
    .line 18
    .line 19
    iget-object p1, p0, Lr31;->c:[Lf31;

    .line 20
    .line 21
    array-length p1, p1

    .line 22
    add-int/lit8 p1, p1, -0x1

    .line 23
    .line 24
    iput p1, p0, Lr31;->d:I

    .line 25
    .line 26
    iput v2, p0, Lr31;->e:I

    .line 27
    .line 28
    iput v2, p0, Lr31;->f:I

    .line 29
    .line 30
    return-void

    .line 31
    :cond_0
    iget v3, p0, Lr31;->f:I

    .line 32
    .line 33
    add-int/2addr v3, v0

    .line 34
    sub-int/2addr v3, v1

    .line 35
    invoke-virtual {p0, v3}, Lr31;->a(I)I

    .line 36
    .line 37
    .line 38
    iget v1, p0, Lr31;->e:I

    .line 39
    .line 40
    add-int/lit8 v1, v1, 0x1

    .line 41
    .line 42
    iget-object v3, p0, Lr31;->c:[Lf31;

    .line 43
    .line 44
    array-length v4, v3

    .line 45
    if-le v1, v4, :cond_1

    .line 46
    .line 47
    array-length v1, v3

    .line 48
    shl-int/lit8 v1, v1, 0x1

    .line 49
    .line 50
    new-array v1, v1, [Lf31;

    .line 51
    .line 52
    array-length v4, v3

    .line 53
    array-length v5, v3

    .line 54
    invoke-static {v3, v2, v1, v4, v5}, Ljava/lang/System;->arraycopy(Ljava/lang/Object;ILjava/lang/Object;II)V

    .line 55
    .line 56
    .line 57
    iget-object v2, p0, Lr31;->c:[Lf31;

    .line 58
    .line 59
    array-length v2, v2

    .line 60
    add-int/lit8 v2, v2, -0x1

    .line 61
    .line 62
    iput v2, p0, Lr31;->d:I

    .line 63
    .line 64
    iput-object v1, p0, Lr31;->c:[Lf31;

    .line 65
    .line 66
    move-object v3, v1

    .line 67
    :cond_1
    iget v1, p0, Lr31;->d:I

    .line 68
    .line 69
    add-int/lit8 v2, v1, -0x1

    .line 70
    .line 71
    iput v2, p0, Lr31;->d:I

    .line 72
    .line 73
    aput-object p1, v3, v1

    .line 74
    .line 75
    iget p1, p0, Lr31;->e:I

    .line 76
    .line 77
    add-int/lit8 p1, p1, 0x1

    .line 78
    .line 79
    iput p1, p0, Lr31;->e:I

    .line 80
    .line 81
    iget p1, p0, Lr31;->f:I

    .line 82
    .line 83
    add-int/2addr p1, v0

    .line 84
    iput p1, p0, Lr31;->f:I

    .line 85
    .line 86
    return-void
.end method

.method public final d()Lfm;
    .locals 11

    .line 1
    iget-object v0, p0, Lr31;->b:Lfb2;

    .line 2
    .line 3
    invoke-virtual {v0}, Lfb2;->h()B

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    sget-object v2, Lh43;->a:[B

    .line 8
    .line 9
    and-int/lit16 v2, v1, 0xff

    .line 10
    .line 11
    const/16 v3, 0x80

    .line 12
    .line 13
    and-int/2addr v1, v3

    .line 14
    const/4 v4, 0x0

    .line 15
    if-ne v1, v3, :cond_0

    .line 16
    .line 17
    const/4 v1, 0x1

    .line 18
    goto :goto_0

    .line 19
    :cond_0
    move v1, v4

    .line 20
    :goto_0
    const/16 v3, 0x7f

    .line 21
    .line 22
    invoke-virtual {p0, v2, v3}, Lr31;->e(II)I

    .line 23
    .line 24
    .line 25
    move-result p0

    .line 26
    int-to-long v2, p0

    .line 27
    if-eqz v1, :cond_5

    .line 28
    .line 29
    new-instance p0, Luk;

    .line 30
    .line 31
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 32
    .line 33
    .line 34
    sget-object v1, Lc51;->c:Lyl;

    .line 35
    .line 36
    const-wide/16 v5, 0x0

    .line 37
    .line 38
    move-object v8, v1

    .line 39
    move-wide v6, v5

    .line 40
    move v5, v4

    .line 41
    :goto_1
    cmp-long v9, v6, v2

    .line 42
    .line 43
    if-gez v9, :cond_3

    .line 44
    .line 45
    invoke-virtual {v0}, Lfb2;->h()B

    .line 46
    .line 47
    .line 48
    move-result v9

    .line 49
    sget-object v10, Lh43;->a:[B

    .line 50
    .line 51
    and-int/lit16 v9, v9, 0xff

    .line 52
    .line 53
    shl-int/lit8 v4, v4, 0x8

    .line 54
    .line 55
    or-int/2addr v4, v9

    .line 56
    add-int/lit8 v5, v5, 0x8

    .line 57
    .line 58
    :goto_2
    const/16 v9, 0x8

    .line 59
    .line 60
    if-lt v5, v9, :cond_2

    .line 61
    .line 62
    add-int/lit8 v9, v5, -0x8

    .line 63
    .line 64
    ushr-int v10, v4, v9

    .line 65
    .line 66
    and-int/lit16 v10, v10, 0xff

    .line 67
    .line 68
    iget-object v8, v8, Lyl;->d:[Ljava/lang/Object;

    .line 69
    .line 70
    check-cast v8, [Lyl;

    .line 71
    .line 72
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 73
    .line 74
    .line 75
    aget-object v8, v8, v10

    .line 76
    .line 77
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 78
    .line 79
    .line 80
    iget-object v10, v8, Lyl;->d:[Ljava/lang/Object;

    .line 81
    .line 82
    check-cast v10, [Lyl;

    .line 83
    .line 84
    if-nez v10, :cond_1

    .line 85
    .line 86
    iget v9, v8, Lyl;->b:I

    .line 87
    .line 88
    invoke-virtual {p0, v9}, Luk;->U(I)V

    .line 89
    .line 90
    .line 91
    iget v8, v8, Lyl;->c:I

    .line 92
    .line 93
    sub-int/2addr v5, v8

    .line 94
    move-object v8, v1

    .line 95
    goto :goto_2

    .line 96
    :cond_1
    move v5, v9

    .line 97
    goto :goto_2

    .line 98
    :cond_2
    const-wide/16 v9, 0x1

    .line 99
    .line 100
    add-long/2addr v6, v9

    .line 101
    goto :goto_1

    .line 102
    :cond_3
    :goto_3
    if-lez v5, :cond_4

    .line 103
    .line 104
    rsub-int/lit8 v0, v5, 0x8

    .line 105
    .line 106
    shl-int v0, v4, v0

    .line 107
    .line 108
    and-int/lit16 v0, v0, 0xff

    .line 109
    .line 110
    iget-object v2, v8, Lyl;->d:[Ljava/lang/Object;

    .line 111
    .line 112
    check-cast v2, [Lyl;

    .line 113
    .line 114
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 115
    .line 116
    .line 117
    aget-object v0, v2, v0

    .line 118
    .line 119
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 120
    .line 121
    .line 122
    iget v2, v0, Lyl;->c:I

    .line 123
    .line 124
    iget-object v3, v0, Lyl;->d:[Ljava/lang/Object;

    .line 125
    .line 126
    check-cast v3, [Lyl;

    .line 127
    .line 128
    if-nez v3, :cond_4

    .line 129
    .line 130
    if-gt v2, v5, :cond_4

    .line 131
    .line 132
    iget v0, v0, Lyl;->b:I

    .line 133
    .line 134
    invoke-virtual {p0, v0}, Luk;->U(I)V

    .line 135
    .line 136
    .line 137
    sub-int/2addr v5, v2

    .line 138
    move-object v8, v1

    .line 139
    goto :goto_3

    .line 140
    :cond_4
    iget-wide v0, p0, Luk;->X:J

    .line 141
    .line 142
    invoke-virtual {p0, v0, v1}, Luk;->x(J)Lfm;

    .line 143
    .line 144
    .line 145
    move-result-object p0

    .line 146
    return-object p0

    .line 147
    :cond_5
    invoke-virtual {v0, v2, v3}, Lfb2;->j(J)Lfm;

    .line 148
    .line 149
    .line 150
    move-result-object p0

    .line 151
    return-object p0
.end method

.method public final e(II)I
    .locals 3

    .line 1
    and-int/2addr p1, p2

    .line 2
    if-ge p1, p2, :cond_0

    .line 3
    .line 4
    return p1

    .line 5
    :cond_0
    const/4 p1, 0x0

    .line 6
    :goto_0
    iget-object v0, p0, Lr31;->b:Lfb2;

    .line 7
    .line 8
    invoke-virtual {v0}, Lfb2;->h()B

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    sget-object v1, Lh43;->a:[B

    .line 13
    .line 14
    and-int/lit16 v1, v0, 0xff

    .line 15
    .line 16
    and-int/lit16 v2, v0, 0x80

    .line 17
    .line 18
    if-eqz v2, :cond_1

    .line 19
    .line 20
    and-int/lit8 v0, v0, 0x7f

    .line 21
    .line 22
    shl-int/2addr v0, p1

    .line 23
    add-int/2addr p2, v0

    .line 24
    add-int/lit8 p1, p1, 0x7

    .line 25
    .line 26
    goto :goto_0

    .line 27
    :cond_1
    shl-int/2addr v1, p1

    .line 28
    add-int/2addr p2, v1

    .line 29
    return p2
.end method
