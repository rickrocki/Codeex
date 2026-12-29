.class public final Lid3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lhd3;


# instance fields
.field public final a:Lot;

.field public final b:Lxt2;

.field public final c:Lkd3;

.field public d:Z

.field public e:Z

.field public final f:Z

.field public g:Lbh2;

.field public h:Lvd1;

.field public final i:Ljava/util/List;


# direct methods
.method public constructor <init>(Lxt;)V
    .locals 3

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iget-object p1, p1, Lxt;->b:Lot;

    .line 5
    .line 6
    iput-object p1, p0, Lid3;->a:Lot;

    .line 7
    .line 8
    new-instance v0, Lh32;

    .line 9
    .line 10
    const/16 v1, 0x13

    .line 11
    .line 12
    invoke-direct {v0, p0, v1}, Lh32;-><init>(Ljava/lang/Object;B)V

    .line 13
    .line 14
    .line 15
    new-instance v1, Lxt2;

    .line 16
    .line 17
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 18
    .line 19
    .line 20
    iput-object v1, p0, Lid3;->b:Lxt2;

    .line 21
    .line 22
    new-instance v0, Lkd3;

    .line 23
    .line 24
    new-instance v1, Lyt2;

    .line 25
    .line 26
    const/16 v2, 0xa

    .line 27
    .line 28
    invoke-direct {v1, v2}, Lyt2;-><init>(B)V

    .line 29
    .line 30
    .line 31
    const/4 v2, 0x3

    .line 32
    invoke-direct {v0, v2, v1}, Lza;-><init>(ILyt2;)V

    .line 33
    .line 34
    .line 35
    iput-object v0, p0, Lid3;->c:Lkd3;

    .line 36
    .line 37
    const-class v0, Landroidx/camera/camera2/compat/quirk/ZslDisablerQuirk;

    .line 38
    .line 39
    invoke-static {}, Lxe0;->a()Lf82;

    .line 40
    .line 41
    .line 42
    move-result-object v1

    .line 43
    invoke-virtual {v1, v0}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 44
    .line 45
    .line 46
    move-result-object v0

    .line 47
    if-eqz v0, :cond_0

    .line 48
    .line 49
    const/4 v0, 0x1

    .line 50
    goto :goto_0

    .line 51
    :cond_0
    const/4 v0, 0x0

    .line 52
    :goto_0
    iput-boolean v0, p0, Lid3;->f:Z

    .line 53
    .line 54
    invoke-static {p1}, Lej3;->a(Lot;)Ljava/util/List;

    .line 55
    .line 56
    .line 57
    move-result-object p1

    .line 58
    iput-object p1, p0, Lid3;->i:Ljava/util/List;

    .line 59
    .line 60
    return-void
.end method


