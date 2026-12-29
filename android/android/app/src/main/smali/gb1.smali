.class public final Lgb1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ll33;


# instance fields
.field public final synthetic W:B

.field public final X:Lcu1;


# direct methods
.method public constructor <init>(B)V
    .locals 1

    iput-byte p1, p0, Lgb1;->W:B

    packed-switch p1, :pswitch_data_0

    .line 357
    invoke-static {}, Lcu1;->j()Lcu1;

    move-result-object p1

    const/4 v0, 0x0

    invoke-direct {p0, p1, v0}, Lgb1;-><init>(Lcu1;B)V

    return-void

    .line 358
    :pswitch_0
    invoke-static {}, Lcu1;->j()Lcu1;

    move-result-object p1

    const/4 v0, 0x2

    invoke-direct {p0, p1, v0}, Lgb1;-><init>(Lcu1;B)V

    return-void

    .line 359
    :pswitch_1
    invoke-static {}, Lcu1;->j()Lcu1;

    move-result-object p1

    const/4 v0, 0x1

    invoke-direct {p0, p1, v0}, Lgb1;-><init>(Lcu1;B)V

    return-void

    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public constructor <init>(Lcu1;B)V
    .locals 7

    .line 1
    iput-byte p2, p0, Lgb1;->W:B

    .line 2
    .line 3
    const-string v0, "-"

    .line 4
    .line 5
    const-string v1, ": "

    .line 6
    .line 7
    const-string v2, "Invalid target class configuration for "

    .line 8
    .line 9
    const/4 v3, 0x0

    .line 10
    packed-switch p2, :pswitch_data_0

    .line 11
    .line 12
    .line 13
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lgb1;->X:Lcu1;

    .line 17
    .line 18
    sget-object p2, Lxu2;->C:Lce;

    .line 19
    .line 20
    invoke-virtual {p1, p2, v3}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v4

    .line 24
    check-cast v4, Ljava/lang/Class;

    .line 25
    .line 26
    const-class v5, Ljb1;

    .line 27
    .line 28
    if-eqz v4, :cond_0

    .line 29
    .line 30
    invoke-virtual {v4, v5}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 31
    .line 32
    .line 33
    move-result v6

    .line 34
    if-nez v6, :cond_0

    .line 35
    .line 36
    invoke-static {v2, p0, v1, v4}, Lp42;->g(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)V

    .line 37
    .line 38
    .line 39
    throw v3

    .line 40
    :cond_0
    sget-object p0, Lo33;->Y:Lo33;

    .line 41
    .line 42
    sget-object v1, Lm33;->P:Lce;

    .line 43
    .line 44
    invoke-virtual {p1, v1, p0}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    invoke-virtual {p1, p2, v5}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 48
    .line 49
    .line 50
    sget-object p0, Lxu2;->B:Lce;

    .line 51
    .line 52
    invoke-virtual {p1, p0, v3}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 53
    .line 54
    .line 55
    move-result-object p2

    .line 56
    if-nez p2, :cond_1

    .line 57
    .line 58
    new-instance p2, Ljava/lang/StringBuilder;

    .line 59
    .line 60
    invoke-direct {p2}, Ljava/lang/StringBuilder;-><init>()V

    .line 61
    .line 62
    .line 63
    invoke-virtual {v5}, Ljava/lang/Class;->getCanonicalName()Ljava/lang/String;

    .line 64
    .line 65
    .line 66
    move-result-object v1

    .line 67
    invoke-virtual {p2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 68
    .line 69
    .line 70
    invoke-virtual {p2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 71
    .line 72
    .line 73
    invoke-static {}, Ljava/util/UUID;->randomUUID()Ljava/util/UUID;

    .line 74
    .line 75
    .line 76
    move-result-object v0

    .line 77
    invoke-virtual {p2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 78
    .line 79
    .line 80
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 81
    .line 82
    .line 83
    move-result-object p2

    .line 84
    invoke-virtual {p1, p0, p2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 85
    .line 86
    .line 87
    :cond_1
    return-void

    .line 88
    :pswitch_0
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 89
    .line 90
    .line 91
    iput-object p1, p0, Lgb1;->X:Lcu1;

    .line 92
    .line 93
    sget-object p2, Lk53;->X:Lce;

    .line 94
    .line 95
    iget-object v4, p1, Li02;->W:Ljava/util/TreeMap;

    .line 96
    .line 97
    invoke-virtual {v4, p2}, Ljava/util/TreeMap;->containsKey(Ljava/lang/Object;)Z

    .line 98
    .line 99
    .line 100
    move-result p2

    .line 101
    if-eqz p2, :cond_4

    .line 102
    .line 103
    sget-object p2, Lxu2;->C:Lce;

    .line 104
    .line 105
    invoke-virtual {p1, p2, v3}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 106
    .line 107
    .line 108
    move-result-object v4

    .line 109
    check-cast v4, Ljava/lang/Class;

    .line 110
    .line 111
    const-class v5, Lj53;

    .line 112
    .line 113
    if-eqz v4, :cond_2

    .line 114
    .line 115
    invoke-virtual {v4, v5}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 116
    .line 117
    .line 118
    move-result v6

    .line 119
    if-nez v6, :cond_2

    .line 120
    .line 121
    invoke-static {v2, p0, v1, v4}, Lp42;->g(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)V

    .line 122
    .line 123
    .line 124
    throw v3

    .line 125
    :cond_2
    sget-object p0, Lo33;->Z:Lo33;

    .line 126
    .line 127
    sget-object v1, Lm33;->P:Lce;

    .line 128
    .line 129
    invoke-virtual {p1, v1, p0}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 130
    .line 131
    .line 132
    invoke-virtual {p1, p2, v5}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 133
    .line 134
    .line 135
    sget-object p0, Lxu2;->B:Lce;

    .line 136
    .line 137
    invoke-virtual {p1, p0, v3}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 138
    .line 139
    .line 140
    move-result-object p2

    .line 141
    if-nez p2, :cond_3

    .line 142
    .line 143
    new-instance p2, Ljava/lang/StringBuilder;

    .line 144
    .line 145
    invoke-direct {p2}, Ljava/lang/StringBuilder;-><init>()V

    .line 146
    .line 147
    .line 148
    invoke-virtual {v5}, Ljava/lang/Class;->getCanonicalName()Ljava/lang/String;

    .line 149
    .line 150
    .line 151
    move-result-object v1

    .line 152
    invoke-virtual {p2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 153
    .line 154
    .line 155
    invoke-virtual {p2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 156
    .line 157
    .line 158
    invoke-static {}, Ljava/util/UUID;->randomUUID()Ljava/util/UUID;

    .line 159
    .line 160
    .line 161
    move-result-object v0

    .line 162
    invoke-virtual {p2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 163
    .line 164
    .line 165
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 166
    .line 167
    .line 168
    move-result-object p2

    .line 169
    invoke-virtual {p1, p0, p2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 170
    .line 171
    .line 172
    :cond_3
    return-void

    .line 173
    :cond_4
    const-string p0, "VideoOutput is required"

    .line 174
    .line 175
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 176
    .line 177
    .line 178
    throw v3

    .line 179
    :pswitch_1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 180
    .line 181
    .line 182
    iput-object p1, p0, Lgb1;->X:Lcu1;

    .line 183
    .line 184
    sget-object p2, Lxu2;->C:Lce;

    .line 185
    .line 186
    invoke-virtual {p1, p2, v3}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 187
    .line 188
    .line 189
    move-result-object v4

    .line 190
    check-cast v4, Ljava/lang/Class;

    .line 191
    .line 192
    const-class v5, Ls42;

    .line 193
    .line 194
    if-eqz v4, :cond_5

    .line 195
    .line 196
    invoke-virtual {v4, v5}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 197
    .line 198
    .line 199
    move-result v6

    .line 200
    if-nez v6, :cond_5

    .line 201
    .line 202
    invoke-static {v2, p0, v1, v4}, Lp42;->g(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)V

    .line 203
    .line 204
    .line 205
    throw v3

    .line 206
    :cond_5
    sget-object p0, Lo33;->X:Lo33;

    .line 207
    .line 208
    sget-object v1, Lm33;->P:Lce;

    .line 209
    .line 210
    invoke-virtual {p1, v1, p0}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 211
    .line 212
    .line 213
    invoke-virtual {p1, p2, v5}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 214
    .line 215
    .line 216
    sget-object p0, Lxu2;->B:Lce;

    .line 217
    .line 218
    invoke-virtual {p1, p0, v3}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 219
    .line 220
    .line 221
    move-result-object p2

    .line 222
    if-nez p2, :cond_6

    .line 223
    .line 224
    new-instance p2, Ljava/lang/StringBuilder;

    .line 225
    .line 226
    invoke-direct {p2}, Ljava/lang/StringBuilder;-><init>()V

    .line 227
    .line 228
    .line 229
    invoke-virtual {v5}, Ljava/lang/Class;->getCanonicalName()Ljava/lang/String;

    .line 230
    .line 231
    .line 232
    move-result-object v1

    .line 233
    invoke-virtual {p2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 234
    .line 235
    .line 236
    invoke-virtual {p2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 237
    .line 238
    .line 239
    invoke-static {}, Ljava/util/UUID;->randomUUID()Ljava/util/UUID;

    .line 240
    .line 241
    .line 242
    move-result-object v0

    .line 243
    invoke-virtual {p2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 244
    .line 245
    .line 246
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 247
    .line 248
    .line 249
    move-result-object p2

    .line 250
    invoke-virtual {p1, p0, p2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 251
    .line 252
    .line 253
    :cond_6
    sget-object p0, Lrc1;->t:Lce;

    .line 254
    .line 255
    const/4 p2, -0x1

    .line 256
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 257
    .line 258
    .line 259
    move-result-object v0

    .line 260
    invoke-virtual {p1, p0, v0}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 261
    .line 262
    .line 263
    move-result-object v0

    .line 264
    check-cast v0, Ljava/lang/Integer;

    .line 265
    .line 266
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 267
    .line 268
    .line 269
    move-result v0

    .line 270
    if-ne v0, p2, :cond_7

    .line 271
    .line 272
    const/4 p2, 0x2

    .line 273
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 274
    .line 275
    .line 276
    move-result-object p2

    .line 277
    invoke-virtual {p1, p0, p2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 278
    .line 279
    .line 280
    :cond_7
    return-void

    .line 281
    :pswitch_2
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 282
    .line 283
    .line 284
    iput-object p1, p0, Lgb1;->X:Lcu1;

    .line 285
    .line 286
    sget-object p2, Lxu2;->C:Lce;

    .line 287
    .line 288
    invoke-virtual {p1, p2, v3}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 289
    .line 290
    .line 291
    move-result-object v4

    .line 292
    check-cast v4, Ljava/lang/Class;

    .line 293
    .line 294
    const-class v5, Lac1;

    .line 295
    .line 296
    if-eqz v4, :cond_8

    .line 297
    .line 298
    invoke-virtual {v4, v5}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 299
    .line 300
    .line 301
    move-result v6

    .line 302
    if-nez v6, :cond_8

    .line 303
    .line 304
    invoke-static {v2, p0, v1, v4}, Lp42;->g(Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)V

    .line 305
    .line 306
    .line 307
    throw v3

    .line 308
    :cond_8
    sget-object p0, Lo33;->W:Lo33;

    .line 309
    .line 310
    sget-object v1, Lm33;->P:Lce;

    .line 311
    .line 312
    invoke-virtual {p1, v1, p0}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 313
    .line 314
    .line 315
    invoke-virtual {p1, p2, v5}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 316
    .line 317
    .line 318
    sget-object p0, Lxu2;->B:Lce;

    .line 319
    .line 320
    invoke-virtual {p1, p0, v3}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 321
    .line 322
    .line 323
    move-result-object p2

    .line 324
    if-nez p2, :cond_9

    .line 325
    .line 326
    new-instance p2, Ljava/lang/StringBuilder;

    .line 327
    .line 328
    invoke-direct {p2}, Ljava/lang/StringBuilder;-><init>()V

    .line 329
    .line 330
    .line 331
    invoke-virtual {v5}, Ljava/lang/Class;->getCanonicalName()Ljava/lang/String;

    .line 332
    .line 333
    .line 334
    move-result-object v1

    .line 335
    invoke-virtual {p2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 336
    .line 337
    .line 338
    invoke-virtual {p2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 339
    .line 340
    .line 341
    invoke-static {}, Ljava/util/UUID;->randomUUID()Ljava/util/UUID;

    .line 342
    .line 343
    .line 344
    move-result-object v0

    .line 345
    invoke-virtual {p2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 346
    .line 347
    .line 348
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 349
    .line 350
    .line 351
    move-result-object p2

    .line 352
    invoke-virtual {p1, p0, p2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 353
    .line 354
    .line 355
    :cond_9
    return-void

    .line 356
    nop

    .line 357
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public constructor <init>(Lv53;)V
    .locals 3

    const/4 v0, 0x3

    iput-byte v0, p0, Lgb1;->W:B

    .line 360
    invoke-static {}, Lcu1;->j()Lcu1;

    move-result-object v1

    .line 361
    sget-object v2, Lk53;->X:Lce;

    invoke-virtual {v1, v2, p1}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 362
    sget-object v2, Lm33;->S:Lce;

    .line 363
    invoke-interface {p1}, Lv53;->g()Z

    move-result p1

    invoke-static {p1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    move-result-object p1

    .line 364
    invoke-virtual {v1, v2, p1}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 365
    invoke-direct {p0, v1, v0}, Lgb1;-><init>(Lcu1;B)V

    return-void
.end method


# virtual methods
.method public final a()Ljb1;
    .locals 2

    .line 1
    new-instance v0, Lnb1;

    .line 2
    .line 3
    iget-object p0, p0, Lgb1;->X:Lcu1;

    .line 4
    .line 5
    invoke-static {p0}, Li02;->d(Lb50;)Li02;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-direct {v0, p0}, Lnb1;-><init>(Li02;)V

    .line 10
    .line 11
    .line 12
    invoke-static {v0}, Lrc1;->D(Lrc1;)V

    .line 13
    .line 14
    .line 15
    sget-object p0, Lnb1;->a0:Lce;

    .line 16
    .line 17
    const/4 v1, 0x1

    .line 18
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 19
    .line 20
    .line 21
    move-result-object v1

    .line 22
    invoke-interface {v0, p0, v1}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    check-cast p0, Ljava/lang/Integer;

    .line 27
    .line 28
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 29
    .line 30
    .line 31
    move-result p0

    .line 32
    const/4 v1, 0x4

    .line 33
    if-ne p0, v1, :cond_0

    .line 34
    .line 35
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 36
    .line 37
    sget-object v1, Lnb1;->c0:Lce;

    .line 38
    .line 39
    invoke-interface {v0, v1, p0}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    check-cast p0, Ljava/lang/Boolean;

    .line 44
    .line 45
    invoke-virtual {p0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 46
    .line 47
    .line 48
    move-result p0

    .line 49
    if-eqz p0, :cond_0

    .line 50
    .line 51
    const-string p0, "setOutputImageRotationEnabled(true) is not supported when PRIVATE format is used."

    .line 52
    .line 53
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    const/4 p0, 0x0

    .line 57
    return-object p0

    .line 58
    :cond_0
    new-instance p0, Ljb1;

    .line 59
    .line 60
    invoke-direct {p0, v0}, Ljb1;-><init>(Lnb1;)V

    .line 61
    .line 62
    .line 63
    return-object p0
.end method

.method public final b()Lcu1;
    .locals 1

    .line 1
    iget-byte v0, p0, Lgb1;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lgb1;->X:Lcu1;

    .line 7
    .line 8
    return-object p0

    .line 9
    :pswitch_0
    iget-object p0, p0, Lgb1;->X:Lcu1;

    .line 10
    .line 11
    return-object p0

    .line 12
    :pswitch_1
    iget-object p0, p0, Lgb1;->X:Lcu1;

    .line 13
    .line 14
    return-object p0

    .line 15
    :pswitch_2
    iget-object p0, p0, Lgb1;->X:Lcu1;

    .line 16
    .line 17
    return-object p0

    .line 18
    nop

    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final c()Lac1;
    .locals 9

    .line 1
    const/16 v0, 0x100

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    const/16 v1, 0x20

    .line 8
    .line 9
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    sget-object v2, Lbc1;->a0:Lce;

    .line 14
    .line 15
    iget-object p0, p0, Lgb1;->X:Lcu1;

    .line 16
    .line 17
    const/4 v3, 0x0

    .line 18
    invoke-virtual {p0, v2, v3}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v2

    .line 22
    check-cast v2, Ljava/lang/Integer;

    .line 23
    .line 24
    const/4 v4, 0x1

    .line 25
    const/4 v5, 0x2

    .line 26
    const/4 v6, 0x3

    .line 27
    if-eqz v2, :cond_0

    .line 28
    .line 29
    sget-object v0, Lpc1;->n:Lce;

    .line 30
    .line 31
    invoke-virtual {p0, v0, v2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 32
    .line 33
    .line 34
    goto :goto_0

    .line 35
    :cond_0
    sget-object v2, Lac1;->G:Lsb1;

    .line 36
    .line 37
    sget-object v2, Lbc1;->b0:Lce;

    .line 38
    .line 39
    invoke-virtual {p0, v2, v3}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object v7

    .line 43
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 44
    .line 45
    .line 46
    move-result-object v8

    .line 47
    invoke-static {v7, v8}, Ljava/util/Objects;->equals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 48
    .line 49
    .line 50
    move-result v7

    .line 51
    if-eqz v7, :cond_1

    .line 52
    .line 53
    sget-object v0, Lpc1;->n:Lce;

    .line 54
    .line 55
    invoke-virtual {p0, v0, v1}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 56
    .line 57
    .line 58
    goto :goto_0

    .line 59
    :cond_1
    invoke-virtual {p0, v2, v3}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    move-result-object v7

    .line 63
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 64
    .line 65
    .line 66
    move-result-object v8

    .line 67
    invoke-static {v7, v8}, Ljava/util/Objects;->equals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 68
    .line 69
    .line 70
    move-result v7

    .line 71
    if-eqz v7, :cond_2

    .line 72
    .line 73
    sget-object v2, Lpc1;->n:Lce;

    .line 74
    .line 75
    invoke-virtual {p0, v2, v1}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 76
    .line 77
    .line 78
    sget-object v1, Lpc1;->o:Lce;

    .line 79
    .line 80
    invoke-virtual {p0, v1, v0}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 81
    .line 82
    .line 83
    goto :goto_0

    .line 84
    :cond_2
    invoke-virtual {p0, v2, v3}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 85
    .line 86
    .line 87
    move-result-object v1

    .line 88
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 89
    .line 90
    .line 91
    move-result-object v2

    .line 92
    invoke-static {v1, v2}, Ljava/util/Objects;->equals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 93
    .line 94
    .line 95
    move-result v1

    .line 96
    if-eqz v1, :cond_3

    .line 97
    .line 98
    sget-object v0, Lpc1;->n:Lce;

    .line 99
    .line 100
    const/16 v1, 0x1005

    .line 101
    .line 102
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 103
    .line 104
    .line 105
    move-result-object v1

    .line 106
    invoke-virtual {p0, v0, v1}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 107
    .line 108
    .line 109
    sget-object v0, Lpc1;->p:Lce;

    .line 110
    .line 111
    sget-object v1, Lzi0;->c:Lzi0;

    .line 112
    .line 113
    invoke-virtual {p0, v0, v1}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 114
    .line 115
    .line 116
    goto :goto_0

    .line 117
    :cond_3
    sget-object v1, Lpc1;->n:Lce;

    .line 118
    .line 119
    invoke-virtual {p0, v1, v0}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 120
    .line 121
    .line 122
    :goto_0
    new-instance v0, Lbc1;

    .line 123
    .line 124
    invoke-static {p0}, Li02;->d(Lb50;)Li02;

    .line 125
    .line 126
    .line 127
    move-result-object v1

    .line 128
    invoke-direct {v0, v1}, Lbc1;-><init>(Li02;)V

    .line 129
    .line 130
    .line 131
    invoke-static {v0}, Lrc1;->D(Lrc1;)V

    .line 132
    .line 133
    .line 134
    new-instance v1, Lac1;

    .line 135
    .line 136
    invoke-direct {v1, v0}, Lac1;-><init>(Lbc1;)V

    .line 137
    .line 138
    .line 139
    sget-object v0, Lrc1;->u:Lce;

    .line 140
    .line 141
    invoke-virtual {p0, v0, v3}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 142
    .line 143
    .line 144
    move-result-object v0

    .line 145
    check-cast v0, Landroid/util/Size;

    .line 146
    .line 147
    if-eqz v0, :cond_4

    .line 148
    .line 149
    new-instance v2, Landroid/util/Rational;

    .line 150
    .line 151
    invoke-virtual {v0}, Landroid/util/Size;->getWidth()I

    .line 152
    .line 153
    .line 154
    move-result v7

    .line 155
    invoke-virtual {v0}, Landroid/util/Size;->getHeight()I

    .line 156
    .line 157
    .line 158
    move-result v0

    .line 159
    invoke-direct {v2, v7, v0}, Landroid/util/Rational;-><init>(II)V

    .line 160
    .line 161
    .line 162
    iput-object v2, v1, Lac1;->z:Landroid/util/Rational;

    .line 163
    .line 164
    :cond_4
    sget-object v0, Lkg1;->A:Lce;

    .line 165
    .line 166
    invoke-static {}, Llg1;->b()Ljava/util/concurrent/Executor;

    .line 167
    .line 168
    .line 169
    move-result-object v2

    .line 170
    invoke-virtual {p0, v0, v2}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 171
    .line 172
    .line 173
    move-result-object v0

    .line 174
    check-cast v0, Ljava/util/concurrent/Executor;

    .line 175
    .line 176
    const-string v2, "The IO executor can\'t be null"

    .line 177
    .line 178
    invoke-static {v0, v2}, Lsv3;->d(Ljava/lang/Object;Ljava/lang/String;)V

    .line 179
    .line 180
    .line 181
    sget-object v0, Lbc1;->Y:Lce;

    .line 182
    .line 183
    iget-object v2, p0, Li02;->W:Ljava/util/TreeMap;

    .line 184
    .line 185
    invoke-virtual {v2, v0}, Ljava/util/TreeMap;->containsKey(Ljava/lang/Object;)Z

    .line 186
    .line 187
    .line 188
    move-result v2

    .line 189
    if-eqz v2, :cond_7

    .line 190
    .line 191
    invoke-virtual {p0, v0}, Li02;->e(Lce;)Ljava/lang/Object;

    .line 192
    .line 193
    .line 194
    move-result-object v0

    .line 195
    check-cast v0, Ljava/lang/Integer;

    .line 196
    .line 197
    if-eqz v0, :cond_6

    .line 198
    .line 199
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 200
    .line 201
    .line 202
    move-result v2

    .line 203
    if-eqz v2, :cond_5

    .line 204
    .line 205
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 206
    .line 207
    .line 208
    move-result v2

    .line 209
    if-eq v2, v4, :cond_5

    .line 210
    .line 211
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 212
    .line 213
    .line 214
    move-result v2

    .line 215
    if-eq v2, v6, :cond_5

    .line 216
    .line 217
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 218
    .line 219
    .line 220
    move-result v2

    .line 221
    if-ne v2, v5, :cond_6

    .line 222
    .line 223
    :cond_5
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 224
    .line 225
    .line 226
    move-result v0

    .line 227
    if-ne v0, v6, :cond_7

    .line 228
    .line 229
    sget-object v0, Lbc1;->g0:Lce;

    .line 230
    .line 231
    invoke-virtual {p0, v0, v3}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 232
    .line 233
    .line 234
    move-result-object p0

    .line 235
    if-nez p0, :cond_7

    .line 236
    .line 237
    const-string p0, "A ScreenFlash instance is required for FLASH_MODE_SCREEN but was not found. If value from PreviewView.getScreenFlash() is set to ImageCapture.setScreenFlash(), ensure PreviewView.setScreenFlashWindow() is invoked first."

    .line 238
    .line 239
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 240
    .line 241
    .line 242
    return-object v3

    .line 243
    :cond_6
    const-string p0, "The flash mode is not allowed to set: "

    .line 244
    .line 245
    invoke-static {v0, p0}, Lp42;->k(Ljava/lang/Object;Ljava/lang/String;)V

    .line 246
    .line 247
    .line 248
    return-object v3

    .line 249
    :cond_7
    return-object v1
.end method

.method public final d()Ls42;
    .locals 1

    .line 1
    new-instance v0, Lu42;

    .line 2
    .line 3
    iget-object p0, p0, Lgb1;->X:Lcu1;

    .line 4
    .line 5
    invoke-static {p0}, Li02;->d(Lb50;)Li02;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-direct {v0, p0}, Lu42;-><init>(Li02;)V

    .line 10
    .line 11
    .line 12
    invoke-static {v0}, Lrc1;->D(Lrc1;)V

    .line 13
    .line 14
    .line 15
    new-instance p0, Ls42;

    .line 16
    .line 17
    invoke-direct {p0, v0}, Lk23;-><init>(Lm33;)V

    .line 18
    .line 19
    .line 20
    sget-object v0, Ls42;->D:Ljava/util/concurrent/ScheduledExecutorService;

    .line 21
    .line 22
    iput-object v0, p0, Ls42;->w:Ljava/util/concurrent/ScheduledExecutorService;

    .line 23
    .line 24
    return-object p0
.end method

.method public final h()Lm33;
    .locals 1

    .line 1
    iget-byte v0, p0, Lgb1;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lgb1;->X:Lcu1;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    new-instance v0, Lk53;

    .line 9
    .line 10
    invoke-static {p0}, Li02;->d(Lb50;)Li02;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    invoke-direct {v0, p0}, Lk53;-><init>(Li02;)V

    .line 15
    .line 16
    .line 17
    return-object v0

    .line 18
    :pswitch_0
    new-instance v0, Lu42;

    .line 19
    .line 20
    invoke-static {p0}, Li02;->d(Lb50;)Li02;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    invoke-direct {v0, p0}, Lu42;-><init>(Li02;)V

    .line 25
    .line 26
    .line 27
    return-object v0

    .line 28
    :pswitch_1
    new-instance v0, Lbc1;

    .line 29
    .line 30
    invoke-static {p0}, Li02;->d(Lb50;)Li02;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    invoke-direct {v0, p0}, Lbc1;-><init>(Li02;)V

    .line 35
    .line 36
    .line 37
    return-object v0

    .line 38
    :pswitch_2
    new-instance v0, Lnb1;

    .line 39
    .line 40
    invoke-static {p0}, Li02;->d(Lb50;)Li02;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    invoke-direct {v0, p0}, Lnb1;-><init>(Li02;)V

    .line 45
    .line 46
    .line 47
    return-object v0

    .line 48
    nop

    .line 49
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
