.class public final Lrr2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/AutoCloseable;


# instance fields
.field public final W:Lhy0;


# direct methods
.method public constructor <init>(Lhy0;)V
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
    iput-object p1, p0, Lrr2;->W:Lhy0;

    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final close()V
    .locals 0

    .line 1
    iget-object p0, p0, Lrr2;->W:Lhy0;

    .line 2
    .line 3
    invoke-interface {p0}, Ljava/io/Closeable;->close()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final d(Ljava/lang/String;)Lzr2;
    .locals 11

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lrr2;->W:Lhy0;

    .line 5
    .line 6
    invoke-virtual {p0}, Lhy0;->isOpen()Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    const/4 v1, 0x0

    .line 11
    if-eqz v0, :cond_14

    .line 12
    .line 13
    invoke-static {p1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    sget-object v2, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 22
    .line 23
    invoke-virtual {v0, v2}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 31
    .line 32
    .line 33
    move-result v2

    .line 34
    add-int/lit8 v2, v2, -0x2

    .line 35
    .line 36
    const/4 v3, 0x0

    .line 37
    const/4 v4, -0x1

    .line 38
    if-ltz v2, :cond_5

    .line 39
    .line 40
    move v5, v3

    .line 41
    :goto_0
    if-ge v5, v2, :cond_5

    .line 42
    .line 43
    invoke-virtual {v0, v5}, Ljava/lang/String;->charAt(I)C

    .line 44
    .line 45
    .line 46
    move-result v6

    .line 47
    const/16 v7, 0x20

    .line 48
    .line 49
    invoke-static {v6, v7}, Lag1;->g(II)I

    .line 50
    .line 51
    .line 52
    move-result v7

    .line 53
    if-lez v7, :cond_0

    .line 54
    .line 55
    const/4 v7, 0x4

    .line 56
    const/16 v8, 0x2d

    .line 57
    .line 58
    if-ne v6, v8, :cond_1

    .line 59
    .line 60
    add-int/lit8 v6, v5, 0x1

    .line 61
    .line 62
    invoke-virtual {v0, v6}, Ljava/lang/String;->charAt(I)C

    .line 63
    .line 64
    .line 65
    move-result v6

    .line 66
    if-ne v6, v8, :cond_4

    .line 67
    .line 68
    add-int/lit8 v5, v5, 0x2

    .line 69
    .line 70
    const/16 v6, 0xa

    .line 71
    .line 72
    invoke-static {v0, v6, v5, v7}, Lrq2;->u(Ljava/lang/CharSequence;CII)I

    .line 73
    .line 74
    .line 75
    move-result v5

    .line 76
    if-ltz v5, :cond_5

    .line 77
    .line 78
    :cond_0
    add-int/lit8 v5, v5, 0x1

    .line 79
    .line 80
    goto :goto_0

    .line 81
    :cond_1
    const/16 v8, 0x2f

    .line 82
    .line 83
    if-ne v6, v8, :cond_4

    .line 84
    .line 85
    add-int/lit8 v6, v5, 0x1

    .line 86
    .line 87
    invoke-virtual {v0, v6}, Ljava/lang/String;->charAt(I)C

    .line 88
    .line 89
    .line 90
    move-result v9

    .line 91
    const/16 v10, 0x2a

    .line 92
    .line 93
    if-ne v9, v10, :cond_4

    .line 94
    .line 95
    :cond_2
    add-int/lit8 v6, v6, 0x1

    .line 96
    .line 97
    invoke-static {v0, v10, v6, v7}, Lrq2;->u(Ljava/lang/CharSequence;CII)I

    .line 98
    .line 99
    .line 100
    move-result v6

    .line 101
    if-ltz v6, :cond_5

    .line 102
    .line 103
    add-int/lit8 v5, v6, 0x1

    .line 104
    .line 105
    if-ge v5, v2, :cond_3

    .line 106
    .line 107
    invoke-virtual {v0, v5}, Ljava/lang/String;->charAt(I)C

    .line 108
    .line 109
    .line 110
    move-result v5

    .line 111
    if-ne v5, v8, :cond_2

    .line 112
    .line 113
    :cond_3
    add-int/lit8 v5, v6, 0x2

    .line 114
    .line 115
    goto :goto_0

    .line 116
    :cond_4
    move v4, v5

    .line 117
    :cond_5
    if-ltz v4, :cond_6

    .line 118
    .line 119
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 120
    .line 121
    .line 122
    move-result v2

    .line 123
    if-gt v4, v2, :cond_6

    .line 124
    .line 125
    add-int/lit8 v2, v4, 0x3

    .line 126
    .line 127
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 128
    .line 129
    .line 130
    move-result v5

    .line 131
    invoke-static {v2, v5}, Ljava/lang/Math;->min(II)I

    .line 132
    .line 133
    .line 134
    move-result v2

    .line 135
    invoke-virtual {v0, v4, v2}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 136
    .line 137
    .line 138
    move-result-object v2

    .line 139
    goto :goto_1

    .line 140
    :cond_6
    move-object v2, v1

    .line 141
    :goto_1
    if-nez v2, :cond_7

    .line 142
    .line 143
    new-instance v0, Lxr2;

    .line 144
    .line 145
    invoke-direct {v0, p0, p1}, Lxr2;-><init>(Lhy0;Ljava/lang/String;)V

    .line 146
    .line 147
    .line 148
    return-object v0

    .line 149
    :cond_7
    invoke-virtual {v2}, Ljava/lang/String;->hashCode()I

    .line 150
    .line 151
    .line 152
    move-result v4

    .line 153
    sparse-switch v4, :sswitch_data_0

    .line 154
    .line 155
    .line 156
    goto :goto_2

    .line 157
    :sswitch_0
    const-string v4, "ROL"

    .line 158
    .line 159
    invoke-virtual {v2, v4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 160
    .line 161
    .line 162
    move-result v4

    .line 163
    if-eqz v4, :cond_9

    .line 164
    .line 165
    const-string v4, " TO "

    .line 166
    .line 167
    invoke-static {v0, v4, v3}, Lrq2;->p(Ljava/lang/CharSequence;Ljava/lang/String;Z)Z

    .line 168
    .line 169
    .line 170
    move-result v4

    .line 171
    if-nez v4, :cond_9

    .line 172
    .line 173
    sget-object v4, Lwr2;->X:Lwr2;

    .line 174
    .line 175
    goto :goto_3

    .line 176
    :sswitch_1
    const-string v4, "END"

    .line 177
    .line 178
    invoke-virtual {v2, v4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 179
    .line 180
    .line 181
    move-result v4

    .line 182
    if-nez v4, :cond_8

    .line 183
    .line 184
    goto :goto_2

    .line 185
    :sswitch_2
    const-string v4, "COM"

    .line 186
    .line 187
    invoke-virtual {v2, v4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 188
    .line 189
    .line 190
    move-result v4

    .line 191
    if-eqz v4, :cond_9

    .line 192
    .line 193
    :cond_8
    sget-object v4, Lwr2;->W:Lwr2;

    .line 194
    .line 195
    goto :goto_3

    .line 196
    :sswitch_3
    const-string v4, "BEG"

    .line 197
    .line 198
    invoke-virtual {v2, v4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 199
    .line 200
    .line 201
    move-result v4

    .line 202
    if-nez v4, :cond_a

    .line 203
    .line 204
    :cond_9
    :goto_2
    move-object v4, v1

    .line 205
    goto :goto_3

    .line 206
    :cond_a
    const-string v4, "EXCLUSIVE"

    .line 207
    .line 208
    invoke-static {v0, v4, v3}, Lrq2;->p(Ljava/lang/CharSequence;Ljava/lang/String;Z)Z

    .line 209
    .line 210
    .line 211
    move-result v4

    .line 212
    if-eqz v4, :cond_b

    .line 213
    .line 214
    sget-object v4, Lwr2;->Y:Lwr2;

    .line 215
    .line 216
    goto :goto_3

    .line 217
    :cond_b
    const-string v4, "IMMEDIATE"

    .line 218
    .line 219
    invoke-static {v0, v4, v3}, Lrq2;->p(Ljava/lang/CharSequence;Ljava/lang/String;Z)Z

    .line 220
    .line 221
    .line 222
    move-result v4

    .line 223
    if-eqz v4, :cond_c

    .line 224
    .line 225
    sget-object v4, Lwr2;->Z:Lwr2;

    .line 226
    .line 227
    goto :goto_3

    .line 228
    :cond_c
    sget-object v4, Lwr2;->a0:Lwr2;

    .line 229
    .line 230
    :goto_3
    if-eqz v4, :cond_d

    .line 231
    .line 232
    new-instance v0, Lxr2;

    .line 233
    .line 234
    invoke-direct {v0, p0, p1, v4}, Lxr2;-><init>(Lhy0;Ljava/lang/String;Lwr2;)V

    .line 235
    .line 236
    .line 237
    return-object v0

    .line 238
    :cond_d
    const-string v4, "PRA"

    .line 239
    .line 240
    invoke-virtual {v2, v4}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 241
    .line 242
    .line 243
    move-result v5

    .line 244
    if-eqz v5, :cond_e

    .line 245
    .line 246
    sget-object v5, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 247
    .line 248
    invoke-virtual {v0, v5}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 249
    .line 250
    .line 251
    move-result-object v0

    .line 252
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 253
    .line 254
    .line 255
    const-string v5, "journal_mode"

    .line 256
    .line 257
    const-string v6, ""

    .line 258
    .line 259
    invoke-static {v0, v5, v6}, Lrq2;->N(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 260
    .line 261
    .line 262
    move-result-object v0

    .line 263
    const-string v5, "="

    .line 264
    .line 265
    invoke-static {v0, v5, v3}, Lrq2;->p(Ljava/lang/CharSequence;Ljava/lang/String;Z)Z

    .line 266
    .line 267
    .line 268
    move-result v0

    .line 269
    if-eqz v0, :cond_e

    .line 270
    .line 271
    sget-object v1, Lew1;->c0:Lew1;

    .line 272
    .line 273
    :cond_e
    if-eqz v1, :cond_f

    .line 274
    .line 275
    new-instance v0, Lxr2;

    .line 276
    .line 277
    new-instance v1, Lyr2;

    .line 278
    .line 279
    invoke-direct {v1, p0, p1}, Lyr2;-><init>(Lhy0;Ljava/lang/String;)V

    .line 280
    .line 281
    .line 282
    invoke-direct {v0, p0, p1, v1}, Lxr2;-><init>(Lhy0;Ljava/lang/String;Lyr2;)V

    .line 283
    .line 284
    .line 285
    return-object v0

    .line 286
    :cond_f
    invoke-virtual {v2}, Ljava/lang/String;->hashCode()I

    .line 287
    .line 288
    .line 289
    move-result v0

    .line 290
    const v1, 0x1367f

    .line 291
    .line 292
    .line 293
    if-eq v0, v1, :cond_11

    .line 294
    .line 295
    const v1, 0x1403a

    .line 296
    .line 297
    .line 298
    if-eq v0, v1, :cond_10

    .line 299
    .line 300
    const v1, 0x14fc2

    .line 301
    .line 302
    .line 303
    if-ne v0, v1, :cond_13

    .line 304
    .line 305
    const-string v0, "WIT"

    .line 306
    .line 307
    invoke-virtual {v2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 308
    .line 309
    .line 310
    move-result v0

    .line 311
    if-nez v0, :cond_12

    .line 312
    .line 313
    goto :goto_4

    .line 314
    :cond_10
    const-string v0, "SEL"

    .line 315
    .line 316
    invoke-virtual {v2, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 317
    .line 318
    .line 319
    move-result v0

    .line 320
    if-nez v0, :cond_12

    .line 321
    .line 322
    goto :goto_4

    .line 323
    :cond_11
    invoke-virtual {v2, v4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 324
    .line 325
    .line 326
    move-result v0

    .line 327
    if-eqz v0, :cond_13

    .line 328
    .line 329
    :cond_12
    new-instance v0, Lyr2;

    .line 330
    .line 331
    invoke-direct {v0, p0, p1}, Lyr2;-><init>(Lhy0;Ljava/lang/String;)V

    .line 332
    .line 333
    .line 334
    return-object v0

    .line 335
    :cond_13
    :goto_4
    new-instance v0, Lxr2;

    .line 336
    .line 337
    invoke-direct {v0, p0, p1}, Lxr2;-><init>(Lhy0;Ljava/lang/String;)V

    .line 338
    .line 339
    .line 340
    return-object v0

    .line 341
    :cond_14
    const/16 p0, 0x15

    .line 342
    .line 343
    const-string p1, "connection is closed"

    .line 344
    .line 345
    invoke-static {p0, p1}, Lqw3;->c(ILjava/lang/String;)V

    .line 346
    .line 347
    .line 348
    throw v1

    .line 349
    :sswitch_data_0
    .sparse-switch
        0x10064 -> :sswitch_3
        0x10561 -> :sswitch_2
        0x10cbb -> :sswitch_1
        0x13daf -> :sswitch_0
    .end sparse-switch
.end method
