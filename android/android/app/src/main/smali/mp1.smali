.class public final Lmp1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcs1;


# instance fields
.field public final a:Ljava/lang/String;

.field public final b:[B

.field public final c:B


# direct methods
.method public constructor <init>(Ljava/lang/String;[BI)V
    .locals 5

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/String;->hashCode()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    const/4 v1, 0x4

    .line 9
    const/4 v2, 0x0

    .line 10
    const/4 v3, 0x1

    .line 11
    const/4 v4, -0x1

    .line 12
    sparse-switch v0, :sswitch_data_0

    .line 13
    .line 14
    .line 15
    goto :goto_0

    .line 16
    :sswitch_0
    const-string v0, "auxiliary.tracks.map"

    .line 17
    .line 18
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    if-eqz v0, :cond_0

    .line 23
    .line 24
    move v4, v1

    .line 25
    goto :goto_0

    .line 26
    :sswitch_1
    const-string v0, "auxiliary.tracks.offset"

    .line 27
    .line 28
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    move-result v0

    .line 32
    if-eqz v0, :cond_0

    .line 33
    .line 34
    const/4 v4, 0x3

    .line 35
    goto :goto_0

    .line 36
    :sswitch_2
    const-string v0, "auxiliary.tracks.length"

    .line 37
    .line 38
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 39
    .line 40
    .line 41
    move-result v0

    .line 42
    if-eqz v0, :cond_0

    .line 43
    .line 44
    const/4 v4, 0x2

    .line 45
    goto :goto_0

    .line 46
    :sswitch_3
    const-string v0, "auxiliary.tracks.interleaved"

    .line 47
    .line 48
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 49
    .line 50
    .line 51
    move-result v0

    .line 52
    if-eqz v0, :cond_0

    .line 53
    .line 54
    move v4, v3

    .line 55
    goto :goto_0

    .line 56
    :sswitch_4
    const-string v0, "com.android.capture.fps"

    .line 57
    .line 58
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 59
    .line 60
    .line 61
    move-result v0

    .line 62
    if-eqz v0, :cond_0

    .line 63
    .line 64
    move v4, v2

    .line 65
    :cond_0
    :goto_0
    packed-switch v4, :pswitch_data_0

    .line 66
    .line 67
    .line 68
    goto :goto_1

    .line 69
    :pswitch_0
    if-nez p3, :cond_1

    .line 70
    .line 71
    move v2, v3

    .line 72
    :cond_1
    invoke-static {v2}, Lpv3;->c(Z)V

    .line 73
    .line 74
    .line 75
    goto :goto_1

    .line 76
    :pswitch_1
    const/16 v0, 0x4e

    .line 77
    .line 78
    if-ne p3, v0, :cond_2

    .line 79
    .line 80
    array-length v0, p2

    .line 81
    const/16 v1, 0x8

    .line 82
    .line 83
    if-ne v0, v1, :cond_2

    .line 84
    .line 85
    move v2, v3

    .line 86
    :cond_2
    invoke-static {v2}, Lpv3;->c(Z)V

    .line 87
    .line 88
    .line 89
    goto :goto_1

    .line 90
    :pswitch_2
    const/16 v0, 0x4b

    .line 91
    .line 92
    if-ne p3, v0, :cond_4

    .line 93
    .line 94
    array-length v0, p2

    .line 95
    if-ne v0, v3, :cond_4

    .line 96
    .line 97
    aget-byte v0, p2, v2

    .line 98
    .line 99
    if-eqz v0, :cond_3

    .line 100
    .line 101
    if-ne v0, v3, :cond_4

    .line 102
    .line 103
    :cond_3
    move v2, v3

    .line 104
    :cond_4
    invoke-static {v2}, Lpv3;->c(Z)V

    .line 105
    .line 106
    .line 107
    goto :goto_1

    .line 108
    :pswitch_3
    const/16 v0, 0x17

    .line 109
    .line 110
    if-ne p3, v0, :cond_5

    .line 111
    .line 112
    array-length v0, p2

    .line 113
    if-ne v0, v1, :cond_5

    .line 114
    .line 115
    move v2, v3

    .line 116
    :cond_5
    invoke-static {v2}, Lpv3;->c(Z)V

    .line 117
    .line 118
    .line 119
    :goto_1
    iput-object p1, p0, Lmp1;->a:Ljava/lang/String;

    .line 120
    .line 121
    iput-object p2, p0, Lmp1;->b:[B

    .line 122
    .line 123
    iput-byte p3, p0, Lmp1;->c:B

    .line 124
    .line 125
    return-void

    .line 126
    nop

    .line 127
    :sswitch_data_0
    .sparse-switch
        -0x7438daab -> :sswitch_4
        -0x100eb5d5 -> :sswitch_3
        0x3c4d37e4 -> :sswitch_2
        0x41766191 -> :sswitch_1
        0x7755f91e -> :sswitch_0
    .end sparse-switch

    .line 128
    .line 129
    .line 130
    .line 131
    .line 132
    .line 133
    .line 134
    .line 135
    .line 136
    .line 137
    .line 138
    .line 139
    .line 140
    .line 141
    .line 142
    .line 143
    .line 144
    .line 145
    .line 146
    .line 147
    .line 148
    .line 149
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method


# virtual methods
.method public final equals(Ljava/lang/Object;)Z
    .locals 2

    .line 1
    if-eq p0, p1, :cond_0

    .line 2
    .line 3
    if-eqz p1, :cond_1

    .line 4
    .line 5
    const-class v0, Lmp1;

    .line 6
    .line 7
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    if-ne v0, v1, :cond_1

    .line 12
    .line 13
    check-cast p1, Lmp1;

    .line 14
    .line 15
    iget-object v0, p0, Lmp1;->a:Ljava/lang/String;

    .line 16
    .line 17
    iget-object v1, p1, Lmp1;->a:Ljava/lang/String;

    .line 18
    .line 19
    invoke-virtual {v0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    if-eqz v0, :cond_1

    .line 24
    .line 25
    iget-object v0, p0, Lmp1;->b:[B

    .line 26
    .line 27
    iget-object v1, p1, Lmp1;->b:[B

    .line 28
    .line 29
    invoke-static {v0, v1}, Ljava/util/Arrays;->equals([B[B)Z

    .line 30
    .line 31
    .line 32
    move-result v0

    .line 33
    if-eqz v0, :cond_1

    .line 34
    .line 35
    iget-byte p0, p0, Lmp1;->c:B

    .line 36
    .line 37
    iget-byte p1, p1, Lmp1;->c:B

    .line 38
    .line 39
    if-ne p0, p1, :cond_1

    .line 40
    .line 41
    :cond_0
    const/4 p0, 0x1

    .line 42
    return p0

    .line 43
    :cond_1
    const/4 p0, 0x0

    .line 44
    return p0
.end method

.method public final hashCode()I
    .locals 3

    .line 1
    iget-object v0, p0, Lmp1;->a:Ljava/lang/String;

    .line 2
    .line 3
    const/16 v1, 0x1f

    .line 4
    .line 5
    const/16 v2, 0x20f

    .line 6
    .line 7
    invoke-static {v2, v1, v0}, Lo50;->f(IILjava/lang/String;)I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    iget-object v1, p0, Lmp1;->b:[B

    .line 12
    .line 13
    invoke-static {v1}, Ljava/util/Arrays;->hashCode([B)I

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    add-int/2addr v1, v0

    .line 18
    mul-int/lit16 v1, v1, 0x3c1

    .line 19
    .line 20
    iget-byte p0, p0, Lmp1;->c:B

    .line 21
    .line 22
    add-int/2addr v1, p0

    .line 23
    return v1
.end method

.method public final toString()Ljava/lang/String;
    .locals 14

    .line 1
    iget-byte v0, p0, Lmp1;->c:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x0

    .line 5
    const/4 v3, 0x1

    .line 6
    if-eqz v0, :cond_5

    .line 7
    .line 8
    if-eq v0, v3, :cond_4

    .line 9
    .line 10
    const/16 v4, 0x17

    .line 11
    .line 12
    if-eq v0, v4, :cond_3

    .line 13
    .line 14
    const/16 v4, 0x43

    .line 15
    .line 16
    if-eq v0, v4, :cond_2

    .line 17
    .line 18
    const/16 v4, 0x4b

    .line 19
    .line 20
    if-eq v0, v4, :cond_1

    .line 21
    .line 22
    const/16 v4, 0x4e

    .line 23
    .line 24
    if-ne v0, v4, :cond_a

    .line 25
    .line 26
    new-instance v0, Ll12;

    .line 27
    .line 28
    iget-object v2, p0, Lmp1;->b:[B

    .line 29
    .line 30
    invoke-direct {v0, v2}, Ll12;-><init>([B)V

    .line 31
    .line 32
    .line 33
    const/16 v3, 0x8

    .line 34
    .line 35
    invoke-virtual {v0, v3}, Ll12;->a(I)V

    .line 36
    .line 37
    .line 38
    iget v4, v0, Ll12;->b:I

    .line 39
    .line 40
    add-int/lit8 v5, v4, 0x1

    .line 41
    .line 42
    iput v5, v0, Ll12;->b:I

    .line 43
    .line 44
    aget-byte v6, v2, v4

    .line 45
    .line 46
    int-to-long v6, v6

    .line 47
    const-wide/16 v8, 0xff

    .line 48
    .line 49
    and-long/2addr v6, v8

    .line 50
    const/16 v10, 0x38

    .line 51
    .line 52
    shl-long/2addr v6, v10

    .line 53
    add-int/lit8 v10, v4, 0x2

    .line 54
    .line 55
    iput v10, v0, Ll12;->b:I

    .line 56
    .line 57
    aget-byte v5, v2, v5

    .line 58
    .line 59
    int-to-long v11, v5

    .line 60
    and-long/2addr v11, v8

    .line 61
    const/16 v5, 0x30

    .line 62
    .line 63
    shl-long/2addr v11, v5

    .line 64
    or-long/2addr v6, v11

    .line 65
    add-int/lit8 v5, v4, 0x3

    .line 66
    .line 67
    iput v5, v0, Ll12;->b:I

    .line 68
    .line 69
    aget-byte v10, v2, v10

    .line 70
    .line 71
    int-to-long v10, v10

    .line 72
    and-long/2addr v10, v8

    .line 73
    const/16 v12, 0x28

    .line 74
    .line 75
    shl-long/2addr v10, v12

    .line 76
    or-long/2addr v6, v10

    .line 77
    add-int/lit8 v10, v4, 0x4

    .line 78
    .line 79
    iput v10, v0, Ll12;->b:I

    .line 80
    .line 81
    aget-byte v5, v2, v5

    .line 82
    .line 83
    int-to-long v11, v5

    .line 84
    and-long/2addr v11, v8

    .line 85
    const/16 v5, 0x20

    .line 86
    .line 87
    shl-long/2addr v11, v5

    .line 88
    or-long/2addr v6, v11

    .line 89
    add-int/lit8 v5, v4, 0x5

    .line 90
    .line 91
    iput v5, v0, Ll12;->b:I

    .line 92
    .line 93
    aget-byte v10, v2, v10

    .line 94
    .line 95
    int-to-long v10, v10

    .line 96
    and-long/2addr v10, v8

    .line 97
    const/16 v12, 0x18

    .line 98
    .line 99
    shl-long/2addr v10, v12

    .line 100
    or-long/2addr v6, v10

    .line 101
    add-int/lit8 v10, v4, 0x6

    .line 102
    .line 103
    iput v10, v0, Ll12;->b:I

    .line 104
    .line 105
    aget-byte v5, v2, v5

    .line 106
    .line 107
    int-to-long v11, v5

    .line 108
    and-long/2addr v11, v8

    .line 109
    const/16 v5, 0x10

    .line 110
    .line 111
    shl-long/2addr v11, v5

    .line 112
    or-long/2addr v6, v11

    .line 113
    add-int/lit8 v5, v4, 0x7

    .line 114
    .line 115
    iput v5, v0, Ll12;->b:I

    .line 116
    .line 117
    aget-byte v10, v2, v10

    .line 118
    .line 119
    int-to-long v10, v10

    .line 120
    and-long/2addr v10, v8

    .line 121
    shl-long/2addr v10, v3

    .line 122
    or-long/2addr v6, v10

    .line 123
    add-int/2addr v4, v3

    .line 124
    iput v4, v0, Ll12;->b:I

    .line 125
    .line 126
    aget-byte v0, v2, v5

    .line 127
    .line 128
    int-to-long v2, v0

    .line 129
    and-long/2addr v2, v8

    .line 130
    or-long/2addr v6, v2

    .line 131
    const-wide/16 v2, 0x0

    .line 132
    .line 133
    cmp-long v0, v6, v2

    .line 134
    .line 135
    if-ltz v0, :cond_0

    .line 136
    .line 137
    invoke-static {v6, v7}, Ljava/lang/String;->valueOf(J)Ljava/lang/String;

    .line 138
    .line 139
    .line 140
    move-result-object v0

    .line 141
    goto/16 :goto_d

    .line 142
    .line 143
    :cond_0
    const-string p0, "Top bit not zero: "

    .line 144
    .line 145
    invoke-static {p0, v6, v7}, Lo50;->m(Ljava/lang/String;J)Ljava/lang/String;

    .line 146
    .line 147
    .line 148
    move-result-object p0

    .line 149
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 150
    .line 151
    .line 152
    return-object v1

    .line 153
    :cond_1
    iget-object v0, p0, Lmp1;->b:[B

    .line 154
    .line 155
    aget-byte v0, v0, v2

    .line 156
    .line 157
    and-int/lit16 v0, v0, 0xff

    .line 158
    .line 159
    invoke-static {v0}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 160
    .line 161
    .line 162
    move-result-object v0

    .line 163
    goto/16 :goto_d

    .line 164
    .line 165
    :cond_2
    iget-object v0, p0, Lmp1;->b:[B

    .line 166
    .line 167
    invoke-static {v0}, Lwh3;->a([B)I

    .line 168
    .line 169
    .line 170
    move-result v0

    .line 171
    invoke-static {v0}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 172
    .line 173
    .line 174
    move-result-object v0

    .line 175
    goto/16 :goto_d

    .line 176
    .line 177
    :cond_3
    iget-object v0, p0, Lmp1;->b:[B

    .line 178
    .line 179
    invoke-static {v0}, Lwh3;->a([B)I

    .line 180
    .line 181
    .line 182
    move-result v0

    .line 183
    invoke-static {v0}, Ljava/lang/Float;->intBitsToFloat(I)F

    .line 184
    .line 185
    .line 186
    move-result v0

    .line 187
    invoke-static {v0}, Ljava/lang/String;->valueOf(F)Ljava/lang/String;

    .line 188
    .line 189
    .line 190
    move-result-object v0

    .line 191
    goto/16 :goto_d

    .line 192
    .line 193
    :cond_4
    iget-object v0, p0, Lmp1;->b:[B

    .line 194
    .line 195
    sget-object v1, Li43;->a:Ljava/util/HashMap;

    .line 196
    .line 197
    new-instance v1, Ljava/lang/String;

    .line 198
    .line 199
    sget-object v2, Ljava/nio/charset/StandardCharsets;->UTF_8:Ljava/nio/charset/Charset;

    .line 200
    .line 201
    invoke-direct {v1, v0, v2}, Ljava/lang/String;-><init>([BLjava/nio/charset/Charset;)V

    .line 202
    .line 203
    .line 204
    move-object v0, v1

    .line 205
    goto/16 :goto_d

    .line 206
    .line 207
    :cond_5
    iget-object v0, p0, Lmp1;->a:Ljava/lang/String;

    .line 208
    .line 209
    const-string v4, "auxiliary.tracks.map"

    .line 210
    .line 211
    invoke-virtual {v0, v4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 212
    .line 213
    .line 214
    move-result v0

    .line 215
    if-eqz v0, :cond_a

    .line 216
    .line 217
    iget-object v0, p0, Lmp1;->a:Ljava/lang/String;

    .line 218
    .line 219
    invoke-virtual {v0, v4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 220
    .line 221
    .line 222
    move-result v0

    .line 223
    const-string v4, "Metadata is not an auxiliary tracks map"

    .line 224
    .line 225
    invoke-static {v4, v0}, Lpv3;->h(Ljava/lang/String;Z)V

    .line 226
    .line 227
    .line 228
    iget-object v0, p0, Lmp1;->b:[B

    .line 229
    .line 230
    aget-byte v3, v0, v3

    .line 231
    .line 232
    new-instance v4, Ljava/util/ArrayList;

    .line 233
    .line 234
    invoke-direct {v4}, Ljava/util/ArrayList;-><init>()V

    .line 235
    .line 236
    .line 237
    :goto_0
    if-ge v2, v3, :cond_6

    .line 238
    .line 239
    add-int/lit8 v5, v2, 0x2

    .line 240
    .line 241
    aget-byte v5, v0, v5

    .line 242
    .line 243
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 244
    .line 245
    .line 246
    move-result-object v5

    .line 247
    invoke-virtual {v4, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 248
    .line 249
    .line 250
    add-int/lit8 v2, v2, 0x1

    .line 251
    .line 252
    goto :goto_0

    .line 253
    :cond_6
    new-instance v0, Ljava/lang/StringBuilder;

    .line 254
    .line 255
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 256
    .line 257
    .line 258
    const-string v2, "track types = "

    .line 259
    .line 260
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 261
    .line 262
    .line 263
    const/16 v2, 0x2c

    .line 264
    .line 265
    invoke-static {v2}, Ljava/lang/String;->valueOf(C)Ljava/lang/String;

    .line 266
    .line 267
    .line 268
    move-result-object v2

    .line 269
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 270
    .line 271
    .line 272
    invoke-virtual {v4}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 273
    .line 274
    .line 275
    move-result-object v3

    .line 276
    :try_start_0
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 277
    .line 278
    .line 279
    move-result v4

    .line 280
    if-eqz v4, :cond_9

    .line 281
    .line 282
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 283
    .line 284
    .line 285
    move-result-object v4

    .line 286
    invoke-static {v4}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 287
    .line 288
    .line 289
    instance-of v5, v4, Ljava/lang/CharSequence;

    .line 290
    .line 291
    if-eqz v5, :cond_7

    .line 292
    .line 293
    check-cast v4, Ljava/lang/CharSequence;

    .line 294
    .line 295
    goto :goto_1

    .line 296
    :cond_7
    invoke-virtual {v4}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 297
    .line 298
    .line 299
    move-result-object v4

    .line 300
    :goto_1
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/CharSequence;)Ljava/lang/Appendable;

    .line 301
    .line 302
    .line 303
    :goto_2
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 304
    .line 305
    .line 306
    move-result v4

    .line 307
    if-eqz v4, :cond_9

    .line 308
    .line 309
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/CharSequence;)Ljava/lang/Appendable;

    .line 310
    .line 311
    .line 312
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 313
    .line 314
    .line 315
    move-result-object v4

    .line 316
    invoke-static {v4}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 317
    .line 318
    .line 319
    instance-of v5, v4, Ljava/lang/CharSequence;

    .line 320
    .line 321
    if-eqz v5, :cond_8

    .line 322
    .line 323
    check-cast v4, Ljava/lang/CharSequence;

    .line 324
    .line 325
    goto :goto_3

    .line 326
    :cond_8
    invoke-virtual {v4}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 327
    .line 328
    .line 329
    move-result-object v4

    .line 330
    :goto_3
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/CharSequence;)Ljava/lang/Appendable;
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 331
    .line 332
    .line 333
    goto :goto_2

    .line 334
    :cond_9
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 335
    .line 336
    .line 337
    move-result-object v0

    .line 338
    goto/16 :goto_d

    .line 339
    .line 340
    :catch_0
    move-exception p0

    .line 341
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 342
    .line 343
    .line 344
    return-object v1

    .line 345
    :cond_a
    iget-object v0, p0, Lmp1;->b:[B

    .line 346
    .line 347
    sget-object v4, Li43;->a:Ljava/util/HashMap;

    .line 348
    .line 349
    sget-object v4, Lkh;->d:Lih;

    .line 350
    .line 351
    iget-object v5, v4, Lkh;->c:Lkh;

    .line 352
    .line 353
    if-nez v5, :cond_17

    .line 354
    .line 355
    iget-object v5, v4, Lkh;->a:Lhh;

    .line 356
    .line 357
    iget-object v6, v5, Lhh;->b:[C

    .line 358
    .line 359
    array-length v7, v6

    .line 360
    move v8, v2

    .line 361
    :goto_4
    if-ge v8, v7, :cond_15

    .line 362
    .line 363
    aget-char v9, v6, v8

    .line 364
    .line 365
    invoke-static {v9}, Lcv3;->b(C)Z

    .line 366
    .line 367
    .line 368
    move-result v9

    .line 369
    if-eqz v9, :cond_14

    .line 370
    .line 371
    array-length v7, v6

    .line 372
    move v8, v2

    .line 373
    :goto_5
    if-ge v8, v7, :cond_c

    .line 374
    .line 375
    aget-char v9, v6, v8

    .line 376
    .line 377
    const/16 v10, 0x61

    .line 378
    .line 379
    if-lt v9, v10, :cond_b

    .line 380
    .line 381
    const/16 v10, 0x7a

    .line 382
    .line 383
    if-gt v9, v10, :cond_b

    .line 384
    .line 385
    move v7, v3

    .line 386
    goto :goto_6

    .line 387
    :cond_b
    add-int/lit8 v8, v8, 0x1

    .line 388
    .line 389
    goto :goto_5

    .line 390
    :cond_c
    move v7, v2

    .line 391
    :goto_6
    xor-int/2addr v7, v3

    .line 392
    const-string v8, "Cannot call lowerCase() on a mixed-case alphabet"

    .line 393
    .line 394
    invoke-static {v8, v7}, Lpv3;->h(Ljava/lang/String;Z)V

    .line 395
    .line 396
    .line 397
    array-length v7, v6

    .line 398
    new-array v7, v7, [C

    .line 399
    .line 400
    move v8, v2

    .line 401
    :goto_7
    array-length v9, v6

    .line 402
    if-ge v8, v9, :cond_e

    .line 403
    .line 404
    aget-char v9, v6, v8

    .line 405
    .line 406
    invoke-static {v9}, Lcv3;->b(C)Z

    .line 407
    .line 408
    .line 409
    move-result v10

    .line 410
    if-eqz v10, :cond_d

    .line 411
    .line 412
    xor-int/lit8 v9, v9, 0x20

    .line 413
    .line 414
    int-to-char v9, v9

    .line 415
    :cond_d
    aput-char v9, v7, v8

    .line 416
    .line 417
    add-int/lit8 v8, v8, 0x1

    .line 418
    .line 419
    goto :goto_7

    .line 420
    :cond_e
    new-instance v6, Lhh;

    .line 421
    .line 422
    new-instance v8, Ljava/lang/StringBuilder;

    .line 423
    .line 424
    invoke-direct {v8}, Ljava/lang/StringBuilder;-><init>()V

    .line 425
    .line 426
    .line 427
    iget-object v9, v5, Lhh;->a:Ljava/lang/String;

    .line 428
    .line 429
    const-string v10, ".lowerCase()"

    .line 430
    .line 431
    invoke-static {v8, v9, v10}, Lc70;->n(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 432
    .line 433
    .line 434
    move-result-object v8

    .line 435
    invoke-direct {v6, v8, v7}, Lhh;-><init>(Ljava/lang/String;[C)V

    .line 436
    .line 437
    .line 438
    iget-boolean v5, v5, Lhh;->h:Z

    .line 439
    .line 440
    if-eqz v5, :cond_13

    .line 441
    .line 442
    iget-object v5, v6, Lhh;->g:[B

    .line 443
    .line 444
    iget-boolean v7, v6, Lhh;->h:Z

    .line 445
    .line 446
    if-nez v7, :cond_13

    .line 447
    .line 448
    array-length v7, v5

    .line 449
    invoke-static {v5, v7}, Ljava/util/Arrays;->copyOf([BI)[B

    .line 450
    .line 451
    .line 452
    move-result-object v7

    .line 453
    const/16 v8, 0x41

    .line 454
    .line 455
    :goto_8
    const/16 v9, 0x5a

    .line 456
    .line 457
    if-gt v8, v9, :cond_12

    .line 458
    .line 459
    or-int/lit8 v9, v8, 0x20

    .line 460
    .line 461
    aget-byte v10, v5, v8

    .line 462
    .line 463
    aget-byte v11, v5, v9

    .line 464
    .line 465
    const/4 v12, -0x1

    .line 466
    if-ne v10, v12, :cond_f

    .line 467
    .line 468
    aput-byte v11, v7, v8

    .line 469
    .line 470
    goto :goto_a

    .line 471
    :cond_f
    if-ne v11, v12, :cond_10

    .line 472
    .line 473
    move v11, v3

    .line 474
    goto :goto_9

    .line 475
    :cond_10
    move v11, v2

    .line 476
    :goto_9
    int-to-char v12, v8

    .line 477
    int-to-char v13, v9

    .line 478
    if-eqz v11, :cond_11

    .line 479
    .line 480
    aput-byte v10, v7, v9

    .line 481
    .line 482
    :goto_a
    add-int/lit8 v8, v8, 0x1

    .line 483
    .line 484
    goto :goto_8

    .line 485
    :cond_11
    invoke-static {v12}, Ljava/lang/Character;->valueOf(C)Ljava/lang/Character;

    .line 486
    .line 487
    .line 488
    move-result-object p0

    .line 489
    invoke-static {v13}, Ljava/lang/Character;->valueOf(C)Ljava/lang/Character;

    .line 490
    .line 491
    .line 492
    move-result-object v0

    .line 493
    filled-new-array {p0, v0}, [Ljava/lang/Object;

    .line 494
    .line 495
    .line 496
    move-result-object p0

    .line 497
    const-string v0, "Can\'t ignoreCase() since \'%s\' and \'%s\' encode different values"

    .line 498
    .line 499
    invoke-static {v0, p0}, Lay3;->a(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 500
    .line 501
    .line 502
    move-result-object p0

    .line 503
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 504
    .line 505
    .line 506
    return-object v1

    .line 507
    :cond_12
    new-instance v5, Lhh;

    .line 508
    .line 509
    new-instance v8, Ljava/lang/StringBuilder;

    .line 510
    .line 511
    invoke-direct {v8}, Ljava/lang/StringBuilder;-><init>()V

    .line 512
    .line 513
    .line 514
    iget-object v9, v6, Lhh;->a:Ljava/lang/String;

    .line 515
    .line 516
    const-string v10, ".ignoreCase()"

    .line 517
    .line 518
    invoke-static {v8, v9, v10}, Lc70;->n(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 519
    .line 520
    .line 521
    move-result-object v8

    .line 522
    iget-object v6, v6, Lhh;->b:[C

    .line 523
    .line 524
    invoke-direct {v5, v8, v6, v7, v3}, Lhh;-><init>(Ljava/lang/String;[C[BZ)V

    .line 525
    .line 526
    .line 527
    goto :goto_b

    .line 528
    :cond_13
    move-object v5, v6

    .line 529
    goto :goto_b

    .line 530
    :cond_14
    add-int/lit8 v8, v8, 0x1

    .line 531
    .line 532
    goto/16 :goto_4

    .line 533
    .line 534
    :cond_15
    :goto_b
    iget-object v3, v4, Lkh;->a:Lhh;

    .line 535
    .line 536
    if-ne v5, v3, :cond_16

    .line 537
    .line 538
    move-object v5, v4

    .line 539
    goto :goto_c

    .line 540
    :cond_16
    new-instance v3, Lih;

    .line 541
    .line 542
    invoke-direct {v3, v5}, Lih;-><init>(Lhh;)V

    .line 543
    .line 544
    .line 545
    move-object v5, v3

    .line 546
    :goto_c
    iput-object v5, v4, Lkh;->c:Lkh;

    .line 547
    .line 548
    :cond_17
    array-length v3, v0

    .line 549
    array-length v4, v0

    .line 550
    invoke-static {v2, v3, v4}, Lpv3;->g(III)V

    .line 551
    .line 552
    .line 553
    new-instance v2, Ljava/lang/StringBuilder;

    .line 554
    .line 555
    iget-object v4, v5, Lkh;->a:Lhh;

    .line 556
    .line 557
    iget v6, v4, Lhh;->e:I

    .line 558
    .line 559
    iget v4, v4, Lhh;->f:I

    .line 560
    .line 561
    sget-object v7, Ljava/math/RoundingMode;->CEILING:Ljava/math/RoundingMode;

    .line 562
    .line 563
    invoke-static {v3, v4}, Lmh3;->a(II)I

    .line 564
    .line 565
    .line 566
    move-result v4

    .line 567
    mul-int/2addr v4, v6

    .line 568
    invoke-direct {v2, v4}, Ljava/lang/StringBuilder;-><init>(I)V

    .line 569
    .line 570
    .line 571
    :try_start_1
    invoke-virtual {v5, v2, v0, v3}, Lkh;->b(Ljava/lang/StringBuilder;[BI)V
    :try_end_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_1

    .line 572
    .line 573
    .line 574
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 575
    .line 576
    .line 577
    move-result-object v0

    .line 578
    :goto_d
    new-instance v1, Ljava/lang/StringBuilder;

    .line 579
    .line 580
    const-string v2, "mdta: key="

    .line 581
    .line 582
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 583
    .line 584
    .line 585
    iget-object p0, p0, Lmp1;->a:Ljava/lang/String;

    .line 586
    .line 587
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 588
    .line 589
    .line 590
    const-string p0, ", value="

    .line 591
    .line 592
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 593
    .line 594
    .line 595
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 596
    .line 597
    .line 598
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 599
    .line 600
    .line 601
    move-result-object p0

    .line 602
    return-object p0

    .line 603
    :catch_1
    move-exception p0

    .line 604
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 605
    .line 606
    .line 607
    return-object v1
.end method
