.class public final Ls42;
.super Lk23;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final C:Lq42;

.field public static final D:Ljava/util/concurrent/ScheduledExecutorService;


# instance fields
.field public A:Lct2;

.field public B:Lik2;

.field public v:Lr42;

.field public w:Ljava/util/concurrent/ScheduledExecutorService;

.field public x:Lhk2;

.field public y:Lvd1;

.field public z:Lts2;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lq42;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Ls42;->C:Lq42;

    .line 7
    .line 8
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    sput-object v0, Ls42;->D:Ljava/util/concurrent/ScheduledExecutorService;

    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final A(Lyp;)Lqf;
    .locals 3

    .line 1
    iget-object v0, p0, Ls42;->x:Lhk2;

    .line 2
    .line 3
    iget-object v0, v0, Lgk2;->b:Lhx;

    .line 4
    .line 5
    invoke-virtual {v0, p1}, Lhx;->e(Lb50;)V

    .line 6
    .line 7
    .line 8
    iget-object v0, p0, Ls42;->x:Lhk2;

    .line 9
    .line 10
    invoke-virtual {v0}, Lhk2;->b()Llk2;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    filled-new-array {v0}, [Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    new-instance v1, Ljava/util/ArrayList;

    .line 19
    .line 20
    const/4 v2, 0x1

    .line 21
    invoke-direct {v1, v2}, Ljava/util/ArrayList;-><init>(I)V

    .line 22
    .line 23
    .line 24
    const/4 v2, 0x0

    .line 25
    aget-object v0, v0, v2

    .line 26
    .line 27
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 31
    .line 32
    .line 33
    invoke-static {v1}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 34
    .line 35
    .line 36
    move-result-object v0

    .line 37
    invoke-virtual {p0, v0}, Lk23;->H(Ljava/util/List;)V

    .line 38
    .line 39
    .line 40
    iget-object p0, p0, Lk23;->j:Lqf;

    .line 41
    .line 42
    invoke-virtual {p0}, Lqf;->b()Ljy2;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    iput-object p1, p0, Ljy2;->b0:Ljava/lang/Object;

    .line 47
    .line 48
    invoke-virtual {p0}, Ljy2;->b()Lqf;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0
.end method

.method public final B(Lqf;Lqf;)Lqf;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "onSuggestedStreamSpecUpdated: primaryStreamSpec = "

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 9
    .line 10
    .line 11
    const-string v1, ", secondaryStreamSpec "

    .line 12
    .line 13
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 14
    .line 15
    .line 16
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object p2

    .line 23
    const-string v0, "Preview"

    .line 24
    .line 25
    invoke-static {v0, p2}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    iget-object p2, p0, Lk23;->i:Lm33;

    .line 29
    .line 30
    check-cast p2, Lu42;

    .line 31
    .line 32
    invoke-virtual {p0, p2, p1}, Ls42;->L(Lu42;Lqf;)V

    .line 33
    .line 34
    .line 35
    return-object p1
.end method

.method public final C()V
    .locals 0

    .line 1
    invoke-virtual {p0}, Ls42;->J()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public final F(Landroid/graphics/Rect;)V
    .locals 3

    .line 1
    iput-object p1, p0, Lk23;->m:Landroid/graphics/Rect;

    .line 2
    .line 3
    invoke-virtual {p0}, Lk23;->e()Lgt;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    iget-object v0, p0, Ls42;->z:Lts2;

    .line 8
    .line 9
    if-eqz p1, :cond_0

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lk23;->q(Lgt;)Z

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    invoke-virtual {p0, p1, v1}, Lk23;->j(Lgt;Z)I

    .line 18
    .line 19
    .line 20
    move-result p1

    .line 21
    invoke-virtual {p0}, Lk23;->c()I

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    new-instance v1, Lm72;

    .line 26
    .line 27
    const/4 v2, 0x2

    .line 28
    invoke-direct {v1, v0, p1, p0, v2}, Lm72;-><init>(Ljava/lang/Object;IIB)V

    .line 29
    .line 30
    .line 31
    invoke-static {v1}, Lny3;->c(Ljava/lang/Runnable;)V

    .line 32
    .line 33
    .line 34
    :cond_0
    return-void
.end method

.method public final J()V
    .locals 3

    .line 1
    iget-object v0, p0, Ls42;->B:Lik2;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    invoke-virtual {v0}, Lik2;->b()V

    .line 7
    .line 8
    .line 9
    iput-object v1, p0, Ls42;->B:Lik2;

    .line 10
    .line 11
    :cond_0
    iget-object v0, p0, Ls42;->y:Lvd1;

    .line 12
    .line 13
    if-eqz v0, :cond_1

    .line 14
    .line 15
    invoke-virtual {v0}, Lzc0;->a()V

    .line 16
    .line 17
    .line 18
    iput-object v1, p0, Ls42;->y:Lvd1;

    .line 19
    .line 20
    :cond_1
    iget-object v0, p0, Ls42;->z:Lts2;

    .line 21
    .line 22
    if-eqz v0, :cond_2

    .line 23
    .line 24
    invoke-virtual {v0}, Lts2;->c()V

    .line 25
    .line 26
    .line 27
    iput-object v1, p0, Ls42;->z:Lts2;

    .line 28
    .line 29
    :cond_2
    iget-object v0, p0, Ls42;->A:Lct2;

    .line 30
    .line 31
    if-eqz v0, :cond_3

    .line 32
    .line 33
    iget-object v2, v0, Lct2;->a:Ljava/lang/Object;

    .line 34
    .line 35
    monitor-enter v2

    .line 36
    :try_start_0
    iput-object v1, v0, Lct2;->o:Lbt2;

    .line 37
    .line 38
    iput-object v1, v0, Lct2;->p:Ljava/util/concurrent/Executor;

    .line 39
    .line 40
    monitor-exit v2

    .line 41
    goto :goto_1

    .line 42
    :goto_0
    monitor-exit v2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 43
    throw p0

    .line 44
    :catchall_0
    move-exception p0

    .line 45
    goto :goto_0

    .line 46
    :cond_3
    :goto_1
    iput-object v1, p0, Ls42;->A:Lct2;

    .line 47
    .line 48
    return-void
.end method

.method public final K(Lr42;)V
    .locals 1

    .line 1
    invoke-static {}, Lny3;->a()V

    .line 2
    .line 3
    .line 4
    if-nez p1, :cond_0

    .line 5
    .line 6
    const/4 p1, 0x0

    .line 7
    iput-object p1, p0, Ls42;->v:Lr42;

    .line 8
    .line 9
    const/4 p1, 0x2

    .line 10
    iput p1, p0, Lk23;->e:I

    .line 11
    .line 12
    invoke-virtual {p0}, Lk23;->t()V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :cond_0
    iput-object p1, p0, Ls42;->v:Lr42;

    .line 17
    .line 18
    sget-object p1, Ls42;->D:Ljava/util/concurrent/ScheduledExecutorService;

    .line 19
    .line 20
    iput-object p1, p0, Ls42;->w:Ljava/util/concurrent/ScheduledExecutorService;

    .line 21
    .line 22
    invoke-virtual {p0}, Lk23;->d()Landroid/util/Size;

    .line 23
    .line 24
    .line 25
    move-result-object p1

    .line 26
    if-eqz p1, :cond_1

    .line 27
    .line 28
    iget-object p1, p0, Lk23;->i:Lm33;

    .line 29
    .line 30
    check-cast p1, Lu42;

    .line 31
    .line 32
    iget-object v0, p0, Lk23;->j:Lqf;

    .line 33
    .line 34
    invoke-virtual {p0, p1, v0}, Ls42;->L(Lu42;Lqf;)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {p0}, Lk23;->s()V

    .line 38
    .line 39
    .line 40
    :cond_1
    const/4 p1, 0x1

    .line 41
    iput p1, p0, Lk23;->e:I

    .line 42
    .line 43
    invoke-virtual {p0}, Lk23;->t()V

    .line 44
    .line 45
    .line 46
    return-void
.end method

.method public final L(Lu42;Lqf;)V
    .locals 13

    .line 1
    move-object v3, p2

    .line 2
    invoke-static {}, Lny3;->a()V

    .line 3
    .line 4
    .line 5
    invoke-virtual {p0}, Lk23;->e()Lgt;

    .line 6
    .line 7
    .line 8
    move-result-object v10

    .line 9
    invoke-static {v10}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    invoke-virtual {p0}, Ls42;->J()V

    .line 13
    .line 14
    .line 15
    iget-object v0, p0, Ls42;->z:Lts2;

    .line 16
    .line 17
    const/4 v11, 0x0

    .line 18
    const/4 v12, 0x1

    .line 19
    if-nez v0, :cond_0

    .line 20
    .line 21
    move v0, v12

    .line 22
    goto :goto_0

    .line 23
    :cond_0
    move v0, v11

    .line 24
    :goto_0
    const/4 v1, 0x0

    .line 25
    invoke-static {v1, v0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 26
    .line 27
    .line 28
    new-instance v0, Lts2;

    .line 29
    .line 30
    iget-object v4, p0, Lk23;->n:Landroid/graphics/Matrix;

    .line 31
    .line 32
    invoke-interface {v10}, Lgt;->q()Z

    .line 33
    .line 34
    .line 35
    move-result v5

    .line 36
    iget-object v2, v3, Lqf;->a:Landroid/util/Size;

    .line 37
    .line 38
    iget-object v6, p0, Lk23;->m:Landroid/graphics/Rect;

    .line 39
    .line 40
    if-nez v6, :cond_2

    .line 41
    .line 42
    if-eqz v2, :cond_1

    .line 43
    .line 44
    new-instance v1, Landroid/graphics/Rect;

    .line 45
    .line 46
    invoke-virtual {v2}, Landroid/util/Size;->getWidth()I

    .line 47
    .line 48
    .line 49
    move-result v6

    .line 50
    invoke-virtual {v2}, Landroid/util/Size;->getHeight()I

    .line 51
    .line 52
    .line 53
    move-result v2

    .line 54
    invoke-direct {v1, v11, v11, v6, v2}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 55
    .line 56
    .line 57
    :cond_1
    move-object v6, v1

    .line 58
    :cond_2
    invoke-static {v6}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    invoke-virtual {p0, v10}, Lk23;->q(Lgt;)Z

    .line 62
    .line 63
    .line 64
    move-result v1

    .line 65
    invoke-virtual {p0, v10, v1}, Lk23;->j(Lgt;Z)I

    .line 66
    .line 67
    .line 68
    move-result v7

    .line 69
    invoke-virtual {p0}, Lk23;->c()I

    .line 70
    .line 71
    .line 72
    move-result v8

    .line 73
    invoke-interface {v10}, Lgt;->q()Z

    .line 74
    .line 75
    .line 76
    move-result v1

    .line 77
    if-eqz v1, :cond_3

    .line 78
    .line 79
    invoke-virtual {p0, v10}, Lk23;->q(Lgt;)Z

    .line 80
    .line 81
    .line 82
    move-result v1

    .line 83
    if-eqz v1, :cond_3

    .line 84
    .line 85
    move v9, v12

    .line 86
    goto :goto_1

    .line 87
    :cond_3
    move v9, v11

    .line 88
    :goto_1
    const/4 v1, 0x1

    .line 89
    const/16 v2, 0x22

    .line 90
    .line 91
    invoke-direct/range {v0 .. v9}, Lts2;-><init>(IILqf;Landroid/graphics/Matrix;ZLandroid/graphics/Rect;IIZ)V

    .line 92
    .line 93
    .line 94
    iput-object v0, p0, Ls42;->z:Lts2;

    .line 95
    .line 96
    new-instance v1, Ljw0;

    .line 97
    .line 98
    const/16 v2, 0xd

    .line 99
    .line 100
    invoke-direct {v1, p0, v2}, Ljw0;-><init>(Ljava/lang/Object;B)V

    .line 101
    .line 102
    .line 103
    invoke-virtual {v0, v1}, Lts2;->a(Ljava/lang/Runnable;)V

    .line 104
    .line 105
    .line 106
    iget-object v0, p0, Ls42;->z:Lts2;

    .line 107
    .line 108
    invoke-virtual {v0, v10, v12}, Lts2;->d(Lgt;Z)Lct2;

    .line 109
    .line 110
    .line 111
    move-result-object v0

    .line 112
    iput-object v0, p0, Ls42;->A:Lct2;

    .line 113
    .line 114
    iget-object v0, v0, Lct2;->m:Lvd1;

    .line 115
    .line 116
    iput-object v0, p0, Ls42;->y:Lvd1;

    .line 117
    .line 118
    iget-object v0, p0, Ls42;->v:Lr42;

    .line 119
    .line 120
    if-eqz v0, :cond_5

    .line 121
    .line 122
    invoke-virtual {p0}, Lk23;->e()Lgt;

    .line 123
    .line 124
    .line 125
    move-result-object v0

    .line 126
    iget-object v1, p0, Ls42;->z:Lts2;

    .line 127
    .line 128
    if-eqz v0, :cond_4

    .line 129
    .line 130
    if-eqz v1, :cond_4

    .line 131
    .line 132
    invoke-virtual {p0, v0}, Lk23;->q(Lgt;)Z

    .line 133
    .line 134
    .line 135
    move-result v2

    .line 136
    invoke-virtual {p0, v0, v2}, Lk23;->j(Lgt;Z)I

    .line 137
    .line 138
    .line 139
    move-result v0

    .line 140
    invoke-virtual {p0}, Lk23;->c()I

    .line 141
    .line 142
    .line 143
    move-result v2

    .line 144
    new-instance v4, Lm72;

    .line 145
    .line 146
    const/4 v5, 0x2

    .line 147
    invoke-direct {v4, v1, v0, v2, v5}, Lm72;-><init>(Ljava/lang/Object;IIB)V

    .line 148
    .line 149
    .line 150
    invoke-static {v4}, Lny3;->c(Ljava/lang/Runnable;)V

    .line 151
    .line 152
    .line 153
    :cond_4
    iget-object v0, p0, Ls42;->v:Lr42;

    .line 154
    .line 155
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 156
    .line 157
    .line 158
    iget-object v1, p0, Ls42;->A:Lct2;

    .line 159
    .line 160
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 161
    .line 162
    .line 163
    iget-object v2, p0, Ls42;->w:Ljava/util/concurrent/ScheduledExecutorService;

    .line 164
    .line 165
    new-instance v4, Lpl0;

    .line 166
    .line 167
    const/16 v5, 0x1b

    .line 168
    .line 169
    invoke-direct {v4, v0, v1, v5}, Lpl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 170
    .line 171
    .line 172
    invoke-interface {v2, v4}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 173
    .line 174
    .line 175
    :cond_5
    iget-object v0, v3, Lqf;->a:Landroid/util/Size;

    .line 176
    .line 177
    invoke-static {p1, v0}, Lhk2;->c(Lm33;Landroid/util/Size;)Lhk2;

    .line 178
    .line 179
    .line 180
    move-result-object v0

    .line 181
    iget-object v2, v0, Lgk2;->b:Lhx;

    .line 182
    .line 183
    iget v4, v3, Lqf;->d:I

    .line 184
    .line 185
    iput v4, v0, Lgk2;->h:I

    .line 186
    .line 187
    invoke-virtual {p0, v0, p2}, Lk23;->a(Lhk2;Lqf;)V

    .line 188
    .line 189
    .line 190
    invoke-interface {p1}, Lm33;->B()I

    .line 191
    .line 192
    .line 193
    move-result v1

    .line 194
    if-eqz v1, :cond_6

    .line 195
    .line 196
    if-eqz v1, :cond_6

    .line 197
    .line 198
    sget-object v4, Lm33;->Q:Lce;

    .line 199
    .line 200
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 201
    .line 202
    .line 203
    move-result-object v1

    .line 204
    invoke-virtual {v2, v4, v1}, Lhx;->d(Lce;Ljava/lang/Object;)V

    .line 205
    .line 206
    .line 207
    :cond_6
    iget-object v1, v3, Lqf;->f:Lyp;

    .line 208
    .line 209
    if-eqz v1, :cond_7

    .line 210
    .line 211
    invoke-virtual {v2, v1}, Lhx;->e(Lb50;)V

    .line 212
    .line 213
    .line 214
    :cond_7
    iget-object v1, p0, Ls42;->v:Lr42;

    .line 215
    .line 216
    if-eqz v1, :cond_8

    .line 217
    .line 218
    iget-object v1, p0, Ls42;->y:Lvd1;

    .line 219
    .line 220
    iget-object v2, v3, Lqf;->c:Lzi0;

    .line 221
    .line 222
    iget-object v3, p0, Lk23;->q:Ljava/lang/String;

    .line 223
    .line 224
    iget-object v4, p0, Lk23;->i:Lm33;

    .line 225
    .line 226
    check-cast v4, Lrc1;

    .line 227
    .line 228
    sget-object v5, Lrc1;->t:Lce;

    .line 229
    .line 230
    const/4 v6, -0x1

    .line 231
    invoke-static {v6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 232
    .line 233
    .line 234
    move-result-object v6

    .line 235
    invoke-interface {v4, v5, v6}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 236
    .line 237
    .line 238
    move-result-object v4

    .line 239
    check-cast v4, Ljava/lang/Integer;

    .line 240
    .line 241
    invoke-virtual {v4}, Ljava/lang/Integer;->intValue()I

    .line 242
    .line 243
    .line 244
    move-result v4

    .line 245
    invoke-virtual {v0, v1, v2, v3, v4}, Lhk2;->a(Lzc0;Lzi0;Ljava/lang/String;I)V

    .line 246
    .line 247
    .line 248
    :cond_8
    iget-object v1, p0, Ls42;->B:Lik2;

    .line 249
    .line 250
    if-eqz v1, :cond_9

    .line 251
    .line 252
    invoke-virtual {v1}, Lik2;->b()V

    .line 253
    .line 254
    .line 255
    :cond_9
    new-instance v1, Lik2;

    .line 256
    .line 257
    new-instance v2, Lrb1;

    .line 258
    .line 259
    invoke-direct {v2, p0, v12}, Lrb1;-><init>(Ljava/lang/Object;B)V

    .line 260
    .line 261
    .line 262
    invoke-direct {v1, v2}, Lik2;-><init>(Ljk2;)V

    .line 263
    .line 264
    .line 265
    iput-object v1, p0, Ls42;->B:Lik2;

    .line 266
    .line 267
    iput-object v1, v0, Lgk2;->f:Lik2;

    .line 268
    .line 269
    iput-object v0, p0, Ls42;->x:Lhk2;

    .line 270
    .line 271
    invoke-virtual {v0}, Lhk2;->b()Llk2;

    .line 272
    .line 273
    .line 274
    move-result-object v0

    .line 275
    filled-new-array {v0}, [Ljava/lang/Object;

    .line 276
    .line 277
    .line 278
    move-result-object v0

    .line 279
    new-instance v1, Ljava/util/ArrayList;

    .line 280
    .line 281
    invoke-direct {v1, v12}, Ljava/util/ArrayList;-><init>(I)V

    .line 282
    .line 283
    .line 284
    aget-object v0, v0, v11

    .line 285
    .line 286
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 287
    .line 288
    .line 289
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 290
    .line 291
    .line 292
    invoke-static {v1}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 293
    .line 294
    .line 295
    move-result-object v0

    .line 296
    invoke-virtual {p0, v0}, Lk23;->H(Ljava/util/List;)V

    .line 297
    .line 298
    .line 299
    return-void
.end method

.method public final h(ZLp33;)Lm33;
    .locals 3

    .line 1
    sget-object v0, Ls42;->C:Lq42;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    sget-object v0, Lq42;->a:Lu42;

    .line 7
    .line 8
    invoke-interface {v0}, Lm33;->w()Lo33;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    const/4 v2, 0x1

    .line 13
    invoke-interface {p2, v1, v2}, Lp33;->a(Lo33;I)Lb50;

    .line 14
    .line 15
    .line 16
    move-result-object p2

    .line 17
    if-eqz p1, :cond_0

    .line 18
    .line 19
    invoke-static {p2, v0}, Lb50;->t(Lb50;Lb50;)Li02;

    .line 20
    .line 21
    .line 22
    move-result-object p2

    .line 23
    :cond_0
    if-nez p2, :cond_1

    .line 24
    .line 25
    const/4 p0, 0x0

    .line 26
    return-object p0

    .line 27
    :cond_1
    invoke-virtual {p0, p2}, Ls42;->o(Lb50;)Ll33;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    check-cast p0, Lgb1;

    .line 32
    .line 33
    new-instance p1, Lu42;

    .line 34
    .line 35
    iget-object p0, p0, Lgb1;->X:Lcu1;

    .line 36
    .line 37
    invoke-static {p0}, Li02;->d(Lb50;)Li02;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    invoke-direct {p1, p0}, Lu42;-><init>(Li02;)V

    .line 42
    .line 43
    .line 44
    return-object p1
.end method

.method public final n()Ljava/util/Set;
    .locals 1

    .line 1
    new-instance p0, Ljava/util/HashSet;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/util/HashSet;-><init>()V

    .line 4
    .line 5
    .line 6
    const/4 v0, 0x1

    .line 7
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    invoke-virtual {p0, v0}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 12
    .line 13
    .line 14
    return-object p0
.end method

.method public final o(Lb50;)Ll33;
    .locals 1

    .line 1
    new-instance p0, Lgb1;

    .line 2
    .line 3
    invoke-static {p1}, Lcu1;->k(Lb50;)Lcu1;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    const/4 v0, 0x2

    .line 8
    invoke-direct {p0, p1, v0}, Lgb1;-><init>(Lcu1;B)V

    .line 9
    .line 10
    .line 11
    return-object p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 1

    .line 1
    invoke-virtual {p0}, Lk23;->i()Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const-string v0, "Preview:"

    .line 6
    .line 7
    invoke-virtual {v0, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method

.method public final w(Ldt;Ll33;)Lm33;
    .locals 1

    .line 1
    invoke-interface {p2}, Lgp0;->b()Lcu1;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    sget-object p1, Lpc1;->n:Lce;

    .line 6
    .line 7
    const/16 v0, 0x22

    .line 8
    .line 9
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-virtual {p0, p1, v0}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 14
    .line 15
    .line 16
    invoke-interface {p2}, Ll33;->h()Lm33;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0
.end method
