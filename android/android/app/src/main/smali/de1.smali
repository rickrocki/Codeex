.class public abstract Lde1;
.super Lwd1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/util/Set;


# instance fields
.field public transient Z:Lzd1;


# direct methods
.method public static i(I)I
    .locals 5

    .line 1
    const/4 v0, 0x2

    .line 2
    invoke-static {p0, v0}, Ljava/lang/Math;->max(II)I

    .line 3
    .line 4
    .line 5
    move-result p0

    .line 6
    const v0, 0x2ccccccc

    .line 7
    .line 8
    .line 9
    const/4 v1, 0x1

    .line 10
    if-ge p0, v0, :cond_1

    .line 11
    .line 12
    add-int/lit8 v0, p0, -0x1

    .line 13
    .line 14
    invoke-static {v0}, Ljava/lang/Integer;->highestOneBit(I)I

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    shl-int/2addr v0, v1

    .line 19
    :goto_0
    int-to-double v1, v0

    .line 20
    const-wide v3, 0x3fe6666666666666L    # 0.7

    .line 21
    .line 22
    .line 23
    .line 24
    .line 25
    mul-double/2addr v1, v3

    .line 26
    int-to-double v3, p0

    .line 27
    cmpg-double v1, v1, v3

    .line 28
    .line 29
    if-gez v1, :cond_0

    .line 30
    .line 31
    shl-int/lit8 v0, v0, 0x1

    .line 32
    .line 33
    goto :goto_0

    .line 34
    :cond_0
    return v0

    .line 35
    :cond_1
    const/high16 v0, 0x40000000    # 2.0f

    .line 36
    .line 37
    if-lt p0, v0, :cond_2

    .line 38
    .line 39
    const/4 v1, 0x0

    .line 40
    :cond_2
    const-string p0, "collection too large"

    .line 41
    .line 42
    invoke-static {p0, v1}, Lpv3;->b(Ljava/lang/String;Z)V

    .line 43
    .line 44
    .line 45
    return v0
.end method

