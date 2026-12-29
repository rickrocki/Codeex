.class public final Lcl1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lru;
.implements Liu;


# instance fields
.field public final W:Ljava/lang/Object;

.field public X:Ljava/lang/Object;

.field public Y:Ljava/lang/Object;

.field public Z:Ljava/lang/Object;

.field public a0:Ljava/lang/Object;

.field public b0:Ljava/lang/Object;

.field public final c0:Ljava/lang/Object;

.field public final d0:Ljava/lang/Object;


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 189
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 190
    new-instance v0, Ljava/lang/Object;

    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    iput-object v0, p0, Lcl1;->W:Ljava/lang/Object;

    .line 191
    sget-object v0, Lud1;->Y:Lud1;

    .line 192
    iput-object v0, p0, Lcl1;->Y:Ljava/lang/Object;

    .line 193
    new-instance v0, Ljava/util/HashMap;

    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    iput-object v0, p0, Lcl1;->c0:Ljava/lang/Object;

    .line 194
    new-instance v0, Ljava/util/HashSet;

    invoke-direct {v0}, Ljava/util/HashSet;-><init>()V

    iput-object v0, p0, Lcl1;->d0:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Lcl1;)V
    .locals 1

    .line 166
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lcl1;->W:Ljava/lang/Object;

    .line 167
    new-instance p1, Lk32;

    const/4 v0, 0x0

    invoke-direct {p1, p0, v0}, Lk32;-><init>(Lcl1;B)V

    .line 168
    new-instance v0, Lxt2;

    invoke-direct {v0, p1}, Lxt2;-><init>(Lsy0;)V

    .line 169
    iput-object v0, p0, Lcl1;->X:Ljava/lang/Object;

    .line 170
    new-instance p1, Lk32;

    const/4 v0, 0x1

    invoke-direct {p1, p0, v0}, Lk32;-><init>(Lcl1;B)V

    .line 171
    new-instance v0, Lxt2;

    invoke-direct {v0, p1}, Lxt2;-><init>(Lsy0;)V

    .line 172
    iput-object v0, p0, Lcl1;->Y:Ljava/lang/Object;

    .line 173
    new-instance p1, Lk32;

    const/4 v0, 0x2

    invoke-direct {p1, p0, v0}, Lk32;-><init>(Lcl1;B)V

    .line 174
    new-instance v0, Lxt2;

    invoke-direct {v0, p1}, Lxt2;-><init>(Lsy0;)V

    .line 175
    new-instance p1, Lk32;

    const/4 v0, 0x3

    invoke-direct {p1, p0, v0}, Lk32;-><init>(Lcl1;B)V

    .line 176
    new-instance v0, Lxt2;

    invoke-direct {v0, p1}, Lxt2;-><init>(Lsy0;)V

    .line 177
    iput-object v0, p0, Lcl1;->Z:Ljava/lang/Object;

    .line 178
    new-instance p1, Lk32;

    const/4 v0, 0x4

    invoke-direct {p1, p0, v0}, Lk32;-><init>(Lcl1;B)V

    .line 179
    new-instance v0, Lxt2;

    invoke-direct {v0, p1}, Lxt2;-><init>(Lsy0;)V

    .line 180
    iput-object v0, p0, Lcl1;->a0:Ljava/lang/Object;

    .line 181
    new-instance p1, Lk32;

    const/4 v0, 0x5

    invoke-direct {p1, p0, v0}, Lk32;-><init>(Lcl1;B)V

    .line 182
    new-instance v0, Lxt2;

    invoke-direct {v0, p1}, Lxt2;-><init>(Lsy0;)V

    .line 183
    iput-object v0, p0, Lcl1;->c0:Ljava/lang/Object;

    .line 184
    new-instance p1, Lk32;

    const/4 v0, 0x6

    invoke-direct {p1, p0, v0}, Lk32;-><init>(Lcl1;B)V

    .line 185
    new-instance v0, Lxt2;

    invoke-direct {v0, p1}, Lxt2;-><init>(Lsy0;)V

    .line 186
    new-instance p1, Lk32;

    const/4 v0, 0x7

    invoke-direct {p1, p0, v0}, Lk32;-><init>(Lcl1;B)V

    .line 187
    new-instance v0, Lxt2;

    invoke-direct {v0, p1}, Lxt2;-><init>(Lsy0;)V

    .line 188
    iput-object v0, p0, Lcl1;->d0:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Lgw1;)V
    .locals 5

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    invoke-static {}, Lqy0;->c()V

    .line 5
    .line 6
    .line 7
    new-instance p1, Ll32;

    .line 8
    .line 9
    sget-object v0, Lib0;->a:Landroid/util/SparseIntArray;

    .line 10
    .line 11
    invoke-direct {p1, v0}, Ll32;-><init>(Landroid/util/SparseIntArray;)V

    .line 12
    .line 13
    .line 14
    iput-object p1, p0, Lcl1;->W:Ljava/lang/Object;

    .line 15
    .line 16
    invoke-static {}, Liw1;->t()Liw1;

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    iput-object p1, p0, Lcl1;->X:Ljava/lang/Object;

    .line 24
    .line 25
    new-instance p1, Ll32;

    .line 26
    .line 27
    sget v0, Lub0;->a:I

    .line 28
    .line 29
    new-instance v1, Landroid/util/SparseIntArray;

    .line 30
    .line 31
    invoke-direct {v1}, Landroid/util/SparseIntArray;-><init>()V

    .line 32
    .line 33
    .line 34
    const/high16 v2, 0x20000

    .line 35
    .line 36
    move v3, v2

    .line 37
    :goto_0
    const/high16 v4, 0x400000

    .line 38
    .line 39
    if-gt v3, v4, :cond_0

    .line 40
    .line 41
    invoke-virtual {v1, v3, v0}, Landroid/util/SparseIntArray;->put(II)V

    .line 42
    .line 43
    .line 44
    shl-int/lit8 v3, v3, 0x1

    .line 45
    .line 46
    goto :goto_0

    .line 47
    :cond_0
    invoke-direct {p1, v1, v2, v4, v0}, Ll32;-><init>(Landroid/util/SparseIntArray;III)V

    .line 48
    .line 49
    .line 50
    iput-object p1, p0, Lcl1;->Y:Ljava/lang/Object;

    .line 51
    .line 52
    invoke-static {}, Lhw1;->f()Lhw1;

    .line 53
    .line 54
    .line 55
    move-result-object p1

    .line 56
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 57
    .line 58
    .line 59
    iput-object p1, p0, Lcl1;->Z:Ljava/lang/Object;

    .line 60
    .line 61
    new-instance p1, Landroid/util/SparseIntArray;

    .line 62
    .line 63
    invoke-direct {p1}, Landroid/util/SparseIntArray;-><init>()V

    .line 64
    .line 65
    .line 66
    const/16 v0, 0x400

    .line 67
    .line 68
    const/4 v1, 0x5

    .line 69
    invoke-virtual {p1, v0, v1}, Landroid/util/SparseIntArray;->put(II)V

    .line 70
    .line 71
    .line 72
    const/16 v0, 0x800

    .line 73
    .line 74
    invoke-virtual {p1, v0, v1}, Landroid/util/SparseIntArray;->put(II)V

    .line 75
    .line 76
    .line 77
    const/16 v0, 0x1000

    .line 78
    .line 79
    invoke-virtual {p1, v0, v1}, Landroid/util/SparseIntArray;->put(II)V

    .line 80
    .line 81
    .line 82
    const/16 v0, 0x2000

    .line 83
    .line 84
    invoke-virtual {p1, v0, v1}, Landroid/util/SparseIntArray;->put(II)V

    .line 85
    .line 86
    .line 87
    const/16 v0, 0x4000

    .line 88
    .line 89
    invoke-virtual {p1, v0, v1}, Landroid/util/SparseIntArray;->put(II)V

    .line 90
    .line 91
    .line 92
    const v3, 0x8000

    .line 93
    .line 94
    .line 95
    invoke-virtual {p1, v3, v1}, Landroid/util/SparseIntArray;->put(II)V

    .line 96
    .line 97
    .line 98
    const/high16 v3, 0x10000

    .line 99
    .line 100
    invoke-virtual {p1, v3, v1}, Landroid/util/SparseIntArray;->put(II)V

    .line 101
    .line 102
    .line 103
    invoke-virtual {p1, v2, v1}, Landroid/util/SparseIntArray;->put(II)V

    .line 104
    .line 105
    .line 106
    const/high16 v2, 0x40000

    .line 107
    .line 108
    const/4 v3, 0x2

    .line 109
    invoke-virtual {p1, v2, v3}, Landroid/util/SparseIntArray;->put(II)V

    .line 110
    .line 111
    .line 112
    const/high16 v2, 0x80000

    .line 113
    .line 114
    invoke-virtual {p1, v2, v3}, Landroid/util/SparseIntArray;->put(II)V

    .line 115
    .line 116
    .line 117
    const/high16 v2, 0x100000

    .line 118
    .line 119
    invoke-virtual {p1, v2, v3}, Landroid/util/SparseIntArray;->put(II)V

    .line 120
    .line 121
    .line 122
    new-instance v2, Ll32;

    .line 123
    .line 124
    invoke-direct {v2, p1}, Ll32;-><init>(Landroid/util/SparseIntArray;)V

    .line 125
    .line 126
    .line 127
    iput-object v2, p0, Lcl1;->a0:Ljava/lang/Object;

    .line 128
    .line 129
    invoke-static {}, Liw1;->t()Liw1;

    .line 130
    .line 131
    .line 132
    move-result-object p1

    .line 133
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 134
    .line 135
    .line 136
    iput-object p1, p0, Lcl1;->b0:Ljava/lang/Object;

    .line 137
    .line 138
    new-instance p1, Landroid/util/SparseIntArray;

    .line 139
    .line 140
    invoke-direct {p1}, Landroid/util/SparseIntArray;-><init>()V

    .line 141
    .line 142
    .line 143
    invoke-virtual {p1, v0, v1}, Landroid/util/SparseIntArray;->put(II)V

    .line 144
    .line 145
    .line 146
    new-instance v0, Ll32;

    .line 147
    .line 148
    invoke-direct {v0, p1}, Ll32;-><init>(Landroid/util/SparseIntArray;)V

    .line 149
    .line 150
    .line 151
    iput-object v0, p0, Lcl1;->c0:Ljava/lang/Object;

    .line 152
    .line 153
    invoke-static {}, Liw1;->t()Liw1;

    .line 154
    .line 155
    .line 156
    move-result-object p1

    .line 157
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 158
    .line 159
    .line 160
    iput-object p1, p0, Lcl1;->d0:Ljava/lang/Object;

    .line 161
    .line 162
    invoke-static {}, Lqy0;->c()V

    .line 163
    .line 164
    .line 165
    return-void
