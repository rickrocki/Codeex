.class public final Llq2;
.super Lnj3;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lci1;


# instance fields
.field public final a:Lrh1;

.field public final b:Lhc3;

.field public final c:Lhx;

.field public final d:Lhw1;

.field public e:I

.field public f:Lou0;

.field public final g:Lr7;

.field public final h:Lii1;


# direct methods
.method public constructor <init>(Lrh1;Lhc3;Lhx;Lak2;Lou0;)V
    .locals 0

    .line 1
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Llq2;->a:Lrh1;

    .line 8
    .line 9
    iput-object p2, p0, Llq2;->b:Lhc3;

    .line 10
    .line 11
    iput-object p3, p0, Llq2;->c:Lhx;

    .line 12
    .line 13
    iget-object p2, p1, Lrh1;->b:Lhw1;

    .line 14
    .line 15
    iput-object p2, p0, Llq2;->d:Lhw1;

    .line 16
    .line 17
    const/4 p2, -0x1

    .line 18
    iput p2, p0, Llq2;->e:I

    .line 19
    .line 20
    iput-object p5, p0, Llq2;->f:Lou0;

    .line 21
    .line 22
    iget-object p1, p1, Lrh1;->a:Lr7;

    .line 23
    .line 24
    iput-object p1, p0, Llq2;->g:Lr7;

    .line 25
    .line 26
    iget-boolean p1, p1, Lr7;->e:Z

    .line 27
    .line 28
    if-eqz p1, :cond_0

    .line 29
    .line 30
    const/4 p1, 0x0

    .line 31
    goto :goto_0

    .line 32
    :cond_0
    new-instance p1, Lii1;

    .line 33
    .line 34
    invoke-direct {p1, p4}, Lii1;-><init>(Lak2;)V

    .line 35
    .line 36
    .line 37
    :goto_0
    iput-object p1, p0, Llq2;->h:Lii1;

    .line 38
    .line 39
    return-void
.end method


