.class public final Lbm0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final F:Landroid/util/Range;


# instance fields
.field public A:Z

.field public B:Z

.field public C:Z

.field public D:Ljava/util/concurrent/ScheduledFuture;

.field public E:I

.field public final a:Ljava/lang/String;

.field public final b:Ljava/lang/Object;

.field public final c:Z

.field public final d:Landroid/media/MediaFormat;

.field public final e:Landroid/media/MediaCodec;

.field public final f:Lgl0;

.field public final g:Lg8;

.field public final h:Lzj2;

.field public final i:Lom1;

.field public final j:Lcn;

.field public final k:Ljava/util/ArrayDeque;

.field public final l:Ljava/util/ArrayDeque;

.field public final m:Ljava/util/HashSet;

.field public final n:Ljava/util/HashSet;

.field public final o:Ljava/util/ArrayDeque;

.field public final p:Ljx2;

.field public final q:Ltl0;

.field public final r:Landroid/util/Rational;

.field public final s:Z

.field public t:Lkl0;

.field public u:Ljava/util/concurrent/Executor;

.field public v:Landroid/util/Range;

.field public w:Z

.field public x:Ljava/lang/Long;

.field public y:Ljava/util/concurrent/ScheduledFuture;

.field public z:Lzl0;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    const-wide v0, 0x7fffffffffffffffL

    .line 2
    .line 3
    .line 4
    .line 5
    .line 6
    invoke-static {v0, v1}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    invoke-static {v0, v0}, Landroid/util/Range;->create(Ljava/lang/Comparable;Ljava/lang/Comparable;)Landroid/util/Range;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    sput-object v0, Lbm0;->F:Landroid/util/Range;

    .line 15
    .line 16
    return-void
.end method

