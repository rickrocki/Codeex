.class public abstract Lm53;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Ljava/util/LinkedHashMap;


# direct methods
.method static constructor <clinit>()V
    .locals 18

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 3
    .line 4
    .line 5
    move-result-object v0

    .line 6
    new-instance v1, Li12;

    .line 7
    .line 8
    sget-object v2, Lcg;->d:Lcg;

    .line 9
    .line 10
    invoke-direct {v1, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 11
    .line 12
    .line 13
    const/4 v3, 0x2

    .line 14
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 15
    .line 16
    .line 17
    move-result-object v3

    .line 18
    new-instance v4, Li12;

    .line 19
    .line 20
    sget-object v5, Lcg;->g:Lcg;

    .line 21
    .line 22
    invoke-direct {v4, v3, v5}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 23
    .line 24
    .line 25
    const/16 v6, 0x1000

    .line 26
    .line 27
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 28
    .line 29
    .line 30
    move-result-object v6

    .line 31
    new-instance v7, Li12;

    .line 32
    .line 33
    sget-object v8, Lcg;->h:Lcg;

    .line 34
    .line 35
    invoke-direct {v7, v6, v8}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 36
    .line 37
    .line 38
    const/16 v9, 0x2000

    .line 39
    .line 40
    invoke-static {v9}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 41
    .line 42
    .line 43
    move-result-object v9

    .line 44
    new-instance v10, Li12;

    .line 45
    .line 46
    invoke-direct {v10, v9, v8}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 47
    .line 48
    .line 49
    filled-new-array {v1, v4, v7, v10}, [Li12;

    .line 50
    .line 51
    .line 52
    move-result-object v1

    .line 53
    invoke-static {v1}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 54
    .line 55
    .line 56
    move-result-object v1

    .line 57
    new-instance v4, Li12;

    .line 58
    .line 59
    invoke-direct {v4, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 60
    .line 61
    .line 62
    new-instance v7, Li12;

    .line 63
    .line 64
    invoke-direct {v7, v3, v5}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 65
    .line 66
    .line 67
    new-instance v10, Li12;

    .line 68
    .line 69
    invoke-direct {v10, v6, v8}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 70
    .line 71
    .line 72
    new-instance v11, Li12;

    .line 73
    .line 74
    invoke-direct {v11, v9, v8}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 75
    .line 76
    .line 77
    filled-new-array {v4, v7, v10, v11}, [Li12;

    .line 78
    .line 79
    .line 80
    move-result-object v4

    .line 81
    invoke-static {v4}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 82
    .line 83
    .line 84
    move-result-object v4

    .line 85
    new-instance v10, Li12;

    .line 86
    .line 87
    invoke-direct {v10, v0, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 88
    .line 89
    .line 90
    const/4 v7, 0x4

    .line 91
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 92
    .line 93
    .line 94
    move-result-object v7

    .line 95
    new-instance v11, Li12;

    .line 96
    .line 97
    invoke-direct {v11, v7, v5}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 98
    .line 99
    .line 100
    new-instance v12, Li12;

    .line 101
    .line 102
    invoke-direct {v12, v6, v8}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 103
    .line 104
    .line 105
    const/16 v7, 0x4000

    .line 106
    .line 107
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 108
    .line 109
    .line 110
    move-result-object v7

    .line 111
    new-instance v13, Li12;

    .line 112
    .line 113
    invoke-direct {v13, v7, v8}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 114
    .line 115
    .line 116
    new-instance v14, Li12;

    .line 117
    .line 118
    invoke-direct {v14, v3, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 119
    .line 120
    .line 121
    const/16 v2, 0x8

    .line 122
    .line 123
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 124
    .line 125
    .line 126
    move-result-object v2

    .line 127
    new-instance v15, Li12;

    .line 128
    .line 129
    invoke-direct {v15, v2, v5}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 130
    .line 131
    .line 132
    new-instance v2, Li12;

    .line 133
    .line 134
    invoke-direct {v2, v9, v8}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 135
    .line 136
    .line 137
    const v3, 0x8000

    .line 138
    .line 139
    .line 140
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 141
    .line 142
    .line 143
    move-result-object v3

    .line 144
    new-instance v7, Li12;

    .line 145
    .line 146
    invoke-direct {v7, v3, v8}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 147
    .line 148
    .line 149
    move-object/from16 v16, v2

    .line 150
    .line 151
    move-object/from16 v17, v7

    .line 152
    .line 153
    filled-new-array/range {v10 .. v17}, [Li12;

    .line 154
    .line 155
    .line 156
    move-result-object v2

    .line 157
    invoke-static {v2}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 158
    .line 159
    .line 160
    move-result-object v2

    .line 161
    const/16 v3, 0x100

    .line 162
    .line 163
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 164
    .line 165
    .line 166
    move-result-object v3

    .line 167
    new-instance v7, Li12;

    .line 168
    .line 169
    invoke-direct {v7, v3, v5}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 170
    .line 171
    .line 172
    const/16 v3, 0x200

    .line 173
    .line 174
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 175
    .line 176
    .line 177
    move-result-object v3

    .line 178
    new-instance v10, Li12;

    .line 179
    .line 180
    sget-object v11, Lcg;->e:Lcg;

    .line 181
    .line 182
    invoke-direct {v10, v3, v11}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 183
    .line 184
    .line 185
    filled-new-array {v7, v10}, [Li12;

    .line 186
    .line 187
    .line 188
    move-result-object v3

    .line 189
    invoke-static {v3}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 190
    .line 191
    .line 192
    move-result-object v3

    .line 193
    new-instance v7, Li12;

    .line 194
    .line 195
    invoke-direct {v7, v0, v5}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 196
    .line 197
    .line 198
    new-instance v0, Li12;

    .line 199
    .line 200
    invoke-direct {v0, v6, v8}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 201
    .line 202
    .line 203
    new-instance v5, Li12;

    .line 204
    .line 205
    invoke-direct {v5, v9, v8}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 206
    .line 207
    .line 208
    filled-new-array {v7, v0, v5}, [Li12;

    .line 209
    .line 210
    .line 211
    move-result-object v0

    .line 212
    invoke-static {v0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 213
    .line 214
    .line 215
    move-result-object v0

    .line 216
    new-instance v5, Li12;

    .line 217
    .line 218
    const-string v6, "video/hevc"

    .line 219
    .line 220
    invoke-direct {v5, v6, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 221
    .line 222
    .line 223
    new-instance v1, Li12;

    .line 224
    .line 225
    const-string v6, "video/av01"

    .line 226
    .line 227
    invoke-direct {v1, v6, v4}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 228
    .line 229
    .line 230
    new-instance v4, Li12;

    .line 231
    .line 232
    const-string v6, "video/x-vnd.on2.vp9"

    .line 233
    .line 234
    invoke-direct {v4, v6, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 235
    .line 236
    .line 237
    new-instance v2, Li12;

    .line 238
    .line 239
    const-string v6, "video/dolby-vision"

    .line 240
    .line 241
    invoke-direct {v2, v6, v3}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 242
    .line 243
    .line 244
    new-instance v3, Li12;

    .line 245
    .line 246
    const-string v6, "video/apv"

    .line 247
    .line 248
    invoke-direct {v3, v6, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 249
    .line 250
    .line 251
    filled-new-array {v5, v1, v4, v2, v3}, [Li12;

    .line 252
    .line 253
    .line 254
    move-result-object v0

    .line 255
    invoke-static {v0}, Lfp1;->f([Li12;)Ljava/util/LinkedHashMap;

    .line 256
    .line 257
    .line 258
    move-result-object v0

    .line 259
    sput-object v0, Lm53;->a:Ljava/util/LinkedHashMap;

    .line 260
    .line 261
    return-void
.end method

.method public static a(ILjava/lang/String;)Lcg;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lm53;->a:Ljava/util/LinkedHashMap;

    .line 5
    .line 6
    invoke-virtual {v0, p1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    check-cast v0, Ljava/util/Map;

    .line 11
    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    invoke-interface {v0, v1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    check-cast v0, Lcg;

    .line 23
    .line 24
    if-eqz v0, :cond_0

    .line 25
    .line 26
    return-object v0

    .line 27
    :cond_0
    new-instance v0, Ljava/lang/StringBuilder;

    .line 28
    .line 29
    const-string v1, "Unsupported mime type "

    .line 30
    .line 31
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    const-string p1, " or profile level "

    .line 38
    .line 39
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    const-string p0, ". Data space is unspecified."

    .line 46
    .line 47
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    const-string p1, "VideoConfigUtil"

    .line 55
    .line 56
    invoke-static {p1, p0}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 57
    .line 58
    .line 59
    sget-object p0, Lcg;->d:Lcg;

    .line 60
    .line 61
    return-object p0
.end method

.method public static b(Ld63;Landroid/util/Range;)Llx;
    .locals 3

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    sget-object p0, Lct2;->q:Landroid/util/Range;

    .line 8
    .line 9
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    const/16 v0, 0x1e

    .line 16
    .line 17
    goto :goto_0

    .line 18
    :cond_0
    invoke-virtual {p1}, Landroid/util/Range;->getUpper()Ljava/lang/Comparable;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    check-cast v0, Ljava/lang/Number;

    .line 26
    .line 27
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 28
    .line 29
    .line 30
    move-result v0

    .line 31
    :goto_0
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 32
    .line 33
    .line 34
    move-result p0

    .line 35
    if-eqz p0, :cond_1

    .line 36
    .line 37
    const-string p0, "<UNSPECIFIED>"

    .line 38
    .line 39
    goto :goto_1

    .line 40
    :cond_1
    invoke-static {p1}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    :goto_1
    const-string p1, "fps/"

    .line 45
    .line 46
    const-string v1, "fps, [Expected operating range: "

    .line 47
    .line 48
    const-string v2, "Resolved capture/encode frame rate "

    .line 49
    .line 50
    invoke-static {v2, p1, v0, v0, v1}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    move-result-object p1

    .line 54
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 55
    .line 56
    .line 57
    const-string p0, "]"

    .line 58
    .line 59
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 60
    .line 61
    .line 62
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 63
    .line 64
    .line 65
    move-result-object p0

    .line 66
    const-string p1, "VideoConfigUtil"

    .line 67
    .line 68
    invoke-static {p1, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    new-instance p0, Llx;

    .line 72
    .line 73
    invoke-direct {p0, v0, v0}, Llx;-><init>(II)V

    .line 74
    .line 75
    .line 76
    return-object p0
.end method

.method public static final c(IIIIIIIII)I
    .locals 17

    .line 1
    move/from16 v0, p0

    .line 2
    .line 3
    move/from16 v1, p1

    .line 4
    .line 5
    move/from16 v2, p2

    .line 6
    .line 7
    move/from16 v3, p3

    .line 8
    .line 9
    move/from16 v4, p4

    .line 10
    .line 11
    move/from16 v5, p5

    .line 12
    .line 13
    move/from16 v6, p6

    .line 14
    .line 15
    move/from16 v7, p7

    .line 16
    .line 17
    move/from16 v8, p8

    .line 18
    .line 19
    new-instance v9, Landroid/util/Rational;

    .line 20
    .line 21
    invoke-direct {v9, v1, v2}, Landroid/util/Rational;-><init>(II)V

    .line 22
    .line 23
    .line 24
    new-instance v10, Landroid/util/Rational;

    .line 25
    .line 26
    invoke-direct {v10, v3, v4}, Landroid/util/Rational;-><init>(II)V

    .line 27
    .line 28
    .line 29
    new-instance v11, Landroid/util/Rational;

    .line 30
    .line 31
    invoke-direct {v11, v5, v6}, Landroid/util/Rational;-><init>(II)V

    .line 32
    .line 33
    .line 34
    new-instance v12, Landroid/util/Rational;

    .line 35
    .line 36
    invoke-direct {v12, v7, v8}, Landroid/util/Rational;-><init>(II)V

    .line 37
    .line 38
    .line 39
    int-to-double v13, v0

    .line 40
    invoke-virtual {v9}, Landroid/util/Rational;->doubleValue()D

    .line 41
    .line 42
    .line 43
    move-result-wide v15

    .line 44
    mul-double/2addr v15, v13

    .line 45
    invoke-virtual {v10}, Landroid/util/Rational;->doubleValue()D

    .line 46
    .line 47
    .line 48
    move-result-wide v9

    .line 49
    mul-double/2addr v9, v15

    .line 50
    invoke-virtual {v11}, Landroid/util/Rational;->doubleValue()D

    .line 51
    .line 52
    .line 53
    move-result-wide v13

    .line 54
    mul-double/2addr v13, v9

    .line 55
    invoke-virtual {v12}, Landroid/util/Rational;->doubleValue()D

    .line 56
    .line 57
    .line 58
    move-result-wide v9

    .line 59
    mul-double/2addr v9, v13

    .line 60
    double-to-int v9, v9

    .line 61
    const-string v10, "VideoConfigUtil"

    .line 62
    .line 63
    invoke-static {v10}, Lzi3;->f(Ljava/lang/String;)Z

    .line 64
    .line 65
    .line 66
    move-result v11

    .line 67
    if-eqz v11, :cond_0

    .line 68
    .line 69
    const-string v11, "Base Bitrate("

    .line 70
    .line 71
    const-string v12, "bps) * Bit Depth Ratio ("

    .line 72
    .line 73
    const-string v13, " / "

    .line 74
    .line 75
    invoke-static {v11, v12, v0, v1, v13}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 76
    .line 77
    .line 78
    move-result-object v0

    .line 79
    const-string v1, ") * Frame Rate Ratio("

    .line 80
    .line 81
    invoke-static {v0, v2, v1, v3, v13}, Les2;->u(Ljava/lang/StringBuilder;ILjava/lang/String;ILjava/lang/String;)V

    .line 82
    .line 83
    .line 84
    const-string v1, ") * Width Ratio("

    .line 85
    .line 86
    invoke-static {v0, v4, v1, v5, v13}, Les2;->u(Ljava/lang/StringBuilder;ILjava/lang/String;ILjava/lang/String;)V

    .line 87
    .line 88
    .line 89
    const-string v1, ") * Height Ratio("

    .line 90
    .line 91
    invoke-static {v0, v6, v1, v7, v13}, Les2;->u(Ljava/lang/StringBuilder;ILjava/lang/String;ILjava/lang/String;)V

    .line 92
    .line 93
    .line 94
    invoke-virtual {v0, v8}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 95
    .line 96
    .line 97
    const-string v1, ") = "

    .line 98
    .line 99
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 100
    .line 101
    .line 102
    invoke-virtual {v0, v9}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 103
    .line 104
    .line 105
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 106
    .line 107
    .line 108
    move-result-object v0

    .line 109
    goto :goto_0

    .line 110
    :cond_0
    const-string v0, ""

    .line 111
    .line 112
    :goto_0
    invoke-static {v10, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 113
    .line 114
    .line 115
    return v9
.end method
