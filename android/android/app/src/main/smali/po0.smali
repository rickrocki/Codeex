.class public final Lpo0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final b:Ljava/util/regex/Pattern;

.field public static final c:Ljava/util/regex/Pattern;

.field public static final d:Ljava/util/regex/Pattern;

.field public static final e:Ljava/util/ArrayList;


# instance fields
.field public final a:Ljava/util/ArrayList;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    const-string v0, "^(\\d{2}):(\\d{2}):(\\d{2})$"

    .line 2
    .line 3
    invoke-static {v0}, Ljava/util/regex/Pattern;->compile(Ljava/lang/String;)Ljava/util/regex/Pattern;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    sput-object v0, Lpo0;->b:Ljava/util/regex/Pattern;

    .line 8
    .line 9
    const-string v0, "^(\\d{4}):(\\d{2}):(\\d{2})\\s(\\d{2}):(\\d{2}):(\\d{2})$"

    .line 10
    .line 11
    invoke-static {v0}, Ljava/util/regex/Pattern;->compile(Ljava/lang/String;)Ljava/util/regex/Pattern;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    sput-object v0, Lpo0;->c:Ljava/util/regex/Pattern;

    .line 16
    .line 17
    const-string v0, "^(\\d{4})-(\\d{2})-(\\d{2})\\s(\\d{2}):(\\d{2}):(\\d{2})$"

    .line 18
    .line 19
    invoke-static {v0}, Ljava/util/regex/Pattern;->compile(Ljava/lang/String;)Ljava/util/regex/Pattern;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    sput-object v0, Lpo0;->d:Ljava/util/regex/Pattern;

    .line 24
    .line 25
    new-instance v0, Lno0;

    .line 26
    .line 27
    const/4 v1, 0x0

    .line 28
    invoke-direct {v0, v1}, Lno0;-><init>(B)V

    .line 29
    .line 30
    .line 31
    iput v1, v0, Lno0;->b:I

    .line 32
    .line 33
    invoke-static {v0}, Ljava/util/Collections;->list(Ljava/util/Enumeration;)Ljava/util/ArrayList;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    sput-object v0, Lpo0;->e:Ljava/util/ArrayList;

    .line 38
    .line 39
    return-void
.end method

.method public constructor <init>()V
    .locals 2

    .line 1
    sget-object v0, Ljava/nio/ByteOrder;->BIG_ENDIAN:Ljava/nio/ByteOrder;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    new-instance v0, Lno0;

    .line 7
    .line 8
    const/4 v1, 0x1

    .line 9
    invoke-direct {v0, v1}, Lno0;-><init>(B)V

    .line 10
    .line 11
    .line 12
    const/4 v1, 0x0

    .line 13
    iput v1, v0, Lno0;->b:I

    .line 14
    .line 15
    invoke-static {v0}, Ljava/util/Collections;->list(Ljava/util/Enumeration;)Ljava/util/ArrayList;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    iput-object v0, p0, Lpo0;->a:Ljava/util/ArrayList;

    .line 20
    .line 21
    return-void
.end method

