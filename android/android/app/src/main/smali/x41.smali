.class public final Lx41;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic a:B

.field public b:I

.field public final c:Ljava/util/ArrayList;

.field public d:Ljava/lang/Object;

.field public e:Ljava/lang/Object;

.field public f:Ljava/lang/Object;

.field public g:Ljava/lang/Object;

.field public h:Ljava/lang/Object;

.field public i:Ljava/lang/Object;


# direct methods
.method public constructor <init>()V
    .locals 2

    const/4 v0, 0x0

    iput-byte v0, p0, Lx41;->a:B

    .line 59
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 60
    const-string v0, ""

    iput-object v0, p0, Lx41;->e:Ljava/lang/Object;

    .line 61
    iput-object v0, p0, Lx41;->f:Ljava/lang/Object;

    const/4 v1, -0x1

    .line 62
    iput v1, p0, Lx41;->b:I

    .line 63
    new-instance v1, Ljava/util/ArrayList;

    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    iput-object v1, p0, Lx41;->c:Ljava/util/ArrayList;

    .line 64
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    return-void
.end method

.method public constructor <init>(Ly3;La93;Lvm;Lwn0;)V
    .locals 2

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-byte v0, p0, Lx41;->a:B

    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lx41;->f:Ljava/lang/Object;

    .line 14
    .line 15
    iput-object p2, p0, Lx41;->g:Ljava/lang/Object;

    .line 16
    .line 17
    iput-object p3, p0, Lx41;->h:Ljava/lang/Object;

    .line 18
    .line 19
    iput-object p4, p0, Lx41;->i:Ljava/lang/Object;

    .line 20
    .line 21
    sget-object p2, Lvk0;->W:Lvk0;

    .line 22
    .line 23
    iput-object p2, p0, Lx41;->d:Ljava/lang/Object;

    .line 24
    .line 25
    iput-object p2, p0, Lx41;->e:Ljava/lang/Object;

    .line 26
    .line 27
    new-instance p2, Ljava/util/ArrayList;

    .line 28
    .line 29
    invoke-direct {p2}, Ljava/util/ArrayList;-><init>()V

    .line 30
    .line 31
    .line 32
    iput-object p2, p0, Lx41;->c:Ljava/util/ArrayList;

    .line 33
    .line 34
    iget-object p2, p1, Ly3;->a:Ly41;

    .line 35
    .line 36
    iget-object p1, p1, Ly3;->j:Ljava/net/Proxy;

    .line 37
    .line 38
    new-instance v1, Llb2;

    .line 39
    .line 40
    invoke-direct {v1, p0, p1, p2, v0}, Llb2;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 41
    .line 42
    .line 43
    invoke-virtual {p4, p3, p2}, Lwn0;->proxySelectStart(Lvm;Ly41;)V

    .line 44
    .line 45
    .line 46
    invoke-virtual {v1}, Llb2;->b()Ljava/util/List;

    .line 47
    .line 48
    .line 49
    move-result-object p1

    .line 50
    iput-object p1, p0, Lx41;->d:Ljava/lang/Object;

    .line 51
    .line 52
    const/4 v0, 0x0

    .line 53
    iput v0, p0, Lx41;->b:I

    .line 54
    .line 55
    invoke-virtual {p4, p3, p2, p1}, Lwn0;->proxySelectEnd(Lvm;Ly41;Ljava/util/List;)V

    .line 56
    .line 57
    .line 58
    return-void
.end method


