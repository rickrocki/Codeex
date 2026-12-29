.class public final Llw;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lfq;


# instance fields
.field public final W:Lv3;

.field public final X:Lv3;

.field public final Y:Lmw;

.field public final Z:Lys;

.field public final a0:Ljava/util/ArrayList;

.field public final b0:Ljava/util/ArrayList;

.field public final c0:Lvr;

.field public d0:Ljava/util/List;

.field public e0:I

.field public f0:Landroid/util/Range;

.field public final g0:Lhr;

.field public final h0:Ljava/lang/Object;

.field public i0:Z

.field public j0:Lb50;

.field public k0:Lb50;

.field public l0:Lk23;

.field public m0:Lgq2;

.field public final n0:Ltk2;

.field public final o0:Ltk2;


# direct methods
.method public constructor <init>(Lgt;Lgt;Lu3;Lu3;Lvr;Ltk2;Lmw;)V
    .locals 3

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/util/ArrayList;

    .line 5
    .line 6
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Llw;->a0:Ljava/util/ArrayList;

    .line 10
    .line 11
    new-instance v0, Ljava/util/ArrayList;

    .line 12
    .line 13
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object v0, p0, Llw;->b0:Ljava/util/ArrayList;

    .line 17
    .line 18
    sget-object v0, Ljava/util/Collections;->EMPTY_LIST:Ljava/util/List;

    .line 19
    .line 20
    iput-object v0, p0, Llw;->d0:Ljava/util/List;

    .line 21
    .line 22
    const/4 v0, 0x0

    .line 23
    iput v0, p0, Llw;->e0:I

    .line 24
    .line 25
    sget-object v0, Lqf;->h:Landroid/util/Range;

    .line 26
    .line 27
    iput-object v0, p0, Llw;->f0:Landroid/util/Range;

    .line 28
    .line 29
    new-instance v0, Ljava/lang/Object;

    .line 30
    .line 31
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 32
    .line 33
    .line 34
    iput-object v0, p0, Llw;->h0:Ljava/lang/Object;

    .line 35
    .line 36
    const/4 v0, 0x1

    .line 37
    iput-boolean v0, p0, Llw;->i0:Z

    .line 38
    .line 39
    const/4 v1, 0x0

    .line 40
    iput-object v1, p0, Llw;->j0:Lb50;

    .line 41
    .line 42
    iput-object v1, p0, Llw;->k0:Lb50;

    .line 43
    .line 44
    new-instance v2, Ltk2;

    .line 45
    .line 46
    invoke-direct {v2, v0}, Ltk2;-><init>(B)V

    .line 47
    .line 48
    .line 49
    iput-object v2, p0, Llw;->n0:Ltk2;

    .line 50
    .line 51
    iget-object v0, p3, Lu3;->Z:Lhr;

    .line 52
    .line 53
    iput-object v0, p0, Llw;->g0:Lhr;

    .line 54
    .line 55
    new-instance v0, Lv3;

    .line 56
    .line 57
    invoke-direct {v0, p1, p3}, Lv3;-><init>(Lgt;Lu3;)V

    .line 58
    .line 59
    .line 60
    iput-object v0, p0, Llw;->W:Lv3;

    .line 61
    .line 62
    if-eqz p2, :cond_0

    .line 63
    .line 64
    if-eqz p4, :cond_0

    .line 65
    .line 66
    new-instance p1, Lv3;

    .line 67
    .line 68
    invoke-direct {p1, p2, p4}, Lv3;-><init>(Lgt;Lu3;)V

    .line 69
    .line 70
    .line 71
    iput-object p1, p0, Llw;->X:Lv3;

    .line 72
    .line 73
    goto :goto_0

    .line 74
    :cond_0
    iput-object v1, p0, Llw;->X:Lv3;

    .line 75
    .line 76
    :goto_0
    iput-object p5, p0, Llw;->c0:Lvr;

    .line 77
    .line 78
    iput-object p7, p0, Llw;->Y:Lmw;

    .line 79
    .line 80
    invoke-static {p3, p4}, Ljx3;->b(Lu3;Lu3;)Lys;

    .line 81
    .line 82
    .line 83
    move-result-object p1

    .line 84
    iput-object p1, p0, Llw;->Z:Lys;

    .line 85
    .line 86
    iput-object p6, p0, Llw;->o0:Ltk2;

    .line 87
    .line 88
    return-void
.end method