.end method


# virtual methods
.method public final a()Ljava/util/ArrayList;
    .locals 2

    .line 1
    const-string v0, "CX:getAvailableCameraInfos"

    .line 2
    .line 3
    invoke-static {v0}, Lyy3;->g(Ljava/lang/String;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-static {v0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    :try_start_0
    new-instance v0, Ljava/util/ArrayList;

    .line 11
    .line 12
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 13
    .line 14
    .line 15
    iget-object p0, p0, Lcl1;->Z:Ljava/lang/Object;

    .line 16
    .line 17
    check-cast p0, Lsw;

    .line 18
    .line 19
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    iget-object p0, p0, Lsw;->a:Lwu;

    .line 23
    .line 24
    invoke-virtual {p0}, Lwu;->c()Ljava/util/LinkedHashSet;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    invoke-interface {p0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 33
    .line 34
    .line 35
    move-result v1

    .line 36
    if-eqz v1, :cond_0

    .line 37
    .line 38
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object v1

    .line 42
    check-cast v1, Lgt;

    .line 43
    .line 44
    invoke-interface {v1}, Lgt;->a()Lzs;

    .line 45
    .line 46
    .line 47
    move-result-object v1

    .line 48
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 49
    .line 50
    .line 51
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 52
    .line 53
    .line 54
    goto :goto_0

    .line 55
    :cond_0
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 56
    .line 57
    .line 58
    return-object v0

    .line 59
    :catchall_0
    move-exception p0

    .line 60
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 61
    .line 62
    .line 63
    throw p0
.end method

.method public final b(Ljl1;Lyu;Lyu;Lmk2;)Landroidx/camera/lifecycle/LifecycleCamera;
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    move-object/from16 v2, p3

    .line 6
    .line 7
    move-object/from16 v3, p4

    .line 8
    .line 9
    const-string v4, "CX:bindToLifecycle-internal"

    .line 10
    .line 11
    invoke-static {v4}, Lyy3;->g(Ljava/lang/String;)Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object v4

    .line 15
    invoke-static {v4}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    :try_start_0
    invoke-static {}, Lny3;->a()V

    .line 19
    .line 20
    .line 21
    iget-object v4, v3, Lmk2;->h:Lis;

    .line 22
    .line 23
    const/4 v5, 0x0

    .line 24
    if-nez v4, :cond_0

    .line 25
    .line 26
    new-instance v4, Li12;

    .line 27
    .line 28
    move-object/from16 v6, p2

    .line 29
    .line 30
    invoke-direct {v4, v6, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 31
    .line 32
    .line 33
    goto :goto_1

    .line 34
    :cond_0
    move-object/from16 v6, p2

    .line 35
    .line 36
    invoke-static {v6}, Lag3;->L(Lyu;)Lag3;

    .line 37
    .line 38
    .line 39
    move-result-object v6

    .line 40
    iget-object v7, v6, Lag3;->X:Ljava/lang/Object;

    .line 41
    .line 42
    check-cast v7, Ljava/util/LinkedHashSet;

    .line 43
    .line 44
    invoke-virtual {v7, v4}, Ljava/util/AbstractCollection;->add(Ljava/lang/Object;)Z

    .line 45
    .line 46
    .line 47
    invoke-virtual {v6}, Lag3;->G()Lyu;

    .line 48
    .line 49
    .line 50
    move-result-object v6

    .line 51
    if-eqz v2, :cond_1

    .line 52
    .line 53
    invoke-static {v2}, Lag3;->L(Lyu;)Lag3;

    .line 54
    .line 55
    .line 56
    move-result-object v2

    .line 57
    iget-object v7, v2, Lag3;->X:Ljava/lang/Object;

    .line 58
    .line 59
    check-cast v7, Ljava/util/LinkedHashSet;

    .line 60
    .line 61
    invoke-virtual {v7, v4}, Ljava/util/AbstractCollection;->add(Ljava/lang/Object;)Z

    .line 62
    .line 63
    .line 64
    invoke-virtual {v2}, Lag3;->G()Lyu;

    .line 65
    .line 66
    .line 67
    move-result-object v2

    .line 68
    goto :goto_0

    .line 69
    :cond_1
    move-object v2, v5

    .line 70
    :goto_0
    new-instance v4, Li12;

    .line 71
    .line 72
    invoke-direct {v4, v6, v2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 73
    .line 74
    .line 75
    :goto_1
    iget-object v2, v4, Li12;->W:Ljava/lang/Object;

    .line 76
    .line 77
    check-cast v2, Lyu;

    .line 78
    .line 79
    iget-object v4, v4, Li12;->X:Ljava/lang/Object;

    .line 80
    .line 81
    check-cast v4, Lyu;

    .line 82
    .line 83
    invoke-virtual {v0, v2}, Lcl1;->m(Lyu;)Lyu;

    .line 84
    .line 85
    .line 86
    move-result-object v2

    .line 87
    if-eqz v4, :cond_2

    .line 88
    .line 89
    invoke-virtual {v0, v4}, Lcl1;->m(Lyu;)Lyu;

    .line 90
    .line 91
    .line 92
    move-result-object v4

    .line 93
    goto :goto_2

    .line 94
    :cond_2
    move-object v4, v5

    .line 95
    :goto_2
    const/4 v6, 0x0

    .line 96
    if-nez v4, :cond_5

    .line 97
    .line 98
    iget-object v7, v2, Lyu;->b:Ljava/lang/String;

    .line 99
    .line 100
    if-eqz v7, :cond_5

    .line 101
    .line 102
    iget-object v8, v3, Lmk2;->j:Ljava/util/List;

    .line 103
    .line 104
    new-instance v9, Ljava/util/ArrayList;

    .line 105
    .line 106
    invoke-direct {v9}, Ljava/util/ArrayList;-><init>()V

    .line 107
    .line 108
    .line 109
    invoke-interface {v8}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 110
    .line 111
    .line 112
    move-result-object v8

    .line 113
    :cond_3
    :goto_3
    invoke-interface {v8}, Ljava/util/Iterator;->hasNext()Z

    .line 114
    .line 115
    .line 116
    move-result v10

    .line 117
    if-eqz v10, :cond_4

    .line 118
    .line 119
    invoke-interface {v8}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 120
    .line 121
    .line 122
    move-result-object v10

    .line 123
    move-object v11, v10

    .line 124
    check-cast v11, Lk23;

    .line 125
    .line 126
    iget-object v11, v11, Lk23;->q:Ljava/lang/String;

    .line 127
    .line 128
    if-nez v11, :cond_3

    .line 129
    .line 130
    invoke-virtual {v9, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 131
    .line 132
    .line 133
    goto :goto_3

    .line 134
    :cond_4
    invoke-virtual {v9}, Ljava/util/ArrayList;->size()I

    .line 135
    .line 136
    .line 137
    move-result v8

    .line 138
    move v10, v6

    .line 139
    :goto_4
    if-ge v10, v8, :cond_5

    .line 140
    .line 141
    invoke-virtual {v9, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 142
    .line 143
    .line 144
    move-result-object v11

    .line 145
    add-int/lit8 v10, v10, 0x1

    .line 146
    .line 147
    check-cast v11, Lk23;

    .line 148
    .line 149
    iput-object v7, v11, Lk23;->q:Ljava/lang/String;

    .line 150
    .line 151
    goto :goto_4

    .line 152
    :cond_5
    iget-object v7, v0, Lcl1;->Z:Ljava/lang/Object;

    .line 153
    .line 154
    check-cast v7, Lsw;

    .line 155
    .line 156
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 157
    .line 158
    .line 159
    iget-object v7, v7, Lsw;->a:Lwu;

    .line 160
    .line 161
    invoke-virtual {v7}, Lwu;->c()Ljava/util/LinkedHashSet;

    .line 162
    .line 163
    .line 164
    move-result-object v7

    .line 165
    invoke-virtual {v2, v7}, Lyu;->c(Ljava/util/LinkedHashSet;)Lgt;

    .line 166
    .line 167
    .line 168
    move-result-object v9

    .line 169
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 170
    .line 171
    .line 172
    const/4 v7, 0x1

    .line 173
    invoke-interface {v9, v7}, Lgt;->r(Z)V

    .line 174
    .line 175
    .line 176
    invoke-virtual {v0, v2}, Lcl1;->g(Lyu;)Lzs;

    .line 177
    .line 178
    .line 179
    move-result-object v2

    .line 180
    move-object v11, v2

    .line 181
    check-cast v11, Lu3;

    .line 182
    .line 183
    if-eqz v4, :cond_6

    .line 184
    .line 185
    iget-object v2, v0, Lcl1;->Z:Ljava/lang/Object;

    .line 186
    .line 187
    check-cast v2, Lsw;

    .line 188
    .line 189
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 190
    .line 191
    .line 192
    iget-object v2, v2, Lsw;->a:Lwu;

    .line 193
    .line 194
    invoke-virtual {v2}, Lwu;->c()Ljava/util/LinkedHashSet;

    .line 195
    .line 196
    .line 197
    move-result-object v2

    .line 198
    invoke-virtual {v4, v2}, Lyu;->c(Ljava/util/LinkedHashSet;)Lgt;

    .line 199
    .line 200
    .line 201
    move-result-object v2

    .line 202
    invoke-interface {v2, v6}, Lgt;->r(Z)V

    .line 203
    .line 204
    .line 205
    invoke-virtual {v0, v4}, Lcl1;->g(Lyu;)Lzs;

    .line 206
    .line 207
    .line 208
    move-result-object v4

    .line 209
    check-cast v4, Lu3;

    .line 210
    .line 211
    move-object v10, v2

    .line 212
    move-object v12, v4

    .line 213
    goto :goto_5

    .line 214
    :cond_6
    move-object v10, v5

    .line 215
    move-object v12, v10

    .line 216
    :goto_5
    invoke-static {v11, v12}, Ljx3;->b(Lu3;Lu3;)Lys;

    .line 217
    .line 218
    .line 219
    move-result-object v2

    .line 220
    iget-object v4, v0, Lcl1;->a0:Ljava/lang/Object;

    .line 221
    .line 222
    check-cast v4, Landroidx/camera/lifecycle/a;

    .line 223
    .line 224
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 225
    .line 226
    .line 227
    iget-object v8, v4, Landroidx/camera/lifecycle/a;->a:Ljava/lang/Object;

    .line 228
    .line 229
    monitor-enter v8
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_3

    .line 230
    :try_start_1
    new-instance v13, Lue;

    .line 231
    .line 232
    invoke-static {v1}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 233
    .line 234
    .line 235
    move-result v14

    .line 236
    invoke-direct {v13, v14, v2}, Lue;-><init>(ILys;)V

    .line 237
    .line 238
    .line 239
    iget-object v14, v4, Landroidx/camera/lifecycle/a;->b:Ljava/util/HashMap;

    .line 240
    .line 241
    invoke-virtual {v14, v13}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 242
    .line 243
    .line 244
    move-result-object v13

    .line 245
    check-cast v13, Landroidx/camera/lifecycle/LifecycleCamera;

    .line 246
    .line 247
    if-eqz v13, :cond_9

    .line 248
    .line 249
    iget-object v14, v13, Landroidx/camera/lifecycle/LifecycleCamera;->Y:Llw;

    .line 250
    .line 251
    iget-object v15, v14, Llw;->W:Lv3;

    .line 252
    .line 253
    iget-object v15, v15, Lv3;->W:Lgt;

    .line 254
    .line 255
    invoke-interface {v15}, Lgt;->m()Z

    .line 256
    .line 257
    .line 258
    move-result v15

    .line 259
    if-nez v15, :cond_7

    .line 260
    .line 261
    iget-object v14, v14, Llw;->X:Lv3;

    .line 262
    .line 263
    if-eqz v14, :cond_8

    .line 264
    .line 265
    iget-object v14, v14, Lv3;->W:Lgt;

    .line 266
    .line 267
    invoke-interface {v14}, Lgt;->m()Z

    .line 268
    .line 269
    .line 270
    move-result v14

    .line 271
    if-eqz v14, :cond_8

    .line 272
    .line 273
    :cond_7
    move v6, v7

    .line 274
    :cond_8
    if-eqz v6, :cond_9

    .line 275
    .line 276
    invoke-virtual {v4, v13}, Landroidx/camera/lifecycle/a;->k(Landroidx/camera/lifecycle/LifecycleCamera;)V

    .line 277
    .line 278
    .line 279
    monitor-exit v8

    .line 280
    goto :goto_6

    .line 281
    :cond_9
    monitor-exit v8
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_2

    .line 282
    move-object v5, v13

    .line 283
    :goto_6
    :try_start_2
    iget-object v4, v0, Lcl1;->a0:Ljava/lang/Object;

    .line 284
    .line 285
    check-cast v4, Landroidx/camera/lifecycle/a;

    .line 286
    .line 287
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 288
    .line 289
    .line 290
    iget-object v6, v4, Landroidx/camera/lifecycle/a;->a:Ljava/lang/Object;

    .line 291
    .line 292
    monitor-enter v6
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_3

    .line 293
    :try_start_3
    iget-object v4, v4, Landroidx/camera/lifecycle/a;->b:Ljava/util/HashMap;

    .line 294
    .line 295
    invoke-virtual {v4}, Ljava/util/HashMap;->values()Ljava/util/Collection;

    .line 296
    .line 297
    .line 298
    move-result-object v4

    .line 299
    invoke-static {v4}, Ljava/util/Collections;->unmodifiableCollection(Ljava/util/Collection;)Ljava/util/Collection;

    .line 300
    .line 301
    .line 302
    move-result-object v4

    .line 303
    monitor-exit v6
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 304
    :try_start_4
    iget-object v6, v3, Lmk2;->j:Ljava/util/List;

    .line 305
    .line 306
    invoke-interface {v6}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 307
    .line 308
    .line 309
    move-result-object v6

    .line 310
    :cond_a
    invoke-interface {v6}, Ljava/util/Iterator;->hasNext()Z

    .line 311
    .line 312
    .line 313
    move-result v8

    .line 314
    if-eqz v8, :cond_c

    .line 315
    .line 316
    invoke-interface {v6}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 317
    .line 318
    .line 319
    move-result-object v8

    .line 320
    check-cast v8, Lk23;

    .line 321
    .line 322
    invoke-interface {v4}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 323
    .line 324
    .line 325
    move-result-object v13

    .line 326
    :cond_b
    invoke-interface {v13}, Ljava/util/Iterator;->hasNext()Z

    .line 327
    .line 328
    .line 329
    move-result v14

    .line 330
    if-eqz v14, :cond_a

    .line 331
    .line 332
    invoke-interface {v13}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 333
    .line 334
    .line 335
    move-result-object v14

    .line 336
    invoke-virtual {v14}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 337
    .line 338
    .line 339
    check-cast v14, Landroidx/camera/lifecycle/LifecycleCamera;

    .line 340
    .line 341
    iget-object v15, v14, Landroidx/camera/lifecycle/LifecycleCamera;->W:Ljava/lang/Object;

    .line 342
    .line 343
    monitor-enter v15
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_3

    .line 344
    :try_start_5
    iget-object v7, v14, Landroidx/camera/lifecycle/LifecycleCamera;->Y:Llw;

    .line 345
    .line 346
    invoke-virtual {v7}, Llw;->A()Ljava/util/List;

    .line 347
    .line 348
    .line 349
    move-result-object v7

    .line 350
    check-cast v7, Ljava/util/ArrayList;

    .line 351
    .line 352
    invoke-virtual {v7, v8}, Ljava/util/ArrayList;->contains(Ljava/lang/Object;)Z

    .line 353
    .line 354
    .line 355
    move-result v7

    .line 356
    monitor-exit v15
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 357
    if-eqz v7, :cond_b

    .line 358
    .line 359
    :try_start_6
    invoke-virtual {v14}, Landroidx/camera/lifecycle/LifecycleCamera;->k()Ljl1;

    .line 360
    .line 361
    .line 362
    move-result-object v7

    .line 363
    invoke-static {v7, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 364
    .line 365
    .line 366
    move-result v7

    .line 367
    if-nez v7, :cond_b

    .line 368
    .line 369
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 370
    .line 371
    const-string v1, "Use case %s already bound to a different lifecycle."

    .line 372
    .line 373
    filled-new-array {v8}, [Ljava/lang/Object;

    .line 374
    .line 375
    .line 376
    move-result-object v2

    .line 377
    const/4 v7, 0x1

    .line 378
    invoke-static {v2, v7}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 379
    .line 380
    .line 381
    move-result-object v2

    .line 382
    invoke-static {v1, v2}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 383
    .line 384
    .line 385
    move-result-object v1

    .line 386
    invoke-direct {v0, v1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 387
    .line 388
    .line 389
    throw v0
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_3

    .line 390
    :goto_7
    :try_start_7
    monitor-exit v15
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_0

    .line 391
    :try_start_8
    throw v0

    .line 392
    :catchall_0
    move-exception v0

    .line 393
    goto :goto_7

    .line 394
    :cond_c
    if-nez v5, :cond_e

    .line 395
    .line 396
    iget-object v4, v0, Lcl1;->a0:Ljava/lang/Object;

    .line 397
    .line 398
    check-cast v4, Landroidx/camera/lifecycle/a;

    .line 399
    .line 400
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 401
    .line 402
    .line 403
    iget-object v5, v0, Lcl1;->Z:Ljava/lang/Object;

    .line 404
    .line 405
    check-cast v5, Lsw;

    .line 406
    .line 407
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 408
    .line 409
    .line 410
    iget-object v5, v5, Lsw;->k:Lpe;

    .line 411
    .line 412
    if-eqz v5, :cond_d

    .line 413
    .line 414
    new-instance v8, Llw;

    .line 415
    .line 416
    iget-object v6, v5, Lpe;->X:Ljava/lang/Object;

    .line 417
    .line 418
    move-object v13, v6

    .line 419
    check-cast v13, Lvr;

    .line 420
    .line 421
    iget-object v6, v5, Lpe;->Z:Ljava/lang/Object;

    .line 422
    .line 423
    move-object v14, v6

    .line 424
    check-cast v14, Ltk2;

    .line 425
    .line 426
    iget-object v5, v5, Lpe;->Y:Ljava/lang/Object;

    .line 427
    .line 428
    move-object v15, v5

    .line 429
    check-cast v15, Lmw;

    .line 430
    .line 431
    invoke-direct/range {v8 .. v15}, Llw;-><init>(Lgt;Lgt;Lu3;Lu3;Lvr;Ltk2;Lmw;)V

    .line 432
    .line 433
    .line 434
    iget-object v5, v0, Lcl1;->Z:Ljava/lang/Object;

    .line 435
    .line 436
    check-cast v5, Lsw;

    .line 437
    .line 438
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 439
    .line 440
    .line 441
    iget-object v5, v5, Lsw;->o:Lxt2;

    .line 442
    .line 443
    invoke-virtual {v5}, Lxt2;->getValue()Ljava/lang/Object;

    .line 444
    .line 445
    .line 446
    move-result-object v5

    .line 447
    check-cast v5, Lig2;

    .line 448
    .line 449
    invoke-virtual {v4, v1, v8, v5}, Landroidx/camera/lifecycle/a;->b(Ljl1;Llw;Lig2;)Landroidx/camera/lifecycle/LifecycleCamera;

    .line 450
    .line 451
    .line 452
    move-result-object v5

    .line 453
    goto :goto_8

    .line 454
    :cond_d
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 455
    .line 456
    const-string v1, "CameraX not initialized yet."

    .line 457
    .line 458
    invoke-direct {v0, v1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 459
    .line 460
    .line 461
    throw v0

    .line 462
    :cond_e
    :goto_8
    iget-object v4, v3, Lmk2;->j:Ljava/util/List;

    .line 463
    .line 464
    invoke-interface {v4}, Ljava/util/List;->isEmpty()Z

    .line 465
    .line 466
    .line 467
    move-result v4

    .line 468
    if-nez v4, :cond_f

    .line 469
    .line 470
    iget-object v4, v0, Lcl1;->a0:Ljava/lang/Object;

    .line 471
    .line 472
    check-cast v4, Landroidx/camera/lifecycle/a;

    .line 473
    .line 474
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 475
    .line 476
    .line 477
    iget-object v6, v0, Lcl1;->Z:Ljava/lang/Object;

    .line 478
    .line 479
    check-cast v6, Lsw;

    .line 480
    .line 481
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 482
    .line 483
    .line 484
    invoke-virtual {v6}, Lsw;->b()Lag;

    .line 485
    .line 486
    .line 487
    move-result-object v6

    .line 488
    iget-object v6, v6, Lag;->e:Ljava/lang/Object;

    .line 489
    .line 490
    check-cast v6, Lvr;

    .line 491
    .line 492
    invoke-virtual {v4, v5, v3, v6}, Landroidx/camera/lifecycle/a;->a(Landroidx/camera/lifecycle/LifecycleCamera;Lmk2;Lvr;)V

    .line 493
    .line 494
    .line 495
    iget-object v0, v0, Lcl1;->d0:Ljava/lang/Object;

    .line 496
    .line 497
    check-cast v0, Ljava/util/HashSet;

    .line 498
    .line 499
    new-instance v3, Lue;

    .line 500
    .line 501
    invoke-static {v1}, Ljava/lang/System;->identityHashCode(Ljava/lang/Object;)I

    .line 502
    .line 503
    .line 504
    move-result v1

    .line 505
    invoke-direct {v3, v1, v2}, Lue;-><init>(ILys;)V

    .line 506
    .line 507
    .line 508
    invoke-virtual {v0, v3}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_3

    .line 509
    .line 510
    .line 511
    :cond_f
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 512
    .line 513
    .line 514
    return-object v5

    .line 515
    :goto_9
    :try_start_9
    monitor-exit v6
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_1

    .line 516
    :try_start_a
    throw v0
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_3

    .line 517
    :catchall_1
    move-exception v0

    .line 518
    goto :goto_9

    .line 519
    :goto_a
    :try_start_b
    monitor-exit v8
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_2

    .line 520
    :try_start_c
    throw v0
    :try_end_c
    .catchall {:try_start_c .. :try_end_c} :catchall_3

    .line 521
    :catchall_2
    move-exception v0

    .line 522
    goto :goto_a

    .line 523
    :catchall_3
    move-exception v0

    .line 524
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 525
    .line 526
    .line 527
    throw v0
.end method

.method public final c()Ljava/util/List;
    .locals 2

    .line 1
    invoke-virtual {p0}, Lcl1;->l()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    iget-object p0, p0, Lcl1;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast p0, Lsw;

    .line 10
    .line 11
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    invoke-virtual {p0}, Lsw;->b()Lag;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    iget-object p0, p0, Lag;->e:Ljava/lang/Object;

    .line 19
    .line 20
    check-cast p0, Lvr;

    .line 21
    .line 22
    iget-object v0, p0, Lvr;->c:Ljava/lang/Object;

    .line 23
    .line 24
    monitor-enter v0

    .line 25
    :try_start_0
    new-instance v1, Ljava/util/ArrayList;

    .line 26
    .line 27
    iget-object p0, p0, Lvr;->f:Ljava/util/List;

    .line 28
    .line 29
    invoke-direct {v1, p0}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 30
    .line 31
    .line 32
    monitor-exit v0

    .line 33
    return-object v1

    .line 34
    :catchall_0
    move-exception p0

    .line 35
    monitor-exit v0

    .line 36
    throw p0

    .line 37
    :cond_0
    sget-object p0, Lvk0;->W:Lvk0;

    .line 38
    .line 39
    return-object p0
.end method

.method public final d()Ljava/util/List;
    .locals 5

    .line 1
    const-string v0, "CX:getAvailableConcurrentCameraInfos"

    .line 2
    .line 3
    invoke-static {v0}, Lyy3;->g(Ljava/lang/String;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-static {v0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    :try_start_0
    iget-object v0, p0, Lcl1;->Z:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast v0, Lsw;

    .line 13
    .line 14
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    iget-object v0, p0, Lcl1;->Z:Ljava/lang/Object;

    .line 18
    .line 19
    check-cast v0, Lsw;

    .line 20
    .line 21
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    invoke-virtual {v0}, Lsw;->b()Lag;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    iget-object v0, v0, Lag;->e:Ljava/lang/Object;

    .line 29
    .line 30
    check-cast v0, Lvr;

    .line 31
    .line 32
    invoke-static {v0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    iget-object v0, p0, Lcl1;->Z:Ljava/lang/Object;

    .line 36
    .line 37
    check-cast v0, Lsw;

    .line 38
    .line 39
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 40
    .line 41
    .line 42
    invoke-virtual {v0}, Lsw;->b()Lag;

    .line 43
    .line 44
    .line 45
    move-result-object v0

    .line 46
    iget-object v0, v0, Lag;->e:Ljava/lang/Object;

    .line 47
    .line 48
    check-cast v0, Lvr;

    .line 49
    .line 50
    invoke-virtual {v0}, Lvr;->b()Ljava/util/List;

    .line 51
    .line 52
    .line 53
    move-result-object v0

    .line 54
    new-instance v1, Ljava/util/ArrayList;

    .line 55
    .line 56
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 57
    .line 58
    .line 59
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 60
    .line 61
    .line 62
    move-result-object v0

    .line 63
    :cond_0
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 64
    .line 65
    .line 66
    move-result v2

    .line 67
    if-eqz v2, :cond_2

    .line 68
    .line 69
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 70
    .line 71
    .line 72
    move-result-object v2

    .line 73
    check-cast v2, Ljava/util/List;

    .line 74
    .line 75
    new-instance v3, Ljava/util/ArrayList;

    .line 76
    .line 77
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 78
    .line 79
    .line 80
    invoke-interface {v2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 81
    .line 82
    .line 83
    move-result-object v2

    .line 84
    :catch_0
    :goto_1
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 85
    .line 86
    .line 87
    move-result v4

    .line 88
    if-eqz v4, :cond_1

    .line 89
    .line 90
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 91
    .line 92
    .line 93
    move-result-object v4

    .line 94
    check-cast v4, Lyu;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 95
    .line 96
    :try_start_1
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 97
    .line 98
    .line 99
    invoke-virtual {p0, v4}, Lcl1;->g(Lyu;)Lzs;

    .line 100
    .line 101
    .line 102
    move-result-object v4
    :try_end_1
    .catch Ljava/lang/IllegalArgumentException; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 103
    :try_start_2
    invoke-virtual {v3, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 104
    .line 105
    .line 106
    goto :goto_1

    .line 107
    :cond_1
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 108
    .line 109
    .line 110
    move-result v2

    .line 111
    const/4 v4, 0x2

    .line 112
    if-ne v2, v4, :cond_0

    .line 113
    .line 114
    invoke-virtual {v1, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 115
    .line 116
    .line 117
    goto :goto_0

    .line 118
    :cond_2
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 119
    .line 120
    .line 121
    return-object v1

    .line 122
    :catchall_0
    move-exception p0

    .line 123
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 124
    .line 125
    .line 126
    throw p0
.end method

.method public final e()Lgj;
    .locals 0

    .line 1
    iget-object p0, p0, Lcl1;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lxt2;

    .line 4
    .line 5
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Lgj;

    .line 10
    .line 11
    return-object p0
.end method

.method public final f(Lyu;)Lhr;
    .locals 3

    .line 1
    iget-object p1, p1, Lyu;->a:Ljava/util/LinkedHashSet;

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/util/AbstractCollection;->iterator()Ljava/util/Iterator;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    :cond_0
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-eqz v0, :cond_1

    .line 15
    .line 16
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    check-cast v0, Lis;

    .line 24
    .line 25
    invoke-interface {v0}, Lis;->a()Lre;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    sget-object v2, Lis;->a:Lre;

    .line 30
    .line 31
    invoke-static {v1, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 32
    .line 33
    .line 34
    move-result v1

    .line 35
    if-nez v1, :cond_0

    .line 36
    .line 37
    invoke-interface {v0}, Lis;->a()Lre;

    .line 38
    .line 39
    .line 40
    move-result-object v0

    .line 41
    sget-object v1, Lhp0;->a:Ljava/lang/Object;

    .line 42
    .line 43
    monitor-enter v1

    .line 44
    :try_start_0
    sget-object v2, Lhp0;->b:Ljava/util/HashMap;

    .line 45
    .line 46
    invoke-virtual {v2, v0}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object v0

    .line 50
    check-cast v0, Lgr;

    .line 51
    .line 52
    monitor-exit v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 53
    iget-object v0, p0, Lcl1;->b0:Ljava/lang/Object;

    .line 54
    .line 55
    check-cast v0, Landroid/content/Context;

    .line 56
    .line 57
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 58
    .line 59
    .line 60
    goto :goto_0

    .line 61
    :goto_1
    :try_start_1
    monitor-exit v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 62
    throw p0

    .line 63
    :catchall_0
    move-exception p0

    .line 64
    goto :goto_1

    .line 65
    :cond_1
    sget-object p0, Lir;->a:Lhr;

    .line 66
    .line 67
    return-object p0
.end method

.method public final g(Lyu;)Lzs;
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string v0, "CX:getCameraInfo"

    .line 5
    .line 6
    invoke-static {v0}, Lyy3;->g(Ljava/lang/String;)Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    invoke-static {v0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    :try_start_0
    invoke-virtual {p0, p1}, Lcl1;->m(Lyu;)Lyu;

    .line 14
    .line 15
    .line 16
    move-result-object p1

    .line 17
    iget-object v0, p0, Lcl1;->Z:Ljava/lang/Object;

    .line 18
    .line 19
    check-cast v0, Lsw;

    .line 20
    .line 21
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    iget-object v0, v0, Lsw;->a:Lwu;

    .line 25
    .line 26
    invoke-virtual {v0}, Lwu;->c()Ljava/util/LinkedHashSet;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    invoke-virtual {p1, v0}, Lyu;->c(Ljava/util/LinkedHashSet;)Lgt;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    invoke-interface {v0}, Lgt;->s()Ldt;

    .line 35
    .line 36
    .line 37
    move-result-object v0

    .line 38
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 39
    .line 40
    .line 41
    invoke-virtual {p0, p1}, Lcl1;->f(Lyu;)Lhr;

    .line 42
    .line 43
    .line 44
    move-result-object v1

    .line 45
    iget-object p1, p1, Lyu;->b:Ljava/lang/String;

    .line 46
    .line 47
    new-instance v2, Lxs;

    .line 48
    .line 49
    invoke-interface {v0}, Ldt;->r()Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object v3

    .line 53
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 54
    .line 55
    .line 56
    invoke-direct {v2, v3, p1}, Lxs;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 57
    .line 58
    .line 59
    invoke-static {v2}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 60
    .line 61
    .line 62
    move-result-object v2

    .line 63
    iget-object v3, v1, Lhr;->W:Lre;

    .line 64
    .line 65
    new-instance v4, Lys;

    .line 66
    .line 67
    invoke-direct {v4, v2, v3}, Lys;-><init>(Ljava/util/List;Lre;)V

    .line 68
    .line 69
    .line 70
    iget-object v2, p0, Lcl1;->W:Ljava/lang/Object;

    .line 71
    .line 72
    monitor-enter v2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 73
    :try_start_1
    iget-object v3, p0, Lcl1;->c0:Ljava/lang/Object;

    .line 74
    .line 75
    check-cast v3, Ljava/util/HashMap;

    .line 76
    .line 77
    invoke-virtual {v3, v4}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 78
    .line 79
    .line 80
    move-result-object v3

    .line 81
    if-nez v3, :cond_0

    .line 82
    .line 83
    new-instance v3, Lu3;

    .line 84
    .line 85
    invoke-direct {v3, v0, p1, v1}, Lu3;-><init>(Ldt;Ljava/lang/String;Lhr;)V

    .line 86
    .line 87
    .line 88
    iget-object p0, p0, Lcl1;->c0:Ljava/lang/Object;

    .line 89
    .line 90
    check-cast p0, Ljava/util/HashMap;

    .line 91
    .line 92
    invoke-virtual {p0, v4, v3}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 93
    .line 94
    .line 95
    :cond_0
    :try_start_2
    monitor-exit v2

    .line 96
    check-cast v3, Lu3;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 97
    .line 98
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 99
    .line 100
    .line 101
    return-object v3

    .line 102
    :catchall_0
    move-exception p0

    .line 103
    :try_start_3
    monitor-exit v2

    .line 104
    throw p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 105
    :catchall_1
    move-exception p0

    .line 106
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 107
    .line 108
    .line 109
    throw p0
.end method

.method public final h(Ljava/util/Set;)V
    .locals 7

    .line 1
    invoke-static {}, Lny3;->a()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcl1;->W:Ljava/lang/Object;

    .line 5
    .line 6
    monitor-enter v0

    .line 7
    :try_start_0
    invoke-interface {p1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    :cond_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    if-eqz v1, :cond_3

    .line 16
    .line 17
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    check-cast v1, Lys;

    .line 22
    .line 23
    iget-object v2, p0, Lcl1;->c0:Ljava/lang/Object;

    .line 24
    .line 25
    check-cast v2, Ljava/util/HashMap;

    .line 26
    .line 27
    invoke-virtual {v2}, Ljava/util/HashMap;->keySet()Ljava/util/Set;

    .line 28
    .line 29
    .line 30
    move-result-object v2

    .line 31
    new-instance v3, Ljava/util/ArrayList;

    .line 32
    .line 33
    invoke-direct {v3}, Ljava/util/ArrayList;-><init>()V

    .line 34
    .line 35
    .line 36
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 37
    .line 38
    .line 39
    move-result-object v2

    .line 40
    :cond_1
    :goto_0
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 41
    .line 42
    .line 43
    move-result v4

    .line 44
    if-eqz v4, :cond_2

    .line 45
    .line 46
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object v4

    .line 50
    move-object v5, v4

    .line 51
    check-cast v5, Lys;

    .line 52
    .line 53
    iget-object v5, v5, Lys;->a:Ljava/util/List;

    .line 54
    .line 55
    iget-object v6, v1, Lys;->a:Ljava/util/List;

    .line 56
    .line 57
    invoke-static {v5, v6}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 58
    .line 59
    .line 60
    move-result v5

    .line 61
    if-eqz v5, :cond_1

    .line 62
    .line 63
    invoke-virtual {v3, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 64
    .line 65
    .line 66
    goto :goto_0

    .line 67
    :cond_2
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 68
    .line 69
    .line 70
    move-result v1

    .line 71
    const/4 v2, 0x0

    .line 72
    :goto_1
    if-ge v2, v1, :cond_0

    .line 73
    .line 74
    invoke-virtual {v3, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 75
    .line 76
    .line 77
    move-result-object v4

    .line 78
    add-int/lit8 v2, v2, 0x1

    .line 79
    .line 80
    check-cast v4, Lys;

    .line 81
    .line 82
    iget-object v5, p0, Lcl1;->c0:Ljava/lang/Object;

    .line 83
    .line 84
    check-cast v5, Ljava/util/HashMap;

    .line 85
    .line 86
    invoke-virtual {v5, v4}, Ljava/util/HashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 87
    .line 88
    .line 89
    goto :goto_1

    .line 90
    :cond_3
    monitor-exit v0

    .line 91
    return-void

    .line 92
    :catchall_0
    move-exception p0

    .line 93
    monitor-exit v0

    .line 94
    throw p0
.end method

.method public final i()I
    .locals 1

    .line 1
    invoke-virtual {p0}, Lcl1;->l()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    iget-object p0, p0, Lcl1;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast p0, Lsw;

    .line 10
    .line 11
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    invoke-virtual {p0}, Lsw;->b()Lag;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    iget-object p0, p0, Lag;->e:Ljava/lang/Object;

    .line 19
    .line 20
    check-cast p0, Lvr;

    .line 21
    .line 22
    iget-object v0, p0, Lvr;->c:Ljava/lang/Object;

    .line 23
    .line 24
    monitor-enter v0

    .line 25
    :try_start_0
    iget-byte p0, p0, Lvr;->h:B
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 26
    .line 27
    monitor-exit v0

    .line 28
    return p0

    .line 29
    :catchall_0
    move-exception p0

    .line 30
    monitor-exit v0

    .line 31
    throw p0

    .line 32
    :cond_0
    const/4 p0, 0x0

    .line 33
    return p0
.end method

.method public final j(I)Ltl0;
    .locals 2

    .line 1
    iget-object v0, p0, Lcl1;->b0:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ltl0;

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    return-object v0

    .line 8
    :cond_0
    const/4 v0, 0x0

    .line 9
    if-eqz p1, :cond_3

    .line 10
    .line 11
    const/4 v1, 0x1

    .line 12
    if-eq p1, v1, :cond_2

    .line 13
    .line 14
    const/4 v1, 0x2

    .line 15
    if-ne p1, v1, :cond_1

    .line 16
    .line 17
    iget-object v1, p0, Lcl1;->a0:Ljava/lang/Object;

    .line 18
    .line 19
    check-cast v1, Lxt2;

    .line 20
    .line 21
    invoke-virtual {v1}, Lxt2;->getValue()Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    check-cast v1, Lnq1;

    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_1
    const-string p0, "Invalid MemoryChunkType"

    .line 29
    .line 30
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    return-object v0

    .line 34
    :cond_2
    iget-object v1, p0, Lcl1;->Y:Ljava/lang/Object;

    .line 35
    .line 36
    check-cast v1, Lxt2;

    .line 37
    .line 38
    invoke-virtual {v1}, Lxt2;->getValue()Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object v1

    .line 42
    check-cast v1, Lnq1;

    .line 43
    .line 44
    goto :goto_0

    .line 45
    :cond_3
    iget-object v1, p0, Lcl1;->Z:Ljava/lang/Object;

    .line 46
    .line 47
    check-cast v1, Lxt2;

    .line 48
    .line 49
    invoke-virtual {v1}, Lxt2;->getValue()Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object v1

    .line 53
    check-cast v1, Lnq1;

    .line 54
    .line 55
    :goto_0
    if-eqz v1, :cond_4

    .line 56
    .line 57
    new-instance p1, Ltl0;

    .line 58
    .line 59
    iget-object v0, p0, Lcl1;->c0:Ljava/lang/Object;

    .line 60
    .line 61
    check-cast v0, Lxt2;

    .line 62
    .line 63
    invoke-virtual {v0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object v0

    .line 67
    check-cast v0, Lp32;

    .line 68
    .line 69
    invoke-direct {p1, v1, v0}, Ltl0;-><init>(Lnq1;Lp32;)V

    .line 70
    .line 71
    .line 72
    iput-object p1, p0, Lcl1;->b0:Ljava/lang/Object;

    .line 73
    .line 74
    return-object p1

    .line 75
    :cond_4
    const-string p0, "failed to get pool for chunk type: "

    .line 76
    .line 77
    invoke-static {p1, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 78
    .line 79
    .line 80
    move-result-object p0

    .line 81
    invoke-static {p0}, Lkk;->e(Ljava/lang/Object;)V

    .line 82
    .line 83
    .line 84
    return-object v0
.end method

.method public final k(Lsw;Landroid/content/Context;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcl1;->W:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iput-object p1, p0, Lcl1;->Z:Ljava/lang/Object;

    .line 5
    .line 6
    iput-object p2, p0, Lcl1;->b0:Ljava/lang/Object;

    .line 7
    .line 8
    if-eqz p1, :cond_0

    .line 9
    .line 10
    iget-object p1, p1, Lsw;->n:Lqu;

    .line 11
    .line 12
    if-eqz p1, :cond_0

    .line 13
    .line 14
    invoke-static {}, Lso1;->a()Ljava/util/concurrent/ScheduledExecutorService;

    .line 15
    .line 16
    .line 17
    move-result-object p2

    .line 18
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    new-instance v1, Lou;

    .line 22
    .line 23
    invoke-direct {v1, p0, p2}, Lou;-><init>(Liu;Ljava/util/concurrent/Executor;)V

    .line 24
    .line 25
    .line 26
    iget-object v2, p1, Lqu;->n:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 27
    .line 28
    invoke-virtual {v2, v1}, Ljava/util/concurrent/CopyOnWriteArrayList;->add(Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    new-instance v1, Lv5;

    .line 32
    .line 33
    const/4 v2, 0x7

    .line 34
    invoke-direct {v1, p1, p0, v2}, Lv5;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 35
    .line 36
    .line 37
    check-cast p2, Ly21;

    .line 38
    .line 39
    invoke-virtual {p2, v1}, Ly21;->execute(Ljava/lang/Runnable;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 40
    .line 41
    .line 42
    :cond_0
    monitor-exit v0

    .line 43
    return-void

    .line 44
    :catchall_0
    move-exception p0

    .line 45
    monitor-exit v0

    .line 46
    throw p0
.end method

.method public final l()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcl1;->Z:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lsw;

    .line 4
    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x1

    .line 8
    return p0

    .line 9
    :cond_0
    const/4 p0, 0x0

    .line 10
    return p0
.end method

.method public final m(Lyu;)Lyu;
    .locals 9

    .line 1
    iget-object v0, p1, Lyu;->c:Ljava/lang/Integer;

    .line 2
    .line 3
    if-eqz v0, :cond_1c

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    invoke-virtual {p0}, Lcl1;->a()Ljava/util/ArrayList;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-virtual {p1, p0}, Lyu;->a(Ljava/util/List;)Ljava/util/List;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    new-instance v1, Ljava/util/ArrayList;

    .line 18
    .line 19
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 20
    .line 21
    .line 22
    invoke-interface {p0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    :goto_0
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 27
    .line 28
    .line 29
    move-result v3

    .line 30
    const/4 v4, 0x0

    .line 31
    if-eqz v3, :cond_0

    .line 32
    .line 33
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object v3

    .line 37
    check-cast v3, Lzs;

    .line 38
    .line 39
    new-instance v5, Lal1;

    .line 40
    .line 41
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 42
    .line 43
    .line 44
    const/4 v6, 0x0

    .line 45
    invoke-direct {v5, v3, v6, v4, v4}, Lal1;-><init>(Lzs;ZLzs;Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    invoke-virtual {v1, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 49
    .line 50
    .line 51
    goto :goto_0

    .line 52
    :cond_0
    invoke-interface {p0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    :cond_1
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 57
    .line 58
    .line 59
    move-result v2

    .line 60
    const/4 v3, 0x1

    .line 61
    if-eqz v2, :cond_5

    .line 62
    .line 63
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object v2

    .line 67
    check-cast v2, Lzs;

    .line 68
    .line 69
    invoke-interface {v2}, Lzs;->B()Ljava/util/Set;

    .line 70
    .line 71
    .line 72
    move-result-object v5

    .line 73
    invoke-interface {v5}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 74
    .line 75
    .line 76
    move-result-object v5

    .line 77
    :goto_1
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 78
    .line 79
    .line 80
    move-result v6

    .line 81
    if-eqz v6, :cond_1

    .line 82
    .line 83
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 84
    .line 85
    .line 86
    move-result-object v6

    .line 87
    check-cast v6, Lzs;

    .line 88
    .line 89
    invoke-interface {v6}, Lzs;->j()Lyu;

    .line 90
    .line 91
    .line 92
    move-result-object v7

    .line 93
    iget-object v7, v7, Lyu;->b:Ljava/lang/String;

    .line 94
    .line 95
    if-nez v7, :cond_4

    .line 96
    .line 97
    instance-of v7, v6, Ldt;

    .line 98
    .line 99
    if-eqz v7, :cond_2

    .line 100
    .line 101
    move-object v7, v6

    .line 102
    check-cast v7, Ldt;

    .line 103
    .line 104
    goto :goto_2

    .line 105
    :cond_2
    move-object v7, v4

    .line 106
    :goto_2
    if-eqz v7, :cond_3

    .line 107
    .line 108
    invoke-interface {v7}, Ldt;->r()Ljava/lang/String;

    .line 109
    .line 110
    .line 111
    move-result-object v7

    .line 112
    goto :goto_3

    .line 113
    :cond_3
    move-object v7, v4

    .line 114
    :cond_4
    :goto_3
    new-instance v8, Lal1;

    .line 115
    .line 116
    invoke-direct {v8, v6, v3, v2, v7}, Lal1;-><init>(Lzs;ZLzs;Ljava/lang/String;)V

    .line 117
    .line 118
    .line 119
    invoke-virtual {v1, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 120
    .line 121
    .line 122
    goto :goto_1

    .line 123
    :cond_5
    new-instance p0, Lpd3;

    .line 124
    .line 125
    const/4 v2, 0x5

    .line 126
    invoke-direct {p0, v2}, Lpd3;-><init>(B)V

    .line 127
    .line 128
    .line 129
    invoke-static {v1, p0}, Lp20;->Q(Ljava/util/Collection;Ljava/util/Comparator;)Ljava/util/List;

    .line 130
    .line 131
    .line 132
    move-result-object p0

    .line 133
    const/high16 v1, 0x3f800000    # 1.0f

    .line 134
    .line 135
    if-eqz v0, :cond_12

    .line 136
    .line 137
    if-eq v0, v3, :cond_f

    .line 138
    .line 139
    const/4 v2, 0x2

    .line 140
    if-eq v0, v2, :cond_c

    .line 141
    .line 142
    const/4 v1, 0x3

    .line 143
    if-eq v0, v1, :cond_b

    .line 144
    .line 145
    const/4 v1, 0x4

    .line 146
    if-eq v0, v1, :cond_6

    .line 147
    .line 148
    move-object p0, v4

    .line 149
    goto/16 :goto_8

    .line 150
    .line 151
    :cond_6
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 152
    .line 153
    .line 154
    move-result-object v1

    .line 155
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 156
    .line 157
    .line 158
    move-result p0

    .line 159
    if-nez p0, :cond_7

    .line 160
    .line 161
    move-object p0, v4

    .line 162
    goto :goto_4

    .line 163
    :cond_7
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 164
    .line 165
    .line 166
    move-result-object p0

    .line 167
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 168
    .line 169
    .line 170
    move-result v2

    .line 171
    if-eqz v2, :cond_a

    .line 172
    .line 173
    move-object v2, p0

    .line 174
    check-cast v2, Lal1;

    .line 175
    .line 176
    iget-object v2, v2, Lal1;->a:Lzs;

    .line 177
    .line 178
    invoke-interface {v2}, Lzs;->x0()F

    .line 179
    .line 180
    .line 181
    move-result v2

    .line 182
    :cond_8
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 183
    .line 184
    .line 185
    move-result-object v3

    .line 186
    move-object v5, v3

    .line 187
    check-cast v5, Lal1;

    .line 188
    .line 189
    iget-object v5, v5, Lal1;->a:Lzs;

    .line 190
    .line 191
    invoke-interface {v5}, Lzs;->x0()F

    .line 192
    .line 193
    .line 194
    move-result v5

    .line 195
    invoke-static {v2, v5}, Ljava/lang/Float;->compare(FF)I

    .line 196
    .line 197
    .line 198
    move-result v6

    .line 199
    if-gez v6, :cond_9

    .line 200
    .line 201
    move-object p0, v3

    .line 202
    move v2, v5

    .line 203
    :cond_9
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 204
    .line 205
    .line 206
    move-result v3

    .line 207
    if-nez v3, :cond_8

    .line 208
    .line 209
    :cond_a
    :goto_4
    check-cast p0, Lal1;

    .line 210
    .line 211
    goto/16 :goto_8

    .line 212
    .line 213
    :cond_b
    invoke-static {p0}, Lp20;->A(Ljava/util/List;)Ljava/lang/Object;

    .line 214
    .line 215
    .line 216
    move-result-object p0

    .line 217
    check-cast p0, Lal1;

    .line 218
    .line 219
    goto :goto_8

    .line 220
    :cond_c
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 221
    .line 222
    .line 223
    move-result-object p0

    .line 224
    :cond_d
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 225
    .line 226
    .line 227
    move-result v2

    .line 228
    if-eqz v2, :cond_e

    .line 229
    .line 230
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 231
    .line 232
    .line 233
    move-result-object v2

    .line 234
    move-object v3, v2

    .line 235
    check-cast v3, Lal1;

    .line 236
    .line 237
    iget-object v3, v3, Lal1;->a:Lzs;

    .line 238
    .line 239
    invoke-interface {v3}, Lzs;->x0()F

    .line 240
    .line 241
    .line 242
    move-result v3

    .line 243
    cmpl-float v3, v3, v1

    .line 244
    .line 245
    if-lez v3, :cond_d

    .line 246
    .line 247
    goto :goto_5

    .line 248
    :cond_e
    move-object v2, v4

    .line 249
    :goto_5
    move-object p0, v2

    .line 250
    check-cast p0, Lal1;

    .line 251
    .line 252
    goto :goto_8

    .line 253
    :cond_f
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 254
    .line 255
    .line 256
    move-result-object p0

    .line 257
    :cond_10
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 258
    .line 259
    .line 260
    move-result v2

    .line 261
    if-eqz v2, :cond_11

    .line 262
    .line 263
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 264
    .line 265
    .line 266
    move-result-object v2

    .line 267
    move-object v3, v2

    .line 268
    check-cast v3, Lal1;

    .line 269
    .line 270
    iget-object v3, v3, Lal1;->a:Lzs;

    .line 271
    .line 272
    invoke-interface {v3}, Lzs;->x0()F

    .line 273
    .line 274
    .line 275
    move-result v3

    .line 276
    cmpg-float v3, v3, v1

    .line 277
    .line 278
    if-nez v3, :cond_10

    .line 279
    .line 280
    goto :goto_6

    .line 281
    :cond_11
    move-object v2, v4

    .line 282
    :goto_6
    move-object p0, v2

    .line 283
    check-cast p0, Lal1;

    .line 284
    .line 285
    goto :goto_8

    .line 286
    :cond_12
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 287
    .line 288
    .line 289
    move-result-object p0

    .line 290
    :cond_13
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 291
    .line 292
    .line 293
    move-result v2

    .line 294
    if-eqz v2, :cond_14

    .line 295
    .line 296
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 297
    .line 298
    .line 299
    move-result-object v2

    .line 300
    move-object v3, v2

    .line 301
    check-cast v3, Lal1;

    .line 302
    .line 303
    iget-object v3, v3, Lal1;->a:Lzs;

    .line 304
    .line 305
    invoke-interface {v3}, Lzs;->x0()F

    .line 306
    .line 307
    .line 308
    move-result v3

    .line 309
    cmpg-float v3, v3, v1

    .line 310
    .line 311
    if-gez v3, :cond_13

    .line 312
    .line 313
    goto :goto_7

    .line 314
    :cond_14
    move-object v2, v4

    .line 315
    :goto_7
    move-object p0, v2

    .line 316
    check-cast p0, Lal1;

    .line 317
    .line 318
    :goto_8
    if-eqz p0, :cond_1b

    .line 319
    .line 320
    iget-object v0, p0, Lal1;->c:Lzs;

    .line 321
    .line 322
    if-eqz v0, :cond_15

    .line 323
    .line 324
    invoke-interface {v0}, Lzs;->j()Lyu;

    .line 325
    .line 326
    .line 327
    move-result-object v0

    .line 328
    if-nez v0, :cond_16

    .line 329
    .line 330
    :cond_15
    iget-object v0, p0, Lal1;->a:Lzs;

    .line 331
    .line 332
    invoke-interface {v0}, Lzs;->j()Lyu;

    .line 333
    .line 334
    .line 335
    move-result-object v0

    .line 336
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 337
    .line 338
    .line 339
    :cond_16
    new-instance v1, Ljava/util/LinkedHashSet;

    .line 340
    .line 341
    invoke-direct {v1}, Ljava/util/LinkedHashSet;-><init>()V

    .line 342
    .line 343
    .line 344
    iget-object p1, p1, Lyu;->a:Ljava/util/LinkedHashSet;

    .line 345
    .line 346
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 347
    .line 348
    .line 349
    move-result-object p1

    .line 350
    :goto_9
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 351
    .line 352
    .line 353
    move-result v2

    .line 354
    if-eqz v2, :cond_17

    .line 355
    .line 356
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 357
    .line 358
    .line 359
    move-result-object v2

    .line 360
    check-cast v2, Lis;

    .line 361
    .line 362
    invoke-virtual {v1, v2}, Ljava/util/AbstractCollection;->add(Ljava/lang/Object;)Z

    .line 363
    .line 364
    .line 365
    goto :goto_9

    .line 366
    :cond_17
    iget-object p1, v0, Lyu;->a:Ljava/util/LinkedHashSet;

    .line 367
    .line 368
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 369
    .line 370
    .line 371
    move-result-object p1

    .line 372
    :goto_a
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 373
    .line 374
    .line 375
    move-result v0

    .line 376
    if-eqz v0, :cond_18

    .line 377
    .line 378
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 379
    .line 380
    .line 381
    move-result-object v0

    .line 382
    check-cast v0, Lis;

    .line 383
    .line 384
    invoke-virtual {v1, v0}, Ljava/util/AbstractCollection;->add(Ljava/lang/Object;)Z

    .line 385
    .line 386
    .line 387
    goto :goto_a

    .line 388
    :cond_18
    iget-boolean p1, p0, Lal1;->b:Z

    .line 389
    .line 390
    if-eqz p1, :cond_19

    .line 391
    .line 392
    iget-object p0, p0, Lal1;->d:Ljava/lang/String;

    .line 393
    .line 394
    if-nez p0, :cond_1a

    .line 395
    .line 396
    const-string p0, "Physical camera ID cannot be determined"

    .line 397
    .line 398
    invoke-static {p0}, Lkk;->h(Ljava/lang/String;)V

    .line 399
    .line 400
    .line 401
    return-object v4

    .line 402
    :cond_19
    move-object p0, v4

    .line 403
    :cond_1a
    new-instance p1, Lyu;

    .line 404
    .line 405
    invoke-direct {p1, v1, p0, v4}, Lyu;-><init>(Ljava/util/LinkedHashSet;Ljava/lang/String;Ljava/lang/Integer;)V

    .line 406
    .line 407
    .line 408
    return-object p1

    .line 409
    :cond_1b
    new-instance p0, Ljava/lang/IllegalArgumentException;

    .line 410
    .line 411
    new-instance v1, Ljava/lang/StringBuilder;

    .line 412
    .line 413
    const-string v2, "No available camera found for requested LensCategory "

    .line 414
    .line 415
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 416
    .line 417
    .line 418
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 419
    .line 420
    .line 421
    const-string v0, " with selector "

    .line 422
    .line 423
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 424
    .line 425
    .line 426
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 427
    .line 428
    .line 429
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 430
    .line 431
    .line 432
    move-result-object p1

    .line 433
    invoke-direct {p0, p1}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 434
    .line 435
    .line 436
    throw p0

    .line 437
    :cond_1c
    return-object p1
.end method

.method public final n(I)V
    .locals 6

    .line 1
    invoke-virtual {p0}, Lcl1;->l()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_5

    .line 6
    .line 7
    iget-object p0, p0, Lcl1;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast p0, Lsw;

    .line 10
    .line 11
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    invoke-virtual {p0}, Lsw;->b()Lag;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    iget-object p0, p0, Lag;->e:Ljava/lang/Object;

    .line 19
    .line 20
    check-cast p0, Lvr;

    .line 21
    .line 22
    iget-object v0, p0, Lvr;->c:Ljava/lang/Object;

    .line 23
    .line 24
    monitor-enter v0

    .line 25
    :try_start_0
    iput-byte p1, p0, Lvr;->h:B

    .line 26
    .line 27
    iget-object v1, p0, Lvr;->d:Lwu;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 28
    .line 29
    monitor-exit v0

    .line 30
    if-eqz v1, :cond_5

    .line 31
    .line 32
    const/4 v0, 0x0

    .line 33
    const/4 v2, 0x2

    .line 34
    const/4 v3, 0x1

    .line 35
    if-ne p1, v2, :cond_0

    .line 36
    .line 37
    move v4, v3

    .line 38
    goto :goto_0

    .line 39
    :cond_0
    move v4, v0

    .line 40
    :goto_0
    iput-boolean v4, p0, Lvr;->i:Z

    .line 41
    .line 42
    if-nez v4, :cond_1

    .line 43
    .line 44
    sget-object v4, Lvk0;->W:Lvk0;

    .line 45
    .line 46
    iput-object v4, p0, Lvr;->f:Ljava/util/List;

    .line 47
    .line 48
    :cond_1
    invoke-virtual {v1}, Lwu;->c()Ljava/util/LinkedHashSet;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    invoke-virtual {p0}, Ljava/util/AbstractCollection;->iterator()Ljava/util/Iterator;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 57
    .line 58
    .line 59
    :cond_2
    :goto_1
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 60
    .line 61
    .line 62
    move-result v1

    .line 63
    if-eqz v1, :cond_5

    .line 64
    .line 65
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    move-result-object v1

    .line 69
    check-cast v1, Lgt;

    .line 70
    .line 71
    instance-of v4, v1, Ljt;

    .line 72
    .line 73
    const/4 v5, 0x0

    .line 74
    if-eqz v4, :cond_3

    .line 75
    .line 76
    check-cast v1, Ljt;

    .line 77
    .line 78
    goto :goto_2

    .line 79
    :cond_3
    move-object v1, v5

    .line 80
    :goto_2
    if-eqz v1, :cond_2

    .line 81
    .line 82
    if-eq p1, v3, :cond_4

    .line 83
    .line 84
    if-ne p1, v2, :cond_2

    .line 85
    .line 86
    iget-object v1, v1, Ljt;->W:Ls33;

    .line 87
    .line 88
    iget-object v4, v1, Ls33;->m:Ljava/lang/Object;

    .line 89
    .line 90
    monitor-enter v4

    .line 91
    :try_start_1
    iput-boolean v0, v1, Ls33;->q:Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 92
    .line 93
    monitor-exit v4

    .line 94
    goto :goto_1

    .line 95
    :catchall_0
    move-exception p0

    .line 96
    monitor-exit v4

    .line 97
    throw p0

    .line 98
    :cond_4
    iget-object v1, v1, Ljt;->W:Ls33;

    .line 99
    .line 100
    iget-object v4, v1, Ls33;->m:Ljava/lang/Object;

    .line 101
    .line 102
    monitor-enter v4

    .line 103
    :try_start_2
    iput-boolean v3, v1, Ls33;->q:Z

    .line 104
    .line 105
    iput-object v5, v1, Ls33;->r:Lm23;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 106
    .line 107
    monitor-exit v4

    .line 108
    goto :goto_1

    .line 109
    :catchall_1
    move-exception p0

    .line 110
    monitor-exit v4

    .line 111
    throw p0

    .line 112
    :catchall_2
    move-exception p0

    .line 113
    monitor-exit v0

    .line 114
    throw p0

    .line 115
    :cond_5
    return-void
.end method

.method public final o()V
    .locals 1

    .line 1
    const-string v0, "CX:unbindAll"

    .line 2
    .line 3
    invoke-static {v0}, Lyy3;->g(Ljava/lang/String;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-static {v0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    :try_start_0
    invoke-static {}, Lny3;->a()V

    .line 11
    .line 12
    .line 13
    const/4 v0, 0x0

    .line 14
    invoke-virtual {p0, v0}, Lcl1;->n(I)V

    .line 15
    .line 16
    .line 17
    iget-object v0, p0, Lcl1;->a0:Ljava/lang/Object;

    .line 18
    .line 19
    check-cast v0, Landroidx/camera/lifecycle/a;

    .line 20
    .line 21
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    iget-object p0, p0, Lcl1;->d0:Ljava/lang/Object;

    .line 25
    .line 26
    check-cast p0, Ljava/util/HashSet;

    .line 27
    .line 28
    invoke-virtual {v0, p0}, Landroidx/camera/lifecycle/a;->j(Ljava/util/HashSet;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 29
    .line 30
    .line 31
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 32
    .line 33
    .line 34
    return-void

    .line 35
    :catchall_0
    move-exception p0

    .line 36
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 37
    .line 38
    .line 39
    throw p0
.end method

.method public final p(Ljava/util/Set;)V
    .locals 0

    .line 1
    return-void
.end method
