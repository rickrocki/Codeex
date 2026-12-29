.class public final Landroidx/fragment/app/h;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Landroid/view/ViewGroup;

.field public final b:Ljava/util/ArrayList;

.field public final c:Ljava/util/ArrayList;

.field public d:Z

.field public e:Z

.field public f:Z


# direct methods
.method public constructor <init>(Landroid/view/ViewGroup;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Landroidx/fragment/app/h;->a:Landroid/view/ViewGroup;

    .line 8
    .line 9
    new-instance p1, Ljava/util/ArrayList;

    .line 10
    .line 11
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 12
    .line 13
    .line 14
    iput-object p1, p0, Landroidx/fragment/app/h;->b:Ljava/util/ArrayList;

    .line 15
    .line 16
    new-instance p1, Ljava/util/ArrayList;

    .line 17
    .line 18
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 19
    .line 20
    .line 21
    iput-object p1, p0, Landroidx/fragment/app/h;->c:Ljava/util/ArrayList;

    .line 22
    .line 23
    return-void
.end method

.method public static f(Lya;Landroid/view/View;)V
    .locals 4

    .line 1
    sget-object v0, Lu63;->a:Ljava/util/WeakHashMap;

    .line 2
    .line 3
    invoke-virtual {p1}, Landroid/view/View;->getTransitionName()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {p0, v0, p1}, Lsm2;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    :cond_0
    instance-of v0, p1, Landroid/view/ViewGroup;

    .line 13
    .line 14
    if-eqz v0, :cond_2

    .line 15
    .line 16
    check-cast p1, Landroid/view/ViewGroup;

    .line 17
    .line 18
    invoke-virtual {p1}, Landroid/view/ViewGroup;->getChildCount()I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    const/4 v1, 0x0

    .line 23
    :goto_0
    if-ge v1, v0, :cond_2

    .line 24
    .line 25
    invoke-virtual {p1, v1}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    invoke-virtual {v2}, Landroid/view/View;->getVisibility()I

    .line 30
    .line 31
    .line 32
    move-result v3

    .line 33
    if-nez v3, :cond_1

    .line 34
    .line 35
    invoke-static {p0, v2}, Landroidx/fragment/app/h;->f(Lya;Landroid/view/View;)V

    .line 36
    .line 37
    .line 38
    :cond_1
    add-int/lit8 v1, v1, 0x1

    .line 39
    .line 40
    goto :goto_0

    .line 41
    :cond_2
    return-void
.end method

.method public static final j(Landroid/view/ViewGroup;Landroidx/fragment/app/x;)Landroidx/fragment/app/h;
    .locals 2

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p1}, Landroidx/fragment/app/x;->I()Lew1;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    const p1, 0x7f0900ec

    .line 15
    .line 16
    .line 17
    invoke-virtual {p0, p1}, Landroid/view/View;->getTag(I)Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    instance-of v1, v0, Landroidx/fragment/app/h;

    .line 22
    .line 23
    if-eqz v1, :cond_0

    .line 24
    .line 25
    check-cast v0, Landroidx/fragment/app/h;

    .line 26
    .line 27
    return-object v0

    .line 28
    :cond_0
    new-instance v0, Landroidx/fragment/app/h;

    .line 29
    .line 30
    invoke-direct {v0, p0}, Landroidx/fragment/app/h;-><init>(Landroid/view/ViewGroup;)V

    .line 31
    .line 32
    .line 33
    invoke-virtual {p0, p1, v0}, Landroid/view/View;->setTag(ILjava/lang/Object;)V

    .line 34
    .line 35
    .line 36
    return-object v0
.end method

