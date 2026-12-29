.class public final Lm70;
.super Ljava/lang/Thread;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final synthetic e0:Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;

.field public static final synthetic f0:J


# instance fields
.field public final W:Lac3;

.field public final X:Lpc2;

.field public Y:Ln70;

.field public Z:J

.field public a0:J

.field public b0:I

.field public c0:Z

.field public final synthetic d0:Lo70;

.field private volatile indexInArray:I

.field private volatile nextParkedWorker:Ljava/lang/Object;

.field private volatile synthetic workerCtl$volatile:I


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    const-class v0, Lm70;

    .line 2
    .line 3
    const-string v1, "workerCtl$volatile"

    .line 4
    .line 5
    invoke-static {v0, v1}, Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;->newUpdater(Ljava/lang/Class;Ljava/lang/String;)Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;

    .line 6
    .line 7
    .line 8
    move-result-object v2

    .line 9
    sput-object v2, Lm70;->e0:Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;

    .line 10
    .line 11
    sget-object v2, Lfb;->a:Lsun/misc/Unsafe;

    .line 12
    .line 13
    invoke-virtual {v0, v1}, Ljava/lang/Class;->getDeclaredField(Ljava/lang/String;)Ljava/lang/reflect/Field;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    invoke-virtual {v2, v0}, Lsun/misc/Unsafe;->objectFieldOffset(Ljava/lang/reflect/Field;)J

    .line 18
    .line 19
    .line 20
    move-result-wide v0

    .line 21
    sput-wide v0, Lm70;->f0:J

    .line 22
    .line 23
    return-void
.end method

.method public constructor <init>(Lo70;I)V
    .locals 2

    .line 1
    iput-object p1, p0, Lm70;->d0:Lo70;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Thread;-><init>()V

    .line 4
    .line 5
    .line 6
    const/4 p1, 0x1

    .line 7
    invoke-virtual {p0, p1}, Ljava/lang/Thread;->setDaemon(Z)V

    .line 8
    .line 9
    .line 10
    const-class p1, Lo70;

    .line 11
    .line 12
    invoke-virtual {p1}, Ljava/lang/Class;->getClassLoader()Ljava/lang/ClassLoader;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    invoke-virtual {p0, p1}, Ljava/lang/Thread;->setContextClassLoader(Ljava/lang/ClassLoader;)V

    .line 17
    .line 18
    .line 19
    new-instance p1, Lac3;

    .line 20
    .line 21
    invoke-direct {p1}, Lac3;-><init>()V

    .line 22
    .line 23
    .line 24
    iput-object p1, p0, Lm70;->W:Lac3;

    .line 25
    .line 26
    new-instance p1, Lpc2;

    .line 27
    .line 28
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 29
    .line 30
    .line 31
    iput-object p1, p0, Lm70;->X:Lpc2;

    .line 32
    .line 33
    sget-object p1, Ln70;->Z:Ln70;

    .line 34
    .line 35
    iput-object p1, p0, Lm70;->Y:Ln70;

    .line 36
    .line 37
    sget-object p1, Lo70;->g0:Lou0;

    .line 38
    .line 39
    iput-object p1, p0, Lm70;->nextParkedWorker:Ljava/lang/Object;

    .line 40
    .line 41
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 42
    .line 43
    .line 44
    move-result-wide v0

    .line 45
    long-to-int p1, v0

    .line 46
    if-nez p1, :cond_0

    .line 47
    .line 48
    const/16 p1, 0x2a

    .line 49
    .line 50
    :cond_0
    iput p1, p0, Lm70;->b0:I

    .line 51
    .line 52
    invoke-virtual {p0, p2}, Lm70;->f(I)V

    .line 53
    .line 54
    .line 55
    return-void
.end method


