.class public final Lrs1;
.super Lk23;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public A:Lvd1;

.field public final v:Lxt;

.field public final w:Lkg0;

.field public final x:Landroid/util/Size;

.field public final y:Ljava/lang/Object;

.field public z:Lik2;


# direct methods
.method public constructor <init>(Lxt;Lqs1;Lkg0;)V
    .locals 9

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0, p2}, Lk23;-><init>(Lm33;)V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lrs1;->v:Lxt;

    .line 11
    .line 12
    iput-object p3, p0, Lrs1;->w:Lkg0;

    .line 13
    .line 14
    sget-object p2, Lss1;->a:Landroid/util/Size;

    .line 15
    .line 16
    iget-object p1, p1, Lxt;->b:Lot;

    .line 17
    .line 18
    sget-object v0, Landroid/hardware/camera2/CameraCharacteristics;->SCALER_STREAM_CONFIGURATION_MAP:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 19
    .line 20
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    check-cast p1, Lio;

    .line 24
    .line 25
    invoke-virtual {p1, v0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    check-cast p1, Landroid/hardware/camera2/params/StreamConfigurationMap;

    .line 30
    .line 31
    const/4 v0, 0x0

    .line 32
    const-string v1, "CXCP"

    .line 33
    .line 34
    if-nez p1, :cond_1

    .line 35
    .line 36
    invoke-static {}, Lzi3;->g()Z

    .line 37
    .line 38
    .line 39
    move-result p1

    .line 40
    if-eqz p1, :cond_0

    .line 41
    .line 42
    const-string p1, "Can not retrieve SCALER_STREAM_CONFIGURATION_MAP."

    .line 43
    .line 44
    invoke-static {v1, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 45
    .line 46
    .line 47
    :cond_0
    move-object p1, v0

    .line 48
    goto :goto_0

    .line 49
    :cond_1
    const/16 v2, 0x22

    .line 50
    .line 51
    invoke-virtual {p1, v2}, Landroid/hardware/camera2/params/StreamConfigurationMap;->getOutputSizes(I)[Landroid/util/Size;

    .line 52
    .line 53
    .line 54
    move-result-object p1

    .line 55
    :goto_0
    if-eqz p1, :cond_c

    .line 56
    .line 57
    array-length v2, p1

    .line 58
    if-eqz v2, :cond_c

    .line 59
    .line 60
    sget-object p2, Lcs2;->a:Landroid/util/Size;

    .line 61
    .line 62
    const-class p2, Landroidx/camera/camera2/compat/quirk/RepeatingStreamConstraintForVideoRecordingQuirk;

    .line 63
    .line 64
    invoke-static {}, Lxe0;->a()Lf82;

    .line 65
    .line 66
    .line 67
    move-result-object v2

    .line 68
    invoke-virtual {v2, p2}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 69
    .line 70
    .line 71
    move-result-object p2

    .line 72
    check-cast p2, Landroidx/camera/camera2/compat/quirk/RepeatingStreamConstraintForVideoRecordingQuirk;

    .line 73
    .line 74
    const/4 v2, 0x0

    .line 75
    if-nez p2, :cond_2

    .line 76
    .line 77
    move-object p2, p1

    .line 78
    goto :goto_2

    .line 79
    :cond_2
    new-instance p2, Ljava/util/ArrayList;

    .line 80
    .line 81
    invoke-direct {p2}, Ljava/util/ArrayList;-><init>()V

    .line 82
    .line 83
    .line 84
    array-length v3, p1

    .line 85
    move v4, v2

    .line 86
    :goto_1
    if-ge v4, v3, :cond_4

    .line 87
    .line 88
    aget-object v5, p1, v4

    .line 89
    .line 90
    sget-object v6, Lcs2;->b:Lo30;

    .line 91
    .line 92
    sget-object v7, Lcs2;->a:Landroid/util/Size;

    .line 93
    .line 94
    invoke-virtual {v6, v5, v7}, Lo30;->compare(Ljava/lang/Object;Ljava/lang/Object;)I

    .line 95
    .line 96
    .line 97
    move-result v6

    .line 98
    if-ltz v6, :cond_3

    .line 99
    .line 100
    invoke-virtual {p2, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 101
    .line 102
    .line 103
    :cond_3
    add-int/lit8 v4, v4, 0x1

    .line 104
    .line 105
    goto :goto_1

    .line 106
    :cond_4
    new-array v3, v2, [Landroid/util/Size;

    .line 107
    .line 108
    invoke-virtual {p2, v3}, Ljava/util/ArrayList;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 109
    .line 110
    .line 111
    move-result-object p2

    .line 112
    check-cast p2, [Landroid/util/Size;

    .line 113
    .line 114
    :goto_2
    array-length v3, p2

    .line 115
    if-nez v3, :cond_5

    .line 116
    .line 117
    invoke-static {}, Lzi3;->j()Z

    .line 118
    .line 119
    .line 120
    move-result p2

    .line 121
    if-eqz p2, :cond_6

    .line 122
    .line 123
    const-string p2, "No supported output size list, fallback to current list"

    .line 124
    .line 125
    invoke-static {v1, p2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 126
    .line 127
    .line 128
    goto :goto_3

    .line 129
    :cond_5
    move-object p1, p2

    .line 130
    :cond_6
    :goto_3
    array-length p2, p1

    .line 131
    const/4 v1, 0x1

    .line 132
    if-le p2, v1, :cond_7

    .line 133
    .line 134
    new-instance p2, Lpd3;

    .line 135
    .line 136
    const/4 v1, 0x6

    .line 137
    invoke-direct {p2, v1}, Lpd3;-><init>(B)V

    .line 138
    .line 139
    .line 140
    invoke-static {p1, p2}, Lbb;->C([Ljava/lang/Object;Ljava/util/Comparator;)V

    .line 141
    .line 142
    .line 143
    :cond_7
    invoke-virtual {p3}, Lkg0;->c()Landroid/util/Size;

    .line 144
    .line 145
    .line 146
    move-result-object p2

    .line 147
    invoke-virtual {p2}, Landroid/util/Size;->getWidth()I

    .line 148
    .line 149
    .line 150
    move-result p3

    .line 151
    int-to-long v3, p3

    .line 152
    invoke-virtual {p2}, Landroid/util/Size;->getHeight()I

    .line 153
    .line 154
    .line 155
    move-result p2

    .line 156
    int-to-long p2, p2

    .line 157
    mul-long/2addr v3, p2

    .line 158
    const-wide/32 p2, 0x4b000

    .line 159
    .line 160
    .line 161
    invoke-static {p2, p3, v3, v4}, Ljava/lang/Math;->min(JJ)J

    .line 162
    .line 163
    .line 164
    move-result-wide p2

    .line 165
    array-length v1, p1

    .line 166
    move v3, v2

    .line 167
    :goto_4
    if-ge v3, v1, :cond_a

    .line 168
    .line 169
    aget-object v4, p1, v3

    .line 170
    .line 171
    invoke-virtual {v4}, Landroid/util/Size;->getWidth()I

    .line 172
    .line 173
    .line 174
    move-result v5

    .line 175
    int-to-long v5, v5

    .line 176
    invoke-virtual {v4}, Landroid/util/Size;->getHeight()I

    .line 177
    .line 178
    .line 179
    move-result v7

    .line 180
    int-to-long v7, v7

    .line 181
    mul-long/2addr v5, v7

    .line 182
    cmp-long v5, v5, p2

    .line 183
    .line 184
    if-nez v5, :cond_8

    .line 185
    .line 186
    move-object p2, v4

    .line 187
    goto :goto_6

    .line 188
    :cond_8
    if-lez v5, :cond_9

    .line 189
    .line 190
    if-nez v0, :cond_b

    .line 191
    .line 192
    goto :goto_5

    .line 193
    :cond_9
    add-int/lit8 v3, v3, 0x1

    .line 194
    .line 195
    move-object v0, v4

    .line 196
    goto :goto_4

    .line 197
    :cond_a
    :goto_5
    if-nez v0, :cond_b

    .line 198
    .line 199
    aget-object p2, p1, v2

    .line 200
    .line 201
    goto :goto_6

    .line 202
    :cond_b
    move-object p2, v0

    .line 203
    :cond_c
    :goto_6
    iput-object p2, p0, Lrs1;->x:Landroid/util/Size;

    .line 204
    .line 205
    new-instance p1, Ljava/lang/Object;

    .line 206
    .line 207
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 208
    .line 209
    .line 210
    iput-object p1, p0, Lrs1;->y:Ljava/lang/Object;

    .line 211
    .line 212
    return-void
.end method


# virtual methods
.method public final B(Lqf;Lqf;)Lqf;
    .locals 1

    .line 1
    iget-object p2, p0, Lrs1;->x:Landroid/util/Size;

    .line 2
    .line 3
    invoke-virtual {p0, p2}, Lrs1;->K(Landroid/util/Size;)Lhk2;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Lhk2;->b()Llk2;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    invoke-static {v0}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-virtual {p0, v0}, Lk23;->H(Ljava/util/List;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {p1}, Lqf;->b()Ljy2;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    iput-object p2, p0, Ljy2;->W:Ljava/lang/Object;

    .line 23
    .line 24
    invoke-virtual {p0}, Ljy2;->b()Lqf;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    return-object p0
.end method

.method public final C()V
    .locals 3

    .line 1
    iget-object v0, p0, Lrs1;->z:Lik2;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {v0}, Lik2;->b()V

    .line 6
    .line 7
    .line 8
    :cond_0
    const/4 v0, 0x0

    .line 9
    iput-object v0, p0, Lrs1;->z:Lik2;

    .line 10
    .line 11
    iget-object v1, p0, Lrs1;->y:Ljava/lang/Object;

    .line 12
    .line 13
    monitor-enter v1

    .line 14
    :try_start_0
    iget-object v2, p0, Lrs1;->A:Lvd1;

    .line 15
    .line 16
    if-eqz v2, :cond_1

    .line 17
    .line 18
    invoke-virtual {v2}, Lzc0;->a()V

    .line 19
    .line 20
    .line 21
    :cond_1
    iput-object v0, p0, Lrs1;->A:Lvd1;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 22
    .line 23
    monitor-exit v1

    .line 24
    return-void

    .line 25
    :catchall_0
    move-exception p0

    .line 26
    monitor-exit v1

    .line 27
    throw p0
.end method

.method public final J(Landroid/util/Size;)Lvd1;
    .locals 4

    .line 1
    new-instance v0, Landroid/graphics/SurfaceTexture;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Landroid/graphics/SurfaceTexture;-><init>(I)V

    .line 5
    .line 6
    .line 7
    invoke-virtual {p1}, Landroid/util/Size;->getWidth()I

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    invoke-virtual {p1}, Landroid/util/Size;->getHeight()I

    .line 12
    .line 13
    .line 14
    move-result v2

    .line 15
    invoke-virtual {v0, v1, v2}, Landroid/graphics/SurfaceTexture;->setDefaultBufferSize(II)V

    .line 16
    .line 17
    .line 18
    new-instance v1, Landroid/view/Surface;

    .line 19
    .line 20
    invoke-direct {v1, v0}, Landroid/view/Surface;-><init>(Landroid/graphics/SurfaceTexture;)V

    .line 21
    .line 22
    .line 23
    iget-object v2, p0, Lrs1;->A:Lvd1;

    .line 24
    .line 25
    if-eqz v2, :cond_0

    .line 26
    .line 27
    invoke-virtual {v2}, Lzc0;->a()V

    .line 28
    .line 29
    .line 30
    :cond_0
    new-instance v2, Lvd1;

    .line 31
    .line 32
    iget-object v3, p0, Lk23;->i:Lm33;

    .line 33
    .line 34
    invoke-interface {v3}, Lpc1;->q()I

    .line 35
    .line 36
    .line 37
    move-result v3

    .line 38
    invoke-direct {v2, v1, p1, v3}, Lvd1;-><init>(Landroid/view/Surface;Landroid/util/Size;I)V

    .line 39
    .line 40
    .line 41
    iput-object v2, p0, Lrs1;->A:Lvd1;

    .line 42
    .line 43
    iget-object p0, v2, Lzc0;->e:Lfn;

    .line 44
    .line 45
    invoke-static {p0}, Lxf2;->f(Lom1;)Lom1;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    new-instance p1, Lpl0;

    .line 50
    .line 51
    const/16 v3, 0x17

    .line 52
    .line 53
    invoke-direct {p1, v1, v0, v3}, Lpl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 54
    .line 55
    .line 56
    invoke-static {}, Lif0;->a()Lif0;

    .line 57
    .line 58
    .line 59
    move-result-object v0

    .line 60
    invoke-interface {p0, p1, v0}, Lom1;->a(Ljava/lang/Runnable;Ljava/util/concurrent/Executor;)V

    .line 61
    .line 62
    .line 63
    return-object v2
.end method

.method public final K(Landroid/util/Size;)Lhk2;
    .locals 4

    .line 1
    iget-object v0, p0, Lrs1;->y:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    invoke-virtual {p0, p1}, Lrs1;->J(Landroid/util/Size;)Lvd1;

    .line 5
    .line 6
    .line 7
    move-result-object v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 8
    monitor-exit v0

    .line 9
    iget-object v0, p0, Lrs1;->z:Lik2;

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    invoke-virtual {v0}, Lik2;->b()V

    .line 14
    .line 15
    .line 16
    :cond_0
    new-instance v0, Lik2;

    .line 17
    .line 18
    new-instance v2, Ldb1;

    .line 19
    .line 20
    const/4 v3, 0x1

    .line 21
    invoke-direct {v2, p0, p1, v3}, Ldb1;-><init>(Lk23;Ljava/lang/Object;B)V

    .line 22
    .line 23
    .line 24
    invoke-direct {v0, v2}, Lik2;-><init>(Ljk2;)V

    .line 25
    .line 26
    .line 27
    iput-object v0, p0, Lrs1;->z:Lik2;

    .line 28
    .line 29
    new-instance p0, Lqs1;

    .line 30
    .line 31
    invoke-direct {p0}, Lqs1;-><init>()V

    .line 32
    .line 33
    .line 34
    invoke-static {p0, p1}, Lhk2;->c(Lm33;Landroid/util/Size;)Lhk2;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    iget-object p1, p0, Lgk2;->b:Lhx;

    .line 39
    .line 40
    iput v3, p1, Lhx;->X:I

    .line 41
    .line 42
    sget-object p1, Lzi0;->d:Lzi0;

    .line 43
    .line 44
    const/4 v2, 0x0

    .line 45
    const/4 v3, -0x1

    .line 46
    invoke-virtual {p0, v1, p1, v2, v3}, Lhk2;->a(Lzc0;Lzi0;Ljava/lang/String;I)V

    .line 47
    .line 48
    .line 49
    iput-object v0, p0, Lgk2;->f:Lik2;

    .line 50
    .line 51
    return-object p0

    .line 52
    :catchall_0
    move-exception p0

    .line 53
    monitor-exit v0

    .line 54
    throw p0
.end method

.method public final h(ZLp33;)Lm33;
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lrs1;->v:Lxt;

    .line 5
    .line 6
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    iget-object p0, p0, Lrs1;->w:Lkg0;

    .line 10
    .line 11
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    new-instance p0, Lqs1;

    .line 15
    .line 16
    invoke-direct {p0}, Lqs1;-><init>()V

    .line 17
    .line 18
    .line 19
    return-object p0
.end method

.method public final o(Lb50;)Ll33;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p1, Lfw1;

    .line 5
    .line 6
    iget-object v0, p0, Lrs1;->v:Lxt;

    .line 7
    .line 8
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    iget-object p0, p0, Lrs1;->w:Lkg0;

    .line 12
    .line 13
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 17
    .line 18
    .line 19
    return-object p1
.end method