.method public static varargs j(I[Ljava/lang/Object;)Lde1;
    .locals 17

    .line 1
    move/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    if-eqz v0, :cond_8

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    const/4 v3, 0x1

    .line 9
    if-eq v0, v3, :cond_7

    .line 10
    .line 11
    invoke-static {v0}, Lde1;->i(I)I

    .line 12
    .line 13
    .line 14
    move-result v4

    .line 15
    new-array v10, v4, [Ljava/lang/Object;

    .line 16
    .line 17
    add-int/lit8 v7, v4, -0x1

    .line 18
    .line 19
    move v5, v2

    .line 20
    move v6, v5

    .line 21
    move v8, v6

    .line 22
    :goto_0
    const/4 v9, 0x0

    .line 23
    if-ge v5, v0, :cond_3

    .line 24
    .line 25
    aget-object v11, v1, v5

    .line 26
    .line 27
    if-eqz v11, :cond_2

    .line 28
    .line 29
    invoke-virtual {v11}, Ljava/lang/Object;->hashCode()I

    .line 30
    .line 31
    .line 32
    move-result v12

    .line 33
    int-to-long v13, v12

    .line 34
    const-wide/32 v15, -0x3361d2af

    .line 35
    .line 36
    .line 37
    mul-long/2addr v13, v15

    .line 38
    long-to-int v9, v13

    .line 39
    const/16 v13, 0xf

    .line 40
    .line 41
    invoke-static {v9, v13}, Ljava/lang/Integer;->rotateLeft(II)I

    .line 42
    .line 43
    .line 44
    move-result v9

    .line 45
    int-to-long v13, v9

    .line 46
    const-wide/32 v15, 0x1b873593

    .line 47
    .line 48
    .line 49
    mul-long/2addr v13, v15

    .line 50
    long-to-int v9, v13

    .line 51
    :goto_1
    and-int v13, v9, v7

    .line 52
    .line 53
    aget-object v14, v10, v13

    .line 54
    .line 55
    if-nez v14, :cond_0

    .line 56
    .line 57
    add-int/lit8 v9, v8, 0x1

    .line 58
    .line 59
    aput-object v11, v1, v8

    .line 60
    .line 61
    aput-object v11, v10, v13

    .line 62
    .line 63
    add-int/2addr v6, v12

    .line 64
    move v8, v9

    .line 65
    goto :goto_2

    .line 66
    :cond_0
    invoke-virtual {v14, v11}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 67
    .line 68
    .line 69
    move-result v13

    .line 70
    if-eqz v13, :cond_1

    .line 71
    .line 72
    :goto_2
    add-int/lit8 v5, v5, 0x1

    .line 73
    .line 74
    goto :goto_0

    .line 75
    :cond_1
    add-int/lit8 v9, v9, 0x1

    .line 76
    .line 77
    goto :goto_1

    .line 78
    :cond_2
    const-string v0, "at index "

    .line 79
    .line 80
    invoke-static {v5, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 81
    .line 82
    .line 83
    move-result-object v0

    .line 84
    invoke-static {v0}, Lkk;->n(Ljava/lang/String;)V

    .line 85
    .line 86
    .line 87
    return-object v9

    .line 88
    :cond_3
    invoke-static {v1, v8, v0, v9}, Ljava/util/Arrays;->fill([Ljava/lang/Object;IILjava/lang/Object;)V

    .line 89
    .line 90
    .line 91
    if-ne v8, v3, :cond_4

    .line 92
    .line 93
    aget-object v0, v1, v2

    .line 94
    .line 95
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    new-instance v1, Lbn2;

    .line 99
    .line 100
    invoke-direct {v1, v0}, Lbn2;-><init>(Ljava/lang/Object;)V

    .line 101
    .line 102
    .line 103
    return-object v1

    .line 104
    :cond_4
    invoke-static {v8}, Lde1;->i(I)I

    .line 105
    .line 106
    .line 107
    move-result v0

    .line 108
    div-int/lit8 v4, v4, 0x2

    .line 109
    .line 110
    if-ge v0, v4, :cond_5

    .line 111
    .line 112
    invoke-static {v8, v1}, Lde1;->j(I[Ljava/lang/Object;)Lde1;

    .line 113
    .line 114
    .line 115
    move-result-object v0

    .line 116
    return-object v0

    .line 117
    :cond_5
    array-length v0, v1

    .line 118
    shr-int/lit8 v2, v0, 0x1

    .line 119
    .line 120
    shr-int/lit8 v0, v0, 0x2

    .line 121
    .line 122
    add-int/2addr v2, v0

    .line 123
    if-ge v8, v2, :cond_6

    .line 124
    .line 125
    invoke-static {v1, v8}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 126
    .line 127
    .line 128
    move-result-object v0

    .line 129
    move-object v9, v0

    .line 130
    goto :goto_3

    .line 131
    :cond_6
    move-object v9, v1

    .line 132
    :goto_3
    new-instance v5, Lwc2;

    .line 133
    .line 134
    invoke-direct/range {v5 .. v10}, Lwc2;-><init>(III[Ljava/lang/Object;[Ljava/lang/Object;)V

    .line 135
    .line 136
    .line 137
    return-object v5

    .line 138
    :cond_7
    aget-object v0, v1, v2

    .line 139
    .line 140
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 141
    .line 142
    .line 143
    new-instance v1, Lbn2;

    .line 144
    .line 145
    invoke-direct {v1, v0}, Lbn2;-><init>(Ljava/lang/Object;)V

    .line 146
    .line 147
    .line 148
    return-object v1

    .line 149
    :cond_8
    sget-object v0, Lwc2;->g0:Lwc2;

    .line 150
    .line 151
    return-object v0
.end method


# virtual methods
.method public final equals(Ljava/lang/Object;)Z
    .locals 4

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p1, p0, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lde1;

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-eqz v1, :cond_1

    .line 9
    .line 10
    instance-of v1, p0, Lwc2;

    .line 11
    .line 12
    if-eqz v1, :cond_1

    .line 13
    .line 14
    move-object v1, p1

    .line 15
    check-cast v1, Lde1;

    .line 16
    .line 17
    instance-of v1, v1, Lwc2;

    .line 18
    .line 19
    if-eqz v1, :cond_1

    .line 20
    .line 21
    invoke-virtual {p0}, Lde1;->hashCode()I

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    invoke-virtual {p1}, Ljava/lang/Object;->hashCode()I

    .line 26
    .line 27
    .line 28
    move-result v3

    .line 29
    if-eq v1, v3, :cond_1

    .line 30
    .line 31
    return v2

    .line 32
    :cond_1
    if-eq p0, p1, :cond_2

    .line 33
    .line 34
    instance-of v1, p1, Ljava/util/Set;

    .line 35
    .line 36
    if-eqz v1, :cond_3

    .line 37
    .line 38
    check-cast p1, Ljava/util/Set;

    .line 39
    .line 40
    :try_start_0
    invoke-interface {p0}, Ljava/util/Set;->size()I

    .line 41
    .line 42
    .line 43
    move-result v1

    .line 44
    invoke-interface {p1}, Ljava/util/Set;->size()I

    .line 45
    .line 46
    .line 47
    move-result v3

    .line 48
    if-ne v1, v3, :cond_3

    .line 49
    .line 50
    invoke-interface {p0, p1}, Ljava/util/Set;->containsAll(Ljava/util/Collection;)Z

    .line 51
    .line 52
    .line 53
    move-result p0
    :try_end_0
    .catch Ljava/lang/NullPointerException; {:try_start_0 .. :try_end_0} :catch_0
    .catch Ljava/lang/ClassCastException; {:try_start_0 .. :try_end_0} :catch_0

    .line 54
    if-eqz p0, :cond_3

    .line 55
    .line 56
    :cond_2
    return v0

    .line 57
    :catch_0
    :cond_3
    return v2
.end method

.method public abstract hashCode()I
.end method
