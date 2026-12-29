.class public abstract Lrh;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lj32;


# instance fields
.field public final W:Ljava/lang/String;

.field public final X:Lsq1;

.field public final Y:Ll32;

.field public final Z:Landroid/util/SparseArray;

.field public final a0:Ljava/util/Set;

.field public final b0:Z

.field public final c0:Lph;

.field public final d0:Lph;

.field public final e0:Lm32;


# direct methods
.method public constructor <init>(Lsq1;Ll32;Lm32;)V
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    invoke-virtual {v0}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    invoke-virtual {v0}, Ljava/lang/String;->toString()Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    iput-object v0, p0, Lrh;->W:Ljava/lang/String;

    .line 26
    .line 27
    iput-object p1, p0, Lrh;->X:Lsq1;

    .line 28
    .line 29
    iput-object p2, p0, Lrh;->Y:Ll32;

    .line 30
    .line 31
    new-instance p1, Landroid/util/SparseArray;

    .line 32
    .line 33
    invoke-direct {p1}, Landroid/util/SparseArray;-><init>()V

    .line 34
    .line 35
    .line 36
    iput-object p1, p0, Lrh;->Z:Landroid/util/SparseArray;

    .line 37
    .line 38
    iput-object p3, p0, Lrh;->e0:Lm32;

    .line 39
    .line 40
    new-instance p3, Landroid/util/SparseIntArray;

    .line 41
    .line 42
    const/4 v0, 0x0

    .line 43
    invoke-direct {p3, v0}, Landroid/util/SparseIntArray;-><init>(I)V

    .line 44
    .line 45
    .line 46
    monitor-enter p0

    .line 47
    :try_start_0
    invoke-virtual {p1}, Landroid/util/SparseArray;->clear()V

    .line 48
    .line 49
    .line 50
    iget-object p1, p2, Ll32;->a:Landroid/util/SparseIntArray;

    .line 51
    .line 52
    if-eqz p1, :cond_1

    .line 53
    .line 54
    invoke-virtual {p1}, Landroid/util/SparseIntArray;->size()I

    .line 55
    .line 56
    .line 57
    move-result p2

    .line 58
    move v1, v0

    .line 59
    :goto_0
    if-ge v1, p2, :cond_0

    .line 60
    .line 61
    invoke-virtual {p1, v1}, Landroid/util/SparseIntArray;->keyAt(I)I

    .line 62
    .line 63
    .line 64
    move-result v2

    .line 65
    invoke-virtual {p1, v1}, Landroid/util/SparseIntArray;->valueAt(I)I

    .line 66
    .line 67
    .line 68
    move-result v3

    .line 69
    invoke-virtual {p3, v2, v0}, Landroid/util/SparseIntArray;->get(II)I

    .line 70
    .line 71
    .line 72
    move-result v4

    .line 73
    iget-object v5, p0, Lrh;->Z:Landroid/util/SparseArray;

    .line 74
    .line 75
    new-instance v6, Lpk;

    .line 76
    .line 77
    invoke-virtual {p0, v2}, Lrh;->g(I)I

    .line 78
    .line 79
    .line 80
    move-result v7

    .line 81
    iget-object v8, p0, Lrh;->Y:Ll32;

    .line 82
    .line 83
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 84
    .line 85
    .line 86
    invoke-direct {v6, v7, v3, v4}, Lpk;-><init>(III)V

    .line 87
    .line 88
    .line 89
    invoke-virtual {v5, v2, v6}, Landroid/util/SparseArray;->put(ILjava/lang/Object;)V

    .line 90
    .line 91
    .line 92
    add-int/lit8 v1, v1, 0x1

    .line 93
    .line 94
    goto :goto_0

    .line 95
    :cond_0
    iput-boolean v0, p0, Lrh;->b0:Z

    .line 96
    .line 97
    goto :goto_1

    .line 98
    :cond_1
    const/4 p1, 0x1

    .line 99
    iput-boolean p1, p0, Lrh;->b0:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 100
    .line 101
    :goto_1
    monitor-exit p0

    .line 102
    new-instance p1, Ljava/util/IdentityHashMap;

    .line 103
    .line 104
    invoke-direct {p1}, Ljava/util/IdentityHashMap;-><init>()V

    .line 105
    .line 106
    .line 107
    invoke-static {p1}, Ljava/util/Collections;->newSetFromMap(Ljava/util/Map;)Ljava/util/Set;

    .line 108
    .line 109
    .line 110
    move-result-object p1

    .line 111
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 112
    .line 113
    .line 114
    iput-object p1, p0, Lrh;->a0:Ljava/util/Set;

    .line 115
    .line 116
    new-instance p1, Lph;

    .line 117
    .line 118
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 119
    .line 120
    .line 121
    iput-object p1, p0, Lrh;->d0:Lph;

    .line 122
    .line 123
    new-instance p1, Lph;

    .line 124
    .line 125
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 126
    .line 127
    .line 128
    iput-object p1, p0, Lrh;->c0:Lph;

    .line 129
    .line 130
    return-void

    .line 131
    :goto_2
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 132
    throw p1

    .line 133
    :catchall_0
    move-exception p1

    .line 134
    goto :goto_2
