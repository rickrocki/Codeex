.class public final Lzd2;
.super Lqd0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final c:Z

.field public final d:Lpt1;

.field public final e:Li62;

.field public f:Z

.field public final g:Lfh1;

.field public final synthetic h:Lae2;


# direct methods
.method public constructor <init>(Lae2;Ly50;Li62;ZLpt1;)V
    .locals 2

    .line 1
    iput-object p1, p0, Lzd2;->h:Lae2;

    .line 2
    .line 3
    invoke-direct {p0, p2}, Lqd0;-><init>(Ly50;)V

    .line 4
    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    iput-boolean v0, p0, Lzd2;->f:Z

    .line 8
    .line 9
    iput-object p3, p0, Lzd2;->e:Li62;

    .line 10
    .line 11
    check-cast p3, Lth;

    .line 12
    .line 13
    iget-object v1, p3, Lth;->a:Lld1;

    .line 14
    .line 15
    invoke-virtual {v1}, Lld1;->getResizingAllowedOverride()Ljava/lang/Boolean;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    if-eqz v1, :cond_0

    .line 20
    .line 21
    invoke-virtual {v1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 22
    .line 23
    .line 24
    move-result p4

    .line 25
    :cond_0
    iput-boolean p4, p0, Lzd2;->c:Z

    .line 26
    .line 27
    iput-object p5, p0, Lzd2;->d:Lpt1;

    .line 28
    .line 29
    new-instance p4, La93;

    .line 30
    .line 31
    const/16 p5, 0x18

    .line 32
    .line 33
    invoke-direct {p4, p0, p5}, La93;-><init>(Ljava/lang/Object;B)V

    .line 34
    .line 35
    .line 36
    new-instance p5, Lfh1;

    .line 37
    .line 38
    iget-object p1, p1, Lae2;->a:Ljava/util/concurrent/ExecutorService;

    .line 39
    .line 40
    invoke-direct {p5, p1, p4}, Lfh1;-><init>(Ljava/util/concurrent/ExecutorService;Leh1;)V

    .line 41
    .line 42
    .line 43
    iput-object p5, p0, Lzd2;->g:Lfh1;

    .line 44
    .line 45
    new-instance p1, Lz41;

    .line 46
    .line 47
    const/4 p4, 0x3

    .line 48
    invoke-direct {p1, p0, p2, p4, v0}, Lz41;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 49
    .line 50
    .line 51
    invoke-virtual {p3, p1}, Lth;->a(Luh;)V

    .line 52
    .line 53
    .line 54
    return-void
.end method


# virtual methods
.method public final f(ILjava/lang/Object;)V
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move/from16 v1, p1

    .line 4
    .line 5
    move-object/from16 v2, p2

    .line 6
    .line 7
    check-cast v2, Ldl0;

    .line 8
    .line 9
    iget-boolean v3, v0, Lzd2;->f:Z

    .line 10
    .line 11
    if-nez v3, :cond_b

    .line 12
    .line 13
    and-int/lit8 v3, v1, 0x1

    .line 14
    .line 15
    const/4 v4, 0x0

    .line 16
    const/4 v5, 0x1

    .line 17
    if-ne v3, v5, :cond_0

    .line 18
    .line 19
    move v3, v5

    .line 20
    goto :goto_0

    .line 21
    :cond_0
    move v3, v4

    .line 22
    :goto_0
    iget-object v6, v0, Lqd0;->b:Ly50;

    .line 23
    .line 24
    if-nez v2, :cond_1

    .line 25
    .line 26
    if-eqz v3, :cond_b

    .line 27
    .line 28
    check-cast v6, Ldh;

    .line 29
    .line 30
    const/4 v0, 0x0

    .line 31
    invoke-virtual {v6, v5, v0}, Ldh;->e(ILjava/lang/Object;)V

    .line 32
    .line 33
    .line 34
    return-void

    .line 35
    :cond_1
    invoke-virtual {v2}, Ldl0;->z()V

    .line 36
    .line 37
    .line 38
    iget-object v7, v2, Ldl0;->X:Ljc1;

    .line 39
    .line 40
    iget-object v8, v0, Lzd2;->e:Li62;

    .line 41
    .line 42
    check-cast v8, Lth;

    .line 43
    .line 44
    iget-object v9, v8, Lth;->a:Lld1;

    .line 45
    .line 46
    iget-object v10, v8, Lth;->a:Lld1;

    .line 47
    .line 48
    iget-object v11, v0, Lzd2;->d:Lpt1;

    .line 49
    .line 50
    iget-boolean v12, v0, Lzd2;->c:Z

    .line 51
    .line 52
    invoke-virtual {v11, v7, v12}, Lpt1;->createImageTranscoder(Ljc1;Z)Lnd1;

    .line 53
    .line 54
    .line 55
    move-result-object v11

    .line 56
    invoke-virtual {v2}, Ldl0;->z()V

    .line 57
    .line 58
    .line 59
    iget-object v12, v2, Ldl0;->X:Ljc1;

    .line 60
    .line 61
    sget-object v13, Ljc1;->c:Ljc1;

    .line 62
    .line 63
    const/4 v14, -0x2

    .line 64
    const/4 v15, 0x3

    .line 65
    if-ne v12, v13, :cond_2

    .line 66
    .line 67
    move v13, v15

    .line 68
    goto :goto_3

    .line 69
    :cond_2
    invoke-virtual {v2}, Ldl0;->z()V

    .line 70
    .line 71
    .line 72
    iget-object v12, v2, Ldl0;->X:Ljc1;

    .line 73
    .line 74
    invoke-interface {v11, v12}, Lnd1;->c(Ljc1;)Z

    .line 75
    .line 76
    .line 77
    move-result v12

    .line 78
    if-nez v12, :cond_3

    .line 79
    .line 80
    :goto_1
    const/4 v13, 0x2

    .line 81
    goto :goto_3

    .line 82
    :cond_3
    invoke-virtual {v9}, Lld1;->getRotationOptions()Leg2;

    .line 83
    .line 84
    .line 85
    move-result-object v12

    .line 86
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 87
    .line 88
    .line 89
    invoke-static {v12, v2}, Lph1;->b(Leg2;Ldl0;)I

    .line 90
    .line 91
    .line 92
    move-result v16

    .line 93
    if-nez v16, :cond_5

    .line 94
    .line 95
    iget-byte v12, v12, Leg2;->a:B

    .line 96
    .line 97
    if-eq v12, v14, :cond_4

    .line 98
    .line 99
    sget-object v12, Lph1;->a:Lae1;

    .line 100
    .line 101
    invoke-virtual {v2}, Ldl0;->z()V

    .line 102
    .line 103
    .line 104
    iget v13, v2, Ldl0;->Z:I

    .line 105
    .line 106
    invoke-static {v13}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 107
    .line 108
    .line 109
    move-result-object v13

    .line 110
    invoke-virtual {v12, v13}, Ljava/util/AbstractCollection;->contains(Ljava/lang/Object;)Z

    .line 111
    .line 112
    .line 113
    move-result v12

    .line 114
    goto :goto_2

    .line 115
    :cond_4
    iput v4, v2, Ldl0;->Z:I

    .line 116
    .line 117
    move v12, v4

    .line 118
    :goto_2
    if-nez v12, :cond_5

    .line 119
    .line 120
    invoke-virtual {v9}, Lld1;->getRotationOptions()Leg2;

    .line 121
    .line 122
    .line 123
    move-result-object v12

    .line 124
    invoke-virtual {v9}, Lld1;->getResizeOptions()Lce2;

    .line 125
    .line 126
    .line 127
    move-result-object v9

    .line 128
    invoke-interface {v11, v2, v12, v9}, Lnd1;->d(Ldl0;Leg2;Lce2;)Z

    .line 129
    .line 130
    .line 131
    move-result v9

    .line 132
    if-nez v9, :cond_5

    .line 133
    .line 134
    invoke-virtual {v2}, Ldl0;->z()V

    .line 135
    .line 136
    .line 137
    iget-object v9, v2, Ldl0;->X:Ljc1;

    .line 138
    .line 139
    invoke-interface {v11, v9}, Lnd1;->e(Ljc1;)V

    .line 140
    .line 141
    .line 142
    goto :goto_1

    .line 143
    :cond_5
    move v13, v5

    .line 144
    :goto_3
    if-nez v3, :cond_6

    .line 145
    .line 146
    if-eq v13, v15, :cond_b

    .line 147
    .line 148
    :cond_6
    if-eq v13, v5, :cond_a

    .line 149
    .line 150
    sget-object v0, Lzb0;->a:Ljc1;

    .line 151
    .line 152
    if-eq v7, v0, :cond_8

    .line 153
    .line 154
    sget-object v0, Lzb0;->k:Ljc1;

    .line 155
    .line 156
    if-eq v7, v0, :cond_8

    .line 157
    .line 158
    invoke-virtual {v10}, Lld1;->getRotationOptions()Leg2;

    .line 159
    .line 160
    .line 161
    move-result-object v0

    .line 162
    invoke-virtual {v0}, Leg2;->a()Z

    .line 163
    .line 164
    .line 165
    move-result v3

    .line 166
    iget-byte v4, v0, Leg2;->a:B

    .line 167
    .line 168
    if-nez v3, :cond_9

    .line 169
    .line 170
    if-eq v4, v14, :cond_9

    .line 171
    .line 172
    invoke-virtual {v0}, Leg2;->a()Z

    .line 173
    .line 174
    .line 175
    move-result v0

    .line 176
    if-nez v0, :cond_7

    .line 177
    .line 178
    invoke-static {v2}, Ldl0;->d(Ldl0;)Ldl0;

    .line 179
    .line 180
    .line 181
    move-result-object v2

    .line 182
    if-eqz v2, :cond_9

    .line 183
    .line 184
    iput v4, v2, Ldl0;->Y:I

    .line 185
    .line 186
    goto :goto_4

    .line 187
    :cond_7
    const-string v0, "Rotation is set to use EXIF"

    .line 188
    .line 189
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 190
    .line 191
    .line 192
    return-void

    .line 193
    :cond_8
    invoke-virtual {v10}, Lld1;->getRotationOptions()Leg2;

    .line 194
    .line 195
    .line 196
    move-result-object v0

    .line 197
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 198
    .line 199
    .line 200
    invoke-virtual {v2}, Ldl0;->z()V

    .line 201
    .line 202
    .line 203
    iget v0, v2, Ldl0;->Y:I

    .line 204
    .line 205
    if-eqz v0, :cond_9

    .line 206
    .line 207
    invoke-virtual {v2}, Ldl0;->z()V

    .line 208
    .line 209
    .line 210
    iget v0, v2, Ldl0;->Y:I

    .line 211
    .line 212
    const/4 v3, -0x1

    .line 213
    if-eq v0, v3, :cond_9

    .line 214
    .line 215
    invoke-static {v2}, Ldl0;->d(Ldl0;)Ldl0;

    .line 216
    .line 217
    .line 218
    move-result-object v2

    .line 219
    if-eqz v2, :cond_9

    .line 220
    .line 221
    iput v4, v2, Ldl0;->Y:I

    .line 222
    .line 223
    :cond_9
    :goto_4
    check-cast v6, Ldh;

    .line 224
    .line 225
    invoke-virtual {v6, v1, v2}, Ldh;->e(ILjava/lang/Object;)V

    .line 226
    .line 227
    .line 228
    return-void

    .line 229
    :cond_a
    iget-object v0, v0, Lzd2;->g:Lfh1;

    .line 230
    .line 231
    invoke-virtual {v0, v2, v1}, Lfh1;->f(Ldl0;I)Z

    .line 232
    .line 233
    .line 234
    move-result v1

    .line 235
    if-eqz v1, :cond_b

    .line 236
    .line 237
    if-nez v3, :cond_c

    .line 238
    .line 239
    invoke-virtual {v8}, Lth;->f()Z

    .line 240
    .line 241
    .line 242
    move-result v1

    .line 243
    if-nez v1, :cond_c

    .line 244
    .line 245
    :cond_b
    return-void

    .line 246
    :cond_c
    invoke-virtual {v0}, Lfh1;->d()Z

    .line 247
    .line 248
    .line 249
    return-void
.end method

.method public final j(Ldl0;Lce2;Lg90;Ljava/lang/String;)Lbe1;
    .locals 5

    .line 1
    const-string v0, "x"

    .line 2
    .line 3
    iget-object v1, p0, Lzd2;->e:Li62;

    .line 4
    .line 5
    move-object v2, v1

    .line 6
    check-cast v2, Lth;

    .line 7
    .line 8
    iget-object v2, v2, Lth;->c:Lxf1;

    .line 9
    .line 10
    const-string v3, "ResizeAndRotateProducer"

    .line 11
    .line 12
    invoke-virtual {v2, v1, v3}, Lxf1;->i(Li62;Ljava/lang/String;)Z

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    if-nez v1, :cond_0

    .line 17
    .line 18
    const/4 p0, 0x0

    .line 19
    return-object p0

    .line 20
    :cond_0
    new-instance v1, Ljava/lang/StringBuilder;

    .line 21
    .line 22
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 23
    .line 24
    .line 25
    invoke-virtual {p1}, Ldl0;->z()V

    .line 26
    .line 27
    .line 28
    iget v2, p1, Ldl0;->a0:I

    .line 29
    .line 30
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    invoke-virtual {p1}, Ldl0;->z()V

    .line 37
    .line 38
    .line 39
    iget v2, p1, Ldl0;->b0:I

    .line 40
    .line 41
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 42
    .line 43
    .line 44
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object v1

    .line 48
    if-eqz p2, :cond_1

    .line 49
    .line 50
    new-instance v2, Ljava/lang/StringBuilder;

    .line 51
    .line 52
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 53
    .line 54
    .line 55
    iget v3, p2, Lce2;->a:I

    .line 56
    .line 57
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 58
    .line 59
    .line 60
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 61
    .line 62
    .line 63
    iget p2, p2, Lce2;->b:I

    .line 64
    .line 65
    invoke-virtual {v2, p2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 66
    .line 67
    .line 68
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 69
    .line 70
    .line 71
    move-result-object p2

    .line 72
    goto :goto_0

    .line 73
    :cond_1
    const-string p2, "Unspecified"

    .line 74
    .line 75
    :goto_0
    new-instance v0, Ljava/util/HashMap;

    .line 76
    .line 77
    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    .line 78
    .line 79
    .line 80
    const-string v2, "Image format"

    .line 81
    .line 82
    invoke-virtual {p1}, Ldl0;->z()V

    .line 83
    .line 84
    .line 85
    iget-object p1, p1, Ldl0;->X:Ljc1;

    .line 86
    .line 87
    invoke-static {p1}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    .line 88
    .line 89
    .line 90
    move-result-object p1

    .line 91
    invoke-virtual {v0, v2, p1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 92
    .line 93
    .line 94
    const-string p1, "Original size"

    .line 95
    .line 96
    invoke-virtual {v0, p1, v1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 97
    .line 98
    .line 99
    const-string p1, "Requested size"

    .line 100
    .line 101
    invoke-virtual {v0, p1, p2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 102
    .line 103
    .line 104
    const-string p1, "queueTime"

    .line 105
    .line 106
    iget-object p0, p0, Lzd2;->g:Lfh1;

    .line 107
    .line 108
    monitor-enter p0

    .line 109
    :try_start_0
    iget-wide v1, p0, Lfh1;->i:J

    .line 110
    .line 111
    iget-wide v3, p0, Lfh1;->h:J
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 112
    .line 113
    sub-long/2addr v1, v3

    .line 114
    monitor-exit p0

    .line 115
    invoke-static {v1, v2}, Ljava/lang/String;->valueOf(J)Ljava/lang/String;

    .line 116
    .line 117
    .line 118
    move-result-object p0

    .line 119
    invoke-virtual {v0, p1, p0}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 120
    .line 121
    .line 122
    const-string p0, "Transcoder id"

    .line 123
    .line 124
    invoke-virtual {v0, p0, p4}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 125
    .line 126
    .line 127
    const-string p0, "Transcoding result"

    .line 128
    .line 129
    invoke-static {p3}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    .line 130
    .line 131
    .line 132
    move-result-object p1

    .line 133
    invoke-virtual {v0, p0, p1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 134
    .line 135
    .line 136
    new-instance p0, Lbe1;

    .line 137
    .line 138
    invoke-direct {p0, v0}, Ljava/util/HashMap;-><init>(Ljava/util/Map;)V

    .line 139
    .line 140
    .line 141
    return-object p0

    .line 142
    :goto_1
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 143
    throw p1

    .line 144
    :catchall_0
    move-exception p1

    .line 145
    goto :goto_1
.end method
