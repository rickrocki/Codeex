.class public Lkz2;
.super Lez2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public A0:I

.field public B0:Z

.field public C0:I

.field public D0:[Lez2;

.field public y0:Ljava/util/ArrayList;

.field public z0:Z


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Lez2;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/util/ArrayList;

    .line 5
    .line 6
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 10
    .line 11
    const/4 v0, 0x1

    .line 12
    iput-boolean v0, p0, Lkz2;->z0:Z

    .line 13
    .line 14
    const/4 v0, 0x0

    .line 15
    iput-boolean v0, p0, Lkz2;->B0:Z

    .line 16
    .line 17
    iput v0, p0, Lkz2;->C0:I

    .line 18
    .line 19
    return-void
.end method


# virtual methods
.method public final A(Ldz2;)Lez2;
    .locals 0

    .line 1
    invoke-super {p0, p1}, Lez2;->A(Ldz2;)Lez2;

    .line 2
    .line 3
    .line 4
    return-object p0
.end method

.method public final B(Landroid/view/View;)V
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    :goto_0
    iget-object v1, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 3
    .line 4
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 5
    .line 6
    .line 7
    move-result v1

    .line 8
    if-ge v0, v1, :cond_0

    .line 9
    .line 10
    iget-object v1, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 11
    .line 12
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    check-cast v1, Lez2;

    .line 17
    .line 18
    invoke-virtual {v1, p1}, Lez2;->B(Landroid/view/View;)V

    .line 19
    .line 20
    .line 21
    add-int/lit8 v0, v0, 0x1

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    iget-object p0, p0, Lez2;->Z:Ljava/util/ArrayList;

    .line 25
    .line 26
    invoke-virtual {p0, p1}, Ljava/util/ArrayList;->remove(Ljava/lang/Object;)Z

    .line 27
    .line 28
    .line 29
    return-void
.end method

.method public final C(Landroid/view/View;)V
    .locals 5

    .line 1
    invoke-super {p0, p1}, Lez2;->C(Landroid/view/View;)V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lkz2;->D0:[Lez2;

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    iput-object v1, p0, Lkz2;->D0:[Lez2;

    .line 8
    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    iget-object v0, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 12
    .line 13
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    new-array v0, v0, [Lez2;

    .line 18
    .line 19
    :cond_0
    iget-object v2, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 20
    .line 21
    invoke-virtual {v2, v0}, Ljava/util/ArrayList;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    check-cast v0, [Lez2;

    .line 26
    .line 27
    iget-object v2, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 28
    .line 29
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 30
    .line 31
    .line 32
    move-result v2

    .line 33
    const/4 v3, 0x0

    .line 34
    :goto_0
    if-ge v3, v2, :cond_1

    .line 35
    .line 36
    aget-object v4, v0, v3

    .line 37
    .line 38
    invoke-virtual {v4, p1}, Lez2;->C(Landroid/view/View;)V

    .line 39
    .line 40
    .line 41
    add-int/lit8 v3, v3, 0x1

    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_1
    invoke-static {v0, v1}, Ljava/util/Arrays;->fill([Ljava/lang/Object;Ljava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    iput-object v0, p0, Lkz2;->D0:[Lez2;

    .line 48
    .line 49
    return-void
.end method

.method public final D()V
    .locals 6

    .line 1
    iget-object v0, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/ArrayList;->isEmpty()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {p0}, Lez2;->K()V

    .line 10
    .line 11
    .line 12
    invoke-virtual {p0}, Lez2;->n()V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :cond_0
    new-instance v0, Ljz2;

    .line 17
    .line 18
    invoke-direct {v0}, Ljz2;-><init>()V

    .line 19
    .line 20
    .line 21
    iput-object p0, v0, Ljz2;->b:Lez2;

    .line 22
    .line 23
    iget-object v1, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 24
    .line 25
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 26
    .line 27
    .line 28
    move-result v2

    .line 29
    const/4 v3, 0x0

    .line 30
    move v4, v3

    .line 31
    :goto_0
    if-ge v4, v2, :cond_1

    .line 32
    .line 33
    invoke-virtual {v1, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v5

    .line 37
    add-int/lit8 v4, v4, 0x1

    .line 38
    .line 39
    check-cast v5, Lez2;

    .line 40
    .line 41
    invoke-virtual {v5, v0}, Lez2;->a(Ldz2;)V

    .line 42
    .line 43
    .line 44
    goto :goto_0

    .line 45
    :cond_1
    iget-object v0, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 46
    .line 47
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 48
    .line 49
    .line 50
    move-result v0

    .line 51
    iput v0, p0, Lkz2;->A0:I

    .line 52
    .line 53
    iget-boolean v0, p0, Lkz2;->z0:Z

    .line 54
    .line 55
    if-nez v0, :cond_3

    .line 56
    .line 57
    const/4 v0, 0x1

    .line 58
    :goto_1
    iget-object v1, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 59
    .line 60
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 61
    .line 62
    .line 63
    move-result v1

    .line 64
    iget-object v2, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 65
    .line 66
    if-ge v0, v1, :cond_2

    .line 67
    .line 68
    add-int/lit8 v1, v0, -0x1

    .line 69
    .line 70
    invoke-virtual {v2, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 71
    .line 72
    .line 73
    move-result-object v1

    .line 74
    check-cast v1, Lez2;

    .line 75
    .line 76
    iget-object v2, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 77
    .line 78
    invoke-virtual {v2, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 79
    .line 80
    .line 81
    move-result-object v2

    .line 82
    check-cast v2, Lez2;

    .line 83
    .line 84
    new-instance v4, Ljz2;

    .line 85
    .line 86
    const/4 v5, 0x2

    .line 87
    invoke-direct {v4, v2, v5}, Ljz2;-><init>(Lez2;B)V

    .line 88
    .line 89
    .line 90
    invoke-virtual {v1, v4}, Lez2;->a(Ldz2;)V

    .line 91
    .line 92
    .line 93
    add-int/lit8 v0, v0, 0x1

    .line 94
    .line 95
    goto :goto_1

    .line 96
    :cond_2
    invoke-virtual {v2, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 97
    .line 98
    .line 99
    move-result-object p0

    .line 100
    check-cast p0, Lez2;

    .line 101
    .line 102
    if-eqz p0, :cond_4

    .line 103
    .line 104
    invoke-virtual {p0}, Lez2;->D()V

    .line 105
    .line 106
    .line 107
    return-void

    .line 108
    :cond_3
    iget-object p0, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 109
    .line 110
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 111
    .line 112
    .line 113
    move-result v0

    .line 114
    :goto_2
    if-ge v3, v0, :cond_4

    .line 115
    .line 116
    invoke-virtual {p0, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 117
    .line 118
    .line 119
    move-result-object v1

    .line 120
    add-int/lit8 v3, v3, 0x1

    .line 121
    .line 122
    check-cast v1, Lez2;

    .line 123
    .line 124
    invoke-virtual {v1}, Lez2;->D()V

    .line 125
    .line 126
    .line 127
    goto :goto_2

    .line 128
    :cond_4
    return-void
.end method

.method public final E(JJ)V
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-wide/from16 v1, p1

    .line 4
    .line 5
    move-wide/from16 v3, p3

    .line 6
    .line 7
    iget-wide v5, v0, Lez2;->r0:J

    .line 8
    .line 9
    iget-object v7, v0, Lez2;->c0:Lkz2;

    .line 10
    .line 11
    const-wide/16 v8, 0x0

    .line 12
    .line 13
    if-eqz v7, :cond_1

    .line 14
    .line 15
    cmp-long v7, v1, v8

    .line 16
    .line 17
    if-gez v7, :cond_0

    .line 18
    .line 19
    cmp-long v7, v3, v8

    .line 20
    .line 21
    if-ltz v7, :cond_f

    .line 22
    .line 23
    :cond_0
    cmp-long v7, v1, v5

    .line 24
    .line 25
    if-lez v7, :cond_1

    .line 26
    .line 27
    cmp-long v7, v3, v5

    .line 28
    .line 29
    if-gtz v7, :cond_f

    .line 30
    .line 31
    :cond_1
    cmp-long v7, v1, v3

    .line 32
    .line 33
    const/4 v10, 0x0

    .line 34
    const/4 v11, 0x1

    .line 35
    if-gez v7, :cond_2

    .line 36
    .line 37
    move v12, v11

    .line 38
    goto :goto_0

    .line 39
    :cond_2
    move v12, v10

    .line 40
    :goto_0
    cmp-long v13, v1, v8

    .line 41
    .line 42
    if-ltz v13, :cond_3

    .line 43
    .line 44
    cmp-long v14, v3, v8

    .line 45
    .line 46
    if-ltz v14, :cond_4

    .line 47
    .line 48
    :cond_3
    cmp-long v14, v1, v5

    .line 49
    .line 50
    if-gtz v14, :cond_5

    .line 51
    .line 52
    cmp-long v14, v3, v5

    .line 53
    .line 54
    if-lez v14, :cond_5

    .line 55
    .line 56
    :cond_4
    iput-boolean v10, v0, Lez2;->l0:Z

    .line 57
    .line 58
    sget-object v14, Lyt2;->b:Lyt2;

    .line 59
    .line 60
    invoke-virtual {v0, v0, v14, v12}, Lez2;->x(Lez2;Lyt2;Z)V

    .line 61
    .line 62
    .line 63
    :cond_5
    iget-boolean v14, v0, Lkz2;->z0:Z

    .line 64
    .line 65
    if-eqz v14, :cond_6

    .line 66
    .line 67
    :goto_1
    iget-object v7, v0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 68
    .line 69
    invoke-virtual {v7}, Ljava/util/ArrayList;->size()I

    .line 70
    .line 71
    .line 72
    move-result v7

    .line 73
    if-ge v10, v7, :cond_9

    .line 74
    .line 75
    iget-object v7, v0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 76
    .line 77
    invoke-virtual {v7, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 78
    .line 79
    .line 80
    move-result-object v7

    .line 81
    check-cast v7, Lez2;

    .line 82
    .line 83
    invoke-virtual {v7, v1, v2, v3, v4}, Lez2;->E(JJ)V

    .line 84
    .line 85
    .line 86
    add-int/lit8 v10, v10, 0x1

    .line 87
    .line 88
    goto :goto_1

    .line 89
    :cond_6
    move v10, v11

    .line 90
    :goto_2
    iget-object v14, v0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 91
    .line 92
    invoke-virtual {v14}, Ljava/util/ArrayList;->size()I

    .line 93
    .line 94
    .line 95
    move-result v14

    .line 96
    iget-object v15, v0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 97
    .line 98
    if-ge v10, v14, :cond_8

    .line 99
    .line 100
    invoke-virtual {v15, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 101
    .line 102
    .line 103
    move-result-object v14

    .line 104
    check-cast v14, Lez2;

    .line 105
    .line 106
    iget-wide v14, v14, Lez2;->t0:J

    .line 107
    .line 108
    cmp-long v14, v14, v3

    .line 109
    .line 110
    if-lez v14, :cond_7

    .line 111
    .line 112
    :goto_3
    sub-int/2addr v10, v11

    .line 113
    goto :goto_4

    .line 114
    :cond_7
    add-int/lit8 v10, v10, 0x1

    .line 115
    .line 116
    goto :goto_2

    .line 117
    :cond_8
    invoke-virtual {v15}, Ljava/util/ArrayList;->size()I

    .line 118
    .line 119
    .line 120
    move-result v10

    .line 121
    goto :goto_3

    .line 122
    :goto_4
    if-ltz v7, :cond_a

    .line 123
    .line 124
    :goto_5
    iget-object v7, v0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 125
    .line 126
    invoke-virtual {v7}, Ljava/util/ArrayList;->size()I

    .line 127
    .line 128
    .line 129
    move-result v7

    .line 130
    if-ge v10, v7, :cond_9

    .line 131
    .line 132
    iget-object v7, v0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 133
    .line 134
    invoke-virtual {v7, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 135
    .line 136
    .line 137
    move-result-object v7

    .line 138
    check-cast v7, Lez2;

    .line 139
    .line 140
    iget-wide v14, v7, Lez2;->t0:J

    .line 141
    .line 142
    move-wide/from16 v16, v8

    .line 143
    .line 144
    sub-long v8, v1, v14

    .line 145
    .line 146
    cmp-long v18, v8, v16

    .line 147
    .line 148
    if-ltz v18, :cond_b

    .line 149
    .line 150
    sub-long v14, v3, v14

    .line 151
    .line 152
    invoke-virtual {v7, v8, v9, v14, v15}, Lez2;->E(JJ)V

    .line 153
    .line 154
    .line 155
    add-int/lit8 v10, v10, 0x1

    .line 156
    .line 157
    move-wide/from16 v8, v16

    .line 158
    .line 159
    goto :goto_5

    .line 160
    :cond_9
    move-wide/from16 v16, v8

    .line 161
    .line 162
    goto :goto_7

    .line 163
    :cond_a
    move-wide/from16 v16, v8

    .line 164
    .line 165
    :goto_6
    if-ltz v10, :cond_b

    .line 166
    .line 167
    iget-object v7, v0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 168
    .line 169
    invoke-virtual {v7, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 170
    .line 171
    .line 172
    move-result-object v7

    .line 173
    check-cast v7, Lez2;

    .line 174
    .line 175
    iget-wide v8, v7, Lez2;->t0:J

    .line 176
    .line 177
    sub-long v14, v1, v8

    .line 178
    .line 179
    sub-long v8, v3, v8

    .line 180
    .line 181
    invoke-virtual {v7, v14, v15, v8, v9}, Lez2;->E(JJ)V

    .line 182
    .line 183
    .line 184
    cmp-long v7, v14, v16

    .line 185
    .line 186
    if-gez v7, :cond_b

    .line 187
    .line 188
    add-int/lit8 v10, v10, -0x1

    .line 189
    .line 190
    goto :goto_6

    .line 191
    :cond_b
    :goto_7
    iget-object v7, v0, Lez2;->c0:Lkz2;

    .line 192
    .line 193
    if-eqz v7, :cond_f

    .line 194
    .line 195
    cmp-long v1, v1, v5

    .line 196
    .line 197
    if-lez v1, :cond_c

    .line 198
    .line 199
    cmp-long v2, v3, v5

    .line 200
    .line 201
    if-lez v2, :cond_d

    .line 202
    .line 203
    :cond_c
    if-gez v13, :cond_f

    .line 204
    .line 205
    cmp-long v2, v3, v16

    .line 206
    .line 207
    if-ltz v2, :cond_f

    .line 208
    .line 209
    :cond_d
    if-lez v1, :cond_e

    .line 210
    .line 211
    iput-boolean v11, v0, Lez2;->l0:Z

    .line 212
    .line 213
    :cond_e
    sget-object v1, Lyt2;->c:Lyt2;

    .line 214
    .line 215
    invoke-virtual {v0, v0, v1, v12}, Lez2;->x(Lez2;Lyt2;Z)V

    .line 216
    .line 217
    .line 218
    :cond_f
    return-void
.end method

.method public final F(Lix0;)V
    .locals 3

    .line 1
    iput-object p1, p0, Lez2;->p0:Lix0;

    .line 2
    .line 3
    iget v0, p0, Lkz2;->C0:I

    .line 4
    .line 5
    or-int/lit8 v0, v0, 0x8

    .line 6
    .line 7
    iput v0, p0, Lkz2;->C0:I

    .line 8
    .line 9
    iget-object v0, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 10
    .line 11
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    const/4 v1, 0x0

    .line 16
    :goto_0
    if-ge v1, v0, :cond_0

    .line 17
    .line 18
    iget-object v2, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 19
    .line 20
    invoke-virtual {v2, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v2

    .line 24
    check-cast v2, Lez2;

    .line 25
    .line 26
    invoke-virtual {v2, p1}, Lez2;->F(Lix0;)V

    .line 27
    .line 28
    .line 29
    add-int/lit8 v1, v1, 0x1

    .line 30
    .line 31
    goto :goto_0

    .line 32
    :cond_0
    return-void
.end method

.method public final G()V
    .locals 3

    .line 1
    iget v0, p0, Lkz2;->C0:I

    .line 2
    .line 3
    or-int/lit8 v0, v0, 0x1

    .line 4
    .line 5
    iput v0, p0, Lkz2;->C0:I

    .line 6
    .line 7
    iget-object v0, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    const/4 v1, 0x0

    .line 16
    :goto_0
    if-ge v1, v0, :cond_0

    .line 17
    .line 18
    iget-object v2, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 19
    .line 20
    invoke-virtual {v2, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v2

    .line 24
    check-cast v2, Lez2;

    .line 25
    .line 26
    invoke-virtual {v2}, Lez2;->G()V

    .line 27
    .line 28
    .line 29
    add-int/lit8 v1, v1, 0x1

    .line 30
    .line 31
    goto :goto_0

    .line 32
    :cond_0
    return-void
.end method

.method public final H(Lhw1;)V
    .locals 2

    .line 1
    invoke-super {p0, p1}, Lez2;->H(Lhw1;)V

    .line 2
    .line 3
    .line 4
    iget v0, p0, Lkz2;->C0:I

    .line 5
    .line 6
    or-int/lit8 v0, v0, 0x4

    .line 7
    .line 8
    iput v0, p0, Lkz2;->C0:I

    .line 9
    .line 10
    iget-object v0, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 11
    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    const/4 v0, 0x0

    .line 15
    :goto_0
    iget-object v1, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 16
    .line 17
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-ge v0, v1, :cond_0

    .line 22
    .line 23
    iget-object v1, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 24
    .line 25
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    check-cast v1, Lez2;

    .line 30
    .line 31
    invoke-virtual {v1, p1}, Lez2;->H(Lhw1;)V

    .line 32
    .line 33
    .line 34
    add-int/lit8 v0, v0, 0x1

    .line 35
    .line 36
    goto :goto_0

    .line 37
    :cond_0
    return-void
.end method

.method public final I()V
    .locals 3

    .line 1
    iget v0, p0, Lkz2;->C0:I

    .line 2
    .line 3
    or-int/lit8 v0, v0, 0x2

    .line 4
    .line 5
    iput v0, p0, Lkz2;->C0:I

    .line 6
    .line 7
    iget-object v0, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 8
    .line 9
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    const/4 v1, 0x0

    .line 14
    :goto_0
    if-ge v1, v0, :cond_0

    .line 15
    .line 16
    iget-object v2, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 17
    .line 18
    invoke-virtual {v2, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v2

    .line 22
    check-cast v2, Lez2;

    .line 23
    .line 24
    invoke-virtual {v2}, Lez2;->I()V

    .line 25
    .line 26
    .line 27
    add-int/lit8 v1, v1, 0x1

    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_0
    return-void
.end method

.method public final J(J)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lez2;->X:J

    .line 2
    .line 3
    return-void
.end method

.method public final L(Ljava/lang/String;)Ljava/lang/String;
    .locals 4

    .line 1
    invoke-super {p0, p1}, Lez2;->L(Ljava/lang/String;)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const/4 v1, 0x0

    .line 6
    :goto_0
    iget-object v2, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 7
    .line 8
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 9
    .line 10
    .line 11
    move-result v2

    .line 12
    if-ge v1, v2, :cond_0

    .line 13
    .line 14
    new-instance v2, Ljava/lang/StringBuilder;

    .line 15
    .line 16
    invoke-direct {v2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    const-string v0, "\n"

    .line 20
    .line 21
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    iget-object v0, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 25
    .line 26
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    check-cast v0, Lez2;

    .line 31
    .line 32
    const-string v3, "  "

    .line 33
    .line 34
    invoke-virtual {p1, v3}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object v3

    .line 38
    invoke-virtual {v0, v3}, Lez2;->L(Ljava/lang/String;)Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object v0

    .line 42
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object v0

    .line 49
    add-int/lit8 v1, v1, 0x1

    .line 50
    .line 51
    goto :goto_0

    .line 52
    :cond_0
    return-object v0
.end method

.method public final M(Lez2;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    iput-object p0, p1, Lez2;->c0:Lkz2;

    .line 7
    .line 8
    iget v0, p0, Lkz2;->C0:I

    .line 9
    .line 10
    and-int/lit8 v0, v0, 0x1

    .line 11
    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    invoke-virtual {p1}, Lez2;->G()V

    .line 15
    .line 16
    .line 17
    :cond_0
    iget v0, p0, Lkz2;->C0:I

    .line 18
    .line 19
    and-int/lit8 v0, v0, 0x2

    .line 20
    .line 21
    if-eqz v0, :cond_1

    .line 22
    .line 23
    invoke-virtual {p1}, Lez2;->I()V

    .line 24
    .line 25
    .line 26
    :cond_1
    iget v0, p0, Lkz2;->C0:I

    .line 27
    .line 28
    and-int/lit8 v0, v0, 0x4

    .line 29
    .line 30
    if-eqz v0, :cond_2

    .line 31
    .line 32
    iget-object v0, p0, Lez2;->q0:Lhw1;

    .line 33
    .line 34
    invoke-virtual {p1, v0}, Lez2;->H(Lhw1;)V

    .line 35
    .line 36
    .line 37
    :cond_2
    iget v0, p0, Lkz2;->C0:I

    .line 38
    .line 39
    and-int/lit8 v0, v0, 0x8

    .line 40
    .line 41
    if-eqz v0, :cond_3

    .line 42
    .line 43
    iget-object p0, p0, Lez2;->p0:Lix0;

    .line 44
    .line 45
    invoke-virtual {p1, p0}, Lez2;->F(Lix0;)V

    .line 46
    .line 47
    .line 48
    :cond_3
    return-void
.end method

.method public final N(I)Lez2;
    .locals 1

    .line 1
    if-ltz p1, :cond_0

    .line 2
    .line 3
    iget-object v0, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-ge p1, v0, :cond_0

    .line 10
    .line 11
    iget-object p0, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    check-cast p0, Lez2;

    .line 18
    .line 19
    return-object p0

    .line 20
    :cond_0
    const/4 p0, 0x0

    .line 21
    return-object p0
.end method

.method public final b(Landroid/view/View;)V
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    :goto_0
    iget-object v1, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 3
    .line 4
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 5
    .line 6
    .line 7
    move-result v1

    .line 8
    if-ge v0, v1, :cond_0

    .line 9
    .line 10
    iget-object v1, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 11
    .line 12
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    check-cast v1, Lez2;

    .line 17
    .line 18
    invoke-virtual {v1, p1}, Lez2;->b(Landroid/view/View;)V

    .line 19
    .line 20
    .line 21
    add-int/lit8 v0, v0, 0x1

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    iget-object p0, p0, Lez2;->Z:Ljava/util/ArrayList;

    .line 25
    .line 26
    invoke-virtual {p0, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 27
    .line 28
    .line 29
    return-void
.end method

.method public final bridge synthetic clone()Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-virtual {p0}, Lkz2;->k()Lez2;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final d()V
    .locals 5

    .line 1
    invoke-super {p0}, Lez2;->d()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lkz2;->D0:[Lez2;

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    iput-object v1, p0, Lkz2;->D0:[Lez2;

    .line 8
    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    iget-object v0, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 12
    .line 13
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    new-array v0, v0, [Lez2;

    .line 18
    .line 19
    :cond_0
    iget-object v2, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 20
    .line 21
    invoke-virtual {v2, v0}, Ljava/util/ArrayList;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    check-cast v0, [Lez2;

    .line 26
    .line 27
    iget-object v2, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 28
    .line 29
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 30
    .line 31
    .line 32
    move-result v2

    .line 33
    const/4 v3, 0x0

    .line 34
    :goto_0
    if-ge v3, v2, :cond_1

    .line 35
    .line 36
    aget-object v4, v0, v3

    .line 37
    .line 38
    invoke-virtual {v4}, Lez2;->d()V

    .line 39
    .line 40
    .line 41
    add-int/lit8 v3, v3, 0x1

    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_1
    invoke-static {v0, v1}, Ljava/util/Arrays;->fill([Ljava/lang/Object;Ljava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    iput-object v0, p0, Lkz2;->D0:[Lez2;

    .line 48
    .line 49
    return-void
.end method

.method public final e(Lmz2;)V
    .locals 5

    .line 1
    iget-object v0, p1, Lmz2;->b:Landroid/view/View;

    .line 2
    .line 3
    invoke-virtual {p0, v0}, Lez2;->w(Landroid/view/View;)Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-eqz v1, :cond_1

    .line 8
    .line 9
    iget-object p0, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 10
    .line 11
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    const/4 v2, 0x0

    .line 16
    :cond_0
    :goto_0
    if-ge v2, v1, :cond_1

    .line 17
    .line 18
    invoke-virtual {p0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v3

    .line 22
    add-int/lit8 v2, v2, 0x1

    .line 23
    .line 24
    check-cast v3, Lez2;

    .line 25
    .line 26
    invoke-virtual {v3, v0}, Lez2;->w(Landroid/view/View;)Z

    .line 27
    .line 28
    .line 29
    move-result v4

    .line 30
    if-eqz v4, :cond_0

    .line 31
    .line 32
    invoke-virtual {v3, p1}, Lez2;->e(Lmz2;)V

    .line 33
    .line 34
    .line 35
    iget-object v4, p1, Lmz2;->c:Ljava/util/ArrayList;

    .line 36
    .line 37
    invoke-virtual {v4, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    goto :goto_0

    .line 41
    :cond_1
    return-void
.end method

.method public final g(Lmz2;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    :goto_0
    if-ge v1, v0, :cond_0

    .line 9
    .line 10
    iget-object v2, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 11
    .line 12
    invoke-virtual {v2, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object v2

    .line 16
    check-cast v2, Lez2;

    .line 17
    .line 18
    invoke-virtual {v2, p1}, Lez2;->g(Lmz2;)V

    .line 19
    .line 20
    .line 21
    add-int/lit8 v1, v1, 0x1

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    return-void
.end method

.method public final h(Lmz2;)V
    .locals 5

    .line 1
    iget-object v0, p1, Lmz2;->b:Landroid/view/View;

    .line 2
    .line 3
    invoke-virtual {p0, v0}, Lez2;->w(Landroid/view/View;)Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-eqz v1, :cond_1

    .line 8
    .line 9
    iget-object p0, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 10
    .line 11
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    const/4 v2, 0x0

    .line 16
    :cond_0
    :goto_0
    if-ge v2, v1, :cond_1

    .line 17
    .line 18
    invoke-virtual {p0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v3

    .line 22
    add-int/lit8 v2, v2, 0x1

    .line 23
    .line 24
    check-cast v3, Lez2;

    .line 25
    .line 26
    invoke-virtual {v3, v0}, Lez2;->w(Landroid/view/View;)Z

    .line 27
    .line 28
    .line 29
    move-result v4

    .line 30
    if-eqz v4, :cond_0

    .line 31
    .line 32
    invoke-virtual {v3, p1}, Lez2;->h(Lmz2;)V

    .line 33
    .line 34
    .line 35
    iget-object v4, p1, Lmz2;->c:Ljava/util/ArrayList;

    .line 36
    .line 37
    invoke-virtual {v4, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    goto :goto_0

    .line 41
    :cond_1
    return-void
.end method

.method public final k()Lez2;
    .locals 5

    .line 1
    invoke-super {p0}, Lez2;->k()Lez2;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    check-cast v0, Lkz2;

    .line 6
    .line 7
    new-instance v1, Ljava/util/ArrayList;

    .line 8
    .line 9
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 10
    .line 11
    .line 12
    iput-object v1, v0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 13
    .line 14
    iget-object v1, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 15
    .line 16
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    const/4 v2, 0x0

    .line 21
    :goto_0
    if-ge v2, v1, :cond_0

    .line 22
    .line 23
    iget-object v3, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 24
    .line 25
    invoke-virtual {v3, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v3

    .line 29
    check-cast v3, Lez2;

    .line 30
    .line 31
    invoke-virtual {v3}, Lez2;->k()Lez2;

    .line 32
    .line 33
    .line 34
    move-result-object v3

    .line 35
    iget-object v4, v0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 36
    .line 37
    invoke-virtual {v4, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    iput-object v0, v3, Lez2;->c0:Lkz2;

    .line 41
    .line 42
    add-int/lit8 v2, v2, 0x1

    .line 43
    .line 44
    goto :goto_0

    .line 45
    :cond_0
    return-object v0
.end method

.method public final m(Landroid/view/ViewGroup;Lpe;Lpe;Ljava/util/ArrayList;Ljava/util/ArrayList;)V
    .locals 11

    .line 1
    iget-wide v0, p0, Lez2;->X:J

    .line 2
    .line 3
    iget-object v2, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 4
    .line 5
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 6
    .line 7
    .line 8
    move-result v2

    .line 9
    const/4 v3, 0x0

    .line 10
    :goto_0
    if-ge v3, v2, :cond_3

    .line 11
    .line 12
    iget-object v4, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 13
    .line 14
    invoke-virtual {v4, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v4

    .line 18
    move-object v5, v4

    .line 19
    check-cast v5, Lez2;

    .line 20
    .line 21
    const-wide/16 v6, 0x0

    .line 22
    .line 23
    cmp-long v4, v0, v6

    .line 24
    .line 25
    if-lez v4, :cond_1

    .line 26
    .line 27
    iget-boolean v4, p0, Lkz2;->z0:Z

    .line 28
    .line 29
    if-nez v4, :cond_0

    .line 30
    .line 31
    if-nez v3, :cond_1

    .line 32
    .line 33
    :cond_0
    iget-wide v8, v5, Lez2;->X:J

    .line 34
    .line 35
    cmp-long v4, v8, v6

    .line 36
    .line 37
    if-lez v4, :cond_2

    .line 38
    .line 39
    add-long/2addr v8, v0

    .line 40
    invoke-virtual {v5, v8, v9}, Lez2;->J(J)V

    .line 41
    .line 42
    .line 43
    :cond_1
    :goto_1
    move-object v6, p1

    .line 44
    move-object v7, p2

    .line 45
    move-object v8, p3

    .line 46
    move-object v9, p4

    .line 47
    move-object/from16 v10, p5

    .line 48
    .line 49
    goto :goto_2

    .line 50
    :cond_2
    invoke-virtual {v5, v0, v1}, Lez2;->J(J)V

    .line 51
    .line 52
    .line 53
    goto :goto_1

    .line 54
    :goto_2
    invoke-virtual/range {v5 .. v10}, Lez2;->m(Landroid/view/ViewGroup;Lpe;Lpe;Ljava/util/ArrayList;Ljava/util/ArrayList;)V

    .line 55
    .line 56
    .line 57
    add-int/lit8 v3, v3, 0x1

    .line 58
    .line 59
    goto :goto_0

    .line 60
    :cond_3
    return-void
.end method

.method public final t()Z
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    move v1, v0

    .line 3
    :goto_0
    iget-object v2, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 4
    .line 5
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 6
    .line 7
    .line 8
    move-result v2

    .line 9
    if-ge v1, v2, :cond_1

    .line 10
    .line 11
    iget-object v2, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 12
    .line 13
    invoke-virtual {v2, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    check-cast v2, Lez2;

    .line 18
    .line 19
    invoke-virtual {v2}, Lez2;->t()Z

    .line 20
    .line 21
    .line 22
    move-result v2

    .line 23
    if-eqz v2, :cond_0

    .line 24
    .line 25
    const/4 p0, 0x1

    .line 26
    return p0

    .line 27
    :cond_0
    add-int/lit8 v1, v1, 0x1

    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_1
    return v0
.end method

.method public final u()Z
    .locals 4

    .line 1
    iget-object v0, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    move v2, v1

    .line 9
    :goto_0
    if-ge v2, v0, :cond_1

    .line 10
    .line 11
    iget-object v3, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 12
    .line 13
    invoke-virtual {v3, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object v3

    .line 17
    check-cast v3, Lez2;

    .line 18
    .line 19
    invoke-virtual {v3}, Lez2;->u()Z

    .line 20
    .line 21
    .line 22
    move-result v3

    .line 23
    if-nez v3, :cond_0

    .line 24
    .line 25
    return v1

    .line 26
    :cond_0
    add-int/lit8 v2, v2, 0x1

    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_1
    const/4 p0, 0x1

    .line 30
    return p0
.end method

.method public final y(Landroid/view/ViewGroup;)V
    .locals 3

    .line 1
    invoke-super {p0, p1}, Lez2;->y(Landroid/view/ViewGroup;)V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 5
    .line 6
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    const/4 v1, 0x0

    .line 11
    :goto_0
    if-ge v1, v0, :cond_0

    .line 12
    .line 13
    iget-object v2, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 14
    .line 15
    invoke-virtual {v2, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v2

    .line 19
    check-cast v2, Lez2;

    .line 20
    .line 21
    invoke-virtual {v2, p1}, Lez2;->y(Landroid/view/ViewGroup;)V

    .line 22
    .line 23
    .line 24
    add-int/lit8 v1, v1, 0x1

    .line 25
    .line 26
    goto :goto_0

    .line 27
    :cond_0
    return-void
.end method

.method public final z()V
    .locals 8

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    iput-wide v0, p0, Lez2;->r0:J

    .line 4
    .line 5
    new-instance v0, Ljz2;

    .line 6
    .line 7
    const/4 v1, 0x0

    .line 8
    invoke-direct {v0, p0, v1}, Ljz2;-><init>(Lez2;B)V

    .line 9
    .line 10
    .line 11
    :goto_0
    iget-object v2, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 12
    .line 13
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 14
    .line 15
    .line 16
    move-result v2

    .line 17
    if-ge v1, v2, :cond_1

    .line 18
    .line 19
    iget-object v2, p0, Lkz2;->y0:Ljava/util/ArrayList;

    .line 20
    .line 21
    invoke-virtual {v2, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v2

    .line 25
    check-cast v2, Lez2;

    .line 26
    .line 27
    invoke-virtual {v2, v0}, Lez2;->a(Ldz2;)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {v2}, Lez2;->z()V

    .line 31
    .line 32
    .line 33
    iget-wide v3, v2, Lez2;->r0:J

    .line 34
    .line 35
    iget-boolean v5, p0, Lkz2;->z0:Z

    .line 36
    .line 37
    iget-wide v6, p0, Lez2;->r0:J

    .line 38
    .line 39
    if-eqz v5, :cond_0

    .line 40
    .line 41
    invoke-static {v6, v7, v3, v4}, Ljava/lang/Math;->max(JJ)J

    .line 42
    .line 43
    .line 44
    move-result-wide v2

    .line 45
    iput-wide v2, p0, Lez2;->r0:J

    .line 46
    .line 47
    goto :goto_1

    .line 48
    :cond_0
    iput-wide v6, v2, Lez2;->t0:J

    .line 49
    .line 50
    add-long/2addr v6, v3

    .line 51
    iput-wide v6, p0, Lez2;->r0:J

    .line 52
    .line 53
    :goto_1
    add-int/lit8 v1, v1, 0x1

    .line 54
    .line 55
    goto :goto_0

    .line 56
    :cond_1
    return-void
.end method