.method public static D(Ljava/util/HashMap;)V
    .locals 3

    .line 1
    invoke-virtual {p0}, Ljava/util/HashMap;->entrySet()Ljava/util/Set;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-interface {p0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    if-eqz v0, :cond_1

    .line 14
    .line 15
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    check-cast v0, Ljava/util/Map$Entry;

    .line 20
    .line 21
    invoke-interface {v0}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    check-cast v1, Lk23;

    .line 26
    .line 27
    invoke-interface {v0}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    check-cast v0, Ljava/util/Set;

    .line 32
    .line 33
    if-eqz v0, :cond_0

    .line 34
    .line 35
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    new-instance v2, Ljava/util/HashSet;

    .line 39
    .line 40
    invoke-direct {v2, v0}, Ljava/util/HashSet;-><init>(Ljava/util/Collection;)V

    .line 41
    .line 42
    .line 43
    goto :goto_1

    .line 44
    :cond_0
    const/4 v2, 0x0

    .line 45
    :goto_1
    iput-object v2, v1, Lk23;->h:Ljava/util/HashSet;

    .line 46
    .line 47
    goto :goto_0

    .line 48
    :cond_1
    return-void
.end method

.method public static E(Ljava/util/ArrayList;Ljava/util/List;)Ljava/util/ArrayList;
    .locals 5

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {v0, p1}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 4
    .line 5
    .line 6
    invoke-virtual {p0}, Ljava/util/ArrayList;->size()I

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    const/4 v2, 0x0

    .line 11
    :cond_0
    if-ge v2, v1, :cond_1

    .line 12
    .line 13
    invoke-virtual {p0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object v3

    .line 17
    add-int/lit8 v2, v2, 0x1

    .line 18
    .line 19
    check-cast v3, Lk23;

    .line 20
    .line 21
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 25
    .line 26
    .line 27
    move-result-object v3

    .line 28
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 29
    .line 30
    .line 31
    move-result v4

    .line 32
    if-eqz v4, :cond_0

    .line 33
    .line 34
    invoke-static {v3}, Lo50;->k(Ljava/util/Iterator;)Ljava/lang/ClassCastException;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    throw p0

    .line 39
    :cond_1
    return-object v0
.end method

.method public static k(Ljava/util/LinkedHashSet;Leo2;)Ljava/util/HashMap;
    .locals 4

    .line 1
    new-instance v0, Ljava/util/HashMap;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-interface {p0}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    if-eqz v1, :cond_2

    .line 15
    .line 16
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    check-cast v1, Lk23;

    .line 21
    .line 22
    iget-object v2, v1, Lk23;->h:Ljava/util/HashSet;

    .line 23
    .line 24
    invoke-virtual {v0, v1, v2}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    const/4 v2, 0x0

    .line 28
    if-eqz p1, :cond_0

    .line 29
    .line 30
    iget-object v3, p1, Leo2;->X:Ljava/lang/Object;

    .line 31
    .line 32
    check-cast v3, Ljava/util/LinkedHashSet;

    .line 33
    .line 34
    goto :goto_1

    .line 35
    :cond_0
    move-object v3, v2

    .line 36
    :goto_1
    if-eqz v3, :cond_1

    .line 37
    .line 38
    new-instance v2, Ljava/util/HashSet;

    .line 39
    .line 40
    invoke-direct {v2, v3}, Ljava/util/HashSet;-><init>(Ljava/util/Collection;)V

    .line 41
    .line 42
    .line 43
    :cond_1
    iput-object v2, v1, Lk23;->h:Ljava/util/HashSet;

    .line 44
    .line 45
    goto :goto_0

    .line 46
    :cond_2
    return-object v0
.end method

.method public static v(Landroid/graphics/Rect;Landroid/util/Size;)Landroid/graphics/Matrix;
    .locals 4

    .line 1
    invoke-virtual {p0}, Landroid/graphics/Rect;->width()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-lez v0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p0}, Landroid/graphics/Rect;->height()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-lez v0, :cond_0

    .line 12
    .line 13
    const/4 v0, 0x1

    .line 14
    goto :goto_0

    .line 15
    :cond_0
    const/4 v0, 0x0

    .line 16
    :goto_0
    const-string v1, "Cannot compute viewport crop rects zero sized sensor rect."

    .line 17
    .line 18
    invoke-static {v1, v0}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 19
    .line 20
    .line 21
    new-instance v0, Landroid/graphics/RectF;

    .line 22
    .line 23
    invoke-direct {v0, p0}, Landroid/graphics/RectF;-><init>(Landroid/graphics/Rect;)V

    .line 24
    .line 25
    .line 26
    new-instance p0, Landroid/graphics/Matrix;

    .line 27
    .line 28
    invoke-direct {p0}, Landroid/graphics/Matrix;-><init>()V

    .line 29
    .line 30
    .line 31
    new-instance v1, Landroid/graphics/RectF;

    .line 32
    .line 33
    invoke-virtual {p1}, Landroid/util/Size;->getWidth()I

    .line 34
    .line 35
    .line 36
    move-result v2

    .line 37
    int-to-float v2, v2

    .line 38
    invoke-virtual {p1}, Landroid/util/Size;->getHeight()I

    .line 39
    .line 40
    .line 41
    move-result p1

    .line 42
    int-to-float p1, p1

    .line 43
    const/4 v3, 0x0

    .line 44
    invoke-direct {v1, v3, v3, v2, p1}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 45
    .line 46
    .line 47
    sget-object p1, Landroid/graphics/Matrix$ScaleToFit;->CENTER:Landroid/graphics/Matrix$ScaleToFit;

    .line 48
    .line 49
    invoke-virtual {p0, v1, v0, p1}, Landroid/graphics/Matrix;->setRectToRect(Landroid/graphics/RectF;Landroid/graphics/RectF;Landroid/graphics/Matrix$ScaleToFit;)Z

    .line 50
    .line 51
    .line 52
    invoke-virtual {p0, p0}, Landroid/graphics/Matrix;->invert(Landroid/graphics/Matrix;)Z

    .line 53
    .line 54
    .line 55
    return-object p0
.end method

.method public static y(Ljava/util/ArrayList;Lp33;Lmw;ILandroid/util/Range;Lb50;)Ljava/util/HashMap;
    .locals 16

    .line 1
    move-object/from16 v0, p1

    .line 2
    .line 3
    move-object/from16 v1, p4

    .line 4
    .line 5
    new-instance v2, Ljava/util/HashMap;

    .line 6
    .line 7
    invoke-direct {v2}, Ljava/util/HashMap;-><init>()V

    .line 8
    .line 9
    .line 10
    invoke-virtual/range {p0 .. p0}, Ljava/util/ArrayList;->size()I

    .line 11
    .line 12
    .line 13
    move-result v3

    .line 14
    const/4 v4, 0x0

    .line 15
    const/4 v5, 0x1

    .line 16
    move v7, v4

    .line 17
    move v6, v5

    .line 18
    :goto_0
    if-ge v7, v3, :cond_6

    .line 19
    .line 20
    move-object/from16 v8, p0

    .line 21
    .line 22
    invoke-virtual {v8, v7}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v9

    .line 26
    add-int/lit8 v7, v7, 0x1

    .line 27
    .line 28
    check-cast v9, Lk23;

    .line 29
    .line 30
    instance-of v10, v9, Lgq2;

    .line 31
    .line 32
    const/4 v11, 0x0

    .line 33
    if-eqz v10, :cond_1

    .line 34
    .line 35
    move-object v10, v9

    .line 36
    check-cast v10, Lgq2;

    .line 37
    .line 38
    new-instance v12, Lgb1;

    .line 39
    .line 40
    const/4 v13, 0x2

    .line 41
    invoke-direct {v12, v13}, Lgb1;-><init>(B)V

    .line 42
    .line 43
    .line 44
    invoke-virtual {v12}, Lgb1;->d()Ls42;

    .line 45
    .line 46
    .line 47
    move-result-object v12

    .line 48
    invoke-virtual {v12, v4, v0}, Ls42;->h(ZLp33;)Lm33;

    .line 49
    .line 50
    .line 51
    move-result-object v12

    .line 52
    if-nez v12, :cond_0

    .line 53
    .line 54
    move-object v10, v11

    .line 55
    goto :goto_1

    .line 56
    :cond_0
    invoke-static {v12}, Lcu1;->k(Lb50;)Lcu1;

    .line 57
    .line 58
    .line 59
    move-result-object v12

    .line 60
    sget-object v13, Lxu2;->C:Lce;

    .line 61
    .line 62
    invoke-virtual {v12, v13}, Lcu1;->p(Lce;)V

    .line 63
    .line 64
    .line 65
    invoke-virtual {v10, v12}, Lgq2;->o(Lb50;)Ll33;

    .line 66
    .line 67
    .line 68
    move-result-object v10

    .line 69
    check-cast v10, Lxp;

    .line 70
    .line 71
    invoke-virtual {v10}, Lxp;->h()Lm33;

    .line 72
    .line 73
    .line 74
    move-result-object v10

    .line 75
    :goto_1
    move-object/from16 v12, p2

    .line 76
    .line 77
    goto :goto_2

    .line 78
    :cond_1
    invoke-virtual {v9, v4, v0}, Lk23;->h(ZLp33;)Lm33;

    .line 79
    .line 80
    .line 81
    move-result-object v10

    .line 82
    goto :goto_1

    .line 83
    :goto_2
    invoke-virtual {v9, v5, v12}, Lk23;->h(ZLp33;)Lm33;

    .line 84
    .line 85
    .line 86
    move-result-object v13

    .line 87
    if-eqz v6, :cond_2

    .line 88
    .line 89
    move-object/from16 v11, p5

    .line 90
    .line 91
    :cond_2
    if-eqz v13, :cond_3

    .line 92
    .line 93
    invoke-static {v13}, Lcu1;->k(Lb50;)Lcu1;

    .line 94
    .line 95
    .line 96
    move-result-object v6

    .line 97
    goto :goto_3

    .line 98
    :cond_3
    invoke-static {}, Lcu1;->j()Lcu1;

    .line 99
    .line 100
    .line 101
    move-result-object v6

    .line 102
    :goto_3
    sget-object v13, Lm33;->J:Lce;

    .line 103
    .line 104
    invoke-static/range {p3 .. p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 105
    .line 106
    .line 107
    move-result-object v14

    .line 108
    invoke-virtual {v6, v13, v14}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 109
    .line 110
    .line 111
    sget-object v13, Lqf;->h:Landroid/util/Range;

    .line 112
    .line 113
    invoke-virtual {v13, v1}, Landroid/util/Range;->equals(Ljava/lang/Object;)Z

    .line 114
    .line 115
    .line 116
    move-result v13

    .line 117
    if-nez v13, :cond_4

    .line 118
    .line 119
    sget-object v13, Lm33;->K:Lce;

    .line 120
    .line 121
    sget-object v14, La50;->X:La50;

    .line 122
    .line 123
    invoke-virtual {v6, v13, v14, v1}, Lcu1;->m(Lce;La50;Ljava/lang/Object;)V

    .line 124
    .line 125
    .line 126
    sget-object v13, Lm33;->L:Lce;

    .line 127
    .line 128
    sget-object v14, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 129
    .line 130
    invoke-virtual {v6, v13, v14}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 131
    .line 132
    .line 133
    :cond_4
    if-eqz v11, :cond_5

    .line 134
    .line 135
    invoke-interface {v11}, Lb50;->c()Ljava/util/Set;

    .line 136
    .line 137
    .line 138
    move-result-object v13

    .line 139
    invoke-interface {v13}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 140
    .line 141
    .line 142
    move-result-object v13

    .line 143
    :goto_4
    invoke-interface {v13}, Ljava/util/Iterator;->hasNext()Z

    .line 144
    .line 145
    .line 146
    move-result v14

    .line 147
    if-eqz v14, :cond_5

    .line 148
    .line 149
    invoke-interface {v13}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 150
    .line 151
    .line 152
    move-result-object v14

    .line 153
    check-cast v14, Lce;

    .line 154
    .line 155
    invoke-interface {v11, v14}, Lb50;->i(Lce;)La50;

    .line 156
    .line 157
    .line 158
    move-result-object v15

    .line 159
    invoke-interface {v11, v14}, Lb50;->e(Lce;)Ljava/lang/Object;

    .line 160
    .line 161
    .line 162
    move-result-object v4

    .line 163
    invoke-virtual {v6, v14, v15, v4}, Lcu1;->m(Lce;La50;Ljava/lang/Object;)V

    .line 164
    .line 165
    .line 166
    goto :goto_4

    .line 167
    :cond_5
    invoke-virtual {v9, v6}, Lk23;->o(Lb50;)Ll33;

    .line 168
    .line 169
    .line 170
    move-result-object v4

    .line 171
    invoke-interface {v4}, Ll33;->h()Lm33;

    .line 172
    .line 173
    .line 174
    move-result-object v4

    .line 175
    new-instance v6, Lhw;

    .line 176
    .line 177
    invoke-direct {v6}, Ljava/lang/Object;-><init>()V

    .line 178
    .line 179
    .line 180
    iput-object v10, v6, Lhw;->a:Lm33;

    .line 181
    .line 182
    iput-object v4, v6, Lhw;->b:Lm33;

    .line 183
    .line 184
    invoke-virtual {v2, v9, v6}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 185
    .line 186
    .line 187
    const/4 v4, 0x0

    .line 188
    const/4 v6, 0x0

    .line 189
    goto/16 :goto_0

    .line 190
    .line 191
    :cond_6
    return-object v2
.end method


# virtual methods
.method public final A()Ljava/util/List;
    .locals 2

    .line 1
    iget-object v0, p0, Llw;->h0:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    new-instance v1, Ljava/util/ArrayList;

    .line 5
    .line 6
    iget-object p0, p0, Llw;->a0:Ljava/util/ArrayList;

    .line 7
    .line 8
    invoke-direct {v1, p0}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 9
    .line 10
    .line 11
    monitor-exit v0

    .line 12
    return-object v1

    .line 13
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 14
    throw p0

    .line 15
    :catchall_0
    move-exception p0

    .line 16
    goto :goto_0
.end method

.method public final B()V
    .locals 1

    .line 1
    iget-object v0, p0, Llw;->h0:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object p0, p0, Llw;->g0:Lhr;

    .line 5
    .line 6
    invoke-interface {p0}, Lfr;->y()V

    .line 7
    .line 8
    .line 9
    monitor-exit v0

    .line 10
    return-void

    .line 11
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 12
    throw p0

    .line 13
    :catchall_0
    move-exception p0

    .line 14
    goto :goto_0
.end method

.method public final C(Ljava/util/ArrayList;)V
    .locals 6

    .line 1
    iget-object v0, p0, Llw;->h0:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 5
    .line 6
    .line 7
    move-result v1

    .line 8
    const/4 v2, 0x0

    .line 9
    move v3, v2

    .line 10
    :goto_0
    if-ge v3, v1, :cond_0

    .line 11
    .line 12
    invoke-virtual {p1, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object v4

    .line 16
    add-int/lit8 v3, v3, 0x1

    .line 17
    .line 18
    check-cast v4, Lk23;

    .line 19
    .line 20
    const/4 v5, 0x0

    .line 21
    iput-object v5, v4, Lk23;->h:Ljava/util/HashSet;

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    new-instance v1, Ljava/util/LinkedHashSet;

    .line 25
    .line 26
    iget-object v3, p0, Llw;->a0:Ljava/util/ArrayList;

    .line 27
    .line 28
    invoke-direct {v1, v3}, Ljava/util/LinkedHashSet;-><init>(Ljava/util/Collection;)V

    .line 29
    .line 30
    .line 31
    invoke-interface {v1, p1}, Ljava/util/Set;->removeAll(Ljava/util/Collection;)Z

    .line 32
    .line 33
    .line 34
    iget-object p1, p0, Llw;->X:Lv3;

    .line 35
    .line 36
    if-eqz p1, :cond_1

    .line 37
    .line 38
    const/4 p1, 0x1

    .line 39
    goto :goto_1

    .line 40
    :cond_1
    move p1, v2

    .line 41
    :goto_1
    invoke-virtual {p0, v1, p1, v2}, Llw;->u(Ljava/util/LinkedHashSet;ZZ)Ltm;

    .line 42
    .line 43
    .line 44
    move-result-object p1

    .line 45
    invoke-virtual {p0, p1}, Llw;->g(Ltm;)V

    .line 46
    .line 47
    .line 48
    monitor-exit v0

    .line 49
    return-void

    .line 50
    :goto_2
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 51
    throw p0

    .line 52
    :catchall_0
    move-exception p0

    .line 53
    goto :goto_2
.end method

.method public final a()Lzs;
    .locals 0

    .line 1
    iget-object p0, p0, Llw;->W:Lv3;

    .line 2
    .line 3
    iget-object p0, p0, Lv3;->X:Lu3;

    .line 4
    .line 5
    return-object p0
.end method

.method public final b()Lpr;
    .locals 0

    .line 1
    iget-object p0, p0, Llw;->W:Lv3;

    .line 2
    .line 3
    iget-object p0, p0, Lv3;->Y:Lt3;

    .line 4
    .line 5
    return-object p0
.end method

.method public final d(Ljava/util/Collection;Leo2;)V
    .locals 3

    .line 1
    const-string v0, "CameraUseCaseAdapter"

    .line 2
    .line 3
    new-instance v1, Ljava/lang/StringBuilder;

    .line 4
    .line 5
    const-string v2, "addUseCases: appUseCasesToAdd = "

    .line 6
    .line 7
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 11
    .line 12
    .line 13
    const-string v2, ", featureGroup = "

    .line 14
    .line 15
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    invoke-virtual {v1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    invoke-static {v0, v1}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    iget-object v0, p0, Llw;->h0:Ljava/lang/Object;

    .line 29
    .line 30
    monitor-enter v0

    .line 31
    :try_start_0
    iget-object v1, p0, Llw;->W:Lv3;

    .line 32
    .line 33
    iget-object v2, p0, Llw;->g0:Lhr;

    .line 34
    .line 35
    invoke-virtual {v1, v2}, Lv3;->f(Lhr;)V

    .line 36
    .line 37
    .line 38
    iget-object v1, p0, Llw;->X:Lv3;

    .line 39
    .line 40
    if-eqz v1, :cond_0

    .line 41
    .line 42
    invoke-virtual {v1, v2}, Lv3;->f(Lhr;)V

    .line 43
    .line 44
    .line 45
    :cond_0
    new-instance v1, Ljava/util/LinkedHashSet;

    .line 46
    .line 47
    iget-object v2, p0, Llw;->a0:Ljava/util/ArrayList;

    .line 48
    .line 49
    invoke-direct {v1, v2}, Ljava/util/LinkedHashSet;-><init>(Ljava/util/Collection;)V

    .line 50
    .line 51
    .line 52
    invoke-interface {v1, p1}, Ljava/util/Set;->addAll(Ljava/util/Collection;)Z

    .line 53
    .line 54
    .line 55
    invoke-static {v1, p2}, Llw;->k(Ljava/util/LinkedHashSet;Leo2;)Ljava/util/HashMap;

    .line 56
    .line 57
    .line 58
    move-result-object p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 59
    :try_start_1
    iget-object p2, p0, Llw;->X:Lv3;

    .line 60
    .line 61
    const/4 v2, 0x0

    .line 62
    if-eqz p2, :cond_1

    .line 63
    .line 64
    const/4 p2, 0x1

    .line 65
    goto :goto_0

    .line 66
    :cond_1
    move p2, v2

    .line 67
    :goto_0
    invoke-virtual {p0, v1, p2, v2}, Llw;->u(Ljava/util/LinkedHashSet;ZZ)Ltm;

    .line 68
    .line 69
    .line 70
    move-result-object p2

    .line 71
    invoke-virtual {p0, p2}, Llw;->g(Ltm;)V
    :try_end_1
    .catch Ljava/lang/IllegalArgumentException; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 72
    .line 73
    .line 74
    :try_start_2
    monitor-exit v0

    .line 75
    return-void

    .line 76
    :catch_0
    move-exception p0

    .line 77
    invoke-static {p1}, Llw;->D(Ljava/util/HashMap;)V

    .line 78
    .line 79
    .line 80
    new-instance p1, Lfw;

    .line 81
    .line 82
    invoke-direct {p1, p0}, Ljava/lang/Exception;-><init>(Ljava/lang/Throwable;)V

    .line 83
    .line 84
    .line 85
    throw p1

    .line 86
    :goto_1
    monitor-exit v0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 87
    throw p0

    .line 88
    :catchall_0
    move-exception p0

    .line 89
    goto :goto_1
.end method

.method public final g(Ltm;)V
    .locals 10

    .line 1
    iget-object v0, p1, Ltm;->i:Liq2;

    .line 2
    .line 3
    iget-object v0, v0, Liq2;->a:Ljava/util/Map;

    .line 4
    .line 5
    iget-object v1, p1, Ltm;->b:Ljava/util/ArrayList;

    .line 6
    .line 7
    iget-object v2, p0, Llw;->h0:Ljava/lang/Object;

    .line 8
    .line 9
    monitor-enter v2

    .line 10
    :try_start_0
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 11
    .line 12
    .line 13
    move-result v3

    .line 14
    const/4 v4, 0x0

    .line 15
    move v5, v4

    .line 16
    :goto_0
    if-ge v5, v3, :cond_0

    .line 17
    .line 18
    invoke-virtual {v1, v5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v6

    .line 22
    add-int/lit8 v5, v5, 0x1

    .line 23
    .line 24
    check-cast v6, Lk23;

    .line 25
    .line 26
    iget-object v7, p0, Llw;->W:Lv3;

    .line 27
    .line 28
    iget-object v7, v7, Lv3;->X:Lu3;

    .line 29
    .line 30
    iget-object v7, v7, Liv0;->W:Ldt;

    .line 31
    .line 32
    invoke-interface {v7}, Ldt;->H()Landroid/graphics/Rect;

    .line 33
    .line 34
    .line 35
    move-result-object v7

    .line 36
    invoke-interface {v0, v6}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object v8

    .line 40
    check-cast v8, Lqf;

    .line 41
    .line 42
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 43
    .line 44
    .line 45
    iget-object v8, v8, Lqf;->a:Landroid/util/Size;

    .line 46
    .line 47
    invoke-static {v7, v8}, Llw;->v(Landroid/graphics/Rect;Landroid/util/Size;)Landroid/graphics/Matrix;

    .line 48
    .line 49
    .line 50
    move-result-object v7

    .line 51
    invoke-virtual {v6, v7}, Lk23;->D(Landroid/graphics/Matrix;)V

    .line 52
    .line 53
    .line 54
    goto :goto_0

    .line 55
    :cond_0
    monitor-exit v2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 56
    iget-object v0, p0, Llw;->d0:Ljava/util/List;

    .line 57
    .line 58
    iget-object v1, p1, Ltm;->b:Ljava/util/ArrayList;

    .line 59
    .line 60
    iget-object v2, p1, Ltm;->a:Ljava/util/LinkedHashSet;

    .line 61
    .line 62
    invoke-static {v1, v0}, Llw;->E(Ljava/util/ArrayList;Ljava/util/List;)Ljava/util/ArrayList;

    .line 63
    .line 64
    .line 65
    move-result-object v0

    .line 66
    new-instance v3, Ljava/util/ArrayList;

    .line 67
    .line 68
    invoke-direct {v3, v2}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 69
    .line 70
    .line 71
    invoke-virtual {v3, v1}, Ljava/util/ArrayList;->removeAll(Ljava/util/Collection;)Z

    .line 72
    .line 73
    .line 74
    invoke-static {v3, v0}, Llw;->E(Ljava/util/ArrayList;Ljava/util/List;)Ljava/util/ArrayList;

    .line 75
    .line 76
    .line 77
    move-result-object v0

    .line 78
    invoke-virtual {v0}, Ljava/util/ArrayList;->isEmpty()Z

    .line 79
    .line 80
    .line 81
    move-result v1

    .line 82
    if-nez v1, :cond_1

    .line 83
    .line 84
    const-string v1, "CameraUseCaseAdapter"

    .line 85
    .line 86
    new-instance v2, Ljava/lang/StringBuilder;

    .line 87
    .line 88
    const-string v3, "Unused effects: "

    .line 89
    .line 90
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 91
    .line 92
    .line 93
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 94
    .line 95
    .line 96
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 97
    .line 98
    .line 99
    move-result-object v0

    .line 100
    invoke-static {v1, v0}, Lzi3;->l(Ljava/lang/String;Ljava/lang/String;)V

    .line 101
    .line 102
    .line 103
    :cond_1
    iget-object v0, p1, Ltm;->e:Ljava/util/ArrayList;

    .line 104
    .line 105
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 106
    .line 107
    .line 108
    move-result v1

    .line 109
    move v2, v4

    .line 110
    :goto_1
    if-ge v2, v1, :cond_2

    .line 111
    .line 112
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 113
    .line 114
    .line 115
    move-result-object v3

    .line 116
    add-int/lit8 v2, v2, 0x1

    .line 117
    .line 118
    check-cast v3, Lk23;

    .line 119
    .line 120
    iget-object v5, p0, Llw;->W:Lv3;

    .line 121
    .line 122
    invoke-virtual {v3, v5}, Lk23;->G(Lgt;)V

    .line 123
    .line 124
    .line 125
    goto :goto_1

    .line 126
    :cond_2
    iget-object v0, p0, Llw;->W:Lv3;

    .line 127
    .line 128
    iget-object v1, p1, Ltm;->e:Ljava/util/ArrayList;

    .line 129
    .line 130
    invoke-virtual {v0, v1}, Lv3;->n(Ljava/util/ArrayList;)V

    .line 131
    .line 132
    .line 133
    iget-object v0, p0, Llw;->X:Lv3;

    .line 134
    .line 135
    if-eqz v0, :cond_4

    .line 136
    .line 137
    iget-object v0, p1, Ltm;->e:Ljava/util/ArrayList;

    .line 138
    .line 139
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 140
    .line 141
    .line 142
    move-result v1

    .line 143
    move v2, v4

    .line 144
    :goto_2
    if-ge v2, v1, :cond_3

    .line 145
    .line 146
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 147
    .line 148
    .line 149
    move-result-object v3

    .line 150
    add-int/lit8 v2, v2, 0x1

    .line 151
    .line 152
    check-cast v3, Lk23;

    .line 153
    .line 154
    iget-object v5, p0, Llw;->X:Lv3;

    .line 155
    .line 156
    invoke-static {v5}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 157
    .line 158
    .line 159
    invoke-virtual {v3, v5}, Lk23;->G(Lgt;)V

    .line 160
    .line 161
    .line 162
    goto :goto_2

    .line 163
    :cond_3
    iget-object v0, p0, Llw;->X:Lv3;

    .line 164
    .line 165
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 166
    .line 167
    .line 168
    iget-object v1, p1, Ltm;->e:Ljava/util/ArrayList;

    .line 169
    .line 170
    invoke-virtual {v0, v1}, Lv3;->n(Ljava/util/ArrayList;)V

    .line 171
    .line 172
    .line 173
    :cond_4
    iget-object v0, p1, Ltm;->e:Ljava/util/ArrayList;

    .line 174
    .line 175
    invoke-virtual {v0}, Ljava/util/ArrayList;->isEmpty()Z

    .line 176
    .line 177
    .line 178
    move-result v0

    .line 179
    if-eqz v0, :cond_8

    .line 180
    .line 181
    iget-object v0, p1, Ltm;->d:Ljava/util/ArrayList;

    .line 182
    .line 183
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 184
    .line 185
    .line 186
    move-result v1

    .line 187
    move v2, v4

    .line 188
    :cond_5
    :goto_3
    if-ge v2, v1, :cond_8

    .line 189
    .line 190
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 191
    .line 192
    .line 193
    move-result-object v3

    .line 194
    add-int/lit8 v2, v2, 0x1

    .line 195
    .line 196
    check-cast v3, Lk23;

    .line 197
    .line 198
    iget-object v5, p1, Ltm;->i:Liq2;

    .line 199
    .line 200
    iget-object v5, v5, Liq2;->a:Ljava/util/Map;

    .line 201
    .line 202
    invoke-interface {v5, v3}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    .line 203
    .line 204
    .line 205
    move-result v6

    .line 206
    if-eqz v6, :cond_5

    .line 207
    .line 208
    invoke-interface {v5, v3}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 209
    .line 210
    .line 211
    move-result-object v5

    .line 212
    check-cast v5, Lqf;

    .line 213
    .line 214
    invoke-static {v5}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 215
    .line 216
    .line 217
    iget-object v5, v5, Lqf;->f:Lyp;

    .line 218
    .line 219
    if-eqz v5, :cond_5

    .line 220
    .line 221
    iget-object v6, v3, Lk23;->t:Llk2;

    .line 222
    .line 223
    iget-object v7, v6, Llk2;->g:Lix;

    .line 224
    .line 225
    iget-object v7, v7, Lix;->b:Li02;

    .line 226
    .line 227
    invoke-static {v5}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 228
    .line 229
    .line 230
    invoke-interface {v5}, Lb50;->c()Ljava/util/Set;

    .line 231
    .line 232
    .line 233
    move-result-object v8

    .line 234
    invoke-interface {v8}, Ljava/util/Set;->size()I

    .line 235
    .line 236
    .line 237
    move-result v8

    .line 238
    iget-object v6, v6, Llk2;->g:Lix;

    .line 239
    .line 240
    iget-object v6, v6, Lix;->b:Li02;

    .line 241
    .line 242
    invoke-virtual {v6}, Li02;->c()Ljava/util/Set;

    .line 243
    .line 244
    .line 245
    move-result-object v6

    .line 246
    invoke-interface {v6}, Ljava/util/Set;->size()I

    .line 247
    .line 248
    .line 249
    move-result v6

    .line 250
    if-ne v8, v6, :cond_7

    .line 251
    .line 252
    invoke-interface {v5}, Lb50;->c()Ljava/util/Set;

    .line 253
    .line 254
    .line 255
    move-result-object v6

    .line 256
    invoke-interface {v6}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 257
    .line 258
    .line 259
    move-result-object v6

    .line 260
    :cond_6
    invoke-interface {v6}, Ljava/util/Iterator;->hasNext()Z

    .line 261
    .line 262
    .line 263
    move-result v8

    .line 264
    if-eqz v8, :cond_5

    .line 265
    .line 266
    invoke-interface {v6}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 267
    .line 268
    .line 269
    move-result-object v8

    .line 270
    check-cast v8, Lce;

    .line 271
    .line 272
    iget-object v9, v7, Li02;->W:Ljava/util/TreeMap;

    .line 273
    .line 274
    invoke-virtual {v9, v8}, Ljava/util/TreeMap;->containsKey(Ljava/lang/Object;)Z

    .line 275
    .line 276
    .line 277
    move-result v9

    .line 278
    if-eqz v9, :cond_7

    .line 279
    .line 280
    invoke-virtual {v7, v8}, Li02;->e(Lce;)Ljava/lang/Object;

    .line 281
    .line 282
    .line 283
    move-result-object v9

    .line 284
    invoke-interface {v5, v8}, Lb50;->e(Lce;)Ljava/lang/Object;

    .line 285
    .line 286
    .line 287
    move-result-object v8

    .line 288
    invoke-static {v9, v8}, Ljava/util/Objects;->equals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 289
    .line 290
    .line 291
    move-result v8

    .line 292
    if-nez v8, :cond_6

    .line 293
    .line 294
    :cond_7
    invoke-virtual {v3, v5}, Lk23;->A(Lyp;)Lqf;

    .line 295
    .line 296
    .line 297
    move-result-object v5

    .line 298
    iput-object v5, v3, Lk23;->j:Lqf;

    .line 299
    .line 300
    iget-boolean v5, p0, Llw;->i0:Z

    .line 301
    .line 302
    if-eqz v5, :cond_5

    .line 303
    .line 304
    iget-object v5, p0, Llw;->W:Lv3;

    .line 305
    .line 306
    invoke-virtual {v5, v3}, Lv3;->k(Lk23;)V

    .line 307
    .line 308
    .line 309
    iget-object v5, p0, Llw;->X:Lv3;

    .line 310
    .line 311
    if-eqz v5, :cond_5

    .line 312
    .line 313
    invoke-virtual {v5, v3}, Lv3;->k(Lk23;)V

    .line 314
    .line 315
    .line 316
    goto :goto_3

    .line 317
    :cond_8
    iget-object v0, p1, Ltm;->c:Ljava/util/ArrayList;

    .line 318
    .line 319
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 320
    .line 321
    .line 322
    move-result v1

    .line 323
    move v2, v4

    .line 324
    :goto_4
    if-ge v2, v1, :cond_a

    .line 325
    .line 326
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 327
    .line 328
    .line 329
    move-result-object v3

    .line 330
    add-int/lit8 v2, v2, 0x1

    .line 331
    .line 332
    check-cast v3, Lk23;

    .line 333
    .line 334
    iget-object v5, p1, Ltm;->h:Ljava/util/HashMap;

    .line 335
    .line 336
    invoke-virtual {v5, v3}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 337
    .line 338
    .line 339
    move-result-object v5

    .line 340
    check-cast v5, Lhw;

    .line 341
    .line 342
    invoke-static {v5}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 343
    .line 344
    .line 345
    iget-object v6, p0, Llw;->X:Lv3;

    .line 346
    .line 347
    iget-object v7, p0, Llw;->W:Lv3;

    .line 348
    .line 349
    iget-object v8, v5, Lhw;->a:Lm33;

    .line 350
    .line 351
    if-eqz v6, :cond_9

    .line 352
    .line 353
    iget-object v5, v5, Lhw;->b:Lm33;

    .line 354
    .line 355
    invoke-virtual {v3, v7, v6, v8, v5}, Lk23;->b(Lgt;Lgt;Lm33;Lm33;)V

    .line 356
    .line 357
    .line 358
    iget-object v5, p1, Ltm;->i:Liq2;

    .line 359
    .line 360
    iget-object v5, v5, Liq2;->a:Ljava/util/Map;

    .line 361
    .line 362
    invoke-interface {v5, v3}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 363
    .line 364
    .line 365
    move-result-object v5

    .line 366
    check-cast v5, Lqf;

    .line 367
    .line 368
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 369
    .line 370
    .line 371
    iget-object v6, p1, Ltm;->j:Liq2;

    .line 372
    .line 373
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 374
    .line 375
    .line 376
    iget-object v6, v6, Liq2;->a:Ljava/util/Map;

    .line 377
    .line 378
    invoke-interface {v6, v3}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 379
    .line 380
    .line 381
    move-result-object v6

    .line 382
    check-cast v6, Lqf;

    .line 383
    .line 384
    invoke-virtual {v3, v5, v6}, Lk23;->I(Lqf;Lqf;)V

    .line 385
    .line 386
    .line 387
    goto :goto_4

    .line 388
    :cond_9
    iget-object v5, v5, Lhw;->b:Lm33;

    .line 389
    .line 390
    const/4 v6, 0x0

    .line 391
    invoke-virtual {v3, v7, v6, v8, v5}, Lk23;->b(Lgt;Lgt;Lm33;Lm33;)V

    .line 392
    .line 393
    .line 394
    iget-object v5, p1, Ltm;->i:Liq2;

    .line 395
    .line 396
    iget-object v5, v5, Liq2;->a:Ljava/util/Map;

    .line 397
    .line 398
    invoke-interface {v5, v3}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 399
    .line 400
    .line 401
    move-result-object v5

    .line 402
    check-cast v5, Lqf;

    .line 403
    .line 404
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 405
    .line 406
    .line 407
    invoke-virtual {v3, v5, v6}, Lk23;->I(Lqf;Lqf;)V

    .line 408
    .line 409
    .line 410
    goto :goto_4

    .line 411
    :cond_a
    iget-boolean v0, p0, Llw;->i0:Z

    .line 412
    .line 413
    if-eqz v0, :cond_b

    .line 414
    .line 415
    iget-object v0, p0, Llw;->W:Lv3;

    .line 416
    .line 417
    iget-object v1, p1, Ltm;->c:Ljava/util/ArrayList;

    .line 418
    .line 419
    invoke-virtual {v0, v1}, Lv3;->o(Ljava/util/ArrayList;)V

    .line 420
    .line 421
    .line 422
    iget-object v0, p0, Llw;->X:Lv3;

    .line 423
    .line 424
    if-eqz v0, :cond_b

    .line 425
    .line 426
    iget-object v1, p1, Ltm;->c:Ljava/util/ArrayList;

    .line 427
    .line 428
    invoke-virtual {v0, v1}, Lv3;->o(Ljava/util/ArrayList;)V

    .line 429
    .line 430
    .line 431
    :cond_b
    iget-object v0, p1, Ltm;->c:Ljava/util/ArrayList;

    .line 432
    .line 433
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 434
    .line 435
    .line 436
    move-result v1

    .line 437
    :goto_5
    if-ge v4, v1, :cond_c

    .line 438
    .line 439
    invoke-virtual {v0, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 440
    .line 441
    .line 442
    move-result-object v2

    .line 443
    add-int/lit8 v4, v4, 0x1

    .line 444
    .line 445
    check-cast v2, Lk23;

    .line 446
    .line 447
    invoke-virtual {v2}, Lk23;->t()V

    .line 448
    .line 449
    .line 450
    goto :goto_5

    .line 451
    :cond_c
    iget-object v0, p0, Llw;->a0:Ljava/util/ArrayList;

    .line 452
    .line 453
    invoke-virtual {v0}, Ljava/util/ArrayList;->clear()V

    .line 454
    .line 455
    .line 456
    iget-object v0, p0, Llw;->a0:Ljava/util/ArrayList;

    .line 457
    .line 458
    iget-object v1, p1, Ltm;->a:Ljava/util/LinkedHashSet;

    .line 459
    .line 460
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 461
    .line 462
    .line 463
    iget-object v0, p0, Llw;->b0:Ljava/util/ArrayList;

    .line 464
    .line 465
    invoke-virtual {v0}, Ljava/util/ArrayList;->clear()V

    .line 466
    .line 467
    .line 468
    iget-object v0, p0, Llw;->b0:Ljava/util/ArrayList;

    .line 469
    .line 470
    iget-object v1, p1, Ltm;->b:Ljava/util/ArrayList;

    .line 471
    .line 472
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->addAll(Ljava/util/Collection;)Z

    .line 473
    .line 474
    .line 475
    iget-object v0, p1, Ltm;->g:Lk23;

    .line 476
    .line 477
    iput-object v0, p0, Llw;->l0:Lk23;

    .line 478
    .line 479
    iget-object p1, p1, Ltm;->f:Lgq2;

    .line 480
    .line 481
    iput-object p1, p0, Llw;->m0:Lgq2;

    .line 482
    .line 483
    return-void

    .line 484
    :goto_6
    :try_start_1
    monitor-exit v2
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 485
    throw p0

    .line 486
    :catchall_0
    move-exception p0

    .line 487
    goto :goto_6
.end method

.method public final t()V
    .locals 5

    .line 1
    iget-object v0, p0, Llw;->h0:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-boolean v1, p0, Llw;->i0:Z

    .line 5
    .line 6
    if-nez v1, :cond_4

    .line 7
    .line 8
    iget-object v1, p0, Llw;->b0:Ljava/util/ArrayList;

    .line 9
    .line 10
    invoke-virtual {v1}, Ljava/util/ArrayList;->isEmpty()Z

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    if-nez v1, :cond_0

    .line 15
    .line 16
    iget-object v1, p0, Llw;->W:Lv3;

    .line 17
    .line 18
    iget-object v2, p0, Llw;->g0:Lhr;

    .line 19
    .line 20
    invoke-virtual {v1, v2}, Lv3;->f(Lhr;)V

    .line 21
    .line 22
    .line 23
    iget-object v1, p0, Llw;->X:Lv3;

    .line 24
    .line 25
    if-eqz v1, :cond_0

    .line 26
    .line 27
    iget-object v2, p0, Llw;->g0:Lhr;

    .line 28
    .line 29
    invoke-virtual {v1, v2}, Lv3;->f(Lhr;)V

    .line 30
    .line 31
    .line 32
    :cond_0
    iget-object v1, p0, Llw;->W:Lv3;

    .line 33
    .line 34
    iget-object v2, p0, Llw;->b0:Ljava/util/ArrayList;

    .line 35
    .line 36
    invoke-virtual {v1, v2}, Lv3;->o(Ljava/util/ArrayList;)V

    .line 37
    .line 38
    .line 39
    iget-object v1, p0, Llw;->X:Lv3;

    .line 40
    .line 41
    if-eqz v1, :cond_1

    .line 42
    .line 43
    iget-object v2, p0, Llw;->b0:Ljava/util/ArrayList;

    .line 44
    .line 45
    invoke-virtual {v1, v2}, Lv3;->o(Ljava/util/ArrayList;)V

    .line 46
    .line 47
    .line 48
    :cond_1
    iget-object v1, p0, Llw;->h0:Ljava/lang/Object;

    .line 49
    .line 50
    monitor-enter v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 51
    :try_start_1
    iget-object v2, p0, Llw;->j0:Lb50;

    .line 52
    .line 53
    if-eqz v2, :cond_2

    .line 54
    .line 55
    iget-object v3, p0, Llw;->W:Lv3;

    .line 56
    .line 57
    iget-object v3, v3, Lv3;->Y:Lt3;

    .line 58
    .line 59
    invoke-virtual {v3, v2}, Lt3;->d(Lb50;)V

    .line 60
    .line 61
    .line 62
    :cond_2
    monitor-exit v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 63
    :try_start_2
    iget-object v1, p0, Llw;->b0:Ljava/util/ArrayList;

    .line 64
    .line 65
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 66
    .line 67
    .line 68
    move-result v2

    .line 69
    const/4 v3, 0x0

    .line 70
    :goto_0
    if-ge v3, v2, :cond_3

    .line 71
    .line 72
    invoke-virtual {v1, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 73
    .line 74
    .line 75
    move-result-object v4

    .line 76
    add-int/lit8 v3, v3, 0x1

    .line 77
    .line 78
    check-cast v4, Lk23;

    .line 79
    .line 80
    invoke-virtual {v4}, Lk23;->t()V

    .line 81
    .line 82
    .line 83
    goto :goto_0

    .line 84
    :cond_3
    const/4 v1, 0x1

    .line 85
    iput-boolean v1, p0, Llw;->i0:Z
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 86
    .line 87
    goto :goto_2

    .line 88
    :goto_1
    :try_start_3
    monitor-exit v1
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 89
    :try_start_4
    throw p0

    .line 90
    :catchall_0
    move-exception p0

    .line 91
    goto :goto_1

    .line 92
    :cond_4
    :goto_2
    monitor-exit v0

    .line 93
    return-void

    .line 94
    :goto_3
    monitor-exit v0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 95
    throw p0

    .line 96
    :catchall_1
    move-exception p0

    .line 97
    goto :goto_3
.end method

.method public final u(Ljava/util/LinkedHashSet;ZZ)Ltm;
    .locals 21

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v2, p1

    .line 4
    .line 5
    move/from16 v12, p3

    .line 6
    .line 7
    invoke-virtual {v1}, Llw;->B()V

    .line 8
    .line 9
    .line 10
    iget-object v3, v1, Llw;->h0:Ljava/lang/Object;

    .line 11
    .line 12
    monitor-enter v3

    .line 13
    :try_start_0
    iget-object v0, v1, Llw;->d0:Ljava/util/List;

    .line 14
    .line 15
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    const/4 v4, 0x2

    .line 20
    const/4 v13, 0x1

    .line 21
    if-nez v0, :cond_5

    .line 22
    .line 23
    invoke-interface {v2}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    :cond_0
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 28
    .line 29
    .line 30
    move-result v6

    .line 31
    if-eqz v6, :cond_1

    .line 32
    .line 33
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v6

    .line 37
    check-cast v6, Lk23;

    .line 38
    .line 39
    instance-of v7, v6, Lac1;

    .line 40
    .line 41
    if-eqz v7, :cond_0

    .line 42
    .line 43
    iget-object v6, v6, Lk23;->i:Lm33;

    .line 44
    .line 45
    sget-object v7, Lbc1;->b0:Lce;

    .line 46
    .line 47
    invoke-interface {v6, v7}, Lab2;->h(Lce;)Z

    .line 48
    .line 49
    .line 50
    move-result v8

    .line 51
    if-eqz v8, :cond_0

    .line 52
    .line 53
    invoke-interface {v6, v7}, Lab2;->e(Lce;)Ljava/lang/Object;

    .line 54
    .line 55
    .line 56
    move-result-object v6

    .line 57
    check-cast v6, Ljava/lang/Integer;

    .line 58
    .line 59
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 60
    .line 61
    .line 62
    invoke-virtual {v6}, Ljava/lang/Integer;->intValue()I

    .line 63
    .line 64
    .line 65
    move-result v6

    .line 66
    if-eq v6, v13, :cond_4

    .line 67
    .line 68
    goto :goto_0

    .line 69
    :cond_1
    invoke-interface {v2}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 70
    .line 71
    .line 72
    move-result-object v0

    .line 73
    :cond_2
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 74
    .line 75
    .line 76
    move-result v6

    .line 77
    if-eqz v6, :cond_3

    .line 78
    .line 79
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 80
    .line 81
    .line 82
    move-result-object v6

    .line 83
    check-cast v6, Lk23;

    .line 84
    .line 85
    instance-of v7, v6, Lac1;

    .line 86
    .line 87
    if-eqz v7, :cond_2

    .line 88
    .line 89
    iget-object v6, v6, Lk23;->i:Lm33;

    .line 90
    .line 91
    sget-object v7, Lbc1;->b0:Lce;

    .line 92
    .line 93
    invoke-interface {v6, v7}, Lab2;->h(Lce;)Z

    .line 94
    .line 95
    .line 96
    move-result v8

    .line 97
    if-eqz v8, :cond_2

    .line 98
    .line 99
    invoke-interface {v6, v7}, Lab2;->e(Lce;)Ljava/lang/Object;

    .line 100
    .line 101
    .line 102
    move-result-object v6

    .line 103
    check-cast v6, Ljava/lang/Integer;

    .line 104
    .line 105
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 106
    .line 107
    .line 108
    invoke-virtual {v6}, Ljava/lang/Integer;->intValue()I

    .line 109
    .line 110
    .line 111
    move-result v6

    .line 112
    if-ne v6, v4, :cond_2

    .line 113
    .line 114
    move v0, v13

    .line 115
    goto :goto_1

    .line 116
    :cond_3
    const/4 v0, 0x0

    .line 117
    :goto_1
    if-eqz v0, :cond_5

    .line 118
    .line 119
    :cond_4
    new-instance v0, Ljava/lang/IllegalArgumentException;

    .line 120
    .line 121
    const-string v1, "Ultra HDR image and Raw capture does not support for use with CameraEffect."

    .line 122
    .line 123
    invoke-direct {v0, v1}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 124
    .line 125
    .line 126
    throw v0

    .line 127
    :cond_5
    monitor-exit v3
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_3

    .line 128
    if-nez p2, :cond_c

    .line 129
    .line 130
    invoke-virtual {v1}, Llw;->B()V

    .line 131
    .line 132
    .line 133
    iget-object v0, v1, Llw;->n0:Ltk2;

    .line 134
    .line 135
    iget-object v3, v1, Llw;->W:Lv3;

    .line 136
    .line 137
    iget-object v3, v3, Lv3;->X:Lu3;

    .line 138
    .line 139
    iget-object v3, v3, Liv0;->W:Ldt;

    .line 140
    .line 141
    invoke-interface {v3}, Ldt;->r()Ljava/lang/String;

    .line 142
    .line 143
    .line 144
    move-result-object v3

    .line 145
    iget-object v6, v0, Ltk2;->X:Ljava/lang/Object;

    .line 146
    .line 147
    check-cast v6, Landroidx/camera/core/internal/compat/quirk/ImageCaptureFailedForSpecificCombinationQuirk;

    .line 148
    .line 149
    if-eqz v6, :cond_7

    .line 150
    .line 151
    const-string v0, "1"

    .line 152
    .line 153
    sget-object v6, Landroidx/camera/core/internal/compat/quirk/ImageCaptureFailedForSpecificCombinationQuirk;->a:Ljava/util/HashSet;

    .line 154
    .line 155
    const-string v6, "oneplus"

    .line 156
    .line 157
    sget-object v7, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 158
    .line 159
    invoke-virtual {v6, v7}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 160
    .line 161
    .line 162
    move-result v6

    .line 163
    if-eqz v6, :cond_6

    .line 164
    .line 165
    const-string v6, "cph2583"

    .line 166
    .line 167
    sget-object v8, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 168
    .line 169
    invoke-virtual {v6, v8}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 170
    .line 171
    .line 172
    move-result v6

    .line 173
    if-eqz v6, :cond_6

    .line 174
    .line 175
    invoke-virtual {v3, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 176
    .line 177
    .line 178
    move-result v0

    .line 179
    if-eqz v0, :cond_c

    .line 180
    .line 181
    invoke-static {v2}, Landroidx/camera/core/internal/compat/quirk/ImageCaptureFailedForSpecificCombinationQuirk;->e(Ljava/util/LinkedHashSet;)Z

    .line 182
    .line 183
    .line 184
    move-result v0

    .line 185
    if-eqz v0, :cond_c

    .line 186
    .line 187
    goto/16 :goto_4

    .line 188
    .line 189
    :cond_6
    const-string v6, "google"

    .line 190
    .line 191
    invoke-virtual {v6, v7}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 192
    .line 193
    .line 194
    move-result v6

    .line 195
    if-eqz v6, :cond_c

    .line 196
    .line 197
    sget-object v6, Landroidx/camera/core/internal/compat/quirk/ImageCaptureFailedForSpecificCombinationQuirk;->a:Ljava/util/HashSet;

    .line 198
    .line 199
    sget-object v7, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 200
    .line 201
    invoke-virtual {v7}, Ljava/lang/String;->toLowerCase()Ljava/lang/String;

    .line 202
    .line 203
    .line 204
    move-result-object v7

    .line 205
    invoke-virtual {v6, v7}, Ljava/util/HashSet;->contains(Ljava/lang/Object;)Z

    .line 206
    .line 207
    .line 208
    move-result v6

    .line 209
    if-eqz v6, :cond_c

    .line 210
    .line 211
    invoke-virtual {v3, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 212
    .line 213
    .line 214
    move-result v0

    .line 215
    if-eqz v0, :cond_c

    .line 216
    .line 217
    invoke-static {v2}, Landroidx/camera/core/internal/compat/quirk/ImageCaptureFailedForSpecificCombinationQuirk;->e(Ljava/util/LinkedHashSet;)Z

    .line 218
    .line 219
    .line 220
    move-result v0

    .line 221
    if-eqz v0, :cond_c

    .line 222
    .line 223
    goto/16 :goto_4

    .line 224
    .line 225
    :cond_7
    iget-object v0, v0, Ltk2;->Y:Ljava/lang/Object;

    .line 226
    .line 227
    check-cast v0, Landroidx/camera/core/internal/compat/quirk/PreviewGreenTintQuirk;

    .line 228
    .line 229
    if-eqz v0, :cond_c

    .line 230
    .line 231
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 232
    .line 233
    .line 234
    const-string v0, "motorola"

    .line 235
    .line 236
    sget-object v6, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 237
    .line 238
    invoke-virtual {v0, v6}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 239
    .line 240
    .line 241
    move-result v0

    .line 242
    if-eqz v0, :cond_c

    .line 243
    .line 244
    const-string v0, "moto e20"

    .line 245
    .line 246
    sget-object v6, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 247
    .line 248
    invoke-virtual {v0, v6}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 249
    .line 250
    .line 251
    move-result v0

    .line 252
    if-eqz v0, :cond_c

    .line 253
    .line 254
    const-string v0, "0"

    .line 255
    .line 256
    invoke-virtual {v3, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 257
    .line 258
    .line 259
    move-result v0

    .line 260
    if-eqz v0, :cond_c

    .line 261
    .line 262
    invoke-interface {v2}, Ljava/util/Collection;->size()I

    .line 263
    .line 264
    .line 265
    move-result v0

    .line 266
    if-ne v0, v4, :cond_c

    .line 267
    .line 268
    invoke-interface {v2}, Ljava/util/Collection;->isEmpty()Z

    .line 269
    .line 270
    .line 271
    move-result v0

    .line 272
    if-nez v0, :cond_9

    .line 273
    .line 274
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 275
    .line 276
    .line 277
    move-result-object v0

    .line 278
    :cond_8
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 279
    .line 280
    .line 281
    move-result v3

    .line 282
    if-eqz v3, :cond_9

    .line 283
    .line 284
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 285
    .line 286
    .line 287
    move-result-object v3

    .line 288
    check-cast v3, Lk23;

    .line 289
    .line 290
    instance-of v3, v3, Ls42;

    .line 291
    .line 292
    if-eqz v3, :cond_8

    .line 293
    .line 294
    move v0, v13

    .line 295
    goto :goto_2

    .line 296
    :cond_9
    const/4 v0, 0x0

    .line 297
    :goto_2
    invoke-interface {v2}, Ljava/util/Collection;->isEmpty()Z

    .line 298
    .line 299
    .line 300
    move-result v3

    .line 301
    if-nez v3, :cond_b

    .line 302
    .line 303
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 304
    .line 305
    .line 306
    move-result-object v3

    .line 307
    :cond_a
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 308
    .line 309
    .line 310
    move-result v6

    .line 311
    if-eqz v6, :cond_b

    .line 312
    .line 313
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 314
    .line 315
    .line 316
    move-result-object v6

    .line 317
    check-cast v6, Lk23;

    .line 318
    .line 319
    iget-object v7, v6, Lk23;->i:Lm33;

    .line 320
    .line 321
    sget-object v8, Lm33;->P:Lce;

    .line 322
    .line 323
    invoke-interface {v7, v8}, Lab2;->h(Lce;)Z

    .line 324
    .line 325
    .line 326
    move-result v7

    .line 327
    if-eqz v7, :cond_a

    .line 328
    .line 329
    iget-object v6, v6, Lk23;->i:Lm33;

    .line 330
    .line 331
    invoke-interface {v6}, Lm33;->w()Lo33;

    .line 332
    .line 333
    .line 334
    move-result-object v6

    .line 335
    sget-object v7, Lo33;->Z:Lo33;

    .line 336
    .line 337
    if-ne v6, v7, :cond_a

    .line 338
    .line 339
    move v3, v13

    .line 340
    goto :goto_3

    .line 341
    :cond_b
    const/4 v3, 0x0

    .line 342
    :goto_3
    if-eqz v0, :cond_c

    .line 343
    .line 344
    if-eqz v3, :cond_c

    .line 345
    .line 346
    :goto_4
    invoke-virtual {v1, v2, v13, v12}, Llw;->u(Ljava/util/LinkedHashSet;ZZ)Ltm;

    .line 347
    .line 348
    .line 349
    move-result-object v0

    .line 350
    return-object v0

    .line 351
    :cond_c
    iget-object v6, v1, Llw;->h0:Ljava/lang/Object;

    .line 352
    .line 353
    monitor-enter v6

    .line 354
    :try_start_1
    invoke-virtual/range {p0 .. p2}, Llw;->z(Ljava/util/LinkedHashSet;Z)Ljava/util/HashSet;

    .line 355
    .line 356
    .line 357
    move-result-object v0

    .line 358
    invoke-virtual {v0}, Ljava/util/HashSet;->size()I

    .line 359
    .line 360
    .line 361
    move-result v3

    .line 362
    if-ge v3, v4, :cond_d

    .line 363
    .line 364
    invoke-virtual {v1}, Llw;->B()V

    .line 365
    .line 366
    .line 367
    monitor-exit v6

    .line 368
    const/4 v0, 0x0

    .line 369
    :goto_5
    const/16 v17, 0x0

    .line 370
    .line 371
    goto/16 :goto_9

    .line 372
    .line 373
    :cond_d
    iget-object v3, v1, Llw;->m0:Lgq2;

    .line 374
    .line 375
    if-eqz v3, :cond_f

    .line 376
    .line 377
    iget-object v3, v3, Lgq2;->w:Lf83;

    .line 378
    .line 379
    iget-object v3, v3, Lf83;->W:Ljava/util/HashSet;

    .line 380
    .line 381
    invoke-interface {v3, v0}, Ljava/util/Set;->equals(Ljava/lang/Object;)Z

    .line 382
    .line 383
    .line 384
    move-result v3

    .line 385
    if-eqz v3, :cond_f

    .line 386
    .line 387
    iget-object v3, v1, Llw;->m0:Lgq2;

    .line 388
    .line 389
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 390
    .line 391
    .line 392
    invoke-virtual {v0}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 393
    .line 394
    .line 395
    move-result-object v0

    .line 396
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 397
    .line 398
    .line 399
    move-result-object v0

    .line 400
    check-cast v0, Lk23;

    .line 401
    .line 402
    iget-object v0, v0, Lk23;->h:Ljava/util/HashSet;

    .line 403
    .line 404
    if-eqz v0, :cond_e

    .line 405
    .line 406
    new-instance v7, Ljava/util/HashSet;

    .line 407
    .line 408
    invoke-direct {v7, v0}, Ljava/util/HashSet;-><init>(Ljava/util/Collection;)V

    .line 409
    .line 410
    .line 411
    goto :goto_6

    .line 412
    :cond_e
    const/4 v7, 0x0

    .line 413
    :goto_6
    iput-object v7, v3, Lk23;->h:Ljava/util/HashSet;

    .line 414
    .line 415
    iget-object v0, v1, Llw;->m0:Lgq2;

    .line 416
    .line 417
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 418
    .line 419
    .line 420
    monitor-exit v6

    .line 421
    goto :goto_5

    .line 422
    :cond_f
    const/4 v3, 0x4

    .line 423
    filled-new-array {v13, v4, v3}, [I

    .line 424
    .line 425
    .line 426
    move-result-object v3

    .line 427
    new-instance v7, Ljava/util/HashSet;

    .line 428
    .line 429
    invoke-direct {v7}, Ljava/util/HashSet;-><init>()V

    .line 430
    .line 431
    .line 432
    invoke-virtual {v0}, Ljava/util/HashSet;->iterator()Ljava/util/Iterator;

    .line 433
    .line 434
    .line 435
    move-result-object v8

    .line 436
    :cond_10
    invoke-interface {v8}, Ljava/util/Iterator;->hasNext()Z

    .line 437
    .line 438
    .line 439
    move-result v9

    .line 440
    if-eqz v9, :cond_15

    .line 441
    .line 442
    invoke-interface {v8}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 443
    .line 444
    .line 445
    move-result-object v9

    .line 446
    check-cast v9, Lk23;

    .line 447
    .line 448
    const/4 v10, 0x0

    .line 449
    :goto_7
    const/4 v11, 0x3

    .line 450
    if-ge v10, v11, :cond_10

    .line 451
    .line 452
    aget v11, v3, v10

    .line 453
    .line 454
    invoke-virtual {v9}, Lk23;->n()Ljava/util/Set;

    .line 455
    .line 456
    .line 457
    move-result-object v15

    .line 458
    invoke-interface {v15}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 459
    .line 460
    .line 461
    move-result-object v15

    .line 462
    :cond_11
    invoke-interface {v15}, Ljava/util/Iterator;->hasNext()Z

    .line 463
    .line 464
    .line 465
    move-result v16

    .line 466
    if-eqz v16, :cond_12

    .line 467
    .line 468
    invoke-interface {v15}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 469
    .line 470
    .line 471
    move-result-object v16

    .line 472
    check-cast v16, Ljava/lang/Integer;

    .line 473
    .line 474
    const/16 v17, 0x0

    .line 475
    .line 476
    invoke-virtual/range {v16 .. v16}, Ljava/lang/Integer;->intValue()I

    .line 477
    .line 478
    .line 479
    move-result v5

    .line 480
    and-int v14, v11, v5

    .line 481
    .line 482
    if-ne v14, v5, :cond_11

    .line 483
    .line 484
    move v5, v13

    .line 485
    goto :goto_8

    .line 486
    :cond_12
    const/16 v17, 0x0

    .line 487
    .line 488
    move/from16 v5, v17

    .line 489
    .line 490
    :goto_8
    if-eqz v5, :cond_14

    .line 491
    .line 492
    if-eq v11, v13, :cond_13

    .line 493
    .line 494
    invoke-static {v11}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 495
    .line 496
    .line 497
    move-result-object v5

    .line 498
    invoke-virtual {v7, v5}, Ljava/util/HashSet;->contains(Ljava/lang/Object;)Z

    .line 499
    .line 500
    .line 501
    move-result v5

    .line 502
    if-eqz v5, :cond_13

    .line 503
    .line 504
    monitor-exit v6

    .line 505
    const/4 v0, 0x0

    .line 506
    goto :goto_9

    .line 507
    :cond_13
    invoke-static {v11}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 508
    .line 509
    .line 510
    move-result-object v5

    .line 511
    invoke-virtual {v7, v5}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 512
    .line 513
    .line 514
    :cond_14
    add-int/lit8 v10, v10, 0x1

    .line 515
    .line 516
    goto :goto_7

    .line 517
    :cond_15
    const/16 v17, 0x0

    .line 518
    .line 519
    new-instance v3, Lgq2;

    .line 520
    .line 521
    iget-object v5, v1, Llw;->W:Lv3;

    .line 522
    .line 523
    iget-object v7, v1, Llw;->X:Lv3;

    .line 524
    .line 525
    iget-object v8, v1, Llw;->Y:Lmw;

    .line 526
    .line 527
    invoke-direct {v3, v5, v7, v0, v8}, Lgq2;-><init>(Lgt;Lgt;Ljava/util/HashSet;Lmw;)V

    .line 528
    .line 529
    .line 530
    monitor-exit v6
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_2

    .line 531
    move-object v0, v3

    .line 532
    :goto_9
    iget-object v3, v1, Llw;->h0:Ljava/lang/Object;

    .line 533
    .line 534
    monitor-enter v3

    .line 535
    :try_start_2
    new-instance v5, Ljava/util/ArrayList;

    .line 536
    .line 537
    invoke-direct {v5, v2}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 538
    .line 539
    .line 540
    if-eqz v0, :cond_16

    .line 541
    .line 542
    invoke-virtual {v5, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 543
    .line 544
    .line 545
    iget-object v6, v0, Lgq2;->w:Lf83;

    .line 546
    .line 547
    iget-object v6, v6, Lf83;->W:Ljava/util/HashSet;

    .line 548
    .line 549
    invoke-virtual {v5, v6}, Ljava/util/ArrayList;->removeAll(Ljava/util/Collection;)Z

    .line 550
    .line 551
    .line 552
    :cond_16
    iget-object v6, v1, Llw;->h0:Ljava/lang/Object;

    .line 553
    .line 554
    monitor-enter v6
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 555
    :try_start_3
    iget-object v7, v1, Llw;->g0:Lhr;

    .line 556
    .line 557
    sget-object v8, Lfr;->d:Lce;

    .line 558
    .line 559
    invoke-static/range {v17 .. v17}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 560
    .line 561
    .line 562
    move-result-object v9

    .line 563
    invoke-interface {v7, v8, v9}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 564
    .line 565
    .line 566
    move-result-object v7

    .line 567
    check-cast v7, Ljava/lang/Integer;

    .line 568
    .line 569
    invoke-virtual {v7}, Ljava/lang/Integer;->intValue()I

    .line 570
    .line 571
    .line 572
    move-result v7

    .line 573
    if-ne v7, v13, :cond_17

    .line 574
    .line 575
    move v7, v13

    .line 576
    goto :goto_a

    .line 577
    :cond_17
    move/from16 v7, v17

    .line 578
    .line 579
    :goto_a
    monitor-exit v6
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 580
    if-eqz v7, :cond_20

    .line 581
    .line 582
    :try_start_4
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 583
    .line 584
    .line 585
    move-result v6

    .line 586
    move/from16 v7, v17

    .line 587
    .line 588
    move v8, v7

    .line 589
    move v9, v8

    .line 590
    :cond_18
    :goto_b
    if-ge v9, v6, :cond_1a

    .line 591
    .line 592
    invoke-virtual {v5, v9}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 593
    .line 594
    .line 595
    move-result-object v10

    .line 596
    add-int/lit8 v9, v9, 0x1

    .line 597
    .line 598
    check-cast v10, Lk23;

    .line 599
    .line 600
    instance-of v11, v10, Ls42;

    .line 601
    .line 602
    if-nez v11, :cond_19

    .line 603
    .line 604
    instance-of v11, v10, Lgq2;

    .line 605
    .line 606
    if-nez v11, :cond_19

    .line 607
    .line 608
    instance-of v10, v10, Lac1;

    .line 609
    .line 610
    if-eqz v10, :cond_18

    .line 611
    .line 612
    move v7, v13

    .line 613
    goto :goto_b

    .line 614
    :cond_19
    move v8, v13

    .line 615
    goto :goto_b

    .line 616
    :cond_1a
    if-eqz v7, :cond_1b

    .line 617
    .line 618
    if-nez v8, :cond_1b

    .line 619
    .line 620
    iget-object v5, v1, Llw;->l0:Lk23;

    .line 621
    .line 622
    instance-of v6, v5, Ls42;

    .line 623
    .line 624
    if-nez v6, :cond_1f

    .line 625
    .line 626
    new-instance v5, Lgb1;

    .line 627
    .line 628
    invoke-direct {v5, v4}, Lgb1;-><init>(B)V

    .line 629
    .line 630
    .line 631
    const-string v6, "Preview-Extra"

    .line 632
    .line 633
    iget-object v7, v5, Lgb1;->X:Lcu1;

    .line 634
    .line 635
    sget-object v8, Lxu2;->B:Lce;

    .line 636
    .line 637
    invoke-virtual {v7, v8, v6}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 638
    .line 639
    .line 640
    invoke-virtual {v5}, Lgb1;->d()Ls42;

    .line 641
    .line 642
    .line 643
    move-result-object v5

    .line 644
    new-instance v6, Lkk;

    .line 645
    .line 646
    const/16 v7, 0x8

    .line 647
    .line 648
    invoke-direct {v6, v7}, Lkk;-><init>(B)V

    .line 649
    .line 650
    .line 651
    invoke-virtual {v5, v6}, Ls42;->K(Lr42;)V

    .line 652
    .line 653
    .line 654
    goto :goto_d

    .line 655
    :cond_1b
    invoke-virtual {v5}, Ljava/util/ArrayList;->size()I

    .line 656
    .line 657
    .line 658
    move-result v6

    .line 659
    move/from16 v7, v17

    .line 660
    .line 661
    move v8, v7

    .line 662
    move v9, v8

    .line 663
    :cond_1c
    :goto_c
    if-ge v9, v6, :cond_1e

    .line 664
    .line 665
    invoke-virtual {v5, v9}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 666
    .line 667
    .line 668
    move-result-object v10

    .line 669
    add-int/lit8 v9, v9, 0x1

    .line 670
    .line 671
    check-cast v10, Lk23;

    .line 672
    .line 673
    instance-of v11, v10, Ls42;

    .line 674
    .line 675
    if-nez v11, :cond_1d

    .line 676
    .line 677
    instance-of v11, v10, Lgq2;

    .line 678
    .line 679
    if-nez v11, :cond_1d

    .line 680
    .line 681
    instance-of v10, v10, Lac1;

    .line 682
    .line 683
    if-eqz v10, :cond_1c

    .line 684
    .line 685
    move v8, v13

    .line 686
    goto :goto_c

    .line 687
    :cond_1d
    move v7, v13

    .line 688
    goto :goto_c

    .line 689
    :cond_1e
    if-eqz v7, :cond_20

    .line 690
    .line 691
    if-nez v8, :cond_20

    .line 692
    .line 693
    iget-object v5, v1, Llw;->l0:Lk23;

    .line 694
    .line 695
    instance-of v6, v5, Lac1;

    .line 696
    .line 697
    if-nez v6, :cond_1f

    .line 698
    .line 699
    new-instance v5, Lgb1;

    .line 700
    .line 701
    invoke-direct {v5, v13}, Lgb1;-><init>(B)V

    .line 702
    .line 703
    .line 704
    const-string v6, "ImageCapture-Extra"

    .line 705
    .line 706
    iget-object v7, v5, Lgb1;->X:Lcu1;

    .line 707
    .line 708
    sget-object v8, Lxu2;->B:Lce;

    .line 709
    .line 710
    invoke-virtual {v7, v8, v6}, Lcu1;->n(Lce;Ljava/lang/Object;)V

    .line 711
    .line 712
    .line 713
    invoke-virtual {v5}, Lgb1;->c()Lac1;

    .line 714
    .line 715
    .line 716
    move-result-object v5

    .line 717
    :cond_1f
    :goto_d
    move-object v14, v5

    .line 718
    goto :goto_e

    .line 719
    :cond_20
    const/4 v14, 0x0

    .line 720
    :goto_e
    monitor-exit v3
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 721
    new-instance v15, Ljava/util/ArrayList;

    .line 722
    .line 723
    invoke-direct {v15, v2}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 724
    .line 725
    .line 726
    if-eqz v14, :cond_21

    .line 727
    .line 728
    invoke-virtual {v15, v14}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 729
    .line 730
    .line 731
    :cond_21
    if-eqz v0, :cond_22

    .line 732
    .line 733
    invoke-virtual {v15, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 734
    .line 735
    .line 736
    iget-object v3, v0, Lgq2;->w:Lf83;

    .line 737
    .line 738
    iget-object v3, v3, Lf83;->W:Ljava/util/HashSet;

    .line 739
    .line 740
    invoke-virtual {v15, v3}, Ljava/util/ArrayList;->removeAll(Ljava/util/Collection;)Z

    .line 741
    .line 742
    .line 743
    :cond_22
    new-instance v6, Ljava/util/ArrayList;

    .line 744
    .line 745
    invoke-direct {v6, v15}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 746
    .line 747
    .line 748
    iget-object v3, v1, Llw;->b0:Ljava/util/ArrayList;

    .line 749
    .line 750
    invoke-virtual {v6, v3}, Ljava/util/ArrayList;->removeAll(Ljava/util/Collection;)Z

    .line 751
    .line 752
    .line 753
    new-instance v3, Ljava/util/ArrayList;

    .line 754
    .line 755
    invoke-direct {v3, v15}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 756
    .line 757
    .line 758
    iget-object v5, v1, Llw;->b0:Ljava/util/ArrayList;

    .line 759
    .line 760
    invoke-virtual {v3, v5}, Ljava/util/ArrayList;->retainAll(Ljava/util/Collection;)Z

    .line 761
    .line 762
    .line 763
    new-instance v11, Ljava/util/ArrayList;

    .line 764
    .line 765
    iget-object v5, v1, Llw;->b0:Ljava/util/ArrayList;

    .line 766
    .line 767
    invoke-direct {v11, v5}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 768
    .line 769
    .line 770
    invoke-virtual {v11, v15}, Ljava/util/ArrayList;->removeAll(Ljava/util/Collection;)Z

    .line 771
    .line 772
    .line 773
    iget-object v5, v1, Llw;->g0:Lhr;

    .line 774
    .line 775
    sget-object v7, Lfr;->c:Lce;

    .line 776
    .line 777
    sget-object v8, Lp33;->a:Ln33;

    .line 778
    .line 779
    invoke-interface {v5, v7, v8}, Lab2;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 780
    .line 781
    .line 782
    move-result-object v5

    .line 783
    check-cast v5, Lp33;

    .line 784
    .line 785
    iget-object v7, v1, Llw;->Y:Lmw;

    .line 786
    .line 787
    iget v8, v1, Llw;->e0:I

    .line 788
    .line 789
    iget-object v9, v1, Llw;->f0:Landroid/util/Range;

    .line 790
    .line 791
    iget-object v10, v1, Llw;->k0:Lb50;

    .line 792
    .line 793
    move-object/from16 v20, v6

    .line 794
    .line 795
    move-object v6, v5

    .line 796
    move-object/from16 v5, v20

    .line 797
    .line 798
    invoke-static/range {v5 .. v10}, Llw;->y(Ljava/util/ArrayList;Lp33;Lmw;ILandroid/util/Range;Lb50;)Ljava/util/HashMap;

    .line 799
    .line 800
    .line 801
    move-result-object v18

    .line 802
    move-object v6, v5

    .line 803
    new-array v5, v4, [Ljava/util/List;

    .line 804
    .line 805
    aput-object v6, v5, v17

    .line 806
    .line 807
    aput-object v3, v5, v13

    .line 808
    .line 809
    move/from16 v7, v17

    .line 810
    .line 811
    :goto_f
    if-ge v7, v4, :cond_25

    .line 812
    .line 813
    aget-object v8, v5, v7

    .line 814
    .line 815
    invoke-interface {v8}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 816
    .line 817
    .line 818
    move-result-object v8

    .line 819
    :cond_23
    invoke-interface {v8}, Ljava/util/Iterator;->hasNext()Z

    .line 820
    .line 821
    .line 822
    move-result v9

    .line 823
    if-eqz v9, :cond_24

    .line 824
    .line 825
    invoke-interface {v8}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 826
    .line 827
    .line 828
    move-result-object v9

    .line 829
    check-cast v9, Lk23;

    .line 830
    .line 831
    iget-object v9, v9, Lk23;->h:Ljava/util/HashSet;

    .line 832
    .line 833
    if-eqz v9, :cond_23

    .line 834
    .line 835
    move/from16 v17, v13

    .line 836
    .line 837
    :cond_24
    if-nez v17, :cond_25

    .line 838
    .line 839
    add-int/lit8 v7, v7, 0x1

    .line 840
    .line 841
    goto :goto_f

    .line 842
    :cond_25
    move-object v7, v3

    .line 843
    :try_start_5
    iget-object v3, v1, Llw;->o0:Ltk2;

    .line 844
    .line 845
    invoke-virtual {v1}, Llw;->x()I

    .line 846
    .line 847
    .line 848
    move-result v4

    .line 849
    iget-object v5, v1, Llw;->W:Lv3;

    .line 850
    .line 851
    iget-object v5, v5, Lv3;->X:Lu3;

    .line 852
    .line 853
    iget-object v8, v1, Llw;->g0:Lhr;

    .line 854
    .line 855
    iget v9, v1, Llw;->e0:I

    .line 856
    .line 857
    iget-object v10, v1, Llw;->f0:Landroid/util/Range;

    .line 858
    .line 859
    move/from16 v20, v17

    .line 860
    .line 861
    move-object/from16 v17, v11

    .line 862
    .line 863
    move/from16 v11, v20

    .line 864
    .line 865
    invoke-virtual/range {v3 .. v12}, Ltk2;->c(ILdt;Ljava/util/ArrayList;Ljava/util/ArrayList;Lhr;ILandroid/util/Range;ZZ)Liq2;

    .line 866
    .line 867
    .line 868
    move-result-object v19
    :try_end_5
    .catch Ljava/lang/IllegalArgumentException; {:try_start_5 .. :try_end_5} :catch_1

    .line 869
    :try_start_6
    iget-object v3, v1, Llw;->X:Lv3;

    .line 870
    .line 871
    if-eqz v3, :cond_26

    .line 872
    .line 873
    iget-object v3, v1, Llw;->o0:Ltk2;

    .line 874
    .line 875
    invoke-virtual {v1}, Llw;->x()I

    .line 876
    .line 877
    .line 878
    move-result v4

    .line 879
    iget-object v5, v1, Llw;->X:Lv3;

    .line 880
    .line 881
    invoke-static {v5}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 882
    .line 883
    .line 884
    iget-object v5, v5, Lv3;->X:Lu3;

    .line 885
    .line 886
    iget-object v8, v1, Llw;->g0:Lhr;

    .line 887
    .line 888
    iget v9, v1, Llw;->e0:I

    .line 889
    .line 890
    iget-object v10, v1, Llw;->f0:Landroid/util/Range;
    :try_end_6
    .catch Ljava/lang/IllegalArgumentException; {:try_start_6 .. :try_end_6} :catch_0

    .line 891
    .line 892
    move/from16 v12, p3

    .line 893
    .line 894
    :try_start_7
    invoke-virtual/range {v3 .. v12}, Ltk2;->c(ILdt;Ljava/util/ArrayList;Ljava/util/ArrayList;Lhr;ILandroid/util/Range;ZZ)Liq2;

    .line 895
    .line 896
    .line 897
    move-result-object v1
    :try_end_7
    .catch Ljava/lang/IllegalArgumentException; {:try_start_7 .. :try_end_7} :catch_1

    .line 898
    move-object v10, v1

    .line 899
    :goto_10
    move-object v3, v6

    .line 900
    move-object v6, v0

    .line 901
    goto :goto_11

    .line 902
    :cond_26
    const/4 v10, 0x0

    .line 903
    goto :goto_10

    .line 904
    :goto_11
    new-instance v0, Ltm;

    .line 905
    .line 906
    move-object v1, v2

    .line 907
    move-object v4, v7

    .line 908
    move-object v7, v14

    .line 909
    move-object v2, v15

    .line 910
    move-object/from16 v5, v17

    .line 911
    .line 912
    move-object/from16 v8, v18

    .line 913
    .line 914
    move-object/from16 v9, v19

    .line 915
    .line 916
    invoke-direct/range {v0 .. v10}, Ltm;-><init>(Ljava/util/LinkedHashSet;Ljava/util/ArrayList;Ljava/util/ArrayList;Ljava/util/ArrayList;Ljava/util/ArrayList;Lgq2;Lk23;Ljava/util/HashMap;Liq2;Liq2;)V

    .line 917
    .line 918
    .line 919
    return-object v0

    .line 920
    :catch_0
    move-exception v0

    .line 921
    move/from16 v12, p3

    .line 922
    .line 923
    goto :goto_12

    .line 924
    :catch_1
    move-exception v0

    .line 925
    :goto_12
    if-nez p2, :cond_27

    .line 926
    .line 927
    invoke-virtual {v1}, Llw;->B()V

    .line 928
    .line 929
    .line 930
    iget-object v3, v1, Llw;->X:Lv3;

    .line 931
    .line 932
    if-nez v3, :cond_27

    .line 933
    .line 934
    iget v3, v1, Llw;->e0:I

    .line 935
    .line 936
    if-eq v3, v13, :cond_27

    .line 937
    .line 938
    invoke-virtual {v1, v2, v13, v12}, Llw;->u(Ljava/util/LinkedHashSet;ZZ)Ltm;

    .line 939
    .line 940
    .line 941
    move-result-object v0

    .line 942
    return-object v0

    .line 943
    :cond_27
    throw v0

    .line 944
    :goto_13
    :try_start_8
    monitor-exit v6
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_0

    .line 945
    :try_start_9
    throw v0

    .line 946
    :catchall_0
    move-exception v0

    .line 947
    goto :goto_13

    .line 948
    :goto_14
    monitor-exit v3
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_1

    .line 949
    throw v0

    .line 950
    :catchall_1
    move-exception v0

    .line 951
    goto :goto_14

    .line 952
    :goto_15
    :try_start_a
    monitor-exit v6
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_2

    .line 953
    throw v0

    .line 954
    :catchall_2
    move-exception v0

    .line 955
    goto :goto_15

    .line 956
    :goto_16
    :try_start_b
    monitor-exit v3
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_3

    .line 957
    throw v0

    .line 958
    :catchall_3
    move-exception v0

    .line 959
    goto :goto_16
.end method

.method public final w()V
    .locals 4

    .line 1
    iget-object v0, p0, Llw;->h0:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-boolean v1, p0, Llw;->i0:Z

    .line 5
    .line 6
    if-eqz v1, :cond_1

    .line 7
    .line 8
    iget-object v1, p0, Llw;->W:Lv3;

    .line 9
    .line 10
    new-instance v2, Ljava/util/ArrayList;

    .line 11
    .line 12
    iget-object v3, p0, Llw;->b0:Ljava/util/ArrayList;

    .line 13
    .line 14
    invoke-direct {v2, v3}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 15
    .line 16
    .line 17
    invoke-virtual {v1, v2}, Lv3;->n(Ljava/util/ArrayList;)V

    .line 18
    .line 19
    .line 20
    iget-object v1, p0, Llw;->X:Lv3;

    .line 21
    .line 22
    if-eqz v1, :cond_0

    .line 23
    .line 24
    new-instance v2, Ljava/util/ArrayList;

    .line 25
    .line 26
    iget-object v3, p0, Llw;->b0:Ljava/util/ArrayList;

    .line 27
    .line 28
    invoke-direct {v2, v3}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 29
    .line 30
    .line 31
    invoke-virtual {v1, v2}, Lv3;->n(Ljava/util/ArrayList;)V

    .line 32
    .line 33
    .line 34
    :cond_0
    iget-object v1, p0, Llw;->h0:Ljava/lang/Object;

    .line 35
    .line 36
    monitor-enter v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 37
    :try_start_1
    iget-object v2, p0, Llw;->W:Lv3;

    .line 38
    .line 39
    iget-object v2, v2, Lv3;->Y:Lt3;

    .line 40
    .line 41
    iget-object v3, v2, Lt3;->b:Lpr;

    .line 42
    .line 43
    invoke-interface {v3}, Lpr;->m()Lb50;

    .line 44
    .line 45
    .line 46
    move-result-object v3

    .line 47
    iput-object v3, p0, Llw;->j0:Lb50;

    .line 48
    .line 49
    invoke-virtual {v2}, Lt3;->o()V

    .line 50
    .line 51
    .line 52
    monitor-exit v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 53
    const/4 v1, 0x0

    .line 54
    :try_start_2
    iput-boolean v1, p0, Llw;->i0:Z
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 55
    .line 56
    goto :goto_1

    .line 57
    :goto_0
    :try_start_3
    monitor-exit v1
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 58
    :try_start_4
    throw p0

    .line 59
    :catchall_0
    move-exception p0

    .line 60
    goto :goto_0

    .line 61
    :cond_1
    :goto_1
    monitor-exit v0

    .line 62
    return-void

    .line 63
    :goto_2
    monitor-exit v0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 64
    throw p0

    .line 65
    :catchall_1
    move-exception p0

    .line 66
    goto :goto_2
.end method

.method public final x()I
    .locals 2

    .line 1
    iget-object v0, p0, Llw;->h0:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object p0, p0, Llw;->c0:Lvr;

    .line 5
    .line 6
    iget-object v1, p0, Lvr;->c:Ljava/lang/Object;

    .line 7
    .line 8
    monitor-enter v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 9
    :try_start_1
    iget-byte p0, p0, Lvr;->h:B
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 10
    .line 11
    :try_start_2
    monitor-exit v1

    .line 12
    const/4 v1, 0x2

    .line 13
    if-ne p0, v1, :cond_0

    .line 14
    .line 15
    const/4 p0, 0x1

    .line 16
    monitor-exit v0

    .line 17
    return p0

    .line 18
    :cond_0
    monitor-exit v0

    .line 19
    const/4 p0, 0x0

    .line 20
    return p0

    .line 21
    :catchall_0
    move-exception p0

    .line 22
    monitor-exit v1

    .line 23
    throw p0

    .line 24
    :goto_0
    monitor-exit v0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 25
    throw p0

    .line 26
    :catchall_1
    move-exception p0

    .line 27
    goto :goto_0
.end method

.method public final z(Ljava/util/LinkedHashSet;Z)Ljava/util/HashSet;
    .locals 4

    .line 1
    new-instance v0, Ljava/util/HashSet;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/HashSet;-><init>()V

    .line 4
    .line 5
    .line 6
    iget-object v1, p0, Llw;->h0:Ljava/lang/Object;

    .line 7
    .line 8
    monitor-enter v1

    .line 9
    :try_start_0
    iget-object p0, p0, Llw;->d0:Ljava/util/List;

    .line 10
    .line 11
    invoke-interface {p0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 16
    .line 17
    .line 18
    move-result v2

    .line 19
    if-nez v2, :cond_4

    .line 20
    .line 21
    if-eqz p2, :cond_0

    .line 22
    .line 23
    const/4 p0, 0x3

    .line 24
    goto :goto_0

    .line 25
    :cond_0
    const/4 p0, 0x0

    .line 26
    :goto_0
    monitor-exit v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 27
    invoke-interface {p1}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 28
    .line 29
    .line 30
    move-result-object p1

    .line 31
    :cond_1
    :goto_1
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 32
    .line 33
    .line 34
    move-result p2

    .line 35
    if-eqz p2, :cond_3

    .line 36
    .line 37
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    move-result-object p2

    .line 41
    check-cast p2, Lk23;

    .line 42
    .line 43
    instance-of v1, p2, Lgq2;

    .line 44
    .line 45
    xor-int/lit8 v1, v1, 0x1

    .line 46
    .line 47
    const-string v2, "Only support one level of sharing for now."

    .line 48
    .line 49
    invoke-static {v2, v1}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 50
    .line 51
    .line 52
    invoke-virtual {p2}, Lk23;->n()Ljava/util/Set;

    .line 53
    .line 54
    .line 55
    move-result-object v1

    .line 56
    invoke-interface {v1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 57
    .line 58
    .line 59
    move-result-object v1

    .line 60
    :cond_2
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 61
    .line 62
    .line 63
    move-result v2

    .line 64
    if-eqz v2, :cond_1

    .line 65
    .line 66
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    move-result-object v2

    .line 70
    check-cast v2, Ljava/lang/Integer;

    .line 71
    .line 72
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 73
    .line 74
    .line 75
    move-result v2

    .line 76
    and-int v3, p0, v2

    .line 77
    .line 78
    if-ne v3, v2, :cond_2

    .line 79
    .line 80
    invoke-virtual {v0, p2}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 81
    .line 82
    .line 83
    goto :goto_1

    .line 84
    :cond_3
    return-object v0

    .line 85
    :cond_4
    :try_start_1
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 86
    .line 87
    .line 88
    move-result-object p0

    .line 89
    if-nez p0, :cond_5

    .line 90
    .line 91
    const/4 p0, 0x0

    .line 92
    throw p0

    .line 93
    :cond_5
    new-instance p0, Ljava/lang/ClassCastException;

    .line 94
    .line 95
    invoke-direct {p0}, Ljava/lang/ClassCastException;-><init>()V

    .line 96
    .line 97
    .line 98
    throw p0

    .line 99
    :goto_2
    monitor-exit v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 100
    throw p0

    .line 101
    :catchall_0
    move-exception p0

    .line 102
    goto :goto_2
.end method
