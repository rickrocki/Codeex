.class public final Lsh3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lex1;


# static fields
.field public static final e:Ljava/nio/charset/Charset;

.field public static final f:Lcr0;

.field public static final g:Lcr0;

.field public static final h:Lyh1;


# instance fields
.field public a:Ljava/io/OutputStream;

.field public final b:Ljava/util/HashMap;

.field public final c:Ljava/util/HashMap;

.field public final d:Lth3;


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    const-string v0, "UTF-8"

    .line 2
    .line 3
    invoke-static {v0}, Ljava/nio/charset/Charset;->forName(Ljava/lang/String;)Ljava/nio/charset/Charset;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    sput-object v0, Lsh3;->e:Ljava/nio/charset/Charset;

    .line 8
    .line 9
    new-instance v0, Lgh3;

    .line 10
    .line 11
    const/4 v1, 0x1

    .line 12
    invoke-direct {v0, v1}, Lgh3;-><init>(I)V

    .line 13
    .line 14
    .line 15
    const-class v1, Lrh3;

    .line 16
    .line 17
    invoke-static {v1, v0}, Les2;->o(Ljava/lang/Class;Lgh3;)Ljava/util/HashMap;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    new-instance v2, Lcr0;

    .line 22
    .line 23
    invoke-static {v0}, Les2;->p(Ljava/util/HashMap;)Ljava/util/Map;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    const-string v3, "key"

    .line 28
    .line 29
    invoke-direct {v2, v3, v0}, Lcr0;-><init>(Ljava/lang/String;Ljava/util/Map;)V

    .line 30
    .line 31
    .line 32
    sput-object v2, Lsh3;->f:Lcr0;

    .line 33
    .line 34
    new-instance v0, Lgh3;

    .line 35
    .line 36
    const/4 v2, 0x2

    .line 37
    invoke-direct {v0, v2}, Lgh3;-><init>(I)V

    .line 38
    .line 39
    .line 40
    invoke-static {v1, v0}, Les2;->o(Ljava/lang/Class;Lgh3;)Ljava/util/HashMap;

    .line 41
    .line 42
    .line 43
    move-result-object v0

    .line 44
    new-instance v1, Lcr0;

    .line 45
    .line 46
    invoke-static {v0}, Les2;->p(Ljava/util/HashMap;)Ljava/util/Map;

    .line 47
    .line 48
    .line 49
    move-result-object v0

    .line 50
    const-string v2, "value"

    .line 51
    .line 52
    invoke-direct {v1, v2, v0}, Lcr0;-><init>(Ljava/lang/String;Ljava/util/Map;)V

    .line 53
    .line 54
    .line 55
    sput-object v1, Lsh3;->g:Lcr0;

    .line 56
    .line 57
    new-instance v0, Lyh1;

    .line 58
    .line 59
    const/4 v1, 0x1

    .line 60
    invoke-direct {v0, v1}, Lyh1;-><init>(B)V

    .line 61
    .line 62
    .line 63
    sput-object v0, Lsh3;->h:Lyh1;

    .line 64
    .line 65
    return-void
.end method