.method public static a(Ljava/lang/String;)Landroid/util/Pair;
    .locals 13

    .line 1
    const/4 v0, 0x4

    .line 2
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 3
    .line 4
    .line 5
    move-result-object v0

    .line 6
    const/4 v1, 0x5

    .line 7
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    const/16 v2, 0xa

    .line 12
    .line 13
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    const/4 v3, 0x2

    .line 18
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 19
    .line 20
    .line 21
    move-result-object v4

    .line 22
    const/4 v5, -0x1

    .line 23
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 24
    .line 25
    .line 26
    move-result-object v6

    .line 27
    const-string v7, ","

    .line 28
    .line 29
    invoke-virtual {p0, v7}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    .line 30
    .line 31
    .line 32
    move-result v8

    .line 33
    const/4 v9, 0x0

    .line 34
    const/4 v10, 0x1

    .line 35
    if-eqz v8, :cond_8

    .line 36
    .line 37
    invoke-virtual {p0, v7, v5}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    aget-object v0, p0, v9

    .line 42
    .line 43
    invoke-static {v0}, Lpo0;->a(Ljava/lang/String;)Landroid/util/Pair;

    .line 44
    .line 45
    .line 46
    move-result-object v0

    .line 47
    iget-object v1, v0, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 48
    .line 49
    check-cast v1, Ljava/lang/Integer;

    .line 50
    .line 51
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 52
    .line 53
    .line 54
    move-result v1

    .line 55
    if-ne v1, v3, :cond_0

    .line 56
    .line 57
    return-object v0

    .line 58
    :cond_0
    :goto_0
    array-length v1, p0

    .line 59
    if-ge v10, v1, :cond_7

    .line 60
    .line 61
    aget-object v1, p0, v10

    .line 62
    .line 63
    invoke-static {v1}, Lpo0;->a(Ljava/lang/String;)Landroid/util/Pair;

    .line 64
    .line 65
    .line 66
    move-result-object v1

    .line 67
    iget-object v2, v1, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 68
    .line 69
    check-cast v2, Ljava/lang/Integer;

    .line 70
    .line 71
    iget-object v3, v0, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 72
    .line 73
    invoke-virtual {v2, v3}, Ljava/lang/Integer;->equals(Ljava/lang/Object;)Z

    .line 74
    .line 75
    .line 76
    move-result v2

    .line 77
    if-nez v2, :cond_1

    .line 78
    .line 79
    iget-object v2, v1, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 80
    .line 81
    check-cast v2, Ljava/lang/Integer;

    .line 82
    .line 83
    iget-object v3, v0, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 84
    .line 85
    invoke-virtual {v2, v3}, Ljava/lang/Integer;->equals(Ljava/lang/Object;)Z

    .line 86
    .line 87
    .line 88
    move-result v2

    .line 89
    if-nez v2, :cond_1

    .line 90
    .line 91
    move v2, v5

    .line 92
    goto :goto_1

    .line 93
    :cond_1
    iget-object v2, v0, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 94
    .line 95
    check-cast v2, Ljava/lang/Integer;

    .line 96
    .line 97
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 98
    .line 99
    .line 100
    move-result v2

    .line 101
    :goto_1
    iget-object v3, v0, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 102
    .line 103
    check-cast v3, Ljava/lang/Integer;

    .line 104
    .line 105
    invoke-virtual {v3}, Ljava/lang/Integer;->intValue()I

    .line 106
    .line 107
    .line 108
    move-result v3

    .line 109
    if-eq v3, v5, :cond_3

    .line 110
    .line 111
    iget-object v3, v1, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 112
    .line 113
    check-cast v3, Ljava/lang/Integer;

    .line 114
    .line 115
    iget-object v7, v0, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 116
    .line 117
    invoke-virtual {v3, v7}, Ljava/lang/Integer;->equals(Ljava/lang/Object;)Z

    .line 118
    .line 119
    .line 120
    move-result v3

    .line 121
    if-nez v3, :cond_2

    .line 122
    .line 123
    iget-object v1, v1, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 124
    .line 125
    check-cast v1, Ljava/lang/Integer;

    .line 126
    .line 127
    iget-object v3, v0, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 128
    .line 129
    invoke-virtual {v1, v3}, Ljava/lang/Integer;->equals(Ljava/lang/Object;)Z

    .line 130
    .line 131
    .line 132
    move-result v1

    .line 133
    if-eqz v1, :cond_3

    .line 134
    .line 135
    :cond_2
    iget-object v1, v0, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 136
    .line 137
    check-cast v1, Ljava/lang/Integer;

    .line 138
    .line 139
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 140
    .line 141
    .line 142
    move-result v1

    .line 143
    goto :goto_2

    .line 144
    :cond_3
    move v1, v5

    .line 145
    :goto_2
    if-ne v2, v5, :cond_4

    .line 146
    .line 147
    if-ne v1, v5, :cond_4

    .line 148
    .line 149
    new-instance p0, Landroid/util/Pair;

    .line 150
    .line 151
    invoke-direct {p0, v4, v6}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 152
    .line 153
    .line 154
    return-object p0

    .line 155
    :cond_4
    if-ne v2, v5, :cond_5

    .line 156
    .line 157
    new-instance v0, Landroid/util/Pair;

    .line 158
    .line 159
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 160
    .line 161
    .line 162
    move-result-object v1

    .line 163
    invoke-direct {v0, v1, v6}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 164
    .line 165
    .line 166
    goto :goto_3

    .line 167
    :cond_5
    if-ne v1, v5, :cond_6

    .line 168
    .line 169
    new-instance v0, Landroid/util/Pair;

    .line 170
    .line 171
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 172
    .line 173
    .line 174
    move-result-object v1

    .line 175
    invoke-direct {v0, v1, v6}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 176
    .line 177
    .line 178
    :cond_6
    :goto_3
    add-int/lit8 v10, v10, 0x1

    .line 179
    .line 180
    goto :goto_0

    .line 181
    :cond_7
    return-object v0

    .line 182
    :cond_8
    const-string v7, "/"

    .line 183
    .line 184
    invoke-virtual {p0, v7}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    .line 185
    .line 186
    .line 187
    move-result v8

    .line 188
    const-wide/16 v11, 0x0

    .line 189
    .line 190
    if-eqz v8, :cond_c

    .line 191
    .line 192
    invoke-virtual {p0, v7, v5}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 193
    .line 194
    .line 195
    move-result-object p0

    .line 196
    array-length v0, p0

    .line 197
    if-ne v0, v3, :cond_b

    .line 198
    .line 199
    :try_start_0
    aget-object v0, p0, v9

    .line 200
    .line 201
    invoke-static {v0}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 202
    .line 203
    .line 204
    move-result-wide v7

    .line 205
    double-to-long v7, v7

    .line 206
    aget-object p0, p0, v10

    .line 207
    .line 208
    invoke-static {p0}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 209
    .line 210
    .line 211
    move-result-wide v9

    .line 212
    double-to-long v9, v9

    .line 213
    cmp-long p0, v7, v11

    .line 214
    .line 215
    if-ltz p0, :cond_a

    .line 216
    .line 217
    cmp-long p0, v9, v11

    .line 218
    .line 219
    if-ltz p0, :cond_a

    .line 220
    .line 221
    const-wide/32 v11, 0x7fffffff

    .line 222
    .line 223
    .line 224
    cmp-long p0, v7, v11

    .line 225
    .line 226
    if-gtz p0, :cond_9

    .line 227
    .line 228
    cmp-long p0, v9, v11

    .line 229
    .line 230
    if-gtz p0, :cond_9

    .line 231
    .line 232
    new-instance p0, Landroid/util/Pair;

    .line 233
    .line 234
    invoke-direct {p0, v2, v1}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 235
    .line 236
    .line 237
    return-object p0

    .line 238
    :cond_9
    new-instance p0, Landroid/util/Pair;

    .line 239
    .line 240
    invoke-direct {p0, v1, v6}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 241
    .line 242
    .line 243
    return-object p0

    .line 244
    :cond_a
    new-instance p0, Landroid/util/Pair;

    .line 245
    .line 246
    invoke-direct {p0, v2, v6}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V
    :try_end_0
    .catch Ljava/lang/NumberFormatException; {:try_start_0 .. :try_end_0} :catch_0

    .line 247
    .line 248
    .line 249
    return-object p0

    .line 250
    :catch_0
    :cond_b
    new-instance p0, Landroid/util/Pair;

    .line 251
    .line 252
    invoke-direct {p0, v4, v6}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 253
    .line 254
    .line 255
    return-object p0

    .line 256
    :cond_c
    :try_start_1
    invoke-static {p0}, Ljava/lang/Long;->parseLong(Ljava/lang/String;)J

    .line 257
    .line 258
    .line 259
    move-result-wide v1

    .line 260
    cmp-long v3, v1, v11

    .line 261
    .line 262
    if-ltz v3, :cond_d

    .line 263
    .line 264
    const-wide/32 v7, 0xffff

    .line 265
    .line 266
    .line 267
    cmp-long v1, v1, v7

    .line 268
    .line 269
    if-gtz v1, :cond_d

    .line 270
    .line 271
    new-instance v1, Landroid/util/Pair;

    .line 272
    .line 273
    const/4 v2, 0x3

    .line 274
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 275
    .line 276
    .line 277
    move-result-object v2

    .line 278
    invoke-direct {v1, v2, v0}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 279
    .line 280
    .line 281
    return-object v1

    .line 282
    :cond_d
    if-gez v3, :cond_e

    .line 283
    .line 284
    new-instance v0, Landroid/util/Pair;

    .line 285
    .line 286
    const/16 v1, 0x9

    .line 287
    .line 288
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 289
    .line 290
    .line 291
    move-result-object v1

    .line 292
    invoke-direct {v0, v1, v6}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 293
    .line 294
    .line 295
    return-object v0

    .line 296
    :cond_e
    new-instance v1, Landroid/util/Pair;

    .line 297
    .line 298
    invoke-direct {v1, v0, v6}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V
    :try_end_1
    .catch Ljava/lang/NumberFormatException; {:try_start_1 .. :try_end_1} :catch_1

    .line 299
    .line 300
    .line 301
    return-object v1

    .line 302
    :catch_1
    :try_start_2
    invoke-static {p0}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 303
    .line 304
    .line 305
    new-instance p0, Landroid/util/Pair;

    .line 306
    .line 307
    const/16 v0, 0xc

    .line 308
    .line 309
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 310
    .line 311
    .line 312
    move-result-object v0

    .line 313
    invoke-direct {p0, v0, v6}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V
    :try_end_2
    .catch Ljava/lang/NumberFormatException; {:try_start_2 .. :try_end_2} :catch_2

    .line 314
    .line 315
    .line 316
    return-object p0

    .line 317
    :catch_2
    new-instance p0, Landroid/util/Pair;

    .line 318
    .line 319
    invoke-direct {p0, v4, v6}, Landroid/util/Pair;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 320
    .line 321
    .line 322
    return-object p0
