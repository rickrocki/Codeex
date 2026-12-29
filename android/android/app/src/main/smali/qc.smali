.class public final Lqc;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public A:I

.field public final a:Lzj2;

.field public final b:Ljava/util/concurrent/atomic/AtomicReference;

.field public final c:Ljava/util/concurrent/atomic/AtomicBoolean;

.field public final d:Lcl;

.field public final e:Lqm2;

.field public final f:J

.field public g:Lzk;

.field public h:Z

.field public i:Lzj2;

.field public j:Ltl0;

.field public k:Lwl0;

.field public l:Lmj3;

.field public m:Lpc;

.field public n:Z

.field public o:J

.field public p:Z

.field public q:Z

.field public r:[B

.field public s:J

.field public final t:I

.field public final u:Lmj3;

.field public final v:Lsd;

.field public final w:I

.field public x:Ljava/nio/ByteBuffer;

.field public y:J

.field public z:J


# direct methods
.method public constructor <init>(Lsd;Lzj2;Landroid/content/Context;Ljava/util/List;Lp42;)V
    .locals 8

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/util/concurrent/atomic/AtomicReference;

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    invoke-direct {v0, v1}, Ljava/util/concurrent/atomic/AtomicReference;-><init>(Ljava/lang/Object;)V

    .line 8
    .line 9
    .line 10
    iput-object v0, p0, Lqc;->b:Ljava/util/concurrent/atomic/AtomicReference;

    .line 11
    .line 12
    new-instance v0, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 13
    .line 14
    const/4 v2, 0x0

    .line 15
    invoke-direct {v0, v2}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 16
    .line 17
    .line 18
    iput-object v0, p0, Lqc;->c:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 19
    .line 20
    const/4 v0, 0x1

    .line 21
    iput v0, p0, Lqc;->A:I

    .line 22
    .line 23
    sget-object v2, Lzk;->X:Lzk;

    .line 24
    .line 25
    iput-object v2, p0, Lqc;->g:Lzk;

    .line 26
    .line 27
    const-wide/16 v2, 0x0

    .line 28
    .line 29
    iput-wide v2, p0, Lqc;->s:J

    .line 30
    .line 31
    iput-wide v2, p0, Lqc;->y:J

    .line 32
    .line 33
    iput-wide v2, p0, Lqc;->z:J

    .line 34
    .line 35
    new-instance v2, Lzj2;

    .line 36
    .line 37
    invoke-direct {v2, p2}, Lzj2;-><init>(Ljava/util/concurrent/Executor;)V

    .line 38
    .line 39
    .line 40
    iput-object v2, p0, Lqc;->a:Lzj2;

    .line 41
    .line 42
    const-wide v3, 0xb2d05e00L

    .line 43
    .line 44
    .line 45
    .line 46
    .line 47
    iput-wide v3, p0, Lqc;->f:J

    .line 48
    .line 49
    new-instance p2, Lmj3;

    .line 50
    .line 51
    invoke-direct {p2, p4}, Lmj3;-><init>(Ljava/util/List;)V

    .line 52
    .line 53
    .line 54
    iput-object p2, p0, Lqc;->u:Lmj3;

    .line 55
    .line 56
    iget p4, p1, Lsd;->c:I

    .line 57
    .line 58
    iget v3, p1, Lsd;->e:I

    .line 59
    .line 60
    iget v4, p1, Lsd;->d:I

    .line 61
    .line 62
    iget v5, p1, Lsd;->b:I

    .line 63
    .line 64
    iget-object p2, p2, Lmj3;->X:Ljava/lang/Object;

    .line 65
    .line 66
    check-cast p2, Ljava/util/List;

    .line 67
    .line 68
    invoke-interface {p2}, Ljava/util/Collection;->isEmpty()Z

    .line 69
    .line 70
    .line 71
    move-result v6

    .line 72
    const/4 v7, 0x2

    .line 73
    if-eqz v6, :cond_0

    .line 74
    .line 75
    move-object p2, p1

    .line 76
    goto/16 :goto_1

    .line 77
    .line 78
    :cond_0
    if-lez v5, :cond_7

    .line 79
    .line 80
    if-lez v4, :cond_6

    .line 81
    .line 82
    if-eq v3, v7, :cond_1

    .line 83
    .line 84
    const/4 v6, 0x3

    .line 85
    if-eq v3, v6, :cond_1

    .line 86
    .line 87
    const/4 v6, 0x4

    .line 88
    if-eq v3, v6, :cond_1

    .line 89
    .line 90
    const/16 v6, 0x15

    .line 91
    .line 92
    if-eq v3, v6, :cond_1

    .line 93
    .line 94
    const/16 v6, 0x16

    .line 95
    .line 96
    if-eq v3, v6, :cond_1

    .line 97
    .line 98
    const-string p0, "Invalid audio encoding: "

    .line 99
    .line 100
    invoke-static {v3, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 101
    .line 102
    .line 103
    move-result-object p0

    .line 104
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 105
    .line 106
    .line 107
    throw v1

    .line 108
    :cond_1
    invoke-interface {p2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 109
    .line 110
    .line 111
    move-result-object p2

    .line 112
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 113
    .line 114
    .line 115
    move-result v6

    .line 116
    if-nez v6, :cond_4

    .line 117
    .line 118
    if-ne v3, v7, :cond_3

    .line 119
    .line 120
    if-ne v5, p4, :cond_2

    .line 121
    .line 122
    move p2, v5

    .line 123
    goto :goto_0

    .line 124
    :cond_2
    int-to-float p2, v5

    .line 125
    int-to-float v1, p4

    .line 126
    mul-float/2addr v1, p2

    .line 127
    div-float/2addr v1, p2

    .line 128
    invoke-static {v1}, Lhj3;->b(F)I

    .line 129
    .line 130
    .line 131
    move-result p2

    .line 132
    invoke-static {v0, p2}, Ljava/lang/Math;->max(II)I

    .line 133
    .line 134
    .line 135
    move-result p2

    .line 136
    :goto_0
    new-instance v1, Lcd0;

    .line 137
    .line 138
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 139
    .line 140
    .line 141
    iget v6, p1, Lsd;->a:I

    .line 142
    .line 143
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 144
    .line 145
    .line 146
    move-result-object v6

    .line 147
    iput-object v6, v1, Lcd0;->W:Ljava/lang/Object;

    .line 148
    .line 149
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 150
    .line 151
    .line 152
    move-result-object v6

    .line 153
    iput-object v6, v1, Lcd0;->X:Ljava/lang/Object;

    .line 154
    .line 155
    invoke-static {p4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 156
    .line 157
    .line 158
    move-result-object p4

    .line 159
    iput-object p4, v1, Lcd0;->Y:Ljava/lang/Object;

    .line 160
    .line 161
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 162
    .line 163
    .line 164
    move-result-object p4

    .line 165
    iput-object p4, v1, Lcd0;->Z:Ljava/lang/Object;

    .line 166
    .line 167
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 168
    .line 169
    .line 170
    move-result-object p4

    .line 171
    iput-object p4, v1, Lcd0;->a0:Ljava/lang/Object;

    .line 172
    .line 173
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 174
    .line 175
    .line 176
    move-result-object p4

    .line 177
    iput-object p4, v1, Lcd0;->X:Ljava/lang/Object;

    .line 178
    .line 179
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 180
    .line 181
    .line 182
    move-result-object p2

    .line 183
    iput-object p2, v1, Lcd0;->Y:Ljava/lang/Object;

    .line 184
    .line 185
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 186
    .line 187
    .line 188
    move-result-object p2

    .line 189
    iput-object p2, v1, Lcd0;->Z:Ljava/lang/Object;

    .line 190
    .line 191
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 192
    .line 193
    .line 194
    move-result-object p2

    .line 195
    iput-object p2, v1, Lcd0;->a0:Ljava/lang/Object;

    .line 196
    .line 197
    invoke-virtual {v1}, Lcd0;->a()Lsd;

    .line 198
    .line 199
    .line 200
    move-result-object p2

    .line 201
    :goto_1
    iput-object p2, p0, Lqc;->v:Lsd;

    .line 202
    .line 203
    invoke-virtual {p1}, Lsd;->a()I

    .line 204
    .line 205
    .line 206
    move-result p2

    .line 207
    const/16 p4, 0x1000

    .line 208
    .line 209
    div-int/2addr p4, p2

    .line 210
    const/16 v1, 0x400

    .line 211
    .line 212
    invoke-static {p4, v1}, Ljava/lang/Math;->max(II)I

    .line 213
    .line 214
    .line 215
    move-result p4

    .line 216
    mul-int/2addr p4, p2

    .line 217
    iput p4, p0, Lqc;->w:I

    .line 218
    .line 219
    :try_start_0
    new-instance p2, Lcl;

    .line 220
    .line 221
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 222
    .line 223
    .line 224
    new-instance p4, Lwc;

    .line 225
    .line 226
    invoke-direct {p4, p1, p3}, Lwc;-><init>(Lsd;Landroid/content/Context;)V

    .line 227
    .line 228
    .line 229
    invoke-direct {p2, p4, p1}, Lcl;-><init>(Lwc;Lsd;)V

    .line 230
    .line 231
    .line 232
    iput-object p2, p0, Lqc;->d:Lcl;
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ltc; {:try_start_0 .. :try_end_0} :catch_0

    .line 233
    .line 234
    new-instance p3, Leo2;

    .line 235
    .line 236
    const/4 p4, 0x6

    .line 237
    invoke-direct {p3, p0, p4}, Leo2;-><init>(Ljava/lang/Object;B)V

    .line 238
    .line 239
    .line 240
    iget-object p4, p2, Lcl;->a:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 241
    .line 242
    invoke-virtual {p4}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 243
    .line 244
    .line 245
    move-result p4

    .line 246
    xor-int/2addr p4, v0

    .line 247
    const-string p5, "AudioStream can not be started when setCallback."

    .line 248
    .line 249
    invoke-static {p5, p4}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 250
    .line 251
    .line 252
    invoke-virtual {p2}, Lcl;->a()V

    .line 253
    .line 254
    .line 255
    new-instance p4, Lh;

    .line 256
    .line 257
    invoke-direct {p4, p2, p3, v2, v7}, Lh;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 258
    .line 259
    .line 260
    iget-object p2, p2, Lcl;->d:Lzj2;

    .line 261
    .line 262
    invoke-virtual {p2, p4}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 263
    .line 264
    .line 265
    new-instance p2, Lqm2;

    .line 266
    .line 267
    invoke-direct {p2, p1}, Lqm2;-><init>(Lsd;)V

    .line 268
    .line 269
    .line 270
    iput-object p2, p0, Lqc;->e:Lqm2;

    .line 271
    .line 272
    iput v3, p0, Lqc;->t:I

    .line 273
    .line 274
    return-void

    .line 275
    :catch_0
    move-exception p0

    .line 276
    goto :goto_2

    .line 277
    :catch_1
    move-exception p0

    .line 278
    :goto_2
    new-instance p1, Lrc;

    .line 279
    .line 280
    const-string p2, "Unable to create AudioStream"

    .line 281
    .line 282
    invoke-direct {p1, p2, p0}, Ljava/lang/Exception;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 283
    .line 284
    .line 285
    throw p1

    .line 286
    :cond_3
    new-instance p0, Lrc;

    .line 287
    .line 288
    const-string p1, "The terminal AudioProcessor must output AudioFormat.ENCODING_PCM_16BIT, got: "

    .line 289
    .line 290
    invoke-static {v3, p1}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 291
    .line 292
    .line 293
    move-result-object p1

    .line 294
    invoke-direct {p0, p1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    .line 295
    .line 296
    .line 297
    throw p0

    .line 298
    :cond_4
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 299
    .line 300
    .line 301
    move-result-object p0

    .line 302
    if-nez p0, :cond_5

    .line 303
    .line 304
    :try_start_1
    throw v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 305
    :catchall_0
    move-exception p0

    .line 306
    new-instance p1, Lrc;

    .line 307
    .line 308
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 309
    .line 310
    .line 311
    move-result-object p2

    .line 312
    const-string p3, "Failed to configure AudioProcessor: "

    .line 313
    .line 314
    invoke-static {p3, p2}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 315
    .line 316
    .line 317
    move-result-object p2

    .line 318
    invoke-direct {p1, p2, p0}, Ljava/lang/Exception;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 319
    .line 320
    .line 321
    throw p1

    .line 322
    :cond_5
    invoke-static {}, Lkk;->a()V

    .line 323
    .line 324
    .line 325
    throw v1

    .line 326
    :cond_6
    const-string p0, "channelCount must be greater than 0: "

    .line 327
    .line 328
    invoke-static {v4, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 329
    .line 330
    .line 331
    move-result-object p0

    .line 332
    invoke-static {p0}, Lkk;->e(Ljava/lang/Object;)V

    .line 333
    .line 334
    .line 335
    throw v1

    .line 336
    :cond_7
    const-string p0, "sampleRate must be greater than 0: "

    .line 337
    .line 338
    invoke-static {v5, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 339
    .line 340
    .line 341
    move-result-object p0

    .line 342
    invoke-static {p0}, Lkk;->e(Ljava/lang/Object;)V

    .line 343
    .line 344
    .line 345
    throw v1
.end method


# virtual methods
.method public final a(Lsl0;Ljava/nio/ByteBuffer;)V
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move-object/from16 v2, p2

    .line 6
    .line 7
    invoke-virtual {v1}, Lsl0;->d()V

    .line 8
    .line 9
    .line 10
    iget-object v3, v1, Lsl0;->c:Ljava/nio/ByteBuffer;

    .line 11
    .line 12
    iget-object v4, v0, Lqc;->v:Lsd;

    .line 13
    .line 14
    invoke-virtual {v4}, Lsd;->a()I

    .line 15
    .line 16
    .line 17
    move-result v5

    .line 18
    const/4 v6, 0x1

    .line 19
    invoke-static {v6, v5}, Ljava/lang/Math;->max(II)I

    .line 20
    .line 21
    .line 22
    move-result v5

    .line 23
    invoke-virtual {v2}, Ljava/nio/Buffer;->remaining()I

    .line 24
    .line 25
    .line 26
    move-result v7

    .line 27
    invoke-virtual {v3}, Ljava/nio/Buffer;->remaining()I

    .line 28
    .line 29
    .line 30
    move-result v8

    .line 31
    invoke-static {v7, v8}, Ljava/lang/Math;->min(II)I

    .line 32
    .line 33
    .line 34
    move-result v7

    .line 35
    div-int/2addr v7, v5

    .line 36
    mul-int/2addr v7, v5

    .line 37
    const-string v8, " unaligned trailing bytes from AudioProcessor."

    .line 38
    .line 39
    const-string v9, "Dropping "

    .line 40
    .line 41
    const-string v10, "AudioSource"

    .line 42
    .line 43
    if-nez v7, :cond_1

    .line 44
    .line 45
    invoke-virtual {v2}, Ljava/nio/Buffer;->remaining()I

    .line 46
    .line 47
    .line 48
    move-result v0

    .line 49
    if-ge v0, v5, :cond_0

    .line 50
    .line 51
    new-instance v0, Ljava/lang/StringBuilder;

    .line 52
    .line 53
    invoke-direct {v0, v9}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    invoke-virtual {v2}, Ljava/nio/Buffer;->remaining()I

    .line 57
    .line 58
    .line 59
    move-result v3

    .line 60
    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 61
    .line 62
    .line 63
    invoke-virtual {v0, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 64
    .line 65
    .line 66
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 67
    .line 68
    .line 69
    move-result-object v0

    .line 70
    invoke-static {v10, v0}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 71
    .line 72
    .line 73
    invoke-virtual {v2}, Ljava/nio/Buffer;->limit()I

    .line 74
    .line 75
    .line 76
    move-result v0

    .line 77
    invoke-virtual {v2, v0}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    .line 78
    .line 79
    .line 80
    :cond_0
    invoke-virtual {v1}, Lsl0;->a()Z

    .line 81
    .line 82
    .line 83
    return-void

    .line 84
    :cond_1
    invoke-virtual {v3}, Ljava/nio/Buffer;->position()I

    .line 85
    .line 86
    .line 87
    move-result v11

    .line 88
    invoke-virtual {v2}, Ljava/nio/Buffer;->limit()I

    .line 89
    .line 90
    .line 91
    move-result v12

    .line 92
    invoke-virtual {v2}, Ljava/nio/Buffer;->position()I

    .line 93
    .line 94
    .line 95
    move-result v13

    .line 96
    add-int/2addr v13, v7

    .line 97
    invoke-virtual {v2, v13}, Ljava/nio/ByteBuffer;->limit(I)Ljava/nio/Buffer;

    .line 98
    .line 99
    .line 100
    invoke-virtual {v3, v2}, Ljava/nio/ByteBuffer;->put(Ljava/nio/ByteBuffer;)Ljava/nio/ByteBuffer;

    .line 101
    .line 102
    .line 103
    invoke-virtual {v2, v12}, Ljava/nio/ByteBuffer;->limit(I)Ljava/nio/Buffer;

    .line 104
    .line 105
    .line 106
    invoke-virtual {v3}, Ljava/nio/Buffer;->position()I

    .line 107
    .line 108
    .line 109
    move-result v12

    .line 110
    invoke-virtual {v3, v12}, Ljava/nio/ByteBuffer;->limit(I)Ljava/nio/Buffer;

    .line 111
    .line 112
    .line 113
    move-result-object v3

    .line 114
    invoke-virtual {v3, v11}, Ljava/nio/Buffer;->position(I)Ljava/nio/Buffer;

    .line 115
    .line 116
    .line 117
    iget-wide v11, v0, Lqc;->y:J

    .line 118
    .line 119
    iget-wide v13, v0, Lqc;->z:J

    .line 120
    .line 121
    const-wide/32 v15, 0xf4240

    .line 122
    .line 123
    .line 124
    mul-long/2addr v13, v15

    .line 125
    iget v3, v4, Lsd;->b:I

    .line 126
    .line 127
    invoke-static {v6, v3}, Ljava/lang/Math;->max(II)I

    .line 128
    .line 129
    .line 130
    move-result v3

    .line 131
    int-to-long v3, v3

    .line 132
    div-long/2addr v13, v3

    .line 133
    add-long/2addr v13, v11

    .line 134
    iget-wide v3, v0, Lqc;->z:J

    .line 135
    .line 136
    div-int/2addr v7, v5

    .line 137
    int-to-long v6, v7

    .line 138
    add-long/2addr v3, v6

    .line 139
    iput-wide v3, v0, Lqc;->z:J

    .line 140
    .line 141
    invoke-virtual {v1, v13, v14}, Lsl0;->b(J)V

    .line 142
    .line 143
    .line 144
    invoke-virtual {v1}, Lsl0;->c()Z

    .line 145
    .line 146
    .line 147
    invoke-virtual {v2}, Ljava/nio/Buffer;->remaining()I

    .line 148
    .line 149
    .line 150
    move-result v0

    .line 151
    if-ge v0, v5, :cond_2

    .line 152
    .line 153
    invoke-virtual {v2}, Ljava/nio/Buffer;->remaining()I

    .line 154
    .line 155
    .line 156
    move-result v0

    .line 157
    if-lez v0, :cond_2

    .line 158
    .line 159
    new-instance v0, Ljava/lang/StringBuilder;

    .line 160
    .line 161
    invoke-direct {v0, v9}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 162
    .line 163
    .line 164
    invoke-virtual {v2}, Ljava/nio/Buffer;->remaining()I

    .line 165
    .line 166
    .line 167
    move-result v1

    .line 168
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 169
    .line 170
    .line 171
    invoke-virtual {v0, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 172
    .line 173
    .line 174
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 175
    .line 176
    .line 177
    move-result-object v0

    .line 178
    invoke-static {v10, v0}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 179
    .line 180
    .line 181
    invoke-virtual {v2}, Ljava/nio/Buffer;->limit()I

    .line 182
    .line 183
    .line 184
    move-result v0

    .line 185
    invoke-virtual {v2, v0}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    .line 186
    .line 187
    .line 188
    :cond_2
    return-void
.end method

.method public final b()V
    .locals 4

    .line 1
    iget-object v0, p0, Lqc;->x:Ljava/nio/ByteBuffer;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/nio/Buffer;->limit()I

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    invoke-virtual {v0, v1}, Ljava/nio/ByteBuffer;->position(I)Ljava/nio/Buffer;

    .line 10
    .line 11
    .line 12
    :cond_0
    iget-object p0, p0, Lqc;->u:Lmj3;

    .line 13
    .line 14
    iget-object v0, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 15
    .line 16
    check-cast v0, [Ljava/nio/ByteBuffer;

    .line 17
    .line 18
    array-length v1, v0

    .line 19
    const/4 v2, 0x0

    .line 20
    :goto_0
    if-ge v2, v1, :cond_1

    .line 21
    .line 22
    sget-object v3, Lic;->a:Ljava/nio/ByteBuffer;

    .line 23
    .line 24
    aput-object v3, v0, v2

    .line 25
    .line 26
    add-int/lit8 v2, v2, 0x1

    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_1
    iget-object p0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 30
    .line 31
    check-cast p0, Ljava/util/List;

    .line 32
    .line 33
    invoke-interface {p0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    :goto_1
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 38
    .line 39
    .line 40
    move-result v0

    .line 41
    if-nez v0, :cond_2

    .line 42
    .line 43
    return-void

    .line 44
    :cond_2
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object v0

    .line 48
    if-eqz v0, :cond_3

    .line 49
    .line 50
    invoke-static {}, Lkk;->a()V

    .line 51
    .line 52
    .line 53
    return-void

    .line 54
    :cond_3
    const/4 v0, 0x0

    .line 55
    :try_start_0
    throw v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 56
    :catchall_0
    move-exception v0

    .line 57
    const-string v1, "AudioProcessingPipeline"

    .line 58
    .line 59
    const-string v2, "Error flushing AudioProcessor"

    .line 60
    .line 61
    invoke-static {v1, v2, v0}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 62
    .line 63
    .line 64
    goto :goto_1
.end method

.method public final c(Ljava/lang/Throwable;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lqc;->i:Lzj2;

    .line 2
    .line 3
    iget-object p0, p0, Lqc;->j:Ltl0;

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    new-instance v1, Lv5;

    .line 10
    .line 11
    const/4 v2, 0x4

    .line 12
    invoke-direct {v1, p0, p1, v2}, Lv5;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {v0, v1}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 16
    .line 17
    .line 18
    :cond_0
    return-void
.end method

.method public final d()V
    .locals 5

    .line 1
    iget-object v0, p0, Lqc;->i:Lzj2;

    .line 2
    .line 3
    iget-object v1, p0, Lqc;->j:Ltl0;

    .line 4
    .line 5
    if-eqz v0, :cond_1

    .line 6
    .line 7
    if-eqz v1, :cond_1

    .line 8
    .line 9
    iget-boolean v2, p0, Lqc;->q:Z

    .line 10
    .line 11
    const/4 v3, 0x1

    .line 12
    if-nez v2, :cond_0

    .line 13
    .line 14
    iget-boolean v2, p0, Lqc;->n:Z

    .line 15
    .line 16
    if-nez v2, :cond_0

    .line 17
    .line 18
    iget-boolean v2, p0, Lqc;->p:Z

    .line 19
    .line 20
    if-nez v2, :cond_0

    .line 21
    .line 22
    const/4 v2, 0x0

    .line 23
    goto :goto_0

    .line 24
    :cond_0
    move v2, v3

    .line 25
    :goto_0
    iget-object p0, p0, Lqc;->b:Ljava/util/concurrent/atomic/AtomicReference;

    .line 26
    .line 27
    invoke-static {v2}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 28
    .line 29
    .line 30
    move-result-object v4

    .line 31
    invoke-virtual {p0, v4}, Ljava/util/concurrent/atomic/AtomicReference;->getAndSet(Ljava/lang/Object;)Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    invoke-static {v2}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 36
    .line 37
    .line 38
    move-result-object v4

    .line 39
    invoke-static {p0, v4}, Ljava/util/Objects;->equals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 40
    .line 41
    .line 42
    move-result p0

    .line 43
    if-nez p0, :cond_1

    .line 44
    .line 45
    new-instance p0, Loc;

    .line 46
    .line 47
    invoke-direct {p0, v1, v2, v3}, Loc;-><init>(Ljava/lang/Object;ZB)V

    .line 48
    .line 49
    .line 50
    invoke-virtual {v0, p0}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 51
    .line 52
    .line 53
    :cond_1
    return-void
.end method

.method public final e(ILjava/nio/ByteBuffer;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lqc;->r:[B

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    array-length v0, v0

    .line 6
    if-ge v0, p1, :cond_1

    .line 7
    .line 8
    :cond_0
    new-array v0, p1, [B

    .line 9
    .line 10
    iput-object v0, p0, Lqc;->r:[B

    .line 11
    .line 12
    :cond_1
    invoke-virtual {p2}, Ljava/nio/Buffer;->position()I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object p0, p0, Lqc;->r:[B

    .line 17
    .line 18
    const/4 v1, 0x0

    .line 19
    invoke-virtual {p2, p0, v1, p1}, Ljava/nio/ByteBuffer;->put([BII)Ljava/nio/ByteBuffer;

    .line 20
    .line 21
    .line 22
    invoke-virtual {p2}, Ljava/nio/Buffer;->position()I

    .line 23
    .line 24
    .line 25
    move-result p0

    .line 26
    invoke-virtual {p2, p0}, Ljava/nio/ByteBuffer;->limit(I)Ljava/nio/Buffer;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-virtual {p0, v0}, Ljava/nio/Buffer;->position(I)Ljava/nio/Buffer;

    .line 31
    .line 32
    .line 33
    return-void
.end method

.method public final f(Ljava/nio/ByteBuffer;)V
    .locals 6

    .line 1
    iget-object v0, p0, Lqc;->i:Lzj2;

    .line 2
    .line 3
    iget-object v1, p0, Lqc;->j:Ltl0;

    .line 4
    .line 5
    iget p0, p0, Lqc;->t:I

    .line 6
    .line 7
    const/4 v2, 0x2

    .line 8
    if-ne p0, v2, :cond_1

    .line 9
    .line 10
    invoke-virtual {p1}, Ljava/nio/ByteBuffer;->asShortBuffer()Ljava/nio/ShortBuffer;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    const-wide/16 v2, 0x0

    .line 15
    .line 16
    :goto_0
    invoke-virtual {p0}, Ljava/nio/Buffer;->hasRemaining()Z

    .line 17
    .line 18
    .line 19
    move-result p1

    .line 20
    if-eqz p1, :cond_0

    .line 21
    .line 22
    invoke-virtual {p0}, Ljava/nio/ShortBuffer;->get()S

    .line 23
    .line 24
    .line 25
    move-result p1

    .line 26
    invoke-static {p1}, Ljava/lang/Math;->abs(I)I

    .line 27
    .line 28
    .line 29
    move-result p1

    .line 30
    int-to-double v4, p1

    .line 31
    invoke-static {v2, v3, v4, v5}, Ljava/lang/Math;->max(DD)D

    .line 32
    .line 33
    .line 34
    move-result-wide v2

    .line 35
    goto :goto_0

    .line 36
    :cond_0
    const-wide p0, 0x40dfffc000000000L    # 32767.0

    .line 37
    .line 38
    .line 39
    .line 40
    .line 41
    div-double/2addr v2, p0

    .line 42
    const-wide/high16 p0, 0x3ff0000000000000L    # 1.0

    .line 43
    .line 44
    invoke-static {v2, v3, p0, p1}, Ljava/lang/Math;->min(DD)D

    .line 45
    .line 46
    .line 47
    move-result-wide p0

    .line 48
    if-eqz v0, :cond_1

    .line 49
    .line 50
    if-eqz v1, :cond_1

    .line 51
    .line 52
    new-instance v2, Lo2;

    .line 53
    .line 54
    const/4 v3, 0x1

    .line 55
    invoke-direct {v2, v1, p0, p1, v3}, Lo2;-><init>(Ljava/lang/Object;DB)V

    .line 56
    .line 57
    .line 58
    invoke-virtual {v0, v2}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 59
    .line 60
    .line 61
    :cond_1
    return-void
.end method

.method public final g(Lsl0;)V
    .locals 7

    .line 1
    iget-object v0, p0, Lqc;->u:Lmj3;

    .line 2
    .line 3
    :try_start_0
    invoke-virtual {v0}, Lmj3;->r()Ljava/nio/ByteBuffer;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-virtual {v1}, Ljava/nio/Buffer;->hasRemaining()Z

    .line 8
    .line 9
    .line 10
    move-result v2

    .line 11
    if-eqz v2, :cond_0

    .line 12
    .line 13
    invoke-virtual {p0, p1, v1}, Lqc;->a(Lsl0;Ljava/nio/ByteBuffer;)V

    .line 14
    .line 15
    .line 16
    return-void

    .line 17
    :cond_0
    iget-boolean v1, p0, Lqc;->n:Z

    .line 18
    .line 19
    if-eqz v1, :cond_1

    .line 20
    .line 21
    iget-object v1, p0, Lqc;->e:Lqm2;

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_1
    iget-object v1, p0, Lqc;->d:Lcl;

    .line 25
    .line 26
    :goto_0
    iget-object v2, p0, Lqc;->x:Ljava/nio/ByteBuffer;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 27
    .line 28
    iget v3, p0, Lqc;->w:I

    .line 29
    .line 30
    if-eqz v2, :cond_2

    .line 31
    .line 32
    :try_start_1
    invoke-virtual {v2}, Ljava/nio/Buffer;->capacity()I

    .line 33
    .line 34
    .line 35
    move-result v2

    .line 36
    if-ge v2, v3, :cond_3

    .line 37
    .line 38
    :cond_2
    invoke-static {v3}, Ljava/nio/ByteBuffer;->allocateDirect(I)Ljava/nio/ByteBuffer;

    .line 39
    .line 40
    .line 41
    move-result-object v2

    .line 42
    invoke-static {}, Ljava/nio/ByteOrder;->nativeOrder()Ljava/nio/ByteOrder;

    .line 43
    .line 44
    .line 45
    move-result-object v3

    .line 46
    invoke-virtual {v2, v3}, Ljava/nio/ByteBuffer;->order(Ljava/nio/ByteOrder;)Ljava/nio/ByteBuffer;

    .line 47
    .line 48
    .line 49
    move-result-object v2

    .line 50
    iput-object v2, p0, Lqc;->x:Ljava/nio/ByteBuffer;

    .line 51
    .line 52
    :cond_3
    iget-object v2, p0, Lqc;->x:Ljava/nio/ByteBuffer;

    .line 53
    .line 54
    invoke-virtual {v2}, Ljava/nio/ByteBuffer;->clear()Ljava/nio/Buffer;

    .line 55
    .line 56
    .line 57
    iget-object v2, p0, Lqc;->x:Ljava/nio/ByteBuffer;

    .line 58
    .line 59
    invoke-interface {v1, v2}, Luc;->read(Ljava/nio/ByteBuffer;)Lud;

    .line 60
    .line 61
    .line 62
    move-result-object v1

    .line 63
    iget v2, v1, Lud;->a:I
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 64
    .line 65
    iget-wide v3, v1, Lud;->b:J

    .line 66
    .line 67
    if-lez v2, :cond_8

    .line 68
    .line 69
    :try_start_2
    iget-object v1, p0, Lqc;->x:Ljava/nio/ByteBuffer;

    .line 70
    .line 71
    invoke-virtual {v1}, Ljava/nio/Buffer;->position()I

    .line 72
    .line 73
    .line 74
    move-result v5

    .line 75
    add-int/2addr v5, v2

    .line 76
    invoke-virtual {v1, v5}, Ljava/nio/ByteBuffer;->limit(I)Ljava/nio/Buffer;

    .line 77
    .line 78
    .line 79
    iget-boolean v1, p0, Lqc;->q:Z

    .line 80
    .line 81
    if-eqz v1, :cond_4

    .line 82
    .line 83
    iget-object v1, p0, Lqc;->x:Ljava/nio/ByteBuffer;

    .line 84
    .line 85
    invoke-virtual {p0, v2, v1}, Lqc;->e(ILjava/nio/ByteBuffer;)V

    .line 86
    .line 87
    .line 88
    :cond_4
    iget-object v1, p0, Lqc;->i:Lzj2;

    .line 89
    .line 90
    if-eqz v1, :cond_5

    .line 91
    .line 92
    iget-wide v1, p0, Lqc;->s:J

    .line 93
    .line 94
    sub-long v1, v3, v1

    .line 95
    .line 96
    const-wide/32 v5, 0xbebc200

    .line 97
    .line 98
    .line 99
    cmp-long v1, v1, v5

    .line 100
    .line 101
    if-ltz v1, :cond_5

    .line 102
    .line 103
    iput-wide v3, p0, Lqc;->s:J

    .line 104
    .line 105
    iget-object v1, p0, Lqc;->x:Ljava/nio/ByteBuffer;

    .line 106
    .line 107
    invoke-virtual {p0, v1}, Lqc;->f(Ljava/nio/ByteBuffer;)V

    .line 108
    .line 109
    .line 110
    :cond_5
    const-wide/16 v1, 0x3e8

    .line 111
    .line 112
    div-long/2addr v3, v1

    .line 113
    iput-wide v3, p0, Lqc;->y:J

    .line 114
    .line 115
    const-wide/16 v1, 0x0

    .line 116
    .line 117
    iput-wide v1, p0, Lqc;->z:J

    .line 118
    .line 119
    iget-object v1, p0, Lqc;->x:Ljava/nio/ByteBuffer;

    .line 120
    .line 121
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 122
    .line 123
    .line 124
    iget-object v2, v0, Lmj3;->X:Ljava/lang/Object;

    .line 125
    .line 126
    check-cast v2, Ljava/util/List;

    .line 127
    .line 128
    invoke-interface {v2}, Ljava/util/Collection;->isEmpty()Z

    .line 129
    .line 130
    .line 131
    move-result v2

    .line 132
    if-nez v2, :cond_6

    .line 133
    .line 134
    invoke-virtual {v0, v1}, Lmj3;->B(Ljava/nio/ByteBuffer;)V

    .line 135
    .line 136
    .line 137
    :cond_6
    invoke-virtual {v0}, Lmj3;->r()Ljava/nio/ByteBuffer;

    .line 138
    .line 139
    .line 140
    move-result-object v0

    .line 141
    invoke-virtual {v0}, Ljava/nio/Buffer;->hasRemaining()Z

    .line 142
    .line 143
    .line 144
    move-result v1

    .line 145
    if-eqz v1, :cond_7

    .line 146
    .line 147
    invoke-virtual {p0, p1, v0}, Lqc;->a(Lsl0;Ljava/nio/ByteBuffer;)V

    .line 148
    .line 149
    .line 150
    return-void

    .line 151
    :cond_7
    invoke-virtual {p1}, Lsl0;->a()Z

    .line 152
    .line 153
    .line 154
    return-void

    .line 155
    :cond_8
    const-string p0, "AudioSource"

    .line 156
    .line 157
    const-string v0, "Unable to read data from AudioStream."

    .line 158
    .line 159
    invoke-static {p0, v0}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 160
    .line 161
    .line 162
    invoke-virtual {p1}, Lsl0;->a()Z
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 163
    .line 164
    .line 165
    return-void

    .line 166
    :catchall_0
    move-exception p0

    .line 167
    new-instance p1, Lrc;

    .line 168
    .line 169
    const-string v0, "Error processing audio with AudioProcessor"

    .line 170
    .line 171
    invoke-direct {p1, v0, p0}, Ljava/lang/Exception;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 172
    .line 173
    .line 174
    throw p1
.end method

.method public final h()V
    .locals 5

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-object v0, p0, Lqc;->x:Ljava/nio/ByteBuffer;

    .line 3
    .line 4
    iget-object p0, p0, Lqc;->u:Lmj3;

    .line 5
    .line 6
    iget-object v1, p0, Lmj3;->Y:Ljava/lang/Object;

    .line 7
    .line 8
    check-cast v1, [Ljava/nio/ByteBuffer;

    .line 9
    .line 10
    array-length v2, v1

    .line 11
    const/4 v3, 0x0

    .line 12
    :goto_0
    if-ge v3, v2, :cond_0

    .line 13
    .line 14
    sget-object v4, Lic;->a:Ljava/nio/ByteBuffer;

    .line 15
    .line 16
    aput-object v4, v1, v3

    .line 17
    .line 18
    add-int/lit8 v3, v3, 0x1

    .line 19
    .line 20
    goto :goto_0

    .line 21
    :cond_0
    iget-object p0, p0, Lmj3;->X:Ljava/lang/Object;

    .line 22
    .line 23
    check-cast p0, Ljava/util/List;

    .line 24
    .line 25
    invoke-interface {p0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    :goto_1
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 30
    .line 31
    .line 32
    move-result v1

    .line 33
    if-nez v1, :cond_1

    .line 34
    .line 35
    return-void

    .line 36
    :cond_1
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object v1

    .line 40
    if-eqz v1, :cond_2

    .line 41
    .line 42
    invoke-static {}, Lkk;->a()V

    .line 43
    .line 44
    .line 45
    return-void

    .line 46
    :cond_2
    :try_start_0
    throw v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 47
    :catchall_0
    move-exception v1

    .line 48
    const-string v2, "AudioProcessingPipeline"

    .line 49
    .line 50
    const-string v3, "Error resetting AudioProcessor"

    .line 51
    .line 52
    invoke-static {v2, v3, v1}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 53
    .line 54
    .line 55
    goto :goto_1
.end method

.method public final i(Lwl0;)V
    .locals 4

    .line 1
    iget-object v0, p0, Lqc;->k:Lwl0;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    iget-object v2, p0, Lqc;->m:Lpc;

    .line 7
    .line 8
    invoke-static {v2}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    invoke-virtual {v0, v2}, Lwl0;->y(Lhx1;)V

    .line 12
    .line 13
    .line 14
    iput-object v1, p0, Lqc;->k:Lwl0;

    .line 15
    .line 16
    iput-object v1, p0, Lqc;->m:Lpc;

    .line 17
    .line 18
    iput-object v1, p0, Lqc;->l:Lmj3;

    .line 19
    .line 20
    sget-object v0, Lzk;->X:Lzk;

    .line 21
    .line 22
    iput-object v0, p0, Lqc;->g:Lzk;

    .line 23
    .line 24
    invoke-virtual {p0}, Lqc;->m()V

    .line 25
    .line 26
    .line 27
    :cond_0
    if-eqz p1, :cond_3

    .line 28
    .line 29
    iput-object p1, p0, Lqc;->k:Lwl0;

    .line 30
    .line 31
    new-instance v0, Lpc;

    .line 32
    .line 33
    invoke-direct {v0, p0, p1}, Lpc;-><init>(Lqc;Lwl0;)V

    .line 34
    .line 35
    .line 36
    iput-object v0, p0, Lqc;->m:Lpc;

    .line 37
    .line 38
    new-instance v0, Lmj3;

    .line 39
    .line 40
    const/16 v2, 0x9

    .line 41
    .line 42
    const/4 v3, 0x0

    .line 43
    invoke-direct {v0, p0, p1, v2, v3}, Lmj3;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 44
    .line 45
    .line 46
    iput-object v0, p0, Lqc;->l:Lmj3;

    .line 47
    .line 48
    :try_start_0
    invoke-virtual {p1}, Lwl0;->p()Lom1;

    .line 49
    .line 50
    .line 51
    move-result-object p1

    .line 52
    move-object v0, p1

    .line 53
    check-cast v0, Lfn;

    .line 54
    .line 55
    iget-object v0, v0, Lfn;->X:Len;

    .line 56
    .line 57
    invoke-virtual {v0}, Ln0;->isDone()Z

    .line 58
    .line 59
    .line 60
    move-result v0

    .line 61
    if-eqz v0, :cond_1

    .line 62
    .line 63
    check-cast p1, Lfn;

    .line 64
    .line 65
    iget-object p1, p1, Lfn;->X:Len;

    .line 66
    .line 67
    invoke-virtual {p1}, Ln0;->get()Ljava/lang/Object;

    .line 68
    .line 69
    .line 70
    move-result-object p1

    .line 71
    check-cast p1, Lzk;
    :try_end_0
    .catch Ljava/util/concurrent/ExecutionException; {:try_start_0 .. :try_end_0} :catch_0
    .catch Ljava/lang/InterruptedException; {:try_start_0 .. :try_end_0} :catch_0

    .line 72
    .line 73
    move-object v1, p1

    .line 74
    :catch_0
    :cond_1
    if-eqz v1, :cond_2

    .line 75
    .line 76
    iput-object v1, p0, Lqc;->g:Lzk;

    .line 77
    .line 78
    invoke-virtual {p0}, Lqc;->m()V

    .line 79
    .line 80
    .line 81
    :cond_2
    iget-object p1, p0, Lqc;->k:Lwl0;

    .line 82
    .line 83
    iget-object v0, p0, Lqc;->a:Lzj2;

    .line 84
    .line 85
    iget-object p0, p0, Lqc;->m:Lpc;

    .line 86
    .line 87
    invoke-virtual {p1, v0, p0}, Lwl0;->f(Ljava/util/concurrent/Executor;Lhx1;)V

    .line 88
    .line 89
    .line 90
    :cond_3
    return-void
.end method

.method public final j()V
    .locals 7

    .line 1
    iget-object v0, p0, Lqc;->k:Lwl0;

    .line 2
    .line 3
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    const-string v1, "acquireBuffer"

    .line 7
    .line 8
    new-instance v2, Lcn;

    .line 9
    .line 10
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    new-instance v3, Lhe2;

    .line 14
    .line 15
    invoke-direct {v3}, Ljava/lang/Object;-><init>()V

    .line 16
    .line 17
    .line 18
    iput-object v3, v2, Lcn;->c:Lhe2;

    .line 19
    .line 20
    new-instance v3, Lfn;

    .line 21
    .line 22
    invoke-direct {v3, v2}, Lfn;-><init>(Lcn;)V

    .line 23
    .line 24
    .line 25
    iput-object v3, v2, Lcn;->b:Lfn;

    .line 26
    .line 27
    const-class v4, Lc70;

    .line 28
    .line 29
    iput-object v4, v2, Lcn;->a:Ljava/lang/Object;

    .line 30
    .line 31
    :try_start_0
    iget-object v4, v0, Lwl0;->Z:Lbm0;

    .line 32
    .line 33
    iget-object v4, v4, Lbm0;->h:Lzj2;

    .line 34
    .line 35
    new-instance v5, Lul0;

    .line 36
    .line 37
    const/4 v6, 0x1

    .line 38
    invoke-direct {v5, v0, v2, v6}, Lul0;-><init>(Lwl0;Lcn;B)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {v4, v5}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 42
    .line 43
    .line 44
    iput-object v1, v2, Lcn;->a:Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 45
    .line 46
    goto :goto_0

    .line 47
    :catch_0
    move-exception v0

    .line 48
    invoke-virtual {v3, v0}, Lfn;->b(Ljava/lang/Throwable;)Z

    .line 49
    .line 50
    .line 51
    :goto_0
    iget-object v0, p0, Lqc;->l:Lmj3;

    .line 52
    .line 53
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 54
    .line 55
    .line 56
    iget-object p0, p0, Lqc;->a:Lzj2;

    .line 57
    .line 58
    invoke-static {v3, v0, p0}, Lxf2;->a(Lom1;Ltz0;Ljava/util/concurrent/Executor;)V

    .line 59
    .line 60
    .line 61
    return-void
.end method

.method public final k(I)V
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "Transitioning internal state: "

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    iget v1, p0, Lqc;->A:I

    .line 9
    .line 10
    invoke-static {v1}, Lc70;->x(I)Ljava/lang/String;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    const-string v1, " --> "

    .line 18
    .line 19
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    invoke-static {p1}, Lc70;->x(I)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    const-string v1, "AudioSource"

    .line 34
    .line 35
    invoke-static {v1, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    iput p1, p0, Lqc;->A:I

    .line 39
    .line 40
    return-void
.end method

.method public final l()V
    .locals 4

    .line 1
    iget-boolean v0, p0, Lqc;->h:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    const/4 v0, 0x0

    .line 7
    iput-boolean v0, p0, Lqc;->h:Z

    .line 8
    .line 9
    const-string v1, "AudioSource"

    .line 10
    .line 11
    const-string v2, "stopSendingAudio"

    .line 12
    .line 13
    invoke-static {v1, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    iget-object v1, p0, Lqc;->d:Lcl;

    .line 17
    .line 18
    invoke-virtual {v1}, Lcl;->a()V

    .line 19
    .line 20
    .line 21
    iget-object v2, v1, Lcl;->a:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 22
    .line 23
    invoke-virtual {v2, v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->getAndSet(Z)Z

    .line 24
    .line 25
    .line 26
    move-result v2

    .line 27
    if-eqz v2, :cond_1

    .line 28
    .line 29
    iget-object v2, v1, Lcl;->d:Lzj2;

    .line 30
    .line 31
    new-instance v3, Lal;

    .line 32
    .line 33
    invoke-direct {v3, v1, v0}, Lal;-><init>(Lcl;B)V

    .line 34
    .line 35
    .line 36
    invoke-virtual {v2, v3}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 37
    .line 38
    .line 39
    :cond_1
    iget-object p0, p0, Lqc;->e:Lqm2;

    .line 40
    .line 41
    invoke-virtual {p0}, Lqm2;->b()V

    .line 42
    .line 43
    .line 44
    return-void
.end method

.method public final m()V
    .locals 7

    .line 1
    iget v0, p0, Lqc;->A:I

    .line 2
    .line 3
    const/4 v1, 0x2

    .line 4
    if-ne v0, v1, :cond_5

    .line 5
    .line 6
    iget-object v0, p0, Lqc;->g:Lzk;

    .line 7
    .line 8
    sget-object v1, Lzk;->W:Lzk;

    .line 9
    .line 10
    const/4 v2, 0x0

    .line 11
    const/4 v3, 0x1

    .line 12
    if-ne v0, v1, :cond_0

    .line 13
    .line 14
    move v0, v3

    .line 15
    goto :goto_0

    .line 16
    :cond_0
    move v0, v2

    .line 17
    :goto_0
    xor-int/lit8 v1, v0, 0x1

    .line 18
    .line 19
    iget-object v4, p0, Lqc;->i:Lzj2;

    .line 20
    .line 21
    iget-object v5, p0, Lqc;->j:Ltl0;

    .line 22
    .line 23
    if-eqz v4, :cond_1

    .line 24
    .line 25
    if-eqz v5, :cond_1

    .line 26
    .line 27
    iget-object v6, p0, Lqc;->c:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 28
    .line 29
    invoke-virtual {v6, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->getAndSet(Z)Z

    .line 30
    .line 31
    .line 32
    move-result v6

    .line 33
    if-eq v6, v1, :cond_1

    .line 34
    .line 35
    new-instance v6, Lm6;

    .line 36
    .line 37
    invoke-direct {v6, v5, v1}, Lm6;-><init>(Ltl0;Z)V

    .line 38
    .line 39
    .line 40
    invoke-virtual {v4, v6}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 41
    .line 42
    .line 43
    :cond_1
    if-eqz v0, :cond_4

    .line 44
    .line 45
    const-string v0, "AudioSource"

    .line 46
    .line 47
    iget-boolean v1, p0, Lqc;->h:Z

    .line 48
    .line 49
    if-nez v1, :cond_3

    .line 50
    .line 51
    :try_start_0
    const-string v1, "startSendingAudio"

    .line 52
    .line 53
    invoke-static {v0, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    iget-object v1, p0, Lqc;->d:Lcl;

    .line 57
    .line 58
    invoke-virtual {v1}, Lcl;->c()V

    .line 59
    .line 60
    .line 61
    iput-boolean v2, p0, Lqc;->n:Z
    :try_end_0
    .catch Ltc; {:try_start_0 .. :try_end_0} :catch_0

    .line 62
    .line 63
    goto :goto_1

    .line 64
    :catch_0
    move-exception v1

    .line 65
    const-string v2, "Failed to start AudioStream"

    .line 66
    .line 67
    invoke-static {v0, v2, v1}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 68
    .line 69
    .line 70
    iput-boolean v3, p0, Lqc;->n:Z

    .line 71
    .line 72
    iget-object v0, p0, Lqc;->e:Lqm2;

    .line 73
    .line 74
    invoke-virtual {v0}, Lqm2;->a()V

    .line 75
    .line 76
    .line 77
    iget-object v1, v0, Lqm2;->a:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 78
    .line 79
    invoke-virtual {v1, v3}, Ljava/util/concurrent/atomic/AtomicBoolean;->getAndSet(Z)Z

    .line 80
    .line 81
    .line 82
    move-result v1

    .line 83
    if-nez v1, :cond_2

    .line 84
    .line 85
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 86
    .line 87
    .line 88
    move-result-wide v1

    .line 89
    iput-wide v1, v0, Lqm2;->f:J

    .line 90
    .line 91
    :cond_2
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 92
    .line 93
    .line 94
    move-result-wide v0

    .line 95
    iput-wide v0, p0, Lqc;->o:J

    .line 96
    .line 97
    invoke-virtual {p0}, Lqc;->d()V

    .line 98
    .line 99
    .line 100
    :goto_1
    iput-boolean v3, p0, Lqc;->h:Z

    .line 101
    .line 102
    invoke-virtual {p0}, Lqc;->j()V

    .line 103
    .line 104
    .line 105
    :cond_3
    return-void

    .line 106
    :cond_4
    invoke-virtual {p0}, Lqc;->l()V

    .line 107
    .line 108
    .line 109
    return-void

    .line 110
    :cond_5
    invoke-virtual {p0}, Lqc;->l()V

    .line 111
    .line 112
    .line 113
    return-void
.end method
