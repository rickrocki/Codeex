.class public final Lrk;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/io/Closeable;


# instance fields
.field public W:Luk;

.field public X:Z

.field public Y:Lej2;

.field public Z:J

.field public a0:[B

.field public b0:I

.field public c0:I


# direct methods
.method public constructor <init>()V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const-wide/16 v0, -0x1

    .line 5
    .line 6
    iput-wide v0, p0, Lrk;->Z:J

    .line 7
    .line 8
    const/4 v0, -0x1

    .line 9
    iput v0, p0, Lrk;->b0:I

    .line 10
    .line 11
    iput v0, p0, Lrk;->c0:I

    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final close()V
    .locals 3

    .line 1
    iget-object v0, p0, Lrk;->W:Luk;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    iput-object v0, p0, Lrk;->W:Luk;

    .line 7
    .line 8
    iput-object v0, p0, Lrk;->Y:Lej2;

    .line 9
    .line 10
    const-wide/16 v1, -0x1

    .line 11
    .line 12
    iput-wide v1, p0, Lrk;->Z:J

    .line 13
    .line 14
    iput-object v0, p0, Lrk;->a0:[B

    .line 15
    .line 16
    const/4 v0, -0x1

    .line 17
    iput v0, p0, Lrk;->b0:I

    .line 18
    .line 19
    iput v0, p0, Lrk;->c0:I

    .line 20
    .line 21
    return-void

    .line 22
    :cond_0
    const-string p0, "not attached to a buffer"

    .line 23
    .line 24
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method public final d(J)V
    .locals 15

    .line 1
    move-wide/from16 v1, p1

    .line 2
    .line 3
    iget-object v3, p0, Lrk;->W:Luk;

    .line 4
    .line 5
    if-eqz v3, :cond_7

    .line 6
    .line 7
    iget-boolean v4, p0, Lrk;->X:Z

    .line 8
    .line 9
    if-eqz v4, :cond_6

    .line 10
    .line 11
    iget-wide v4, v3, Luk;->X:J

    .line 12
    .line 13
    cmp-long v6, v1, v4

    .line 14
    .line 15
    const-wide/16 v7, 0x0

    .line 16
    .line 17
    if-gtz v6, :cond_3

    .line 18
    .line 19
    cmp-long v6, v1, v7

    .line 20
    .line 21
    if-ltz v6, :cond_2

    .line 22
    .line 23
    sub-long/2addr v4, v1

    .line 24
    :goto_0
    cmp-long v6, v4, v7

    .line 25
    .line 26
    if-lez v6, :cond_1

    .line 27
    .line 28
    iget-object v6, v3, Luk;->W:Lej2;

    .line 29
    .line 30
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    iget-object v6, v6, Lej2;->g:Lej2;

    .line 34
    .line 35
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    iget v9, v6, Lej2;->c:I

    .line 39
    .line 40
    iget v10, v6, Lej2;->b:I

    .line 41
    .line 42
    sub-int v10, v9, v10

    .line 43
    .line 44
    int-to-long v10, v10

    .line 45
    cmp-long v12, v10, v4

    .line 46
    .line 47
    if-gtz v12, :cond_0

    .line 48
    .line 49
    invoke-virtual {v6}, Lej2;->a()Lej2;

    .line 50
    .line 51
    .line 52
    move-result-object v9

    .line 53
    iput-object v9, v3, Luk;->W:Lej2;

    .line 54
    .line 55
    invoke-static {v6}, Lgj2;->a(Lej2;)V

    .line 56
    .line 57
    .line 58
    sub-long/2addr v4, v10

    .line 59
    goto :goto_0

    .line 60
    :cond_0
    long-to-int v4, v4

    .line 61
    sub-int/2addr v9, v4

    .line 62
    iput v9, v6, Lej2;->c:I

    .line 63
    .line 64
    :cond_1
    const/4 v4, 0x0

    .line 65
    iput-object v4, p0, Lrk;->Y:Lej2;

    .line 66
    .line 67
    iput-wide v1, p0, Lrk;->Z:J

    .line 68
    .line 69
    iput-object v4, p0, Lrk;->a0:[B

    .line 70
    .line 71
    const/4 v4, -0x1

    .line 72
    iput v4, p0, Lrk;->b0:I

    .line 73
    .line 74
    iput v4, p0, Lrk;->c0:I

    .line 75
    .line 76
    goto :goto_2

    .line 77
    :cond_2
    const-string v0, "newSize < 0: "

    .line 78
    .line 79
    invoke-static {v0, v1, v2}, Lo50;->m(Ljava/lang/String;J)Ljava/lang/String;

    .line 80
    .line 81
    .line 82
    move-result-object v0

    .line 83
    invoke-static {v0}, Lkk;->e(Ljava/lang/Object;)V

    .line 84
    .line 85
    .line 86
    return-void

    .line 87
    :cond_3
    if-lez v6, :cond_5

    .line 88
    .line 89
    sub-long v9, v1, v4

    .line 90
    .line 91
    const/4 v6, 0x1

    .line 92
    move v11, v6

    .line 93
    :goto_1
    cmp-long v12, v9, v7

    .line 94
    .line 95
    if-lez v12, :cond_5

    .line 96
    .line 97
    invoke-virtual {v3, v6}, Luk;->R(I)Lej2;

    .line 98
    .line 99
    .line 100
    move-result-object v12

    .line 101
    iget v13, v12, Lej2;->c:I

    .line 102
    .line 103
    rsub-int v13, v13, 0x2000

    .line 104
    .line 105
    int-to-long v13, v13

    .line 106
    invoke-static {v9, v10, v13, v14}, Ljava/lang/Math;->min(JJ)J

    .line 107
    .line 108
    .line 109
    move-result-wide v13

    .line 110
    long-to-int v13, v13

    .line 111
    iget v14, v12, Lej2;->c:I

    .line 112
    .line 113
    add-int/2addr v14, v13

    .line 114
    iput v14, v12, Lej2;->c:I

    .line 115
    .line 116
    int-to-long v6, v13

    .line 117
    sub-long/2addr v9, v6

    .line 118
    if-eqz v11, :cond_4

    .line 119
    .line 120
    iput-object v12, p0, Lrk;->Y:Lej2;

    .line 121
    .line 122
    iput-wide v4, p0, Lrk;->Z:J

    .line 123
    .line 124
    iget-object v6, v12, Lej2;->a:[B

    .line 125
    .line 126
    iput-object v6, p0, Lrk;->a0:[B

    .line 127
    .line 128
    sub-int v6, v14, v13

    .line 129
    .line 130
    iput v6, p0, Lrk;->b0:I

    .line 131
    .line 132
    iput v14, p0, Lrk;->c0:I

    .line 133
    .line 134
    const/4 v11, 0x0

    .line 135
    :cond_4
    const/4 v6, 0x1

    .line 136
    const-wide/16 v7, 0x0

    .line 137
    .line 138
    goto :goto_1

    .line 139
    :cond_5
    :goto_2
    iput-wide v1, v3, Luk;->X:J

    .line 140
    .line 141
    return-void

    .line 142
    :cond_6
    const-string v0, "resizeBuffer() only permitted for read/write buffers"

    .line 143
    .line 144
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 145
    .line 146
    .line 147
    return-void

    .line 148
    :cond_7
    const-string v0, "not attached to a buffer"

    .line 149
    .line 150
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 151
    .line 152
    .line 153
    return-void
.end method

.method public final e(J)I
    .locals 13

    .line 1
    iget-object v0, p0, Lrk;->W:Luk;

    .line 2
    .line 3
    if-eqz v0, :cond_9

    .line 4
    .line 5
    const-wide/16 v1, -0x1

    .line 6
    .line 7
    cmp-long v1, p1, v1

    .line 8
    .line 9
    if-ltz v1, :cond_8

    .line 10
    .line 11
    iget-wide v2, v0, Luk;->X:J

    .line 12
    .line 13
    cmp-long v4, p1, v2

    .line 14
    .line 15
    if-gtz v4, :cond_8

    .line 16
    .line 17
    if-eqz v1, :cond_7

    .line 18
    .line 19
    if-eqz v4, :cond_7

    .line 20
    .line 21
    iget-object v1, v0, Luk;->W:Lej2;

    .line 22
    .line 23
    iget-object v4, p0, Lrk;->Y:Lej2;

    .line 24
    .line 25
    const-wide/16 v5, 0x0

    .line 26
    .line 27
    if-eqz v4, :cond_1

    .line 28
    .line 29
    iget-wide v7, p0, Lrk;->Z:J

    .line 30
    .line 31
    iget v9, p0, Lrk;->b0:I

    .line 32
    .line 33
    iget v10, v4, Lej2;->b:I

    .line 34
    .line 35
    sub-int/2addr v9, v10

    .line 36
    int-to-long v9, v9

    .line 37
    sub-long/2addr v7, v9

    .line 38
    cmp-long v9, v7, p1

    .line 39
    .line 40
    if-lez v9, :cond_0

    .line 41
    .line 42
    move-object v2, v4

    .line 43
    move-object v4, v1

    .line 44
    move-object v1, v2

    .line 45
    move-wide v2, v7

    .line 46
    goto :goto_0

    .line 47
    :cond_0
    move-wide v5, v7

    .line 48
    goto :goto_0

    .line 49
    :cond_1
    move-object v4, v1

    .line 50
    :goto_0
    sub-long v7, v2, p1

    .line 51
    .line 52
    sub-long v9, p1, v5

    .line 53
    .line 54
    cmp-long v7, v7, v9

    .line 55
    .line 56
    if-lez v7, :cond_2

    .line 57
    .line 58
    :goto_1
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 59
    .line 60
    .line 61
    iget v1, v4, Lej2;->c:I

    .line 62
    .line 63
    iget v2, v4, Lej2;->b:I

    .line 64
    .line 65
    sub-int/2addr v1, v2

    .line 66
    int-to-long v1, v1

    .line 67
    add-long/2addr v1, v5

    .line 68
    cmp-long v3, p1, v1

    .line 69
    .line 70
    if-ltz v3, :cond_4

    .line 71
    .line 72
    iget-object v4, v4, Lej2;->f:Lej2;

    .line 73
    .line 74
    move-wide v5, v1

    .line 75
    goto :goto_1

    .line 76
    :cond_2
    :goto_2
    cmp-long v4, v2, p1

    .line 77
    .line 78
    if-lez v4, :cond_3

    .line 79
    .line 80
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 81
    .line 82
    .line 83
    iget-object v1, v1, Lej2;->g:Lej2;

    .line 84
    .line 85
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 86
    .line 87
    .line 88
    iget v4, v1, Lej2;->c:I

    .line 89
    .line 90
    iget v5, v1, Lej2;->b:I

    .line 91
    .line 92
    sub-int/2addr v4, v5

    .line 93
    int-to-long v4, v4

    .line 94
    sub-long/2addr v2, v4

    .line 95
    goto :goto_2

    .line 96
    :cond_3
    move-object v4, v1

    .line 97
    move-wide v5, v2

    .line 98
    :cond_4
    iget-boolean v1, p0, Lrk;->X:Z

    .line 99
    .line 100
    if-eqz v1, :cond_6

    .line 101
    .line 102
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 103
    .line 104
    .line 105
    iget-boolean v1, v4, Lej2;->d:Z

    .line 106
    .line 107
    if-eqz v1, :cond_6

    .line 108
    .line 109
    new-instance v7, Lej2;

    .line 110
    .line 111
    iget-object v1, v4, Lej2;->a:[B

    .line 112
    .line 113
    array-length v2, v1

    .line 114
    invoke-static {v1, v2}, Ljava/util/Arrays;->copyOf([BI)[B

    .line 115
    .line 116
    .line 117
    move-result-object v8

    .line 118
    iget v9, v4, Lej2;->b:I

    .line 119
    .line 120
    iget v10, v4, Lej2;->c:I

    .line 121
    .line 122
    const/4 v11, 0x0

    .line 123
    const/4 v12, 0x1

    .line 124
    invoke-direct/range {v7 .. v12}, Lej2;-><init>([BIIZZ)V

    .line 125
    .line 126
    .line 127
    iget-object v1, v0, Luk;->W:Lej2;

    .line 128
    .line 129
    if-ne v1, v4, :cond_5

    .line 130
    .line 131
    iput-object v7, v0, Luk;->W:Lej2;

    .line 132
    .line 133
    :cond_5
    invoke-virtual {v4, v7}, Lej2;->b(Lej2;)V

    .line 134
    .line 135
    .line 136
    iget-object v0, v7, Lej2;->g:Lej2;

    .line 137
    .line 138
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 139
    .line 140
    .line 141
    invoke-virtual {v0}, Lej2;->a()Lej2;

    .line 142
    .line 143
    .line 144
    move-object v4, v7

    .line 145
    :cond_6
    iput-object v4, p0, Lrk;->Y:Lej2;

    .line 146
    .line 147
    iput-wide p1, p0, Lrk;->Z:J

    .line 148
    .line 149
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 150
    .line 151
    .line 152
    iget-object v0, v4, Lej2;->a:[B

    .line 153
    .line 154
    iput-object v0, p0, Lrk;->a0:[B

    .line 155
    .line 156
    iget v0, v4, Lej2;->b:I

    .line 157
    .line 158
    sub-long/2addr p1, v5

    .line 159
    long-to-int p1, p1

    .line 160
    add-int/2addr v0, p1

    .line 161
    iput v0, p0, Lrk;->b0:I

    .line 162
    .line 163
    iget p1, v4, Lej2;->c:I

    .line 164
    .line 165
    iput p1, p0, Lrk;->c0:I

    .line 166
    .line 167
    sub-int/2addr p1, v0

    .line 168
    return p1

    .line 169
    :cond_7
    const/4 v0, 0x0

    .line 170
    iput-object v0, p0, Lrk;->Y:Lej2;

    .line 171
    .line 172
    iput-wide p1, p0, Lrk;->Z:J

    .line 173
    .line 174
    iput-object v0, p0, Lrk;->a0:[B

    .line 175
    .line 176
    const/4 p1, -0x1

    .line 177
    iput p1, p0, Lrk;->b0:I

    .line 178
    .line 179
    iput p1, p0, Lrk;->c0:I

    .line 180
    .line 181
    return p1

    .line 182
    :cond_8
    new-instance p0, Ljava/lang/ArrayIndexOutOfBoundsException;

    .line 183
    .line 184
    iget-wide v0, v0, Luk;->X:J

    .line 185
    .line 186
    new-instance v2, Ljava/lang/StringBuilder;

    .line 187
    .line 188
    const-string v3, "offset="

    .line 189
    .line 190
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 191
    .line 192
    .line 193
    invoke-virtual {v2, p1, p2}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 194
    .line 195
    .line 196
    const-string p1, " > size="

    .line 197
    .line 198
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 199
    .line 200
    .line 201
    invoke-virtual {v2, v0, v1}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 202
    .line 203
    .line 204
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 205
    .line 206
    .line 207
    move-result-object p1

    .line 208
    invoke-direct {p0, p1}, Ljava/lang/ArrayIndexOutOfBoundsException;-><init>(Ljava/lang/String;)V

    .line 209
    .line 210
    .line 211
    throw p0

    .line 212
    :cond_9
    const-string p0, "not attached to a buffer"

    .line 213
    .line 214
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 215
    .line 216
    .line 217
    const/4 p0, 0x0

    .line 218
    return p0
.end method
