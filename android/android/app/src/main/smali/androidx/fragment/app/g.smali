.class public final Landroidx/fragment/app/g;
.super Lxn2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final c:Ljava/util/ArrayList;

.field public final d:Landroidx/fragment/app/e0;

.field public final e:Landroidx/fragment/app/e0;

.field public final f:Lhx0;

.field public final g:Ljava/lang/Object;

.field public final h:Ljava/util/ArrayList;

.field public final i:Ljava/util/ArrayList;

.field public final j:Lya;

.field public final k:Ljava/util/ArrayList;

.field public final l:Ljava/util/ArrayList;

.field public final m:Lya;

.field public final n:Lya;

.field public final o:Z

.field public final p:Lax;

.field public q:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Ljava/util/ArrayList;Landroidx/fragment/app/e0;Landroidx/fragment/app/e0;Lhx0;Ljava/lang/Object;Ljava/util/ArrayList;Ljava/util/ArrayList;Lya;Ljava/util/ArrayList;Ljava/util/ArrayList;Lya;Lya;Z)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Landroidx/fragment/app/g;->c:Ljava/util/ArrayList;

    .line 5
    .line 6
    iput-object p2, p0, Landroidx/fragment/app/g;->d:Landroidx/fragment/app/e0;

    .line 7
    .line 8
    iput-object p3, p0, Landroidx/fragment/app/g;->e:Landroidx/fragment/app/e0;

    .line 9
    .line 10
    iput-object p4, p0, Landroidx/fragment/app/g;->f:Lhx0;

    .line 11
    .line 12
    iput-object p5, p0, Landroidx/fragment/app/g;->g:Ljava/lang/Object;

    .line 13
    .line 14
    iput-object p6, p0, Landroidx/fragment/app/g;->h:Ljava/util/ArrayList;

    .line 15
    .line 16
    iput-object p7, p0, Landroidx/fragment/app/g;->i:Ljava/util/ArrayList;

    .line 17
    .line 18
    iput-object p8, p0, Landroidx/fragment/app/g;->j:Lya;

    .line 19
    .line 20
    iput-object p9, p0, Landroidx/fragment/app/g;->k:Ljava/util/ArrayList;

    .line 21
    .line 22
    iput-object p10, p0, Landroidx/fragment/app/g;->l:Ljava/util/ArrayList;

    .line 23
    .line 24
    iput-object p11, p0, Landroidx/fragment/app/g;->m:Lya;

    .line 25
    .line 26
    iput-object p12, p0, Landroidx/fragment/app/g;->n:Lya;

    .line 27
    .line 28
    iput-boolean p13, p0, Landroidx/fragment/app/g;->o:Z

    .line 29
    .line 30
    new-instance p1, Lax;

    .line 31
    .line 32
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 33
    .line 34
    .line 35
    iput-object p1, p0, Landroidx/fragment/app/g;->p:Lax;

    .line 36
    .line 37
    return-void
.end method

