.class public Liw1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lm32;
.implements Ld50;
.implements Lf70;
.implements Lq93;
.implements Lge1;
.implements La43;
.implements Lpr1;
.implements Lv1;
.implements Lw10;
.implements Lkl0;
.implements Ljc2;
.implements Lp10;
.implements Ly12;
.implements Lxy2;


# static fields
.field public static X:Liw1;

.field public static final Y:Liw1;

.field public static final synthetic Z:Liw1;

.field public static final a0:[Ljava/lang/String;

.field public static final b0:Liw1;

.field public static final c0:Liw1;


# instance fields
.field public final synthetic W:B


# direct methods
.method static synthetic constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Liw1;

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    invoke-direct {v0, v1}, Liw1;-><init>(B)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Liw1;->Y:Liw1;

    .line 8
    .line 9
    new-instance v0, Liw1;

    .line 10
    .line 11
    const/4 v1, 0x2

    .line 12
    invoke-direct {v0, v1}, Liw1;-><init>(B)V

    .line 13
    .line 14
    .line 15
    sput-object v0, Liw1;->Z:Liw1;

    .line 16
    .line 17
    const/4 v0, 0x0

    .line 18
    new-array v0, v0, [Ljava/lang/String;

    .line 19
    .line 20
    sput-object v0, Liw1;->a0:[Ljava/lang/String;

    .line 21
    .line 22
    new-instance v0, Liw1;

    .line 23
    .line 24
    const/4 v1, 0x4

    .line 25
    invoke-direct {v0, v1}, Liw1;-><init>(B)V

    .line 26
    .line 27
    .line 28
    sput-object v0, Liw1;->b0:Liw1;

    .line 29
    .line 30
    new-instance v0, Liw1;

    .line 31
    .line 32
    const/4 v1, 0x6

    .line 33
    invoke-direct {v0, v1}, Liw1;-><init>(B)V

    .line 34
    .line 35
    .line 36
    sput-object v0, Liw1;->c0:Liw1;

    .line 37
    .line 38
    return-void
.end method

.method public synthetic constructor <init>(B)V
    .locals 0

    .line 12
    iput-byte p1, p0, Liw1;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public constructor <init>(Lfw1;Lg13;Lck2;Lcom/facebook/common/time/RealtimeSinceBootClock;Ly22;Lw70;Lo6;Lo6;Lhb0;Lhb0;Lhb0;Lhb0;ZZZZ)V
    .locals 0

    .line 1
    const/16 p2, 0xb

    .line 2
    .line 3
    iput-byte p2, p0, Liw1;->W:B

    .line 4
    .line 5
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public static A(Ljava/lang/String;)Ljava/util/ArrayList;
    .locals 6

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 4
    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    :goto_0
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 8
    .line 9
    .line 10
    move-result v2

    .line 11
    if-gt v1, v2, :cond_2

    .line 12
    .line 13
    const/16 v2, 0x26

    .line 14
    .line 15
    const/4 v3, 0x4

    .line 16
    invoke-static {p0, v2, v1, v3}, Lrq2;->u(Ljava/lang/CharSequence;CII)I

    .line 17
    .line 18
    .line 19
    move-result v2

    .line 20
    const/4 v4, -0x1

    .line 21
    if-ne v2, v4, :cond_0

    .line 22
    .line 23
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 24
    .line 25
    .line 26
    move-result v2

    .line 27
    :cond_0
    const/16 v5, 0x3d

    .line 28
    .line 29
    invoke-static {p0, v5, v1, v3}, Lrq2;->u(Ljava/lang/CharSequence;CII)I

    .line 30
    .line 31
    .line 32
    move-result v3

    .line 33
    if-eq v3, v4, :cond_1

    .line 34
    .line 35
    if-gt v3, v2, :cond_1

    .line 36
    .line 37
    invoke-virtual {p0, v1, v3}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object v1

    .line 41
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 42
    .line 43
    .line 44
    add-int/lit8 v3, v3, 0x1

    .line 45
    .line 46
    invoke-virtual {p0, v3, v2}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v1

    .line 50
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 51
    .line 52
    .line 53
    goto :goto_1

    .line 54
    :cond_1
    invoke-virtual {p0, v1, v2}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 55
    .line 56
    .line 57
    move-result-object v1

    .line 58
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 59
    .line 60
    .line 61
    const/4 v1, 0x0

    .line 62
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 63
    .line 64
    .line 65
    :goto_1
    add-int/lit8 v1, v2, 0x1

    .line 66
    .line 67
    goto :goto_0

    .line 68
    :cond_2
    return-object v0
.end method

.method public static B(Ljava/util/ArrayList;Ljava/lang/StringBuilder;)V
    .locals 6

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    invoke-static {v0, v1}, Lhw3;->i(II)Lof1;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    const/4 v1, 0x2

    .line 14
    invoke-static {v0, v1}, Lhw3;->h(Lmf1;I)Lmf1;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    iget v1, v0, Lmf1;->W:I

    .line 19
    .line 20
    iget v2, v0, Lmf1;->X:I

    .line 21
    .line 22
    iget v0, v0, Lmf1;->Y:I

    .line 23
    .line 24
    if-ltz v0, :cond_0

    .line 25
    .line 26
    if-gt v1, v2, :cond_3

    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_0
    if-lt v1, v2, :cond_3

    .line 30
    .line 31
    :goto_0
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object v3

    .line 35
    check-cast v3, Ljava/lang/String;

    .line 36
    .line 37
    add-int/lit8 v4, v1, 0x1

    .line 38
    .line 39
    invoke-virtual {p0, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object v4

    .line 43
    check-cast v4, Ljava/lang/String;

    .line 44
    .line 45
    if-lez v1, :cond_1

    .line 46
    .line 47
    const/16 v5, 0x26

    .line 48
    .line 49
    invoke-virtual {p1, v5}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 50
    .line 51
    .line 52
    :cond_1
    invoke-virtual {p1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 53
    .line 54
    .line 55
    if-eqz v4, :cond_2

    .line 56
    .line 57
    const/16 v3, 0x3d

    .line 58
    .line 59
    invoke-virtual {p1, v3}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 60
    .line 61
    .line 62
    invoke-virtual {p1, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 63
    .line 64
    .line 65
    :cond_2
    if-eq v1, v2, :cond_3

    .line 66
    .line 67
    add-int/2addr v1, v0

    .line 68
    goto :goto_0

    .line 69
    :cond_3
    return-void
.end method

.method public static C(Ljava/lang/Object;Ltk;)V
    .locals 6

    .line 1
    check-cast p0, Lf42;

    .line 2
    .line 3
    invoke-virtual {p0}, Lf42;->a()Ljava/util/Map;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-static {}, Lj42;->n()Lh42;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    invoke-interface {p0}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    invoke-interface {p0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    if-eqz v1, :cond_8

    .line 24
    .line 25
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    check-cast v1, Ljava/util/Map$Entry;

    .line 30
    .line 31
    invoke-interface {v1}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object v2

    .line 35
    check-cast v2, Ld42;

    .line 36
    .line 37
    invoke-interface {v1}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    move-result-object v1

    .line 41
    iget-object v2, v2, Ld42;->a:Ljava/lang/String;

    .line 42
    .line 43
    instance-of v3, v1, Ljava/lang/Boolean;

    .line 44
    .line 45
    if-eqz v3, :cond_0

    .line 46
    .line 47
    invoke-static {}, Ln42;->v()Lm42;

    .line 48
    .line 49
    .line 50
    move-result-object v3

    .line 51
    check-cast v1, Ljava/lang/Boolean;

    .line 52
    .line 53
    invoke-virtual {v1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 54
    .line 55
    .line 56
    move-result v1

    .line 57
    invoke-virtual {v3}, Lg01;->c()V

    .line 58
    .line 59
    .line 60
    iget-object v4, v3, Lg01;->X:Li01;

    .line 61
    .line 62
    check-cast v4, Ln42;

    .line 63
    .line 64
    invoke-virtual {v4, v1}, Ln42;->w(Z)V

    .line 65
    .line 66
    .line 67
    invoke-virtual {v3}, Lg01;->a()Li01;

    .line 68
    .line 69
    .line 70
    move-result-object v1

    .line 71
    check-cast v1, Ln42;

    .line 72
    .line 73
    goto/16 :goto_1

    .line 74
    .line 75
    :cond_0
    instance-of v3, v1, Ljava/lang/Float;

    .line 76
    .line 77
    if-eqz v3, :cond_1

    .line 78
    .line 79
    invoke-static {}, Ln42;->v()Lm42;

    .line 80
    .line 81
    .line 82
    move-result-object v3

    .line 83
    check-cast v1, Ljava/lang/Number;

    .line 84
    .line 85
    invoke-virtual {v1}, Ljava/lang/Number;->floatValue()F

    .line 86
    .line 87
    .line 88
    move-result v1

    .line 89
    invoke-virtual {v3}, Lg01;->c()V

    .line 90
    .line 91
    .line 92
    iget-object v4, v3, Lg01;->X:Li01;

    .line 93
    .line 94
    check-cast v4, Ln42;

    .line 95
    .line 96
    invoke-virtual {v4, v1}, Ln42;->z(F)V

    .line 97
    .line 98
    .line 99
    invoke-virtual {v3}, Lg01;->a()Li01;

    .line 100
    .line 101
    .line 102
    move-result-object v1

    .line 103
    check-cast v1, Ln42;

    .line 104
    .line 105
    goto/16 :goto_1

    .line 106
    .line 107
    :cond_1
    instance-of v3, v1, Ljava/lang/Double;

    .line 108
    .line 109
    if-eqz v3, :cond_2

    .line 110
    .line 111
    invoke-static {}, Ln42;->v()Lm42;

    .line 112
    .line 113
    .line 114
    move-result-object v3

    .line 115
    check-cast v1, Ljava/lang/Number;

    .line 116
    .line 117
    invoke-virtual {v1}, Ljava/lang/Number;->doubleValue()D

    .line 118
    .line 119
    .line 120
    move-result-wide v4

    .line 121
    invoke-virtual {v3}, Lg01;->c()V

    .line 122
    .line 123
    .line 124
    iget-object v1, v3, Lg01;->X:Li01;

    .line 125
    .line 126
    check-cast v1, Ln42;

    .line 127
    .line 128
    invoke-virtual {v1, v4, v5}, Ln42;->y(D)V

    .line 129
    .line 130
    .line 131
    invoke-virtual {v3}, Lg01;->a()Li01;

    .line 132
    .line 133
    .line 134
    move-result-object v1

    .line 135
    check-cast v1, Ln42;

    .line 136
    .line 137
    goto/16 :goto_1

    .line 138
    .line 139
    :cond_2
    instance-of v3, v1, Ljava/lang/Integer;

    .line 140
    .line 141
    if-eqz v3, :cond_3

    .line 142
    .line 143
    invoke-static {}, Ln42;->v()Lm42;

    .line 144
    .line 145
    .line 146
    move-result-object v3

    .line 147
    check-cast v1, Ljava/lang/Number;

    .line 148
    .line 149
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 150
    .line 151
    .line 152
    move-result v1

    .line 153
    invoke-virtual {v3}, Lg01;->c()V

    .line 154
    .line 155
    .line 156
    iget-object v4, v3, Lg01;->X:Li01;

    .line 157
    .line 158
    check-cast v4, Ln42;

    .line 159
    .line 160
    invoke-virtual {v4, v1}, Ln42;->A(I)V

    .line 161
    .line 162
    .line 163
    invoke-virtual {v3}, Lg01;->a()Li01;

    .line 164
    .line 165
    .line 166
    move-result-object v1

    .line 167
    check-cast v1, Ln42;

    .line 168
    .line 169
    goto/16 :goto_1

    .line 170
    .line 171
    :cond_3
    instance-of v3, v1, Ljava/lang/Long;

    .line 172
    .line 173
    if-eqz v3, :cond_4

    .line 174
    .line 175
    invoke-static {}, Ln42;->v()Lm42;

    .line 176
    .line 177
    .line 178
    move-result-object v3

    .line 179
    check-cast v1, Ljava/lang/Number;

    .line 180
    .line 181
    invoke-virtual {v1}, Ljava/lang/Number;->longValue()J

    .line 182
    .line 183
    .line 184
    move-result-wide v4

    .line 185
    invoke-virtual {v3}, Lg01;->c()V

    .line 186
    .line 187
    .line 188
    iget-object v1, v3, Lg01;->X:Li01;

    .line 189
    .line 190
    check-cast v1, Ln42;

    .line 191
    .line 192
    invoke-virtual {v1, v4, v5}, Ln42;->B(J)V

    .line 193
    .line 194
    .line 195
    invoke-virtual {v3}, Lg01;->a()Li01;

    .line 196
    .line 197
    .line 198
    move-result-object v1

    .line 199
    check-cast v1, Ln42;

    .line 200
    .line 201
    goto :goto_1

    .line 202
    :cond_4
    instance-of v3, v1, Ljava/lang/String;

    .line 203
    .line 204
    if-eqz v3, :cond_5

    .line 205
    .line 206
    invoke-static {}, Ln42;->v()Lm42;

    .line 207
    .line 208
    .line 209
    move-result-object v3

    .line 210
    check-cast v1, Ljava/lang/String;

    .line 211
    .line 212
    invoke-virtual {v3}, Lg01;->c()V

    .line 213
    .line 214
    .line 215
    iget-object v4, v3, Lg01;->X:Li01;

    .line 216
    .line 217
    check-cast v4, Ln42;

    .line 218
    .line 219
    invoke-virtual {v4, v1}, Ln42;->C(Ljava/lang/String;)V

    .line 220
    .line 221
    .line 222
    invoke-virtual {v3}, Lg01;->a()Li01;

    .line 223
    .line 224
    .line 225
    move-result-object v1

    .line 226
    check-cast v1, Ln42;

    .line 227
    .line 228
    goto :goto_1

    .line 229
    :cond_5
    instance-of v3, v1, Ljava/util/Set;

    .line 230
    .line 231
    if-eqz v3, :cond_6

    .line 232
    .line 233
    invoke-static {}, Ln42;->v()Lm42;

    .line 234
    .line 235
    .line 236
    move-result-object v3

    .line 237
    invoke-static {}, Ll42;->o()Lk42;

    .line 238
    .line 239
    .line 240
    move-result-object v4

    .line 241
    check-cast v1, Ljava/util/Set;

    .line 242
    .line 243
    invoke-virtual {v4}, Lg01;->c()V

    .line 244
    .line 245
    .line 246
    iget-object v5, v4, Lg01;->X:Li01;

    .line 247
    .line 248
    check-cast v5, Ll42;

    .line 249
    .line 250
    invoke-virtual {v5, v1}, Ll42;->l(Ljava/util/Set;)V

    .line 251
    .line 252
    .line 253
    invoke-virtual {v3}, Lg01;->c()V

    .line 254
    .line 255
    .line 256
    iget-object v1, v3, Lg01;->X:Li01;

    .line 257
    .line 258
    check-cast v1, Ln42;

    .line 259
    .line 260
    invoke-virtual {v4}, Lg01;->a()Li01;

    .line 261
    .line 262
    .line 263
    move-result-object v4

    .line 264
    check-cast v4, Ll42;

    .line 265
    .line 266
    invoke-virtual {v1, v4}, Ln42;->D(Ll42;)V

    .line 267
    .line 268
    .line 269
    invoke-virtual {v3}, Lg01;->a()Li01;

    .line 270
    .line 271
    .line 272
    move-result-object v1

    .line 273
    check-cast v1, Ln42;

    .line 274
    .line 275
    goto :goto_1

    .line 276
    :cond_6
    instance-of v3, v1, [B

    .line 277
    .line 278
    if-eqz v3, :cond_7

    .line 279
    .line 280
    invoke-static {}, Ln42;->v()Lm42;

    .line 281
    .line 282
    .line 283
    move-result-object v3

    .line 284
    check-cast v1, [B

    .line 285
    .line 286
    const/4 v4, 0x0

    .line 287
    array-length v5, v1

    .line 288
    invoke-static {v1, v4, v5}, Lem;->c([BII)Lem;

    .line 289
    .line 290
    .line 291
    move-result-object v1

    .line 292
    invoke-virtual {v3}, Lg01;->c()V

    .line 293
    .line 294
    .line 295
    iget-object v4, v3, Lg01;->X:Li01;

    .line 296
    .line 297
    check-cast v4, Ln42;

    .line 298
    .line 299
    invoke-virtual {v4, v1}, Ln42;->x(Lem;)V

    .line 300
    .line 301
    .line 302
    invoke-virtual {v3}, Lg01;->a()Li01;

    .line 303
    .line 304
    .line 305
    move-result-object v1

    .line 306
    check-cast v1, Ln42;

    .line 307
    .line 308
    :goto_1
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 309
    .line 310
    .line 311
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 312
    .line 313
    .line 314
    invoke-virtual {v0}, Lg01;->c()V

    .line 315
    .line 316
    .line 317
    iget-object v3, v0, Lg01;->X:Li01;

    .line 318
    .line 319
    check-cast v3, Lj42;

    .line 320
    .line 321
    invoke-virtual {v3}, Lj42;->m()Lbp1;

    .line 322
    .line 323
    .line 324
    move-result-object v3

    .line 325
    invoke-virtual {v3, v2, v1}, Lbp1;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 326
    .line 327
    .line 328
    goto/16 :goto_0

    .line 329
    .line 330
    :cond_7
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 331
    .line 332
    .line 333
    move-result-object p0

    .line 334
    invoke-virtual {p0}, Ljava/lang/Class;->getName()Ljava/lang/String;

    .line 335
    .line 336
    .line 337
    move-result-object p0

    .line 338
    const-string p1, "PreferencesSerializer does not support type: "

    .line 339
    .line 340
    invoke-virtual {p1, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 341
    .line 342
    .line 343
    move-result-object p0

    .line 344
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 345
    .line 346
    .line 347
    return-void

    .line 348
    :cond_8
    invoke-virtual {v0}, Lg01;->a()Li01;

    .line 349
    .line 350
    .line 351
    move-result-object p0

    .line 352
    check-cast p0, Lj42;

    .line 353
    .line 354
    const/4 v0, 0x0

    .line 355
    invoke-virtual {p0, v0}, Li01;->a(Lii2;)I

    .line 356
    .line 357
    .line 358
    move-result v0

    .line 359
    sget-object v1, Lm20;->f:Ljava/util/logging/Logger;

    .line 360
    .line 361
    const/16 v1, 0x1000

    .line 362
    .line 363
    if-le v0, v1, :cond_9

    .line 364
    .line 365
    move v0, v1

    .line 366
    :cond_9
    new-instance v1, Lm20;

    .line 367
    .line 368
    invoke-direct {v1, p1, v0}, Lm20;-><init>(Ltk;I)V

    .line 369
    .line 370
    .line 371
    invoke-virtual {p0, v1}, Li01;->b(Lm20;)V

    .line 372
    .line 373
    .line 374
    iget p0, v1, Lm20;->d:I

    .line 375
    .line 376
    if-lez p0, :cond_a

    .line 377
    .line 378
    invoke-virtual {v1}, Lm20;->j()V

    .line 379
    .line 380
    .line 381
    :cond_a
    return-void
.end method

.method public static q(Landroid/content/Context;)Lorg/asyncstorage/legacy_storage/StorageDb;
    .locals 5

    .line 1
    const-string v0, "RKStorage"

    .line 2
    .line 3
    invoke-virtual {p0, v0}, Landroid/content/Context;->getDatabasePath(Ljava/lang/String;)Ljava/io/File;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    const-string v1, "AsyncStorage"

    .line 8
    .line 9
    invoke-static {v1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-nez v1, :cond_1

    .line 14
    .line 15
    new-instance v1, Luf2;

    .line 16
    .line 17
    invoke-direct {v1, p0}, Luf2;-><init>(Landroid/content/Context;)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {v0}, Ljava/io/File;->exists()Z

    .line 21
    .line 22
    .line 23
    move-result p0

    .line 24
    if-eqz p0, :cond_0

    .line 25
    .line 26
    iput-object v0, v1, Luf2;->n:Ljava/io/File;

    .line 27
    .line 28
    sget-object p0, Loo1;->a:Loo1;

    .line 29
    .line 30
    filled-new-array {p0}, [Loo1;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    const/4 v0, 0x0

    .line 35
    aget-object v2, p0, v0

    .line 36
    .line 37
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    const/4 v2, 0x1

    .line 41
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 42
    .line 43
    .line 44
    move-result-object v3

    .line 45
    iget-object v4, v1, Luf2;->l:Ljava/util/LinkedHashSet;

    .line 46
    .line 47
    invoke-interface {v4, v3}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 48
    .line 49
    .line 50
    const/4 v3, 0x2

    .line 51
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 52
    .line 53
    .line 54
    move-result-object v3

    .line 55
    invoke-interface {v4, v3}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 56
    .line 57
    .line 58
    invoke-static {p0, v2}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    check-cast p0, [Loo1;

    .line 63
    .line 64
    array-length v2, p0

    .line 65
    :goto_0
    if-ge v0, v2, :cond_0

    .line 66
    .line 67
    aget-object v3, p0, v0

    .line 68
    .line 69
    iget-object v4, v1, Luf2;->j:Leo2;

    .line 70
    .line 71
    invoke-virtual {v4, v3}, Leo2;->e(Loo1;)V

    .line 72
    .line 73
    .line 74
    add-int/lit8 v0, v0, 0x1

    .line 75
    .line 76
    goto :goto_0

    .line 77
    :cond_0
    invoke-virtual {v1}, Luf2;->a()Lwf2;

    .line 78
    .line 79
    .line 80
    move-result-object p0

    .line 81
    check-cast p0, Lorg/asyncstorage/legacy_storage/StorageDb;

    .line 82
    .line 83
    return-object p0

    .line 84
    :cond_1
    const-string p0, "Cannot build a database with null or empty name. If you are trying to create an in memory database, use Room.inMemoryDatabaseBuilder"

    .line 85
    .line 86
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 87
    .line 88
    .line 89
    const/4 p0, 0x0

    .line 90
    return-object p0
.end method

.method public static r(Ljava/lang/String;IIILjava/lang/String;)Ljava/lang/String;
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p4

    .line 4
    .line 5
    and-int/lit8 v2, p3, 0x1

    .line 6
    .line 7
    const/4 v3, 0x0

    .line 8
    if-eqz v2, :cond_0

    .line 9
    .line 10
    move v2, v3

    .line 11
    goto :goto_0

    .line 12
    :cond_0
    move/from16 v2, p1

    .line 13
    .line 14
    :goto_0
    and-int/lit8 v4, p3, 0x2

    .line 15
    .line 16
    if-eqz v4, :cond_1

    .line 17
    .line 18
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 19
    .line 20
    .line 21
    move-result v4

    .line 22
    goto :goto_1

    .line 23
    :cond_1
    move/from16 v4, p2

    .line 24
    .line 25
    :goto_1
    and-int/lit8 v5, p3, 0x8

    .line 26
    .line 27
    const/4 v6, 0x1

    .line 28
    if-eqz v5, :cond_2

    .line 29
    .line 30
    move v5, v3

    .line 31
    goto :goto_2

    .line 32
    :cond_2
    move v5, v6

    .line 33
    :goto_2
    and-int/lit8 v7, p3, 0x10

    .line 34
    .line 35
    if-eqz v7, :cond_3

    .line 36
    .line 37
    move v7, v3

    .line 38
    goto :goto_3

    .line 39
    :cond_3
    move v7, v6

    .line 40
    :goto_3
    and-int/lit8 v8, p3, 0x20

    .line 41
    .line 42
    if-eqz v8, :cond_4

    .line 43
    .line 44
    move v8, v3

    .line 45
    goto :goto_4

    .line 46
    :cond_4
    move v8, v6

    .line 47
    :goto_4
    and-int/lit8 v9, p3, 0x40

    .line 48
    .line 49
    if-nez v9, :cond_5

    .line 50
    .line 51
    move v3, v6

    .line 52
    :cond_5
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 53
    .line 54
    .line 55
    move v6, v2

    .line 56
    :goto_5
    if-ge v6, v4, :cond_13

    .line 57
    .line 58
    invoke-virtual {v0, v6}, Ljava/lang/String;->codePointAt(I)I

    .line 59
    .line 60
    .line 61
    move-result v9

    .line 62
    const/16 v10, 0x80

    .line 63
    .line 64
    const/16 v11, 0x20

    .line 65
    .line 66
    const/16 v12, 0x2b

    .line 67
    .line 68
    const/16 v13, 0x25

    .line 69
    .line 70
    const/16 v14, 0x7f

    .line 71
    .line 72
    if-lt v9, v11, :cond_9

    .line 73
    .line 74
    if-eq v9, v14, :cond_9

    .line 75
    .line 76
    if-lt v9, v10, :cond_6

    .line 77
    .line 78
    if-eqz v3, :cond_9

    .line 79
    .line 80
    :cond_6
    int-to-char v15, v9

    .line 81
    invoke-static {v1, v15}, Lrq2;->q(Ljava/lang/CharSequence;C)Z

    .line 82
    .line 83
    .line 84
    move-result v15

    .line 85
    if-nez v15, :cond_9

    .line 86
    .line 87
    if-ne v9, v13, :cond_7

    .line 88
    .line 89
    if-eqz v5, :cond_9

    .line 90
    .line 91
    if-eqz v7, :cond_7

    .line 92
    .line 93
    invoke-static {v6, v4, v0}, Liw1;->u(IILjava/lang/String;)Z

    .line 94
    .line 95
    .line 96
    move-result v15

    .line 97
    if-eqz v15, :cond_9

    .line 98
    .line 99
    :cond_7
    if-ne v9, v12, :cond_8

    .line 100
    .line 101
    if-nez v8, :cond_9

    .line 102
    .line 103
    :cond_8
    invoke-static {v9}, Ljava/lang/Character;->charCount(I)I

    .line 104
    .line 105
    .line 106
    move-result v9

    .line 107
    add-int/2addr v6, v9

    .line 108
    goto :goto_5

    .line 109
    :cond_9
    new-instance v9, Luk;

    .line 110
    .line 111
    invoke-direct {v9}, Ljava/lang/Object;-><init>()V

    .line 112
    .line 113
    .line 114
    invoke-virtual {v9, v2, v6, v0}, Luk;->n0(IILjava/lang/String;)V

    .line 115
    .line 116
    .line 117
    const/4 v2, 0x0

    .line 118
    :goto_6
    if-ge v6, v4, :cond_12

    .line 119
    .line 120
    invoke-virtual {v0, v6}, Ljava/lang/String;->codePointAt(I)I

    .line 121
    .line 122
    .line 123
    move-result v15

    .line 124
    if-eqz v5, :cond_a

    .line 125
    .line 126
    const/16 v13, 0x9

    .line 127
    .line 128
    if-eq v15, v13, :cond_11

    .line 129
    .line 130
    const/16 v13, 0xa

    .line 131
    .line 132
    if-eq v15, v13, :cond_11

    .line 133
    .line 134
    const/16 v13, 0xc

    .line 135
    .line 136
    if-eq v15, v13, :cond_11

    .line 137
    .line 138
    const/16 v13, 0xd

    .line 139
    .line 140
    if-eq v15, v13, :cond_11

    .line 141
    .line 142
    :cond_a
    if-ne v15, v12, :cond_c

    .line 143
    .line 144
    if-eqz v8, :cond_c

    .line 145
    .line 146
    if-eqz v5, :cond_b

    .line 147
    .line 148
    const-string v13, "+"

    .line 149
    .line 150
    goto :goto_7

    .line 151
    :cond_b
    const-string v13, "%2B"

    .line 152
    .line 153
    :goto_7
    invoke-virtual {v9, v13}, Luk;->o0(Ljava/lang/String;)V

    .line 154
    .line 155
    .line 156
    goto :goto_9

    .line 157
    :cond_c
    if-lt v15, v11, :cond_f

    .line 158
    .line 159
    if-eq v15, v14, :cond_f

    .line 160
    .line 161
    if-lt v15, v10, :cond_d

    .line 162
    .line 163
    if-eqz v3, :cond_f

    .line 164
    .line 165
    :cond_d
    int-to-char v13, v15

    .line 166
    invoke-static {v1, v13}, Lrq2;->q(Ljava/lang/CharSequence;C)Z

    .line 167
    .line 168
    .line 169
    move-result v13

    .line 170
    if-nez v13, :cond_f

    .line 171
    .line 172
    const/16 v13, 0x25

    .line 173
    .line 174
    if-ne v15, v13, :cond_e

    .line 175
    .line 176
    if-eqz v5, :cond_f

    .line 177
    .line 178
    if-eqz v7, :cond_e

    .line 179
    .line 180
    invoke-static {v6, v4, v0}, Liw1;->u(IILjava/lang/String;)Z

    .line 181
    .line 182
    .line 183
    move-result v13

    .line 184
    if-eqz v13, :cond_f

    .line 185
    .line 186
    :cond_e
    invoke-virtual {v9, v15}, Luk;->p0(I)V

    .line 187
    .line 188
    .line 189
    goto :goto_9

    .line 190
    :cond_f
    if-nez v2, :cond_10

    .line 191
    .line 192
    new-instance v2, Luk;

    .line 193
    .line 194
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 195
    .line 196
    .line 197
    :cond_10
    invoke-virtual {v2, v15}, Luk;->p0(I)V

    .line 198
    .line 199
    .line 200
    :goto_8
    invoke-virtual {v2}, Luk;->j()Z

    .line 201
    .line 202
    .line 203
    move-result v13

    .line 204
    if-nez v13, :cond_11

    .line 205
    .line 206
    invoke-virtual {v2}, Luk;->w()B

    .line 207
    .line 208
    .line 209
    move-result v13

    .line 210
    and-int/lit16 v10, v13, 0xff

    .line 211
    .line 212
    const/16 v11, 0x25

    .line 213
    .line 214
    invoke-virtual {v9, v11}, Luk;->U(I)V

    .line 215
    .line 216
    .line 217
    shr-int/lit8 v10, v10, 0x4

    .line 218
    .line 219
    and-int/lit8 v10, v10, 0xf

    .line 220
    .line 221
    sget-object v16, Ly41;->j:[C

    .line 222
    .line 223
    aget-char v10, v16, v10

    .line 224
    .line 225
    invoke-virtual {v9, v10}, Luk;->U(I)V

    .line 226
    .line 227
    .line 228
    and-int/lit8 v13, v13, 0xf

    .line 229
    .line 230
    aget-char v10, v16, v13

    .line 231
    .line 232
    invoke-virtual {v9, v10}, Luk;->U(I)V

    .line 233
    .line 234
    .line 235
    goto :goto_8

    .line 236
    :cond_11
    :goto_9
    invoke-static {v15}, Ljava/lang/Character;->charCount(I)I

    .line 237
    .line 238
    .line 239
    move-result v10

    .line 240
    add-int/2addr v6, v10

    .line 241
    const/16 v10, 0x80

    .line 242
    .line 243
    const/16 v11, 0x20

    .line 244
    .line 245
    goto :goto_6

    .line 246
    :cond_12
    invoke-virtual {v9}, Luk;->b0()Ljava/lang/String;

    .line 247
    .line 248
    .line 249
    move-result-object v0

    .line 250
    return-object v0

    .line 251
    :cond_13
    invoke-virtual {v0, v2, v4}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 252
    .line 253
    .line 254
    move-result-object v0

    .line 255
    return-object v0
.end method

.method public static s(Ljava/lang/String;)I
    .locals 2

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Ljava/lang/String;->hashCode()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    const v1, 0x310888    # 4.503E-39f

    .line 9
    .line 10
    .line 11
    if-eq v0, v1, :cond_0

    .line 12
    .line 13
    const v1, 0x5f008eb

    .line 14
    .line 15
    .line 16
    if-ne v0, v1, :cond_1

    .line 17
    .line 18
    const-string v0, "https"

    .line 19
    .line 20
    invoke-virtual {p0, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 21
    .line 22
    .line 23
    move-result p0

    .line 24
    if-eqz p0, :cond_1

    .line 25
    .line 26
    const/16 p0, 0x1bb

    .line 27
    .line 28
    return p0

    .line 29
    :cond_0
    const-string v0, "http"

    .line 30
    .line 31
    invoke-virtual {p0, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 32
    .line 33
    .line 34
    move-result p0

    .line 35
    if-eqz p0, :cond_1

    .line 36
    .line 37
    const/16 p0, 0x50

    .line 38
    .line 39
    return p0

    .line 40
    :cond_1
    const/4 p0, -0x1

    .line 41
    return p0
.end method

.method public static declared-synchronized t()Liw1;
    .locals 3

    .line 1
    const-class v0, Liw1;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    sget-object v1, Liw1;->X:Liw1;

    .line 5
    .line 6
    if-nez v1, :cond_0

    .line 7
    .line 8
    new-instance v1, Liw1;

    .line 9
    .line 10
    const/4 v2, 0x0

    .line 11
    invoke-direct {v1, v2}, Liw1;-><init>(B)V

    .line 12
    .line 13
    .line 14
    sput-object v1, Liw1;->X:Liw1;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 15
    .line 16
    :cond_0
    monitor-exit v0

    .line 17
    return-object v1

    .line 18
    :goto_0
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 19
    throw v1

    .line 20
    :catchall_0
    move-exception v1

    .line 21
    goto :goto_0
.end method

.method public static u(IILjava/lang/String;)Z
    .locals 2

    .line 1
    add-int/lit8 v0, p0, 0x2

    .line 2
    .line 3
    if-ge v0, p1, :cond_0

    .line 4
    .line 5
    invoke-virtual {p2, p0}, Ljava/lang/String;->charAt(I)C

    .line 6
    .line 7
    .line 8
    move-result p1

    .line 9
    const/16 v1, 0x25

    .line 10
    .line 11
    if-ne p1, v1, :cond_0

    .line 12
    .line 13
    const/4 p1, 0x1

    .line 14
    add-int/2addr p0, p1

    .line 15
    invoke-virtual {p2, p0}, Ljava/lang/String;->charAt(I)C

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    invoke-static {p0}, Lh43;->q(C)I

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    const/4 v1, -0x1

    .line 24
    if-eq p0, v1, :cond_0

    .line 25
    .line 26
    invoke-virtual {p2, v0}, Ljava/lang/String;->charAt(I)C

    .line 27
    .line 28
    .line 29
    move-result p0

    .line 30
    invoke-static {p0}, Lh43;->q(C)I

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    if-eq p0, v1, :cond_0

    .line 35
    .line 36
    return p1

    .line 37
    :cond_0
    const/4 p0, 0x0

    .line 38
    return p0
.end method

.method public static x()Lps;
    .locals 3

    .line 1
    sget-object v0, Lps;->b:Lwb;

    .line 2
    .line 3
    new-instance v0, Lps;

    .line 4
    .line 5
    sget-object v1, Lps;->b:Lwb;

    .line 6
    .line 7
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    sget-object v2, Lwb;->b:Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;

    .line 11
    .line 12
    invoke-virtual {v2, v1}, Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;->incrementAndGet(Ljava/lang/Object;)I

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    const-string v2, "CameraGraph-"

    .line 17
    .line 18
    invoke-static {v1, v2}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object v1

    .line 22
    invoke-direct {v0, v1}, Lps;-><init>(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    return-object v0
.end method

.method public static y(IIILjava/lang/String;)Ljava/lang/String;
    .locals 8

    .line 1
    and-int/lit8 v0, p2, 0x1

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    move p0, v1

    .line 7
    :cond_0
    and-int/lit8 v0, p2, 0x2

    .line 8
    .line 9
    if-eqz v0, :cond_1

    .line 10
    .line 11
    invoke-virtual {p3}, Ljava/lang/String;->length()I

    .line 12
    .line 13
    .line 14
    move-result p1

    .line 15
    :cond_1
    and-int/lit8 p2, p2, 0x4

    .line 16
    .line 17
    if-nez p2, :cond_2

    .line 18
    .line 19
    const/4 v1, 0x1

    .line 20
    :cond_2
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    move p2, p0

    .line 24
    :goto_0
    if-ge p2, p1, :cond_8

    .line 25
    .line 26
    invoke-virtual {p3, p2}, Ljava/lang/String;->charAt(I)C

    .line 27
    .line 28
    .line 29
    move-result v0

    .line 30
    const/16 v2, 0x2b

    .line 31
    .line 32
    const/16 v3, 0x25

    .line 33
    .line 34
    if-eq v0, v3, :cond_4

    .line 35
    .line 36
    if-ne v0, v2, :cond_3

    .line 37
    .line 38
    if-nez v1, :cond_4

    .line 39
    .line 40
    :cond_3
    add-int/lit8 p2, p2, 0x1

    .line 41
    .line 42
    goto :goto_0

    .line 43
    :cond_4
    new-instance v0, Luk;

    .line 44
    .line 45
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 46
    .line 47
    .line 48
    invoke-virtual {v0, p0, p2, p3}, Luk;->n0(IILjava/lang/String;)V

    .line 49
    .line 50
    .line 51
    :goto_1
    if-ge p2, p1, :cond_7

    .line 52
    .line 53
    invoke-virtual {p3, p2}, Ljava/lang/String;->codePointAt(I)I

    .line 54
    .line 55
    .line 56
    move-result p0

    .line 57
    if-ne p0, v3, :cond_5

    .line 58
    .line 59
    add-int/lit8 v4, p2, 0x2

    .line 60
    .line 61
    if-ge v4, p1, :cond_5

    .line 62
    .line 63
    add-int/lit8 v5, p2, 0x1

    .line 64
    .line 65
    invoke-virtual {p3, v5}, Ljava/lang/String;->charAt(I)C

    .line 66
    .line 67
    .line 68
    move-result v5

    .line 69
    invoke-static {v5}, Lh43;->q(C)I

    .line 70
    .line 71
    .line 72
    move-result v5

    .line 73
    invoke-virtual {p3, v4}, Ljava/lang/String;->charAt(I)C

    .line 74
    .line 75
    .line 76
    move-result v6

    .line 77
    invoke-static {v6}, Lh43;->q(C)I

    .line 78
    .line 79
    .line 80
    move-result v6

    .line 81
    const/4 v7, -0x1

    .line 82
    if-eq v5, v7, :cond_6

    .line 83
    .line 84
    if-eq v6, v7, :cond_6

    .line 85
    .line 86
    shl-int/lit8 v5, v5, 0x4

    .line 87
    .line 88
    add-int/2addr v5, v6

    .line 89
    invoke-virtual {v0, v5}, Luk;->U(I)V

    .line 90
    .line 91
    .line 92
    invoke-static {p0}, Ljava/lang/Character;->charCount(I)I

    .line 93
    .line 94
    .line 95
    move-result p0

    .line 96
    add-int p2, p0, v4

    .line 97
    .line 98
    goto :goto_1

    .line 99
    :cond_5
    if-ne p0, v2, :cond_6

    .line 100
    .line 101
    if-eqz v1, :cond_6

    .line 102
    .line 103
    const/16 p0, 0x20

    .line 104
    .line 105
    invoke-virtual {v0, p0}, Luk;->U(I)V

    .line 106
    .line 107
    .line 108
    add-int/lit8 p2, p2, 0x1

    .line 109
    .line 110
    goto :goto_1

    .line 111
    :cond_6
    invoke-virtual {v0, p0}, Luk;->p0(I)V

    .line 112
    .line 113
    .line 114
    invoke-static {p0}, Ljava/lang/Character;->charCount(I)I

    .line 115
    .line 116
    .line 117
    move-result p0

    .line 118
    add-int/2addr p2, p0

    .line 119
    goto :goto_1

    .line 120
    :cond_7
    invoke-virtual {v0}, Luk;->b0()Ljava/lang/String;

    .line 121
    .line 122
    .line 123
    move-result-object p0

    .line 124
    return-object p0

    .line 125
    :cond_8
    invoke-virtual {p3, p0, p1}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 126
    .line 127
    .line 128
    move-result-object p0

    .line 129
    return-object p0
.end method

.method public static z(Ljava/io/FileInputStream;)Ldu1;
    .locals 6

    .line 1
    :try_start_0
    invoke-static {p0}, Lj42;->o(Ljava/io/FileInputStream;)Lj42;

    .line 2
    .line 3
    .line 4
    move-result-object p0
    :try_end_0
    .catch Lfg1; {:try_start_0 .. :try_end_0} :catch_0

    .line 5
    const/4 v0, 0x0

    .line 6
    new-array v1, v0, [Le42;

    .line 7
    .line 8
    new-instance v2, Ldu1;

    .line 9
    .line 10
    invoke-direct {v2, v0}, Ldu1;-><init>(Z)V

    .line 11
    .line 12
    .line 13
    invoke-static {v1, v0}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    check-cast v1, [Le42;

    .line 18
    .line 19
    invoke-virtual {v2}, Ldu1;->c()V

    .line 20
    .line 21
    .line 22
    array-length v3, v1

    .line 23
    const/4 v4, 0x0

    .line 24
    if-gtz v3, :cond_3

    .line 25
    .line 26
    invoke-virtual {p0}, Lj42;->l()Ljava/util/Map;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    invoke-interface {p0}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    invoke-interface {p0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 42
    .line 43
    .line 44
    move-result v0

    .line 45
    if-eqz v0, :cond_2

    .line 46
    .line 47
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    move-result-object v0

    .line 51
    check-cast v0, Ljava/util/Map$Entry;

    .line 52
    .line 53
    invoke-interface {v0}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 54
    .line 55
    .line 56
    move-result-object v1

    .line 57
    check-cast v1, Ljava/lang/String;

    .line 58
    .line 59
    invoke-interface {v0}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    move-result-object v0

    .line 63
    check-cast v0, Ln42;

    .line 64
    .line 65
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 66
    .line 67
    .line 68
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 69
    .line 70
    .line 71
    invoke-virtual {v0}, Ln42;->u()I

    .line 72
    .line 73
    .line 74
    move-result v3

    .line 75
    if-nez v3, :cond_0

    .line 76
    .line 77
    const/4 v3, -0x1

    .line 78
    goto :goto_1

    .line 79
    :cond_0
    sget-object v5, Lg42;->a:[I

    .line 80
    .line 81
    invoke-static {v3}, Lc70;->w(I)I

    .line 82
    .line 83
    .line 84
    move-result v3

    .line 85
    aget v3, v5, v3

    .line 86
    .line 87
    :goto_1
    packed-switch v3, :pswitch_data_0

    .line 88
    .line 89
    .line 90
    :pswitch_0
    invoke-static {}, Lw41;->a()V

    .line 91
    .line 92
    .line 93
    return-object v4

    .line 94
    :pswitch_1
    new-instance p0, Lu70;

    .line 95
    .line 96
    const-string v0, "Value not set."

    .line 97
    .line 98
    invoke-direct {p0, v0, v4}, Ljava/io/IOException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 99
    .line 100
    .line 101
    throw p0

    .line 102
    :pswitch_2
    new-instance v3, Ld42;

    .line 103
    .line 104
    invoke-direct {v3, v1}, Ld42;-><init>(Ljava/lang/String;)V

    .line 105
    .line 106
    .line 107
    invoke-virtual {v0}, Ln42;->m()Lem;

    .line 108
    .line 109
    .line 110
    move-result-object v0

    .line 111
    invoke-virtual {v0}, Lem;->size()I

    .line 112
    .line 113
    .line 114
    move-result v1

    .line 115
    if-nez v1, :cond_1

    .line 116
    .line 117
    sget-object v0, Lvf1;->b:[B

    .line 118
    .line 119
    goto :goto_2

    .line 120
    :cond_1
    new-array v5, v1, [B

    .line 121
    .line 122
    invoke-virtual {v0, v1, v5}, Lem;->d(I[B)V

    .line 123
    .line 124
    .line 125
    move-object v0, v5

    .line 126
    :goto_2
    invoke-virtual {v2, v3, v0}, Ldu1;->e(Ld42;Ljava/lang/Object;)V

    .line 127
    .line 128
    .line 129
    goto :goto_0

    .line 130
    :pswitch_3
    new-instance v3, Ld42;

    .line 131
    .line 132
    invoke-direct {v3, v1}, Ld42;-><init>(Ljava/lang/String;)V

    .line 133
    .line 134
    .line 135
    invoke-virtual {v0}, Ln42;->t()Ll42;

    .line 136
    .line 137
    .line 138
    move-result-object v0

    .line 139
    invoke-virtual {v0}, Ll42;->n()Luf1;

    .line 140
    .line 141
    .line 142
    move-result-object v0

    .line 143
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 144
    .line 145
    .line 146
    invoke-static {v0}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 147
    .line 148
    .line 149
    move-result-object v0

    .line 150
    invoke-virtual {v2, v3, v0}, Ldu1;->e(Ld42;Ljava/lang/Object;)V

    .line 151
    .line 152
    .line 153
    goto :goto_0

    .line 154
    :pswitch_4
    new-instance v3, Ld42;

    .line 155
    .line 156
    invoke-direct {v3, v1}, Ld42;-><init>(Ljava/lang/String;)V

    .line 157
    .line 158
    .line 159
    invoke-virtual {v0}, Ln42;->s()Ljava/lang/String;

    .line 160
    .line 161
    .line 162
    move-result-object v0

    .line 163
    invoke-virtual {v2, v3, v0}, Ldu1;->e(Ld42;Ljava/lang/Object;)V

    .line 164
    .line 165
    .line 166
    goto :goto_0

    .line 167
    :pswitch_5
    new-instance v3, Ld42;

    .line 168
    .line 169
    invoke-direct {v3, v1}, Ld42;-><init>(Ljava/lang/String;)V

    .line 170
    .line 171
    .line 172
    invoke-virtual {v0}, Ln42;->r()J

    .line 173
    .line 174
    .line 175
    move-result-wide v0

    .line 176
    invoke-static {v0, v1}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 177
    .line 178
    .line 179
    move-result-object v0

    .line 180
    invoke-virtual {v2, v3, v0}, Ldu1;->e(Ld42;Ljava/lang/Object;)V

    .line 181
    .line 182
    .line 183
    goto/16 :goto_0

    .line 184
    .line 185
    :pswitch_6
    new-instance v3, Ld42;

    .line 186
    .line 187
    invoke-direct {v3, v1}, Ld42;-><init>(Ljava/lang/String;)V

    .line 188
    .line 189
    .line 190
    invoke-virtual {v0}, Ln42;->q()I

    .line 191
    .line 192
    .line 193
    move-result v0

    .line 194
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 195
    .line 196
    .line 197
    move-result-object v0

    .line 198
    invoke-virtual {v2, v3, v0}, Ldu1;->e(Ld42;Ljava/lang/Object;)V

    .line 199
    .line 200
    .line 201
    goto/16 :goto_0

    .line 202
    .line 203
    :pswitch_7
    new-instance v3, Ld42;

    .line 204
    .line 205
    invoke-direct {v3, v1}, Ld42;-><init>(Ljava/lang/String;)V

    .line 206
    .line 207
    .line 208
    invoke-virtual {v0}, Ln42;->o()D

    .line 209
    .line 210
    .line 211
    move-result-wide v0

    .line 212
    invoke-static {v0, v1}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 213
    .line 214
    .line 215
    move-result-object v0

    .line 216
    invoke-virtual {v2, v3, v0}, Ldu1;->e(Ld42;Ljava/lang/Object;)V

    .line 217
    .line 218
    .line 219
    goto/16 :goto_0

    .line 220
    .line 221
    :pswitch_8
    new-instance v3, Ld42;

    .line 222
    .line 223
    invoke-direct {v3, v1}, Ld42;-><init>(Ljava/lang/String;)V

    .line 224
    .line 225
    .line 226
    invoke-virtual {v0}, Ln42;->p()F

    .line 227
    .line 228
    .line 229
    move-result v0

    .line 230
    invoke-static {v0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 231
    .line 232
    .line 233
    move-result-object v0

    .line 234
    invoke-virtual {v2, v3, v0}, Ldu1;->e(Ld42;Ljava/lang/Object;)V

    .line 235
    .line 236
    .line 237
    goto/16 :goto_0

    .line 238
    .line 239
    :pswitch_9
    new-instance v3, Ld42;

    .line 240
    .line 241
    invoke-direct {v3, v1}, Ld42;-><init>(Ljava/lang/String;)V

    .line 242
    .line 243
    .line 244
    invoke-virtual {v0}, Ln42;->l()Z

    .line 245
    .line 246
    .line 247
    move-result v0

    .line 248
    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 249
    .line 250
    .line 251
    move-result-object v0

    .line 252
    invoke-virtual {v2, v3, v0}, Ldu1;->e(Ld42;Ljava/lang/Object;)V

    .line 253
    .line 254
    .line 255
    goto/16 :goto_0

    .line 256
    .line 257
    :pswitch_a
    new-instance p0, Lu70;

    .line 258
    .line 259
    const-string v0, "Value case is null."

    .line 260
    .line 261
    invoke-direct {p0, v0, v4}, Ljava/io/IOException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 262
    .line 263
    .line 264
    throw p0

    .line 265
    :cond_2
    new-instance p0, Ldu1;

    .line 266
    .line 267
    invoke-virtual {v2}, Ldu1;->a()Ljava/util/Map;

    .line 268
    .line 269
    .line 270
    move-result-object v0

    .line 271
    new-instance v1, Ljava/util/LinkedHashMap;

    .line 272
    .line 273
    invoke-direct {v1, v0}, Ljava/util/LinkedHashMap;-><init>(Ljava/util/Map;)V

    .line 274
    .line 275
    .line 276
    const/4 v0, 0x1

    .line 277
    invoke-direct {p0, v1, v0}, Ldu1;-><init>(Ljava/util/LinkedHashMap;Z)V

    .line 278
    .line 279
    .line 280
    return-object p0

    .line 281
    :cond_3
    aget-object p0, v1, v0

    .line 282
    .line 283
    throw v4

    .line 284
    :catch_0
    move-exception p0

    .line 285
    new-instance v0, Lu70;

    .line 286
    .line 287
    const-string v1, "Unable to parse preferences proto."

    .line 288
    .line 289
    invoke-direct {v0, v1, p0}, Ljava/io/IOException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 290
    .line 291
    .line 292
    throw v0

    .line 293
    :pswitch_data_0
    .packed-switch -0x1
        :pswitch_a
        :pswitch_0
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
    .end packed-switch
.end method


# virtual methods
.method public final a(Lwq1;Z)V
    .locals 0

    .line 1
    return-void
.end method

.method public final apply(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 9

    .line 1
    iget-byte p0, p0, Liw1;->W:B

    .line 2
    .line 3
    packed-switch p0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    check-cast p1, [B

    .line 7
    .line 8
    return-object p1

    .line 9
    :pswitch_0
    check-cast p1, Lef;

    .line 10
    .line 11
    iget-object v1, p1, Lef;->b:Lcd1;

    .line 12
    .line 13
    iget-object p0, p1, Lef;->a:Lf62;

    .line 14
    .line 15
    invoke-interface {v1}, Lcd1;->getFormat()I

    .line 16
    .line 17
    .line 18
    move-result p1

    .line 19
    invoke-static {p1}, Lzz1;->d(I)Z

    .line 20
    .line 21
    .line 22
    move-result p1

    .line 23
    const/4 v0, 0x0

    .line 24
    if-eqz p1, :cond_0

    .line 25
    .line 26
    :try_start_0
    sget-object p1, Llo0;->b:Lra0;

    .line 27
    .line 28
    invoke-interface {v1}, Lcd1;->m()[Lbd1;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    aget-object p1, p1, v0

    .line 33
    .line 34
    invoke-interface {p1}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 35
    .line 36
    .line 37
    move-result-object p1

    .line 38
    invoke-virtual {p1}, Ljava/nio/ByteBuffer;->rewind()Ljava/nio/Buffer;

    .line 39
    .line 40
    .line 41
    invoke-virtual {p1}, Ljava/nio/Buffer;->remaining()I

    .line 42
    .line 43
    .line 44
    move-result v2

    .line 45
    new-array v2, v2, [B

    .line 46
    .line 47
    invoke-virtual {p1, v2}, Ljava/nio/ByteBuffer;->get([B)Ljava/nio/ByteBuffer;

    .line 48
    .line 49
    .line 50
    new-instance p1, Ljava/io/ByteArrayInputStream;

    .line 51
    .line 52
    invoke-direct {p1, v2}, Ljava/io/ByteArrayInputStream;-><init>([B)V

    .line 53
    .line 54
    .line 55
    new-instance v2, Llo0;

    .line 56
    .line 57
    new-instance v3, Lxo0;

    .line 58
    .line 59
    invoke-direct {v3, p1}, Lxo0;-><init>(Ljava/io/InputStream;)V

    .line 60
    .line 61
    .line 62
    invoke-direct {v2, v3}, Llo0;-><init>(Lxo0;)V

    .line 63
    .line 64
    .line 65
    invoke-interface {v1}, Lcd1;->H0()Ljava/util/List;

    .line 66
    .line 67
    .line 68
    move-result-object p1

    .line 69
    invoke-interface {p1, v0}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 70
    .line 71
    .line 72
    move-result-object p1

    .line 73
    check-cast p1, Lxc1;

    .line 74
    .line 75
    invoke-interface {p1}, Lxc1;->f()Ljava/nio/ByteBuffer;

    .line 76
    .line 77
    .line 78
    move-result-object p1

    .line 79
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 80
    .line 81
    .line 82
    invoke-virtual {p1}, Ljava/nio/ByteBuffer;->rewind()Ljava/nio/Buffer;
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 83
    .line 84
    .line 85
    goto :goto_0

    .line 86
    :catch_0
    move-exception v0

    .line 87
    move-object p0, v0

    .line 88
    new-instance p1, Lcc1;

    .line 89
    .line 90
    const-string v0, "Failed to extract EXIF data."

    .line 91
    .line 92
    const/4 v1, 0x1

    .line 93
    invoke-direct {p1, v0, v1, p0}, Lcc1;-><init>(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 94
    .line 95
    .line 96
    throw p1

    .line 97
    :cond_0
    const/4 v2, 0x0

    .line 98
    :goto_0
    const-class p1, Landroidx/camera/core/internal/compat/quirk/ImageCaptureRotationOptionQuirk;

    .line 99
    .line 100
    sget-object v3, Lte0;->a:Lf82;

    .line 101
    .line 102
    invoke-virtual {v3, p1}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 103
    .line 104
    .line 105
    move-result-object p1

    .line 106
    check-cast p1, Landroidx/camera/core/internal/compat/quirk/ImageCaptureRotationOptionQuirk;

    .line 107
    .line 108
    if-eqz p1, :cond_1

    .line 109
    .line 110
    sget-object p1, Lix;->f:Lce;

    .line 111
    .line 112
    goto/16 :goto_4

    .line 113
    .line 114
    :cond_1
    invoke-interface {v1}, Lcd1;->getFormat()I

    .line 115
    .line 116
    .line 117
    move-result p1

    .line 118
    invoke-static {p1}, Lzz1;->d(I)Z

    .line 119
    .line 120
    .line 121
    move-result p1

    .line 122
    if-eqz p1, :cond_4

    .line 123
    .line 124
    const-string p1, "JPEG image must have exif."

    .line 125
    .line 126
    invoke-static {v2, p1}, Lsv3;->d(Ljava/lang/Object;Ljava/lang/String;)V

    .line 127
    .line 128
    .line 129
    new-instance p1, Landroid/util/Size;

    .line 130
    .line 131
    invoke-interface {v1}, Lcd1;->b()I

    .line 132
    .line 133
    .line 134
    move-result v3

    .line 135
    invoke-interface {v1}, Lcd1;->a()I

    .line 136
    .line 137
    .line 138
    move-result v4

    .line 139
    invoke-direct {p1, v3, v4}, Landroid/util/Size;-><init>(II)V

    .line 140
    .line 141
    .line 142
    iget v3, p0, Lf62;->e:I

    .line 143
    .line 144
    invoke-virtual {v2}, Llo0;->b()I

    .line 145
    .line 146
    .line 147
    move-result v4

    .line 148
    sub-int/2addr v3, v4

    .line 149
    invoke-static {v3}, Lwy2;->k(I)I

    .line 150
    .line 151
    .line 152
    move-result v4

    .line 153
    invoke-static {v4}, Lwy2;->d(I)Z

    .line 154
    .line 155
    .line 156
    move-result v4

    .line 157
    if-eqz v4, :cond_2

    .line 158
    .line 159
    new-instance v4, Landroid/util/Size;

    .line 160
    .line 161
    invoke-virtual {p1}, Landroid/util/Size;->getHeight()I

    .line 162
    .line 163
    .line 164
    move-result v5

    .line 165
    invoke-virtual {p1}, Landroid/util/Size;->getWidth()I

    .line 166
    .line 167
    .line 168
    move-result v6

    .line 169
    invoke-direct {v4, v5, v6}, Landroid/util/Size;-><init>(II)V

    .line 170
    .line 171
    .line 172
    goto :goto_1

    .line 173
    :cond_2
    move-object v4, p1

    .line 174
    :goto_1
    new-instance v5, Landroid/graphics/RectF;

    .line 175
    .line 176
    invoke-virtual {p1}, Landroid/util/Size;->getWidth()I

    .line 177
    .line 178
    .line 179
    move-result v6

    .line 180
    int-to-float v6, v6

    .line 181
    invoke-virtual {p1}, Landroid/util/Size;->getHeight()I

    .line 182
    .line 183
    .line 184
    move-result p1

    .line 185
    int-to-float p1, p1

    .line 186
    const/4 v7, 0x0

    .line 187
    invoke-direct {v5, v7, v7, v6, p1}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 188
    .line 189
    .line 190
    new-instance p1, Landroid/graphics/RectF;

    .line 191
    .line 192
    invoke-virtual {v4}, Landroid/util/Size;->getWidth()I

    .line 193
    .line 194
    .line 195
    move-result v6

    .line 196
    int-to-float v6, v6

    .line 197
    invoke-virtual {v4}, Landroid/util/Size;->getHeight()I

    .line 198
    .line 199
    .line 200
    move-result v8

    .line 201
    int-to-float v8, v8

    .line 202
    invoke-direct {p1, v7, v7, v6, v8}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 203
    .line 204
    .line 205
    invoke-static {v5, p1, v3, v0}, Lwy2;->a(Landroid/graphics/RectF;Landroid/graphics/RectF;IZ)Landroid/graphics/Matrix;

    .line 206
    .line 207
    .line 208
    move-result-object p1

    .line 209
    iget-object v0, p0, Lf62;->d:Landroid/graphics/Rect;

    .line 210
    .line 211
    new-instance v3, Landroid/graphics/RectF;

    .line 212
    .line 213
    invoke-direct {v3, v0}, Landroid/graphics/RectF;-><init>(Landroid/graphics/Rect;)V

    .line 214
    .line 215
    .line 216
    invoke-virtual {p1, v3}, Landroid/graphics/Matrix;->mapRect(Landroid/graphics/RectF;)Z

    .line 217
    .line 218
    .line 219
    invoke-virtual {v3}, Landroid/graphics/RectF;->sort()V

    .line 220
    .line 221
    .line 222
    new-instance v5, Landroid/graphics/Rect;

    .line 223
    .line 224
    invoke-direct {v5}, Landroid/graphics/Rect;-><init>()V

    .line 225
    .line 226
    .line 227
    invoke-virtual {v3, v5}, Landroid/graphics/RectF;->round(Landroid/graphics/Rect;)V

    .line 228
    .line 229
    .line 230
    invoke-virtual {v2}, Llo0;->b()I

    .line 231
    .line 232
    .line 233
    move-result v6

    .line 234
    iget-object p0, p0, Lf62;->g:Landroid/graphics/Matrix;

    .line 235
    .line 236
    new-instance v7, Landroid/graphics/Matrix;

    .line 237
    .line 238
    invoke-direct {v7, p0}, Landroid/graphics/Matrix;-><init>(Landroid/graphics/Matrix;)V

    .line 239
    .line 240
    .line 241
    invoke-virtual {v7, p1}, Landroid/graphics/Matrix;->postConcat(Landroid/graphics/Matrix;)Z

    .line 242
    .line 243
    .line 244
    invoke-interface {v1}, Lcd1;->a0()Lnc1;

    .line 245
    .line 246
    .line 247
    move-result-object p0

    .line 248
    instance-of p0, p0, Lzq;

    .line 249
    .line 250
    if-eqz p0, :cond_3

    .line 251
    .line 252
    invoke-interface {v1}, Lcd1;->a0()Lnc1;

    .line 253
    .line 254
    .line 255
    move-result-object p0

    .line 256
    check-cast p0, Lzq;

    .line 257
    .line 258
    iget-object p0, p0, Lzq;->a:Lyq;

    .line 259
    .line 260
    :goto_2
    move-object v8, p0

    .line 261
    goto :goto_3

    .line 262
    :cond_3
    new-instance p0, Lxq;

    .line 263
    .line 264
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 265
    .line 266
    .line 267
    goto :goto_2

    .line 268
    :goto_3
    invoke-interface {v1}, Lcd1;->getFormat()I

    .line 269
    .line 270
    .line 271
    new-instance v0, Lbf;

    .line 272
    .line 273
    invoke-interface {v1}, Lcd1;->getFormat()I

    .line 274
    .line 275
    .line 276
    move-result v3

    .line 277
    invoke-direct/range {v0 .. v8}, Lbf;-><init>(Ljava/lang/Object;Llo0;ILandroid/util/Size;Landroid/graphics/Rect;ILandroid/graphics/Matrix;Lyq;)V

    .line 278
    .line 279
    .line 280
    goto :goto_7

    .line 281
    :cond_4
    :goto_4
    iget-object v5, p0, Lf62;->d:Landroid/graphics/Rect;

    .line 282
    .line 283
    iget v6, p0, Lf62;->e:I

    .line 284
    .line 285
    iget-object v7, p0, Lf62;->g:Landroid/graphics/Matrix;

    .line 286
    .line 287
    invoke-interface {v1}, Lcd1;->a0()Lnc1;

    .line 288
    .line 289
    .line 290
    move-result-object p0

    .line 291
    instance-of p0, p0, Lzq;

    .line 292
    .line 293
    if-eqz p0, :cond_5

    .line 294
    .line 295
    invoke-interface {v1}, Lcd1;->a0()Lnc1;

    .line 296
    .line 297
    .line 298
    move-result-object p0

    .line 299
    check-cast p0, Lzq;

    .line 300
    .line 301
    iget-object p0, p0, Lzq;->a:Lyq;

    .line 302
    .line 303
    :goto_5
    move-object v8, p0

    .line 304
    goto :goto_6

    .line 305
    :cond_5
    new-instance p0, Lxq;

    .line 306
    .line 307
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 308
    .line 309
    .line 310
    goto :goto_5

    .line 311
    :goto_6
    new-instance v4, Landroid/util/Size;

    .line 312
    .line 313
    invoke-interface {v1}, Lcd1;->b()I

    .line 314
    .line 315
    .line 316
    move-result p0

    .line 317
    invoke-interface {v1}, Lcd1;->a()I

    .line 318
    .line 319
    .line 320
    move-result p1

    .line 321
    invoke-direct {v4, p0, p1}, Landroid/util/Size;-><init>(II)V

    .line 322
    .line 323
    .line 324
    invoke-interface {v1}, Lcd1;->getFormat()I

    .line 325
    .line 326
    .line 327
    move-result p0

    .line 328
    invoke-static {p0}, Lzz1;->d(I)Z

    .line 329
    .line 330
    .line 331
    move-result p0

    .line 332
    if-eqz p0, :cond_6

    .line 333
    .line 334
    const-string p0, "JPEG image must have Exif."

    .line 335
    .line 336
    invoke-static {v2, p0}, Lsv3;->d(Ljava/lang/Object;Ljava/lang/String;)V

    .line 337
    .line 338
    .line 339
    :cond_6
    new-instance v0, Lbf;

    .line 340
    .line 341
    invoke-interface {v1}, Lcd1;->getFormat()I

    .line 342
    .line 343
    .line 344
    move-result v3

    .line 345
    invoke-direct/range {v0 .. v8}, Lbf;-><init>(Ljava/lang/Object;Llo0;ILandroid/util/Size;Landroid/graphics/Rect;ILandroid/graphics/Matrix;Lyq;)V

    .line 346
    .line 347
    .line 348
    :goto_7
    return-object v0

    .line 349
    :pswitch_data_0
    .packed-switch 0x12
        :pswitch_0
    .end packed-switch
.end method

.method public final b()V
    .locals 0

    .line 1
    return-void
.end method

.method public final c(ILzc0;Lrs;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public final configure(Lll0;)V
    .locals 1

    .line 1
    sget-object p0, Led;->a:Led;

    .line 2
    .line 3
    const-class v0, Lai;

    .line 4
    .line 5
    invoke-interface {p1, v0, p0}, Lll0;->registerEncoder(Ljava/lang/Class;Ldx1;)Lll0;

    .line 6
    .line 7
    .line 8
    const-class v0, Lwd;

    .line 9
    .line 10
    invoke-interface {p1, v0, p0}, Lll0;->registerEncoder(Ljava/lang/Class;Ldx1;)Lll0;

    .line 11
    .line 12
    .line 13
    sget-object p0, Lhd;->a:Lhd;

    .line 14
    .line 15
    const-class v0, Lun1;

    .line 16
    .line 17
    invoke-interface {p1, v0, p0}, Lll0;->registerEncoder(Ljava/lang/Class;Ldx1;)Lll0;

    .line 18
    .line 19
    .line 20
    const-class v0, Lwe;

    .line 21
    .line 22
    invoke-interface {p1, v0, p0}, Lll0;->registerEncoder(Ljava/lang/Class;Ldx1;)Lll0;

    .line 23
    .line 24
    .line 25
    sget-object p0, Lfd;->a:Lfd;

    .line 26
    .line 27
    const-class v0, Ln10;

    .line 28
    .line 29
    invoke-interface {p1, v0, p0}, Lll0;->registerEncoder(Ljava/lang/Class;Ldx1;)Lll0;

    .line 30
    .line 31
    .line 32
    const-class v0, Lbe;

    .line 33
    .line 34
    invoke-interface {p1, v0, p0}, Lll0;->registerEncoder(Ljava/lang/Class;Ldx1;)Lll0;

    .line 35
    .line 36
    .line 37
    sget-object p0, Ldd;->a:Ldd;

    .line 38
    .line 39
    const-class v0, Lf5;

    .line 40
    .line 41
    invoke-interface {p1, v0, p0}, Lll0;->registerEncoder(Ljava/lang/Class;Ldx1;)Lll0;

    .line 42
    .line 43
    .line 44
    const-class v0, Lpd;

    .line 45
    .line 46
    invoke-interface {p1, v0, p0}, Lll0;->registerEncoder(Ljava/lang/Class;Ldx1;)Lll0;

    .line 47
    .line 48
    .line 49
    sget-object p0, Lgd;->a:Lgd;

    .line 50
    .line 51
    const-class v0, Ltn1;

    .line 52
    .line 53
    invoke-interface {p1, v0, p0}, Lll0;->registerEncoder(Ljava/lang/Class;Ldx1;)Lll0;

    .line 54
    .line 55
    .line 56
    const-class v0, Lve;

    .line 57
    .line 58
    invoke-interface {p1, v0, p0}, Lll0;->registerEncoder(Ljava/lang/Class;Ldx1;)Lll0;

    .line 59
    .line 60
    .line 61
    sget-object p0, Lid;->a:Lid;

    .line 62
    .line 63
    const-class v0, Lvv1;

    .line 64
    .line 65
    invoke-interface {p1, v0, p0}, Lll0;->registerEncoder(Ljava/lang/Class;Ldx1;)Lll0;

    .line 66
    .line 67
    .line 68
    const-class v0, Lye;

    .line 69
    .line 70
    invoke-interface {p1, v0, p0}, Lll0;->registerEncoder(Ljava/lang/Class;Ldx1;)Lll0;

    .line 71
    .line 72
    .line 73
    return-void
.end method

.method public final d(Lcom/reactnativecommunity/webview/RNCWebView;)Lorg/chromium/support_lib_boundary/WebViewProviderBoundaryInterface;
    .locals 0

    .line 1
    new-instance p0, Ljava/lang/UnsupportedOperationException;

    .line 2
    .line 3
    const-string p1, "This should never happen, if this method was called it means we\'re trying to reach into WebView APK code on an incompatible device. This most likely means the current method is being called too early, or is being called on start-up rather than lazily"

    .line 4
    .line 5
    invoke-direct {p0, p1}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    throw p0
.end method

.method public final e()J
    .locals 2

    .line 1
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 2
    .line 3
    .line 4
    move-result-wide v0

    .line 5
    return-wide v0
.end method

.method public final f()[Ljava/lang/String;
    .locals 0

    .line 1
    sget-object p0, Liw1;->a0:[Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final g(Ljava/lang/UnsatisfiedLinkError;[Lmn2;)Z
    .locals 6

    .line 1
    instance-of p0, p1, Lln2;

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-eqz p0, :cond_0

    .line 5
    .line 6
    instance-of p0, p1, Lkn2;

    .line 7
    .line 8
    if-eqz p0, :cond_1

    .line 9
    .line 10
    :cond_0
    return v0

    .line 11
    :cond_1
    move-object p0, p1

    .line 12
    check-cast p0, Lln2;

    .line 13
    .line 14
    iget-object p0, p0, Lln2;->W:Ljava/lang/String;

    .line 15
    .line 16
    new-instance v1, Ljava/lang/StringBuilder;

    .line 17
    .line 18
    const-string v2, "Reunpacking NonApk UnpackingSoSources due to "

    .line 19
    .line 20
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    if-nez p0, :cond_2

    .line 27
    .line 28
    const-string p1, ""

    .line 29
    .line 30
    goto :goto_0

    .line 31
    :cond_2
    const-string p1, ", retrying for specific library "

    .line 32
    .line 33
    invoke-virtual {p1, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object p1

    .line 37
    :goto_0
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object p1

    .line 44
    const-string v1, "SoLoader"

    .line 45
    .line 46
    invoke-static {v1, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 47
    .line 48
    .line 49
    array-length p1, p2

    .line 50
    move v2, v0

    .line 51
    :goto_1
    if-ge v2, p1, :cond_4

    .line 52
    .line 53
    aget-object v3, p2, v2

    .line 54
    .line 55
    instance-of v4, v3, Lw13;

    .line 56
    .line 57
    if-eqz v4, :cond_3

    .line 58
    .line 59
    check-cast v3, Lw13;

    .line 60
    .line 61
    instance-of v4, v3, Lqg;

    .line 62
    .line 63
    if-nez v4, :cond_3

    .line 64
    .line 65
    :try_start_0
    new-instance v4, Ljava/lang/StringBuilder;

    .line 66
    .line 67
    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    .line 68
    .line 69
    .line 70
    const-string v5, "Runpacking "

    .line 71
    .line 72
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 73
    .line 74
    .line 75
    invoke-virtual {v3}, Lkf0;->b()Ljava/lang/String;

    .line 76
    .line 77
    .line 78
    move-result-object v5

    .line 79
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 80
    .line 81
    .line 82
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object v4

    .line 86
    invoke-static {v1, v4}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 87
    .line 88
    .line 89
    const/4 v4, 0x2

    .line 90
    invoke-virtual {v3, v4}, Lw13;->d(I)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 91
    .line 92
    .line 93
    :cond_3
    add-int/lit8 v2, v2, 0x1

    .line 94
    .line 95
    goto :goto_1

    .line 96
    :catch_0
    move-exception p1

    .line 97
    new-instance p2, Ljava/lang/StringBuilder;

    .line 98
    .line 99
    const-string v2, "Encountered an exception while reunpacking "

    .line 100
    .line 101
    invoke-direct {p2, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 102
    .line 103
    .line 104
    invoke-virtual {v3}, Lkf0;->b()Ljava/lang/String;

    .line 105
    .line 106
    .line 107
    move-result-object v2

    .line 108
    invoke-virtual {p2, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 109
    .line 110
    .line 111
    const-string v2, " for library "

    .line 112
    .line 113
    invoke-virtual {p2, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 114
    .line 115
    .line 116
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 117
    .line 118
    .line 119
    const-string p0, ": "

    .line 120
    .line 121
    invoke-virtual {p2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 122
    .line 123
    .line 124
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 125
    .line 126
    .line 127
    move-result-object p0

    .line 128
    invoke-static {v1, p0, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 129
    .line 130
    .line 131
    return v0

    .line 132
    :cond_4
    const/4 p0, 0x1

    .line 133
    return p0
.end method

.method public final getStatics()Lorg/chromium/support_lib_boundary/StaticsBoundaryInterface;
    .locals 1

    .line 1
    new-instance p0, Ljava/lang/UnsupportedOperationException;

    .line 2
    .line 3
    const-string v0, "This should never happen, if this method was called it means we\'re trying to reach into WebView APK code on an incompatible device. This most likely means the current method is being called too early, or is being called on start-up rather than lazily"

    .line 4
    .line 5
    invoke-direct {p0, v0}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    throw p0
.end method

.method public final getWebkitToCompatConverter()Lorg/chromium/support_lib_boundary/WebkitToCompatConverterBoundaryInterface;
    .locals 1

    .line 1
    new-instance p0, Ljava/lang/UnsupportedOperationException;

    .line 2
    .line 3
    const-string v0, "This should never happen, if this method was called it means we\'re trying to reach into WebView APK code on an incompatible device. This most likely means the current method is being called too early, or is being called on start-up rather than lazily"

    .line 4
    .line 5
    invoke-direct {p0, v0}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    throw p0
.end method

.method public final h(Lb70;)V
    .locals 0

    .line 1
    return-void
.end method

.method public final i()V
    .locals 0

    .line 1
    return-void
.end method

.method public final j(Lzc0;)V
    .locals 0

    .line 1
    return-void
.end method

.method public final k()Z
    .locals 0

    .line 1
    const/4 p0, 0x1

    .line 2
    return p0
.end method

.method public final l(Lol2;Ljava/lang/Throwable;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Lol2;->a()Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p2

    .line 5
    invoke-static {p0}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-static {p1}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 14
    .line 15
    .line 16
    move-result p1

    .line 17
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    if-nez p2, :cond_0

    .line 22
    .line 23
    const/4 p2, 0x0

    .line 24
    goto :goto_0

    .line 25
    :cond_0
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    move-result-object p2

    .line 29
    invoke-virtual {p2}, Ljava/lang/Class;->getName()Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object p2

    .line 33
    :goto_0
    filled-new-array {p0, p1, p2}, [Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    const-class p1, Lx10;

    .line 38
    .line 39
    const-string p2, "Finalized without closing: %x %x (type = %s)"

    .line 40
    .line 41
    invoke-static {p1, p2, p0}, Lgq0;->u(Ljava/lang/Class;Ljava/lang/String;[Ljava/lang/Object;)V

    .line 42
    .line 43
    .line 44
    return-void
.end method

.method public final bridge synthetic m(Lcf2;)Ljava/lang/Object;
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return-object p0
.end method

.method public final n()V
    .locals 0

    .line 1
    return-void
.end method

.method public final o(Lbl0;)V
    .locals 0

    .line 1
    return-void
.end method

.method public final p(Lwq1;)Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final v(Lzk0;)V
    .locals 0

    .line 1
    return-void
.end method

.method public w(Ljava/lang/CharSequence;)Z
    .locals 0

    .line 1
    instance-of p0, p1, Lx32;

    .line 2
    .line 3
    return p0
.end method
