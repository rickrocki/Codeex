.class public final Lti0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Comparable;


# static fields
.field public static final X:La24;

.field public static final Y:J

.field public static final Z:J

.field public static final a0:J


# instance fields
.field public final W:J


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, La24;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lti0;->X:La24;

    .line 7
    .line 8
    const-wide v0, 0x3fffffffffffffffL    # 1.9999999999999998

    .line 9
    .line 10
    .line 11
    .line 12
    .line 13
    invoke-static {v0, v1}, Lrz3;->b(J)J

    .line 14
    .line 15
    .line 16
    move-result-wide v0

    .line 17
    sput-wide v0, Lti0;->Y:J

    .line 18
    .line 19
    const-wide v0, -0x3fffffffffffffffL    # -2.0000000000000004

    .line 20
    .line 21
    .line 22
    .line 23
    .line 24
    invoke-static {v0, v1}, Lrz3;->b(J)J

    .line 25
    .line 26
    .line 27
    move-result-wide v0

    .line 28
    sput-wide v0, Lti0;->Z:J

    .line 29
    .line 30
    const-wide v0, 0x7fffffffffffc0deL

    .line 31
    .line 32
    .line 33
    .line 34
    .line 35
    sput-wide v0, Lti0;->a0:J

    .line 36
    .line 37
    return-void
.end method

.method public synthetic constructor <init>(J)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-wide p1, p0, Lti0;->W:J

    .line 5
    .line 6
    return-void
.end method

.method public static final a(JJ)J
    .locals 6

    .line 1
    const-wide/32 v0, 0xf4240

    .line 2
    .line 3
    .line 4
    div-long v2, p2, v0

    .line 5
    .line 6
    invoke-static {p0, p1, v2, v3}, Lrz3;->a(JJ)J

    .line 7
    .line 8
    .line 9
    move-result-wide p0

    .line 10
    const-wide v4, -0x431bde82d7aL

    .line 11
    .line 12
    .line 13
    .line 14
    .line 15
    cmp-long v4, v4, p0

    .line 16
    .line 17
    if-gtz v4, :cond_0

    .line 18
    .line 19
    const-wide v4, 0x431bde82d7bL

    .line 20
    .line 21
    .line 22
    .line 23
    .line 24
    cmp-long v4, p0, v4

    .line 25
    .line 26
    if-gez v4, :cond_0

    .line 27
    .line 28
    mul-long/2addr v2, v0

    .line 29
    sub-long/2addr p2, v2

    .line 30
    mul-long/2addr p0, v0

    .line 31
    add-long/2addr p0, p2

    .line 32
    invoke-static {p0, p1}, Lrz3;->c(J)J

    .line 33
    .line 34
    .line 35
    move-result-wide p0

    .line 36
    return-wide p0

    .line 37
    :cond_0
    invoke-static {p0, p1}, Lrz3;->b(J)J

    .line 38
    .line 39
    .line 40
    move-result-wide p0

    .line 41
    return-wide p0
.end method