.end method


# virtual methods
.method public a(I)Ljava/lang/Object;
    .locals 2

    .line 1
    int-to-double p0, p1

    .line 2
    const-wide/high16 v0, 0x4000000000000000L    # 2.0

    .line 3
    .line 4
    div-double/2addr p0, v0

    .line 5
    invoke-static {p0, p1}, Ljava/lang/Math;->ceil(D)D

    .line 6
    .line 7
    .line 8
    move-result-wide p0

    .line 9
    double-to-int p0, p0

    .line 10
    sget-object p1, Landroid/graphics/Bitmap$Config;->RGB_565:Landroid/graphics/Bitmap$Config;

    .line 11
    .line 12
    const/4 v0, 0x1

    .line 13
    invoke-static {v0, p0, p1}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    return-object p0
.end method

.method public b(Ljava/lang/Object;)V
    .locals 0

    .line 1
    check-cast p1, Landroid/graphics/Bitmap;

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual {p1}, Landroid/graphics/Bitmap;->recycle()V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final c(Ljava/lang/Object;)V
    .locals 7

    .line 1
    const/4 v0, 0x2

    .line 2
    invoke-static {v0}, Lgw1;->g(I)Z

    .line 3
    .line 4
    .line 5
    move-result v0

    .line 6
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    invoke-virtual {p0, p1}, Lrh;->f(Ljava/lang/Object;)I

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    invoke-virtual {p0, v1}, Lrh;->g(I)I

    .line 14
    .line 15
    .line 16
    move-result v2

    .line 17
    monitor-enter p0

    .line 18
    :try_start_0
    monitor-enter p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 19
    :try_start_1
    iget-object v3, p0, Lrh;->Z:Landroid/util/SparseArray;

    .line 20
    .line 21
    invoke-virtual {v3, v1}, Landroid/util/SparseArray;->get(I)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v3

    .line 25
    check-cast v3, Lpk;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 26
    .line 27
    :try_start_2
    monitor-exit p0

    .line 28
    iget-object v4, p0, Lrh;->a0:Ljava/util/Set;

    .line 29
    .line 30
    invoke-interface {v4, p1}, Ljava/util/Set;->remove(Ljava/lang/Object;)Z

    .line 31
    .line 32
    .line 33
    move-result v4

    .line 34
    if-nez v4, :cond_0

    .line 35
    .line 36
    iget-object v0, p0, Lrh;->W:Ljava/lang/String;

    .line 37
    .line 38
    const-string v2, "release (free, value unrecognized) (object, size) = (%x, %s)"

    .line 39
    .line 40
    invoke-static {p1}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 41
    .line 42
    .line 43
    move-result v3

    .line 44
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 45
    .line 46
    .line 47
    move-result-object v3

    .line 48
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 49
    .line 50
    .line 51
    move-result-object v1

    .line 52
    filled-new-array {v3, v1}, [Ljava/lang/Object;

    .line 53
    .line 54
    .line 55
    move-result-object v1

    .line 56
    invoke-static {v0, v2, v1}, Lgq0;->i(Ljava/lang/String;Ljava/lang/String;[Ljava/lang/Object;)V

    .line 57
    .line 58
    .line 59
    invoke-virtual {p0, p1}, Lrh;->b(Ljava/lang/Object;)V

    .line 60
    .line 61
    .line 62
    iget-object p1, p0, Lrh;->e0:Lm32;

    .line 63
    .line 64
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 65
    .line 66
    .line 67
    goto/16 :goto_2

    .line 68
    .line 69
    :cond_0
    const/4 v4, 0x1

    .line 70
    if-eqz v3, :cond_2

    .line 71
    .line 72
    iget v5, v3, Lpk;->c:I

    .line 73
    .line 74
    iget-object v6, v3, Lpk;->b:Ljava/util/LinkedList;

    .line 75
    .line 76
    invoke-virtual {v6}, Ljava/util/LinkedList;->size()I

    .line 77
    .line 78
    .line 79
    move-result v6

    .line 80
    add-int/2addr v6, v5

    .line 81
    iget v5, v3, Lpk;->a:I

    .line 82
    .line 83
    if-gt v6, v5, :cond_2

    .line 84
    .line 85
    invoke-virtual {p0, p1}, Lrh;->i(Ljava/lang/Object;)Z

    .line 86
    .line 87
    .line 88
    move-result v5

    .line 89
    if-eqz v5, :cond_2

    .line 90
    .line 91
    iget v5, v3, Lpk;->c:I

    .line 92
    .line 93
    if-lez v5, :cond_1

    .line 94
    .line 95
    sub-int/2addr v5, v4

    .line 96
    iput v5, v3, Lpk;->c:I

    .line 97
    .line 98
    invoke-virtual {v3, p1}, Lpk;->a(Ljava/lang/Object;)V

    .line 99
    .line 100
    .line 101
    goto :goto_0

    .line 102
    :cond_1
    const-string v3, "BUCKET"

    .line 103
    .line 104
    const-string v5, "Tried to release value %s from an empty bucket!"

    .line 105
    .line 106
    filled-new-array {p1}, [Ljava/lang/Object;

    .line 107
    .line 108
    .line 109
    move-result-object v6

    .line 110
    invoke-static {v3, v5, v6}, Lgq0;->i(Ljava/lang/String;Ljava/lang/String;[Ljava/lang/Object;)V

    .line 111
    .line 112
    .line 113
    :goto_0
    iget-object v3, p0, Lrh;->d0:Lph;

    .line 114
    .line 115
    iget v5, v3, Lph;->a:I

    .line 116
    .line 117
    add-int/2addr v5, v4

    .line 118
    iput v5, v3, Lph;->a:I

    .line 119
    .line 120
    iget v4, v3, Lph;->b:I

    .line 121
    .line 122
    add-int/2addr v4, v2

    .line 123
    iput v4, v3, Lph;->b:I

    .line 124
    .line 125
    iget-object v3, p0, Lrh;->c0:Lph;

    .line 126
    .line 127
    invoke-virtual {v3, v2}, Lph;->a(I)V

    .line 128
    .line 129
    .line 130
    iget-object v2, p0, Lrh;->e0:Lm32;

    .line 131
    .line 132
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 133
    .line 134
    .line 135
    sget-object v2, Lgq0;->a:Lgw1;

    .line 136
    .line 137
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 138
    .line 139
    .line 140
    if-eqz v0, :cond_6

    .line 141
    .line 142
    iget-object v0, p0, Lrh;->W:Ljava/lang/String;

    .line 143
    .line 144
    const-string v2, "release (reuse) (object, size) = (%x, %s)"

    .line 145
    .line 146
    invoke-static {p1}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 147
    .line 148
    .line 149
    move-result p1

    .line 150
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 151
    .line 152
    .line 153
    move-result-object p1

    .line 154
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 155
    .line 156
    .line 157
    move-result-object v1

    .line 158
    invoke-static {v0, v2, p1, v1}, Lgq0;->s(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Integer;Ljava/lang/Integer;)V

    .line 159
    .line 160
    .line 161
    goto :goto_2

    .line 162
    :cond_2
    if-eqz v3, :cond_4

    .line 163
    .line 164
    iget v5, v3, Lpk;->c:I

    .line 165
    .line 166
    if-lez v5, :cond_3

    .line 167
    .line 168
    move v5, v4

    .line 169
    goto :goto_1

    .line 170
    :cond_3
    const/4 v5, 0x0

    .line 171
    :goto_1
    invoke-static {v5}, Llv3;->f(Z)V

    .line 172
    .line 173
    .line 174
    iget v5, v3, Lpk;->c:I

    .line 175
    .line 176
    sub-int/2addr v5, v4

    .line 177
    iput v5, v3, Lpk;->c:I

    .line 178
    .line 179
    :cond_4
    sget-object v3, Lgq0;->a:Lgw1;

    .line 180
    .line 181
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 182
    .line 183
    .line 184
    if-eqz v0, :cond_5

    .line 185
    .line 186
    iget-object v0, p0, Lrh;->W:Ljava/lang/String;

    .line 187
    .line 188
    const-string v3, "release (free) (object, size) = (%x, %s)"

    .line 189
    .line 190
    invoke-static {p1}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 191
    .line 192
    .line 193
    move-result v4

    .line 194
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 195
    .line 196
    .line 197
    move-result-object v4

    .line 198
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 199
    .line 200
    .line 201
    move-result-object v1

    .line 202
    invoke-static {v0, v3, v4, v1}, Lgq0;->s(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Integer;Ljava/lang/Integer;)V

    .line 203
    .line 204
    .line 205
    :cond_5
    invoke-virtual {p0, p1}, Lrh;->b(Ljava/lang/Object;)V

    .line 206
    .line 207
    .line 208
    iget-object p1, p0, Lrh;->c0:Lph;

    .line 209
    .line 210
    invoke-virtual {p1, v2}, Lph;->a(I)V

    .line 211
    .line 212
    .line 213
    iget-object p1, p0, Lrh;->e0:Lm32;

    .line 214
    .line 215
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 216
    .line 217
    .line 218
    :cond_6
    :goto_2
    invoke-virtual {p0}, Lrh;->j()V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 219
    .line 220
    .line 221
    monitor-exit p0

    .line 222
    return-void

    .line 223
    :goto_3
    :try_start_3
    monitor-exit p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 224
    :try_start_4
    throw p1
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 225
    :catchall_0
    move-exception p1

    .line 226
    goto :goto_3

    .line 227
    :catchall_1
    move-exception p1

    .line 228
    monitor-exit p0

    .line 229
    throw p1
.end method

.method public final declared-synchronized d(I)Lpk;
    .locals 5

    .line 1
    const/4 v0, 0x2

    .line 2
    invoke-static {v0}, Lgw1;->g(I)Z

    .line 3
    .line 4
    .line 5
    move-result v1

    .line 6
    monitor-enter p0

    .line 7
    :try_start_0
    iget-object v2, p0, Lrh;->Z:Landroid/util/SparseArray;

    .line 8
    .line 9
    invoke-virtual {v2, p1}, Landroid/util/SparseArray;->get(I)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object v2

    .line 13
    check-cast v2, Lpk;

    .line 14
    .line 15
    if-nez v2, :cond_1

    .line 16
    .line 17
    iget-boolean v3, p0, Lrh;->b0:Z

    .line 18
    .line 19
    if-eqz v3, :cond_1

    .line 20
    .line 21
    sget-object v2, Lgq0;->a:Lgw1;

    .line 22
    .line 23
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 24
    .line 25
    .line 26
    if-eqz v1, :cond_0

    .line 27
    .line 28
    iget-object v2, p0, Lrh;->W:Ljava/lang/String;

    .line 29
    .line 30
    const-string v3, "creating new bucket %s"

    .line 31
    .line 32
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 33
    .line 34
    .line 35
    move-result-object v4

    .line 36
    if-eqz v1, :cond_0

    .line 37
    .line 38
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 39
    .line 40
    .line 41
    filled-new-array {v4}, [Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object v1

    .line 45
    invoke-static {v3, v1}, Lgq0;->k(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object v1

    .line 49
    invoke-static {v2, v0, v1}, Lgw1;->i(Ljava/lang/String;ILjava/lang/String;)V

    .line 50
    .line 51
    .line 52
    :cond_0
    invoke-virtual {p0, p1}, Lrh;->k(I)Lpk;

    .line 53
    .line 54
    .line 55
    move-result-object v0

    .line 56
    iget-object v1, p0, Lrh;->Z:Landroid/util/SparseArray;

    .line 57
    .line 58
    invoke-virtual {v1, p1, v0}, Landroid/util/SparseArray;->put(ILjava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 59
    .line 60
    .line 61
    monitor-exit p0

    .line 62
    return-object v0

    .line 63
    :cond_1
    monitor-exit p0

    .line 64
    return-object v2

    .line 65
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 66
    throw p1

    .line 67
    :catchall_0
    move-exception p1

    .line 68
    goto :goto_0
.end method

.method public e(I)I
    .locals 0

    .line 1
    return p1
.end method

.method public f(Ljava/lang/Object;)I
    .locals 0

    .line 1
    check-cast p1, Landroid/graphics/Bitmap;

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual {p1}, Landroid/graphics/Bitmap;->getAllocationByteCount()I

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    return p0
.end method

.method public g(I)I
    .locals 0

    .line 1
    return p1
.end method

.method public final get(I)Ljava/lang/Object;
    .locals 6

    .line 1
    const/4 v0, 0x2

    .line 2
    invoke-static {v0}, Lgw1;->g(I)Z

    .line 3
    .line 4
    .line 5
    move-result v0

    .line 6
    invoke-virtual {p0, p1}, Lrh;->e(I)I

    .line 7
    .line 8
    .line 9
    move-result p1

    .line 10
    monitor-enter p0

    .line 11
    :try_start_0
    invoke-virtual {p0, p1}, Lrh;->d(I)Lpk;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    const/4 v2, 0x1

    .line 16
    if-eqz v1, :cond_2

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Lrh;->h(Lpk;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v3

    .line 22
    if-eqz v3, :cond_2

    .line 23
    .line 24
    iget-object p1, p0, Lrh;->a0:Ljava/util/Set;

    .line 25
    .line 26
    invoke-interface {p1, v3}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 27
    .line 28
    .line 29
    move-result p1

    .line 30
    if-eqz p1, :cond_1

    .line 31
    .line 32
    invoke-virtual {p0, v3}, Lrh;->f(Ljava/lang/Object;)I

    .line 33
    .line 34
    .line 35
    move-result p1

    .line 36
    invoke-virtual {p0, p1}, Lrh;->g(I)I

    .line 37
    .line 38
    .line 39
    move-result v1

    .line 40
    iget-object v4, p0, Lrh;->c0:Lph;

    .line 41
    .line 42
    iget v5, v4, Lph;->a:I

    .line 43
    .line 44
    add-int/2addr v5, v2

    .line 45
    iput v5, v4, Lph;->a:I

    .line 46
    .line 47
    iget v2, v4, Lph;->b:I

    .line 48
    .line 49
    add-int/2addr v2, v1

    .line 50
    iput v2, v4, Lph;->b:I

    .line 51
    .line 52
    iget-object v2, p0, Lrh;->d0:Lph;

    .line 53
    .line 54
    invoke-virtual {v2, v1}, Lph;->a(I)V

    .line 55
    .line 56
    .line 57
    iget-object v1, p0, Lrh;->e0:Lm32;

    .line 58
    .line 59
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 60
    .line 61
    .line 62
    invoke-virtual {p0}, Lrh;->j()V

    .line 63
    .line 64
    .line 65
    sget-object v1, Lgq0;->a:Lgw1;

    .line 66
    .line 67
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 68
    .line 69
    .line 70
    if-eqz v0, :cond_0

    .line 71
    .line 72
    iget-object v0, p0, Lrh;->W:Ljava/lang/String;

    .line 73
    .line 74
    const-string v1, "get (reuse) (object, size) = (%x, %s)"

    .line 75
    .line 76
    invoke-static {v3}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 77
    .line 78
    .line 79
    move-result v2

    .line 80
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 81
    .line 82
    .line 83
    move-result-object v2

    .line 84
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 85
    .line 86
    .line 87
    move-result-object p1

    .line 88
    invoke-static {v0, v1, v2, p1}, Lgq0;->s(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Integer;Ljava/lang/Integer;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_3

    .line 89
    .line 90
    .line 91
    :cond_0
    monitor-exit p0

    .line 92
    return-object v3

    .line 93
    :cond_1
    :try_start_1
    new-instance p1, Ljava/lang/IllegalStateException;

    .line 94
    .line 95
    const-string v0, "Check failed."

    .line 96
    .line 97
    invoke-direct {p1, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 98
    .line 99
    .line 100
    throw p1

    .line 101
    :cond_2
    invoke-virtual {p0, p1}, Lrh;->g(I)I

    .line 102
    .line 103
    .line 104
    move-result v3

    .line 105
    iget-object v4, p0, Lrh;->c0:Lph;

    .line 106
    .line 107
    iget v5, v4, Lph;->a:I

    .line 108
    .line 109
    add-int/2addr v5, v2

    .line 110
    iput v5, v4, Lph;->a:I

    .line 111
    .line 112
    iget v5, v4, Lph;->b:I

    .line 113
    .line 114
    add-int/2addr v5, v3

    .line 115
    iput v5, v4, Lph;->b:I

    .line 116
    .line 117
    if-eqz v1, :cond_3

    .line 118
    .line 119
    iget v4, v1, Lpk;->c:I

    .line 120
    .line 121
    add-int/2addr v4, v2

    .line 122
    iput v4, v1, Lpk;->c:I
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_3

    .line 123
    .line 124
    :cond_3
    monitor-exit p0

    .line 125
    :try_start_2
    invoke-virtual {p0, p1}, Lrh;->a(I)Ljava/lang/Object;

    .line 126
    .line 127
    .line 128
    move-result-object v1
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 129
    goto :goto_1

    .line 130
    :catchall_0
    move-exception v1

    .line 131
    monitor-enter p0

    .line 132
    :try_start_3
    iget-object v4, p0, Lrh;->c0:Lph;

    .line 133
    .line 134
    invoke-virtual {v4, v3}, Lph;->a(I)V

    .line 135
    .line 136
    .line 137
    invoke-virtual {p0, p1}, Lrh;->d(I)Lpk;

    .line 138
    .line 139
    .line 140
    move-result-object v3

    .line 141
    if-eqz v3, :cond_5

    .line 142
    .line 143
    iget v4, v3, Lpk;->c:I

    .line 144
    .line 145
    if-lez v4, :cond_4

    .line 146
    .line 147
    move v4, v2

    .line 148
    goto :goto_0

    .line 149
    :cond_4
    const/4 v4, 0x0

    .line 150
    :goto_0
    invoke-static {v4}, Llv3;->f(Z)V

    .line 151
    .line 152
    .line 153
    iget v4, v3, Lpk;->c:I

    .line 154
    .line 155
    sub-int/2addr v4, v2

    .line 156
    iput v4, v3, Lpk;->c:I
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 157
    .line 158
    :cond_5
    monitor-exit p0

    .line 159
    const-class v2, Ljava/lang/Error;

    .line 160
    .line 161
    invoke-virtual {v2, v1}, Ljava/lang/Class;->isInstance(Ljava/lang/Object;)Z

    .line 162
    .line 163
    .line 164
    move-result v3

    .line 165
    if-nez v3, :cond_9

    .line 166
    .line 167
    const-class v2, Ljava/lang/RuntimeException;

    .line 168
    .line 169
    invoke-virtual {v2, v1}, Ljava/lang/Class;->isInstance(Ljava/lang/Object;)Z

    .line 170
    .line 171
    .line 172
    move-result v3

    .line 173
    if-nez v3, :cond_8

    .line 174
    .line 175
    const/4 v1, 0x0

    .line 176
    :goto_1
    monitor-enter p0

    .line 177
    :try_start_4
    iget-object v2, p0, Lrh;->a0:Ljava/util/Set;

    .line 178
    .line 179
    invoke-interface {v2, v1}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 180
    .line 181
    .line 182
    move-result v2

    .line 183
    if-eqz v2, :cond_7

    .line 184
    .line 185
    iget-object v2, p0, Lrh;->e0:Lm32;

    .line 186
    .line 187
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 188
    .line 189
    .line 190
    invoke-virtual {p0}, Lrh;->j()V

    .line 191
    .line 192
    .line 193
    sget-object v2, Lgq0;->a:Lgw1;

    .line 194
    .line 195
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 196
    .line 197
    .line 198
    if-eqz v0, :cond_6

    .line 199
    .line 200
    iget-object v0, p0, Lrh;->W:Ljava/lang/String;

    .line 201
    .line 202
    const-string v2, "get (alloc) (object, size) = (%x, %s)"

    .line 203
    .line 204
    invoke-static {v1}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 205
    .line 206
    .line 207
    move-result v3

    .line 208
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 209
    .line 210
    .line 211
    move-result-object v3

    .line 212
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 213
    .line 214
    .line 215
    move-result-object p1

    .line 216
    invoke-static {v0, v2, v3, p1}, Lgq0;->s(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Integer;Ljava/lang/Integer;)V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 217
    .line 218
    .line 219
    :cond_6
    monitor-exit p0

    .line 220
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 221
    .line 222
    .line 223
    return-object v1

    .line 224
    :cond_7
    :try_start_5
    new-instance p1, Ljava/lang/IllegalStateException;

    .line 225
    .line 226
    const-string v0, "Check failed."

    .line 227
    .line 228
    invoke-direct {p1, v0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 229
    .line 230
    .line 231
    throw p1
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 232
    :catchall_1
    move-exception p1

    .line 233
    monitor-exit p0

    .line 234
    throw p1

    .line 235
    :cond_8
    invoke-virtual {v2, v1}, Ljava/lang/Class;->cast(Ljava/lang/Object;)Ljava/lang/Object;

    .line 236
    .line 237
    .line 238
    move-result-object p0

    .line 239
    check-cast p0, Ljava/lang/Throwable;

    .line 240
    .line 241
    throw p0

    .line 242
    :cond_9
    invoke-virtual {v2, v1}, Ljava/lang/Class;->cast(Ljava/lang/Object;)Ljava/lang/Object;

    .line 243
    .line 244
    .line 245
    move-result-object p0

    .line 246
    check-cast p0, Ljava/lang/Throwable;

    .line 247
    .line 248
    throw p0

    .line 249
    :catchall_2
    move-exception p1

    .line 250
    monitor-exit p0

    .line 251
    throw p1

    .line 252
    :catchall_3
    move-exception p1

    .line 253
    monitor-exit p0

    .line 254
    throw p1
.end method

.method public declared-synchronized h(Lpk;)Ljava/lang/Object;
    .locals 2

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    invoke-virtual {p1}, Lpk;->b()Ljava/lang/Object;

    .line 3
    .line 4
    .line 5
    move-result-object v0

    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    iget v1, p1, Lpk;->c:I

    .line 9
    .line 10
    add-int/lit8 v1, v1, 0x1

    .line 11
    .line 12
    iput v1, p1, Lpk;->c:I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 13
    .line 14
    :cond_0
    monitor-exit p0

    .line 15
    return-object v0

    .line 16
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 17
    throw p1

    .line 18
    :catchall_0
    move-exception p1

    .line 19
    goto :goto_0
.end method

.method public i(Ljava/lang/Object;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x1

    .line 5
    return p0
.end method

.method public final j()V
    .locals 6

    .line 1
    const/4 v0, 0x2

    .line 2
    invoke-static {v0}, Lgw1;->g(I)Z

    .line 3
    .line 4
    .line 5
    move-result v1

    .line 6
    sget-object v2, Lgq0;->a:Lgw1;

    .line 7
    .line 8
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    if-eqz v1, :cond_0

    .line 12
    .line 13
    iget-object v2, p0, Lrh;->c0:Lph;

    .line 14
    .line 15
    iget v3, v2, Lph;->a:I

    .line 16
    .line 17
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 18
    .line 19
    .line 20
    move-result-object v3

    .line 21
    iget v2, v2, Lph;->b:I

    .line 22
    .line 23
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 24
    .line 25
    .line 26
    move-result-object v2

    .line 27
    iget-object v4, p0, Lrh;->d0:Lph;

    .line 28
    .line 29
    iget v5, v4, Lph;->a:I

    .line 30
    .line 31
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 32
    .line 33
    .line 34
    move-result-object v5

    .line 35
    iget v4, v4, Lph;->b:I

    .line 36
    .line 37
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 38
    .line 39
    .line 40
    move-result-object v4

    .line 41
    if-eqz v1, :cond_0

    .line 42
    .line 43
    iget-object p0, p0, Lrh;->W:Ljava/lang/String;

    .line 44
    .line 45
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 46
    .line 47
    .line 48
    filled-new-array {v3, v2, v5, v4}, [Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    move-result-object v1

    .line 52
    const-string v2, "Used = (%d, %d); Free = (%d, %d)"

    .line 53
    .line 54
    invoke-static {v2, v1}, Lgq0;->k(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 55
    .line 56
    .line 57
    move-result-object v1

    .line 58
    invoke-static {p0, v0, v1}, Lgw1;->i(Ljava/lang/String;ILjava/lang/String;)V

    .line 59
    .line 60
    .line 61
    :cond_0
    return-void
.end method

.method public k(I)Lpk;
    .locals 2

    .line 1
    new-instance v0, Lpk;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lrh;->g(I)I

    .line 4
    .line 5
    .line 6
    move-result p1

    .line 7
    iget-object p0, p0, Lrh;->Y:Ll32;

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    const p0, 0x7fffffff

    .line 13
    .line 14
    .line 15
    const/4 v1, 0x0

    .line 16
    invoke-direct {v0, p1, p0, v1}, Lpk;-><init>(III)V

    .line 17
    .line 18
    .line 19
    return-object v0
.end method