.method public constructor <init>(Ljava/util/concurrent/Executor;Lml0;I)V
    .locals 7

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/lang/Object;

    .line 5
    .line 6
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lbm0;->b:Ljava/lang/Object;

    .line 10
    .line 11
    new-instance v0, Ljava/util/ArrayDeque;

    .line 12
    .line 13
    invoke-direct {v0}, Ljava/util/ArrayDeque;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object v0, p0, Lbm0;->k:Ljava/util/ArrayDeque;

    .line 17
    .line 18
    new-instance v0, Ljava/util/ArrayDeque;

    .line 19
    .line 20
    invoke-direct {v0}, Ljava/util/ArrayDeque;-><init>()V

    .line 21
    .line 22
    .line 23
    iput-object v0, p0, Lbm0;->l:Ljava/util/ArrayDeque;

    .line 24
    .line 25
    new-instance v0, Ljava/util/HashSet;

    .line 26
    .line 27
    invoke-direct {v0}, Ljava/util/HashSet;-><init>()V

    .line 28
    .line 29
    .line 30
    iput-object v0, p0, Lbm0;->m:Ljava/util/HashSet;

    .line 31
    .line 32
    new-instance v0, Ljava/util/HashSet;

    .line 33
    .line 34
    invoke-direct {v0}, Ljava/util/HashSet;-><init>()V

    .line 35
    .line 36
    .line 37
    iput-object v0, p0, Lbm0;->n:Ljava/util/HashSet;

    .line 38
    .line 39
    new-instance v0, Ljava/util/ArrayDeque;

    .line 40
    .line 41
    invoke-direct {v0}, Ljava/util/ArrayDeque;-><init>()V

    .line 42
    .line 43
    .line 44
    iput-object v0, p0, Lbm0;->o:Ljava/util/ArrayDeque;

    .line 45
    .line 46
    sget-object v0, Lkl0;->l:Liw1;

    .line 47
    .line 48
    iput-object v0, p0, Lbm0;->t:Lkl0;

    .line 49
    .line 50
    invoke-static {}, Lif0;->a()Lif0;

    .line 51
    .line 52
    .line 53
    move-result-object v0

    .line 54
    iput-object v0, p0, Lbm0;->u:Ljava/util/concurrent/Executor;

    .line 55
    .line 56
    sget-object v0, Lbm0;->F:Landroid/util/Range;

    .line 57
    .line 58
    iput-object v0, p0, Lbm0;->v:Landroid/util/Range;

    .line 59
    .line 60
    const/4 v0, 0x0

    .line 61
    iput-boolean v0, p0, Lbm0;->w:Z

    .line 62
    .line 63
    const/4 v1, 0x0

    .line 64
    iput-object v1, p0, Lbm0;->x:Ljava/lang/Long;

    .line 65
    .line 66
    iput-object v1, p0, Lbm0;->y:Ljava/util/concurrent/ScheduledFuture;

    .line 67
    .line 68
    iput-object v1, p0, Lbm0;->z:Lzl0;

    .line 69
    .line 70
    iput-boolean v0, p0, Lbm0;->A:Z

    .line 71
    .line 72
    iput-boolean v0, p0, Lbm0;->B:Z

    .line 73
    .line 74
    iput-boolean v0, p0, Lbm0;->C:Z

    .line 75
    .line 76
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 77
    .line 78
    .line 79
    sget-object v1, Lh20;->a:Landroid/util/LruCache;

    .line 80
    .line 81
    invoke-interface {p2}, Lml0;->c()Ljava/lang/String;

    .line 82
    .line 83
    .line 84
    move-result-object v1

    .line 85
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 86
    .line 87
    .line 88
    :try_start_0
    invoke-static {v1}, Landroid/media/MediaCodec;->createEncoderByType(Ljava/lang/String;)Landroid/media/MediaCodec;

    .line 89
    .line 90
    .line 91
    move-result-object v1

    .line 92
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_2
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_1

    .line 93
    .line 94
    .line 95
    iput-object v1, p0, Lbm0;->e:Landroid/media/MediaCodec;

    .line 96
    .line 97
    invoke-virtual {v1}, Landroid/media/MediaCodec;->getCodecInfo()Landroid/media/MediaCodecInfo;

    .line 98
    .line 99
    .line 100
    move-result-object v1

    .line 101
    new-instance v2, Lzj2;

    .line 102
    .line 103
    invoke-direct {v2, p1}, Lzj2;-><init>(Ljava/util/concurrent/Executor;)V

    .line 104
    .line 105
    .line 106
    iput-object v2, p0, Lbm0;->h:Lzj2;

    .line 107
    .line 108
    invoke-interface {p2}, Lml0;->a()Landroid/media/MediaFormat;

    .line 109
    .line 110
    .line 111
    move-result-object p1

    .line 112
    iput-object p1, p0, Lbm0;->d:Landroid/media/MediaFormat;

    .line 113
    .line 114
    invoke-interface {p2}, Lml0;->b()Ljx2;

    .line 115
    .line 116
    .line 117
    move-result-object v2

    .line 118
    iput-object v2, p0, Lbm0;->p:Ljx2;

    .line 119
    .line 120
    new-instance v3, Lew1;

    .line 121
    .line 122
    invoke-direct {v3}, Ljava/lang/Object;-><init>()V

    .line 123
    .line 124
    .line 125
    new-instance v4, Lb70;

    .line 126
    .line 127
    const/4 v5, 0x6

    .line 128
    invoke-direct {v4, p0, v5}, Lb70;-><init>(Ljava/lang/Object;B)V

    .line 129
    .line 130
    .line 131
    new-instance v5, Ltl0;

    .line 132
    .line 133
    invoke-direct {v5, v4, v3, v0}, Ltl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 134
    .line 135
    .line 136
    iput-object v5, p0, Lbm0;->q:Ltl0;

    .line 137
    .line 138
    instance-of v3, p2, Lrd;

    .line 139
    .line 140
    const/4 v4, 0x1

    .line 141
    if-eqz v3, :cond_0

    .line 142
    .line 143
    check-cast p2, Lrd;

    .line 144
    .line 145
    const-string v3, "AudioEncoder"

    .line 146
    .line 147
    iput-object v3, p0, Lbm0;->a:Ljava/lang/String;

    .line 148
    .line 149
    iput-boolean v0, p0, Lbm0;->c:Z

    .line 150
    .line 151
    new-instance v5, Lwl0;

    .line 152
    .line 153
    invoke-direct {v5, p0}, Lwl0;-><init>(Lbm0;)V

    .line 154
    .line 155
    .line 156
    iput-object v5, p0, Lbm0;->f:Lgl0;

    .line 157
    .line 158
    new-instance v5, Ldc;

    .line 159
    .line 160
    iget-object v6, p2, Lrd;->a:Ljava/lang/String;

    .line 161
    .line 162
    invoke-direct {v5, v1, v6}, Ldc;-><init>(Landroid/media/MediaCodecInfo;Ljava/lang/String;)V

    .line 163
    .line 164
    .line 165
    invoke-virtual {p0, v5, p1}, Lbm0;->b(Lg8;Landroid/media/MediaFormat;)V

    .line 166
    .line 167
    .line 168
    iput-object v5, p0, Lbm0;->g:Lg8;

    .line 169
    .line 170
    new-instance v1, Landroid/util/Rational;

    .line 171
    .line 172
    iget v5, p2, Lrd;->e:I

    .line 173
    .line 174
    iget p2, p2, Lrd;->f:I

    .line 175
    .line 176
    invoke-direct {v1, v5, p2}, Landroid/util/Rational;-><init>(II)V

    .line 177
    .line 178
    .line 179
    iput-object v1, p0, Lbm0;->r:Landroid/util/Rational;

    .line 180
    .line 181
    move p2, v0

    .line 182
    goto :goto_0

    .line 183
    :cond_0
    instance-of v3, p2, Lbg;

    .line 184
    .line 185
    if-eqz v3, :cond_4

    .line 186
    .line 187
    check-cast p2, Lbg;

    .line 188
    .line 189
    const-string v3, "VideoEncoder"

    .line 190
    .line 191
    iput-object v3, p0, Lbm0;->a:Ljava/lang/String;

    .line 192
    .line 193
    iput-boolean v4, p0, Lbm0;->c:Z

    .line 194
    .line 195
    new-instance v5, Lam0;

    .line 196
    .line 197
    invoke-direct {v5, p0}, Lam0;-><init>(Lbm0;)V

    .line 198
    .line 199
    .line 200
    iput-object v5, p0, Lbm0;->f:Lgl0;

    .line 201
    .line 202
    new-instance v5, Lr53;

    .line 203
    .line 204
    iget-object v6, p2, Lbg;->a:Ljava/lang/String;

    .line 205
    .line 206
    invoke-direct {v5, v1, v6}, Lr53;-><init>(Landroid/media/MediaCodecInfo;Ljava/lang/String;)V

    .line 207
    .line 208
    .line 209
    invoke-virtual {p0, v5, p1}, Lbm0;->b(Lg8;Landroid/media/MediaFormat;)V

    .line 210
    .line 211
    .line 212
    iput-object v5, p0, Lbm0;->g:Lg8;

    .line 213
    .line 214
    new-instance v1, Landroid/util/Rational;

    .line 215
    .line 216
    iget v5, p2, Lbg;->g:I

    .line 217
    .line 218
    iget p2, p2, Lbg;->h:I

    .line 219
    .line 220
    invoke-direct {v1, v5, p2}, Landroid/util/Rational;-><init>(II)V

    .line 221
    .line 222
    .line 223
    iput-object v1, p0, Lbm0;->r:Landroid/util/Rational;

    .line 224
    .line 225
    move p2, v4

    .line 226
    :goto_0
    new-instance v5, Ljava/lang/StringBuilder;

    .line 227
    .line 228
    const-string v6, "mInputTimebase = "

    .line 229
    .line 230
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 231
    .line 232
    .line 233
    invoke-virtual {v5, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 234
    .line 235
    .line 236
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 237
    .line 238
    .line 239
    move-result-object v2

    .line 240
    invoke-static {v3, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 241
    .line 242
    .line 243
    new-instance v2, Ljava/lang/StringBuilder;

    .line 244
    .line 245
    const-string v5, "mMediaFormat = "

    .line 246
    .line 247
    invoke-direct {v2, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 248
    .line 249
    .line 250
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 251
    .line 252
    .line 253
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 254
    .line 255
    .line 256
    move-result-object p1

    .line 257
    invoke-static {v3, p1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 258
    .line 259
    .line 260
    new-instance p1, Ljava/lang/StringBuilder;

    .line 261
    .line 262
    const-string v2, "mCaptureToEncodeFrameRateRatio = "

    .line 263
    .line 264
    invoke-direct {p1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 265
    .line 266
    .line 267
    invoke-virtual {p1, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 268
    .line 269
    .line 270
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 271
    .line 272
    .line 273
    move-result-object p1

    .line 274
    invoke-static {v3, p1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 275
    .line 276
    .line 277
    :try_start_1
    invoke-virtual {p0}, Lbm0;->i()V
    :try_end_1
    .catch Landroid/media/MediaCodec$CodecException; {:try_start_1 .. :try_end_1} :catch_0

    .line 278
    .line 279
    .line 280
    new-instance p1, Ljava/util/concurrent/atomic/AtomicReference;

    .line 281
    .line 282
    invoke-direct {p1}, Ljava/util/concurrent/atomic/AtomicReference;-><init>()V

    .line 283
    .line 284
    .line 285
    new-instance v1, Lb70;

    .line 286
    .line 287
    const/4 v2, 0x7

    .line 288
    invoke-direct {v1, p1, v2}, Lb70;-><init>(Ljava/lang/Object;B)V

    .line 289
    .line 290
    .line 291
    invoke-static {v1}, Lkw3;->a(Ldn;)Lfn;

    .line 292
    .line 293
    .line 294
    move-result-object v1

    .line 295
    invoke-static {v1}, Lxf2;->f(Lom1;)Lom1;

    .line 296
    .line 297
    .line 298
    move-result-object v1

    .line 299
    iput-object v1, p0, Lbm0;->i:Lom1;

    .line 300
    .line 301
    invoke-virtual {p1}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 302
    .line 303
    .line 304
    move-result-object p1

    .line 305
    check-cast p1, Lcn;

    .line 306
    .line 307
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 308
    .line 309
    .line 310
    iput-object p1, p0, Lbm0;->j:Lcn;

    .line 311
    .line 312
    if-eqz p2, :cond_3

    .line 313
    .line 314
    if-ne p3, v4, :cond_1

    .line 315
    .line 316
    const-class p1, Landroidx/camera/video/internal/compat/quirk/PreviewFreezeAfterHighSpeedRecordingQuirk;

    .line 317
    .line 318
    sget-object p2, Lve0;->a:Lf82;

    .line 319
    .line 320
    invoke-virtual {p2, p1}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 321
    .line 322
    .line 323
    move-result-object p1

    .line 324
    if-nez p1, :cond_2

    .line 325
    .line 326
    :cond_1
    const-class p1, Landroidx/camera/video/internal/compat/quirk/GLProcessingStuckOnCodecFlushQuirk;

    .line 327
    .line 328
    sget-object p2, Lve0;->a:Lf82;

    .line 329
    .line 330
    invoke-virtual {p2, p1}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 331
    .line 332
    .line 333
    move-result-object p1

    .line 334
    if-eqz p1, :cond_3

    .line 335
    .line 336
    :cond_2
    move v0, v4

    .line 337
    :cond_3
    iput-boolean v0, p0, Lbm0;->s:Z

    .line 338
    .line 339
    invoke-virtual {p0, v4}, Lbm0;->l(I)V

    .line 340
    .line 341
    .line 342
    return-void

    .line 343
    :catch_0
    move-exception p0

    .line 344
    new-instance p1, Ldg1;

    .line 345
    .line 346
    invoke-direct {p1, p0}, Ljava/lang/Exception;-><init>(Ljava/lang/Throwable;)V

    .line 347
    .line 348
    .line 349
    throw p1

    .line 350
    :cond_4
    new-instance p0, Ldg1;

    .line 351
    .line 352
    const-string p1, "Unknown encoder config type"

    .line 353
    .line 354
    invoke-direct {p0, p1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    .line 355
    .line 356
    .line 357
    throw p0

    .line 358
    :catch_1
    move-exception p0

    .line 359
    new-instance p1, Ldg1;

    .line 360
    .line 361
    invoke-direct {p1, p0}, Ljava/lang/Exception;-><init>(Ljava/lang/Throwable;)V

    .line 362
    .line 363
    .line 364
    throw p1

    .line 365
    :catch_2
    move-exception p0

    .line 366
    new-instance p1, Ldg1;

    .line 367
    .line 368
    invoke-direct {p1, p0}, Ljava/lang/Exception;-><init>(Ljava/lang/Throwable;)V

    .line 369
    .line 370
    .line 371
    throw p1
.end method


# virtual methods
.method public final a()Lom1;
    .locals 5

    .line 1
    const-string v0, "acquireInputBuffer"

    .line 2
    .line 3
    iget v1, p0, Lbm0;->E:I

    .line 4
    .line 5
    invoke-static {v1}, Lc70;->w(I)I

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    const/4 v2, 0x1

    .line 10
    packed-switch v1, :pswitch_data_0

    .line 11
    .line 12
    .line 13
    iget p0, p0, Lbm0;->E:I

    .line 14
    .line 15
    invoke-static {p0}, Lo50;->y(I)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    const-string v0, "Unknown state: "

    .line 20
    .line 21
    invoke-virtual {v0, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    const/4 p0, 0x0

    .line 29
    return-object p0

    .line 30
    :pswitch_0
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 31
    .line 32
    const-string v0, "Encoder is released."

    .line 33
    .line 34
    invoke-direct {p0, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 35
    .line 36
    .line 37
    new-instance v0, Lud1;

    .line 38
    .line 39
    invoke-direct {v0, p0, v2}, Lud1;-><init>(Ljava/lang/Object;B)V

    .line 40
    .line 41
    .line 42
    return-object v0

    .line 43
    :pswitch_1
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 44
    .line 45
    const-string v0, "Encoder is in error state."

    .line 46
    .line 47
    invoke-direct {p0, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    new-instance v0, Lud1;

    .line 51
    .line 52
    invoke-direct {v0, p0, v2}, Lud1;-><init>(Ljava/lang/Object;B)V

    .line 53
    .line 54
    .line 55
    return-object v0

    .line 56
    :pswitch_2
    new-instance v1, Ljava/util/concurrent/atomic/AtomicReference;

    .line 57
    .line 58
    invoke-direct {v1}, Ljava/util/concurrent/atomic/AtomicReference;-><init>()V

    .line 59
    .line 60
    .line 61
    new-instance v2, Lcn;

    .line 62
    .line 63
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 64
    .line 65
    .line 66
    new-instance v3, Lhe2;

    .line 67
    .line 68
    invoke-direct {v3}, Ljava/lang/Object;-><init>()V

    .line 69
    .line 70
    .line 71
    iput-object v3, v2, Lcn;->c:Lhe2;

    .line 72
    .line 73
    new-instance v3, Lfn;

    .line 74
    .line 75
    invoke-direct {v3, v2}, Lfn;-><init>(Lcn;)V

    .line 76
    .line 77
    .line 78
    iput-object v3, v2, Lcn;->b:Lfn;

    .line 79
    .line 80
    const-class v4, Lc70;

    .line 81
    .line 82
    iput-object v4, v2, Lcn;->a:Ljava/lang/Object;

    .line 83
    .line 84
    :try_start_0
    invoke-virtual {v1, v2}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 85
    .line 86
    .line 87
    iput-object v0, v2, Lcn;->a:Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 88
    .line 89
    goto :goto_0

    .line 90
    :catch_0
    move-exception v0

    .line 91
    invoke-virtual {v3, v0}, Lfn;->b(Ljava/lang/Throwable;)Z

    .line 92
    .line 93
    .line 94
    :goto_0
    invoke-virtual {v1}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 95
    .line 96
    .line 97
    move-result-object v0

    .line 98
    check-cast v0, Lcn;

    .line 99
    .line 100
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 101
    .line 102
    .line 103
    iget-object v1, p0, Lbm0;->l:Ljava/util/ArrayDeque;

    .line 104
    .line 105
    invoke-virtual {v1, v0}, Ljava/util/ArrayDeque;->offer(Ljava/lang/Object;)Z

    .line 106
    .line 107
    .line 108
    new-instance v1, Lpl0;

    .line 109
    .line 110
    const/4 v2, 0x0

    .line 111
    invoke-direct {v1, p0, v0, v2}, Lpl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 112
    .line 113
    .line 114
    iget-object v2, p0, Lbm0;->h:Lzj2;

    .line 115
    .line 116
    invoke-virtual {v0, v1, v2}, Lcn;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 117
    .line 118
    .line 119
    invoke-virtual {p0}, Lbm0;->d()V

    .line 120
    .line 121
    .line 122
    return-object v3

    .line 123
    :pswitch_3
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 124
    .line 125
    const-string v0, "Encoder is not started yet."

    .line 126
    .line 127
    invoke-direct {p0, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 128
    .line 129
    .line 130
    new-instance v0, Lud1;

    .line 131
    .line 132
    invoke-direct {v0, p0, v2}, Lud1;-><init>(Ljava/lang/Object;B)V

    .line 133
    .line 134
    .line 135
    return-object v0

    .line 136
    nop

    .line 137
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_3
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final b(Lg8;Landroid/media/MediaFormat;)V
    .locals 3

    .line 1
    const-string v0, "bitrate"

    .line 2
    .line 3
    invoke-virtual {p2, v0}, Landroid/media/MediaFormat;->containsKey(Ljava/lang/String;)Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-eqz v1, :cond_1

    .line 8
    .line 9
    invoke-virtual {p2, v0}, Landroid/media/MediaFormat;->getInteger(Ljava/lang/String;)I

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    iget-boolean v2, p0, Lbm0;->c:Z

    .line 14
    .line 15
    if-eqz v2, :cond_0

    .line 16
    .line 17
    check-cast p1, Lp53;

    .line 18
    .line 19
    invoke-interface {p1}, Lp53;->d()Landroid/util/Range;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    goto :goto_0

    .line 24
    :cond_0
    check-cast p1, Ldc;

    .line 25
    .line 26
    iget-object p1, p1, Ldc;->c:Landroid/media/MediaCodecInfo$AudioCapabilities;

    .line 27
    .line 28
    invoke-virtual {p1}, Landroid/media/MediaCodecInfo$AudioCapabilities;->getBitrateRange()Landroid/util/Range;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 33
    .line 34
    .line 35
    :goto_0
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 36
    .line 37
    .line 38
    move-result-object v2

    .line 39
    invoke-virtual {p1, v2}, Landroid/util/Range;->clamp(Ljava/lang/Comparable;)Ljava/lang/Comparable;

    .line 40
    .line 41
    .line 42
    move-result-object p1

    .line 43
    check-cast p1, Ljava/lang/Integer;

    .line 44
    .line 45
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 46
    .line 47
    .line 48
    move-result p1

    .line 49
    if-eq v1, p1, :cond_1

    .line 50
    .line 51
    invoke-virtual {p2, v0, p1}, Landroid/media/MediaFormat;->setInteger(Ljava/lang/String;I)V

    .line 52
    .line 53
    .line 54
    new-instance p2, Ljava/lang/StringBuilder;

    .line 55
    .line 56
    const-string v0, "updated bitrate from "

    .line 57
    .line 58
    invoke-direct {p2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 59
    .line 60
    .line 61
    invoke-virtual {p2, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 62
    .line 63
    .line 64
    const-string v0, " to "

    .line 65
    .line 66
    invoke-virtual {p2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 67
    .line 68
    .line 69
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 70
    .line 71
    .line 72
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 73
    .line 74
    .line 75
    move-result-object p1

    .line 76
    iget-object p0, p0, Lbm0;->a:Ljava/lang/String;

    .line 77
    .line 78
    invoke-static {p0, p1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 79
    .line 80
    .line 81
    :cond_1
    return-void
.end method

.method public final c(Ljava/lang/String;ILjava/lang/Throwable;)V
    .locals 2

    .line 1
    iget v0, p0, Lbm0;->E:I

    .line 2
    .line 3
    invoke-static {v0}, Lc70;->w(I)I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    return-void

    .line 11
    :pswitch_0
    new-instance v0, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-string v1, "Get more than one error: "

    .line 14
    .line 15
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    const-string p1, "("

    .line 22
    .line 23
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    const-string p1, ")"

    .line 30
    .line 31
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object p1

    .line 38
    iget-object p0, p0, Lbm0;->a:Ljava/lang/String;

    .line 39
    .line 40
    invoke-static {p0, p1, p3}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 41
    .line 42
    .line 43
    return-void

    .line 44
    :pswitch_1
    const/16 v0, 0x8

    .line 45
    .line 46
    invoke-virtual {p0, v0}, Lbm0;->l(I)V

    .line 47
    .line 48
    .line 49
    new-instance v0, Lql0;

    .line 50
    .line 51
    invoke-direct {v0, p0, p2, p1, p3}, Lql0;-><init>(Lbm0;ILjava/lang/String;Ljava/lang/Throwable;)V

    .line 52
    .line 53
    .line 54
    invoke-virtual {p0, v0}, Lbm0;->o(Ljava/lang/Runnable;)V

    .line 55
    .line 56
    .line 57
    return-void

    .line 58
    :pswitch_2
    invoke-virtual {p0, p1, p2, p3}, Lbm0;->e(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 59
    .line 60
    .line 61
    invoke-virtual {p0}, Lbm0;->i()V

    .line 62
    .line 63
    .line 64
    return-void

    .line 65
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final d()V
    .locals 4

    .line 1
    :goto_0
    iget-object v0, p0, Lbm0;->l:Ljava/util/ArrayDeque;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/ArrayDeque;->isEmpty()Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-nez v1, :cond_1

    .line 8
    .line 9
    iget-object v1, p0, Lbm0;->k:Ljava/util/ArrayDeque;

    .line 10
    .line 11
    invoke-virtual {v1}, Ljava/util/ArrayDeque;->isEmpty()Z

    .line 12
    .line 13
    .line 14
    move-result v2

    .line 15
    if-nez v2, :cond_1

    .line 16
    .line 17
    invoke-virtual {v0}, Ljava/util/ArrayDeque;->poll()Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    check-cast v0, Lcn;

    .line 22
    .line 23
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    invoke-virtual {v1}, Ljava/util/ArrayDeque;->poll()Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object v1

    .line 30
    check-cast v1, Ljava/lang/Integer;

    .line 31
    .line 32
    invoke-static {v1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 36
    .line 37
    .line 38
    move-result v1

    .line 39
    :try_start_0
    new-instance v2, Lsl0;

    .line 40
    .line 41
    iget-object v3, p0, Lbm0;->e:Landroid/media/MediaCodec;

    .line 42
    .line 43
    invoke-direct {v2, p0, v3, v1}, Lsl0;-><init>(Lbm0;Landroid/media/MediaCodec;I)V
    :try_end_0
    .catch Landroid/media/MediaCodec$CodecException; {:try_start_0 .. :try_end_0} :catch_0

    .line 44
    .line 45
    .line 46
    invoke-virtual {v0, v2}, Lcn;->b(Ljava/lang/Object;)Z

    .line 47
    .line 48
    .line 49
    move-result v0

    .line 50
    if-eqz v0, :cond_0

    .line 51
    .line 52
    iget-object v0, p0, Lbm0;->m:Ljava/util/HashSet;

    .line 53
    .line 54
    invoke-virtual {v0, v2}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 55
    .line 56
    .line 57
    iget-object v0, v2, Lsl0;->d:Lfn;

    .line 58
    .line 59
    invoke-static {v0}, Lxf2;->f(Lom1;)Lom1;

    .line 60
    .line 61
    .line 62
    move-result-object v0

    .line 63
    new-instance v1, Lv5;

    .line 64
    .line 65
    const/16 v3, 0x1c

    .line 66
    .line 67
    invoke-direct {v1, p0, v2, v3}, Lv5;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 68
    .line 69
    .line 70
    iget-object v2, p0, Lbm0;->h:Lzj2;

    .line 71
    .line 72
    invoke-interface {v0, v1, v2}, Lom1;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 73
    .line 74
    .line 75
    goto :goto_0

    .line 76
    :cond_0
    invoke-virtual {v2}, Lsl0;->a()Z

    .line 77
    .line 78
    .line 79
    goto :goto_0

    .line 80
    :catch_0
    move-exception v0

    .line 81
    const/4 v1, 0x1

    .line 82
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object v2

    .line 86
    invoke-virtual {p0, v2, v1, v0}, Lbm0;->c(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 87
    .line 88
    .line 89
    :cond_1
    return-void
.end method

.method public final e(Ljava/lang/String;ILjava/lang/Throwable;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lbm0;->b:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object v1, p0, Lbm0;->t:Lkl0;

    .line 5
    .line 6
    iget-object v2, p0, Lbm0;->u:Ljava/util/concurrent/Executor;

    .line 7
    .line 8
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 9
    :try_start_1
    new-instance v0, Lh;

    .line 10
    .line 11
    invoke-direct {v0, v1, p2, p1, p3}, Lh;-><init>(Lkl0;ILjava/lang/String;Ljava/lang/Throwable;)V

    .line 12
    .line 13
    .line 14
    invoke-interface {v2, v0}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V
    :try_end_1
    .catch Ljava/util/concurrent/RejectedExecutionException; {:try_start_1 .. :try_end_1} :catch_0

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :catch_0
    move-exception p1

    .line 19
    iget-object p0, p0, Lbm0;->a:Ljava/lang/String;

    .line 20
    .line 21
    const-string p2, "Unable to post to the supplied executor."

    .line 22
    .line 23
    invoke-static {p0, p2, p1}, Lzi3;->d(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 24
    .line 25
    .line 26
    return-void

    .line 27
    :goto_0
    :try_start_2
    monitor-exit v0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 28
    throw p0

    .line 29
    :catchall_0
    move-exception p0

    .line 30
    goto :goto_0
.end method

.method public final f(J)V
    .locals 2

    .line 1
    const-wide/16 v0, -0x1

    .line 2
    .line 3
    cmp-long v0, p1, v0

    .line 4
    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    iget-object p1, p0, Lbm0;->q:Ltl0;

    .line 8
    .line 9
    invoke-virtual {p1}, Ltl0;->Q()J

    .line 10
    .line 11
    .line 12
    move-result-wide p1

    .line 13
    :cond_0
    new-instance v0, Lnl0;

    .line 14
    .line 15
    const/4 v1, 0x0

    .line 16
    invoke-direct {v0, p0, p1, p2, v1}, Lnl0;-><init>(Lbm0;JB)V

    .line 17
    .line 18
    .line 19
    iget-object p0, p0, Lbm0;->h:Lzj2;

    .line 20
    .line 21
    invoke-virtual {p0, v0}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 22
    .line 23
    .line 24
    return-void
.end method

.method public final g()V
    .locals 5

    .line 1
    iget-object v0, p0, Lbm0;->a:Ljava/lang/String;

    .line 2
    .line 3
    const-string v1, "releaseInternal"

    .line 4
    .line 5
    invoke-static {v0, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    iget v0, p0, Lbm0;->E:I

    .line 9
    .line 10
    const/4 v1, 0x0

    .line 11
    const/4 v2, 0x1

    .line 12
    if-ne v0, v2, :cond_0

    .line 13
    .line 14
    iget-boolean v0, p0, Lbm0;->A:Z

    .line 15
    .line 16
    if-nez v0, :cond_0

    .line 17
    .line 18
    iget-object v0, p0, Lbm0;->f:Lgl0;

    .line 19
    .line 20
    instance-of v0, v0, Lam0;

    .line 21
    .line 22
    if-eqz v0, :cond_0

    .line 23
    .line 24
    const-class v0, Landroidx/camera/video/internal/compat/quirk/VideoEncoderLeaksThreadOnReleaseWithoutStartQuirk;

    .line 25
    .line 26
    sget-object v3, Lve0;->a:Lf82;

    .line 27
    .line 28
    invoke-virtual {v3, v0}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    if-eqz v0, :cond_0

    .line 33
    .line 34
    move v0, v2

    .line 35
    goto :goto_0

    .line 36
    :cond_0
    move v0, v1

    .line 37
    :goto_0
    iget-boolean v3, p0, Lbm0;->A:Z

    .line 38
    .line 39
    if-eqz v3, :cond_2

    .line 40
    .line 41
    iget-boolean v3, p0, Lbm0;->s:Z

    .line 42
    .line 43
    if-nez v3, :cond_1

    .line 44
    .line 45
    iget-object v3, p0, Lbm0;->a:Ljava/lang/String;

    .line 46
    .line 47
    const-string v4, "mMediaCodec.stop()"

    .line 48
    .line 49
    invoke-static {v3, v4}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    iget-object v3, p0, Lbm0;->e:Landroid/media/MediaCodec;

    .line 53
    .line 54
    invoke-virtual {v3}, Landroid/media/MediaCodec;->stop()V

    .line 55
    .line 56
    .line 57
    :cond_1
    iput-boolean v1, p0, Lbm0;->A:Z

    .line 58
    .line 59
    :cond_2
    if-eqz v0, :cond_4

    .line 60
    .line 61
    iget-object v0, p0, Lbm0;->a:Ljava/lang/String;

    .line 62
    .line 63
    const-string v1, "mMediaCodec.start() before release to avoid thread leak"

    .line 64
    .line 65
    invoke-static {v0, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 66
    .line 67
    .line 68
    iget-object v0, p0, Lbm0;->z:Lzl0;

    .line 69
    .line 70
    if-eqz v0, :cond_3

    .line 71
    .line 72
    iput-boolean v2, v0, Lzl0;->j:Z

    .line 73
    .line 74
    :cond_3
    :try_start_0
    iget-object v0, p0, Lbm0;->e:Landroid/media/MediaCodec;

    .line 75
    .line 76
    invoke-virtual {v0}, Landroid/media/MediaCodec;->start()V
    :try_end_0
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_0

    .line 77
    .line 78
    .line 79
    goto :goto_1

    .line 80
    :catch_0
    move-exception v0

    .line 81
    iget-object v1, p0, Lbm0;->a:Ljava/lang/String;

    .line 82
    .line 83
    const-string v2, "Failed to start MediaCodec before release"

    .line 84
    .line 85
    invoke-static {v1, v2, v0}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 86
    .line 87
    .line 88
    :cond_4
    :goto_1
    iget-object v0, p0, Lbm0;->a:Ljava/lang/String;

    .line 89
    .line 90
    const-string v1, "mMediaCodec.release()"

    .line 91
    .line 92
    invoke-static {v0, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 93
    .line 94
    .line 95
    iget-object v0, p0, Lbm0;->e:Landroid/media/MediaCodec;

    .line 96
    .line 97
    invoke-virtual {v0}, Landroid/media/MediaCodec;->release()V

    .line 98
    .line 99
    .line 100
    iget-object v0, p0, Lbm0;->f:Lgl0;

    .line 101
    .line 102
    instance-of v1, v0, Lam0;

    .line 103
    .line 104
    const/4 v2, 0x0

    .line 105
    if-eqz v1, :cond_5

    .line 106
    .line 107
    check-cast v0, Lam0;

    .line 108
    .line 109
    iget-object v1, v0, Lam0;->W:Ljava/lang/Object;

    .line 110
    .line 111
    monitor-enter v1

    .line 112
    :try_start_1
    iget-object v3, v0, Lam0;->X:Landroid/view/Surface;

    .line 113
    .line 114
    iput-object v2, v0, Lam0;->X:Landroid/view/Surface;

    .line 115
    .line 116
    monitor-exit v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 117
    if-eqz v3, :cond_5

    .line 118
    .line 119
    invoke-virtual {v3}, Landroid/view/Surface;->release()V

    .line 120
    .line 121
    .line 122
    goto :goto_3

    .line 123
    :goto_2
    :try_start_2
    monitor-exit v1
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 124
    throw p0

    .line 125
    :catchall_0
    move-exception p0

    .line 126
    goto :goto_2

    .line 127
    :cond_5
    :goto_3
    const/16 v0, 0x9

    .line 128
    .line 129
    invoke-virtual {p0, v0}, Lbm0;->l(I)V

    .line 130
    .line 131
    .line 132
    iget-object p0, p0, Lbm0;->j:Lcn;

    .line 133
    .line 134
    invoke-virtual {p0, v2}, Lcn;->b(Ljava/lang/Object;)Z

    .line 135
    .line 136
    .line 137
    return-void
.end method

.method public final h()V
    .locals 3

    .line 1
    new-instance v0, Landroid/os/Bundle;

    .line 2
    .line 3
    invoke-direct {v0}, Landroid/os/Bundle;-><init>()V

    .line 4
    .line 5
    .line 6
    const-string v1, "request-sync"

    .line 7
    .line 8
    const/4 v2, 0x0

    .line 9
    invoke-virtual {v0, v1, v2}, Landroid/os/BaseBundle;->putInt(Ljava/lang/String;I)V

    .line 10
    .line 11
    .line 12
    iget-object v1, p0, Lbm0;->a:Ljava/lang/String;

    .line 13
    .line 14
    const-string v2, "mMediaCodec.setParameters - requestKeyFrameToMediaCodec"

    .line 15
    .line 16
    invoke-static {v1, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    iget-object p0, p0, Lbm0;->e:Landroid/media/MediaCodec;

    .line 20
    .line 21
    invoke-virtual {p0, v0}, Landroid/media/MediaCodec;->setParameters(Landroid/os/Bundle;)V

    .line 22
    .line 23
    .line 24
    return-void
.end method

.method public final i()V
    .locals 6

    .line 1
    iget-object v0, p0, Lbm0;->e:Landroid/media/MediaCodec;

    .line 2
    .line 3
    iget-object v1, p0, Lbm0;->a:Ljava/lang/String;

    .line 4
    .line 5
    sget-object v2, Lbm0;->F:Landroid/util/Range;

    .line 6
    .line 7
    iput-object v2, p0, Lbm0;->v:Landroid/util/Range;

    .line 8
    .line 9
    iget-object v2, p0, Lbm0;->o:Ljava/util/ArrayDeque;

    .line 10
    .line 11
    invoke-virtual {v2}, Ljava/util/ArrayDeque;->clear()V

    .line 12
    .line 13
    .line 14
    iget-object v2, p0, Lbm0;->k:Ljava/util/ArrayDeque;

    .line 15
    .line 16
    invoke-virtual {v2}, Ljava/util/ArrayDeque;->clear()V

    .line 17
    .line 18
    .line 19
    iget-object v2, p0, Lbm0;->l:Ljava/util/ArrayDeque;

    .line 20
    .line 21
    invoke-virtual {v2}, Ljava/util/ArrayDeque;->iterator()Ljava/util/Iterator;

    .line 22
    .line 23
    .line 24
    move-result-object v3

    .line 25
    :goto_0
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 26
    .line 27
    .line 28
    move-result v4

    .line 29
    if-eqz v4, :cond_0

    .line 30
    .line 31
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object v4

    .line 35
    check-cast v4, Lcn;

    .line 36
    .line 37
    invoke-virtual {v4}, Lcn;->c()V

    .line 38
    .line 39
    .line 40
    goto :goto_0

    .line 41
    :cond_0
    invoke-virtual {v2}, Ljava/util/ArrayDeque;->clear()V

    .line 42
    .line 43
    .line 44
    const-string v2, "mMediaCodec.reset()"

    .line 45
    .line 46
    invoke-static {v1, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 47
    .line 48
    .line 49
    invoke-virtual {v0}, Landroid/media/MediaCodec;->reset()V

    .line 50
    .line 51
    .line 52
    const/4 v2, 0x0

    .line 53
    iput-boolean v2, p0, Lbm0;->A:Z

    .line 54
    .line 55
    iput-boolean v2, p0, Lbm0;->B:Z

    .line 56
    .line 57
    iput-boolean v2, p0, Lbm0;->C:Z

    .line 58
    .line 59
    iput-boolean v2, p0, Lbm0;->w:Z

    .line 60
    .line 61
    iget-object v3, p0, Lbm0;->y:Ljava/util/concurrent/ScheduledFuture;

    .line 62
    .line 63
    const/4 v4, 0x1

    .line 64
    const/4 v5, 0x0

    .line 65
    if-eqz v3, :cond_1

    .line 66
    .line 67
    invoke-interface {v3, v4}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 68
    .line 69
    .line 70
    iput-object v5, p0, Lbm0;->y:Ljava/util/concurrent/ScheduledFuture;

    .line 71
    .line 72
    :cond_1
    iget-object v3, p0, Lbm0;->D:Ljava/util/concurrent/ScheduledFuture;

    .line 73
    .line 74
    if-eqz v3, :cond_2

    .line 75
    .line 76
    invoke-interface {v3, v2}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 77
    .line 78
    .line 79
    iput-object v5, p0, Lbm0;->D:Ljava/util/concurrent/ScheduledFuture;

    .line 80
    .line 81
    :cond_2
    iget-object v2, p0, Lbm0;->z:Lzl0;

    .line 82
    .line 83
    if-eqz v2, :cond_3

    .line 84
    .line 85
    iput-boolean v4, v2, Lzl0;->j:Z

    .line 86
    .line 87
    :cond_3
    new-instance v2, Lzl0;

    .line 88
    .line 89
    invoke-direct {v2, p0}, Lzl0;-><init>(Lbm0;)V

    .line 90
    .line 91
    .line 92
    iput-object v2, p0, Lbm0;->z:Lzl0;

    .line 93
    .line 94
    const-string v2, "mMediaCodec.setCallback()"

    .line 95
    .line 96
    invoke-static {v1, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 97
    .line 98
    .line 99
    iget-object v2, p0, Lbm0;->z:Lzl0;

    .line 100
    .line 101
    invoke-virtual {v0, v2}, Landroid/media/MediaCodec;->setCallback(Landroid/media/MediaCodec$Callback;)V

    .line 102
    .line 103
    .line 104
    const-string v2, "mMediaCodec.configure()"

    .line 105
    .line 106
    invoke-static {v1, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 107
    .line 108
    .line 109
    iget-object v1, p0, Lbm0;->d:Landroid/media/MediaFormat;

    .line 110
    .line 111
    invoke-virtual {v0, v1, v5, v5, v4}, Landroid/media/MediaCodec;->configure(Landroid/media/MediaFormat;Landroid/view/Surface;Landroid/media/MediaCrypto;I)V

    .line 112
    .line 113
    .line 114
    iget-object p0, p0, Lbm0;->f:Lgl0;

    .line 115
    .line 116
    instance-of v0, p0, Lam0;

    .line 117
    .line 118
    if-eqz v0, :cond_5

    .line 119
    .line 120
    check-cast p0, Lam0;

    .line 121
    .line 122
    iget-object v0, p0, Lam0;->Y:Lbm0;

    .line 123
    .line 124
    iget-object v0, v0, Lbm0;->e:Landroid/media/MediaCodec;

    .line 125
    .line 126
    iget-object v1, p0, Lam0;->W:Ljava/lang/Object;

    .line 127
    .line 128
    monitor-enter v1

    .line 129
    :try_start_0
    iget-object v2, p0, Lam0;->X:Landroid/view/Surface;

    .line 130
    .line 131
    if-nez v2, :cond_4

    .line 132
    .line 133
    invoke-static {}, Landroid/media/MediaCodec;->createPersistentInputSurface()Landroid/view/Surface;

    .line 134
    .line 135
    .line 136
    move-result-object v2

    .line 137
    iput-object v2, p0, Lam0;->X:Landroid/view/Surface;

    .line 138
    .line 139
    :cond_4
    monitor-exit v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 140
    invoke-virtual {v0, v2}, Landroid/media/MediaCodec;->setInputSurface(Landroid/view/Surface;)V

    .line 141
    .line 142
    .line 143
    return-void

    .line 144
    :goto_1
    :try_start_1
    monitor-exit v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 145
    throw p0

    .line 146
    :catchall_0
    move-exception p0

    .line 147
    goto :goto_1

    .line 148
    :cond_5
    return-void
.end method

.method public final j(Lkl0;Lzj2;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lbm0;->b:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iput-object p1, p0, Lbm0;->t:Lkl0;

    .line 5
    .line 6
    iput-object p2, p0, Lbm0;->u:Ljava/util/concurrent/Executor;

    .line 7
    .line 8
    monitor-exit v0

    .line 9
    return-void

    .line 10
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 11
    throw p0

    .line 12
    :catchall_0
    move-exception p0

    .line 13
    goto :goto_0
.end method

.method public final k(Z)V
    .locals 3

    .line 1
    new-instance v0, Landroid/os/Bundle;

    .line 2
    .line 3
    invoke-direct {v0}, Landroid/os/Bundle;-><init>()V

    .line 4
    .line 5
    .line 6
    const-string v1, "drop-input-frames"

    .line 7
    .line 8
    invoke-virtual {v0, v1, p1}, Landroid/os/BaseBundle;->putInt(Ljava/lang/String;I)V

    .line 9
    .line 10
    .line 11
    new-instance v1, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-string v2, "mMediaCodec.setParameters - setMediaCodecPaused: "

    .line 14
    .line 15
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    iget-object v1, p0, Lbm0;->a:Ljava/lang/String;

    .line 26
    .line 27
    invoke-static {v1, p1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    iget-object p0, p0, Lbm0;->e:Landroid/media/MediaCodec;

    .line 31
    .line 32
    invoke-virtual {p0, v0}, Landroid/media/MediaCodec;->setParameters(Landroid/os/Bundle;)V

    .line 33
    .line 34
    .line 35
    return-void
.end method

.method public final l(I)V
    .locals 2

    .line 1
    iget v0, p0, Lbm0;->E:I

    .line 2
    .line 3
    if-ne v0, p1, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    new-instance v0, Ljava/lang/StringBuilder;

    .line 7
    .line 8
    const-string v1, "Transitioning encoder internal state: "

    .line 9
    .line 10
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    iget v1, p0, Lbm0;->E:I

    .line 14
    .line 15
    invoke-static {v1}, Lo50;->y(I)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    const-string v1, " --> "

    .line 23
    .line 24
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    invoke-static {p1}, Lo50;->y(I)Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object v1

    .line 31
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object v0

    .line 38
    iget-object v1, p0, Lbm0;->a:Ljava/lang/String;

    .line 39
    .line 40
    invoke-static {v1, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 41
    .line 42
    .line 43
    iput p1, p0, Lbm0;->E:I

    .line 44
    .line 45
    return-void
.end method

.method public final m()V
    .locals 7

    .line 1
    iget-object v0, p0, Lbm0;->a:Ljava/lang/String;

    .line 2
    .line 3
    const-string v1, "signalCodecStop"

    .line 4
    .line 5
    invoke-static {v0, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    iget-object v0, p0, Lbm0;->f:Lgl0;

    .line 9
    .line 10
    instance-of v1, v0, Lwl0;

    .line 11
    .line 12
    const/4 v2, 0x0

    .line 13
    if-eqz v1, :cond_1

    .line 14
    .line 15
    check-cast v0, Lwl0;

    .line 16
    .line 17
    invoke-virtual {v0, v2}, Lwl0;->a(Z)V

    .line 18
    .line 19
    .line 20
    new-instance v0, Ljava/util/ArrayList;

    .line 21
    .line 22
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 23
    .line 24
    .line 25
    iget-object v1, p0, Lbm0;->m:Ljava/util/HashSet;

    .line 26
    .line 27
    invoke-virtual {v1}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 28
    .line 29
    .line 30
    move-result-object v1

    .line 31
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 32
    .line 33
    .line 34
    move-result v3

    .line 35
    if-eqz v3, :cond_0

    .line 36
    .line 37
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    move-result-object v3

    .line 41
    check-cast v3, Lsl0;

    .line 42
    .line 43
    iget-object v3, v3, Lsl0;->d:Lfn;

    .line 44
    .line 45
    invoke-static {v3}, Lxf2;->f(Lom1;)Lom1;

    .line 46
    .line 47
    .line 48
    move-result-object v3

    .line 49
    invoke-virtual {v0, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 50
    .line 51
    .line 52
    goto :goto_0

    .line 53
    :cond_0
    new-instance v1, Lbm1;

    .line 54
    .line 55
    new-instance v3, Ljava/util/ArrayList;

    .line 56
    .line 57
    invoke-direct {v3, v0}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 58
    .line 59
    .line 60
    invoke-static {}, Lif0;->a()Lif0;

    .line 61
    .line 62
    .line 63
    move-result-object v0

    .line 64
    invoke-direct {v1, v3, v2, v0}, Lbm1;-><init>(Ljava/util/ArrayList;ZLif0;)V

    .line 65
    .line 66
    .line 67
    new-instance v0, Lol0;

    .line 68
    .line 69
    invoke-direct {v0, p0, v2}, Lol0;-><init>(Lbm0;B)V

    .line 70
    .line 71
    .line 72
    iget-object p0, p0, Lbm0;->h:Lzj2;

    .line 73
    .line 74
    invoke-virtual {v1, v0, p0}, Lbm1;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 75
    .line 76
    .line 77
    return-void

    .line 78
    :cond_1
    instance-of v0, v0, Lam0;

    .line 79
    .line 80
    if-eqz v0, :cond_4

    .line 81
    .line 82
    const/4 v0, 0x1

    .line 83
    :try_start_0
    const-class v1, Landroidx/camera/video/internal/compat/quirk/SignalEosOutputBufferNotComeQuirk;

    .line 84
    .line 85
    sget-object v3, Lve0;->a:Lf82;

    .line 86
    .line 87
    invoke-virtual {v3, v1}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 88
    .line 89
    .line 90
    move-result-object v1

    .line 91
    if-eqz v1, :cond_3

    .line 92
    .line 93
    iget-object v1, p0, Lbm0;->z:Lzl0;

    .line 94
    .line 95
    iget-object v3, p0, Lbm0;->h:Lzj2;

    .line 96
    .line 97
    iget-object v4, p0, Lbm0;->D:Ljava/util/concurrent/ScheduledFuture;

    .line 98
    .line 99
    if-eqz v4, :cond_2

    .line 100
    .line 101
    invoke-interface {v4, v2}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 102
    .line 103
    .line 104
    :cond_2
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 105
    .line 106
    .line 107
    move-result-object v2

    .line 108
    new-instance v4, Lv5;

    .line 109
    .line 110
    const/16 v5, 0x1d

    .line 111
    .line 112
    invoke-direct {v4, v3, v1, v5}, Lv5;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 113
    .line 114
    .line 115
    sget-object v1, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 116
    .line 117
    check-cast v2, Ly21;

    .line 118
    .line 119
    const-wide/16 v5, 0x3e8

    .line 120
    .line 121
    invoke-virtual {v2, v4, v5, v6, v1}, Ly21;->schedule(Ljava/lang/Runnable;JLjava/util/concurrent/TimeUnit;)Ljava/util/concurrent/ScheduledFuture;

    .line 122
    .line 123
    .line 124
    move-result-object v1

    .line 125
    iput-object v1, p0, Lbm0;->D:Ljava/util/concurrent/ScheduledFuture;

    .line 126
    .line 127
    :cond_3
    iget-object v1, p0, Lbm0;->a:Ljava/lang/String;

    .line 128
    .line 129
    const-string v2, "mMediaCodec.signalEndOfInputStream()"

    .line 130
    .line 131
    invoke-static {v1, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 132
    .line 133
    .line 134
    iget-object v1, p0, Lbm0;->e:Landroid/media/MediaCodec;

    .line 135
    .line 136
    invoke-virtual {v1}, Landroid/media/MediaCodec;->signalEndOfInputStream()V

    .line 137
    .line 138
    .line 139
    iput-boolean v0, p0, Lbm0;->C:Z
    :try_end_0
    .catch Landroid/media/MediaCodec$CodecException; {:try_start_0 .. :try_end_0} :catch_0

    .line 140
    .line 141
    return-void

    .line 142
    :catch_0
    move-exception v1

    .line 143
    invoke-virtual {v1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 144
    .line 145
    .line 146
    move-result-object v2

    .line 147
    invoke-virtual {p0, v2, v0, v1}, Lbm0;->c(Ljava/lang/String;ILjava/lang/Throwable;)V

    .line 148
    .line 149
    .line 150
    :cond_4
    return-void
.end method

.method public final n(J)V
    .locals 2

    .line 1
    const-wide/16 v0, -0x1

    .line 2
    .line 3
    cmp-long v0, p1, v0

    .line 4
    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    iget-object p1, p0, Lbm0;->q:Ltl0;

    .line 8
    .line 9
    invoke-virtual {p1}, Ltl0;->Q()J

    .line 10
    .line 11
    .line 12
    move-result-wide p1

    .line 13
    :cond_0
    new-instance v0, Lnl0;

    .line 14
    .line 15
    const/4 v1, 0x1

    .line 16
    invoke-direct {v0, p0, p1, p2, v1}, Lnl0;-><init>(Lbm0;JB)V

    .line 17
    .line 18
    .line 19
    iget-object p0, p0, Lbm0;->h:Lzj2;

    .line 20
    .line 21
    invoke-virtual {p0, v0}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 22
    .line 23
    .line 24
    return-void
.end method

.method public final o(Ljava/lang/Runnable;)V
    .locals 6

    .line 1
    const-string v0, "stopMediaCodec"

    .line 2
    .line 3
    iget-object v1, p0, Lbm0;->a:Ljava/lang/String;

    .line 4
    .line 5
    invoke-static {v1, v0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    new-instance v0, Ljava/util/ArrayList;

    .line 9
    .line 10
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 11
    .line 12
    .line 13
    iget-object v2, p0, Lbm0;->n:Ljava/util/HashSet;

    .line 14
    .line 15
    invoke-virtual {v2}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 16
    .line 17
    .line 18
    move-result-object v3

    .line 19
    :goto_0
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 20
    .line 21
    .line 22
    move-result v4

    .line 23
    if-eqz v4, :cond_0

    .line 24
    .line 25
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v4

    .line 29
    check-cast v4, Lcl0;

    .line 30
    .line 31
    iget-object v4, v4, Lcl0;->a0:Lfn;

    .line 32
    .line 33
    invoke-static {v4}, Lxf2;->f(Lom1;)Lom1;

    .line 34
    .line 35
    .line 36
    move-result-object v4

    .line 37
    invoke-virtual {v0, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    goto :goto_0

    .line 41
    :cond_0
    iget-object v3, p0, Lbm0;->m:Ljava/util/HashSet;

    .line 42
    .line 43
    invoke-virtual {v3}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 44
    .line 45
    .line 46
    move-result-object v4

    .line 47
    :goto_1
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 48
    .line 49
    .line 50
    move-result v5

    .line 51
    if-eqz v5, :cond_1

    .line 52
    .line 53
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 54
    .line 55
    .line 56
    move-result-object v5

    .line 57
    check-cast v5, Lsl0;

    .line 58
    .line 59
    iget-object v5, v5, Lsl0;->d:Lfn;

    .line 60
    .line 61
    invoke-static {v5}, Lxf2;->f(Lom1;)Lom1;

    .line 62
    .line 63
    .line 64
    move-result-object v5

    .line 65
    invoke-virtual {v0, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 66
    .line 67
    .line 68
    goto :goto_1

    .line 69
    :cond_1
    invoke-virtual {v0}, Ljava/util/ArrayList;->isEmpty()Z

    .line 70
    .line 71
    .line 72
    move-result v4

    .line 73
    if-nez v4, :cond_2

    .line 74
    .line 75
    new-instance v4, Ljava/lang/StringBuilder;

    .line 76
    .line 77
    const-string v5, "Waiting for resources to return. encoded data = "

    .line 78
    .line 79
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 80
    .line 81
    .line 82
    invoke-virtual {v2}, Ljava/util/HashSet;->size()I

    .line 83
    .line 84
    .line 85
    move-result v2

    .line 86
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 87
    .line 88
    .line 89
    const-string v2, ", input buffers = "

    .line 90
    .line 91
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 92
    .line 93
    .line 94
    invoke-virtual {v3}, Ljava/util/HashSet;->size()I

    .line 95
    .line 96
    .line 97
    move-result v2

    .line 98
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 99
    .line 100
    .line 101
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 102
    .line 103
    .line 104
    move-result-object v2

    .line 105
    invoke-static {v1, v2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 106
    .line 107
    .line 108
    :cond_2
    new-instance v1, Lbm1;

    .line 109
    .line 110
    new-instance v2, Ljava/util/ArrayList;

    .line 111
    .line 112
    invoke-direct {v2, v0}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 113
    .line 114
    .line 115
    const/4 v3, 0x0

    .line 116
    invoke-static {}, Lif0;->a()Lif0;

    .line 117
    .line 118
    .line 119
    move-result-object v4

    .line 120
    invoke-direct {v1, v2, v3, v4}, Lbm1;-><init>(Ljava/util/ArrayList;ZLif0;)V

    .line 121
    .line 122
    .line 123
    new-instance v2, Lh;

    .line 124
    .line 125
    const/16 v3, 0x13

    .line 126
    .line 127
    invoke-direct {v2, p0, v0, p1, v3}, Lh;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 128
    .line 129
    .line 130
    iget-object p0, p0, Lbm0;->h:Lzj2;

    .line 131
    .line 132
    invoke-virtual {v1, v2, p0}, Lbm1;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 133
    .line 134
    .line 135
    return-void
.end method

.method public final p(J)J
    .locals 2

    .line 1
    iget-object p0, p0, Lbm0;->r:Landroid/util/Rational;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/util/Rational;->getDenominator()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    invoke-virtual {p0}, Landroid/util/Rational;->getNumerator()I

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-ne v0, v1, :cond_0

    .line 14
    .line 15
    const/4 v0, 0x1

    .line 16
    goto :goto_0

    .line 17
    :cond_0
    const/4 v0, 0x0

    .line 18
    :goto_0
    if-nez v0, :cond_1

    .line 19
    .line 20
    long-to-double p1, p1

    .line 21
    invoke-virtual {p0}, Landroid/util/Rational;->doubleValue()D

    .line 22
    .line 23
    .line 24
    move-result-wide v0

    .line 25
    mul-double/2addr v0, p1

    .line 26
    invoke-static {v0, v1}, Ljava/lang/Math;->round(D)J

    .line 27
    .line 28
    .line 29
    move-result-wide p0

    .line 30
    return-wide p0

    .line 31
    :cond_1
    return-wide p1
.end method
