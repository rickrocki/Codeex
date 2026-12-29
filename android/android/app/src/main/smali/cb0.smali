.class public abstract Lcb0;
.super Lqd0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final c:Li62;

.field public final d:Ljava/lang/String;

.field public final e:Lxf1;

.field public final f:Lgc1;

.field public g:Z

.field public final h:Lfh1;

.field public i:I

.field public j:Z

.field public k:Z

.field public final synthetic l:Ldb0;


# direct methods
.method public constructor <init>(Ldb0;Ly50;Li62;)V
    .locals 2

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcb0;->l:Ldb0;

    .line 5
    .line 6
    invoke-direct {p0, p2}, Lqd0;-><init>(Ly50;)V

    .line 7
    .line 8
    .line 9
    iput-object p3, p0, Lcb0;->c:Li62;

    .line 10
    .line 11
    const-string p2, "ProgressiveDecoder"

    .line 12
    .line 13
    iput-object p2, p0, Lcb0;->d:Ljava/lang/String;

    .line 14
    .line 15
    check-cast p3, Lth;

    .line 16
    .line 17
    iget-object p2, p3, Lth;->c:Lxf1;

    .line 18
    .line 19
    iput-object p2, p0, Lcb0;->e:Lxf1;

    .line 20
    .line 21
    iget-object p2, p3, Lth;->a:Lld1;

    .line 22
    .line 23
    invoke-virtual {p2}, Lld1;->getImageDecodeOptions()Lgc1;

    .line 24
    .line 25
    .line 26
    move-result-object p2

    .line 27
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 28
    .line 29
    .line 30
    iput-object p2, p0, Lcb0;->f:Lgc1;

    .line 31
    .line 32
    new-instance p2, Lql;

    .line 33
    .line 34
    const/4 v0, 0x3

    .line 35
    invoke-direct {p2, p0, p1, v0}, Lql;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 36
    .line 37
    .line 38
    new-instance v0, Lfh1;

    .line 39
    .line 40
    iget-object p1, p1, Ldb0;->b:Ljava/util/concurrent/ExecutorService;

    .line 41
    .line 42
    iget-object v1, p3, Lth;->l:Lvc1;

    .line 43
    .line 44
    iget-object v1, v1, Lvc1;->t:Lmm;

    .line 45
    .line 46
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 47
    .line 48
    .line 49
    invoke-direct {v0, p1, p2}, Lfh1;-><init>(Ljava/util/concurrent/ExecutorService;Leh1;)V

    .line 50
    .line 51
    .line 52
    iput-object v0, p0, Lcb0;->h:Lfh1;

    .line 53
    .line 54
    new-instance p1, Lbb0;

    .line 55
    .line 56
    const/4 p2, 0x0

    .line 57
    invoke-direct {p1, p0, p2}, Lbb0;-><init>(Ljava/lang/Object;B)V

    .line 58
    .line 59
    .line 60
    invoke-virtual {p3, p1}, Lth;->a(Luh;)V

    .line 61
    .line 62
    .line 63
    return-void
.end method