# virtual methods
.method public final a()V
    .locals 0

    .line 1
    invoke-virtual {p0}, Lid3;->i()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public final b(Lhk2;)V
    .locals 10

    .line 1
    iget-object v0, p1, Lgk2;->b:Lhx;

    .line 2
    .line 3
    invoke-virtual {p0}, Lid3;->i()V

    .line 4
    .line 5
    .line 6
    iget-boolean v1, p0, Lid3;->d:Z

    .line 7
    .line 8
    const/4 v2, 0x1

    .line 9
    if-eqz v1, :cond_0

    .line 10
    .line 11
    iput v2, v0, Lhx;->X:I

    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    iget-boolean v1, p0, Lid3;->f:Z

    .line 15
    .line 16
    if-eqz v1, :cond_1

    .line 17
    .line 18
    iput v2, v0, Lhx;->X:I

    .line 19
    .line 20
    return-void

    .line 21
    :cond_1
    sget-object v1, Lot;->i:Lnt;

    .line 22
    .line 23
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 24
    .line 25
    .line 26
    iget-object v1, p0, Lid3;->a:Lot;

    .line 27
    .line 28
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    invoke-static {v1}, Lnt;->a(Lot;)[I

    .line 32
    .line 33
    .line 34
    move-result-object v1

    .line 35
    const/4 v3, 0x4

    .line 36
    invoke-static {v1, v3}, Lbb;->e([II)Z

    .line 37
    .line 38
    .line 39
    move-result v1

    .line 40
    const-string v3, "CXCP"

    .line 41
    .line 42
    if-nez v1, :cond_3

    .line 43
    .line 44
    invoke-static {}, Lzi3;->h()Z

    .line 45
    .line 46
    .line 47
    move-result p0

    .line 48
    if-eqz p0, :cond_2

    .line 49
    .line 50
    const-string p0, "ZslControlImpl: Private reprocessing isn\'t supported"

    .line 51
    .line 52
    invoke-static {v3, p0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 53
    .line 54
    .line 55
    :cond_2
    iput v2, v0, Lhx;->X:I

    .line 56
    .line 57
    return-void

    .line 58
    :cond_3
    iget-object v1, p0, Lid3;->i:Ljava/util/List;

    .line 59
    .line 60
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 61
    .line 62
    .line 63
    move-result-object v1

    .line 64
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 65
    .line 66
    .line 67
    move-result v2

    .line 68
    const/4 v4, 0x0

    .line 69
    if-nez v2, :cond_4

    .line 70
    .line 71
    move-object v2, v4

    .line 72
    goto :goto_0

    .line 73
    :cond_4
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 74
    .line 75
    .line 76
    move-result-object v2

    .line 77
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 78
    .line 79
    .line 80
    move-result v5

    .line 81
    if-eqz v5, :cond_7

    .line 82
    .line 83
    move-object v5, v2

    .line 84
    check-cast v5, Landroid/util/Size;

    .line 85
    .line 86
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 87
    .line 88
    .line 89
    invoke-virtual {v5}, Landroid/util/Size;->getWidth()I

    .line 90
    .line 91
    .line 92
    move-result v6

    .line 93
    invoke-virtual {v5}, Landroid/util/Size;->getHeight()I

    .line 94
    .line 95
    .line 96
    move-result v5

    .line 97
    mul-int/2addr v5, v6

    .line 98
    :cond_5
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 99
    .line 100
    .line 101
    move-result-object v6

    .line 102
    move-object v7, v6

    .line 103
    check-cast v7, Landroid/util/Size;

    .line 104
    .line 105
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 106
    .line 107
    .line 108
    invoke-virtual {v7}, Landroid/util/Size;->getWidth()I

    .line 109
    .line 110
    .line 111
    move-result v8

    .line 112
    invoke-virtual {v7}, Landroid/util/Size;->getHeight()I

    .line 113
    .line 114
    .line 115
    move-result v7

    .line 116
    mul-int/2addr v7, v8

    .line 117
    if-ge v5, v7, :cond_6

    .line 118
    .line 119
    move-object v2, v6

    .line 120
    move v5, v7

    .line 121
    :cond_6
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 122
    .line 123
    .line 124
    move-result v6

    .line 125
    if-nez v6, :cond_5

    .line 126
    .line 127
    :cond_7
    :goto_0
    check-cast v2, Landroid/util/Size;

    .line 128
    .line 129
    if-nez v2, :cond_8

    .line 130
    .line 131
    invoke-static {}, Lzi3;->j()Z

    .line 132
    .line 133
    .line 134
    move-result p0

    .line 135
    if-eqz p0, :cond_a

    .line 136
    .line 137
    const-string p0, "ZslControlImpl: Unable to find a supported size for ZSL"

    .line 138
    .line 139
    invoke-static {v3, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 140
    .line 141
    .line 142
    return-void

    .line 143
    :cond_8
    invoke-static {v3}, Lzi3;->f(Ljava/lang/String;)Z

    .line 144
    .line 145
    .line 146
    move-result v1

    .line 147
    if-eqz v1, :cond_9

    .line 148
    .line 149
    new-instance v1, Ljava/lang/StringBuilder;

    .line 150
    .line 151
    const-string v5, "ZslControlImpl: Selected ZSL size: "

    .line 152
    .line 153
    invoke-direct {v1, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 154
    .line 155
    .line 156
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 157
    .line 158
    .line 159
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 160
    .line 161
    .line 162
    move-result-object v1

    .line 163
    invoke-static {v3, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 164
    .line 165
    .line 166
    :cond_9
    iget-object v1, p0, Lid3;->b:Lxt2;

    .line 167
    .line 168
    invoke-virtual {v1}, Lxt2;->getValue()Ljava/lang/Object;

    .line 169
    .line 170
    .line 171
    move-result-object v1

    .line 172
    check-cast v1, Landroid/hardware/camera2/params/StreamConfigurationMap;

    .line 173
    .line 174
    const/16 v5, 0x22

    .line 175
    .line 176
    invoke-virtual {v1, v5}, Landroid/hardware/camera2/params/StreamConfigurationMap;->getValidOutputFormatsForInput(I)[I

    .line 177
    .line 178
    .line 179
    move-result-object v1

    .line 180
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 181
    .line 182
    .line 183
    const/16 v6, 0x100

    .line 184
    .line 185
    invoke-static {v1, v6}, Lbb;->e([II)Z

    .line 186
    .line 187
    .line 188
    move-result v1

    .line 189
    if-nez v1, :cond_b

    .line 190
    .line 191
    invoke-static {}, Lzi3;->j()Z

    .line 192
    .line 193
    .line 194
    move-result p0

    .line 195
    if-eqz p0, :cond_a

    .line 196
    .line 197
    const-string p0, "ZslControlImpl: JPEG isn\'t valid output for ZSL format"

    .line 198
    .line 199
    invoke-static {v3, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 200
    .line 201
    .line 202
    :cond_a
    return-void

    .line 203
    :cond_b
    new-instance v1, Lgs1;

    .line 204
    .line 205
    invoke-virtual {v2}, Landroid/util/Size;->getWidth()I

    .line 206
    .line 207
    .line 208
    move-result v3

    .line 209
    invoke-virtual {v2}, Landroid/util/Size;->getHeight()I

    .line 210
    .line 211
    .line 212
    move-result v2

    .line 213
    const/16 v6, 0x9

    .line 214
    .line 215
    invoke-direct {v1, v3, v2, v5, v6}, Lgs1;-><init>(IIII)V

    .line 216
    .line 217
    .line 218
    iget-object v2, v1, Lgs1;->X:Lrq;

    .line 219
    .line 220
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 221
    .line 222
    .line 223
    new-instance v3, Lbh2;

    .line 224
    .line 225
    invoke-direct {v3, v1}, Lbh2;-><init>(Lid1;)V

    .line 226
    .line 227
    .line 228
    new-instance v6, Lri2;

    .line 229
    .line 230
    invoke-direct {v6, p0}, Lri2;-><init>(Ljava/lang/Object;)V

    .line 231
    .line 232
    .line 233
    invoke-static {}, Llg1;->b()Ljava/util/concurrent/Executor;

    .line 234
    .line 235
    .line 236
    move-result-object v7

    .line 237
    invoke-virtual {v1, v6, v7}, Lgs1;->u(Lhd1;Ljava/util/concurrent/Executor;)V

    .line 238
    .line 239
    .line 240
    new-instance v1, Lvd1;

    .line 241
    .line 242
    invoke-virtual {v3}, Lbh2;->getSurface()Landroid/view/Surface;

    .line 243
    .line 244
    .line 245
    move-result-object v6

    .line 246
    if-eqz v6, :cond_d

    .line 247
    .line 248
    new-instance v7, Landroid/util/Size;

    .line 249
    .line 250
    invoke-virtual {v3}, Lbh2;->b()I

    .line 251
    .line 252
    .line 253
    move-result v8

    .line 254
    invoke-virtual {v3}, Lbh2;->a()I

    .line 255
    .line 256
    .line 257
    move-result v9

    .line 258
    invoke-direct {v7, v8, v9}, Landroid/util/Size;-><init>(II)V

    .line 259
    .line 260
    .line 261
    invoke-direct {v1, v6, v7, v5}, Lvd1;-><init>(Landroid/view/Surface;Landroid/util/Size;I)V

    .line 262
    .line 263
    .line 264
    iget-object v5, v1, Lzc0;->e:Lfn;

    .line 265
    .line 266
    invoke-static {v5}, Lxf2;->f(Lom1;)Lom1;

    .line 267
    .line 268
    .line 269
    move-result-object v5

    .line 270
    new-instance v6, Lox;

    .line 271
    .line 272
    const/4 v7, 0x3

    .line 273
    invoke-direct {v6, v3, v7}, Lox;-><init>(Lbh2;B)V

    .line 274
    .line 275
    .line 276
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 277
    .line 278
    .line 279
    move-result-object v7

    .line 280
    invoke-interface {v5, v6, v7}, Lom1;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 281
    .line 282
    .line 283
    sget-object v5, Lzi0;->d:Lzi0;

    .line 284
    .line 285
    const/4 v6, -0x1

    .line 286
    invoke-virtual {p1, v1, v5, v4, v6}, Lhk2;->a(Lzc0;Lzi0;Ljava/lang/String;I)V

    .line 287
    .line 288
    .line 289
    invoke-virtual {v0, v2}, Lhx;->c(Lqq;)V

    .line 290
    .line 291
    .line 292
    iget-object v0, p1, Lgk2;->e:Ljava/util/ArrayList;

    .line 293
    .line 294
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 295
    .line 296
    .line 297
    move-result v4

    .line 298
    if-nez v4, :cond_c

    .line 299
    .line 300
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 301
    .line 302
    .line 303
    :cond_c
    new-instance v0, Landroid/hardware/camera2/params/InputConfiguration;

    .line 304
    .line 305
    invoke-virtual {v3}, Lbh2;->b()I

    .line 306
    .line 307
    .line 308
    move-result v2

    .line 309
    invoke-virtual {v3}, Lbh2;->a()I

    .line 310
    .line 311
    .line 312
    move-result v4

    .line 313
    invoke-virtual {v3}, Lbh2;->g()I

    .line 314
    .line 315
    .line 316
    move-result v5

    .line 317
    invoke-direct {v0, v2, v4, v5}, Landroid/hardware/camera2/params/InputConfiguration;-><init>(III)V

    .line 318
    .line 319
    .line 320
    iput-object v0, p1, Lgk2;->g:Landroid/hardware/camera2/params/InputConfiguration;

    .line 321
    .line 322
    iput-object v3, p0, Lid3;->g:Lbh2;

    .line 323
    .line 324
    iput-object v1, p0, Lid3;->h:Lvd1;

    .line 325
    .line 326
    return-void

    .line 327
    :cond_d
    const-string p0, "Required value was null."

    .line 328
    .line 329
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 330
    .line 331
    .line 332
    return-void
.end method

.method public final c()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lid3;->d:Z

    .line 2
    .line 3
    return p0
.end method

.method public final d()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lid3;->e:Z

    .line 2
    .line 3
    return p0
.end method

.method public final e(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lid3;->e:Z

    .line 2
    .line 3
    return-void
.end method

.method public final f(Z)V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lid3;->d:Z

    .line 2
    .line 3
    if-eq v0, p1, :cond_0

    .line 4
    .line 5
    if-eqz p1, :cond_0

    .line 6
    .line 7
    :goto_0
    iget-object v0, p0, Lid3;->c:Lkd3;

    .line 8
    .line 9
    invoke-virtual {v0}, Lza;->c()Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-nez v1, :cond_0

    .line 14
    .line 15
    invoke-virtual {v0}, Lza;->a()Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    check-cast v0, Lcd1;

    .line 20
    .line 21
    invoke-interface {v0}, Lqd1;->close()V

    .line 22
    .line 23
    .line 24
    goto :goto_0

    .line 25
    :cond_0
    iput-boolean p1, p0, Lid3;->d:Z

    .line 26
    .line 27
    return-void
.end method

.method public final g()Lcd1;
    .locals 1

    .line 1
    :try_start_0
    iget-object p0, p0, Lid3;->c:Lkd3;

    .line 2
    .line 3
    invoke-virtual {p0}, Lza;->a()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcd1;
    :try_end_0
    .catch Ljava/util/NoSuchElementException; {:try_start_0 .. :try_end_0} :catch_0

    .line 8
    .line 9
    return-object p0

    .line 10
    :catch_0
    invoke-static {}, Lzi3;->j()Z

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    if-eqz p0, :cond_0

    .line 15
    .line 16
    const-string p0, "ZslControlImpl#dequeueImageFromBuffer: No such element"

    .line 17
    .line 18
    const-string v0, "CXCP"

    .line 19
    .line 20
    invoke-static {v0, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 21
    .line 22
    .line 23
    :cond_0
    const/4 p0, 0x0

    .line 24
    return-object p0
.end method

.method public final h(Lzc0;Llk2;)Z
    .locals 1

    .line 1
    iget-object p0, p1, Lzc0;->h:Landroid/util/Size;

    .line 2
    .line 3
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    iget-object p2, p2, Llk2;->i:Landroid/hardware/camera2/params/InputConfiguration;

    .line 7
    .line 8
    if-eqz p2, :cond_0

    .line 9
    .line 10
    iget p1, p1, Lzc0;->i:I

    .line 11
    .line 12
    invoke-virtual {p2}, Landroid/hardware/camera2/params/InputConfiguration;->getFormat()I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    if-ne p1, v0, :cond_0

    .line 17
    .line 18
    invoke-virtual {p0}, Landroid/util/Size;->getWidth()I

    .line 19
    .line 20
    .line 21
    move-result p1

    .line 22
    invoke-virtual {p2}, Landroid/hardware/camera2/params/InputConfiguration;->getWidth()I

    .line 23
    .line 24
    .line 25
    move-result v0

    .line 26
    if-ne p1, v0, :cond_0

    .line 27
    .line 28
    invoke-virtual {p0}, Landroid/util/Size;->getHeight()I

    .line 29
    .line 30
    .line 31
    move-result p0

    .line 32
    invoke-virtual {p2}, Landroid/hardware/camera2/params/InputConfiguration;->getHeight()I

    .line 33
    .line 34
    .line 35
    move-result p1

    .line 36
    if-ne p0, p1, :cond_0

    .line 37
    .line 38
    const/4 p0, 0x1

    .line 39
    return p0

    .line 40
    :cond_0
    const/4 p0, 0x0

    .line 41
    return p0
.end method

.method public final i()V
    .locals 6

    .line 1
    iget-object v0, p0, Lid3;->h:Lvd1;

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    iget-object v1, p0, Lid3;->g:Lbh2;

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-eqz v1, :cond_0

    .line 9
    .line 10
    iget-object v3, v0, Lzc0;->e:Lfn;

    .line 11
    .line 12
    invoke-static {v3}, Lxf2;->f(Lom1;)Lom1;

    .line 13
    .line 14
    .line 15
    move-result-object v3

    .line 16
    new-instance v4, Lox;

    .line 17
    .line 18
    const/4 v5, 0x4

    .line 19
    invoke-direct {v4, v1, v5}, Lox;-><init>(Lbh2;B)V

    .line 20
    .line 21
    .line 22
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 23
    .line 24
    .line 25
    move-result-object v5

    .line 26
    invoke-interface {v3, v4, v5}, Lom1;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 27
    .line 28
    .line 29
    invoke-virtual {v1}, Lbh2;->i()V

    .line 30
    .line 31
    .line 32
    iput-object v2, p0, Lid3;->g:Lbh2;

    .line 33
    .line 34
    :cond_0
    invoke-virtual {v0}, Lzc0;->a()V

    .line 35
    .line 36
    .line 37
    iput-object v2, p0, Lid3;->h:Lvd1;

    .line 38
    .line 39
    :cond_1
    :goto_0
    iget-object v0, p0, Lid3;->c:Lkd3;

    .line 40
    .line 41
    invoke-virtual {v0}, Lza;->c()Z

    .line 42
    .line 43
    .line 44
    move-result v1

    .line 45
    if-nez v1, :cond_2

    .line 46
    .line 47
    invoke-virtual {v0}, Lza;->a()Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    move-result-object v0

    .line 51
    check-cast v0, Lcd1;

    .line 52
    .line 53
    invoke-interface {v0}, Lqd1;->close()V

    .line 54
    .line 55
    .line 56
    goto :goto_0

    .line 57
    :cond_2
    return-void
.end method
