.class public final Lhx;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/modules/core/PermissionListener;
.implements Lwt2;


# instance fields
.field public final synthetic W:B

.field public X:I

.field public final Y:Ljava/lang/Object;

.field public final Z:Ljava/lang/Object;

.field public a0:Ljava/lang/Object;

.field public final b0:Ljava/lang/Object;


# direct methods
.method public constructor <init>()V
    .locals 1

    const/4 v0, 0x0

    iput-byte v0, p0, Lhx;->W:B

    .line 59
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 60
    new-instance v0, Ljava/util/HashSet;

    invoke-direct {v0}, Ljava/util/HashSet;-><init>()V

    iput-object v0, p0, Lhx;->Z:Ljava/lang/Object;

    .line 61
    invoke-static {}, Lcu1;->j()Lcu1;

    move-result-object v0

    iput-object v0, p0, Lhx;->a0:Ljava/lang/Object;

    const/4 v0, -0x1

    .line 62
    iput v0, p0, Lhx;->X:I

    .line 63
    new-instance v0, Ljava/util/ArrayList;

    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    iput-object v0, p0, Lhx;->Y:Ljava/lang/Object;

    .line 64
    invoke-static {}, Lgu1;->a()Lgu1;

    move-result-object v0

    iput-object v0, p0, Lhx;->b0:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(ILcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;Landroid/app/Activity;Lfh2;)V
    .locals 1

    const/4 v0, 0x2

    iput-byte v0, p0, Lhx;->W:B

    .line 58
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput p1, p0, Lhx;->X:I

    iput-object p2, p0, Lhx;->Z:Ljava/lang/Object;

    iput-object p3, p0, Lhx;->a0:Ljava/lang/Object;

    iput-object p4, p0, Lhx;->Y:Ljava/lang/Object;

    iput-object p5, p0, Lhx;->b0:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Ljava/lang/String;)V
    .locals 5

    .line 1
    const/4 v0, 0x3

    .line 2
    iput-byte v0, p0, Lhx;->W:B

    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    new-instance v1, Lcc;

    .line 11
    .line 12
    invoke-direct {v1, v0}, Lcc;-><init>(B)V

    .line 13
    .line 14
    .line 15
    const/16 v0, 0x8

    .line 16
    .line 17
    new-array v2, v0, [Ljava/lang/Object;

    .line 18
    .line 19
    iput-object v2, v1, Lcc;->Y:Ljava/lang/Object;

    .line 20
    .line 21
    new-array v2, v0, [I

    .line 22
    .line 23
    const/4 v3, 0x0

    .line 24
    :goto_0
    const/4 v4, -0x1

    .line 25
    if-ge v3, v0, :cond_0

    .line 26
    .line 27
    aput v4, v2, v3

    .line 28
    .line 29
    add-int/lit8 v3, v3, 0x1

    .line 30
    .line 31
    goto :goto_0

    .line 32
    :cond_0
    iput-object v2, v1, Lcc;->Z:Ljava/lang/Object;

    .line 33
    .line 34
    iput v4, v1, Lcc;->X:I

    .line 35
    .line 36
    iput-object v1, p0, Lhx;->Z:Ljava/lang/Object;

    .line 37
    .line 38
    new-instance v0, Ljava/lang/StringBuilder;

    .line 39
    .line 40
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 41
    .line 42
    .line 43
    iput-object v0, p0, Lhx;->Y:Ljava/lang/Object;

    .line 44
    .line 45
    iput-object p1, p0, Lhx;->b0:Ljava/lang/Object;

    .line 46
    .line 47
    return-void
.end method

.method public constructor <init>(Ljy2;Lvd;Ljava/lang/Iterable;Lzf;I)V
    .locals 1

    const/4 v0, 0x4

    iput-byte v0, p0, Lhx;->W:B

    .line 48
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lhx;->Z:Ljava/lang/Object;

    iput-object p2, p0, Lhx;->a0:Ljava/lang/Object;

    iput-object p3, p0, Lhx;->Y:Ljava/lang/Object;

    iput-object p4, p0, Lhx;->b0:Ljava/lang/Object;

    iput p5, p0, Lhx;->X:I

    return-void
.end method

.method public constructor <init>(Lqo;)V
    .locals 1

    const/4 v0, 0x1

    iput-byte v0, p0, Lhx;->W:B

    .line 49
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 50
    iput-object p1, p0, Lhx;->Z:Ljava/lang/Object;

    .line 51
    sget-object p1, Lg21;->a:Lwb;

    .line 52
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 53
    sget-object v0, Lwb;->b:Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;

    invoke-virtual {v0, p1}, Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;->incrementAndGet(Ljava/lang/Object;)I

    move-result p1

    .line 54
    iput p1, p0, Lhx;->X:I

    const/4 p1, 0x0

    .line 55
    invoke-static {p1}, Lfv3;->a(Z)Lvb;

    move-result-object p1

    iput-object p1, p0, Lhx;->a0:Ljava/lang/Object;

    .line 56
    new-instance p1, Ljava/util/ArrayList;

    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    iput-object p1, p0, Lhx;->Y:Ljava/lang/Object;

    .line 57
    new-instance p1, Lcg2;

    const/16 v0, 0x12

    invoke-direct {p1, p0, v0}, Lcg2;-><init>(Ljava/lang/Object;B)V

    iput-object p1, p0, Lhx;->b0:Ljava/lang/Object;

    return-void
.end method

.method public static synthetic r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V
    .locals 1

    .line 1
    and-int/lit8 v0, p4, 0x2

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget p2, p0, Lhx;->X:I

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p4, p4, 0x4

    .line 8
    .line 9
    if-eqz p4, :cond_1

    .line 10
    .line 11
    const-string p3, ""

    .line 12
    .line 13
    :cond_1
    invoke-virtual {p0, p1, p2, p3}, Lhx;->q(Ljava/lang/String;ILjava/lang/String;)V

    .line 14
    .line 15
    .line 16
    const/4 p0, 0x0

    .line 17
    throw p0
.end method


# virtual methods
.method public final A()V
    .locals 4

    .line 1
    iget-object p0, p0, Lhx;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lqo;

    .line 4
    .line 5
    iget-object v0, p0, Lqo;->i:Ljava/lang/Object;

    .line 6
    .line 7
    monitor-enter v0

    .line 8
    :try_start_0
    const-string v1, "CXCP"

    .line 9
    .line 10
    new-instance v2, Ljava/lang/StringBuilder;

    .line 11
    .line 12
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 13
    .line 14
    .line 15
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    const-string v3, "#stopRepeating"

    .line 19
    .line 20
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v2

    .line 27
    invoke-static {v1, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 28
    .line 29
    .line 30
    iget-object p0, p0, Lqo;->a:Lbr;

    .line 31
    .line 32
    invoke-interface {p0}, Lbr;->l0()Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 33
    .line 34
    .line 35
    monitor-exit v0

    .line 36
    return-void

    .line 37
    :catchall_0
    move-exception p0

    .line 38
    monitor-exit v0

    .line 39
    throw p0
.end method

.method public final B(ZLjava/util/List;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Ljava/util/ArrayList;)Z
    .locals 10

    .line 1
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object v0, p0, Lhx;->a0:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast v0, Lvb;

    .line 10
    .line 11
    invoke-virtual {v0}, Lvb;->b()Z

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    const/4 v1, 0x0

    .line 16
    if-eqz v0, :cond_0

    .line 17
    .line 18
    const-string p1, "CXCP"

    .line 19
    .line 20
    new-instance p3, Ljava/lang/StringBuilder;

    .line 21
    .line 22
    const-string p4, "Failed to submit "

    .line 23
    .line 24
    invoke-direct {p3, p4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    invoke-virtual {p3, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    const-string p2, ": "

    .line 31
    .line 32
    invoke-virtual {p3, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    invoke-virtual {p3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    const-string p0, " is closed."

    .line 39
    .line 40
    invoke-virtual {p3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    invoke-static {p1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 48
    .line 49
    .line 50
    return v1

    .line 51
    :cond_0
    const-string v0, "CXCP#buildCaptureSequence"

    .line 52
    .line 53
    :try_start_0
    invoke-static {v0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    iget-object v0, p0, Lhx;->Z:Ljava/lang/Object;

    .line 57
    .line 58
    move-object v2, v0

    .line 59
    check-cast v2, Lqo;

    .line 60
    .line 61
    iget-object v0, p0, Lhx;->b0:Ljava/lang/Object;

    .line 62
    .line 63
    move-object v8, v0

    .line 64
    check-cast v8, Lcg2;

    .line 65
    .line 66
    move v3, p1

    .line 67
    move-object v4, p2

    .line 68
    move-object v5, p3

    .line 69
    move-object v6, p4

    .line 70
    move-object v7, p5

    .line 71
    move-object/from16 v9, p6

    .line 72
    .line 73
    invoke-virtual/range {v2 .. v9}, Lqo;->b(ZLjava/util/List;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Lcg2;Ljava/util/ArrayList;)Loo;

    .line 74
    .line 75
    .line 76
    move-result-object p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_7

    .line 77
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 78
    .line 79
    .line 80
    const/4 p3, 0x1

    .line 81
    if-nez p1, :cond_6

    .line 82
    .line 83
    invoke-interface {p2}, Ljava/util/Collection;->isEmpty()Z

    .line 84
    .line 85
    .line 86
    move-result p1

    .line 87
    if-nez p1, :cond_5

    .line 88
    .line 89
    invoke-interface {p2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 90
    .line 91
    .line 92
    move-result-object p1

    .line 93
    :cond_1
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 94
    .line 95
    .line 96
    move-result p4

    .line 97
    if-eqz p4, :cond_5

    .line 98
    .line 99
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 100
    .line 101
    .line 102
    move-result-object p4

    .line 103
    check-cast p4, Lhd2;

    .line 104
    .line 105
    iget-object p4, p4, Lhd2;->f:Lff1;

    .line 106
    .line 107
    if-eqz p4, :cond_1

    .line 108
    .line 109
    invoke-interface {p2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 110
    .line 111
    .line 112
    move-result-object p0

    .line 113
    :cond_2
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 114
    .line 115
    .line 116
    move-result p1

    .line 117
    if-eqz p1, :cond_4

    .line 118
    .line 119
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 120
    .line 121
    .line 122
    move-result-object p1

    .line 123
    check-cast p1, Lhd2;

    .line 124
    .line 125
    iget-object p2, p1, Lhd2;->f:Lff1;

    .line 126
    .line 127
    if-eqz p2, :cond_3

    .line 128
    .line 129
    iget-object p2, p2, Lff1;->a:Lr5;

    .line 130
    .line 131
    invoke-virtual {p2}, Lr5;->close()V

    .line 132
    .line 133
    .line 134
    :cond_3
    iget-object p2, p1, Lhd2;->d:Ljava/util/List;

    .line 135
    .line 136
    invoke-interface {p2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 137
    .line 138
    .line 139
    move-result-object p2

    .line 140
    :goto_0
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 141
    .line 142
    .line 143
    move-result p4

    .line 144
    if-eqz p4, :cond_2

    .line 145
    .line 146
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 147
    .line 148
    .line 149
    move-result-object p4

    .line 150
    check-cast p4, Lfd2;

    .line 151
    .line 152
    invoke-interface {p4, p1}, Lfd2;->E(Lhd2;)V

    .line 153
    .line 154
    .line 155
    goto :goto_0

    .line 156
    :cond_4
    return p3

    .line 157
    :cond_5
    const-string p1, "CXCP"

    .line 158
    .line 159
    new-instance p3, Ljava/lang/StringBuilder;

    .line 160
    .line 161
    const-string p4, "Failed to submit "

    .line 162
    .line 163
    invoke-direct {p3, p4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 164
    .line 165
    .line 166
    invoke-virtual {p3, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 167
    .line 168
    .line 169
    const-string p2, ": "

    .line 170
    .line 171
    invoke-virtual {p3, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 172
    .line 173
    .line 174
    invoke-virtual {p3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 175
    .line 176
    .line 177
    const-string p0, " failed to build CaptureSequence."

    .line 178
    .line 179
    invoke-virtual {p3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 180
    .line 181
    .line 182
    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 183
    .line 184
    .line 185
    move-result-object p0

    .line 186
    invoke-static {p1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 187
    .line 188
    .line 189
    return v1

    .line 190
    :cond_6
    iget-object p4, p0, Lhx;->a0:Ljava/lang/Object;

    .line 191
    .line 192
    check-cast p4, Lvb;

    .line 193
    .line 194
    invoke-virtual {p4}, Lvb;->b()Z

    .line 195
    .line 196
    .line 197
    move-result p4

    .line 198
    if-eqz p4, :cond_7

    .line 199
    .line 200
    const-string p1, "CXCP"

    .line 201
    .line 202
    new-instance p3, Ljava/lang/StringBuilder;

    .line 203
    .line 204
    const-string p4, "Failed to submit "

    .line 205
    .line 206
    invoke-direct {p3, p4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 207
    .line 208
    .line 209
    invoke-virtual {p3, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 210
    .line 211
    .line 212
    const-string p2, ": "

    .line 213
    .line 214
    invoke-virtual {p3, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 215
    .line 216
    .line 217
    invoke-virtual {p3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 218
    .line 219
    .line 220
    const-string p0, " is closed."

    .line 221
    .line 222
    invoke-virtual {p3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 223
    .line 224
    .line 225
    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 226
    .line 227
    .line 228
    move-result-object p0

    .line 229
    invoke-static {p1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 230
    .line 231
    .line 232
    return v1

    .line 233
    :cond_7
    iget-boolean p2, p1, Loo;->b:Z

    .line 234
    .line 235
    if-nez p2, :cond_8

    .line 236
    .line 237
    iget-object p2, p0, Lhx;->Y:Ljava/lang/Object;

    .line 238
    .line 239
    check-cast p2, Ljava/util/ArrayList;

    .line 240
    .line 241
    monitor-enter p2

    .line 242
    :try_start_1
    iget-object p4, p0, Lhx;->Y:Ljava/lang/Object;

    .line 243
    .line 244
    check-cast p4, Ljava/util/ArrayList;

    .line 245
    .line 246
    invoke-virtual {p4, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 247
    .line 248
    .line 249
    monitor-exit p2

    .line 250
    goto :goto_1

    .line 251
    :catchall_0
    move-exception v0

    .line 252
    move-object p0, v0

    .line 253
    monitor-exit p2

    .line 254
    throw p0

    .line 255
    :cond_8
    :goto_1
    :try_start_2
    const-string p2, "CXCP"

    .line 256
    .line 257
    new-instance p4, Ljava/lang/StringBuilder;

    .line 258
    .line 259
    invoke-direct {p4}, Ljava/lang/StringBuilder;-><init>()V

    .line 260
    .line 261
    .line 262
    invoke-virtual {p4, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 263
    .line 264
    .line 265
    const-string v0, " submitting "

    .line 266
    .line 267
    invoke-virtual {p4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 268
    .line 269
    .line 270
    invoke-virtual {p4, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 271
    .line 272
    .line 273
    invoke-virtual {p4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 274
    .line 275
    .line 276
    move-result-object p4

    .line 277
    invoke-static {p2, p4}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 278
    .line 279
    .line 280
    const-string p2, "InvokeInternalListeners"

    .line 281
    .line 282
    invoke-static {p2}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 283
    .line 284
    .line 285
    iget-object p2, p1, Loo;->d:Ljava/util/ArrayList;

    .line 286
    .line 287
    invoke-virtual {p2}, Ljava/util/ArrayList;->size()I

    .line 288
    .line 289
    .line 290
    move-result p2

    .line 291
    move p4, v1

    .line 292
    :goto_2
    if-ge p4, p2, :cond_a

    .line 293
    .line 294
    iget-object v0, p1, Loo;->d:Ljava/util/ArrayList;

    .line 295
    .line 296
    invoke-virtual {v0, p4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 297
    .line 298
    .line 299
    move-result-object v0

    .line 300
    check-cast v0, Ltd2;

    .line 301
    .line 302
    iget-object v2, p1, Loo;->e:Ljava/util/ArrayList;

    .line 303
    .line 304
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 305
    .line 306
    .line 307
    move-result v2

    .line 308
    move v3, v1

    .line 309
    :goto_3
    if-ge v3, v2, :cond_9

    .line 310
    .line 311
    iget-object v4, p1, Loo;->e:Ljava/util/ArrayList;

    .line 312
    .line 313
    invoke-virtual {v4, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 314
    .line 315
    .line 316
    move-result-object v4

    .line 317
    check-cast v4, Lfd2;

    .line 318
    .line 319
    invoke-interface {v4, v0}, Lfd2;->h(Ltd2;)V

    .line 320
    .line 321
    .line 322
    add-int/lit8 v3, v3, 0x1

    .line 323
    .line 324
    goto :goto_3

    .line 325
    :cond_9
    add-int/lit8 p4, p4, 0x1

    .line 326
    .line 327
    goto :goto_2

    .line 328
    :cond_a
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 329
    .line 330
    .line 331
    const-string p2, "InvokeRequestListeners"

    .line 332
    .line 333
    invoke-static {p2}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 334
    .line 335
    .line 336
    iget-object p2, p1, Loo;->d:Ljava/util/ArrayList;

    .line 337
    .line 338
    invoke-virtual {p2}, Ljava/util/ArrayList;->size()I

    .line 339
    .line 340
    .line 341
    move-result p2

    .line 342
    move p4, v1

    .line 343
    :goto_4
    if-ge p4, p2, :cond_c

    .line 344
    .line 345
    iget-object v0, p1, Loo;->d:Ljava/util/ArrayList;

    .line 346
    .line 347
    invoke-virtual {v0, p4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 348
    .line 349
    .line 350
    move-result-object v0

    .line 351
    check-cast v0, Ltd2;

    .line 352
    .line 353
    invoke-interface {v0}, Ltd2;->z0()Lhd2;

    .line 354
    .line 355
    .line 356
    move-result-object v2

    .line 357
    iget-object v2, v2, Lhd2;->d:Ljava/util/List;

    .line 358
    .line 359
    invoke-interface {v2}, Ljava/util/Collection;->size()I

    .line 360
    .line 361
    .line 362
    move-result v2

    .line 363
    move v3, v1

    .line 364
    :goto_5
    if-ge v3, v2, :cond_b

    .line 365
    .line 366
    invoke-interface {v0}, Ltd2;->z0()Lhd2;

    .line 367
    .line 368
    .line 369
    move-result-object v4

    .line 370
    iget-object v4, v4, Lhd2;->d:Ljava/util/List;

    .line 371
    .line 372
    invoke-interface {v4, v3}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 373
    .line 374
    .line 375
    move-result-object v4

    .line 376
    check-cast v4, Lfd2;

    .line 377
    .line 378
    invoke-interface {v4, v0}, Lfd2;->h(Ltd2;)V

    .line 379
    .line 380
    .line 381
    add-int/lit8 v3, v3, 0x1

    .line 382
    .line 383
    goto :goto_5

    .line 384
    :cond_b
    add-int/lit8 p4, p4, 0x1

    .line 385
    .line 386
    goto :goto_4

    .line 387
    :cond_c
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 388
    .line 389
    .line 390
    monitor-enter p1
    :try_end_2
    .catch Landroid/hardware/camera2/CameraAccessException; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_4

    .line 391
    :try_start_3
    iget-object p2, p0, Lhx;->a0:Ljava/lang/Object;

    .line 392
    .line 393
    check-cast p2, Lvb;

    .line 394
    .line 395
    invoke-virtual {p2}, Lvb;->b()Z

    .line 396
    .line 397
    .line 398
    move-result p2

    .line 399
    if-eqz p2, :cond_11

    .line 400
    .line 401
    const-string p2, "CXCP"

    .line 402
    .line 403
    new-instance p3, Ljava/lang/StringBuilder;

    .line 404
    .line 405
    invoke-direct {p3}, Ljava/lang/StringBuilder;-><init>()V

    .line 406
    .line 407
    .line 408
    const-string p4, "Failed to submit "

    .line 409
    .line 410
    invoke-virtual {p3, p4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 411
    .line 412
    .line 413
    invoke-virtual {p3, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 414
    .line 415
    .line 416
    const-string p4, ": "

    .line 417
    .line 418
    invoke-virtual {p3, p4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 419
    .line 420
    .line 421
    invoke-virtual {p3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 422
    .line 423
    .line 424
    const-string p4, " is closed."

    .line 425
    .line 426
    invoke-virtual {p3, p4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 427
    .line 428
    .line 429
    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 430
    .line 431
    .line 432
    move-result-object p3

    .line 433
    invoke-static {p2, p3}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_3

    .line 434
    .line 435
    .line 436
    :try_start_4
    monitor-exit p1
    :try_end_4
    .catch Landroid/hardware/camera2/CameraAccessException; {:try_start_4 .. :try_end_4} :catch_0
    .catchall {:try_start_4 .. :try_end_4} :catchall_4

    .line 437
    iget-boolean p2, p1, Loo;->b:Z

    .line 438
    .line 439
    if-nez p2, :cond_26

    .line 440
    .line 441
    iget-object p2, p0, Lhx;->Y:Ljava/lang/Object;

    .line 442
    .line 443
    check-cast p2, Ljava/util/ArrayList;

    .line 444
    .line 445
    monitor-enter p2

    .line 446
    iget-object p0, p0, Lhx;->Y:Ljava/lang/Object;

    .line 447
    .line 448
    check-cast p0, Ljava/util/ArrayList;

    .line 449
    .line 450
    invoke-virtual {p0, p1}, Ljava/util/ArrayList;->remove(Ljava/lang/Object;)Z

    .line 451
    .line 452
    .line 453
    monitor-exit p2

    .line 454
    const-string p0, "InvokeInternalListeners"

    .line 455
    .line 456
    invoke-static {p0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 457
    .line 458
    .line 459
    iget-object p0, p1, Loo;->d:Ljava/util/ArrayList;

    .line 460
    .line 461
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 462
    .line 463
    .line 464
    move-result p0

    .line 465
    move p2, v1

    .line 466
    :goto_6
    if-ge p2, p0, :cond_e

    .line 467
    .line 468
    iget-object p3, p1, Loo;->d:Ljava/util/ArrayList;

    .line 469
    .line 470
    invoke-virtual {p3, p2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 471
    .line 472
    .line 473
    move-result-object p3

    .line 474
    check-cast p3, Ltd2;

    .line 475
    .line 476
    iget-object p4, p1, Loo;->e:Ljava/util/ArrayList;

    .line 477
    .line 478
    invoke-virtual {p4}, Ljava/util/ArrayList;->size()I

    .line 479
    .line 480
    .line 481
    move-result p4

    .line 482
    move v0, v1

    .line 483
    :goto_7
    if-ge v0, p4, :cond_d

    .line 484
    .line 485
    iget-object v2, p1, Loo;->e:Ljava/util/ArrayList;

    .line 486
    .line 487
    invoke-virtual {v2, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 488
    .line 489
    .line 490
    move-result-object v2

    .line 491
    check-cast v2, Lfd2;

    .line 492
    .line 493
    invoke-interface {p3}, Ltd2;->z0()Lhd2;

    .line 494
    .line 495
    .line 496
    move-result-object v3

    .line 497
    invoke-interface {v2, v3}, Lfd2;->E(Lhd2;)V

    .line 498
    .line 499
    .line 500
    add-int/lit8 v0, v0, 0x1

    .line 501
    .line 502
    goto :goto_7

    .line 503
    :cond_d
    add-int/lit8 p2, p2, 0x1

    .line 504
    .line 505
    goto :goto_6

    .line 506
    :cond_e
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 507
    .line 508
    .line 509
    const-string p0, "InvokeRequestListeners"

    .line 510
    .line 511
    invoke-static {p0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 512
    .line 513
    .line 514
    iget-object p0, p1, Loo;->d:Ljava/util/ArrayList;

    .line 515
    .line 516
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 517
    .line 518
    .line 519
    move-result p0

    .line 520
    move p2, v1

    .line 521
    :goto_8
    if-ge p2, p0, :cond_10

    .line 522
    .line 523
    iget-object p3, p1, Loo;->d:Ljava/util/ArrayList;

    .line 524
    .line 525
    invoke-virtual {p3, p2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 526
    .line 527
    .line 528
    move-result-object p3

    .line 529
    check-cast p3, Ltd2;

    .line 530
    .line 531
    invoke-interface {p3}, Ltd2;->z0()Lhd2;

    .line 532
    .line 533
    .line 534
    move-result-object p4

    .line 535
    iget-object p4, p4, Lhd2;->d:Ljava/util/List;

    .line 536
    .line 537
    invoke-interface {p4}, Ljava/util/Collection;->size()I

    .line 538
    .line 539
    .line 540
    move-result p4

    .line 541
    move v0, v1

    .line 542
    :goto_9
    if-ge v0, p4, :cond_f

    .line 543
    .line 544
    invoke-interface {p3}, Ltd2;->z0()Lhd2;

    .line 545
    .line 546
    .line 547
    move-result-object v2

    .line 548
    iget-object v2, v2, Lhd2;->d:Ljava/util/List;

    .line 549
    .line 550
    invoke-interface {v2, v0}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 551
    .line 552
    .line 553
    move-result-object v2

    .line 554
    check-cast v2, Lfd2;

    .line 555
    .line 556
    invoke-interface {p3}, Ltd2;->z0()Lhd2;

    .line 557
    .line 558
    .line 559
    move-result-object v3

    .line 560
    invoke-interface {v2, v3}, Lfd2;->E(Lhd2;)V

    .line 561
    .line 562
    .line 563
    add-int/lit8 v0, v0, 0x1

    .line 564
    .line 565
    goto :goto_9

    .line 566
    :cond_f
    add-int/lit8 p2, p2, 0x1

    .line 567
    .line 568
    goto :goto_8

    .line 569
    :cond_10
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 570
    .line 571
    .line 572
    return v1

    .line 573
    :cond_11
    :try_start_5
    const-string p2, "CXCP#submit(CaptureSequence)"
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_3

    .line 574
    .line 575
    :try_start_6
    invoke-static {p2}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 576
    .line 577
    .line 578
    iget-object p2, p0, Lhx;->Z:Ljava/lang/Object;

    .line 579
    .line 580
    check-cast p2, Lqo;

    .line 581
    .line 582
    invoke-virtual {p2, p1}, Lqo;->d(Loo;)Ljava/lang/Integer;

    .line 583
    .line 584
    .line 585
    move-result-object p2

    .line 586
    const/4 p4, -0x1

    .line 587
    if-eqz p2, :cond_12

    .line 588
    .line 589
    invoke-virtual {p2}, Ljava/lang/Integer;->intValue()I

    .line 590
    .line 591
    .line 592
    move-result p2

    .line 593
    goto :goto_a

    .line 594
    :cond_12
    move p2, p4

    .line 595
    :goto_a
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 596
    .line 597
    .line 598
    move-result-object v0

    .line 599
    iput-object v0, p1, Loo;->m:Ljava/lang/Integer;
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_2

    .line 600
    .line 601
    :try_start_7
    invoke-static {}, Landroid/os/Trace;->endSection()V
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_3

    .line 602
    .line 603
    .line 604
    :try_start_8
    monitor-exit p1

    .line 605
    if-eq p2, p4, :cond_17

    .line 606
    .line 607
    const-string p2, "InvokeInternalListeners"

    .line 608
    .line 609
    invoke-static {p2}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 610
    .line 611
    .line 612
    iget-object p2, p1, Loo;->d:Ljava/util/ArrayList;

    .line 613
    .line 614
    invoke-virtual {p2}, Ljava/util/ArrayList;->size()I

    .line 615
    .line 616
    .line 617
    move-result p2

    .line 618
    move p4, v1

    .line 619
    :goto_b
    if-ge p4, p2, :cond_14

    .line 620
    .line 621
    iget-object v0, p1, Loo;->d:Ljava/util/ArrayList;

    .line 622
    .line 623
    invoke-virtual {v0, p4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 624
    .line 625
    .line 626
    move-result-object v0

    .line 627
    check-cast v0, Ltd2;

    .line 628
    .line 629
    iget-object v2, p1, Loo;->e:Ljava/util/ArrayList;

    .line 630
    .line 631
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 632
    .line 633
    .line 634
    move-result v2

    .line 635
    move v3, v1

    .line 636
    :goto_c
    if-ge v3, v2, :cond_13

    .line 637
    .line 638
    iget-object v4, p1, Loo;->e:Ljava/util/ArrayList;

    .line 639
    .line 640
    invoke-virtual {v4, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 641
    .line 642
    .line 643
    move-result-object v4

    .line 644
    check-cast v4, Lfd2;

    .line 645
    .line 646
    invoke-interface {v4, v0}, Lfd2;->w(Ltd2;)V

    .line 647
    .line 648
    .line 649
    add-int/lit8 v3, v3, 0x1

    .line 650
    .line 651
    goto :goto_c

    .line 652
    :cond_13
    add-int/lit8 p4, p4, 0x1

    .line 653
    .line 654
    goto :goto_b

    .line 655
    :cond_14
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 656
    .line 657
    .line 658
    const-string p2, "InvokeRequestListeners"

    .line 659
    .line 660
    invoke-static {p2}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 661
    .line 662
    .line 663
    iget-object p2, p1, Loo;->d:Ljava/util/ArrayList;

    .line 664
    .line 665
    invoke-virtual {p2}, Ljava/util/ArrayList;->size()I

    .line 666
    .line 667
    .line 668
    move-result p2

    .line 669
    move p4, v1

    .line 670
    :goto_d
    if-ge p4, p2, :cond_16

    .line 671
    .line 672
    iget-object v0, p1, Loo;->d:Ljava/util/ArrayList;

    .line 673
    .line 674
    invoke-virtual {v0, p4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 675
    .line 676
    .line 677
    move-result-object v0

    .line 678
    check-cast v0, Ltd2;

    .line 679
    .line 680
    invoke-interface {v0}, Ltd2;->z0()Lhd2;

    .line 681
    .line 682
    .line 683
    move-result-object v2

    .line 684
    iget-object v2, v2, Lhd2;->d:Ljava/util/List;

    .line 685
    .line 686
    invoke-interface {v2}, Ljava/util/Collection;->size()I

    .line 687
    .line 688
    .line 689
    move-result v2

    .line 690
    move v3, v1

    .line 691
    :goto_e
    if-ge v3, v2, :cond_15

    .line 692
    .line 693
    invoke-interface {v0}, Ltd2;->z0()Lhd2;

    .line 694
    .line 695
    .line 696
    move-result-object v4

    .line 697
    iget-object v4, v4, Lhd2;->d:Ljava/util/List;

    .line 698
    .line 699
    invoke-interface {v4, v3}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 700
    .line 701
    .line 702
    move-result-object v4

    .line 703
    check-cast v4, Lfd2;

    .line 704
    .line 705
    invoke-interface {v4, v0}, Lfd2;->w(Ltd2;)V

    .line 706
    .line 707
    .line 708
    add-int/lit8 v3, v3, 0x1

    .line 709
    .line 710
    goto :goto_e

    .line 711
    :cond_15
    add-int/lit8 p4, p4, 0x1

    .line 712
    .line 713
    goto :goto_d

    .line 714
    :cond_16
    invoke-static {}, Landroid/os/Trace;->endSection()V
    :try_end_8
    .catch Landroid/hardware/camera2/CameraAccessException; {:try_start_8 .. :try_end_8} :catch_0
    .catchall {:try_start_8 .. :try_end_8} :catchall_4

    .line 715
    .line 716
    .line 717
    :try_start_9
    const-string p2, "CXCP"

    .line 718
    .line 719
    new-instance p4, Ljava/lang/StringBuilder;

    .line 720
    .line 721
    invoke-direct {p4}, Ljava/lang/StringBuilder;-><init>()V

    .line 722
    .line 723
    .line 724
    invoke-virtual {p4, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 725
    .line 726
    .line 727
    const-string v0, " submitted "

    .line 728
    .line 729
    invoke-virtual {p4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 730
    .line 731
    .line 732
    invoke-virtual {p4, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 733
    .line 734
    .line 735
    invoke-virtual {p4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 736
    .line 737
    .line 738
    move-result-object p4

    .line 739
    invoke-static {p2, p4}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_9
    .catch Landroid/hardware/camera2/CameraAccessException; {:try_start_9 .. :try_end_9} :catch_1
    .catchall {:try_start_9 .. :try_end_9} :catchall_1

    .line 740
    .line 741
    .line 742
    move p2, p3

    .line 743
    goto :goto_f

    .line 744
    :catchall_1
    move-exception v0

    .line 745
    move-object p2, v0

    .line 746
    goto/16 :goto_14

    .line 747
    .line 748
    :cond_17
    :try_start_a
    const-string p2, "CXCP"

    .line 749
    .line 750
    new-instance p3, Ljava/lang/StringBuilder;

    .line 751
    .line 752
    invoke-direct {p3}, Ljava/lang/StringBuilder;-><init>()V

    .line 753
    .line 754
    .line 755
    const-string p4, "Failed to submit "

    .line 756
    .line 757
    invoke-virtual {p3, p4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 758
    .line 759
    .line 760
    invoke-virtual {p3, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 761
    .line 762
    .line 763
    const-string p4, ": "

    .line 764
    .line 765
    invoke-virtual {p3, p4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 766
    .line 767
    .line 768
    invoke-virtual {p3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 769
    .line 770
    .line 771
    const-string p4, " received -1 from submit."

    .line 772
    .line 773
    invoke-virtual {p3, p4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 774
    .line 775
    .line 776
    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 777
    .line 778
    .line 779
    move-result-object p3

    .line 780
    invoke-static {p2, p3}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_a
    .catch Landroid/hardware/camera2/CameraAccessException; {:try_start_a .. :try_end_a} :catch_0
    .catchall {:try_start_a .. :try_end_a} :catchall_4

    .line 781
    .line 782
    .line 783
    move p2, v1

    .line 784
    move p3, p2

    .line 785
    :goto_f
    if-nez p2, :cond_1c

    .line 786
    .line 787
    iget-boolean p2, p1, Loo;->b:Z

    .line 788
    .line 789
    if-nez p2, :cond_1c

    .line 790
    .line 791
    iget-object p2, p0, Lhx;->Y:Ljava/lang/Object;

    .line 792
    .line 793
    check-cast p2, Ljava/util/ArrayList;

    .line 794
    .line 795
    monitor-enter p2

    .line 796
    :try_start_b
    iget-object p0, p0, Lhx;->Y:Ljava/lang/Object;

    .line 797
    .line 798
    check-cast p0, Ljava/util/ArrayList;

    .line 799
    .line 800
    invoke-virtual {p0, p1}, Ljava/util/ArrayList;->remove(Ljava/lang/Object;)Z
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_6

    .line 801
    .line 802
    .line 803
    monitor-exit p2

    .line 804
    const-string p0, "InvokeInternalListeners"

    .line 805
    .line 806
    invoke-static {p0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 807
    .line 808
    .line 809
    iget-object p0, p1, Loo;->d:Ljava/util/ArrayList;

    .line 810
    .line 811
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 812
    .line 813
    .line 814
    move-result p0

    .line 815
    move p2, v1

    .line 816
    :goto_10
    if-ge p2, p0, :cond_19

    .line 817
    .line 818
    iget-object p4, p1, Loo;->d:Ljava/util/ArrayList;

    .line 819
    .line 820
    invoke-virtual {p4, p2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 821
    .line 822
    .line 823
    move-result-object p4

    .line 824
    check-cast p4, Ltd2;

    .line 825
    .line 826
    iget-object v0, p1, Loo;->e:Ljava/util/ArrayList;

    .line 827
    .line 828
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 829
    .line 830
    .line 831
    move-result v0

    .line 832
    move v2, v1

    .line 833
    :goto_11
    if-ge v2, v0, :cond_18

    .line 834
    .line 835
    iget-object v3, p1, Loo;->e:Ljava/util/ArrayList;

    .line 836
    .line 837
    invoke-virtual {v3, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 838
    .line 839
    .line 840
    move-result-object v3

    .line 841
    check-cast v3, Lfd2;

    .line 842
    .line 843
    invoke-interface {p4}, Ltd2;->z0()Lhd2;

    .line 844
    .line 845
    .line 846
    move-result-object v4

    .line 847
    invoke-interface {v3, v4}, Lfd2;->E(Lhd2;)V

    .line 848
    .line 849
    .line 850
    add-int/lit8 v2, v2, 0x1

    .line 851
    .line 852
    goto :goto_11

    .line 853
    :cond_18
    add-int/lit8 p2, p2, 0x1

    .line 854
    .line 855
    goto :goto_10

    .line 856
    :cond_19
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 857
    .line 858
    .line 859
    const-string p0, "InvokeRequestListeners"

    .line 860
    .line 861
    invoke-static {p0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 862
    .line 863
    .line 864
    iget-object p0, p1, Loo;->d:Ljava/util/ArrayList;

    .line 865
    .line 866
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 867
    .line 868
    .line 869
    move-result p0

    .line 870
    move p2, v1

    .line 871
    :goto_12
    if-ge p2, p0, :cond_1b

    .line 872
    .line 873
    iget-object p4, p1, Loo;->d:Ljava/util/ArrayList;

    .line 874
    .line 875
    invoke-virtual {p4, p2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 876
    .line 877
    .line 878
    move-result-object p4

    .line 879
    check-cast p4, Ltd2;

    .line 880
    .line 881
    invoke-interface {p4}, Ltd2;->z0()Lhd2;

    .line 882
    .line 883
    .line 884
    move-result-object v0

    .line 885
    iget-object v0, v0, Lhd2;->d:Ljava/util/List;

    .line 886
    .line 887
    invoke-interface {v0}, Ljava/util/Collection;->size()I

    .line 888
    .line 889
    .line 890
    move-result v0

    .line 891
    move v2, v1

    .line 892
    :goto_13
    if-ge v2, v0, :cond_1a

    .line 893
    .line 894
    invoke-interface {p4}, Ltd2;->z0()Lhd2;

    .line 895
    .line 896
    .line 897
    move-result-object v3

    .line 898
    iget-object v3, v3, Lhd2;->d:Ljava/util/List;

    .line 899
    .line 900
    invoke-interface {v3, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 901
    .line 902
    .line 903
    move-result-object v3

    .line 904
    check-cast v3, Lfd2;

    .line 905
    .line 906
    invoke-interface {p4}, Ltd2;->z0()Lhd2;

    .line 907
    .line 908
    .line 909
    move-result-object v4

    .line 910
    invoke-interface {v3, v4}, Lfd2;->E(Lhd2;)V

    .line 911
    .line 912
    .line 913
    add-int/lit8 v2, v2, 0x1

    .line 914
    .line 915
    goto :goto_13

    .line 916
    :cond_1a
    add-int/lit8 p2, p2, 0x1

    .line 917
    .line 918
    goto :goto_12

    .line 919
    :cond_1b
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 920
    .line 921
    .line 922
    :cond_1c
    return p3

    .line 923
    :catchall_2
    move-exception v0

    .line 924
    move-object p2, v0

    .line 925
    :try_start_c
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 926
    .line 927
    .line 928
    throw p2
    :try_end_c
    .catchall {:try_start_c .. :try_end_c} :catchall_3

    .line 929
    :catchall_3
    move-exception v0

    .line 930
    move-object p2, v0

    .line 931
    :try_start_d
    monitor-exit p1

    .line 932
    throw p2
    :try_end_d
    .catch Landroid/hardware/camera2/CameraAccessException; {:try_start_d .. :try_end_d} :catch_0
    .catchall {:try_start_d .. :try_end_d} :catchall_4

    .line 933
    :catchall_4
    move-exception v0

    .line 934
    move-object p2, v0

    .line 935
    move p3, v1

    .line 936
    :goto_14
    if-nez p3, :cond_21

    .line 937
    .line 938
    iget-boolean p3, p1, Loo;->b:Z

    .line 939
    .line 940
    if-nez p3, :cond_21

    .line 941
    .line 942
    iget-object p3, p0, Lhx;->Y:Ljava/lang/Object;

    .line 943
    .line 944
    check-cast p3, Ljava/util/ArrayList;

    .line 945
    .line 946
    monitor-enter p3

    .line 947
    :try_start_e
    iget-object p0, p0, Lhx;->Y:Ljava/lang/Object;

    .line 948
    .line 949
    check-cast p0, Ljava/util/ArrayList;

    .line 950
    .line 951
    invoke-virtual {p0, p1}, Ljava/util/ArrayList;->remove(Ljava/lang/Object;)Z
    :try_end_e
    .catchall {:try_start_e .. :try_end_e} :catchall_5

    .line 952
    .line 953
    .line 954
    monitor-exit p3

    .line 955
    const-string p0, "InvokeInternalListeners"

    .line 956
    .line 957
    invoke-static {p0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 958
    .line 959
    .line 960
    iget-object p0, p1, Loo;->d:Ljava/util/ArrayList;

    .line 961
    .line 962
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 963
    .line 964
    .line 965
    move-result p0

    .line 966
    move p3, v1

    .line 967
    :goto_15
    if-ge p3, p0, :cond_1e

    .line 968
    .line 969
    iget-object p4, p1, Loo;->d:Ljava/util/ArrayList;

    .line 970
    .line 971
    invoke-virtual {p4, p3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 972
    .line 973
    .line 974
    move-result-object p4

    .line 975
    check-cast p4, Ltd2;

    .line 976
    .line 977
    iget-object v0, p1, Loo;->e:Ljava/util/ArrayList;

    .line 978
    .line 979
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 980
    .line 981
    .line 982
    move-result v0

    .line 983
    move v2, v1

    .line 984
    :goto_16
    if-ge v2, v0, :cond_1d

    .line 985
    .line 986
    iget-object v3, p1, Loo;->e:Ljava/util/ArrayList;

    .line 987
    .line 988
    invoke-virtual {v3, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 989
    .line 990
    .line 991
    move-result-object v3

    .line 992
    check-cast v3, Lfd2;

    .line 993
    .line 994
    invoke-interface {p4}, Ltd2;->z0()Lhd2;

    .line 995
    .line 996
    .line 997
    move-result-object v4

    .line 998
    invoke-interface {v3, v4}, Lfd2;->E(Lhd2;)V

    .line 999
    .line 1000
    .line 1001
    add-int/lit8 v2, v2, 0x1

    .line 1002
    .line 1003
    goto :goto_16

    .line 1004
    :cond_1d
    add-int/lit8 p3, p3, 0x1

    .line 1005
    .line 1006
    goto :goto_15

    .line 1007
    :cond_1e
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 1008
    .line 1009
    .line 1010
    const-string p0, "InvokeRequestListeners"

    .line 1011
    .line 1012
    invoke-static {p0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 1013
    .line 1014
    .line 1015
    iget-object p0, p1, Loo;->d:Ljava/util/ArrayList;

    .line 1016
    .line 1017
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 1018
    .line 1019
    .line 1020
    move-result p0

    .line 1021
    move p3, v1

    .line 1022
    :goto_17
    if-ge p3, p0, :cond_20

    .line 1023
    .line 1024
    iget-object p4, p1, Loo;->d:Ljava/util/ArrayList;

    .line 1025
    .line 1026
    invoke-virtual {p4, p3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1027
    .line 1028
    .line 1029
    move-result-object p4

    .line 1030
    check-cast p4, Ltd2;

    .line 1031
    .line 1032
    invoke-interface {p4}, Ltd2;->z0()Lhd2;

    .line 1033
    .line 1034
    .line 1035
    move-result-object v0

    .line 1036
    iget-object v0, v0, Lhd2;->d:Ljava/util/List;

    .line 1037
    .line 1038
    invoke-interface {v0}, Ljava/util/Collection;->size()I

    .line 1039
    .line 1040
    .line 1041
    move-result v0

    .line 1042
    move v2, v1

    .line 1043
    :goto_18
    if-ge v2, v0, :cond_1f

    .line 1044
    .line 1045
    invoke-interface {p4}, Ltd2;->z0()Lhd2;

    .line 1046
    .line 1047
    .line 1048
    move-result-object v3

    .line 1049
    iget-object v3, v3, Lhd2;->d:Ljava/util/List;

    .line 1050
    .line 1051
    invoke-interface {v3, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 1052
    .line 1053
    .line 1054
    move-result-object v3

    .line 1055
    check-cast v3, Lfd2;

    .line 1056
    .line 1057
    invoke-interface {p4}, Ltd2;->z0()Lhd2;

    .line 1058
    .line 1059
    .line 1060
    move-result-object v4

    .line 1061
    invoke-interface {v3, v4}, Lfd2;->E(Lhd2;)V

    .line 1062
    .line 1063
    .line 1064
    add-int/lit8 v2, v2, 0x1

    .line 1065
    .line 1066
    goto :goto_18

    .line 1067
    :cond_1f
    add-int/lit8 p3, p3, 0x1

    .line 1068
    .line 1069
    goto :goto_17

    .line 1070
    :cond_20
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 1071
    .line 1072
    .line 1073
    goto :goto_19

    .line 1074
    :catchall_5
    move-exception v0

    .line 1075
    move-object p0, v0

    .line 1076
    monitor-exit p3

    .line 1077
    throw p0

    .line 1078
    :cond_21
    :goto_19
    throw p2

    .line 1079
    :catch_0
    iget-boolean p2, p1, Loo;->b:Z

    .line 1080
    .line 1081
    if-nez p2, :cond_26

    .line 1082
    .line 1083
    iget-object p2, p0, Lhx;->Y:Ljava/lang/Object;

    .line 1084
    .line 1085
    check-cast p2, Ljava/util/ArrayList;

    .line 1086
    .line 1087
    monitor-enter p2

    .line 1088
    :try_start_f
    iget-object p0, p0, Lhx;->Y:Ljava/lang/Object;

    .line 1089
    .line 1090
    check-cast p0, Ljava/util/ArrayList;

    .line 1091
    .line 1092
    invoke-virtual {p0, p1}, Ljava/util/ArrayList;->remove(Ljava/lang/Object;)Z
    :try_end_f
    .catchall {:try_start_f .. :try_end_f} :catchall_6

    .line 1093
    .line 1094
    .line 1095
    monitor-exit p2

    .line 1096
    const-string p0, "InvokeInternalListeners"

    .line 1097
    .line 1098
    invoke-static {p0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 1099
    .line 1100
    .line 1101
    iget-object p0, p1, Loo;->d:Ljava/util/ArrayList;

    .line 1102
    .line 1103
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 1104
    .line 1105
    .line 1106
    move-result p0

    .line 1107
    move p2, v1

    .line 1108
    :goto_1a
    if-ge p2, p0, :cond_23

    .line 1109
    .line 1110
    iget-object p3, p1, Loo;->d:Ljava/util/ArrayList;

    .line 1111
    .line 1112
    invoke-virtual {p3, p2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1113
    .line 1114
    .line 1115
    move-result-object p3

    .line 1116
    check-cast p3, Ltd2;

    .line 1117
    .line 1118
    iget-object p4, p1, Loo;->e:Ljava/util/ArrayList;

    .line 1119
    .line 1120
    invoke-virtual {p4}, Ljava/util/ArrayList;->size()I

    .line 1121
    .line 1122
    .line 1123
    move-result p4

    .line 1124
    move v0, v1

    .line 1125
    :goto_1b
    if-ge v0, p4, :cond_22

    .line 1126
    .line 1127
    iget-object v2, p1, Loo;->e:Ljava/util/ArrayList;

    .line 1128
    .line 1129
    invoke-virtual {v2, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1130
    .line 1131
    .line 1132
    move-result-object v2

    .line 1133
    check-cast v2, Lfd2;

    .line 1134
    .line 1135
    invoke-interface {p3}, Ltd2;->z0()Lhd2;

    .line 1136
    .line 1137
    .line 1138
    move-result-object v3

    .line 1139
    invoke-interface {v2, v3}, Lfd2;->E(Lhd2;)V

    .line 1140
    .line 1141
    .line 1142
    add-int/lit8 v0, v0, 0x1

    .line 1143
    .line 1144
    goto :goto_1b

    .line 1145
    :cond_22
    add-int/lit8 p2, p2, 0x1

    .line 1146
    .line 1147
    goto :goto_1a

    .line 1148
    :cond_23
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 1149
    .line 1150
    .line 1151
    const-string p0, "InvokeRequestListeners"

    .line 1152
    .line 1153
    invoke-static {p0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 1154
    .line 1155
    .line 1156
    iget-object p0, p1, Loo;->d:Ljava/util/ArrayList;

    .line 1157
    .line 1158
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 1159
    .line 1160
    .line 1161
    move-result p0

    .line 1162
    move p2, v1

    .line 1163
    :goto_1c
    if-ge p2, p0, :cond_25

    .line 1164
    .line 1165
    iget-object p3, p1, Loo;->d:Ljava/util/ArrayList;

    .line 1166
    .line 1167
    invoke-virtual {p3, p2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1168
    .line 1169
    .line 1170
    move-result-object p3

    .line 1171
    check-cast p3, Ltd2;

    .line 1172
    .line 1173
    invoke-interface {p3}, Ltd2;->z0()Lhd2;

    .line 1174
    .line 1175
    .line 1176
    move-result-object p4

    .line 1177
    iget-object p4, p4, Lhd2;->d:Ljava/util/List;

    .line 1178
    .line 1179
    invoke-interface {p4}, Ljava/util/Collection;->size()I

    .line 1180
    .line 1181
    .line 1182
    move-result p4

    .line 1183
    move v0, v1

    .line 1184
    :goto_1d
    if-ge v0, p4, :cond_24

    .line 1185
    .line 1186
    invoke-interface {p3}, Ltd2;->z0()Lhd2;

    .line 1187
    .line 1188
    .line 1189
    move-result-object v2

    .line 1190
    iget-object v2, v2, Lhd2;->d:Ljava/util/List;

    .line 1191
    .line 1192
    invoke-interface {v2, v0}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 1193
    .line 1194
    .line 1195
    move-result-object v2

    .line 1196
    check-cast v2, Lfd2;

    .line 1197
    .line 1198
    invoke-interface {p3}, Ltd2;->z0()Lhd2;

    .line 1199
    .line 1200
    .line 1201
    move-result-object v3

    .line 1202
    invoke-interface {v2, v3}, Lfd2;->E(Lhd2;)V

    .line 1203
    .line 1204
    .line 1205
    add-int/lit8 v0, v0, 0x1

    .line 1206
    .line 1207
    goto :goto_1d

    .line 1208
    :cond_24
    add-int/lit8 p2, p2, 0x1

    .line 1209
    .line 1210
    goto :goto_1c

    .line 1211
    :cond_25
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 1212
    .line 1213
    .line 1214
    goto :goto_1e

    .line 1215
    :catchall_6
    move-exception v0

    .line 1216
    move-object p0, v0

    .line 1217
    monitor-exit p2

    .line 1218
    throw p0

    .line 1219
    :catch_1
    :cond_26
    :goto_1e
    return v1

    .line 1220
    :catchall_7
    move-exception v0

    .line 1221
    move-object p0, v0

    .line 1222
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 1223
    .line 1224
    .line 1225
    throw p0
.end method

.method public final C()Z
    .locals 4

    .line 1
    invoke-virtual {p0}, Lhx;->z()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    iget-object v1, p0, Lhx;->b0:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v1, Ljava/lang/String;

    .line 8
    .line 9
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 10
    .line 11
    .line 12
    move-result v2

    .line 13
    const/4 v3, 0x0

    .line 14
    if-ge v0, v2, :cond_0

    .line 15
    .line 16
    const/4 v2, -0x1

    .line 17
    if-eq v0, v2, :cond_0

    .line 18
    .line 19
    invoke-virtual {v1, v0}, Ljava/lang/String;->charAt(I)C

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    const/16 v1, 0x2c

    .line 24
    .line 25
    if-ne v0, v1, :cond_0

    .line 26
    .line 27
    iget v0, p0, Lhx;->X:I

    .line 28
    .line 29
    const/4 v1, 0x1

    .line 30
    add-int/2addr v0, v1

    .line 31
    iput v0, p0, Lhx;->X:I

    .line 32
    .line 33
    return v1

    .line 34
    :cond_0
    return v3
.end method

.method public final D(C)V
    .locals 4

    .line 1
    iget v0, p0, Lhx;->X:I

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x1

    .line 5
    if-lez v0, :cond_0

    .line 6
    .line 7
    const/16 v3, 0x22

    .line 8
    .line 9
    if-ne p1, v3, :cond_0

    .line 10
    .line 11
    add-int/lit8 v3, v0, -0x1

    .line 12
    .line 13
    :try_start_0
    iput v3, p0, Lhx;->X:I

    .line 14
    .line 15
    invoke-virtual {p0}, Lhx;->p()Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v3
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 19
    iput v0, p0, Lhx;->X:I

    .line 20
    .line 21
    const-string v0, "null"

    .line 22
    .line 23
    invoke-static {v3, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 24
    .line 25
    .line 26
    move-result v0

    .line 27
    if-eqz v0, :cond_0

    .line 28
    .line 29
    iget p1, p0, Lhx;->X:I

    .line 30
    .line 31
    sub-int/2addr p1, v2

    .line 32
    const-string v0, "Use \'coerceInputValues = true\' in \'Json {}\' builder to coerce nulls if property has a default value."

    .line 33
    .line 34
    const-string v2, "Expected string literal but \'null\' literal was found"

    .line 35
    .line 36
    invoke-virtual {p0, v2, p1, v0}, Lhx;->q(Ljava/lang/String;ILjava/lang/String;)V

    .line 37
    .line 38
    .line 39
    throw v1

    .line 40
    :catchall_0
    move-exception p1

    .line 41
    iput v0, p0, Lhx;->X:I

    .line 42
    .line 43
    throw p1

    .line 44
    :cond_0
    invoke-static {p1}, Loj3;->a(C)B

    .line 45
    .line 46
    .line 47
    move-result p1

    .line 48
    invoke-virtual {p0, p1, v2}, Lhx;->s(BZ)V

    .line 49
    .line 50
    .line 51
    throw v1
.end method

.method public final a()V
    .locals 10

    .line 1
    iget-object v0, p0, Lhx;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/util/ArrayList;

    .line 4
    .line 5
    monitor-enter v0

    .line 6
    :try_start_0
    iget-object v1, p0, Lhx;->Y:Ljava/lang/Object;

    .line 7
    .line 8
    check-cast v1, Ljava/util/ArrayList;

    .line 9
    .line 10
    invoke-static {v1}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    iget-object v2, p0, Lhx;->Y:Ljava/lang/Object;

    .line 15
    .line 16
    check-cast v2, Ljava/util/ArrayList;

    .line 17
    .line 18
    invoke-virtual {v2}, Ljava/util/ArrayList;->clear()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 19
    .line 20
    .line 21
    monitor-exit v0

    .line 22
    invoke-interface {v1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 27
    .line 28
    .line 29
    move-result v1

    .line 30
    if-eqz v1, :cond_4

    .line 31
    .line 32
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    move-result-object v1

    .line 36
    check-cast v1, Loo;

    .line 37
    .line 38
    const-string v2, "InvokeInternalListeners"

    .line 39
    .line 40
    invoke-static {v2}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 41
    .line 42
    .line 43
    iget-object v2, v1, Loo;->d:Ljava/util/ArrayList;

    .line 44
    .line 45
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 46
    .line 47
    .line 48
    move-result v2

    .line 49
    const/4 v3, 0x0

    .line 50
    move v4, v3

    .line 51
    :goto_1
    if-ge v4, v2, :cond_1

    .line 52
    .line 53
    iget-object v5, v1, Loo;->d:Ljava/util/ArrayList;

    .line 54
    .line 55
    invoke-virtual {v5, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 56
    .line 57
    .line 58
    move-result-object v5

    .line 59
    check-cast v5, Ltd2;

    .line 60
    .line 61
    iget-object v6, v1, Loo;->e:Ljava/util/ArrayList;

    .line 62
    .line 63
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    .line 64
    .line 65
    .line 66
    move-result v6

    .line 67
    move v7, v3

    .line 68
    :goto_2
    if-ge v7, v6, :cond_0

    .line 69
    .line 70
    iget-object v8, v1, Loo;->e:Ljava/util/ArrayList;

    .line 71
    .line 72
    invoke-virtual {v8, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 73
    .line 74
    .line 75
    move-result-object v8

    .line 76
    check-cast v8, Lfd2;

    .line 77
    .line 78
    invoke-interface {v5}, Ltd2;->z0()Lhd2;

    .line 79
    .line 80
    .line 81
    move-result-object v9

    .line 82
    invoke-interface {v8, v9}, Lfd2;->E(Lhd2;)V

    .line 83
    .line 84
    .line 85
    add-int/lit8 v7, v7, 0x1

    .line 86
    .line 87
    goto :goto_2

    .line 88
    :cond_0
    add-int/lit8 v4, v4, 0x1

    .line 89
    .line 90
    goto :goto_1

    .line 91
    :cond_1
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 92
    .line 93
    .line 94
    const-string v2, "InvokeRequestListeners"

    .line 95
    .line 96
    invoke-static {v2}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 97
    .line 98
    .line 99
    iget-object v2, v1, Loo;->d:Ljava/util/ArrayList;

    .line 100
    .line 101
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 102
    .line 103
    .line 104
    move-result v2

    .line 105
    move v4, v3

    .line 106
    :goto_3
    if-ge v4, v2, :cond_3

    .line 107
    .line 108
    iget-object v5, v1, Loo;->d:Ljava/util/ArrayList;

    .line 109
    .line 110
    invoke-virtual {v5, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 111
    .line 112
    .line 113
    move-result-object v5

    .line 114
    check-cast v5, Ltd2;

    .line 115
    .line 116
    invoke-interface {v5}, Ltd2;->z0()Lhd2;

    .line 117
    .line 118
    .line 119
    move-result-object v6

    .line 120
    iget-object v6, v6, Lhd2;->d:Ljava/util/List;

    .line 121
    .line 122
    invoke-interface {v6}, Ljava/util/Collection;->size()I

    .line 123
    .line 124
    .line 125
    move-result v6

    .line 126
    move v7, v3

    .line 127
    :goto_4
    if-ge v7, v6, :cond_2

    .line 128
    .line 129
    invoke-interface {v5}, Ltd2;->z0()Lhd2;

    .line 130
    .line 131
    .line 132
    move-result-object v8

    .line 133
    iget-object v8, v8, Lhd2;->d:Ljava/util/List;

    .line 134
    .line 135
    invoke-interface {v8, v7}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 136
    .line 137
    .line 138
    move-result-object v8

    .line 139
    check-cast v8, Lfd2;

    .line 140
    .line 141
    invoke-interface {v5}, Ltd2;->z0()Lhd2;

    .line 142
    .line 143
    .line 144
    move-result-object v9

    .line 145
    invoke-interface {v8, v9}, Lfd2;->E(Lhd2;)V

    .line 146
    .line 147
    .line 148
    add-int/lit8 v7, v7, 0x1

    .line 149
    .line 150
    goto :goto_4

    .line 151
    :cond_2
    add-int/lit8 v4, v4, 0x1

    .line 152
    .line 153
    goto :goto_3

    .line 154
    :cond_3
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 155
    .line 156
    .line 157
    goto/16 :goto_0

    .line 158
    .line 159
    :cond_4
    iget-object p0, p0, Lhx;->Z:Ljava/lang/Object;

    .line 160
    .line 161
    check-cast p0, Lqo;

    .line 162
    .line 163
    iget-object v0, p0, Lqo;->i:Ljava/lang/Object;

    .line 164
    .line 165
    monitor-enter v0

    .line 166
    :try_start_1
    const-string v1, "CXCP"

    .line 167
    .line 168
    new-instance v2, Ljava/lang/StringBuilder;

    .line 169
    .line 170
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 171
    .line 172
    .line 173
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 174
    .line 175
    .line 176
    const-string v3, "#abortCaptures"

    .line 177
    .line 178
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 179
    .line 180
    .line 181
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 182
    .line 183
    .line 184
    move-result-object v2

    .line 185
    invoke-static {v1, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 186
    .line 187
    .line 188
    iget-object p0, p0, Lqo;->a:Lbr;

    .line 189
    .line 190
    invoke-interface {p0}, Lbr;->Q()Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 191
    .line 192
    .line 193
    monitor-exit v0

    .line 194
    return-void

    .line 195
    :catchall_0
    move-exception p0

    .line 196
    monitor-exit v0

    .line 197
    throw p0

    .line 198
    :catchall_1
    move-exception p0

    .line 199
    monitor-exit v0

    .line 200
    throw p0
.end method

.method public final b(Ljava/util/Collection;)V
    .locals 1

    .line 1
    invoke-interface {p1}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    check-cast v0, Lqq;

    .line 16
    .line 17
    invoke-virtual {p0, v0}, Lhx;->c(Lqq;)V

    .line 18
    .line 19
    .line 20
    goto :goto_0

    .line 21
    :cond_0
    return-void
.end method

.method public final c(Lqq;)V
    .locals 1

    .line 1
    iget-object p0, p0, Lhx;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Ljava/util/ArrayList;

    .line 4
    .line 5
    invoke-virtual {p0, p1}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    return-void

    .line 12
    :cond_0
    invoke-virtual {p0, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public final d(Lce;Ljava/lang/Object;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lhx;->a0:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lcu1;

    .line 4
    .line 5
    invoke-virtual {p0, p1, p2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final e(Lb50;)V
    .locals 5

    .line 1
    invoke-interface {p1}, Lb50;->c()Ljava/util/Set;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-interface {v0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    check-cast v1, Lce;

    .line 20
    .line 21
    iget-object v2, p0, Lhx;->a0:Ljava/lang/Object;

    .line 22
    .line 23
    check-cast v2, Lcu1;

    .line 24
    .line 25
    const/4 v3, 0x0

    .line 26
    invoke-virtual {v2, v1, v3}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    invoke-interface {p1, v1}, Lb50;->e(Lce;)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object v2

    .line 33
    iget-object v3, p0, Lhx;->a0:Ljava/lang/Object;

    .line 34
    .line 35
    check-cast v3, Lcu1;

    .line 36
    .line 37
    invoke-interface {p1, v1}, Lb50;->i(Lce;)La50;

    .line 38
    .line 39
    .line 40
    move-result-object v4

    .line 41
    invoke-virtual {v3, v1, v4, v2}, Lcu1;->m(Lce;La50;Ljava/lang/Object;)V

    .line 42
    .line 43
    .line 44
    goto :goto_0

    .line 45
    :cond_0
    return-void
.end method

.method public final execute()Ljava/lang/Object;
    .locals 10

    .line 1
    iget-object v0, p0, Lhx;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljy2;

    .line 4
    .line 5
    iget-object v1, v0, Ljy2;->Z:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v1, Lag3;

    .line 8
    .line 9
    iget-object v2, p0, Lhx;->a0:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast v2, Lvd;

    .line 12
    .line 13
    iget-object v3, p0, Lhx;->Y:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast v3, Ljava/lang/Iterable;

    .line 16
    .line 17
    iget-object v4, p0, Lhx;->b0:Ljava/lang/Object;

    .line 18
    .line 19
    check-cast v4, Lzf;

    .line 20
    .line 21
    iget p0, p0, Lhx;->X:I

    .line 22
    .line 23
    iget v5, v2, Lvd;->a:I

    .line 24
    .line 25
    iget-object v6, v0, Ljy2;->Y:Ljava/lang/Object;

    .line 26
    .line 27
    check-cast v6, Lah2;

    .line 28
    .line 29
    const/4 v7, 0x1

    .line 30
    const/4 v8, 0x2

    .line 31
    if-ne v5, v8, :cond_1

    .line 32
    .line 33
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 34
    .line 35
    .line 36
    invoke-interface {v3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 37
    .line 38
    .line 39
    move-result-object v0

    .line 40
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 41
    .line 42
    .line 43
    move-result v0

    .line 44
    if-eqz v0, :cond_0

    .line 45
    .line 46
    invoke-static {v3}, Lah2;->o(Ljava/lang/Iterable;)Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v0

    .line 50
    const-string v2, "UPDATE events SET num_attempts = num_attempts + 1 WHERE _id in "

    .line 51
    .line 52
    invoke-virtual {v2, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object v0

    .line 56
    invoke-virtual {v6}, Lah2;->d()Landroid/database/sqlite/SQLiteDatabase;

    .line 57
    .line 58
    .line 59
    move-result-object v2

    .line 60
    invoke-virtual {v2}, Landroid/database/sqlite/SQLiteDatabase;->beginTransaction()V

    .line 61
    .line 62
    .line 63
    :try_start_0
    invoke-virtual {v2, v0}, Landroid/database/sqlite/SQLiteDatabase;->compileStatement(Ljava/lang/String;)Landroid/database/sqlite/SQLiteStatement;

    .line 64
    .line 65
    .line 66
    move-result-object v0

    .line 67
    invoke-virtual {v0}, Landroid/database/sqlite/SQLiteStatement;->execute()V

    .line 68
    .line 69
    .line 70
    const-string v0, "DELETE FROM events WHERE num_attempts >= 16"

    .line 71
    .line 72
    invoke-virtual {v2, v0}, Landroid/database/sqlite/SQLiteDatabase;->compileStatement(Ljava/lang/String;)Landroid/database/sqlite/SQLiteStatement;

    .line 73
    .line 74
    .line 75
    move-result-object v0

    .line 76
    invoke-virtual {v0}, Landroid/database/sqlite/SQLiteStatement;->execute()V

    .line 77
    .line 78
    .line 79
    invoke-virtual {v2}, Landroid/database/sqlite/SQLiteDatabase;->setTransactionSuccessful()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 80
    .line 81
    .line 82
    invoke-virtual {v2}, Landroid/database/sqlite/SQLiteDatabase;->endTransaction()V

    .line 83
    .line 84
    .line 85
    :cond_0
    add-int/2addr p0, v7

    .line 86
    const/4 v0, 0x0

    .line 87
    invoke-virtual {v1, v4, p0, v0}, Lag3;->R(Lzf;IZ)V

    .line 88
    .line 89
    .line 90
    goto/16 :goto_1

    .line 91
    .line 92
    :catchall_0
    move-exception p0

    .line 93
    invoke-virtual {v2}, Landroid/database/sqlite/SQLiteDatabase;->endTransaction()V

    .line 94
    .line 95
    .line 96
    throw p0

    .line 97
    :cond_1
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 98
    .line 99
    .line 100
    invoke-interface {v3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 101
    .line 102
    .line 103
    move-result-object p0

    .line 104
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 105
    .line 106
    .line 107
    move-result p0

    .line 108
    if-eqz p0, :cond_2

    .line 109
    .line 110
    invoke-static {v3}, Lah2;->o(Ljava/lang/Iterable;)Ljava/lang/String;

    .line 111
    .line 112
    .line 113
    move-result-object p0

    .line 114
    const-string v3, "DELETE FROM events WHERE _id in "

    .line 115
    .line 116
    invoke-virtual {v3, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 117
    .line 118
    .line 119
    move-result-object p0

    .line 120
    invoke-virtual {v6}, Lah2;->d()Landroid/database/sqlite/SQLiteDatabase;

    .line 121
    .line 122
    .line 123
    move-result-object v3

    .line 124
    invoke-virtual {v3, p0}, Landroid/database/sqlite/SQLiteDatabase;->compileStatement(Ljava/lang/String;)Landroid/database/sqlite/SQLiteStatement;

    .line 125
    .line 126
    .line 127
    move-result-object p0

    .line 128
    invoke-virtual {p0}, Landroid/database/sqlite/SQLiteStatement;->execute()V

    .line 129
    .line 130
    .line 131
    :cond_2
    if-ne v5, v7, :cond_3

    .line 132
    .line 133
    iget-object p0, v0, Ljy2;->c0:Ljava/lang/Object;

    .line 134
    .line 135
    check-cast p0, Lp10;

    .line 136
    .line 137
    invoke-interface {p0}, Lp10;->e()J

    .line 138
    .line 139
    .line 140
    move-result-wide v8

    .line 141
    iget-wide v2, v2, Lvd;->b:J

    .line 142
    .line 143
    add-long/2addr v8, v2

    .line 144
    new-instance p0, Li31;

    .line 145
    .line 146
    invoke-direct {p0, v8, v9, v4}, Li31;-><init>(JLzf;)V

    .line 147
    .line 148
    .line 149
    invoke-virtual {v6, p0}, Lah2;->h(Lyg2;)Ljava/lang/Object;

    .line 150
    .line 151
    .line 152
    :cond_3
    invoke-virtual {v6}, Lah2;->d()Landroid/database/sqlite/SQLiteDatabase;

    .line 153
    .line 154
    .line 155
    move-result-object p0

    .line 156
    invoke-virtual {p0}, Landroid/database/sqlite/SQLiteDatabase;->beginTransaction()V

    .line 157
    .line 158
    .line 159
    :try_start_1
    invoke-static {p0, v4}, Lah2;->e(Landroid/database/sqlite/SQLiteDatabase;Lzf;)Ljava/lang/Long;

    .line 160
    .line 161
    .line 162
    move-result-object v0

    .line 163
    if-nez v0, :cond_4

    .line 164
    .line 165
    sget-object v0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 166
    .line 167
    goto :goto_0

    .line 168
    :cond_4
    invoke-virtual {v6}, Lah2;->d()Landroid/database/sqlite/SQLiteDatabase;

    .line 169
    .line 170
    .line 171
    move-result-object v2

    .line 172
    const-string v3, "SELECT 1 FROM events WHERE context_id = ? LIMIT 1"

    .line 173
    .line 174
    invoke-virtual {v0}, Ljava/lang/Long;->toString()Ljava/lang/String;

    .line 175
    .line 176
    .line 177
    move-result-object v0

    .line 178
    filled-new-array {v0}, [Ljava/lang/String;

    .line 179
    .line 180
    .line 181
    move-result-object v0

    .line 182
    invoke-virtual {v2, v3, v0}, Landroid/database/sqlite/SQLiteDatabase;->rawQuery(Ljava/lang/String;[Ljava/lang/String;)Landroid/database/Cursor;

    .line 183
    .line 184
    .line 185
    move-result-object v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_2

    .line 186
    :try_start_2
    invoke-interface {v0}, Landroid/database/Cursor;->moveToNext()Z

    .line 187
    .line 188
    .line 189
    move-result v2

    .line 190
    invoke-static {v2}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 191
    .line 192
    .line 193
    move-result-object v2
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 194
    :try_start_3
    invoke-interface {v0}, Landroid/database/Cursor;->close()V

    .line 195
    .line 196
    .line 197
    move-object v0, v2

    .line 198
    :goto_0
    invoke-virtual {p0}, Landroid/database/sqlite/SQLiteDatabase;->setTransactionSuccessful()V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 199
    .line 200
    .line 201
    invoke-virtual {p0}, Landroid/database/sqlite/SQLiteDatabase;->endTransaction()V

    .line 202
    .line 203
    .line 204
    invoke-virtual {v0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 205
    .line 206
    .line 207
    move-result p0

    .line 208
    if-eqz p0, :cond_5

    .line 209
    .line 210
    invoke-virtual {v1, v4, v7, v7}, Lag3;->R(Lzf;IZ)V

    .line 211
    .line 212
    .line 213
    :cond_5
    :goto_1
    const/4 p0, 0x0

    .line 214
    return-object p0

    .line 215
    :catchall_1
    move-exception v1

    .line 216
    :try_start_4
    invoke-interface {v0}, Landroid/database/Cursor;->close()V

    .line 217
    .line 218
    .line 219
    throw v1
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 220
    :catchall_2
    move-exception v0

    .line 221
    invoke-virtual {p0}, Landroid/database/sqlite/SQLiteDatabase;->endTransaction()V

    .line 222
    .line 223
    .line 224
    throw v0
.end method

.method public final f(ILjava/lang/CharSequence;)I
    .locals 4

    .line 1
    add-int/lit8 v0, p1, 0x4

    .line 2
    .line 3
    invoke-interface {p2}, Ljava/lang/CharSequence;->length()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    if-lt v0, v1, :cond_1

    .line 8
    .line 9
    iput p1, p0, Lhx;->X:I

    .line 10
    .line 11
    invoke-interface {p2}, Ljava/lang/CharSequence;->length()I

    .line 12
    .line 13
    .line 14
    move-result p1

    .line 15
    if-ge v0, p1, :cond_0

    .line 16
    .line 17
    iget p1, p0, Lhx;->X:I

    .line 18
    .line 19
    invoke-virtual {p0, p1, p2}, Lhx;->f(ILjava/lang/CharSequence;)I

    .line 20
    .line 21
    .line 22
    move-result p0

    .line 23
    return p0

    .line 24
    :cond_0
    const/4 p1, 0x0

    .line 25
    const/4 p2, 0x6

    .line 26
    const-string v0, "Unexpected EOF during unicode escape"

    .line 27
    .line 28
    const/4 v1, 0x0

    .line 29
    invoke-static {p0, v0, p1, v1, p2}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 30
    .line 31
    .line 32
    throw v1

    .line 33
    :cond_1
    iget-object v1, p0, Lhx;->Y:Ljava/lang/Object;

    .line 34
    .line 35
    check-cast v1, Ljava/lang/StringBuilder;

    .line 36
    .line 37
    invoke-virtual {p0, p1, p2}, Lhx;->t(ILjava/lang/CharSequence;)I

    .line 38
    .line 39
    .line 40
    move-result v2

    .line 41
    shl-int/lit8 v2, v2, 0xc

    .line 42
    .line 43
    add-int/lit8 v3, p1, 0x1

    .line 44
    .line 45
    invoke-virtual {p0, v3, p2}, Lhx;->t(ILjava/lang/CharSequence;)I

    .line 46
    .line 47
    .line 48
    move-result v3

    .line 49
    shl-int/lit8 v3, v3, 0x8

    .line 50
    .line 51
    add-int/2addr v2, v3

    .line 52
    add-int/lit8 v3, p1, 0x2

    .line 53
    .line 54
    invoke-virtual {p0, v3, p2}, Lhx;->t(ILjava/lang/CharSequence;)I

    .line 55
    .line 56
    .line 57
    move-result v3

    .line 58
    shl-int/lit8 v3, v3, 0x4

    .line 59
    .line 60
    add-int/2addr v2, v3

    .line 61
    add-int/lit8 p1, p1, 0x3

    .line 62
    .line 63
    invoke-virtual {p0, p1, p2}, Lhx;->t(ILjava/lang/CharSequence;)I

    .line 64
    .line 65
    .line 66
    move-result p0

    .line 67
    add-int/2addr p0, v2

    .line 68
    int-to-char p0, p0

    .line 69
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 70
    .line 71
    .line 72
    return v0
.end method

.method public final g()Lix;
    .locals 9

    .line 1
    new-instance v0, Lix;

    .line 2
    .line 3
    new-instance v1, Ljava/util/ArrayList;

    .line 4
    .line 5
    iget-object v2, p0, Lhx;->Z:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v2, Ljava/util/HashSet;

    .line 8
    .line 9
    invoke-direct {v1, v2}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 10
    .line 11
    .line 12
    iget-object v2, p0, Lhx;->a0:Ljava/lang/Object;

    .line 13
    .line 14
    check-cast v2, Lcu1;

    .line 15
    .line 16
    invoke-static {v2}, Li02;->d(Lb50;)Li02;

    .line 17
    .line 18
    .line 19
    move-result-object v2

    .line 20
    iget v3, p0, Lhx;->X:I

    .line 21
    .line 22
    new-instance v4, Ljava/util/ArrayList;

    .line 23
    .line 24
    iget-object v5, p0, Lhx;->Y:Ljava/lang/Object;

    .line 25
    .line 26
    check-cast v5, Ljava/util/ArrayList;

    .line 27
    .line 28
    invoke-direct {v4, v5}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 29
    .line 30
    .line 31
    iget-object p0, p0, Lhx;->b0:Ljava/lang/Object;

    .line 32
    .line 33
    check-cast p0, Lgu1;

    .line 34
    .line 35
    sget-object v5, Lmu2;->b:Lmu2;

    .line 36
    .line 37
    new-instance v5, Landroid/util/ArrayMap;

    .line 38
    .line 39
    invoke-direct {v5}, Landroid/util/ArrayMap;-><init>()V

    .line 40
    .line 41
    .line 42
    iget-object p0, p0, Lmu2;->a:Landroid/util/ArrayMap;

    .line 43
    .line 44
    invoke-virtual {p0}, Landroid/util/ArrayMap;->keySet()Ljava/util/Set;

    .line 45
    .line 46
    .line 47
    move-result-object v6

    .line 48
    invoke-interface {v6}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 49
    .line 50
    .line 51
    move-result-object v6

    .line 52
    :goto_0
    invoke-interface {v6}, Ljava/util/Iterator;->hasNext()Z

    .line 53
    .line 54
    .line 55
    move-result v7

    .line 56
    if-eqz v7, :cond_0

    .line 57
    .line 58
    invoke-interface {v6}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    move-result-object v7

    .line 62
    check-cast v7, Ljava/lang/String;

    .line 63
    .line 64
    invoke-virtual {p0, v7}, Landroid/util/ArrayMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 65
    .line 66
    .line 67
    move-result-object v8

    .line 68
    invoke-virtual {v5, v7, v8}, Landroid/util/ArrayMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 69
    .line 70
    .line 71
    goto :goto_0

    .line 72
    :cond_0
    new-instance p0, Lmu2;

    .line 73
    .line 74
    invoke-direct {p0, v5}, Lmu2;-><init>(Landroid/util/ArrayMap;)V

    .line 75
    .line 76
    .line 77
    move-object v5, p0

    .line 78
    invoke-direct/range {v0 .. v5}, Lix;-><init>(Ljava/util/ArrayList;Li02;ILjava/util/ArrayList;Lmu2;)V

    .line 79
    .line 80
    .line 81
    return-object v0
.end method

.method public final h()Z
    .locals 5

    .line 1
    iget v0, p0, Lhx;->X:I

    .line 2
    .line 3
    const/4 v1, -0x1

    .line 4
    const/4 v2, 0x0

    .line 5
    if-ne v0, v1, :cond_0

    .line 6
    .line 7
    return v2

    .line 8
    :cond_0
    iget-object v1, p0, Lhx;->b0:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast v1, Ljava/lang/String;

    .line 11
    .line 12
    :goto_0
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 13
    .line 14
    .line 15
    move-result v3

    .line 16
    if-ge v0, v3, :cond_3

    .line 17
    .line 18
    invoke-virtual {v1, v0}, Ljava/lang/String;->charAt(I)C

    .line 19
    .line 20
    .line 21
    move-result v3

    .line 22
    const/16 v4, 0x20

    .line 23
    .line 24
    if-eq v3, v4, :cond_2

    .line 25
    .line 26
    const/16 v4, 0xa

    .line 27
    .line 28
    if-eq v3, v4, :cond_2

    .line 29
    .line 30
    const/16 v4, 0xd

    .line 31
    .line 32
    if-eq v3, v4, :cond_2

    .line 33
    .line 34
    const/16 v4, 0x9

    .line 35
    .line 36
    if-eq v3, v4, :cond_2

    .line 37
    .line 38
    iput v0, p0, Lhx;->X:I

    .line 39
    .line 40
    const/16 p0, 0x2c

    .line 41
    .line 42
    if-eq v3, p0, :cond_1

    .line 43
    .line 44
    const/16 p0, 0x3a

    .line 45
    .line 46
    if-eq v3, p0, :cond_1

    .line 47
    .line 48
    const/16 p0, 0x5d

    .line 49
    .line 50
    if-eq v3, p0, :cond_1

    .line 51
    .line 52
    const/16 p0, 0x7d

    .line 53
    .line 54
    if-eq v3, p0, :cond_1

    .line 55
    .line 56
    const/4 p0, 0x1

    .line 57
    return p0

    .line 58
    :cond_1
    return v2

    .line 59
    :cond_2
    add-int/lit8 v0, v0, 0x1

    .line 60
    .line 61
    goto :goto_0

    .line 62
    :cond_3
    iput v0, p0, Lhx;->X:I

    .line 63
    .line 64
    return v2
.end method

.method public final i(ILjava/lang/String;)V
    .locals 8

    .line 1
    iget-object v0, p0, Lhx;->b0:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/lang/String;

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    sub-int/2addr v1, p1

    .line 10
    invoke-virtual {p2}, Ljava/lang/String;->length()I

    .line 11
    .line 12
    .line 13
    move-result v2

    .line 14
    const/4 v3, 0x6

    .line 15
    const/4 v4, 0x0

    .line 16
    const/4 v5, 0x0

    .line 17
    if-lt v1, v2, :cond_2

    .line 18
    .line 19
    invoke-virtual {p2}, Ljava/lang/String;->length()I

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    move v2, v4

    .line 24
    :goto_0
    if-ge v2, v1, :cond_1

    .line 25
    .line 26
    invoke-virtual {p2, v2}, Ljava/lang/String;->charAt(I)C

    .line 27
    .line 28
    .line 29
    move-result v6

    .line 30
    add-int v7, p1, v2

    .line 31
    .line 32
    invoke-virtual {v0, v7}, Ljava/lang/String;->charAt(I)C

    .line 33
    .line 34
    .line 35
    move-result v7

    .line 36
    or-int/lit8 v7, v7, 0x20

    .line 37
    .line 38
    if-ne v6, v7, :cond_0

    .line 39
    .line 40
    add-int/lit8 v2, v2, 0x1

    .line 41
    .line 42
    goto :goto_0

    .line 43
    :cond_0
    new-instance p1, Ljava/lang/StringBuilder;

    .line 44
    .line 45
    const-string p2, "Expected valid boolean literal prefix, but had \'"

    .line 46
    .line 47
    invoke-direct {p1, p2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    invoke-virtual {p0}, Lhx;->p()Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object p2

    .line 54
    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 55
    .line 56
    .line 57
    const/16 p2, 0x27

    .line 58
    .line 59
    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 60
    .line 61
    .line 62
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 63
    .line 64
    .line 65
    move-result-object p1

    .line 66
    invoke-static {p0, p1, v4, v5, v3}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 67
    .line 68
    .line 69
    throw v5

    .line 70
    :cond_1
    invoke-virtual {p2}, Ljava/lang/String;->length()I

    .line 71
    .line 72
    .line 73
    move-result p2

    .line 74
    add-int/2addr p2, p1

    .line 75
    iput p2, p0, Lhx;->X:I

    .line 76
    .line 77
    return-void

    .line 78
    :cond_2
    const-string p1, "Unexpected end of boolean literal"

    .line 79
    .line 80
    invoke-static {p0, p1, v4, v5, v3}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 81
    .line 82
    .line 83
    throw v5
.end method

.method public final j()Ljava/lang/String;
    .locals 14

    .line 1
    iget-object v0, p0, Lhx;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/lang/StringBuilder;

    .line 4
    .line 5
    iget-object v1, p0, Lhx;->b0:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v1, Ljava/lang/String;

    .line 8
    .line 9
    const/16 v2, 0x22

    .line 10
    .line 11
    invoke-virtual {p0, v2}, Lhx;->m(C)V

    .line 12
    .line 13
    .line 14
    iget v3, p0, Lhx;->X:I

    .line 15
    .line 16
    const/4 v4, 0x4

    .line 17
    invoke-static {v1, v2, v3, v4}, Lrq2;->u(Ljava/lang/CharSequence;CII)I

    .line 18
    .line 19
    .line 20
    move-result v5

    .line 21
    const/4 v6, 0x0

    .line 22
    const/4 v7, 0x0

    .line 23
    const/4 v8, 0x1

    .line 24
    const/4 v9, -0x1

    .line 25
    if-eq v5, v9, :cond_c

    .line 26
    .line 27
    move v10, v3

    .line 28
    :goto_0
    if-ge v10, v5, :cond_b

    .line 29
    .line 30
    invoke-virtual {v1, v10}, Ljava/lang/String;->charAt(I)C

    .line 31
    .line 32
    .line 33
    move-result v11

    .line 34
    const/16 v12, 0x5c

    .line 35
    .line 36
    if-ne v11, v12, :cond_a

    .line 37
    .line 38
    iget v3, p0, Lhx;->X:I

    .line 39
    .line 40
    invoke-virtual {v1, v10}, Ljava/lang/String;->charAt(I)C

    .line 41
    .line 42
    .line 43
    move-result v5

    .line 44
    move v11, v7

    .line 45
    :goto_1
    if-eq v5, v2, :cond_8

    .line 46
    .line 47
    const-string v13, "Unexpected EOF"

    .line 48
    .line 49
    if-ne v5, v12, :cond_4

    .line 50
    .line 51
    invoke-virtual {v0, v1, v3, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/CharSequence;II)Ljava/lang/StringBuilder;

    .line 52
    .line 53
    .line 54
    add-int/lit8 v10, v10, 0x1

    .line 55
    .line 56
    invoke-virtual {p0, v10}, Lhx;->x(I)I

    .line 57
    .line 58
    .line 59
    move-result v3

    .line 60
    const/4 v5, 0x6

    .line 61
    if-eq v3, v9, :cond_3

    .line 62
    .line 63
    add-int/lit8 v10, v3, 0x1

    .line 64
    .line 65
    invoke-virtual {v1, v3}, Ljava/lang/String;->charAt(I)C

    .line 66
    .line 67
    .line 68
    move-result v3

    .line 69
    const/16 v11, 0x75

    .line 70
    .line 71
    if-ne v3, v11, :cond_0

    .line 72
    .line 73
    invoke-virtual {p0, v10, v1}, Lhx;->f(ILjava/lang/CharSequence;)I

    .line 74
    .line 75
    .line 76
    move-result v10

    .line 77
    goto :goto_3

    .line 78
    :cond_0
    if-ge v3, v11, :cond_1

    .line 79
    .line 80
    sget-object v11, Lo00;->a:[C

    .line 81
    .line 82
    aget-char v11, v11, v3

    .line 83
    .line 84
    goto :goto_2

    .line 85
    :cond_1
    move v11, v7

    .line 86
    :goto_2
    if-eqz v11, :cond_2

    .line 87
    .line 88
    invoke-virtual {v0, v11}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 89
    .line 90
    .line 91
    :goto_3
    invoke-virtual {p0, v10}, Lhx;->x(I)I

    .line 92
    .line 93
    .line 94
    move-result v3

    .line 95
    if-ne v3, v9, :cond_5

    .line 96
    .line 97
    invoke-static {p0, v13, v3, v6, v4}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 98
    .line 99
    .line 100
    throw v6

    .line 101
    :cond_2
    new-instance v0, Ljava/lang/StringBuilder;

    .line 102
    .line 103
    const-string v1, "Invalid escaped char \'"

    .line 104
    .line 105
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 106
    .line 107
    .line 108
    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 109
    .line 110
    .line 111
    const/16 v1, 0x27

    .line 112
    .line 113
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 114
    .line 115
    .line 116
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 117
    .line 118
    .line 119
    move-result-object v0

    .line 120
    invoke-static {p0, v0, v7, v6, v5}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 121
    .line 122
    .line 123
    throw v6

    .line 124
    :cond_3
    const-string v0, "Expected escape sequence to continue, got EOF"

    .line 125
    .line 126
    invoke-static {p0, v0, v7, v6, v5}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 127
    .line 128
    .line 129
    throw v6

    .line 130
    :cond_4
    add-int/lit8 v10, v10, 0x1

    .line 131
    .line 132
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 133
    .line 134
    .line 135
    move-result v5

    .line 136
    if-lt v10, v5, :cond_7

    .line 137
    .line 138
    invoke-virtual {v0, v1, v3, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/CharSequence;II)Ljava/lang/StringBuilder;

    .line 139
    .line 140
    .line 141
    invoke-virtual {p0, v10}, Lhx;->x(I)I

    .line 142
    .line 143
    .line 144
    move-result v3

    .line 145
    if-eq v3, v9, :cond_6

    .line 146
    .line 147
    :cond_5
    move v10, v3

    .line 148
    move v11, v8

    .line 149
    goto :goto_4

    .line 150
    :cond_6
    invoke-static {p0, v13, v3, v6, v4}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 151
    .line 152
    .line 153
    throw v6

    .line 154
    :cond_7
    :goto_4
    invoke-virtual {v1, v10}, Ljava/lang/String;->charAt(I)C

    .line 155
    .line 156
    .line 157
    move-result v5

    .line 158
    goto :goto_1

    .line 159
    :cond_8
    if-nez v11, :cond_9

    .line 160
    .line 161
    invoke-virtual {v1, v3, v10}, Ljava/lang/String;->subSequence(II)Ljava/lang/CharSequence;

    .line 162
    .line 163
    .line 164
    move-result-object v0

    .line 165
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 166
    .line 167
    .line 168
    move-result-object v0

    .line 169
    goto :goto_5

    .line 170
    :cond_9
    invoke-virtual {v0, v1, v3, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/CharSequence;II)Ljava/lang/StringBuilder;

    .line 171
    .line 172
    .line 173
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 174
    .line 175
    .line 176
    move-result-object v1

    .line 177
    invoke-virtual {v0, v7}, Ljava/lang/StringBuilder;->setLength(I)V

    .line 178
    .line 179
    .line 180
    move-object v0, v1

    .line 181
    :goto_5
    add-int/2addr v10, v8

    .line 182
    iput v10, p0, Lhx;->X:I

    .line 183
    .line 184
    return-object v0

    .line 185
    :cond_a
    add-int/lit8 v10, v10, 0x1

    .line 186
    .line 187
    goto/16 :goto_0

    .line 188
    .line 189
    :cond_b
    add-int/lit8 v0, v5, 0x1

    .line 190
    .line 191
    iput v0, p0, Lhx;->X:I

    .line 192
    .line 193
    invoke-virtual {v1, v3, v5}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 194
    .line 195
    .line 196
    move-result-object p0

    .line 197
    return-object p0

    .line 198
    :cond_c
    invoke-virtual {p0}, Lhx;->p()Ljava/lang/String;

    .line 199
    .line 200
    .line 201
    invoke-virtual {p0, v8, v7}, Lhx;->s(BZ)V

    .line 202
    .line 203
    .line 204
    throw v6
.end method

.method public final k()B
    .locals 5

    .line 1
    iget-object v0, p0, Lhx;->b0:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/lang/String;

    .line 4
    .line 5
    iget v1, p0, Lhx;->X:I

    .line 6
    .line 7
    :goto_0
    const/4 v2, -0x1

    .line 8
    const/16 v3, 0xa

    .line 9
    .line 10
    if-eq v1, v2, :cond_1

    .line 11
    .line 12
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    if-ge v1, v2, :cond_1

    .line 17
    .line 18
    add-int/lit8 v2, v1, 0x1

    .line 19
    .line 20
    invoke-virtual {v0, v1}, Ljava/lang/String;->charAt(I)C

    .line 21
    .line 22
    .line 23
    move-result v1

    .line 24
    const/16 v4, 0x20

    .line 25
    .line 26
    if-eq v1, v4, :cond_0

    .line 27
    .line 28
    if-eq v1, v3, :cond_0

    .line 29
    .line 30
    const/16 v3, 0xd

    .line 31
    .line 32
    if-eq v1, v3, :cond_0

    .line 33
    .line 34
    const/16 v3, 0x9

    .line 35
    .line 36
    if-eq v1, v3, :cond_0

    .line 37
    .line 38
    iput v2, p0, Lhx;->X:I

    .line 39
    .line 40
    invoke-static {v1}, Loj3;->a(C)B

    .line 41
    .line 42
    .line 43
    move-result p0

    .line 44
    return p0

    .line 45
    :cond_0
    move v1, v2

    .line 46
    goto :goto_0

    .line 47
    :cond_1
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 48
    .line 49
    .line 50
    move-result v0

    .line 51
    iput v0, p0, Lhx;->X:I

    .line 52
    .line 53
    return v3
.end method

.method public final l(B)B
    .locals 1

    .line 1
    invoke-virtual {p0}, Lhx;->k()B

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-ne v0, p1, :cond_0

    .line 6
    .line 7
    return v0

    .line 8
    :cond_0
    const/4 v0, 0x1

    .line 9
    invoke-virtual {p0, p1, v0}, Lhx;->s(BZ)V

    .line 10
    .line 11
    .line 12
    const/4 p0, 0x0

    .line 13
    throw p0
.end method

.method public final m(C)V
    .locals 6

    .line 1
    iget v0, p0, Lhx;->X:I

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, -0x1

    .line 5
    if-eq v0, v2, :cond_3

    .line 6
    .line 7
    iget-object v3, p0, Lhx;->b0:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast v3, Ljava/lang/String;

    .line 10
    .line 11
    :goto_0
    invoke-virtual {v3}, Ljava/lang/String;->length()I

    .line 12
    .line 13
    .line 14
    move-result v4

    .line 15
    if-ge v0, v4, :cond_2

    .line 16
    .line 17
    add-int/lit8 v4, v0, 0x1

    .line 18
    .line 19
    invoke-virtual {v3, v0}, Ljava/lang/String;->charAt(I)C

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    const/16 v5, 0x20

    .line 24
    .line 25
    if-eq v0, v5, :cond_1

    .line 26
    .line 27
    const/16 v5, 0xa

    .line 28
    .line 29
    if-eq v0, v5, :cond_1

    .line 30
    .line 31
    const/16 v5, 0xd

    .line 32
    .line 33
    if-eq v0, v5, :cond_1

    .line 34
    .line 35
    const/16 v5, 0x9

    .line 36
    .line 37
    if-eq v0, v5, :cond_1

    .line 38
    .line 39
    iput v4, p0, Lhx;->X:I

    .line 40
    .line 41
    if-ne v0, p1, :cond_0

    .line 42
    .line 43
    return-void

    .line 44
    :cond_0
    invoke-virtual {p0, p1}, Lhx;->D(C)V

    .line 45
    .line 46
    .line 47
    throw v1

    .line 48
    :cond_1
    move v0, v4

    .line 49
    goto :goto_0

    .line 50
    :cond_2
    iput v2, p0, Lhx;->X:I

    .line 51
    .line 52
    invoke-virtual {p0, p1}, Lhx;->D(C)V

    .line 53
    .line 54
    .line 55
    throw v1

    .line 56
    :cond_3
    invoke-virtual {p0, p1}, Lhx;->D(C)V

    .line 57
    .line 58
    .line 59
    throw v1
.end method

.method public final n()J
    .locals 21

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-virtual {v0}, Lhx;->z()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    invoke-virtual {v0, v1}, Lhx;->x(I)I

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    iget-object v2, v0, Lhx;->b0:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast v2, Ljava/lang/String;

    .line 14
    .line 15
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    .line 16
    .line 17
    .line 18
    move-result v3

    .line 19
    const-string v4, "EOF"

    .line 20
    .line 21
    const/4 v5, 0x6

    .line 22
    const/4 v6, 0x0

    .line 23
    const/4 v7, 0x0

    .line 24
    if-ge v1, v3, :cond_1d

    .line 25
    .line 26
    const/4 v3, -0x1

    .line 27
    if-eq v1, v3, :cond_1d

    .line 28
    .line 29
    invoke-virtual {v2, v1}, Ljava/lang/String;->charAt(I)C

    .line 30
    .line 31
    .line 32
    move-result v3

    .line 33
    const/16 v8, 0x22

    .line 34
    .line 35
    if-ne v3, v8, :cond_1

    .line 36
    .line 37
    add-int/lit8 v1, v1, 0x1

    .line 38
    .line 39
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    .line 40
    .line 41
    .line 42
    move-result v3

    .line 43
    if-eq v1, v3, :cond_0

    .line 44
    .line 45
    const/4 v3, 0x1

    .line 46
    goto :goto_0

    .line 47
    :cond_0
    invoke-static {v0, v4, v7, v6, v5}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 48
    .line 49
    .line 50
    throw v6

    .line 51
    :cond_1
    move v3, v7

    .line 52
    :goto_0
    move v12, v1

    .line 53
    move v11, v7

    .line 54
    move v13, v11

    .line 55
    move v14, v13

    .line 56
    const-wide/16 v9, 0x0

    .line 57
    .line 58
    const-wide/16 v16, 0x0

    .line 59
    .line 60
    const-wide/16 v18, 0x0

    .line 61
    .line 62
    :goto_1
    invoke-virtual {v2}, Ljava/lang/String;->length()I

    .line 63
    .line 64
    .line 65
    move-result v15

    .line 66
    const-string v8, "Numeric value overflow"

    .line 67
    .line 68
    if-eq v12, v15, :cond_e

    .line 69
    .line 70
    invoke-virtual {v2, v12}, Ljava/lang/String;->charAt(I)C

    .line 71
    .line 72
    .line 73
    move-result v15

    .line 74
    const/16 v5, 0x65

    .line 75
    .line 76
    if-eq v15, v5, :cond_2

    .line 77
    .line 78
    const/16 v5, 0x45

    .line 79
    .line 80
    if-ne v15, v5, :cond_4

    .line 81
    .line 82
    :cond_2
    if-nez v13, :cond_4

    .line 83
    .line 84
    if-eq v12, v1, :cond_3

    .line 85
    .line 86
    add-int/lit8 v12, v12, 0x1

    .line 87
    .line 88
    const/4 v11, 0x1

    .line 89
    const/4 v13, 0x1

    .line 90
    goto :goto_1

    .line 91
    :cond_3
    new-instance v1, Ljava/lang/StringBuilder;

    .line 92
    .line 93
    const-string v2, "Unexpected symbol "

    .line 94
    .line 95
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 96
    .line 97
    .line 98
    invoke-virtual {v1, v15}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 99
    .line 100
    .line 101
    const-string v2, " in numeric literal"

    .line 102
    .line 103
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 104
    .line 105
    .line 106
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 107
    .line 108
    .line 109
    move-result-object v1

    .line 110
    const/4 v5, 0x6

    .line 111
    invoke-static {v0, v1, v7, v6, v5}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 112
    .line 113
    .line 114
    throw v6

    .line 115
    :cond_4
    const-string v5, "Unexpected symbol \'-\' in numeric literal"

    .line 116
    .line 117
    const/16 v6, 0x2d

    .line 118
    .line 119
    if-ne v15, v6, :cond_6

    .line 120
    .line 121
    if-eqz v13, :cond_6

    .line 122
    .line 123
    if-eq v12, v1, :cond_5

    .line 124
    .line 125
    add-int/lit8 v12, v12, 0x1

    .line 126
    .line 127
    move v11, v7

    .line 128
    :goto_2
    const/4 v6, 0x0

    .line 129
    goto :goto_1

    .line 130
    :cond_5
    const/4 v6, 0x6

    .line 131
    const/4 v8, 0x0

    .line 132
    invoke-static {v0, v5, v7, v8, v6}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 133
    .line 134
    .line 135
    throw v8

    .line 136
    :cond_6
    const/16 v6, 0x2b

    .line 137
    .line 138
    if-ne v15, v6, :cond_8

    .line 139
    .line 140
    if-eqz v13, :cond_8

    .line 141
    .line 142
    if-eq v12, v1, :cond_7

    .line 143
    .line 144
    add-int/lit8 v12, v12, 0x1

    .line 145
    .line 146
    const/4 v6, 0x0

    .line 147
    const/4 v11, 0x1

    .line 148
    goto :goto_1

    .line 149
    :cond_7
    const-string v1, "Unexpected symbol \'+\' in numeric literal"

    .line 150
    .line 151
    const/4 v2, 0x0

    .line 152
    const/4 v6, 0x6

    .line 153
    invoke-static {v0, v1, v7, v2, v6}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 154
    .line 155
    .line 156
    throw v2

    .line 157
    :cond_8
    move/from16 v20, v3

    .line 158
    .line 159
    const/4 v6, 0x6

    .line 160
    const/16 v3, 0x2d

    .line 161
    .line 162
    if-ne v15, v3, :cond_a

    .line 163
    .line 164
    if-ne v12, v1, :cond_9

    .line 165
    .line 166
    add-int/lit8 v12, v12, 0x1

    .line 167
    .line 168
    move/from16 v3, v20

    .line 169
    .line 170
    const/4 v6, 0x0

    .line 171
    const/4 v14, 0x1

    .line 172
    goto :goto_1

    .line 173
    :cond_9
    const/4 v3, 0x0

    .line 174
    invoke-static {v0, v5, v7, v3, v6}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 175
    .line 176
    .line 177
    throw v3

    .line 178
    :cond_a
    invoke-static {v15}, Loj3;->a(C)B

    .line 179
    .line 180
    .line 181
    move-result v3

    .line 182
    if-nez v3, :cond_f

    .line 183
    .line 184
    add-int/lit8 v12, v12, 0x1

    .line 185
    .line 186
    add-int/lit8 v3, v15, -0x30

    .line 187
    .line 188
    if-ltz v3, :cond_d

    .line 189
    .line 190
    const/16 v5, 0xa

    .line 191
    .line 192
    if-ge v3, v5, :cond_d

    .line 193
    .line 194
    const-wide/16 v5, 0xa

    .line 195
    .line 196
    if-eqz v13, :cond_c

    .line 197
    .line 198
    mul-long/2addr v9, v5

    .line 199
    int-to-long v5, v3

    .line 200
    add-long/2addr v9, v5

    .line 201
    :cond_b
    move/from16 v3, v20

    .line 202
    .line 203
    goto :goto_2

    .line 204
    :cond_c
    mul-long v16, v16, v5

    .line 205
    .line 206
    int-to-long v5, v3

    .line 207
    sub-long v16, v16, v5

    .line 208
    .line 209
    cmp-long v3, v16, v18

    .line 210
    .line 211
    if-lez v3, :cond_b

    .line 212
    .line 213
    const/4 v3, 0x0

    .line 214
    const/4 v6, 0x6

    .line 215
    invoke-static {v0, v8, v7, v3, v6}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 216
    .line 217
    .line 218
    throw v3

    .line 219
    :cond_d
    const/4 v3, 0x0

    .line 220
    const/4 v6, 0x6

    .line 221
    new-instance v1, Ljava/lang/StringBuilder;

    .line 222
    .line 223
    const-string v2, "Unexpected symbol \'"

    .line 224
    .line 225
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 226
    .line 227
    .line 228
    invoke-virtual {v1, v15}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 229
    .line 230
    .line 231
    const-string v2, "\' in numeric literal"

    .line 232
    .line 233
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 234
    .line 235
    .line 236
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 237
    .line 238
    .line 239
    move-result-object v1

    .line 240
    invoke-static {v0, v1, v7, v3, v6}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 241
    .line 242
    .line 243
    throw v3

    .line 244
    :cond_e
    move/from16 v20, v3

    .line 245
    .line 246
    :cond_f
    if-eq v12, v1, :cond_10

    .line 247
    .line 248
    const/4 v3, 0x1

    .line 249
    goto :goto_3

    .line 250
    :cond_10
    move v3, v7

    .line 251
    :goto_3
    if-eq v1, v12, :cond_1c

    .line 252
    .line 253
    if-eqz v14, :cond_11

    .line 254
    .line 255
    add-int/lit8 v5, v12, -0x1

    .line 256
    .line 257
    if-eq v1, v5, :cond_1c

    .line 258
    .line 259
    :cond_11
    if-eqz v20, :cond_14

    .line 260
    .line 261
    if-eqz v3, :cond_13

    .line 262
    .line 263
    invoke-virtual {v2, v12}, Ljava/lang/String;->charAt(I)C

    .line 264
    .line 265
    .line 266
    move-result v1

    .line 267
    const/16 v2, 0x22

    .line 268
    .line 269
    if-ne v1, v2, :cond_12

    .line 270
    .line 271
    add-int/lit8 v12, v12, 0x1

    .line 272
    .line 273
    goto :goto_4

    .line 274
    :cond_12
    const-string v1, "Expected closing quotation mark"

    .line 275
    .line 276
    const/4 v3, 0x0

    .line 277
    const/4 v6, 0x6

    .line 278
    invoke-static {v0, v1, v7, v3, v6}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 279
    .line 280
    .line 281
    throw v3

    .line 282
    :cond_13
    const/4 v3, 0x0

    .line 283
    const/4 v6, 0x6

    .line 284
    invoke-static {v0, v4, v7, v3, v6}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 285
    .line 286
    .line 287
    throw v3

    .line 288
    :cond_14
    :goto_4
    iput v12, v0, Lhx;->X:I

    .line 289
    .line 290
    move-wide/from16 v1, v16

    .line 291
    .line 292
    if-eqz v13, :cond_19

    .line 293
    .line 294
    long-to-double v1, v1

    .line 295
    const-wide/high16 v3, 0x4024000000000000L    # 10.0

    .line 296
    .line 297
    if-nez v11, :cond_15

    .line 298
    .line 299
    long-to-double v5, v9

    .line 300
    neg-double v5, v5

    .line 301
    invoke-static {v3, v4, v5, v6}, Ljava/lang/Math;->pow(DD)D

    .line 302
    .line 303
    .line 304
    move-result-wide v3

    .line 305
    goto :goto_5

    .line 306
    :cond_15
    const/4 v5, 0x1

    .line 307
    if-ne v11, v5, :cond_18

    .line 308
    .line 309
    long-to-double v5, v9

    .line 310
    invoke-static {v3, v4, v5, v6}, Ljava/lang/Math;->pow(DD)D

    .line 311
    .line 312
    .line 313
    move-result-wide v3

    .line 314
    :goto_5
    mul-double/2addr v1, v3

    .line 315
    const-wide/high16 v3, 0x43e0000000000000L    # 9.223372036854776E18

    .line 316
    .line 317
    cmpl-double v3, v1, v3

    .line 318
    .line 319
    if-gtz v3, :cond_17

    .line 320
    .line 321
    const-wide/high16 v3, -0x3c20000000000000L    # -9.223372036854776E18

    .line 322
    .line 323
    cmpg-double v3, v1, v3

    .line 324
    .line 325
    if-ltz v3, :cond_17

    .line 326
    .line 327
    invoke-static {v1, v2}, Ljava/lang/Math;->floor(D)D

    .line 328
    .line 329
    .line 330
    move-result-wide v3

    .line 331
    cmpg-double v3, v3, v1

    .line 332
    .line 333
    if-nez v3, :cond_16

    .line 334
    .line 335
    double-to-long v10, v1

    .line 336
    :goto_6
    const/4 v3, 0x0

    .line 337
    goto :goto_7

    .line 338
    :cond_16
    new-instance v3, Ljava/lang/StringBuilder;

    .line 339
    .line 340
    const-string v4, "Can\'t convert "

    .line 341
    .line 342
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 343
    .line 344
    .line 345
    invoke-virtual {v3, v1, v2}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 346
    .line 347
    .line 348
    const-string v1, " to Long"

    .line 349
    .line 350
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 351
    .line 352
    .line 353
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 354
    .line 355
    .line 356
    move-result-object v1

    .line 357
    const/4 v3, 0x0

    .line 358
    const/4 v6, 0x6

    .line 359
    invoke-static {v0, v1, v7, v3, v6}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 360
    .line 361
    .line 362
    throw v3

    .line 363
    :cond_17
    const/4 v3, 0x0

    .line 364
    const/4 v6, 0x6

    .line 365
    invoke-static {v0, v8, v7, v3, v6}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 366
    .line 367
    .line 368
    throw v3

    .line 369
    :cond_18
    invoke-static {}, Lw41;->a()V

    .line 370
    .line 371
    .line 372
    return-wide v18

    .line 373
    :cond_19
    move-wide v10, v1

    .line 374
    goto :goto_6

    .line 375
    :goto_7
    if-eqz v14, :cond_1a

    .line 376
    .line 377
    return-wide v10

    .line 378
    :cond_1a
    const-wide/high16 v1, -0x8000000000000000L

    .line 379
    .line 380
    cmp-long v1, v10, v1

    .line 381
    .line 382
    if-eqz v1, :cond_1b

    .line 383
    .line 384
    neg-long v0, v10

    .line 385
    return-wide v0

    .line 386
    :cond_1b
    const/4 v6, 0x6

    .line 387
    invoke-static {v0, v8, v7, v3, v6}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 388
    .line 389
    .line 390
    throw v3

    .line 391
    :cond_1c
    const/4 v3, 0x0

    .line 392
    const/4 v6, 0x6

    .line 393
    const-string v1, "Expected numeric literal"

    .line 394
    .line 395
    invoke-static {v0, v1, v7, v3, v6}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 396
    .line 397
    .line 398
    throw v3

    .line 399
    :cond_1d
    move-object v3, v6

    .line 400
    move v6, v5

    .line 401
    invoke-static {v0, v4, v7, v3, v6}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 402
    .line 403
    .line 404
    throw v3
.end method

.method public final o()Ljava/lang/String;
    .locals 2

    .line 1
    iget-object v0, p0, Lhx;->a0:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/lang/String;

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    const/4 v1, 0x0

    .line 11
    iput-object v1, p0, Lhx;->a0:Ljava/lang/Object;

    .line 12
    .line 13
    return-object v0

    .line 14
    :cond_0
    invoke-virtual {p0}, Lhx;->j()Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    return-object p0
.end method

.method public final onRequestPermissionsResult(I[Ljava/lang/String;[I)Z
    .locals 6

    .line 1
    iget-object v0, p0, Lhx;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 4
    .line 5
    iget-object v1, p0, Lhx;->a0:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v1, Ljava/lang/String;

    .line 8
    .line 9
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    iget p2, p0, Lhx;->X:I

    .line 16
    .line 17
    const/4 v2, 0x0

    .line 18
    if-ne p1, p2, :cond_4

    .line 19
    .line 20
    array-length p1, p3

    .line 21
    if-nez p1, :cond_0

    .line 22
    .line 23
    const/4 p1, 0x0

    .line 24
    goto :goto_0

    .line 25
    :cond_0
    aget p1, p3, v2

    .line 26
    .line 27
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 28
    .line 29
    .line 30
    move-result-object p1

    .line 31
    :goto_0
    if-eqz p1, :cond_1

    .line 32
    .line 33
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 34
    .line 35
    .line 36
    move-result p1

    .line 37
    goto :goto_1

    .line 38
    :cond_1
    const/4 p1, -0x1

    .line 39
    :goto_1
    const/4 p2, 0x1

    .line 40
    if-nez p1, :cond_2

    .line 41
    .line 42
    move p1, p2

    .line 43
    goto :goto_2

    .line 44
    :cond_2
    move p1, v2

    .line 45
    :goto_2
    const-string p3, ".permanentlyDenied"

    .line 46
    .line 47
    const-string v3, "visioncamera.permissions"

    .line 48
    .line 49
    if-eqz p1, :cond_3

    .line 50
    .line 51
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 52
    .line 53
    .line 54
    invoke-virtual {v0, v3, v2}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    .line 55
    .line 56
    .line 57
    move-result-object v4

    .line 58
    invoke-interface {v4}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    .line 59
    .line 60
    .line 61
    move-result-object v4

    .line 62
    const-string v5, ".requested"

    .line 63
    .line 64
    invoke-virtual {v1, v5}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 65
    .line 66
    .line 67
    move-result-object v5

    .line 68
    invoke-interface {v4, v5, v2}, Landroid/content/SharedPreferences$Editor;->putBoolean(Ljava/lang/String;Z)Landroid/content/SharedPreferences$Editor;

    .line 69
    .line 70
    .line 71
    move-result-object v4

    .line 72
    invoke-interface {v4}, Landroid/content/SharedPreferences$Editor;->apply()V

    .line 73
    .line 74
    .line 75
    invoke-virtual {v0, v3, v2}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    .line 76
    .line 77
    .line 78
    move-result-object v0

    .line 79
    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    .line 80
    .line 81
    .line 82
    move-result-object v0

    .line 83
    invoke-virtual {v1, p3}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 84
    .line 85
    .line 86
    move-result-object p3

    .line 87
    invoke-interface {v0, p3, v2}, Landroid/content/SharedPreferences$Editor;->putBoolean(Ljava/lang/String;Z)Landroid/content/SharedPreferences$Editor;

    .line 88
    .line 89
    .line 90
    move-result-object p3

    .line 91
    invoke-interface {p3}, Landroid/content/SharedPreferences$Editor;->apply()V

    .line 92
    .line 93
    .line 94
    goto :goto_3

    .line 95
    :cond_3
    iget-object v4, p0, Lhx;->Y:Ljava/lang/Object;

    .line 96
    .line 97
    check-cast v4, Landroid/app/Activity;

    .line 98
    .line 99
    invoke-static {v4, v1}, Luj3;->e(Landroid/app/Activity;Ljava/lang/String;)Z

    .line 100
    .line 101
    .line 102
    move-result v4

    .line 103
    xor-int/2addr v4, p2

    .line 104
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 105
    .line 106
    .line 107
    invoke-virtual {v0, v3, v2}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;

    .line 108
    .line 109
    .line 110
    move-result-object v0

    .line 111
    invoke-interface {v0}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;

    .line 112
    .line 113
    .line 114
    move-result-object v0

    .line 115
    invoke-virtual {v1, p3}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 116
    .line 117
    .line 118
    move-result-object p3

    .line 119
    invoke-interface {v0, p3, v4}, Landroid/content/SharedPreferences$Editor;->putBoolean(Ljava/lang/String;Z)Landroid/content/SharedPreferences$Editor;

    .line 120
    .line 121
    .line 122
    move-result-object p3

    .line 123
    invoke-interface {p3}, Landroid/content/SharedPreferences$Editor;->apply()V

    .line 124
    .line 125
    .line 126
    :goto_3
    iget-object p0, p0, Lhx;->b0:Ljava/lang/Object;

    .line 127
    .line 128
    check-cast p0, Lfh2;

    .line 129
    .line 130
    invoke-static {p1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 131
    .line 132
    .line 133
    move-result-object p1

    .line 134
    invoke-virtual {p0, p1}, Lfh2;->resumeWith(Ljava/lang/Object;)V

    .line 135
    .line 136
    .line 137
    return p2

    .line 138
    :cond_4
    return v2
.end method

.method public final p()Ljava/lang/String;
    .locals 8

    .line 1
    iget-object v0, p0, Lhx;->Y:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/lang/StringBuilder;

    .line 4
    .line 5
    iget-object v1, p0, Lhx;->b0:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v1, Ljava/lang/String;

    .line 8
    .line 9
    iget-object v2, p0, Lhx;->a0:Ljava/lang/Object;

    .line 10
    .line 11
    check-cast v2, Ljava/lang/String;

    .line 12
    .line 13
    const/4 v3, 0x0

    .line 14
    if-eqz v2, :cond_0

    .line 15
    .line 16
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    iput-object v3, p0, Lhx;->a0:Ljava/lang/Object;

    .line 20
    .line 21
    return-object v2

    .line 22
    :cond_0
    invoke-virtual {p0}, Lhx;->z()I

    .line 23
    .line 24
    .line 25
    move-result v2

    .line 26
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 27
    .line 28
    .line 29
    move-result v4

    .line 30
    if-ge v2, v4, :cond_7

    .line 31
    .line 32
    const/4 v4, -0x1

    .line 33
    if-eq v2, v4, :cond_7

    .line 34
    .line 35
    invoke-virtual {v1, v2}, Ljava/lang/String;->charAt(I)C

    .line 36
    .line 37
    .line 38
    move-result v5

    .line 39
    invoke-static {v5}, Loj3;->a(C)B

    .line 40
    .line 41
    .line 42
    move-result v5

    .line 43
    const/4 v6, 0x1

    .line 44
    if-ne v5, v6, :cond_1

    .line 45
    .line 46
    invoke-virtual {p0}, Lhx;->o()Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object p0

    .line 50
    return-object p0

    .line 51
    :cond_1
    const/4 v7, 0x0

    .line 52
    if-nez v5, :cond_6

    .line 53
    .line 54
    move v3, v7

    .line 55
    :cond_2
    :goto_0
    invoke-virtual {v1, v2}, Ljava/lang/String;->charAt(I)C

    .line 56
    .line 57
    .line 58
    move-result v5

    .line 59
    invoke-static {v5}, Loj3;->a(C)B

    .line 60
    .line 61
    .line 62
    move-result v5

    .line 63
    if-nez v5, :cond_4

    .line 64
    .line 65
    add-int/lit8 v2, v2, 0x1

    .line 66
    .line 67
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 68
    .line 69
    .line 70
    move-result v5

    .line 71
    if-lt v2, v5, :cond_2

    .line 72
    .line 73
    iget v3, p0, Lhx;->X:I

    .line 74
    .line 75
    invoke-virtual {v0, v1, v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/CharSequence;II)Ljava/lang/StringBuilder;

    .line 76
    .line 77
    .line 78
    invoke-virtual {p0, v2}, Lhx;->x(I)I

    .line 79
    .line 80
    .line 81
    move-result v3

    .line 82
    if-ne v3, v4, :cond_3

    .line 83
    .line 84
    iput v2, p0, Lhx;->X:I

    .line 85
    .line 86
    invoke-virtual {v0, v1, v7, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/CharSequence;II)Ljava/lang/StringBuilder;

    .line 87
    .line 88
    .line 89
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 90
    .line 91
    .line 92
    move-result-object p0

    .line 93
    invoke-virtual {v0, v7}, Ljava/lang/StringBuilder;->setLength(I)V

    .line 94
    .line 95
    .line 96
    return-object p0

    .line 97
    :cond_3
    move v2, v3

    .line 98
    move v3, v6

    .line 99
    goto :goto_0

    .line 100
    :cond_4
    iget v4, p0, Lhx;->X:I

    .line 101
    .line 102
    if-nez v3, :cond_5

    .line 103
    .line 104
    invoke-virtual {v1, v4, v2}, Ljava/lang/String;->subSequence(II)Ljava/lang/CharSequence;

    .line 105
    .line 106
    .line 107
    move-result-object v0

    .line 108
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 109
    .line 110
    .line 111
    move-result-object v0

    .line 112
    goto :goto_1

    .line 113
    :cond_5
    invoke-virtual {v0, v1, v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/CharSequence;II)Ljava/lang/StringBuilder;

    .line 114
    .line 115
    .line 116
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 117
    .line 118
    .line 119
    move-result-object v1

    .line 120
    invoke-virtual {v0, v7}, Ljava/lang/StringBuilder;->setLength(I)V

    .line 121
    .line 122
    .line 123
    move-object v0, v1

    .line 124
    :goto_1
    iput v2, p0, Lhx;->X:I

    .line 125
    .line 126
    return-object v0

    .line 127
    :cond_6
    new-instance v0, Ljava/lang/StringBuilder;

    .line 128
    .line 129
    const-string v4, "Expected beginning of the string, but got "

    .line 130
    .line 131
    invoke-direct {v0, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 132
    .line 133
    .line 134
    invoke-virtual {v1, v2}, Ljava/lang/String;->charAt(I)C

    .line 135
    .line 136
    .line 137
    move-result v1

    .line 138
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 139
    .line 140
    .line 141
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 142
    .line 143
    .line 144
    move-result-object v0

    .line 145
    const/4 v1, 0x6

    .line 146
    invoke-static {p0, v0, v7, v3, v1}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 147
    .line 148
    .line 149
    throw v3

    .line 150
    :cond_7
    const-string v0, "EOF"

    .line 151
    .line 152
    const/4 v1, 0x4

    .line 153
    invoke-static {p0, v0, v2, v3, v1}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 154
    .line 155
    .line 156
    throw v3
.end method

.method public final q(Ljava/lang/String;ILjava/lang/String;)V
    .locals 1

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/String;->length()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    if-nez v0, :cond_0

    .line 9
    .line 10
    const-string p3, ""

    .line 11
    .line 12
    goto :goto_0

    .line 13
    :cond_0
    const-string v0, "\n"

    .line 14
    .line 15
    invoke-virtual {v0, p3}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p3

    .line 19
    :goto_0
    new-instance v0, Ljava/lang/StringBuilder;

    .line 20
    .line 21
    invoke-direct {v0, p1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    const-string p1, " at path: "

    .line 25
    .line 26
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    iget-object p1, p0, Lhx;->Z:Ljava/lang/Object;

    .line 30
    .line 31
    check-cast p1, Lcc;

    .line 32
    .line 33
    invoke-virtual {p1}, Lcc;->f()Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object p1

    .line 37
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    invoke-virtual {v0, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object p1

    .line 47
    iget-object p0, p0, Lhx;->b0:Ljava/lang/Object;

    .line 48
    .line 49
    check-cast p0, Ljava/lang/String;

    .line 50
    .line 51
    invoke-static {p2, p0, p1}, Lbi3;->c(ILjava/lang/CharSequence;Ljava/lang/String;)Lei1;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    throw p0
.end method

.method public final s(BZ)V
    .locals 4

    .line 1
    iget-object v0, p0, Lhx;->b0:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/lang/String;

    .line 4
    .line 5
    invoke-static {p1}, Loj3;->d(B)Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    iget v1, p0, Lhx;->X:I

    .line 10
    .line 11
    if-eqz p2, :cond_0

    .line 12
    .line 13
    add-int/lit8 p2, v1, -0x1

    .line 14
    .line 15
    goto :goto_0

    .line 16
    :cond_0
    move p2, v1

    .line 17
    :goto_0
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    if-eq v1, v2, :cond_1

    .line 22
    .line 23
    if-ltz p2, :cond_1

    .line 24
    .line 25
    invoke-virtual {v0, p2}, Ljava/lang/String;->charAt(I)C

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    invoke-static {v0}, Ljava/lang/String;->valueOf(C)Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    goto :goto_1

    .line 34
    :cond_1
    const-string v0, "EOF"

    .line 35
    .line 36
    :goto_1
    const-string v1, ", but had \'"

    .line 37
    .line 38
    const-string v2, "\' instead"

    .line 39
    .line 40
    const-string v3, "Expected "

    .line 41
    .line 42
    invoke-static {v3, p1, v1, v0, v2}, Les2;->k(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object p1

    .line 46
    const/4 v0, 0x4

    .line 47
    const/4 v1, 0x0

    .line 48
    invoke-static {p0, p1, p2, v1, v0}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 49
    .line 50
    .line 51
    throw v1
.end method

.method public final t(ILjava/lang/CharSequence;)I
    .locals 2

    .line 1
    invoke-interface {p2, p1}, Ljava/lang/CharSequence;->charAt(I)C

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    const/16 p2, 0x30

    .line 6
    .line 7
    if-gt p2, p1, :cond_0

    .line 8
    .line 9
    const/16 v0, 0x3a

    .line 10
    .line 11
    if-ge p1, v0, :cond_0

    .line 12
    .line 13
    sub-int/2addr p1, p2

    .line 14
    return p1

    .line 15
    :cond_0
    const/16 p2, 0x61

    .line 16
    .line 17
    if-gt p2, p1, :cond_1

    .line 18
    .line 19
    const/16 p2, 0x67

    .line 20
    .line 21
    if-ge p1, p2, :cond_1

    .line 22
    .line 23
    add-int/lit8 p1, p1, -0x57

    .line 24
    .line 25
    return p1

    .line 26
    :cond_1
    const/16 p2, 0x41

    .line 27
    .line 28
    if-gt p2, p1, :cond_2

    .line 29
    .line 30
    const/16 p2, 0x47

    .line 31
    .line 32
    if-ge p1, p2, :cond_2

    .line 33
    .line 34
    add-int/lit8 p1, p1, -0x37

    .line 35
    .line 36
    return p1

    .line 37
    :cond_2
    new-instance p2, Ljava/lang/StringBuilder;

    .line 38
    .line 39
    const-string v0, "Invalid toHexChar char \'"

    .line 40
    .line 41
    invoke-direct {p2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 42
    .line 43
    .line 44
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    const-string p1, "\' in unicode escape"

    .line 48
    .line 49
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 50
    .line 51
    .line 52
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object p1

    .line 56
    const/4 p2, 0x0

    .line 57
    const/4 v0, 0x6

    .line 58
    const/4 v1, 0x0

    .line 59
    invoke-static {p0, p1, p2, v1, v0}, Lhx;->r(Lhx;Ljava/lang/String;ILjava/lang/String;I)V

    .line 60
    .line 61
    .line 62
    throw v1
.end method

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    iget-byte v0, p0, Lhx;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    :pswitch_0
    invoke-super {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0

    .line 11
    :pswitch_1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-string v1, "JsonReader(source=\'"

    .line 14
    .line 15
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    iget-object v1, p0, Lhx;->b0:Ljava/lang/Object;

    .line 19
    .line 20
    check-cast v1, Ljava/lang/String;

    .line 21
    .line 22
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string v1, "\', currentPosition="

    .line 26
    .line 27
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    iget p0, p0, Lhx;->X:I

    .line 31
    .line 32
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    const/16 p0, 0x29

    .line 36
    .line 37
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(C)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    return-object p0

    .line 45
    :pswitch_2
    iget p0, p0, Lhx;->X:I

    .line 46
    .line 47
    const-string v0, "GraphRequestProcessor-"

    .line 48
    .line 49
    invoke-static {p0, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    return-object p0

    .line 54
    nop

    .line 55
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_2
        :pswitch_0
        :pswitch_1
    .end packed-switch
.end method

.method public final u(Ljava/lang/String;)Ljava/lang/String;
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget v0, p0, Lhx;->X:I

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    :try_start_0
    invoke-virtual {p0}, Lhx;->k()B

    .line 8
    .line 9
    .line 10
    move-result v2

    .line 11
    const/4 v3, 0x6

    .line 12
    if-ne v2, v3, :cond_0

    .line 13
    .line 14
    invoke-virtual {p0}, Lhx;->w()Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    invoke-static {v2, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 19
    .line 20
    .line 21
    move-result p1

    .line 22
    if-eqz p1, :cond_0

    .line 23
    .line 24
    iput-object v1, p0, Lhx;->a0:Ljava/lang/Object;

    .line 25
    .line 26
    invoke-virtual {p0}, Lhx;->k()B

    .line 27
    .line 28
    .line 29
    move-result p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 30
    const/4 v2, 0x5

    .line 31
    if-eq p1, v2, :cond_1

    .line 32
    .line 33
    :cond_0
    iput v0, p0, Lhx;->X:I

    .line 34
    .line 35
    iput-object v1, p0, Lhx;->a0:Ljava/lang/Object;

    .line 36
    .line 37
    return-object v1

    .line 38
    :cond_1
    :try_start_1
    invoke-virtual {p0}, Lhx;->w()Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object p1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 42
    iput v0, p0, Lhx;->X:I

    .line 43
    .line 44
    iput-object v1, p0, Lhx;->a0:Ljava/lang/Object;

    .line 45
    .line 46
    return-object p1

    .line 47
    :catchall_0
    move-exception p1

    .line 48
    iput v0, p0, Lhx;->X:I

    .line 49
    .line 50
    iput-object v1, p0, Lhx;->a0:Ljava/lang/Object;

    .line 51
    .line 52
    throw p1
.end method

.method public final v()B
    .locals 5

    .line 1
    iget-object v0, p0, Lhx;->b0:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/lang/String;

    .line 4
    .line 5
    iget v1, p0, Lhx;->X:I

    .line 6
    .line 7
    :goto_0
    invoke-virtual {p0, v1}, Lhx;->x(I)I

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    const/4 v2, -0x1

    .line 12
    const/16 v3, 0xa

    .line 13
    .line 14
    if-eq v1, v2, :cond_1

    .line 15
    .line 16
    invoke-virtual {v0, v1}, Ljava/lang/String;->charAt(I)C

    .line 17
    .line 18
    .line 19
    move-result v2

    .line 20
    const/16 v4, 0x9

    .line 21
    .line 22
    if-eq v2, v4, :cond_0

    .line 23
    .line 24
    if-eq v2, v3, :cond_0

    .line 25
    .line 26
    const/16 v3, 0xd

    .line 27
    .line 28
    if-eq v2, v3, :cond_0

    .line 29
    .line 30
    const/16 v3, 0x20

    .line 31
    .line 32
    if-eq v2, v3, :cond_0

    .line 33
    .line 34
    iput v1, p0, Lhx;->X:I

    .line 35
    .line 36
    invoke-static {v2}, Loj3;->a(C)B

    .line 37
    .line 38
    .line 39
    move-result p0

    .line 40
    return p0

    .line 41
    :cond_0
    add-int/lit8 v1, v1, 0x1

    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_1
    iput v1, p0, Lhx;->X:I

    .line 45
    .line 46
    return v3
.end method

.method public final w()Ljava/lang/String;
    .locals 2

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-virtual {p0}, Lhx;->v()B

    .line 3
    .line 4
    .line 5
    move-result v1

    .line 6
    if-eq v1, v0, :cond_0

    .line 7
    .line 8
    const/4 p0, 0x0

    .line 9
    return-object p0

    .line 10
    :cond_0
    invoke-virtual {p0}, Lhx;->o()Ljava/lang/String;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    iput-object v0, p0, Lhx;->a0:Ljava/lang/Object;

    .line 15
    .line 16
    return-object v0
.end method

.method public final x(I)I
    .locals 0

    .line 1
    iget-object p0, p0, Lhx;->b0:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Ljava/lang/String;

    .line 4
    .line 5
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    if-ge p1, p0, :cond_0

    .line 10
    .line 11
    return p1

    .line 12
    :cond_0
    const/4 p0, -0x1

    .line 13
    return p0
.end method

.method public final y()Ln13;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "Closing "

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 9
    .line 10
    .line 11
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    const-string v1, "CXCP"

    .line 16
    .line 17
    invoke-static {v1, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 18
    .line 19
    .line 20
    iget-object v0, p0, Lhx;->a0:Ljava/lang/Object;

    .line 21
    .line 22
    check-cast v0, Lvb;

    .line 23
    .line 24
    invoke-virtual {v0}, Lvb;->a()Z

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    sget-object v1, Ln13;->a:Ln13;

    .line 29
    .line 30
    if-eqz v0, :cond_0

    .line 31
    .line 32
    iget-object p0, p0, Lhx;->Z:Ljava/lang/Object;

    .line 33
    .line 34
    check-cast p0, Lqo;

    .line 35
    .line 36
    invoke-virtual {p0}, Lqo;->c()V

    .line 37
    .line 38
    .line 39
    :cond_0
    return-object v1
.end method

.method public final z()I
    .locals 4

    .line 1
    iget v0, p0, Lhx;->X:I

    .line 2
    .line 3
    const/4 v1, -0x1

    .line 4
    if-ne v0, v1, :cond_0

    .line 5
    .line 6
    return v0

    .line 7
    :cond_0
    iget-object v1, p0, Lhx;->b0:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast v1, Ljava/lang/String;

    .line 10
    .line 11
    :goto_0
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 12
    .line 13
    .line 14
    move-result v2

    .line 15
    if-ge v0, v2, :cond_2

    .line 16
    .line 17
    invoke-virtual {v1, v0}, Ljava/lang/String;->charAt(I)C

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    const/16 v3, 0x20

    .line 22
    .line 23
    if-eq v2, v3, :cond_1

    .line 24
    .line 25
    const/16 v3, 0xa

    .line 26
    .line 27
    if-eq v2, v3, :cond_1

    .line 28
    .line 29
    const/16 v3, 0xd

    .line 30
    .line 31
    if-eq v2, v3, :cond_1

    .line 32
    .line 33
    const/16 v3, 0x9

    .line 34
    .line 35
    if-ne v2, v3, :cond_2

    .line 36
    .line 37
    :cond_1
    add-int/lit8 v0, v0, 0x1

    .line 38
    .line 39
    goto :goto_0

    .line 40
    :cond_2
    iput v0, p0, Lhx;->X:I

    .line 41
    .line 42
    return v0
.end method
