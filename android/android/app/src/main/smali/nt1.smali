.class public final Lnt1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ljr0;

.field public final b:Lag3;

.field public final c:Ljava/util/ArrayList;

.field public final d:Ljava/util/ArrayList;

.field public final e:Ljava/util/concurrent/atomic/AtomicBoolean;

.field public final f:Leo2;

.field public final g:I

.field public h:J

.field public i:J

.field public j:Z

.field public k:J

.field public l:J

.field public m:J

.field public n:Le92;

.field public o:J


# direct methods
.method public constructor <init>(Ljr0;Lag3;)V
    .locals 3

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    invoke-static {v0, v1}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 4
    .line 5
    .line 6
    move-result-object v2

    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lnt1;->a:Ljr0;

    .line 11
    .line 12
    iput-object p2, p0, Lnt1;->b:Lag3;

    .line 13
    .line 14
    const p1, 0x61a80

    .line 15
    .line 16
    .line 17
    iput p1, p0, Lnt1;->g:I

    .line 18
    .line 19
    new-instance p1, Ljava/util/ArrayList;

    .line 20
    .line 21
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 22
    .line 23
    .line 24
    iput-object p1, p0, Lnt1;->c:Ljava/util/ArrayList;

    .line 25
    .line 26
    new-instance p1, Ljava/util/ArrayList;

    .line 27
    .line 28
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 29
    .line 30
    .line 31
    iput-object p1, p0, Lnt1;->d:Ljava/util/ArrayList;

    .line 32
    .line 33
    new-instance p1, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 34
    .line 35
    const/4 p2, 0x0

    .line 36
    invoke-direct {p1, p2}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 37
    .line 38
    .line 39
    iput-object p1, p0, Lnt1;->e:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 40
    .line 41
    const/4 p1, 0x1

    .line 42
    iput-boolean p1, p0, Lnt1;->j:Z

    .line 43
    .line 44
    invoke-static {v2, v2}, Le92;->a(Ljava/lang/Long;Ljava/lang/Long;)Le92;

    .line 45
    .line 46
    .line 47
    move-result-object p1

    .line 48
    iput-object p1, p0, Lnt1;->n:Le92;

    .line 49
    .line 50
    iput-wide v0, p0, Lnt1;->o:J

    .line 51
    .line 52
    new-instance p1, Leo2;

    .line 53
    .line 54
    const/16 v0, 0x13

    .line 55
    .line 56
    invoke-direct {p1, v0, p2}, Leo2;-><init>(BZ)V

    .line 57
    .line 58
    .line 59
    invoke-static {p2}, Ljava/nio/ByteBuffer;->allocateDirect(I)Ljava/nio/ByteBuffer;

    .line 60
    .line 61
    .line 62
    move-result-object p2

    .line 63
    iput-object p2, p1, Leo2;->X:Ljava/lang/Object;

    .line 64
    .line 65
    iput-object p1, p0, Lnt1;->f:Leo2;

    .line 66
    .line 67
    return-void
.end method


