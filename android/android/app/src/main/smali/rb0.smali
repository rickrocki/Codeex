.class public final Lrb0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ldm0;


# instance fields
.field public final c:Ldt;

.field public final d:Ljava/util/List;

.field public final e:Lxt2;

.field public final f:Ljava/util/LinkedHashMap;


# direct methods
.method public constructor <init>(Ldt;Ljava/util/List;Lq53;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lrb0;->c:Ldt;

    .line 8
    .line 9
    iput-object p2, p0, Lrb0;->d:Ljava/util/List;

    .line 10
    .line 11
    new-instance p1, Lia;

    .line 12
    .line 13
    const/16 p2, 0xa

    .line 14
    .line 15
    invoke-direct {p1, p0, p2}, Lia;-><init>(Ljava/lang/Object;B)V

    .line 16
    .line 17
    .line 18
    new-instance p2, Lxt2;

    .line 19
    .line 20
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 21
    .line 22
    .line 23
    iput-object p2, p0, Lrb0;->e:Lxt2;

    .line 24
    .line 25
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 26
    .line 27
    invoke-direct {p1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 28
    .line 29
    .line 30
    iput-object p1, p0, Lrb0;->f:Ljava/util/LinkedHashMap;

    .line 31
    .line 32
    return-void
.end method

.method public static c(Lrb0;III)Lje;
    .locals 11

    .line 1
    new-instance v0, Lje;

    .line 2
    .line 3
    const/4 v1, 0x2

    .line 4
    const-string v2, "video/avc"

    .line 5
    .line 6
    const/16 v4, 0x1e

    .line 7
    .line 8
    const/4 v7, -0x1

    .line 9
    const/16 v8, 0x8

    .line 10
    .line 11
    const/4 v9, 0x0

    .line 12
    const/4 v10, 0x0

    .line 13
    move v5, p1

    .line 14
    move v6, p2

    .line 15
    move v3, p3

    .line 16
    invoke-direct/range {v0 .. v10}, Lje;-><init>(ILjava/lang/String;IIIIIIII)V

    .line 17
    .line 18
    .line 19
    return-object v0
.end method


# virtual methods
.method public final a(I)Z
    .locals 0

    .line 1
    invoke-virtual {p0, p1}, Lrb0;->d(I)Lfm0;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-eqz p0, :cond_0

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

.method public final b(I)Lfm0;
    .locals 0

    .line 1
    invoke-virtual {p0, p1}, Lrb0;->d(I)Lfm0;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final d(I)Lfm0;
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-static/range {p1 .. p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    iget-object v2, v0, Lrb0;->f:Ljava/util/LinkedHashMap;

    .line 8
    .line 9
    invoke-interface {v2, v1}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    invoke-static/range {p1 .. p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    invoke-virtual {v2, v0}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    check-cast v0, Lfm0;

    .line 24
    .line 25
    return-object v0

    .line 26
    :cond_0
    iget-object v1, v0, Lrb0;->d:Ljava/util/List;

    .line 27
    .line 28
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 29
    .line 30
    .line 31
    move-result-object v1

    .line 32
    :cond_1
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 33
    .line 34
    .line 35
    move-result v3

    .line 36
    const/4 v4, 0x0

    .line 37
    if-eqz v3, :cond_2

    .line 38
    .line 39
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object v3

    .line 43
    move-object v5, v3

    .line 44
    check-cast v5, Lgf;

    .line 45
    .line 46
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 47
    .line 48
    .line 49
    iget v5, v5, Lgf;->a:I

    .line 50
    .line 51
    move/from16 v6, p1

    .line 52
    .line 53
    if-ne v5, v6, :cond_1

    .line 54
    .line 55
    goto :goto_0

    .line 56
    :cond_2
    move/from16 v6, p1

    .line 57
    .line 58
    move-object v3, v4

    .line 59
    :goto_0
    instance-of v1, v3, Lgf;

    .line 60
    .line 61
    if-eqz v1, :cond_3

    .line 62
    .line 63
    check-cast v3, Lgf;

    .line 64
    .line 65
    goto :goto_1

    .line 66
    :cond_3
    move-object v3, v4

    .line 67
    :goto_1
    if-eqz v3, :cond_e

    .line 68
    .line 69
    iget-object v1, v3, Lgf;->d:Ljava/util/List;

    .line 70
    .line 71
    invoke-interface {v1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 72
    .line 73
    .line 74
    move-result-object v1

    .line 75
    :cond_4
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 76
    .line 77
    .line 78
    move-result v5

    .line 79
    if-eqz v5, :cond_e

    .line 80
    .line 81
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 82
    .line 83
    .line 84
    move-result-object v5

    .line 85
    check-cast v5, Landroid/util/Size;

    .line 86
    .line 87
    iget-object v7, v0, Lrb0;->e:Lxt2;

    .line 88
    .line 89
    invoke-virtual {v7}, Lxt2;->getValue()Ljava/lang/Object;

    .line 90
    .line 91
    .line 92
    move-result-object v7

    .line 93
    check-cast v7, Ljava/util/List;

    .line 94
    .line 95
    invoke-interface {v7, v5}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 96
    .line 97
    .line 98
    move-result v7

    .line 99
    if-eqz v7, :cond_4

    .line 100
    .line 101
    invoke-virtual {v5}, Landroid/util/Size;->getWidth()I

    .line 102
    .line 103
    .line 104
    move-result v7

    .line 105
    invoke-virtual {v5}, Landroid/util/Size;->getHeight()I

    .line 106
    .line 107
    .line 108
    move-result v5

    .line 109
    sget-object v8, Lgf;->h:Lgf;

    .line 110
    .line 111
    invoke-virtual {v3, v8}, Lgf;->equals(Ljava/lang/Object;)Z

    .line 112
    .line 113
    .line 114
    move-result v8

    .line 115
    if-eqz v8, :cond_5

    .line 116
    .line 117
    const v8, 0x2625a00

    .line 118
    .line 119
    .line 120
    goto :goto_2

    .line 121
    :cond_5
    sget-object v8, Lgf;->i:Lgf;

    .line 122
    .line 123
    invoke-virtual {v3, v8}, Lgf;->equals(Ljava/lang/Object;)Z

    .line 124
    .line 125
    .line 126
    move-result v8

    .line 127
    if-eqz v8, :cond_6

    .line 128
    .line 129
    const v8, 0x112a880

    .line 130
    .line 131
    .line 132
    goto :goto_2

    .line 133
    :cond_6
    sget-object v8, Lgf;->g:Lgf;

    .line 134
    .line 135
    invoke-virtual {v3, v8}, Lgf;->equals(Ljava/lang/Object;)Z

    .line 136
    .line 137
    .line 138
    move-result v8

    .line 139
    if-eqz v8, :cond_7

    .line 140
    .line 141
    const v8, 0x989680

    .line 142
    .line 143
    .line 144
    goto :goto_2

    .line 145
    :cond_7
    sget-object v8, Lgf;->f:Lgf;

    .line 146
    .line 147
    invoke-virtual {v3, v8}, Lgf;->equals(Ljava/lang/Object;)Z

    .line 148
    .line 149
    .line 150
    move-result v8

    .line 151
    if-eqz v8, :cond_8

    .line 152
    .line 153
    const v8, 0x3d0900

    .line 154
    .line 155
    .line 156
    goto :goto_2

    .line 157
    :cond_8
    sget-object v8, Lgf;->e:Lgf;

    .line 158
    .line 159
    invoke-virtual {v3, v8}, Lgf;->equals(Ljava/lang/Object;)Z

    .line 160
    .line 161
    .line 162
    move-result v8

    .line 163
    if-eqz v8, :cond_d

    .line 164
    .line 165
    const v8, 0x1e8480

    .line 166
    .line 167
    .line 168
    :goto_2
    invoke-static {v0, v7, v5, v8}, Lrb0;->c(Lrb0;III)Lje;

    .line 169
    .line 170
    .line 171
    move-result-object v9

    .line 172
    const-string v10, "video/avc"

    .line 173
    .line 174
    invoke-static {v10}, Lq53;->a(Ljava/lang/String;)Lq62;

    .line 175
    .line 176
    .line 177
    move-result-object v10

    .line 178
    if-eqz v10, :cond_9

    .line 179
    .line 180
    invoke-interface {v10, v7, v5}, Lp53;->a(II)Z

    .line 181
    .line 182
    .line 183
    move-result v11

    .line 184
    if-nez v11, :cond_a

    .line 185
    .line 186
    :cond_9
    move-object v9, v4

    .line 187
    goto :goto_3

    .line 188
    :cond_a
    iget-object v10, v10, Lq62;->a:Lr53;

    .line 189
    .line 190
    invoke-virtual {v10}, Lr53;->d()Landroid/util/Range;

    .line 191
    .line 192
    .line 193
    move-result-object v10

    .line 194
    invoke-static {v8}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 195
    .line 196
    .line 197
    move-result-object v11

    .line 198
    invoke-virtual {v10, v11}, Landroid/util/Range;->clamp(Ljava/lang/Comparable;)Ljava/lang/Comparable;

    .line 199
    .line 200
    .line 201
    move-result-object v10

    .line 202
    check-cast v10, Ljava/lang/Integer;

    .line 203
    .line 204
    if-eqz v10, :cond_b

    .line 205
    .line 206
    invoke-virtual {v10}, Ljava/lang/Integer;->intValue()I

    .line 207
    .line 208
    .line 209
    move-result v11

    .line 210
    if-eq v11, v8, :cond_c

    .line 211
    .line 212
    :cond_b
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 213
    .line 214
    .line 215
    invoke-virtual {v10}, Ljava/lang/Integer;->intValue()I

    .line 216
    .line 217
    .line 218
    move-result v8

    .line 219
    invoke-static {v0, v7, v5, v8}, Lrb0;->c(Lrb0;III)Lje;

    .line 220
    .line 221
    .line 222
    move-result-object v9

    .line 223
    :cond_c
    :goto_3
    if-eqz v9, :cond_4

    .line 224
    .line 225
    goto :goto_4

    .line 226
    :cond_d
    const-string v0, "Undefined bitrate for quality: "

    .line 227
    .line 228
    invoke-static {v3, v0}, Lp42;->k(Ljava/lang/Object;Ljava/lang/String;)V

    .line 229
    .line 230
    .line 231
    return-object v4

    .line 232
    :cond_e
    move-object v9, v4

    .line 233
    :goto_4
    if-eqz v9, :cond_f

    .line 234
    .line 235
    new-instance v10, Lhe;

    .line 236
    .line 237
    const/4 v11, 0x3

    .line 238
    const v12, 0x17700

    .line 239
    .line 240
    .line 241
    const-string v13, "audio/mp4a-latm"

    .line 242
    .line 243
    const v14, 0xac44

    .line 244
    .line 245
    .line 246
    const/4 v15, 0x1

    .line 247
    const/16 v16, 0x2

    .line 248
    .line 249
    invoke-direct/range {v10 .. v16}, Lhe;-><init>(IILjava/lang/String;III)V

    .line 250
    .line 251
    .line 252
    invoke-static {v10}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 253
    .line 254
    .line 255
    move-result-object v0

    .line 256
    invoke-static {v9}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 257
    .line 258
    .line 259
    move-result-object v1

    .line 260
    const/16 v3, 0x3c

    .line 261
    .line 262
    const/4 v4, 0x2

    .line 263
    invoke-static {v3, v4, v0, v1}, Lie;->f(IILjava/util/List;Ljava/util/List;)Lie;

    .line 264
    .line 265
    .line 266
    move-result-object v4

    .line 267
    :cond_f
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 268
    .line 269
    .line 270
    move-result-object v0

    .line 271
    invoke-interface {v2, v0, v4}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 272
    .line 273
    .line 274
    return-object v4
.end method
