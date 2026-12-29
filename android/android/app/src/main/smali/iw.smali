.class public Liw;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final a:Liw;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Liw;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Liw;->a:Liw;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public a(Lbc1;Lhx;)V
    .locals 11

    .line 1
    const/4 p0, 0x0

    .line 2
    sget-object v0, Lm33;->F:Lce;

    .line 3
    .line 4
    invoke-interface {p1, v0, p0}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    check-cast p0, Lix;

    .line 9
    .line 10
    sget-object v0, Li02;->Y:Li02;

    .line 11
    .line 12
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    sget-object v1, Lix;->f:Lce;

    .line 16
    .line 17
    new-instance v1, Ljava/util/HashSet;

    .line 18
    .line 19
    invoke-direct {v1}, Ljava/util/HashSet;-><init>()V

    .line 20
    .line 21
    .line 22
    invoke-static {}, Lcu1;->j()Lcu1;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    new-instance v3, Ljava/util/ArrayList;

    .line 27
    .line 28
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 29
    .line 30
    .line 31
    invoke-static {}, Lgu1;->a()Lgu1;

    .line 32
    .line 33
    .line 34
    move-result-object v4

    .line 35
    new-instance v5, Lix;

    .line 36
    .line 37
    new-instance v6, Ljava/util/ArrayList;

    .line 38
    .line 39
    invoke-direct {v6, v1}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 40
    .line 41
    .line 42
    invoke-static {v2}, Li02;->d(Lb50;)Li02;

    .line 43
    .line 44
    .line 45
    move-result-object v7

    .line 46
    new-instance v9, Ljava/util/ArrayList;

    .line 47
    .line 48
    invoke-direct {v9, v3}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 49
    .line 50
    .line 51
    sget-object v1, Lmu2;->b:Lmu2;

    .line 52
    .line 53
    new-instance v1, Landroid/util/ArrayMap;

    .line 54
    .line 55
    invoke-direct {v1}, Landroid/util/ArrayMap;-><init>()V

    .line 56
    .line 57
    .line 58
    iget-object v2, v4, Lmu2;->a:Landroid/util/ArrayMap;

    .line 59
    .line 60
    invoke-virtual {v2}, Landroid/util/ArrayMap;->keySet()Ljava/util/Set;

    .line 61
    .line 62
    .line 63
    move-result-object v3

    .line 64
    invoke-interface {v3}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 65
    .line 66
    .line 67
    move-result-object v3

    .line 68
    :goto_0
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 69
    .line 70
    .line 71
    move-result v4

    .line 72
    if-eqz v4, :cond_0

    .line 73
    .line 74
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 75
    .line 76
    .line 77
    move-result-object v4

    .line 78
    check-cast v4, Ljava/lang/String;

    .line 79
    .line 80
    invoke-virtual {v2, v4}, Landroid/util/ArrayMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 81
    .line 82
    .line 83
    move-result-object v8

    .line 84
    invoke-virtual {v1, v4, v8}, Landroid/util/ArrayMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 85
    .line 86
    .line 87
    goto :goto_0

    .line 88
    :cond_0
    new-instance v10, Lmu2;

    .line 89
    .line 90
    invoke-direct {v10, v1}, Lmu2;-><init>(Landroid/util/ArrayMap;)V

    .line 91
    .line 92
    .line 93
    const/4 v8, -0x1

    .line 94
    invoke-direct/range {v5 .. v10}, Lix;-><init>(Ljava/util/ArrayList;Li02;ILjava/util/ArrayList;Lmu2;)V

    .line 95
    .line 96
    .line 97
    if-eqz p0, :cond_2

    .line 98
    .line 99
    iget v0, p0, Lix;->c:I

    .line 100
    .line 101
    iget-object v1, p0, Lix;->d:Ljava/util/List;

    .line 102
    .line 103
    invoke-virtual {p2, v1}, Lhx;->b(Ljava/util/Collection;)V

    .line 104
    .line 105
    .line 106
    iget-object v1, p0, Lix;->b:Li02;

    .line 107
    .line 108
    iget-object v2, p0, Lix;->e:Lmu2;

    .line 109
    .line 110
    iget-object v3, p2, Lhx;->b0:Ljava/lang/Object;

    .line 111
    .line 112
    check-cast v3, Lgu1;

    .line 113
    .line 114
    iget-object v3, v3, Lmu2;->a:Landroid/util/ArrayMap;

    .line 115
    .line 116
    iget-object v2, v2, Lmu2;->a:Landroid/util/ArrayMap;

    .line 117
    .line 118
    invoke-virtual {v3, v2}, Landroid/util/ArrayMap;->putAll(Ljava/util/Map;)V

    .line 119
    .line 120
    .line 121
    iget-object p0, p0, Lix;->a:Ljava/util/ArrayList;

    .line 122
    .line 123
    invoke-static {p0}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 124
    .line 125
    .line 126
    move-result-object p0

    .line 127
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 128
    .line 129
    .line 130
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 131
    .line 132
    .line 133
    move-result-object p0

    .line 134
    :goto_1
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 135
    .line 136
    .line 137
    move-result v2

    .line 138
    if-eqz v2, :cond_1

    .line 139
    .line 140
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 141
    .line 142
    .line 143
    move-result-object v2

    .line 144
    check-cast v2, Lzc0;

    .line 145
    .line 146
    iget-object v3, p2, Lhx;->Z:Ljava/lang/Object;

    .line 147
    .line 148
    check-cast v3, Ljava/util/HashSet;

    .line 149
    .line 150
    invoke-virtual {v3, v2}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 151
    .line 152
    .line 153
    goto :goto_1

    .line 154
    :cond_1
    move p0, v0

    .line 155
    move-object v0, v1

    .line 156
    goto :goto_2

    .line 157
    :cond_2
    const/4 p0, -0x1

    .line 158
    :goto_2
    invoke-static {v0}, Lcu1;->k(Lb50;)Lcu1;

    .line 159
    .line 160
    .line 161
    move-result-object v0

    .line 162
    iput-object v0, p2, Lhx;->a0:Ljava/lang/Object;

    .line 163
    .line 164
    new-instance v0, Lyp;

    .line 165
    .line 166
    const/16 v1, 0x8

    .line 167
    .line 168
    invoke-direct {v0, p1, v1}, Lcg2;-><init>(Ljava/lang/Object;B)V

    .line 169
    .line 170
    .line 171
    invoke-virtual {v0, p0}, Lyp;->U(I)I

    .line 172
    .line 173
    .line 174
    move-result p0

    .line 175
    iput p0, p2, Lhx;->X:I

    .line 176
    .line 177
    new-instance p0, La93;

    .line 178
    .line 179
    const/4 v2, 0x6

    .line 180
    invoke-direct {p0, v2}, La93;-><init>(B)V

    .line 181
    .line 182
    .line 183
    new-instance v2, Lql;

    .line 184
    .line 185
    const/4 v3, 0x1

    .line 186
    invoke-direct {v2, p0, p1, v3}, Lql;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 187
    .line 188
    .line 189
    invoke-interface {p1, v2}, Lb50;->a(Lql;)V

    .line 190
    .line 191
    .line 192
    new-instance v2, Lcg2;

    .line 193
    .line 194
    iget-object p0, p0, La93;->X:Ljava/lang/Object;

    .line 195
    .line 196
    check-cast p0, Lcu1;

    .line 197
    .line 198
    invoke-static {p0}, Li02;->d(Lb50;)Li02;

    .line 199
    .line 200
    .line 201
    move-result-object p0

    .line 202
    invoke-direct {v2, p0, v1}, Lcg2;-><init>(Ljava/lang/Object;B)V

    .line 203
    .line 204
    .line 205
    invoke-virtual {p2, v2}, Lhx;->e(Lb50;)V

    .line 206
    .line 207
    .line 208
    invoke-static {v0}, Lyp;->V(Lyp;)Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;

    .line 209
    .line 210
    .line 211
    move-result-object p0

    .line 212
    if-eqz p0, :cond_3

    .line 213
    .line 214
    new-instance v1, Lgw;

    .line 215
    .line 216
    invoke-direct {v1, p0}, Lgw;-><init>(Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;)V

    .line 217
    .line 218
    .line 219
    invoke-virtual {p2, v1}, Lhx;->c(Lqq;)V

    .line 220
    .line 221
    .line 222
    :cond_3
    invoke-static {v0}, Lyp;->W(Lyp;)Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;

    .line 223
    .line 224
    .line 225
    move-result-object p0

    .line 226
    if-eqz p0, :cond_4

    .line 227
    .line 228
    new-instance v0, Lgw;

    .line 229
    .line 230
    invoke-direct {v0, p0}, Lgw;-><init>(Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;)V

    .line 231
    .line 232
    .line 233
    invoke-virtual {p2, v0}, Lhx;->c(Lqq;)V

    .line 234
    .line 235
    .line 236
    :cond_4
    invoke-interface {p1}, Lab2;->c()Ljava/util/Set;

    .line 237
    .line 238
    .line 239
    move-result-object p0

    .line 240
    invoke-interface {p0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 241
    .line 242
    .line 243
    move-result-object p0

    .line 244
    :cond_5
    :goto_3
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 245
    .line 246
    .line 247
    move-result v0

    .line 248
    if-eqz v0, :cond_6

    .line 249
    .line 250
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 251
    .line 252
    .line 253
    move-result-object v0

    .line 254
    check-cast v0, Lce;

    .line 255
    .line 256
    iget-object v1, v0, Lce;->a:Ljava/lang/String;

    .line 257
    .line 258
    const-string v2, "camera2.stillCapture.option."

    .line 259
    .line 260
    const/4 v3, 0x0

    .line 261
    invoke-static {v1, v2, v3}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 262
    .line 263
    .line 264
    move-result v1

    .line 265
    if-eqz v1, :cond_5

    .line 266
    .line 267
    invoke-interface {p1, v0}, Lab2;->e(Lce;)Ljava/lang/Object;

    .line 268
    .line 269
    .line 270
    move-result-object v1

    .line 271
    if-eqz v1, :cond_5

    .line 272
    .line 273
    invoke-virtual {p2, v0, v1}, Lhx;->d(Lce;Ljava/lang/Object;)V

    .line 274
    .line 275
    .line 276
    goto :goto_3

    .line 277
    :cond_6
    sget-object p0, Lyp;->q0:Lce;

    .line 278
    .line 279
    invoke-interface {p1, p0}, Lab2;->h(Lce;)Z

    .line 280
    .line 281
    .line 282
    move-result v0

    .line 283
    if-eqz v0, :cond_7

    .line 284
    .line 285
    invoke-interface {p1, p0}, Lab2;->e(Lce;)Ljava/lang/Object;

    .line 286
    .line 287
    .line 288
    move-result-object p1

    .line 289
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 290
    .line 291
    .line 292
    invoke-virtual {p2, p0, p1}, Lhx;->d(Lce;Ljava/lang/Object;)V

    .line 293
    .line 294
    .line 295
    :cond_7
    return-void
.end method