.method public static final b(Ljava/lang/StringBuilder;IIILjava/lang/String;)V
    .locals 3

    .line 1
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 2
    .line 3
    .line 4
    if-eqz p2, :cond_3

    .line 5
    .line 6
    const/16 p1, 0x2e

    .line 7
    .line 8
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 9
    .line 10
    .line 11
    invoke-static {p2}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    const/16 p2, 0x30

    .line 16
    .line 17
    invoke-static {p1, p3, p2}, Lrq2;->C(Ljava/lang/String;IC)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 22
    .line 23
    .line 24
    move-result p3

    .line 25
    const/4 v0, -0x1

    .line 26
    add-int/2addr p3, v0

    .line 27
    if-ltz p3, :cond_1

    .line 28
    .line 29
    :goto_0
    add-int/lit8 v1, p3, -0x1

    .line 30
    .line 31
    invoke-virtual {p1, p3}, Ljava/lang/String;->charAt(I)C

    .line 32
    .line 33
    .line 34
    move-result v2

    .line 35
    if-eq v2, p2, :cond_0

    .line 36
    .line 37
    move v0, p3

    .line 38
    goto :goto_1

    .line 39
    :cond_0
    if-ltz v1, :cond_1

    .line 40
    .line 41
    move p3, v1

    .line 42
    goto :goto_0

    .line 43
    :cond_1
    :goto_1
    add-int/lit8 p2, v0, 0x1

    .line 44
    .line 45
    const/4 p3, 0x0

    .line 46
    const/4 v1, 0x3

    .line 47
    if-ge p2, v1, :cond_2

    .line 48
    .line 49
    invoke-virtual {p0, p1, p3, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/CharSequence;II)Ljava/lang/StringBuilder;

    .line 50
    .line 51
    .line 52
    goto :goto_2

    .line 53
    :cond_2
    add-int/2addr v0, v1

    .line 54
    div-int/2addr v0, v1

    .line 55
    mul-int/2addr v0, v1

    .line 56
    invoke-virtual {p0, p1, p3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/CharSequence;II)Ljava/lang/StringBuilder;

    .line 57
    .line 58
    .line 59
    :cond_3
    :goto_2
    invoke-virtual {p0, p4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 60
    .line 61
    .line 62
    return-void
.end method

.method public static c(JJ)I
    .locals 6

    .line 1
    xor-long v0, p0, p2

    .line 2
    .line 3
    const-wide/16 v2, 0x0

    .line 4
    .line 5
    cmp-long v4, v0, v2

    .line 6
    .line 7
    const/4 v5, 0x1

    .line 8
    if-ltz v4, :cond_1

    .line 9
    .line 10
    long-to-int v0, v0

    .line 11
    and-int/2addr v0, v5

    .line 12
    if-eqz v0, :cond_1

    .line 13
    .line 14
    long-to-int v0, p0

    .line 15
    and-int/2addr v0, v5

    .line 16
    long-to-int p2, p2

    .line 17
    and-int/2addr p2, v5

    .line 18
    sub-int/2addr v0, p2

    .line 19
    cmp-long p0, p0, v2

    .line 20
    .line 21
    if-gez p0, :cond_0

    .line 22
    .line 23
    neg-int p0, v0

    .line 24
    return p0

    .line 25
    :cond_0
    return v0

    .line 26
    :cond_1
    cmp-long p0, p0, p2

    .line 27
    .line 28
    if-gez p0, :cond_2

    .line 29
    .line 30
    const/4 p0, -0x1

    .line 31
    return p0

    .line 32
    :cond_2
    if-nez p0, :cond_3

    .line 33
    .line 34
    const/4 p0, 0x0

    .line 35
    return p0

    .line 36
    :cond_3
    return v5
.end method

.method public static final d(J)Z
    .locals 2

    .line 1
    sget-wide v0, Lti0;->Y:J

    .line 2
    .line 3
    cmp-long v0, p0, v0

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    sget-wide v0, Lti0;->Z:J

    .line 8
    .line 9
    cmp-long p0, p0, v0

    .line 10
    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    const/4 p0, 0x0

    .line 14
    return p0

    .line 15
    :cond_0
    const/4 p0, 0x1

    .line 16
    return p0
.end method

.method public static final e(JJ)J
    .locals 10

    .line 1
    long-to-int v0, p0

    .line 2
    const/4 v1, 0x1

    .line 3
    and-int/2addr v0, v1

    .line 4
    long-to-int v2, p2

    .line 5
    and-int/2addr v2, v1

    .line 6
    if-ne v0, v2, :cond_5

    .line 7
    .line 8
    const-wide/32 v2, 0xf4240

    .line 9
    .line 10
    .line 11
    shr-long/2addr p0, v1

    .line 12
    shr-long/2addr p2, v1

    .line 13
    if-nez v0, :cond_1

    .line 14
    .line 15
    add-long/2addr p0, p2

    .line 16
    const-wide p2, -0x3ffffffffffa14bfL    # -2.0000000001722644

    .line 17
    .line 18
    .line 19
    .line 20
    .line 21
    cmp-long p2, p2, p0

    .line 22
    .line 23
    if-gtz p2, :cond_0

    .line 24
    .line 25
    const-wide p2, 0x3ffffffffffa14c0L    # 1.999999999913868

    .line 26
    .line 27
    .line 28
    .line 29
    .line 30
    cmp-long p2, p0, p2

    .line 31
    .line 32
    if-gez p2, :cond_0

    .line 33
    .line 34
    invoke-static {p0, p1}, Lrz3;->c(J)J

    .line 35
    .line 36
    .line 37
    move-result-wide p0

    .line 38
    return-wide p0

    .line 39
    :cond_0
    div-long/2addr p0, v2

    .line 40
    invoke-static {p0, p1}, Lrz3;->b(J)J

    .line 41
    .line 42
    .line 43
    move-result-wide p0

    .line 44
    return-wide p0

    .line 45
    :cond_1
    invoke-static {p0, p1, p2, p3}, Lrz3;->a(JJ)J

    .line 46
    .line 47
    .line 48
    move-result-wide v4

    .line 49
    const-wide p0, 0x7fffffffffffc0deL

    .line 50
    .line 51
    .line 52
    .line 53
    .line 54
    cmp-long p0, v4, p0

    .line 55
    .line 56
    if-eqz p0, :cond_4

    .line 57
    .line 58
    const-wide p0, 0x3fffffffffffffffL    # 1.9999999999999998

    .line 59
    .line 60
    .line 61
    .line 62
    .line 63
    cmp-long p0, v4, p0

    .line 64
    .line 65
    if-eqz p0, :cond_3

    .line 66
    .line 67
    const-wide p0, -0x3fffffffffffffffL    # -2.0000000000000004

    .line 68
    .line 69
    .line 70
    .line 71
    .line 72
    cmp-long p0, v4, p0

    .line 73
    .line 74
    if-eqz p0, :cond_3

    .line 75
    .line 76
    const-wide p0, -0x431bde82d7aL

    .line 77
    .line 78
    .line 79
    .line 80
    .line 81
    cmp-long p0, p0, v4

    .line 82
    .line 83
    if-gtz p0, :cond_2

    .line 84
    .line 85
    const-wide p0, 0x431bde82d7bL

    .line 86
    .line 87
    .line 88
    .line 89
    .line 90
    cmp-long p0, v4, p0

    .line 91
    .line 92
    if-gez p0, :cond_2

    .line 93
    .line 94
    mul-long/2addr v4, v2

    .line 95
    invoke-static {v4, v5}, Lrz3;->c(J)J

    .line 96
    .line 97
    .line 98
    move-result-wide p0

    .line 99
    return-wide p0

    .line 100
    :cond_2
    const-wide v6, -0x3fffffffffffffffL    # -2.0000000000000004

    .line 101
    .line 102
    .line 103
    .line 104
    .line 105
    const-wide v8, 0x3fffffffffffffffL    # 1.9999999999999998

    .line 106
    .line 107
    .line 108
    .line 109
    .line 110
    invoke-static/range {v4 .. v9}, Lhw3;->d(JJJ)J

    .line 111
    .line 112
    .line 113
    move-result-wide p0

    .line 114
    invoke-static {p0, p1}, Lrz3;->b(J)J

    .line 115
    .line 116
    .line 117
    move-result-wide p0

    .line 118
    return-wide p0

    .line 119
    :cond_3
    invoke-static {v4, v5}, Lrz3;->b(J)J

    .line 120
    .line 121
    .line 122
    move-result-wide p0

    .line 123
    return-wide p0

    .line 124
    :cond_4
    const-string p0, "Summing infinite durations of different signs yields an undefined result."

    .line 125
    .line 126
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 127
    .line 128
    .line 129
    const-wide/16 p0, 0x0

    .line 130
    .line 131
    return-wide p0

    .line 132
    :cond_5
    if-ne v0, v1, :cond_6

    .line 133
    .line 134
    shr-long/2addr p0, v1

    .line 135
    shr-long/2addr p2, v1

    .line 136
    invoke-static {p0, p1, p2, p3}, Lti0;->a(JJ)J

    .line 137
    .line 138
    .line 139
    move-result-wide p0

    .line 140
    return-wide p0

    .line 141
    :cond_6
    shr-long/2addr p2, v1

    .line 142
    shr-long/2addr p0, v1

    .line 143
    invoke-static {p2, p3, p0, p1}, Lti0;->a(JJ)J

    .line 144
    .line 145
    .line 146
    move-result-wide p0

    .line 147
    return-wide p0
.end method

.method public static final f(IJ)J
    .locals 21

    .line 1
    move/from16 v0, p0

    .line 2
    .line 3
    move-wide/from16 v1, p1

    .line 4
    .line 5
    invoke-static {v1, v2}, Lti0;->d(J)Z

    .line 6
    .line 7
    .line 8
    move-result v3

    .line 9
    const/4 v4, 0x1

    .line 10
    const-wide/16 v5, 0x0

    .line 11
    .line 12
    if-eqz v3, :cond_2

    .line 13
    .line 14
    if-eqz v0, :cond_1

    .line 15
    .line 16
    if-lez v0, :cond_0

    .line 17
    .line 18
    return-wide v1

    .line 19
    :cond_0
    shr-long v5, v1, v4

    .line 20
    .line 21
    neg-long v5, v5

    .line 22
    long-to-int v0, v1

    .line 23
    and-int/2addr v0, v4

    .line 24
    shl-long/2addr v5, v4

    .line 25
    int-to-long v0, v0

    .line 26
    add-long/2addr v5, v0

    .line 27
    sget v0, Lui0;->a:I

    .line 28
    .line 29
    return-wide v5

    .line 30
    :cond_1
    const-string v0, "Multiplying infinite duration by zero yields an undefined result."

    .line 31
    .line 32
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    return-wide v5

    .line 36
    :cond_2
    if-nez v0, :cond_3

    .line 37
    .line 38
    return-wide v5

    .line 39
    :cond_3
    shr-long v7, v1, v4

    .line 40
    .line 41
    int-to-long v9, v0

    .line 42
    mul-long v11, v7, v9

    .line 43
    .line 44
    long-to-int v1, v1

    .line 45
    and-int/2addr v1, v4

    .line 46
    const-wide v2, 0x3fffffffffffffffL    # 1.9999999999999998

    .line 47
    .line 48
    .line 49
    .line 50
    .line 51
    const-wide v13, -0x3fffffffffffffffL    # -2.0000000000000004

    .line 52
    .line 53
    .line 54
    .line 55
    .line 56
    if-nez v1, :cond_8

    .line 57
    .line 58
    const-wide/32 v15, -0x7fffffff

    .line 59
    .line 60
    .line 61
    cmp-long v1, v15, v7

    .line 62
    .line 63
    if-gtz v1, :cond_4

    .line 64
    .line 65
    const-wide v15, 0x80000000L

    .line 66
    .line 67
    .line 68
    .line 69
    .line 70
    cmp-long v1, v7, v15

    .line 71
    .line 72
    if-gez v1, :cond_4

    .line 73
    .line 74
    invoke-static {v11, v12}, Lrz3;->c(J)J

    .line 75
    .line 76
    .line 77
    move-result-wide v0

    .line 78
    return-wide v0

    .line 79
    :cond_4
    div-long v15, v11, v9

    .line 80
    .line 81
    cmp-long v1, v15, v7

    .line 82
    .line 83
    const-wide/32 v15, 0xf4240

    .line 84
    .line 85
    .line 86
    if-nez v1, :cond_6

    .line 87
    .line 88
    const-wide v0, -0x3ffffffffffa14bfL    # -2.0000000001722644

    .line 89
    .line 90
    .line 91
    .line 92
    .line 93
    cmp-long v0, v0, v11

    .line 94
    .line 95
    if-gtz v0, :cond_5

    .line 96
    .line 97
    const-wide v0, 0x3ffffffffffa14c0L    # 1.999999999913868

    .line 98
    .line 99
    .line 100
    .line 101
    .line 102
    cmp-long v0, v11, v0

    .line 103
    .line 104
    if-gez v0, :cond_5

    .line 105
    .line 106
    invoke-static {v11, v12}, Lrz3;->c(J)J

    .line 107
    .line 108
    .line 109
    move-result-wide v0

    .line 110
    return-wide v0

    .line 111
    :cond_5
    div-long/2addr v11, v15

    .line 112
    invoke-static {v11, v12}, Lrz3;->b(J)J

    .line 113
    .line 114
    .line 115
    move-result-wide v0

    .line 116
    return-wide v0

    .line 117
    :cond_6
    div-long v11, v7, v15

    .line 118
    .line 119
    mul-long v17, v11, v15

    .line 120
    .line 121
    sub-long v17, v7, v17

    .line 122
    .line 123
    mul-long v19, v11, v9

    .line 124
    .line 125
    mul-long v17, v17, v9

    .line 126
    .line 127
    div-long v17, v17, v15

    .line 128
    .line 129
    move-wide v15, v5

    .line 130
    add-long v5, v17, v19

    .line 131
    .line 132
    div-long v9, v19, v9

    .line 133
    .line 134
    cmp-long v1, v9, v11

    .line 135
    .line 136
    if-nez v1, :cond_7

    .line 137
    .line 138
    xor-long v19, v5, v19

    .line 139
    .line 140
    cmp-long v1, v19, v15

    .line 141
    .line 142
    if-ltz v1, :cond_7

    .line 143
    .line 144
    new-instance v0, Lfo1;

    .line 145
    .line 146
    invoke-direct {v0, v13, v14, v2, v3}, Lfo1;-><init>(JJ)V

    .line 147
    .line 148
    .line 149
    invoke-static {v5, v6, v0}, Lhw3;->e(JLfo1;)J

    .line 150
    .line 151
    .line 152
    move-result-wide v0

    .line 153
    invoke-static {v0, v1}, Lrz3;->b(J)J

    .line 154
    .line 155
    .line 156
    move-result-wide v0

    .line 157
    return-wide v0

    .line 158
    :cond_7
    invoke-static {v7, v8}, Ljava/lang/Long;->signum(J)I

    .line 159
    .line 160
    .line 161
    move-result v1

    .line 162
    invoke-static {v0}, Ljava/lang/Integer;->signum(I)I

    .line 163
    .line 164
    .line 165
    move-result v0

    .line 166
    mul-int/2addr v0, v1

    .line 167
    if-lez v0, :cond_a

    .line 168
    .line 169
    goto :goto_0

    .line 170
    :cond_8
    div-long v4, v11, v9

    .line 171
    .line 172
    cmp-long v1, v4, v7

    .line 173
    .line 174
    if-nez v1, :cond_9

    .line 175
    .line 176
    new-instance v0, Lfo1;

    .line 177
    .line 178
    invoke-direct {v0, v13, v14, v2, v3}, Lfo1;-><init>(JJ)V

    .line 179
    .line 180
    .line 181
    invoke-static {v11, v12, v0}, Lhw3;->e(JLfo1;)J

    .line 182
    .line 183
    .line 184
    move-result-wide v0

    .line 185
    invoke-static {v0, v1}, Lrz3;->b(J)J

    .line 186
    .line 187
    .line 188
    move-result-wide v0

    .line 189
    return-wide v0

    .line 190
    :cond_9
    invoke-static {v7, v8}, Ljava/lang/Long;->signum(J)I

    .line 191
    .line 192
    .line 193
    move-result v1

    .line 194
    invoke-static {v0}, Ljava/lang/Integer;->signum(I)I

    .line 195
    .line 196
    .line 197
    move-result v0

    .line 198
    mul-int/2addr v0, v1

    .line 199
    if-lez v0, :cond_a

    .line 200
    .line 201
    :goto_0
    sget-wide v0, Lti0;->Y:J

    .line 202
    .line 203
    return-wide v0

    .line 204
    :cond_a
    sget-wide v0, Lti0;->Z:J

    .line 205
    .line 206
    return-wide v0
.end method

.method public static final g(J)D
    .locals 9

    .line 1
    sget-wide v0, Lti0;->Y:J

    .line 2
    .line 3
    cmp-long v0, p0, v0

    .line 4
    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    const-wide/high16 p0, 0x7ff0000000000000L    # Double.POSITIVE_INFINITY

    .line 8
    .line 9
    return-wide p0

    .line 10
    :cond_0
    sget-wide v0, Lti0;->Z:J

    .line 11
    .line 12
    cmp-long v0, p0, v0

    .line 13
    .line 14
    if-nez v0, :cond_1

    .line 15
    .line 16
    const-wide/high16 p0, -0x10000000000000L    # Double.NEGATIVE_INFINITY

    .line 17
    .line 18
    return-wide p0

    .line 19
    :cond_1
    const/4 v0, 0x1

    .line 20
    shr-long v1, p0, v0

    .line 21
    .line 22
    long-to-double v1, v1

    .line 23
    long-to-int p0, p0

    .line 24
    and-int/2addr p0, v0

    .line 25
    if-nez p0, :cond_2

    .line 26
    .line 27
    sget-object p0, Lwi0;->X:Lwi0;

    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_2
    sget-object p0, Lwi0;->Y:Lwi0;

    .line 31
    .line 32
    :goto_0
    iget-object p0, p0, Lwi0;->W:Ljava/util/concurrent/TimeUnit;

    .line 33
    .line 34
    sget-object p1, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 35
    .line 36
    const-wide/16 v3, 0x1

    .line 37
    .line 38
    invoke-virtual {p1, v3, v4, p0}, Ljava/util/concurrent/TimeUnit;->convert(JLjava/util/concurrent/TimeUnit;)J

    .line 39
    .line 40
    .line 41
    move-result-wide v5

    .line 42
    const-wide/16 v7, 0x0

    .line 43
    .line 44
    cmp-long v0, v5, v7

    .line 45
    .line 46
    if-lez v0, :cond_3

    .line 47
    .line 48
    long-to-double p0, v5

    .line 49
    mul-double/2addr v1, p0

    .line 50
    return-wide v1

    .line 51
    :cond_3
    invoke-virtual {p0, v3, v4, p1}, Ljava/util/concurrent/TimeUnit;->convert(JLjava/util/concurrent/TimeUnit;)J

    .line 52
    .line 53
    .line 54
    move-result-wide p0

    .line 55
    long-to-double p0, p0

    .line 56
    div-double/2addr v1, p0

    .line 57
    return-wide v1
.end method

.method public static final h(JLwi0;)J
    .locals 3

    .line 1
    sget-wide v0, Lti0;->Y:J

    .line 2
    .line 3
    cmp-long v0, p0, v0

    .line 4
    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    const-wide p0, 0x7fffffffffffffffL

    .line 8
    .line 9
    .line 10
    .line 11
    .line 12
    return-wide p0

    .line 13
    :cond_0
    sget-wide v0, Lti0;->Z:J

    .line 14
    .line 15
    cmp-long v0, p0, v0

    .line 16
    .line 17
    if-nez v0, :cond_1

    .line 18
    .line 19
    const-wide/high16 p0, -0x8000000000000000L

    .line 20
    .line 21
    return-wide p0

    .line 22
    :cond_1
    const/4 v0, 0x1

    .line 23
    shr-long v1, p0, v0

    .line 24
    .line 25
    long-to-int p0, p0

    .line 26
    and-int/2addr p0, v0

    .line 27
    if-nez p0, :cond_2

    .line 28
    .line 29
    sget-object p0, Lwi0;->X:Lwi0;

    .line 30
    .line 31
    goto :goto_0

    .line 32
    :cond_2
    sget-object p0, Lwi0;->Y:Lwi0;

    .line 33
    .line 34
    :goto_0
    iget-object p1, p2, Lwi0;->W:Ljava/util/concurrent/TimeUnit;

    .line 35
    .line 36
    iget-object p0, p0, Lwi0;->W:Ljava/util/concurrent/TimeUnit;

    .line 37
    .line 38
    invoke-virtual {p1, v1, v2, p0}, Ljava/util/concurrent/TimeUnit;->convert(JLjava/util/concurrent/TimeUnit;)J

    .line 39
    .line 40
    .line 41
    move-result-wide p0

    .line 42
    return-wide p0
.end method

.method public static i(J)Ljava/lang/String;
    .locals 14

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    cmp-long v2, p0, v0

    .line 4
    .line 5
    if-nez v2, :cond_0

    .line 6
    .line 7
    const-string p0, "0s"

    .line 8
    .line 9
    return-object p0

    .line 10
    :cond_0
    sget-wide v3, Lti0;->Y:J

    .line 11
    .line 12
    cmp-long v3, p0, v3

    .line 13
    .line 14
    if-nez v3, :cond_1

    .line 15
    .line 16
    const-string p0, "Infinity"

    .line 17
    .line 18
    return-object p0

    .line 19
    :cond_1
    sget-wide v3, Lti0;->Z:J

    .line 20
    .line 21
    cmp-long v3, p0, v3

    .line 22
    .line 23
    if-nez v3, :cond_2

    .line 24
    .line 25
    const-string p0, "-Infinity"

    .line 26
    .line 27
    return-object p0

    .line 28
    :cond_2
    const/4 v3, 0x0

    .line 29
    const/4 v4, 0x1

    .line 30
    if-gez v2, :cond_3

    .line 31
    .line 32
    move v5, v4

    .line 33
    goto :goto_0

    .line 34
    :cond_3
    move v5, v3

    .line 35
    :goto_0
    new-instance v6, Ljava/lang/StringBuilder;

    .line 36
    .line 37
    invoke-direct {v6}, Ljava/lang/StringBuilder;-><init>()V

    .line 38
    .line 39
    .line 40
    if-eqz v5, :cond_4

    .line 41
    .line 42
    const/16 v7, 0x2d

    .line 43
    .line 44
    invoke-virtual {v6, v7}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    :cond_4
    if-gez v2, :cond_5

    .line 48
    .line 49
    shr-long v7, p0, v4

    .line 50
    .line 51
    neg-long v7, v7

    .line 52
    long-to-int p0, p0

    .line 53
    and-int/2addr p0, v4

    .line 54
    shl-long/2addr v7, v4

    .line 55
    int-to-long p0, p0

    .line 56
    add-long/2addr p0, v7

    .line 57
    sget v2, Lui0;->a:I

    .line 58
    .line 59
    :cond_5
    sget-object v2, Lwi0;->c0:Lwi0;

    .line 60
    .line 61
    invoke-static {p0, p1, v2}, Lti0;->h(JLwi0;)J

    .line 62
    .line 63
    .line 64
    move-result-wide v7

    .line 65
    invoke-static {p0, p1}, Lti0;->d(J)Z

    .line 66
    .line 67
    .line 68
    move-result v2

    .line 69
    if-eqz v2, :cond_6

    .line 70
    .line 71
    move v2, v3

    .line 72
    goto :goto_1

    .line 73
    :cond_6
    sget-object v2, Lwi0;->b0:Lwi0;

    .line 74
    .line 75
    invoke-static {p0, p1, v2}, Lti0;->h(JLwi0;)J

    .line 76
    .line 77
    .line 78
    move-result-wide v9

    .line 79
    const-wide/16 v11, 0x18

    .line 80
    .line 81
    rem-long/2addr v9, v11

    .line 82
    long-to-int v2, v9

    .line 83
    :goto_1
    invoke-static {p0, p1}, Lti0;->d(J)Z

    .line 84
    .line 85
    .line 86
    move-result v9

    .line 87
    const-wide/16 v10, 0x3c

    .line 88
    .line 89
    if-eqz v9, :cond_7

    .line 90
    .line 91
    move v9, v3

    .line 92
    goto :goto_2

    .line 93
    :cond_7
    sget-object v9, Lwi0;->a0:Lwi0;

    .line 94
    .line 95
    invoke-static {p0, p1, v9}, Lti0;->h(JLwi0;)J

    .line 96
    .line 97
    .line 98
    move-result-wide v12

    .line 99
    rem-long/2addr v12, v10

    .line 100
    long-to-int v9, v12

    .line 101
    :goto_2
    invoke-static {p0, p1}, Lti0;->d(J)Z

    .line 102
    .line 103
    .line 104
    move-result v12

    .line 105
    if-eqz v12, :cond_8

    .line 106
    .line 107
    move v10, v3

    .line 108
    goto :goto_3

    .line 109
    :cond_8
    sget-object v12, Lwi0;->Z:Lwi0;

    .line 110
    .line 111
    invoke-static {p0, p1, v12}, Lti0;->h(JLwi0;)J

    .line 112
    .line 113
    .line 114
    move-result-wide v12

    .line 115
    rem-long/2addr v12, v10

    .line 116
    long-to-int v10, v12

    .line 117
    :goto_3
    invoke-static {p0, p1}, Lti0;->d(J)Z

    .line 118
    .line 119
    .line 120
    move-result v11

    .line 121
    if-eqz v11, :cond_9

    .line 122
    .line 123
    move p0, v3

    .line 124
    goto :goto_5

    .line 125
    :cond_9
    long-to-int v11, p0

    .line 126
    and-int/2addr v11, v4

    .line 127
    shr-long/2addr p0, v4

    .line 128
    if-ne v11, v4, :cond_a

    .line 129
    .line 130
    const-wide/16 v11, 0x3e8

    .line 131
    .line 132
    rem-long/2addr p0, v11

    .line 133
    const-wide/32 v11, 0xf4240

    .line 134
    .line 135
    .line 136
    mul-long/2addr p0, v11

    .line 137
    :goto_4
    long-to-int p0, p0

    .line 138
    goto :goto_5

    .line 139
    :cond_a
    const-wide/32 v11, 0x3b9aca00

    .line 140
    .line 141
    .line 142
    rem-long/2addr p0, v11

    .line 143
    goto :goto_4

    .line 144
    :goto_5
    cmp-long p1, v7, v0

    .line 145
    .line 146
    if-eqz p1, :cond_b

    .line 147
    .line 148
    move p1, v4

    .line 149
    goto :goto_6

    .line 150
    :cond_b
    move p1, v3

    .line 151
    :goto_6
    if-eqz v2, :cond_c

    .line 152
    .line 153
    move v0, v4

    .line 154
    goto :goto_7

    .line 155
    :cond_c
    move v0, v3

    .line 156
    :goto_7
    if-eqz v9, :cond_d

    .line 157
    .line 158
    move v1, v4

    .line 159
    goto :goto_8

    .line 160
    :cond_d
    move v1, v3

    .line 161
    :goto_8
    if-nez v10, :cond_e

    .line 162
    .line 163
    if-nez p0, :cond_e

    .line 164
    .line 165
    move v11, v3

    .line 166
    goto :goto_9

    .line 167
    :cond_e
    move v11, v4

    .line 168
    :goto_9
    if-eqz p1, :cond_f

    .line 169
    .line 170
    invoke-virtual {v6, v7, v8}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 171
    .line 172
    .line 173
    const/16 v3, 0x64

    .line 174
    .line 175
    invoke-virtual {v6, v3}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 176
    .line 177
    .line 178
    move v3, v4

    .line 179
    :cond_f
    const/16 v7, 0x20

    .line 180
    .line 181
    if-nez v0, :cond_10

    .line 182
    .line 183
    if-eqz p1, :cond_12

    .line 184
    .line 185
    if-nez v1, :cond_10

    .line 186
    .line 187
    if-eqz v11, :cond_12

    .line 188
    .line 189
    :cond_10
    add-int/lit8 v8, v3, 0x1

    .line 190
    .line 191
    if-lez v3, :cond_11

    .line 192
    .line 193
    invoke-virtual {v6, v7}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 194
    .line 195
    .line 196
    :cond_11
    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 197
    .line 198
    .line 199
    const/16 v2, 0x68

    .line 200
    .line 201
    invoke-virtual {v6, v2}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 202
    .line 203
    .line 204
    move v3, v8

    .line 205
    :cond_12
    if-nez v1, :cond_13

    .line 206
    .line 207
    if-eqz v11, :cond_15

    .line 208
    .line 209
    if-nez v0, :cond_13

    .line 210
    .line 211
    if-eqz p1, :cond_15

    .line 212
    .line 213
    :cond_13
    add-int/lit8 v2, v3, 0x1

    .line 214
    .line 215
    if-lez v3, :cond_14

    .line 216
    .line 217
    invoke-virtual {v6, v7}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 218
    .line 219
    .line 220
    :cond_14
    invoke-virtual {v6, v9}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 221
    .line 222
    .line 223
    const/16 v3, 0x6d

    .line 224
    .line 225
    invoke-virtual {v6, v3}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 226
    .line 227
    .line 228
    move v3, v2

    .line 229
    :cond_15
    if-eqz v11, :cond_1a

    .line 230
    .line 231
    add-int/lit8 v2, v3, 0x1

    .line 232
    .line 233
    if-lez v3, :cond_16

    .line 234
    .line 235
    invoke-virtual {v6, v7}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 236
    .line 237
    .line 238
    :cond_16
    if-nez v10, :cond_19

    .line 239
    .line 240
    if-nez p1, :cond_19

    .line 241
    .line 242
    if-nez v0, :cond_19

    .line 243
    .line 244
    if-nez v1, :cond_19

    .line 245
    .line 246
    const p1, 0xf4240

    .line 247
    .line 248
    .line 249
    if-lt p0, p1, :cond_17

    .line 250
    .line 251
    div-int v0, p0, p1

    .line 252
    .line 253
    rem-int/2addr p0, p1

    .line 254
    const/4 p1, 0x6

    .line 255
    const-string v1, "ms"

    .line 256
    .line 257
    invoke-static {v6, v0, p0, p1, v1}, Lti0;->b(Ljava/lang/StringBuilder;IIILjava/lang/String;)V

    .line 258
    .line 259
    .line 260
    goto :goto_a

    .line 261
    :cond_17
    const/16 p1, 0x3e8

    .line 262
    .line 263
    if-lt p0, p1, :cond_18

    .line 264
    .line 265
    div-int/lit16 v0, p0, 0x3e8

    .line 266
    .line 267
    rem-int/2addr p0, p1

    .line 268
    const/4 p1, 0x3

    .line 269
    const-string v1, "us"

    .line 270
    .line 271
    invoke-static {v6, v0, p0, p1, v1}, Lti0;->b(Ljava/lang/StringBuilder;IIILjava/lang/String;)V

    .line 272
    .line 273
    .line 274
    goto :goto_a

    .line 275
    :cond_18
    invoke-virtual {v6, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 276
    .line 277
    .line 278
    const-string p0, "ns"

    .line 279
    .line 280
    invoke-virtual {v6, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 281
    .line 282
    .line 283
    goto :goto_a

    .line 284
    :cond_19
    const/16 p1, 0x9

    .line 285
    .line 286
    const-string v0, "s"

    .line 287
    .line 288
    invoke-static {v6, v10, p0, p1, v0}, Lti0;->b(Ljava/lang/StringBuilder;IIILjava/lang/String;)V

    .line 289
    .line 290
    .line 291
    :goto_a
    move v3, v2

    .line 292
    :cond_1a
    if-eqz v5, :cond_1b

    .line 293
    .line 294
    if-le v3, v4, :cond_1b

    .line 295
    .line 296
    const/16 p0, 0x28

    .line 297
    .line 298
    invoke-virtual {v6, v4, p0}, Ljava/lang/StringBuilder;->insert(IC)Ljava/lang/StringBuilder;

    .line 299
    .line 300
    .line 301
    move-result-object p0

    .line 302
    const/16 p1, 0x29

    .line 303
    .line 304
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 305
    .line 306
    .line 307
    :cond_1b
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 308
    .line 309
    .line 310
    move-result-object p0

    .line 311
    return-object p0
.end method


# virtual methods
.method public final compareTo(Ljava/lang/Object;)I
    .locals 2

    .line 1
    check-cast p1, Lti0;

    .line 2
    .line 3
    iget-wide v0, p1, Lti0;->W:J

    .line 4
    .line 5
    iget-wide p0, p0, Lti0;->W:J

    .line 6
    .line 7
    invoke-static {p0, p1, v0, v1}, Lti0;->c(JJ)I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    return p0
.end method

.method public final equals(Ljava/lang/Object;)Z
    .locals 2

    .line 1
    instance-of v0, p1, Lti0;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    check-cast p1, Lti0;

    .line 6
    .line 7
    iget-wide v0, p1, Lti0;->W:J

    .line 8
    .line 9
    iget-wide p0, p0, Lti0;->W:J

    .line 10
    .line 11
    cmp-long p0, p0, v0

    .line 12
    .line 13
    if-eqz p0, :cond_1

    .line 14
    .line 15
    :cond_0
    const/4 p0, 0x0

    .line 16
    return p0

    .line 17
    :cond_1
    const/4 p0, 0x1

    .line 18
    return p0
.end method

.method public final hashCode()I
    .locals 2

    .line 1
    iget-wide v0, p0, Lti0;->W:J

    .line 2
    .line 3
    invoke-static {v0, v1}, Ljava/lang/Long;->hashCode(J)I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    iget-wide v0, p0, Lti0;->W:J

    .line 2
    .line 3
    invoke-static {v0, v1}, Lti0;->i(J)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method