# virtual methods
.method public final a()V
    .locals 13

    .line 1
    iget-boolean v0, p0, Lnt1;->j:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Lnt1;->d()V

    .line 6
    .line 7
    .line 8
    return-void

    .line 9
    :cond_0
    iget-object v0, p0, Lnt1;->c:Ljava/util/ArrayList;

    .line 10
    .line 11
    iget-object v1, p0, Lnt1;->b:Lag3;

    .line 12
    .line 13
    invoke-static {v0, v1}, Llk;->m(Ljava/util/ArrayList;Lag3;)Ljava/nio/ByteBuffer;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    invoke-virtual {v0}, Ljava/nio/Buffer;->remaining()I

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    add-int/lit8 v2, v1, 0x8

    .line 22
    .line 23
    iget-wide v3, p0, Lnt1;->l:J

    .line 24
    .line 25
    iget-wide v5, p0, Lnt1;->m:J

    .line 26
    .line 27
    sub-long/2addr v3, v5

    .line 28
    int-to-long v5, v2

    .line 29
    cmp-long v2, v3, v5

    .line 30
    .line 31
    const/4 v3, 0x0

    .line 32
    const/4 v4, 0x1

    .line 33
    if-gez v2, :cond_2

    .line 34
    .line 35
    iget-object v2, p0, Lnt1;->n:Le92;

    .line 36
    .line 37
    iget-object v2, v2, Le92;->X:Lk80;

    .line 38
    .line 39
    invoke-virtual {v2}, Lk80;->d()Ljava/lang/Comparable;

    .line 40
    .line 41
    .line 42
    move-result-object v2

    .line 43
    check-cast v2, Ljava/lang/Long;

    .line 44
    .line 45
    invoke-virtual {v2}, Ljava/lang/Long;->longValue()J

    .line 46
    .line 47
    .line 48
    move-result-wide v7

    .line 49
    add-long/2addr v7, v5

    .line 50
    invoke-virtual {p0, v7, v8, v0}, Lnt1;->e(JLjava/nio/ByteBuffer;)V

    .line 51
    .line 52
    .line 53
    iget-wide v7, p0, Lnt1;->l:J

    .line 54
    .line 55
    iget-wide v9, p0, Lnt1;->m:J

    .line 56
    .line 57
    sub-long/2addr v7, v9

    .line 58
    cmp-long v2, v7, v5

    .line 59
    .line 60
    if-ltz v2, :cond_1

    .line 61
    .line 62
    move v2, v4

    .line 63
    goto :goto_0

    .line 64
    :cond_1
    move v2, v3

    .line 65
    :goto_0
    invoke-static {v2}, Lpv3;->i(Z)V

    .line 66
    .line 67
    .line 68
    :cond_2
    iget-wide v5, p0, Lnt1;->m:J

    .line 69
    .line 70
    iget-object v2, p0, Lnt1;->a:Ljr0;

    .line 71
    .line 72
    invoke-virtual {v2, v5, v6}, Ljr0;->d(J)V

    .line 73
    .line 74
    .line 75
    invoke-virtual {v2, v0}, Ljr0;->write(Ljava/nio/ByteBuffer;)I

    .line 76
    .line 77
    .line 78
    iget-object v7, p0, Lnt1;->n:Le92;

    .line 79
    .line 80
    iget-object v7, v7, Le92;->X:Lk80;

    .line 81
    .line 82
    invoke-virtual {v7}, Lk80;->d()Ljava/lang/Comparable;

    .line 83
    .line 84
    .line 85
    move-result-object v7

    .line 86
    check-cast v7, Ljava/lang/Long;

    .line 87
    .line 88
    invoke-virtual {v7}, Ljava/lang/Long;->longValue()J

    .line 89
    .line 90
    .line 91
    move-result-wide v7

    .line 92
    int-to-long v9, v1

    .line 93
    add-long/2addr v9, v5

    .line 94
    sub-long/2addr v7, v9

    .line 95
    const-wide/32 v11, 0x7fffffff

    .line 96
    .line 97
    .line 98
    cmp-long v1, v7, v11

    .line 99
    .line 100
    if-gez v1, :cond_3

    .line 101
    .line 102
    move v3, v4

    .line 103
    :cond_3
    invoke-static {v3}, Lpv3;->i(Z)V

    .line 104
    .line 105
    .line 106
    const/16 v1, 0x8

    .line 107
    .line 108
    invoke-static {v1}, Ljava/nio/ByteBuffer;->allocate(I)Ljava/nio/ByteBuffer;

    .line 109
    .line 110
    .line 111
    move-result-object v1

    .line 112
    long-to-int v3, v7

    .line 113
    invoke-virtual {v1, v3}, Ljava/nio/ByteBuffer;->putInt(I)Ljava/nio/ByteBuffer;

    .line 114
    .line 115
    .line 116
    sget-object v3, Li43;->a:Ljava/util/HashMap;

    .line 117
    .line 118
    sget-object v3, Ljava/nio/charset/StandardCharsets;->UTF_8:Ljava/nio/charset/Charset;

    .line 119
    .line 120
    const-string v4, "free"

    .line 121
    .line 122
    invoke-virtual {v4, v3}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 123
    .line 124
    .line 125
    move-result-object v3

    .line 126
    invoke-virtual {v1, v3}, Ljava/nio/ByteBuffer;->put([B)Ljava/nio/ByteBuffer;

    .line 127
    .line 128
    .line 129
    invoke-virtual {v1}, Ljava/nio/ByteBuffer;->flip()Ljava/nio/Buffer;

    .line 130
    .line 131
    .line 132
    invoke-virtual {v2, v1}, Ljr0;->write(Ljava/nio/ByteBuffer;)I

    .line 133
    .line 134
    .line 135
    iput-wide v5, p0, Lnt1;->l:J

    .line 136
    .line 137
    iget-wide v3, p0, Lnt1;->k:J

    .line 138
    .line 139
    sub-long v3, v5, v3

    .line 140
    .line 141
    invoke-virtual {p0, v3, v4}, Lnt1;->f(J)V

    .line 142
    .line 143
    .line 144
    invoke-static {v5, v6}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 145
    .line 146
    .line 147
    move-result-object v1

    .line 148
    invoke-virtual {v0}, Ljava/nio/Buffer;->limit()I

    .line 149
    .line 150
    .line 151
    move-result v0

    .line 152
    int-to-long v3, v0

    .line 153
    add-long/2addr v5, v3

    .line 154
    invoke-static {v5, v6}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 155
    .line 156
    .line 157
    move-result-object v0

    .line 158
    invoke-static {v1, v0}, Le92;->a(Ljava/lang/Long;Ljava/lang/Long;)Le92;

    .line 159
    .line 160
    .line 161
    move-result-object v0

    .line 162
    iput-object v0, p0, Lnt1;->n:Le92;

    .line 163
    .line 164
    iget-object p0, v2, Ljr0;->X:Ljava/nio/channels/FileChannel;

    .line 165
    .line 166
    invoke-virtual {p0, v9, v10}, Ljava/nio/channels/FileChannel;->truncate(J)Ljava/nio/channels/FileChannel;

    .line 167
    .line 168
    .line 169
    return-void
.end method

.method public final b()V
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    move v2, v1

    .line 5
    :goto_0
    iget-object v3, v0, Lnt1;->c:Ljava/util/ArrayList;

    .line 6
    .line 7
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 8
    .line 9
    .line 10
    move-result v4

    .line 11
    if-ge v2, v4, :cond_0

    .line 12
    .line 13
    invoke-virtual {v3, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object v3

    .line 17
    check-cast v3, Lqy2;

    .line 18
    .line 19
    invoke-virtual {v0, v3}, Lnt1;->g(Lqy2;)V

    .line 20
    .line 21
    .line 22
    add-int/lit8 v2, v2, 0x1

    .line 23
    .line 24
    goto :goto_0

    .line 25
    :cond_0
    move v2, v1

    .line 26
    :goto_1
    iget-object v3, v0, Lnt1;->d:Ljava/util/ArrayList;

    .line 27
    .line 28
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 29
    .line 30
    .line 31
    move-result v4

    .line 32
    if-ge v2, v4, :cond_1

    .line 33
    .line 34
    invoke-virtual {v3, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    move-result-object v3

    .line 38
    check-cast v3, Lqy2;

    .line 39
    .line 40
    invoke-virtual {v0, v3}, Lnt1;->g(Lqy2;)V

    .line 41
    .line 42
    .line 43
    add-int/lit8 v2, v2, 0x1

    .line 44
    .line 45
    goto :goto_1

    .line 46
    :cond_1
    iget-object v2, v0, Lnt1;->e:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 47
    .line 48
    invoke-virtual {v2}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 49
    .line 50
    .line 51
    move-result v2

    .line 52
    if-eqz v2, :cond_7

    .line 53
    .line 54
    invoke-virtual {v0}, Lnt1;->a()V

    .line 55
    .line 56
    .line 57
    invoke-virtual {v3}, Ljava/util/ArrayList;->isEmpty()Z

    .line 58
    .line 59
    .line 60
    move-result v2

    .line 61
    if-nez v2, :cond_7

    .line 62
    .line 63
    new-instance v2, Lmp1;

    .line 64
    .line 65
    const/16 v4, 0x8

    .line 66
    .line 67
    new-array v5, v4, [B

    .line 68
    .line 69
    const/4 v7, 0x7

    .line 70
    :goto_2
    if-ltz v7, :cond_2

    .line 71
    .line 72
    aput-byte v1, v5, v7

    .line 73
    .line 74
    add-int/lit8 v7, v7, -0x1

    .line 75
    .line 76
    goto :goto_2

    .line 77
    :cond_2
    const-string v7, "auxiliary.tracks.offset"

    .line 78
    .line 79
    const/16 v8, 0x4e

    .line 80
    .line 81
    invoke-direct {v2, v7, v5, v8}, Lmp1;-><init>(Ljava/lang/String;[BI)V

    .line 82
    .line 83
    .line 84
    iget-object v5, v0, Lnt1;->b:Lag3;

    .line 85
    .line 86
    invoke-virtual {v5, v2}, Lag3;->F(Lcs1;)V

    .line 87
    .line 88
    .line 89
    invoke-static {}, Llk;->g()Ljava/nio/ByteBuffer;

    .line 90
    .line 91
    .line 92
    move-result-object v9

    .line 93
    new-instance v10, Lag3;

    .line 94
    .line 95
    const/16 v11, 0x13

    .line 96
    .line 97
    invoke-direct {v10, v11}, Lag3;-><init>(B)V

    .line 98
    .line 99
    .line 100
    iget-object v11, v5, Lag3;->Z:Ljava/lang/Object;

    .line 101
    .line 102
    check-cast v11, Lmt1;

    .line 103
    .line 104
    invoke-virtual {v10, v11}, Lag3;->F(Lcs1;)V

    .line 105
    .line 106
    .line 107
    new-instance v11, Lmp1;

    .line 108
    .line 109
    const/4 v12, 0x1

    .line 110
    new-array v13, v12, [B

    .line 111
    .line 112
    aput-byte v12, v13, v1

    .line 113
    .line 114
    const/16 v14, 0x4b

    .line 115
    .line 116
    const-string v15, "auxiliary.tracks.interleaved"

    .line 117
    .line 118
    invoke-direct {v11, v15, v13, v14}, Lmp1;-><init>(Ljava/lang/String;[BI)V

    .line 119
    .line 120
    .line 121
    invoke-virtual {v10, v11}, Lag3;->F(Lcs1;)V

    .line 122
    .line 123
    .line 124
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 125
    .line 126
    .line 127
    move-result v11

    .line 128
    add-int/lit8 v13, v11, 0x2

    .line 129
    .line 130
    new-array v13, v13, [B

    .line 131
    .line 132
    aput-byte v12, v13, v1

    .line 133
    .line 134
    int-to-byte v14, v11

    .line 135
    aput-byte v14, v13, v12

    .line 136
    .line 137
    if-gtz v11, :cond_6

    .line 138
    .line 139
    new-instance v11, Lmp1;

    .line 140
    .line 141
    const-string v14, "auxiliary.tracks.map"

    .line 142
    .line 143
    invoke-direct {v11, v14, v13, v1}, Lmp1;-><init>(Ljava/lang/String;[BI)V

    .line 144
    .line 145
    .line 146
    invoke-virtual {v10, v11}, Lag3;->F(Lcs1;)V

    .line 147
    .line 148
    .line 149
    invoke-static {v3, v10}, Llk;->m(Ljava/util/ArrayList;Lag3;)Ljava/nio/ByteBuffer;

    .line 150
    .line 151
    .line 152
    move-result-object v3

    .line 153
    invoke-virtual {v9}, Ljava/nio/Buffer;->remaining()I

    .line 154
    .line 155
    .line 156
    move-result v10

    .line 157
    invoke-virtual {v3}, Ljava/nio/Buffer;->remaining()I

    .line 158
    .line 159
    .line 160
    move-result v11

    .line 161
    add-int/2addr v11, v10

    .line 162
    int-to-long v10, v11

    .line 163
    const/16 v13, 0x10

    .line 164
    .line 165
    invoke-static {v13}, Ljava/nio/ByteBuffer;->allocate(I)Ljava/nio/ByteBuffer;

    .line 166
    .line 167
    .line 168
    move-result-object v13

    .line 169
    invoke-virtual {v13, v12}, Ljava/nio/ByteBuffer;->putInt(I)Ljava/nio/ByteBuffer;

    .line 170
    .line 171
    .line 172
    sget-object v14, Li43;->a:Ljava/util/HashMap;

    .line 173
    .line 174
    sget-object v14, Ljava/nio/charset/StandardCharsets;->UTF_8:Ljava/nio/charset/Charset;

    .line 175
    .line 176
    const-string v15, "axte"

    .line 177
    .line 178
    invoke-virtual {v15, v14}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 179
    .line 180
    .line 181
    move-result-object v14

    .line 182
    invoke-virtual {v13, v14}, Ljava/nio/ByteBuffer;->put([B)Ljava/nio/ByteBuffer;

    .line 183
    .line 184
    .line 185
    const-wide/16 v14, 0x10

    .line 186
    .line 187
    add-long/2addr v10, v14

    .line 188
    invoke-virtual {v13, v10, v11}, Ljava/nio/ByteBuffer;->putLong(J)Ljava/nio/ByteBuffer;

    .line 189
    .line 190
    .line 191
    invoke-virtual {v13}, Ljava/nio/ByteBuffer;->flip()Ljava/nio/Buffer;

    .line 192
    .line 193
    .line 194
    filled-new-array {v13, v9, v3}, [Ljava/nio/ByteBuffer;

    .line 195
    .line 196
    .line 197
    move-result-object v3

    .line 198
    invoke-static {v3}, Luv3;->a([Ljava/nio/ByteBuffer;)Ljava/nio/ByteBuffer;

    .line 199
    .line 200
    .line 201
    move-result-object v3

    .line 202
    invoke-virtual {v3}, Ljava/nio/Buffer;->remaining()I

    .line 203
    .line 204
    .line 205
    move-result v9

    .line 206
    int-to-long v9, v9

    .line 207
    new-instance v11, Lmp1;

    .line 208
    .line 209
    new-array v13, v4, [B

    .line 210
    .line 211
    const/4 v14, 0x7

    .line 212
    :goto_3
    const-wide/16 v15, 0xff

    .line 213
    .line 214
    move-object/from16 v18, v7

    .line 215
    .line 216
    if-ltz v14, :cond_3

    .line 217
    .line 218
    and-long v6, v9, v15

    .line 219
    .line 220
    long-to-int v6, v6

    .line 221
    int-to-byte v6, v6

    .line 222
    aput-byte v6, v13, v14

    .line 223
    .line 224
    shr-long/2addr v9, v4

    .line 225
    add-int/lit8 v14, v14, -0x1

    .line 226
    .line 227
    move-object/from16 v7, v18

    .line 228
    .line 229
    goto :goto_3

    .line 230
    :cond_3
    const-string v6, "auxiliary.tracks.length"

    .line 231
    .line 232
    invoke-direct {v11, v6, v13, v8}, Lmp1;-><init>(Ljava/lang/String;[BI)V

    .line 233
    .line 234
    .line 235
    invoke-virtual {v5, v11}, Lag3;->F(Lcs1;)V

    .line 236
    .line 237
    .line 238
    invoke-virtual {v0}, Lnt1;->a()V

    .line 239
    .line 240
    .line 241
    iget-object v6, v5, Lag3;->Y:Ljava/lang/Object;

    .line 242
    .line 243
    check-cast v6, Ljava/util/HashSet;

    .line 244
    .line 245
    invoke-virtual {v6, v2}, Ljava/util/HashSet;->remove(Ljava/lang/Object;)Z

    .line 246
    .line 247
    .line 248
    iget-object v2, v0, Lnt1;->a:Ljr0;

    .line 249
    .line 250
    iget-object v6, v2, Ljr0;->X:Ljava/nio/channels/FileChannel;

    .line 251
    .line 252
    invoke-virtual {v6}, Ljava/nio/channels/FileChannel;->size()J

    .line 253
    .line 254
    .line 255
    move-result-wide v9

    .line 256
    new-instance v7, Lmp1;

    .line 257
    .line 258
    new-array v11, v4, [B

    .line 259
    .line 260
    const/16 v17, 0x7

    .line 261
    .line 262
    :goto_4
    if-ltz v17, :cond_4

    .line 263
    .line 264
    and-long v13, v9, v15

    .line 265
    .line 266
    long-to-int v13, v13

    .line 267
    int-to-byte v13, v13

    .line 268
    aput-byte v13, v11, v17

    .line 269
    .line 270
    shr-long/2addr v9, v4

    .line 271
    add-int/lit8 v17, v17, -0x1

    .line 272
    .line 273
    goto :goto_4

    .line 274
    :cond_4
    move-object/from16 v9, v18

    .line 275
    .line 276
    invoke-direct {v7, v9, v11, v8}, Lmp1;-><init>(Ljava/lang/String;[BI)V

    .line 277
    .line 278
    .line 279
    invoke-virtual {v5, v7}, Lag3;->F(Lcs1;)V

    .line 280
    .line 281
    .line 282
    invoke-virtual {v6}, Ljava/nio/channels/FileChannel;->size()J

    .line 283
    .line 284
    .line 285
    move-result-wide v4

    .line 286
    invoke-virtual {v0}, Lnt1;->a()V

    .line 287
    .line 288
    .line 289
    invoke-virtual {v6}, Ljava/nio/channels/FileChannel;->size()J

    .line 290
    .line 291
    .line 292
    move-result-wide v7

    .line 293
    cmp-long v0, v4, v7

    .line 294
    .line 295
    if-nez v0, :cond_5

    .line 296
    .line 297
    move v1, v12

    .line 298
    :cond_5
    invoke-static {v1}, Lpv3;->i(Z)V

    .line 299
    .line 300
    .line 301
    invoke-virtual {v6}, Ljava/nio/channels/FileChannel;->size()J

    .line 302
    .line 303
    .line 304
    move-result-wide v0

    .line 305
    invoke-virtual {v2, v0, v1}, Ljr0;->d(J)V

    .line 306
    .line 307
    .line 308
    invoke-virtual {v2, v3}, Ljr0;->write(Ljava/nio/ByteBuffer;)I

    .line 309
    .line 310
    .line 311
    return-void

    .line 312
    :cond_6
    invoke-virtual {v3, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 313
    .line 314
    .line 315
    move-result-object v0

    .line 316
    check-cast v0, Lqy2;

    .line 317
    .line 318
    iget-object v0, v0, Lqy2;->a:Lfv0;

    .line 319
    .line 320
    const-string v0, "Unsupported auxiliary track type 0"

    .line 321
    .line 322
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 323
    .line 324
    .line 325
    :cond_7
    return-void
.end method

.method public final c(J)V
    .locals 6

    .line 1
    iget-boolean v0, p0, Lnt1;->j:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    iget-wide v0, p0, Lnt1;->m:J

    .line 6
    .line 7
    add-long v2, v0, p1

    .line 8
    .line 9
    iget-wide v4, p0, Lnt1;->l:J

    .line 10
    .line 11
    cmp-long v2, v2, v4

    .line 12
    .line 13
    if-ltz v2, :cond_0

    .line 14
    .line 15
    const v2, 0x3e4ccccd    # 0.2f

    .line 16
    .line 17
    .line 18
    long-to-float v0, v0

    .line 19
    mul-float/2addr v0, v2

    .line 20
    float-to-long v0, v0

    .line 21
    const-wide/32 v2, 0x7a120

    .line 22
    .line 23
    .line 24
    invoke-static {v2, v3, v0, v1}, Ljava/lang/Math;->max(JJ)J

    .line 25
    .line 26
    .line 27
    move-result-wide v0

    .line 28
    const-wide/32 v2, 0x3b9aca00

    .line 29
    .line 30
    .line 31
    invoke-static {v2, v3, v0, v1}, Ljava/lang/Math;->min(JJ)J

    .line 32
    .line 33
    .line 34
    move-result-wide v0

    .line 35
    add-long/2addr v0, p1

    .line 36
    iget-wide p1, p0, Lnt1;->l:J

    .line 37
    .line 38
    add-long/2addr p1, v0

    .line 39
    iget-object v0, p0, Lnt1;->n:Le92;

    .line 40
    .line 41
    iget-object v0, v0, Le92;->X:Lk80;

    .line 42
    .line 43
    invoke-virtual {v0}, Lk80;->d()Ljava/lang/Comparable;

    .line 44
    .line 45
    .line 46
    move-result-object v0

    .line 47
    check-cast v0, Ljava/lang/Long;

    .line 48
    .line 49
    invoke-virtual {v0}, Ljava/lang/Long;->longValue()J

    .line 50
    .line 51
    .line 52
    move-result-wide v0

    .line 53
    invoke-static {p1, p2, v0, v1}, Ljava/lang/Math;->max(JJ)J

    .line 54
    .line 55
    .line 56
    move-result-wide p1

    .line 57
    iget-object v0, p0, Lnt1;->c:Ljava/util/ArrayList;

    .line 58
    .line 59
    iget-object v1, p0, Lnt1;->b:Lag3;

    .line 60
    .line 61
    invoke-static {v0, v1}, Llk;->m(Ljava/util/ArrayList;Lag3;)Ljava/nio/ByteBuffer;

    .line 62
    .line 63
    .line 64
    move-result-object v0

    .line 65
    invoke-virtual {p0, p1, p2, v0}, Lnt1;->e(JLjava/nio/ByteBuffer;)V

    .line 66
    .line 67
    .line 68
    :cond_0
    return-void
.end method

.method public final d()V
    .locals 9

    .line 1
    iget-object v0, p0, Lnt1;->c:Ljava/util/ArrayList;

    .line 2
    .line 3
    iget-object v1, p0, Lnt1;->b:Lag3;

    .line 4
    .line 5
    invoke-static {v0, v1}, Llk;->m(Ljava/util/ArrayList;Lag3;)Ljava/nio/ByteBuffer;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-virtual {v0}, Ljava/nio/Buffer;->remaining()I

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    invoke-virtual {v0}, Ljava/nio/Buffer;->remaining()I

    .line 14
    .line 15
    .line 16
    move-result v2

    .line 17
    add-int/lit8 v2, v2, 0x8

    .line 18
    .line 19
    int-to-long v2, v2

    .line 20
    iget-wide v4, p0, Lnt1;->i:J

    .line 21
    .line 22
    iget-wide v6, p0, Lnt1;->h:J

    .line 23
    .line 24
    sub-long/2addr v4, v6

    .line 25
    cmp-long v2, v2, v4

    .line 26
    .line 27
    const-string v3, "free"

    .line 28
    .line 29
    const-wide/16 v4, 0x8

    .line 30
    .line 31
    iget-object v8, p0, Lnt1;->a:Ljr0;

    .line 32
    .line 33
    if-gtz v2, :cond_0

    .line 34
    .line 35
    invoke-virtual {v8, v6, v7}, Ljr0;->d(J)V

    .line 36
    .line 37
    .line 38
    invoke-virtual {v8, v0}, Ljr0;->write(Ljava/nio/ByteBuffer;)I

    .line 39
    .line 40
    .line 41
    iget-wide v0, p0, Lnt1;->i:J

    .line 42
    .line 43
    iget-object v2, v8, Ljr0;->X:Ljava/nio/channels/FileChannel;

    .line 44
    .line 45
    invoke-virtual {v2}, Ljava/nio/channels/FileChannel;->position()J

    .line 46
    .line 47
    .line 48
    move-result-wide v6

    .line 49
    sub-long/2addr v0, v6

    .line 50
    sub-long/2addr v0, v4

    .line 51
    long-to-int v0, v0

    .line 52
    invoke-static {v0}, Ljava/nio/ByteBuffer;->allocate(I)Ljava/nio/ByteBuffer;

    .line 53
    .line 54
    .line 55
    move-result-object v0

    .line 56
    invoke-static {v3, v0}, Luv3;->d(Ljava/lang/String;Ljava/nio/ByteBuffer;)Ljava/nio/ByteBuffer;

    .line 57
    .line 58
    .line 59
    move-result-object v0

    .line 60
    invoke-virtual {v8, v0}, Ljr0;->write(Ljava/nio/ByteBuffer;)I

    .line 61
    .line 62
    .line 63
    goto :goto_0

    .line 64
    :cond_0
    const/4 v2, 0x0

    .line 65
    iput-boolean v2, p0, Lnt1;->j:Z

    .line 66
    .line 67
    iget-wide v6, p0, Lnt1;->m:J

    .line 68
    .line 69
    iput-wide v6, p0, Lnt1;->l:J

    .line 70
    .line 71
    invoke-virtual {v8, v6, v7}, Ljr0;->d(J)V

    .line 72
    .line 73
    .line 74
    invoke-virtual {v8, v0}, Ljr0;->write(Ljava/nio/ByteBuffer;)I

    .line 75
    .line 76
    .line 77
    iget-wide v6, p0, Lnt1;->l:J

    .line 78
    .line 79
    invoke-static {v6, v7}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 80
    .line 81
    .line 82
    move-result-object v0

    .line 83
    iget-wide v6, p0, Lnt1;->l:J

    .line 84
    .line 85
    int-to-long v1, v1

    .line 86
    add-long/2addr v6, v1

    .line 87
    invoke-static {v6, v7}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 88
    .line 89
    .line 90
    move-result-object v1

    .line 91
    invoke-static {v0, v1}, Le92;->a(Ljava/lang/Long;Ljava/lang/Long;)Le92;

    .line 92
    .line 93
    .line 94
    move-result-object v0

    .line 95
    iput-object v0, p0, Lnt1;->n:Le92;

    .line 96
    .line 97
    iget-wide v0, p0, Lnt1;->i:J

    .line 98
    .line 99
    iget-wide v6, p0, Lnt1;->h:J

    .line 100
    .line 101
    sub-long/2addr v0, v6

    .line 102
    sub-long/2addr v0, v4

    .line 103
    long-to-int v0, v0

    .line 104
    invoke-static {v0}, Ljava/nio/ByteBuffer;->allocate(I)Ljava/nio/ByteBuffer;

    .line 105
    .line 106
    .line 107
    move-result-object v0

    .line 108
    invoke-static {v3, v0}, Luv3;->d(Ljava/lang/String;Ljava/nio/ByteBuffer;)Ljava/nio/ByteBuffer;

    .line 109
    .line 110
    .line 111
    move-result-object v0

    .line 112
    iget-wide v1, p0, Lnt1;->h:J

    .line 113
    .line 114
    invoke-virtual {v8, v1, v2}, Ljr0;->d(J)V

    .line 115
    .line 116
    .line 117
    invoke-virtual {v8, v0}, Ljr0;->write(Ljava/nio/ByteBuffer;)I

    .line 118
    .line 119
    .line 120
    :goto_0
    iget-wide v0, p0, Lnt1;->m:J

    .line 121
    .line 122
    iget-wide v2, p0, Lnt1;->k:J

    .line 123
    .line 124
    sub-long/2addr v0, v2

    .line 125
    invoke-virtual {p0, v0, v1}, Lnt1;->f(J)V

    .line 126
    .line 127
    .line 128
    return-void
.end method

.method public final e(JLjava/nio/ByteBuffer;)V
    .locals 5

    .line 1
    iget-object v0, p0, Lnt1;->n:Le92;

    .line 2
    .line 3
    iget-object v0, v0, Le92;->X:Lk80;

    .line 4
    .line 5
    invoke-virtual {v0}, Lk80;->d()Ljava/lang/Comparable;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    check-cast v0, Ljava/lang/Long;

    .line 10
    .line 11
    invoke-virtual {v0}, Ljava/lang/Long;->longValue()J

    .line 12
    .line 13
    .line 14
    move-result-wide v0

    .line 15
    cmp-long v0, p1, v0

    .line 16
    .line 17
    const/4 v1, 0x0

    .line 18
    const/4 v2, 0x1

    .line 19
    if-ltz v0, :cond_0

    .line 20
    .line 21
    move v0, v2

    .line 22
    goto :goto_0

    .line 23
    :cond_0
    move v0, v1

    .line 24
    :goto_0
    invoke-static {v0}, Lpv3;->i(Z)V

    .line 25
    .line 26
    .line 27
    iget-wide v3, p0, Lnt1;->l:J

    .line 28
    .line 29
    cmp-long v0, p1, v3

    .line 30
    .line 31
    if-ltz v0, :cond_1

    .line 32
    .line 33
    move v1, v2

    .line 34
    :cond_1
    invoke-static {v1}, Lpv3;->i(Z)V

    .line 35
    .line 36
    .line 37
    iget-object v0, p0, Lnt1;->a:Ljr0;

    .line 38
    .line 39
    invoke-virtual {v0, p1, p2}, Ljr0;->d(J)V

    .line 40
    .line 41
    .line 42
    const-string v1, "free"

    .line 43
    .line 44
    invoke-virtual {p3}, Ljava/nio/ByteBuffer;->duplicate()Ljava/nio/ByteBuffer;

    .line 45
    .line 46
    .line 47
    move-result-object v2

    .line 48
    invoke-static {v1, v2}, Luv3;->d(Ljava/lang/String;Ljava/nio/ByteBuffer;)Ljava/nio/ByteBuffer;

    .line 49
    .line 50
    .line 51
    move-result-object v1

    .line 52
    invoke-virtual {v0, v1}, Ljr0;->write(Ljava/nio/ByteBuffer;)I

    .line 53
    .line 54
    .line 55
    const-wide/16 v0, 0x8

    .line 56
    .line 57
    add-long/2addr v0, p1

    .line 58
    iput-wide v0, p0, Lnt1;->l:J

    .line 59
    .line 60
    iget-wide v2, p0, Lnt1;->k:J

    .line 61
    .line 62
    sub-long/2addr v0, v2

    .line 63
    invoke-virtual {p0, v0, v1}, Lnt1;->f(J)V

    .line 64
    .line 65
    .line 66
    invoke-static {p1, p2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 67
    .line 68
    .line 69
    move-result-object v0

    .line 70
    invoke-virtual {p3}, Ljava/nio/Buffer;->remaining()I

    .line 71
    .line 72
    .line 73
    move-result p3

    .line 74
    int-to-long v1, p3

    .line 75
    add-long/2addr p1, v1

    .line 76
    invoke-static {p1, p2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 77
    .line 78
    .line 79
    move-result-object p1

    .line 80
    invoke-static {v0, p1}, Le92;->a(Ljava/lang/Long;Ljava/lang/Long;)Le92;

    .line 81
    .line 82
    .line 83
    move-result-object p1

    .line 84
    iput-object p1, p0, Lnt1;->n:Le92;

    .line 85
    .line 86
    return-void
.end method

.method public final f(J)V
    .locals 4

    .line 1
    iget-wide v0, p0, Lnt1;->k:J

    .line 2
    .line 3
    const-wide/16 v2, 0x8

    .line 4
    .line 5
    add-long/2addr v0, v2

    .line 6
    iget-object p0, p0, Lnt1;->a:Ljr0;

    .line 7
    .line 8
    invoke-virtual {p0, v0, v1}, Ljr0;->d(J)V

    .line 9
    .line 10
    .line 11
    const/16 v0, 0x8

    .line 12
    .line 13
    invoke-static {v0}, Ljava/nio/ByteBuffer;->allocate(I)Ljava/nio/ByteBuffer;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    invoke-virtual {v0, p1, p2}, Ljava/nio/ByteBuffer;->putLong(J)Ljava/nio/ByteBuffer;

    .line 18
    .line 19
    .line 20
    invoke-virtual {v0}, Ljava/nio/ByteBuffer;->flip()Ljava/nio/Buffer;

    .line 21
    .line 22
    .line 23
    invoke-virtual {p0, v0}, Ljr0;->write(Ljava/nio/ByteBuffer;)I

    .line 24
    .line 25
    .line 26
    return-void
.end method

.method public final g(Lqy2;)V
    .locals 14

    .line 1
    iget-object v0, p0, Lnt1;->a:Ljr0;

    .line 2
    .line 3
    iget-object v1, v0, Ljr0;->X:Ljava/nio/channels/FileChannel;

    .line 4
    .line 5
    iget-object v2, p1, Lqy2;->f:Ljava/util/ArrayDeque;

    .line 6
    .line 7
    invoke-virtual {v2}, Ljava/util/ArrayDeque;->size()I

    .line 8
    .line 9
    .line 10
    move-result v3

    .line 11
    iget-object v4, p1, Lqy2;->e:Ljava/util/ArrayDeque;

    .line 12
    .line 13
    invoke-virtual {v4}, Ljava/util/ArrayDeque;->size()I

    .line 14
    .line 15
    .line 16
    move-result v5

    .line 17
    const/4 v6, 0x0

    .line 18
    const/4 v7, 0x1

    .line 19
    if-ne v3, v5, :cond_0

    .line 20
    .line 21
    move v3, v7

    .line 22
    goto :goto_0

    .line 23
    :cond_0
    move v3, v6

    .line 24
    :goto_0
    invoke-static {v3}, Lpv3;->i(Z)V

    .line 25
    .line 26
    .line 27
    invoke-virtual {v4}, Ljava/util/ArrayDeque;->isEmpty()Z

    .line 28
    .line 29
    .line 30
    move-result v3

    .line 31
    if-eqz v3, :cond_1

    .line 32
    .line 33
    return-void

    .line 34
    :cond_1
    iget-object v3, p0, Lnt1;->e:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 35
    .line 36
    invoke-virtual {v3, v7}, Ljava/util/concurrent/atomic/AtomicBoolean;->getAndSet(Z)Z

    .line 37
    .line 38
    .line 39
    move-result v3

    .line 40
    const-wide/16 v8, 0x0

    .line 41
    .line 42
    if-nez v3, :cond_4

    .line 43
    .line 44
    invoke-virtual {v0, v8, v9}, Ljr0;->d(J)V

    .line 45
    .line 46
    .line 47
    invoke-static {}, Llk;->g()Ljava/nio/ByteBuffer;

    .line 48
    .line 49
    .line 50
    move-result-object v3

    .line 51
    invoke-virtual {v0, v3}, Ljr0;->write(Ljava/nio/ByteBuffer;)I

    .line 52
    .line 53
    .line 54
    iget v3, p0, Lnt1;->g:I

    .line 55
    .line 56
    if-lez v3, :cond_2

    .line 57
    .line 58
    invoke-virtual {v1}, Ljava/nio/channels/FileChannel;->position()J

    .line 59
    .line 60
    .line 61
    move-result-wide v10

    .line 62
    iput-wide v10, p0, Lnt1;->h:J

    .line 63
    .line 64
    const-string v5, "free"

    .line 65
    .line 66
    invoke-static {v3}, Ljava/nio/ByteBuffer;->allocate(I)Ljava/nio/ByteBuffer;

    .line 67
    .line 68
    .line 69
    move-result-object v3

    .line 70
    invoke-static {v5, v3}, Luv3;->d(Ljava/lang/String;Ljava/nio/ByteBuffer;)Ljava/nio/ByteBuffer;

    .line 71
    .line 72
    .line 73
    move-result-object v3

    .line 74
    invoke-virtual {v0, v3}, Ljr0;->write(Ljava/nio/ByteBuffer;)I

    .line 75
    .line 76
    .line 77
    invoke-virtual {v1}, Ljava/nio/channels/FileChannel;->position()J

    .line 78
    .line 79
    .line 80
    move-result-wide v10

    .line 81
    iput-wide v10, p0, Lnt1;->i:J

    .line 82
    .line 83
    :cond_2
    invoke-virtual {v1}, Ljava/nio/channels/FileChannel;->position()J

    .line 84
    .line 85
    .line 86
    move-result-wide v10

    .line 87
    iput-wide v10, p0, Lnt1;->k:J

    .line 88
    .line 89
    const/16 v3, 0x10

    .line 90
    .line 91
    invoke-static {v3}, Ljava/nio/ByteBuffer;->allocate(I)Ljava/nio/ByteBuffer;

    .line 92
    .line 93
    .line 94
    move-result-object v3

    .line 95
    invoke-virtual {v3, v7}, Ljava/nio/ByteBuffer;->putInt(I)Ljava/nio/ByteBuffer;

    .line 96
    .line 97
    .line 98
    sget-object v5, Li43;->a:Ljava/util/HashMap;

    .line 99
    .line 100
    sget-object v5, Ljava/nio/charset/StandardCharsets;->UTF_8:Ljava/nio/charset/Charset;

    .line 101
    .line 102
    const-string v10, "mdat"

    .line 103
    .line 104
    invoke-virtual {v10, v5}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 105
    .line 106
    .line 107
    move-result-object v5

    .line 108
    invoke-virtual {v3, v5}, Ljava/nio/ByteBuffer;->put([B)Ljava/nio/ByteBuffer;

    .line 109
    .line 110
    .line 111
    const-wide/16 v10, 0x10

    .line 112
    .line 113
    invoke-virtual {v3, v10, v11}, Ljava/nio/ByteBuffer;->putLong(J)Ljava/nio/ByteBuffer;

    .line 114
    .line 115
    .line 116
    invoke-virtual {v3}, Ljava/nio/ByteBuffer;->flip()Ljava/nio/Buffer;

    .line 117
    .line 118
    .line 119
    invoke-virtual {v0, v3}, Ljr0;->write(Ljava/nio/ByteBuffer;)I

    .line 120
    .line 121
    .line 122
    iget-wide v12, p0, Lnt1;->k:J

    .line 123
    .line 124
    add-long/2addr v12, v10

    .line 125
    iput-wide v12, p0, Lnt1;->m:J

    .line 126
    .line 127
    iget-boolean v3, p0, Lnt1;->j:Z

    .line 128
    .line 129
    if-eqz v3, :cond_3

    .line 130
    .line 131
    const-wide v12, 0x7fffffffffffffffL

    .line 132
    .line 133
    .line 134
    .line 135
    .line 136
    :cond_3
    iput-wide v12, p0, Lnt1;->l:J

    .line 137
    .line 138
    :cond_4
    invoke-virtual {v2}, Ljava/util/ArrayDeque;->iterator()Ljava/util/Iterator;

    .line 139
    .line 140
    .line 141
    move-result-object v3

    .line 142
    :goto_1
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 143
    .line 144
    .line 145
    move-result v5

    .line 146
    if-eqz v5, :cond_5

    .line 147
    .line 148
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 149
    .line 150
    .line 151
    move-result-object v5

    .line 152
    check-cast v5, Ljava/nio/ByteBuffer;

    .line 153
    .line 154
    invoke-virtual {v5}, Ljava/nio/Buffer;->limit()I

    .line 155
    .line 156
    .line 157
    move-result v5

    .line 158
    int-to-long v10, v5

    .line 159
    add-long/2addr v8, v10

    .line 160
    goto :goto_1

    .line 161
    :cond_5
    invoke-virtual {p0, v8, v9}, Lnt1;->c(J)V

    .line 162
    .line 163
    .line 164
    iget-object v3, p1, Lqy2;->c:Ljava/util/ArrayList;

    .line 165
    .line 166
    iget-wide v8, p0, Lnt1;->m:J

    .line 167
    .line 168
    invoke-static {v8, v9}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 169
    .line 170
    .line 171
    move-result-object v5

    .line 172
    invoke-virtual {v3, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 173
    .line 174
    .line 175
    iget-object v3, p1, Lqy2;->d:Ljava/util/ArrayList;

    .line 176
    .line 177
    invoke-virtual {v4}, Ljava/util/ArrayDeque;->size()I

    .line 178
    .line 179
    .line 180
    move-result v5

    .line 181
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 182
    .line 183
    .line 184
    move-result-object v5

    .line 185
    invoke-virtual {v3, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 186
    .line 187
    .line 188
    :cond_6
    invoke-virtual {v4}, Ljava/util/ArrayDeque;->removeFirst()Ljava/lang/Object;

    .line 189
    .line 190
    .line 191
    move-result-object v3

    .line 192
    check-cast v3, Lwk;

    .line 193
    .line 194
    invoke-virtual {v2}, Ljava/util/ArrayDeque;->removeFirst()Ljava/lang/Object;

    .line 195
    .line 196
    .line 197
    move-result-object v5

    .line 198
    check-cast v5, Ljava/nio/ByteBuffer;

    .line 199
    .line 200
    iget-object v8, p1, Lqy2;->a:Lfv0;

    .line 201
    .line 202
    iget-object v9, v8, Lfv0;->h:Ljava/lang/String;

    .line 203
    .line 204
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 205
    .line 206
    .line 207
    const-string v10, "video/dolby-vision"

    .line 208
    .line 209
    invoke-virtual {v9, v10}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 210
    .line 211
    .line 212
    move-result v10

    .line 213
    iget-object v11, p0, Lnt1;->f:Leo2;

    .line 214
    .line 215
    if-eqz v10, :cond_7

    .line 216
    .line 217
    invoke-static {v8}, Llk;->i(Lfv0;)Landroid/util/Pair;

    .line 218
    .line 219
    .line 220
    move-result-object v8

    .line 221
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 222
    .line 223
    .line 224
    iget-object v8, v8, Landroid/util/Pair;->first:Ljava/lang/Object;

    .line 225
    .line 226
    check-cast v8, Ljava/lang/Integer;

    .line 227
    .line 228
    invoke-virtual {v8}, Ljava/lang/Integer;->intValue()I

    .line 229
    .line 230
    .line 231
    move-result v8

    .line 232
    const/16 v9, 0xa

    .line 233
    .line 234
    if-eq v8, v9, :cond_e

    .line 235
    .line 236
    goto :goto_2

    .line 237
    :cond_7
    const-string v8, "video/avc"

    .line 238
    .line 239
    invoke-virtual {v9, v8}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 240
    .line 241
    .line 242
    move-result v8

    .line 243
    if-nez v8, :cond_8

    .line 244
    .line 245
    const-string v8, "video/hevc"

    .line 246
    .line 247
    invoke-virtual {v9, v8}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 248
    .line 249
    .line 250
    move-result v8

    .line 251
    if-eqz v8, :cond_e

    .line 252
    .line 253
    :cond_8
    :goto_2
    sget-object v8, Lfw1;->X:Lfw1;

    .line 254
    .line 255
    invoke-virtual {v5}, Ljava/nio/Buffer;->hasRemaining()Z

    .line 256
    .line 257
    .line 258
    move-result v8

    .line 259
    if-eqz v8, :cond_d

    .line 260
    .line 261
    invoke-static {v5}, Ltu3;->a(Ljava/nio/ByteBuffer;)Lvc2;

    .line 262
    .line 263
    .line 264
    move-result-object v8

    .line 265
    move v9, v6

    .line 266
    move v10, v9

    .line 267
    :goto_3
    iget v12, v8, Lvc2;->b0:I

    .line 268
    .line 269
    if-ge v9, v12, :cond_9

    .line 270
    .line 271
    invoke-virtual {v8, v9}, Lvc2;->get(I)Ljava/lang/Object;

    .line 272
    .line 273
    .line 274
    move-result-object v12

    .line 275
    check-cast v12, Ljava/nio/ByteBuffer;

    .line 276
    .line 277
    invoke-virtual {v12}, Ljava/nio/Buffer;->remaining()I

    .line 278
    .line 279
    .line 280
    move-result v12

    .line 281
    add-int/lit8 v12, v12, 0x4

    .line 282
    .line 283
    add-int/2addr v10, v12

    .line 284
    add-int/lit8 v9, v9, 0x1

    .line 285
    .line 286
    goto :goto_3

    .line 287
    :cond_9
    if-ltz v10, :cond_a

    .line 288
    .line 289
    move v9, v7

    .line 290
    goto :goto_4

    .line 291
    :cond_a
    move v9, v6

    .line 292
    :goto_4
    invoke-static {v9}, Lpv3;->c(Z)V

    .line 293
    .line 294
    .line 295
    iget-object v9, v11, Leo2;->X:Ljava/lang/Object;

    .line 296
    .line 297
    check-cast v9, Ljava/nio/ByteBuffer;

    .line 298
    .line 299
    invoke-virtual {v9}, Ljava/nio/Buffer;->remaining()I

    .line 300
    .line 301
    .line 302
    move-result v9

    .line 303
    if-ge v9, v10, :cond_b

    .line 304
    .line 305
    iget-object v9, v11, Leo2;->X:Ljava/lang/Object;

    .line 306
    .line 307
    check-cast v9, Ljava/nio/ByteBuffer;

    .line 308
    .line 309
    invoke-virtual {v9}, Ljava/nio/Buffer;->capacity()I

    .line 310
    .line 311
    .line 312
    move-result v9

    .line 313
    shl-int/2addr v9, v7

    .line 314
    invoke-static {v10, v9}, Ljava/lang/Math;->max(II)I

    .line 315
    .line 316
    .line 317
    move-result v9

    .line 318
    invoke-static {v9}, Ljava/nio/ByteBuffer;->allocateDirect(I)Ljava/nio/ByteBuffer;

    .line 319
    .line 320
    .line 321
    move-result-object v9

    .line 322
    iput-object v9, v11, Leo2;->X:Ljava/lang/Object;

    .line 323
    .line 324
    :cond_b
    iget-object v9, v11, Leo2;->X:Ljava/lang/Object;

    .line 325
    .line 326
    check-cast v9, Ljava/nio/ByteBuffer;

    .line 327
    .line 328
    invoke-virtual {v9}, Ljava/nio/ByteBuffer;->slice()Ljava/nio/ByteBuffer;

    .line 329
    .line 330
    .line 331
    move-result-object v9

    .line 332
    iget-object v12, v11, Leo2;->X:Ljava/lang/Object;

    .line 333
    .line 334
    check-cast v12, Ljava/nio/ByteBuffer;

    .line 335
    .line 336
    invoke-virtual {v12}, Ljava/nio/Buffer;->position()I

    .line 337
    .line 338
    .line 339
    move-result v13

    .line 340
    add-int/2addr v13, v10

    .line 341
    invoke-virtual {v12, v13}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    .line 342
    .line 343
    .line 344
    invoke-virtual {v9, v10}, Ljava/nio/ByteBuffer;->limit(I)Ljava/nio/Buffer;

    .line 345
    .line 346
    .line 347
    move v10, v6

    .line 348
    :goto_5
    iget v12, v8, Lvc2;->b0:I

    .line 349
    .line 350
    if-ge v10, v12, :cond_c

    .line 351
    .line 352
    invoke-virtual {v8, v10}, Lvc2;->get(I)Ljava/lang/Object;

    .line 353
    .line 354
    .line 355
    move-result-object v12

    .line 356
    check-cast v12, Ljava/nio/ByteBuffer;

    .line 357
    .line 358
    invoke-virtual {v12}, Ljava/nio/Buffer;->remaining()I

    .line 359
    .line 360
    .line 361
    move-result v13

    .line 362
    invoke-virtual {v9, v13}, Ljava/nio/ByteBuffer;->putInt(I)Ljava/nio/ByteBuffer;

    .line 363
    .line 364
    .line 365
    invoke-virtual {v9, v12}, Ljava/nio/ByteBuffer;->put(Ljava/nio/ByteBuffer;)Ljava/nio/ByteBuffer;

    .line 366
    .line 367
    .line 368
    add-int/lit8 v10, v10, 0x1

    .line 369
    .line 370
    goto :goto_5

    .line 371
    :cond_c
    invoke-virtual {v9}, Ljava/nio/ByteBuffer;->rewind()Ljava/nio/Buffer;

    .line 372
    .line 373
    .line 374
    invoke-virtual {v5}, Ljava/nio/Buffer;->limit()I

    .line 375
    .line 376
    .line 377
    move-result v8

    .line 378
    invoke-virtual {v5, v8}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    .line 379
    .line 380
    .line 381
    move-object v5, v9

    .line 382
    :cond_d
    new-instance v8, Lwk;

    .line 383
    .line 384
    iget-wide v9, v3, Lwk;->a:J

    .line 385
    .line 386
    invoke-virtual {v5}, Ljava/nio/Buffer;->remaining()I

    .line 387
    .line 388
    .line 389
    move-result v12

    .line 390
    iget v3, v3, Lwk;->c:I

    .line 391
    .line 392
    invoke-direct {v8, v12, v3, v9, v10}, Lwk;-><init>(IIJ)V

    .line 393
    .line 394
    .line 395
    move-object v3, v8

    .line 396
    :cond_e
    invoke-virtual {v5}, Ljava/nio/Buffer;->remaining()I

    .line 397
    .line 398
    .line 399
    move-result v8

    .line 400
    int-to-long v8, v8

    .line 401
    invoke-virtual {p0, v8, v9}, Lnt1;->c(J)V

    .line 402
    .line 403
    .line 404
    iget-wide v8, p0, Lnt1;->m:J

    .line 405
    .line 406
    invoke-virtual {v0, v8, v9}, Ljr0;->d(J)V

    .line 407
    .line 408
    .line 409
    iget-wide v8, p0, Lnt1;->m:J

    .line 410
    .line 411
    invoke-virtual {v1, v5}, Ljava/nio/channels/FileChannel;->write(Ljava/nio/ByteBuffer;)I

    .line 412
    .line 413
    .line 414
    move-result v5

    .line 415
    int-to-long v12, v5

    .line 416
    add-long/2addr v8, v12

    .line 417
    iput-wide v8, p0, Lnt1;->m:J

    .line 418
    .line 419
    iget-object v5, v11, Leo2;->X:Ljava/lang/Object;

    .line 420
    .line 421
    check-cast v5, Ljava/nio/ByteBuffer;

    .line 422
    .line 423
    invoke-virtual {v5}, Ljava/nio/ByteBuffer;->clear()Ljava/nio/Buffer;

    .line 424
    .line 425
    .line 426
    iget-object v5, p1, Lqy2;->b:Ljava/util/ArrayList;

    .line 427
    .line 428
    invoke-virtual {v5, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 429
    .line 430
    .line 431
    invoke-virtual {v4}, Ljava/util/ArrayDeque;->isEmpty()Z

    .line 432
    .line 433
    .line 434
    move-result v3

    .line 435
    if-eqz v3, :cond_6

    .line 436
    .line 437
    iget-wide v0, p0, Lnt1;->m:J

    .line 438
    .line 439
    iget-wide p0, p0, Lnt1;->l:J

    .line 440
    .line 441
    cmp-long p0, v0, p0

    .line 442
    .line 443
    if-gtz p0, :cond_f

    .line 444
    .line 445
    move v6, v7

    .line 446
    :cond_f
    invoke-static {v6}, Lpv3;->i(Z)V

    .line 447
    .line 448
    .line 449
    return-void
.end method

.method public final h(Lqy2;Ljava/nio/ByteBuffer;Lwk;)V
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move-object/from16 v2, p3

    .line 6
    .line 7
    iget-object v3, v1, Lqy2;->a:Lfv0;

    .line 8
    .line 9
    iget-object v4, v3, Lfv0;->h:Ljava/lang/String;

    .line 10
    .line 11
    const-string v5, "video/av01"

    .line 12
    .line 13
    invoke-static {v4, v5}, Ljava/util/Objects;->equals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    move-result v4

    .line 17
    const/4 v6, 0x1

    .line 18
    const/4 v7, 0x0

    .line 19
    if-eqz v4, :cond_e

    .line 20
    .line 21
    iget-object v4, v3, Lfv0;->k:Ljava/util/List;

    .line 22
    .line 23
    invoke-interface {v4}, Ljava/util/List;->isEmpty()Z

    .line 24
    .line 25
    .line 26
    move-result v4

    .line 27
    if-eqz v4, :cond_e

    .line 28
    .line 29
    iget-object v4, v1, Lqy2;->h:[B

    .line 30
    .line 31
    if-nez v4, :cond_e

    .line 32
    .line 33
    invoke-virtual/range {p2 .. p2}, Ljava/nio/ByteBuffer;->duplicate()Ljava/nio/ByteBuffer;

    .line 34
    .line 35
    .line 36
    move-result-object v4

    .line 37
    new-instance v8, Ljava/util/ArrayList;

    .line 38
    .line 39
    invoke-direct {v8}, Ljava/util/ArrayList;-><init>()V

    .line 40
    .line 41
    .line 42
    invoke-virtual {v4}, Ljava/nio/ByteBuffer;->asReadOnlyBuffer()Ljava/nio/ByteBuffer;

    .line 43
    .line 44
    .line 45
    move-result-object v4

    .line 46
    new-instance v9, Ljava/util/ArrayList;

    .line 47
    .line 48
    invoke-direct {v9}, Ljava/util/ArrayList;-><init>()V

    .line 49
    .line 50
    .line 51
    :goto_0
    invoke-virtual {v4}, Ljava/nio/Buffer;->hasRemaining()Z

    .line 52
    .line 53
    .line 54
    move-result v10

    .line 55
    const/16 v11, 0x80

    .line 56
    .line 57
    const/16 v12, 0x8

    .line 58
    .line 59
    if-eqz v10, :cond_3

    .line 60
    .line 61
    :try_start_0
    invoke-virtual {v4}, Ljava/nio/ByteBuffer;->get()B

    .line 62
    .line 63
    .line 64
    move-result v10

    .line 65
    shr-int/lit8 v13, v10, 0x3

    .line 66
    .line 67
    and-int/lit8 v13, v13, 0xf

    .line 68
    .line 69
    shr-int/lit8 v14, v10, 0x2

    .line 70
    .line 71
    and-int/2addr v14, v6

    .line 72
    if-eqz v14, :cond_0

    .line 73
    .line 74
    invoke-virtual {v4}, Ljava/nio/ByteBuffer;->get()B

    .line 75
    .line 76
    .line 77
    :cond_0
    shr-int/lit8 v10, v10, 0x1

    .line 78
    .line 79
    and-int/2addr v10, v6

    .line 80
    if-eqz v10, :cond_1

    .line 81
    .line 82
    move v10, v7

    .line 83
    move v14, v10

    .line 84
    :goto_1
    if-ge v10, v12, :cond_2

    .line 85
    .line 86
    invoke-virtual {v4}, Ljava/nio/ByteBuffer;->get()B

    .line 87
    .line 88
    .line 89
    move-result v15

    .line 90
    and-int/lit8 v16, v15, 0x7f

    .line 91
    .line 92
    mul-int/lit8 v17, v10, 0x7

    .line 93
    .line 94
    shl-int v16, v16, v17

    .line 95
    .line 96
    or-int v14, v14, v16

    .line 97
    .line 98
    and-int/2addr v15, v11

    .line 99
    if-eqz v15, :cond_2

    .line 100
    .line 101
    add-int/lit8 v10, v10, 0x1

    .line 102
    .line 103
    goto :goto_1

    .line 104
    :cond_1
    invoke-virtual {v4}, Ljava/nio/Buffer;->remaining()I

    .line 105
    .line 106
    .line 107
    move-result v14
    :try_end_0
    .catch Ljava/nio/BufferUnderflowException; {:try_start_0 .. :try_end_0} :catch_0

    .line 108
    :cond_2
    invoke-virtual {v4}, Ljava/nio/Buffer;->position()I

    .line 109
    .line 110
    .line 111
    move-result v10

    .line 112
    add-int/2addr v10, v14

    .line 113
    invoke-virtual {v4}, Ljava/nio/Buffer;->limit()I

    .line 114
    .line 115
    .line 116
    move-result v15

    .line 117
    if-gt v10, v15, :cond_3

    .line 118
    .line 119
    invoke-virtual {v4}, Ljava/nio/ByteBuffer;->duplicate()Ljava/nio/ByteBuffer;

    .line 120
    .line 121
    .line 122
    move-result-object v10

    .line 123
    invoke-virtual {v4}, Ljava/nio/Buffer;->position()I

    .line 124
    .line 125
    .line 126
    move-result v11

    .line 127
    add-int/2addr v11, v14

    .line 128
    invoke-virtual {v10, v11}, Ljava/nio/ByteBuffer;->limit(I)Ljava/nio/Buffer;

    .line 129
    .line 130
    .line 131
    new-instance v11, Lqx1;

    .line 132
    .line 133
    invoke-direct {v11, v13, v10}, Lqx1;-><init>(ILjava/nio/ByteBuffer;)V

    .line 134
    .line 135
    .line 136
    invoke-virtual {v9, v11}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 137
    .line 138
    .line 139
    invoke-virtual {v4}, Ljava/nio/Buffer;->position()I

    .line 140
    .line 141
    .line 142
    move-result v10

    .line 143
    add-int/2addr v10, v14

    .line 144
    invoke-virtual {v4, v10}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    .line 145
    .line 146
    .line 147
    goto :goto_0

    .line 148
    :catch_0
    :cond_3
    invoke-virtual {v9}, Ljava/util/ArrayList;->size()I

    .line 149
    .line 150
    .line 151
    move-result v4

    .line 152
    const/4 v10, 0x0

    .line 153
    move v14, v7

    .line 154
    move-object v13, v10

    .line 155
    :cond_4
    :goto_2
    if-ge v14, v4, :cond_d

    .line 156
    .line 157
    invoke-virtual {v9, v14}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 158
    .line 159
    .line 160
    move-result-object v15

    .line 161
    add-int/lit8 v14, v14, 0x1

    .line 162
    .line 163
    check-cast v15, Lqx1;

    .line 164
    .line 165
    const/16 v16, 0x4

    .line 166
    .line 167
    iget-byte v5, v15, Lqx1;->a:B

    .line 168
    .line 169
    const/4 v11, 0x5

    .line 170
    if-ne v5, v11, :cond_5

    .line 171
    .line 172
    invoke-static {v15}, Lkv3;->b(Lqx1;)Ljava/nio/ByteBuffer;

    .line 173
    .line 174
    .line 175
    move-result-object v5

    .line 176
    invoke-virtual {v8, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 177
    .line 178
    .line 179
    goto :goto_2

    .line 180
    :cond_5
    if-ne v5, v6, :cond_4

    .line 181
    .line 182
    if-nez v10, :cond_4

    .line 183
    .line 184
    invoke-static {v15}, Lkv3;->b(Lqx1;)Ljava/nio/ByteBuffer;

    .line 185
    .line 186
    .line 187
    move-result-object v5

    .line 188
    invoke-static/range {v16 .. v16}, Ljava/nio/ByteBuffer;->allocate(I)Ljava/nio/ByteBuffer;

    .line 189
    .line 190
    .line 191
    move-result-object v10

    .line 192
    const/16 v13, -0x7f

    .line 193
    .line 194
    invoke-virtual {v10, v13}, Ljava/nio/ByteBuffer;->put(B)Ljava/nio/ByteBuffer;

    .line 195
    .line 196
    .line 197
    new-instance v13, Lrx1;

    .line 198
    .line 199
    invoke-direct {v13, v15}, Lrx1;-><init>(Lqx1;)V

    .line 200
    .line 201
    .line 202
    iget v15, v13, Lrx1;->c:I

    .line 203
    .line 204
    shl-int/2addr v15, v11

    .line 205
    iget v11, v13, Lrx1;->d:I

    .line 206
    .line 207
    or-int/2addr v15, v11

    .line 208
    int-to-byte v11, v15

    .line 209
    invoke-virtual {v10, v11}, Ljava/nio/ByteBuffer;->put(B)Ljava/nio/ByteBuffer;

    .line 210
    .line 211
    .line 212
    iget v11, v13, Lrx1;->e:I

    .line 213
    .line 214
    if-lez v11, :cond_6

    .line 215
    .line 216
    const/16 v11, 0x80

    .line 217
    .line 218
    goto :goto_3

    .line 219
    :cond_6
    move v11, v7

    .line 220
    :goto_3
    iget-boolean v15, v13, Lrx1;->h:Z

    .line 221
    .line 222
    if-eqz v15, :cond_7

    .line 223
    .line 224
    const/16 v15, 0x40

    .line 225
    .line 226
    goto :goto_4

    .line 227
    :cond_7
    move v15, v7

    .line 228
    :goto_4
    or-int/2addr v11, v15

    .line 229
    iget-boolean v15, v13, Lrx1;->i:Z

    .line 230
    .line 231
    if-eqz v15, :cond_8

    .line 232
    .line 233
    const/16 v15, 0x20

    .line 234
    .line 235
    goto :goto_5

    .line 236
    :cond_8
    move v15, v7

    .line 237
    :goto_5
    or-int/2addr v11, v15

    .line 238
    iget-boolean v15, v13, Lrx1;->j:Z

    .line 239
    .line 240
    const/16 v18, 0x10

    .line 241
    .line 242
    if-eqz v15, :cond_9

    .line 243
    .line 244
    move/from16 v15, v18

    .line 245
    .line 246
    goto :goto_6

    .line 247
    :cond_9
    move v15, v7

    .line 248
    :goto_6
    or-int/2addr v11, v15

    .line 249
    iget-boolean v15, v13, Lrx1;->k:Z

    .line 250
    .line 251
    if-eqz v15, :cond_a

    .line 252
    .line 253
    move v15, v12

    .line 254
    goto :goto_7

    .line 255
    :cond_a
    move v15, v7

    .line 256
    :goto_7
    or-int/2addr v11, v15

    .line 257
    iget-boolean v15, v13, Lrx1;->l:Z

    .line 258
    .line 259
    if-eqz v15, :cond_b

    .line 260
    .line 261
    move/from16 v15, v16

    .line 262
    .line 263
    goto :goto_8

    .line 264
    :cond_b
    move v15, v7

    .line 265
    :goto_8
    or-int/2addr v11, v15

    .line 266
    iget v15, v13, Lrx1;->m:I

    .line 267
    .line 268
    or-int/2addr v11, v15

    .line 269
    int-to-byte v11, v11

    .line 270
    invoke-virtual {v10, v11}, Ljava/nio/ByteBuffer;->put(B)Ljava/nio/ByteBuffer;

    .line 271
    .line 272
    .line 273
    iget-boolean v11, v13, Lrx1;->f:Z

    .line 274
    .line 275
    if-eqz v11, :cond_c

    .line 276
    .line 277
    iget v11, v13, Lrx1;->g:I

    .line 278
    .line 279
    and-int/lit8 v11, v11, 0xf

    .line 280
    .line 281
    goto :goto_9

    .line 282
    :cond_c
    move v11, v7

    .line 283
    move/from16 v18, v11

    .line 284
    .line 285
    :goto_9
    or-int v11, v18, v11

    .line 286
    .line 287
    int-to-byte v11, v11

    .line 288
    invoke-virtual {v10, v11}, Ljava/nio/ByteBuffer;->put(B)Ljava/nio/ByteBuffer;

    .line 289
    .line 290
    .line 291
    invoke-virtual {v10}, Ljava/nio/ByteBuffer;->flip()Ljava/nio/Buffer;

    .line 292
    .line 293
    .line 294
    move-object v13, v10

    .line 295
    move-object v10, v5

    .line 296
    goto/16 :goto_2

    .line 297
    .line 298
    :cond_d
    const/16 v16, 0x4

    .line 299
    .line 300
    const-string v4, "No sequence header available."

    .line 301
    .line 302
    invoke-static {v10, v4}, Lpv3;->e(Ljava/lang/Object;Ljava/lang/String;)V

    .line 303
    .line 304
    .line 305
    new-array v4, v7, [Ljava/nio/ByteBuffer;

    .line 306
    .line 307
    invoke-virtual {v8, v4}, Ljava/util/ArrayList;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 308
    .line 309
    .line 310
    move-result-object v4

    .line 311
    check-cast v4, [Ljava/nio/ByteBuffer;

    .line 312
    .line 313
    invoke-static {v4}, Luv3;->a([Ljava/nio/ByteBuffer;)Ljava/nio/ByteBuffer;

    .line 314
    .line 315
    .line 316
    move-result-object v4

    .line 317
    filled-new-array {v10, v4}, [Ljava/nio/ByteBuffer;

    .line 318
    .line 319
    .line 320
    move-result-object v4

    .line 321
    invoke-static {v4}, Luv3;->a([Ljava/nio/ByteBuffer;)Ljava/nio/ByteBuffer;

    .line 322
    .line 323
    .line 324
    move-result-object v4

    .line 325
    const-string v5, "csdHeader is null."

    .line 326
    .line 327
    invoke-static {v13, v5}, Lpv3;->e(Ljava/lang/Object;Ljava/lang/String;)V

    .line 328
    .line 329
    .line 330
    filled-new-array {v13, v4}, [Ljava/nio/ByteBuffer;

    .line 331
    .line 332
    .line 333
    move-result-object v4

    .line 334
    invoke-static {v4}, Luv3;->a([Ljava/nio/ByteBuffer;)Ljava/nio/ByteBuffer;

    .line 335
    .line 336
    .line 337
    move-result-object v4

    .line 338
    invoke-virtual {v4}, Ljava/nio/ByteBuffer;->array()[B

    .line 339
    .line 340
    .line 341
    move-result-object v4

    .line 342
    iput-object v4, v1, Lqy2;->h:[B

    .line 343
    .line 344
    goto :goto_a

    .line 345
    :cond_e
    const/16 v16, 0x4

    .line 346
    .line 347
    :goto_a
    iget-wide v4, v1, Lqy2;->i:J

    .line 348
    .line 349
    const-wide v8, -0x7fffffffffffffffL    # -4.9E-324

    .line 350
    .line 351
    .line 352
    .line 353
    .line 354
    cmp-long v4, v4, v8

    .line 355
    .line 356
    if-nez v4, :cond_f

    .line 357
    .line 358
    move v7, v6

    .line 359
    :cond_f
    const-string v4, "Samples can not be written after writing a sample with MediaCodec.BUFFER_FLAG_END_OF_STREAM flag"

    .line 360
    .line 361
    invoke-static {v4, v7}, Lpv3;->b(Ljava/lang/String;Z)V

    .line 362
    .line 363
    .line 364
    iget v4, v2, Lwk;->b:I

    .line 365
    .line 366
    iget-wide v7, v2, Lwk;->a:J

    .line 367
    .line 368
    iget v2, v2, Lwk;->c:I

    .line 369
    .line 370
    if-eqz v4, :cond_12

    .line 371
    .line 372
    invoke-virtual/range {p2 .. p2}, Ljava/nio/Buffer;->remaining()I

    .line 373
    .line 374
    .line 375
    move-result v4

    .line 376
    if-eqz v4, :cond_12

    .line 377
    .line 378
    and-int/lit8 v4, v2, 0x1

    .line 379
    .line 380
    if-lez v4, :cond_10

    .line 381
    .line 382
    iput-boolean v6, v1, Lqy2;->g:Z

    .line 383
    .line 384
    :cond_10
    iget-boolean v4, v1, Lqy2;->g:Z

    .line 385
    .line 386
    if-nez v4, :cond_11

    .line 387
    .line 388
    iget-object v3, v3, Lfv0;->h:Ljava/lang/String;

    .line 389
    .line 390
    const-string v4, "video"

    .line 391
    .line 392
    invoke-static {v3}, Lvs1;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 393
    .line 394
    .line 395
    move-result-object v3

    .line 396
    invoke-virtual {v4, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 397
    .line 398
    .line 399
    move-result v3

    .line 400
    if-nez v3, :cond_13

    .line 401
    .line 402
    :cond_11
    new-instance v3, Lwk;

    .line 403
    .line 404
    invoke-virtual/range {p2 .. p2}, Ljava/nio/Buffer;->remaining()I

    .line 405
    .line 406
    .line 407
    move-result v4

    .line 408
    invoke-direct {v3, v4, v2, v7, v8}, Lwk;-><init>(IIJ)V

    .line 409
    .line 410
    .line 411
    iget-object v2, v1, Lqy2;->e:Ljava/util/ArrayDeque;

    .line 412
    .line 413
    invoke-virtual {v2, v3}, Ljava/util/ArrayDeque;->addLast(Ljava/lang/Object;)V

    .line 414
    .line 415
    .line 416
    iget-object v2, v1, Lqy2;->f:Ljava/util/ArrayDeque;

    .line 417
    .line 418
    move-object/from16 v3, p2

    .line 419
    .line 420
    invoke-virtual {v2, v3}, Ljava/util/ArrayDeque;->addLast(Ljava/lang/Object;)V

    .line 421
    .line 422
    .line 423
    goto :goto_b

    .line 424
    :cond_12
    and-int/lit8 v2, v2, 0x4

    .line 425
    .line 426
    if-eqz v2, :cond_13

    .line 427
    .line 428
    iput-wide v7, v1, Lqy2;->i:J

    .line 429
    .line 430
    :cond_13
    :goto_b
    invoke-virtual/range {p0 .. p1}, Lnt1;->g(Lqy2;)V

    .line 431
    .line 432
    .line 433
    iget-object v2, v0, Lnt1;->c:Ljava/util/ArrayList;

    .line 434
    .line 435
    invoke-virtual {v2, v1}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 436
    .line 437
    .line 438
    move-result v1

    .line 439
    if-eqz v1, :cond_14

    .line 440
    .line 441
    iget-boolean v1, v0, Lnt1;->j:Z

    .line 442
    .line 443
    if-eqz v1, :cond_14

    .line 444
    .line 445
    iget-wide v1, v0, Lnt1;->o:J

    .line 446
    .line 447
    sub-long v1, v7, v1

    .line 448
    .line 449
    const-wide/32 v3, 0xf4240

    .line 450
    .line 451
    .line 452
    cmp-long v1, v1, v3

    .line 453
    .line 454
    if-ltz v1, :cond_14

    .line 455
    .line 456
    invoke-virtual {v0}, Lnt1;->d()V

    .line 457
    .line 458
    .line 459
    iput-wide v7, v0, Lnt1;->o:J

    .line 460
    .line 461
    :cond_14
    return-void
.end method