.method public static f(Landroid/view/View;Ljava/util/ArrayList;)V
    .locals 4

    .line 1
    instance-of v0, p0, Landroid/view/ViewGroup;

    .line 2
    .line 3
    if-eqz v0, :cond_2

    .line 4
    .line 5
    move-object v0, p0

    .line 6
    check-cast v0, Landroid/view/ViewGroup;

    .line 7
    .line 8
    sget v1, Ly63;->a:I

    .line 9
    .line 10
    invoke-virtual {v0}, Landroid/view/ViewGroup;->isTransitionGroup()Z

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    if-eqz v1, :cond_0

    .line 15
    .line 16
    invoke-virtual {p1, p0}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-nez v0, :cond_3

    .line 21
    .line 22
    invoke-virtual {p1, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    :cond_0
    invoke-virtual {v0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 27
    .line 28
    .line 29
    move-result p0

    .line 30
    const/4 v1, 0x0

    .line 31
    :goto_0
    if-ge v1, p0, :cond_3

    .line 32
    .line 33
    invoke-virtual {v0, v1}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 34
    .line 35
    .line 36
    move-result-object v2

    .line 37
    invoke-virtual {v2}, Landroid/view/View;->getVisibility()I

    .line 38
    .line 39
    .line 40
    move-result v3

    .line 41
    if-nez v3, :cond_1

    .line 42
    .line 43
    invoke-static {v2, p1}, Landroidx/fragment/app/g;->f(Landroid/view/View;Ljava/util/ArrayList;)V

    .line 44
    .line 45
    .line 46
    :cond_1
    add-int/lit8 v1, v1, 0x1

    .line 47
    .line 48
    goto :goto_0

    .line 49
    :cond_2
    invoke-virtual {p1, p0}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 50
    .line 51
    .line 52
    move-result v0

    .line 53
    if-nez v0, :cond_3

    .line 54
    .line 55
    invoke-virtual {p1, p0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 56
    .line 57
    .line 58
    :cond_3
    return-void
.end method


# virtual methods
.method public final a()Z
    .locals 8

    .line 1
    iget-object v0, p0, Landroidx/fragment/app/g;->f:Lhx0;

    .line 2
    .line 3
    invoke-virtual {v0}, Lhx0;->l()Z

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    const/4 v2, 0x0

    .line 8
    if-eqz v1, :cond_2

    .line 9
    .line 10
    iget-object v1, p0, Landroidx/fragment/app/g;->c:Ljava/util/ArrayList;

    .line 11
    .line 12
    invoke-virtual {v1}, Ljava/util/ArrayList;->isEmpty()Z

    .line 13
    .line 14
    .line 15
    move-result v3

    .line 16
    if-nez v3, :cond_0

    .line 17
    .line 18
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 19
    .line 20
    .line 21
    move-result v3

    .line 22
    move v4, v2

    .line 23
    :goto_0
    if-ge v4, v3, :cond_0

    .line 24
    .line 25
    invoke-virtual {v1, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v5

    .line 29
    add-int/lit8 v4, v4, 0x1

    .line 30
    .line 31
    check-cast v5, Lqc0;

    .line 32
    .line 33
    sget v6, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 34
    .line 35
    const/16 v7, 0x22

    .line 36
    .line 37
    if-lt v6, v7, :cond_2

    .line 38
    .line 39
    iget-object v5, v5, Lqc0;->b:Ljava/lang/Object;

    .line 40
    .line 41
    if-eqz v5, :cond_2

    .line 42
    .line 43
    invoke-virtual {v0, v5}, Lhx0;->m(Ljava/lang/Object;)Z

    .line 44
    .line 45
    .line 46
    move-result v5

    .line 47
    if-eqz v5, :cond_2

    .line 48
    .line 49
    goto :goto_0

    .line 50
    :cond_0
    iget-object p0, p0, Landroidx/fragment/app/g;->g:Ljava/lang/Object;

    .line 51
    .line 52
    if-eqz p0, :cond_1

    .line 53
    .line 54
    invoke-virtual {v0, p0}, Lhx0;->m(Ljava/lang/Object;)Z

    .line 55
    .line 56
    .line 57
    move-result p0

    .line 58
    if-eqz p0, :cond_2

    .line 59
    .line 60
    :cond_1
    const/4 p0, 0x1

    .line 61
    return p0

    .line 62
    :cond_2
    return v2
.end method

.method public final b(Landroid/view/ViewGroup;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Landroidx/fragment/app/g;->p:Lax;

    .line 5
    .line 6
    invoke-virtual {p0}, Lax;->a()V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final c(Landroid/view/ViewGroup;)V
    .locals 17

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {v1}, Landroid/view/View;->isLaidOut()Z

    .line 9
    .line 10
    .line 11
    move-result v2

    .line 12
    const/4 v3, 0x0

    .line 13
    iget-object v4, v0, Landroidx/fragment/app/g;->c:Ljava/util/ArrayList;

    .line 14
    .line 15
    const-string v5, "FragmentManager"

    .line 16
    .line 17
    const/4 v6, 0x2

    .line 18
    if-nez v2, :cond_1

    .line 19
    .line 20
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 21
    .line 22
    .line 23
    move-result v2

    .line 24
    :goto_0
    if-ge v3, v2, :cond_5

    .line 25
    .line 26
    invoke-virtual {v4, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object v7

    .line 30
    add-int/lit8 v3, v3, 0x1

    .line 31
    .line 32
    check-cast v7, Lqc0;

    .line 33
    .line 34
    iget-object v8, v7, Landroidx/fragment/app/f;->a:Landroidx/fragment/app/e0;

    .line 35
    .line 36
    invoke-static {v6}, Landroidx/fragment/app/x;->K(I)Z

    .line 37
    .line 38
    .line 39
    move-result v9

    .line 40
    if-eqz v9, :cond_0

    .line 41
    .line 42
    new-instance v9, Ljava/lang/StringBuilder;

    .line 43
    .line 44
    const-string v10, "SpecialEffectsController: Container "

    .line 45
    .line 46
    invoke-direct {v9, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 47
    .line 48
    .line 49
    invoke-virtual {v9, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 50
    .line 51
    .line 52
    const-string v10, " has not been laid out. Completing operation "

    .line 53
    .line 54
    invoke-virtual {v9, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 55
    .line 56
    .line 57
    invoke-virtual {v9, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 58
    .line 59
    .line 60
    invoke-virtual {v9}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object v8

    .line 64
    invoke-static {v5, v8}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 65
    .line 66
    .line 67
    :cond_0
    iget-object v7, v7, Landroidx/fragment/app/f;->a:Landroidx/fragment/app/e0;

    .line 68
    .line 69
    invoke-virtual {v7, v0}, Landroidx/fragment/app/e0;->c(Lxn2;)V

    .line 70
    .line 71
    .line 72
    goto :goto_0

    .line 73
    :cond_1
    iget-object v2, v0, Landroidx/fragment/app/g;->q:Ljava/lang/Object;

    .line 74
    .line 75
    const-string v7, " to "

    .line 76
    .line 77
    iget-object v8, v0, Landroidx/fragment/app/g;->f:Lhx0;

    .line 78
    .line 79
    iget-object v9, v0, Landroidx/fragment/app/g;->e:Landroidx/fragment/app/e0;

    .line 80
    .line 81
    iget-object v10, v0, Landroidx/fragment/app/g;->d:Landroidx/fragment/app/e0;

    .line 82
    .line 83
    if-eqz v2, :cond_2

    .line 84
    .line 85
    invoke-virtual {v8, v2}, Lhx0;->c(Ljava/lang/Object;)V

    .line 86
    .line 87
    .line 88
    invoke-static {v6}, Landroidx/fragment/app/x;->K(I)Z

    .line 89
    .line 90
    .line 91
    move-result v0

    .line 92
    if-eqz v0, :cond_5

    .line 93
    .line 94
    new-instance v0, Ljava/lang/StringBuilder;

    .line 95
    .line 96
    const-string v1, "Ending execution of operations from "

    .line 97
    .line 98
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 99
    .line 100
    .line 101
    invoke-virtual {v0, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 102
    .line 103
    .line 104
    invoke-virtual {v0, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 105
    .line 106
    .line 107
    invoke-virtual {v0, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 108
    .line 109
    .line 110
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 111
    .line 112
    .line 113
    move-result-object v0

    .line 114
    invoke-static {v5, v0}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 115
    .line 116
    .line 117
    return-void

    .line 118
    :cond_2
    invoke-virtual {v0, v1, v9, v10}, Landroidx/fragment/app/g;->g(Landroid/view/ViewGroup;Landroidx/fragment/app/e0;Landroidx/fragment/app/e0;)Li12;

    .line 119
    .line 120
    .line 121
    move-result-object v2

    .line 122
    iget-object v11, v2, Li12;->W:Ljava/lang/Object;

    .line 123
    .line 124
    check-cast v11, Ljava/util/ArrayList;

    .line 125
    .line 126
    iget-object v2, v2, Li12;->X:Ljava/lang/Object;

    .line 127
    .line 128
    new-instance v12, Ljava/util/ArrayList;

    .line 129
    .line 130
    const/16 v13, 0xa

    .line 131
    .line 132
    invoke-static {v4, v13}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 133
    .line 134
    .line 135
    move-result v13

    .line 136
    invoke-direct {v12, v13}, Ljava/util/ArrayList;-><init>(I)V

    .line 137
    .line 138
    .line 139
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 140
    .line 141
    .line 142
    move-result v13

    .line 143
    move v14, v3

    .line 144
    :goto_1
    if-ge v14, v13, :cond_3

    .line 145
    .line 146
    invoke-virtual {v4, v14}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 147
    .line 148
    .line 149
    move-result-object v15

    .line 150
    add-int/lit8 v14, v14, 0x1

    .line 151
    .line 152
    check-cast v15, Lqc0;

    .line 153
    .line 154
    iget-object v15, v15, Landroidx/fragment/app/f;->a:Landroidx/fragment/app/e0;

    .line 155
    .line 156
    invoke-virtual {v12, v15}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 157
    .line 158
    .line 159
    goto :goto_1

    .line 160
    :cond_3
    invoke-virtual {v12}, Ljava/util/ArrayList;->size()I

    .line 161
    .line 162
    .line 163
    move-result v4

    .line 164
    :goto_2
    if-ge v3, v4, :cond_4

    .line 165
    .line 166
    invoke-virtual {v12, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 167
    .line 168
    .line 169
    move-result-object v13

    .line 170
    add-int/lit8 v3, v3, 0x1

    .line 171
    .line 172
    check-cast v13, Landroidx/fragment/app/e0;

    .line 173
    .line 174
    iget-object v14, v13, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 175
    .line 176
    new-instance v15, Lmc0;

    .line 177
    .line 178
    move/from16 v16, v6

    .line 179
    .line 180
    const/4 v6, 0x1

    .line 181
    invoke-direct {v15, v13, v0, v6}, Lmc0;-><init>(Landroidx/fragment/app/e0;Landroidx/fragment/app/g;B)V

    .line 182
    .line 183
    .line 184
    iget-object v6, v0, Landroidx/fragment/app/g;->p:Lax;

    .line 185
    .line 186
    invoke-virtual {v8, v14, v2, v6, v15}, Lhx0;->u(Landroidx/fragment/app/Fragment;Ljava/lang/Object;Lax;Ljava/lang/Runnable;)V

    .line 187
    .line 188
    .line 189
    move/from16 v6, v16

    .line 190
    .line 191
    goto :goto_2

    .line 192
    :cond_4
    move/from16 v16, v6

    .line 193
    .line 194
    new-instance v3, Loc0;

    .line 195
    .line 196
    invoke-direct {v3, v0, v1, v2}, Loc0;-><init>(Landroidx/fragment/app/g;Landroid/view/ViewGroup;Ljava/lang/Object;)V

    .line 197
    .line 198
    .line 199
    invoke-virtual {v0, v11, v1, v3}, Landroidx/fragment/app/g;->i(Ljava/util/ArrayList;Landroid/view/ViewGroup;Lsy0;)V

    .line 200
    .line 201
    .line 202
    invoke-static/range {v16 .. v16}, Landroidx/fragment/app/x;->K(I)Z

    .line 203
    .line 204
    .line 205
    move-result v0

    .line 206
    if-eqz v0, :cond_5

    .line 207
    .line 208
    new-instance v0, Ljava/lang/StringBuilder;

    .line 209
    .line 210
    const-string v1, "Completed executing operations from "

    .line 211
    .line 212
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 213
    .line 214
    .line 215
    invoke-virtual {v0, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 216
    .line 217
    .line 218
    invoke-virtual {v0, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 219
    .line 220
    .line 221
    invoke-virtual {v0, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 222
    .line 223
    .line 224
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 225
    .line 226
    .line 227
    move-result-object v0

    .line 228
    invoke-static {v5, v0}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 229
    .line 230
    .line 231
    :cond_5
    return-void
.end method

.method public final d(Lkg;Landroid/view/ViewGroup;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p2, p0, Landroidx/fragment/app/g;->q:Ljava/lang/Object;

    .line 5
    .line 6
    if-eqz p2, :cond_0

    .line 7
    .line 8
    iget-object p0, p0, Landroidx/fragment/app/g;->f:Lhx0;

    .line 9
    .line 10
    iget p1, p1, Lkg;->c:F

    .line 11
    .line 12
    invoke-virtual {p0, p2, p1}, Lhx0;->r(Ljava/lang/Object;F)V

    .line 13
    .line 14
    .line 15
    :cond_0
    return-void
.end method

.method public final e(Landroid/view/ViewGroup;)V
    .locals 11

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Landroid/view/View;->isLaidOut()Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    const/4 v1, 0x0

    .line 9
    const-string v2, "FragmentManager"

    .line 10
    .line 11
    iget-object v3, p0, Landroidx/fragment/app/g;->c:Ljava/util/ArrayList;

    .line 12
    .line 13
    if-nez v0, :cond_1

    .line 14
    .line 15
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    :cond_0
    :goto_0
    if-ge v1, p0, :cond_5

    .line 20
    .line 21
    invoke-virtual {v3, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    add-int/lit8 v1, v1, 0x1

    .line 26
    .line 27
    check-cast v0, Lqc0;

    .line 28
    .line 29
    iget-object v0, v0, Landroidx/fragment/app/f;->a:Landroidx/fragment/app/e0;

    .line 30
    .line 31
    const/4 v4, 0x2

    .line 32
    invoke-static {v4}, Landroidx/fragment/app/x;->K(I)Z

    .line 33
    .line 34
    .line 35
    move-result v4

    .line 36
    if-eqz v4, :cond_0

    .line 37
    .line 38
    new-instance v4, Ljava/lang/StringBuilder;

    .line 39
    .line 40
    const-string v5, "SpecialEffectsController: Container "

    .line 41
    .line 42
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 43
    .line 44
    .line 45
    invoke-virtual {v4, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    const-string v5, " has not been laid out. Skipping onStart for operation "

    .line 49
    .line 50
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 54
    .line 55
    .line 56
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object v0

    .line 60
    invoke-static {v2, v0}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 61
    .line 62
    .line 63
    goto :goto_0

    .line 64
    :cond_1
    invoke-virtual {p0}, Landroidx/fragment/app/g;->h()Z

    .line 65
    .line 66
    .line 67
    move-result v0

    .line 68
    iget-object v4, p0, Landroidx/fragment/app/g;->e:Landroidx/fragment/app/e0;

    .line 69
    .line 70
    iget-object v5, p0, Landroidx/fragment/app/g;->d:Landroidx/fragment/app/e0;

    .line 71
    .line 72
    if-eqz v0, :cond_2

    .line 73
    .line 74
    iget-object v0, p0, Landroidx/fragment/app/g;->g:Ljava/lang/Object;

    .line 75
    .line 76
    if-eqz v0, :cond_2

    .line 77
    .line 78
    invoke-virtual {p0}, Landroidx/fragment/app/g;->a()Z

    .line 79
    .line 80
    .line 81
    move-result v6

    .line 82
    if-nez v6, :cond_2

    .line 83
    .line 84
    new-instance v6, Ljava/lang/StringBuilder;

    .line 85
    .line 86
    const-string v7, "Ignoring shared elements transition "

    .line 87
    .line 88
    invoke-direct {v6, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 89
    .line 90
    .line 91
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 92
    .line 93
    .line 94
    const-string v0, " between "

    .line 95
    .line 96
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 97
    .line 98
    .line 99
    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 100
    .line 101
    .line 102
    const-string v0, " and "

    .line 103
    .line 104
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 105
    .line 106
    .line 107
    invoke-virtual {v6, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 108
    .line 109
    .line 110
    const-string v0, " as neither fragment has set a Transition. In order to run a SharedElementTransition, you must also set either an enter or exit transition on a fragment involved in the transaction. The sharedElementTransition will run after the back gesture has been committed."

    .line 111
    .line 112
    invoke-virtual {v6, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 113
    .line 114
    .line 115
    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 116
    .line 117
    .line 118
    move-result-object v0

    .line 119
    invoke-static {v2, v0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 120
    .line 121
    .line 122
    :cond_2
    invoke-virtual {p0}, Landroidx/fragment/app/g;->a()Z

    .line 123
    .line 124
    .line 125
    move-result v0

    .line 126
    if-eqz v0, :cond_5

    .line 127
    .line 128
    invoke-virtual {p0}, Landroidx/fragment/app/g;->h()Z

    .line 129
    .line 130
    .line 131
    move-result v0

    .line 132
    if-eqz v0, :cond_5

    .line 133
    .line 134
    new-instance v0, Lpc2;

    .line 135
    .line 136
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 137
    .line 138
    .line 139
    invoke-virtual {p0, p1, v4, v5}, Landroidx/fragment/app/g;->g(Landroid/view/ViewGroup;Landroidx/fragment/app/e0;Landroidx/fragment/app/e0;)Li12;

    .line 140
    .line 141
    .line 142
    move-result-object v2

    .line 143
    iget-object v4, v2, Li12;->W:Ljava/lang/Object;

    .line 144
    .line 145
    check-cast v4, Ljava/util/ArrayList;

    .line 146
    .line 147
    iget-object v2, v2, Li12;->X:Ljava/lang/Object;

    .line 148
    .line 149
    new-instance v5, Ljava/util/ArrayList;

    .line 150
    .line 151
    const/16 v6, 0xa

    .line 152
    .line 153
    invoke-static {v3, v6}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 154
    .line 155
    .line 156
    move-result v6

    .line 157
    invoke-direct {v5, v6}, Ljava/util/ArrayList;-><init>(I)V

    .line 158
    .line 159
    .line 160
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 161
    .line 162
    .line 163
    move-result v6

    .line 164
    move v7, v1

    .line 165
    :goto_1
    if-ge v7, v6, :cond_3

    .line 166
    .line 167
    invoke-virtual {v3, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 168
    .line 169
    .line 170
    move-result-object v8

    .line 171
    add-int/lit8 v7, v7, 0x1

    .line 172
    .line 173
    check-cast v8, Lqc0;

    .line 174
    .line 175
    iget-object v8, v8, Landroidx/fragment/app/f;->a:Landroidx/fragment/app/e0;

    .line 176
    .line 177
    invoke-virtual {v5, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 178
    .line 179
    .line 180
    goto :goto_1

    .line 181
    :cond_3
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 182
    .line 183
    .line 184
    move-result v3

    .line 185
    move v6, v1

    .line 186
    :goto_2
    if-ge v6, v3, :cond_4

    .line 187
    .line 188
    invoke-virtual {v5, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 189
    .line 190
    .line 191
    move-result-object v7

    .line 192
    add-int/lit8 v6, v6, 0x1

    .line 193
    .line 194
    check-cast v7, Landroidx/fragment/app/e0;

    .line 195
    .line 196
    new-instance v8, Lm6;

    .line 197
    .line 198
    const/16 v9, 0xd

    .line 199
    .line 200
    invoke-direct {v8, v0, v9}, Lm6;-><init>(Ljava/lang/Object;B)V

    .line 201
    .line 202
    .line 203
    iget-object v9, v7, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 204
    .line 205
    new-instance v9, Lmc0;

    .line 206
    .line 207
    invoke-direct {v9, v7, p0, v1}, Lmc0;-><init>(Landroidx/fragment/app/e0;Landroidx/fragment/app/g;B)V

    .line 208
    .line 209
    .line 210
    iget-object v7, p0, Landroidx/fragment/app/g;->f:Lhx0;

    .line 211
    .line 212
    iget-object v10, p0, Landroidx/fragment/app/g;->p:Lax;

    .line 213
    .line 214
    invoke-virtual {v7, v2, v10, v8, v9}, Lhx0;->v(Ljava/lang/Object;Lax;Lm6;Ljava/lang/Runnable;)V

    .line 215
    .line 216
    .line 217
    goto :goto_2

    .line 218
    :cond_4
    new-instance v1, Lpc0;

    .line 219
    .line 220
    invoke-direct {v1, p0, p1, v2, v0}, Lpc0;-><init>(Landroidx/fragment/app/g;Landroid/view/ViewGroup;Ljava/lang/Object;Lpc2;)V

    .line 221
    .line 222
    .line 223
    invoke-virtual {p0, v4, p1, v1}, Landroidx/fragment/app/g;->i(Ljava/util/ArrayList;Landroid/view/ViewGroup;Lsy0;)V

    .line 224
    .line 225
    .line 226
    :cond_5
    return-void
.end method

.method public final g(Landroid/view/ViewGroup;Landroidx/fragment/app/e0;Landroidx/fragment/app/e0;)Li12;
    .locals 30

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
    move-object/from16 v3, p3

    .line 8
    .line 9
    new-instance v4, Landroid/view/View;

    .line 10
    .line 11
    invoke-virtual {v1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 12
    .line 13
    .line 14
    move-result-object v5

    .line 15
    invoke-direct {v4, v5}, Landroid/view/View;-><init>(Landroid/content/Context;)V

    .line 16
    .line 17
    .line 18
    new-instance v5, Landroid/graphics/Rect;

    .line 19
    .line 20
    invoke-direct {v5}, Landroid/graphics/Rect;-><init>()V

    .line 21
    .line 22
    .line 23
    iget-object v6, v0, Landroidx/fragment/app/g;->c:Ljava/util/ArrayList;

    .line 24
    .line 25
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    .line 26
    .line 27
    .line 28
    move-result v7

    .line 29
    const/4 v10, 0x0

    .line 30
    const/4 v11, 0x0

    .line 31
    const/4 v12, 0x0

    .line 32
    :goto_0
    iget-object v13, v0, Landroidx/fragment/app/g;->i:Ljava/util/ArrayList;

    .line 33
    .line 34
    iget-object v14, v0, Landroidx/fragment/app/g;->h:Ljava/util/ArrayList;

    .line 35
    .line 36
    iget-object v15, v0, Landroidx/fragment/app/g;->g:Ljava/lang/Object;

    .line 37
    .line 38
    iget-object v8, v0, Landroidx/fragment/app/g;->f:Lhx0;

    .line 39
    .line 40
    if-ge v12, v7, :cond_4

    .line 41
    .line 42
    invoke-virtual {v6, v12}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object v16

    .line 46
    add-int/lit8 v12, v12, 0x1

    .line 47
    .line 48
    move-object/from16 v9, v16

    .line 49
    .line 50
    check-cast v9, Lqc0;

    .line 51
    .line 52
    iget-object v9, v9, Lqc0;->d:Ljava/lang/Object;

    .line 53
    .line 54
    if-eqz v9, :cond_3

    .line 55
    .line 56
    if-eqz v3, :cond_3

    .line 57
    .line 58
    if-eqz v2, :cond_3

    .line 59
    .line 60
    iget-object v9, v0, Landroidx/fragment/app/g;->j:Lya;

    .line 61
    .line 62
    invoke-virtual {v9}, Lsm2;->isEmpty()Z

    .line 63
    .line 64
    .line 65
    move-result v9

    .line 66
    if-nez v9, :cond_3

    .line 67
    .line 68
    if-eqz v15, :cond_3

    .line 69
    .line 70
    iget-object v9, v2, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 71
    .line 72
    move/from16 v20, v7

    .line 73
    .line 74
    iget-object v7, v3, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 75
    .line 76
    sget-object v16, Lax0;->a:Lfx0;

    .line 77
    .line 78
    move-object/from16 v16, v7

    .line 79
    .line 80
    iget-boolean v7, v0, Landroidx/fragment/app/g;->o:Z

    .line 81
    .line 82
    if-eqz v7, :cond_0

    .line 83
    .line 84
    invoke-virtual/range {v16 .. v16}, Landroidx/fragment/app/Fragment;->getEnterTransitionCallback()Lcl2;

    .line 85
    .line 86
    .line 87
    goto :goto_1

    .line 88
    :cond_0
    invoke-virtual {v9}, Landroidx/fragment/app/Fragment;->getEnterTransitionCallback()Lcl2;

    .line 89
    .line 90
    .line 91
    :goto_1
    new-instance v7, Lh;

    .line 92
    .line 93
    const/16 v9, 0xb

    .line 94
    .line 95
    invoke-direct {v7, v2, v3, v0, v9}, Lh;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 96
    .line 97
    .line 98
    invoke-static {v1, v7}, Loz1;->a(Landroid/view/View;Ljava/lang/Runnable;)V

    .line 99
    .line 100
    .line 101
    iget-object v7, v0, Landroidx/fragment/app/g;->m:Lya;

    .line 102
    .line 103
    invoke-virtual {v7}, Lya;->values()Ljava/util/Collection;

    .line 104
    .line 105
    .line 106
    move-result-object v9

    .line 107
    invoke-virtual {v14, v9}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 108
    .line 109
    .line 110
    iget-object v9, v0, Landroidx/fragment/app/g;->l:Ljava/util/ArrayList;

    .line 111
    .line 112
    invoke-interface {v9}, Ljava/util/Collection;->isEmpty()Z

    .line 113
    .line 114
    .line 115
    move-result v16

    .line 116
    move/from16 v22, v11

    .line 117
    .line 118
    if-nez v16, :cond_1

    .line 119
    .line 120
    const/4 v11, 0x0

    .line 121
    invoke-virtual {v9, v11}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 122
    .line 123
    .line 124
    move-result-object v9

    .line 125
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 126
    .line 127
    .line 128
    check-cast v9, Ljava/lang/String;

    .line 129
    .line 130
    invoke-virtual {v7, v9}, Lsm2;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 131
    .line 132
    .line 133
    move-result-object v7

    .line 134
    check-cast v7, Landroid/view/View;

    .line 135
    .line 136
    invoke-virtual {v8, v7, v15}, Lhx0;->s(Landroid/view/View;Ljava/lang/Object;)V

    .line 137
    .line 138
    .line 139
    move-object v10, v7

    .line 140
    :cond_1
    iget-object v7, v0, Landroidx/fragment/app/g;->n:Lya;

    .line 141
    .line 142
    invoke-virtual {v7}, Lya;->values()Ljava/util/Collection;

    .line 143
    .line 144
    .line 145
    move-result-object v9

    .line 146
    invoke-virtual {v13, v9}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 147
    .line 148
    .line 149
    iget-object v9, v0, Landroidx/fragment/app/g;->k:Ljava/util/ArrayList;

    .line 150
    .line 151
    invoke-interface {v9}, Ljava/util/Collection;->isEmpty()Z

    .line 152
    .line 153
    .line 154
    move-result v11

    .line 155
    if-nez v11, :cond_2

    .line 156
    .line 157
    const/4 v11, 0x0

    .line 158
    invoke-virtual {v9, v11}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 159
    .line 160
    .line 161
    move-result-object v9

    .line 162
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 163
    .line 164
    .line 165
    check-cast v9, Ljava/lang/String;

    .line 166
    .line 167
    invoke-virtual {v7, v9}, Lsm2;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 168
    .line 169
    .line 170
    move-result-object v7

    .line 171
    check-cast v7, Landroid/view/View;

    .line 172
    .line 173
    if-eqz v7, :cond_2

    .line 174
    .line 175
    new-instance v9, Lv5;

    .line 176
    .line 177
    invoke-direct {v9, v8, v7, v5}, Lv5;-><init>(Lhx0;Landroid/view/View;Landroid/graphics/Rect;)V

    .line 178
    .line 179
    .line 180
    invoke-static {v1, v9}, Loz1;->a(Landroid/view/View;Ljava/lang/Runnable;)V

    .line 181
    .line 182
    .line 183
    const/4 v7, 0x1

    .line 184
    move v11, v7

    .line 185
    goto :goto_2

    .line 186
    :cond_2
    move/from16 v11, v22

    .line 187
    .line 188
    :goto_2
    invoke-virtual {v8, v15, v4, v14}, Lhx0;->w(Ljava/lang/Object;Landroid/view/View;Ljava/util/ArrayList;)V

    .line 189
    .line 190
    .line 191
    const/4 v15, 0x0

    .line 192
    const/16 v16, 0x0

    .line 193
    .line 194
    iget-object v14, v0, Landroidx/fragment/app/g;->g:Ljava/lang/Object;

    .line 195
    .line 196
    move-object/from16 v17, v14

    .line 197
    .line 198
    move-object/from16 v18, v13

    .line 199
    .line 200
    move-object v13, v8

    .line 201
    invoke-virtual/range {v13 .. v18}, Lhx0;->q(Ljava/lang/Object;Ljava/lang/Object;Ljava/util/ArrayList;Ljava/lang/Object;Ljava/util/ArrayList;)V

    .line 202
    .line 203
    .line 204
    move/from16 v7, v20

    .line 205
    .line 206
    goto/16 :goto_0

    .line 207
    .line 208
    :cond_3
    move/from16 v20, v7

    .line 209
    .line 210
    move/from16 v22, v11

    .line 211
    .line 212
    move/from16 v7, v20

    .line 213
    .line 214
    move/from16 v11, v22

    .line 215
    .line 216
    goto/16 :goto_0

    .line 217
    .line 218
    :cond_4
    move/from16 v22, v11

    .line 219
    .line 220
    move-object v7, v13

    .line 221
    move-object v13, v8

    .line 222
    new-instance v0, Ljava/util/ArrayList;

    .line 223
    .line 224
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 225
    .line 226
    .line 227
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    .line 228
    .line 229
    .line 230
    move-result v8

    .line 231
    move-object/from16 v23, v7

    .line 232
    .line 233
    const/4 v9, 0x0

    .line 234
    const/4 v11, 0x0

    .line 235
    const/4 v12, 0x0

    .line 236
    :goto_3
    const-string v7, "FragmentManager"

    .line 237
    .line 238
    if-ge v12, v8, :cond_e

    .line 239
    .line 240
    invoke-virtual {v6, v12}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 241
    .line 242
    .line 243
    move-result-object v16

    .line 244
    add-int/lit8 v12, v12, 0x1

    .line 245
    .line 246
    move-object/from16 v24, v6

    .line 247
    .line 248
    move-object/from16 v6, v16

    .line 249
    .line 250
    check-cast v6, Lqc0;

    .line 251
    .line 252
    move/from16 v25, v8

    .line 253
    .line 254
    iget-object v8, v6, Landroidx/fragment/app/f;->a:Landroidx/fragment/app/e0;

    .line 255
    .line 256
    move/from16 v26, v12

    .line 257
    .line 258
    iget-object v12, v6, Lqc0;->b:Ljava/lang/Object;

    .line 259
    .line 260
    invoke-virtual {v13, v12}, Lhx0;->h(Ljava/lang/Object;)Ljava/lang/Object;

    .line 261
    .line 262
    .line 263
    move-result-object v12

    .line 264
    if-eqz v12, :cond_d

    .line 265
    .line 266
    move-object/from16 v27, v14

    .line 267
    .line 268
    new-instance v14, Ljava/util/ArrayList;

    .line 269
    .line 270
    invoke-direct {v14}, Ljava/util/ArrayList;-><init>()V

    .line 271
    .line 272
    .line 273
    move-object/from16 v28, v15

    .line 274
    .line 275
    iget-object v15, v8, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 276
    .line 277
    move-object/from16 v29, v11

    .line 278
    .line 279
    iget-object v11, v15, Landroidx/fragment/app/Fragment;->mView:Landroid/view/View;

    .line 280
    .line 281
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 282
    .line 283
    .line 284
    invoke-static {v11, v14}, Landroidx/fragment/app/g;->f(Landroid/view/View;Ljava/util/ArrayList;)V

    .line 285
    .line 286
    .line 287
    if-eqz v28, :cond_6

    .line 288
    .line 289
    if-eq v8, v3, :cond_5

    .line 290
    .line 291
    if-ne v8, v2, :cond_6

    .line 292
    .line 293
    invoke-static/range {v23 .. v23}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 294
    .line 295
    .line 296
    move-result-object v11

    .line 297
    invoke-virtual {v14, v11}, Ljava/util/ArrayList;->removeAll(Ljava/util/Collection;)Z

    .line 298
    .line 299
    .line 300
    goto :goto_4

    .line 301
    :cond_5
    invoke-static/range {v27 .. v27}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 302
    .line 303
    .line 304
    move-result-object v11

    .line 305
    invoke-virtual {v14, v11}, Ljava/util/ArrayList;->removeAll(Ljava/util/Collection;)Z

    .line 306
    .line 307
    .line 308
    :cond_6
    :goto_4
    invoke-virtual {v14}, Ljava/util/ArrayList;->isEmpty()Z

    .line 309
    .line 310
    .line 311
    move-result v11

    .line 312
    if-eqz v11, :cond_8

    .line 313
    .line 314
    invoke-virtual {v13, v4, v12}, Lhx0;->a(Landroid/view/View;Ljava/lang/Object;)V

    .line 315
    .line 316
    .line 317
    move-object v11, v12

    .line 318
    move-object v12, v14

    .line 319
    :cond_7
    const/4 v14, 0x0

    .line 320
    goto :goto_5

    .line 321
    :cond_8
    invoke-virtual {v13, v12, v14}, Lhx0;->b(Ljava/lang/Object;Ljava/util/ArrayList;)V

    .line 322
    .line 323
    .line 324
    const/16 v20, 0x0

    .line 325
    .line 326
    const/16 v21, 0x0

    .line 327
    .line 328
    move-object/from16 v18, v12

    .line 329
    .line 330
    move-object/from16 v17, v12

    .line 331
    .line 332
    move-object/from16 v16, v13

    .line 333
    .line 334
    move-object/from16 v19, v14

    .line 335
    .line 336
    invoke-virtual/range {v16 .. v21}, Lhx0;->q(Ljava/lang/Object;Ljava/lang/Object;Ljava/util/ArrayList;Ljava/lang/Object;Ljava/util/ArrayList;)V

    .line 337
    .line 338
    .line 339
    move-object/from16 v11, v17

    .line 340
    .line 341
    move-object/from16 v12, v19

    .line 342
    .line 343
    iget v14, v8, Landroidx/fragment/app/e0;->a:I

    .line 344
    .line 345
    const/4 v2, 0x3

    .line 346
    if-ne v14, v2, :cond_7

    .line 347
    .line 348
    const/4 v2, 0x0

    .line 349
    iput-boolean v2, v8, Landroidx/fragment/app/e0;->i:Z

    .line 350
    .line 351
    new-instance v14, Ljava/util/ArrayList;

    .line 352
    .line 353
    invoke-direct {v14, v12}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 354
    .line 355
    .line 356
    iget-object v2, v15, Landroidx/fragment/app/Fragment;->mView:Landroid/view/View;

    .line 357
    .line 358
    invoke-virtual {v14, v2}, Ljava/util/ArrayList;->remove(Ljava/lang/Object;)Z

    .line 359
    .line 360
    .line 361
    iget-object v2, v15, Landroidx/fragment/app/Fragment;->mView:Landroid/view/View;

    .line 362
    .line 363
    invoke-virtual {v13, v11, v2, v14}, Lhx0;->p(Ljava/lang/Object;Landroid/view/View;Ljava/util/ArrayList;)V

    .line 364
    .line 365
    .line 366
    new-instance v2, Lnc0;

    .line 367
    .line 368
    const/4 v14, 0x0

    .line 369
    invoke-direct {v2, v12, v14}, Lnc0;-><init>(Ljava/util/ArrayList;B)V

    .line 370
    .line 371
    .line 372
    invoke-static {v1, v2}, Loz1;->a(Landroid/view/View;Ljava/lang/Runnable;)V

    .line 373
    .line 374
    .line 375
    :goto_5
    iget v2, v8, Landroidx/fragment/app/e0;->a:I

    .line 376
    .line 377
    const-string v8, "View: "

    .line 378
    .line 379
    const/4 v15, 0x2

    .line 380
    if-ne v2, v15, :cond_a

    .line 381
    .line 382
    invoke-virtual {v0, v12}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 383
    .line 384
    .line 385
    if-eqz v22, :cond_9

    .line 386
    .line 387
    invoke-virtual {v13, v11, v5}, Lhx0;->t(Ljava/lang/Object;Landroid/graphics/Rect;)V

    .line 388
    .line 389
    .line 390
    :cond_9
    invoke-static {v15}, Landroidx/fragment/app/x;->K(I)Z

    .line 391
    .line 392
    .line 393
    move-result v2

    .line 394
    if-eqz v2, :cond_b

    .line 395
    .line 396
    new-instance v2, Ljava/lang/StringBuilder;

    .line 397
    .line 398
    const-string v15, "Entering Transition: "

    .line 399
    .line 400
    invoke-direct {v2, v15}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 401
    .line 402
    .line 403
    invoke-virtual {v2, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 404
    .line 405
    .line 406
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 407
    .line 408
    .line 409
    move-result-object v2

    .line 410
    invoke-static {v7, v2}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 411
    .line 412
    .line 413
    const-string v2, ">>>>> EnteringViews <<<<<"

    .line 414
    .line 415
    invoke-static {v7, v2}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 416
    .line 417
    .line 418
    invoke-virtual {v12}, Ljava/util/ArrayList;->size()I

    .line 419
    .line 420
    .line 421
    move-result v2

    .line 422
    move v15, v14

    .line 423
    :goto_6
    if-ge v15, v2, :cond_b

    .line 424
    .line 425
    invoke-virtual {v12, v15}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 426
    .line 427
    .line 428
    move-result-object v16

    .line 429
    add-int/lit8 v15, v15, 0x1

    .line 430
    .line 431
    invoke-virtual/range {v16 .. v16}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 432
    .line 433
    .line 434
    move-object/from16 v14, v16

    .line 435
    .line 436
    check-cast v14, Landroid/view/View;

    .line 437
    .line 438
    new-instance v1, Ljava/lang/StringBuilder;

    .line 439
    .line 440
    invoke-direct {v1, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 441
    .line 442
    .line 443
    invoke-virtual {v1, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 444
    .line 445
    .line 446
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 447
    .line 448
    .line 449
    move-result-object v1

    .line 450
    invoke-static {v7, v1}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 451
    .line 452
    .line 453
    goto :goto_6

    .line 454
    :cond_a
    invoke-virtual {v13, v10, v11}, Lhx0;->s(Landroid/view/View;Ljava/lang/Object;)V

    .line 455
    .line 456
    .line 457
    const/4 v15, 0x2

    .line 458
    invoke-static {v15}, Landroidx/fragment/app/x;->K(I)Z

    .line 459
    .line 460
    .line 461
    move-result v1

    .line 462
    if-eqz v1, :cond_b

    .line 463
    .line 464
    new-instance v1, Ljava/lang/StringBuilder;

    .line 465
    .line 466
    const-string v2, "Exiting Transition: "

    .line 467
    .line 468
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 469
    .line 470
    .line 471
    invoke-virtual {v1, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 472
    .line 473
    .line 474
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 475
    .line 476
    .line 477
    move-result-object v1

    .line 478
    invoke-static {v7, v1}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 479
    .line 480
    .line 481
    const-string v1, ">>>>> ExitingViews <<<<<"

    .line 482
    .line 483
    invoke-static {v7, v1}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 484
    .line 485
    .line 486
    invoke-virtual {v12}, Ljava/util/ArrayList;->size()I

    .line 487
    .line 488
    .line 489
    move-result v1

    .line 490
    const/4 v2, 0x0

    .line 491
    :goto_7
    if-ge v2, v1, :cond_b

    .line 492
    .line 493
    invoke-virtual {v12, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 494
    .line 495
    .line 496
    move-result-object v14

    .line 497
    add-int/lit8 v2, v2, 0x1

    .line 498
    .line 499
    invoke-virtual {v14}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 500
    .line 501
    .line 502
    check-cast v14, Landroid/view/View;

    .line 503
    .line 504
    new-instance v15, Ljava/lang/StringBuilder;

    .line 505
    .line 506
    invoke-direct {v15, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 507
    .line 508
    .line 509
    invoke-virtual {v15, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 510
    .line 511
    .line 512
    invoke-virtual {v15}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 513
    .line 514
    .line 515
    move-result-object v14

    .line 516
    invoke-static {v7, v14}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 517
    .line 518
    .line 519
    goto :goto_7

    .line 520
    :cond_b
    iget-boolean v1, v6, Lqc0;->c:Z

    .line 521
    .line 522
    if-eqz v1, :cond_c

    .line 523
    .line 524
    invoke-virtual {v13, v9, v11}, Lhx0;->o(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 525
    .line 526
    .line 527
    move-result-object v9

    .line 528
    move-object/from16 v1, p1

    .line 529
    .line 530
    move-object/from16 v2, p2

    .line 531
    .line 532
    move-object/from16 v6, v24

    .line 533
    .line 534
    move/from16 v8, v25

    .line 535
    .line 536
    move/from16 v12, v26

    .line 537
    .line 538
    move-object/from16 v14, v27

    .line 539
    .line 540
    move-object/from16 v15, v28

    .line 541
    .line 542
    move-object/from16 v11, v29

    .line 543
    .line 544
    goto/16 :goto_3

    .line 545
    .line 546
    :cond_c
    move-object/from16 v1, v29

    .line 547
    .line 548
    invoke-virtual {v13, v1, v11}, Lhx0;->o(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 549
    .line 550
    .line 551
    move-result-object v11

    .line 552
    move-object/from16 v1, p1

    .line 553
    .line 554
    move-object/from16 v2, p2

    .line 555
    .line 556
    move-object/from16 v6, v24

    .line 557
    .line 558
    move/from16 v8, v25

    .line 559
    .line 560
    move/from16 v12, v26

    .line 561
    .line 562
    move-object/from16 v14, v27

    .line 563
    .line 564
    move-object/from16 v15, v28

    .line 565
    .line 566
    goto/16 :goto_3

    .line 567
    .line 568
    :cond_d
    move-object/from16 v2, p2

    .line 569
    .line 570
    move-object/from16 v6, v24

    .line 571
    .line 572
    move/from16 v8, v25

    .line 573
    .line 574
    move/from16 v12, v26

    .line 575
    .line 576
    move-object/from16 v1, p1

    .line 577
    .line 578
    goto/16 :goto_3

    .line 579
    .line 580
    :cond_e
    move-object v1, v11

    .line 581
    move-object v2, v15

    .line 582
    invoke-virtual {v13, v9, v1, v2}, Lhx0;->n(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 583
    .line 584
    .line 585
    move-result-object v1

    .line 586
    const/4 v15, 0x2

    .line 587
    invoke-static {v15}, Landroidx/fragment/app/x;->K(I)Z

    .line 588
    .line 589
    .line 590
    move-result v2

    .line 591
    if-eqz v2, :cond_f

    .line 592
    .line 593
    new-instance v2, Ljava/lang/StringBuilder;

    .line 594
    .line 595
    const-string v3, "Final merged transition: "

    .line 596
    .line 597
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 598
    .line 599
    .line 600
    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 601
    .line 602
    .line 603
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 604
    .line 605
    .line 606
    move-result-object v2

    .line 607
    invoke-static {v7, v2}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 608
    .line 609
    .line 610
    :cond_f
    new-instance v2, Li12;

    .line 611
    .line 612
    invoke-direct {v2, v0, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 613
    .line 614
    .line 615
    return-object v2
.end method

.method public final h()Z
    .locals 4

    .line 1
    iget-object p0, p0, Landroidx/fragment/app/g;->c:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/util/ArrayList;->isEmpty()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_1

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    const/4 v1, 0x0

    .line 14
    move v2, v1

    .line 15
    :cond_0
    if-ge v2, v0, :cond_1

    .line 16
    .line 17
    invoke-virtual {p0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object v3

    .line 21
    add-int/lit8 v2, v2, 0x1

    .line 22
    .line 23
    check-cast v3, Lqc0;

    .line 24
    .line 25
    iget-object v3, v3, Landroidx/fragment/app/f;->a:Landroidx/fragment/app/e0;

    .line 26
    .line 27
    iget-object v3, v3, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 28
    .line 29
    iget-boolean v3, v3, Landroidx/fragment/app/Fragment;->mTransitioning:Z

    .line 30
    .line 31
    if-nez v3, :cond_0

    .line 32
    .line 33
    return v1

    .line 34
    :cond_1
    const/4 p0, 0x1

    .line 35
    return p0
.end method

.method public final i(Ljava/util/ArrayList;Landroid/view/ViewGroup;Lsy0;)V
    .locals 14

    .line 1
    const/4 v1, 0x4

    .line 2
    invoke-static {p1, v1}, Lax0;->a(Ljava/util/ArrayList;I)V

    .line 3
    .line 4
    .line 5
    new-instance v5, Ljava/util/ArrayList;

    .line 6
    .line 7
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 8
    .line 9
    .line 10
    iget-object v4, p0, Landroidx/fragment/app/g;->i:Ljava/util/ArrayList;

    .line 11
    .line 12
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 13
    .line 14
    .line 15
    move-result v1

    .line 16
    const/4 v8, 0x0

    .line 17
    move v2, v8

    .line 18
    :goto_0
    const/4 v3, 0x0

    .line 19
    if-ge v2, v1, :cond_0

    .line 20
    .line 21
    invoke-virtual {v4, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v6

    .line 25
    check-cast v6, Landroid/view/View;

    .line 26
    .line 27
    sget-object v7, Lu63;->a:Ljava/util/WeakHashMap;

    .line 28
    .line 29
    invoke-virtual {v6}, Landroid/view/View;->getTransitionName()Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v7

    .line 33
    invoke-virtual {v5, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 34
    .line 35
    .line 36
    invoke-virtual {v6, v3}, Landroid/view/View;->setTransitionName(Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    add-int/lit8 v2, v2, 0x1

    .line 40
    .line 41
    goto :goto_0

    .line 42
    :cond_0
    const/4 v1, 0x2

    .line 43
    invoke-static {v1}, Landroidx/fragment/app/x;->K(I)Z

    .line 44
    .line 45
    .line 46
    move-result v1

    .line 47
    iget-object v6, p0, Landroidx/fragment/app/g;->h:Ljava/util/ArrayList;

    .line 48
    .line 49
    if-eqz v1, :cond_2

    .line 50
    .line 51
    const-string v1, ">>>>> Beginning transition <<<<<"

    .line 52
    .line 53
    const-string v2, "FragmentManager"

    .line 54
    .line 55
    invoke-static {v2, v1}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 56
    .line 57
    .line 58
    const-string v1, ">>>>> SharedElementFirstOutViews <<<<<"

    .line 59
    .line 60
    invoke-static {v2, v1}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 61
    .line 62
    .line 63
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    .line 64
    .line 65
    .line 66
    move-result v1

    .line 67
    move v7, v8

    .line 68
    :goto_1
    const-string v9, " Name: "

    .line 69
    .line 70
    const-string v10, "View: "

    .line 71
    .line 72
    if-ge v7, v1, :cond_1

    .line 73
    .line 74
    invoke-virtual {v6, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 75
    .line 76
    .line 77
    move-result-object v11

    .line 78
    add-int/lit8 v7, v7, 0x1

    .line 79
    .line 80
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 81
    .line 82
    .line 83
    check-cast v11, Landroid/view/View;

    .line 84
    .line 85
    new-instance v12, Ljava/lang/StringBuilder;

    .line 86
    .line 87
    invoke-direct {v12, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 88
    .line 89
    .line 90
    invoke-virtual {v12, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 91
    .line 92
    .line 93
    invoke-virtual {v12, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 94
    .line 95
    .line 96
    sget-object v9, Lu63;->a:Ljava/util/WeakHashMap;

    .line 97
    .line 98
    invoke-virtual {v11}, Landroid/view/View;->getTransitionName()Ljava/lang/String;

    .line 99
    .line 100
    .line 101
    move-result-object v9

    .line 102
    invoke-virtual {v12, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 103
    .line 104
    .line 105
    invoke-virtual {v12}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 106
    .line 107
    .line 108
    move-result-object v9

    .line 109
    invoke-static {v2, v9}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 110
    .line 111
    .line 112
    goto :goto_1

    .line 113
    :cond_1
    const-string v1, ">>>>> SharedElementLastInViews <<<<<"

    .line 114
    .line 115
    invoke-static {v2, v1}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 116
    .line 117
    .line 118
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 119
    .line 120
    .line 121
    move-result v1

    .line 122
    move v7, v8

    .line 123
    :goto_2
    if-ge v7, v1, :cond_2

    .line 124
    .line 125
    invoke-virtual {v4, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 126
    .line 127
    .line 128
    move-result-object v11

    .line 129
    add-int/lit8 v7, v7, 0x1

    .line 130
    .line 131
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 132
    .line 133
    .line 134
    check-cast v11, Landroid/view/View;

    .line 135
    .line 136
    new-instance v12, Ljava/lang/StringBuilder;

    .line 137
    .line 138
    invoke-direct {v12, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 139
    .line 140
    .line 141
    invoke-virtual {v12, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 142
    .line 143
    .line 144
    invoke-virtual {v12, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 145
    .line 146
    .line 147
    sget-object v13, Lu63;->a:Ljava/util/WeakHashMap;

    .line 148
    .line 149
    invoke-virtual {v11}, Landroid/view/View;->getTransitionName()Ljava/lang/String;

    .line 150
    .line 151
    .line 152
    move-result-object v11

    .line 153
    invoke-virtual {v12, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 154
    .line 155
    .line 156
    invoke-virtual {v12}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 157
    .line 158
    .line 159
    move-result-object v11

    .line 160
    invoke-static {v2, v11}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 161
    .line 162
    .line 163
    goto :goto_2

    .line 164
    :cond_2
    invoke-interface/range {p3 .. p3}, Lsy0;->invoke()Ljava/lang/Object;

    .line 165
    .line 166
    .line 167
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 168
    .line 169
    .line 170
    move-result v1

    .line 171
    new-instance v7, Ljava/util/ArrayList;

    .line 172
    .line 173
    invoke-direct {v7}, Ljava/util/ArrayList;-><init>()V

    .line 174
    .line 175
    .line 176
    move v2, v8

    .line 177
    :goto_3
    if-ge v2, v1, :cond_5

    .line 178
    .line 179
    invoke-virtual {v6, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 180
    .line 181
    .line 182
    move-result-object v9

    .line 183
    check-cast v9, Landroid/view/View;

    .line 184
    .line 185
    sget-object v10, Lu63;->a:Ljava/util/WeakHashMap;

    .line 186
    .line 187
    invoke-virtual {v9}, Landroid/view/View;->getTransitionName()Ljava/lang/String;

    .line 188
    .line 189
    .line 190
    move-result-object v10

    .line 191
    invoke-virtual {v7, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 192
    .line 193
    .line 194
    if-eqz v10, :cond_4

    .line 195
    .line 196
    invoke-virtual {v9, v3}, Landroid/view/View;->setTransitionName(Ljava/lang/String;)V

    .line 197
    .line 198
    .line 199
    iget-object v9, p0, Landroidx/fragment/app/g;->j:Lya;

    .line 200
    .line 201
    invoke-virtual {v9, v10}, Lsm2;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 202
    .line 203
    .line 204
    move-result-object v9

    .line 205
    check-cast v9, Ljava/lang/String;

    .line 206
    .line 207
    move v11, v8

    .line 208
    :goto_4
    if-ge v11, v1, :cond_4

    .line 209
    .line 210
    invoke-virtual {v5, v11}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 211
    .line 212
    .line 213
    move-result-object v12

    .line 214
    invoke-virtual {v9, v12}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 215
    .line 216
    .line 217
    move-result v12

    .line 218
    if-eqz v12, :cond_3

    .line 219
    .line 220
    invoke-virtual {v4, v11}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 221
    .line 222
    .line 223
    move-result-object v9

    .line 224
    check-cast v9, Landroid/view/View;

    .line 225
    .line 226
    invoke-virtual {v9, v10}, Landroid/view/View;->setTransitionName(Ljava/lang/String;)V

    .line 227
    .line 228
    .line 229
    goto :goto_5

    .line 230
    :cond_3
    add-int/lit8 v11, v11, 0x1

    .line 231
    .line 232
    goto :goto_4

    .line 233
    :cond_4
    :goto_5
    add-int/lit8 v2, v2, 0x1

    .line 234
    .line 235
    goto :goto_3

    .line 236
    :cond_5
    new-instance v2, Lgx0;

    .line 237
    .line 238
    move v3, v1

    .line 239
    invoke-direct/range {v2 .. v7}, Lgx0;-><init>(ILjava/util/ArrayList;Ljava/util/ArrayList;Ljava/util/ArrayList;Ljava/util/ArrayList;)V

    .line 240
    .line 241
    .line 242
    move-object/from16 v1, p2

    .line 243
    .line 244
    invoke-static {v1, v2}, Loz1;->a(Landroid/view/View;Ljava/lang/Runnable;)V

    .line 245
    .line 246
    .line 247
    invoke-static {p1, v8}, Lax0;->a(Ljava/util/ArrayList;I)V

    .line 248
    .line 249
    .line 250
    iget-object v0, p0, Landroidx/fragment/app/g;->g:Ljava/lang/Object;

    .line 251
    .line 252
    iget-object p0, p0, Landroidx/fragment/app/g;->f:Lhx0;

    .line 253
    .line 254
    invoke-virtual {p0, v0, v6, v4}, Lhx0;->x(Ljava/lang/Object;Ljava/util/ArrayList;Ljava/util/ArrayList;)V

    .line 255
    .line 256
    .line 257
    return-void
.end method