.method public static k(Ljava/util/ArrayList;)Z
    .locals 8

    .line 1
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    const/4 v2, 0x1

    .line 7
    move v4, v1

    .line 8
    :cond_0
    move v3, v2

    .line 9
    :goto_0
    if-ge v4, v0, :cond_3

    .line 10
    .line 11
    invoke-virtual {p0, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object v3

    .line 15
    add-int/lit8 v4, v4, 0x1

    .line 16
    .line 17
    check-cast v3, Landroidx/fragment/app/e0;

    .line 18
    .line 19
    iget-object v5, v3, Landroidx/fragment/app/e0;->k:Ljava/util/ArrayList;

    .line 20
    .line 21
    invoke-virtual {v5}, Ljava/util/ArrayList;->isEmpty()Z

    .line 22
    .line 23
    .line 24
    move-result v5

    .line 25
    if-nez v5, :cond_2

    .line 26
    .line 27
    iget-object v3, v3, Landroidx/fragment/app/e0;->k:Ljava/util/ArrayList;

    .line 28
    .line 29
    invoke-virtual {v3}, Ljava/util/ArrayList;->isEmpty()Z

    .line 30
    .line 31
    .line 32
    move-result v5

    .line 33
    if-nez v5, :cond_0

    .line 34
    .line 35
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 36
    .line 37
    .line 38
    move-result v5

    .line 39
    move v6, v1

    .line 40
    :cond_1
    if-ge v6, v5, :cond_0

    .line 41
    .line 42
    invoke-virtual {v3, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object v7

    .line 46
    add-int/lit8 v6, v6, 0x1

    .line 47
    .line 48
    check-cast v7, Lxn2;

    .line 49
    .line 50
    invoke-virtual {v7}, Lxn2;->a()Z

    .line 51
    .line 52
    .line 53
    move-result v7

    .line 54
    if-nez v7, :cond_1

    .line 55
    .line 56
    :cond_2
    move v3, v1

    .line 57
    goto :goto_0

    .line 58
    :cond_3
    if-eqz v3, :cond_5

    .line 59
    .line 60
    new-instance v0, Ljava/util/ArrayList;

    .line 61
    .line 62
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 63
    .line 64
    .line 65
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 66
    .line 67
    .line 68
    move-result v3

    .line 69
    move v4, v1

    .line 70
    :goto_1
    if-ge v4, v3, :cond_4

    .line 71
    .line 72
    invoke-virtual {p0, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 73
    .line 74
    .line 75
    move-result-object v5

    .line 76
    add-int/lit8 v4, v4, 0x1

    .line 77
    .line 78
    check-cast v5, Landroidx/fragment/app/e0;

    .line 79
    .line 80
    iget-object v5, v5, Landroidx/fragment/app/e0;->k:Ljava/util/ArrayList;

    .line 81
    .line 82
    invoke-static {v5, v0}, Lv20;->o(Ljava/lang/Iterable;Ljava/util/AbstractCollection;)V

    .line 83
    .line 84
    .line 85
    goto :goto_1

    .line 86
    :cond_4
    invoke-virtual {v0}, Ljava/util/ArrayList;->isEmpty()Z

    .line 87
    .line 88
    .line 89
    move-result p0

    .line 90
    if-nez p0, :cond_5

    .line 91
    .line 92
    return v2

    .line 93
    :cond_5
    return v1
.end method


# virtual methods
.method public final a(Landroidx/fragment/app/e0;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p1, Landroidx/fragment/app/e0;->i:Z

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    iget v0, p1, Landroidx/fragment/app/e0;->a:I

    .line 9
    .line 10
    iget-object v1, p1, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 11
    .line 12
    invoke-virtual {v1}, Landroidx/fragment/app/Fragment;->requireView()Landroid/view/View;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    iget-object p0, p0, Landroidx/fragment/app/h;->a:Landroid/view/ViewGroup;

    .line 20
    .line 21
    invoke-static {v0, v1, p0}, Lo50;->a(ILandroid/view/View;Landroid/view/ViewGroup;)V

    .line 22
    .line 23
    .line 24
    const/4 p0, 0x0

    .line 25
    iput-boolean p0, p1, Landroidx/fragment/app/e0;->i:Z

    .line 26
    .line 27
    :cond_0
    return-void
.end method

.method public final b(Ljava/util/ArrayList;Z)V
    .locals 25

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move/from16 v14, p2

    .line 6
    .line 7
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 8
    .line 9
    .line 10
    move-result v2

    .line 11
    const/4 v15, 0x0

    .line 12
    move v3, v15

    .line 13
    :cond_0
    const-string v4, "Unknown visibility "

    .line 14
    .line 15
    const/16 v5, 0x8

    .line 16
    .line 17
    const/4 v6, 0x4

    .line 18
    const/4 v7, 0x0

    .line 19
    const/4 v8, 0x2

    .line 20
    if-ge v3, v2, :cond_3

    .line 21
    .line 22
    invoke-virtual {v1, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v10

    .line 26
    add-int/lit8 v3, v3, 0x1

    .line 27
    .line 28
    move-object v11, v10

    .line 29
    check-cast v11, Landroidx/fragment/app/e0;

    .line 30
    .line 31
    iget-object v12, v11, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 32
    .line 33
    iget-object v12, v12, Landroidx/fragment/app/Fragment;->mView:Landroid/view/View;

    .line 34
    .line 35
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    invoke-virtual {v12}, Landroid/view/View;->getAlpha()F

    .line 39
    .line 40
    .line 41
    move-result v13

    .line 42
    cmpg-float v13, v13, v7

    .line 43
    .line 44
    if-nez v13, :cond_1

    .line 45
    .line 46
    invoke-virtual {v12}, Landroid/view/View;->getVisibility()I

    .line 47
    .line 48
    .line 49
    move-result v13

    .line 50
    if-eqz v13, :cond_0

    .line 51
    .line 52
    :cond_1
    invoke-virtual {v12}, Landroid/view/View;->getVisibility()I

    .line 53
    .line 54
    .line 55
    move-result v12

    .line 56
    if-eqz v12, :cond_2

    .line 57
    .line 58
    if-eq v12, v6, :cond_0

    .line 59
    .line 60
    if-eq v12, v5, :cond_0

    .line 61
    .line 62
    invoke-static {v12, v4}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 63
    .line 64
    .line 65
    move-result-object v0

    .line 66
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 67
    .line 68
    .line 69
    return-void

    .line 70
    :cond_2
    iget v11, v11, Landroidx/fragment/app/e0;->a:I

    .line 71
    .line 72
    if-eq v11, v8, :cond_0

    .line 73
    .line 74
    goto :goto_0

    .line 75
    :cond_3
    const/4 v10, 0x0

    .line 76
    :goto_0
    move-object v3, v10

    .line 77
    check-cast v3, Landroidx/fragment/app/e0;

    .line 78
    .line 79
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 80
    .line 81
    .line 82
    move-result v2

    .line 83
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->listIterator(I)Ljava/util/ListIterator;

    .line 84
    .line 85
    .line 86
    move-result-object v2

    .line 87
    :cond_4
    invoke-interface {v2}, Ljava/util/ListIterator;->hasPrevious()Z

    .line 88
    .line 89
    .line 90
    move-result v10

    .line 91
    if-eqz v10, :cond_7

    .line 92
    .line 93
    invoke-interface {v2}, Ljava/util/ListIterator;->previous()Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    move-result-object v10

    .line 97
    move-object v11, v10

    .line 98
    check-cast v11, Landroidx/fragment/app/e0;

    .line 99
    .line 100
    iget-object v12, v11, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 101
    .line 102
    iget-object v12, v12, Landroidx/fragment/app/Fragment;->mView:Landroid/view/View;

    .line 103
    .line 104
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 105
    .line 106
    .line 107
    invoke-virtual {v12}, Landroid/view/View;->getAlpha()F

    .line 108
    .line 109
    .line 110
    move-result v13

    .line 111
    cmpg-float v13, v13, v7

    .line 112
    .line 113
    if-nez v13, :cond_5

    .line 114
    .line 115
    invoke-virtual {v12}, Landroid/view/View;->getVisibility()I

    .line 116
    .line 117
    .line 118
    move-result v13

    .line 119
    if-eqz v13, :cond_6

    .line 120
    .line 121
    :cond_5
    invoke-virtual {v12}, Landroid/view/View;->getVisibility()I

    .line 122
    .line 123
    .line 124
    move-result v12

    .line 125
    if-eqz v12, :cond_4

    .line 126
    .line 127
    if-eq v12, v6, :cond_6

    .line 128
    .line 129
    if-eq v12, v5, :cond_6

    .line 130
    .line 131
    invoke-static {v12, v4}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 132
    .line 133
    .line 134
    move-result-object v0

    .line 135
    invoke-static {v0}, Lkk;->h(Ljava/lang/String;)V

    .line 136
    .line 137
    .line 138
    return-void

    .line 139
    :cond_6
    iget v11, v11, Landroidx/fragment/app/e0;->a:I

    .line 140
    .line 141
    if-ne v11, v8, :cond_4

    .line 142
    .line 143
    goto :goto_1

    .line 144
    :cond_7
    const/4 v10, 0x0

    .line 145
    :goto_1
    move-object v4, v10

    .line 146
    check-cast v4, Landroidx/fragment/app/e0;

    .line 147
    .line 148
    invoke-static {v8}, Landroidx/fragment/app/x;->K(I)Z

    .line 149
    .line 150
    .line 151
    move-result v2

    .line 152
    const-string v5, "FragmentManager"

    .line 153
    .line 154
    if-eqz v2, :cond_8

    .line 155
    .line 156
    new-instance v2, Ljava/lang/StringBuilder;

    .line 157
    .line 158
    const-string v6, "Executing operations from "

    .line 159
    .line 160
    invoke-direct {v2, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 161
    .line 162
    .line 163
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 164
    .line 165
    .line 166
    const-string v6, " to "

    .line 167
    .line 168
    invoke-virtual {v2, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 169
    .line 170
    .line 171
    invoke-virtual {v2, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 172
    .line 173
    .line 174
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 175
    .line 176
    .line 177
    move-result-object v2

    .line 178
    invoke-static {v5, v2}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 179
    .line 180
    .line 181
    :cond_8
    new-instance v2, Ljava/util/ArrayList;

    .line 182
    .line 183
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 184
    .line 185
    .line 186
    new-instance v6, Ljava/util/ArrayList;

    .line 187
    .line 188
    invoke-direct {v6}, Ljava/util/ArrayList;-><init>()V

    .line 189
    .line 190
    .line 191
    invoke-static {v1}, Lp20;->G(Ljava/util/List;)Ljava/lang/Object;

    .line 192
    .line 193
    .line 194
    move-result-object v7

    .line 195
    check-cast v7, Landroidx/fragment/app/e0;

    .line 196
    .line 197
    iget-object v7, v7, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 198
    .line 199
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 200
    .line 201
    .line 202
    move-result v10

    .line 203
    move v11, v15

    .line 204
    :goto_2
    if-ge v11, v10, :cond_9

    .line 205
    .line 206
    invoke-virtual {v1, v11}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 207
    .line 208
    .line 209
    move-result-object v12

    .line 210
    add-int/lit8 v11, v11, 0x1

    .line 211
    .line 212
    check-cast v12, Landroidx/fragment/app/e0;

    .line 213
    .line 214
    iget-object v12, v12, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 215
    .line 216
    iget-object v12, v12, Landroidx/fragment/app/Fragment;->mAnimationInfo:Lbw0;

    .line 217
    .line 218
    iget-object v13, v7, Landroidx/fragment/app/Fragment;->mAnimationInfo:Lbw0;

    .line 219
    .line 220
    move/from16 v16, v8

    .line 221
    .line 222
    iget v8, v13, Lbw0;->b:I

    .line 223
    .line 224
    iput v8, v12, Lbw0;->b:I

    .line 225
    .line 226
    iget v8, v13, Lbw0;->c:I

    .line 227
    .line 228
    iput v8, v12, Lbw0;->c:I

    .line 229
    .line 230
    iget v8, v13, Lbw0;->d:I

    .line 231
    .line 232
    iput v8, v12, Lbw0;->d:I

    .line 233
    .line 234
    iget v8, v13, Lbw0;->e:I

    .line 235
    .line 236
    iput v8, v12, Lbw0;->e:I

    .line 237
    .line 238
    move/from16 v8, v16

    .line 239
    .line 240
    goto :goto_2

    .line 241
    :cond_9
    move/from16 v16, v8

    .line 242
    .line 243
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 244
    .line 245
    .line 246
    move-result v7

    .line 247
    move v8, v15

    .line 248
    :goto_3
    const/16 v17, 0x1

    .line 249
    .line 250
    if-ge v8, v7, :cond_c

    .line 251
    .line 252
    invoke-virtual {v1, v8}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 253
    .line 254
    .line 255
    move-result-object v10

    .line 256
    add-int/lit8 v8, v8, 0x1

    .line 257
    .line 258
    check-cast v10, Landroidx/fragment/app/e0;

    .line 259
    .line 260
    new-instance v11, Landroidx/fragment/app/d;

    .line 261
    .line 262
    invoke-direct {v11, v10, v14}, Landroidx/fragment/app/d;-><init>(Landroidx/fragment/app/e0;Z)V

    .line 263
    .line 264
    .line 265
    invoke-virtual {v2, v11}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 266
    .line 267
    .line 268
    new-instance v11, Lqc0;

    .line 269
    .line 270
    if-eqz v14, :cond_a

    .line 271
    .line 272
    if-ne v10, v3, :cond_b

    .line 273
    .line 274
    goto :goto_4

    .line 275
    :cond_a
    if-ne v10, v4, :cond_b

    .line 276
    .line 277
    :goto_4
    move/from16 v12, v17

    .line 278
    .line 279
    goto :goto_5

    .line 280
    :cond_b
    move v12, v15

    .line 281
    :goto_5
    invoke-direct {v11, v10, v14, v12}, Lqc0;-><init>(Landroidx/fragment/app/e0;ZZ)V

    .line 282
    .line 283
    .line 284
    invoke-virtual {v6, v11}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 285
    .line 286
    .line 287
    new-instance v11, Lhc0;

    .line 288
    .line 289
    invoke-direct {v11, v0, v10, v15}, Lhc0;-><init>(Landroidx/fragment/app/h;Landroidx/fragment/app/e0;B)V

    .line 290
    .line 291
    .line 292
    iget-object v10, v10, Landroidx/fragment/app/e0;->d:Ljava/util/ArrayList;

    .line 293
    .line 294
    invoke-virtual {v10, v11}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 295
    .line 296
    .line 297
    goto :goto_3

    .line 298
    :cond_c
    new-instance v1, Ljava/util/ArrayList;

    .line 299
    .line 300
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 301
    .line 302
    .line 303
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    .line 304
    .line 305
    .line 306
    move-result v7

    .line 307
    move v8, v15

    .line 308
    :cond_d
    :goto_6
    if-ge v8, v7, :cond_e

    .line 309
    .line 310
    invoke-virtual {v6, v8}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 311
    .line 312
    .line 313
    move-result-object v10

    .line 314
    add-int/lit8 v8, v8, 0x1

    .line 315
    .line 316
    move-object v11, v10

    .line 317
    check-cast v11, Lqc0;

    .line 318
    .line 319
    invoke-virtual {v11}, Landroidx/fragment/app/f;->a()Z

    .line 320
    .line 321
    .line 322
    move-result v11

    .line 323
    if-nez v11, :cond_d

    .line 324
    .line 325
    invoke-virtual {v1, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 326
    .line 327
    .line 328
    goto :goto_6

    .line 329
    :cond_e
    new-instance v6, Ljava/util/ArrayList;

    .line 330
    .line 331
    invoke-direct {v6}, Ljava/util/ArrayList;-><init>()V

    .line 332
    .line 333
    .line 334
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 335
    .line 336
    .line 337
    move-result v7

    .line 338
    move v8, v15

    .line 339
    :cond_f
    :goto_7
    if-ge v8, v7, :cond_10

    .line 340
    .line 341
    invoke-virtual {v1, v8}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 342
    .line 343
    .line 344
    move-result-object v10

    .line 345
    add-int/lit8 v8, v8, 0x1

    .line 346
    .line 347
    move-object v11, v10

    .line 348
    check-cast v11, Lqc0;

    .line 349
    .line 350
    invoke-virtual {v11}, Lqc0;->b()Lhx0;

    .line 351
    .line 352
    .line 353
    move-result-object v11

    .line 354
    if-eqz v11, :cond_f

    .line 355
    .line 356
    invoke-virtual {v6, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 357
    .line 358
    .line 359
    goto :goto_7

    .line 360
    :cond_10
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    .line 361
    .line 362
    .line 363
    move-result v1

    .line 364
    move v8, v15

    .line 365
    const/4 v7, 0x0

    .line 366
    :goto_8
    if-ge v8, v1, :cond_12

    .line 367
    .line 368
    invoke-virtual {v6, v8}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 369
    .line 370
    .line 371
    move-result-object v10

    .line 372
    add-int/lit8 v8, v8, 0x1

    .line 373
    .line 374
    check-cast v10, Lqc0;

    .line 375
    .line 376
    invoke-virtual {v10}, Lqc0;->b()Lhx0;

    .line 377
    .line 378
    .line 379
    move-result-object v11

    .line 380
    if-eqz v7, :cond_11

    .line 381
    .line 382
    if-eq v11, v7, :cond_11

    .line 383
    .line 384
    new-instance v0, Ljava/lang/StringBuilder;

    .line 385
    .line 386
    const-string v1, "Mixing framework transitions and AndroidX transitions is not allowed. Fragment "

    .line 387
    .line 388
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 389
    .line 390
    .line 391
    iget-object v1, v10, Landroidx/fragment/app/f;->a:Landroidx/fragment/app/e0;

    .line 392
    .line 393
    iget-object v1, v1, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 394
    .line 395
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 396
    .line 397
    .line 398
    iget-object v1, v10, Lqc0;->b:Ljava/lang/Object;

    .line 399
    .line 400
    const-string v2, " returned Transition "

    .line 401
    .line 402
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 403
    .line 404
    .line 405
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 406
    .line 407
    .line 408
    const-string v1, " which uses a different Transition type than other Fragments."

    .line 409
    .line 410
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 411
    .line 412
    .line 413
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 414
    .line 415
    .line 416
    move-result-object v0

    .line 417
    new-instance v1, Ljava/lang/IllegalArgumentException;

    .line 418
    .line 419
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 420
    .line 421
    .line 422
    move-result-object v0

    .line 423
    invoke-direct {v1, v0}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 424
    .line 425
    .line 426
    throw v1

    .line 427
    :cond_11
    move-object v7, v11

    .line 428
    goto :goto_8

    .line 429
    :cond_12
    if-nez v7, :cond_13

    .line 430
    .line 431
    move-object v0, v2

    .line 432
    move-object v15, v5

    .line 433
    goto/16 :goto_15

    .line 434
    .line 435
    :cond_13
    new-instance v1, Ljava/util/ArrayList;

    .line 436
    .line 437
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 438
    .line 439
    .line 440
    new-instance v8, Ljava/util/ArrayList;

    .line 441
    .line 442
    invoke-direct {v8}, Ljava/util/ArrayList;-><init>()V

    .line 443
    .line 444
    .line 445
    new-instance v10, Lya;

    .line 446
    .line 447
    invoke-direct {v10, v15}, Lsm2;-><init>(I)V

    .line 448
    .line 449
    .line 450
    new-instance v11, Ljava/util/ArrayList;

    .line 451
    .line 452
    invoke-direct {v11}, Ljava/util/ArrayList;-><init>()V

    .line 453
    .line 454
    .line 455
    new-instance v12, Ljava/util/ArrayList;

    .line 456
    .line 457
    invoke-direct {v12}, Ljava/util/ArrayList;-><init>()V

    .line 458
    .line 459
    .line 460
    move-object v13, v12

    .line 461
    new-instance v12, Lya;

    .line 462
    .line 463
    invoke-direct {v12, v15}, Lsm2;-><init>(I)V

    .line 464
    .line 465
    .line 466
    move-object/from16 v18, v13

    .line 467
    .line 468
    new-instance v13, Lya;

    .line 469
    .line 470
    invoke-direct {v13, v15}, Lsm2;-><init>(I)V

    .line 471
    .line 472
    .line 473
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    .line 474
    .line 475
    .line 476
    move-result v15

    .line 477
    const/4 v9, 0x0

    .line 478
    :goto_9
    const/16 v19, 0x0

    .line 479
    .line 480
    :goto_a
    if-ge v9, v15, :cond_20

    .line 481
    .line 482
    invoke-virtual {v6, v9}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 483
    .line 484
    .line 485
    move-result-object v20

    .line 486
    add-int/lit8 v9, v9, 0x1

    .line 487
    .line 488
    move-object/from16 p1, v1

    .line 489
    .line 490
    move-object/from16 v1, v20

    .line 491
    .line 492
    check-cast v1, Lqc0;

    .line 493
    .line 494
    iget-object v1, v1, Lqc0;->d:Ljava/lang/Object;

    .line 495
    .line 496
    if-eqz v1, :cond_1f

    .line 497
    .line 498
    if-eqz v3, :cond_1f

    .line 499
    .line 500
    move-object/from16 v20, v2

    .line 501
    .line 502
    iget-object v2, v3, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 503
    .line 504
    if-eqz v4, :cond_1e

    .line 505
    .line 506
    iget-object v11, v4, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 507
    .line 508
    invoke-virtual {v7, v1}, Lhx0;->h(Ljava/lang/Object;)Ljava/lang/Object;

    .line 509
    .line 510
    .line 511
    move-result-object v1

    .line 512
    invoke-virtual {v7, v1}, Lhx0;->y(Ljava/lang/Object;)Ljava/lang/Object;

    .line 513
    .line 514
    .line 515
    move-result-object v1

    .line 516
    move-object/from16 v21, v7

    .line 517
    .line 518
    invoke-virtual {v11}, Landroidx/fragment/app/Fragment;->getSharedElementSourceNames()Ljava/util/ArrayList;

    .line 519
    .line 520
    .line 521
    move-result-object v7

    .line 522
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 523
    .line 524
    .line 525
    move-object/from16 v22, v8

    .line 526
    .line 527
    invoke-virtual {v2}, Landroidx/fragment/app/Fragment;->getSharedElementSourceNames()Ljava/util/ArrayList;

    .line 528
    .line 529
    .line 530
    move-result-object v8

    .line 531
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 532
    .line 533
    .line 534
    move/from16 v23, v9

    .line 535
    .line 536
    invoke-virtual {v2}, Landroidx/fragment/app/Fragment;->getSharedElementTargetNames()Ljava/util/ArrayList;

    .line 537
    .line 538
    .line 539
    move-result-object v9

    .line 540
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 541
    .line 542
    .line 543
    invoke-virtual {v9}, Ljava/util/ArrayList;->size()I

    .line 544
    .line 545
    .line 546
    move-result v14

    .line 547
    move/from16 v24, v15

    .line 548
    .line 549
    const/4 v15, 0x0

    .line 550
    :goto_b
    const/4 v0, -0x1

    .line 551
    if-ge v15, v14, :cond_15

    .line 552
    .line 553
    move/from16 v18, v14

    .line 554
    .line 555
    invoke-virtual {v9, v15}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 556
    .line 557
    .line 558
    move-result-object v14

    .line 559
    invoke-virtual {v7, v14}, Ljava/util/ArrayList;->indexOf(Ljava/lang/Object;)I

    .line 560
    .line 561
    .line 562
    move-result v14

    .line 563
    if-eq v14, v0, :cond_14

    .line 564
    .line 565
    invoke-virtual {v8, v15}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 566
    .line 567
    .line 568
    move-result-object v0

    .line 569
    invoke-virtual {v7, v14, v0}, Ljava/util/ArrayList;->set(ILjava/lang/Object;)Ljava/lang/Object;

    .line 570
    .line 571
    .line 572
    :cond_14
    add-int/lit8 v15, v15, 0x1

    .line 573
    .line 574
    move/from16 v14, v18

    .line 575
    .line 576
    goto :goto_b

    .line 577
    :cond_15
    invoke-virtual {v11}, Landroidx/fragment/app/Fragment;->getSharedElementTargetNames()Ljava/util/ArrayList;

    .line 578
    .line 579
    .line 580
    move-result-object v8

    .line 581
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 582
    .line 583
    .line 584
    if-nez p2, :cond_16

    .line 585
    .line 586
    invoke-virtual {v2}, Landroidx/fragment/app/Fragment;->getExitTransitionCallback()Lcl2;

    .line 587
    .line 588
    .line 589
    invoke-virtual {v11}, Landroidx/fragment/app/Fragment;->getEnterTransitionCallback()Lcl2;

    .line 590
    .line 591
    .line 592
    new-instance v9, Li12;

    .line 593
    .line 594
    const/4 v14, 0x0

    .line 595
    invoke-direct {v9, v14, v14}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 596
    .line 597
    .line 598
    goto :goto_c

    .line 599
    :cond_16
    const/4 v14, 0x0

    .line 600
    invoke-virtual {v2}, Landroidx/fragment/app/Fragment;->getEnterTransitionCallback()Lcl2;

    .line 601
    .line 602
    .line 603
    invoke-virtual {v11}, Landroidx/fragment/app/Fragment;->getExitTransitionCallback()Lcl2;

    .line 604
    .line 605
    .line 606
    new-instance v9, Li12;

    .line 607
    .line 608
    invoke-direct {v9, v14, v14}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 609
    .line 610
    .line 611
    :goto_c
    iget-object v15, v9, Li12;->W:Ljava/lang/Object;

    .line 612
    .line 613
    if-nez v15, :cond_1d

    .line 614
    .line 615
    iget-object v9, v9, Li12;->X:Ljava/lang/Object;

    .line 616
    .line 617
    if-nez v9, :cond_1d

    .line 618
    .line 619
    invoke-virtual {v7}, Ljava/util/ArrayList;->size()I

    .line 620
    .line 621
    .line 622
    move-result v9

    .line 623
    const/4 v15, 0x0

    .line 624
    :goto_d
    if-ge v15, v9, :cond_17

    .line 625
    .line 626
    invoke-virtual {v7, v15}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 627
    .line 628
    .line 629
    move-result-object v18

    .line 630
    invoke-virtual/range {v18 .. v18}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 631
    .line 632
    .line 633
    move-object/from16 v14, v18

    .line 634
    .line 635
    check-cast v14, Ljava/lang/String;

    .line 636
    .line 637
    invoke-virtual {v8, v15}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 638
    .line 639
    .line 640
    move-result-object v18

    .line 641
    invoke-virtual/range {v18 .. v18}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 642
    .line 643
    .line 644
    move-object/from16 v0, v18

    .line 645
    .line 646
    check-cast v0, Ljava/lang/String;

    .line 647
    .line 648
    invoke-virtual {v10, v14, v0}, Lsm2;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 649
    .line 650
    .line 651
    add-int/lit8 v15, v15, 0x1

    .line 652
    .line 653
    goto :goto_d

    .line 654
    :cond_17
    invoke-static/range {v16 .. v16}, Landroidx/fragment/app/x;->K(I)Z

    .line 655
    .line 656
    .line 657
    move-result v0

    .line 658
    if-eqz v0, :cond_19

    .line 659
    .line 660
    const-string v0, ">>> entering view names <<<"

    .line 661
    .line 662
    invoke-static {v5, v0}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 663
    .line 664
    .line 665
    invoke-virtual {v8}, Ljava/util/ArrayList;->size()I

    .line 666
    .line 667
    .line 668
    move-result v0

    .line 669
    const/4 v9, 0x0

    .line 670
    :goto_e
    const-string v14, "Name: "

    .line 671
    .line 672
    if-ge v9, v0, :cond_18

    .line 673
    .line 674
    invoke-virtual {v8, v9}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 675
    .line 676
    .line 677
    move-result-object v15

    .line 678
    add-int/lit8 v9, v9, 0x1

    .line 679
    .line 680
    check-cast v15, Ljava/lang/String;

    .line 681
    .line 682
    move/from16 v18, v0

    .line 683
    .line 684
    new-instance v0, Ljava/lang/StringBuilder;

    .line 685
    .line 686
    invoke-direct {v0, v14}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 687
    .line 688
    .line 689
    invoke-virtual {v0, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 690
    .line 691
    .line 692
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 693
    .line 694
    .line 695
    move-result-object v0

    .line 696
    invoke-static {v5, v0}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 697
    .line 698
    .line 699
    move/from16 v0, v18

    .line 700
    .line 701
    goto :goto_e

    .line 702
    :cond_18
    const-string v0, ">>> exiting view names <<<"

    .line 703
    .line 704
    invoke-static {v5, v0}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 705
    .line 706
    .line 707
    invoke-virtual {v7}, Ljava/util/ArrayList;->size()I

    .line 708
    .line 709
    .line 710
    move-result v0

    .line 711
    const/4 v9, 0x0

    .line 712
    :goto_f
    if-ge v9, v0, :cond_19

    .line 713
    .line 714
    invoke-virtual {v7, v9}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 715
    .line 716
    .line 717
    move-result-object v15

    .line 718
    add-int/lit8 v9, v9, 0x1

    .line 719
    .line 720
    check-cast v15, Ljava/lang/String;

    .line 721
    .line 722
    move/from16 v18, v0

    .line 723
    .line 724
    new-instance v0, Ljava/lang/StringBuilder;

    .line 725
    .line 726
    invoke-direct {v0, v14}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 727
    .line 728
    .line 729
    invoke-virtual {v0, v15}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 730
    .line 731
    .line 732
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 733
    .line 734
    .line 735
    move-result-object v0

    .line 736
    invoke-static {v5, v0}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 737
    .line 738
    .line 739
    move/from16 v0, v18

    .line 740
    .line 741
    goto :goto_f

    .line 742
    :cond_19
    iget-object v0, v2, Landroidx/fragment/app/Fragment;->mView:Landroid/view/View;

    .line 743
    .line 744
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 745
    .line 746
    .line 747
    invoke-static {v12, v0}, Landroidx/fragment/app/h;->f(Lya;Landroid/view/View;)V

    .line 748
    .line 749
    .line 750
    invoke-virtual {v12, v7}, Lya;->m(Ljava/util/Collection;)Z

    .line 751
    .line 752
    .line 753
    invoke-virtual {v12}, Lya;->keySet()Ljava/util/Set;

    .line 754
    .line 755
    .line 756
    move-result-object v0

    .line 757
    invoke-virtual {v10, v0}, Lya;->m(Ljava/util/Collection;)Z

    .line 758
    .line 759
    .line 760
    iget-object v0, v11, Landroidx/fragment/app/Fragment;->mView:Landroid/view/View;

    .line 761
    .line 762
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 763
    .line 764
    .line 765
    invoke-static {v13, v0}, Landroidx/fragment/app/h;->f(Lya;Landroid/view/View;)V

    .line 766
    .line 767
    .line 768
    invoke-virtual {v13, v8}, Lya;->m(Ljava/util/Collection;)Z

    .line 769
    .line 770
    .line 771
    invoke-virtual {v10}, Lya;->values()Ljava/util/Collection;

    .line 772
    .line 773
    .line 774
    move-result-object v0

    .line 775
    invoke-virtual {v13, v0}, Lya;->m(Ljava/util/Collection;)Z

    .line 776
    .line 777
    .line 778
    sget-object v0, Lax0;->a:Lfx0;

    .line 779
    .line 780
    iget v0, v10, Lsm2;->Y:I

    .line 781
    .line 782
    add-int/lit8 v0, v0, -0x1

    .line 783
    .line 784
    const/4 v2, -0x1

    .line 785
    :goto_10
    if-ge v2, v0, :cond_1b

    .line 786
    .line 787
    invoke-virtual {v10, v0}, Lsm2;->j(I)Ljava/lang/Object;

    .line 788
    .line 789
    .line 790
    move-result-object v9

    .line 791
    check-cast v9, Ljava/lang/String;

    .line 792
    .line 793
    invoke-virtual {v13, v9}, Lsm2;->containsKey(Ljava/lang/Object;)Z

    .line 794
    .line 795
    .line 796
    move-result v9

    .line 797
    if-nez v9, :cond_1a

    .line 798
    .line 799
    invoke-virtual {v10, v0}, Lsm2;->h(I)Ljava/lang/Object;

    .line 800
    .line 801
    .line 802
    :cond_1a
    add-int/lit8 v0, v0, -0x1

    .line 803
    .line 804
    goto :goto_10

    .line 805
    :cond_1b
    invoke-virtual {v10}, Lya;->keySet()Ljava/util/Set;

    .line 806
    .line 807
    .line 808
    move-result-object v0

    .line 809
    invoke-virtual {v12}, Lya;->entrySet()Ljava/util/Set;

    .line 810
    .line 811
    .line 812
    move-result-object v2

    .line 813
    new-instance v9, Lrc0;

    .line 814
    .line 815
    const/4 v11, 0x0

    .line 816
    invoke-direct {v9, v0, v11}, Lrc0;-><init>(Ljava/lang/Object;B)V

    .line 817
    .line 818
    .line 819
    invoke-static {v2, v9, v11}, Lv20;->q(Ljava/util/Collection;Lkotlin/jvm/functions/Function1;Z)Z

    .line 820
    .line 821
    .line 822
    invoke-virtual {v10}, Lya;->values()Ljava/util/Collection;

    .line 823
    .line 824
    .line 825
    move-result-object v0

    .line 826
    invoke-virtual {v13}, Lya;->entrySet()Ljava/util/Set;

    .line 827
    .line 828
    .line 829
    move-result-object v2

    .line 830
    new-instance v9, Lrc0;

    .line 831
    .line 832
    invoke-direct {v9, v0, v11}, Lrc0;-><init>(Ljava/lang/Object;B)V

    .line 833
    .line 834
    .line 835
    invoke-static {v2, v9, v11}, Lv20;->q(Ljava/util/Collection;Lkotlin/jvm/functions/Function1;Z)Z

    .line 836
    .line 837
    .line 838
    invoke-virtual {v10}, Lsm2;->isEmpty()Z

    .line 839
    .line 840
    .line 841
    move-result v0

    .line 842
    if-eqz v0, :cond_1c

    .line 843
    .line 844
    new-instance v0, Ljava/lang/StringBuilder;

    .line 845
    .line 846
    const-string v2, "Ignoring shared elements transition "

    .line 847
    .line 848
    invoke-direct {v0, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 849
    .line 850
    .line 851
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 852
    .line 853
    .line 854
    const-string v1, " between "

    .line 855
    .line 856
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 857
    .line 858
    .line 859
    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 860
    .line 861
    .line 862
    const-string v1, " and "

    .line 863
    .line 864
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 865
    .line 866
    .line 867
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 868
    .line 869
    .line 870
    const-string v1, " as there are no matching elements in both the entering and exiting fragment. In order to run a SharedElementTransition, both fragments involved must have the element."

    .line 871
    .line 872
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 873
    .line 874
    .line 875
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 876
    .line 877
    .line 878
    move-result-object v0

    .line 879
    invoke-static {v5, v0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 880
    .line 881
    .line 882
    invoke-virtual/range {p1 .. p1}, Ljava/util/ArrayList;->clear()V

    .line 883
    .line 884
    .line 885
    invoke-virtual/range {v22 .. v22}, Ljava/util/ArrayList;->clear()V

    .line 886
    .line 887
    .line 888
    move-object/from16 v1, p1

    .line 889
    .line 890
    move-object/from16 v18, v7

    .line 891
    .line 892
    move-object v11, v8

    .line 893
    move-object/from16 v2, v20

    .line 894
    .line 895
    move-object/from16 v7, v21

    .line 896
    .line 897
    move-object/from16 v8, v22

    .line 898
    .line 899
    move/from16 v9, v23

    .line 900
    .line 901
    move/from16 v15, v24

    .line 902
    .line 903
    goto/16 :goto_9

    .line 904
    .line 905
    :cond_1c
    move-object/from16 v19, v1

    .line 906
    .line 907
    move-object/from16 v18, v7

    .line 908
    .line 909
    move-object v11, v8

    .line 910
    move-object/from16 v2, v20

    .line 911
    .line 912
    move-object/from16 v7, v21

    .line 913
    .line 914
    move-object/from16 v8, v22

    .line 915
    .line 916
    move/from16 v9, v23

    .line 917
    .line 918
    move/from16 v15, v24

    .line 919
    .line 920
    move-object/from16 v1, p1

    .line 921
    .line 922
    goto/16 :goto_a

    .line 923
    .line 924
    :cond_1d
    invoke-static {}, Lkk;->a()V

    .line 925
    .line 926
    .line 927
    return-void

    .line 928
    :cond_1e
    :goto_11
    move-object/from16 v21, v7

    .line 929
    .line 930
    move-object/from16 v22, v8

    .line 931
    .line 932
    move/from16 v23, v9

    .line 933
    .line 934
    move/from16 v24, v15

    .line 935
    .line 936
    goto :goto_12

    .line 937
    :cond_1f
    move-object/from16 v20, v2

    .line 938
    .line 939
    goto :goto_11

    .line 940
    :goto_12
    move-object/from16 v1, p1

    .line 941
    .line 942
    move-object/from16 v2, v20

    .line 943
    .line 944
    move-object/from16 v7, v21

    .line 945
    .line 946
    move-object/from16 v8, v22

    .line 947
    .line 948
    move/from16 v9, v23

    .line 949
    .line 950
    move/from16 v15, v24

    .line 951
    .line 952
    goto/16 :goto_a

    .line 953
    .line 954
    :cond_20
    move-object/from16 p1, v1

    .line 955
    .line 956
    move-object/from16 v20, v2

    .line 957
    .line 958
    move-object/from16 v21, v7

    .line 959
    .line 960
    move-object/from16 v22, v8

    .line 961
    .line 962
    if-nez v19, :cond_22

    .line 963
    .line 964
    invoke-virtual {v6}, Ljava/util/ArrayList;->isEmpty()Z

    .line 965
    .line 966
    .line 967
    move-result v0

    .line 968
    if-nez v0, :cond_21

    .line 969
    .line 970
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    .line 971
    .line 972
    .line 973
    move-result v0

    .line 974
    const/4 v1, 0x0

    .line 975
    :goto_13
    if-ge v1, v0, :cond_21

    .line 976
    .line 977
    invoke-virtual {v6, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 978
    .line 979
    .line 980
    move-result-object v2

    .line 981
    add-int/lit8 v1, v1, 0x1

    .line 982
    .line 983
    check-cast v2, Lqc0;

    .line 984
    .line 985
    iget-object v2, v2, Lqc0;->b:Ljava/lang/Object;

    .line 986
    .line 987
    if-nez v2, :cond_22

    .line 988
    .line 989
    goto :goto_13

    .line 990
    :cond_21
    move-object v15, v5

    .line 991
    move-object/from16 v0, v20

    .line 992
    .line 993
    goto :goto_15

    .line 994
    :cond_22
    new-instance v1, Landroidx/fragment/app/g;

    .line 995
    .line 996
    move-object/from16 v7, p1

    .line 997
    .line 998
    move/from16 v14, p2

    .line 999
    .line 1000
    move-object v15, v5

    .line 1001
    move-object v2, v6

    .line 1002
    move-object v9, v10

    .line 1003
    move-object v10, v11

    .line 1004
    move-object/from16 v11, v18

    .line 1005
    .line 1006
    move-object/from16 v6, v19

    .line 1007
    .line 1008
    move-object/from16 v0, v20

    .line 1009
    .line 1010
    move-object/from16 v5, v21

    .line 1011
    .line 1012
    move-object/from16 v8, v22

    .line 1013
    .line 1014
    invoke-direct/range {v1 .. v14}, Landroidx/fragment/app/g;-><init>(Ljava/util/ArrayList;Landroidx/fragment/app/e0;Landroidx/fragment/app/e0;Lhx0;Ljava/lang/Object;Ljava/util/ArrayList;Ljava/util/ArrayList;Lya;Ljava/util/ArrayList;Ljava/util/ArrayList;Lya;Lya;Z)V

    .line 1015
    .line 1016
    .line 1017
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 1018
    .line 1019
    .line 1020
    move-result v3

    .line 1021
    const/4 v11, 0x0

    .line 1022
    :goto_14
    if-ge v11, v3, :cond_23

    .line 1023
    .line 1024
    invoke-virtual {v2, v11}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1025
    .line 1026
    .line 1027
    move-result-object v4

    .line 1028
    add-int/lit8 v11, v11, 0x1

    .line 1029
    .line 1030
    check-cast v4, Lqc0;

    .line 1031
    .line 1032
    iget-object v4, v4, Landroidx/fragment/app/f;->a:Landroidx/fragment/app/e0;

    .line 1033
    .line 1034
    iget-object v4, v4, Landroidx/fragment/app/e0;->j:Ljava/util/ArrayList;

    .line 1035
    .line 1036
    invoke-virtual {v4, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1037
    .line 1038
    .line 1039
    goto :goto_14

    .line 1040
    :cond_23
    :goto_15
    new-instance v1, Ljava/util/ArrayList;

    .line 1041
    .line 1042
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 1043
    .line 1044
    .line 1045
    new-instance v2, Ljava/util/ArrayList;

    .line 1046
    .line 1047
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 1048
    .line 1049
    .line 1050
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 1051
    .line 1052
    .line 1053
    move-result v3

    .line 1054
    const/4 v11, 0x0

    .line 1055
    :goto_16
    if-ge v11, v3, :cond_24

    .line 1056
    .line 1057
    invoke-virtual {v0, v11}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1058
    .line 1059
    .line 1060
    move-result-object v4

    .line 1061
    add-int/lit8 v11, v11, 0x1

    .line 1062
    .line 1063
    check-cast v4, Landroidx/fragment/app/d;

    .line 1064
    .line 1065
    iget-object v4, v4, Landroidx/fragment/app/f;->a:Landroidx/fragment/app/e0;

    .line 1066
    .line 1067
    iget-object v4, v4, Landroidx/fragment/app/e0;->k:Ljava/util/ArrayList;

    .line 1068
    .line 1069
    invoke-static {v4, v2}, Lv20;->o(Ljava/lang/Iterable;Ljava/util/AbstractCollection;)V

    .line 1070
    .line 1071
    .line 1072
    goto :goto_16

    .line 1073
    :cond_24
    invoke-virtual {v2}, Ljava/util/ArrayList;->isEmpty()Z

    .line 1074
    .line 1075
    .line 1076
    move-result v2

    .line 1077
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 1078
    .line 1079
    .line 1080
    move-result v3

    .line 1081
    const/4 v4, 0x0

    .line 1082
    const/4 v11, 0x0

    .line 1083
    :cond_25
    :goto_17
    if-ge v4, v3, :cond_29

    .line 1084
    .line 1085
    invoke-virtual {v0, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1086
    .line 1087
    .line 1088
    move-result-object v5

    .line 1089
    add-int/lit8 v4, v4, 0x1

    .line 1090
    .line 1091
    check-cast v5, Landroidx/fragment/app/d;

    .line 1092
    .line 1093
    move-object/from16 v6, p0

    .line 1094
    .line 1095
    iget-object v7, v6, Landroidx/fragment/app/h;->a:Landroid/view/ViewGroup;

    .line 1096
    .line 1097
    invoke-virtual {v7}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 1098
    .line 1099
    .line 1100
    move-result-object v7

    .line 1101
    iget-object v8, v5, Landroidx/fragment/app/f;->a:Landroidx/fragment/app/e0;

    .line 1102
    .line 1103
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1104
    .line 1105
    .line 1106
    invoke-virtual {v5, v7}, Landroidx/fragment/app/d;->b(Landroid/content/Context;)Ltl0;

    .line 1107
    .line 1108
    .line 1109
    move-result-object v7

    .line 1110
    if-eqz v7, :cond_25

    .line 1111
    .line 1112
    iget-object v7, v7, Ltl0;->Y:Ljava/lang/Object;

    .line 1113
    .line 1114
    check-cast v7, Landroid/animation/AnimatorSet;

    .line 1115
    .line 1116
    if-nez v7, :cond_26

    .line 1117
    .line 1118
    invoke-virtual {v1, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1119
    .line 1120
    .line 1121
    goto :goto_17

    .line 1122
    :cond_26
    iget-object v7, v8, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 1123
    .line 1124
    iget-object v9, v8, Landroidx/fragment/app/e0;->k:Ljava/util/ArrayList;

    .line 1125
    .line 1126
    invoke-virtual {v9}, Ljava/util/ArrayList;->isEmpty()Z

    .line 1127
    .line 1128
    .line 1129
    move-result v9

    .line 1130
    if-nez v9, :cond_27

    .line 1131
    .line 1132
    invoke-static/range {v16 .. v16}, Landroidx/fragment/app/x;->K(I)Z

    .line 1133
    .line 1134
    .line 1135
    move-result v5

    .line 1136
    if-eqz v5, :cond_25

    .line 1137
    .line 1138
    new-instance v5, Ljava/lang/StringBuilder;

    .line 1139
    .line 1140
    const-string v8, "Ignoring Animator set on "

    .line 1141
    .line 1142
    invoke-direct {v5, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 1143
    .line 1144
    .line 1145
    invoke-virtual {v5, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 1146
    .line 1147
    .line 1148
    const-string v7, " as this Fragment was involved in a Transition."

    .line 1149
    .line 1150
    invoke-virtual {v5, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1151
    .line 1152
    .line 1153
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 1154
    .line 1155
    .line 1156
    move-result-object v5

    .line 1157
    invoke-static {v15, v5}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 1158
    .line 1159
    .line 1160
    goto :goto_17

    .line 1161
    :cond_27
    iget v7, v8, Landroidx/fragment/app/e0;->a:I

    .line 1162
    .line 1163
    const/4 v9, 0x3

    .line 1164
    if-ne v7, v9, :cond_28

    .line 1165
    .line 1166
    const/4 v7, 0x0

    .line 1167
    iput-boolean v7, v8, Landroidx/fragment/app/e0;->i:Z

    .line 1168
    .line 1169
    :cond_28
    new-instance v9, Landroidx/fragment/app/e;

    .line 1170
    .line 1171
    invoke-direct {v9, v5}, Landroidx/fragment/app/e;-><init>(Landroidx/fragment/app/d;)V

    .line 1172
    .line 1173
    .line 1174
    iget-object v5, v8, Landroidx/fragment/app/e0;->j:Ljava/util/ArrayList;

    .line 1175
    .line 1176
    invoke-virtual {v5, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1177
    .line 1178
    .line 1179
    move/from16 v11, v17

    .line 1180
    .line 1181
    goto :goto_17

    .line 1182
    :cond_29
    const/4 v7, 0x0

    .line 1183
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 1184
    .line 1185
    .line 1186
    move-result v0

    .line 1187
    :cond_2a
    :goto_18
    if-ge v7, v0, :cond_2d

    .line 1188
    .line 1189
    invoke-virtual {v1, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1190
    .line 1191
    .line 1192
    move-result-object v3

    .line 1193
    add-int/lit8 v7, v7, 0x1

    .line 1194
    .line 1195
    check-cast v3, Landroidx/fragment/app/d;

    .line 1196
    .line 1197
    iget-object v4, v3, Landroidx/fragment/app/f;->a:Landroidx/fragment/app/e0;

    .line 1198
    .line 1199
    iget-object v5, v4, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 1200
    .line 1201
    const-string v6, "Ignoring Animation set on "

    .line 1202
    .line 1203
    if-nez v2, :cond_2b

    .line 1204
    .line 1205
    invoke-static/range {v16 .. v16}, Landroidx/fragment/app/x;->K(I)Z

    .line 1206
    .line 1207
    .line 1208
    move-result v3

    .line 1209
    if-eqz v3, :cond_2a

    .line 1210
    .line 1211
    new-instance v3, Ljava/lang/StringBuilder;

    .line 1212
    .line 1213
    invoke-direct {v3, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 1214
    .line 1215
    .line 1216
    invoke-virtual {v3, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 1217
    .line 1218
    .line 1219
    const-string v4, " as Animations cannot run alongside Transitions."

    .line 1220
    .line 1221
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1222
    .line 1223
    .line 1224
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 1225
    .line 1226
    .line 1227
    move-result-object v3

    .line 1228
    invoke-static {v15, v3}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 1229
    .line 1230
    .line 1231
    goto :goto_18

    .line 1232
    :cond_2b
    if-eqz v11, :cond_2c

    .line 1233
    .line 1234
    invoke-static/range {v16 .. v16}, Landroidx/fragment/app/x;->K(I)Z

    .line 1235
    .line 1236
    .line 1237
    move-result v3

    .line 1238
    if-eqz v3, :cond_2a

    .line 1239
    .line 1240
    new-instance v3, Ljava/lang/StringBuilder;

    .line 1241
    .line 1242
    invoke-direct {v3, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 1243
    .line 1244
    .line 1245
    invoke-virtual {v3, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 1246
    .line 1247
    .line 1248
    const-string v4, " as Animations cannot run alongside Animators."

    .line 1249
    .line 1250
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 1251
    .line 1252
    .line 1253
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 1254
    .line 1255
    .line 1256
    move-result-object v3

    .line 1257
    invoke-static {v15, v3}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 1258
    .line 1259
    .line 1260
    goto :goto_18

    .line 1261
    :cond_2c
    new-instance v5, Landroidx/fragment/app/c;

    .line 1262
    .line 1263
    invoke-direct {v5, v3}, Landroidx/fragment/app/c;-><init>(Landroidx/fragment/app/d;)V

    .line 1264
    .line 1265
    .line 1266
    iget-object v3, v4, Landroidx/fragment/app/e0;->j:Ljava/util/ArrayList;

    .line 1267
    .line 1268
    invoke-virtual {v3, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 1269
    .line 1270
    .line 1271
    goto :goto_18

    .line 1272
    :cond_2d
    return-void
.end method

.method public final c(Ljava/util/ArrayList;)V
    .locals 6

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    const/4 v2, 0x0

    .line 11
    move v3, v2

    .line 12
    :goto_0
    if-ge v3, v1, :cond_0

    .line 13
    .line 14
    invoke-virtual {p1, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v4

    .line 18
    add-int/lit8 v3, v3, 0x1

    .line 19
    .line 20
    check-cast v4, Landroidx/fragment/app/e0;

    .line 21
    .line 22
    iget-object v4, v4, Landroidx/fragment/app/e0;->k:Ljava/util/ArrayList;

    .line 23
    .line 24
    invoke-static {v4, v0}, Lv20;->o(Ljava/lang/Iterable;Ljava/util/AbstractCollection;)V

    .line 25
    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_0
    invoke-static {v0}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    invoke-static {v0}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    invoke-interface {v0}, Ljava/util/List;->size()I

    .line 37
    .line 38
    .line 39
    move-result v1

    .line 40
    move v3, v2

    .line 41
    :goto_1
    if-ge v3, v1, :cond_1

    .line 42
    .line 43
    invoke-interface {v0, v3}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    move-result-object v4

    .line 47
    check-cast v4, Lxn2;

    .line 48
    .line 49
    iget-object v5, p0, Landroidx/fragment/app/h;->a:Landroid/view/ViewGroup;

    .line 50
    .line 51
    invoke-virtual {v4, v5}, Lxn2;->c(Landroid/view/ViewGroup;)V

    .line 52
    .line 53
    .line 54
    add-int/lit8 v3, v3, 0x1

    .line 55
    .line 56
    goto :goto_1

    .line 57
    :cond_1
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 58
    .line 59
    .line 60
    move-result v0

    .line 61
    move v1, v2

    .line 62
    :goto_2
    if-ge v1, v0, :cond_2

    .line 63
    .line 64
    invoke-virtual {p1, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 65
    .line 66
    .line 67
    move-result-object v3

    .line 68
    check-cast v3, Landroidx/fragment/app/e0;

    .line 69
    .line 70
    invoke-virtual {p0, v3}, Landroidx/fragment/app/h;->a(Landroidx/fragment/app/e0;)V

    .line 71
    .line 72
    .line 73
    add-int/lit8 v1, v1, 0x1

    .line 74
    .line 75
    goto :goto_2

    .line 76
    :cond_2
    invoke-static {p1}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 77
    .line 78
    .line 79
    move-result-object p0

    .line 80
    invoke-interface {p0}, Ljava/util/List;->size()I

    .line 81
    .line 82
    .line 83
    move-result p1

    .line 84
    :goto_3
    if-ge v2, p1, :cond_4

    .line 85
    .line 86
    invoke-interface {p0, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 87
    .line 88
    .line 89
    move-result-object v0

    .line 90
    check-cast v0, Landroidx/fragment/app/e0;

    .line 91
    .line 92
    iget-object v1, v0, Landroidx/fragment/app/e0;->k:Ljava/util/ArrayList;

    .line 93
    .line 94
    invoke-virtual {v1}, Ljava/util/ArrayList;->isEmpty()Z

    .line 95
    .line 96
    .line 97
    move-result v1

    .line 98
    if-eqz v1, :cond_3

    .line 99
    .line 100
    invoke-virtual {v0}, Landroidx/fragment/app/e0;->b()V

    .line 101
    .line 102
    .line 103
    :cond_3
    add-int/lit8 v2, v2, 0x1

    .line 104
    .line 105
    goto :goto_3

    .line 106
    :cond_4
    return-void
.end method

.method public final d(IILandroidx/fragment/app/a0;)V
    .locals 3

    .line 1
    iget-object v0, p0, Landroidx/fragment/app/h;->b:Ljava/util/ArrayList;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object v1, p3, Landroidx/fragment/app/a0;->c:Landroidx/fragment/app/Fragment;

    .line 5
    .line 6
    invoke-virtual {p0, v1}, Landroidx/fragment/app/h;->g(Landroidx/fragment/app/Fragment;)Landroidx/fragment/app/e0;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    if-nez v1, :cond_1

    .line 11
    .line 12
    iget-object v1, p3, Landroidx/fragment/app/a0;->c:Landroidx/fragment/app/Fragment;

    .line 13
    .line 14
    iget-boolean v2, v1, Landroidx/fragment/app/Fragment;->mTransitioning:Z

    .line 15
    .line 16
    if-eqz v2, :cond_0

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Landroidx/fragment/app/h;->h(Landroidx/fragment/app/Fragment;)Landroidx/fragment/app/e0;

    .line 19
    .line 20
    .line 21
    move-result-object v1

    .line 22
    goto :goto_0

    .line 23
    :cond_0
    const/4 v1, 0x0

    .line 24
    :cond_1
    :goto_0
    if-eqz v1, :cond_2

    .line 25
    .line 26
    invoke-virtual {v1, p1, p2}, Landroidx/fragment/app/e0;->d(II)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 27
    .line 28
    .line 29
    monitor-exit v0

    .line 30
    return-void

    .line 31
    :cond_2
    :try_start_1
    new-instance v1, Landroidx/fragment/app/e0;

    .line 32
    .line 33
    invoke-direct {v1, p1, p2, p3}, Landroidx/fragment/app/e0;-><init>(IILandroidx/fragment/app/a0;)V

    .line 34
    .line 35
    .line 36
    iget-object p1, p0, Landroidx/fragment/app/h;->b:Ljava/util/ArrayList;

    .line 37
    .line 38
    invoke-virtual {p1, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 39
    .line 40
    .line 41
    new-instance p1, Landroidx/fragment/app/d0;

    .line 42
    .line 43
    invoke-direct {p1, p0, v1}, Landroidx/fragment/app/d0;-><init>(Landroidx/fragment/app/h;Landroidx/fragment/app/e0;)V

    .line 44
    .line 45
    .line 46
    iget-object p2, v1, Landroidx/fragment/app/e0;->d:Ljava/util/ArrayList;

    .line 47
    .line 48
    invoke-virtual {p2, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 49
    .line 50
    .line 51
    new-instance p1, Lhc0;

    .line 52
    .line 53
    const/4 p2, 0x1

    .line 54
    invoke-direct {p1, p0, v1, p2}, Lhc0;-><init>(Landroidx/fragment/app/h;Landroidx/fragment/app/e0;B)V

    .line 55
    .line 56
    .line 57
    iget-object p0, v1, Landroidx/fragment/app/e0;->d:Ljava/util/ArrayList;

    .line 58
    .line 59
    invoke-virtual {p0, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 60
    .line 61
    .line 62
    monitor-exit v0

    .line 63
    return-void

    .line 64
    :catchall_0
    move-exception p0

    .line 65
    monitor-exit v0

    .line 66
    throw p0
.end method

.method public final e()V
    .locals 10

    .line 1
    iget-boolean v0, p0, Landroidx/fragment/app/h;->f:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    iget-object v0, p0, Landroidx/fragment/app/h;->a:Landroid/view/ViewGroup;

    .line 7
    .line 8
    invoke-virtual {v0}, Landroid/view/View;->isAttachedToWindow()Z

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    const/4 v1, 0x0

    .line 13
    if-nez v0, :cond_1

    .line 14
    .line 15
    invoke-virtual {p0}, Landroidx/fragment/app/h;->i()V

    .line 16
    .line 17
    .line 18
    iput-boolean v1, p0, Landroidx/fragment/app/h;->e:Z

    .line 19
    .line 20
    return-void

    .line 21
    :cond_1
    iget-object v0, p0, Landroidx/fragment/app/h;->b:Ljava/util/ArrayList;

    .line 22
    .line 23
    monitor-enter v0

    .line 24
    :try_start_0
    iget-object v2, p0, Landroidx/fragment/app/h;->c:Ljava/util/ArrayList;

    .line 25
    .line 26
    new-instance v3, Ljava/util/ArrayList;

    .line 27
    .line 28
    invoke-direct {v3, v2}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 29
    .line 30
    .line 31
    iget-object v2, p0, Landroidx/fragment/app/h;->c:Ljava/util/ArrayList;

    .line 32
    .line 33
    invoke-virtual {v2}, Ljava/util/ArrayList;->clear()V

    .line 34
    .line 35
    .line 36
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 37
    .line 38
    .line 39
    move-result v2

    .line 40
    move v4, v1

    .line 41
    :goto_0
    const/4 v5, 0x1

    .line 42
    if-ge v4, v2, :cond_4

    .line 43
    .line 44
    invoke-virtual {v3, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object v6

    .line 48
    add-int/lit8 v4, v4, 0x1

    .line 49
    .line 50
    check-cast v6, Landroidx/fragment/app/e0;

    .line 51
    .line 52
    iget-object v7, p0, Landroidx/fragment/app/h;->b:Ljava/util/ArrayList;

    .line 53
    .line 54
    invoke-virtual {v7}, Ljava/util/ArrayList;->isEmpty()Z

    .line 55
    .line 56
    .line 57
    move-result v7

    .line 58
    if-nez v7, :cond_2

    .line 59
    .line 60
    iget-object v7, v6, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 61
    .line 62
    iget-boolean v7, v7, Landroidx/fragment/app/Fragment;->mTransitioning:Z

    .line 63
    .line 64
    if-nez v7, :cond_3

    .line 65
    .line 66
    :cond_2
    move v5, v1

    .line 67
    :cond_3
    iput-boolean v5, v6, Landroidx/fragment/app/e0;->g:Z

    .line 68
    .line 69
    goto :goto_0

    .line 70
    :cond_4
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 71
    .line 72
    .line 73
    move-result v2

    .line 74
    move v4, v1

    .line 75
    :cond_5
    :goto_1
    const/4 v6, 0x2

    .line 76
    if-ge v4, v2, :cond_9

    .line 77
    .line 78
    invoke-virtual {v3, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 79
    .line 80
    .line 81
    move-result-object v7

    .line 82
    add-int/lit8 v4, v4, 0x1

    .line 83
    .line 84
    check-cast v7, Landroidx/fragment/app/e0;

    .line 85
    .line 86
    iget-boolean v8, p0, Landroidx/fragment/app/h;->d:Z

    .line 87
    .line 88
    if-eqz v8, :cond_7

    .line 89
    .line 90
    invoke-static {v6}, Landroidx/fragment/app/x;->K(I)Z

    .line 91
    .line 92
    .line 93
    move-result v6

    .line 94
    if-eqz v6, :cond_6

    .line 95
    .line 96
    const-string v6, "FragmentManager"

    .line 97
    .line 98
    new-instance v8, Ljava/lang/StringBuilder;

    .line 99
    .line 100
    invoke-direct {v8}, Ljava/lang/StringBuilder;-><init>()V

    .line 101
    .line 102
    .line 103
    const-string v9, "SpecialEffectsController: Completing non-seekable operation "

    .line 104
    .line 105
    invoke-virtual {v8, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 106
    .line 107
    .line 108
    invoke-virtual {v8, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 109
    .line 110
    .line 111
    invoke-virtual {v8}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 112
    .line 113
    .line 114
    move-result-object v8

    .line 115
    invoke-static {v6, v8}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 116
    .line 117
    .line 118
    :cond_6
    invoke-virtual {v7}, Landroidx/fragment/app/e0;->b()V

    .line 119
    .line 120
    .line 121
    goto :goto_2

    .line 122
    :cond_7
    invoke-static {v6}, Landroidx/fragment/app/x;->K(I)Z

    .line 123
    .line 124
    .line 125
    move-result v6

    .line 126
    if-eqz v6, :cond_8

    .line 127
    .line 128
    const-string v6, "FragmentManager"

    .line 129
    .line 130
    new-instance v8, Ljava/lang/StringBuilder;

    .line 131
    .line 132
    invoke-direct {v8}, Ljava/lang/StringBuilder;-><init>()V

    .line 133
    .line 134
    .line 135
    const-string v9, "SpecialEffectsController: Cancelling operation "

    .line 136
    .line 137
    invoke-virtual {v8, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 138
    .line 139
    .line 140
    invoke-virtual {v8, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 141
    .line 142
    .line 143
    invoke-virtual {v8}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 144
    .line 145
    .line 146
    move-result-object v8

    .line 147
    invoke-static {v6, v8}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 148
    .line 149
    .line 150
    :cond_8
    iget-object v6, p0, Landroidx/fragment/app/h;->a:Landroid/view/ViewGroup;

    .line 151
    .line 152
    invoke-virtual {v7, v6}, Landroidx/fragment/app/e0;->a(Landroid/view/ViewGroup;)V

    .line 153
    .line 154
    .line 155
    :goto_2
    iput-boolean v1, p0, Landroidx/fragment/app/h;->d:Z

    .line 156
    .line 157
    iget-boolean v6, v7, Landroidx/fragment/app/e0;->f:Z

    .line 158
    .line 159
    if-nez v6, :cond_5

    .line 160
    .line 161
    iget-object v6, p0, Landroidx/fragment/app/h;->c:Ljava/util/ArrayList;

    .line 162
    .line 163
    invoke-virtual {v6, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 164
    .line 165
    .line 166
    goto :goto_1

    .line 167
    :cond_9
    iget-object v2, p0, Landroidx/fragment/app/h;->b:Ljava/util/ArrayList;

    .line 168
    .line 169
    invoke-virtual {v2}, Ljava/util/ArrayList;->isEmpty()Z

    .line 170
    .line 171
    .line 172
    move-result v2

    .line 173
    if-nez v2, :cond_13

    .line 174
    .line 175
    invoke-virtual {p0}, Landroidx/fragment/app/h;->n()V

    .line 176
    .line 177
    .line 178
    iget-object v2, p0, Landroidx/fragment/app/h;->b:Ljava/util/ArrayList;

    .line 179
    .line 180
    new-instance v3, Ljava/util/ArrayList;

    .line 181
    .line 182
    invoke-direct {v3, v2}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 183
    .line 184
    .line 185
    invoke-virtual {v3}, Ljava/util/ArrayList;->isEmpty()Z

    .line 186
    .line 187
    .line 188
    move-result v2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 189
    if-eqz v2, :cond_a

    .line 190
    .line 191
    monitor-exit v0

    .line 192
    return-void

    .line 193
    :cond_a
    :try_start_1
    iget-object v2, p0, Landroidx/fragment/app/h;->b:Ljava/util/ArrayList;

    .line 194
    .line 195
    invoke-virtual {v2}, Ljava/util/ArrayList;->clear()V

    .line 196
    .line 197
    .line 198
    iget-object v2, p0, Landroidx/fragment/app/h;->c:Ljava/util/ArrayList;

    .line 199
    .line 200
    invoke-virtual {v2, v3}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 201
    .line 202
    .line 203
    invoke-static {v6}, Landroidx/fragment/app/x;->K(I)Z

    .line 204
    .line 205
    .line 206
    move-result v2

    .line 207
    if-eqz v2, :cond_b

    .line 208
    .line 209
    const-string v2, "FragmentManager"

    .line 210
    .line 211
    const-string v4, "SpecialEffectsController: Executing pending operations"

    .line 212
    .line 213
    invoke-static {v2, v4}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 214
    .line 215
    .line 216
    :cond_b
    iget-boolean v2, p0, Landroidx/fragment/app/h;->e:Z

    .line 217
    .line 218
    invoke-virtual {p0, v3, v2}, Landroidx/fragment/app/h;->b(Ljava/util/ArrayList;Z)V

    .line 219
    .line 220
    .line 221
    invoke-static {v3}, Landroidx/fragment/app/h;->k(Ljava/util/ArrayList;)Z

    .line 222
    .line 223
    .line 224
    move-result v2

    .line 225
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 226
    .line 227
    .line 228
    move-result v4

    .line 229
    move v8, v1

    .line 230
    move v7, v5

    .line 231
    :cond_c
    :goto_3
    if-ge v8, v4, :cond_d

    .line 232
    .line 233
    invoke-virtual {v3, v8}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 234
    .line 235
    .line 236
    move-result-object v9

    .line 237
    add-int/lit8 v8, v8, 0x1

    .line 238
    .line 239
    check-cast v9, Landroidx/fragment/app/e0;

    .line 240
    .line 241
    iget-object v9, v9, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 242
    .line 243
    iget-boolean v9, v9, Landroidx/fragment/app/Fragment;->mTransitioning:Z

    .line 244
    .line 245
    if-nez v9, :cond_c

    .line 246
    .line 247
    move v7, v1

    .line 248
    goto :goto_3

    .line 249
    :cond_d
    if-eqz v7, :cond_e

    .line 250
    .line 251
    if-eqz v2, :cond_f

    .line 252
    .line 253
    :cond_e
    move v5, v1

    .line 254
    :cond_f
    iput-boolean v5, p0, Landroidx/fragment/app/h;->d:Z

    .line 255
    .line 256
    invoke-static {v6}, Landroidx/fragment/app/x;->K(I)Z

    .line 257
    .line 258
    .line 259
    move-result v4

    .line 260
    if-eqz v4, :cond_10

    .line 261
    .line 262
    const-string v4, "FragmentManager"

    .line 263
    .line 264
    new-instance v5, Ljava/lang/StringBuilder;

    .line 265
    .line 266
    invoke-direct {v5}, Ljava/lang/StringBuilder;-><init>()V

    .line 267
    .line 268
    .line 269
    const-string v8, "SpecialEffectsController: Operation seekable = "

    .line 270
    .line 271
    invoke-virtual {v5, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 272
    .line 273
    .line 274
    invoke-virtual {v5, v2}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 275
    .line 276
    .line 277
    const-string v8, " \ntransition = "

    .line 278
    .line 279
    invoke-virtual {v5, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 280
    .line 281
    .line 282
    invoke-virtual {v5, v7}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 283
    .line 284
    .line 285
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 286
    .line 287
    .line 288
    move-result-object v5

    .line 289
    invoke-static {v4, v5}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 290
    .line 291
    .line 292
    :cond_10
    if-nez v7, :cond_11

    .line 293
    .line 294
    invoke-virtual {p0, v3}, Landroidx/fragment/app/h;->m(Ljava/util/ArrayList;)V

    .line 295
    .line 296
    .line 297
    invoke-virtual {p0, v3}, Landroidx/fragment/app/h;->c(Ljava/util/ArrayList;)V

    .line 298
    .line 299
    .line 300
    goto :goto_5

    .line 301
    :cond_11
    if-eqz v2, :cond_12

    .line 302
    .line 303
    invoke-virtual {p0, v3}, Landroidx/fragment/app/h;->m(Ljava/util/ArrayList;)V

    .line 304
    .line 305
    .line 306
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 307
    .line 308
    .line 309
    move-result v2

    .line 310
    move v4, v1

    .line 311
    :goto_4
    if-ge v4, v2, :cond_12

    .line 312
    .line 313
    invoke-virtual {v3, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 314
    .line 315
    .line 316
    move-result-object v5

    .line 317
    check-cast v5, Landroidx/fragment/app/e0;

    .line 318
    .line 319
    invoke-virtual {p0, v5}, Landroidx/fragment/app/h;->a(Landroidx/fragment/app/e0;)V

    .line 320
    .line 321
    .line 322
    add-int/lit8 v4, v4, 0x1

    .line 323
    .line 324
    goto :goto_4

    .line 325
    :cond_12
    :goto_5
    iput-boolean v1, p0, Landroidx/fragment/app/h;->e:Z

    .line 326
    .line 327
    invoke-static {v6}, Landroidx/fragment/app/x;->K(I)Z

    .line 328
    .line 329
    .line 330
    move-result p0

    .line 331
    if-eqz p0, :cond_13

    .line 332
    .line 333
    const-string p0, "FragmentManager"

    .line 334
    .line 335
    const-string v1, "SpecialEffectsController: Finished executing pending operations"

    .line 336
    .line 337
    invoke-static {p0, v1}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 338
    .line 339
    .line 340
    :cond_13
    monitor-exit v0

    .line 341
    return-void

    .line 342
    :catchall_0
    move-exception p0

    .line 343
    monitor-exit v0

    .line 344
    throw p0
.end method

.method public final g(Landroidx/fragment/app/Fragment;)Landroidx/fragment/app/e0;
    .locals 5

    .line 1
    iget-object p0, p0, Landroidx/fragment/app/h;->b:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    :cond_0
    if-ge v1, v0, :cond_1

    .line 9
    .line 10
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object v2

    .line 14
    add-int/lit8 v1, v1, 0x1

    .line 15
    .line 16
    move-object v3, v2

    .line 17
    check-cast v3, Landroidx/fragment/app/e0;

    .line 18
    .line 19
    iget-object v4, v3, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 20
    .line 21
    invoke-virtual {v4, p1}, Landroidx/fragment/app/Fragment;->equals(Ljava/lang/Object;)Z

    .line 22
    .line 23
    .line 24
    move-result v4

    .line 25
    if-eqz v4, :cond_0

    .line 26
    .line 27
    iget-boolean v3, v3, Landroidx/fragment/app/e0;->e:Z

    .line 28
    .line 29
    if-nez v3, :cond_0

    .line 30
    .line 31
    goto :goto_0

    .line 32
    :cond_1
    const/4 v2, 0x0

    .line 33
    :goto_0
    check-cast v2, Landroidx/fragment/app/e0;

    .line 34
    .line 35
    return-object v2
.end method

.method public final h(Landroidx/fragment/app/Fragment;)Landroidx/fragment/app/e0;
    .locals 5

    .line 1
    iget-object p0, p0, Landroidx/fragment/app/h;->c:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    :cond_0
    if-ge v1, v0, :cond_1

    .line 9
    .line 10
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object v2

    .line 14
    add-int/lit8 v1, v1, 0x1

    .line 15
    .line 16
    move-object v3, v2

    .line 17
    check-cast v3, Landroidx/fragment/app/e0;

    .line 18
    .line 19
    iget-object v4, v3, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 20
    .line 21
    invoke-virtual {v4, p1}, Landroidx/fragment/app/Fragment;->equals(Ljava/lang/Object;)Z

    .line 22
    .line 23
    .line 24
    move-result v4

    .line 25
    if-eqz v4, :cond_0

    .line 26
    .line 27
    iget-boolean v3, v3, Landroidx/fragment/app/e0;->e:Z

    .line 28
    .line 29
    if-nez v3, :cond_0

    .line 30
    .line 31
    goto :goto_0

    .line 32
    :cond_1
    const/4 v2, 0x0

    .line 33
    :goto_0
    check-cast v2, Landroidx/fragment/app/e0;

    .line 34
    .line 35
    return-object v2
.end method

.method public final i()V
    .locals 12

    .line 1
    const/4 v0, 0x2

    .line 2
    invoke-static {v0}, Landroidx/fragment/app/x;->K(I)Z

    .line 3
    .line 4
    .line 5
    move-result v1

    .line 6
    if-eqz v1, :cond_0

    .line 7
    .line 8
    const-string v1, "FragmentManager"

    .line 9
    .line 10
    const-string v2, "SpecialEffectsController: Forcing all operations to complete"

    .line 11
    .line 12
    invoke-static {v1, v2}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 13
    .line 14
    .line 15
    :cond_0
    iget-object v1, p0, Landroidx/fragment/app/h;->a:Landroid/view/ViewGroup;

    .line 16
    .line 17
    invoke-virtual {v1}, Landroid/view/View;->isAttachedToWindow()Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    iget-object v2, p0, Landroidx/fragment/app/h;->b:Ljava/util/ArrayList;

    .line 22
    .line 23
    monitor-enter v2

    .line 24
    :try_start_0
    invoke-virtual {p0}, Landroidx/fragment/app/h;->n()V

    .line 25
    .line 26
    .line 27
    iget-object v3, p0, Landroidx/fragment/app/h;->b:Ljava/util/ArrayList;

    .line 28
    .line 29
    invoke-virtual {p0, v3}, Landroidx/fragment/app/h;->m(Ljava/util/ArrayList;)V

    .line 30
    .line 31
    .line 32
    iget-object v3, p0, Landroidx/fragment/app/h;->c:Ljava/util/ArrayList;

    .line 33
    .line 34
    new-instance v4, Ljava/util/ArrayList;

    .line 35
    .line 36
    invoke-direct {v4, v3}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 37
    .line 38
    .line 39
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 40
    .line 41
    .line 42
    move-result v3

    .line 43
    const/4 v5, 0x0

    .line 44
    move v6, v5

    .line 45
    :goto_0
    if-ge v6, v3, :cond_1

    .line 46
    .line 47
    invoke-virtual {v4, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    move-result-object v7

    .line 51
    add-int/lit8 v6, v6, 0x1

    .line 52
    .line 53
    check-cast v7, Landroidx/fragment/app/e0;

    .line 54
    .line 55
    iput-boolean v5, v7, Landroidx/fragment/app/e0;->g:Z

    .line 56
    .line 57
    goto :goto_0

    .line 58
    :cond_1
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 59
    .line 60
    .line 61
    move-result v3

    .line 62
    move v6, v5

    .line 63
    :goto_1
    if-ge v6, v3, :cond_4

    .line 64
    .line 65
    invoke-virtual {v4, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    move-result-object v7

    .line 69
    add-int/lit8 v6, v6, 0x1

    .line 70
    .line 71
    check-cast v7, Landroidx/fragment/app/e0;

    .line 72
    .line 73
    invoke-static {v0}, Landroidx/fragment/app/x;->K(I)Z

    .line 74
    .line 75
    .line 76
    move-result v8

    .line 77
    if-eqz v8, :cond_3

    .line 78
    .line 79
    if-eqz v1, :cond_2

    .line 80
    .line 81
    const-string v8, ""

    .line 82
    .line 83
    goto :goto_2

    .line 84
    :cond_2
    new-instance v8, Ljava/lang/StringBuilder;

    .line 85
    .line 86
    invoke-direct {v8}, Ljava/lang/StringBuilder;-><init>()V

    .line 87
    .line 88
    .line 89
    const-string v9, "Container "

    .line 90
    .line 91
    invoke-virtual {v8, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 92
    .line 93
    .line 94
    iget-object v9, p0, Landroidx/fragment/app/h;->a:Landroid/view/ViewGroup;

    .line 95
    .line 96
    invoke-virtual {v8, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 97
    .line 98
    .line 99
    const-string v9, " is not attached to window. "

    .line 100
    .line 101
    invoke-virtual {v8, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 102
    .line 103
    .line 104
    invoke-virtual {v8}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 105
    .line 106
    .line 107
    move-result-object v8

    .line 108
    :goto_2
    const-string v9, "FragmentManager"

    .line 109
    .line 110
    new-instance v10, Ljava/lang/StringBuilder;

    .line 111
    .line 112
    invoke-direct {v10}, Ljava/lang/StringBuilder;-><init>()V

    .line 113
    .line 114
    .line 115
    const-string v11, "SpecialEffectsController: "

    .line 116
    .line 117
    invoke-virtual {v10, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 118
    .line 119
    .line 120
    invoke-virtual {v10, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 121
    .line 122
    .line 123
    const-string v8, "Cancelling running operation "

    .line 124
    .line 125
    invoke-virtual {v10, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 126
    .line 127
    .line 128
    invoke-virtual {v10, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 129
    .line 130
    .line 131
    invoke-virtual {v10}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 132
    .line 133
    .line 134
    move-result-object v8

    .line 135
    invoke-static {v9, v8}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 136
    .line 137
    .line 138
    :cond_3
    iget-object v8, p0, Landroidx/fragment/app/h;->a:Landroid/view/ViewGroup;

    .line 139
    .line 140
    invoke-virtual {v7, v8}, Landroidx/fragment/app/e0;->a(Landroid/view/ViewGroup;)V

    .line 141
    .line 142
    .line 143
    goto :goto_1

    .line 144
    :cond_4
    iget-object v3, p0, Landroidx/fragment/app/h;->b:Ljava/util/ArrayList;

    .line 145
    .line 146
    new-instance v4, Ljava/util/ArrayList;

    .line 147
    .line 148
    invoke-direct {v4, v3}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 149
    .line 150
    .line 151
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 152
    .line 153
    .line 154
    move-result v3

    .line 155
    move v6, v5

    .line 156
    :goto_3
    if-ge v6, v3, :cond_5

    .line 157
    .line 158
    invoke-virtual {v4, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 159
    .line 160
    .line 161
    move-result-object v7

    .line 162
    add-int/lit8 v6, v6, 0x1

    .line 163
    .line 164
    check-cast v7, Landroidx/fragment/app/e0;

    .line 165
    .line 166
    iput-boolean v5, v7, Landroidx/fragment/app/e0;->g:Z

    .line 167
    .line 168
    goto :goto_3

    .line 169
    :cond_5
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 170
    .line 171
    .line 172
    move-result v3

    .line 173
    :goto_4
    if-ge v5, v3, :cond_8

    .line 174
    .line 175
    invoke-virtual {v4, v5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 176
    .line 177
    .line 178
    move-result-object v6

    .line 179
    add-int/lit8 v5, v5, 0x1

    .line 180
    .line 181
    check-cast v6, Landroidx/fragment/app/e0;

    .line 182
    .line 183
    invoke-static {v0}, Landroidx/fragment/app/x;->K(I)Z

    .line 184
    .line 185
    .line 186
    move-result v7

    .line 187
    if-eqz v7, :cond_7

    .line 188
    .line 189
    if-eqz v1, :cond_6

    .line 190
    .line 191
    const-string v7, ""

    .line 192
    .line 193
    goto :goto_5

    .line 194
    :cond_6
    new-instance v7, Ljava/lang/StringBuilder;

    .line 195
    .line 196
    invoke-direct {v7}, Ljava/lang/StringBuilder;-><init>()V

    .line 197
    .line 198
    .line 199
    const-string v8, "Container "

    .line 200
    .line 201
    invoke-virtual {v7, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 202
    .line 203
    .line 204
    iget-object v8, p0, Landroidx/fragment/app/h;->a:Landroid/view/ViewGroup;

    .line 205
    .line 206
    invoke-virtual {v7, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 207
    .line 208
    .line 209
    const-string v8, " is not attached to window. "

    .line 210
    .line 211
    invoke-virtual {v7, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 212
    .line 213
    .line 214
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 215
    .line 216
    .line 217
    move-result-object v7

    .line 218
    :goto_5
    const-string v8, "FragmentManager"

    .line 219
    .line 220
    new-instance v9, Ljava/lang/StringBuilder;

    .line 221
    .line 222
    invoke-direct {v9}, Ljava/lang/StringBuilder;-><init>()V

    .line 223
    .line 224
    .line 225
    const-string v10, "SpecialEffectsController: "

    .line 226
    .line 227
    invoke-virtual {v9, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 228
    .line 229
    .line 230
    invoke-virtual {v9, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 231
    .line 232
    .line 233
    const-string v7, "Cancelling pending operation "

    .line 234
    .line 235
    invoke-virtual {v9, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 236
    .line 237
    .line 238
    invoke-virtual {v9, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 239
    .line 240
    .line 241
    invoke-virtual {v9}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 242
    .line 243
    .line 244
    move-result-object v7

    .line 245
    invoke-static {v8, v7}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 246
    .line 247
    .line 248
    :cond_7
    iget-object v7, p0, Landroidx/fragment/app/h;->a:Landroid/view/ViewGroup;

    .line 249
    .line 250
    invoke-virtual {v6, v7}, Landroidx/fragment/app/e0;->a(Landroid/view/ViewGroup;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 251
    .line 252
    .line 253
    goto :goto_4

    .line 254
    :cond_8
    monitor-exit v2

    .line 255
    return-void

    .line 256
    :catchall_0
    move-exception p0

    .line 257
    monitor-exit v2

    .line 258
    throw p0
.end method

.method public final l()V
    .locals 9

    .line 1
    iget-object v0, p0, Landroidx/fragment/app/h;->b:Ljava/util/ArrayList;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    invoke-virtual {p0}, Landroidx/fragment/app/h;->n()V

    .line 5
    .line 6
    .line 7
    iget-object v1, p0, Landroidx/fragment/app/h;->b:Ljava/util/ArrayList;

    .line 8
    .line 9
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 10
    .line 11
    .line 12
    move-result v2

    .line 13
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->listIterator(I)Ljava/util/ListIterator;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    :cond_0
    invoke-interface {v1}, Ljava/util/ListIterator;->hasPrevious()Z

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    const/4 v3, 0x0

    .line 22
    if-eqz v2, :cond_5

    .line 23
    .line 24
    invoke-interface {v1}, Ljava/util/ListIterator;->previous()Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v2

    .line 28
    move-object v4, v2

    .line 29
    check-cast v4, Landroidx/fragment/app/e0;

    .line 30
    .line 31
    iget-object v5, v4, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 32
    .line 33
    iget-object v5, v5, Landroidx/fragment/app/Fragment;->mView:Landroid/view/View;

    .line 34
    .line 35
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    invoke-virtual {v5}, Landroid/view/View;->getAlpha()F

    .line 39
    .line 40
    .line 41
    move-result v6

    .line 42
    const/4 v7, 0x0

    .line 43
    cmpg-float v6, v6, v7

    .line 44
    .line 45
    const/4 v7, 0x2

    .line 46
    const/4 v8, 0x4

    .line 47
    if-nez v6, :cond_1

    .line 48
    .line 49
    invoke-virtual {v5}, Landroid/view/View;->getVisibility()I

    .line 50
    .line 51
    .line 52
    move-result v6

    .line 53
    if-eqz v6, :cond_4

    .line 54
    .line 55
    :cond_1
    invoke-virtual {v5}, Landroid/view/View;->getVisibility()I

    .line 56
    .line 57
    .line 58
    move-result v5

    .line 59
    if-eqz v5, :cond_3

    .line 60
    .line 61
    if-eq v5, v8, :cond_4

    .line 62
    .line 63
    const/16 v6, 0x8

    .line 64
    .line 65
    if-ne v5, v6, :cond_2

    .line 66
    .line 67
    const/4 v8, 0x3

    .line 68
    goto :goto_0

    .line 69
    :cond_2
    new-instance p0, Ljava/lang/IllegalArgumentException;

    .line 70
    .line 71
    new-instance v1, Ljava/lang/StringBuilder;

    .line 72
    .line 73
    const-string v2, "Unknown visibility "

    .line 74
    .line 75
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 76
    .line 77
    .line 78
    invoke-virtual {v1, v5}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 79
    .line 80
    .line 81
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 82
    .line 83
    .line 84
    move-result-object v1

    .line 85
    invoke-direct {p0, v1}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 86
    .line 87
    .line 88
    throw p0

    .line 89
    :cond_3
    move v8, v7

    .line 90
    :cond_4
    :goto_0
    iget v4, v4, Landroidx/fragment/app/e0;->a:I

    .line 91
    .line 92
    if-ne v4, v7, :cond_0

    .line 93
    .line 94
    if-eq v8, v7, :cond_0

    .line 95
    .line 96
    goto :goto_1

    .line 97
    :cond_5
    move-object v2, v3

    .line 98
    :goto_1
    check-cast v2, Landroidx/fragment/app/e0;

    .line 99
    .line 100
    if-eqz v2, :cond_6

    .line 101
    .line 102
    iget-object v3, v2, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 103
    .line 104
    :cond_6
    if-eqz v3, :cond_7

    .line 105
    .line 106
    invoke-virtual {v3}, Landroidx/fragment/app/Fragment;->isPostponed()Z

    .line 107
    .line 108
    .line 109
    move-result v1

    .line 110
    goto :goto_2

    .line 111
    :cond_7
    const/4 v1, 0x0

    .line 112
    :goto_2
    iput-boolean v1, p0, Landroidx/fragment/app/h;->f:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 113
    .line 114
    monitor-exit v0

    .line 115
    return-void

    .line 116
    :catchall_0
    move-exception p0

    .line 117
    monitor-exit v0

    .line 118
    throw p0
.end method

.method public final m(Ljava/util/ArrayList;)V
    .locals 11

    .line 1
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    move v2, v1

    .line 7
    :goto_0
    const/4 v3, 0x1

    .line 8
    if-ge v2, v0, :cond_6

    .line 9
    .line 10
    invoke-virtual {p1, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object v4

    .line 14
    check-cast v4, Landroidx/fragment/app/e0;

    .line 15
    .line 16
    iget-object v5, v4, Landroidx/fragment/app/e0;->l:Landroidx/fragment/app/a0;

    .line 17
    .line 18
    iget-object v6, v5, Landroidx/fragment/app/a0;->c:Landroidx/fragment/app/Fragment;

    .line 19
    .line 20
    iget-boolean v7, v4, Landroidx/fragment/app/e0;->h:Z

    .line 21
    .line 22
    if-nez v7, :cond_5

    .line 23
    .line 24
    iput-boolean v3, v4, Landroidx/fragment/app/e0;->h:Z

    .line 25
    .line 26
    iget v3, v4, Landroidx/fragment/app/e0;->b:I

    .line 27
    .line 28
    const/4 v7, 0x2

    .line 29
    const-string v8, " for Fragment "

    .line 30
    .line 31
    const-string v9, "FragmentManager"

    .line 32
    .line 33
    if-ne v3, v7, :cond_3

    .line 34
    .line 35
    iget-object v3, v6, Landroidx/fragment/app/Fragment;->mView:Landroid/view/View;

    .line 36
    .line 37
    invoke-virtual {v3}, Landroid/view/View;->findFocus()Landroid/view/View;

    .line 38
    .line 39
    .line 40
    move-result-object v3

    .line 41
    if-eqz v3, :cond_0

    .line 42
    .line 43
    invoke-virtual {v6, v3}, Landroidx/fragment/app/Fragment;->setFocusedView(Landroid/view/View;)V

    .line 44
    .line 45
    .line 46
    invoke-static {v7}, Landroidx/fragment/app/x;->K(I)Z

    .line 47
    .line 48
    .line 49
    move-result v7

    .line 50
    if-eqz v7, :cond_0

    .line 51
    .line 52
    new-instance v7, Ljava/lang/StringBuilder;

    .line 53
    .line 54
    const-string v10, "requestFocus: Saved focused view "

    .line 55
    .line 56
    invoke-direct {v7, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 57
    .line 58
    .line 59
    invoke-virtual {v7, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 60
    .line 61
    .line 62
    invoke-virtual {v7, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 63
    .line 64
    .line 65
    invoke-virtual {v7, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 66
    .line 67
    .line 68
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 69
    .line 70
    .line 71
    move-result-object v3

    .line 72
    invoke-static {v9, v3}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 73
    .line 74
    .line 75
    :cond_0
    iget-object v3, v4, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 76
    .line 77
    invoke-virtual {v3}, Landroidx/fragment/app/Fragment;->requireView()Landroid/view/View;

    .line 78
    .line 79
    .line 80
    move-result-object v3

    .line 81
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 82
    .line 83
    .line 84
    invoke-virtual {v3}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 85
    .line 86
    .line 87
    move-result-object v4

    .line 88
    const/4 v7, 0x0

    .line 89
    if-nez v4, :cond_1

    .line 90
    .line 91
    invoke-virtual {v5}, Landroidx/fragment/app/a0;->b()V

    .line 92
    .line 93
    .line 94
    invoke-virtual {v3, v7}, Landroid/view/View;->setAlpha(F)V

    .line 95
    .line 96
    .line 97
    :cond_1
    invoke-virtual {v3}, Landroid/view/View;->getAlpha()F

    .line 98
    .line 99
    .line 100
    move-result v4

    .line 101
    cmpg-float v4, v4, v7

    .line 102
    .line 103
    if-nez v4, :cond_2

    .line 104
    .line 105
    invoke-virtual {v3}, Landroid/view/View;->getVisibility()I

    .line 106
    .line 107
    .line 108
    move-result v4

    .line 109
    if-nez v4, :cond_2

    .line 110
    .line 111
    const/4 v4, 0x4

    .line 112
    invoke-virtual {v3, v4}, Landroid/view/View;->setVisibility(I)V

    .line 113
    .line 114
    .line 115
    :cond_2
    invoke-virtual {v6}, Landroidx/fragment/app/Fragment;->getPostOnViewCreatedAlpha()F

    .line 116
    .line 117
    .line 118
    move-result v4

    .line 119
    invoke-virtual {v3, v4}, Landroid/view/View;->setAlpha(F)V

    .line 120
    .line 121
    .line 122
    goto :goto_1

    .line 123
    :cond_3
    const/4 v4, 0x3

    .line 124
    if-ne v3, v4, :cond_5

    .line 125
    .line 126
    invoke-virtual {v6}, Landroidx/fragment/app/Fragment;->requireView()Landroid/view/View;

    .line 127
    .line 128
    .line 129
    move-result-object v3

    .line 130
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 131
    .line 132
    .line 133
    invoke-static {v7}, Landroidx/fragment/app/x;->K(I)Z

    .line 134
    .line 135
    .line 136
    move-result v4

    .line 137
    if-eqz v4, :cond_4

    .line 138
    .line 139
    new-instance v4, Ljava/lang/StringBuilder;

    .line 140
    .line 141
    const-string v5, "Clearing focus "

    .line 142
    .line 143
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 144
    .line 145
    .line 146
    invoke-virtual {v3}, Landroid/view/View;->findFocus()Landroid/view/View;

    .line 147
    .line 148
    .line 149
    move-result-object v5

    .line 150
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 151
    .line 152
    .line 153
    const-string v5, " on view "

    .line 154
    .line 155
    invoke-virtual {v4, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 156
    .line 157
    .line 158
    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 159
    .line 160
    .line 161
    invoke-virtual {v4, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 162
    .line 163
    .line 164
    invoke-virtual {v4, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 165
    .line 166
    .line 167
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 168
    .line 169
    .line 170
    move-result-object v4

    .line 171
    invoke-static {v9, v4}, Landroid/util/Log;->v(Ljava/lang/String;Ljava/lang/String;)I

    .line 172
    .line 173
    .line 174
    :cond_4
    invoke-virtual {v3}, Landroid/view/View;->clearFocus()V

    .line 175
    .line 176
    .line 177
    :cond_5
    :goto_1
    add-int/lit8 v2, v2, 0x1

    .line 178
    .line 179
    goto/16 :goto_0

    .line 180
    .line 181
    :cond_6
    new-instance v0, Ljava/util/ArrayList;

    .line 182
    .line 183
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 184
    .line 185
    .line 186
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 187
    .line 188
    .line 189
    move-result v2

    .line 190
    move v4, v1

    .line 191
    :goto_2
    if-ge v4, v2, :cond_7

    .line 192
    .line 193
    invoke-virtual {p1, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 194
    .line 195
    .line 196
    move-result-object v5

    .line 197
    add-int/lit8 v4, v4, 0x1

    .line 198
    .line 199
    check-cast v5, Landroidx/fragment/app/e0;

    .line 200
    .line 201
    iget-object v5, v5, Landroidx/fragment/app/e0;->k:Ljava/util/ArrayList;

    .line 202
    .line 203
    invoke-static {v5, v0}, Lv20;->o(Ljava/lang/Iterable;Ljava/util/AbstractCollection;)V

    .line 204
    .line 205
    .line 206
    goto :goto_2

    .line 207
    :cond_7
    invoke-static {v0}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 208
    .line 209
    .line 210
    move-result-object p1

    .line 211
    invoke-static {p1}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 212
    .line 213
    .line 214
    move-result-object p1

    .line 215
    invoke-interface {p1}, Ljava/util/List;->size()I

    .line 216
    .line 217
    .line 218
    move-result v0

    .line 219
    :goto_3
    if-ge v1, v0, :cond_9

    .line 220
    .line 221
    invoke-interface {p1, v1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 222
    .line 223
    .line 224
    move-result-object v2

    .line 225
    check-cast v2, Lxn2;

    .line 226
    .line 227
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 228
    .line 229
    .line 230
    iget-object v4, p0, Landroidx/fragment/app/h;->a:Landroid/view/ViewGroup;

    .line 231
    .line 232
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 233
    .line 234
    .line 235
    iget-boolean v5, v2, Lxn2;->a:Z

    .line 236
    .line 237
    if-nez v5, :cond_8

    .line 238
    .line 239
    invoke-virtual {v2, v4}, Lxn2;->e(Landroid/view/ViewGroup;)V

    .line 240
    .line 241
    .line 242
    :cond_8
    iput-boolean v3, v2, Lxn2;->a:Z

    .line 243
    .line 244
    add-int/lit8 v1, v1, 0x1

    .line 245
    .line 246
    goto :goto_3

    .line 247
    :cond_9
    return-void
.end method

.method public final n()V
    .locals 5

    .line 1
    iget-object p0, p0, Landroidx/fragment/app/h;->b:Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    :cond_0
    :goto_0
    if-ge v1, v0, :cond_3

    .line 9
    .line 10
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 11
    .line 12
    .line 13
    move-result-object v2

    .line 14
    add-int/lit8 v1, v1, 0x1

    .line 15
    .line 16
    check-cast v2, Landroidx/fragment/app/e0;

    .line 17
    .line 18
    iget v3, v2, Landroidx/fragment/app/e0;->b:I

    .line 19
    .line 20
    const/4 v4, 0x2

    .line 21
    if-ne v3, v4, :cond_0

    .line 22
    .line 23
    iget-object v3, v2, Landroidx/fragment/app/e0;->c:Landroidx/fragment/app/Fragment;

    .line 24
    .line 25
    invoke-virtual {v3}, Landroidx/fragment/app/Fragment;->requireView()Landroid/view/View;

    .line 26
    .line 27
    .line 28
    move-result-object v3

    .line 29
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 30
    .line 31
    .line 32
    invoke-virtual {v3}, Landroid/view/View;->getVisibility()I

    .line 33
    .line 34
    .line 35
    move-result v3

    .line 36
    if-eqz v3, :cond_2

    .line 37
    .line 38
    const/4 v4, 0x4

    .line 39
    if-eq v3, v4, :cond_2

    .line 40
    .line 41
    const/16 v4, 0x8

    .line 42
    .line 43
    if-ne v3, v4, :cond_1

    .line 44
    .line 45
    const/4 v4, 0x3

    .line 46
    goto :goto_1

    .line 47
    :cond_1
    const-string p0, "Unknown visibility "

    .line 48
    .line 49
    invoke-static {v3, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    return-void

    .line 57
    :cond_2
    :goto_1
    const/4 v3, 0x1

    .line 58
    invoke-virtual {v2, v4, v3}, Landroidx/fragment/app/e0;->d(II)V

    .line 59
    .line 60
    .line 61
    goto :goto_0

    .line 62
    :cond_3
    return-void
.end method
