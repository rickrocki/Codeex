.class public final Ld43;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic a:B


# direct methods
.method public synthetic constructor <init>(B)V
    .locals 0

    .line 1
    iput-byte p1, p0, Ld43;->a:B

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public static c(Ljava/lang/String;)Z
    .locals 1

    .line 1
    sget-object v0, Landroid/os/Build;->MANUFACTURER:Ljava/lang/String;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual {v0, p0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-nez v0, :cond_0

    .line 11
    .line 12
    sget-object v0, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 13
    .line 14
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    invoke-virtual {v0, p0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    if-nez p0, :cond_0

    .line 22
    .line 23
    const/4 p0, 0x0

    .line 24
    return p0

    .line 25
    :cond_0
    const/4 p0, 0x1

    .line 26
    return p0
.end method

.method public static d()Z
    .locals 5

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v1, 0x1f

    .line 4
    .line 5
    if-lt v0, v1, :cond_0

    .line 6
    .line 7
    const-string v0, "Spreadtrum"

    .line 8
    .line 9
    invoke-static {}, Lpe0;->s()Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    invoke-virtual {v0, v1}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-nez v0, :cond_2

    .line 18
    .line 19
    :cond_0
    sget-object v0, Landroid/os/Build;->HARDWARE:Ljava/lang/String;

    .line 20
    .line 21
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    sget-object v1, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 25
    .line 26
    invoke-virtual {v0, v1}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object v2

    .line 30
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    const-string v3, "ums"

    .line 34
    .line 35
    const/4 v4, 0x0

    .line 36
    invoke-static {v2, v3, v4}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 37
    .line 38
    .line 39
    move-result v2

    .line 40
    if-nez v2, :cond_2

    .line 41
    .line 42
    const-string v2, "Itel"

    .line 43
    .line 44
    invoke-static {v2}, Ld43;->c(Ljava/lang/String;)Z

    .line 45
    .line 46
    .line 47
    move-result v2

    .line 48
    if-eqz v2, :cond_1

    .line 49
    .line 50
    invoke-virtual {v0, v1}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object v0

    .line 54
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 55
    .line 56
    .line 57
    const-string v1, "sp"

    .line 58
    .line 59
    invoke-static {v0, v1, v4}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 60
    .line 61
    .line 62
    move-result v0

    .line 63
    if-nez v0, :cond_2

    .line 64
    .line 65
    :cond_1
    return v4

    .line 66
    :cond_2
    const/4 v0, 0x1

    .line 67
    return v0
.end method


# virtual methods
.method public final a([BII)Ljava/lang/String;
    .locals 9

    .line 1
    iget-byte p0, p0, Ld43;->a:B

    .line 2
    .line 3
    packed-switch p0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    new-instance p0, Ljava/lang/String;

    .line 7
    .line 8
    sget-object v0, Lvf1;->a:Ljava/nio/charset/Charset;

    .line 9
    .line 10
    invoke-direct {p0, p1, p2, p3, v0}, Ljava/lang/String;-><init>([BIILjava/nio/charset/Charset;)V

    .line 11
    .line 12
    .line 13
    const v1, 0xfffd

    .line 14
    .line 15
    .line 16
    invoke-virtual {p0, v1}, Ljava/lang/String;->indexOf(I)I

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    if-ltz v1, :cond_0

    .line 21
    .line 22
    invoke-virtual {p0, v0}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    add-int/2addr p3, p2

    .line 27
    invoke-static {p1, p2, p3}, Ljava/util/Arrays;->copyOfRange([BII)[B

    .line 28
    .line 29
    .line 30
    move-result-object p1

    .line 31
    invoke-static {v0, p1}, Ljava/util/Arrays;->equals([B[B)Z

    .line 32
    .line 33
    .line 34
    move-result p1

    .line 35
    if-eqz p1, :cond_1

    .line 36
    .line 37
    :cond_0
    return-object p0

    .line 38
    :cond_1
    invoke-static {}, Lfg1;->a()Lfg1;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    throw p0

    .line 43
    :pswitch_0
    or-int p0, p2, p3

    .line 44
    .line 45
    array-length v0, p1

    .line 46
    sub-int/2addr v0, p2

    .line 47
    sub-int/2addr v0, p3

    .line 48
    or-int/2addr p0, v0

    .line 49
    if-ltz p0, :cond_10

    .line 50
    .line 51
    add-int p0, p2, p3

    .line 52
    .line 53
    new-array p3, p3, [C

    .line 54
    .line 55
    const/4 v0, 0x0

    .line 56
    move v1, v0

    .line 57
    :goto_0
    if-ge p2, p0, :cond_2

    .line 58
    .line 59
    aget-byte v2, p1, p2

    .line 60
    .line 61
    if-ltz v2, :cond_2

    .line 62
    .line 63
    add-int/lit8 p2, p2, 0x1

    .line 64
    .line 65
    add-int/lit8 v3, v1, 0x1

    .line 66
    .line 67
    int-to-char v2, v2

    .line 68
    aput-char v2, p3, v1

    .line 69
    .line 70
    move v1, v3

    .line 71
    goto :goto_0

    .line 72
    :cond_2
    :goto_1
    if-ge p2, p0, :cond_f

    .line 73
    .line 74
    add-int/lit8 v2, p2, 0x1

    .line 75
    .line 76
    aget-byte v3, p1, p2

    .line 77
    .line 78
    if-ltz v3, :cond_4

    .line 79
    .line 80
    add-int/lit8 p2, v1, 0x1

    .line 81
    .line 82
    int-to-char v3, v3

    .line 83
    aput-char v3, p3, v1

    .line 84
    .line 85
    :goto_2
    if-ge v2, p0, :cond_3

    .line 86
    .line 87
    aget-byte v1, p1, v2

    .line 88
    .line 89
    if-ltz v1, :cond_3

    .line 90
    .line 91
    add-int/lit8 v2, v2, 0x1

    .line 92
    .line 93
    add-int/lit8 v3, p2, 0x1

    .line 94
    .line 95
    int-to-char v1, v1

    .line 96
    aput-char v1, p3, p2

    .line 97
    .line 98
    move p2, v3

    .line 99
    goto :goto_2

    .line 100
    :cond_3
    move v1, p2

    .line 101
    move p2, v2

    .line 102
    goto :goto_1

    .line 103
    :cond_4
    const/16 v4, -0x20

    .line 104
    .line 105
    if-ge v3, v4, :cond_7

    .line 106
    .line 107
    if-ge v2, p0, :cond_6

    .line 108
    .line 109
    add-int/lit8 p2, p2, 0x2

    .line 110
    .line 111
    aget-byte v2, p1, v2

    .line 112
    .line 113
    add-int/lit8 v4, v1, 0x1

    .line 114
    .line 115
    const/16 v5, -0x3e

    .line 116
    .line 117
    if-lt v3, v5, :cond_5

    .line 118
    .line 119
    invoke-static {v2}, Lhz3;->d(B)Z

    .line 120
    .line 121
    .line 122
    move-result v5

    .line 123
    if-nez v5, :cond_5

    .line 124
    .line 125
    and-int/lit8 v3, v3, 0x1f

    .line 126
    .line 127
    shl-int/lit8 v3, v3, 0x6

    .line 128
    .line 129
    and-int/lit8 v2, v2, 0x3f

    .line 130
    .line 131
    or-int/2addr v3, v2

    .line 132
    int-to-char v2, v3

    .line 133
    aput-char v2, p3, v1

    .line 134
    .line 135
    move v1, v4

    .line 136
    goto :goto_1

    .line 137
    :cond_5
    invoke-static {}, Lfg1;->a()Lfg1;

    .line 138
    .line 139
    .line 140
    move-result-object p0

    .line 141
    throw p0

    .line 142
    :cond_6
    invoke-static {}, Lfg1;->a()Lfg1;

    .line 143
    .line 144
    .line 145
    move-result-object p0

    .line 146
    throw p0

    .line 147
    :cond_7
    const/16 v5, -0x10

    .line 148
    .line 149
    if-ge v3, v5, :cond_c

    .line 150
    .line 151
    add-int/lit8 v5, p0, -0x1

    .line 152
    .line 153
    if-ge v2, v5, :cond_b

    .line 154
    .line 155
    add-int/lit8 v5, p2, 0x2

    .line 156
    .line 157
    aget-byte v2, p1, v2

    .line 158
    .line 159
    add-int/lit8 p2, p2, 0x3

    .line 160
    .line 161
    aget-byte v5, p1, v5

    .line 162
    .line 163
    add-int/lit8 v6, v1, 0x1

    .line 164
    .line 165
    invoke-static {v2}, Lhz3;->d(B)Z

    .line 166
    .line 167
    .line 168
    move-result v7

    .line 169
    if-nez v7, :cond_a

    .line 170
    .line 171
    const/16 v7, -0x60

    .line 172
    .line 173
    if-ne v3, v4, :cond_8

    .line 174
    .line 175
    if-lt v2, v7, :cond_a

    .line 176
    .line 177
    :cond_8
    const/16 v4, -0x13

    .line 178
    .line 179
    if-ne v3, v4, :cond_9

    .line 180
    .line 181
    if-ge v2, v7, :cond_a

    .line 182
    .line 183
    :cond_9
    invoke-static {v5}, Lhz3;->d(B)Z

    .line 184
    .line 185
    .line 186
    move-result v4

    .line 187
    if-nez v4, :cond_a

    .line 188
    .line 189
    and-int/lit8 v3, v3, 0xf

    .line 190
    .line 191
    shl-int/lit8 v3, v3, 0xc

    .line 192
    .line 193
    and-int/lit8 v2, v2, 0x3f

    .line 194
    .line 195
    shl-int/lit8 v2, v2, 0x6

    .line 196
    .line 197
    or-int/2addr v3, v2

    .line 198
    and-int/lit8 v5, v5, 0x3f

    .line 199
    .line 200
    or-int/2addr v3, v5

    .line 201
    int-to-char v2, v3

    .line 202
    aput-char v2, p3, v1

    .line 203
    .line 204
    move v1, v6

    .line 205
    goto/16 :goto_1

    .line 206
    .line 207
    :cond_a
    invoke-static {}, Lfg1;->a()Lfg1;

    .line 208
    .line 209
    .line 210
    move-result-object p0

    .line 211
    throw p0

    .line 212
    :cond_b
    invoke-static {}, Lfg1;->a()Lfg1;

    .line 213
    .line 214
    .line 215
    move-result-object p0

    .line 216
    throw p0

    .line 217
    :cond_c
    add-int/lit8 v4, p0, -0x2

    .line 218
    .line 219
    if-ge v2, v4, :cond_e

    .line 220
    .line 221
    add-int/lit8 v4, p2, 0x2

    .line 222
    .line 223
    aget-byte v2, p1, v2

    .line 224
    .line 225
    add-int/lit8 v5, p2, 0x3

    .line 226
    .line 227
    aget-byte v4, p1, v4

    .line 228
    .line 229
    add-int/lit8 p2, p2, 0x4

    .line 230
    .line 231
    aget-byte v5, p1, v5

    .line 232
    .line 233
    add-int/lit8 v6, v1, 0x1

    .line 234
    .line 235
    invoke-static {v2}, Lhz3;->d(B)Z

    .line 236
    .line 237
    .line 238
    move-result v7

    .line 239
    if-nez v7, :cond_d

    .line 240
    .line 241
    shl-int/lit8 v7, v3, 0x1c

    .line 242
    .line 243
    add-int/lit8 v8, v2, 0x70

    .line 244
    .line 245
    add-int/2addr v8, v7

    .line 246
    shr-int/lit8 v8, v8, 0x1e

    .line 247
    .line 248
    if-nez v8, :cond_d

    .line 249
    .line 250
    invoke-static {v4}, Lhz3;->d(B)Z

    .line 251
    .line 252
    .line 253
    move-result v7

    .line 254
    if-nez v7, :cond_d

    .line 255
    .line 256
    invoke-static {v5}, Lhz3;->d(B)Z

    .line 257
    .line 258
    .line 259
    move-result v7

    .line 260
    if-nez v7, :cond_d

    .line 261
    .line 262
    and-int/lit8 v3, v3, 0x7

    .line 263
    .line 264
    shl-int/lit8 v3, v3, 0x12

    .line 265
    .line 266
    and-int/lit8 v2, v2, 0x3f

    .line 267
    .line 268
    shl-int/lit8 v2, v2, 0xc

    .line 269
    .line 270
    or-int/2addr v3, v2

    .line 271
    and-int/lit8 v4, v4, 0x3f

    .line 272
    .line 273
    shl-int/lit8 v4, v4, 0x6

    .line 274
    .line 275
    or-int/2addr v3, v4

    .line 276
    and-int/lit8 v5, v5, 0x3f

    .line 277
    .line 278
    or-int/2addr v3, v5

    .line 279
    ushr-int/lit8 v2, v3, 0xa

    .line 280
    .line 281
    const v4, 0xd7c0

    .line 282
    .line 283
    .line 284
    add-int/2addr v2, v4

    .line 285
    int-to-char v2, v2

    .line 286
    aput-char v2, p3, v1

    .line 287
    .line 288
    and-int/lit16 v3, v3, 0x3ff

    .line 289
    .line 290
    const v2, 0xdc00

    .line 291
    .line 292
    .line 293
    add-int/2addr v3, v2

    .line 294
    int-to-char v2, v3

    .line 295
    aput-char v2, p3, v6

    .line 296
    .line 297
    add-int/lit8 v1, v1, 0x2

    .line 298
    .line 299
    goto/16 :goto_1

    .line 300
    .line 301
    :cond_d
    invoke-static {}, Lfg1;->a()Lfg1;

    .line 302
    .line 303
    .line 304
    move-result-object p0

    .line 305
    throw p0

    .line 306
    :cond_e
    invoke-static {}, Lfg1;->a()Lfg1;

    .line 307
    .line 308
    .line 309
    move-result-object p0

    .line 310
    throw p0

    .line 311
    :cond_f
    new-instance p0, Ljava/lang/String;

    .line 312
    .line 313
    invoke-direct {p0, p3, v0, v1}, Ljava/lang/String;-><init>([CII)V

    .line 314
    .line 315
    .line 316
    return-object p0

    .line 317
    :cond_10
    new-instance p0, Ljava/lang/ArrayIndexOutOfBoundsException;

    .line 318
    .line 319
    array-length p1, p1

    .line 320
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 321
    .line 322
    .line 323
    move-result-object p1

    .line 324
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 325
    .line 326
    .line 327
    move-result-object p2

    .line 328
    invoke-static {p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 329
    .line 330
    .line 331
    move-result-object p3

    .line 332
    filled-new-array {p1, p2, p3}, [Ljava/lang/Object;

    .line 333
    .line 334
    .line 335
    move-result-object p1

    .line 336
    const-string p2, "buffer length=%d, index=%d, size=%d"

    .line 337
    .line 338
    invoke-static {p2, p1}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 339
    .line 340
    .line 341
    move-result-object p1

    .line 342
    invoke-direct {p0, p1}, Ljava/lang/ArrayIndexOutOfBoundsException;-><init>(Ljava/lang/String;)V

    .line 343
    .line 344
    .line 345
    throw p0

    .line 346
    nop

    .line 347
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final b(Ljava/lang/String;[BII)I
    .locals 25

    .line 1
    move-object/from16 v0, p1

    .line 2
    .line 3
    move-object/from16 v1, p2

    .line 4
    .line 5
    move/from16 v2, p3

    .line 6
    .line 7
    move-object/from16 v3, p0

    .line 8
    .line 9
    move/from16 v4, p4

    .line 10
    .line 11
    iget-byte v3, v3, Ld43;->a:B

    .line 12
    .line 13
    const/16 v5, 0x800

    .line 14
    .line 15
    const/16 v7, 0x80

    .line 16
    .line 17
    const v8, 0xd800

    .line 18
    .line 19
    .line 20
    const-string v10, "Failed writing "

    .line 21
    .line 22
    const-string v11, " at index "

    .line 23
    .line 24
    packed-switch v3, :pswitch_data_0

    .line 25
    .line 26
    .line 27
    int-to-long v12, v2

    .line 28
    int-to-long v14, v4

    .line 29
    add-long/2addr v14, v12

    .line 30
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 31
    .line 32
    .line 33
    move-result v3

    .line 34
    if-gt v3, v4, :cond_b

    .line 35
    .line 36
    array-length v6, v1

    .line 37
    sub-int/2addr v6, v4

    .line 38
    if-lt v6, v2, :cond_b

    .line 39
    .line 40
    const/4 v6, 0x0

    .line 41
    :goto_0
    const-wide/16 v16, 0x1

    .line 42
    .line 43
    if-ge v6, v3, :cond_0

    .line 44
    .line 45
    invoke-virtual {v0, v6}, Ljava/lang/String;->charAt(I)C

    .line 46
    .line 47
    .line 48
    move-result v2

    .line 49
    if-ge v2, v7, :cond_0

    .line 50
    .line 51
    add-long v16, v12, v16

    .line 52
    .line 53
    int-to-byte v2, v2

    .line 54
    invoke-static {v1, v12, v13, v2}, Ld23;->j([BJB)V

    .line 55
    .line 56
    .line 57
    add-int/lit8 v6, v6, 0x1

    .line 58
    .line 59
    move-wide/from16 v12, v16

    .line 60
    .line 61
    goto :goto_0

    .line 62
    :cond_0
    if-eq v6, v3, :cond_a

    .line 63
    .line 64
    :goto_1
    if-ge v6, v3, :cond_a

    .line 65
    .line 66
    invoke-virtual {v0, v6}, Ljava/lang/String;->charAt(I)C

    .line 67
    .line 68
    .line 69
    move-result v2

    .line 70
    if-ge v2, v7, :cond_1

    .line 71
    .line 72
    cmp-long v4, v12, v14

    .line 73
    .line 74
    if-gez v4, :cond_1

    .line 75
    .line 76
    add-long v18, v12, v16

    .line 77
    .line 78
    int-to-byte v2, v2

    .line 79
    invoke-static {v1, v12, v13, v2}, Ld23;->j([BJB)V

    .line 80
    .line 81
    .line 82
    move-wide/from16 v12, v18

    .line 83
    .line 84
    goto/16 :goto_2

    .line 85
    .line 86
    :cond_1
    const-wide/16 v18, 0x2

    .line 87
    .line 88
    if-ge v2, v5, :cond_2

    .line 89
    .line 90
    sub-long v20, v14, v18

    .line 91
    .line 92
    cmp-long v4, v12, v20

    .line 93
    .line 94
    if-gtz v4, :cond_2

    .line 95
    .line 96
    move v4, v6

    .line 97
    add-long v5, v12, v16

    .line 98
    .line 99
    ushr-int/lit8 v9, v2, 0x6

    .line 100
    .line 101
    or-int/lit16 v9, v9, 0x3c0

    .line 102
    .line 103
    int-to-byte v9, v9

    .line 104
    invoke-static {v1, v12, v13, v9}, Ld23;->j([BJB)V

    .line 105
    .line 106
    .line 107
    add-long v12, v12, v18

    .line 108
    .line 109
    and-int/lit8 v2, v2, 0x3f

    .line 110
    .line 111
    or-int/2addr v2, v7

    .line 112
    int-to-byte v2, v2

    .line 113
    invoke-static {v1, v5, v6, v2}, Ld23;->j([BJB)V

    .line 114
    .line 115
    .line 116
    move v6, v4

    .line 117
    goto/16 :goto_2

    .line 118
    .line 119
    :cond_2
    move v4, v6

    .line 120
    const-wide/16 v5, 0x3

    .line 121
    .line 122
    if-lt v2, v8, :cond_3

    .line 123
    .line 124
    const v9, 0xdfff

    .line 125
    .line 126
    .line 127
    if-ge v9, v2, :cond_4

    .line 128
    .line 129
    :cond_3
    sub-long v22, v14, v5

    .line 130
    .line 131
    cmp-long v9, v12, v22

    .line 132
    .line 133
    if-gtz v9, :cond_4

    .line 134
    .line 135
    move-wide/from16 p3, v5

    .line 136
    .line 137
    add-long v5, v12, v16

    .line 138
    .line 139
    ushr-int/lit8 v9, v2, 0xc

    .line 140
    .line 141
    or-int/lit16 v9, v9, 0x1e0

    .line 142
    .line 143
    int-to-byte v9, v9

    .line 144
    invoke-static {v1, v12, v13, v9}, Ld23;->j([BJB)V

    .line 145
    .line 146
    .line 147
    add-long v8, v12, v18

    .line 148
    .line 149
    ushr-int/lit8 v18, v2, 0x6

    .line 150
    .line 151
    move/from16 p0, v4

    .line 152
    .line 153
    and-int/lit8 v4, v18, 0x3f

    .line 154
    .line 155
    or-int/2addr v4, v7

    .line 156
    int-to-byte v4, v4

    .line 157
    invoke-static {v1, v5, v6, v4}, Ld23;->j([BJB)V

    .line 158
    .line 159
    .line 160
    add-long v12, v12, p3

    .line 161
    .line 162
    and-int/lit8 v2, v2, 0x3f

    .line 163
    .line 164
    or-int/2addr v2, v7

    .line 165
    int-to-byte v2, v2

    .line 166
    invoke-static {v1, v8, v9, v2}, Ld23;->j([BJB)V

    .line 167
    .line 168
    .line 169
    move/from16 v6, p0

    .line 170
    .line 171
    goto :goto_2

    .line 172
    :cond_4
    move/from16 p0, v4

    .line 173
    .line 174
    move-wide/from16 p3, v5

    .line 175
    .line 176
    const-wide/16 v4, 0x4

    .line 177
    .line 178
    sub-long v8, v14, v4

    .line 179
    .line 180
    cmp-long v6, v12, v8

    .line 181
    .line 182
    if-gtz v6, :cond_7

    .line 183
    .line 184
    add-int/lit8 v6, p0, 0x1

    .line 185
    .line 186
    if-eq v6, v3, :cond_5

    .line 187
    .line 188
    invoke-virtual {v0, v6}, Ljava/lang/String;->charAt(I)C

    .line 189
    .line 190
    .line 191
    move-result v8

    .line 192
    invoke-static {v2, v8}, Ljava/lang/Character;->isSurrogatePair(CC)Z

    .line 193
    .line 194
    .line 195
    move-result v9

    .line 196
    if-eqz v9, :cond_6

    .line 197
    .line 198
    invoke-static {v2, v8}, Ljava/lang/Character;->toCodePoint(CC)I

    .line 199
    .line 200
    .line 201
    move-result v2

    .line 202
    add-long v8, v12, v16

    .line 203
    .line 204
    move-wide/from16 v23, v4

    .line 205
    .line 206
    ushr-int/lit8 v4, v2, 0x12

    .line 207
    .line 208
    or-int/lit16 v4, v4, 0xf0

    .line 209
    .line 210
    int-to-byte v4, v4

    .line 211
    invoke-static {v1, v12, v13, v4}, Ld23;->j([BJB)V

    .line 212
    .line 213
    .line 214
    add-long v4, v12, v18

    .line 215
    .line 216
    ushr-int/lit8 v18, v2, 0xc

    .line 217
    .line 218
    move/from16 p0, v2

    .line 219
    .line 220
    and-int/lit8 v2, v18, 0x3f

    .line 221
    .line 222
    or-int/2addr v2, v7

    .line 223
    int-to-byte v2, v2

    .line 224
    invoke-static {v1, v8, v9, v2}, Ld23;->j([BJB)V

    .line 225
    .line 226
    .line 227
    add-long v8, v12, p3

    .line 228
    .line 229
    ushr-int/lit8 v2, p0, 0x6

    .line 230
    .line 231
    and-int/lit8 v2, v2, 0x3f

    .line 232
    .line 233
    or-int/2addr v2, v7

    .line 234
    int-to-byte v2, v2

    .line 235
    invoke-static {v1, v4, v5, v2}, Ld23;->j([BJB)V

    .line 236
    .line 237
    .line 238
    add-long v12, v12, v23

    .line 239
    .line 240
    and-int/lit8 v2, p0, 0x3f

    .line 241
    .line 242
    or-int/2addr v2, v7

    .line 243
    int-to-byte v2, v2

    .line 244
    invoke-static {v1, v8, v9, v2}, Ld23;->j([BJB)V

    .line 245
    .line 246
    .line 247
    :goto_2
    add-int/lit8 v6, v6, 0x1

    .line 248
    .line 249
    const/16 v5, 0x800

    .line 250
    .line 251
    const v8, 0xd800

    .line 252
    .line 253
    .line 254
    goto/16 :goto_1

    .line 255
    .line 256
    :cond_5
    move/from16 v6, p0

    .line 257
    .line 258
    :cond_6
    new-instance v0, Le43;

    .line 259
    .line 260
    add-int/lit8 v6, v6, -0x1

    .line 261
    .line 262
    invoke-direct {v0, v6, v3}, Le43;-><init>(II)V

    .line 263
    .line 264
    .line 265
    throw v0

    .line 266
    :cond_7
    const v1, 0xd800

    .line 267
    .line 268
    .line 269
    if-gt v1, v2, :cond_9

    .line 270
    .line 271
    const v9, 0xdfff

    .line 272
    .line 273
    .line 274
    if-gt v2, v9, :cond_9

    .line 275
    .line 276
    add-int/lit8 v6, p0, 0x1

    .line 277
    .line 278
    if-eq v6, v3, :cond_8

    .line 279
    .line 280
    invoke-virtual {v0, v6}, Ljava/lang/String;->charAt(I)C

    .line 281
    .line 282
    .line 283
    move-result v0

    .line 284
    invoke-static {v2, v0}, Ljava/lang/Character;->isSurrogatePair(CC)Z

    .line 285
    .line 286
    .line 287
    move-result v0

    .line 288
    if-nez v0, :cond_9

    .line 289
    .line 290
    :cond_8
    new-instance v0, Le43;

    .line 291
    .line 292
    move/from16 v4, p0

    .line 293
    .line 294
    invoke-direct {v0, v4, v3}, Le43;-><init>(II)V

    .line 295
    .line 296
    .line 297
    throw v0

    .line 298
    :cond_9
    new-instance v0, Ljava/lang/ArrayIndexOutOfBoundsException;

    .line 299
    .line 300
    new-instance v1, Ljava/lang/StringBuilder;

    .line 301
    .line 302
    invoke-direct {v1, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 303
    .line 304
    .line 305
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 306
    .line 307
    .line 308
    invoke-virtual {v1, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 309
    .line 310
    .line 311
    invoke-virtual {v1, v12, v13}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 312
    .line 313
    .line 314
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 315
    .line 316
    .line 317
    move-result-object v1

    .line 318
    invoke-direct {v0, v1}, Ljava/lang/ArrayIndexOutOfBoundsException;-><init>(Ljava/lang/String;)V

    .line 319
    .line 320
    .line 321
    throw v0

    .line 322
    :cond_a
    long-to-int v0, v12

    .line 323
    return v0

    .line 324
    :cond_b
    new-instance v1, Ljava/lang/ArrayIndexOutOfBoundsException;

    .line 325
    .line 326
    add-int/lit8 v3, v3, -0x1

    .line 327
    .line 328
    invoke-virtual {v0, v3}, Ljava/lang/String;->charAt(I)C

    .line 329
    .line 330
    .line 331
    move-result v0

    .line 332
    add-int/2addr v2, v4

    .line 333
    new-instance v3, Ljava/lang/StringBuilder;

    .line 334
    .line 335
    invoke-direct {v3, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 336
    .line 337
    .line 338
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 339
    .line 340
    .line 341
    invoke-virtual {v3, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 342
    .line 343
    .line 344
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 345
    .line 346
    .line 347
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 348
    .line 349
    .line 350
    move-result-object v0

    .line 351
    invoke-direct {v1, v0}, Ljava/lang/ArrayIndexOutOfBoundsException;-><init>(Ljava/lang/String;)V

    .line 352
    .line 353
    .line 354
    throw v1

    .line 355
    :pswitch_0
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 356
    .line 357
    .line 358
    move-result v3

    .line 359
    add-int/2addr v4, v2

    .line 360
    const/4 v6, 0x0

    .line 361
    :goto_3
    if-ge v6, v3, :cond_c

    .line 362
    .line 363
    add-int v5, v6, v2

    .line 364
    .line 365
    if-ge v5, v4, :cond_c

    .line 366
    .line 367
    invoke-virtual {v0, v6}, Ljava/lang/String;->charAt(I)C

    .line 368
    .line 369
    .line 370
    move-result v8

    .line 371
    if-ge v8, v7, :cond_c

    .line 372
    .line 373
    int-to-byte v8, v8

    .line 374
    aput-byte v8, v1, v5

    .line 375
    .line 376
    add-int/lit8 v6, v6, 0x1

    .line 377
    .line 378
    goto :goto_3

    .line 379
    :cond_c
    if-ne v6, v3, :cond_d

    .line 380
    .line 381
    add-int v0, v2, v3

    .line 382
    .line 383
    goto/16 :goto_6

    .line 384
    .line 385
    :cond_d
    add-int/2addr v2, v6

    .line 386
    :goto_4
    if-ge v6, v3, :cond_17

    .line 387
    .line 388
    invoke-virtual {v0, v6}, Ljava/lang/String;->charAt(I)C

    .line 389
    .line 390
    .line 391
    move-result v5

    .line 392
    if-ge v5, v7, :cond_e

    .line 393
    .line 394
    if-ge v2, v4, :cond_e

    .line 395
    .line 396
    add-int/lit8 v8, v2, 0x1

    .line 397
    .line 398
    int-to-byte v5, v5

    .line 399
    aput-byte v5, v1, v2

    .line 400
    .line 401
    move v2, v8

    .line 402
    goto/16 :goto_5

    .line 403
    .line 404
    :cond_e
    const/16 v8, 0x800

    .line 405
    .line 406
    if-ge v5, v8, :cond_f

    .line 407
    .line 408
    add-int/lit8 v9, v4, -0x2

    .line 409
    .line 410
    if-gt v2, v9, :cond_f

    .line 411
    .line 412
    add-int/lit8 v9, v2, 0x1

    .line 413
    .line 414
    ushr-int/lit8 v12, v5, 0x6

    .line 415
    .line 416
    or-int/lit16 v12, v12, 0x3c0

    .line 417
    .line 418
    int-to-byte v12, v12

    .line 419
    aput-byte v12, v1, v2

    .line 420
    .line 421
    add-int/lit8 v2, v2, 0x2

    .line 422
    .line 423
    and-int/lit8 v5, v5, 0x3f

    .line 424
    .line 425
    or-int/2addr v5, v7

    .line 426
    int-to-byte v5, v5

    .line 427
    aput-byte v5, v1, v9

    .line 428
    .line 429
    goto :goto_5

    .line 430
    :cond_f
    const v9, 0xd800

    .line 431
    .line 432
    .line 433
    if-lt v5, v9, :cond_10

    .line 434
    .line 435
    const v9, 0xdfff

    .line 436
    .line 437
    .line 438
    if-ge v9, v5, :cond_11

    .line 439
    .line 440
    :cond_10
    add-int/lit8 v9, v4, -0x3

    .line 441
    .line 442
    if-gt v2, v9, :cond_11

    .line 443
    .line 444
    add-int/lit8 v9, v2, 0x1

    .line 445
    .line 446
    ushr-int/lit8 v12, v5, 0xc

    .line 447
    .line 448
    or-int/lit16 v12, v12, 0x1e0

    .line 449
    .line 450
    int-to-byte v12, v12

    .line 451
    aput-byte v12, v1, v2

    .line 452
    .line 453
    add-int/lit8 v12, v2, 0x2

    .line 454
    .line 455
    ushr-int/lit8 v13, v5, 0x6

    .line 456
    .line 457
    and-int/lit8 v13, v13, 0x3f

    .line 458
    .line 459
    or-int/2addr v13, v7

    .line 460
    int-to-byte v13, v13

    .line 461
    aput-byte v13, v1, v9

    .line 462
    .line 463
    add-int/lit8 v2, v2, 0x3

    .line 464
    .line 465
    and-int/lit8 v5, v5, 0x3f

    .line 466
    .line 467
    or-int/2addr v5, v7

    .line 468
    int-to-byte v5, v5

    .line 469
    aput-byte v5, v1, v12

    .line 470
    .line 471
    goto :goto_5

    .line 472
    :cond_11
    add-int/lit8 v9, v4, -0x4

    .line 473
    .line 474
    if-gt v2, v9, :cond_14

    .line 475
    .line 476
    add-int/lit8 v9, v6, 0x1

    .line 477
    .line 478
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 479
    .line 480
    .line 481
    move-result v12

    .line 482
    if-eq v9, v12, :cond_13

    .line 483
    .line 484
    invoke-virtual {v0, v9}, Ljava/lang/String;->charAt(I)C

    .line 485
    .line 486
    .line 487
    move-result v6

    .line 488
    invoke-static {v5, v6}, Ljava/lang/Character;->isSurrogatePair(CC)Z

    .line 489
    .line 490
    .line 491
    move-result v12

    .line 492
    if-eqz v12, :cond_12

    .line 493
    .line 494
    invoke-static {v5, v6}, Ljava/lang/Character;->toCodePoint(CC)I

    .line 495
    .line 496
    .line 497
    move-result v5

    .line 498
    add-int/lit8 v6, v2, 0x1

    .line 499
    .line 500
    ushr-int/lit8 v12, v5, 0x12

    .line 501
    .line 502
    or-int/lit16 v12, v12, 0xf0

    .line 503
    .line 504
    int-to-byte v12, v12

    .line 505
    aput-byte v12, v1, v2

    .line 506
    .line 507
    add-int/lit8 v12, v2, 0x2

    .line 508
    .line 509
    ushr-int/lit8 v13, v5, 0xc

    .line 510
    .line 511
    and-int/lit8 v13, v13, 0x3f

    .line 512
    .line 513
    or-int/2addr v13, v7

    .line 514
    int-to-byte v13, v13

    .line 515
    aput-byte v13, v1, v6

    .line 516
    .line 517
    add-int/lit8 v6, v2, 0x3

    .line 518
    .line 519
    ushr-int/lit8 v13, v5, 0x6

    .line 520
    .line 521
    and-int/lit8 v13, v13, 0x3f

    .line 522
    .line 523
    or-int/2addr v13, v7

    .line 524
    int-to-byte v13, v13

    .line 525
    aput-byte v13, v1, v12

    .line 526
    .line 527
    add-int/lit8 v2, v2, 0x4

    .line 528
    .line 529
    and-int/lit8 v5, v5, 0x3f

    .line 530
    .line 531
    or-int/2addr v5, v7

    .line 532
    int-to-byte v5, v5

    .line 533
    aput-byte v5, v1, v6

    .line 534
    .line 535
    move v6, v9

    .line 536
    :goto_5
    add-int/lit8 v6, v6, 0x1

    .line 537
    .line 538
    goto/16 :goto_4

    .line 539
    .line 540
    :cond_12
    move v6, v9

    .line 541
    :cond_13
    new-instance v0, Le43;

    .line 542
    .line 543
    add-int/lit8 v6, v6, -0x1

    .line 544
    .line 545
    invoke-direct {v0, v6, v3}, Le43;-><init>(II)V

    .line 546
    .line 547
    .line 548
    throw v0

    .line 549
    :cond_14
    const v1, 0xd800

    .line 550
    .line 551
    .line 552
    if-gt v1, v5, :cond_16

    .line 553
    .line 554
    const v9, 0xdfff

    .line 555
    .line 556
    .line 557
    if-gt v5, v9, :cond_16

    .line 558
    .line 559
    add-int/lit8 v1, v6, 0x1

    .line 560
    .line 561
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 562
    .line 563
    .line 564
    move-result v4

    .line 565
    if-eq v1, v4, :cond_15

    .line 566
    .line 567
    invoke-virtual {v0, v1}, Ljava/lang/String;->charAt(I)C

    .line 568
    .line 569
    .line 570
    move-result v0

    .line 571
    invoke-static {v5, v0}, Ljava/lang/Character;->isSurrogatePair(CC)Z

    .line 572
    .line 573
    .line 574
    move-result v0

    .line 575
    if-nez v0, :cond_16

    .line 576
    .line 577
    :cond_15
    new-instance v0, Le43;

    .line 578
    .line 579
    invoke-direct {v0, v6, v3}, Le43;-><init>(II)V

    .line 580
    .line 581
    .line 582
    throw v0

    .line 583
    :cond_16
    new-instance v0, Ljava/lang/ArrayIndexOutOfBoundsException;

    .line 584
    .line 585
    new-instance v1, Ljava/lang/StringBuilder;

    .line 586
    .line 587
    invoke-direct {v1, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 588
    .line 589
    .line 590
    invoke-virtual {v1, v5}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 591
    .line 592
    .line 593
    invoke-virtual {v1, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 594
    .line 595
    .line 596
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 597
    .line 598
    .line 599
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 600
    .line 601
    .line 602
    move-result-object v1

    .line 603
    invoke-direct {v0, v1}, Ljava/lang/ArrayIndexOutOfBoundsException;-><init>(Ljava/lang/String;)V

    .line 604
    .line 605
    .line 606
    throw v0

    .line 607
    :cond_17
    move v0, v2

    .line 608
    :goto_6
    return v0

    .line 609
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