.method public constructor <init>(Ljava/io/ByteArrayOutputStream;Ljava/util/HashMap;Ljava/util/HashMap;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lth3;

    .line 5
    .line 6
    invoke-direct {v0, p0}, Lth3;-><init>(Lsh3;)V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lsh3;->d:Lth3;

    .line 10
    .line 11
    iput-object p1, p0, Lsh3;->a:Ljava/io/OutputStream;

    .line 12
    .line 13
    iput-object p2, p0, Lsh3;->b:Ljava/util/HashMap;

    .line 14
    .line 15
    iput-object p3, p0, Lsh3;->c:Ljava/util/HashMap;

    .line 16
    .line 17
    return-void
.end method

.method public static d(Lcr0;)I
    .locals 1

    .line 1
    const-class v0, Lrh3;

    .line 2
    .line 3
    invoke-virtual {p0, v0}, Lcr0;->b(Ljava/lang/Class;)Ljava/lang/annotation/Annotation;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lrh3;

    .line 8
    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    invoke-interface {p0}, Lrh3;->zza()I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    return p0

    .line 16
    :cond_0
    new-instance p0, Llm0;

    .line 17
    .line 18
    const-string v0, "Field has no @Protobuf config"

    .line 19
    .line 20
    invoke-direct {p0, v0}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    throw p0
.end method


# virtual methods
.method public final a(Lcr0;Ljava/lang/Object;Z)Lex1;
    .locals 4

    .line 1
    if-eqz p2, :cond_a

    .line 2
    .line 3
    instance-of v0, p2, Ljava/lang/CharSequence;

    .line 4
    .line 5
    if-eqz v0, :cond_1

    .line 6
    .line 7
    check-cast p2, Ljava/lang/CharSequence;

    .line 8
    .line 9
    if-eqz p3, :cond_0

    .line 10
    .line 11
    invoke-interface {p2}, Ljava/lang/CharSequence;->length()I

    .line 12
    .line 13
    .line 14
    move-result p3

    .line 15
    if-eqz p3, :cond_a

    .line 16
    .line 17
    :cond_0
    invoke-static {p1}, Lsh3;->d(Lcr0;)I

    .line 18
    .line 19
    .line 20
    move-result p1

    .line 21
    shl-int/lit8 p1, p1, 0x3

    .line 22
    .line 23
    or-int/lit8 p1, p1, 0x2

    .line 24
    .line 25
    invoke-virtual {p0, p1}, Lsh3;->f(I)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {p2}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    sget-object p2, Lsh3;->e:Ljava/nio/charset/Charset;

    .line 33
    .line 34
    invoke-virtual {p1, p2}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 35
    .line 36
    .line 37
    move-result-object p1

    .line 38
    array-length p2, p1

    .line 39
    invoke-virtual {p0, p2}, Lsh3;->f(I)V

    .line 40
    .line 41
    .line 42
    iget-object p2, p0, Lsh3;->a:Ljava/io/OutputStream;

    .line 43
    .line 44
    invoke-virtual {p2, p1}, Ljava/io/OutputStream;->write([B)V

    .line 45
    .line 46
    .line 47
    return-object p0

    .line 48
    :cond_1
    instance-of v0, p2, Ljava/util/Collection;

    .line 49
    .line 50
    const/4 v1, 0x0

    .line 51
    if-eqz v0, :cond_2

    .line 52
    .line 53
    check-cast p2, Ljava/util/Collection;

    .line 54
    .line 55
    invoke-interface {p2}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 56
    .line 57
    .line 58
    move-result-object p2

    .line 59
    :goto_0
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 60
    .line 61
    .line 62
    move-result p3

    .line 63
    if-eqz p3, :cond_a

    .line 64
    .line 65
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    move-result-object p3

    .line 69
    invoke-virtual {p0, p1, p3, v1}, Lsh3;->a(Lcr0;Ljava/lang/Object;Z)Lex1;

    .line 70
    .line 71
    .line 72
    goto :goto_0

    .line 73
    :cond_2
    instance-of v0, p2, Ljava/util/Map;

    .line 74
    .line 75
    if-eqz v0, :cond_3

    .line 76
    .line 77
    check-cast p2, Ljava/util/Map;

    .line 78
    .line 79
    invoke-interface {p2}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 80
    .line 81
    .line 82
    move-result-object p2

    .line 83
    invoke-interface {p2}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 84
    .line 85
    .line 86
    move-result-object p2

    .line 87
    :goto_1
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 88
    .line 89
    .line 90
    move-result p3

    .line 91
    if-eqz p3, :cond_a

    .line 92
    .line 93
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    move-result-object p3

    .line 97
    check-cast p3, Ljava/util/Map$Entry;

    .line 98
    .line 99
    sget-object v0, Lsh3;->h:Lyh1;

    .line 100
    .line 101
    invoke-virtual {p0, v0, p1, p3, v1}, Lsh3;->e(Ldx1;Lcr0;Ljava/lang/Object;Z)V

    .line 102
    .line 103
    .line 104
    goto :goto_1

    .line 105
    :cond_3
    instance-of v0, p2, Ljava/lang/Double;

    .line 106
    .line 107
    const/4 v2, 0x1

    .line 108
    if-eqz v0, :cond_5

    .line 109
    .line 110
    check-cast p2, Ljava/lang/Double;

    .line 111
    .line 112
    invoke-virtual {p2}, Ljava/lang/Double;->doubleValue()D

    .line 113
    .line 114
    .line 115
    move-result-wide v0

    .line 116
    if-eqz p3, :cond_4

    .line 117
    .line 118
    const-wide/16 p2, 0x0

    .line 119
    .line 120
    cmpl-double p2, v0, p2

    .line 121
    .line 122
    if-eqz p2, :cond_a

    .line 123
    .line 124
    :cond_4
    invoke-static {p1}, Lsh3;->d(Lcr0;)I

    .line 125
    .line 126
    .line 127
    move-result p1

    .line 128
    shl-int/lit8 p1, p1, 0x3

    .line 129
    .line 130
    or-int/2addr p1, v2

    .line 131
    invoke-virtual {p0, p1}, Lsh3;->f(I)V

    .line 132
    .line 133
    .line 134
    iget-object p1, p0, Lsh3;->a:Ljava/io/OutputStream;

    .line 135
    .line 136
    const/16 p2, 0x8

    .line 137
    .line 138
    invoke-static {p2}, Ljava/nio/ByteBuffer;->allocate(I)Ljava/nio/ByteBuffer;

    .line 139
    .line 140
    .line 141
    move-result-object p2

    .line 142
    sget-object p3, Ljava/nio/ByteOrder;->LITTLE_ENDIAN:Ljava/nio/ByteOrder;

    .line 143
    .line 144
    invoke-virtual {p2, p3}, Ljava/nio/ByteBuffer;->order(Ljava/nio/ByteOrder;)Ljava/nio/ByteBuffer;

    .line 145
    .line 146
    .line 147
    move-result-object p2

    .line 148
    invoke-virtual {p2, v0, v1}, Ljava/nio/ByteBuffer;->putDouble(D)Ljava/nio/ByteBuffer;

    .line 149
    .line 150
    .line 151
    move-result-object p2

    .line 152
    invoke-virtual {p2}, Ljava/nio/ByteBuffer;->array()[B

    .line 153
    .line 154
    .line 155
    move-result-object p2

    .line 156
    invoke-virtual {p1, p2}, Ljava/io/OutputStream;->write([B)V

    .line 157
    .line 158
    .line 159
    return-object p0

    .line 160
    :cond_5
    instance-of v0, p2, Ljava/lang/Float;

    .line 161
    .line 162
    if-eqz v0, :cond_7

    .line 163
    .line 164
    check-cast p2, Ljava/lang/Float;

    .line 165
    .line 166
    invoke-virtual {p2}, Ljava/lang/Float;->floatValue()F

    .line 167
    .line 168
    .line 169
    move-result p2

    .line 170
    if-eqz p3, :cond_6

    .line 171
    .line 172
    const/4 p3, 0x0

    .line 173
    cmpl-float p3, p2, p3

    .line 174
    .line 175
    if-eqz p3, :cond_a

    .line 176
    .line 177
    :cond_6
    invoke-static {p1}, Lsh3;->d(Lcr0;)I

    .line 178
    .line 179
    .line 180
    move-result p1

    .line 181
    shl-int/lit8 p1, p1, 0x3

    .line 182
    .line 183
    or-int/lit8 p1, p1, 0x5

    .line 184
    .line 185
    invoke-virtual {p0, p1}, Lsh3;->f(I)V

    .line 186
    .line 187
    .line 188
    iget-object p1, p0, Lsh3;->a:Ljava/io/OutputStream;

    .line 189
    .line 190
    const/4 p3, 0x4

    .line 191
    invoke-static {p3}, Ljava/nio/ByteBuffer;->allocate(I)Ljava/nio/ByteBuffer;

    .line 192
    .line 193
    .line 194
    move-result-object p3

    .line 195
    sget-object v0, Ljava/nio/ByteOrder;->LITTLE_ENDIAN:Ljava/nio/ByteOrder;

    .line 196
    .line 197
    invoke-virtual {p3, v0}, Ljava/nio/ByteBuffer;->order(Ljava/nio/ByteOrder;)Ljava/nio/ByteBuffer;

    .line 198
    .line 199
    .line 200
    move-result-object p3

    .line 201
    invoke-virtual {p3, p2}, Ljava/nio/ByteBuffer;->putFloat(F)Ljava/nio/ByteBuffer;

    .line 202
    .line 203
    .line 204
    move-result-object p2

    .line 205
    invoke-virtual {p2}, Ljava/nio/ByteBuffer;->array()[B

    .line 206
    .line 207
    .line 208
    move-result-object p2

    .line 209
    invoke-virtual {p1, p2}, Ljava/io/OutputStream;->write([B)V

    .line 210
    .line 211
    .line 212
    return-object p0

    .line 213
    :cond_7
    instance-of v0, p2, Ljava/lang/Number;

    .line 214
    .line 215
    if-eqz v0, :cond_8

    .line 216
    .line 217
    check-cast p2, Ljava/lang/Number;

    .line 218
    .line 219
    invoke-virtual {p2}, Ljava/lang/Number;->longValue()J

    .line 220
    .line 221
    .line 222
    move-result-wide v0

    .line 223
    invoke-virtual {p0, p1, v0, v1, p3}, Lsh3;->c(Lcr0;JZ)V

    .line 224
    .line 225
    .line 226
    return-object p0

    .line 227
    :cond_8
    instance-of v0, p2, Ljava/lang/Boolean;

    .line 228
    .line 229
    if-eqz v0, :cond_9

    .line 230
    .line 231
    check-cast p2, Ljava/lang/Boolean;

    .line 232
    .line 233
    invoke-virtual {p2}, Ljava/lang/Boolean;->booleanValue()Z

    .line 234
    .line 235
    .line 236
    move-result p2

    .line 237
    invoke-virtual {p0, p1, p2, p3}, Lsh3;->b(Lcr0;IZ)V

    .line 238
    .line 239
    .line 240
    return-object p0

    .line 241
    :cond_9
    instance-of v0, p2, [B

    .line 242
    .line 243
    if-eqz v0, :cond_c

    .line 244
    .line 245
    check-cast p2, [B

    .line 246
    .line 247
    if-eqz p3, :cond_b

    .line 248
    .line 249
    array-length p3, p2

    .line 250
    if-nez p3, :cond_b

    .line 251
    .line 252
    :cond_a
    return-object p0

    .line 253
    :cond_b
    invoke-static {p1}, Lsh3;->d(Lcr0;)I

    .line 254
    .line 255
    .line 256
    move-result p1

    .line 257
    shl-int/lit8 p1, p1, 0x3

    .line 258
    .line 259
    or-int/lit8 p1, p1, 0x2

    .line 260
    .line 261
    invoke-virtual {p0, p1}, Lsh3;->f(I)V

    .line 262
    .line 263
    .line 264
    array-length p1, p2

    .line 265
    invoke-virtual {p0, p1}, Lsh3;->f(I)V

    .line 266
    .line 267
    .line 268
    iget-object p1, p0, Lsh3;->a:Ljava/io/OutputStream;

    .line 269
    .line 270
    invoke-virtual {p1, p2}, Ljava/io/OutputStream;->write([B)V

    .line 271
    .line 272
    .line 273
    return-object p0

    .line 274
    :cond_c
    iget-object v0, p0, Lsh3;->b:Ljava/util/HashMap;

    .line 275
    .line 276
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 277
    .line 278
    .line 279
    move-result-object v3

    .line 280
    invoke-virtual {v0, v3}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 281
    .line 282
    .line 283
    move-result-object v0

    .line 284
    check-cast v0, Ldx1;

    .line 285
    .line 286
    if-eqz v0, :cond_d

    .line 287
    .line 288
    invoke-virtual {p0, v0, p1, p2, p3}, Lsh3;->e(Ldx1;Lcr0;Ljava/lang/Object;Z)V

    .line 289
    .line 290
    .line 291
    return-object p0

    .line 292
    :cond_d
    iget-object v0, p0, Lsh3;->c:Ljava/util/HashMap;

    .line 293
    .line 294
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 295
    .line 296
    .line 297
    move-result-object v3

    .line 298
    invoke-virtual {v0, v3}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 299
    .line 300
    .line 301
    move-result-object v0

    .line 302
    check-cast v0, Ln43;

    .line 303
    .line 304
    if-eqz v0, :cond_e

    .line 305
    .line 306
    iget-object v2, p0, Lsh3;->d:Lth3;

    .line 307
    .line 308
    iput-boolean v1, v2, Lth3;->a:Z

    .line 309
    .line 310
    iput-object p1, v2, Lth3;->c:Lcr0;

    .line 311
    .line 312
    iput-boolean p3, v2, Lth3;->b:Z

    .line 313
    .line 314
    invoke-interface {v0, p2, v2}, Ljl0;->encode(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 315
    .line 316
    .line 317
    return-object p0

    .line 318
    :cond_e
    instance-of v0, p2, Lph3;

    .line 319
    .line 320
    if-eqz v0, :cond_f

    .line 321
    .line 322
    check-cast p2, Lph3;

    .line 323
    .line 324
    invoke-interface {p2}, Lph3;->zza()I

    .line 325
    .line 326
    .line 327
    move-result p2

    .line 328
    invoke-virtual {p0, p1, p2, v2}, Lsh3;->b(Lcr0;IZ)V

    .line 329
    .line 330
    .line 331
    return-object p0

    .line 332
    :cond_f
    instance-of v0, p2, Ljava/lang/Enum;

    .line 333
    .line 334
    if-eqz v0, :cond_10

    .line 335
    .line 336
    check-cast p2, Ljava/lang/Enum;

    .line 337
    .line 338
    invoke-virtual {p2}, Ljava/lang/Enum;->ordinal()I

    .line 339
    .line 340
    .line 341
    move-result p2

    .line 342
    invoke-virtual {p0, p1, p2, v2}, Lsh3;->b(Lcr0;IZ)V

    .line 343
    .line 344
    .line 345
    return-object p0

    .line 346
    :cond_10
    sget-object v0, Lmj3;->d0:Lyh1;

    .line 347
    .line 348
    invoke-virtual {p0, v0, p1, p2, p3}, Lsh3;->e(Ldx1;Lcr0;Ljava/lang/Object;Z)V

    .line 349
    .line 350
    .line 351
    return-object p0
.end method

.method public final synthetic add(Lcr0;J)Lex1;
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-virtual {p0, p1, p2, p3, v0}, Lsh3;->c(Lcr0;JZ)V

    .line 3
    .line 4
    .line 5
    return-object p0
.end method

.method public final add(Lcr0;Ljava/lang/Object;)Lex1;
    .locals 1

    const/4 v0, 0x1

    .line 6
    invoke-virtual {p0, p1, p2, v0}, Lsh3;->a(Lcr0;Ljava/lang/Object;Z)Lex1;

    return-object p0
.end method

.method public final b(Lcr0;IZ)V
    .locals 1

    .line 1
    if-eqz p3, :cond_0

    .line 2
    .line 3
    if-eqz p2, :cond_1

    .line 4
    .line 5
    :cond_0
    const-class p3, Lrh3;

    .line 6
    .line 7
    invoke-virtual {p1, p3}, Lcr0;->b(Ljava/lang/Class;)Ljava/lang/annotation/Annotation;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    check-cast p1, Lrh3;

    .line 12
    .line 13
    if-eqz p1, :cond_5

    .line 14
    .line 15
    invoke-interface {p1}, Lrh3;->zzb()Lqh3;

    .line 16
    .line 17
    .line 18
    move-result-object p3

    .line 19
    invoke-virtual {p3}, Ljava/lang/Enum;->ordinal()I

    .line 20
    .line 21
    .line 22
    move-result p3

    .line 23
    if-eqz p3, :cond_4

    .line 24
    .line 25
    const/4 v0, 0x1

    .line 26
    if-eq p3, v0, :cond_3

    .line 27
    .line 28
    const/4 v0, 0x2

    .line 29
    if-eq p3, v0, :cond_2

    .line 30
    .line 31
    :cond_1
    return-void

    .line 32
    :cond_2
    invoke-interface {p1}, Lrh3;->zza()I

    .line 33
    .line 34
    .line 35
    move-result p1

    .line 36
    shl-int/lit8 p1, p1, 0x3

    .line 37
    .line 38
    or-int/lit8 p1, p1, 0x5

    .line 39
    .line 40
    invoke-virtual {p0, p1}, Lsh3;->f(I)V

    .line 41
    .line 42
    .line 43
    iget-object p0, p0, Lsh3;->a:Ljava/io/OutputStream;

    .line 44
    .line 45
    const/4 p1, 0x4

    .line 46
    invoke-static {p1}, Ljava/nio/ByteBuffer;->allocate(I)Ljava/nio/ByteBuffer;

    .line 47
    .line 48
    .line 49
    move-result-object p1

    .line 50
    sget-object p3, Ljava/nio/ByteOrder;->LITTLE_ENDIAN:Ljava/nio/ByteOrder;

    .line 51
    .line 52
    invoke-virtual {p1, p3}, Ljava/nio/ByteBuffer;->order(Ljava/nio/ByteOrder;)Ljava/nio/ByteBuffer;

    .line 53
    .line 54
    .line 55
    move-result-object p1

    .line 56
    invoke-virtual {p1, p2}, Ljava/nio/ByteBuffer;->putInt(I)Ljava/nio/ByteBuffer;

    .line 57
    .line 58
    .line 59
    move-result-object p1

    .line 60
    invoke-virtual {p1}, Ljava/nio/ByteBuffer;->array()[B

    .line 61
    .line 62
    .line 63
    move-result-object p1

    .line 64
    invoke-virtual {p0, p1}, Ljava/io/OutputStream;->write([B)V

    .line 65
    .line 66
    .line 67
    return-void

    .line 68
    :cond_3
    invoke-interface {p1}, Lrh3;->zza()I

    .line 69
    .line 70
    .line 71
    move-result p1

    .line 72
    shl-int/lit8 p1, p1, 0x3

    .line 73
    .line 74
    invoke-virtual {p0, p1}, Lsh3;->f(I)V

    .line 75
    .line 76
    .line 77
    shl-int/lit8 p1, p2, 0x1

    .line 78
    .line 79
    shr-int/lit8 p2, p2, 0x1f

    .line 80
    .line 81
    xor-int/2addr p1, p2

    .line 82
    invoke-virtual {p0, p1}, Lsh3;->f(I)V

    .line 83
    .line 84
    .line 85
    return-void

    .line 86
    :cond_4
    invoke-interface {p1}, Lrh3;->zza()I

    .line 87
    .line 88
    .line 89
    move-result p1

    .line 90
    shl-int/lit8 p1, p1, 0x3

    .line 91
    .line 92
    invoke-virtual {p0, p1}, Lsh3;->f(I)V

    .line 93
    .line 94
    .line 95
    invoke-virtual {p0, p2}, Lsh3;->f(I)V

    .line 96
    .line 97
    .line 98
    return-void

    .line 99
    :cond_5
    new-instance p0, Llm0;

    .line 100
    .line 101
    const-string p1, "Field has no @Protobuf config"

    .line 102
    .line 103
    invoke-direct {p0, p1}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 104
    .line 105
    .line 106
    throw p0
.end method

.method public final c(Lcr0;JZ)V
    .locals 2

    .line 1
    if-eqz p4, :cond_0

    .line 2
    .line 3
    const-wide/16 v0, 0x0

    .line 4
    .line 5
    cmp-long p4, p2, v0

    .line 6
    .line 7
    if-eqz p4, :cond_1

    .line 8
    .line 9
    :cond_0
    const-class p4, Lrh3;

    .line 10
    .line 11
    invoke-virtual {p1, p4}, Lcr0;->b(Ljava/lang/Class;)Ljava/lang/annotation/Annotation;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    check-cast p1, Lrh3;

    .line 16
    .line 17
    if-eqz p1, :cond_5

    .line 18
    .line 19
    invoke-interface {p1}, Lrh3;->zzb()Lqh3;

    .line 20
    .line 21
    .line 22
    move-result-object p4

    .line 23
    invoke-virtual {p4}, Ljava/lang/Enum;->ordinal()I

    .line 24
    .line 25
    .line 26
    move-result p4

    .line 27
    if-eqz p4, :cond_4

    .line 28
    .line 29
    const/4 v0, 0x1

    .line 30
    if-eq p4, v0, :cond_3

    .line 31
    .line 32
    const/4 v1, 0x2

    .line 33
    if-eq p4, v1, :cond_2

    .line 34
    .line 35
    :cond_1
    return-void

    .line 36
    :cond_2
    invoke-interface {p1}, Lrh3;->zza()I

    .line 37
    .line 38
    .line 39
    move-result p1

    .line 40
    shl-int/lit8 p1, p1, 0x3

    .line 41
    .line 42
    or-int/2addr p1, v0

    .line 43
    invoke-virtual {p0, p1}, Lsh3;->f(I)V

    .line 44
    .line 45
    .line 46
    iget-object p0, p0, Lsh3;->a:Ljava/io/OutputStream;

    .line 47
    .line 48
    const/16 p1, 0x8

    .line 49
    .line 50
    invoke-static {p1}, Ljava/nio/ByteBuffer;->allocate(I)Ljava/nio/ByteBuffer;

    .line 51
    .line 52
    .line 53
    move-result-object p1

    .line 54
    sget-object p4, Ljava/nio/ByteOrder;->LITTLE_ENDIAN:Ljava/nio/ByteOrder;

    .line 55
    .line 56
    invoke-virtual {p1, p4}, Ljava/nio/ByteBuffer;->order(Ljava/nio/ByteOrder;)Ljava/nio/ByteBuffer;

    .line 57
    .line 58
    .line 59
    move-result-object p1

    .line 60
    invoke-virtual {p1, p2, p3}, Ljava/nio/ByteBuffer;->putLong(J)Ljava/nio/ByteBuffer;

    .line 61
    .line 62
    .line 63
    move-result-object p1

    .line 64
    invoke-virtual {p1}, Ljava/nio/ByteBuffer;->array()[B

    .line 65
    .line 66
    .line 67
    move-result-object p1

    .line 68
    invoke-virtual {p0, p1}, Ljava/io/OutputStream;->write([B)V

    .line 69
    .line 70
    .line 71
    return-void

    .line 72
    :cond_3
    invoke-interface {p1}, Lrh3;->zza()I

    .line 73
    .line 74
    .line 75
    move-result p1

    .line 76
    shl-int/lit8 p1, p1, 0x3

    .line 77
    .line 78
    invoke-virtual {p0, p1}, Lsh3;->f(I)V

    .line 79
    .line 80
    .line 81
    shl-long v0, p2, v0

    .line 82
    .line 83
    const/16 p1, 0x3f

    .line 84
    .line 85
    shr-long/2addr p2, p1

    .line 86
    xor-long/2addr v0, p2

    .line 87
    invoke-virtual {p0, v0, v1}, Lsh3;->g(J)V

    .line 88
    .line 89
    .line 90
    return-void

    .line 91
    :cond_4
    invoke-interface {p1}, Lrh3;->zza()I

    .line 92
    .line 93
    .line 94
    move-result p1

    .line 95
    shl-int/lit8 p1, p1, 0x3

    .line 96
    .line 97
    invoke-virtual {p0, p1}, Lsh3;->f(I)V

    .line 98
    .line 99
    .line 100
    invoke-virtual {p0, p2, p3}, Lsh3;->g(J)V

    .line 101
    .line 102
    .line 103
    return-void

    .line 104
    :cond_5
    new-instance p0, Llm0;

    .line 105
    .line 106
    const-string p1, "Field has no @Protobuf config"

    .line 107
    .line 108
    invoke-direct {p0, p1}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 109
    .line 110
    .line 111
    throw p0
.end method

.method public final e(Ldx1;Lcr0;Ljava/lang/Object;Z)V
    .locals 5

    .line 1
    new-instance v0, Lhh3;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/io/OutputStream;-><init>()V

    .line 4
    .line 5
    .line 6
    const-wide/16 v1, 0x0

    .line 7
    .line 8
    iput-wide v1, v0, Lhh3;->W:J

    .line 9
    .line 10
    :try_start_0
    iget-object v3, p0, Lsh3;->a:Ljava/io/OutputStream;

    .line 11
    .line 12
    iput-object v0, p0, Lsh3;->a:Ljava/io/OutputStream;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 13
    .line 14
    :try_start_1
    invoke-interface {p1, p3, p0}, Ljl0;->encode(Ljava/lang/Object;Ljava/lang/Object;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 15
    .line 16
    .line 17
    :try_start_2
    iput-object v3, p0, Lsh3;->a:Ljava/io/OutputStream;

    .line 18
    .line 19
    iget-wide v3, v0, Lhh3;->W:J
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 20
    .line 21
    invoke-virtual {v0}, Ljava/io/OutputStream;->close()V

    .line 22
    .line 23
    .line 24
    if-eqz p4, :cond_0

    .line 25
    .line 26
    cmp-long p4, v3, v1

    .line 27
    .line 28
    if-nez p4, :cond_0

    .line 29
    .line 30
    return-void

    .line 31
    :cond_0
    invoke-static {p2}, Lsh3;->d(Lcr0;)I

    .line 32
    .line 33
    .line 34
    move-result p2

    .line 35
    shl-int/lit8 p2, p2, 0x3

    .line 36
    .line 37
    or-int/lit8 p2, p2, 0x2

    .line 38
    .line 39
    invoke-virtual {p0, p2}, Lsh3;->f(I)V

    .line 40
    .line 41
    .line 42
    invoke-virtual {p0, v3, v4}, Lsh3;->g(J)V

    .line 43
    .line 44
    .line 45
    invoke-interface {p1, p3, p0}, Ljl0;->encode(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 46
    .line 47
    .line 48
    return-void

    .line 49
    :catchall_0
    move-exception p1

    .line 50
    :try_start_3
    iput-object v3, p0, Lsh3;->a:Ljava/io/OutputStream;

    .line 51
    .line 52
    throw p1
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 53
    :catchall_1
    move-exception p0

    .line 54
    :try_start_4
    invoke-virtual {v0}, Ljava/io/OutputStream;->close()V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 55
    .line 56
    .line 57
    goto :goto_0

    .line 58
    :catchall_2
    move-exception p1

    .line 59
    invoke-virtual {p0, p1}, Ljava/lang/Throwable;->addSuppressed(Ljava/lang/Throwable;)V

    .line 60
    .line 61
    .line 62
    :goto_0
    throw p0
.end method

.method public final f(I)V
    .locals 4

    .line 1
    :goto_0
    and-int/lit8 v0, p1, -0x80

    .line 2
    .line 3
    int-to-long v0, v0

    .line 4
    const-wide/16 v2, 0x0

    .line 5
    .line 6
    cmp-long v0, v0, v2

    .line 7
    .line 8
    and-int/lit8 v1, p1, 0x7f

    .line 9
    .line 10
    iget-object v2, p0, Lsh3;->a:Ljava/io/OutputStream;

    .line 11
    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    or-int/lit16 v1, v1, 0x80

    .line 15
    .line 16
    invoke-virtual {v2, v1}, Ljava/io/OutputStream;->write(I)V

    .line 17
    .line 18
    .line 19
    ushr-int/lit8 p1, p1, 0x7

    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    invoke-virtual {v2, v1}, Ljava/io/OutputStream;->write(I)V

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method public final g(J)V
    .locals 5

    .line 1
    :goto_0
    const-wide/16 v0, -0x80

    .line 2
    .line 3
    and-long/2addr v0, p1

    .line 4
    long-to-int v2, p1

    .line 5
    const-wide/16 v3, 0x0

    .line 6
    .line 7
    cmp-long v0, v0, v3

    .line 8
    .line 9
    and-int/lit8 v2, v2, 0x7f

    .line 10
    .line 11
    iget-object v1, p0, Lsh3;->a:Ljava/io/OutputStream;

    .line 12
    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    or-int/lit16 v2, v2, 0x80

    .line 16
    .line 17
    invoke-virtual {v1, v2}, Ljava/io/OutputStream;->write(I)V

    .line 18
    .line 19
    .line 20
    const/4 v0, 0x7

    .line 21
    ushr-long/2addr p1, v0

    .line 22
    goto :goto_0

    .line 23
    :cond_0
    invoke-virtual {v1, v2}, Ljava/io/OutputStream;->write(I)V

    .line 24
    .line 25
    .line 26
    return-void
.end method