# virtual methods
.method public final a(Z)Lkv2;
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v1, v0, Lm70;->Y:Ln70;

    .line 4
    .line 5
    iget-object v3, v0, Lm70;->d0:Lo70;

    .line 6
    .line 7
    const/4 v8, 0x0

    .line 8
    const/4 v9, 0x1

    .line 9
    iget-object v11, v0, Lm70;->W:Lac3;

    .line 10
    .line 11
    sget-object v10, Ln70;->W:Ln70;

    .line 12
    .line 13
    if-eq v1, v10, :cond_9

    .line 14
    .line 15
    sget-object v1, Lo70;->e0:Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;

    .line 16
    .line 17
    :cond_0
    invoke-virtual {v1, v3}, Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;->get(Ljava/lang/Object;)J

    .line 18
    .line 19
    .line 20
    move-result-wide v4

    .line 21
    const-wide v6, 0x7ffffc0000000000L

    .line 22
    .line 23
    .line 24
    .line 25
    .line 26
    and-long/2addr v6, v4

    .line 27
    const/16 v2, 0x2a

    .line 28
    .line 29
    shr-long/2addr v6, v2

    .line 30
    long-to-int v2, v6

    .line 31
    if-nez v2, :cond_8

    .line 32
    .line 33
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 34
    .line 35
    .line 36
    sget-wide v1, Lac3;->f:J

    .line 37
    .line 38
    :goto_0
    sget-object v4, Lfb;->a:Lsun/misc/Unsafe;

    .line 39
    .line 40
    invoke-virtual {v4, v11, v1, v2}, Lsun/misc/Unsafe;->getObjectVolatile(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object v5

    .line 44
    move-object v14, v5

    .line 45
    check-cast v14, Lkv2;

    .line 46
    .line 47
    if-eqz v14, :cond_3

    .line 48
    .line 49
    iget-boolean v5, v14, Lkv2;->X:Z

    .line 50
    .line 51
    if-ne v5, v9, :cond_3

    .line 52
    .line 53
    :cond_1
    sget-object v10, Lfb;->a:Lsun/misc/Unsafe;

    .line 54
    .line 55
    sget-wide v12, Lac3;->f:J

    .line 56
    .line 57
    const/4 v15, 0x0

    .line 58
    invoke-virtual/range {v10 .. v15}, Lsun/misc/Unsafe;->compareAndSwapObject(Ljava/lang/Object;JLjava/lang/Object;Ljava/lang/Object;)Z

    .line 59
    .line 60
    .line 61
    move-result v4

    .line 62
    if-eqz v4, :cond_2

    .line 63
    .line 64
    move-object v8, v14

    .line 65
    goto :goto_1

    .line 66
    :cond_2
    invoke-virtual {v10, v11, v1, v2}, Lsun/misc/Unsafe;->getObjectVolatile(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    move-result-object v4

    .line 70
    if-eq v4, v14, :cond_1

    .line 71
    .line 72
    goto :goto_0

    .line 73
    :cond_3
    sget-wide v1, Lac3;->e:J

    .line 74
    .line 75
    invoke-virtual {v4, v11, v1, v2}, Lsun/misc/Unsafe;->getIntVolatile(Ljava/lang/Object;J)I

    .line 76
    .line 77
    .line 78
    move-result v1

    .line 79
    sget-wide v5, Lac3;->g:J

    .line 80
    .line 81
    invoke-virtual {v4, v11, v5, v6}, Lsun/misc/Unsafe;->getIntVolatile(Ljava/lang/Object;J)I

    .line 82
    .line 83
    .line 84
    move-result v2

    .line 85
    :cond_4
    if-eq v1, v2, :cond_5

    .line 86
    .line 87
    sget-object v4, Lfb;->a:Lsun/misc/Unsafe;

    .line 88
    .line 89
    sget-wide v5, Lac3;->d:J

    .line 90
    .line 91
    invoke-virtual {v4, v11, v5, v6}, Lsun/misc/Unsafe;->getIntVolatile(Ljava/lang/Object;J)I

    .line 92
    .line 93
    .line 94
    move-result v4

    .line 95
    if-eqz v4, :cond_5

    .line 96
    .line 97
    add-int/lit8 v2, v2, -0x1

    .line 98
    .line 99
    invoke-virtual {v11, v2, v9}, Lac3;->c(IZ)Lkv2;

    .line 100
    .line 101
    .line 102
    move-result-object v4

    .line 103
    if-eqz v4, :cond_4

    .line 104
    .line 105
    move-object v8, v4

    .line 106
    :cond_5
    :goto_1
    if-nez v8, :cond_7

    .line 107
    .line 108
    iget-object v1, v3, Lo70;->b0:Lw01;

    .line 109
    .line 110
    invoke-virtual {v1}, Lpn1;->d()Ljava/lang/Object;

    .line 111
    .line 112
    .line 113
    move-result-object v1

    .line 114
    check-cast v1, Lkv2;

    .line 115
    .line 116
    if-nez v1, :cond_6

    .line 117
    .line 118
    invoke-virtual {v0, v9}, Lm70;->i(I)Lkv2;

    .line 119
    .line 120
    .line 121
    move-result-object v0

    .line 122
    return-object v0

    .line 123
    :cond_6
    return-object v1

    .line 124
    :cond_7
    return-object v8

    .line 125
    :cond_8
    const-wide v6, 0x40000000000L

    .line 126
    .line 127
    .line 128
    .line 129
    .line 130
    sub-long v6, v4, v6

    .line 131
    .line 132
    sget-object v2, Lo70;->e0:Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;

    .line 133
    .line 134
    invoke-virtual/range {v2 .. v7}, Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;->compareAndSet(Ljava/lang/Object;JJ)Z

    .line 135
    .line 136
    .line 137
    move-result v2

    .line 138
    if-eqz v2, :cond_0

    .line 139
    .line 140
    iput-object v10, v0, Lm70;->Y:Ln70;

    .line 141
    .line 142
    :cond_9
    if-eqz p1, :cond_e

    .line 143
    .line 144
    iget v1, v3, Lo70;->W:I

    .line 145
    .line 146
    shl-int/2addr v1, v9

    .line 147
    invoke-virtual {v0, v1}, Lm70;->d(I)I

    .line 148
    .line 149
    .line 150
    move-result v1

    .line 151
    if-eqz v1, :cond_a

    .line 152
    .line 153
    const/4 v9, 0x0

    .line 154
    :cond_a
    if-eqz v9, :cond_b

    .line 155
    .line 156
    invoke-virtual {v0}, Lm70;->e()Lkv2;

    .line 157
    .line 158
    .line 159
    move-result-object v1

    .line 160
    if-eqz v1, :cond_b

    .line 161
    .line 162
    return-object v1

    .line 163
    :cond_b
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 164
    .line 165
    .line 166
    sget-object v1, Lfb;->a:Lsun/misc/Unsafe;

    .line 167
    .line 168
    sget-wide v2, Lac3;->f:J

    .line 169
    .line 170
    invoke-virtual {v1, v11, v2, v3, v8}, Lsun/misc/Unsafe;->getAndSetObject(Ljava/lang/Object;JLjava/lang/Object;)Ljava/lang/Object;

    .line 171
    .line 172
    .line 173
    move-result-object v1

    .line 174
    check-cast v1, Lkv2;

    .line 175
    .line 176
    if-nez v1, :cond_c

    .line 177
    .line 178
    invoke-virtual {v11}, Lac3;->b()Lkv2;

    .line 179
    .line 180
    .line 181
    move-result-object v1

    .line 182
    :cond_c
    if-eqz v1, :cond_d

    .line 183
    .line 184
    return-object v1

    .line 185
    :cond_d
    if-nez v9, :cond_f

    .line 186
    .line 187
    invoke-virtual {v0}, Lm70;->e()Lkv2;

    .line 188
    .line 189
    .line 190
    move-result-object v1

    .line 191
    if-eqz v1, :cond_f

    .line 192
    .line 193
    return-object v1

    .line 194
    :cond_e
    invoke-virtual {v0}, Lm70;->e()Lkv2;

    .line 195
    .line 196
    .line 197
    move-result-object v1

    .line 198
    if-eqz v1, :cond_f

    .line 199
    .line 200
    return-object v1

    .line 201
    :cond_f
    const/4 v1, 0x3

    .line 202
    invoke-virtual {v0, v1}, Lm70;->i(I)Lkv2;

    .line 203
    .line 204
    .line 205
    move-result-object v0

    .line 206
    return-object v0
.end method

.method public final b()I
    .locals 0

    .line 1
    iget p0, p0, Lm70;->indexInArray:I

    .line 2
    .line 3
    return p0
.end method

.method public final c()Ljava/lang/Object;
    .locals 0

    .line 1
    iget-object p0, p0, Lm70;->nextParkedWorker:Ljava/lang/Object;

    .line 2
    .line 3
    return-object p0
.end method

.method public final d(I)I
    .locals 2

    .line 1
    iget v0, p0, Lm70;->b0:I

    .line 2
    .line 3
    shl-int/lit8 v1, v0, 0xd

    .line 4
    .line 5
    xor-int/2addr v0, v1

    .line 6
    shr-int/lit8 v1, v0, 0x11

    .line 7
    .line 8
    xor-int/2addr v0, v1

    .line 9
    shl-int/lit8 v1, v0, 0x5

    .line 10
    .line 11
    xor-int/2addr v0, v1

    .line 12
    iput v0, p0, Lm70;->b0:I

    .line 13
    .line 14
    add-int/lit8 p0, p1, -0x1

    .line 15
    .line 16
    and-int v1, p0, p1

    .line 17
    .line 18
    if-nez v1, :cond_0

    .line 19
    .line 20
    and-int/2addr v0, p0

    .line 21
    return v0

    .line 22
    :cond_0
    const p0, 0x7fffffff

    .line 23
    .line 24
    .line 25
    and-int/2addr v0, p0

    .line 26
    rem-int/2addr v0, p1

    .line 27
    return v0
.end method

.method public final e()Lkv2;
    .locals 2

    .line 1
    const/4 v0, 0x2

    .line 2
    invoke-virtual {p0, v0}, Lm70;->d(I)I

    .line 3
    .line 4
    .line 5
    move-result v0

    .line 6
    iget-object p0, p0, Lm70;->d0:Lo70;

    .line 7
    .line 8
    iget-object v1, p0, Lo70;->b0:Lw01;

    .line 9
    .line 10
    iget-object p0, p0, Lo70;->a0:Lw01;

    .line 11
    .line 12
    if-nez v0, :cond_1

    .line 13
    .line 14
    invoke-virtual {p0}, Lpn1;->d()Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    check-cast p0, Lkv2;

    .line 19
    .line 20
    if-eqz p0, :cond_0

    .line 21
    .line 22
    return-object p0

    .line 23
    :cond_0
    invoke-virtual {v1}, Lpn1;->d()Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    check-cast p0, Lkv2;

    .line 28
    .line 29
    return-object p0

    .line 30
    :cond_1
    invoke-virtual {v1}, Lpn1;->d()Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    check-cast v0, Lkv2;

    .line 35
    .line 36
    if-eqz v0, :cond_2

    .line 37
    .line 38
    return-object v0

    .line 39
    :cond_2
    invoke-virtual {p0}, Lpn1;->d()Ljava/lang/Object;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    check-cast p0, Lkv2;

    .line 44
    .line 45
    return-object p0
.end method

.method public final f(I)V
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 4
    .line 5
    .line 6
    iget-object v1, p0, Lm70;->d0:Lo70;

    .line 7
    .line 8
    iget-object v1, v1, Lo70;->Z:Ljava/lang/String;

    .line 9
    .line 10
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 11
    .line 12
    .line 13
    const-string v1, "-worker-"

    .line 14
    .line 15
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    if-nez p1, :cond_0

    .line 19
    .line 20
    const-string v1, "TERMINATED"

    .line 21
    .line 22
    goto :goto_0

    .line 23
    :cond_0
    invoke-static {p1}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v1

    .line 27
    :goto_0
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    invoke-virtual {p0, v0}, Ljava/lang/Thread;->setName(Ljava/lang/String;)V

    .line 35
    .line 36
    .line 37
    iput p1, p0, Lm70;->indexInArray:I

    .line 38
    .line 39
    return-void
.end method

.method public final g(Ljava/lang/Object;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lm70;->nextParkedWorker:Ljava/lang/Object;

    .line 2
    .line 3
    return-void
.end method

.method public final h(Ln70;)Z
    .locals 6

    .line 1
    iget-object v0, p0, Lm70;->Y:Ln70;

    .line 2
    .line 3
    sget-object v1, Ln70;->W:Ln70;

    .line 4
    .line 5
    if-ne v0, v1, :cond_0

    .line 6
    .line 7
    const/4 v1, 0x1

    .line 8
    goto :goto_0

    .line 9
    :cond_0
    const/4 v1, 0x0

    .line 10
    :goto_0
    if-eqz v1, :cond_1

    .line 11
    .line 12
    sget-object v2, Lo70;->e0:Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;

    .line 13
    .line 14
    const-wide v3, 0x40000000000L

    .line 15
    .line 16
    .line 17
    .line 18
    .line 19
    iget-object v5, p0, Lm70;->d0:Lo70;

    .line 20
    .line 21
    invoke-virtual {v2, v5, v3, v4}, Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;->addAndGet(Ljava/lang/Object;J)J

    .line 22
    .line 23
    .line 24
    :cond_1
    if-eq v0, p1, :cond_2

    .line 25
    .line 26
    iput-object p1, p0, Lm70;->Y:Ln70;

    .line 27
    .line 28
    :cond_2
    return v1
.end method

.method public final i(I)Lkv2;
    .locals 28

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move/from16 v1, p1

    .line 4
    .line 5
    sget-object v2, Lo70;->e0:Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;

    .line 6
    .line 7
    iget-object v3, v0, Lm70;->d0:Lo70;

    .line 8
    .line 9
    invoke-virtual {v2, v3}, Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;->get(Ljava/lang/Object;)J

    .line 10
    .line 11
    .line 12
    move-result-wide v4

    .line 13
    const-wide/32 v6, 0x1fffff

    .line 14
    .line 15
    .line 16
    and-long/2addr v4, v6

    .line 17
    long-to-int v2, v4

    .line 18
    const/4 v4, 0x0

    .line 19
    const/4 v5, 0x2

    .line 20
    if-ge v2, v5, :cond_0

    .line 21
    .line 22
    return-object v4

    .line 23
    :cond_0
    invoke-virtual {v0, v2}, Lm70;->d(I)I

    .line 24
    .line 25
    .line 26
    move-result v6

    .line 27
    const/4 v10, 0x0

    .line 28
    const-wide v11, 0x7fffffffffffffffL

    .line 29
    .line 30
    .line 31
    .line 32
    .line 33
    :goto_0
    if-ge v10, v2, :cond_11

    .line 34
    .line 35
    const/4 v15, 0x1

    .line 36
    add-int/2addr v6, v15

    .line 37
    if-le v6, v2, :cond_1

    .line 38
    .line 39
    move v6, v15

    .line 40
    :cond_1
    iget-object v5, v3, Lo70;->c0:Lyd2;

    .line 41
    .line 42
    invoke-virtual {v5, v6}, Lyd2;->b(I)Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object v5

    .line 46
    check-cast v5, Lm70;

    .line 47
    .line 48
    if-eqz v5, :cond_f

    .line 49
    .line 50
    if-eq v5, v0, :cond_f

    .line 51
    .line 52
    iget-object v5, v5, Lm70;->W:Lac3;

    .line 53
    .line 54
    const/4 v7, 0x3

    .line 55
    if-ne v1, v7, :cond_2

    .line 56
    .line 57
    invoke-virtual {v5}, Lac3;->b()Lkv2;

    .line 58
    .line 59
    .line 60
    move-result-object v7

    .line 61
    move v14, v2

    .line 62
    const-wide/16 v24, 0x0

    .line 63
    .line 64
    goto :goto_3

    .line 65
    :cond_2
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 66
    .line 67
    .line 68
    sget-object v7, Lfb;->a:Lsun/misc/Unsafe;

    .line 69
    .line 70
    sget-wide v8, Lac3;->e:J

    .line 71
    .line 72
    invoke-virtual {v7, v5, v8, v9}, Lsun/misc/Unsafe;->getIntVolatile(Ljava/lang/Object;J)I

    .line 73
    .line 74
    .line 75
    move-result v8

    .line 76
    const-wide/16 v24, 0x0

    .line 77
    .line 78
    sget-wide v13, Lac3;->g:J

    .line 79
    .line 80
    invoke-virtual {v7, v5, v13, v14}, Lsun/misc/Unsafe;->getIntVolatile(Ljava/lang/Object;J)I

    .line 81
    .line 82
    .line 83
    move-result v7

    .line 84
    if-ne v1, v15, :cond_3

    .line 85
    .line 86
    move v9, v15

    .line 87
    goto :goto_1

    .line 88
    :cond_3
    const/4 v9, 0x0

    .line 89
    :goto_1
    if-eq v8, v7, :cond_7

    .line 90
    .line 91
    if-eqz v9, :cond_4

    .line 92
    .line 93
    sget-object v13, Lfb;->a:Lsun/misc/Unsafe;

    .line 94
    .line 95
    move v14, v2

    .line 96
    sget-wide v1, Lac3;->d:J

    .line 97
    .line 98
    invoke-virtual {v13, v5, v1, v2}, Lsun/misc/Unsafe;->getIntVolatile(Ljava/lang/Object;J)I

    .line 99
    .line 100
    .line 101
    move-result v1

    .line 102
    if-nez v1, :cond_5

    .line 103
    .line 104
    :goto_2
    move-object v7, v4

    .line 105
    goto :goto_3

    .line 106
    :cond_4
    move v14, v2

    .line 107
    :cond_5
    add-int/lit8 v1, v8, 0x1

    .line 108
    .line 109
    invoke-virtual {v5, v8, v9}, Lac3;->c(IZ)Lkv2;

    .line 110
    .line 111
    .line 112
    move-result-object v2

    .line 113
    if-nez v2, :cond_6

    .line 114
    .line 115
    move v8, v1

    .line 116
    move v2, v14

    .line 117
    goto :goto_1

    .line 118
    :cond_6
    move-object v7, v2

    .line 119
    goto :goto_3

    .line 120
    :cond_7
    move v14, v2

    .line 121
    goto :goto_2

    .line 122
    :goto_3
    iget-object v8, v0, Lm70;->X:Lpc2;

    .line 123
    .line 124
    if-eqz v7, :cond_8

    .line 125
    .line 126
    iput-object v7, v8, Lpc2;->W:Ljava/lang/Object;

    .line 127
    .line 128
    const-wide/16 v1, -0x1

    .line 129
    .line 130
    const-wide/16 v26, -0x1

    .line 131
    .line 132
    goto :goto_6

    .line 133
    :cond_8
    const-wide/16 v26, -0x1

    .line 134
    .line 135
    sget-wide v1, Lac3;->f:J

    .line 136
    .line 137
    :goto_4
    sget-object v7, Lfb;->a:Lsun/misc/Unsafe;

    .line 138
    .line 139
    invoke-virtual {v7, v5, v1, v2}, Lsun/misc/Unsafe;->getObjectVolatile(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 140
    .line 141
    .line 142
    move-result-object v7

    .line 143
    check-cast v7, Lkv2;

    .line 144
    .line 145
    if-eqz v7, :cond_a

    .line 146
    .line 147
    iget-boolean v9, v7, Lkv2;->X:Z

    .line 148
    .line 149
    if-eqz v9, :cond_9

    .line 150
    .line 151
    move v9, v15

    .line 152
    goto :goto_5

    .line 153
    :cond_9
    const/4 v9, 0x2

    .line 154
    :goto_5
    and-int v9, v9, p1

    .line 155
    .line 156
    if-nez v9, :cond_b

    .line 157
    .line 158
    :cond_a
    const-wide/16 v1, -0x2

    .line 159
    .line 160
    goto :goto_6

    .line 161
    :cond_b
    sget-object v9, Lew2;->f:Lfw1;

    .line 162
    .line 163
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 164
    .line 165
    .line 166
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 167
    .line 168
    .line 169
    move-result-wide v16

    .line 170
    move-object v13, v5

    .line 171
    iget-wide v4, v7, Lkv2;->W:J

    .line 172
    .line 173
    sub-long v16, v16, v4

    .line 174
    .line 175
    sget-wide v4, Lew2;->b:J

    .line 176
    .line 177
    cmp-long v18, v16, v4

    .line 178
    .line 179
    if-gez v18, :cond_c

    .line 180
    .line 181
    sub-long v1, v4, v16

    .line 182
    .line 183
    goto :goto_6

    .line 184
    :cond_c
    sget-object v16, Lfb;->a:Lsun/misc/Unsafe;

    .line 185
    .line 186
    sget-wide v18, Lac3;->f:J

    .line 187
    .line 188
    const/16 v21, 0x0

    .line 189
    .line 190
    move-object/from16 v20, v7

    .line 191
    .line 192
    move-object/from16 v17, v13

    .line 193
    .line 194
    invoke-virtual/range {v16 .. v21}, Lsun/misc/Unsafe;->compareAndSwapObject(Ljava/lang/Object;JLjava/lang/Object;Ljava/lang/Object;)Z

    .line 195
    .line 196
    .line 197
    move-result v4

    .line 198
    move-object/from16 v5, v16

    .line 199
    .line 200
    if-eqz v4, :cond_e

    .line 201
    .line 202
    iput-object v7, v8, Lpc2;->W:Ljava/lang/Object;

    .line 203
    .line 204
    move-wide/from16 v1, v26

    .line 205
    .line 206
    :goto_6
    cmp-long v4, v1, v26

    .line 207
    .line 208
    if-nez v4, :cond_d

    .line 209
    .line 210
    iget-object v0, v8, Lpc2;->W:Ljava/lang/Object;

    .line 211
    .line 212
    check-cast v0, Lkv2;

    .line 213
    .line 214
    const/4 v9, 0x0

    .line 215
    iput-object v9, v8, Lpc2;->W:Ljava/lang/Object;

    .line 216
    .line 217
    return-object v0

    .line 218
    :cond_d
    cmp-long v4, v1, v24

    .line 219
    .line 220
    if-lez v4, :cond_10

    .line 221
    .line 222
    invoke-static {v11, v12, v1, v2}, Ljava/lang/Math;->min(JJ)J

    .line 223
    .line 224
    .line 225
    move-result-wide v11

    .line 226
    goto :goto_7

    .line 227
    :cond_e
    invoke-virtual {v5, v13, v1, v2}, Lsun/misc/Unsafe;->getObjectVolatile(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 228
    .line 229
    .line 230
    move-result-object v4

    .line 231
    if-eq v4, v7, :cond_c

    .line 232
    .line 233
    move-object v5, v13

    .line 234
    goto :goto_4

    .line 235
    :cond_f
    move v14, v2

    .line 236
    :cond_10
    :goto_7
    add-int/lit8 v10, v10, 0x1

    .line 237
    .line 238
    move/from16 v1, p1

    .line 239
    .line 240
    move v2, v14

    .line 241
    const/4 v4, 0x0

    .line 242
    goto/16 :goto_0

    .line 243
    .line 244
    :cond_11
    const-wide v22, 0x7fffffffffffffffL

    .line 245
    .line 246
    .line 247
    .line 248
    .line 249
    const-wide/16 v24, 0x0

    .line 250
    .line 251
    cmp-long v1, v11, v22

    .line 252
    .line 253
    if-nez v1, :cond_12

    .line 254
    .line 255
    move-wide/from16 v11, v24

    .line 256
    .line 257
    :cond_12
    iput-wide v11, v0, Lm70;->a0:J

    .line 258
    .line 259
    const/4 v9, 0x0

    .line 260
    return-object v9
.end method

.method public final run()V
    .locals 23

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    const/4 v6, 0x0

    .line 4
    :cond_0
    :goto_0
    move v7, v6

    .line 5
    :cond_1
    :goto_1
    iget-object v0, v1, Lm70;->d0:Lo70;

    .line 6
    .line 7
    sget-object v2, Lo70;->f0:Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;

    .line 8
    .line 9
    invoke-virtual {v2, v0}, Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;->get(Ljava/lang/Object;)I

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    const/4 v8, 0x1

    .line 14
    if-eq v0, v8, :cond_10

    .line 15
    .line 16
    iget-object v0, v1, Lm70;->Y:Ln70;

    .line 17
    .line 18
    sget-object v2, Ln70;->a0:Ln70;

    .line 19
    .line 20
    if-eq v0, v2, :cond_10

    .line 21
    .line 22
    iget-boolean v0, v1, Lm70;->c0:Z

    .line 23
    .line 24
    invoke-virtual {v1, v0}, Lm70;->a(Z)Lkv2;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    const-wide/32 v3, -0x200000

    .line 29
    .line 30
    .line 31
    const-wide/16 v9, 0x0

    .line 32
    .line 33
    if-eqz v0, :cond_5

    .line 34
    .line 35
    iput-wide v9, v1, Lm70;->a0:J

    .line 36
    .line 37
    iget-object v5, v1, Lm70;->d0:Lo70;

    .line 38
    .line 39
    iput-wide v9, v1, Lm70;->Z:J

    .line 40
    .line 41
    iget-object v7, v1, Lm70;->Y:Ln70;

    .line 42
    .line 43
    sget-object v8, Ln70;->Y:Ln70;

    .line 44
    .line 45
    if-ne v7, v8, :cond_2

    .line 46
    .line 47
    sget-object v7, Ln70;->X:Ln70;

    .line 48
    .line 49
    iput-object v7, v1, Lm70;->Y:Ln70;

    .line 50
    .line 51
    :cond_2
    iget-boolean v7, v0, Lkv2;->X:Z

    .line 52
    .line 53
    if-eqz v7, :cond_4

    .line 54
    .line 55
    sget-object v7, Ln70;->X:Ln70;

    .line 56
    .line 57
    invoke-virtual {v1, v7}, Lm70;->h(Ln70;)Z

    .line 58
    .line 59
    .line 60
    move-result v7

    .line 61
    if-eqz v7, :cond_3

    .line 62
    .line 63
    invoke-virtual {v5}, Lo70;->o()Z

    .line 64
    .line 65
    .line 66
    move-result v7

    .line 67
    if-nez v7, :cond_3

    .line 68
    .line 69
    sget-object v7, Lo70;->e0:Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;

    .line 70
    .line 71
    invoke-virtual {v7, v5}, Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;->get(Ljava/lang/Object;)J

    .line 72
    .line 73
    .line 74
    move-result-wide v7

    .line 75
    invoke-virtual {v5, v7, v8}, Lo70;->j(J)Z

    .line 76
    .line 77
    .line 78
    move-result v7

    .line 79
    if-nez v7, :cond_3

    .line 80
    .line 81
    invoke-virtual {v5}, Lo70;->o()Z

    .line 82
    .line 83
    .line 84
    :cond_3
    :try_start_0
    invoke-interface {v0}, Ljava/lang/Runnable;->run()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 85
    .line 86
    .line 87
    goto :goto_2

    .line 88
    :catchall_0
    move-exception v0

    .line 89
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 90
    .line 91
    .line 92
    move-result-object v7

    .line 93
    invoke-virtual {v7}, Ljava/lang/Thread;->getUncaughtExceptionHandler()Ljava/lang/Thread$UncaughtExceptionHandler;

    .line 94
    .line 95
    .line 96
    move-result-object v8

    .line 97
    invoke-interface {v8, v7, v0}, Ljava/lang/Thread$UncaughtExceptionHandler;->uncaughtException(Ljava/lang/Thread;Ljava/lang/Throwable;)V

    .line 98
    .line 99
    .line 100
    :goto_2
    sget-object v0, Lo70;->e0:Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;

    .line 101
    .line 102
    invoke-virtual {v0, v5, v3, v4}, Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;->addAndGet(Ljava/lang/Object;J)J

    .line 103
    .line 104
    .line 105
    iget-object v0, v1, Lm70;->Y:Ln70;

    .line 106
    .line 107
    if-eq v0, v2, :cond_0

    .line 108
    .line 109
    sget-object v0, Ln70;->Z:Ln70;

    .line 110
    .line 111
    iput-object v0, v1, Lm70;->Y:Ln70;

    .line 112
    .line 113
    goto :goto_0

    .line 114
    :cond_4
    :try_start_1
    invoke-interface {v0}, Ljava/lang/Runnable;->run()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 115
    .line 116
    .line 117
    goto :goto_0

    .line 118
    :catchall_1
    move-exception v0

    .line 119
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 120
    .line 121
    .line 122
    move-result-object v2

    .line 123
    invoke-virtual {v2}, Ljava/lang/Thread;->getUncaughtExceptionHandler()Ljava/lang/Thread$UncaughtExceptionHandler;

    .line 124
    .line 125
    .line 126
    move-result-object v3

    .line 127
    invoke-interface {v3, v2, v0}, Ljava/lang/Thread$UncaughtExceptionHandler;->uncaughtException(Ljava/lang/Thread;Ljava/lang/Throwable;)V

    .line 128
    .line 129
    .line 130
    goto :goto_0

    .line 131
    :cond_5
    iput-boolean v6, v1, Lm70;->c0:Z

    .line 132
    .line 133
    iget-wide v11, v1, Lm70;->a0:J

    .line 134
    .line 135
    cmp-long v0, v11, v9

    .line 136
    .line 137
    if-eqz v0, :cond_7

    .line 138
    .line 139
    if-nez v7, :cond_6

    .line 140
    .line 141
    move v7, v8

    .line 142
    goto/16 :goto_1

    .line 143
    .line 144
    :cond_6
    sget-object v0, Ln70;->Y:Ln70;

    .line 145
    .line 146
    invoke-virtual {v1, v0}, Lm70;->h(Ln70;)Z

    .line 147
    .line 148
    .line 149
    invoke-static {}, Ljava/lang/Thread;->interrupted()Z

    .line 150
    .line 151
    .line 152
    iget-wide v2, v1, Lm70;->a0:J

    .line 153
    .line 154
    invoke-static {v2, v3}, Ljava/util/concurrent/locks/LockSupport;->parkNanos(J)V

    .line 155
    .line 156
    .line 157
    iput-wide v9, v1, Lm70;->a0:J

    .line 158
    .line 159
    goto/16 :goto_0

    .line 160
    .line 161
    :cond_7
    iget-object v0, v1, Lm70;->nextParkedWorker:Ljava/lang/Object;

    .line 162
    .line 163
    sget-object v2, Lo70;->g0:Lou0;

    .line 164
    .line 165
    if-eq v0, v2, :cond_f

    .line 166
    .line 167
    sget-object v0, Lfb;->a:Lsun/misc/Unsafe;

    .line 168
    .line 169
    sget-wide v2, Lm70;->f0:J

    .line 170
    .line 171
    const/4 v13, -0x1

    .line 172
    invoke-virtual {v0, v1, v2, v3, v13}, Lsun/misc/Unsafe;->putIntVolatile(Ljava/lang/Object;JI)V

    .line 173
    .line 174
    .line 175
    :goto_3
    iget-object v0, v1, Lm70;->nextParkedWorker:Ljava/lang/Object;

    .line 176
    .line 177
    sget-object v2, Lo70;->g0:Lou0;

    .line 178
    .line 179
    if-eq v0, v2, :cond_1

    .line 180
    .line 181
    sget-object v0, Lfb;->a:Lsun/misc/Unsafe;

    .line 182
    .line 183
    sget-wide v2, Lm70;->f0:J

    .line 184
    .line 185
    invoke-virtual {v0, v1, v2, v3}, Lsun/misc/Unsafe;->getIntVolatile(Ljava/lang/Object;J)I

    .line 186
    .line 187
    .line 188
    move-result v4

    .line 189
    if-ne v4, v13, :cond_1

    .line 190
    .line 191
    iget-object v4, v1, Lm70;->d0:Lo70;

    .line 192
    .line 193
    sget-object v5, Lo70;->f0:Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;

    .line 194
    .line 195
    invoke-virtual {v5, v4}, Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;->get(Ljava/lang/Object;)I

    .line 196
    .line 197
    .line 198
    move-result v4

    .line 199
    if-eq v4, v8, :cond_1

    .line 200
    .line 201
    iget-object v4, v1, Lm70;->Y:Ln70;

    .line 202
    .line 203
    sget-object v14, Ln70;->a0:Ln70;

    .line 204
    .line 205
    if-eq v4, v14, :cond_1

    .line 206
    .line 207
    sget-object v4, Ln70;->Y:Ln70;

    .line 208
    .line 209
    invoke-virtual {v1, v4}, Lm70;->h(Ln70;)Z

    .line 210
    .line 211
    .line 212
    invoke-static {}, Ljava/lang/Thread;->interrupted()Z

    .line 213
    .line 214
    .line 215
    const-wide/32 v15, 0x1fffff

    .line 216
    .line 217
    .line 218
    iget-wide v11, v1, Lm70;->Z:J

    .line 219
    .line 220
    cmp-long v4, v11, v9

    .line 221
    .line 222
    if-nez v4, :cond_8

    .line 223
    .line 224
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 225
    .line 226
    .line 227
    move-result-wide v11

    .line 228
    iget-object v4, v1, Lm70;->d0:Lo70;

    .line 229
    .line 230
    move-object/from16 v18, v14

    .line 231
    .line 232
    iget-wide v13, v4, Lo70;->Y:J

    .line 233
    .line 234
    add-long/2addr v11, v13

    .line 235
    iput-wide v11, v1, Lm70;->Z:J

    .line 236
    .line 237
    goto :goto_4

    .line 238
    :cond_8
    move-object/from16 v18, v14

    .line 239
    .line 240
    :goto_4
    iget-object v4, v1, Lm70;->d0:Lo70;

    .line 241
    .line 242
    iget-wide v11, v4, Lo70;->Y:J

    .line 243
    .line 244
    invoke-static {v11, v12}, Ljava/util/concurrent/locks/LockSupport;->parkNanos(J)V

    .line 245
    .line 246
    .line 247
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 248
    .line 249
    .line 250
    move-result-wide v11

    .line 251
    iget-wide v13, v1, Lm70;->Z:J

    .line 252
    .line 253
    sub-long/2addr v11, v13

    .line 254
    cmp-long v4, v11, v9

    .line 255
    .line 256
    if-ltz v4, :cond_e

    .line 257
    .line 258
    iput-wide v9, v1, Lm70;->Z:J

    .line 259
    .line 260
    iget-object v11, v1, Lm70;->d0:Lo70;

    .line 261
    .line 262
    iget-object v12, v11, Lo70;->c0:Lyd2;

    .line 263
    .line 264
    monitor-enter v12

    .line 265
    :try_start_2
    invoke-virtual {v5, v11}, Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;->get(Ljava/lang/Object;)I

    .line 266
    .line 267
    .line 268
    move-result v4
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 269
    if-ne v4, v8, :cond_9

    .line 270
    .line 271
    move v4, v8

    .line 272
    goto :goto_5

    .line 273
    :cond_9
    move v4, v6

    .line 274
    :goto_5
    if-eqz v4, :cond_a

    .line 275
    .line 276
    monitor-exit v12

    .line 277
    goto :goto_6

    .line 278
    :cond_a
    :try_start_3
    sget-object v13, Lo70;->e0:Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;

    .line 279
    .line 280
    invoke-virtual {v13, v11}, Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;->get(Ljava/lang/Object;)J

    .line 281
    .line 282
    .line 283
    move-result-wide v4

    .line 284
    and-long/2addr v4, v15

    .line 285
    long-to-int v4, v4

    .line 286
    iget v5, v11, Lo70;->W:I
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 287
    .line 288
    if-gt v4, v5, :cond_b

    .line 289
    .line 290
    monitor-exit v12

    .line 291
    goto :goto_6

    .line 292
    :cond_b
    const/4 v4, -0x1

    .line 293
    const/4 v5, 0x1

    .line 294
    :try_start_4
    invoke-virtual/range {v0 .. v5}, Lsun/misc/Unsafe;->compareAndSwapInt(Ljava/lang/Object;JII)Z

    .line 295
    .line 296
    .line 297
    move-result v0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 298
    if-nez v0, :cond_c

    .line 299
    .line 300
    monitor-exit v12

    .line 301
    goto :goto_6

    .line 302
    :cond_c
    :try_start_5
    iget v0, v1, Lm70;->indexInArray:I

    .line 303
    .line 304
    invoke-virtual {v1, v6}, Lm70;->f(I)V

    .line 305
    .line 306
    .line 307
    invoke-virtual {v11, v1, v0, v6}, Lo70;->h(Lm70;II)V

    .line 308
    .line 309
    .line 310
    invoke-virtual {v13, v11}, Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;->getAndDecrement(Ljava/lang/Object;)J

    .line 311
    .line 312
    .line 313
    move-result-wide v2

    .line 314
    and-long/2addr v2, v15

    .line 315
    long-to-int v2, v2

    .line 316
    if-eq v2, v0, :cond_d

    .line 317
    .line 318
    iget-object v3, v11, Lo70;->c0:Lyd2;

    .line 319
    .line 320
    invoke-virtual {v3, v2}, Lyd2;->b(I)Ljava/lang/Object;

    .line 321
    .line 322
    .line 323
    move-result-object v3

    .line 324
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 325
    .line 326
    .line 327
    check-cast v3, Lm70;

    .line 328
    .line 329
    iget-object v4, v11, Lo70;->c0:Lyd2;

    .line 330
    .line 331
    invoke-virtual {v4, v0, v3}, Lyd2;->c(ILm70;)V

    .line 332
    .line 333
    .line 334
    invoke-virtual {v3, v0}, Lm70;->f(I)V

    .line 335
    .line 336
    .line 337
    invoke-virtual {v11, v3, v2, v0}, Lo70;->h(Lm70;II)V

    .line 338
    .line 339
    .line 340
    :cond_d
    iget-object v0, v11, Lo70;->c0:Lyd2;

    .line 341
    .line 342
    const/4 v3, 0x0

    .line 343
    invoke-virtual {v0, v2, v3}, Lyd2;->c(ILm70;)V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 344
    .line 345
    .line 346
    monitor-exit v12

    .line 347
    move-object/from16 v0, v18

    .line 348
    .line 349
    iput-object v0, v1, Lm70;->Y:Ln70;

    .line 350
    .line 351
    goto :goto_6

    .line 352
    :catchall_2
    move-exception v0

    .line 353
    monitor-exit v12

    .line 354
    throw v0

    .line 355
    :cond_e
    :goto_6
    const/4 v13, -0x1

    .line 356
    goto/16 :goto_3

    .line 357
    .line 358
    :cond_f
    const-wide/32 v15, 0x1fffff

    .line 359
    .line 360
    .line 361
    iget-object v0, v1, Lm70;->d0:Lo70;

    .line 362
    .line 363
    sget-object v5, Lo70;->d0:Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;

    .line 364
    .line 365
    iget-object v8, v1, Lm70;->nextParkedWorker:Ljava/lang/Object;

    .line 366
    .line 367
    if-ne v8, v2, :cond_1

    .line 368
    .line 369
    :goto_7
    invoke-virtual {v5, v0}, Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;->get(Ljava/lang/Object;)J

    .line 370
    .line 371
    .line 372
    move-result-wide v19

    .line 373
    and-long v11, v19, v15

    .line 374
    .line 375
    long-to-int v2, v11

    .line 376
    const-wide/32 v8, 0x200000

    .line 377
    .line 378
    .line 379
    add-long v8, v19, v8

    .line 380
    .line 381
    and-long/2addr v8, v3

    .line 382
    iget v10, v1, Lm70;->indexInArray:I

    .line 383
    .line 384
    iget-object v11, v0, Lo70;->c0:Lyd2;

    .line 385
    .line 386
    invoke-virtual {v11, v2}, Lyd2;->b(I)Ljava/lang/Object;

    .line 387
    .line 388
    .line 389
    move-result-object v2

    .line 390
    iput-object v2, v1, Lm70;->nextParkedWorker:Ljava/lang/Object;

    .line 391
    .line 392
    int-to-long v10, v10

    .line 393
    or-long v21, v8, v10

    .line 394
    .line 395
    move-object/from16 v18, v0

    .line 396
    .line 397
    move-object/from16 v17, v5

    .line 398
    .line 399
    invoke-virtual/range {v17 .. v22}, Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;->compareAndSet(Ljava/lang/Object;JJ)Z

    .line 400
    .line 401
    .line 402
    move-result v0

    .line 403
    if-nez v0, :cond_1

    .line 404
    .line 405
    move-object/from16 v5, v17

    .line 406
    .line 407
    move-object/from16 v0, v18

    .line 408
    .line 409
    goto :goto_7

    .line 410
    :cond_10
    sget-object v0, Ln70;->a0:Ln70;

    .line 411
    .line 412
    invoke-virtual {v1, v0}, Lm70;->h(Ln70;)Z

    .line 413
    .line 414
    .line 415
    return-void
.end method