# virtual methods
.method public final a()Ly41;
    .locals 15

    .line 1
    iget-object v0, p0, Lx41;->d:Ljava/lang/Object;

    .line 2
    .line 3
    move-object v2, v0

    .line 4
    check-cast v2, Ljava/lang/String;

    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    if-eqz v2, :cond_6

    .line 8
    .line 9
    iget-object v1, p0, Lx41;->e:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast v1, Ljava/lang/String;

    .line 12
    .line 13
    const/4 v3, 0x0

    .line 14
    const/4 v4, 0x7

    .line 15
    invoke-static {v3, v3, v4, v1}, Liw1;->y(IIILjava/lang/String;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    iget-object v5, p0, Lx41;->f:Ljava/lang/Object;

    .line 20
    .line 21
    check-cast v5, Ljava/lang/String;

    .line 22
    .line 23
    invoke-static {v3, v3, v4, v5}, Liw1;->y(IIILjava/lang/String;)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v5

    .line 27
    iget-object v6, p0, Lx41;->g:Ljava/lang/Object;

    .line 28
    .line 29
    check-cast v6, Ljava/lang/String;

    .line 30
    .line 31
    if-eqz v6, :cond_5

    .line 32
    .line 33
    move v7, v4

    .line 34
    move-object v4, v5

    .line 35
    move-object v5, v6

    .line 36
    invoke-virtual {p0}, Lx41;->b()I

    .line 37
    .line 38
    .line 39
    move-result v6

    .line 40
    move v8, v7

    .line 41
    new-instance v7, Ljava/util/ArrayList;

    .line 42
    .line 43
    iget-object v9, p0, Lx41;->c:Ljava/util/ArrayList;

    .line 44
    .line 45
    const/16 v10, 0xa

    .line 46
    .line 47
    invoke-static {v9, v10}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 48
    .line 49
    .line 50
    move-result v11

    .line 51
    invoke-direct {v7, v11}, Ljava/util/ArrayList;-><init>(I)V

    .line 52
    .line 53
    .line 54
    invoke-virtual {v9}, Ljava/util/ArrayList;->size()I

    .line 55
    .line 56
    .line 57
    move-result v11

    .line 58
    move v12, v3

    .line 59
    :goto_0
    if-ge v12, v11, :cond_0

    .line 60
    .line 61
    invoke-virtual {v9, v12}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    move-result-object v13

    .line 65
    add-int/lit8 v12, v12, 0x1

    .line 66
    .line 67
    check-cast v13, Ljava/lang/String;

    .line 68
    .line 69
    invoke-static {v3, v3, v8, v13}, Liw1;->y(IIILjava/lang/String;)Ljava/lang/String;

    .line 70
    .line 71
    .line 72
    move-result-object v13

    .line 73
    invoke-virtual {v7, v13}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 74
    .line 75
    .line 76
    goto :goto_0

    .line 77
    :cond_0
    iget-object v9, p0, Lx41;->i:Ljava/lang/Object;

    .line 78
    .line 79
    check-cast v9, Ljava/util/ArrayList;

    .line 80
    .line 81
    if-eqz v9, :cond_2

    .line 82
    .line 83
    new-instance v11, Ljava/util/ArrayList;

    .line 84
    .line 85
    invoke-static {v9, v10}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 86
    .line 87
    .line 88
    move-result v10

    .line 89
    invoke-direct {v11, v10}, Ljava/util/ArrayList;-><init>(I)V

    .line 90
    .line 91
    .line 92
    invoke-virtual {v9}, Ljava/util/ArrayList;->size()I

    .line 93
    .line 94
    .line 95
    move-result v10

    .line 96
    move v12, v3

    .line 97
    :goto_1
    if-ge v12, v10, :cond_3

    .line 98
    .line 99
    invoke-virtual {v9, v12}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 100
    .line 101
    .line 102
    move-result-object v13

    .line 103
    add-int/lit8 v12, v12, 0x1

    .line 104
    .line 105
    check-cast v13, Ljava/lang/String;

    .line 106
    .line 107
    if-eqz v13, :cond_1

    .line 108
    .line 109
    const/4 v14, 0x3

    .line 110
    invoke-static {v3, v3, v14, v13}, Liw1;->y(IIILjava/lang/String;)Ljava/lang/String;

    .line 111
    .line 112
    .line 113
    move-result-object v13

    .line 114
    goto :goto_2

    .line 115
    :cond_1
    move-object v13, v0

    .line 116
    :goto_2
    invoke-virtual {v11, v13}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 117
    .line 118
    .line 119
    goto :goto_1

    .line 120
    :cond_2
    move-object v11, v0

    .line 121
    :cond_3
    iget-object v9, p0, Lx41;->h:Ljava/lang/Object;

    .line 122
    .line 123
    check-cast v9, Ljava/lang/String;

    .line 124
    .line 125
    if-eqz v9, :cond_4

    .line 126
    .line 127
    invoke-static {v3, v3, v8, v9}, Liw1;->y(IIILjava/lang/String;)Ljava/lang/String;

    .line 128
    .line 129
    .line 130
    move-result-object v0

    .line 131
    :cond_4
    move-object v9, v0

    .line 132
    invoke-virtual {p0}, Lx41;->toString()Ljava/lang/String;

    .line 133
    .line 134
    .line 135
    move-result-object v10

    .line 136
    move-object v3, v1

    .line 137
    new-instance v1, Ly41;

    .line 138
    .line 139
    move-object v8, v11

    .line 140
    invoke-direct/range {v1 .. v10}, Ly41;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILjava/util/ArrayList;Ljava/util/ArrayList;Ljava/lang/String;Ljava/lang/String;)V

    .line 141
    .line 142
    .line 143
    return-object v1

    .line 144
    :cond_5
    const-string p0, "host == null"

    .line 145
    .line 146
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 147
    .line 148
    .line 149
    return-object v0

    .line 150
    :cond_6
    const-string p0, "scheme == null"

    .line 151
    .line 152
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 153
    .line 154
    .line 155
    return-object v0
.end method

