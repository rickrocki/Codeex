.class public abstract Lk23;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public a:Z

.field public final b:Ljava/util/HashSet;

.field public final c:Ljava/lang/Object;

.field public final d:Ljava/lang/Object;

.field public e:I

.field public f:Lm33;

.field public g:Lm33;

.field public h:Ljava/util/HashSet;

.field public i:Lm33;

.field public j:Lqf;

.field public k:Lqf;

.field public l:Lm33;

.field public m:Landroid/graphics/Rect;

.field public n:Landroid/graphics/Matrix;

.field public o:Lgt;

.field public p:Lgt;

.field public q:Ljava/lang/String;

.field public r:Lig2;

.field public final s:Lri2;

.field public t:Llk2;

.field public u:Llk2;


# direct methods
.method public constructor <init>(Lm33;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput-boolean v0, p0, Lk23;->a:Z

    .line 6
    .line 7
    new-instance v0, Ljava/util/HashSet;

    .line 8
    .line 9
    invoke-direct {v0}, Ljava/util/HashSet;-><init>()V

    .line 10
    .line 11
    .line 12
    iput-object v0, p0, Lk23;->b:Ljava/util/HashSet;

    .line 13
    .line 14
    new-instance v0, Ljava/lang/Object;

    .line 15
    .line 16
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 17
    .line 18
    .line 19
    iput-object v0, p0, Lk23;->c:Ljava/lang/Object;

    .line 20
    .line 21
    new-instance v0, Ljava/lang/Object;

    .line 22
    .line 23
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 24
    .line 25
    .line 26
    iput-object v0, p0, Lk23;->d:Ljava/lang/Object;

    .line 27
    .line 28
    const/4 v0, 0x2

    .line 29
    iput v0, p0, Lk23;->e:I

    .line 30
    .line 31
    new-instance v0, Landroid/graphics/Matrix;

    .line 32
    .line 33
    invoke-direct {v0}, Landroid/graphics/Matrix;-><init>()V

    .line 34
    .line 35
    .line 36
    iput-object v0, p0, Lk23;->n:Landroid/graphics/Matrix;

    .line 37
    .line 38
    const/4 v0, 0x0

    .line 39
    iput-object v0, p0, Lk23;->r:Lig2;

    .line 40
    .line 41
    new-instance v0, Lri2;

    .line 42
    .line 43
    invoke-direct {v0, p0}, Lri2;-><init>(Ljava/lang/Object;)V

    .line 44
    .line 45
    .line 46
    iput-object v0, p0, Lk23;->s:Lri2;

    .line 47
    .line 48
    invoke-static {}, Llk2;->a()Llk2;

    .line 49
    .line 50
    .line 51
    move-result-object v0

    .line 52
    iput-object v0, p0, Lk23;->t:Llk2;

    .line 53
    .line 54
    invoke-static {}, Llk2;->a()Llk2;

    .line 55
    .line 56
    .line 57
    move-result-object v0

    .line 58
    iput-object v0, p0, Lk23;->u:Llk2;

    .line 59
    .line 60
    iput-object p1, p0, Lk23;->g:Lm33;

    .line 61
    .line 62
    iput-object p1, p0, Lk23;->i:Lm33;

    .line 63
    .line 64
    return-void
.end method


# virtual methods
.method public A(Lyp;)Lqf;
    .locals 0

    .line 1
    iget-object p0, p0, Lk23;->j:Lqf;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Lqf;->b()Ljy2;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    iput-object p1, p0, Ljy2;->b0:Ljava/lang/Object;

    .line 10
    .line 11
    invoke-virtual {p0}, Ljy2;->b()Lqf;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0

    .line 16
    :cond_0
    const-string p0, "Attempt to update the implementation options for a use case without attached stream specifications."

    .line 17
    .line 18
    invoke-static {p0}, Lyt2;->e(Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    const/4 p0, 0x0

    .line 22
    return-object p0
.end method

.method public abstract B(Lqf;Lqf;)Lqf;
.end method

.method public abstract C()V
.end method

.method public D(Landroid/graphics/Matrix;)V
    .locals 1

    .line 1
    new-instance v0, Landroid/graphics/Matrix;

    .line 2
    .line 3
    invoke-direct {v0, p1}, Landroid/graphics/Matrix;-><init>(Landroid/graphics/Matrix;)V

    .line 4
    .line 5
    .line 6
    iput-object v0, p0, Lk23;->n:Landroid/graphics/Matrix;

    .line 7
    .line 8
    return-void
.end method

.method public final E(I)Z
    .locals 7

    .line 1
    iget-object v0, p0, Lk23;->i:Lm33;

    .line 2
    .line 3
    check-cast v0, Lrc1;

    .line 4
    .line 5
    const/4 v1, -0x1

    .line 6
    invoke-interface {v0, v1}, Lrc1;->E(I)I

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-eq v0, v1, :cond_0

    .line 11
    .line 12
    if-ne v0, p1, :cond_0

    .line 13
    .line 14
    const/4 p0, 0x0

    .line 15
    return p0

    .line 16
    :cond_0
    iget-object v0, p0, Lk23;->g:Lm33;

    .line 17
    .line 18
    invoke-virtual {p0, v0}, Lk23;->o(Lb50;)Ll33;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    invoke-interface {v0}, Ll33;->h()Lm33;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    check-cast v2, Lrc1;

    .line 27
    .line 28
    invoke-interface {v2, v1}, Lrc1;->E(I)I

    .line 29
    .line 30
    .line 31
    move-result v3

    .line 32
    if-eq v3, v1, :cond_1

    .line 33
    .line 34
    if-eq v3, p1, :cond_2

    .line 35
    .line 36
    :cond_1
    move-object v4, v0

    .line 37
    check-cast v4, Lgb1;

    .line 38
    .line 39
    iget-byte v5, v4, Lgb1;->W:B

    .line 40
    .line 41
    packed-switch v5, :pswitch_data_0

    .line 42
    .line 43
    .line 44
    iget-object v4, v4, Lgb1;->X:Lcu1;

    .line 45
    .line 46
    sget-object v5, Lrc1;->r:Lce;

    .line 47
    .line 48
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 49
    .line 50
    .line 51
    move-result-object v6

    .line 52
    invoke-virtual {v4, v5, v6}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 53
    .line 54
    .line 55
    goto :goto_0

    .line 56
    :pswitch_0
    iget-object v4, v4, Lgb1;->X:Lcu1;

    .line 57
    .line 58
    sget-object v5, Lrc1;->r:Lce;

    .line 59
    .line 60
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 61
    .line 62
    .line 63
    move-result-object v6

    .line 64
    invoke-virtual {v4, v5, v6}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 65
    .line 66
    .line 67
    sget-object v5, Lrc1;->s:Lce;

    .line 68
    .line 69
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 70
    .line 71
    .line 72
    move-result-object v6

    .line 73
    invoke-virtual {v4, v5, v6}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 74
    .line 75
    .line 76
    goto :goto_0

    .line 77
    :pswitch_1
    iget-object v4, v4, Lgb1;->X:Lcu1;

    .line 78
    .line 79
    sget-object v5, Lrc1;->r:Lce;

    .line 80
    .line 81
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 82
    .line 83
    .line 84
    move-result-object v6

    .line 85
    invoke-virtual {v4, v5, v6}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 86
    .line 87
    .line 88
    goto :goto_0

    .line 89
    :pswitch_2
    iget-object v4, v4, Lgb1;->X:Lcu1;

    .line 90
    .line 91
    sget-object v5, Lrc1;->r:Lce;

    .line 92
    .line 93
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 94
    .line 95
    .line 96
    move-result-object v6

    .line 97
    invoke-virtual {v4, v5, v6}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 98
    .line 99
    .line 100
    :cond_2
    :goto_0
    if-eq v3, v1, :cond_3

    .line 101
    .line 102
    if-eq p1, v1, :cond_3

    .line 103
    .line 104
    if-eq v3, p1, :cond_3

    .line 105
    .line 106
    invoke-static {v3}, Lnx3;->b(I)I

    .line 107
    .line 108
    .line 109
    move-result v1

    .line 110
    invoke-static {p1}, Lnx3;->b(I)I

    .line 111
    .line 112
    .line 113
    move-result p1

    .line 114
    sub-int/2addr p1, v1

    .line 115
    invoke-static {p1}, Ljava/lang/Math;->abs(I)I

    .line 116
    .line 117
    .line 118
    move-result p1

    .line 119
    rem-int/lit16 p1, p1, 0xb4

    .line 120
    .line 121
    const/16 v1, 0x5a

    .line 122
    .line 123
    if-ne p1, v1, :cond_3

    .line 124
    .line 125
    const/4 p1, 0x0

    .line 126
    sget-object v1, Lrc1;->u:Lce;

    .line 127
    .line 128
    invoke-interface {v2, v1, p1}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 129
    .line 130
    .line 131
    move-result-object p1

    .line 132
    check-cast p1, Landroid/util/Size;

    .line 133
    .line 134
    if-eqz p1, :cond_3

    .line 135
    .line 136
    move-object v1, v0

    .line 137
    check-cast v1, Lgb1;

    .line 138
    .line 139
    new-instance v2, Landroid/util/Size;

    .line 140
    .line 141
    invoke-virtual {p1}, Landroid/util/Size;->getHeight()I

    .line 142
    .line 143
    .line 144
    move-result v3

    .line 145
    invoke-virtual {p1}, Landroid/util/Size;->getWidth()I

    .line 146
    .line 147
    .line 148
    move-result p1

    .line 149
    invoke-direct {v2, v3, p1}, Landroid/util/Size;-><init>(II)V

    .line 150
    .line 151
    .line 152
    iget-byte p1, v1, Lgb1;->W:B

    .line 153
    .line 154
    packed-switch p1, :pswitch_data_1

    .line 155
    .line 156
    .line 157
    new-instance p0, Ljava/lang/UnsupportedOperationException;

    .line 158
    .line 159
    const-string p1, "setTargetResolution is not supported."

    .line 160
    .line 161
    invoke-direct {p0, p1}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;)V

    .line 162
    .line 163
    .line 164
    throw p0

    .line 165
    :pswitch_3
    iget-object p1, v1, Lgb1;->X:Lcu1;

    .line 166
    .line 167
    sget-object v1, Lrc1;->u:Lce;

    .line 168
    .line 169
    invoke-virtual {p1, v1, v2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 170
    .line 171
    .line 172
    goto :goto_1

    .line 173
    :pswitch_4
    iget-object p1, v1, Lgb1;->X:Lcu1;

    .line 174
    .line 175
    sget-object v1, Lrc1;->u:Lce;

    .line 176
    .line 177
    invoke-virtual {p1, v1, v2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 178
    .line 179
    .line 180
    goto :goto_1

    .line 181
    :pswitch_5
    iget-object p1, v1, Lgb1;->X:Lcu1;

    .line 182
    .line 183
    sget-object v1, Lrc1;->u:Lce;

    .line 184
    .line 185
    invoke-virtual {p1, v1, v2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 186
    .line 187
    .line 188
    :cond_3
    :goto_1
    invoke-interface {v0}, Ll33;->h()Lm33;

    .line 189
    .line 190
    .line 191
    move-result-object p1

    .line 192
    iput-object p1, p0, Lk23;->g:Lm33;

    .line 193
    .line 194
    invoke-virtual {p0}, Lk23;->e()Lgt;

    .line 195
    .line 196
    .line 197
    move-result-object p1

    .line 198
    if-nez p1, :cond_4

    .line 199
    .line 200
    iget-object p1, p0, Lk23;->g:Lm33;

    .line 201
    .line 202
    iput-object p1, p0, Lk23;->i:Lm33;

    .line 203
    .line 204
    goto :goto_2

    .line 205
    :cond_4
    invoke-interface {p1}, Lgt;->s()Ldt;

    .line 206
    .line 207
    .line 208
    move-result-object p1

    .line 209
    iget-object v0, p0, Lk23;->f:Lm33;

    .line 210
    .line 211
    iget-object v1, p0, Lk23;->l:Lm33;

    .line 212
    .line 213
    invoke-virtual {p0, p1, v0, v1}, Lk23;->r(Ldt;Lm33;Lm33;)Lm33;

    .line 214
    .line 215
    .line 216
    move-result-object p1

    .line 217
    iput-object p1, p0, Lk23;->i:Lm33;

    .line 218
    .line 219
    :goto_2
    const/4 p0, 0x1

    .line 220
    return p0

    .line 221
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch

    .line 222
    .line 223
    .line 224
    .line 225
    .line 226
    .line 227
    .line 228
    .line 229
    .line 230
    .line 231
    :pswitch_data_1
    .packed-switch 0x0
        :pswitch_5
        :pswitch_4
        :pswitch_3
    .end packed-switch
.end method

.method public F(Landroid/graphics/Rect;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lk23;->m:Landroid/graphics/Rect;

    .line 2
    .line 3
    return-void
.end method

.method public final G(Lgt;)V
    .locals 4

    .line 1
    invoke-virtual {p0}, Lk23;->C()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lk23;->c:Ljava/lang/Object;

    .line 5
    .line 6
    monitor-enter v0

    .line 7
    :try_start_0
    iget-object v1, p0, Lk23;->o:Lgt;

    .line 8
    .line 9
    const/4 v2, 0x0

    .line 10
    if-ne p1, v1, :cond_0

    .line 11
    .line 12
    iget-object v3, p0, Lk23;->b:Ljava/util/HashSet;

    .line 13
    .line 14
    invoke-virtual {v3, v1}, Ljava/util/HashSet;->remove(Ljava/lang/Object;)Z

    .line 15
    .line 16
    .line 17
    iput-object v2, p0, Lk23;->o:Lgt;

    .line 18
    .line 19
    :cond_0
    iget-object v1, p0, Lk23;->p:Lgt;

    .line 20
    .line 21
    if-ne p1, v1, :cond_1

    .line 22
    .line 23
    iget-object p1, p0, Lk23;->b:Ljava/util/HashSet;

    .line 24
    .line 25
    invoke-virtual {p1, v1}, Ljava/util/HashSet;->remove(Ljava/lang/Object;)Z

    .line 26
    .line 27
    .line 28
    iput-object v2, p0, Lk23;->p:Lgt;

    .line 29
    .line 30
    :cond_1
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 31
    iget-object p1, p0, Lk23;->d:Ljava/lang/Object;

    .line 32
    .line 33
    monitor-enter p1

    .line 34
    :try_start_1
    iget-object v0, p0, Lk23;->r:Lig2;

    .line 35
    .line 36
    if-eqz v0, :cond_2

    .line 37
    .line 38
    iget-object v1, p0, Lk23;->s:Lri2;

    .line 39
    .line 40
    invoke-virtual {v0, v1}, Lig2;->b(Lri2;)V

    .line 41
    .line 42
    .line 43
    :cond_2
    monitor-exit p1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 44
    iput-object v2, p0, Lk23;->j:Lqf;

    .line 45
    .line 46
    iput-object v2, p0, Lk23;->k:Lqf;

    .line 47
    .line 48
    iput-object v2, p0, Lk23;->m:Landroid/graphics/Rect;

    .line 49
    .line 50
    iget-object p1, p0, Lk23;->g:Lm33;

    .line 51
    .line 52
    iput-object p1, p0, Lk23;->i:Lm33;

    .line 53
    .line 54
    iput-object v2, p0, Lk23;->f:Lm33;

    .line 55
    .line 56
    iput-object v2, p0, Lk23;->l:Lm33;

    .line 57
    .line 58
    return-void

    .line 59
    :goto_0
    :try_start_2
    monitor-exit p1
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 60
    throw p0

    .line 61
    :catchall_0
    move-exception p0

    .line 62
    goto :goto_0

    .line 63
    :goto_1
    :try_start_3
    monitor-exit v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 64
    throw p0

    .line 65
    :catchall_1
    move-exception p0

    .line 66
    goto :goto_1
.end method

.method public final H(Ljava/util/List;)V
    .locals 3

    .line 1
    invoke-interface {p1}, Ljava/util/List;->isEmpty()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_3

    .line 6
    .line 7
    const/4 v0, 0x0

    .line 8
    invoke-interface {p1, v0}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    check-cast v0, Llk2;

    .line 13
    .line 14
    iput-object v0, p0, Lk23;->t:Llk2;

    .line 15
    .line 16
    invoke-interface {p1}, Ljava/util/List;->size()I

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    const/4 v1, 0x1

    .line 21
    if-le v0, v1, :cond_0

    .line 22
    .line 23
    invoke-interface {p1, v1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    check-cast v0, Llk2;

    .line 28
    .line 29
    iput-object v0, p0, Lk23;->u:Llk2;

    .line 30
    .line 31
    :cond_0
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 32
    .line 33
    .line 34
    move-result-object p1

    .line 35
    :cond_1
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 36
    .line 37
    .line 38
    move-result v0

    .line 39
    if-eqz v0, :cond_3

    .line 40
    .line 41
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object v0

    .line 45
    check-cast v0, Llk2;

    .line 46
    .line 47
    invoke-virtual {v0}, Llk2;->b()Ljava/util/List;

    .line 48
    .line 49
    .line 50
    move-result-object v0

    .line 51
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 52
    .line 53
    .line 54
    move-result-object v0

    .line 55
    :cond_2
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 56
    .line 57
    .line 58
    move-result v1

    .line 59
    if-eqz v1, :cond_1

    .line 60
    .line 61
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    move-result-object v1

    .line 65
    check-cast v1, Lzc0;

    .line 66
    .line 67
    iget-object v2, v1, Lzc0;->j:Ljava/lang/Class;

    .line 68
    .line 69
    if-nez v2, :cond_2

    .line 70
    .line 71
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 72
    .line 73
    .line 74
    move-result-object v2

    .line 75
    iput-object v2, v1, Lzc0;->j:Ljava/lang/Class;

    .line 76
    .line 77
    goto :goto_0

    .line 78
    :cond_3
    return-void
.end method

.method public final I(Lqf;Lqf;)V
    .locals 0

    .line 1
    invoke-virtual {p0, p1, p2}, Lk23;->B(Lqf;Lqf;)Lqf;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    iput-object p1, p0, Lk23;->j:Lqf;

    .line 6
    .line 7
    iput-object p2, p0, Lk23;->k:Lqf;

    .line 8
    .line 9
    return-void
.end method

.method public final a(Lhk2;Lqf;)V
    .locals 4

    .line 1
    sget-object v0, Lqf;->h:Landroid/util/Range;

    .line 2
    .line 3
    iget-object v1, p2, Lqf;->e:Landroid/util/Range;

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Landroid/util/Range;->equals(Ljava/lang/Object;)Z

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    if-nez v1, :cond_0

    .line 10
    .line 11
    iget-object p0, p2, Lqf;->e:Landroid/util/Range;

    .line 12
    .line 13
    iget-object p1, p1, Lgk2;->b:Lhx;

    .line 14
    .line 15
    sget-object p2, Lix;->h:Lce;

    .line 16
    .line 17
    invoke-virtual {p1, p2, p0}, Lhx;->d(Lce;Ljava/lang/Object;)V

    .line 18
    .line 19
    .line 20
    return-void

    .line 21
    :cond_0
    iget-object p2, p0, Lk23;->c:Ljava/lang/Object;

    .line 22
    .line 23
    monitor-enter p2

    .line 24
    :try_start_0
    iget-object p0, p0, Lk23;->o:Lgt;

    .line 25
    .line 26
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    invoke-interface {p0}, Lgt;->s()Ldt;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    invoke-interface {p0}, Ldt;->t0()Lf82;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    const-class v1, Landroidx/camera/core/internal/compat/quirk/AeFpsRangeQuirk;

    .line 38
    .line 39
    invoke-virtual {p0, v1}, Lf82;->c(Ljava/lang/Class;)Ljava/util/ArrayList;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 44
    .line 45
    .line 46
    move-result v1

    .line 47
    const/4 v2, 0x0

    .line 48
    const/4 v3, 0x1

    .line 49
    if-le v1, v3, :cond_1

    .line 50
    .line 51
    move v3, v2

    .line 52
    :cond_1
    const-string v1, "There should not have more than one AeFpsRangeQuirk."

    .line 53
    .line 54
    invoke-static {v1, v3}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 55
    .line 56
    .line 57
    invoke-virtual {p0}, Ljava/util/ArrayList;->isEmpty()Z

    .line 58
    .line 59
    .line 60
    move-result v1

    .line 61
    if-nez v1, :cond_3

    .line 62
    .line 63
    invoke-virtual {p0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    check-cast p0, Landroidx/camera/core/internal/compat/quirk/AeFpsRangeQuirk;

    .line 68
    .line 69
    check-cast p0, Landroidx/camera/camera2/compat/quirk/AeFpsRangeLegacyQuirk;

    .line 70
    .line 71
    iget-object p0, p0, Landroidx/camera/camera2/compat/quirk/AeFpsRangeLegacyQuirk;->a:Lxt2;

    .line 72
    .line 73
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 74
    .line 75
    .line 76
    move-result-object p0

    .line 77
    check-cast p0, Landroid/util/Range;

    .line 78
    .line 79
    if-eqz p0, :cond_2

    .line 80
    .line 81
    move-object v0, p0

    .line 82
    :cond_2
    iget-object p0, p1, Lgk2;->b:Lhx;

    .line 83
    .line 84
    sget-object p1, Lix;->h:Lce;

    .line 85
    .line 86
    invoke-virtual {p0, p1, v0}, Lhx;->d(Lce;Ljava/lang/Object;)V

    .line 87
    .line 88
    .line 89
    :cond_3
    monitor-exit p2

    .line 90
    return-void

    .line 91
    :goto_0
    monitor-exit p2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 92
    throw p0

    .line 93
    :catchall_0
    move-exception p0

    .line 94
    goto :goto_0
.end method

.method public final b(Lgt;Lgt;Lm33;Lm33;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lk23;->c:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iput-object p1, p0, Lk23;->o:Lgt;

    .line 5
    .line 6
    iput-object p2, p0, Lk23;->p:Lgt;

    .line 7
    .line 8
    iget-object v1, p0, Lk23;->b:Ljava/util/HashSet;

    .line 9
    .line 10
    invoke-virtual {v1, p1}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 11
    .line 12
    .line 13
    if-eqz p2, :cond_0

    .line 14
    .line 15
    iget-object v1, p0, Lk23;->b:Ljava/util/HashSet;

    .line 16
    .line 17
    invoke-virtual {v1, p2}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    :cond_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 21
    iput-object p3, p0, Lk23;->f:Lm33;

    .line 22
    .line 23
    iput-object p4, p0, Lk23;->l:Lm33;

    .line 24
    .line 25
    invoke-interface {p1}, Lgt;->s()Ldt;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    iget-object p2, p0, Lk23;->f:Lm33;

    .line 30
    .line 31
    iget-object p3, p0, Lk23;->l:Lm33;

    .line 32
    .line 33
    invoke-virtual {p0, p1, p2, p3}, Lk23;->r(Ldt;Lm33;Lm33;)Lm33;

    .line 34
    .line 35
    .line 36
    move-result-object p1

    .line 37
    iput-object p1, p0, Lk23;->i:Lm33;

    .line 38
    .line 39
    iget-object p1, p0, Lk23;->d:Ljava/lang/Object;

    .line 40
    .line 41
    monitor-enter p1

    .line 42
    :try_start_1
    iget-object p2, p0, Lk23;->r:Lig2;

    .line 43
    .line 44
    if-eqz p2, :cond_1

    .line 45
    .line 46
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 47
    .line 48
    .line 49
    move-result-object p3

    .line 50
    iget-object p4, p0, Lk23;->s:Lri2;

    .line 51
    .line 52
    invoke-virtual {p2, p4, p3}, Lig2;->a(Lri2;Ljava/util/concurrent/ScheduledExecutorService;)V

    .line 53
    .line 54
    .line 55
    :cond_1
    monitor-exit p1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 56
    invoke-virtual {p0}, Lk23;->u()V

    .line 57
    .line 58
    .line 59
    return-void

    .line 60
    :goto_0
    :try_start_2
    monitor-exit p1
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 61
    throw p0

    .line 62
    :catchall_0
    move-exception p0

    .line 63
    goto :goto_0

    .line 64
    :goto_1
    :try_start_3
    monitor-exit v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 65
    throw p0

    .line 66
    :catchall_1
    move-exception p0

    .line 67
    goto :goto_1
.end method

.method public final c()I
    .locals 2

    .line 1
    iget-object p0, p0, Lk23;->i:Lm33;

    .line 2
    .line 3
    check-cast p0, Lrc1;

    .line 4
    .line 5
    sget-object v0, Lrc1;->s:Lce;

    .line 6
    .line 7
    const/4 v1, -0x1

    .line 8
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    invoke-interface {p0, v0, v1}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Ljava/lang/Integer;

    .line 17
    .line 18
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    return p0
.end method

.method public final d()Landroid/util/Size;
    .locals 0

    .line 1
    iget-object p0, p0, Lk23;->j:Lqf;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    iget-object p0, p0, Lqf;->a:Landroid/util/Size;

    .line 6
    .line 7
    return-object p0

    .line 8
    :cond_0
    const/4 p0, 0x0

    .line 9
    return-object p0
.end method

.method public final e()Lgt;
    .locals 1

    .line 1
    iget-object v0, p0, Lk23;->c:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object p0, p0, Lk23;->o:Lgt;

    .line 5
    .line 6
    monitor-exit v0

    .line 7
    return-object p0

    .line 8
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 9
    throw p0

    .line 10
    :catchall_0
    move-exception p0

    .line 11
    goto :goto_0
.end method

.method public final f()Lpr;
    .locals 1

    .line 1
    iget-object v0, p0, Lk23;->c:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object p0, p0, Lk23;->o:Lgt;

    .line 5
    .line 6
    if-nez p0, :cond_0

    .line 7
    .line 8
    sget-object p0, Lpr;->a:Lor;

    .line 9
    .line 10
    monitor-exit v0

    .line 11
    return-object p0

    .line 12
    :cond_0
    invoke-interface {p0}, Lgt;->i()Lpr;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    monitor-exit v0

    .line 17
    return-object p0

    .line 18
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 19
    throw p0

    .line 20
    :catchall_0
    move-exception p0

    .line 21
    goto :goto_0
.end method

.method public final g()Ljava/lang/String;
    .locals 3

    .line 1
    invoke-virtual {p0}, Lk23;->e()Lgt;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    new-instance v1, Ljava/lang/StringBuilder;

    .line 6
    .line 7
    const-string v2, "No camera attached to use case: "

    .line 8
    .line 9
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 13
    .line 14
    .line 15
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    invoke-static {v0, p0}, Lsv3;->d(Ljava/lang/Object;Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    invoke-interface {v0}, Lgt;->s()Ldt;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    invoke-interface {p0}, Ldt;->r()Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    return-object p0
.end method

.method public abstract h(ZLp33;)Lm33;
.end method

.method public final i()Ljava/lang/String;
    .locals 3

    .line 1
    iget-object v0, p0, Lk23;->i:Lm33;

    .line 2
    .line 3
    new-instance v1, Ljava/lang/StringBuilder;

    .line 4
    .line 5
    const-string v2, "<UnknownUseCase-"

    .line 6
    .line 7
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    const-string p0, ">"

    .line 18
    .line 19
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 20
    .line 21
    .line 22
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    sget-object v1, Lxu2;->B:Lce;

    .line 27
    .line 28
    invoke-interface {v0, v1, p0}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    check-cast p0, Ljava/lang/String;

    .line 33
    .line 34
    invoke-static {p0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    return-object p0
.end method

.method public final j(Lgt;Z)I
    .locals 2

    .line 1
    invoke-interface {p1}, Lgt;->s()Ldt;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    iget-object p0, p0, Lk23;->i:Lm33;

    .line 6
    .line 7
    check-cast p0, Lrc1;

    .line 8
    .line 9
    const/4 v1, 0x0

    .line 10
    invoke-interface {p0, v1}, Lrc1;->E(I)I

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    invoke-interface {v0, p0}, Lzs;->d0(I)I

    .line 15
    .line 16
    .line 17
    move-result p0

    .line 18
    invoke-interface {p1}, Lgt;->q()Z

    .line 19
    .line 20
    .line 21
    move-result p1

    .line 22
    if-nez p1, :cond_0

    .line 23
    .line 24
    if-eqz p2, :cond_0

    .line 25
    .line 26
    neg-int p0, p0

    .line 27
    invoke-static {p0}, Lwy2;->k(I)I

    .line 28
    .line 29
    .line 30
    move-result p0

    .line 31
    :cond_0
    return p0
.end method

.method public k()Lnu0;
    .locals 6

    .line 1
    invoke-virtual {p0}, Lk23;->e()Lgt;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {p0}, Lk23;->d()Landroid/util/Size;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    if-eqz v0, :cond_1

    .line 10
    .line 11
    if-eqz v1, :cond_1

    .line 12
    .line 13
    iget-object v2, p0, Lk23;->m:Landroid/graphics/Rect;

    .line 14
    .line 15
    const/4 v3, 0x0

    .line 16
    if-nez v2, :cond_0

    .line 17
    .line 18
    new-instance v2, Landroid/graphics/Rect;

    .line 19
    .line 20
    invoke-virtual {v1}, Landroid/util/Size;->getWidth()I

    .line 21
    .line 22
    .line 23
    move-result v4

    .line 24
    invoke-virtual {v1}, Landroid/util/Size;->getHeight()I

    .line 25
    .line 26
    .line 27
    move-result v5

    .line 28
    invoke-direct {v2, v3, v3, v4, v5}, Landroid/graphics/Rect;-><init>(IIII)V

    .line 29
    .line 30
    .line 31
    :cond_0
    invoke-virtual {p0, v0, v3}, Lk23;->j(Lgt;Z)I

    .line 32
    .line 33
    .line 34
    move-result p0

    .line 35
    new-instance v0, Lnu0;

    .line 36
    .line 37
    invoke-direct {v0, p0, v2, v1}, Lnu0;-><init>(ILandroid/graphics/Rect;Landroid/util/Size;)V

    .line 38
    .line 39
    .line 40
    return-object v0

    .line 41
    :cond_1
    const/4 p0, 0x0

    .line 42
    return-object p0
.end method

.method public final l()Lgt;
    .locals 1

    .line 1
    iget-object v0, p0, Lk23;->c:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object p0, p0, Lk23;->p:Lgt;

    .line 5
    .line 6
    monitor-exit v0

    .line 7
    return-object p0

    .line 8
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 9
    throw p0

    .line 10
    :catchall_0
    move-exception p0

    .line 11
    goto :goto_0
.end method

.method public m(Ldt;)Ljava/util/Set;
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return-object p0
.end method

.method public n()Ljava/util/Set;
    .locals 0

    .line 1
    sget-object p0, Ljava/util/Collections;->EMPTY_SET:Ljava/util/Set;

    .line 2
    .line 3
    return-object p0
.end method

.method public o(Lb50;)Ll33;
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
    const/4 v0, 0x0

    .line 8
    invoke-direct {p0, p1, v0}, Lgb1;-><init>(Lcu1;B)V

    .line 9
    .line 10
    .line 11
    return-object p0
.end method

.method public p()Z
    .locals 0

    .line 1
    instance-of p0, p0, Ljb1;

    .line 2
    .line 3
    return p0
.end method

.method public final q(Lgt;)Z
    .locals 3

    .line 1
    iget-object p0, p0, Lk23;->i:Lm33;

    .line 2
    .line 3
    check-cast p0, Lrc1;

    .line 4
    .line 5
    sget-object v0, Lrc1;->t:Lce;

    .line 6
    .line 7
    const/4 v1, -0x1

    .line 8
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 9
    .line 10
    .line 11
    move-result-object v2

    .line 12
    invoke-interface {p0, v0, v2}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Ljava/lang/Integer;

    .line 17
    .line 18
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 19
    .line 20
    .line 21
    move-result p0

    .line 22
    const/4 v0, 0x0

    .line 23
    if-eq p0, v1, :cond_2

    .line 24
    .line 25
    if-eqz p0, :cond_2

    .line 26
    .line 27
    const/4 v1, 0x1

    .line 28
    if-eq p0, v1, :cond_1

    .line 29
    .line 30
    const/4 v1, 0x2

    .line 31
    if-ne p0, v1, :cond_0

    .line 32
    .line 33
    invoke-interface {p1}, Lgt;->e()Z

    .line 34
    .line 35
    .line 36
    move-result p0

    .line 37
    return p0

    .line 38
    :cond_0
    const-string p1, "Unknown mirrorMode: "

    .line 39
    .line 40
    invoke-static {p0, p1}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    return v0

    .line 48
    :cond_1
    return v1

    .line 49
    :cond_2
    return v0
.end method

.method public final r(Ldt;Lm33;Lm33;)Lm33;
    .locals 10

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 3
    .line 4
    .line 5
    move-result-object v1

    .line 6
    if-eqz p3, :cond_0

    .line 7
    .line 8
    invoke-static {p3}, Lcu1;->k(Lb50;)Lcu1;

    .line 9
    .line 10
    .line 11
    move-result-object p3

    .line 12
    sget-object v2, Lxu2;->B:Lce;

    .line 13
    .line 14
    invoke-virtual {p3, v2}, Lcu1;->p(Lce;)V

    .line 15
    .line 16
    .line 17
    goto :goto_0

    .line 18
    :cond_0
    invoke-static {}, Lcu1;->j()Lcu1;

    .line 19
    .line 20
    .line 21
    move-result-object p3

    .line 22
    :goto_0
    iget-object v2, p3, Li02;->W:Ljava/util/TreeMap;

    .line 23
    .line 24
    iget-object v3, p0, Lk23;->g:Lm33;

    .line 25
    .line 26
    sget-object v4, Lrc1;->q:Lce;

    .line 27
    .line 28
    invoke-interface {v3, v4}, Lab2;->h(Lce;)Z

    .line 29
    .line 30
    .line 31
    move-result v3

    .line 32
    if-nez v3, :cond_1

    .line 33
    .line 34
    iget-object v3, p0, Lk23;->g:Lm33;

    .line 35
    .line 36
    sget-object v4, Lrc1;->u:Lce;

    .line 37
    .line 38
    invoke-interface {v3, v4}, Lab2;->h(Lce;)Z

    .line 39
    .line 40
    .line 41
    move-result v3

    .line 42
    if-eqz v3, :cond_2

    .line 43
    .line 44
    :cond_1
    sget-object v3, Lrc1;->y:Lce;

    .line 45
    .line 46
    invoke-virtual {v2, v3}, Ljava/util/TreeMap;->containsKey(Ljava/lang/Object;)Z

    .line 47
    .line 48
    .line 49
    move-result v4

    .line 50
    if-eqz v4, :cond_2

    .line 51
    .line 52
    invoke-virtual {p3, v3}, Lcu1;->p(Lce;)V

    .line 53
    .line 54
    .line 55
    :cond_2
    iget-object v3, p0, Lk23;->g:Lm33;

    .line 56
    .line 57
    sget-object v4, Lrc1;->y:Lce;

    .line 58
    .line 59
    invoke-interface {v3, v4}, Lab2;->h(Lce;)Z

    .line 60
    .line 61
    .line 62
    move-result v3

    .line 63
    if-eqz v3, :cond_3

    .line 64
    .line 65
    sget-object v3, Lrc1;->w:Lce;

    .line 66
    .line 67
    invoke-virtual {v2, v3}, Ljava/util/TreeMap;->containsKey(Ljava/lang/Object;)Z

    .line 68
    .line 69
    .line 70
    move-result v5

    .line 71
    if-eqz v5, :cond_3

    .line 72
    .line 73
    iget-object v5, p0, Lk23;->g:Lm33;

    .line 74
    .line 75
    invoke-interface {v5, v4}, Lab2;->e(Lce;)Ljava/lang/Object;

    .line 76
    .line 77
    .line 78
    move-result-object v4

    .line 79
    check-cast v4, Lde2;

    .line 80
    .line 81
    iget-object v4, v4, Lde2;->b:Lee2;

    .line 82
    .line 83
    if-eqz v4, :cond_3

    .line 84
    .line 85
    invoke-virtual {p3, v3}, Lcu1;->p(Lce;)V

    .line 86
    .line 87
    .line 88
    :cond_3
    sget-object v3, Lrc1;->w:Lce;

    .line 89
    .line 90
    invoke-virtual {v2, v3}, Ljava/util/TreeMap;->containsKey(Ljava/lang/Object;)Z

    .line 91
    .line 92
    .line 93
    move-result v4

    .line 94
    if-eqz v4, :cond_4

    .line 95
    .line 96
    sget-object v4, Lm33;->J:Lce;

    .line 97
    .line 98
    invoke-virtual {v2, v4}, Ljava/util/TreeMap;->containsKey(Ljava/lang/Object;)Z

    .line 99
    .line 100
    .line 101
    move-result v5

    .line 102
    if-eqz v5, :cond_4

    .line 103
    .line 104
    invoke-virtual {p3, v4}, Li02;->e(Lce;)Ljava/lang/Object;

    .line 105
    .line 106
    .line 107
    move-result-object v4

    .line 108
    invoke-static {v4, v1}, Ljava/util/Objects;->equals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 109
    .line 110
    .line 111
    move-result v4

    .line 112
    if-eqz v4, :cond_4

    .line 113
    .line 114
    invoke-virtual {p3, v3}, Lcu1;->p(Lce;)V

    .line 115
    .line 116
    .line 117
    :cond_4
    iget-object v3, p0, Lk23;->g:Lm33;

    .line 118
    .line 119
    invoke-interface {v3}, Lab2;->c()Ljava/util/Set;

    .line 120
    .line 121
    .line 122
    move-result-object v3

    .line 123
    invoke-interface {v3}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 124
    .line 125
    .line 126
    move-result-object v3

    .line 127
    :goto_1
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 128
    .line 129
    .line 130
    move-result v4

    .line 131
    if-eqz v4, :cond_5

    .line 132
    .line 133
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 134
    .line 135
    .line 136
    move-result-object v4

    .line 137
    check-cast v4, Lce;

    .line 138
    .line 139
    iget-object v5, p0, Lk23;->g:Lm33;

    .line 140
    .line 141
    invoke-static {p3, p3, v5, v4}, Lb50;->s(Lcu1;Lb50;Lb50;Lce;)V

    .line 142
    .line 143
    .line 144
    goto :goto_1

    .line 145
    :cond_5
    if-eqz p2, :cond_7

    .line 146
    .line 147
    invoke-interface {p2}, Lab2;->c()Ljava/util/Set;

    .line 148
    .line 149
    .line 150
    move-result-object v3

    .line 151
    invoke-interface {v3}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 152
    .line 153
    .line 154
    move-result-object v3

    .line 155
    :cond_6
    :goto_2
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 156
    .line 157
    .line 158
    move-result v4

    .line 159
    if-eqz v4, :cond_7

    .line 160
    .line 161
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 162
    .line 163
    .line 164
    move-result-object v4

    .line 165
    check-cast v4, Lce;

    .line 166
    .line 167
    iget-object v5, v4, Lce;->a:Ljava/lang/String;

    .line 168
    .line 169
    sget-object v6, Lxu2;->B:Lce;

    .line 170
    .line 171
    iget-object v6, v6, Lce;->a:Ljava/lang/String;

    .line 172
    .line 173
    invoke-virtual {v5, v6}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 174
    .line 175
    .line 176
    move-result v5

    .line 177
    if-nez v5, :cond_6

    .line 178
    .line 179
    invoke-static {p3, p3, p2, v4}, Lb50;->s(Lcu1;Lb50;Lb50;Lce;)V

    .line 180
    .line 181
    .line 182
    goto :goto_2

    .line 183
    :cond_7
    sget-object p2, Lrc1;->u:Lce;

    .line 184
    .line 185
    invoke-virtual {v2, p2}, Ljava/util/TreeMap;->containsKey(Ljava/lang/Object;)Z

    .line 186
    .line 187
    .line 188
    move-result p2

    .line 189
    if-eqz p2, :cond_8

    .line 190
    .line 191
    sget-object p2, Lrc1;->q:Lce;

    .line 192
    .line 193
    invoke-virtual {v2, p2}, Ljava/util/TreeMap;->containsKey(Ljava/lang/Object;)Z

    .line 194
    .line 195
    .line 196
    move-result v3

    .line 197
    if-eqz v3, :cond_8

    .line 198
    .line 199
    invoke-virtual {p3, p2}, Lcu1;->p(Lce;)V

    .line 200
    .line 201
    .line 202
    :cond_8
    sget-object p2, Lrc1;->y:Lce;

    .line 203
    .line 204
    invoke-virtual {v2, p2}, Ljava/util/TreeMap;->containsKey(Ljava/lang/Object;)Z

    .line 205
    .line 206
    .line 207
    move-result v2

    .line 208
    if-eqz v2, :cond_9

    .line 209
    .line 210
    invoke-virtual {p3, p2}, Li02;->e(Lce;)Ljava/lang/Object;

    .line 211
    .line 212
    .line 213
    move-result-object p2

    .line 214
    check-cast p2, Lde2;

    .line 215
    .line 216
    iget-boolean p2, p2, Lde2;->d:Z

    .line 217
    .line 218
    if-eqz p2, :cond_9

    .line 219
    .line 220
    sget-object p2, Lm33;->N:Lce;

    .line 221
    .line 222
    sget-object v2, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 223
    .line 224
    invoke-virtual {p3, p2, v2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 225
    .line 226
    .line 227
    :cond_9
    const/4 p2, 0x2

    .line 228
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 229
    .line 230
    .line 231
    move-result-object v2

    .line 232
    const/4 v3, 0x0

    .line 233
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 234
    .line 235
    .line 236
    move-result-object v3

    .line 237
    new-instance v4, Ljava/lang/StringBuilder;

    .line 238
    .line 239
    const-string v5, "applyFeaturesToConfig: mFeatureGroup = "

    .line 240
    .line 241
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 242
    .line 243
    .line 244
    iget-object v5, p0, Lk23;->h:Ljava/util/HashSet;

    .line 245
    .line 246
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 247
    .line 248
    .line 249
    const-string v5, ", this = "

    .line 250
    .line 251
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 252
    .line 253
    .line 254
    invoke-virtual {v4, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 255
    .line 256
    .line 257
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 258
    .line 259
    .line 260
    move-result-object v4

    .line 261
    const-string v5, "UseCase"

    .line 262
    .line 263
    invoke-static {v5, v4}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 264
    .line 265
    .line 266
    iget-object v4, p0, Lk23;->h:Ljava/util/HashSet;

    .line 267
    .line 268
    if-eqz v4, :cond_13

    .line 269
    .line 270
    sget v5, Lcj0;->c:I

    .line 271
    .line 272
    sget-object v5, Lqf;->h:Landroid/util/Range;

    .line 273
    .line 274
    sget-object v6, Lf63;->c:Le63;

    .line 275
    .line 276
    invoke-virtual {v4}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 277
    .line 278
    .line 279
    move-result-object v4

    .line 280
    sget-object v7, Lzi0;->d:Lzi0;

    .line 281
    .line 282
    :cond_a
    :goto_3
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 283
    .line 284
    .line 285
    move-result v8

    .line 286
    if-eqz v8, :cond_d

    .line 287
    .line 288
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 289
    .line 290
    .line 291
    move-result-object v8

    .line 292
    check-cast v8, Lq21;

    .line 293
    .line 294
    instance-of v9, v8, Lcj0;

    .line 295
    .line 296
    if-eqz v9, :cond_b

    .line 297
    .line 298
    check-cast v8, Lcj0;

    .line 299
    .line 300
    iget-object v7, v8, Lcj0;->a:Lzi0;

    .line 301
    .line 302
    goto :goto_3

    .line 303
    :cond_b
    instance-of v9, v8, Lxv0;

    .line 304
    .line 305
    if-eqz v9, :cond_c

    .line 306
    .line 307
    check-cast v8, Lxv0;

    .line 308
    .line 309
    new-instance v5, Landroid/util/Range;

    .line 310
    .line 311
    iget-byte v9, v8, Lxv0;->a:B

    .line 312
    .line 313
    invoke-static {v9}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 314
    .line 315
    .line 316
    move-result-object v9

    .line 317
    iget-byte v8, v8, Lxv0;->b:B

    .line 318
    .line 319
    invoke-static {v8}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 320
    .line 321
    .line 322
    move-result-object v8

    .line 323
    invoke-direct {v5, v9, v8}, Landroid/util/Range;-><init>(Ljava/lang/Comparable;Ljava/lang/Comparable;)V

    .line 324
    .line 325
    .line 326
    goto :goto_3

    .line 327
    :cond_c
    instance-of v9, v8, Lf63;

    .line 328
    .line 329
    if-eqz v9, :cond_a

    .line 330
    .line 331
    check-cast v8, Lf63;

    .line 332
    .line 333
    iget-object v6, v8, Lf63;->a:Le63;

    .line 334
    .line 335
    goto :goto_3

    .line 336
    :cond_d
    instance-of v4, p0, Ls42;

    .line 337
    .line 338
    if-nez v4, :cond_e

    .line 339
    .line 340
    invoke-static {p0}, Lgz3;->d(Lk23;)Z

    .line 341
    .line 342
    .line 343
    move-result v4

    .line 344
    if-eqz v4, :cond_f

    .line 345
    .line 346
    :cond_e
    sget-object v4, Lpc1;->p:Lce;

    .line 347
    .line 348
    invoke-virtual {p3, v4, v7}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 349
    .line 350
    .line 351
    :cond_f
    sget-object v4, Lm33;->K:Lce;

    .line 352
    .line 353
    invoke-virtual {p3, v4, v5}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 354
    .line 355
    .line 356
    invoke-virtual {v6}, Ljava/lang/Enum;->ordinal()I

    .line 357
    .line 358
    .line 359
    move-result v4

    .line 360
    if-eqz v4, :cond_12

    .line 361
    .line 362
    if-eq v4, v0, :cond_11

    .line 363
    .line 364
    if-eq v4, p2, :cond_10

    .line 365
    .line 366
    const/4 p2, 0x3

    .line 367
    if-ne v4, p2, :cond_13

    .line 368
    .line 369
    sget-object p2, Lm33;->Q:Lce;

    .line 370
    .line 371
    invoke-virtual {p3, p2, v2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 372
    .line 373
    .line 374
    sget-object p2, Lm33;->R:Lce;

    .line 375
    .line 376
    invoke-virtual {p3, p2, v3}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 377
    .line 378
    .line 379
    goto :goto_4

    .line 380
    :cond_10
    sget-object p2, Lm33;->Q:Lce;

    .line 381
    .line 382
    invoke-virtual {p3, p2, v3}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 383
    .line 384
    .line 385
    sget-object p2, Lm33;->R:Lce;

    .line 386
    .line 387
    invoke-virtual {p3, p2, v2}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 388
    .line 389
    .line 390
    goto :goto_4

    .line 391
    :cond_11
    sget-object p2, Lm33;->Q:Lce;

    .line 392
    .line 393
    invoke-virtual {p3, p2, v1}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 394
    .line 395
    .line 396
    sget-object p2, Lm33;->R:Lce;

    .line 397
    .line 398
    invoke-virtual {p3, p2, v1}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 399
    .line 400
    .line 401
    goto :goto_4

    .line 402
    :cond_12
    sget-object p2, Lm33;->Q:Lce;

    .line 403
    .line 404
    invoke-virtual {p3, p2, v3}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 405
    .line 406
    .line 407
    sget-object p2, Lm33;->R:Lce;

    .line 408
    .line 409
    invoke-virtual {p3, p2, v3}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 410
    .line 411
    .line 412
    :cond_13
    :goto_4
    invoke-virtual {p0, p3}, Lk23;->o(Lb50;)Ll33;

    .line 413
    .line 414
    .line 415
    move-result-object p2

    .line 416
    invoke-virtual {p0, p1, p2}, Lk23;->w(Ldt;Ll33;)Lm33;

    .line 417
    .line 418
    .line 419
    move-result-object p0

    .line 420
    return-object p0
.end method

.method public final s()V
    .locals 2

    .line 1
    iget-object v0, p0, Lk23;->b:Ljava/util/HashSet;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 8
    .line 9
    .line 10
    move-result v1

    .line 11
    if-eqz v1, :cond_0

    .line 12
    .line 13
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    check-cast v1, Lj23;

    .line 18
    .line 19
    invoke-interface {v1, p0}, Lj23;->d(Lk23;)V

    .line 20
    .line 21
    .line 22
    goto :goto_0

    .line 23
    :cond_0
    return-void
.end method

.method public final t()V
    .locals 3

    .line 1
    iget v0, p0, Lk23;->e:I

    .line 2
    .line 3
    invoke-static {v0}, Lc70;->w(I)I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    iget-object v1, p0, Lk23;->b:Ljava/util/HashSet;

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    const/4 v2, 0x1

    .line 12
    if-ne v0, v2, :cond_1

    .line 13
    .line 14
    invoke-virtual {v1}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    if-eqz v1, :cond_1

    .line 23
    .line 24
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    check-cast v1, Lj23;

    .line 29
    .line 30
    invoke-interface {v1, p0}, Lj23;->t(Lk23;)V

    .line 31
    .line 32
    .line 33
    goto :goto_0

    .line 34
    :cond_0
    invoke-virtual {v1}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 35
    .line 36
    .line 37
    move-result-object v0

    .line 38
    :goto_1
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 39
    .line 40
    .line 41
    move-result v1

    .line 42
    if-eqz v1, :cond_1

    .line 43
    .line 44
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object v1

    .line 48
    check-cast v1, Lj23;

    .line 49
    .line 50
    invoke-interface {v1, p0}, Lj23;->g(Lk23;)V

    .line 51
    .line 52
    .line 53
    goto :goto_1

    .line 54
    :cond_1
    return-void
.end method

.method public u()V
    .locals 0

    .line 1
    return-void
.end method

.method public v()V
    .locals 0

    .line 1
    return-void
.end method

.method public w(Ldt;Ll33;)Lm33;
    .locals 0

    .line 1
    invoke-interface {p2}, Ll33;->h()Lm33;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public x(I)V
    .locals 0

    .line 1
    invoke-virtual {p0, p1}, Lk23;->E(I)Z

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public y()V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-boolean v0, p0, Lk23;->a:Z

    .line 3
    .line 4
    return-void
.end method

.method public z()V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-boolean v0, p0, Lk23;->a:Z

    .line 3
    .line 4
    return-void
.end method
