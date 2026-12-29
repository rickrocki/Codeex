.class public final Lm01;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Luh0;


# instance fields
.field public final a:Landroid/graphics/drawable/ColorDrawable;

.field public final b:Landroid/content/res/Resources;

.field public c:Lrg2;

.field public final d:Lbg2;

.field public final e:Lkq0;

.field public final f:Lmv0;


# direct methods
.method public constructor <init>(Ln01;)V
    .locals 8

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Landroid/graphics/drawable/ColorDrawable;

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    invoke-direct {v0, v1}, Landroid/graphics/drawable/ColorDrawable;-><init>(I)V

    .line 8
    .line 9
    .line 10
    iput-object v0, p0, Lm01;->a:Landroid/graphics/drawable/ColorDrawable;

    .line 11
    .line 12
    invoke-static {}, Lqy0;->c()V

    .line 13
    .line 14
    .line 15
    iget-object v2, p1, Ln01;->a:Landroid/content/res/Resources;

    .line 16
    .line 17
    iput-object v2, p0, Lm01;->b:Landroid/content/res/Resources;

    .line 18
    .line 19
    iget-object v2, p1, Ln01;->p:Lrg2;

    .line 20
    .line 21
    iput-object v2, p0, Lm01;->c:Lrg2;

    .line 22
    .line 23
    new-instance v2, Lmv0;

    .line 24
    .line 25
    invoke-direct {v2, v0}, Lmv0;-><init>(Landroid/graphics/drawable/Drawable;)V

    .line 26
    .line 27
    .line 28
    iput-object v2, p0, Lm01;->f:Lmv0;

    .line 29
    .line 30
    iget-object v0, p1, Ln01;->n:Ljava/util/List;

    .line 31
    .line 32
    const/4 v3, 0x1

    .line 33
    if-eqz v0, :cond_0

    .line 34
    .line 35
    invoke-interface {v0}, Ljava/util/List;->size()I

    .line 36
    .line 37
    .line 38
    move-result v0

    .line 39
    goto :goto_0

    .line 40
    :cond_0
    move v0, v3

    .line 41
    :goto_0
    if-nez v0, :cond_1

    .line 42
    .line 43
    move v0, v3

    .line 44
    :cond_1
    iget-object v4, p1, Ln01;->o:Landroid/graphics/drawable/StateListDrawable;

    .line 45
    .line 46
    if-eqz v4, :cond_2

    .line 47
    .line 48
    move v4, v3

    .line 49
    goto :goto_1

    .line 50
    :cond_2
    move v4, v1

    .line 51
    :goto_1
    add-int/2addr v0, v4

    .line 52
    add-int/lit8 v4, v0, 0x6

    .line 53
    .line 54
    new-array v4, v4, [Landroid/graphics/drawable/Drawable;

    .line 55
    .line 56
    iget-object v5, p1, Ln01;->m:Landroid/graphics/drawable/Drawable;

    .line 57
    .line 58
    const/4 v6, 0x0

    .line 59
    invoke-virtual {p0, v5, v6}, Lm01;->a(Landroid/graphics/drawable/Drawable;Lai2;)Landroid/graphics/drawable/Drawable;

    .line 60
    .line 61
    .line 62
    move-result-object v5

    .line 63
    aput-object v5, v4, v1

    .line 64
    .line 65
    iget-object v5, p1, Ln01;->d:Landroid/graphics/drawable/Drawable;

    .line 66
    .line 67
    iget-object v7, p1, Ln01;->e:Lai2;

    .line 68
    .line 69
    invoke-virtual {p0, v5, v7}, Lm01;->a(Landroid/graphics/drawable/Drawable;Lai2;)Landroid/graphics/drawable/Drawable;

    .line 70
    .line 71
    .line 72
    move-result-object v5

    .line 73
    aput-object v5, v4, v3

    .line 74
    .line 75
    iget-object v5, p1, Ln01;->l:Lai2;

    .line 76
    .line 77
    invoke-virtual {v2, v6}, Lmv0;->setColorFilter(Landroid/graphics/ColorFilter;)V

    .line 78
    .line 79
    .line 80
    invoke-static {v2, v5}, Lfc3;->e(Landroid/graphics/drawable/Drawable;Lai2;)Landroid/graphics/drawable/Drawable;

    .line 81
    .line 82
    .line 83
    move-result-object v2

    .line 84
    const/4 v5, 0x2

    .line 85
    aput-object v2, v4, v5

    .line 86
    .line 87
    iget-object v2, p1, Ln01;->j:Landroid/graphics/drawable/Drawable;

    .line 88
    .line 89
    iget-object v5, p1, Ln01;->k:Lai2;

    .line 90
    .line 91
    invoke-virtual {p0, v2, v5}, Lm01;->a(Landroid/graphics/drawable/Drawable;Lai2;)Landroid/graphics/drawable/Drawable;

    .line 92
    .line 93
    .line 94
    move-result-object v2

    .line 95
    const/4 v5, 0x3

    .line 96
    aput-object v2, v4, v5

    .line 97
    .line 98
    iget-object v2, p1, Ln01;->f:Landroid/graphics/drawable/Drawable;

    .line 99
    .line 100
    iget-object v5, p1, Ln01;->g:Lai2;

    .line 101
    .line 102
    invoke-virtual {p0, v2, v5}, Lm01;->a(Landroid/graphics/drawable/Drawable;Lai2;)Landroid/graphics/drawable/Drawable;

    .line 103
    .line 104
    .line 105
    move-result-object v2

    .line 106
    const/4 v5, 0x4

    .line 107
    aput-object v2, v4, v5

    .line 108
    .line 109
    iget-object v2, p1, Ln01;->h:Landroid/graphics/drawable/Drawable;

    .line 110
    .line 111
    iget-object v5, p1, Ln01;->i:Lai2;

    .line 112
    .line 113
    invoke-virtual {p0, v2, v5}, Lm01;->a(Landroid/graphics/drawable/Drawable;Lai2;)Landroid/graphics/drawable/Drawable;

    .line 114
    .line 115
    .line 116
    move-result-object v2

    .line 117
    const/4 v5, 0x5

    .line 118
    aput-object v2, v4, v5

    .line 119
    .line 120
    if-lez v0, :cond_5

    .line 121
    .line 122
    iget-object v0, p1, Ln01;->n:Ljava/util/List;

    .line 123
    .line 124
    if-eqz v0, :cond_3

    .line 125
    .line 126
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 127
    .line 128
    .line 129
    move-result-object v0

    .line 130
    move v2, v1

    .line 131
    :goto_2
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 132
    .line 133
    .line 134
    move-result v5

    .line 135
    if-eqz v5, :cond_4

    .line 136
    .line 137
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 138
    .line 139
    .line 140
    move-result-object v5

    .line 141
    check-cast v5, Landroid/graphics/drawable/Drawable;

    .line 142
    .line 143
    add-int/lit8 v7, v2, 0x1

    .line 144
    .line 145
    add-int/lit8 v2, v2, 0x6

    .line 146
    .line 147
    invoke-virtual {p0, v5, v6}, Lm01;->a(Landroid/graphics/drawable/Drawable;Lai2;)Landroid/graphics/drawable/Drawable;

    .line 148
    .line 149
    .line 150
    move-result-object v5

    .line 151
    aput-object v5, v4, v2

    .line 152
    .line 153
    move v2, v7

    .line 154
    goto :goto_2

    .line 155
    :cond_3
    move v2, v3

    .line 156
    :cond_4
    iget-object v0, p1, Ln01;->o:Landroid/graphics/drawable/StateListDrawable;

    .line 157
    .line 158
    if-eqz v0, :cond_5

    .line 159
    .line 160
    add-int/lit8 v2, v2, 0x6

    .line 161
    .line 162
    invoke-virtual {p0, v0, v6}, Lm01;->a(Landroid/graphics/drawable/Drawable;Lai2;)Landroid/graphics/drawable/Drawable;

    .line 163
    .line 164
    .line 165
    move-result-object v0

    .line 166
    aput-object v0, v4, v2

    .line 167
    .line 168
    :cond_5
    new-instance v0, Lkq0;

    .line 169
    .line 170
    invoke-direct {v0, v4}, Lkq0;-><init>([Landroid/graphics/drawable/Drawable;)V

    .line 171
    .line 172
    .line 173
    iput-object v0, p0, Lm01;->e:Lkq0;

    .line 174
    .line 175
    iget p1, p1, Ln01;->b:I

    .line 176
    .line 177
    iput p1, v0, Lkq0;->h0:I

    .line 178
    .line 179
    iget-byte p1, v0, Lkq0;->g0:B

    .line 180
    .line 181
    if-ne p1, v3, :cond_6

    .line 182
    .line 183
    iput-byte v1, v0, Lkq0;->g0:B

    .line 184
    .line 185
    :cond_6
    iget-object p1, p0, Lm01;->c:Lrg2;

    .line 186
    .line 187
    invoke-static {v0, p1}, Lfc3;->d(Landroid/graphics/drawable/Drawable;Lrg2;)Landroid/graphics/drawable/Drawable;

    .line 188
    .line 189
    .line 190
    move-result-object p1

    .line 191
    new-instance v0, Lbg2;

    .line 192
    .line 193
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 194
    .line 195
    .line 196
    invoke-direct {v0, p1}, Lmv0;-><init>(Landroid/graphics/drawable/Drawable;)V

    .line 197
    .line 198
    .line 199
    iput-object v6, v0, Lbg2;->W:Lta0;

    .line 200
    .line 201
    iput-object v0, p0, Lm01;->d:Lbg2;

    .line 202
    .line 203
    invoke-virtual {v0}, Lmv0;->mutate()Landroid/graphics/drawable/Drawable;

    .line 204
    .line 205
    .line 206
    invoke-virtual {p0}, Lm01;->g()V

    .line 207
    .line 208
    .line 209
    invoke-static {}, Lqy0;->c()V

    .line 210
    .line 211
    .line 212
    return-void
.end method


# virtual methods
.method public final a(Landroid/graphics/drawable/Drawable;Lai2;)Landroid/graphics/drawable/Drawable;
    .locals 1

    .line 1
    iget-object v0, p0, Lm01;->c:Lrg2;

    .line 2
    .line 3
    iget-object p0, p0, Lm01;->b:Landroid/content/res/Resources;

    .line 4
    .line 5
    invoke-static {p1, v0, p0}, Lfc3;->c(Landroid/graphics/drawable/Drawable;Lrg2;Landroid/content/res/Resources;)Landroid/graphics/drawable/Drawable;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-static {p0, p2}, Lfc3;->e(Landroid/graphics/drawable/Drawable;Lai2;)Landroid/graphics/drawable/Drawable;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public final b(I)V
    .locals 2

    .line 1
    if-ltz p1, :cond_0

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    iget-object p0, p0, Lm01;->e:Lkq0;

    .line 5
    .line 6
    iput-byte v0, p0, Lkq0;->g0:B

    .line 7
    .line 8
    iget-object v0, p0, Lkq0;->m0:[Z

    .line 9
    .line 10
    const/4 v1, 0x1

    .line 11
    aput-boolean v1, v0, p1

    .line 12
    .line 13
    invoke-virtual {p0}, Lkq0;->invalidateSelf()V

    .line 14
    .line 15
    .line 16
    :cond_0
    return-void
.end method

.method public final c()V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-virtual {p0, v0}, Lm01;->d(I)V

    .line 3
    .line 4
    .line 5
    const/4 v0, 0x2

    .line 6
    invoke-virtual {p0, v0}, Lm01;->d(I)V

    .line 7
    .line 8
    .line 9
    const/4 v0, 0x3

    .line 10
    invoke-virtual {p0, v0}, Lm01;->d(I)V

    .line 11
    .line 12
    .line 13
    const/4 v0, 0x4

    .line 14
    invoke-virtual {p0, v0}, Lm01;->d(I)V

    .line 15
    .line 16
    .line 17
    const/4 v0, 0x5

    .line 18
    invoke-virtual {p0, v0}, Lm01;->d(I)V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method public final d(I)V
    .locals 2

    .line 1
    if-ltz p1, :cond_0

    .line 2
    .line 3
    iget-object p0, p0, Lm01;->e:Lkq0;

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    iput-byte v0, p0, Lkq0;->g0:B

    .line 7
    .line 8
    iget-object v1, p0, Lkq0;->m0:[Z

    .line 9
    .line 10
    aput-boolean v0, v1, p1

    .line 11
    .line 12
    invoke-virtual {p0}, Lkq0;->invalidateSelf()V

    .line 13
    .line 14
    .line 15
    :cond_0
    return-void
.end method

.method public final e(I)Lmh0;
    .locals 5

    .line 1
    iget-object p0, p0, Lm01;->e:Lkq0;

    .line 2
    .line 3
    iget-object v0, p0, Lkq0;->Z:[Lmh0;

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    const/4 v2, 0x1

    .line 7
    if-ltz p1, :cond_0

    .line 8
    .line 9
    move v3, v2

    .line 10
    goto :goto_0

    .line 11
    :cond_0
    move v3, v1

    .line 12
    :goto_0
    const/4 v4, 0x0

    .line 13
    if-eqz v3, :cond_5

    .line 14
    .line 15
    array-length v3, v0

    .line 16
    if-ge p1, v3, :cond_1

    .line 17
    .line 18
    move v1, v2

    .line 19
    :cond_1
    if-eqz v1, :cond_4

    .line 20
    .line 21
    aget-object v1, v0, p1

    .line 22
    .line 23
    if-nez v1, :cond_2

    .line 24
    .line 25
    new-instance v1, Lqa;

    .line 26
    .line 27
    invoke-direct {v1, p0, p1}, Lqa;-><init>(Lkq0;I)V

    .line 28
    .line 29
    .line 30
    aput-object v1, v0, p1

    .line 31
    .line 32
    :cond_2
    aget-object p0, v0, p1

    .line 33
    .line 34
    invoke-interface {p0}, Lmh0;->getDrawable()Landroid/graphics/drawable/Drawable;

    .line 35
    .line 36
    .line 37
    invoke-interface {p0}, Lmh0;->getDrawable()Landroid/graphics/drawable/Drawable;

    .line 38
    .line 39
    .line 40
    move-result-object p1

    .line 41
    instance-of p1, p1, Lzh2;

    .line 42
    .line 43
    if-eqz p1, :cond_3

    .line 44
    .line 45
    invoke-interface {p0}, Lmh0;->getDrawable()Landroid/graphics/drawable/Drawable;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    check-cast p0, Lzh2;

    .line 50
    .line 51
    :cond_3
    return-object p0

    .line 52
    :cond_4
    invoke-static {}, Lp42;->a()V

    .line 53
    .line 54
    .line 55
    return-object v4

    .line 56
    :cond_5
    invoke-static {}, Lp42;->a()V

    .line 57
    .line 58
    .line 59
    return-object v4
.end method

.method public final f(I)Lzh2;
    .locals 1

    .line 1
    invoke-virtual {p0, p1}, Lm01;->e(I)Lmh0;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    instance-of p1, p0, Lzh2;

    .line 6
    .line 7
    if-eqz p1, :cond_0

    .line 8
    .line 9
    check-cast p0, Lzh2;

    .line 10
    .line 11
    return-object p0

    .line 12
    :cond_0
    sget-object p1, Lci2;->i:Lci2;

    .line 13
    .line 14
    sget-object v0, Lfc3;->a:Landroid/graphics/drawable/ColorDrawable;

    .line 15
    .line 16
    invoke-interface {p0, v0}, Lmh0;->setDrawable(Landroid/graphics/drawable/Drawable;)Landroid/graphics/drawable/Drawable;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    invoke-static {v0, p1}, Lfc3;->e(Landroid/graphics/drawable/Drawable;Lai2;)Landroid/graphics/drawable/Drawable;

    .line 21
    .line 22
    .line 23
    move-result-object p1

    .line 24
    invoke-interface {p0, p1}, Lmh0;->setDrawable(Landroid/graphics/drawable/Drawable;)Landroid/graphics/drawable/Drawable;

    .line 25
    .line 26
    .line 27
    const-string p0, "Child drawable cannot be null after wrapping"

    .line 28
    .line 29
    invoke-static {p1, p0}, Llv3;->e(Ljava/lang/Object;Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    check-cast p1, Lzh2;

    .line 33
    .line 34
    return-object p1
.end method

.method public final g()V
    .locals 3

    .line 1
    iget-object v0, p0, Lm01;->e:Lkq0;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget v1, v0, Lkq0;->n0:I

    .line 6
    .line 7
    const/4 v2, 0x1

    .line 8
    add-int/2addr v1, v2

    .line 9
    iput v1, v0, Lkq0;->n0:I

    .line 10
    .line 11
    const/4 v1, 0x0

    .line 12
    iput-byte v1, v0, Lkq0;->g0:B

    .line 13
    .line 14
    iget-object v1, v0, Lkq0;->m0:[Z

    .line 15
    .line 16
    invoke-static {v1, v2}, Ljava/util/Arrays;->fill([ZZ)V

    .line 17
    .line 18
    .line 19
    invoke-virtual {v0}, Lkq0;->invalidateSelf()V

    .line 20
    .line 21
    .line 22
    invoke-virtual {p0}, Lm01;->c()V

    .line 23
    .line 24
    .line 25
    invoke-virtual {p0, v2}, Lm01;->b(I)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {v0}, Lkq0;->b()V

    .line 29
    .line 30
    .line 31
    invoke-virtual {v0}, Lkq0;->a()V

    .line 32
    .line 33
    .line 34
    :cond_0
    return-void
.end method

.method public final h(Landroid/graphics/drawable/Drawable;FZ)V
    .locals 2

    .line 1
    iget-object v0, p0, Lm01;->c:Lrg2;

    .line 2
    .line 3
    iget-object v1, p0, Lm01;->b:Landroid/content/res/Resources;

    .line 4
    .line 5
    invoke-static {p1, v0, v1}, Lfc3;->c(Landroid/graphics/drawable/Drawable;Lrg2;Landroid/content/res/Resources;)Landroid/graphics/drawable/Drawable;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    if-eqz p1, :cond_0

    .line 10
    .line 11
    invoke-virtual {p1}, Landroid/graphics/drawable/Drawable;->mutate()Landroid/graphics/drawable/Drawable;

    .line 12
    .line 13
    .line 14
    :cond_0
    iget-object v0, p0, Lm01;->f:Lmv0;

    .line 15
    .line 16
    invoke-virtual {v0, p1}, Lmv0;->setDrawable(Landroid/graphics/drawable/Drawable;)Landroid/graphics/drawable/Drawable;

    .line 17
    .line 18
    .line 19
    iget-object p1, p0, Lm01;->e:Lkq0;

    .line 20
    .line 21
    iget v0, p1, Lkq0;->n0:I

    .line 22
    .line 23
    add-int/lit8 v0, v0, 0x1

    .line 24
    .line 25
    iput v0, p1, Lkq0;->n0:I

    .line 26
    .line 27
    invoke-virtual {p0}, Lm01;->c()V

    .line 28
    .line 29
    .line 30
    const/4 v0, 0x2

    .line 31
    invoke-virtual {p0, v0}, Lm01;->b(I)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {p0, p2}, Lm01;->i(F)V

    .line 35
    .line 36
    .line 37
    if-eqz p3, :cond_1

    .line 38
    .line 39
    invoke-virtual {p1}, Lkq0;->b()V

    .line 40
    .line 41
    .line 42
    :cond_1
    invoke-virtual {p1}, Lkq0;->a()V

    .line 43
    .line 44
    .line 45
    return-void
.end method

.method public final i(F)V
    .locals 3

    .line 1
    iget-object v0, p0, Lm01;->e:Lkq0;

    .line 2
    .line 3
    const/4 v1, 0x3

    .line 4
    invoke-virtual {v0, v1}, Lkq0;->c(I)Landroid/graphics/drawable/Drawable;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    if-nez v0, :cond_0

    .line 9
    .line 10
    return-void

    .line 11
    :cond_0
    const v2, 0x3f7fbe77    # 0.999f

    .line 12
    .line 13
    .line 14
    cmpl-float v2, p1, v2

    .line 15
    .line 16
    if-ltz v2, :cond_2

    .line 17
    .line 18
    instance-of v2, v0, Landroid/graphics/drawable/Animatable;

    .line 19
    .line 20
    if-eqz v2, :cond_1

    .line 21
    .line 22
    move-object v2, v0

    .line 23
    check-cast v2, Landroid/graphics/drawable/Animatable;

    .line 24
    .line 25
    invoke-interface {v2}, Landroid/graphics/drawable/Animatable;->stop()V

    .line 26
    .line 27
    .line 28
    :cond_1
    invoke-virtual {p0, v1}, Lm01;->d(I)V

    .line 29
    .line 30
    .line 31
    goto :goto_0

    .line 32
    :cond_2
    instance-of v2, v0, Landroid/graphics/drawable/Animatable;

    .line 33
    .line 34
    if-eqz v2, :cond_3

    .line 35
    .line 36
    move-object v2, v0

    .line 37
    check-cast v2, Landroid/graphics/drawable/Animatable;

    .line 38
    .line 39
    invoke-interface {v2}, Landroid/graphics/drawable/Animatable;->start()V

    .line 40
    .line 41
    .line 42
    :cond_3
    invoke-virtual {p0, v1}, Lm01;->b(I)V

    .line 43
    .line 44
    .line 45
    :goto_0
    const p0, 0x461c4000    # 10000.0f

    .line 46
    .line 47
    .line 48
    mul-float/2addr p1, p0

    .line 49
    invoke-static {p1}, Ljava/lang/Math;->round(F)I

    .line 50
    .line 51
    .line 52
    move-result p0

    .line 53
    invoke-virtual {v0, p0}, Landroid/graphics/drawable/Drawable;->setLevel(I)Z

    .line 54
    .line 55
    .line 56
    return-void
.end method
