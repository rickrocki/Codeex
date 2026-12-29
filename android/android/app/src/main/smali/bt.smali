.class public final Lbt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ldt;
.implements Le23;


# instance fields
.field public final W:Lxt;

.field public final X:Lou0;

.field public final Y:Lev;

.field public final Z:Lqr;

.field public final a0:Lpq;

.field public final b0:Lhu0;

.field public final c0:Lvu;

.field public final d0:Ldm0;

.field public final e0:Lup2;

.field public final f0:Lzf1;

.field public final g0:Ljava/lang/Object;

.field public final h0:Ljava/util/LinkedHashMap;

.field public final i0:Ljava/util/Set;

.field public final j0:Lxt2;

.field public final k0:Lxt2;

.field public final l0:Ljava/util/List;


# direct methods
.method public constructor <init>(Lxt;Lou0;Lev;Lqr;Law1;Lpq;Lhu0;Lvu;Ldm0;Lup2;Lzf1;Ltk2;Lav;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    invoke-virtual {p10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    invoke-virtual {p11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    .line 33
    .line 34
    invoke-virtual {p12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    invoke-virtual {p13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 41
    .line 42
    .line 43
    iput-object p1, p0, Lbt;->W:Lxt;

    .line 44
    .line 45
    iput-object p2, p0, Lbt;->X:Lou0;

    .line 46
    .line 47
    iput-object p3, p0, Lbt;->Y:Lev;

    .line 48
    .line 49
    iput-object p4, p0, Lbt;->Z:Lqr;

    .line 50
    .line 51
    iput-object p6, p0, Lbt;->a0:Lpq;

    .line 52
    .line 53
    iput-object p7, p0, Lbt;->b0:Lhu0;

    .line 54
    .line 55
    iput-object p8, p0, Lbt;->c0:Lvu;

    .line 56
    .line 57
    iput-object p9, p0, Lbt;->d0:Ldm0;

    .line 58
    .line 59
    iput-object p10, p0, Lbt;->e0:Lup2;

    .line 60
    .line 61
    iput-object p11, p0, Lbt;->f0:Lzf1;

    .line 62
    .line 63
    new-instance p2, Ljava/lang/Object;

    .line 64
    .line 65
    invoke-direct {p2}, Ljava/lang/Object;-><init>()V

    .line 66
    .line 67
    .line 68
    iput-object p2, p0, Lbt;->g0:Ljava/lang/Object;

    .line 69
    .line 70
    new-instance p2, Ljava/util/LinkedHashMap;

    .line 71
    .line 72
    invoke-direct {p2}, Ljava/util/LinkedHashMap;-><init>()V

    .line 73
    .line 74
    .line 75
    iput-object p2, p0, Lbt;->h0:Ljava/util/LinkedHashMap;

    .line 76
    .line 77
    iget-object p1, p1, Lxt;->b:Lot;

    .line 78
    .line 79
    sget-object p2, Landroid/hardware/camera2/CameraCharacteristics;->INFO_SUPPORTED_HARDWARE_LEVEL:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 80
    .line 81
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 82
    .line 83
    .line 84
    const/4 p3, -0x1

    .line 85
    invoke-static {p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 86
    .line 87
    .line 88
    move-result-object p3

    .line 89
    check-cast p1, Lio;

    .line 90
    .line 91
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 92
    .line 93
    .line 94
    invoke-virtual {p1, p2}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 95
    .line 96
    .line 97
    move-result-object p2

    .line 98
    if-eqz p2, :cond_0

    .line 99
    .line 100
    move-object p3, p2

    .line 101
    :cond_0
    check-cast p3, Ljava/lang/Integer;

    .line 102
    .line 103
    const/4 p2, 0x2

    .line 104
    invoke-virtual {p3}, Ljava/lang/Integer;->intValue()I

    .line 105
    .line 106
    .line 107
    move-result p4

    .line 108
    const/4 p5, 0x1

    .line 109
    if-ne p4, p2, :cond_1

    .line 110
    .line 111
    const-string p2, "INFO_SUPPORTED_HARDWARE_LEVEL_LEGACY"

    .line 112
    .line 113
    goto :goto_0

    .line 114
    :cond_1
    const/4 p2, 0x4

    .line 115
    invoke-virtual {p3}, Ljava/lang/Integer;->intValue()I

    .line 116
    .line 117
    .line 118
    move-result p4

    .line 119
    if-ne p4, p2, :cond_2

    .line 120
    .line 121
    const-string p2, "INFO_SUPPORTED_HARDWARE_LEVEL_EXTERNAL"

    .line 122
    .line 123
    goto :goto_0

    .line 124
    :cond_2
    invoke-virtual {p3}, Ljava/lang/Integer;->intValue()I

    .line 125
    .line 126
    .line 127
    move-result p2

    .line 128
    if-nez p2, :cond_3

    .line 129
    .line 130
    const-string p2, "INFO_SUPPORTED_HARDWARE_LEVEL_LIMITED"

    .line 131
    .line 132
    goto :goto_0

    .line 133
    :cond_3
    invoke-virtual {p3}, Ljava/lang/Integer;->intValue()I

    .line 134
    .line 135
    .line 136
    move-result p2

    .line 137
    if-ne p2, p5, :cond_4

    .line 138
    .line 139
    const-string p2, "INFO_SUPPORTED_HARDWARE_LEVEL_FULL"

    .line 140
    .line 141
    goto :goto_0

    .line 142
    :cond_4
    const/4 p2, 0x3

    .line 143
    invoke-virtual {p3}, Ljava/lang/Integer;->intValue()I

    .line 144
    .line 145
    .line 146
    move-result p4

    .line 147
    if-ne p4, p2, :cond_5

    .line 148
    .line 149
    const-string p2, "INFO_SUPPORTED_HARDWARE_LEVEL_3"

    .line 150
    .line 151
    goto :goto_0

    .line 152
    :cond_5
    new-instance p2, Ljava/lang/StringBuilder;

    .line 153
    .line 154
    const-string p4, "Unknown value: "

    .line 155
    .line 156
    invoke-direct {p2, p4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 157
    .line 158
    .line 159
    invoke-virtual {p2, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 160
    .line 161
    .line 162
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 163
    .line 164
    .line 165
    move-result-object p2

    .line 166
    :goto_0
    invoke-static {}, Lzi3;->h()Z

    .line 167
    .line 168
    .line 169
    move-result p3

    .line 170
    const-string p4, "CXCP"

    .line 171
    .line 172
    if-eqz p3, :cond_6

    .line 173
    .line 174
    const-string p3, "Device Level: "

    .line 175
    .line 176
    invoke-virtual {p3, p2}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 177
    .line 178
    .line 179
    move-result-object p2

    .line 180
    invoke-static {p4, p2}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 181
    .line 182
    .line 183
    :cond_6
    const-class p2, Landroidx/camera/camera2/compat/quirk/ExcludePhysicalCameraIdQuirk;

    .line 184
    .line 185
    invoke-static {}, Lxe0;->a()Lf82;

    .line 186
    .line 187
    .line 188
    move-result-object p3

    .line 189
    invoke-virtual {p3, p2}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 190
    .line 191
    .line 192
    move-result-object p2

    .line 193
    check-cast p2, Landroidx/camera/camera2/compat/quirk/ExcludePhysicalCameraIdQuirk;

    .line 194
    .line 195
    if-eqz p2, :cond_7

    .line 196
    .line 197
    iget-object p2, p2, Landroidx/camera/camera2/compat/quirk/ExcludePhysicalCameraIdQuirk;->a:Ljava/util/Set;

    .line 198
    .line 199
    if-nez p2, :cond_8

    .line 200
    .line 201
    :cond_7
    sget-object p2, Lyk0;->W:Lyk0;

    .line 202
    .line 203
    :cond_8
    iget-object p3, p1, Lio;->g0:Lkotlin/Lazy;

    .line 204
    .line 205
    invoke-interface {p3}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 206
    .line 207
    .line 208
    move-result-object p3

    .line 209
    check-cast p3, Ljava/util/Set;

    .line 210
    .line 211
    new-instance p6, Ljava/util/ArrayList;

    .line 212
    .line 213
    invoke-direct {p6}, Ljava/util/ArrayList;-><init>()V

    .line 214
    .line 215
    .line 216
    invoke-interface {p3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 217
    .line 218
    .line 219
    move-result-object p3

    .line 220
    :cond_9
    :goto_1
    invoke-interface {p3}, Ljava/util/Iterator;->hasNext()Z

    .line 221
    .line 222
    .line 223
    move-result p7

    .line 224
    if-eqz p7, :cond_a

    .line 225
    .line 226
    invoke-interface {p3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 227
    .line 228
    .line 229
    move-result-object p7

    .line 230
    move-object p8, p7

    .line 231
    check-cast p8, Lws;

    .line 232
    .line 233
    iget-object p8, p8, Lws;->a:Ljava/lang/String;

    .line 234
    .line 235
    invoke-interface {p2, p8}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 236
    .line 237
    .line 238
    move-result p8

    .line 239
    if-nez p8, :cond_9

    .line 240
    .line 241
    invoke-virtual {p6, p7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 242
    .line 243
    .line 244
    goto :goto_1

    .line 245
    :cond_a
    new-instance p2, Ljava/util/ArrayList;

    .line 246
    .line 247
    invoke-direct {p2}, Ljava/util/ArrayList;-><init>()V

    .line 248
    .line 249
    .line 250
    invoke-virtual {p6}, Ljava/util/ArrayList;->size()I

    .line 251
    .line 252
    .line 253
    move-result p3

    .line 254
    const/4 p7, 0x0

    .line 255
    move p8, p7

    .line 256
    :cond_b
    :goto_2
    if-ge p8, p3, :cond_e

    .line 257
    .line 258
    invoke-virtual {p6, p8}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 259
    .line 260
    .line 261
    move-result-object p9

    .line 262
    add-int/lit8 p8, p8, 0x1

    .line 263
    .line 264
    check-cast p9, Lws;

    .line 265
    .line 266
    iget-object p9, p9, Lws;->a:Ljava/lang/String;

    .line 267
    .line 268
    invoke-virtual {p1, p9}, Lio;->h(Ljava/lang/String;)Lot;

    .line 269
    .line 270
    .line 271
    move-result-object p10

    .line 272
    invoke-static {p10}, Lex3;->b(Lot;)Z

    .line 273
    .line 274
    .line 275
    move-result p11

    .line 276
    if-nez p11, :cond_d

    .line 277
    .line 278
    invoke-static {p4}, Lzi3;->f(Ljava/lang/String;)Z

    .line 279
    .line 280
    .line 281
    move-result p10

    .line 282
    if-eqz p10, :cond_c

    .line 283
    .line 284
    invoke-static {p9}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 285
    .line 286
    .line 287
    move-result-object p9

    .line 288
    const-string p10, "Physical camera "

    .line 289
    .line 290
    const-string p11, " is filtered out because its capabilities do not contain REQUEST_AVAILABLE_CAPABILITIES_BACKWARD_COMPATIBLE."

    .line 291
    .line 292
    invoke-static {p10, p9, p11, p4}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 293
    .line 294
    .line 295
    :cond_c
    const/4 p9, 0x0

    .line 296
    goto :goto_3

    .line 297
    :cond_d
    new-instance p11, Lxt;

    .line 298
    .line 299
    new-instance p12, Lou0;

    .line 300
    .line 301
    invoke-direct {p12, p9}, Lou0;-><init>(Ljava/lang/String;)V

    .line 302
    .line 303
    .line 304
    invoke-direct {p11, p12, p10}, Lxt;-><init>(Lou0;Lot;)V

    .line 305
    .line 306
    .line 307
    new-instance p9, Lk22;

    .line 308
    .line 309
    iget-object p10, p0, Lbt;->f0:Lzf1;

    .line 310
    .line 311
    invoke-direct {p9, p11, p10, p0}, Lk22;-><init>(Lxt;Lzf1;Lbt;)V

    .line 312
    .line 313
    .line 314
    :goto_3
    if-eqz p9, :cond_b

    .line 315
    .line 316
    invoke-virtual {p2, p9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 317
    .line 318
    .line 319
    goto :goto_2

    .line 320
    :cond_e
    invoke-static {p2}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 321
    .line 322
    .line 323
    move-result-object p1

    .line 324
    iput-object p1, p0, Lbt;->i0:Ljava/util/Set;

    .line 325
    .line 326
    new-instance p1, Lat;

    .line 327
    .line 328
    invoke-direct {p1, p0, p7}, Lat;-><init>(Lbt;B)V

    .line 329
    .line 330
    .line 331
    new-instance p2, Lxt2;

    .line 332
    .line 333
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 334
    .line 335
    .line 336
    iput-object p2, p0, Lbt;->j0:Lxt2;

    .line 337
    .line 338
    new-instance p1, Lat;

    .line 339
    .line 340
    invoke-direct {p1, p0, p5}, Lat;-><init>(Lbt;B)V

    .line 341
    .line 342
    .line 343
    new-instance p2, Lxt2;

    .line 344
    .line 345
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 346
    .line 347
    .line 348
    iput-object p2, p0, Lbt;->k0:Lxt2;

    .line 349
    .line 350
    iget-object p1, p0, Lbt;->W:Lxt;

    .line 351
    .line 352
    iget-object p1, p1, Lxt;->b:Lot;

    .line 353
    .line 354
    invoke-static {p1}, Lej3;->a(Lot;)Ljava/util/List;

    .line 355
    .line 356
    .line 357
    move-result-object p1

    .line 358
    iput-object p1, p0, Lbt;->l0:Ljava/util/List;

    .line 359
    .line 360
    return-void
.end method


# virtual methods
.method public final B()Ljava/util/Set;
    .locals 0

    .line 1
    iget-object p0, p0, Lbt;->i0:Ljava/util/Set;

    .line 2
    .line 3
    return-object p0
.end method

.method public final B0()Ljava/util/Set;
    .locals 4

    .line 1
    iget-object p0, p0, Lbt;->W:Lxt;

    .line 2
    .line 3
    iget-object p0, p0, Lxt;->b:Lot;

    .line 4
    .line 5
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->REQUEST_AVAILABLE_CAPABILITIES:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    check-cast p0, Lio;

    .line 11
    .line 12
    invoke-virtual {p0, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, [I

    .line 17
    .line 18
    if-eqz p0, :cond_2

    .line 19
    .line 20
    array-length v0, p0

    .line 21
    if-eqz v0, :cond_2

    .line 22
    .line 23
    const/4 v1, 0x0

    .line 24
    const/4 v2, 0x1

    .line 25
    if-eq v0, v2, :cond_1

    .line 26
    .line 27
    new-instance v0, Ljava/util/LinkedHashSet;

    .line 28
    .line 29
    array-length v2, p0

    .line 30
    invoke-static {v2}, Lfp1;->d(I)I

    .line 31
    .line 32
    .line 33
    move-result v2

    .line 34
    invoke-direct {v0, v2}, Ljava/util/LinkedHashSet;-><init>(I)V

    .line 35
    .line 36
    .line 37
    array-length v2, p0

    .line 38
    :goto_0
    if-ge v1, v2, :cond_0

    .line 39
    .line 40
    aget v3, p0, v1

    .line 41
    .line 42
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 43
    .line 44
    .line 45
    move-result-object v3

    .line 46
    invoke-interface {v0, v3}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 47
    .line 48
    .line 49
    add-int/lit8 v1, v1, 0x1

    .line 50
    .line 51
    goto :goto_0

    .line 52
    :cond_0
    return-object v0

    .line 53
    :cond_1
    aget p0, p0, v1

    .line 54
    .line 55
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 56
    .line 57
    .line 58
    move-result-object p0

    .line 59
    invoke-static {p0}, Lwk2;->j(Ljava/lang/Object;)Ljava/util/Set;

    .line 60
    .line 61
    .line 62
    move-result-object p0

    .line 63
    return-object p0

    .line 64
    :cond_2
    sget-object p0, Lyk0;->W:Lyk0;

    .line 65
    .line 66
    return-object p0
.end method

.method public final E0()Ljava/util/Set;
    .locals 8

    .line 1
    iget-object p0, p0, Lbt;->e0:Lup2;

    .line 2
    .line 3
    iget-object v0, p0, Lup2;->g:Lcg2;

    .line 4
    .line 5
    iget-object p0, p0, Lup2;->f:Lxt2;

    .line 6
    .line 7
    invoke-virtual {v0}, Lcg2;->I()[Ljava/lang/Integer;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    const/4 v0, 0x0

    .line 14
    goto :goto_1

    .line 15
    :cond_0
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    check-cast v1, Ljava/util/Set;

    .line 20
    .line 21
    invoke-interface {v1}, Ljava/util/Set;->isEmpty()Z

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    if-nez v1, :cond_3

    .line 26
    .line 27
    new-instance v1, Ljava/util/ArrayList;

    .line 28
    .line 29
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 30
    .line 31
    .line 32
    array-length v2, v0

    .line 33
    const/4 v3, 0x0

    .line 34
    move v4, v3

    .line 35
    :goto_0
    if-ge v4, v2, :cond_2

    .line 36
    .line 37
    aget-object v5, v0, v4

    .line 38
    .line 39
    invoke-virtual {v5}, Ljava/lang/Number;->intValue()I

    .line 40
    .line 41
    .line 42
    move-result v6

    .line 43
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    move-result-object v7

    .line 47
    check-cast v7, Ljava/util/Set;

    .line 48
    .line 49
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 50
    .line 51
    .line 52
    move-result-object v6

    .line 53
    invoke-interface {v7, v6}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 54
    .line 55
    .line 56
    move-result v6

    .line 57
    if-nez v6, :cond_1

    .line 58
    .line 59
    invoke-virtual {v1, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 60
    .line 61
    .line 62
    :cond_1
    add-int/lit8 v4, v4, 0x1

    .line 63
    .line 64
    goto :goto_0

    .line 65
    :cond_2
    new-array p0, v3, [Ljava/lang/Integer;

    .line 66
    .line 67
    invoke-virtual {v1, p0}, Ljava/util/ArrayList;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 68
    .line 69
    .line 70
    move-result-object p0

    .line 71
    move-object v0, p0

    .line 72
    check-cast v0, [Ljava/lang/Integer;

    .line 73
    .line 74
    :cond_3
    :goto_1
    if-eqz v0, :cond_4

    .line 75
    .line 76
    invoke-static {v0}, Lbb;->F([Ljava/lang/Object;)Ljava/util/Set;

    .line 77
    .line 78
    .line 79
    move-result-object p0

    .line 80
    return-object p0

    .line 81
    :cond_4
    sget-object p0, Lyk0;->W:Lyk0;

    .line 82
    .line 83
    return-object p0
.end method

.method public final F0()Z
    .locals 1

    .line 1
    sget-object v0, Lot;->i:Lnt;

    .line 2
    .line 3
    iget-object p0, p0, Lbt;->W:Lxt;

    .line 4
    .line 5
    iget-object p0, p0, Lxt;->b:Lot;

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-static {p0}, Lnt;->e(Lot;)Z

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    return p0
.end method

.method public final G(Landroid/util/Range;)Ljava/util/List;
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    :try_start_0
    iget-object p0, p0, Lbt;->e0:Lup2;

    .line 3
    .line 4
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object p0, p0, Lup2;->g:Lcg2;

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    iget-object p0, p0, Lcg2;->X:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast p0, Landroid/hardware/camera2/params/StreamConfigurationMap;

    .line 15
    .line 16
    if-eqz p0, :cond_0

    .line 17
    .line 18
    invoke-virtual {p0, p1}, Landroid/hardware/camera2/params/StreamConfigurationMap;->getHighSpeedVideoSizesFor(Landroid/util/Range;)[Landroid/util/Size;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    goto :goto_0

    .line 23
    :cond_0
    move-object p0, v0

    .line 24
    :goto_0
    if-eqz p0, :cond_1

    .line 25
    .line 26
    invoke-static {p0}, Lbb;->E([Ljava/lang/Object;)Ljava/util/List;

    .line 27
    .line 28
    .line 29
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 30
    goto :goto_1

    .line 31
    :cond_1
    move-object p0, v0

    .line 32
    goto :goto_1

    .line 33
    :catchall_0
    move-exception p0

    .line 34
    new-instance p1, Lye2;

    .line 35
    .line 36
    invoke-direct {p1, p0}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 37
    .line 38
    .line 39
    move-object p0, p1

    .line 40
    :goto_1
    nop

    .line 41
    instance-of p1, p0, Lye2;

    .line 42
    .line 43
    if-nez p1, :cond_2

    .line 44
    .line 45
    move-object v0, p0

    .line 46
    :cond_2
    check-cast v0, Ljava/util/List;

    .line 47
    .line 48
    if-nez v0, :cond_3

    .line 49
    .line 50
    sget-object v0, Lvk0;->W:Lvk0;

    .line 51
    .line 52
    :cond_3
    return-object v0
.end method

.method public final G0(Lqq;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lbt;->a0:Lpq;

    .line 5
    .line 6
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    iget-object v0, p0, Lpq;->W:Ljava/util/LinkedHashMap;

    .line 10
    .line 11
    monitor-enter v0

    .line 12
    :try_start_0
    iget-object v1, p0, Lpq;->W:Ljava/util/LinkedHashMap;

    .line 13
    .line 14
    invoke-interface {v1, p1}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    iget-object p1, p0, Lpq;->W:Ljava/util/LinkedHashMap;

    .line 18
    .line 19
    invoke-static {p1}, Lfp1;->k(Ljava/util/LinkedHashMap;)Ljava/util/Map;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    iput-object p1, p0, Lpq;->Y:Ljava/util/Map;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 24
    .line 25
    monitor-exit v0

    .line 26
    return-void

    .line 27
    :catchall_0
    move-exception p0

    .line 28
    monitor-exit v0

    .line 29
    throw p0
.end method

.method public final H()Landroid/graphics/Rect;
    .locals 3

    .line 1
    iget-object p0, p0, Lbt;->W:Lxt;

    .line 2
    .line 3
    iget-object p0, p0, Lxt;->b:Lot;

    .line 4
    .line 5
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->SENSOR_INFO_ACTIVE_ARRAY_SIZE:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    check-cast p0, Lio;

    .line 11
    .line 12
    invoke-virtual {p0, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Landroid/graphics/Rect;

    .line 17
    .line 18
    const-string v0, "robolectric"

    .line 19
    .line 20
    sget-object v1, Landroid/os/Build;->FINGERPRINT:Ljava/lang/String;

    .line 21
    .line 22
    invoke-virtual {v0, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 23
    .line 24
    .line 25
    move-result v0

    .line 26
    if-eqz v0, :cond_0

    .line 27
    .line 28
    if-nez p0, :cond_0

    .line 29
    .line 30
    new-instance p0, Landroid/graphics/Rect;

    .line 31
    .line 32
    const/16 v0, 0xfa0

    .line 33
    .line 34
    const/16 v1, 0xbb8

    .line 35
    .line 36
    const/4 v2, 0x0

    .line 37
    invoke-direct {p0, v2, v2, v0, v1}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 38
    .line 39
    .line 40
    return-object p0

    .line 41
    :cond_0
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 42
    .line 43
    .line 44
    return-object p0
.end method

.method public final L()Z
    .locals 1

    .line 1
    sget-object v0, Lot;->i:Lnt;

    .line 2
    .line 3
    iget-object p0, p0, Lbt;->W:Lxt;

    .line 4
    .line 5
    iget-object p0, p0, Lxt;->b:Lot;

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-static {p0}, Lnt;->d(Lot;)Z

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    return p0
.end method

.method public final O()Lqn0;
    .locals 0

    .line 1
    iget-object p0, p0, Lbt;->Z:Lqr;

    .line 2
    .line 3
    iget-object p0, p0, Lqr;->b:Lnn0;

    .line 4
    .line 5
    iget-object p0, p0, Lnn0;->Y:Lqn0;

    .line 6
    .line 7
    return-object p0
.end method

.method public final P()Z
    .locals 1

    .line 1
    sget-object v0, Lot;->i:Lnt;

    .line 2
    .line 3
    iget-object p0, p0, Lbt;->W:Lxt;

    .line 4
    .line 5
    iget-object p0, p0, Lxt;->b:Lot;

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-static {p0}, Lnt;->a(Lot;)[I

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    const/16 v0, 0x9

    .line 18
    .line 19
    invoke-static {p0, v0}, Lbb;->e([II)Z

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    return p0
.end method

.method public final S(I)Les;
    .locals 4

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v1, 0x1f

    .line 4
    .line 5
    if-lt v0, v1, :cond_1

    .line 6
    .line 7
    invoke-virtual {p0}, Lbt;->j0()Ljava/util/Set;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    invoke-interface {v0, v1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    if-eqz v0, :cond_1

    .line 20
    .line 21
    iget-object v0, p0, Lbt;->g0:Ljava/lang/Object;

    .line 22
    .line 23
    monitor-enter v0

    .line 24
    :try_start_0
    iget-object v1, p0, Lbt;->h0:Ljava/util/LinkedHashMap;

    .line 25
    .line 26
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 27
    .line 28
    .line 29
    move-result-object v2

    .line 30
    invoke-virtual {v1, v2}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object v3

    .line 34
    if-nez v3, :cond_0

    .line 35
    .line 36
    new-instance v3, Les;

    .line 37
    .line 38
    iget-object p0, p0, Lbt;->W:Lxt;

    .line 39
    .line 40
    iget-object p0, p0, Lxt;->b:Lot;

    .line 41
    .line 42
    check-cast p0, Lio;

    .line 43
    .line 44
    invoke-virtual {p0, p1}, Lio;->g(I)Lfo;

    .line 45
    .line 46
    .line 47
    invoke-direct {v3}, Ljava/lang/Object;-><init>()V

    .line 48
    .line 49
    .line 50
    invoke-interface {v1, v2, v3}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    :cond_0
    check-cast v3, Les;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 54
    .line 55
    monitor-exit v0

    .line 56
    return-object v3

    .line 57
    :catchall_0
    move-exception p0

    .line 58
    monitor-exit v0

    .line 59
    throw p0

    .line 60
    :cond_1
    const/4 p0, 0x0

    .line 61
    return-object p0
.end method

.method public final W()I
    .locals 2

    .line 1
    iget-object p0, p0, Lbt;->W:Lxt;

    .line 2
    .line 3
    iget-object p0, p0, Lxt;->b:Lot;

    .line 4
    .line 5
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->LENS_FACING:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    check-cast p0, Lio;

    .line 11
    .line 12
    invoke-virtual {p0, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    check-cast p0, Ljava/lang/Number;

    .line 20
    .line 21
    invoke-virtual {p0}, Ljava/lang/Number;->intValue()I

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    if-eqz p0, :cond_2

    .line 26
    .line 27
    const/4 v0, 0x1

    .line 28
    if-eq p0, v0, :cond_1

    .line 29
    .line 30
    const/4 v0, 0x2

    .line 31
    if-eq p0, v0, :cond_1

    .line 32
    .line 33
    invoke-static {}, Lzi3;->j()Z

    .line 34
    .line 35
    .line 36
    move-result v0

    .line 37
    if-eqz v0, :cond_0

    .line 38
    .line 39
    new-instance v0, Ljava/lang/StringBuilder;

    .line 40
    .line 41
    const-string v1, "Unrecognized lens facing: "

    .line 42
    .line 43
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 44
    .line 45
    .line 46
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 47
    .line 48
    .line 49
    const-string p0, "!"

    .line 50
    .line 51
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 52
    .line 53
    .line 54
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    const-string v0, "CXCP"

    .line 59
    .line 60
    invoke-static {v0, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 61
    .line 62
    .line 63
    :cond_0
    const/4 p0, -0x1

    .line 64
    return p0

    .line 65
    :cond_1
    return v0

    .line 66
    :cond_2
    const/4 p0, 0x0

    .line 67
    return p0
.end method

.method public final X()Ljava/util/Set;
    .locals 1

    .line 1
    iget-object p0, p0, Lbt;->W:Lxt;

    .line 2
    .line 3
    iget-object p0, p0, Lxt;->b:Lot;

    .line 4
    .line 5
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->CONTROL_AE_AVAILABLE_TARGET_FPS_RANGES:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    check-cast p0, Lio;

    .line 11
    .line 12
    invoke-virtual {p0, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, [Landroid/util/Range;

    .line 17
    .line 18
    if-eqz p0, :cond_0

    .line 19
    .line 20
    invoke-static {p0}, Lbb;->F([Ljava/lang/Object;)Ljava/util/Set;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    return-object p0

    .line 25
    :cond_0
    sget-object p0, Lyk0;->W:Lyk0;

    .line 26
    .line 27
    return-object p0
.end method

.method public final Y()Landroidx/lifecycle/b;
    .locals 1

    .line 1
    invoke-virtual {p0}, Lbt;->q()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    iget-object p0, p0, Lbt;->Z:Lqr;

    .line 8
    .line 9
    iget-object p0, p0, Lqr;->c:Lly2;

    .line 10
    .line 11
    iget-object p0, p0, Lly2;->e0:Lbu1;

    .line 12
    .line 13
    return-object p0

    .line 14
    :cond_0
    new-instance p0, Lbu1;

    .line 15
    .line 16
    const/4 v0, 0x0

    .line 17
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    invoke-direct {p0, v0}, Landroidx/lifecycle/b;-><init>(Ljava/lang/Object;)V

    .line 22
    .line 23
    .line 24
    return-object p0
.end method

.method public final Z()Ljx2;
    .locals 2

    .line 1
    iget-object p0, p0, Lbt;->W:Lxt;

    .line 2
    .line 3
    iget-object p0, p0, Lxt;->b:Lot;

    .line 4
    .line 5
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->SENSOR_INFO_TIMESTAMP_SOURCE:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    check-cast p0, Lio;

    .line 11
    .line 12
    invoke-virtual {p0, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    check-cast p0, Ljava/lang/Number;

    .line 20
    .line 21
    invoke-virtual {p0}, Ljava/lang/Number;->intValue()I

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    sget-object v0, Ljx2;->W:Ljx2;

    .line 26
    .line 27
    if-eqz p0, :cond_1

    .line 28
    .line 29
    const/4 v1, 0x1

    .line 30
    if-eq p0, v1, :cond_0

    .line 31
    .line 32
    return-object v0

    .line 33
    :cond_0
    sget-object p0, Ljx2;->X:Ljx2;

    .line 34
    .line 35
    return-object p0

    .line 36
    :cond_1
    return-object v0
.end method

.method public final b0()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lbt;->j0:Lxt2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ljava/lang/Boolean;

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    if-eqz p0, :cond_0

    .line 14
    .line 15
    const-string p0, "androidx.camera.camera2.legacy"

    .line 16
    .line 17
    return-object p0

    .line 18
    :cond_0
    const-string p0, "androidx.camera.camera2"

    .line 19
    .line 20
    return-object p0
.end method

.method public final c(Ljava/lang/Class;)Ljava/lang/Object;
    .locals 1

    .line 1
    const-class v0, Lgo;

    .line 2
    .line 3
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    iget-object p0, p0, Lbt;->k0:Lxt2;

    .line 10
    .line 11
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    check-cast p0, Lgo;

    .line 16
    .line 17
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    return-object p0

    .line 21
    :cond_0
    const-class v0, Lxt;

    .line 22
    .line 23
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 24
    .line 25
    .line 26
    move-result v0

    .line 27
    iget-object p0, p0, Lbt;->W:Lxt;

    .line 28
    .line 29
    if-eqz v0, :cond_1

    .line 30
    .line 31
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    .line 33
    .line 34
    return-object p0

    .line 35
    :cond_1
    const-class v0, Lot;

    .line 36
    .line 37
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    move-result v0

    .line 41
    if-eqz v0, :cond_2

    .line 42
    .line 43
    iget-object p0, p0, Lxt;->b:Lot;

    .line 44
    .line 45
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 46
    .line 47
    .line 48
    return-object p0

    .line 49
    :cond_2
    iget-object p0, p0, Lxt;->b:Lot;

    .line 50
    .line 51
    check-cast p0, Lio;

    .line 52
    .line 53
    invoke-virtual {p0, p1}, Lio;->c(Ljava/lang/Class;)Ljava/lang/Object;

    .line 54
    .line 55
    .line 56
    move-result-object p0

    .line 57
    return-object p0
.end method

.method public final c0(I)Ljava/util/List;
    .locals 0

    .line 1
    iget-object p0, p0, Lbt;->e0:Lup2;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lup2;->a(I)[Landroid/util/Size;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    invoke-static {p0}, Lbb;->E([Ljava/lang/Object;)Ljava/util/List;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0

    .line 14
    :cond_0
    sget-object p0, Lvk0;->W:Lvk0;

    .line 15
    .line 16
    return-object p0
.end method

.method public final d()Ljava/util/Set;
    .locals 0

    .line 1
    iget-object p0, p0, Lbt;->W:Lxt;

    .line 2
    .line 3
    iget-object p0, p0, Lxt;->b:Lot;

    .line 4
    .line 5
    invoke-static {p0}, Lxz3;->a(Lot;)Lcg2;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    iget-object p0, p0, Lcg2;->X:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast p0, Lfj0;

    .line 12
    .line 13
    invoke-interface {p0}, Lfj0;->d()Ljava/util/Set;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public final d0(I)I
    .locals 2

    .line 1
    iget-object v0, p0, Lbt;->W:Lxt;

    .line 2
    .line 3
    iget-object v0, v0, Lxt;->b:Lot;

    .line 4
    .line 5
    sget-object v1, Landroid/hardware/camera2/CameraCharacteristics;->SENSOR_ORIENTATION:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 6
    .line 7
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    check-cast v0, Lio;

    .line 11
    .line 12
    invoke-virtual {v0, v1}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    check-cast v0, Ljava/lang/Number;

    .line 20
    .line 21
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 22
    .line 23
    .line 24
    move-result v0

    .line 25
    invoke-static {p1}, Lnx3;->b(I)I

    .line 26
    .line 27
    .line 28
    move-result p1

    .line 29
    invoke-virtual {p0}, Lbt;->W()I

    .line 30
    .line 31
    .line 32
    move-result p0

    .line 33
    const/4 v1, 0x1

    .line 34
    if-eq v1, p0, :cond_0

    .line 35
    .line 36
    const/4 v1, 0x0

    .line 37
    :cond_0
    invoke-static {p1, v0, v1}, Lnx3;->a(IIZ)I

    .line 38
    .line 39
    .line 40
    move-result p0

    .line 41
    return p0
.end method

.method public final e0()Z
    .locals 1

    .line 1
    sget-object v0, Lot;->i:Lnt;

    .line 2
    .line 3
    iget-object p0, p0, Lbt;->W:Lxt;

    .line 4
    .line 5
    iget-object p0, p0, Lxt;->b:Lot;

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-static {p0}, Lnt;->a(Lot;)[I

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    const/4 v0, 0x4

    .line 18
    invoke-static {p0, v0}, Lbb;->e([II)Z

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    if-eqz p0, :cond_0

    .line 23
    .line 24
    const-class p0, Landroidx/camera/camera2/compat/quirk/ZslDisablerQuirk;

    .line 25
    .line 26
    invoke-static {}, Lxe0;->a()Lf82;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    invoke-virtual {v0, p0}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    if-nez p0, :cond_0

    .line 35
    .line 36
    const/4 p0, 0x1

    .line 37
    return p0

    .line 38
    :cond_0
    const/4 p0, 0x0

    .line 39
    return p0
.end method

.method public final g0()Ljava/lang/Object;
    .locals 1

    .line 1
    iget-object p0, p0, Lbt;->W:Lxt;

    .line 2
    .line 3
    iget-object p0, p0, Lxt;->b:Lot;

    .line 4
    .line 5
    const-class v0, Landroid/hardware/camera2/CameraCharacteristics;

    .line 6
    .line 7
    check-cast p0, Lio;

    .line 8
    .line 9
    invoke-virtual {p0, v0}, Lio;->c(Ljava/lang/Class;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    check-cast p0, Landroid/hardware/camera2/CameraCharacteristics;

    .line 17
    .line 18
    return-object p0
.end method

.method public final h()Landroidx/lifecycle/b;
    .locals 0

    .line 1
    iget-object p0, p0, Lbt;->Y:Lev;

    .line 2
    .line 3
    iget-object p0, p0, Lev;->d:Lbu1;

    .line 4
    .line 5
    return-object p0
.end method

.method public final h0()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lbt;->W:Lxt;

    .line 2
    .line 3
    invoke-static {p0}, Ly04;->a(Lxt;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final j0()Ljava/util/Set;
    .locals 0

    .line 1
    iget-object p0, p0, Lbt;->W:Lxt;

    .line 2
    .line 3
    iget-object p0, p0, Lxt;->b:Lot;

    .line 4
    .line 5
    check-cast p0, Lio;

    .line 6
    .line 7
    iget-object p0, p0, Lio;->c0:Lkotlin/Lazy;

    .line 8
    .line 9
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    check-cast p0, Ljava/util/Set;

    .line 14
    .line 15
    return-object p0
.end method

.method public final k0(Ljava/util/List;)Z
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lbt;->e0()Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    const/4 v1, 0x0

    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    return v1

    .line 12
    :cond_0
    invoke-interface {p1}, Ljava/util/Collection;->isEmpty()Z

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    if-eqz v0, :cond_1

    .line 17
    .line 18
    return v1

    .line 19
    :cond_1
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    :cond_2
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 24
    .line 25
    .line 26
    move-result v0

    .line 27
    if-eqz v0, :cond_3

    .line 28
    .line 29
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    check-cast v0, Landroid/util/Size;

    .line 34
    .line 35
    iget-object v2, p0, Lbt;->l0:Ljava/util/List;

    .line 36
    .line 37
    invoke-interface {v2, v0}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    move-result v0

    .line 41
    if-eqz v0, :cond_2

    .line 42
    .line 43
    const/4 p0, 0x1

    .line 44
    return p0

    .line 45
    :cond_3
    return v1
.end method

.method public final l()I
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-virtual {p0, v0}, Lbt;->d0(I)I

    .line 3
    .line 4
    .line 5
    move-result p0

    .line 6
    return p0
.end method

.method public final n()Z
    .locals 2

    .line 1
    invoke-virtual {p0}, Lbt;->W()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x2

    .line 6
    if-eq v0, v1, :cond_1

    .line 7
    .line 8
    iget-object p0, p0, Lbt;->W:Lxt;

    .line 9
    .line 10
    iget-object p0, p0, Lxt;->b:Lot;

    .line 11
    .line 12
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->INFO_SUPPORTED_HARDWARE_LEVEL:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 13
    .line 14
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    check-cast p0, Lio;

    .line 18
    .line 19
    invoke-virtual {p0, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    check-cast p0, Ljava/lang/Integer;

    .line 24
    .line 25
    if-eqz p0, :cond_0

    .line 26
    .line 27
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 28
    .line 29
    .line 30
    move-result p0

    .line 31
    const/4 v0, 0x4

    .line 32
    if-eq p0, v0, :cond_1

    .line 33
    .line 34
    :cond_0
    const/4 p0, 0x0

    .line 35
    return p0

    .line 36
    :cond_1
    const/4 p0, 0x1

    .line 37
    return p0
.end method

.method public final p()Z
    .locals 1

    .line 1
    iget-object p0, p0, Lbt;->W:Lxt;

    .line 2
    .line 3
    iget-object p0, p0, Lxt;->b:Lot;

    .line 4
    .line 5
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->CONTROL_AVAILABLE_VIDEO_STABILIZATION_MODES:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    check-cast p0, Lio;

    .line 11
    .line 12
    invoke-virtual {p0, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, [I

    .line 17
    .line 18
    if-eqz p0, :cond_0

    .line 19
    .line 20
    const/4 v0, 0x1

    .line 21
    invoke-static {p0, v0}, Lbb;->e([II)Z

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    if-eqz p0, :cond_0

    .line 26
    .line 27
    return v0

    .line 28
    :cond_0
    const/4 p0, 0x0

    .line 29
    return p0
.end method

.method public final p0()Landroidx/lifecycle/b;
    .locals 0

    .line 1
    iget-object p0, p0, Lbt;->Z:Lqr;

    .line 2
    .line 3
    iget-object p0, p0, Lqr;->d:Llo1;

    .line 4
    .line 5
    iget-object p0, p0, Llo1;->e0:Lbu1;

    .line 6
    .line 7
    return-object p0
.end method

.method public final q()Z
    .locals 1

    .line 1
    sget-object v0, Lot;->i:Lnt;

    .line 2
    .line 3
    iget-object p0, p0, Lbt;->W:Lxt;

    .line 4
    .line 5
    iget-object p0, p0, Lxt;->b:Lot;

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-static {p0}, Lnt;->f(Lot;)Z

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    return p0
.end method

.method public final q0()Ldm0;
    .locals 0

    .line 1
    iget-object p0, p0, Lbt;->d0:Ldm0;

    .line 2
    .line 3
    return-object p0
.end method

.method public final r()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lbt;->X:Lou0;

    .line 2
    .line 3
    iget-object p0, p0, Lou0;->X:Ljava/lang/String;

    .line 4
    .line 5
    return-object p0
.end method

.method public final r0()Ljava/util/List;
    .locals 0

    .line 1
    iget-object p0, p0, Lbt;->e0:Lup2;

    .line 2
    .line 3
    iget-object p0, p0, Lup2;->g:Lcg2;

    .line 4
    .line 5
    iget-object p0, p0, Lcg2;->X:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p0, Landroid/hardware/camera2/params/StreamConfigurationMap;

    .line 8
    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p0}, Landroid/hardware/camera2/params/StreamConfigurationMap;->getHighSpeedVideoSizes()[Landroid/util/Size;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    goto :goto_0

    .line 16
    :cond_0
    const/4 p0, 0x0

    .line 17
    :goto_0
    if-eqz p0, :cond_1

    .line 18
    .line 19
    invoke-static {p0}, Lbb;->E([Ljava/lang/Object;)Ljava/util/List;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0

    .line 24
    :cond_1
    sget-object p0, Lvk0;->W:Lvk0;

    .line 25
    .line 26
    return-object p0
.end method

.method public final s()Landroidx/lifecycle/b;
    .locals 0

    .line 1
    iget-object p0, p0, Lbt;->Z:Lqr;

    .line 2
    .line 3
    iget-object p0, p0, Lqr;->c:Lly2;

    .line 4
    .line 5
    iget-object p0, p0, Lly2;->a0:Lbu1;

    .line 6
    .line 7
    return-object p0
.end method

.method public final t()Z
    .locals 2

    .line 1
    sget-object v0, Lot;->i:Lnt;

    .line 2
    .line 3
    iget-object v1, p0, Lbt;->W:Lxt;

    .line 4
    .line 5
    iget-object v1, v1, Lxt;->b:Lot;

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-static {v1}, Lnt;->a(Lot;)[I

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    const/16 v1, 0xb

    .line 18
    .line 19
    invoke-static {v0, v1}, Lbb;->e([II)Z

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    if-eqz v0, :cond_0

    .line 24
    .line 25
    iget-object p0, p0, Lbt;->i0:Ljava/util/Set;

    .line 26
    .line 27
    invoke-interface {p0}, Ljava/util/Collection;->isEmpty()Z

    .line 28
    .line 29
    .line 30
    move-result p0

    .line 31
    if-nez p0, :cond_0

    .line 32
    .line 33
    const/4 p0, 0x1

    .line 34
    return p0

    .line 35
    :cond_0
    const/4 p0, 0x0

    .line 36
    return p0
.end method

.method public final t0()Lf82;
    .locals 0

    .line 1
    iget-object p0, p0, Lbt;->c0:Lvu;

    .line 2
    .line 3
    invoke-virtual {p0}, Lvu;->a()Lf82;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "CameraInfoAdapter<"

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    iget-object p0, p0, Lbt;->X:Lou0;

    .line 9
    .line 10
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 11
    .line 12
    .line 13
    const-string p0, ".cameraId>"

    .line 14
    .line 15
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0
.end method

.method public final u(Lif0;Lb52;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lbt;->a0:Lpq;

    .line 5
    .line 6
    invoke-virtual {p0, p2, p1}, Lpq;->a(Lqq;Ljava/util/concurrent/Executor;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final u0(I)Ljava/util/List;
    .locals 0

    .line 1
    iget-object p0, p0, Lbt;->e0:Lup2;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lup2;->b(I)[Landroid/util/Size;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    invoke-static {p0}, Lbb;->E([Ljava/lang/Object;)Ljava/util/List;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0

    .line 14
    :cond_0
    sget-object p0, Lvk0;->W:Lvk0;

    .line 15
    .line 16
    return-object p0
.end method

.method public final v0()Landroidx/lifecycle/b;
    .locals 0

    .line 1
    iget-object p0, p0, Lbt;->Z:Lqr;

    .line 2
    .line 3
    iget-object p0, p0, Lqr;->a:Lfd3;

    .line 4
    .line 5
    iget-object p0, p0, Lfd3;->d0:Lxt2;

    .line 6
    .line 7
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    check-cast p0, Lbu1;

    .line 12
    .line 13
    return-object p0
.end method

.method public final w()Ljava/util/Set;
    .locals 0

    .line 1
    iget-object p0, p0, Lbt;->e0:Lup2;

    .line 2
    .line 3
    iget-object p0, p0, Lup2;->g:Lcg2;

    .line 4
    .line 5
    iget-object p0, p0, Lcg2;->X:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p0, Landroid/hardware/camera2/params/StreamConfigurationMap;

    .line 8
    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p0}, Landroid/hardware/camera2/params/StreamConfigurationMap;->getHighSpeedVideoFpsRanges()[Landroid/util/Range;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    goto :goto_0

    .line 16
    :cond_0
    const/4 p0, 0x0

    .line 17
    :goto_0
    if-eqz p0, :cond_1

    .line 18
    .line 19
    invoke-static {p0}, Lbb;->F([Ljava/lang/Object;)Ljava/util/Set;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0

    .line 24
    :cond_1
    sget-object p0, Lyk0;->W:Lyk0;

    .line 25
    .line 26
    return-object p0
.end method

.method public final x0()F
    .locals 2

    .line 1
    iget-object v0, p0, Lbt;->W:Lxt;

    .line 2
    .line 3
    iget-object v1, v0, Lxt;->b:Lot;

    .line 4
    .line 5
    iget-object p0, p0, Lbt;->f0:Lzf1;

    .line 6
    .line 7
    invoke-virtual {p0, v1}, Lzf1;->a(Lot;)Ljava/lang/Float;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    invoke-virtual {p0}, Ljava/lang/Float;->floatValue()F

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    return p0

    .line 18
    :cond_0
    invoke-static {}, Lzi3;->j()Z

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    if-eqz p0, :cond_1

    .line 23
    .line 24
    iget-object p0, v0, Lxt;->a:Lou0;

    .line 25
    .line 26
    iget-object p0, p0, Lou0;->X:Ljava/lang/String;

    .line 27
    .line 28
    invoke-static {p0}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    const-string v0, "Failed to calculate intrinsic zoom ratio for "

    .line 33
    .line 34
    invoke-virtual {v0, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    const-string v0, "CXCP"

    .line 39
    .line 40
    invoke-static {v0, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 41
    .line 42
    .line 43
    :cond_1
    const/high16 p0, 0x3f800000    # 1.0f

    .line 44
    .line 45
    return p0
.end method

.method public final y(Leu0;)Z
    .locals 13

    .line 1
    iget-object p0, p0, Lbt;->b0:Lhu0;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    iget-object v0, p1, Leu0;->d:Ljava/util/List;

    .line 7
    .line 8
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    iget-object v1, p0, Lhu0;->e0:Ljava/lang/Integer;

    .line 12
    .line 13
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    iget-object v6, p0, Lhu0;->a0:Lbd3;

    .line 18
    .line 19
    invoke-interface {v6}, Lbd3;->q()Landroid/graphics/Rect;

    .line 20
    .line 21
    .line 22
    move-result-object v2

    .line 23
    invoke-virtual {p0}, Lhu0;->e()Landroid/util/Rational;

    .line 24
    .line 25
    .line 26
    move-result-object v3

    .line 27
    iget-object v12, p0, Lhu0;->X:Lps1;

    .line 28
    .line 29
    const/4 v4, 0x2

    .line 30
    move-object v5, v12

    .line 31
    invoke-static/range {v0 .. v5}, Le14;->a(Ljava/util/List;ILandroid/graphics/Rect;Landroid/util/Rational;ILps1;)Ljava/util/List;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    iget-object v7, p1, Leu0;->c:Ljava/util/List;

    .line 36
    .line 37
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    iget-object v1, p0, Lhu0;->d0:Ljava/lang/Integer;

    .line 41
    .line 42
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 43
    .line 44
    .line 45
    move-result v8

    .line 46
    invoke-interface {v6}, Lbd3;->q()Landroid/graphics/Rect;

    .line 47
    .line 48
    .line 49
    move-result-object v9

    .line 50
    invoke-virtual {p0}, Lhu0;->e()Landroid/util/Rational;

    .line 51
    .line 52
    .line 53
    move-result-object v10

    .line 54
    const/4 v11, 0x1

    .line 55
    invoke-static/range {v7 .. v12}, Le14;->a(Ljava/util/List;ILandroid/graphics/Rect;Landroid/util/Rational;ILps1;)Ljava/util/List;

    .line 56
    .line 57
    .line 58
    move-result-object v1

    .line 59
    iget-object v7, p1, Leu0;->e:Ljava/util/List;

    .line 60
    .line 61
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 62
    .line 63
    .line 64
    iget-object p1, p0, Lhu0;->f0:Ljava/lang/Integer;

    .line 65
    .line 66
    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    .line 67
    .line 68
    .line 69
    move-result v8

    .line 70
    invoke-interface {v6}, Lbd3;->q()Landroid/graphics/Rect;

    .line 71
    .line 72
    .line 73
    move-result-object v9

    .line 74
    invoke-virtual {p0}, Lhu0;->e()Landroid/util/Rational;

    .line 75
    .line 76
    .line 77
    move-result-object v10

    .line 78
    const/4 v11, 0x4

    .line 79
    invoke-static/range {v7 .. v12}, Le14;->a(Ljava/util/List;ILandroid/graphics/Rect;Landroid/util/Rational;ILps1;)Ljava/util/List;

    .line 80
    .line 81
    .line 82
    move-result-object p0

    .line 83
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 84
    .line 85
    .line 86
    move-result p1

    .line 87
    if-eqz p1, :cond_0

    .line 88
    .line 89
    invoke-interface {v1}, Ljava/util/Collection;->isEmpty()Z

    .line 90
    .line 91
    .line 92
    move-result p1

    .line 93
    if-eqz p1, :cond_0

    .line 94
    .line 95
    invoke-interface {p0}, Ljava/util/Collection;->isEmpty()Z

    .line 96
    .line 97
    .line 98
    move-result p0

    .line 99
    if-eqz p0, :cond_0

    .line 100
    .line 101
    const/4 p0, 0x0

    .line 102
    return p0

    .line 103
    :cond_0
    const/4 p0, 0x1

    .line 104
    return p0
.end method

.method public final y0()I
    .locals 1

    .line 1
    invoke-virtual {p0}, Lbt;->q()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    sget-object v0, Lot;->i:Lnt;

    .line 8
    .line 9
    iget-object p0, p0, Lbt;->W:Lxt;

    .line 10
    .line 11
    iget-object p0, p0, Lxt;->b:Lot;

    .line 12
    .line 13
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-static {p0}, Lnt;->b(Lot;)I

    .line 17
    .line 18
    .line 19
    move-result p0

    .line 20
    return p0

    .line 21
    :cond_0
    const/4 p0, 0x0

    .line 22
    return p0
.end method
