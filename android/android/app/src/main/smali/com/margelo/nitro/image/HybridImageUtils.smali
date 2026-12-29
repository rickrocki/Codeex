.class public final Lcom/margelo/nitro/image/HybridImageUtils;
.super Lcom/margelo/nitro/image/HybridImageUtilsSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/image/HybridImageUtilsSpec;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public getSupportsHeicLoading()Z
    .locals 1

    .line 1
    sget p0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v0, 0x1c

    .line 4
    .line 5
    if-lt p0, v0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x1

    .line 8
    return p0

    .line 9
    :cond_0
    const/4 p0, 0x0

    .line 10
    return p0
.end method

.method public getSupportsHeicWriting()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public thumbHashToBase64String(Lcom/margelo/nitro/core/ArrayBuffer;)Ljava/lang/String;
    .locals 14

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lcom/margelo/nitro/core/ArrayBuffer;->toByteArray()[B

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    sget-object p1, Lzg;->e:Lxg;

    .line 9
    .line 10
    array-length v0, p0

    .line 11
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    array-length v1, p0

    .line 15
    const/4 v2, 0x0

    .line 16
    invoke-static {v2, v0, v1}, Lpj3;->a(III)V

    .line 17
    .line 18
    .line 19
    invoke-virtual {p1, v0}, Lzg;->a(I)I

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    new-array v3, v1, [B

    .line 24
    .line 25
    array-length v4, p0

    .line 26
    invoke-static {v2, v0, v4}, Lpj3;->a(III)V

    .line 27
    .line 28
    .line 29
    invoke-virtual {p1, v0}, Lzg;->a(I)I

    .line 30
    .line 31
    .line 32
    move-result v4

    .line 33
    const/4 v5, 0x0

    .line 34
    if-ltz v1, :cond_9

    .line 35
    .line 36
    if-ltz v4, :cond_8

    .line 37
    .line 38
    if-gt v4, v1, :cond_8

    .line 39
    .line 40
    iget-boolean v1, p1, Lzg;->a:Z

    .line 41
    .line 42
    if-eqz v1, :cond_0

    .line 43
    .line 44
    sget-object v1, Lah;->c:[B

    .line 45
    .line 46
    goto :goto_0

    .line 47
    :cond_0
    sget-object v1, Lah;->a:[B

    .line 48
    .line 49
    :goto_0
    iget-boolean v4, p1, Lzg;->b:Z

    .line 50
    .line 51
    if-eqz v4, :cond_1

    .line 52
    .line 53
    iget p1, p1, Lzg;->d:I

    .line 54
    .line 55
    goto :goto_1

    .line 56
    :cond_1
    const p1, 0x7fffffff

    .line 57
    .line 58
    .line 59
    :goto_1
    move v4, v2

    .line 60
    move v6, v4

    .line 61
    :cond_2
    :goto_2
    add-int/lit8 v7, v4, 0x2

    .line 62
    .line 63
    const/4 v8, 0x1

    .line 64
    if-ge v7, v0, :cond_4

    .line 65
    .line 66
    sub-int v7, v0, v4

    .line 67
    .line 68
    div-int/lit8 v7, v7, 0x3

    .line 69
    .line 70
    invoke-static {v7, p1}, Ljava/lang/Math;->min(II)I

    .line 71
    .line 72
    .line 73
    move-result v7

    .line 74
    move v9, v2

    .line 75
    :goto_3
    if-ge v9, v7, :cond_3

    .line 76
    .line 77
    add-int/lit8 v10, v4, 0x1

    .line 78
    .line 79
    aget-byte v11, p0, v4

    .line 80
    .line 81
    and-int/lit16 v11, v11, 0xff

    .line 82
    .line 83
    add-int/lit8 v12, v4, 0x2

    .line 84
    .line 85
    aget-byte v10, p0, v10

    .line 86
    .line 87
    and-int/lit16 v10, v10, 0xff

    .line 88
    .line 89
    add-int/lit8 v4, v4, 0x3

    .line 90
    .line 91
    aget-byte v12, p0, v12

    .line 92
    .line 93
    and-int/lit16 v12, v12, 0xff

    .line 94
    .line 95
    shl-int/lit8 v11, v11, 0x10

    .line 96
    .line 97
    shl-int/lit8 v10, v10, 0x8

    .line 98
    .line 99
    or-int/2addr v11, v10

    .line 100
    or-int/2addr v11, v12

    .line 101
    add-int/lit8 v10, v6, 0x1

    .line 102
    .line 103
    ushr-int/lit8 v12, v11, 0x12

    .line 104
    .line 105
    aget-byte v12, v1, v12

    .line 106
    .line 107
    aput-byte v12, v3, v6

    .line 108
    .line 109
    add-int/lit8 v12, v6, 0x2

    .line 110
    .line 111
    ushr-int/lit8 v13, v11, 0xc

    .line 112
    .line 113
    and-int/lit8 v13, v13, 0x3f

    .line 114
    .line 115
    aget-byte v13, v1, v13

    .line 116
    .line 117
    aput-byte v13, v3, v10

    .line 118
    .line 119
    add-int/lit8 v10, v6, 0x3

    .line 120
    .line 121
    ushr-int/lit8 v13, v11, 0x6

    .line 122
    .line 123
    and-int/lit8 v13, v13, 0x3f

    .line 124
    .line 125
    aget-byte v13, v1, v13

    .line 126
    .line 127
    aput-byte v13, v3, v12

    .line 128
    .line 129
    add-int/lit8 v6, v6, 0x4

    .line 130
    .line 131
    and-int/lit8 v11, v11, 0x3f

    .line 132
    .line 133
    aget-byte v11, v1, v11

    .line 134
    .line 135
    aput-byte v11, v3, v10

    .line 136
    .line 137
    add-int/lit8 v9, v9, 0x1

    .line 138
    .line 139
    goto :goto_3

    .line 140
    :cond_3
    if-ne v7, p1, :cond_2

    .line 141
    .line 142
    if-eq v4, v0, :cond_2

    .line 143
    .line 144
    add-int/lit8 v7, v6, 0x1

    .line 145
    .line 146
    sget-object v9, Lzg;->f:[B

    .line 147
    .line 148
    aget-byte v10, v9, v2

    .line 149
    .line 150
    aput-byte v10, v3, v6

    .line 151
    .line 152
    add-int/lit8 v6, v6, 0x2

    .line 153
    .line 154
    aget-byte v8, v9, v8

    .line 155
    .line 156
    aput-byte v8, v3, v7

    .line 157
    .line 158
    goto :goto_2

    .line 159
    :cond_4
    sub-int p1, v0, v4

    .line 160
    .line 161
    const/16 v2, 0x3d

    .line 162
    .line 163
    if-eq p1, v8, :cond_5

    .line 164
    .line 165
    const/4 v8, 0x2

    .line 166
    if-ne p1, v8, :cond_6

    .line 167
    .line 168
    add-int/lit8 p1, v4, 0x1

    .line 169
    .line 170
    aget-byte v4, p0, v4

    .line 171
    .line 172
    and-int/lit16 v4, v4, 0xff

    .line 173
    .line 174
    aget-byte p0, p0, p1

    .line 175
    .line 176
    and-int/lit16 p0, p0, 0xff

    .line 177
    .line 178
    shl-int/lit8 v4, v4, 0xa

    .line 179
    .line 180
    shl-int/2addr p0, v8

    .line 181
    or-int/2addr v4, p0

    .line 182
    add-int/lit8 p0, v6, 0x1

    .line 183
    .line 184
    ushr-int/lit8 p1, v4, 0xc

    .line 185
    .line 186
    aget-byte p1, v1, p1

    .line 187
    .line 188
    aput-byte p1, v3, v6

    .line 189
    .line 190
    add-int/lit8 p1, v6, 0x2

    .line 191
    .line 192
    ushr-int/lit8 v8, v4, 0x6

    .line 193
    .line 194
    and-int/lit8 v8, v8, 0x3f

    .line 195
    .line 196
    aget-byte v8, v1, v8

    .line 197
    .line 198
    aput-byte v8, v3, p0

    .line 199
    .line 200
    add-int/lit8 v6, v6, 0x3

    .line 201
    .line 202
    and-int/lit8 v4, v4, 0x3f

    .line 203
    .line 204
    aget-byte p0, v1, v4

    .line 205
    .line 206
    aput-byte p0, v3, p1

    .line 207
    .line 208
    aput-byte v2, v3, v6

    .line 209
    .line 210
    move v4, v7

    .line 211
    goto :goto_4

    .line 212
    :cond_5
    add-int/lit8 p1, v4, 0x1

    .line 213
    .line 214
    aget-byte p0, p0, v4

    .line 215
    .line 216
    and-int/lit16 p0, p0, 0xff

    .line 217
    .line 218
    shl-int/lit8 p0, p0, 0x4

    .line 219
    .line 220
    add-int/lit8 v4, v6, 0x1

    .line 221
    .line 222
    ushr-int/lit8 v7, p0, 0x6

    .line 223
    .line 224
    aget-byte v7, v1, v7

    .line 225
    .line 226
    aput-byte v7, v3, v6

    .line 227
    .line 228
    add-int/lit8 v7, v6, 0x2

    .line 229
    .line 230
    and-int/lit8 p0, p0, 0x3f

    .line 231
    .line 232
    aget-byte p0, v1, p0

    .line 233
    .line 234
    aput-byte p0, v3, v4

    .line 235
    .line 236
    add-int/lit8 v6, v6, 0x3

    .line 237
    .line 238
    aput-byte v2, v3, v7

    .line 239
    .line 240
    aput-byte v2, v3, v6

    .line 241
    .line 242
    move v4, p1

    .line 243
    :cond_6
    :goto_4
    if-ne v4, v0, :cond_7

    .line 244
    .line 245
    new-instance p0, Ljava/lang/String;

    .line 246
    .line 247
    sget-object p1, Lr00;->c:Ljava/nio/charset/Charset;

    .line 248
    .line 249
    invoke-direct {p0, v3, p1}, Ljava/lang/String;-><init>([BLjava/nio/charset/Charset;)V

    .line 250
    .line 251
    .line 252
    return-object p0

    .line 253
    :cond_7
    const-string p0, "Check failed."

    .line 254
    .line 255
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 256
    .line 257
    .line 258
    return-object v5

    .line 259
    :cond_8
    const-string p0, "The destination array does not have enough capacity, destination offset: 0, destination size: "

    .line 260
    .line 261
    const-string p1, ", capacity needed: "

    .line 262
    .line 263
    invoke-static {v1, v4, p0, p1}, Lc70;->g(IILjava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 264
    .line 265
    .line 266
    move-result-object p0

    .line 267
    invoke-static {p0}, Lyt2;->f(Ljava/lang/String;)V

    .line 268
    .line 269
    .line 270
    return-object v5

    .line 271
    :cond_9
    const-string p0, "destination offset: 0, destination size: "

    .line 272
    .line 273
    invoke-static {v1, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 274
    .line 275
    .line 276
    move-result-object p0

    .line 277
    invoke-static {p0}, Lyt2;->f(Ljava/lang/String;)V

    .line 278
    .line 279
    .line 280
    return-object v5
.end method

.method public thumbhashFromBase64String(Ljava/lang/String;)Lcom/margelo/nitro/core/ArrayBuffer;
    .locals 20

    .line 1
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lzg;->e:Lxg;

    .line 5
    .line 6
    invoke-virtual/range {p1 .. p1}, Ljava/lang/String;->length()I

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual/range {p1 .. p1}, Ljava/lang/String;->length()I

    .line 14
    .line 15
    .line 16
    move-result v2

    .line 17
    const/4 v3, 0x0

    .line 18
    invoke-static {v3, v1, v2}, Lpj3;->a(III)V

    .line 19
    .line 20
    .line 21
    move-object/from16 v2, p1

    .line 22
    .line 23
    invoke-virtual {v2, v3, v1}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v1

    .line 27
    sget-object v2, Lr00;->c:Ljava/nio/charset/Charset;

    .line 28
    .line 29
    invoke-virtual {v1, v2}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 30
    .line 31
    .line 32
    move-result-object v1

    .line 33
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 34
    .line 35
    .line 36
    array-length v2, v1

    .line 37
    iget-boolean v4, v0, Lzg;->b:Z

    .line 38
    .line 39
    array-length v5, v1

    .line 40
    invoke-static {v3, v2, v5}, Lpj3;->a(III)V

    .line 41
    .line 42
    .line 43
    const/4 v6, 0x1

    .line 44
    const/16 v7, 0x3d

    .line 45
    .line 46
    const/4 v8, -0x2

    .line 47
    if-nez v2, :cond_0

    .line 48
    .line 49
    move v9, v3

    .line 50
    goto :goto_2

    .line 51
    :cond_0
    if-eq v2, v6, :cond_19

    .line 52
    .line 53
    if-eqz v4, :cond_3

    .line 54
    .line 55
    move v10, v2

    .line 56
    move v9, v3

    .line 57
    :goto_0
    if-ge v9, v2, :cond_5

    .line 58
    .line 59
    aget-byte v11, v1, v9

    .line 60
    .line 61
    and-int/lit16 v11, v11, 0xff

    .line 62
    .line 63
    sget-object v12, Lah;->b:[I

    .line 64
    .line 65
    aget v11, v12, v11

    .line 66
    .line 67
    if-gez v11, :cond_2

    .line 68
    .line 69
    if-ne v11, v8, :cond_1

    .line 70
    .line 71
    sub-int v9, v2, v9

    .line 72
    .line 73
    sub-int/2addr v10, v9

    .line 74
    goto :goto_1

    .line 75
    :cond_1
    add-int/lit8 v10, v10, -0x1

    .line 76
    .line 77
    :cond_2
    add-int/lit8 v9, v9, 0x1

    .line 78
    .line 79
    goto :goto_0

    .line 80
    :cond_3
    add-int/lit8 v9, v2, -0x1

    .line 81
    .line 82
    aget-byte v9, v1, v9

    .line 83
    .line 84
    if-ne v9, v7, :cond_4

    .line 85
    .line 86
    add-int/lit8 v10, v2, -0x1

    .line 87
    .line 88
    add-int/lit8 v9, v2, -0x2

    .line 89
    .line 90
    aget-byte v9, v1, v9

    .line 91
    .line 92
    if-ne v9, v7, :cond_5

    .line 93
    .line 94
    add-int/lit8 v10, v2, -0x2

    .line 95
    .line 96
    goto :goto_1

    .line 97
    :cond_4
    move v10, v2

    .line 98
    :cond_5
    :goto_1
    int-to-long v9, v10

    .line 99
    const-wide/16 v11, 0x6

    .line 100
    .line 101
    mul-long/2addr v9, v11

    .line 102
    const-wide/16 v11, 0x8

    .line 103
    .line 104
    div-long/2addr v9, v11

    .line 105
    long-to-int v9, v9

    .line 106
    :goto_2
    new-array v10, v9, [B

    .line 107
    .line 108
    iget-boolean v0, v0, Lzg;->a:Z

    .line 109
    .line 110
    if-eqz v0, :cond_6

    .line 111
    .line 112
    sget-object v0, Lah;->d:[I

    .line 113
    .line 114
    goto :goto_3

    .line 115
    :cond_6
    sget-object v0, Lah;->b:[I

    .line 116
    .line 117
    :goto_3
    const/4 v11, -0x8

    .line 118
    move v12, v3

    .line 119
    move v14, v12

    .line 120
    move v15, v14

    .line 121
    move v13, v11

    .line 122
    :goto_4
    const/16 p1, 0x0

    .line 123
    .line 124
    const-string v5, ") at index "

    .line 125
    .line 126
    move/from16 v16, v6

    .line 127
    .line 128
    const-string v6, "\'("

    .line 129
    .line 130
    if-ge v12, v2, :cond_12

    .line 131
    .line 132
    if-ne v13, v11, :cond_7

    .line 133
    .line 134
    const/16 v17, 0x8

    .line 135
    .line 136
    add-int/lit8 v7, v12, 0x3

    .line 137
    .line 138
    if-ge v7, v2, :cond_8

    .line 139
    .line 140
    add-int/lit8 v18, v12, 0x1

    .line 141
    .line 142
    aget-byte v3, v1, v12

    .line 143
    .line 144
    and-int/lit16 v3, v3, 0xff

    .line 145
    .line 146
    aget v3, v0, v3

    .line 147
    .line 148
    add-int/lit8 v19, v12, 0x2

    .line 149
    .line 150
    aget-byte v11, v1, v18

    .line 151
    .line 152
    and-int/lit16 v11, v11, 0xff

    .line 153
    .line 154
    aget v11, v0, v11

    .line 155
    .line 156
    aget-byte v8, v1, v19

    .line 157
    .line 158
    and-int/lit16 v8, v8, 0xff

    .line 159
    .line 160
    aget v8, v0, v8

    .line 161
    .line 162
    add-int/lit8 v19, v12, 0x4

    .line 163
    .line 164
    aget-byte v7, v1, v7

    .line 165
    .line 166
    and-int/lit16 v7, v7, 0xff

    .line 167
    .line 168
    aget v7, v0, v7

    .line 169
    .line 170
    shl-int/lit8 v3, v3, 0x12

    .line 171
    .line 172
    shl-int/lit8 v11, v11, 0xc

    .line 173
    .line 174
    or-int/2addr v3, v11

    .line 175
    shl-int/lit8 v8, v8, 0x6

    .line 176
    .line 177
    or-int/2addr v3, v8

    .line 178
    or-int/2addr v3, v7

    .line 179
    if-ltz v3, :cond_8

    .line 180
    .line 181
    add-int/lit8 v5, v15, 0x1

    .line 182
    .line 183
    shr-int/lit8 v6, v3, 0x10

    .line 184
    .line 185
    int-to-byte v6, v6

    .line 186
    aput-byte v6, v10, v15

    .line 187
    .line 188
    add-int/lit8 v6, v15, 0x2

    .line 189
    .line 190
    shr-int/lit8 v7, v3, 0x8

    .line 191
    .line 192
    int-to-byte v7, v7

    .line 193
    aput-byte v7, v10, v5

    .line 194
    .line 195
    add-int/lit8 v15, v15, 0x3

    .line 196
    .line 197
    int-to-byte v3, v3

    .line 198
    aput-byte v3, v10, v6

    .line 199
    .line 200
    move/from16 v6, v16

    .line 201
    .line 202
    move/from16 v12, v19

    .line 203
    .line 204
    :goto_5
    const/4 v8, -0x2

    .line 205
    const/4 v11, -0x8

    .line 206
    goto :goto_4

    .line 207
    :cond_7
    const/16 v17, 0x8

    .line 208
    .line 209
    :cond_8
    aget-byte v3, v1, v12

    .line 210
    .line 211
    and-int/lit16 v3, v3, 0xff

    .line 212
    .line 213
    aget v7, v0, v3

    .line 214
    .line 215
    if-gez v7, :cond_10

    .line 216
    .line 217
    const/4 v8, -0x2

    .line 218
    if-ne v7, v8, :cond_e

    .line 219
    .line 220
    const/4 v7, -0x8

    .line 221
    if-eq v13, v7, :cond_d

    .line 222
    .line 223
    const/4 v0, -0x6

    .line 224
    if-eq v13, v0, :cond_c

    .line 225
    .line 226
    const/4 v0, -0x4

    .line 227
    if-eq v13, v0, :cond_9

    .line 228
    .line 229
    if-eq v13, v8, :cond_c

    .line 230
    .line 231
    const-string v0, "Unreachable"

    .line 232
    .line 233
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 234
    .line 235
    .line 236
    return-object p1

    .line 237
    :cond_9
    add-int/lit8 v12, v12, 0x1

    .line 238
    .line 239
    if-eqz v4, :cond_a

    .line 240
    .line 241
    :goto_6
    if-ge v12, v2, :cond_a

    .line 242
    .line 243
    aget-byte v0, v1, v12

    .line 244
    .line 245
    and-int/lit16 v0, v0, 0xff

    .line 246
    .line 247
    sget-object v3, Lah;->b:[I

    .line 248
    .line 249
    aget v0, v3, v0

    .line 250
    .line 251
    const/4 v3, -0x1

    .line 252
    if-ne v0, v3, :cond_a

    .line 253
    .line 254
    add-int/lit8 v12, v12, 0x1

    .line 255
    .line 256
    goto :goto_6

    .line 257
    :cond_a
    if-eq v12, v2, :cond_b

    .line 258
    .line 259
    aget-byte v0, v1, v12

    .line 260
    .line 261
    const/16 v8, 0x3d

    .line 262
    .line 263
    if-ne v0, v8, :cond_b

    .line 264
    .line 265
    add-int/lit8 v12, v12, 0x1

    .line 266
    .line 267
    goto :goto_7

    .line 268
    :cond_b
    const-string v0, "Missing one pad character at index "

    .line 269
    .line 270
    invoke-static {v12, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 271
    .line 272
    .line 273
    move-result-object v0

    .line 274
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 275
    .line 276
    .line 277
    return-object p1

    .line 278
    :cond_c
    add-int/lit8 v12, v12, 0x1

    .line 279
    .line 280
    :goto_7
    move/from16 v3, v16

    .line 281
    .line 282
    const/4 v8, -0x2

    .line 283
    goto :goto_9

    .line 284
    :cond_d
    const-string v0, "Redundant pad character at index "

    .line 285
    .line 286
    invoke-static {v12, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 287
    .line 288
    .line 289
    move-result-object v0

    .line 290
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 291
    .line 292
    .line 293
    return-object p1

    .line 294
    :cond_e
    if-eqz v4, :cond_f

    .line 295
    .line 296
    add-int/lit8 v12, v12, 0x1

    .line 297
    .line 298
    :goto_8
    move/from16 v6, v16

    .line 299
    .line 300
    goto :goto_5

    .line 301
    :cond_f
    new-instance v0, Ljava/lang/IllegalArgumentException;

    .line 302
    .line 303
    int-to-char v1, v3

    .line 304
    invoke-static/range {v17 .. v17}, Lcy3;->a(I)V

    .line 305
    .line 306
    .line 307
    move/from16 v2, v17

    .line 308
    .line 309
    invoke-static {v3, v2}, Ljava/lang/Integer;->toString(II)Ljava/lang/String;

    .line 310
    .line 311
    .line 312
    move-result-object v2

    .line 313
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 314
    .line 315
    .line 316
    new-instance v3, Ljava/lang/StringBuilder;

    .line 317
    .line 318
    const-string v4, "Invalid symbol \'"

    .line 319
    .line 320
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 321
    .line 322
    .line 323
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 324
    .line 325
    .line 326
    invoke-virtual {v3, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 327
    .line 328
    .line 329
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 330
    .line 331
    .line 332
    invoke-virtual {v3, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 333
    .line 334
    .line 335
    invoke-virtual {v3, v12}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 336
    .line 337
    .line 338
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 339
    .line 340
    .line 341
    move-result-object v1

    .line 342
    invoke-direct {v0, v1}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 343
    .line 344
    .line 345
    throw v0

    .line 346
    :cond_10
    add-int/lit8 v12, v12, 0x1

    .line 347
    .line 348
    shl-int/lit8 v14, v14, 0x6

    .line 349
    .line 350
    or-int/2addr v14, v7

    .line 351
    add-int/lit8 v7, v13, 0x6

    .line 352
    .line 353
    if-ltz v7, :cond_11

    .line 354
    .line 355
    add-int/lit8 v3, v15, 0x1

    .line 356
    .line 357
    ushr-int v5, v14, v7

    .line 358
    .line 359
    int-to-byte v5, v5

    .line 360
    aput-byte v5, v10, v15

    .line 361
    .line 362
    shl-int v6, v16, v7

    .line 363
    .line 364
    add-int/lit8 v6, v6, -0x1

    .line 365
    .line 366
    and-int/2addr v14, v6

    .line 367
    add-int/lit8 v13, v13, -0x2

    .line 368
    .line 369
    move v15, v3

    .line 370
    goto :goto_8

    .line 371
    :cond_11
    move v13, v7

    .line 372
    goto :goto_8

    .line 373
    :cond_12
    const/4 v3, 0x0

    .line 374
    :goto_9
    if-eq v13, v8, :cond_18

    .line 375
    .line 376
    const/4 v7, -0x8

    .line 377
    if-eq v13, v7, :cond_13

    .line 378
    .line 379
    if-nez v3, :cond_13

    .line 380
    .line 381
    const-string v0, "The padding option is set to PRESENT, but the input is not properly padded"

    .line 382
    .line 383
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 384
    .line 385
    .line 386
    return-object p1

    .line 387
    :cond_13
    if-nez v14, :cond_17

    .line 388
    .line 389
    if-eqz v4, :cond_14

    .line 390
    .line 391
    :goto_a
    if-ge v12, v2, :cond_14

    .line 392
    .line 393
    aget-byte v0, v1, v12

    .line 394
    .line 395
    and-int/lit16 v0, v0, 0xff

    .line 396
    .line 397
    sget-object v3, Lah;->b:[I

    .line 398
    .line 399
    aget v0, v3, v0

    .line 400
    .line 401
    const/4 v3, -0x1

    .line 402
    if-ne v0, v3, :cond_14

    .line 403
    .line 404
    add-int/lit8 v12, v12, 0x1

    .line 405
    .line 406
    goto :goto_a

    .line 407
    :cond_14
    if-lt v12, v2, :cond_16

    .line 408
    .line 409
    if-ne v15, v9, :cond_15

    .line 410
    .line 411
    sget-object v0, Lcom/margelo/nitro/core/ArrayBuffer;->Companion:Loa;

    .line 412
    .line 413
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 414
    .line 415
    .line 416
    invoke-static {v9}, Ljava/nio/ByteBuffer;->allocateDirect(I)Ljava/nio/ByteBuffer;

    .line 417
    .line 418
    .line 419
    move-result-object v1

    .line 420
    invoke-virtual {v1, v10}, Ljava/nio/ByteBuffer;->put([B)Ljava/nio/ByteBuffer;

    .line 421
    .line 422
    .line 423
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 424
    .line 425
    .line 426
    invoke-static {v1}, Loa;->b(Ljava/nio/ByteBuffer;)Lcom/margelo/nitro/core/ArrayBuffer;

    .line 427
    .line 428
    .line 429
    move-result-object v0

    .line 430
    return-object v0

    .line 431
    :cond_15
    const-string v0, "Check failed."

    .line 432
    .line 433
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 434
    .line 435
    .line 436
    return-object p1

    .line 437
    :cond_16
    aget-byte v0, v1, v12

    .line 438
    .line 439
    and-int/lit16 v0, v0, 0xff

    .line 440
    .line 441
    new-instance v1, Ljava/lang/StringBuilder;

    .line 442
    .line 443
    const-string v2, "Symbol \'"

    .line 444
    .line 445
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 446
    .line 447
    .line 448
    int-to-char v2, v0

    .line 449
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 450
    .line 451
    .line 452
    invoke-virtual {v1, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 453
    .line 454
    .line 455
    const/16 v2, 0x8

    .line 456
    .line 457
    invoke-static {v2}, Lcy3;->a(I)V

    .line 458
    .line 459
    .line 460
    invoke-static {v0, v2}, Ljava/lang/Integer;->toString(II)Ljava/lang/String;

    .line 461
    .line 462
    .line 463
    move-result-object v0

    .line 464
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 465
    .line 466
    .line 467
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 468
    .line 469
    .line 470
    invoke-virtual {v1, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 471
    .line 472
    .line 473
    add-int/lit8 v12, v12, -0x1

    .line 474
    .line 475
    const-string v0, " is prohibited after the pad character"

    .line 476
    .line 477
    invoke-static {v1, v12, v0}, Les2;->l(Ljava/lang/StringBuilder;ILjava/lang/String;)Ljava/lang/String;

    .line 478
    .line 479
    .line 480
    move-result-object v0

    .line 481
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 482
    .line 483
    .line 484
    return-object p1

    .line 485
    :cond_17
    const-string v0, "The pad bits must be zeros"

    .line 486
    .line 487
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 488
    .line 489
    .line 490
    return-object p1

    .line 491
    :cond_18
    const-string v0, "The last unit of input does not have enough bits"

    .line 492
    .line 493
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 494
    .line 495
    .line 496
    return-object p1

    .line 497
    :cond_19
    const/16 p1, 0x0

    .line 498
    .line 499
    const-string v0, "Input should have at least 2 symbols for Base64 decoding, startIndex: 0, endIndex: "

    .line 500
    .line 501
    invoke-static {v2, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 502
    .line 503
    .line 504
    move-result-object v0

    .line 505
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 506
    .line 507
    .line 508
    return-object p1
.end method
