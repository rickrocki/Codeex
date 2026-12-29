.class public final Lk5;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lbz;


# instance fields
.field public final a:Lbx2;

.field public final b:Ljs;

.field public final c:Laq2;

.field public final d:Lzp;

.field public final e:Lnq2;


# direct methods
.method public constructor <init>(Lbx2;Ljs;Laq2;Lzp;Lnq2;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lk5;->a:Lbx2;

    .line 14
    .line 15
    iput-object p2, p0, Lk5;->b:Ljs;

    .line 16
    .line 17
    iput-object p3, p0, Lk5;->c:Laq2;

    .line 18
    .line 19
    iput-object p4, p0, Lk5;->d:Lzp;

    .line 20
    .line 21
    iput-object p5, p0, Lk5;->e:Lnq2;

    .line 22
    .line 23
    return-void
.end method


# virtual methods
.method public final a(Lzr;Ljava/util/Map;Lhz;)Laz;
    .locals 14

    .line 1
    move-object/from16 v4, p3

    .line 2
    .line 3
    sget-object v10, Lgw1;->Z:Lgw1;

    .line 4
    .line 5
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    iget-object v1, p0, Lk5;->b:Ljs;

    .line 9
    .line 10
    iget-object v2, v1, Ljs;->e:Lwv;

    .line 11
    .line 12
    iget-object v6, v1, Ljs;->g:Ljava/util/Map;

    .line 13
    .line 14
    iget v3, v1, Ljs;->h:I

    .line 15
    .line 16
    const/4 v5, 0x2

    .line 17
    const/4 v7, 0x0

    .line 18
    if-ne v3, v5, :cond_9

    .line 19
    .line 20
    sget-object v3, Lzt;->a:Lds1;

    .line 21
    .line 22
    invoke-interface {v6, v3}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v3

    .line 26
    instance-of v5, v3, Ljava/lang/Integer;

    .line 27
    .line 28
    if-eqz v5, :cond_0

    .line 29
    .line 30
    check-cast v3, Ljava/lang/Integer;

    .line 31
    .line 32
    goto :goto_0

    .line 33
    :cond_0
    move-object v3, v7

    .line 34
    :goto_0
    if-eqz v3, :cond_8

    .line 35
    .line 36
    invoke-virtual {v3}, Ljava/lang/Number;->intValue()I

    .line 37
    .line 38
    .line 39
    move-result v3

    .line 40
    iget-object v5, v1, Ljs;->d:Ljava/util/ArrayList;

    .line 41
    .line 42
    if-nez v5, :cond_7

    .line 43
    .line 44
    iget-object v5, p0, Lk5;->d:Lzp;

    .line 45
    .line 46
    invoke-interface {p1}, Lzr;->z()Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v8

    .line 50
    invoke-virtual {v5, v8}, Lzp;->a(Ljava/lang/String;)Lot;

    .line 51
    .line 52
    .line 53
    move-result-object v5

    .line 54
    check-cast v5, Lio;

    .line 55
    .line 56
    iget-object v8, v5, Lio;->c0:Lkotlin/Lazy;

    .line 57
    .line 58
    invoke-interface {v8}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    move-result-object v8

    .line 62
    check-cast v8, Ljava/util/Set;

    .line 63
    .line 64
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 65
    .line 66
    .line 67
    move-result-object v9

    .line 68
    invoke-interface {v8, v9}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 69
    .line 70
    .line 71
    move-result v9

    .line 72
    iget-object v11, p0, Lk5;->e:Lnq2;

    .line 73
    .line 74
    const-string v12, "CXCP"

    .line 75
    .line 76
    if-nez v9, :cond_1

    .line 77
    .line 78
    new-instance v9, Ljava/lang/StringBuilder;

    .line 79
    .line 80
    invoke-direct {v9}, Ljava/lang/StringBuilder;-><init>()V

    .line 81
    .line 82
    .line 83
    invoke-virtual {v9, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 84
    .line 85
    .line 86
    const-string v13, " does not support extension mode "

    .line 87
    .line 88
    invoke-virtual {v9, v13}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 89
    .line 90
    .line 91
    invoke-virtual {v9, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 92
    .line 93
    .line 94
    const-string v13, ". Supported extensions are "

    .line 95
    .line 96
    invoke-virtual {v9, v13}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 97
    .line 98
    .line 99
    invoke-virtual {v9, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 100
    .line 101
    .line 102
    invoke-virtual {v9}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 103
    .line 104
    .line 105
    move-result-object v8

    .line 106
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 107
    .line 108
    .line 109
    invoke-static {v12, v8}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 110
    .line 111
    .line 112
    :cond_1
    if-eqz v2, :cond_3

    .line 113
    .line 114
    invoke-virtual {v5, v3}, Lio;->g(I)Lfo;

    .line 115
    .line 116
    .line 117
    move-result-object v5

    .line 118
    iget-object v5, v5, Lfo;->c0:Lkotlin/Lazy;

    .line 119
    .line 120
    invoke-interface {v5}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 121
    .line 122
    .line 123
    move-result-object v5

    .line 124
    check-cast v5, Ljava/lang/Boolean;

    .line 125
    .line 126
    invoke-virtual {v5}, Ljava/lang/Boolean;->booleanValue()Z

    .line 127
    .line 128
    .line 129
    move-result v5

    .line 130
    if-nez v5, :cond_2

    .line 131
    .line 132
    new-instance v5, Ljava/lang/StringBuilder;

    .line 133
    .line 134
    invoke-direct {v5}, Ljava/lang/StringBuilder;-><init>()V

    .line 135
    .line 136
    .line 137
    invoke-virtual {v5, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 138
    .line 139
    .line 140
    const-string v8, " does not support Postview streams"

    .line 141
    .line 142
    invoke-virtual {v5, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 143
    .line 144
    .line 145
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 146
    .line 147
    .line 148
    move-result-object v5

    .line 149
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 150
    .line 151
    .line 152
    invoke-static {v12, v5}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 153
    .line 154
    .line 155
    :cond_2
    iget-object v2, v2, Lwv;->a:Ljava/util/List;

    .line 156
    .line 157
    invoke-interface {v2}, Ljava/util/List;->size()I

    .line 158
    .line 159
    .line 160
    move-result v2

    .line 161
    const/4 v5, 0x1

    .line 162
    if-eq v2, v5, :cond_3

    .line 163
    .line 164
    const-string p0, "Postview streams can only have one OutputStream.config object"

    .line 165
    .line 166
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 167
    .line 168
    .line 169
    return-object v7

    .line 170
    :cond_3
    iget-object v2, p0, Lk5;->c:Laq2;

    .line 171
    .line 172
    move-object/from16 v5, p2

    .line 173
    .line 174
    invoke-static {v1, v2, v5}, Lyx3;->b(Ljs;Laq2;Ljava/util/Map;)Ll02;

    .line 175
    .line 176
    .line 177
    move-result-object v11

    .line 178
    iget-object v2, v11, Ll02;->a:Ljava/util/ArrayList;

    .line 179
    .line 180
    iget-object v13, v11, Ll02;->b:Ljava/util/LinkedHashMap;

    .line 181
    .line 182
    invoke-virtual {v2}, Ljava/util/ArrayList;->isEmpty()Z

    .line 183
    .line 184
    .line 185
    move-result v5

    .line 186
    if-eqz v5, :cond_4

    .line 187
    .line 188
    new-instance p0, Ljava/lang/StringBuilder;

    .line 189
    .line 190
    const-string v0, "Failed to create OutputConfigurations for "

    .line 191
    .line 192
    invoke-direct {p0, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 193
    .line 194
    .line 195
    invoke-virtual {p0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 196
    .line 197
    .line 198
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 199
    .line 200
    .line 201
    move-result-object p0

    .line 202
    invoke-static {v12, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 203
    .line 204
    .line 205
    invoke-virtual {v4}, Lhz;->a()V

    .line 206
    .line 207
    .line 208
    return-object v10

    .line 209
    :cond_4
    invoke-interface {v13}, Ljava/util/Map;->isEmpty()Z

    .line 210
    .line 211
    .line 212
    move-result v5

    .line 213
    if-eqz v5, :cond_6

    .line 214
    .line 215
    new-instance v8, Lpp0;

    .line 216
    .line 217
    invoke-direct {v8, v4}, Lpp0;-><init>(Lhz;)V

    .line 218
    .line 219
    .line 220
    new-instance v5, Lop0;

    .line 221
    .line 222
    move v7, v3

    .line 223
    new-instance v3, Lwi;

    .line 224
    .line 225
    iget-object p0, p0, Lk5;->a:Lbx2;

    .line 226
    .line 227
    invoke-virtual {p0}, Lbx2;->a()Landroid/os/Handler;

    .line 228
    .line 229
    .line 230
    move-result-object p0

    .line 231
    invoke-direct {v3, p0}, Lwi;-><init>(Landroid/os/Handler;)V

    .line 232
    .line 233
    .line 234
    iget p0, v1, Ljs;->f:I

    .line 235
    .line 236
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 237
    .line 238
    .line 239
    move-result-object v7

    .line 240
    iget-object v9, v11, Ll02;->c:Lc6;

    .line 241
    .line 242
    move-object v1, v5

    .line 243
    move v5, p0

    .line 244
    invoke-direct/range {v1 .. v9}, Lop0;-><init>(Ljava/util/ArrayList;Lwi;Lhz;ILjava/util/Map;Ljava/lang/Integer;Lpp0;Lc6;)V

    .line 245
    .line 246
    .line 247
    invoke-interface {p1, v1}, Lzr;->C0(Lop0;)Z

    .line 248
    .line 249
    .line 250
    move-result p0

    .line 251
    if-nez p0, :cond_5

    .line 252
    .line 253
    new-instance p0, Ljava/lang/StringBuilder;

    .line 254
    .line 255
    const-string v1, "Failed to create ExtensionCaptureSession from "

    .line 256
    .line 257
    invoke-direct {p0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 258
    .line 259
    .line 260
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 261
    .line 262
    .line 263
    const-string v0, " for "

    .line 264
    .line 265
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 266
    .line 267
    .line 268
    invoke-virtual {p0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 269
    .line 270
    .line 271
    const-string v0, "!"

    .line 272
    .line 273
    invoke-virtual {p0, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 274
    .line 275
    .line 276
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 277
    .line 278
    .line 279
    move-result-object p0

    .line 280
    invoke-static {v12, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 281
    .line 282
    .line 283
    invoke-virtual {v4}, Lhz;->a()V

    .line 284
    .line 285
    .line 286
    return-object v10

    .line 287
    :cond_5
    new-instance p0, Lzy;

    .line 288
    .line 289
    iget-object v0, v11, Ll02;->d:Ljava/util/LinkedHashMap;

    .line 290
    .line 291
    invoke-direct {p0, v13, v0}, Lzy;-><init>(Ljava/util/Map;Ljava/util/Map;)V

    .line 292
    .line 293
    .line 294
    return-object p0

    .line 295
    :cond_6
    const-string p0, "Deferred output is not supported for Extensions"

    .line 296
    .line 297
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 298
    .line 299
    .line 300
    return-object v7

    .line 301
    :cond_7
    const-string p0, "Reprocessing is not supported for Extensions"

    .line 302
    .line 303
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 304
    .line 305
    .line 306
    return-object v7

    .line 307
    :cond_8
    const-string p0, "The CameraPipeKeys.camera2ExtensionMode must be set in the sessionParameters of the CameraGraph.Config when creating an Extension CameraGraph."

    .line 308
    .line 309
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 310
    .line 311
    .line 312
    return-object v7

    .line 313
    :cond_9
    invoke-static {v3}, Lix3;->b(I)Ljava/lang/String;

    .line 314
    .line 315
    .line 316
    move-result-object p0

    .line 317
    const-string v0, "Unsupported session mode: "

    .line 318
    .line 319
    const-string v1, " for Extension CameraGraph"

    .line 320
    .line 321
    invoke-static {v0, p0, v1}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 322
    .line 323
    .line 324
    move-result-object p0

    .line 325
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 326
    .line 327
    .line 328
    return-object v7
.end method