# virtual methods
.method public final b()V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-virtual {p0, v0}, Lcb0;->n(Z)V

    .line 3
    .line 4
    .line 5
    iget-object p0, p0, Lqd0;->b:Ly50;

    .line 6
    .line 7
    check-cast p0, Ldh;

    .line 8
    .line 9
    invoke-virtual {p0}, Ldh;->a()V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public final d(Ljava/lang/Throwable;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0, p1}, Lcb0;->m(Ljava/lang/Throwable;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public final f(ILjava/lang/Object;)V
    .locals 6

    .line 1
    check-cast p2, Ldl0;

    .line 2
    .line 3
    invoke-static {}, Lqy0;->c()V

    .line 4
    .line 5
    .line 6
    and-int/lit8 v0, p1, 0x1

    .line 7
    .line 8
    const/4 v1, 0x0

    .line 9
    const/4 v2, 0x1

    .line 10
    if-ne v0, v2, :cond_0

    .line 11
    .line 12
    move v0, v2

    .line 13
    goto :goto_0

    .line 14
    :cond_0
    move v0, v1

    .line 15
    :goto_0
    iget-object v3, p0, Lcb0;->c:Li62;

    .line 16
    .line 17
    if-eqz v0, :cond_3

    .line 18
    .line 19
    const/4 v4, 0x3

    .line 20
    if-nez p2, :cond_2

    .line 21
    .line 22
    check-cast v3, Lth;

    .line 23
    .line 24
    iget-object p1, v3, Lth;->f:Ljava/util/HashMap;

    .line 25
    .line 26
    const-string p2, "cached_value_found"

    .line 27
    .line 28
    invoke-virtual {p1, p2}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    sget-object p2, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 33
    .line 34
    invoke-static {p1, p2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 35
    .line 36
    .line 37
    move-result p1

    .line 38
    iget-object p2, v3, Lth;->e:Lkd1;

    .line 39
    .line 40
    sget-object v0, Lkd1;->X:Lkd1;

    .line 41
    .line 42
    if-eq p2, v0, :cond_1

    .line 43
    .line 44
    if-nez p1, :cond_1

    .line 45
    .line 46
    iget-object p1, v3, Lth;->l:Lvc1;

    .line 47
    .line 48
    iget-object p1, p1, Lvc1;->t:Lmm;

    .line 49
    .line 50
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 51
    .line 52
    .line 53
    :cond_1
    new-instance p1, Ljr;

    .line 54
    .line 55
    const-string p2, "Encoded image is null."

    .line 56
    .line 57
    invoke-direct {p1, p2, v4}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 58
    .line 59
    .line 60
    invoke-virtual {p0, p1}, Lcb0;->m(Ljava/lang/Throwable;)V

    .line 61
    .line 62
    .line 63
    return-void

    .line 64
    :cond_2
    invoke-virtual {p2}, Ldl0;->w()Z

    .line 65
    .line 66
    .line 67
    move-result v5

    .line 68
    if-nez v5, :cond_3

    .line 69
    .line 70
    new-instance p1, Ljr;

    .line 71
    .line 72
    const-string p2, "Encoded image is not valid."

    .line 73
    .line 74
    invoke-direct {p1, p2, v4}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 75
    .line 76
    .line 77
    invoke-virtual {p0, p1}, Lcb0;->m(Ljava/lang/Throwable;)V

    .line 78
    .line 79
    .line 80
    return-void

    .line 81
    :cond_3
    invoke-virtual {p0, p2, p1}, Lcb0;->p(Ldl0;I)Z

    .line 82
    .line 83
    .line 84
    move-result p2

    .line 85
    if-nez p2, :cond_4

    .line 86
    .line 87
    return-void

    .line 88
    :cond_4
    const/4 p2, 0x4

    .line 89
    and-int/2addr p1, p2

    .line 90
    if-ne p1, p2, :cond_5

    .line 91
    .line 92
    move v1, v2

    .line 93
    :cond_5
    if-nez v0, :cond_7

    .line 94
    .line 95
    if-nez v1, :cond_7

    .line 96
    .line 97
    check-cast v3, Lth;

    .line 98
    .line 99
    invoke-virtual {v3}, Lth;->f()Z

    .line 100
    .line 101
    .line 102
    move-result p1

    .line 103
    if-nez p1, :cond_6

    .line 104
    .line 105
    return-void

    .line 106
    :cond_6
    iget-object p1, v3, Lth;->l:Lvc1;

    .line 107
    .line 108
    iget-object p1, p1, Lvc1;->t:Lmm;

    .line 109
    .line 110
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 111
    .line 112
    .line 113
    :cond_7
    iget-object p0, p0, Lcb0;->h:Lfh1;

    .line 114
    .line 115
    invoke-virtual {p0}, Lfh1;->d()Z

    .line 116
    .line 117
    .line 118
    return-void
.end method

.method public final h(F)V
    .locals 1

    .line 1
    const v0, 0x3f7d70a4    # 0.99f

    .line 2
    .line 3
    .line 4
    mul-float/2addr p1, v0

    .line 5
    invoke-super {p0, p1}, Lqd0;->h(F)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final j(Lu10;JLce1;ZLjava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Lbe1;
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move-object/from16 v2, p6

    .line 6
    .line 7
    move-object/from16 v3, p7

    .line 8
    .line 9
    move-object/from16 v4, p8

    .line 10
    .line 11
    iget-object v6, v0, Lcb0;->e:Lxf1;

    .line 12
    .line 13
    iget-object v0, v0, Lcb0;->c:Li62;

    .line 14
    .line 15
    const-string v7, "DecodeProducer"

    .line 16
    .line 17
    invoke-virtual {v6, v0, v7}, Lxf1;->i(Li62;Ljava/lang/String;)Z

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    const/4 v6, 0x0

    .line 22
    if-nez v0, :cond_0

    .line 23
    .line 24
    return-object v6

    .line 25
    :cond_0
    invoke-static/range {p2 .. p3}, Ljava/lang/String;->valueOf(J)Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    move-object/from16 v7, p4

    .line 30
    .line 31
    iget-boolean v7, v7, Lce1;->b:Z

    .line 32
    .line 33
    invoke-static {v7}, Ljava/lang/String;->valueOf(Z)Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object v7

    .line 37
    invoke-static/range {p5 .. p5}, Ljava/lang/String;->valueOf(Z)Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object v8

    .line 41
    const-string v9, "non_fatal_decode_error"

    .line 42
    .line 43
    if-eqz v1, :cond_1

    .line 44
    .line 45
    move-object v10, v1

    .line 46
    check-cast v10, Lch;

    .line 47
    .line 48
    iget-object v10, v10, Lch;->W:Ljava/util/HashMap;

    .line 49
    .line 50
    invoke-virtual {v10, v9}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    move-result-object v10

    .line 54
    if-eqz v10, :cond_1

    .line 55
    .line 56
    invoke-virtual {v10}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object v10

    .line 60
    goto :goto_0

    .line 61
    :cond_1
    move-object v10, v6

    .line 62
    :goto_0
    instance-of v11, v1, Llb0;

    .line 63
    .line 64
    const-string v12, "sampleSize"

    .line 65
    .line 66
    const-string v13, "requestedImageSize"

    .line 67
    .line 68
    const-string v14, "imageFormat"

    .line 69
    .line 70
    const-string v15, "encodedImageSize"

    .line 71
    .line 72
    move-object/from16 p0, v6

    .line 73
    .line 74
    const-string v6, "isFinal"

    .line 75
    .line 76
    const-string v1, "hasGoodQuality"

    .line 77
    .line 78
    move/from16 p2, v11

    .line 79
    .line 80
    const-string v11, "queueTime"

    .line 81
    .line 82
    if-eqz p2, :cond_4

    .line 83
    .line 84
    move-object/from16 p2, v9

    .line 85
    .line 86
    move-object/from16 v9, p1

    .line 87
    .line 88
    check-cast v9, Llb0;

    .line 89
    .line 90
    iget-object v9, v9, Llb0;->a0:Landroid/graphics/Bitmap;

    .line 91
    .line 92
    if-eqz v9, :cond_3

    .line 93
    .line 94
    move-object/from16 p1, v9

    .line 95
    .line 96
    invoke-virtual/range {p1 .. p1}, Landroid/graphics/Bitmap;->getWidth()I

    .line 97
    .line 98
    .line 99
    move-result v9

    .line 100
    move-object/from16 p3, v10

    .line 101
    .line 102
    invoke-virtual/range {p1 .. p1}, Landroid/graphics/Bitmap;->getHeight()I

    .line 103
    .line 104
    .line 105
    move-result v10

    .line 106
    new-instance v5, Ljava/lang/StringBuilder;

    .line 107
    .line 108
    invoke-direct {v5}, Ljava/lang/StringBuilder;-><init>()V

    .line 109
    .line 110
    .line 111
    invoke-virtual {v5, v9}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 112
    .line 113
    .line 114
    const-string v9, "x"

    .line 115
    .line 116
    invoke-virtual {v5, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 117
    .line 118
    .line 119
    invoke-virtual {v5, v10}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 120
    .line 121
    .line 122
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 123
    .line 124
    .line 125
    move-result-object v5

    .line 126
    new-instance v9, Ljava/util/HashMap;

    .line 127
    .line 128
    const/16 v10, 0x8

    .line 129
    .line 130
    invoke-direct {v9, v10}, Ljava/util/HashMap;-><init>(I)V

    .line 131
    .line 132
    .line 133
    const-string v10, "bitmapSize"

    .line 134
    .line 135
    invoke-virtual {v9, v10, v5}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 136
    .line 137
    .line 138
    invoke-virtual {v9, v11, v0}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 139
    .line 140
    .line 141
    invoke-virtual {v9, v1, v7}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 142
    .line 143
    .line 144
    invoke-virtual {v9, v6, v8}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 145
    .line 146
    .line 147
    invoke-virtual {v9, v15, v3}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 148
    .line 149
    .line 150
    invoke-virtual {v9, v14, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 151
    .line 152
    .line 153
    invoke-virtual {v9, v13, v4}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 154
    .line 155
    .line 156
    move-object/from16 v5, p9

    .line 157
    .line 158
    invoke-virtual {v9, v12, v5}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 159
    .line 160
    .line 161
    invoke-virtual/range {p1 .. p1}, Landroid/graphics/Bitmap;->getByteCount()I

    .line 162
    .line 163
    .line 164
    move-result v0

    .line 165
    invoke-static {v0}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 166
    .line 167
    .line 168
    move-result-object v0

    .line 169
    const-string v1, "byteCount"

    .line 170
    .line 171
    invoke-virtual {v9, v1, v0}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 172
    .line 173
    .line 174
    if-eqz p3, :cond_2

    .line 175
    .line 176
    move-object/from16 v0, p2

    .line 177
    .line 178
    move-object/from16 v10, p3

    .line 179
    .line 180
    invoke-virtual {v9, v0, v10}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 181
    .line 182
    .line 183
    :cond_2
    new-instance v0, Lbe1;

    .line 184
    .line 185
    invoke-direct {v0, v9}, Ljava/util/HashMap;-><init>(Ljava/util/Map;)V

    .line 186
    .line 187
    .line 188
    return-object v0

    .line 189
    :cond_3
    const-string v0, "Required value was null."

    .line 190
    .line 191
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 192
    .line 193
    .line 194
    return-object p0

    .line 195
    :cond_4
    move-object/from16 v5, p9

    .line 196
    .line 197
    move-object/from16 p2, v9

    .line 198
    .line 199
    new-instance v9, Ljava/util/HashMap;

    .line 200
    .line 201
    move-object/from16 p3, v10

    .line 202
    .line 203
    const/4 v10, 0x7

    .line 204
    invoke-direct {v9, v10}, Ljava/util/HashMap;-><init>(I)V

    .line 205
    .line 206
    .line 207
    invoke-virtual {v9, v11, v0}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 208
    .line 209
    .line 210
    invoke-virtual {v9, v1, v7}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 211
    .line 212
    .line 213
    invoke-virtual {v9, v6, v8}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 214
    .line 215
    .line 216
    invoke-virtual {v9, v15, v3}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 217
    .line 218
    .line 219
    invoke-virtual {v9, v14, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 220
    .line 221
    .line 222
    invoke-virtual {v9, v13, v4}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 223
    .line 224
    .line 225
    invoke-virtual {v9, v12, v5}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 226
    .line 227
    .line 228
    if-eqz p3, :cond_5

    .line 229
    .line 230
    move-object/from16 v0, p2

    .line 231
    .line 232
    move-object/from16 v10, p3

    .line 233
    .line 234
    invoke-virtual {v9, v0, v10}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 235
    .line 236
    .line 237
    :cond_5
    new-instance v0, Lbe1;

    .line 238
    .line 239
    invoke-direct {v0, v9}, Ljava/util/HashMap;-><init>(Ljava/util/Map;)V

    .line 240
    .line 241
    .line 242
    return-object v0
.end method

.method public k(Ldl0;)I
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ldl0;->p()I

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    return p0
.end method

.method public l()Lce1;
    .locals 1

    .line 1
    new-instance p0, Lce1;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    iput v0, p0, Lce1;->a:I

    .line 8
    .line 9
    iput-boolean v0, p0, Lce1;->b:Z

    .line 10
    .line 11
    iput-boolean v0, p0, Lce1;->c:Z

    .line 12
    .line 13
    return-object p0
.end method

.method public final m(Ljava/lang/Throwable;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-virtual {p0, v0}, Lcb0;->n(Z)V

    .line 3
    .line 4
    .line 5
    iget-object p0, p0, Lqd0;->b:Ly50;

    .line 6
    .line 7
    check-cast p0, Ldh;

    .line 8
    .line 9
    invoke-virtual {p0, p1}, Ldh;->c(Ljava/lang/Throwable;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public final n(Z)V
    .locals 3

    .line 1
    monitor-enter p0

    .line 2
    if-eqz p1, :cond_0

    .line 3
    .line 4
    :try_start_0
    iget-boolean p1, p0, Lcb0;->g:Z

    .line 5
    .line 6
    if-nez p1, :cond_0

    .line 7
    .line 8
    iget-object p1, p0, Lqd0;->b:Ly50;

    .line 9
    .line 10
    check-cast p1, Ldh;

    .line 11
    .line 12
    const/high16 v0, 0x3f800000    # 1.0f

    .line 13
    .line 14
    invoke-virtual {p1, v0}, Ldh;->g(F)V

    .line 15
    .line 16
    .line 17
    const/4 p1, 0x1

    .line 18
    iput-boolean p1, p0, Lcb0;->g:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 19
    .line 20
    monitor-exit p0

    .line 21
    iget-object v0, p0, Lcb0;->h:Lfh1;

    .line 22
    .line 23
    monitor-enter v0

    .line 24
    :try_start_1
    iget-object v1, v0, Lfh1;->e:Ldl0;

    .line 25
    .line 26
    const/4 v2, 0x0

    .line 27
    iput-object v2, v0, Lfh1;->e:Ldl0;

    .line 28
    .line 29
    const/4 v2, 0x0

    .line 30
    iput v2, v0, Lfh1;->f:I

    .line 31
    .line 32
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 33
    invoke-static {v1}, Ldl0;->e(Ldl0;)V

    .line 34
    .line 35
    .line 36
    monitor-enter p0

    .line 37
    :try_start_2
    iput-boolean p1, p0, Lcb0;->j:Z

    .line 38
    .line 39
    iput-boolean p1, p0, Lcb0;->k:Z
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 40
    .line 41
    monitor-exit p0

    .line 42
    return-void

    .line 43
    :catchall_0
    move-exception p1

    .line 44
    monitor-exit p0

    .line 45
    throw p1

    .line 46
    :goto_0
    :try_start_3
    monitor-exit v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 47
    throw p0

    .line 48
    :catchall_1
    move-exception p0

    .line 49
    goto :goto_0

    .line 50
    :catchall_2
    move-exception p1

    .line 51
    monitor-exit p0

    .line 52
    throw p1

    .line 53
    :cond_0
    monitor-exit p0

    .line 54
    return-void
.end method

.method public final o(Ldl0;Lu10;I)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcb0;->c:Li62;

    .line 2
    .line 3
    invoke-virtual {p1}, Ldl0;->z()V

    .line 4
    .line 5
    .line 6
    iget v1, p1, Ldl0;->a0:I

    .line 7
    .line 8
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    check-cast v0, Lth;

    .line 13
    .line 14
    const-string v2, "encoded_width"

    .line 15
    .line 16
    invoke-virtual {v0, v1, v2}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    iget-object v0, p0, Lcb0;->c:Li62;

    .line 20
    .line 21
    invoke-virtual {p1}, Ldl0;->z()V

    .line 22
    .line 23
    .line 24
    iget v1, p1, Ldl0;->b0:I

    .line 25
    .line 26
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 27
    .line 28
    .line 29
    move-result-object v1

    .line 30
    check-cast v0, Lth;

    .line 31
    .line 32
    const-string v2, "encoded_height"

    .line 33
    .line 34
    invoke-virtual {v0, v1, v2}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 35
    .line 36
    .line 37
    iget-object v0, p0, Lcb0;->c:Li62;

    .line 38
    .line 39
    invoke-virtual {p1}, Ldl0;->p()I

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 44
    .line 45
    .line 46
    move-result-object v1

    .line 47
    check-cast v0, Lth;

    .line 48
    .line 49
    const-string v2, "encoded_size"

    .line 50
    .line 51
    invoke-virtual {v0, v1, v2}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    iget-object v0, p0, Lcb0;->c:Li62;

    .line 55
    .line 56
    invoke-virtual {p1}, Ldl0;->z()V

    .line 57
    .line 58
    .line 59
    iget-object p1, p1, Ldl0;->f0:Landroid/graphics/ColorSpace;

    .line 60
    .line 61
    check-cast v0, Lth;

    .line 62
    .line 63
    const-string v1, "image_color_space"

    .line 64
    .line 65
    invoke-virtual {v0, p1, v1}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 66
    .line 67
    .line 68
    instance-of p1, p2, Llb0;

    .line 69
    .line 70
    if-eqz p1, :cond_1

    .line 71
    .line 72
    move-object p1, p2

    .line 73
    check-cast p1, Llb0;

    .line 74
    .line 75
    iget-object p1, p1, Llb0;->a0:Landroid/graphics/Bitmap;

    .line 76
    .line 77
    if-eqz p1, :cond_0

    .line 78
    .line 79
    invoke-virtual {p1}, Landroid/graphics/Bitmap;->getConfig()Landroid/graphics/Bitmap$Config;

    .line 80
    .line 81
    .line 82
    move-result-object p1

    .line 83
    goto :goto_0

    .line 84
    :cond_0
    const/4 p1, 0x0

    .line 85
    :goto_0
    iget-object v0, p0, Lcb0;->c:Li62;

    .line 86
    .line 87
    invoke-static {p1}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    .line 88
    .line 89
    .line 90
    move-result-object p1

    .line 91
    check-cast v0, Lth;

    .line 92
    .line 93
    const-string v1, "bitmap_config"

    .line 94
    .line 95
    invoke-virtual {v0, p1, v1}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 96
    .line 97
    .line 98
    :cond_1
    iget-object p1, p0, Lcb0;->c:Li62;

    .line 99
    .line 100
    invoke-static {p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 101
    .line 102
    .line 103
    move-result-object p3

    .line 104
    check-cast p1, Lth;

    .line 105
    .line 106
    const-string v0, "last_scan_num"

    .line 107
    .line 108
    invoke-virtual {p1, p3, v0}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 109
    .line 110
    .line 111
    if-eqz p2, :cond_2

    .line 112
    .line 113
    iget-object p0, p0, Lcb0;->c:Li62;

    .line 114
    .line 115
    check-cast p0, Lth;

    .line 116
    .line 117
    iget-object p0, p0, Lth;->f:Ljava/util/HashMap;

    .line 118
    .line 119
    check-cast p2, Lch;

    .line 120
    .line 121
    invoke-virtual {p2, p0}, Lch;->d(Ljava/util/Map;)V

    .line 122
    .line 123
    .line 124
    :cond_2
    return-void
.end method

.method public declared-synchronized p(Ldl0;I)Z
    .locals 3

    .line 1
    monitor-enter p0

    .line 2
    and-int/lit8 v0, p2, 0x1

    .line 3
    .line 4
    const/4 v1, 0x0

    .line 5
    const/4 v2, 0x1

    .line 6
    if-eq v0, v2, :cond_0

    .line 7
    .line 8
    move v2, v1

    .line 9
    :cond_0
    if-eqz v2, :cond_1

    .line 10
    .line 11
    :try_start_0
    iget-object v0, p0, Lcb0;->h:Lfh1;

    .line 12
    .line 13
    invoke-virtual {v0, p1, p2}, Lfh1;->f(Ldl0;I)Z

    .line 14
    .line 15
    .line 16
    move-result v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 17
    :cond_1
    monitor-exit p0

    .line 18
    return v1

    .line 19
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 20
    throw p1

    .line 21
    :catchall_0
    move-exception p1

    .line 22
    goto :goto_0
.end method
