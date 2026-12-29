.class public abstract Ltu3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static a:Z


# direct methods
.method public static a(Ljava/nio/ByteBuffer;)Lvc2;
    .locals 11

    .line 1
    invoke-virtual {p0}, Ljava/nio/Buffer;->remaining()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    sget-object p0, Lzd1;->Z:Lxd1;

    .line 8
    .line 9
    sget-object p0, Lvc2;->c0:Lvc2;

    .line 10
    .line 11
    return-object p0

    .line 12
    :cond_0
    invoke-virtual {p0}, Ljava/nio/ByteBuffer;->asReadOnlyBuffer()Ljava/nio/ByteBuffer;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    invoke-virtual {p0}, Ljava/nio/Buffer;->position()I

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    invoke-static {v0, p0}, Ltu3;->b(ILjava/nio/ByteBuffer;)I

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    add-int/lit8 v0, v0, 0x3

    .line 25
    .line 26
    const/4 v1, 0x4

    .line 27
    new-array v2, v1, [Ljava/lang/Object;

    .line 28
    .line 29
    const/4 v3, 0x0

    .line 30
    const/4 v4, 0x1

    .line 31
    move-object v5, v2

    .line 32
    move v7, v3

    .line 33
    move v6, v4

    .line 34
    move v2, v0

    .line 35
    :goto_0
    invoke-virtual {p0}, Ljava/nio/Buffer;->limit()I

    .line 36
    .line 37
    .line 38
    move-result v8

    .line 39
    if-ge v0, v8, :cond_c

    .line 40
    .line 41
    if-eqz v6, :cond_b

    .line 42
    .line 43
    :goto_1
    invoke-virtual {p0}, Ljava/nio/Buffer;->limit()I

    .line 44
    .line 45
    .line 46
    move-result v6

    .line 47
    sub-int/2addr v6, v1

    .line 48
    if-gt v0, v6, :cond_4

    .line 49
    .line 50
    invoke-virtual {p0, v0}, Ljava/nio/ByteBuffer;->getInt(I)I

    .line 51
    .line 52
    .line 53
    move-result v6

    .line 54
    and-int/lit16 v8, v6, -0x100

    .line 55
    .line 56
    if-eqz v8, :cond_6

    .line 57
    .line 58
    const/16 v9, 0x100

    .line 59
    .line 60
    if-eq v8, v9, :cond_6

    .line 61
    .line 62
    const v8, 0xffffff

    .line 63
    .line 64
    .line 65
    and-int/2addr v8, v6

    .line 66
    if-eqz v8, :cond_3

    .line 67
    .line 68
    if-eq v8, v4, :cond_3

    .line 69
    .line 70
    const v8, 0xffff

    .line 71
    .line 72
    .line 73
    and-int/2addr v8, v6

    .line 74
    if-nez v8, :cond_1

    .line 75
    .line 76
    add-int/lit8 v0, v0, 0x2

    .line 77
    .line 78
    goto :goto_1

    .line 79
    :cond_1
    and-int/lit16 v6, v6, 0xff

    .line 80
    .line 81
    if-nez v6, :cond_2

    .line 82
    .line 83
    add-int/lit8 v0, v0, 0x3

    .line 84
    .line 85
    goto :goto_1

    .line 86
    :cond_2
    add-int/lit8 v0, v0, 0x4

    .line 87
    .line 88
    goto :goto_1

    .line 89
    :cond_3
    add-int/lit8 v0, v0, 0x1

    .line 90
    .line 91
    goto :goto_2

    .line 92
    :cond_4
    invoke-virtual {p0}, Ljava/nio/Buffer;->limit()I

    .line 93
    .line 94
    .line 95
    move-result v6

    .line 96
    add-int/lit8 v6, v6, -0x3

    .line 97
    .line 98
    if-ne v0, v6, :cond_5

    .line 99
    .line 100
    invoke-virtual {p0, v0}, Ljava/nio/ByteBuffer;->getShort(I)S

    .line 101
    .line 102
    .line 103
    move-result v6

    .line 104
    add-int/lit8 v8, v0, 0x2

    .line 105
    .line 106
    invoke-virtual {p0, v8}, Ljava/nio/ByteBuffer;->get(I)B

    .line 107
    .line 108
    .line 109
    move-result v8

    .line 110
    if-nez v6, :cond_5

    .line 111
    .line 112
    if-eqz v8, :cond_6

    .line 113
    .line 114
    if-eq v8, v4, :cond_6

    .line 115
    .line 116
    :cond_5
    invoke-virtual {p0}, Ljava/nio/Buffer;->limit()I

    .line 117
    .line 118
    .line 119
    move-result v0

    .line 120
    :cond_6
    :goto_2
    sub-int v6, v0, v2

    .line 121
    .line 122
    invoke-virtual {p0}, Ljava/nio/ByteBuffer;->duplicate()Ljava/nio/ByteBuffer;

    .line 123
    .line 124
    .line 125
    move-result-object v8

    .line 126
    invoke-virtual {v8, v2}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    .line 127
    .line 128
    .line 129
    add-int/2addr v6, v2

    .line 130
    invoke-virtual {v8, v6}, Ljava/nio/ByteBuffer;->limit(I)Ljava/nio/Buffer;

    .line 131
    .line 132
    .line 133
    invoke-virtual {v8}, Ljava/nio/ByteBuffer;->slice()Ljava/nio/ByteBuffer;

    .line 134
    .line 135
    .line 136
    move-result-object v6

    .line 137
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 138
    .line 139
    .line 140
    array-length v8, v5

    .line 141
    add-int/lit8 v9, v7, 0x1

    .line 142
    .line 143
    if-ltz v9, :cond_a

    .line 144
    .line 145
    if-le v9, v8, :cond_8

    .line 146
    .line 147
    shr-int/lit8 v10, v8, 0x1

    .line 148
    .line 149
    add-int/2addr v8, v10

    .line 150
    add-int/2addr v8, v4

    .line 151
    if-ge v8, v9, :cond_7

    .line 152
    .line 153
    invoke-static {v7}, Ljava/lang/Integer;->highestOneBit(I)I

    .line 154
    .line 155
    .line 156
    move-result v8

    .line 157
    shl-int/2addr v8, v4

    .line 158
    :cond_7
    if-gez v8, :cond_8

    .line 159
    .line 160
    const v8, 0x7fffffff

    .line 161
    .line 162
    .line 163
    :cond_8
    array-length v10, v5

    .line 164
    if-le v8, v10, :cond_9

    .line 165
    .line 166
    invoke-static {v5, v8}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 167
    .line 168
    .line 169
    move-result-object v5

    .line 170
    :cond_9
    aput-object v6, v5, v7

    .line 171
    .line 172
    move v6, v3

    .line 173
    move v7, v9

    .line 174
    goto/16 :goto_0

    .line 175
    .line 176
    :cond_a
    const-string p0, "cannot store more than MAX_VALUE elements"

    .line 177
    .line 178
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 179
    .line 180
    .line 181
    const/4 p0, 0x0

    .line 182
    return-object p0

    .line 183
    :cond_b
    invoke-static {v0, p0}, Ltu3;->b(ILjava/nio/ByteBuffer;)I

    .line 184
    .line 185
    .line 186
    move-result v0

    .line 187
    invoke-virtual {p0}, Ljava/nio/Buffer;->limit()I

    .line 188
    .line 189
    .line 190
    move-result v2

    .line 191
    if-eq v0, v2, :cond_c

    .line 192
    .line 193
    add-int/lit8 v2, v0, 0x3

    .line 194
    .line 195
    move v0, v2

    .line 196
    move v6, v4

    .line 197
    goto/16 :goto_0

    .line 198
    .line 199
    :cond_c
    invoke-static {v7, v5}, Lzd1;->i(I[Ljava/lang/Object;)Lvc2;

    .line 200
    .line 201
    .line 202
    move-result-object p0

    .line 203
    return-object p0
.end method

.method public static b(ILjava/nio/ByteBuffer;)I
    .locals 5

    .line 1
    :goto_0
    invoke-virtual {p1}, Ljava/nio/Buffer;->limit()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    add-int/lit8 v0, v0, -0x4

    .line 6
    .line 7
    const/4 v1, 0x0

    .line 8
    const/4 v2, 0x1

    .line 9
    if-gt p0, v0, :cond_3

    .line 10
    .line 11
    invoke-virtual {p1, p0}, Ljava/nio/ByteBuffer;->getInt(I)I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    and-int/lit16 v3, v0, -0x100

    .line 16
    .line 17
    const/16 v4, 0x100

    .line 18
    .line 19
    if-eq v3, v4, :cond_5

    .line 20
    .line 21
    if-nez v3, :cond_0

    .line 22
    .line 23
    move v3, v2

    .line 24
    goto :goto_1

    .line 25
    :cond_0
    move v3, v1

    .line 26
    :goto_1
    const-string v4, "Invalid Nal units"

    .line 27
    .line 28
    invoke-static {v4, v3}, Lpv3;->h(Ljava/lang/String;Z)V

    .line 29
    .line 30
    .line 31
    and-int/lit16 v0, v0, 0xff

    .line 32
    .line 33
    if-ne v0, v2, :cond_1

    .line 34
    .line 35
    add-int/2addr p0, v2

    .line 36
    return p0

    .line 37
    :cond_1
    if-nez v0, :cond_2

    .line 38
    .line 39
    move v1, v2

    .line 40
    :cond_2
    invoke-static {v4, v1}, Lpv3;->h(Ljava/lang/String;Z)V

    .line 41
    .line 42
    .line 43
    add-int/lit8 p0, p0, 0x1

    .line 44
    .line 45
    goto :goto_0

    .line 46
    :cond_3
    invoke-virtual {p1}, Ljava/nio/Buffer;->limit()I

    .line 47
    .line 48
    .line 49
    move-result v0

    .line 50
    add-int/lit8 v0, v0, -0x3

    .line 51
    .line 52
    const-string v3, "Invalid NAL units"

    .line 53
    .line 54
    if-gt p0, v0, :cond_8

    .line 55
    .line 56
    invoke-virtual {p1, p0}, Ljava/nio/ByteBuffer;->getShort(I)S

    .line 57
    .line 58
    .line 59
    move-result v0

    .line 60
    if-nez v0, :cond_4

    .line 61
    .line 62
    move v0, v2

    .line 63
    goto :goto_2

    .line 64
    :cond_4
    move v0, v1

    .line 65
    :goto_2
    invoke-static {v3, v0}, Lpv3;->h(Ljava/lang/String;Z)V

    .line 66
    .line 67
    .line 68
    add-int/lit8 v0, p0, 0x2

    .line 69
    .line 70
    invoke-virtual {p1, v0}, Ljava/nio/ByteBuffer;->get(I)B

    .line 71
    .line 72
    .line 73
    move-result v0

    .line 74
    if-ne v0, v2, :cond_6

    .line 75
    .line 76
    :cond_5
    return p0

    .line 77
    :cond_6
    if-nez v0, :cond_7

    .line 78
    .line 79
    move v1, v2

    .line 80
    :cond_7
    invoke-static {v3, v1}, Lpv3;->h(Ljava/lang/String;Z)V

    .line 81
    .line 82
    .line 83
    goto :goto_5

    .line 84
    :cond_8
    :goto_3
    invoke-virtual {p1}, Ljava/nio/Buffer;->limit()I

    .line 85
    .line 86
    .line 87
    move-result v0

    .line 88
    if-ge p0, v0, :cond_a

    .line 89
    .line 90
    invoke-virtual {p1, p0}, Ljava/nio/ByteBuffer;->get(I)B

    .line 91
    .line 92
    .line 93
    move-result v0

    .line 94
    if-nez v0, :cond_9

    .line 95
    .line 96
    move v0, v2

    .line 97
    goto :goto_4

    .line 98
    :cond_9
    move v0, v1

    .line 99
    :goto_4
    invoke-static {v3, v0}, Lpv3;->h(Ljava/lang/String;Z)V

    .line 100
    .line 101
    .line 102
    add-int/lit8 p0, p0, 0x1

    .line 103
    .line 104
    goto :goto_3

    .line 105
    :cond_a
    :goto_5
    invoke-virtual {p1}, Ljava/nio/Buffer;->limit()I

    .line 106
    .line 107
    .line 108
    move-result p0

    .line 109
    return p0
.end method
