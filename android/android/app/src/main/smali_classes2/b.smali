.class public abstract Lb;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:[B


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    const-string v0, "0123456789abcdef"

    .line 2
    .line 3
    sget-object v1, Lr00;->a:Ljava/nio/charset/Charset;

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    sput-object v0, Lb;->a:[B

    .line 13
    .line 14
    return-void
.end method

.method public static final a(Lej2;I[BI)Z
    .locals 7

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget v0, p0, Lej2;->c:I

    .line 5
    .line 6
    iget-object v1, p0, Lej2;->a:[B

    .line 7
    .line 8
    const/4 v2, 0x1

    .line 9
    move v3, v2

    .line 10
    :goto_0
    if-ge v3, p3, :cond_2

    .line 11
    .line 12
    if-ne p1, v0, :cond_0

    .line 13
    .line 14
    iget-object p0, p0, Lej2;->f:Lej2;

    .line 15
    .line 16
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    iget-object p1, p0, Lej2;->a:[B

    .line 20
    .line 21
    iget v0, p0, Lej2;->b:I

    .line 22
    .line 23
    iget v1, p0, Lej2;->c:I

    .line 24
    .line 25
    move v6, v1

    .line 26
    move-object v1, p1

    .line 27
    move p1, v0

    .line 28
    move v0, v6

    .line 29
    :cond_0
    aget-byte v4, v1, p1

    .line 30
    .line 31
    aget-byte v5, p2, v3

    .line 32
    .line 33
    if-eq v4, v5, :cond_1

    .line 34
    .line 35
    const/4 p0, 0x0

    .line 36
    return p0

    .line 37
    :cond_1
    add-int/lit8 p1, p1, 0x1

    .line 38
    .line 39
    add-int/lit8 v3, v3, 0x1

    .line 40
    .line 41
    goto :goto_0

    .line 42
    :cond_2
    return v2
.end method

.method public static final b(Luk;J)Ljava/lang/String;
    .locals 6

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    cmp-long v0, p1, v0

    .line 4
    .line 5
    const-wide/16 v1, 0x1

    .line 6
    .line 7
    if-lez v0, :cond_0

    .line 8
    .line 9
    sub-long v3, p1, v1

    .line 10
    .line 11
    invoke-virtual {p0, v3, v4}, Luk;->o(J)B

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    const/16 v5, 0xd

    .line 16
    .line 17
    if-ne v0, v5, :cond_0

    .line 18
    .line 19
    sget-object p1, Lr00;->a:Ljava/nio/charset/Charset;

    .line 20
    .line 21
    invoke-virtual {p0, v3, v4, p1}, Luk;->K(JLjava/nio/charset/Charset;)Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    const-wide/16 v0, 0x2

    .line 26
    .line 27
    invoke-virtual {p0, v0, v1}, Luk;->M(J)V

    .line 28
    .line 29
    .line 30
    return-object p1

    .line 31
    :cond_0
    sget-object v0, Lr00;->a:Ljava/nio/charset/Charset;

    .line 32
    .line 33
    invoke-virtual {p0, p1, p2, v0}, Luk;->K(JLjava/nio/charset/Charset;)Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object p1

    .line 37
    invoke-virtual {p0, v1, v2}, Luk;->M(J)V

    .line 38
    .line 39
    .line 40
    return-object p1
.end method

.method public static final c(Luk;Lh02;Z)I
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v0, v0, Luk;->W:Lej2;

    .line 4
    .line 5
    const/4 v1, -0x1

    .line 6
    if-nez v0, :cond_0

    .line 7
    .line 8
    if-nez p2, :cond_4

    .line 9
    .line 10
    return v1

    .line 11
    :cond_0
    iget-object v2, v0, Lej2;->a:[B

    .line 12
    .line 13
    iget v3, v0, Lej2;->b:I

    .line 14
    .line 15
    iget v4, v0, Lej2;->c:I

    .line 16
    .line 17
    move-object/from16 v5, p1

    .line 18
    .line 19
    iget-object v5, v5, Lh02;->X:[I

    .line 20
    .line 21
    const/4 v6, 0x0

    .line 22
    move-object v8, v0

    .line 23
    move v9, v1

    .line 24
    move v7, v6

    .line 25
    :goto_0
    add-int/lit8 v10, v7, 0x1

    .line 26
    .line 27
    aget v11, v5, v7

    .line 28
    .line 29
    add-int/lit8 v7, v7, 0x2

    .line 30
    .line 31
    aget v10, v5, v10

    .line 32
    .line 33
    if-eq v10, v1, :cond_1

    .line 34
    .line 35
    move v9, v10

    .line 36
    :cond_1
    if-eqz v8, :cond_3

    .line 37
    .line 38
    const/4 v10, 0x0

    .line 39
    if-gez v11, :cond_8

    .line 40
    .line 41
    mul-int/lit8 v11, v11, -0x1

    .line 42
    .line 43
    add-int v12, v11, v7

    .line 44
    .line 45
    :goto_1
    add-int/lit8 v11, v3, 0x1

    .line 46
    .line 47
    aget-byte v3, v2, v3

    .line 48
    .line 49
    and-int/lit16 v3, v3, 0xff

    .line 50
    .line 51
    add-int/lit8 v13, v7, 0x1

    .line 52
    .line 53
    aget v7, v5, v7

    .line 54
    .line 55
    if-ne v3, v7, :cond_9

    .line 56
    .line 57
    if-ne v13, v12, :cond_2

    .line 58
    .line 59
    const/4 v3, 0x1

    .line 60
    goto :goto_2

    .line 61
    :cond_2
    move v3, v6

    .line 62
    :goto_2
    if-ne v11, v4, :cond_6

    .line 63
    .line 64
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 65
    .line 66
    .line 67
    iget-object v2, v8, Lej2;->f:Lej2;

    .line 68
    .line 69
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 70
    .line 71
    .line 72
    iget v4, v2, Lej2;->b:I

    .line 73
    .line 74
    iget-object v7, v2, Lej2;->a:[B

    .line 75
    .line 76
    iget v8, v2, Lej2;->c:I

    .line 77
    .line 78
    if-ne v2, v0, :cond_5

    .line 79
    .line 80
    if-eqz v3, :cond_3

    .line 81
    .line 82
    move-object v2, v7

    .line 83
    move-object v7, v10

    .line 84
    goto :goto_3

    .line 85
    :cond_3
    if-eqz p2, :cond_9

    .line 86
    .line 87
    :cond_4
    const/4 v0, -0x2

    .line 88
    return v0

    .line 89
    :cond_5
    move-object v15, v7

    .line 90
    move-object v7, v2

    .line 91
    move-object v2, v15

    .line 92
    goto :goto_3

    .line 93
    :cond_6
    move-object v7, v8

    .line 94
    move v8, v4

    .line 95
    move v4, v11

    .line 96
    :goto_3
    if-eqz v3, :cond_7

    .line 97
    .line 98
    aget v3, v5, v13

    .line 99
    .line 100
    move v15, v8

    .line 101
    move-object v8, v7

    .line 102
    move v7, v15

    .line 103
    goto :goto_5

    .line 104
    :cond_7
    move v3, v4

    .line 105
    move v4, v8

    .line 106
    move-object v8, v7

    .line 107
    move v7, v13

    .line 108
    goto :goto_1

    .line 109
    :cond_8
    add-int/lit8 v12, v3, 0x1

    .line 110
    .line 111
    aget-byte v3, v2, v3

    .line 112
    .line 113
    and-int/lit16 v3, v3, 0xff

    .line 114
    .line 115
    add-int v13, v7, v11

    .line 116
    .line 117
    :goto_4
    if-ne v7, v13, :cond_a

    .line 118
    .line 119
    :cond_9
    return v9

    .line 120
    :cond_a
    aget v14, v5, v7

    .line 121
    .line 122
    if-ne v3, v14, :cond_e

    .line 123
    .line 124
    add-int/2addr v7, v11

    .line 125
    aget v3, v5, v7

    .line 126
    .line 127
    if-ne v12, v4, :cond_c

    .line 128
    .line 129
    iget-object v8, v8, Lej2;->f:Lej2;

    .line 130
    .line 131
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 132
    .line 133
    .line 134
    iget v2, v8, Lej2;->b:I

    .line 135
    .line 136
    iget-object v4, v8, Lej2;->a:[B

    .line 137
    .line 138
    iget v7, v8, Lej2;->c:I

    .line 139
    .line 140
    if-ne v8, v0, :cond_b

    .line 141
    .line 142
    move-object v8, v4

    .line 143
    move v4, v2

    .line 144
    move-object v2, v8

    .line 145
    move-object v8, v10

    .line 146
    goto :goto_5

    .line 147
    :cond_b
    move-object v15, v4

    .line 148
    move v4, v2

    .line 149
    move-object v2, v15

    .line 150
    goto :goto_5

    .line 151
    :cond_c
    move v7, v4

    .line 152
    move v4, v12

    .line 153
    :goto_5
    if-ltz v3, :cond_d

    .line 154
    .line 155
    return v3

    .line 156
    :cond_d
    neg-int v3, v3

    .line 157
    move v15, v7

    .line 158
    move v7, v3

    .line 159
    move v3, v4

    .line 160
    move v4, v15

    .line 161
    goto/16 :goto_0

    .line 162
    .line 163
    :cond_e
    add-int/lit8 v7, v7, 0x1

    .line 164
    .line 165
    goto :goto_4
.end method
