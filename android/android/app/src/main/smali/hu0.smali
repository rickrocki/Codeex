.class public final Lhu0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lp23;
.implements Lr33;


# instance fields
.field public final W:Lxt;

.field public final X:Lps1;

.field public final Y:Loo2;

.field public final Z:Ly33;

.field public final a0:Lbd3;

.field public b0:Lv23;

.field public c0:Landroid/util/Rational;

.field public final d0:Ljava/lang/Integer;

.field public final e0:Ljava/lang/Integer;

.field public final f0:Ljava/lang/Integer;

.field public final g0:Ljava/util/ArrayList;

.field public final h0:Ljava/util/ArrayList;

.field public i0:Lp30;

.field public j0:Lp30;

.field public k0:Lgo2;

.field public l0:Lgo2;

.field public m0:Lad0;


# direct methods
.method public constructor <init>(Lxt;Lps1;Loo2;Ly33;Lbd3;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lhu0;->W:Lxt;

    .line 14
    .line 15
    iput-object p2, p0, Lhu0;->X:Lps1;

    .line 16
    .line 17
    iput-object p3, p0, Lhu0;->Y:Loo2;

    .line 18
    .line 19
    iput-object p4, p0, Lhu0;->Z:Ly33;

    .line 20
    .line 21
    iput-object p5, p0, Lhu0;->a0:Lbd3;

    .line 22
    .line 23
    iget-object p1, p1, Lxt;->b:Lot;

    .line 24
    .line 25
    sget-object p2, Landroid/hardware/camera2/CameraCharacteristics;->CONTROL_MAX_REGIONS_AF:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 26
    .line 27
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 28
    .line 29
    .line 30
    const/4 p3, 0x0

    .line 31
    invoke-static {p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 32
    .line 33
    .line 34
    move-result-object p4

    .line 35
    check-cast p1, Lio;

    .line 36
    .line 37
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    invoke-virtual {p1, p2}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object p2

    .line 44
    if-nez p2, :cond_0

    .line 45
    .line 46
    move-object p2, p4

    .line 47
    :cond_0
    check-cast p2, Ljava/lang/Integer;

    .line 48
    .line 49
    iput-object p2, p0, Lhu0;->d0:Ljava/lang/Integer;

    .line 50
    .line 51
    sget-object p2, Landroid/hardware/camera2/CameraCharacteristics;->CONTROL_MAX_REGIONS_AE:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 52
    .line 53
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 54
    .line 55
    .line 56
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 57
    .line 58
    .line 59
    invoke-virtual {p1, p2}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    move-result-object p2

    .line 63
    if-nez p2, :cond_1

    .line 64
    .line 65
    move-object p2, p4

    .line 66
    :cond_1
    check-cast p2, Ljava/lang/Integer;

    .line 67
    .line 68
    iput-object p2, p0, Lhu0;->e0:Ljava/lang/Integer;

    .line 69
    .line 70
    sget-object p2, Landroid/hardware/camera2/CameraCharacteristics;->CONTROL_MAX_REGIONS_AWB:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 71
    .line 72
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 73
    .line 74
    .line 75
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 76
    .line 77
    .line 78
    invoke-virtual {p1, p2}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 79
    .line 80
    .line 81
    move-result-object p2

    .line 82
    if-eqz p2, :cond_2

    .line 83
    .line 84
    move-object p4, p2

    .line 85
    :cond_2
    check-cast p4, Ljava/lang/Integer;

    .line 86
    .line 87
    iput-object p4, p0, Lhu0;->f0:Ljava/lang/Integer;

    .line 88
    .line 89
    sget-object p2, Landroid/hardware/camera2/CameraCharacteristics;->CONTROL_AE_AVAILABLE_MODES:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 90
    .line 91
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 92
    .line 93
    .line 94
    invoke-virtual {p1, p2}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 95
    .line 96
    .line 97
    move-result-object p1

    .line 98
    check-cast p1, [I

    .line 99
    .line 100
    const/4 p2, 0x0

    .line 101
    if-eqz p1, :cond_3

    .line 102
    .line 103
    new-instance p4, Ljava/util/ArrayList;

    .line 104
    .line 105
    array-length p5, p1

    .line 106
    invoke-direct {p4, p5}, Ljava/util/ArrayList;-><init>(I)V

    .line 107
    .line 108
    .line 109
    array-length p5, p1

    .line 110
    move v0, p3

    .line 111
    :goto_0
    if-ge v0, p5, :cond_4

    .line 112
    .line 113
    aget v1, p1, v0

    .line 114
    .line 115
    sget-object v2, Lb4;->b:Ljava/util/List;

    .line 116
    .line 117
    invoke-static {v1}, Lwj3;->b(I)Lb4;

    .line 118
    .line 119
    .line 120
    move-result-object v1

    .line 121
    invoke-virtual {p4, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 122
    .line 123
    .line 124
    add-int/lit8 v0, v0, 0x1

    .line 125
    .line 126
    goto :goto_0

    .line 127
    :cond_3
    move-object p4, p2

    .line 128
    :cond_4
    iput-object p4, p0, Lhu0;->g0:Ljava/util/ArrayList;

    .line 129
    .line 130
    iget-object p1, p0, Lhu0;->W:Lxt;

    .line 131
    .line 132
    iget-object p1, p1, Lxt;->b:Lot;

    .line 133
    .line 134
    sget-object p4, Landroid/hardware/camera2/CameraCharacteristics;->CONTROL_AF_AVAILABLE_MODES:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 135
    .line 136
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 137
    .line 138
    .line 139
    check-cast p1, Lio;

    .line 140
    .line 141
    invoke-virtual {p1, p4}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 142
    .line 143
    .line 144
    move-result-object p1

    .line 145
    check-cast p1, [I

    .line 146
    .line 147
    if-eqz p1, :cond_8

    .line 148
    .line 149
    new-instance p4, Ljava/util/ArrayList;

    .line 150
    .line 151
    array-length p5, p1

    .line 152
    invoke-direct {p4, p5}, Ljava/util/ArrayList;-><init>(I)V

    .line 153
    .line 154
    .line 155
    array-length p5, p1

    .line 156
    :goto_1
    if-ge p3, p5, :cond_7

    .line 157
    .line 158
    aget v0, p1, p3

    .line 159
    .line 160
    sget-object v1, Lc4;->b:Ljava/util/List;

    .line 161
    .line 162
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 163
    .line 164
    .line 165
    move-result-object v1

    .line 166
    :cond_5
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 167
    .line 168
    .line 169
    move-result v2

    .line 170
    if-eqz v2, :cond_6

    .line 171
    .line 172
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 173
    .line 174
    .line 175
    move-result-object v2

    .line 176
    move-object v3, v2

    .line 177
    check-cast v3, Lc4;

    .line 178
    .line 179
    iget-byte v3, v3, Lc4;->a:B

    .line 180
    .line 181
    if-ne v3, v0, :cond_5

    .line 182
    .line 183
    goto :goto_2

    .line 184
    :cond_6
    move-object v2, p2

    .line 185
    :goto_2
    check-cast v2, Lc4;

    .line 186
    .line 187
    invoke-virtual {p4, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 188
    .line 189
    .line 190
    add-int/lit8 p3, p3, 0x1

    .line 191
    .line 192
    goto :goto_1

    .line 193
    :cond_7
    move-object p2, p4

    .line 194
    :cond_8
    iput-object p2, p0, Lhu0;->h0:Ljava/util/ArrayList;

    .line 195
    .line 196
    return-void
.end method


# virtual methods
.method public final a(Ljava/util/LinkedHashSet;)V
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-object v0, p0, Lhu0;->c0:Landroid/util/Rational;

    .line 3
    .line 4
    invoke-interface {p1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    :cond_0
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    if-eqz v0, :cond_1

    .line 13
    .line 14
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    check-cast v0, Lk23;

    .line 19
    .line 20
    instance-of v1, v0, Ls42;

    .line 21
    .line 22
    if-eqz v1, :cond_0

    .line 23
    .line 24
    check-cast v0, Ls42;

    .line 25
    .line 26
    invoke-virtual {v0}, Lk23;->d()Landroid/util/Size;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    if-eqz v0, :cond_0

    .line 31
    .line 32
    new-instance v1, Landroid/util/Rational;

    .line 33
    .line 34
    invoke-virtual {v0}, Landroid/util/Size;->getWidth()I

    .line 35
    .line 36
    .line 37
    move-result v2

    .line 38
    invoke-virtual {v0}, Landroid/util/Size;->getHeight()I

    .line 39
    .line 40
    .line 41
    move-result v0

    .line 42
    invoke-direct {v1, v2, v0}, Landroid/util/Rational;-><init>(II)V

    .line 43
    .line 44
    .line 45
    iput-object v1, p0, Lhu0;->c0:Landroid/util/Rational;

    .line 46
    .line 47
    goto :goto_0

    .line 48
    :cond_1
    return-void
.end method

.method public final b(Lv23;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lhu0;->b0:Lv23;

    .line 2
    .line 3
    return-void
.end method

.method public final c()Lp30;
    .locals 5

    .line 1
    new-instance v0, Lp30;

    .line 2
    .line 3
    invoke-direct {v0}, Lp30;-><init>()V

    .line 4
    .line 5
    .line 6
    iget-object v1, p0, Lhu0;->b0:Lv23;

    .line 7
    .line 8
    if-eqz v1, :cond_5

    .line 9
    .line 10
    iget-object v2, p0, Lhu0;->k0:Lgo2;

    .line 11
    .line 12
    const/4 v3, 0x0

    .line 13
    if-eqz v2, :cond_0

    .line 14
    .line 15
    invoke-virtual {v2, v3}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 16
    .line 17
    .line 18
    :cond_0
    iget-object v2, p0, Lhu0;->l0:Lgo2;

    .line 19
    .line 20
    if-eqz v2, :cond_1

    .line 21
    .line 22
    invoke-virtual {v2, v3}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 23
    .line 24
    .line 25
    :cond_1
    iget-object v2, p0, Lhu0;->i0:Lp30;

    .line 26
    .line 27
    if-eqz v2, :cond_2

    .line 28
    .line 29
    const-string v4, "Cancelled by cancelFocusAndMetering()"

    .line 30
    .line 31
    invoke-static {v2, v4}, Lc70;->q(Lp30;Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    :cond_2
    iget-object v2, p0, Lhu0;->m0:Lad0;

    .line 35
    .line 36
    if-eqz v2, :cond_3

    .line 37
    .line 38
    check-cast v2, Loh1;

    .line 39
    .line 40
    invoke-virtual {v2, v3}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 41
    .line 42
    .line 43
    :cond_3
    iput-object v3, p0, Lhu0;->m0:Lad0;

    .line 44
    .line 45
    iget-object v2, p0, Lhu0;->j0:Lp30;

    .line 46
    .line 47
    if-eqz v2, :cond_4

    .line 48
    .line 49
    const-string v3, "Cancelled by another cancelFocusAndMetering()"

    .line 50
    .line 51
    invoke-static {v2, v3}, Lc70;->q(Lp30;Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    :cond_4
    iput-object v0, p0, Lhu0;->j0:Lp30;

    .line 55
    .line 56
    iget-object v2, p0, Lhu0;->i0:Lp30;

    .line 57
    .line 58
    invoke-virtual {p0, v1, v2}, Lhu0;->d(Lv23;Lp30;)Lad0;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    new-instance v1, Ldp;

    .line 63
    .line 64
    const/4 v2, 0x2

    .line 65
    invoke-direct {v1, v0, v2}, Ldp;-><init>(Lp30;B)V

    .line 66
    .line 67
    .line 68
    check-cast p0, Loh1;

    .line 69
    .line 70
    invoke-virtual {p0, v1}, Loh1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;

    .line 71
    .line 72
    .line 73
    return-object v0

    .line 74
    :cond_5
    const-string p0, "Camera is not active."

    .line 75
    .line 76
    invoke-static {v0, p0}, Lc70;->q(Lp30;Ljava/lang/String;)V

    .line 77
    .line 78
    .line 79
    return-object v0
.end method

.method public final d(Lv23;Lp30;)Lad0;
    .locals 2

    .line 1
    iget-object v0, p0, Lhu0;->k0:Lgo2;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    invoke-virtual {v0, v1}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 7
    .line 8
    .line 9
    :cond_0
    iget-object v0, p0, Lhu0;->l0:Lgo2;

    .line 10
    .line 11
    if-eqz v0, :cond_1

    .line 12
    .line 13
    invoke-virtual {v0, v1}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 14
    .line 15
    .line 16
    :cond_1
    if-eqz p2, :cond_2

    .line 17
    .line 18
    const-string v0, "Cancelled by cancelFocusAndMetering()"

    .line 19
    .line 20
    invoke-static {p2, v0}, Lc70;->q(Lp30;Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    :cond_2
    iget-object p0, p0, Lhu0;->Y:Loo2;

    .line 24
    .line 25
    iget-object p2, p0, Loo2;->Z:Ljava/lang/Object;

    .line 26
    .line 27
    monitor-enter p2

    .line 28
    :try_start_0
    iput-object v1, p0, Loo2;->i0:Ljava/lang/Integer;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 29
    .line 30
    monitor-exit p2

    .line 31
    invoke-virtual {p0}, Loo2;->f()Lp30;

    .line 32
    .line 33
    .line 34
    invoke-interface {p1}, Lv23;->l()Lad0;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    return-object p0

    .line 39
    :catchall_0
    move-exception p0

    .line 40
    monitor-exit p2

    .line 41
    throw p0
.end method

.method public final e()Landroid/util/Rational;
    .locals 2

    .line 1
    iget-object v0, p0, Lhu0;->c0:Landroid/util/Rational;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    new-instance v0, Landroid/util/Rational;

    .line 6
    .line 7
    iget-object p0, p0, Lhu0;->a0:Lbd3;

    .line 8
    .line 9
    invoke-interface {p0}, Lbd3;->q()Landroid/graphics/Rect;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    invoke-virtual {v1}, Landroid/graphics/Rect;->width()I

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    invoke-interface {p0}, Lbd3;->q()Landroid/graphics/Rect;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    invoke-virtual {p0}, Landroid/graphics/Rect;->height()I

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    invoke-direct {v0, v1, p0}, Landroid/util/Rational;-><init>(II)V

    .line 26
    .line 27
    .line 28
    :cond_0
    return-object v0
.end method

.method public final reset()V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-object v0, p0, Lhu0;->c0:Landroid/util/Rational;

    .line 3
    .line 4
    invoke-virtual {p0}, Lhu0;->c()Lp30;

    .line 5
    .line 6
    .line 7
    return-void
.end method
