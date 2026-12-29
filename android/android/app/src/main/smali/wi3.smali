.class public abstract Lwi3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static a:Landroid/os/UserManager; = null

.field public static volatile b:Z = false

.field public static final c:Ljava/lang/Object;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Ljava/lang/Object;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lwi3;->c:Ljava/lang/Object;

    .line 7
    .line 8
    return-void
.end method

.method public static final a(Lvn2;I)Ljava/lang/Object;
    .locals 2

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lvn2;->X:[I

    .line 5
    .line 6
    iget v1, p0, Lvn2;->Z:I

    .line 7
    .line 8
    invoke-static {v1, p1, v0}, Lag1;->c(II[I)I

    .line 9
    .line 10
    .line 11
    move-result p1

    .line 12
    if-ltz p1, :cond_0

    .line 13
    .line 14
    iget-object p0, p0, Lvn2;->Y:[Ljava/lang/Object;

    .line 15
    .line 16
    aget-object p0, p0, p1

    .line 17
    .line 18
    sget-object p1, Lwi3;->c:Ljava/lang/Object;

    .line 19
    .line 20
    if-eq p0, p1, :cond_0

    .line 21
    .line 22
    return-object p0

    .line 23
    :cond_0
    const/4 p0, 0x0

    .line 24
    return-object p0
.end method

.method public static final b(Lvn2;)V
    .locals 8

    .line 1
    iget v0, p0, Lvn2;->Z:I

    .line 2
    .line 3
    iget-object v1, p0, Lvn2;->X:[I

    .line 4
    .line 5
    iget-object v2, p0, Lvn2;->Y:[Ljava/lang/Object;

    .line 6
    .line 7
    const/4 v3, 0x0

    .line 8
    move v4, v3

    .line 9
    move v5, v4

    .line 10
    :goto_0
    if-ge v4, v0, :cond_2

    .line 11
    .line 12
    aget-object v6, v2, v4

    .line 13
    .line 14
    sget-object v7, Lwi3;->c:Ljava/lang/Object;

    .line 15
    .line 16
    if-eq v6, v7, :cond_1

    .line 17
    .line 18
    if-eq v4, v5, :cond_0

    .line 19
    .line 20
    aget v7, v1, v4

    .line 21
    .line 22
    aput v7, v1, v5

    .line 23
    .line 24
    aput-object v6, v2, v5

    .line 25
    .line 26
    const/4 v6, 0x0

    .line 27
    aput-object v6, v2, v4

    .line 28
    .line 29
    :cond_0
    add-int/lit8 v5, v5, 0x1

    .line 30
    .line 31
    :cond_1
    add-int/lit8 v4, v4, 0x1

    .line 32
    .line 33
    goto :goto_0

    .line 34
    :cond_2
    iput-boolean v3, p0, Lvn2;->W:Z

    .line 35
    .line 36
    iput v5, p0, Lvn2;->Z:I

    .line 37
    .line 38
    return-void
.end method

.method public static c(Ljava/util/List;Ljava/util/HashMap;Ljava/util/List;)Ljava/util/HashMap;
    .locals 8

    .line 1
    new-instance v0, Ljava/util/HashMap;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    .line 4
    .line 5
    .line 6
    const-string v1, "localeMatcher"

    .line 7
    .line 8
    invoke-static {v1, p1}, Lld3;->a(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    check-cast v1, Ljava/lang/String;

    .line 13
    .line 14
    const-string v2, "lookup"

    .line 15
    .line 16
    invoke-virtual {v1, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    move-result v1

    .line 20
    if-eqz v1, :cond_2

    .line 21
    .line 22
    invoke-interface {p0}, Ljava/util/List;->size()I

    .line 23
    .line 24
    .line 25
    move-result v1

    .line 26
    new-array v1, v1, [Ljava/lang/String;

    .line 27
    .line 28
    invoke-interface {p0, v1}, Ljava/util/List;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    check-cast p0, [Ljava/lang/String;

    .line 33
    .line 34
    invoke-static {}, Lvi3;->f()[Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object v1

    .line 38
    new-instance v2, Ltl0;

    .line 39
    .line 40
    invoke-direct {v2}, Ltl0;-><init>()V

    .line 41
    .line 42
    .line 43
    array-length v3, p0

    .line 44
    const/4 v4, 0x0

    .line 45
    :goto_0
    if-ge v4, v3, :cond_1

    .line 46
    .line 47
    aget-object v5, p0, v4

    .line 48
    .line 49
    invoke-static {v5}, Lln1;->a(Ljava/lang/String;)Lln1;

    .line 50
    .line 51
    .line 52
    move-result-object v5

    .line 53
    invoke-virtual {v5}, Lln1;->b()V

    .line 54
    .line 55
    .line 56
    new-instance v6, Landroid/icu/util/ULocale$Builder;

    .line 57
    .line 58
    invoke-direct {v6}, Landroid/icu/util/ULocale$Builder;-><init>()V

    .line 59
    .line 60
    .line 61
    iget-object v7, v5, Lln1;->a:Landroid/icu/util/ULocale;

    .line 62
    .line 63
    invoke-virtual {v6, v7}, Landroid/icu/util/ULocale$Builder;->setLocale(Landroid/icu/util/ULocale;)Landroid/icu/util/ULocale$Builder;

    .line 64
    .line 65
    .line 66
    invoke-virtual {v6}, Landroid/icu/util/ULocale$Builder;->clearExtensions()Landroid/icu/util/ULocale$Builder;

    .line 67
    .line 68
    .line 69
    invoke-virtual {v6}, Landroid/icu/util/ULocale$Builder;->build()Landroid/icu/util/ULocale;

    .line 70
    .line 71
    .line 72
    move-result-object v6

    .line 73
    invoke-virtual {v6}, Landroid/icu/util/ULocale;->toLanguageTag()Ljava/lang/String;

    .line 74
    .line 75
    .line 76
    move-result-object v6

    .line 77
    invoke-static {v6, v1}, Lvi3;->a(Ljava/lang/String;[Ljava/lang/String;)Ljava/lang/String;

    .line 78
    .line 79
    .line 80
    move-result-object v6

    .line 81
    invoke-virtual {v6}, Ljava/lang/String;->isEmpty()Z

    .line 82
    .line 83
    .line 84
    move-result v7

    .line 85
    if-nez v7, :cond_0

    .line 86
    .line 87
    invoke-static {v6}, Lln1;->a(Ljava/lang/String;)Lln1;

    .line 88
    .line 89
    .line 90
    move-result-object p0

    .line 91
    iput-object p0, v2, Ltl0;->X:Ljava/lang/Object;

    .line 92
    .line 93
    invoke-virtual {v5}, Lln1;->c()Ljava/util/HashMap;

    .line 94
    .line 95
    .line 96
    move-result-object p0

    .line 97
    iput-object p0, v2, Ltl0;->Y:Ljava/lang/Object;

    .line 98
    .line 99
    goto :goto_1

    .line 100
    :cond_0
    add-int/lit8 v4, v4, 0x1

    .line 101
    .line 102
    goto :goto_0

    .line 103
    :cond_1
    new-instance p0, Lln1;

    .line 104
    .line 105
    sget-object v1, Landroid/icu/util/ULocale$Category;->FORMAT:Landroid/icu/util/ULocale$Category;

    .line 106
    .line 107
    invoke-static {v1}, Landroid/icu/util/ULocale;->getDefault(Landroid/icu/util/ULocale$Category;)Landroid/icu/util/ULocale;

    .line 108
    .line 109
    .line 110
    move-result-object v1

    .line 111
    invoke-direct {p0, v1}, Lln1;-><init>(Landroid/icu/util/ULocale;)V

    .line 112
    .line 113
    .line 114
    iput-object p0, v2, Ltl0;->X:Ljava/lang/Object;

    .line 115
    .line 116
    goto :goto_1

    .line 117
    :cond_2
    invoke-interface {p0}, Ljava/util/List;->size()I

    .line 118
    .line 119
    .line 120
    move-result v1

    .line 121
    new-array v1, v1, [Ljava/lang/String;

    .line 122
    .line 123
    invoke-interface {p0, v1}, Ljava/util/List;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 124
    .line 125
    .line 126
    move-result-object p0

    .line 127
    check-cast p0, [Ljava/lang/String;

    .line 128
    .line 129
    invoke-static {p0}, Lvi3;->c([Ljava/lang/String;)Ltl0;

    .line 130
    .line 131
    .line 132
    move-result-object v2

    .line 133
    :goto_1
    new-instance p0, Ljava/util/HashSet;

    .line 134
    .line 135
    invoke-direct {p0}, Ljava/util/HashSet;-><init>()V

    .line 136
    .line 137
    .line 138
    invoke-interface {p2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 139
    .line 140
    .line 141
    move-result-object p2

    .line 142
    :goto_2
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 143
    .line 144
    .line 145
    move-result v1

    .line 146
    if-eqz v1, :cond_9

    .line 147
    .line 148
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 149
    .line 150
    .line 151
    move-result-object v1

    .line 152
    check-cast v1, Ljava/lang/String;

    .line 153
    .line 154
    iget-object v3, v2, Ltl0;->Y:Ljava/lang/Object;

    .line 155
    .line 156
    check-cast v3, Ljava/util/HashMap;

    .line 157
    .line 158
    invoke-virtual {v3}, Ljava/util/HashMap;->isEmpty()Z

    .line 159
    .line 160
    .line 161
    move-result v3

    .line 162
    sget-object v4, Lld3;->b:Lrg1;

    .line 163
    .line 164
    if-nez v3, :cond_4

    .line 165
    .line 166
    iget-object v3, v2, Ltl0;->Y:Ljava/lang/Object;

    .line 167
    .line 168
    check-cast v3, Ljava/util/HashMap;

    .line 169
    .line 170
    invoke-virtual {v3, v1}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 171
    .line 172
    .line 173
    move-result v3

    .line 174
    if-eqz v3, :cond_4

    .line 175
    .line 176
    iget-object v3, v2, Ltl0;->Y:Ljava/lang/Object;

    .line 177
    .line 178
    check-cast v3, Ljava/util/HashMap;

    .line 179
    .line 180
    invoke-virtual {v3, v1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 181
    .line 182
    .line 183
    move-result-object v3

    .line 184
    check-cast v3, Ljava/lang/String;

    .line 185
    .line 186
    invoke-virtual {v3}, Ljava/lang/String;->isEmpty()Z

    .line 187
    .line 188
    .line 189
    move-result v5

    .line 190
    if-eqz v5, :cond_3

    .line 191
    .line 192
    const-string v3, "true"

    .line 193
    .line 194
    :cond_3
    invoke-virtual {p0, v1}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 195
    .line 196
    .line 197
    goto :goto_3

    .line 198
    :cond_4
    move-object v3, v4

    .line 199
    :goto_3
    invoke-interface {p1, v1}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 200
    .line 201
    .line 202
    move-result v5

    .line 203
    if-eqz v5, :cond_6

    .line 204
    .line 205
    invoke-static {v1, p1}, Lld3;->a(Ljava/lang/String;Ljava/util/Map;)Ljava/lang/Object;

    .line 206
    .line 207
    .line 208
    move-result-object v5

    .line 209
    instance-of v6, v5, Ljava/lang/String;

    .line 210
    .line 211
    if-eqz v6, :cond_5

    .line 212
    .line 213
    move-object v6, v5

    .line 214
    check-cast v6, Ljava/lang/String;

    .line 215
    .line 216
    invoke-virtual {v6}, Ljava/lang/String;->isEmpty()Z

    .line 217
    .line 218
    .line 219
    move-result v6

    .line 220
    if-eqz v6, :cond_5

    .line 221
    .line 222
    sget-object v5, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 223
    .line 224
    :cond_5
    instance-of v6, v5, Lsg1;

    .line 225
    .line 226
    if-nez v6, :cond_6

    .line 227
    .line 228
    invoke-virtual {v5, v3}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 229
    .line 230
    .line 231
    move-result v6

    .line 232
    if-nez v6, :cond_6

    .line 233
    .line 234
    invoke-virtual {p0, v1}, Ljava/util/HashSet;->remove(Ljava/lang/Object;)Z

    .line 235
    .line 236
    .line 237
    move-object v3, v5

    .line 238
    :cond_6
    nop

    .line 239
    instance-of v5, v3, Lrg1;

    .line 240
    .line 241
    if-nez v5, :cond_7

    .line 242
    .line 243
    invoke-static {v3, v1}, Lk13;->c(Ljava/lang/Object;Ljava/lang/String;)Ljava/lang/Object;

    .line 244
    .line 245
    .line 246
    move-result-object v3

    .line 247
    :cond_7
    instance-of v5, v3, Ljava/lang/String;

    .line 248
    .line 249
    if-eqz v5, :cond_8

    .line 250
    .line 251
    move-object v5, v3

    .line 252
    check-cast v5, Ljava/lang/String;

    .line 253
    .line 254
    iget-object v6, v2, Ltl0;->X:Ljava/lang/Object;

    .line 255
    .line 256
    check-cast v6, Lln1;

    .line 257
    .line 258
    invoke-static {v1, v5, v6}, Lk13;->a(Ljava/lang/String;Ljava/lang/String;Lln1;)Z

    .line 259
    .line 260
    .line 261
    move-result v5

    .line 262
    if-nez v5, :cond_8

    .line 263
    .line 264
    invoke-virtual {v0, v1, v4}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 265
    .line 266
    .line 267
    goto :goto_2

    .line 268
    :cond_8
    invoke-virtual {v0, v1, v3}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 269
    .line 270
    .line 271
    goto/16 :goto_2

    .line 272
    .line 273
    :cond_9
    invoke-virtual {p0}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 274
    .line 275
    .line 276
    move-result-object p0

    .line 277
    :cond_a
    :goto_4
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 278
    .line 279
    .line 280
    move-result p1

    .line 281
    if-eqz p1, :cond_c

    .line 282
    .line 283
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 284
    .line 285
    .line 286
    move-result-object p1

    .line 287
    check-cast p1, Ljava/lang/String;

    .line 288
    .line 289
    new-instance p2, Ljava/util/ArrayList;

    .line 290
    .line 291
    invoke-direct {p2}, Ljava/util/ArrayList;-><init>()V

    .line 292
    .line 293
    .line 294
    iget-object v1, v2, Ltl0;->Y:Ljava/lang/Object;

    .line 295
    .line 296
    check-cast v1, Ljava/util/HashMap;

    .line 297
    .line 298
    invoke-virtual {v1, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 299
    .line 300
    .line 301
    move-result-object v1

    .line 302
    check-cast v1, Ljava/lang/String;

    .line 303
    .line 304
    invoke-static {v1, p1}, Lk13;->c(Ljava/lang/Object;Ljava/lang/String;)Ljava/lang/Object;

    .line 305
    .line 306
    .line 307
    move-result-object v1

    .line 308
    check-cast v1, Ljava/lang/String;

    .line 309
    .line 310
    if-eqz v1, :cond_b

    .line 311
    .line 312
    iget-object v3, v2, Ltl0;->X:Ljava/lang/Object;

    .line 313
    .line 314
    check-cast v3, Lln1;

    .line 315
    .line 316
    invoke-static {p1, v1, v3}, Lk13;->a(Ljava/lang/String;Ljava/lang/String;Lln1;)Z

    .line 317
    .line 318
    .line 319
    move-result v3

    .line 320
    if-eqz v3, :cond_a

    .line 321
    .line 322
    :cond_b
    invoke-virtual {p2, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 323
    .line 324
    .line 325
    iget-object v1, v2, Ltl0;->X:Ljava/lang/Object;

    .line 326
    .line 327
    check-cast v1, Lln1;

    .line 328
    .line 329
    invoke-virtual {v1, p1, p2}, Lln1;->d(Ljava/lang/String;Ljava/util/ArrayList;)V

    .line 330
    .line 331
    .line 332
    goto :goto_4

    .line 333
    :cond_c
    iget-object p0, v2, Ltl0;->X:Ljava/lang/Object;

    .line 334
    .line 335
    check-cast p0, Lln1;

    .line 336
    .line 337
    const-string p1, "locale"

    .line 338
    .line 339
    invoke-virtual {v0, p1, p0}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 340
    .line 341
    .line 342
    return-object v0
.end method