# virtual methods
.method public final A()D
    .locals 4

    .line 1
    iget-object p0, p0, Llq2;->c:Lhx;

    .line 2
    .line 3
    invoke-virtual {p0}, Lhx;->p()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    const/4 v1, 0x0

    .line 8
    :try_start_0
    invoke-static {v0}, Ljava/lang/Double;->parseDouble(Ljava/lang/String;)D

    .line 9
    .line 10
    .line 11
    move-result-wide v2
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 12
    invoke-static {v2, v3}, Ljava/lang/Double;->isInfinite(D)Z

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    if-nez v0, :cond_0

    .line 17
    .line 18
    invoke-static {v2, v3}, Ljava/lang/Double;->isNaN(D)Z

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    if-nez v0, :cond_0

    .line 23
    .line 24
    return-wide v2

    .line 25
    :cond_0
    invoke-static {v2, v3}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    invoke-static {p0, v0}, Lbi3;->g(Lhx;Ljava/lang/Number;)V

    .line 30
    .line 31
    .line 32
    throw v1

    .line 33
    :catch_0
    const-string v2, "Failed to parse type \'double\' for input \'"

    .line 34
    .line 35
    const/16 v3, 0x27

    .line 36
    .line 37
    invoke-static {v3, v2, v0}, Les2;->j(CLjava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object v0

    .line 41
    const/4 v2, 0x0

    .line 42
    const/4 v3, 0x6

    .line 43
    invoke-static {p0, v0, v2, v1, v3}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 44
    .line 45
    .line 46
    throw v1
.end method

.method public final B(Lrj1;)Ljava/lang/Object;
    .locals 10

    .line 1
    iget-object v0, p0, Llq2;->a:Lrh1;

    .line 2
    .line 3
    iget-object v1, p0, Llq2;->c:Lhx;

    .line 4
    .line 5
    iget-object v2, v1, Lhx;->Z:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v2, Lcc;

    .line 8
    .line 9
    const-string v3, "Expected "

    .line 10
    .line 11
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    const/4 v4, 0x0

    .line 15
    :try_start_0
    instance-of v5, p1, Lbj2;

    .line 16
    .line 17
    if-eqz v5, :cond_4

    .line 18
    .line 19
    move-object v5, p1

    .line 20
    check-cast v5, Lbj2;

    .line 21
    .line 22
    invoke-virtual {v5}, Lbj2;->getDescriptor()Lak2;

    .line 23
    .line 24
    .line 25
    move-result-object v5

    .line 26
    invoke-static {v0, v5}, Ljv3;->a(Lrh1;Lak2;)Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object v5

    .line 30
    invoke-virtual {v1, v5}, Lhx;->u(Ljava/lang/String;)Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v6

    .line 34
    const/4 v7, -0x1

    .line 35
    const/4 v8, 0x0

    .line 36
    if-nez v6, :cond_2

    .line 37
    .line 38
    move-object v1, p1

    .line 39
    check-cast v1, Lbj2;

    .line 40
    .line 41
    invoke-virtual {v1}, Lbj2;->getDescriptor()Lak2;

    .line 42
    .line 43
    .line 44
    move-result-object v1

    .line 45
    invoke-static {v0, v1}, Ljv3;->a(Lrh1;Lak2;)Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object v1

    .line 49
    invoke-virtual {p0}, Llq2;->g()Lgi1;

    .line 50
    .line 51
    .line 52
    move-result-object v5

    .line 53
    move-object v6, p1

    .line 54
    check-cast v6, Lbj2;

    .line 55
    .line 56
    invoke-virtual {v6}, Lbj2;->getDescriptor()Lak2;

    .line 57
    .line 58
    .line 59
    move-result-object v6

    .line 60
    invoke-interface {v6}, Lak2;->a()Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object v6

    .line 64
    instance-of v9, v5, Lvi1;

    .line 65
    .line 66
    if-eqz v9, :cond_1

    .line 67
    .line 68
    check-cast v5, Lvi1;

    .line 69
    .line 70
    invoke-virtual {v5, v1}, Lvi1;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 71
    .line 72
    .line 73
    move-result-object v3

    .line 74
    check-cast v3, Lgi1;

    .line 75
    .line 76
    if-eqz v3, :cond_0

    .line 77
    .line 78
    invoke-static {v3}, Lhi1;->b(Lgi1;)Lzi1;

    .line 79
    .line 80
    .line 81
    move-result-object v3

    .line 82
    instance-of v6, v3, Lsi1;

    .line 83
    .line 84
    if-nez v6, :cond_0

    .line 85
    .line 86
    invoke-virtual {v3}, Lzi1;->b()Ljava/lang/String;

    .line 87
    .line 88
    .line 89
    move-result-object v8
    :try_end_0
    .catch Lbt1; {:try_start_0 .. :try_end_0} :catch_2

    .line 90
    :cond_0
    :try_start_1
    check-cast p1, Lbj2;

    .line 91
    .line 92
    invoke-static {p1, p0, v8}, Lkv3;->a(Lbj2;Lq40;Ljava/lang/String;)Lrj1;

    .line 93
    .line 94
    .line 95
    move-result-object p0
    :try_end_1
    .catch Lfk2; {:try_start_1 .. :try_end_1} :catch_0

    .line 96
    :try_start_2
    invoke-static {v0, v1, v5, p0}, Laz3;->b(Lrh1;Ljava/lang/String;Lvi1;Lrj1;)Ljava/lang/Object;

    .line 97
    .line 98
    .line 99
    move-result-object p0

    .line 100
    return-object p0

    .line 101
    :catch_0
    move-exception p0

    .line 102
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 103
    .line 104
    .line 105
    move-result-object p0

    .line 106
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 107
    .line 108
    .line 109
    invoke-virtual {v5}, Lvi1;->toString()Ljava/lang/String;

    .line 110
    .line 111
    .line 112
    move-result-object p1

    .line 113
    invoke-static {v7, p1, p0}, Lbi3;->c(ILjava/lang/CharSequence;Ljava/lang/String;)Lei1;

    .line 114
    .line 115
    .line 116
    move-result-object p0

    .line 117
    throw p0

    .line 118
    :cond_1
    new-instance p0, Ljava/lang/StringBuilder;

    .line 119
    .line 120
    invoke-direct {p0, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 121
    .line 122
    .line 123
    const-class p1, Lvi1;

    .line 124
    .line 125
    invoke-static {p1}, Lqc2;->a(Ljava/lang/Class;)Lh10;

    .line 126
    .line 127
    .line 128
    move-result-object p1

    .line 129
    invoke-virtual {p1}, Lh10;->c()Ljava/lang/String;

    .line 130
    .line 131
    .line 132
    move-result-object p1

    .line 133
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 134
    .line 135
    .line 136
    const-string p1, ", but had "

    .line 137
    .line 138
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 139
    .line 140
    .line 141
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 142
    .line 143
    .line 144
    move-result-object p1

    .line 145
    invoke-static {p1}, Lqc2;->a(Ljava/lang/Class;)Lh10;

    .line 146
    .line 147
    .line 148
    move-result-object p1

    .line 149
    invoke-virtual {p1}, Lh10;->c()Ljava/lang/String;

    .line 150
    .line 151
    .line 152
    move-result-object p1

    .line 153
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 154
    .line 155
    .line 156
    const-string p1, " as the serialized body of "

    .line 157
    .line 158
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 159
    .line 160
    .line 161
    invoke-virtual {p0, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 162
    .line 163
    .line 164
    const-string p1, " at element: "

    .line 165
    .line 166
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 167
    .line 168
    .line 169
    invoke-virtual {v2}, Lcc;->f()Ljava/lang/String;

    .line 170
    .line 171
    .line 172
    move-result-object p1

    .line 173
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 174
    .line 175
    .line 176
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 177
    .line 178
    .line 179
    move-result-object p0

    .line 180
    invoke-virtual {v5}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 181
    .line 182
    .line 183
    move-result-object p1

    .line 184
    invoke-static {v7, p1, p0}, Lbi3;->c(ILjava/lang/CharSequence;Ljava/lang/String;)Lei1;

    .line 185
    .line 186
    .line 187
    move-result-object p0

    .line 188
    throw p0
    :try_end_2
    .catch Lbt1; {:try_start_2 .. :try_end_2} :catch_2

    .line 189
    :cond_2
    :try_start_3
    check-cast p1, Lbj2;

    .line 190
    .line 191
    invoke-static {p1, p0, v6}, Lkv3;->a(Lbj2;Lq40;Ljava/lang/String;)Lrj1;

    .line 192
    .line 193
    .line 194
    move-result-object p1
    :try_end_3
    .catch Lfk2; {:try_start_3 .. :try_end_3} :catch_1

    .line 195
    :try_start_4
    new-instance v0, Lou0;

    .line 196
    .line 197
    invoke-direct {v0}, Lou0;-><init>()V

    .line 198
    .line 199
    .line 200
    iput-object v5, v0, Lou0;->X:Ljava/lang/String;

    .line 201
    .line 202
    iput-object v0, p0, Llq2;->f:Lou0;

    .line 203
    .line 204
    invoke-interface {p1, p0}, Lrj1;->deserialize(Leb0;)Ljava/lang/Object;

    .line 205
    .line 206
    .line 207
    move-result-object p0

    .line 208
    return-object p0

    .line 209
    :catch_1
    move-exception p0

    .line 210
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 211
    .line 212
    .line 213
    move-result-object p1

    .line 214
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 215
    .line 216
    .line 217
    const/16 v0, 0xa

    .line 218
    .line 219
    invoke-static {v0, p1}, Lrq2;->P(CLjava/lang/String;)Ljava/lang/String;

    .line 220
    .line 221
    .line 222
    move-result-object p1

    .line 223
    const-string v3, "."

    .line 224
    .line 225
    invoke-static {p1, v3}, Lrq2;->F(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 226
    .line 227
    .line 228
    move-result-object p1

    .line 229
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 230
    .line 231
    .line 232
    move-result-object p0

    .line 233
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 234
    .line 235
    .line 236
    const-string v3, ""

    .line 237
    .line 238
    const/4 v5, 0x6

    .line 239
    invoke-static {p0, v0, v4, v5}, Lrq2;->u(Ljava/lang/CharSequence;CII)I

    .line 240
    .line 241
    .line 242
    move-result v0

    .line 243
    if-eq v0, v7, :cond_3

    .line 244
    .line 245
    add-int/lit8 v0, v0, 0x1

    .line 246
    .line 247
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 248
    .line 249
    .line 250
    move-result v3

    .line 251
    invoke-virtual {p0, v0, v3}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 252
    .line 253
    .line 254
    move-result-object v3

    .line 255
    :cond_3
    const/4 p0, 0x2

    .line 256
    invoke-static {v1, p1, v4, v3, p0}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 257
    .line 258
    .line 259
    throw v8

    .line 260
    :cond_4
    invoke-interface {p1, p0}, Lrj1;->deserialize(Leb0;)Ljava/lang/Object;

    .line 261
    .line 262
    .line 263
    move-result-object p0
    :try_end_4
    .catch Lbt1; {:try_start_4 .. :try_end_4} :catch_2

    .line 264
    return-object p0

    .line 265
    :catch_2
    move-exception p0

    .line 266
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 267
    .line 268
    .line 269
    move-result-object p1

    .line 270
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 271
    .line 272
    .line 273
    const-string v0, "at path"

    .line 274
    .line 275
    invoke-static {p1, v0, v4}, Lrq2;->p(Ljava/lang/CharSequence;Ljava/lang/String;Z)Z

    .line 276
    .line 277
    .line 278
    move-result p1

    .line 279
    if-eqz p1, :cond_5

    .line 280
    .line 281
    throw p0

    .line 282
    :cond_5
    new-instance p1, Lbt1;

    .line 283
    .line 284
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 285
    .line 286
    .line 287
    move-result-object v0

    .line 288
    invoke-virtual {v2}, Lcc;->f()Ljava/lang/String;

    .line 289
    .line 290
    .line 291
    move-result-object v1

    .line 292
    new-instance v2, Ljava/lang/StringBuilder;

    .line 293
    .line 294
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 295
    .line 296
    .line 297
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 298
    .line 299
    .line 300
    const-string v0, " at path: "

    .line 301
    .line 302
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 303
    .line 304
    .line 305
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 306
    .line 307
    .line 308
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 309
    .line 310
    .line 311
    move-result-object v0

    .line 312
    iget-object v1, p0, Lbt1;->W:Ljava/util/ArrayList;

    .line 313
    .line 314
    invoke-direct {p1, v1, v0, p0}, Lbt1;-><init>(Ljava/util/ArrayList;Ljava/lang/String;Lbt1;)V

    .line 315
    .line 316
    .line 317
    throw p1
.end method

.method public final b()Z
    .locals 11

    .line 1
    iget-object p0, p0, Llq2;->c:Lhx;

    .line 2
    .line 3
    invoke-virtual {p0}, Lhx;->z()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    iget-object v1, p0, Lhx;->b0:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast v1, Ljava/lang/String;

    .line 10
    .line 11
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 12
    .line 13
    .line 14
    move-result v2

    .line 15
    const-string v3, "EOF"

    .line 16
    .line 17
    const/4 v4, 0x6

    .line 18
    const/4 v5, 0x0

    .line 19
    const/4 v6, 0x0

    .line 20
    if-eq v0, v2, :cond_7

    .line 21
    .line 22
    invoke-virtual {v1, v0}, Ljava/lang/String;->charAt(I)C

    .line 23
    .line 24
    .line 25
    move-result v2

    .line 26
    const/16 v7, 0x22

    .line 27
    .line 28
    const/4 v8, 0x1

    .line 29
    if-ne v2, v7, :cond_0

    .line 30
    .line 31
    add-int/lit8 v0, v0, 0x1

    .line 32
    .line 33
    move v2, v8

    .line 34
    goto :goto_0

    .line 35
    :cond_0
    move v2, v6

    .line 36
    :goto_0
    invoke-virtual {p0, v0}, Lhx;->x(I)I

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 41
    .line 42
    .line 43
    move-result v9

    .line 44
    if-ge v0, v9, :cond_6

    .line 45
    .line 46
    const/4 v9, -0x1

    .line 47
    if-eq v0, v9, :cond_6

    .line 48
    .line 49
    add-int/lit8 v9, v0, 0x1

    .line 50
    .line 51
    invoke-virtual {v1, v0}, Ljava/lang/String;->charAt(I)C

    .line 52
    .line 53
    .line 54
    move-result v0

    .line 55
    or-int/lit8 v0, v0, 0x20

    .line 56
    .line 57
    const/16 v10, 0x66

    .line 58
    .line 59
    if-eq v0, v10, :cond_2

    .line 60
    .line 61
    const/16 v10, 0x74

    .line 62
    .line 63
    if-ne v0, v10, :cond_1

    .line 64
    .line 65
    const-string v0, "rue"

    .line 66
    .line 67
    invoke-virtual {p0, v9, v0}, Lhx;->i(ILjava/lang/String;)V

    .line 68
    .line 69
    .line 70
    move v0, v8

    .line 71
    goto :goto_1

    .line 72
    :cond_1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 73
    .line 74
    const-string v1, "Expected valid boolean literal prefix, but had \'"

    .line 75
    .line 76
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 77
    .line 78
    .line 79
    invoke-virtual {p0}, Lhx;->p()Ljava/lang/String;

    .line 80
    .line 81
    .line 82
    move-result-object v1

    .line 83
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 84
    .line 85
    .line 86
    const/16 v1, 0x27

    .line 87
    .line 88
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 89
    .line 90
    .line 91
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 92
    .line 93
    .line 94
    move-result-object v0

    .line 95
    invoke-static {p0, v0, v6, v5, v4}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 96
    .line 97
    .line 98
    throw v5

    .line 99
    :cond_2
    const-string v0, "alse"

    .line 100
    .line 101
    invoke-virtual {p0, v9, v0}, Lhx;->i(ILjava/lang/String;)V

    .line 102
    .line 103
    .line 104
    move v0, v6

    .line 105
    :goto_1
    if-eqz v2, :cond_5

    .line 106
    .line 107
    iget v2, p0, Lhx;->X:I

    .line 108
    .line 109
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 110
    .line 111
    .line 112
    move-result v9

    .line 113
    if-eq v2, v9, :cond_4

    .line 114
    .line 115
    iget v2, p0, Lhx;->X:I

    .line 116
    .line 117
    invoke-virtual {v1, v2}, Ljava/lang/String;->charAt(I)C

    .line 118
    .line 119
    .line 120
    move-result v1

    .line 121
    if-ne v1, v7, :cond_3

    .line 122
    .line 123
    iget v1, p0, Lhx;->X:I

    .line 124
    .line 125
    add-int/2addr v1, v8

    .line 126
    iput v1, p0, Lhx;->X:I

    .line 127
    .line 128
    return v0

    .line 129
    :cond_3
    const-string v0, "Expected closing quotation mark"

    .line 130
    .line 131
    invoke-static {p0, v0, v6, v5, v4}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 132
    .line 133
    .line 134
    throw v5

    .line 135
    :cond_4
    invoke-static {p0, v3, v6, v5, v4}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 136
    .line 137
    .line 138
    throw v5

    .line 139
    :cond_5
    return v0

    .line 140
    :cond_6
    invoke-static {p0, v3, v6, v5, v4}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 141
    .line 142
    .line 143
    throw v5

    .line 144
    :cond_7
    invoke-static {p0, v3, v6, v5, v4}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 145
    .line 146
    .line 147
    throw v5
.end method

.method public final c()C
    .locals 4

    .line 1
    iget-object p0, p0, Llq2;->c:Lhx;

    .line 2
    .line 3
    invoke-virtual {p0}, Lhx;->p()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    const/4 v2, 0x1

    .line 12
    const/4 v3, 0x0

    .line 13
    if-ne v1, v2, :cond_0

    .line 14
    .line 15
    invoke-virtual {v0, v3}, Ljava/lang/String;->charAt(I)C

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    return p0

    .line 20
    :cond_0
    const-string v1, "Expected single char, but got \'"

    .line 21
    .line 22
    const/16 v2, 0x27

    .line 23
    .line 24
    invoke-static {v2, v1, v0}, Les2;->j(CLjava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    const/4 v1, 0x6

    .line 29
    const/4 v2, 0x0

    .line 30
    invoke-static {p0, v0, v3, v2, v1}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 31
    .line 32
    .line 33
    throw v2
.end method

.method public final e(Lak2;)I
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    iget-object v2, v0, Llq2;->c:Lhx;

    .line 6
    .line 7
    iget-object v3, v2, Lhx;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast v3, Lcc;

    .line 10
    .line 11
    iget-object v4, v2, Lhx;->b0:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast v4, Ljava/lang/String;

    .line 14
    .line 15
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    iget-object v5, v0, Llq2;->b:Lhc3;

    .line 19
    .line 20
    invoke-virtual {v5}, Ljava/lang/Enum;->ordinal()I

    .line 21
    .line 22
    .line 23
    move-result v6

    .line 24
    const-string v7, "object"

    .line 25
    .line 26
    const/4 v8, 0x6

    .line 27
    const/16 v9, 0x3a

    .line 28
    .line 29
    const/4 v10, 0x0

    .line 30
    const/4 v11, 0x1

    .line 31
    const/4 v12, -0x1

    .line 32
    const/4 v13, 0x0

    .line 33
    if-eqz v6, :cond_9

    .line 34
    .line 35
    const/4 v1, 0x2

    .line 36
    if-eq v6, v1, :cond_2

    .line 37
    .line 38
    invoke-virtual {v2}, Lhx;->C()Z

    .line 39
    .line 40
    .line 41
    move-result v1

    .line 42
    invoke-virtual {v2}, Lhx;->h()Z

    .line 43
    .line 44
    .line 45
    move-result v4

    .line 46
    if-eqz v4, :cond_1

    .line 47
    .line 48
    iget v4, v0, Llq2;->e:I

    .line 49
    .line 50
    if-eq v4, v12, :cond_0

    .line 51
    .line 52
    if-nez v1, :cond_0

    .line 53
    .line 54
    const-string v0, "Expected end of the array or comma"

    .line 55
    .line 56
    invoke-static {v2, v0, v10, v13, v8}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 57
    .line 58
    .line 59
    throw v13

    .line 60
    :cond_0
    add-int/lit8 v12, v4, 0x1

    .line 61
    .line 62
    iput v12, v0, Llq2;->e:I

    .line 63
    .line 64
    goto/16 :goto_b

    .line 65
    .line 66
    :cond_1
    if-eqz v1, :cond_20

    .line 67
    .line 68
    const-string v0, "array"

    .line 69
    .line 70
    invoke-static {v2, v0}, Lbi3;->e(Lhx;Ljava/lang/String;)V

    .line 71
    .line 72
    .line 73
    throw v13

    .line 74
    :cond_2
    iget v1, v0, Llq2;->e:I

    .line 75
    .line 76
    rem-int/lit8 v4, v1, 0x2

    .line 77
    .line 78
    if-eqz v4, :cond_3

    .line 79
    .line 80
    move v4, v11

    .line 81
    goto :goto_0

    .line 82
    :cond_3
    move v4, v10

    .line 83
    :goto_0
    if-eqz v4, :cond_4

    .line 84
    .line 85
    if-eq v1, v12, :cond_5

    .line 86
    .line 87
    invoke-virtual {v2}, Lhx;->C()Z

    .line 88
    .line 89
    .line 90
    move-result v10

    .line 91
    goto :goto_1

    .line 92
    :cond_4
    invoke-virtual {v2, v9}, Lhx;->m(C)V

    .line 93
    .line 94
    .line 95
    :cond_5
    :goto_1
    invoke-virtual {v2}, Lhx;->h()Z

    .line 96
    .line 97
    .line 98
    move-result v1

    .line 99
    if-eqz v1, :cond_8

    .line 100
    .line 101
    if-eqz v4, :cond_7

    .line 102
    .line 103
    iget v1, v0, Llq2;->e:I

    .line 104
    .line 105
    iget v4, v2, Lhx;->X:I

    .line 106
    .line 107
    const/4 v6, 0x4

    .line 108
    if-ne v1, v12, :cond_6

    .line 109
    .line 110
    if-eqz v10, :cond_7

    .line 111
    .line 112
    const-string v0, "Unexpected leading comma"

    .line 113
    .line 114
    invoke-static {v2, v0, v4, v13, v6}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 115
    .line 116
    .line 117
    throw v13

    .line 118
    :cond_6
    if-nez v10, :cond_7

    .line 119
    .line 120
    const-string v0, "Expected comma after the key-value pair"

    .line 121
    .line 122
    invoke-static {v2, v0, v4, v13, v6}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 123
    .line 124
    .line 125
    throw v13

    .line 126
    :cond_7
    iget v1, v0, Llq2;->e:I

    .line 127
    .line 128
    add-int/lit8 v12, v1, 0x1

    .line 129
    .line 130
    iput v12, v0, Llq2;->e:I

    .line 131
    .line 132
    goto/16 :goto_b

    .line 133
    .line 134
    :cond_8
    if-eqz v10, :cond_20

    .line 135
    .line 136
    invoke-static {v2, v7}, Lbi3;->e(Lhx;Ljava/lang/String;)V

    .line 137
    .line 138
    .line 139
    throw v13

    .line 140
    :cond_9
    invoke-virtual {v2}, Lhx;->C()Z

    .line 141
    .line 142
    .line 143
    move-result v6

    .line 144
    :goto_2
    invoke-virtual {v2}, Lhx;->h()Z

    .line 145
    .line 146
    .line 147
    move-result v14

    .line 148
    const/16 v15, 0x40

    .line 149
    .line 150
    const-wide/16 v16, 0x1

    .line 151
    .line 152
    iget-object v12, v0, Llq2;->h:Lii1;

    .line 153
    .line 154
    if-eqz v14, :cond_1a

    .line 155
    .line 156
    invoke-virtual {v2}, Lhx;->j()Ljava/lang/String;

    .line 157
    .line 158
    .line 159
    move-result-object v6

    .line 160
    invoke-virtual {v2, v9}, Lhx;->m(C)V

    .line 161
    .line 162
    .line 163
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 164
    .line 165
    .line 166
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 167
    .line 168
    .line 169
    iget-object v14, v0, Llq2;->a:Lrh1;

    .line 170
    .line 171
    invoke-static {v14, v1}, Luh3;->c(Lrh1;Lak2;)V

    .line 172
    .line 173
    .line 174
    invoke-interface {v1, v6}, Lak2;->d(Ljava/lang/String;)I

    .line 175
    .line 176
    .line 177
    move-result v9

    .line 178
    move/from16 v18, v11

    .line 179
    .line 180
    const/4 v11, -0x3

    .line 181
    if-ne v9, v11, :cond_b

    .line 182
    .line 183
    iget-object v8, v14, Lrh1;->a:Lr7;

    .line 184
    .line 185
    iget-boolean v8, v8, Lr7;->f:Z

    .line 186
    .line 187
    if-eqz v8, :cond_b

    .line 188
    .line 189
    invoke-static {v14, v1}, Luh3;->a(Lrh1;Lak2;)Ljava/util/Map;

    .line 190
    .line 191
    .line 192
    move-result-object v8

    .line 193
    invoke-interface {v8, v6}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 194
    .line 195
    .line 196
    move-result-object v8

    .line 197
    check-cast v8, Ljava/lang/Integer;

    .line 198
    .line 199
    if-eqz v8, :cond_a

    .line 200
    .line 201
    invoke-virtual {v8}, Ljava/lang/Integer;->intValue()I

    .line 202
    .line 203
    .line 204
    move-result v9

    .line 205
    goto :goto_3

    .line 206
    :cond_a
    move v9, v11

    .line 207
    :cond_b
    :goto_3
    if-eq v9, v11, :cond_e

    .line 208
    .line 209
    if-eqz v12, :cond_c

    .line 210
    .line 211
    iget-object v0, v12, Lii1;->a:Ltj0;

    .line 212
    .line 213
    if-ge v9, v15, :cond_d

    .line 214
    .line 215
    iget-wide v1, v0, Ltj0;->a:J

    .line 216
    .line 217
    shl-long v16, v16, v9

    .line 218
    .line 219
    or-long v1, v1, v16

    .line 220
    .line 221
    iput-wide v1, v0, Ltj0;->a:J

    .line 222
    .line 223
    :cond_c
    :goto_4
    move v12, v9

    .line 224
    goto/16 :goto_b

    .line 225
    .line 226
    :cond_d
    ushr-int/lit8 v1, v9, 0x6

    .line 227
    .line 228
    add-int/lit8 v1, v1, -0x1

    .line 229
    .line 230
    and-int/lit8 v2, v9, 0x3f

    .line 231
    .line 232
    iget-object v0, v0, Ltj0;->d:Ljava/io/Serializable;

    .line 233
    .line 234
    check-cast v0, [J

    .line 235
    .line 236
    aget-wide v6, v0, v1

    .line 237
    .line 238
    shl-long v16, v16, v2

    .line 239
    .line 240
    or-long v6, v6, v16

    .line 241
    .line 242
    aput-wide v6, v0, v1

    .line 243
    .line 244
    goto :goto_4

    .line 245
    :cond_e
    iget-object v8, v0, Llq2;->g:Lr7;

    .line 246
    .line 247
    iget-boolean v8, v8, Lr7;->d:Z

    .line 248
    .line 249
    if-nez v8, :cond_10

    .line 250
    .line 251
    iget-object v8, v0, Llq2;->f:Lou0;

    .line 252
    .line 253
    if-eqz v8, :cond_f

    .line 254
    .line 255
    iget-object v9, v8, Lou0;->X:Ljava/lang/String;

    .line 256
    .line 257
    invoke-static {v9, v6}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 258
    .line 259
    .line 260
    move-result v9

    .line 261
    if-eqz v9, :cond_f

    .line 262
    .line 263
    iput-object v13, v8, Lou0;->X:Ljava/lang/String;

    .line 264
    .line 265
    goto :goto_5

    .line 266
    :cond_f
    iget v0, v2, Lhx;->X:I

    .line 267
    .line 268
    invoke-virtual {v4, v10, v0}, Ljava/lang/String;->subSequence(II)Ljava/lang/CharSequence;

    .line 269
    .line 270
    .line 271
    move-result-object v0

    .line 272
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 273
    .line 274
    .line 275
    move-result-object v0

    .line 276
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 277
    .line 278
    .line 279
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 280
    .line 281
    .line 282
    move-result v1

    .line 283
    add-int/lit8 v1, v1, -0x1

    .line 284
    .line 285
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 286
    .line 287
    .line 288
    invoke-virtual {v0, v6, v1}, Ljava/lang/String;->lastIndexOf(Ljava/lang/String;I)I

    .line 289
    .line 290
    .line 291
    move-result v0

    .line 292
    const-string v1, "Encountered an unknown key \'"

    .line 293
    .line 294
    const/16 v3, 0x27

    .line 295
    .line 296
    invoke-static {v3, v1, v6}, Les2;->j(CLjava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 297
    .line 298
    .line 299
    move-result-object v1

    .line 300
    const-string v3, "Use \'ignoreUnknownKeys = true\' in \'Json {}\' builder to ignore unknown keys."

    .line 301
    .line 302
    invoke-virtual {v2, v1, v0, v3}, Lhx;->q(Ljava/lang/String;ILjava/lang/String;)V

    .line 303
    .line 304
    .line 305
    throw v13

    .line 306
    :cond_10
    :goto_5
    new-instance v8, Ljava/util/ArrayList;

    .line 307
    .line 308
    invoke-direct {v8}, Ljava/util/ArrayList;-><init>()V

    .line 309
    .line 310
    .line 311
    invoke-virtual {v2}, Lhx;->v()B

    .line 312
    .line 313
    .line 314
    move-result v6

    .line 315
    const/16 v9, 0x8

    .line 316
    .line 317
    const/4 v11, 0x6

    .line 318
    if-eq v6, v9, :cond_11

    .line 319
    .line 320
    if-eq v6, v11, :cond_11

    .line 321
    .line 322
    invoke-virtual {v2}, Lhx;->p()Ljava/lang/String;

    .line 323
    .line 324
    .line 325
    move/from16 v14, v18

    .line 326
    .line 327
    goto/16 :goto_9

    .line 328
    .line 329
    :cond_11
    :goto_6
    invoke-virtual {v2}, Lhx;->v()B

    .line 330
    .line 331
    .line 332
    move-result v6

    .line 333
    move/from16 v14, v18

    .line 334
    .line 335
    if-ne v6, v14, :cond_13

    .line 336
    .line 337
    invoke-virtual {v2}, Lhx;->j()Ljava/lang/String;

    .line 338
    .line 339
    .line 340
    :cond_12
    move/from16 v18, v14

    .line 341
    .line 342
    goto :goto_6

    .line 343
    :cond_13
    if-eq v6, v9, :cond_19

    .line 344
    .line 345
    if-eq v6, v11, :cond_19

    .line 346
    .line 347
    const/16 v11, 0x9

    .line 348
    .line 349
    if-ne v6, v11, :cond_16

    .line 350
    .line 351
    invoke-static {v8}, Lp20;->G(Ljava/util/List;)Ljava/lang/Object;

    .line 352
    .line 353
    .line 354
    move-result-object v6

    .line 355
    check-cast v6, Ljava/lang/Number;

    .line 356
    .line 357
    invoke-virtual {v6}, Ljava/lang/Number;->byteValue()B

    .line 358
    .line 359
    .line 360
    move-result v6

    .line 361
    if-ne v6, v9, :cond_15

    .line 362
    .line 363
    invoke-static {v8}, Lv20;->s(Ljava/util/List;)Ljava/lang/Object;

    .line 364
    .line 365
    .line 366
    :cond_14
    :goto_7
    const/4 v11, 0x6

    .line 367
    goto :goto_8

    .line 368
    :cond_15
    iget v0, v2, Lhx;->X:I

    .line 369
    .line 370
    new-instance v1, Ljava/lang/StringBuilder;

    .line 371
    .line 372
    const-string v2, "found ] instead of } at path: "

    .line 373
    .line 374
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 375
    .line 376
    .line 377
    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 378
    .line 379
    .line 380
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 381
    .line 382
    .line 383
    move-result-object v1

    .line 384
    invoke-static {v0, v4, v1}, Lbi3;->c(ILjava/lang/CharSequence;Ljava/lang/String;)Lei1;

    .line 385
    .line 386
    .line 387
    move-result-object v0

    .line 388
    throw v0

    .line 389
    :cond_16
    const/4 v11, 0x7

    .line 390
    if-ne v6, v11, :cond_18

    .line 391
    .line 392
    invoke-static {v8}, Lp20;->G(Ljava/util/List;)Ljava/lang/Object;

    .line 393
    .line 394
    .line 395
    move-result-object v6

    .line 396
    check-cast v6, Ljava/lang/Number;

    .line 397
    .line 398
    invoke-virtual {v6}, Ljava/lang/Number;->byteValue()B

    .line 399
    .line 400
    .line 401
    move-result v6

    .line 402
    const/4 v11, 0x6

    .line 403
    if-ne v6, v11, :cond_17

    .line 404
    .line 405
    invoke-static {v8}, Lv20;->s(Ljava/util/List;)Ljava/lang/Object;

    .line 406
    .line 407
    .line 408
    goto :goto_7

    .line 409
    :cond_17
    iget v0, v2, Lhx;->X:I

    .line 410
    .line 411
    new-instance v1, Ljava/lang/StringBuilder;

    .line 412
    .line 413
    const-string v2, "found } instead of ] at path: "

    .line 414
    .line 415
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 416
    .line 417
    .line 418
    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 419
    .line 420
    .line 421
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 422
    .line 423
    .line 424
    move-result-object v1

    .line 425
    invoke-static {v0, v4, v1}, Lbi3;->c(ILjava/lang/CharSequence;Ljava/lang/String;)Lei1;

    .line 426
    .line 427
    .line 428
    move-result-object v0

    .line 429
    throw v0

    .line 430
    :cond_18
    const/16 v11, 0xa

    .line 431
    .line 432
    if-ne v6, v11, :cond_14

    .line 433
    .line 434
    const-string v0, "Unexpected end of input due to malformed JSON during ignoring unknown keys"

    .line 435
    .line 436
    const/4 v11, 0x6

    .line 437
    invoke-static {v2, v0, v10, v13, v11}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 438
    .line 439
    .line 440
    throw v13

    .line 441
    :cond_19
    invoke-static {v6}, Ljava/lang/Byte;->valueOf(B)Ljava/lang/Byte;

    .line 442
    .line 443
    .line 444
    move-result-object v6

    .line 445
    invoke-virtual {v8, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 446
    .line 447
    .line 448
    :goto_8
    invoke-virtual {v2}, Lhx;->k()B

    .line 449
    .line 450
    .line 451
    invoke-virtual {v8}, Ljava/util/ArrayList;->size()I

    .line 452
    .line 453
    .line 454
    move-result v6

    .line 455
    if-nez v6, :cond_12

    .line 456
    .line 457
    :goto_9
    invoke-virtual {v2}, Lhx;->C()Z

    .line 458
    .line 459
    .line 460
    move-result v6

    .line 461
    move v11, v14

    .line 462
    const/16 v9, 0x3a

    .line 463
    .line 464
    goto/16 :goto_2

    .line 465
    .line 466
    :cond_1a
    if-nez v6, :cond_22

    .line 467
    .line 468
    if-eqz v12, :cond_1f

    .line 469
    .line 470
    iget-object v0, v12, Lii1;->a:Ltj0;

    .line 471
    .line 472
    iget-object v1, v0, Ltj0;->c:Ljava/lang/Object;

    .line 473
    .line 474
    check-cast v1, Lrp;

    .line 475
    .line 476
    iget-object v2, v0, Ltj0;->b:Ljava/lang/Object;

    .line 477
    .line 478
    check-cast v2, Lak2;

    .line 479
    .line 480
    invoke-interface {v2}, Lak2;->f()I

    .line 481
    .line 482
    .line 483
    move-result v4

    .line 484
    :cond_1b
    iget-wide v6, v0, Ltj0;->a:J

    .line 485
    .line 486
    const-wide/16 v8, -0x1

    .line 487
    .line 488
    cmp-long v11, v6, v8

    .line 489
    .line 490
    if-eqz v11, :cond_1c

    .line 491
    .line 492
    not-long v6, v6

    .line 493
    invoke-static {v6, v7}, Ljava/lang/Long;->numberOfTrailingZeros(J)I

    .line 494
    .line 495
    .line 496
    move-result v6

    .line 497
    iget-wide v7, v0, Ltj0;->a:J

    .line 498
    .line 499
    shl-long v11, v16, v6

    .line 500
    .line 501
    or-long/2addr v7, v11

    .line 502
    iput-wide v7, v0, Ltj0;->a:J

    .line 503
    .line 504
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 505
    .line 506
    .line 507
    move-result-object v7

    .line 508
    invoke-virtual {v1, v2, v7}, Lrp;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 509
    .line 510
    .line 511
    sget-object v7, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 512
    .line 513
    invoke-virtual {v7}, Ljava/lang/Boolean;->booleanValue()Z

    .line 514
    .line 515
    .line 516
    move-result v7

    .line 517
    if-eqz v7, :cond_1b

    .line 518
    .line 519
    move v12, v6

    .line 520
    goto :goto_b

    .line 521
    :cond_1c
    if-le v4, v15, :cond_1f

    .line 522
    .line 523
    iget-object v0, v0, Ltj0;->d:Ljava/io/Serializable;

    .line 524
    .line 525
    check-cast v0, [J

    .line 526
    .line 527
    array-length v4, v0

    .line 528
    :goto_a
    if-ge v10, v4, :cond_1f

    .line 529
    .line 530
    add-int/lit8 v6, v10, 0x1

    .line 531
    .line 532
    shl-int/lit8 v7, v6, 0x6

    .line 533
    .line 534
    aget-wide v11, v0, v10

    .line 535
    .line 536
    :cond_1d
    cmp-long v13, v11, v8

    .line 537
    .line 538
    if-eqz v13, :cond_1e

    .line 539
    .line 540
    not-long v13, v11

    .line 541
    invoke-static {v13, v14}, Ljava/lang/Long;->numberOfTrailingZeros(J)I

    .line 542
    .line 543
    .line 544
    move-result v13

    .line 545
    shl-long v14, v16, v13

    .line 546
    .line 547
    or-long/2addr v11, v14

    .line 548
    add-int/2addr v13, v7

    .line 549
    invoke-static {v13}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 550
    .line 551
    .line 552
    move-result-object v14

    .line 553
    invoke-virtual {v1, v2, v14}, Lrp;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 554
    .line 555
    .line 556
    sget-object v14, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 557
    .line 558
    invoke-virtual {v14}, Ljava/lang/Boolean;->booleanValue()Z

    .line 559
    .line 560
    .line 561
    move-result v14

    .line 562
    if-eqz v14, :cond_1d

    .line 563
    .line 564
    aput-wide v11, v0, v10

    .line 565
    .line 566
    move v12, v13

    .line 567
    goto :goto_b

    .line 568
    :cond_1e
    aput-wide v11, v0, v10

    .line 569
    .line 570
    move v10, v6

    .line 571
    goto :goto_a

    .line 572
    :cond_1f
    const/4 v12, -0x1

    .line 573
    :cond_20
    :goto_b
    sget-object v0, Lhc3;->a0:Lhc3;

    .line 574
    .line 575
    if-eq v5, v0, :cond_21

    .line 576
    .line 577
    iget-object v0, v3, Lcc;->Z:Ljava/lang/Object;

    .line 578
    .line 579
    check-cast v0, [I

    .line 580
    .line 581
    iget v1, v3, Lcc;->X:I

    .line 582
    .line 583
    aput v12, v0, v1

    .line 584
    .line 585
    :cond_21
    return v12

    .line 586
    :cond_22
    invoke-static {v2, v7}, Lbi3;->e(Lhx;Ljava/lang/String;)V

    .line 587
    .line 588
    .line 589
    throw v13
.end method

.method public final g()Lgi1;
    .locals 2

    .line 1
    new-instance v0, Lk4;

    .line 2
    .line 3
    iget-object v1, p0, Llq2;->a:Lrh1;

    .line 4
    .line 5
    iget-object v1, v1, Lrh1;->a:Lr7;

    .line 6
    .line 7
    iget-object p0, p0, Llq2;->c:Lhx;

    .line 8
    .line 9
    invoke-direct {v0, v1, p0}, Lk4;-><init>(Lr7;Lhx;)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {v0}, Lk4;->e()Lgi1;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method

.method public final j()I
    .locals 5

    .line 1
    iget-object p0, p0, Llq2;->c:Lhx;

    .line 2
    .line 3
    invoke-virtual {p0}, Lhx;->n()J

    .line 4
    .line 5
    .line 6
    move-result-wide v0

    .line 7
    long-to-int v2, v0

    .line 8
    int-to-long v3, v2

    .line 9
    cmp-long v3, v0, v3

    .line 10
    .line 11
    if-nez v3, :cond_0

    .line 12
    .line 13
    return v2

    .line 14
    :cond_0
    new-instance v2, Ljava/lang/StringBuilder;

    .line 15
    .line 16
    const-string v3, "Failed to parse int for input \'"

    .line 17
    .line 18
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {v2, v0, v1}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    const/16 v0, 0x27

    .line 25
    .line 26
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    const/4 v1, 0x0

    .line 34
    const/4 v2, 0x6

    .line 35
    const/4 v3, 0x0

    .line 36
    invoke-static {p0, v0, v1, v3, v2}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 37
    .line 38
    .line 39
    throw v3
.end method

.method public final l(Lak2;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Llq2;->a:Lrh1;

    .line 5
    .line 6
    iget-object v0, v0, Lrh1;->a:Lr7;

    .line 7
    .line 8
    iget-boolean v0, v0, Lr7;->d:Z

    .line 9
    .line 10
    const/4 v1, -0x1

    .line 11
    if-eqz v0, :cond_1

    .line 12
    .line 13
    invoke-interface {p1}, Lak2;->f()I

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-nez v0, :cond_1

    .line 18
    .line 19
    :cond_0
    invoke-virtual {p0, p1}, Llq2;->e(Lak2;)I

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    if-ne v0, v1, :cond_0

    .line 24
    .line 25
    :cond_1
    iget-object p1, p0, Llq2;->c:Lhx;

    .line 26
    .line 27
    invoke-virtual {p1}, Lhx;->C()Z

    .line 28
    .line 29
    .line 30
    move-result v0

    .line 31
    if-nez v0, :cond_4

    .line 32
    .line 33
    iget-object p0, p0, Llq2;->b:Lhc3;

    .line 34
    .line 35
    iget-char p0, p0, Lhc3;->X:C

    .line 36
    .line 37
    invoke-virtual {p1, p0}, Lhx;->m(C)V

    .line 38
    .line 39
    .line 40
    iget-object p0, p1, Lhx;->Z:Ljava/lang/Object;

    .line 41
    .line 42
    check-cast p0, Lcc;

    .line 43
    .line 44
    iget p1, p0, Lcc;->X:I

    .line 45
    .line 46
    iget-object v0, p0, Lcc;->Z:Ljava/lang/Object;

    .line 47
    .line 48
    check-cast v0, [I

    .line 49
    .line 50
    aget v2, v0, p1

    .line 51
    .line 52
    const/4 v3, -0x2

    .line 53
    if-ne v2, v3, :cond_2

    .line 54
    .line 55
    aput v1, v0, p1

    .line 56
    .line 57
    add-int/lit8 p1, p1, -0x1

    .line 58
    .line 59
    iput p1, p0, Lcc;->X:I

    .line 60
    .line 61
    :cond_2
    if-eq p1, v1, :cond_3

    .line 62
    .line 63
    add-int/2addr p1, v1

    .line 64
    iput p1, p0, Lcc;->X:I

    .line 65
    .line 66
    :cond_3
    return-void

    .line 67
    :cond_4
    const-string p0, ""

    .line 68
    .line 69
    invoke-static {p1, p0}, Lbi3;->e(Lhx;Ljava/lang/String;)V

    .line 70
    .line 71
    .line 72
    const/4 p0, 0x0

    .line 73
    throw p0
.end method

.method public final m()Lhw1;
    .locals 0

    .line 1
    iget-object p0, p0, Llq2;->d:Lhw1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final n(Lak2;)Leb0;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lmq2;->a:Ljava/util/Set;

    .line 5
    .line 6
    invoke-interface {p1}, Lak2;->isInline()Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-eqz v0, :cond_0

    .line 11
    .line 12
    sget-object v0, Lmq2;->a:Ljava/util/Set;

    .line 13
    .line 14
    invoke-interface {v0, p1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 15
    .line 16
    .line 17
    move-result p1

    .line 18
    if-eqz p1, :cond_0

    .line 19
    .line 20
    new-instance p1, Ldi1;

    .line 21
    .line 22
    iget-object v0, p0, Llq2;->c:Lhx;

    .line 23
    .line 24
    iget-object p0, p0, Llq2;->a:Lrh1;

    .line 25
    .line 26
    invoke-direct {p1, v0, p0}, Ldi1;-><init>(Lhx;Lrh1;)V

    .line 27
    .line 28
    .line 29
    return-object p1

    .line 30
    :cond_0
    return-object p0
.end method

.method public final o(Lak2;ILrj1;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 4

    .line 1
    iget-object p4, p0, Llq2;->c:Lhx;

    .line 2
    .line 3
    iget-object p4, p4, Lhx;->Z:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast p4, Lcc;

    .line 6
    .line 7
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    iget-object p1, p0, Llq2;->b:Lhc3;

    .line 14
    .line 15
    sget-object v0, Lhc3;->a0:Lhc3;

    .line 16
    .line 17
    const/4 v1, 0x1

    .line 18
    if-ne p1, v0, :cond_0

    .line 19
    .line 20
    and-int/2addr p2, v1

    .line 21
    if-nez p2, :cond_0

    .line 22
    .line 23
    move p1, v1

    .line 24
    goto :goto_0

    .line 25
    :cond_0
    const/4 p1, 0x0

    .line 26
    :goto_0
    const/4 p2, -0x2

    .line 27
    if-eqz p1, :cond_1

    .line 28
    .line 29
    iget-object v0, p4, Lcc;->Z:Ljava/lang/Object;

    .line 30
    .line 31
    check-cast v0, [I

    .line 32
    .line 33
    iget v2, p4, Lcc;->X:I

    .line 34
    .line 35
    aget v0, v0, v2

    .line 36
    .line 37
    if-ne v0, p2, :cond_1

    .line 38
    .line 39
    iget-object v0, p4, Lcc;->Y:Ljava/lang/Object;

    .line 40
    .line 41
    check-cast v0, [Ljava/lang/Object;

    .line 42
    .line 43
    sget-object v3, Ljb0;->b0:Ljb0;

    .line 44
    .line 45
    aput-object v3, v0, v2

    .line 46
    .line 47
    :cond_1
    invoke-virtual {p0, p3}, Llq2;->B(Lrj1;)Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    if-eqz p1, :cond_3

    .line 52
    .line 53
    iget-object p1, p4, Lcc;->Z:Ljava/lang/Object;

    .line 54
    .line 55
    check-cast p1, [I

    .line 56
    .line 57
    iget p3, p4, Lcc;->X:I

    .line 58
    .line 59
    aget v0, p1, p3

    .line 60
    .line 61
    if-eq v0, p2, :cond_2

    .line 62
    .line 63
    add-int/2addr p3, v1

    .line 64
    iput p3, p4, Lcc;->X:I

    .line 65
    .line 66
    iget-object v0, p4, Lcc;->Y:Ljava/lang/Object;

    .line 67
    .line 68
    check-cast v0, [Ljava/lang/Object;

    .line 69
    .line 70
    array-length v2, v0

    .line 71
    if-ne p3, v2, :cond_2

    .line 72
    .line 73
    shl-int/2addr p3, v1

    .line 74
    invoke-static {v0, p3}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 75
    .line 76
    .line 77
    move-result-object p1

    .line 78
    iput-object p1, p4, Lcc;->Y:Ljava/lang/Object;

    .line 79
    .line 80
    iget-object p1, p4, Lcc;->Z:Ljava/lang/Object;

    .line 81
    .line 82
    check-cast p1, [I

    .line 83
    .line 84
    invoke-static {p1, p3}, Ljava/util/Arrays;->copyOf([II)[I

    .line 85
    .line 86
    .line 87
    move-result-object p1

    .line 88
    iput-object p1, p4, Lcc;->Z:Ljava/lang/Object;

    .line 89
    .line 90
    :cond_2
    iget-object p3, p4, Lcc;->Y:Ljava/lang/Object;

    .line 91
    .line 92
    check-cast p3, [Ljava/lang/Object;

    .line 93
    .line 94
    iget p4, p4, Lcc;->X:I

    .line 95
    .line 96
    aput-object p0, p3, p4

    .line 97
    .line 98
    aput p2, p1, p4

    .line 99
    .line 100
    :cond_3
    return-object p0
.end method

.method public final q()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Llq2;->c:Lhx;

    .line 2
    .line 3
    invoke-virtual {p0}, Lhx;->o()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final r(Lak2;)Lq40;
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p1}, Lak2;->e()Lmx3;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    instance-of v1, v0, Li32;

    .line 9
    .line 10
    const/4 v2, 0x0

    .line 11
    iget-object v4, p0, Llq2;->a:Lrh1;

    .line 12
    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    sget-object v0, Lhc3;->b0:Lhc3;

    .line 16
    .line 17
    :goto_0
    move-object v5, v0

    .line 18
    goto :goto_1

    .line 19
    :cond_0
    sget-object v1, Lar2;->c:Lar2;

    .line 20
    .line 21
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    if-eqz v1, :cond_1

    .line 26
    .line 27
    sget-object v0, Lhc3;->Z:Lhc3;

    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_1
    sget-object v1, Lar2;->d:Lar2;

    .line 31
    .line 32
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 33
    .line 34
    .line 35
    move-result v0

    .line 36
    if-eqz v0, :cond_3

    .line 37
    .line 38
    invoke-interface {p1, v2}, Lak2;->i(I)Lak2;

    .line 39
    .line 40
    .line 41
    move-result-object v0

    .line 42
    iget-object v1, v4, Lrh1;->b:Lhw1;

    .line 43
    .line 44
    invoke-static {v0, v1}, Lzz3;->a(Lak2;Lhw1;)Lak2;

    .line 45
    .line 46
    .line 47
    move-result-object v0

    .line 48
    invoke-interface {v0}, Lak2;->e()Lmx3;

    .line 49
    .line 50
    .line 51
    move-result-object v1

    .line 52
    instance-of v3, v1, Ln52;

    .line 53
    .line 54
    if-nez v3, :cond_2

    .line 55
    .line 56
    sget-object v3, Ldk2;->c:Ldk2;

    .line 57
    .line 58
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 59
    .line 60
    .line 61
    move-result v1

    .line 62
    if-nez v1, :cond_2

    .line 63
    .line 64
    invoke-static {v0}, Lbi3;->b(Lak2;)Lmi1;

    .line 65
    .line 66
    .line 67
    move-result-object p0

    .line 68
    throw p0

    .line 69
    :cond_2
    sget-object v0, Lhc3;->a0:Lhc3;

    .line 70
    .line 71
    goto :goto_0

    .line 72
    :cond_3
    sget-object v0, Lhc3;->Y:Lhc3;

    .line 73
    .line 74
    goto :goto_0

    .line 75
    :goto_1
    iget-object v6, p0, Llq2;->c:Lhx;

    .line 76
    .line 77
    iget-object v0, v6, Lhx;->Z:Ljava/lang/Object;

    .line 78
    .line 79
    check-cast v0, Lcc;

    .line 80
    .line 81
    iget v1, v0, Lcc;->X:I

    .line 82
    .line 83
    const/4 v3, 0x1

    .line 84
    add-int/2addr v1, v3

    .line 85
    iput v1, v0, Lcc;->X:I

    .line 86
    .line 87
    iget-object v7, v0, Lcc;->Y:Ljava/lang/Object;

    .line 88
    .line 89
    check-cast v7, [Ljava/lang/Object;

    .line 90
    .line 91
    array-length v8, v7

    .line 92
    if-ne v1, v8, :cond_4

    .line 93
    .line 94
    shl-int/lit8 v8, v1, 0x1

    .line 95
    .line 96
    invoke-static {v7, v8}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 97
    .line 98
    .line 99
    move-result-object v7

    .line 100
    iput-object v7, v0, Lcc;->Y:Ljava/lang/Object;

    .line 101
    .line 102
    iget-object v7, v0, Lcc;->Z:Ljava/lang/Object;

    .line 103
    .line 104
    check-cast v7, [I

    .line 105
    .line 106
    invoke-static {v7, v8}, Ljava/util/Arrays;->copyOf([II)[I

    .line 107
    .line 108
    .line 109
    move-result-object v7

    .line 110
    iput-object v7, v0, Lcc;->Z:Ljava/lang/Object;

    .line 111
    .line 112
    :cond_4
    iget-object v0, v0, Lcc;->Y:Ljava/lang/Object;

    .line 113
    .line 114
    check-cast v0, [Ljava/lang/Object;

    .line 115
    .line 116
    aput-object p1, v0, v1

    .line 117
    .line 118
    iget-char v0, v5, Lhc3;->W:C

    .line 119
    .line 120
    invoke-virtual {v6, v0}, Lhx;->m(C)V

    .line 121
    .line 122
    .line 123
    invoke-virtual {v6}, Lhx;->v()B

    .line 124
    .line 125
    .line 126
    move-result v0

    .line 127
    const/4 v1, 0x4

    .line 128
    if-eq v0, v1, :cond_7

    .line 129
    .line 130
    invoke-virtual {v5}, Ljava/lang/Enum;->ordinal()I

    .line 131
    .line 132
    .line 133
    move-result v0

    .line 134
    if-eq v0, v3, :cond_6

    .line 135
    .line 136
    const/4 v1, 0x2

    .line 137
    if-eq v0, v1, :cond_6

    .line 138
    .line 139
    const/4 v1, 0x3

    .line 140
    if-eq v0, v1, :cond_6

    .line 141
    .line 142
    iget-object v0, p0, Llq2;->b:Lhc3;

    .line 143
    .line 144
    if-ne v0, v5, :cond_5

    .line 145
    .line 146
    iget-object v0, v4, Lrh1;->a:Lr7;

    .line 147
    .line 148
    iget-boolean v0, v0, Lr7;->e:Z

    .line 149
    .line 150
    if-eqz v0, :cond_5

    .line 151
    .line 152
    return-object p0

    .line 153
    :cond_5
    new-instance v3, Llq2;

    .line 154
    .line 155
    iget-object v8, p0, Llq2;->f:Lou0;

    .line 156
    .line 157
    move-object v7, p1

    .line 158
    invoke-direct/range {v3 .. v8}, Llq2;-><init>(Lrh1;Lhc3;Lhx;Lak2;Lou0;)V

    .line 159
    .line 160
    .line 161
    return-object v3

    .line 162
    :cond_6
    move-object v7, p1

    .line 163
    new-instance v3, Llq2;

    .line 164
    .line 165
    iget-object v8, p0, Llq2;->f:Lou0;

    .line 166
    .line 167
    invoke-direct/range {v3 .. v8}, Llq2;-><init>(Lrh1;Lhc3;Lhx;Lak2;Lou0;)V

    .line 168
    .line 169
    .line 170
    return-object v3

    .line 171
    :cond_7
    const-string p0, "Unexpected leading comma"

    .line 172
    .line 173
    const/4 p1, 0x6

    .line 174
    const/4 v0, 0x0

    .line 175
    invoke-static {v6, p0, v2, v0, p1}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 176
    .line 177
    .line 178
    throw v0
.end method

.method public final s()J
    .locals 2

    .line 1
    iget-object p0, p0, Llq2;->c:Lhx;

    .line 2
    .line 3
    invoke-virtual {p0}, Lhx;->n()J

    .line 4
    .line 5
    .line 6
    move-result-wide v0

    .line 7
    return-wide v0
.end method

.method public final t()Z
    .locals 9

    .line 1
    const/4 v0, 0x0

    .line 2
    iget-object v1, p0, Llq2;->h:Lii1;

    .line 3
    .line 4
    if-eqz v1, :cond_0

    .line 5
    .line 6
    iget-boolean v1, v1, Lii1;->b:Z

    .line 7
    .line 8
    goto :goto_0

    .line 9
    :cond_0
    move v1, v0

    .line 10
    :goto_0
    if-nez v1, :cond_4

    .line 11
    .line 12
    iget-object p0, p0, Llq2;->c:Lhx;

    .line 13
    .line 14
    invoke-virtual {p0}, Lhx;->z()I

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    invoke-virtual {p0, v1}, Lhx;->x(I)I

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    iget-object v2, p0, Lhx;->b0:Ljava/lang/Object;

    .line 23
    .line 24
    check-cast v2, Ljava/lang/String;

    .line 25
    .line 26
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    .line 27
    .line 28
    .line 29
    move-result v3

    .line 30
    sub-int/2addr v3, v1

    .line 31
    const/4 v4, 0x1

    .line 32
    const/4 v5, 0x4

    .line 33
    if-lt v3, v5, :cond_3

    .line 34
    .line 35
    const/4 v6, -0x1

    .line 36
    if-eq v1, v6, :cond_3

    .line 37
    .line 38
    move v6, v0

    .line 39
    :goto_1
    if-ge v6, v5, :cond_1

    .line 40
    .line 41
    const-string v7, "null"

    .line 42
    .line 43
    invoke-virtual {v7, v6}, Ljava/lang/String;->charAt(I)C

    .line 44
    .line 45
    .line 46
    move-result v7

    .line 47
    add-int v8, v1, v6

    .line 48
    .line 49
    invoke-virtual {v2, v8}, Ljava/lang/String;->charAt(I)C

    .line 50
    .line 51
    .line 52
    move-result v8

    .line 53
    if-ne v7, v8, :cond_3

    .line 54
    .line 55
    add-int/lit8 v6, v6, 0x1

    .line 56
    .line 57
    goto :goto_1

    .line 58
    :cond_1
    if-le v3, v5, :cond_2

    .line 59
    .line 60
    add-int/lit8 v3, v1, 0x4

    .line 61
    .line 62
    invoke-virtual {v2, v3}, Ljava/lang/String;->charAt(I)C

    .line 63
    .line 64
    .line 65
    move-result v2

    .line 66
    invoke-static {v2}, Loj3;->a(C)B

    .line 67
    .line 68
    .line 69
    move-result v2

    .line 70
    if-eqz v2, :cond_3

    .line 71
    .line 72
    :cond_2
    add-int/2addr v1, v5

    .line 73
    iput v1, p0, Lhx;->X:I

    .line 74
    .line 75
    move p0, v4

    .line 76
    goto :goto_2

    .line 77
    :cond_3
    move p0, v0

    .line 78
    :goto_2
    if-nez p0, :cond_4

    .line 79
    .line 80
    return v4

    .line 81
    :cond_4
    return v0
.end method

.method public final w()B
    .locals 5

    .line 1
    iget-object p0, p0, Llq2;->c:Lhx;

    .line 2
    .line 3
    invoke-virtual {p0}, Lhx;->n()J

    .line 4
    .line 5
    .line 6
    move-result-wide v0

    .line 7
    long-to-int v2, v0

    .line 8
    int-to-byte v2, v2

    .line 9
    int-to-long v3, v2

    .line 10
    cmp-long v3, v0, v3

    .line 11
    .line 12
    if-nez v3, :cond_0

    .line 13
    .line 14
    return v2

    .line 15
    :cond_0
    new-instance v2, Ljava/lang/StringBuilder;

    .line 16
    .line 17
    const-string v3, "Failed to parse byte for input \'"

    .line 18
    .line 19
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {v2, v0, v1}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const/16 v0, 0x27

    .line 26
    .line 27
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    const/4 v1, 0x0

    .line 35
    const/4 v2, 0x6

    .line 36
    const/4 v3, 0x0

    .line 37
    invoke-static {p0, v0, v1, v3, v2}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 38
    .line 39
    .line 40
    throw v3
.end method

.method public final y()S
    .locals 5

    .line 1
    iget-object p0, p0, Llq2;->c:Lhx;

    .line 2
    .line 3
    invoke-virtual {p0}, Lhx;->n()J

    .line 4
    .line 5
    .line 6
    move-result-wide v0

    .line 7
    long-to-int v2, v0

    .line 8
    int-to-short v2, v2

    .line 9
    int-to-long v3, v2

    .line 10
    cmp-long v3, v0, v3

    .line 11
    .line 12
    if-nez v3, :cond_0

    .line 13
    .line 14
    return v2

    .line 15
    :cond_0
    new-instance v2, Ljava/lang/StringBuilder;

    .line 16
    .line 17
    const-string v3, "Failed to parse short for input \'"

    .line 18
    .line 19
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {v2, v0, v1}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const/16 v0, 0x27

    .line 26
    .line 27
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    const/4 v1, 0x0

    .line 35
    const/4 v2, 0x6

    .line 36
    const/4 v3, 0x0

    .line 37
    invoke-static {p0, v0, v1, v3, v2}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 38
    .line 39
    .line 40
    throw v3
.end method

.method public final z()F
    .locals 4

    .line 1
    iget-object p0, p0, Llq2;->c:Lhx;

    .line 2
    .line 3
    invoke-virtual {p0}, Lhx;->p()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    const/4 v1, 0x0

    .line 8
    :try_start_0
    invoke-static {v0}, Ljava/lang/Float;->parseFloat(Ljava/lang/String;)F

    .line 9
    .line 10
    .line 11
    move-result v0
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 12
    invoke-static {v0}, Ljava/lang/Float;->isInfinite(F)Z

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    if-nez v2, :cond_0

    .line 17
    .line 18
    invoke-static {v0}, Ljava/lang/Float;->isNaN(F)Z

    .line 19
    .line 20
    .line 21
    move-result v2

    .line 22
    if-nez v2, :cond_0

    .line 23
    .line 24
    return v0

    .line 25
    :cond_0
    invoke-static {v0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    invoke-static {p0, v0}, Lbi3;->g(Lhx;Ljava/lang/Number;)V

    .line 30
    .line 31
    .line 32
    throw v1

    .line 33
    :catch_0
    const-string v2, "Failed to parse type \'float\' for input \'"

    .line 34
    .line 35
    const/16 v3, 0x27

    .line 36
    .line 37
    invoke-static {v3, v2, v0}, Les2;->j(CLjava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object v0

    .line 41
    const/4 v2, 0x0

    .line 42
    const/4 v3, 0x6

    .line 43
    invoke-static {p0, v0, v2, v1, v3}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 44
    .line 45
    .line 46
    throw v1
.end method