.end method


# virtual methods
.method public final b(Ljava/lang/String;Ljava/lang/String;Ljava/util/ArrayList;)V
    .locals 3

    .line 1
    invoke-virtual {p3}, Ljava/util/ArrayList;->size()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    :cond_0
    if-ge v1, v0, :cond_1

    .line 7
    .line 8
    invoke-virtual {p3, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object v2

    .line 12
    add-int/lit8 v1, v1, 0x1

    .line 13
    .line 14
    check-cast v2, Ljava/util/Map;

    .line 15
    .line 16
    invoke-interface {v2, p1}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    move-result v2

    .line 20
    if-eqz v2, :cond_0

    .line 21
    .line 22
    return-void

    .line 23
    :cond_1
    invoke-virtual {p0, p1, p2, p3}, Lpo0;->c(Ljava/lang/String;Ljava/lang/String;Ljava/util/List;)V

    .line 24
    .line 25
    .line 26
    return-void
.end method

.method public final c(Ljava/lang/String;Ljava/lang/String;Ljava/util/List;)V
    .locals 18

    .line 1
    move-object/from16 v0, p1

    .line 2
    .line 3
    move-object/from16 v1, p2

    .line 4
    .line 5
    move-object/from16 v2, p3

    .line 6
    .line 7
    const-string v3, "/10000"

    .line 8
    .line 9
    sget-object v4, Ljava/nio/ByteOrder;->BIG_ENDIAN:Ljava/nio/ByteOrder;

    .line 10
    .line 11
    const-string v5, "DateTime"

    .line 12
    .line 13
    invoke-virtual {v5, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    move-result v5

    .line 17
    const-string v6, " : "

    .line 18
    .line 19
    const-string v7, "Invalid value for "

    .line 20
    .line 21
    const-string v8, "ExifData"

    .line 22
    .line 23
    if-nez v5, :cond_0

    .line 24
    .line 25
    const-string v5, "DateTimeOriginal"

    .line 26
    .line 27
    invoke-virtual {v5, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 28
    .line 29
    .line 30
    move-result v5

    .line 31
    if-nez v5, :cond_0

    .line 32
    .line 33
    const-string v5, "DateTimeDigitized"

    .line 34
    .line 35
    invoke-virtual {v5, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    move-result v5

    .line 39
    if-eqz v5, :cond_3

    .line 40
    .line 41
    :cond_0
    if-eqz v1, :cond_3

    .line 42
    .line 43
    sget-object v5, Lpo0;->c:Ljava/util/regex/Pattern;

    .line 44
    .line 45
    invoke-virtual {v5, v1}, Ljava/util/regex/Pattern;->matcher(Ljava/lang/CharSequence;)Ljava/util/regex/Matcher;

    .line 46
    .line 47
    .line 48
    move-result-object v5

    .line 49
    invoke-virtual {v5}, Ljava/util/regex/Matcher;->find()Z

    .line 50
    .line 51
    .line 52
    move-result v5

    .line 53
    sget-object v9, Lpo0;->d:Ljava/util/regex/Pattern;

    .line 54
    .line 55
    invoke-virtual {v9, v1}, Ljava/util/regex/Pattern;->matcher(Ljava/lang/CharSequence;)Ljava/util/regex/Matcher;

    .line 56
    .line 57
    .line 58
    move-result-object v9

    .line 59
    invoke-virtual {v9}, Ljava/util/regex/Matcher;->find()Z

    .line 60
    .line 61
    .line 62
    move-result v9

    .line 63
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 64
    .line 65
    .line 66
    move-result v10

    .line 67
    const/16 v11, 0x13

    .line 68
    .line 69
    if-ne v10, v11, :cond_2

    .line 70
    .line 71
    if-nez v5, :cond_1

    .line 72
    .line 73
    if-eqz v9, :cond_2

    .line 74
    .line 75
    :cond_1
    if-eqz v9, :cond_3

    .line 76
    .line 77
    const-string v5, "-"

    .line 78
    .line 79
    const-string v9, ":"

    .line 80
    .line 81
    invoke-virtual {v1, v5, v9}, Ljava/lang/String;->replaceAll(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 82
    .line 83
    .line 84
    move-result-object v1

    .line 85
    goto :goto_0

    .line 86
    :cond_2
    new-instance v2, Ljava/lang/StringBuilder;

    .line 87
    .line 88
    invoke-direct {v2, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 89
    .line 90
    .line 91
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 92
    .line 93
    .line 94
    invoke-virtual {v2, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 95
    .line 96
    .line 97
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 98
    .line 99
    .line 100
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 101
    .line 102
    .line 103
    move-result-object v0

    .line 104
    invoke-static {v8, v0}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 105
    .line 106
    .line 107
    return-void

    .line 108
    :cond_3
    :goto_0
    const-string v5, "ISOSpeedRatings"

    .line 109
    .line 110
    invoke-virtual {v5, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 111
    .line 112
    .line 113
    move-result v5

    .line 114
    if-eqz v5, :cond_4

    .line 115
    .line 116
    const-string v0, "PhotographicSensitivity"

    .line 117
    .line 118
    :cond_4
    move-object v5, v0

    .line 119
    const/4 v0, 0x3

    .line 120
    const/4 v9, 0x2

    .line 121
    const/4 v10, 0x1

    .line 122
    if-eqz v1, :cond_7

    .line 123
    .line 124
    sget-object v11, Lqo0;->d:Ljava/util/HashSet;

    .line 125
    .line 126
    invoke-virtual {v11, v5}, Ljava/util/HashSet;->contains(Ljava/lang/Object;)Z

    .line 127
    .line 128
    .line 129
    move-result v11

    .line 130
    if-eqz v11, :cond_7

    .line 131
    .line 132
    const-string v11, "GPSTimeStamp"

    .line 133
    .line 134
    invoke-virtual {v5, v11}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 135
    .line 136
    .line 137
    move-result v11

    .line 138
    if-eqz v11, :cond_6

    .line 139
    .line 140
    sget-object v3, Lpo0;->b:Ljava/util/regex/Pattern;

    .line 141
    .line 142
    invoke-virtual {v3, v1}, Ljava/util/regex/Pattern;->matcher(Ljava/lang/CharSequence;)Ljava/util/regex/Matcher;

    .line 143
    .line 144
    .line 145
    move-result-object v3

    .line 146
    invoke-virtual {v3}, Ljava/util/regex/Matcher;->find()Z

    .line 147
    .line 148
    .line 149
    move-result v11

    .line 150
    if-nez v11, :cond_5

    .line 151
    .line 152
    new-instance v0, Ljava/lang/StringBuilder;

    .line 153
    .line 154
    invoke-direct {v0, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 155
    .line 156
    .line 157
    invoke-virtual {v0, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 158
    .line 159
    .line 160
    invoke-virtual {v0, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 161
    .line 162
    .line 163
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 164
    .line 165
    .line 166
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 167
    .line 168
    .line 169
    move-result-object v0

    .line 170
    invoke-static {v8, v0}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 171
    .line 172
    .line 173
    return-void

    .line 174
    :cond_5
    new-instance v1, Ljava/lang/StringBuilder;

    .line 175
    .line 176
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 177
    .line 178
    .line 179
    invoke-virtual {v3, v10}, Ljava/util/regex/Matcher;->group(I)Ljava/lang/String;

    .line 180
    .line 181
    .line 182
    move-result-object v6

    .line 183
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 184
    .line 185
    .line 186
    invoke-static {v6}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 187
    .line 188
    .line 189
    move-result v6

    .line 190
    invoke-virtual {v1, v6}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 191
    .line 192
    .line 193
    const-string v6, "/1,"

    .line 194
    .line 195
    invoke-virtual {v1, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 196
    .line 197
    .line 198
    invoke-virtual {v3, v9}, Ljava/util/regex/Matcher;->group(I)Ljava/lang/String;

    .line 199
    .line 200
    .line 201
    move-result-object v7

    .line 202
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 203
    .line 204
    .line 205
    invoke-static {v7}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 206
    .line 207
    .line 208
    move-result v7

    .line 209
    invoke-virtual {v1, v7}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 210
    .line 211
    .line 212
    invoke-virtual {v1, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 213
    .line 214
    .line 215
    invoke-virtual {v3, v0}, Ljava/util/regex/Matcher;->group(I)Ljava/lang/String;

    .line 216
    .line 217
    .line 218
    move-result-object v3

    .line 219
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 220
    .line 221
    .line 222
    invoke-static {v3}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 223
    .line 224
    .line 225
    move-result v3

    .line 226
    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 227
    .line 228
    .line 229
    const-string v3, "/1"

    .line 230
    .line 231
    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 232
    .line 233
    .line 234
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 235
    .line 236
    .line 237
    move-result-object v1

    .line 238
    goto :goto_1

    .line 239
    :cond_6
    :try_start_0
    invoke-static {v1}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 240
    .line 241
    .line 242
    move-result-wide v11

    .line 243
    const-wide v13, 0x40c3880000000000L    # 10000.0

    .line 244
    .line 245
    .line 246
    .line 247
    .line 248
    mul-double/2addr v11, v13

    .line 249
    double-to-long v11, v11

    .line 250
    new-instance v13, Ljava/lang/StringBuilder;

    .line 251
    .line 252
    invoke-direct {v13}, Ljava/lang/StringBuilder;-><init>()V

    .line 253
    .line 254
    .line 255
    invoke-virtual {v13, v11, v12}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 256
    .line 257
    .line 258
    invoke-virtual {v13, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 259
    .line 260
    .line 261
    invoke-virtual {v13}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 262
    .line 263
    .line 264
    move-result-object v1
    :try_end_0
    .catch Ljava/lang/NumberFormatException; {:try_start_0 .. :try_end_0} :catch_0

    .line 265
    goto :goto_1

    .line 266
    :catch_0
    move-exception v0

    .line 267
    invoke-static {v7, v5, v6, v1}, Lc70;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 268
    .line 269
    .line 270
    move-result-object v1

    .line 271
    invoke-static {v8, v1, v0}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 272
    .line 273
    .line 274
    return-void

    .line 275
    :cond_7
    :goto_1
    const/4 v3, 0x0

    .line 276
    move v6, v3

    .line 277
    :goto_2
    sget-object v7, Lqo0;->b:[Lzo0;

    .line 278
    .line 279
    const/4 v7, 0x4

    .line 280
    if-ge v6, v7, :cond_19

    .line 281
    .line 282
    sget-object v7, Lpo0;->e:Ljava/util/ArrayList;

    .line 283
    .line 284
    invoke-interface {v7, v6}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 285
    .line 286
    .line 287
    move-result-object v7

    .line 288
    check-cast v7, Ljava/util/HashMap;

    .line 289
    .line 290
    invoke-virtual {v7, v5}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 291
    .line 292
    .line 293
    move-result-object v7

    .line 294
    check-cast v7, Lzo0;

    .line 295
    .line 296
    if-eqz v7, :cond_8

    .line 297
    .line 298
    iget v8, v7, Lzo0;->d:I

    .line 299
    .line 300
    iget-byte v7, v7, Lzo0;->c:B

    .line 301
    .line 302
    if-nez v1, :cond_9

    .line 303
    .line 304
    invoke-interface {v2, v6}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 305
    .line 306
    .line 307
    move-result-object v7

    .line 308
    check-cast v7, Ljava/util/Map;

    .line 309
    .line 310
    invoke-interface {v7, v5}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 311
    .line 312
    .line 313
    :cond_8
    :goto_3
    move v11, v9

    .line 314
    move v8, v10

    .line 315
    move v10, v0

    .line 316
    goto/16 :goto_13

    .line 317
    .line 318
    :cond_9
    invoke-static {v1}, Lpo0;->a(Ljava/lang/String;)Landroid/util/Pair;

    .line 319
    .line 320
    .line 321
    move-result-object v11

    .line 322
    iget-object v12, v11, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 323
    .line 324
    check-cast v12, Ljava/lang/Integer;

    .line 325
    .line 326
    invoke-virtual {v12}, Ljava/lang/Integer;->intValue()I

    .line 327
    .line 328
    .line 329
    move-result v12

    .line 330
    const/4 v13, -0x1

    .line 331
    if-eq v7, v12, :cond_b

    .line 332
    .line 333
    iget-object v12, v11, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 334
    .line 335
    check-cast v12, Ljava/lang/Integer;

    .line 336
    .line 337
    invoke-virtual {v12}, Ljava/lang/Integer;->intValue()I

    .line 338
    .line 339
    .line 340
    move-result v12

    .line 341
    if-eq v7, v12, :cond_b

    .line 342
    .line 343
    if-eq v8, v13, :cond_a

    .line 344
    .line 345
    iget-object v12, v11, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 346
    .line 347
    check-cast v12, Ljava/lang/Integer;

    .line 348
    .line 349
    invoke-virtual {v12}, Ljava/lang/Integer;->intValue()I

    .line 350
    .line 351
    .line 352
    move-result v12

    .line 353
    if-eq v8, v12, :cond_c

    .line 354
    .line 355
    iget-object v11, v11, Landroid/util/Pair;->second:Ljava/lang/Object;

    .line 356
    .line 357
    check-cast v11, Ljava/lang/Integer;

    .line 358
    .line 359
    invoke-virtual {v11}, Ljava/lang/Integer;->intValue()I

    .line 360
    .line 361
    .line 362
    move-result v11

    .line 363
    if-eq v8, v11, :cond_c

    .line 364
    .line 365
    :cond_a
    if-eq v7, v10, :cond_b

    .line 366
    .line 367
    const/4 v8, 0x7

    .line 368
    if-eq v7, v8, :cond_b

    .line 369
    .line 370
    if-ne v7, v9, :cond_8

    .line 371
    .line 372
    :cond_b
    move v8, v7

    .line 373
    :cond_c
    const-string v7, "/"

    .line 374
    .line 375
    const-string v11, ","

    .line 376
    .line 377
    packed-switch v8, :pswitch_data_0

    .line 378
    .line 379
    .line 380
    :pswitch_0
    goto :goto_3

    .line 381
    :pswitch_1
    invoke-virtual {v1, v11, v13}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 382
    .line 383
    .line 384
    move-result-object v7

    .line 385
    array-length v8, v7

    .line 386
    new-array v11, v8, [D

    .line 387
    .line 388
    move v12, v3

    .line 389
    :goto_4
    array-length v13, v7

    .line 390
    if-ge v12, v13, :cond_d

    .line 391
    .line 392
    aget-object v13, v7, v12

    .line 393
    .line 394
    invoke-static {v13}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 395
    .line 396
    .line 397
    move-result-wide v13

    .line 398
    aput-wide v13, v11, v12

    .line 399
    .line 400
    add-int/lit8 v12, v12, 0x1

    .line 401
    .line 402
    goto :goto_4

    .line 403
    :cond_d
    invoke-interface {v2, v6}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 404
    .line 405
    .line 406
    move-result-object v7

    .line 407
    check-cast v7, Ljava/util/Map;

    .line 408
    .line 409
    sget-object v12, Lmo0;->f:[I

    .line 410
    .line 411
    const/16 v13, 0xc

    .line 412
    .line 413
    aget v12, v12, v13

    .line 414
    .line 415
    mul-int/2addr v12, v8

    .line 416
    new-array v12, v12, [B

    .line 417
    .line 418
    invoke-static {v12}, Ljava/nio/ByteBuffer;->wrap([B)Ljava/nio/ByteBuffer;

    .line 419
    .line 420
    .line 421
    move-result-object v12

    .line 422
    invoke-virtual {v12, v4}, Ljava/nio/ByteBuffer;->order(Ljava/nio/ByteOrder;)Ljava/nio/ByteBuffer;

    .line 423
    .line 424
    .line 425
    move v14, v3

    .line 426
    :goto_5
    move/from16 p0, v10

    .line 427
    .line 428
    if-ge v14, v8, :cond_e

    .line 429
    .line 430
    move-object/from16 p1, v11

    .line 431
    .line 432
    aget-wide v10, p1, v14

    .line 433
    .line 434
    invoke-virtual {v12, v10, v11}, Ljava/nio/ByteBuffer;->putDouble(D)Ljava/nio/ByteBuffer;

    .line 435
    .line 436
    .line 437
    add-int/lit8 v14, v14, 0x1

    .line 438
    .line 439
    move/from16 v10, p0

    .line 440
    .line 441
    move-object/from16 v11, p1

    .line 442
    .line 443
    goto :goto_5

    .line 444
    :cond_e
    new-instance v10, Lmo0;

    .line 445
    .line 446
    invoke-virtual {v12}, Ljava/nio/ByteBuffer;->array()[B

    .line 447
    .line 448
    .line 449
    move-result-object v11

    .line 450
    invoke-direct {v10, v11, v13, v8}, Lmo0;-><init>([BII)V

    .line 451
    .line 452
    .line 453
    invoke-interface {v7, v5, v10}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 454
    .line 455
    .line 456
    move/from16 v8, p0

    .line 457
    .line 458
    move v10, v0

    .line 459
    :goto_6
    move v11, v9

    .line 460
    goto/16 :goto_13

    .line 461
    .line 462
    :pswitch_2
    move/from16 p0, v10

    .line 463
    .line 464
    invoke-virtual {v1, v11, v13}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 465
    .line 466
    .line 467
    move-result-object v8

    .line 468
    array-length v10, v8

    .line 469
    new-array v11, v10, [Lgo1;

    .line 470
    .line 471
    move v12, v3

    .line 472
    :goto_7
    array-length v14, v8

    .line 473
    if-ge v12, v14, :cond_f

    .line 474
    .line 475
    aget-object v14, v8, v12

    .line 476
    .line 477
    invoke-virtual {v14, v7, v13}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 478
    .line 479
    .line 480
    move-result-object v14

    .line 481
    new-instance v15, Lgo1;

    .line 482
    .line 483
    aget-object v16, v14, v3

    .line 484
    .line 485
    move/from16 p1, v0

    .line 486
    .line 487
    move-object/from16 p2, v1

    .line 488
    .line 489
    invoke-static/range {v16 .. v16}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 490
    .line 491
    .line 492
    move-result-wide v0

    .line 493
    double-to-long v0, v0

    .line 494
    aget-object v14, v14, p0

    .line 495
    .line 496
    invoke-static {v14}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 497
    .line 498
    .line 499
    move-result-wide v13

    .line 500
    double-to-long v13, v13

    .line 501
    invoke-direct {v15, v0, v1, v13, v14}, Lgo1;-><init>(JJ)V

    .line 502
    .line 503
    .line 504
    aput-object v15, v11, v12

    .line 505
    .line 506
    add-int/lit8 v12, v12, 0x1

    .line 507
    .line 508
    move/from16 v0, p1

    .line 509
    .line 510
    move-object/from16 v1, p2

    .line 511
    .line 512
    const/4 v13, -0x1

    .line 513
    goto :goto_7

    .line 514
    :cond_f
    move/from16 p1, v0

    .line 515
    .line 516
    move-object/from16 p2, v1

    .line 517
    .line 518
    invoke-interface {v2, v6}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 519
    .line 520
    .line 521
    move-result-object v0

    .line 522
    check-cast v0, Ljava/util/Map;

    .line 523
    .line 524
    sget-object v1, Lmo0;->f:[I

    .line 525
    .line 526
    const/16 v7, 0xa

    .line 527
    .line 528
    aget v1, v1, v7

    .line 529
    .line 530
    mul-int/2addr v1, v10

    .line 531
    new-array v1, v1, [B

    .line 532
    .line 533
    invoke-static {v1}, Ljava/nio/ByteBuffer;->wrap([B)Ljava/nio/ByteBuffer;

    .line 534
    .line 535
    .line 536
    move-result-object v1

    .line 537
    invoke-virtual {v1, v4}, Ljava/nio/ByteBuffer;->order(Ljava/nio/ByteOrder;)Ljava/nio/ByteBuffer;

    .line 538
    .line 539
    .line 540
    move v8, v3

    .line 541
    :goto_8
    if-ge v8, v10, :cond_10

    .line 542
    .line 543
    aget-object v12, v11, v8

    .line 544
    .line 545
    iget-wide v13, v12, Lgo1;->a:J

    .line 546
    .line 547
    long-to-int v13, v13

    .line 548
    invoke-virtual {v1, v13}, Ljava/nio/ByteBuffer;->putInt(I)Ljava/nio/ByteBuffer;

    .line 549
    .line 550
    .line 551
    iget-wide v12, v12, Lgo1;->b:J

    .line 552
    .line 553
    long-to-int v12, v12

    .line 554
    invoke-virtual {v1, v12}, Ljava/nio/ByteBuffer;->putInt(I)Ljava/nio/ByteBuffer;

    .line 555
    .line 556
    .line 557
    add-int/lit8 v8, v8, 0x1

    .line 558
    .line 559
    goto :goto_8

    .line 560
    :cond_10
    new-instance v8, Lmo0;

    .line 561
    .line 562
    invoke-virtual {v1}, Ljava/nio/ByteBuffer;->array()[B

    .line 563
    .line 564
    .line 565
    move-result-object v1

    .line 566
    invoke-direct {v8, v1, v7, v10}, Lmo0;-><init>([BII)V

    .line 567
    .line 568
    .line 569
    invoke-interface {v0, v5, v8}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 570
    .line 571
    .line 572
    move/from16 v8, p0

    .line 573
    .line 574
    move/from16 v10, p1

    .line 575
    .line 576
    move-object/from16 v1, p2

    .line 577
    .line 578
    goto :goto_6

    .line 579
    :pswitch_3
    move/from16 p1, v0

    .line 580
    .line 581
    move/from16 p0, v10

    .line 582
    .line 583
    move v0, v13

    .line 584
    invoke-virtual {v1, v11, v0}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 585
    .line 586
    .line 587
    move-result-object v0

    .line 588
    array-length v7, v0

    .line 589
    new-array v8, v7, [I

    .line 590
    .line 591
    move v10, v3

    .line 592
    :goto_9
    array-length v11, v0

    .line 593
    if-ge v10, v11, :cond_11

    .line 594
    .line 595
    aget-object v11, v0, v10

    .line 596
    .line 597
    invoke-static {v11}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 598
    .line 599
    .line 600
    move-result v11

    .line 601
    aput v11, v8, v10

    .line 602
    .line 603
    add-int/lit8 v10, v10, 0x1

    .line 604
    .line 605
    goto :goto_9

    .line 606
    :cond_11
    invoke-interface {v2, v6}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 607
    .line 608
    .line 609
    move-result-object v0

    .line 610
    check-cast v0, Ljava/util/Map;

    .line 611
    .line 612
    sget-object v10, Lmo0;->f:[I

    .line 613
    .line 614
    const/16 v11, 0x9

    .line 615
    .line 616
    aget v10, v10, v11

    .line 617
    .line 618
    mul-int/2addr v10, v7

    .line 619
    new-array v10, v10, [B

    .line 620
    .line 621
    invoke-static {v10}, Ljava/nio/ByteBuffer;->wrap([B)Ljava/nio/ByteBuffer;

    .line 622
    .line 623
    .line 624
    move-result-object v10

    .line 625
    invoke-virtual {v10, v4}, Ljava/nio/ByteBuffer;->order(Ljava/nio/ByteOrder;)Ljava/nio/ByteBuffer;

    .line 626
    .line 627
    .line 628
    move v12, v3

    .line 629
    :goto_a
    if-ge v12, v7, :cond_12

    .line 630
    .line 631
    aget v13, v8, v12

    .line 632
    .line 633
    invoke-virtual {v10, v13}, Ljava/nio/ByteBuffer;->putInt(I)Ljava/nio/ByteBuffer;

    .line 634
    .line 635
    .line 636
    add-int/lit8 v12, v12, 0x1

    .line 637
    .line 638
    goto :goto_a

    .line 639
    :cond_12
    new-instance v8, Lmo0;

    .line 640
    .line 641
    invoke-virtual {v10}, Ljava/nio/ByteBuffer;->array()[B

    .line 642
    .line 643
    .line 644
    move-result-object v10

    .line 645
    invoke-direct {v8, v10, v11, v7}, Lmo0;-><init>([BII)V

    .line 646
    .line 647
    .line 648
    invoke-interface {v0, v5, v8}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 649
    .line 650
    .line 651
    move/from16 v8, p0

    .line 652
    .line 653
    move/from16 v10, p1

    .line 654
    .line 655
    goto/16 :goto_6

    .line 656
    .line 657
    :pswitch_4
    move/from16 p1, v0

    .line 658
    .line 659
    move/from16 p0, v10

    .line 660
    .line 661
    move v0, v13

    .line 662
    invoke-virtual {v1, v11, v0}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 663
    .line 664
    .line 665
    move-result-object v8

    .line 666
    array-length v10, v8

    .line 667
    new-array v11, v10, [Lgo1;

    .line 668
    .line 669
    move v12, v3

    .line 670
    :goto_b
    array-length v13, v8

    .line 671
    if-ge v12, v13, :cond_13

    .line 672
    .line 673
    aget-object v13, v8, v12

    .line 674
    .line 675
    invoke-virtual {v13, v7, v0}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 676
    .line 677
    .line 678
    move-result-object v13

    .line 679
    new-instance v0, Lgo1;

    .line 680
    .line 681
    aget-object v14, v13, v3

    .line 682
    .line 683
    invoke-static {v14}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 684
    .line 685
    .line 686
    move-result-wide v14

    .line 687
    double-to-long v14, v14

    .line 688
    aget-object v13, v13, p0

    .line 689
    .line 690
    move/from16 v17, v10

    .line 691
    .line 692
    invoke-static {v13}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 693
    .line 694
    .line 695
    move-result-wide v9

    .line 696
    double-to-long v9, v9

    .line 697
    invoke-direct {v0, v14, v15, v9, v10}, Lgo1;-><init>(JJ)V

    .line 698
    .line 699
    .line 700
    aput-object v0, v11, v12

    .line 701
    .line 702
    add-int/lit8 v12, v12, 0x1

    .line 703
    .line 704
    move/from16 v10, v17

    .line 705
    .line 706
    const/4 v0, -0x1

    .line 707
    goto :goto_b

    .line 708
    :cond_13
    move/from16 v17, v10

    .line 709
    .line 710
    invoke-interface {v2, v6}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 711
    .line 712
    .line 713
    move-result-object v0

    .line 714
    check-cast v0, Ljava/util/Map;

    .line 715
    .line 716
    sget-object v7, Lmo0;->f:[I

    .line 717
    .line 718
    const/4 v8, 0x5

    .line 719
    aget v7, v7, v8

    .line 720
    .line 721
    mul-int v7, v7, v17

    .line 722
    .line 723
    new-array v7, v7, [B

    .line 724
    .line 725
    invoke-static {v7}, Ljava/nio/ByteBuffer;->wrap([B)Ljava/nio/ByteBuffer;

    .line 726
    .line 727
    .line 728
    move-result-object v7

    .line 729
    invoke-virtual {v7, v4}, Ljava/nio/ByteBuffer;->order(Ljava/nio/ByteOrder;)Ljava/nio/ByteBuffer;

    .line 730
    .line 731
    .line 732
    move v10, v3

    .line 733
    move/from16 v9, v17

    .line 734
    .line 735
    :goto_c
    if-ge v10, v9, :cond_14

    .line 736
    .line 737
    aget-object v12, v11, v10

    .line 738
    .line 739
    iget-wide v13, v12, Lgo1;->a:J

    .line 740
    .line 741
    long-to-int v13, v13

    .line 742
    invoke-virtual {v7, v13}, Ljava/nio/ByteBuffer;->putInt(I)Ljava/nio/ByteBuffer;

    .line 743
    .line 744
    .line 745
    iget-wide v12, v12, Lgo1;->b:J

    .line 746
    .line 747
    long-to-int v12, v12

    .line 748
    invoke-virtual {v7, v12}, Ljava/nio/ByteBuffer;->putInt(I)Ljava/nio/ByteBuffer;

    .line 749
    .line 750
    .line 751
    add-int/lit8 v10, v10, 0x1

    .line 752
    .line 753
    goto :goto_c

    .line 754
    :cond_14
    new-instance v10, Lmo0;

    .line 755
    .line 756
    invoke-virtual {v7}, Ljava/nio/ByteBuffer;->array()[B

    .line 757
    .line 758
    .line 759
    move-result-object v7

    .line 760
    invoke-direct {v10, v7, v8, v9}, Lmo0;-><init>([BII)V

    .line 761
    .line 762
    .line 763
    invoke-interface {v0, v5, v10}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 764
    .line 765
    .line 766
    :goto_d
    const/4 v11, 0x2

    .line 767
    move/from16 v8, p0

    .line 768
    .line 769
    move/from16 v10, p1

    .line 770
    .line 771
    goto/16 :goto_13

    .line 772
    .line 773
    :pswitch_5
    move/from16 p1, v0

    .line 774
    .line 775
    move/from16 p0, v10

    .line 776
    .line 777
    move v0, v13

    .line 778
    invoke-virtual {v1, v11, v0}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 779
    .line 780
    .line 781
    move-result-object v0

    .line 782
    array-length v7, v0

    .line 783
    new-array v7, v7, [J

    .line 784
    .line 785
    move v8, v3

    .line 786
    :goto_e
    array-length v9, v0

    .line 787
    if-ge v8, v9, :cond_15

    .line 788
    .line 789
    aget-object v9, v0, v8

    .line 790
    .line 791
    invoke-static {v9}, Ljava/lang/Long;->parseLong(Ljava/lang/String;)J

    .line 792
    .line 793
    .line 794
    move-result-wide v9

    .line 795
    aput-wide v9, v7, v8

    .line 796
    .line 797
    add-int/lit8 v8, v8, 0x1

    .line 798
    .line 799
    goto :goto_e

    .line 800
    :cond_15
    invoke-interface {v2, v6}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 801
    .line 802
    .line 803
    move-result-object v0

    .line 804
    check-cast v0, Ljava/util/Map;

    .line 805
    .line 806
    invoke-static {v7, v4}, Lmo0;->b([JLjava/nio/ByteOrder;)Lmo0;

    .line 807
    .line 808
    .line 809
    move-result-object v7

    .line 810
    invoke-interface {v0, v5, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 811
    .line 812
    .line 813
    goto :goto_d

    .line 814
    :pswitch_6
    move/from16 p1, v0

    .line 815
    .line 816
    move/from16 p0, v10

    .line 817
    .line 818
    move v0, v13

    .line 819
    invoke-virtual {v1, v11, v0}, Ljava/lang/String;->split(Ljava/lang/String;I)[Ljava/lang/String;

    .line 820
    .line 821
    .line 822
    move-result-object v0

    .line 823
    array-length v7, v0

    .line 824
    new-array v8, v7, [I

    .line 825
    .line 826
    move v9, v3

    .line 827
    :goto_f
    array-length v10, v0

    .line 828
    if-ge v9, v10, :cond_16

    .line 829
    .line 830
    aget-object v10, v0, v9

    .line 831
    .line 832
    invoke-static {v10}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 833
    .line 834
    .line 835
    move-result v10

    .line 836
    aput v10, v8, v9

    .line 837
    .line 838
    add-int/lit8 v9, v9, 0x1

    .line 839
    .line 840
    goto :goto_f

    .line 841
    :cond_16
    invoke-interface {v2, v6}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 842
    .line 843
    .line 844
    move-result-object v0

    .line 845
    check-cast v0, Ljava/util/Map;

    .line 846
    .line 847
    sget-object v9, Lmo0;->f:[I

    .line 848
    .line 849
    aget v9, v9, p1

    .line 850
    .line 851
    mul-int/2addr v9, v7

    .line 852
    new-array v9, v9, [B

    .line 853
    .line 854
    invoke-static {v9}, Ljava/nio/ByteBuffer;->wrap([B)Ljava/nio/ByteBuffer;

    .line 855
    .line 856
    .line 857
    move-result-object v9

    .line 858
    invoke-virtual {v9, v4}, Ljava/nio/ByteBuffer;->order(Ljava/nio/ByteOrder;)Ljava/nio/ByteBuffer;

    .line 859
    .line 860
    .line 861
    move v10, v3

    .line 862
    :goto_10
    if-ge v10, v7, :cond_17

    .line 863
    .line 864
    aget v11, v8, v10

    .line 865
    .line 866
    int-to-short v11, v11

    .line 867
    invoke-virtual {v9, v11}, Ljava/nio/ByteBuffer;->putShort(S)Ljava/nio/ByteBuffer;

    .line 868
    .line 869
    .line 870
    add-int/lit8 v10, v10, 0x1

    .line 871
    .line 872
    goto :goto_10

    .line 873
    :cond_17
    new-instance v8, Lmo0;

    .line 874
    .line 875
    invoke-virtual {v9}, Ljava/nio/ByteBuffer;->array()[B

    .line 876
    .line 877
    .line 878
    move-result-object v9

    .line 879
    move/from16 v10, p1

    .line 880
    .line 881
    invoke-direct {v8, v9, v10, v7}, Lmo0;-><init>([BII)V

    .line 882
    .line 883
    .line 884
    invoke-interface {v0, v5, v8}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 885
    .line 886
    .line 887
    const/4 v11, 0x2

    .line 888
    :goto_11
    move/from16 v8, p0

    .line 889
    .line 890
    goto :goto_13

    .line 891
    :pswitch_7
    move/from16 p0, v10

    .line 892
    .line 893
    move v10, v0

    .line 894
    invoke-interface {v2, v6}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 895
    .line 896
    .line 897
    move-result-object v0

    .line 898
    check-cast v0, Ljava/util/Map;

    .line 899
    .line 900
    sget-object v7, Lmo0;->d:Ljava/nio/charset/Charset;

    .line 901
    .line 902
    const-string v7, "\u0000"

    .line 903
    .line 904
    invoke-virtual {v1, v7}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 905
    .line 906
    .line 907
    move-result-object v7

    .line 908
    sget-object v8, Lmo0;->d:Ljava/nio/charset/Charset;

    .line 909
    .line 910
    invoke-virtual {v7, v8}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 911
    .line 912
    .line 913
    move-result-object v7

    .line 914
    new-instance v8, Lmo0;

    .line 915
    .line 916
    array-length v9, v7

    .line 917
    const/4 v11, 0x2

    .line 918
    invoke-direct {v8, v7, v11, v9}, Lmo0;-><init>([BII)V

    .line 919
    .line 920
    .line 921
    invoke-interface {v0, v5, v8}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 922
    .line 923
    .line 924
    goto :goto_11

    .line 925
    :pswitch_8
    move v11, v9

    .line 926
    move/from16 p0, v10

    .line 927
    .line 928
    move v10, v0

    .line 929
    invoke-interface {v2, v6}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 930
    .line 931
    .line 932
    move-result-object v0

    .line 933
    check-cast v0, Ljava/util/Map;

    .line 934
    .line 935
    sget-object v7, Lmo0;->d:Ljava/nio/charset/Charset;

    .line 936
    .line 937
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 938
    .line 939
    .line 940
    move-result v7

    .line 941
    move/from16 v8, p0

    .line 942
    .line 943
    if-ne v7, v8, :cond_18

    .line 944
    .line 945
    invoke-virtual {v1, v3}, Ljava/lang/String;->charAt(I)C

    .line 946
    .line 947
    .line 948
    move-result v7

    .line 949
    const/16 v9, 0x30

    .line 950
    .line 951
    if-lt v7, v9, :cond_18

    .line 952
    .line 953
    invoke-virtual {v1, v3}, Ljava/lang/String;->charAt(I)C

    .line 954
    .line 955
    .line 956
    move-result v7

    .line 957
    const/16 v12, 0x31

    .line 958
    .line 959
    if-gt v7, v12, :cond_18

    .line 960
    .line 961
    invoke-virtual {v1, v3}, Ljava/lang/String;->charAt(I)C

    .line 962
    .line 963
    .line 964
    move-result v7

    .line 965
    sub-int/2addr v7, v9

    .line 966
    int-to-byte v7, v7

    .line 967
    new-array v9, v8, [B

    .line 968
    .line 969
    aput-byte v7, v9, v3

    .line 970
    .line 971
    new-instance v7, Lmo0;

    .line 972
    .line 973
    invoke-direct {v7, v9, v8, v8}, Lmo0;-><init>([BII)V

    .line 974
    .line 975
    .line 976
    goto :goto_12

    .line 977
    :cond_18
    sget-object v7, Lmo0;->d:Ljava/nio/charset/Charset;

    .line 978
    .line 979
    invoke-virtual {v1, v7}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 980
    .line 981
    .line 982
    move-result-object v7

    .line 983
    new-instance v9, Lmo0;

    .line 984
    .line 985
    array-length v12, v7

    .line 986
    invoke-direct {v9, v7, v8, v12}, Lmo0;-><init>([BII)V

    .line 987
    .line 988
    .line 989
    move-object v7, v9

    .line 990
    :goto_12
    invoke-interface {v0, v5, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 991
    .line 992
    .line 993
    :goto_13
    add-int/lit8 v6, v6, 0x1

    .line 994
    .line 995
    move v0, v10

    .line 996
    move v9, v11

    .line 997
    move v10, v8

    .line 998
    goto/16 :goto_2

    .line 999
    .line 1000
    :cond_19
    return-void

    .line 1001
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_0
        :pswitch_7
        :pswitch_0
        :pswitch_3
        :pswitch_2
        :pswitch_0
        :pswitch_1
    .end packed-switch
.end method

.method public final d(I)V
    .locals 2

    .line 1
    if-eqz p1, :cond_3

    .line 2
    .line 3
    const/16 v0, 0x5a

    .line 4
    .line 5
    if-eq p1, v0, :cond_2

    .line 6
    .line 7
    const/16 v0, 0xb4

    .line 8
    .line 9
    if-eq p1, v0, :cond_1

    .line 10
    .line 11
    const/16 v0, 0x10e

    .line 12
    .line 13
    if-eq p1, v0, :cond_0

    .line 14
    .line 15
    new-instance v0, Ljava/lang/StringBuilder;

    .line 16
    .line 17
    const-string v1, "Unexpected orientation value: "

    .line 18
    .line 19
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string p1, ". Must be one of 0, 90, 180, 270."

    .line 26
    .line 27
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object p1

    .line 34
    const-string v0, "ExifData"

    .line 35
    .line 36
    invoke-static {v0, p1}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    const/4 p1, 0x0

    .line 40
    goto :goto_0

    .line 41
    :cond_0
    const/16 p1, 0x8

    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_1
    const/4 p1, 0x3

    .line 45
    goto :goto_0

    .line 46
    :cond_2
    const/4 p1, 0x6

    .line 47
    goto :goto_0

    .line 48
    :cond_3
    const/4 p1, 0x1

    .line 49
    :goto_0
    invoke-static {p1}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object p1

    .line 53
    iget-object v0, p0, Lpo0;->a:Ljava/util/ArrayList;

    .line 54
    .line 55
    const-string v1, "Orientation"

    .line 56
    .line 57
    invoke-virtual {p0, v1, p1, v0}, Lpo0;->c(Ljava/lang/String;Ljava/lang/String;Ljava/util/List;)V

    .line 58
    .line 59
    .line 60
    return-void
.end method