.method public final b()I
    .locals 3

    .line 1
    iget v0, p0, Lx41;->b:I

    .line 2
    .line 3
    const/4 v1, -0x1

    .line 4
    if-eq v0, v1, :cond_0

    .line 5
    .line 6
    return v0

    .line 7
    :cond_0
    iget-object p0, p0, Lx41;->d:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast p0, Ljava/lang/String;

    .line 10
    .line 11
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    invoke-virtual {p0}, Ljava/lang/String;->hashCode()I

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    const v2, 0x310888    # 4.503E-39f

    .line 19
    .line 20
    .line 21
    if-eq v0, v2, :cond_1

    .line 22
    .line 23
    const v2, 0x5f008eb

    .line 24
    .line 25
    .line 26
    if-ne v0, v2, :cond_2

    .line 27
    .line 28
    const-string v0, "https"

    .line 29
    .line 30
    invoke-virtual {p0, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    if-eqz p0, :cond_2

    .line 35
    .line 36
    const/16 v1, 0x1bb

    .line 37
    .line 38
    goto :goto_0

    .line 39
    :cond_1
    const-string v0, "http"

    .line 40
    .line 41
    invoke-virtual {p0, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 42
    .line 43
    .line 44
    move-result p0

    .line 45
    if-eqz p0, :cond_2

    .line 46
    .line 47
    const/16 v1, 0x50

    .line 48
    .line 49
    :cond_2
    :goto_0
    return v1
.end method

.method public final c()Z
    .locals 2

    .line 1
    iget v0, p0, Lx41;->b:I

    .line 2
    .line 3
    iget-object v1, p0, Lx41;->d:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v1, Ljava/util/List;

    .line 6
    .line 7
    invoke-interface {v1}, Ljava/util/List;->size()I

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    if-lt v0, v1, :cond_0

    .line 12
    .line 13
    iget-object p0, p0, Lx41;->c:Ljava/util/ArrayList;

    .line 14
    .line 15
    invoke-virtual {p0}, Ljava/util/ArrayList;->isEmpty()Z

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    if-nez p0, :cond_1

    .line 20
    .line 21
    :cond_0
    const/4 p0, 0x1

    .line 22
    return p0

    .line 23
    :cond_1
    const/4 p0, 0x0

    .line 24
    return p0
.end method

.method public final d(Ly41;Ljava/lang/String;)V
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move-object/from16 v2, p2

    .line 6
    .line 7
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    sget-object v3, Lh43;->a:[B

    .line 11
    .line 12
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    .line 13
    .line 14
    .line 15
    move-result v3

    .line 16
    const/4 v4, 0x0

    .line 17
    invoke-static {v4, v3, v2}, Lh43;->m(IILjava/lang/String;)I

    .line 18
    .line 19
    .line 20
    move-result v3

    .line 21
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    .line 22
    .line 23
    .line 24
    move-result v5

    .line 25
    invoke-static {v3, v5, v2}, Lh43;->n(IILjava/lang/String;)I

    .line 26
    .line 27
    .line 28
    move-result v5

    .line 29
    sub-int v6, v5, v3

    .line 30
    .line 31
    const/16 v7, 0x3a

    .line 32
    .line 33
    const/4 v8, -0x1

    .line 34
    const/4 v9, 0x2

    .line 35
    if-lt v6, v9, :cond_7

    .line 36
    .line 37
    invoke-virtual {v2, v3}, Ljava/lang/String;->charAt(I)C

    .line 38
    .line 39
    .line 40
    move-result v6

    .line 41
    const/16 v10, 0x61

    .line 42
    .line 43
    invoke-static {v6, v10}, Lag1;->g(II)I

    .line 44
    .line 45
    .line 46
    move-result v11

    .line 47
    const/16 v12, 0x5a

    .line 48
    .line 49
    const/16 v13, 0x41

    .line 50
    .line 51
    const/16 v14, 0x7a

    .line 52
    .line 53
    if-ltz v11, :cond_0

    .line 54
    .line 55
    invoke-static {v6, v14}, Lag1;->g(II)I

    .line 56
    .line 57
    .line 58
    move-result v11

    .line 59
    if-lez v11, :cond_1

    .line 60
    .line 61
    :cond_0
    invoke-static {v6, v13}, Lag1;->g(II)I

    .line 62
    .line 63
    .line 64
    move-result v11

    .line 65
    if-ltz v11, :cond_7

    .line 66
    .line 67
    invoke-static {v6, v12}, Lag1;->g(II)I

    .line 68
    .line 69
    .line 70
    move-result v6

    .line 71
    if-gtz v6, :cond_7

    .line 72
    .line 73
    :cond_1
    add-int/lit8 v6, v3, 0x1

    .line 74
    .line 75
    :goto_0
    if-ge v6, v5, :cond_7

    .line 76
    .line 77
    invoke-virtual {v2, v6}, Ljava/lang/String;->charAt(I)C

    .line 78
    .line 79
    .line 80
    move-result v11

    .line 81
    if-gt v10, v11, :cond_2

    .line 82
    .line 83
    if-ge v14, v11, :cond_5

    .line 84
    .line 85
    :cond_2
    if-gt v13, v11, :cond_3

    .line 86
    .line 87
    if-ge v12, v11, :cond_5

    .line 88
    .line 89
    :cond_3
    const/16 v15, 0x30

    .line 90
    .line 91
    if-gt v15, v11, :cond_4

    .line 92
    .line 93
    const/16 v15, 0x39

    .line 94
    .line 95
    if-ge v15, v11, :cond_5

    .line 96
    .line 97
    :cond_4
    const/16 v15, 0x2b

    .line 98
    .line 99
    if-eq v11, v15, :cond_5

    .line 100
    .line 101
    const/16 v15, 0x2d

    .line 102
    .line 103
    if-eq v11, v15, :cond_5

    .line 104
    .line 105
    const/16 v15, 0x2e

    .line 106
    .line 107
    if-ne v11, v15, :cond_6

    .line 108
    .line 109
    :cond_5
    add-int/lit8 v6, v6, 0x1

    .line 110
    .line 111
    goto :goto_0

    .line 112
    :cond_6
    if-eq v11, v7, :cond_8

    .line 113
    .line 114
    :cond_7
    move v6, v8

    .line 115
    :cond_8
    const/4 v10, 0x1

    .line 116
    if-eq v6, v8, :cond_b

    .line 117
    .line 118
    const-string v11, "https:"

    .line 119
    .line 120
    invoke-static {v2, v11, v3, v10}, Lzq2;->n(Ljava/lang/String;Ljava/lang/String;IZ)Z

    .line 121
    .line 122
    .line 123
    move-result v11

    .line 124
    if-eqz v11, :cond_9

    .line 125
    .line 126
    const-string v6, "https"

    .line 127
    .line 128
    iput-object v6, v0, Lx41;->d:Ljava/lang/Object;

    .line 129
    .line 130
    add-int/lit8 v3, v3, 0x6

    .line 131
    .line 132
    goto :goto_1

    .line 133
    :cond_9
    const-string v11, "http:"

    .line 134
    .line 135
    invoke-static {v2, v11, v3, v10}, Lzq2;->n(Ljava/lang/String;Ljava/lang/String;IZ)Z

    .line 136
    .line 137
    .line 138
    move-result v11

    .line 139
    if-eqz v11, :cond_a

    .line 140
    .line 141
    const-string v6, "http"

    .line 142
    .line 143
    iput-object v6, v0, Lx41;->d:Ljava/lang/Object;

    .line 144
    .line 145
    add-int/lit8 v3, v3, 0x5

    .line 146
    .line 147
    goto :goto_1

    .line 148
    :cond_a
    invoke-virtual {v2, v4, v6}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 149
    .line 150
    .line 151
    move-result-object v0

    .line 152
    const-string v1, "\'"

    .line 153
    .line 154
    const-string v2, "Expected URL scheme \'http\' or \'https\' but was \'"

    .line 155
    .line 156
    invoke-static {v0, v1, v2}, Lw41;->b(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    .line 157
    .line 158
    .line 159
    return-void

    .line 160
    :cond_b
    if-eqz v1, :cond_2b

    .line 161
    .line 162
    iget-object v6, v1, Ly41;->b:Ljava/lang/String;

    .line 163
    .line 164
    iput-object v6, v0, Lx41;->d:Ljava/lang/Object;

    .line 165
    .line 166
    :goto_1
    move v6, v3

    .line 167
    move v11, v4

    .line 168
    :goto_2
    const/16 v12, 0x2f

    .line 169
    .line 170
    const/16 v13, 0x5c

    .line 171
    .line 172
    if-ge v6, v5, :cond_d

    .line 173
    .line 174
    invoke-virtual {v2, v6}, Ljava/lang/String;->charAt(I)C

    .line 175
    .line 176
    .line 177
    move-result v14

    .line 178
    if-eq v14, v13, :cond_c

    .line 179
    .line 180
    if-ne v14, v12, :cond_d

    .line 181
    .line 182
    :cond_c
    add-int/lit8 v11, v11, 0x1

    .line 183
    .line 184
    add-int/lit8 v6, v6, 0x1

    .line 185
    .line 186
    goto :goto_2

    .line 187
    :cond_d
    const-string v6, " \"\'<>#"

    .line 188
    .line 189
    const-string v14, ""

    .line 190
    .line 191
    move/from16 v16, v10

    .line 192
    .line 193
    iget-object v15, v0, Lx41;->c:Ljava/util/ArrayList;

    .line 194
    .line 195
    const/16 v7, 0x23

    .line 196
    .line 197
    if-ge v11, v9, :cond_10

    .line 198
    .line 199
    if-eqz v1, :cond_10

    .line 200
    .line 201
    iget-object v9, v1, Ly41;->b:Ljava/lang/String;

    .line 202
    .line 203
    iget-object v10, v0, Lx41;->d:Ljava/lang/Object;

    .line 204
    .line 205
    check-cast v10, Ljava/lang/String;

    .line 206
    .line 207
    invoke-static {v9, v10}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 208
    .line 209
    .line 210
    move-result v9

    .line 211
    if-eqz v9, :cond_10

    .line 212
    .line 213
    invoke-virtual {v1}, Ly41;->e()Ljava/lang/String;

    .line 214
    .line 215
    .line 216
    move-result-object v8

    .line 217
    iput-object v8, v0, Lx41;->e:Ljava/lang/Object;

    .line 218
    .line 219
    invoke-virtual {v1}, Ly41;->a()Ljava/lang/String;

    .line 220
    .line 221
    .line 222
    move-result-object v8

    .line 223
    iput-object v8, v0, Lx41;->f:Ljava/lang/Object;

    .line 224
    .line 225
    iget-object v8, v1, Ly41;->e:Ljava/lang/String;

    .line 226
    .line 227
    iput-object v8, v0, Lx41;->g:Ljava/lang/Object;

    .line 228
    .line 229
    iget v8, v1, Ly41;->f:I

    .line 230
    .line 231
    iput v8, v0, Lx41;->b:I

    .line 232
    .line 233
    invoke-virtual {v15}, Ljava/util/ArrayList;->clear()V

    .line 234
    .line 235
    .line 236
    invoke-virtual {v1}, Ly41;->c()Ljava/util/ArrayList;

    .line 237
    .line 238
    .line 239
    move-result-object v8

    .line 240
    invoke-virtual {v15, v8}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 241
    .line 242
    .line 243
    if-eq v3, v5, :cond_e

    .line 244
    .line 245
    invoke-virtual {v2, v3}, Ljava/lang/String;->charAt(I)C

    .line 246
    .line 247
    .line 248
    move-result v8

    .line 249
    if-ne v8, v7, :cond_1f

    .line 250
    .line 251
    :cond_e
    invoke-virtual {v1}, Ly41;->d()Ljava/lang/String;

    .line 252
    .line 253
    .line 254
    move-result-object v1

    .line 255
    if-eqz v1, :cond_f

    .line 256
    .line 257
    const/16 v8, 0xd3

    .line 258
    .line 259
    invoke-static {v1, v4, v4, v8, v6}, Liw1;->r(Ljava/lang/String;IIILjava/lang/String;)Ljava/lang/String;

    .line 260
    .line 261
    .line 262
    move-result-object v1

    .line 263
    invoke-static {v1}, Liw1;->A(Ljava/lang/String;)Ljava/util/ArrayList;

    .line 264
    .line 265
    .line 266
    move-result-object v1

    .line 267
    goto :goto_3

    .line 268
    :cond_f
    const/4 v1, 0x0

    .line 269
    :goto_3
    iput-object v1, v0, Lx41;->i:Ljava/lang/Object;

    .line 270
    .line 271
    goto/16 :goto_8

    .line 272
    .line 273
    :cond_10
    add-int/2addr v3, v11

    .line 274
    move v1, v4

    .line 275
    move v9, v1

    .line 276
    :goto_4
    const-string v10, "@/\\?#"

    .line 277
    .line 278
    invoke-static {v3, v5, v2, v10}, Lh43;->e(IILjava/lang/String;Ljava/lang/String;)I

    .line 279
    .line 280
    .line 281
    move-result v10

    .line 282
    if-eq v10, v5, :cond_11

    .line 283
    .line 284
    invoke-virtual {v2, v10}, Ljava/lang/String;->charAt(I)C

    .line 285
    .line 286
    .line 287
    move-result v11

    .line 288
    goto :goto_5

    .line 289
    :cond_11
    move v11, v8

    .line 290
    :goto_5
    if-eq v11, v8, :cond_16

    .line 291
    .line 292
    if-eq v11, v7, :cond_16

    .line 293
    .line 294
    if-eq v11, v12, :cond_16

    .line 295
    .line 296
    if-eq v11, v13, :cond_16

    .line 297
    .line 298
    const/16 v4, 0x3f

    .line 299
    .line 300
    if-eq v11, v4, :cond_16

    .line 301
    .line 302
    const/16 v4, 0x40

    .line 303
    .line 304
    if-ne v11, v4, :cond_15

    .line 305
    .line 306
    const-string v4, " \"\':;<=>@[]^`{}|/\\?#"

    .line 307
    .line 308
    const-string v11, "%40"

    .line 309
    .line 310
    if-nez v1, :cond_14

    .line 311
    .line 312
    const/16 v7, 0x3a

    .line 313
    .line 314
    invoke-static {v2, v7, v3, v10}, Lh43;->f(Ljava/lang/String;CII)I

    .line 315
    .line 316
    .line 317
    move-result v13

    .line 318
    const/16 v7, 0xf0

    .line 319
    .line 320
    invoke-static {v2, v3, v13, v7, v4}, Liw1;->r(Ljava/lang/String;IIILjava/lang/String;)Ljava/lang/String;

    .line 321
    .line 322
    .line 323
    move-result-object v3

    .line 324
    if-eqz v9, :cond_12

    .line 325
    .line 326
    new-instance v7, Ljava/lang/StringBuilder;

    .line 327
    .line 328
    iget-object v9, v0, Lx41;->e:Ljava/lang/Object;

    .line 329
    .line 330
    check-cast v9, Ljava/lang/String;

    .line 331
    .line 332
    invoke-direct {v7, v9}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 333
    .line 334
    .line 335
    invoke-static {v7, v11, v3}, Lc70;->n(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 336
    .line 337
    .line 338
    move-result-object v3

    .line 339
    :cond_12
    iput-object v3, v0, Lx41;->e:Ljava/lang/Object;

    .line 340
    .line 341
    if-eq v13, v10, :cond_13

    .line 342
    .line 343
    add-int/lit8 v13, v13, 0x1

    .line 344
    .line 345
    const/16 v7, 0xf0

    .line 346
    .line 347
    invoke-static {v2, v13, v10, v7, v4}, Liw1;->r(Ljava/lang/String;IIILjava/lang/String;)Ljava/lang/String;

    .line 348
    .line 349
    .line 350
    move-result-object v1

    .line 351
    iput-object v1, v0, Lx41;->f:Ljava/lang/Object;

    .line 352
    .line 353
    move/from16 v1, v16

    .line 354
    .line 355
    :cond_13
    move/from16 v9, v16

    .line 356
    .line 357
    goto :goto_6

    .line 358
    :cond_14
    const/16 v7, 0xf0

    .line 359
    .line 360
    new-instance v13, Ljava/lang/StringBuilder;

    .line 361
    .line 362
    iget-object v12, v0, Lx41;->f:Ljava/lang/Object;

    .line 363
    .line 364
    check-cast v12, Ljava/lang/String;

    .line 365
    .line 366
    invoke-direct {v13, v12}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 367
    .line 368
    .line 369
    invoke-virtual {v13, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 370
    .line 371
    .line 372
    invoke-static {v2, v3, v10, v7, v4}, Liw1;->r(Ljava/lang/String;IIILjava/lang/String;)Ljava/lang/String;

    .line 373
    .line 374
    .line 375
    move-result-object v3

    .line 376
    invoke-virtual {v13, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 377
    .line 378
    .line 379
    invoke-virtual {v13}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 380
    .line 381
    .line 382
    move-result-object v3

    .line 383
    iput-object v3, v0, Lx41;->f:Ljava/lang/Object;

    .line 384
    .line 385
    :goto_6
    add-int/lit8 v10, v10, 0x1

    .line 386
    .line 387
    move v3, v10

    .line 388
    :cond_15
    const/16 v7, 0x23

    .line 389
    .line 390
    const/16 v12, 0x2f

    .line 391
    .line 392
    const/16 v13, 0x5c

    .line 393
    .line 394
    goto :goto_4

    .line 395
    :cond_16
    move v1, v3

    .line 396
    :goto_7
    if-ge v1, v10, :cond_19

    .line 397
    .line 398
    invoke-virtual {v2, v1}, Ljava/lang/String;->charAt(I)C

    .line 399
    .line 400
    .line 401
    move-result v4

    .line 402
    const/16 v7, 0x3a

    .line 403
    .line 404
    if-eq v4, v7, :cond_1a

    .line 405
    .line 406
    const/16 v9, 0x5b

    .line 407
    .line 408
    if-ne v4, v9, :cond_18

    .line 409
    .line 410
    :cond_17
    add-int/lit8 v1, v1, 0x1

    .line 411
    .line 412
    if-ge v1, v10, :cond_18

    .line 413
    .line 414
    invoke-virtual {v2, v1}, Ljava/lang/String;->charAt(I)C

    .line 415
    .line 416
    .line 417
    move-result v4

    .line 418
    const/16 v9, 0x5d

    .line 419
    .line 420
    if-ne v4, v9, :cond_17

    .line 421
    .line 422
    :cond_18
    add-int/lit8 v1, v1, 0x1

    .line 423
    .line 424
    goto :goto_7

    .line 425
    :cond_19
    move v1, v10

    .line 426
    :cond_1a
    add-int/lit8 v4, v1, 0x1

    .line 427
    .line 428
    const/4 v7, 0x4

    .line 429
    const/16 v9, 0x22

    .line 430
    .line 431
    if-ge v4, v10, :cond_1d

    .line 432
    .line 433
    invoke-static {v3, v1, v7, v2}, Liw1;->y(IIILjava/lang/String;)Ljava/lang/String;

    .line 434
    .line 435
    .line 436
    move-result-object v7

    .line 437
    invoke-static {v7}, Llr;->d(Ljava/lang/String;)Ljava/lang/String;

    .line 438
    .line 439
    .line 440
    move-result-object v7

    .line 441
    iput-object v7, v0, Lx41;->g:Ljava/lang/Object;

    .line 442
    .line 443
    const/16 v7, 0xf8

    .line 444
    .line 445
    :try_start_0
    invoke-static {v2, v4, v10, v7, v14}, Liw1;->r(Ljava/lang/String;IIILjava/lang/String;)Ljava/lang/String;

    .line 446
    .line 447
    .line 448
    move-result-object v7

    .line 449
    invoke-static {v7}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 450
    .line 451
    .line 452
    move-result v7
    :try_end_0
    .catch Ljava/lang/NumberFormatException; {:try_start_0 .. :try_end_0} :catch_0

    .line 453
    move/from16 v11, v16

    .line 454
    .line 455
    if-gt v11, v7, :cond_1b

    .line 456
    .line 457
    const v11, 0xffff

    .line 458
    .line 459
    .line 460
    if-ge v11, v7, :cond_1c

    .line 461
    .line 462
    :catch_0
    :cond_1b
    move v7, v8

    .line 463
    :cond_1c
    iput v7, v0, Lx41;->b:I

    .line 464
    .line 465
    if-ne v7, v8, :cond_1e

    .line 466
    .line 467
    invoke-virtual {v2, v4, v10}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 468
    .line 469
    .line 470
    move-result-object v0

    .line 471
    new-instance v1, Ljava/lang/StringBuilder;

    .line 472
    .line 473
    const-string v2, "Invalid URL port: \""

    .line 474
    .line 475
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 476
    .line 477
    .line 478
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 479
    .line 480
    .line 481
    invoke-virtual {v1, v9}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 482
    .line 483
    .line 484
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 485
    .line 486
    .line 487
    move-result-object v0

    .line 488
    new-instance v1, Ljava/lang/IllegalArgumentException;

    .line 489
    .line 490
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 491
    .line 492
    .line 493
    move-result-object v0

    .line 494
    invoke-direct {v1, v0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 495
    .line 496
    .line 497
    throw v1

    .line 498
    :cond_1d
    invoke-static {v3, v1, v7, v2}, Liw1;->y(IIILjava/lang/String;)Ljava/lang/String;

    .line 499
    .line 500
    .line 501
    move-result-object v4

    .line 502
    invoke-static {v4}, Llr;->d(Ljava/lang/String;)Ljava/lang/String;

    .line 503
    .line 504
    .line 505
    move-result-object v4

    .line 506
    iput-object v4, v0, Lx41;->g:Ljava/lang/Object;

    .line 507
    .line 508
    iget-object v4, v0, Lx41;->d:Ljava/lang/Object;

    .line 509
    .line 510
    check-cast v4, Ljava/lang/String;

    .line 511
    .line 512
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 513
    .line 514
    .line 515
    invoke-static {v4}, Liw1;->s(Ljava/lang/String;)I

    .line 516
    .line 517
    .line 518
    move-result v4

    .line 519
    iput v4, v0, Lx41;->b:I

    .line 520
    .line 521
    :cond_1e
    iget-object v4, v0, Lx41;->g:Ljava/lang/Object;

    .line 522
    .line 523
    check-cast v4, Ljava/lang/String;

    .line 524
    .line 525
    if-eqz v4, :cond_2a

    .line 526
    .line 527
    move v3, v10

    .line 528
    :cond_1f
    :goto_8
    const-string v1, "?#"

    .line 529
    .line 530
    invoke-static {v3, v5, v2, v1}, Lh43;->e(IILjava/lang/String;Ljava/lang/String;)I

    .line 531
    .line 532
    .line 533
    move-result v1

    .line 534
    if-eq v3, v1, :cond_27

    .line 535
    .line 536
    invoke-virtual {v2, v3}, Ljava/lang/String;->charAt(I)C

    .line 537
    .line 538
    .line 539
    move-result v4

    .line 540
    const/16 v7, 0x2f

    .line 541
    .line 542
    if-eq v4, v7, :cond_20

    .line 543
    .line 544
    const/16 v7, 0x5c

    .line 545
    .line 546
    if-eq v4, v7, :cond_20

    .line 547
    .line 548
    invoke-virtual {v15}, Ljava/util/ArrayList;->size()I

    .line 549
    .line 550
    .line 551
    move-result v4

    .line 552
    const/16 v16, 0x1

    .line 553
    .line 554
    add-int/lit8 v4, v4, -0x1

    .line 555
    .line 556
    invoke-virtual {v15, v4, v14}, Ljava/util/ArrayList;->set(ILjava/lang/Object;)Ljava/lang/Object;

    .line 557
    .line 558
    .line 559
    goto :goto_9

    .line 560
    :cond_20
    invoke-virtual {v15}, Ljava/util/ArrayList;->clear()V

    .line 561
    .line 562
    .line 563
    invoke-virtual {v15, v14}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 564
    .line 565
    .line 566
    add-int/lit8 v3, v3, 0x1

    .line 567
    .line 568
    :goto_9
    if-ge v3, v1, :cond_27

    .line 569
    .line 570
    const-string v4, "/\\"

    .line 571
    .line 572
    invoke-static {v3, v1, v2, v4}, Lh43;->e(IILjava/lang/String;Ljava/lang/String;)I

    .line 573
    .line 574
    .line 575
    move-result v4

    .line 576
    if-ge v4, v1, :cond_21

    .line 577
    .line 578
    const/4 v11, 0x1

    .line 579
    goto :goto_a

    .line 580
    :cond_21
    const/4 v11, 0x0

    .line 581
    :goto_a
    const-string v7, " \"<>^`{}|/\\?#"

    .line 582
    .line 583
    const/16 v8, 0xf0

    .line 584
    .line 585
    invoke-static {v2, v3, v4, v8, v7}, Liw1;->r(Ljava/lang/String;IIILjava/lang/String;)Ljava/lang/String;

    .line 586
    .line 587
    .line 588
    move-result-object v3

    .line 589
    const-string v7, "."

    .line 590
    .line 591
    invoke-virtual {v3, v7}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 592
    .line 593
    .line 594
    move-result v7

    .line 595
    if-nez v7, :cond_25

    .line 596
    .line 597
    const-string v7, "%2e"

    .line 598
    .line 599
    invoke-virtual {v3, v7}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 600
    .line 601
    .line 602
    move-result v7

    .line 603
    if-nez v7, :cond_25

    .line 604
    .line 605
    const-string v7, ".."

    .line 606
    .line 607
    invoke-virtual {v3, v7}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 608
    .line 609
    .line 610
    move-result v7

    .line 611
    if-nez v7, :cond_23

    .line 612
    .line 613
    const-string v7, "%2e."

    .line 614
    .line 615
    invoke-virtual {v3, v7}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 616
    .line 617
    .line 618
    move-result v7

    .line 619
    if-nez v7, :cond_23

    .line 620
    .line 621
    const-string v7, ".%2e"

    .line 622
    .line 623
    invoke-virtual {v3, v7}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 624
    .line 625
    .line 626
    move-result v7

    .line 627
    if-nez v7, :cond_23

    .line 628
    .line 629
    const-string v7, "%2e%2e"

    .line 630
    .line 631
    invoke-virtual {v3, v7}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 632
    .line 633
    .line 634
    move-result v7

    .line 635
    if-nez v7, :cond_23

    .line 636
    .line 637
    invoke-virtual {v15}, Ljava/util/ArrayList;->size()I

    .line 638
    .line 639
    .line 640
    move-result v7

    .line 641
    const/16 v16, 0x1

    .line 642
    .line 643
    add-int/lit8 v7, v7, -0x1

    .line 644
    .line 645
    invoke-virtual {v15, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 646
    .line 647
    .line 648
    move-result-object v7

    .line 649
    check-cast v7, Ljava/lang/CharSequence;

    .line 650
    .line 651
    invoke-interface {v7}, Ljava/lang/CharSequence;->length()I

    .line 652
    .line 653
    .line 654
    move-result v7

    .line 655
    if-nez v7, :cond_22

    .line 656
    .line 657
    invoke-virtual {v15}, Ljava/util/ArrayList;->size()I

    .line 658
    .line 659
    .line 660
    move-result v7

    .line 661
    add-int/lit8 v7, v7, -0x1

    .line 662
    .line 663
    invoke-virtual {v15, v7, v3}, Ljava/util/ArrayList;->set(ILjava/lang/Object;)Ljava/lang/Object;

    .line 664
    .line 665
    .line 666
    goto :goto_b

    .line 667
    :cond_22
    invoke-virtual {v15, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 668
    .line 669
    .line 670
    :goto_b
    if-eqz v11, :cond_25

    .line 671
    .line 672
    invoke-virtual {v15, v14}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 673
    .line 674
    .line 675
    goto :goto_c

    .line 676
    :cond_23
    invoke-virtual {v15}, Ljava/util/ArrayList;->size()I

    .line 677
    .line 678
    .line 679
    move-result v3

    .line 680
    const/16 v16, 0x1

    .line 681
    .line 682
    add-int/lit8 v3, v3, -0x1

    .line 683
    .line 684
    invoke-virtual {v15, v3}, Ljava/util/ArrayList;->remove(I)Ljava/lang/Object;

    .line 685
    .line 686
    .line 687
    move-result-object v3

    .line 688
    check-cast v3, Ljava/lang/String;

    .line 689
    .line 690
    invoke-virtual {v3}, Ljava/lang/String;->length()I

    .line 691
    .line 692
    .line 693
    move-result v3

    .line 694
    if-nez v3, :cond_24

    .line 695
    .line 696
    invoke-virtual {v15}, Ljava/util/ArrayList;->isEmpty()Z

    .line 697
    .line 698
    .line 699
    move-result v3

    .line 700
    if-nez v3, :cond_24

    .line 701
    .line 702
    invoke-virtual {v15}, Ljava/util/ArrayList;->size()I

    .line 703
    .line 704
    .line 705
    move-result v3

    .line 706
    add-int/lit8 v3, v3, -0x1

    .line 707
    .line 708
    invoke-virtual {v15, v3, v14}, Ljava/util/ArrayList;->set(ILjava/lang/Object;)Ljava/lang/Object;

    .line 709
    .line 710
    .line 711
    goto :goto_c

    .line 712
    :cond_24
    invoke-virtual {v15, v14}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 713
    .line 714
    .line 715
    :cond_25
    :goto_c
    if-eqz v11, :cond_26

    .line 716
    .line 717
    add-int/lit8 v4, v4, 0x1

    .line 718
    .line 719
    :cond_26
    move v3, v4

    .line 720
    goto/16 :goto_9

    .line 721
    .line 722
    :cond_27
    if-ge v1, v5, :cond_28

    .line 723
    .line 724
    invoke-virtual {v2, v1}, Ljava/lang/String;->charAt(I)C

    .line 725
    .line 726
    .line 727
    move-result v3

    .line 728
    const/16 v4, 0x3f

    .line 729
    .line 730
    if-ne v3, v4, :cond_28

    .line 731
    .line 732
    const/16 v3, 0x23

    .line 733
    .line 734
    invoke-static {v2, v3, v1, v5}, Lh43;->f(Ljava/lang/String;CII)I

    .line 735
    .line 736
    .line 737
    move-result v4

    .line 738
    add-int/lit8 v1, v1, 0x1

    .line 739
    .line 740
    const/16 v3, 0xd0

    .line 741
    .line 742
    invoke-static {v2, v1, v4, v3, v6}, Liw1;->r(Ljava/lang/String;IIILjava/lang/String;)Ljava/lang/String;

    .line 743
    .line 744
    .line 745
    move-result-object v1

    .line 746
    invoke-static {v1}, Liw1;->A(Ljava/lang/String;)Ljava/util/ArrayList;

    .line 747
    .line 748
    .line 749
    move-result-object v1

    .line 750
    iput-object v1, v0, Lx41;->i:Ljava/lang/Object;

    .line 751
    .line 752
    move v1, v4

    .line 753
    :cond_28
    if-ge v1, v5, :cond_29

    .line 754
    .line 755
    invoke-virtual {v2, v1}, Ljava/lang/String;->charAt(I)C

    .line 756
    .line 757
    .line 758
    move-result v3

    .line 759
    const/16 v4, 0x23

    .line 760
    .line 761
    if-ne v3, v4, :cond_29

    .line 762
    .line 763
    const/16 v16, 0x1

    .line 764
    .line 765
    add-int/lit8 v1, v1, 0x1

    .line 766
    .line 767
    const/16 v3, 0xb0

    .line 768
    .line 769
    invoke-static {v2, v1, v5, v3, v14}, Liw1;->r(Ljava/lang/String;IIILjava/lang/String;)Ljava/lang/String;

    .line 770
    .line 771
    .line 772
    move-result-object v1

    .line 773
    iput-object v1, v0, Lx41;->h:Ljava/lang/Object;

    .line 774
    .line 775
    :cond_29
    return-void

    .line 776
    :cond_2a
    invoke-virtual {v2, v3, v1}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 777
    .line 778
    .line 779
    move-result-object v0

    .line 780
    new-instance v1, Ljava/lang/StringBuilder;

    .line 781
    .line 782
    const-string v2, "Invalid URL host: \""

    .line 783
    .line 784
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 785
    .line 786
    .line 787
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 788
    .line 789
    .line 790
    invoke-virtual {v1, v9}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 791
    .line 792
    .line 793
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 794
    .line 795
    .line 796
    move-result-object v0

    .line 797
    new-instance v1, Ljava/lang/IllegalArgumentException;

    .line 798
    .line 799
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 800
    .line 801
    .line 802
    move-result-object v0

    .line 803
    invoke-direct {v1, v0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 804
    .line 805
    .line 806
    throw v1

    .line 807
    :cond_2b
    const-string v0, "Expected URL scheme \'http\' or \'https\' but no colon was found"

    .line 808
    .line 809
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 810
    .line 811
    .line 812
    return-void
.end method

.method public final toString()Ljava/lang/String;
    .locals 7

    .line 1
    iget-byte v0, p0, Lx41;->a:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-super {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0

    .line 11
    :pswitch_0
    new-instance v0, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 14
    .line 15
    .line 16
    iget-object v1, p0, Lx41;->d:Ljava/lang/Object;

    .line 17
    .line 18
    check-cast v1, Ljava/lang/String;

    .line 19
    .line 20
    if-eqz v1, :cond_0

    .line 21
    .line 22
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string v1, "://"

    .line 26
    .line 27
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    goto :goto_0

    .line 31
    :cond_0
    const-string v1, "//"

    .line 32
    .line 33
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    :goto_0
    iget-object v1, p0, Lx41;->e:Ljava/lang/Object;

    .line 37
    .line 38
    check-cast v1, Ljava/lang/String;

    .line 39
    .line 40
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 41
    .line 42
    .line 43
    move-result v1

    .line 44
    const/16 v2, 0x3a

    .line 45
    .line 46
    if-gtz v1, :cond_1

    .line 47
    .line 48
    iget-object v1, p0, Lx41;->f:Ljava/lang/Object;

    .line 49
    .line 50
    check-cast v1, Ljava/lang/String;

    .line 51
    .line 52
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 53
    .line 54
    .line 55
    move-result v1

    .line 56
    if-lez v1, :cond_3

    .line 57
    .line 58
    :cond_1
    iget-object v1, p0, Lx41;->e:Ljava/lang/Object;

    .line 59
    .line 60
    check-cast v1, Ljava/lang/String;

    .line 61
    .line 62
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 63
    .line 64
    .line 65
    iget-object v1, p0, Lx41;->f:Ljava/lang/Object;

    .line 66
    .line 67
    check-cast v1, Ljava/lang/String;

    .line 68
    .line 69
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 70
    .line 71
    .line 72
    move-result v1

    .line 73
    if-lez v1, :cond_2

    .line 74
    .line 75
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 76
    .line 77
    .line 78
    iget-object v1, p0, Lx41;->f:Ljava/lang/Object;

    .line 79
    .line 80
    check-cast v1, Ljava/lang/String;

    .line 81
    .line 82
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 83
    .line 84
    .line 85
    :cond_2
    const/16 v1, 0x40

    .line 86
    .line 87
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 88
    .line 89
    .line 90
    :cond_3
    iget-object v1, p0, Lx41;->g:Ljava/lang/Object;

    .line 91
    .line 92
    check-cast v1, Ljava/lang/String;

    .line 93
    .line 94
    if-eqz v1, :cond_5

    .line 95
    .line 96
    invoke-static {v1, v2}, Lrq2;->q(Ljava/lang/CharSequence;C)Z

    .line 97
    .line 98
    .line 99
    move-result v1

    .line 100
    if-eqz v1, :cond_4

    .line 101
    .line 102
    const/16 v1, 0x5b

    .line 103
    .line 104
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 105
    .line 106
    .line 107
    iget-object v1, p0, Lx41;->g:Ljava/lang/Object;

    .line 108
    .line 109
    check-cast v1, Ljava/lang/String;

    .line 110
    .line 111
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 112
    .line 113
    .line 114
    const/16 v1, 0x5d

    .line 115
    .line 116
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 117
    .line 118
    .line 119
    goto :goto_1

    .line 120
    :cond_4
    iget-object v1, p0, Lx41;->g:Ljava/lang/Object;

    .line 121
    .line 122
    check-cast v1, Ljava/lang/String;

    .line 123
    .line 124
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 125
    .line 126
    .line 127
    :cond_5
    :goto_1
    iget v1, p0, Lx41;->b:I

    .line 128
    .line 129
    const/4 v3, -0x1

    .line 130
    if-ne v1, v3, :cond_6

    .line 131
    .line 132
    iget-object v1, p0, Lx41;->d:Ljava/lang/Object;

    .line 133
    .line 134
    check-cast v1, Ljava/lang/String;

    .line 135
    .line 136
    if-eqz v1, :cond_a

    .line 137
    .line 138
    :cond_6
    invoke-virtual {p0}, Lx41;->b()I

    .line 139
    .line 140
    .line 141
    move-result v1

    .line 142
    iget-object v4, p0, Lx41;->d:Ljava/lang/Object;

    .line 143
    .line 144
    check-cast v4, Ljava/lang/String;

    .line 145
    .line 146
    if-eqz v4, :cond_9

    .line 147
    .line 148
    invoke-virtual {v4}, Ljava/lang/String;->hashCode()I

    .line 149
    .line 150
    .line 151
    move-result v5

    .line 152
    const v6, 0x310888    # 4.503E-39f

    .line 153
    .line 154
    .line 155
    if-eq v5, v6, :cond_7

    .line 156
    .line 157
    const v6, 0x5f008eb

    .line 158
    .line 159
    .line 160
    if-ne v5, v6, :cond_8

    .line 161
    .line 162
    const-string v5, "https"

    .line 163
    .line 164
    invoke-virtual {v4, v5}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 165
    .line 166
    .line 167
    move-result v4

    .line 168
    if-eqz v4, :cond_8

    .line 169
    .line 170
    const/16 v3, 0x1bb

    .line 171
    .line 172
    goto :goto_2

    .line 173
    :cond_7
    const-string v5, "http"

    .line 174
    .line 175
    invoke-virtual {v4, v5}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 176
    .line 177
    .line 178
    move-result v4

    .line 179
    if-eqz v4, :cond_8

    .line 180
    .line 181
    const/16 v3, 0x50

    .line 182
    .line 183
    :cond_8
    :goto_2
    if-eq v1, v3, :cond_a

    .line 184
    .line 185
    :cond_9
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 186
    .line 187
    .line 188
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 189
    .line 190
    .line 191
    :cond_a
    iget-object v1, p0, Lx41;->c:Ljava/util/ArrayList;

    .line 192
    .line 193
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 194
    .line 195
    .line 196
    move-result v2

    .line 197
    const/4 v3, 0x0

    .line 198
    :goto_3
    if-ge v3, v2, :cond_b

    .line 199
    .line 200
    const/16 v4, 0x2f

    .line 201
    .line 202
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 203
    .line 204
    .line 205
    invoke-virtual {v1, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 206
    .line 207
    .line 208
    move-result-object v4

    .line 209
    check-cast v4, Ljava/lang/String;

    .line 210
    .line 211
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 212
    .line 213
    .line 214
    add-int/lit8 v3, v3, 0x1

    .line 215
    .line 216
    goto :goto_3

    .line 217
    :cond_b
    iget-object v1, p0, Lx41;->i:Ljava/lang/Object;

    .line 218
    .line 219
    check-cast v1, Ljava/util/ArrayList;

    .line 220
    .line 221
    if-eqz v1, :cond_c

    .line 222
    .line 223
    const/16 v1, 0x3f

    .line 224
    .line 225
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 226
    .line 227
    .line 228
    iget-object v1, p0, Lx41;->i:Ljava/lang/Object;

    .line 229
    .line 230
    check-cast v1, Ljava/util/ArrayList;

    .line 231
    .line 232
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 233
    .line 234
    .line 235
    invoke-static {v1, v0}, Liw1;->B(Ljava/util/ArrayList;Ljava/lang/StringBuilder;)V

    .line 236
    .line 237
    .line 238
    :cond_c
    iget-object v1, p0, Lx41;->h:Ljava/lang/Object;

    .line 239
    .line 240
    check-cast v1, Ljava/lang/String;

    .line 241
    .line 242
    if-eqz v1, :cond_d

    .line 243
    .line 244
    const/16 v1, 0x23

    .line 245
    .line 246
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 247
    .line 248
    .line 249
    iget-object p0, p0, Lx41;->h:Ljava/lang/Object;

    .line 250
    .line 251
    check-cast p0, Ljava/lang/String;

    .line 252
    .line 253
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 254
    .line 255
    .line 256
    :cond_d
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 257
    .line 258
    .line 259
    move-result-object p0

    .line 260
    return-object p0

    .line 261
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
