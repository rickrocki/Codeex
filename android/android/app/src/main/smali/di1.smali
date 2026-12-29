.class public final Ldi1;
.super Lnj3;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lhx;

.field public final b:Lhw1;


# direct methods
.method public constructor <init>(Lhx;Lrh1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ldi1;->a:Lhx;

    .line 5
    .line 6
    iget-object p1, p2, Lrh1;->b:Lhw1;

    .line 7
    .line 8
    iput-object p1, p0, Ldi1;->b:Lhw1;

    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final e(Lak2;)I
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 5
    .line 6
    const-string p1, "unsupported"

    .line 7
    .line 8
    invoke-direct {p0, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    throw p0
.end method

.method public final j()I
    .locals 4

    .line 1
    iget-object p0, p0, Ldi1;->a:Lhx;

    .line 2
    .line 3
    invoke-virtual {p0}, Lhx;->p()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    const/4 v1, 0x0

    .line 8
    :try_start_0
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    invoke-static {v0}, Ldz3;->b(Ljava/lang/String;)Lr03;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    if-eqz v2, :cond_0

    .line 16
    .line 17
    iget p0, v2, Lr03;->W:I

    .line 18
    .line 19
    return p0

    .line 20
    :cond_0
    invoke-static {v0}, Lyq2;->f(Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    throw v1
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 24
    :catch_0
    const-string v2, "Failed to parse type \'UInt\' for input \'"

    .line 25
    .line 26
    const/16 v3, 0x27

    .line 27
    .line 28
    invoke-static {v3, v2, v0}, Les2;->j(CLjava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    const/4 v2, 0x0

    .line 33
    const/4 v3, 0x6

    .line 34
    invoke-static {p0, v0, v2, v1, v3}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 35
    .line 36
    .line 37
    throw v1
.end method

.method public final m()Lhw1;
    .locals 0

    .line 1
    iget-object p0, p0, Ldi1;->b:Lhw1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final s()J
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v0, v0, Ldi1;->a:Lhx;

    .line 4
    .line 5
    invoke-virtual {v0}, Lhx;->p()Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    const/4 v2, 0x0

    .line 10
    const/4 v3, 0x0

    .line 11
    :try_start_0
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    const/16 v4, 0xa

    .line 15
    .line 16
    invoke-static {v4}, Lcy3;->a(I)V

    .line 17
    .line 18
    .line 19
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 20
    .line 21
    .line 22
    move-result v5

    .line 23
    if-eqz v5, :cond_3

    .line 24
    .line 25
    invoke-virtual {v1, v2}, Ljava/lang/String;->charAt(I)C

    .line 26
    .line 27
    .line 28
    move-result v6

    .line 29
    const/16 v7, 0x30

    .line 30
    .line 31
    if-ge v6, v7, :cond_0

    .line 32
    .line 33
    const/4 v7, 0x1

    .line 34
    if-eq v5, v7, :cond_3

    .line 35
    .line 36
    const/16 v8, 0x2b

    .line 37
    .line 38
    if-eq v6, v8, :cond_1

    .line 39
    .line 40
    goto :goto_1

    .line 41
    :cond_0
    move v7, v2

    .line 42
    :cond_1
    const-wide/16 v8, 0x0

    .line 43
    .line 44
    const-wide v12, 0x71c71c71c71c71cL

    .line 45
    .line 46
    .line 47
    .line 48
    .line 49
    :goto_0
    if-ge v7, v5, :cond_5

    .line 50
    .line 51
    invoke-virtual {v1, v7}, Ljava/lang/String;->charAt(I)C

    .line 52
    .line 53
    .line 54
    move-result v6

    .line 55
    invoke-static {v6, v4}, Ljava/lang/Character;->digit(II)I

    .line 56
    .line 57
    .line 58
    move-result v6

    .line 59
    if-ltz v6, :cond_3

    .line 60
    .line 61
    const-wide/high16 v14, -0x8000000000000000L

    .line 62
    .line 63
    move/from16 v16, v5

    .line 64
    .line 65
    xor-long v4, v8, v14

    .line 66
    .line 67
    const-wide v17, 0x71c71c71c71c71cL

    .line 68
    .line 69
    .line 70
    .line 71
    .line 72
    xor-long v10, v12, v14

    .line 73
    .line 74
    invoke-static {v4, v5, v10, v11}, Ljava/lang/Long;->compare(JJ)I

    .line 75
    .line 76
    .line 77
    move-result v10

    .line 78
    if-lez v10, :cond_2

    .line 79
    .line 80
    cmp-long v10, v12, v17

    .line 81
    .line 82
    if-nez v10, :cond_3

    .line 83
    .line 84
    const-wide v10, -0x6666666666666667L    # -2.353437368264535E-185

    .line 85
    .line 86
    .line 87
    .line 88
    .line 89
    invoke-static {v4, v5, v10, v11}, Ljava/lang/Long;->compare(JJ)I

    .line 90
    .line 91
    .line 92
    move-result v4

    .line 93
    if-gtz v4, :cond_3

    .line 94
    .line 95
    const-wide v12, 0x1999999999999999L    # 2.353437368264535E-185

    .line 96
    .line 97
    .line 98
    .line 99
    .line 100
    :cond_2
    const-wide/16 v4, 0xa

    .line 101
    .line 102
    mul-long/2addr v8, v4

    .line 103
    int-to-long v4, v6

    .line 104
    const-wide v10, 0xffffffffL

    .line 105
    .line 106
    .line 107
    .line 108
    .line 109
    and-long/2addr v4, v10

    .line 110
    add-long/2addr v4, v8

    .line 111
    xor-long v10, v4, v14

    .line 112
    .line 113
    xor-long/2addr v8, v14

    .line 114
    invoke-static {v10, v11, v8, v9}, Ljava/lang/Long;->compare(JJ)I

    .line 115
    .line 116
    .line 117
    move-result v6

    .line 118
    if-gez v6, :cond_4

    .line 119
    .line 120
    :cond_3
    :goto_1
    move-object v4, v3

    .line 121
    goto :goto_2

    .line 122
    :cond_4
    add-int/lit8 v7, v7, 0x1

    .line 123
    .line 124
    move-wide v8, v4

    .line 125
    move/from16 v5, v16

    .line 126
    .line 127
    const/16 v4, 0xa

    .line 128
    .line 129
    goto :goto_0

    .line 130
    :cond_5
    new-instance v4, Lw03;

    .line 131
    .line 132
    invoke-direct {v4, v8, v9}, Lw03;-><init>(J)V

    .line 133
    .line 134
    .line 135
    :goto_2
    if-eqz v4, :cond_6

    .line 136
    .line 137
    iget-wide v0, v4, Lw03;->W:J

    .line 138
    .line 139
    return-wide v0

    .line 140
    :cond_6
    invoke-static {v1}, Lyq2;->f(Ljava/lang/String;)V

    .line 141
    .line 142
    .line 143
    throw v3
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 144
    :catch_0
    const-string v4, "Failed to parse type \'ULong\' for input \'"

    .line 145
    .line 146
    const/16 v5, 0x27

    .line 147
    .line 148
    invoke-static {v5, v4, v1}, Les2;->j(CLjava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 149
    .line 150
    .line 151
    move-result-object v1

    .line 152
    const/4 v4, 0x6

    .line 153
    invoke-static {v0, v1, v2, v3, v4}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 154
    .line 155
    .line 156
    throw v3
.end method

.method public final w()B
    .locals 5

    .line 1
    iget-object p0, p0, Ldi1;->a:Lhx;

    .line 2
    .line 3
    invoke-virtual {p0}, Lhx;->p()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    const/4 v1, 0x0

    .line 8
    :try_start_0
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    invoke-static {v0}, Ldz3;->b(Ljava/lang/String;)Lr03;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    if-eqz v2, :cond_0

    .line 16
    .line 17
    iget v2, v2, Lr03;->W:I

    .line 18
    .line 19
    const/high16 v3, -0x80000000

    .line 20
    .line 21
    xor-int/2addr v3, v2

    .line 22
    const v4, -0x7fffff01

    .line 23
    .line 24
    .line 25
    invoke-static {v3, v4}, Ljava/lang/Integer;->compare(II)I

    .line 26
    .line 27
    .line 28
    move-result v3

    .line 29
    if-gtz v3, :cond_0

    .line 30
    .line 31
    int-to-byte v2, v2

    .line 32
    new-instance v3, Lm03;

    .line 33
    .line 34
    invoke-direct {v3, v2}, Lm03;-><init>(B)V

    .line 35
    .line 36
    .line 37
    goto :goto_0

    .line 38
    :cond_0
    move-object v3, v1

    .line 39
    :goto_0
    if-eqz v3, :cond_1

    .line 40
    .line 41
    iget-byte p0, v3, Lm03;->W:B

    .line 42
    .line 43
    return p0

    .line 44
    :cond_1
    invoke-static {v0}, Lyq2;->f(Ljava/lang/String;)V

    .line 45
    .line 46
    .line 47
    throw v1
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 48
    :catch_0
    const-string v2, "Failed to parse type \'UByte\' for input \'"

    .line 49
    .line 50
    const/16 v3, 0x27

    .line 51
    .line 52
    invoke-static {v3, v2, v0}, Les2;->j(CLjava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object v0

    .line 56
    const/4 v2, 0x0

    .line 57
    const/4 v3, 0x6

    .line 58
    invoke-static {p0, v0, v2, v1, v3}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 59
    .line 60
    .line 61
    throw v1
.end method

.method public final y()S
    .locals 5

    .line 1
    iget-object p0, p0, Ldi1;->a:Lhx;

    .line 2
    .line 3
    invoke-virtual {p0}, Lhx;->p()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    const/4 v1, 0x0

    .line 8
    :try_start_0
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    invoke-static {v0}, Ldz3;->b(Ljava/lang/String;)Lr03;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    if-eqz v2, :cond_0

    .line 16
    .line 17
    iget v2, v2, Lr03;->W:I

    .line 18
    .line 19
    const/high16 v3, -0x80000000

    .line 20
    .line 21
    xor-int/2addr v3, v2

    .line 22
    const v4, -0x7fff0001

    .line 23
    .line 24
    .line 25
    invoke-static {v3, v4}, Ljava/lang/Integer;->compare(II)I

    .line 26
    .line 27
    .line 28
    move-result v3

    .line 29
    if-gtz v3, :cond_0

    .line 30
    .line 31
    int-to-short v2, v2

    .line 32
    new-instance v3, Lb13;

    .line 33
    .line 34
    invoke-direct {v3, v2}, Lb13;-><init>(S)V

    .line 35
    .line 36
    .line 37
    goto :goto_0

    .line 38
    :cond_0
    move-object v3, v1

    .line 39
    :goto_0
    if-eqz v3, :cond_1

    .line 40
    .line 41
    iget-short p0, v3, Lb13;->W:S

    .line 42
    .line 43
    return p0

    .line 44
    :cond_1
    invoke-static {v0}, Lyq2;->f(Ljava/lang/String;)V

    .line 45
    .line 46
    .line 47
    throw v1
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 48
    :catch_0
    const-string v2, "Failed to parse type \'UShort\' for input \'"

    .line 49
    .line 50
    const/16 v3, 0x27

    .line 51
    .line 52
    invoke-static {v3, v2, v0}, Les2;->j(CLjava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object v0

    .line 56
    const/4 v2, 0x0

    .line 57
    const/4 v3, 0x6

    .line 58
    invoke-static {p0, v0, v2, v1, v3}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 59
    .line 60
    .line 61
    throw v1
.end method
