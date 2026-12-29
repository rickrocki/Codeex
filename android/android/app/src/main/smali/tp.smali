.class public final Ltp;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lnf2;

.field public final b:Lcp;

.field public final c:Lvp;

.field public final d:Leq;

.field public final e:Ln60;

.field public final f:Ll8;

.field public final g:Ljava/util/LinkedHashSet;

.field public final h:Ljava/util/ArrayList;


# direct methods
.method public constructor <init>(Lc22;Lnf2;Lcp;Lvp;Leq;Lvt;Lbx2;)V
    .locals 11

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
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual/range {p5 .. p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual/range {p7 .. p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 20
    .line 21
    .line 22
    iput-object p2, p0, Ltp;->a:Lnf2;

    .line 23
    .line 24
    iput-object p3, p0, Ltp;->b:Lcp;

    .line 25
    .line 26
    iput-object p4, p0, Ltp;->c:Lvp;

    .line 27
    .line 28
    move-object/from16 v0, p5

    .line 29
    .line 30
    iput-object v0, p0, Ltp;->d:Leq;

    .line 31
    .line 32
    move-object/from16 v0, p7

    .line 33
    .line 34
    iget-object v8, v0, Lbx2;->a:Ln60;

    .line 35
    .line 36
    iput-object v8, p0, Ltp;->e:Ln60;

    .line 37
    .line 38
    new-instance v9, Ll8;

    .line 39
    .line 40
    new-instance v0, Lrp;

    .line 41
    .line 42
    const/4 v6, 0x0

    .line 43
    const/4 v7, 0x0

    .line 44
    const/4 v1, 0x2

    .line 45
    const-class v3, Ltp;

    .line 46
    .line 47
    const-string v4, "prune"

    .line 48
    .line 49
    const-string v5, "prune$camera_camera2_pipe(Ljava/util/List;Landroidx/camera/camera2/pipe/compat/CameraRequest;)Z"

    .line 50
    .line 51
    move-object v2, p0

    .line 52
    invoke-direct/range {v0 .. v7}, Lrp;-><init>(ILjava/lang/Object;Ljava/lang/Class;Ljava/lang/String;Ljava/lang/String;IB)V

    .line 53
    .line 54
    .line 55
    move-object v10, v0

    .line 56
    new-instance v0, Lhl;

    .line 57
    .line 58
    const/4 v7, 0x1

    .line 59
    const/4 v1, 0x3

    .line 60
    const-string v4, "process"

    .line 61
    .line 62
    const-string v5, "process(Landroidx/camera/camera2/pipe/compat/CameraRequest;Lkotlinx/coroutines/Deferred;Lkotlin/coroutines/Continuation;)Ljava/lang/Object;"

    .line 63
    .line 64
    invoke-direct/range {v0 .. v7}, Lhl;-><init>(ILjava/lang/Object;Ljava/lang/Class;Ljava/lang/String;Ljava/lang/String;IB)V

    .line 65
    .line 66
    .line 67
    new-instance v1, Lcf1;

    .line 68
    .line 69
    const/16 v3, 0x12

    .line 70
    .line 71
    invoke-direct {v1, v3}, Lcf1;-><init>(B)V

    .line 72
    .line 73
    .line 74
    invoke-direct {v9}, Ljava/lang/Object;-><init>()V

    .line 75
    .line 76
    .line 77
    iput-object v10, v9, Ll8;->W:Ljava/lang/Object;

    .line 78
    .line 79
    iput-object v1, v9, Ll8;->X:Ljava/lang/Object;

    .line 80
    .line 81
    iput-object v0, v9, Ll8;->Y:Ljava/lang/Object;

    .line 82
    .line 83
    const/4 v0, 0x0

    .line 84
    invoke-static {v0}, Lfv3;->a(Z)Lvb;

    .line 85
    .line 86
    .line 87
    move-result-object v0

    .line 88
    iput-object v0, v9, Ll8;->Z:Ljava/lang/Object;

    .line 89
    .line 90
    new-instance v0, Lj;

    .line 91
    .line 92
    const/16 v1, 0x1d

    .line 93
    .line 94
    invoke-direct {v0, v9, v1}, Lj;-><init>(Ljava/lang/Object;B)V

    .line 95
    .line 96
    .line 97
    const v1, 0x7fffffff

    .line 98
    .line 99
    .line 100
    const/4 v3, 0x0

    .line 101
    const/4 v4, 0x2

    .line 102
    invoke-static {v1, v3, v0, v4}, Lsq2;->a(ILyk;Lkotlin/jvm/functions/Function1;I)Lkl;

    .line 103
    .line 104
    .line 105
    move-result-object v0

    .line 106
    iput-object v0, v9, Ll8;->a0:Ljava/lang/Object;

    .line 107
    .line 108
    new-instance v0, Lpa;

    .line 109
    .line 110
    invoke-direct {v0}, Lpa;-><init>()V

    .line 111
    .line 112
    .line 113
    iput-object v0, v9, Ll8;->b0:Ljava/lang/Object;

    .line 114
    .line 115
    iget-object v0, v9, Ll8;->Z:Ljava/lang/Object;

    .line 116
    .line 117
    check-cast v0, Lvb;

    .line 118
    .line 119
    invoke-virtual {v0}, Lvb;->a()Z

    .line 120
    .line 121
    .line 122
    move-result v0

    .line 123
    if-eqz v0, :cond_1

    .line 124
    .line 125
    new-instance v0, Lt2;

    .line 126
    .line 127
    const/16 v1, 0xa

    .line 128
    .line 129
    invoke-direct {v0, v9, v3, v1}, Lt2;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 130
    .line 131
    .line 132
    const/4 v1, 0x3

    .line 133
    invoke-static {v8, v3, v3, v0, v1}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 134
    .line 135
    .line 136
    move-result-object v0

    .line 137
    invoke-virtual {v0}, Loh1;->isCancelled()Z

    .line 138
    .line 139
    .line 140
    move-result v0

    .line 141
    if-eqz v0, :cond_0

    .line 142
    .line 143
    invoke-virtual {v9, v3}, Ll8;->e(Ljava/lang/Throwable;)V

    .line 144
    .line 145
    .line 146
    :cond_0
    iput-object v9, p0, Ltp;->f:Ll8;

    .line 147
    .line 148
    new-instance v0, Ljava/util/LinkedHashSet;

    .line 149
    .line 150
    invoke-direct {v0}, Ljava/util/LinkedHashSet;-><init>()V

    .line 151
    .line 152
    .line 153
    iput-object v0, p0, Ltp;->g:Ljava/util/LinkedHashSet;

    .line 154
    .line 155
    new-instance v0, Ljava/util/ArrayList;

    .line 156
    .line 157
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 158
    .line 159
    .line 160
    iput-object v0, p0, Ltp;->h:Ljava/util/ArrayList;

    .line 161
    .line 162
    return-void

    .line 163
    :cond_1
    const-string v0, "PruningProcessingQueue cannot be re-started!"

    .line 164
    .line 165
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 166
    .line 167
    .line 168
    throw v3
.end method


# virtual methods
.method public final a(Ljava/lang/String;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lod2;

    .line 5
    .line 6
    invoke-direct {v0, p1}, Lod2;-><init>(Ljava/lang/String;)V

    .line 7
    .line 8
    .line 9
    iget-object p0, p0, Ltp;->f:Ll8;

    .line 10
    .line 11
    iget-object p0, p0, Ll8;->a0:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast p0, Lkl;

    .line 14
    .line 15
    invoke-interface {p0, v0}, Lsj2;->g(Ljava/lang/Object;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    instance-of p0, p0, Lj00;

    .line 20
    .line 21
    if-eqz p0, :cond_0

    .line 22
    .line 23
    invoke-static {p1}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    new-instance p1, Ljava/lang/StringBuilder;

    .line 28
    .line 29
    const-string v1, "Camera close by ID request failed for "

    .line 30
    .line 31
    invoke-direct {p1, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 35
    .line 36
    .line 37
    const-string p0, "!"

    .line 38
    .line 39
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    const-string p1, "CXCP"

    .line 47
    .line 48
    invoke-static {p1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 49
    .line 50
    .line 51
    sget-object p0, Ln13;->a:Ln13;

    .line 52
    .line 53
    iget-object p1, v0, Lod2;->b:Lp30;

    .line 54
    .line 55
    invoke-virtual {p1, p0}, Loh1;->T(Ljava/lang/Object;)Z

    .line 56
    .line 57
    .line 58
    :cond_0
    return-void
.end method

.method public final b(Ljava/util/Set;Lq60;)Ljava/lang/Object;
    .locals 13

    .line 1
    instance-of v0, p2, Llp;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Llp;

    .line 7
    .line 8
    iget v1, v0, Llp;->a0:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Llp;->a0:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Llp;

    .line 21
    .line 22
    invoke-direct {v0, p0, p2}, Llp;-><init>(Ltp;Lq60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p2, v0, Llp;->Y:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Llp;->a0:I

    .line 28
    .line 29
    const/4 v2, 0x0

    .line 30
    const/4 v3, 0x0

    .line 31
    iget-object v4, p0, Ltp;->h:Ljava/util/ArrayList;

    .line 32
    .line 33
    const/4 v5, 0x1

    .line 34
    if-eqz v1, :cond_2

    .line 35
    .line 36
    if-ne v1, v5, :cond_1

    .line 37
    .line 38
    iget-object p1, v0, Llp;->X:Lhp;

    .line 39
    .line 40
    iget-object v1, v0, Llp;->W:Ljava/util/Iterator;

    .line 41
    .line 42
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 43
    .line 44
    .line 45
    goto/16 :goto_4

    .line 46
    .line 47
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 48
    .line 49
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    return-object v2

    .line 53
    :cond_2
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 54
    .line 55
    .line 56
    new-instance p2, Ljava/util/ArrayList;

    .line 57
    .line 58
    invoke-direct {p2}, Ljava/util/ArrayList;-><init>()V

    .line 59
    .line 60
    .line 61
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 62
    .line 63
    .line 64
    move-result v1

    .line 65
    move v6, v3

    .line 66
    :cond_3
    :goto_1
    if-ge v6, v1, :cond_4

    .line 67
    .line 68
    invoke-virtual {v4, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 69
    .line 70
    .line 71
    move-result-object v7

    .line 72
    add-int/lit8 v6, v6, 0x1

    .line 73
    .line 74
    move-object v8, v7

    .line 75
    check-cast v8, Lhp;

    .line 76
    .line 77
    iget-object v8, v8, Lhp;->a:Lvd2;

    .line 78
    .line 79
    iget-object v8, v8, Lvd2;->a:Lj83;

    .line 80
    .line 81
    iget-object v8, v8, Lj83;->a:Ljava/lang/String;

    .line 82
    .line 83
    new-instance v9, Lws;

    .line 84
    .line 85
    invoke-direct {v9, v8}, Lws;-><init>(Ljava/lang/String;)V

    .line 86
    .line 87
    .line 88
    invoke-interface {p1, v9}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 89
    .line 90
    .line 91
    move-result v8

    .line 92
    if-eqz v8, :cond_3

    .line 93
    .line 94
    invoke-virtual {p2, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 95
    .line 96
    .line 97
    goto :goto_1

    .line 98
    :cond_4
    invoke-virtual {p2}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 99
    .line 100
    .line 101
    move-result-object p1

    .line 102
    move-object v1, p1

    .line 103
    :goto_2
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 104
    .line 105
    .line 106
    move-result p1

    .line 107
    sget-object p2, Ln13;->a:Ln13;

    .line 108
    .line 109
    if-eqz p1, :cond_a

    .line 110
    .line 111
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 112
    .line 113
    .line 114
    move-result-object p1

    .line 115
    check-cast p1, Lhp;

    .line 116
    .line 117
    iget-object v6, p1, Lhp;->a:Lvd2;

    .line 118
    .line 119
    iget-object v7, v6, Lvd2;->a:Lj83;

    .line 120
    .line 121
    iget-object v8, v7, Lj83;->a:Ljava/lang/String;

    .line 122
    .line 123
    new-instance v9, Lws;

    .line 124
    .line 125
    invoke-direct {v9, v8}, Lws;-><init>(Ljava/lang/String;)V

    .line 126
    .line 127
    .line 128
    invoke-static {v9}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 129
    .line 130
    .line 131
    move-result-object v8

    .line 132
    iget-object v6, v6, Lvd2;->b:Ljava/util/List;

    .line 133
    .line 134
    invoke-static {v8, v6}, Lp20;->K(Ljava/util/Collection;Ljava/lang/Iterable;)Ljava/util/ArrayList;

    .line 135
    .line 136
    .line 137
    move-result-object v6

    .line 138
    invoke-virtual {v6}, Ljava/util/ArrayList;->isEmpty()Z

    .line 139
    .line 140
    .line 141
    move-result v8

    .line 142
    if-nez v8, :cond_8

    .line 143
    .line 144
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    .line 145
    .line 146
    .line 147
    move-result v8

    .line 148
    move v9, v3

    .line 149
    :goto_3
    if-ge v9, v8, :cond_8

    .line 150
    .line 151
    invoke-virtual {v6, v9}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 152
    .line 153
    .line 154
    move-result-object v10

    .line 155
    add-int/lit8 v9, v9, 0x1

    .line 156
    .line 157
    check-cast v10, Lws;

    .line 158
    .line 159
    iget-object v10, v10, Lws;->a:Ljava/lang/String;

    .line 160
    .line 161
    iget-object v11, p0, Ltp;->g:Ljava/util/LinkedHashSet;

    .line 162
    .line 163
    if-eqz v11, :cond_5

    .line 164
    .line 165
    invoke-interface {v11}, Ljava/util/Collection;->isEmpty()Z

    .line 166
    .line 167
    .line 168
    move-result v12

    .line 169
    if-nez v12, :cond_7

    .line 170
    .line 171
    :cond_5
    invoke-interface {v11}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 172
    .line 173
    .line 174
    move-result-object v11

    .line 175
    :cond_6
    invoke-interface {v11}, Ljava/util/Iterator;->hasNext()Z

    .line 176
    .line 177
    .line 178
    move-result v12

    .line 179
    if-eqz v12, :cond_7

    .line 180
    .line 181
    invoke-interface {v11}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 182
    .line 183
    .line 184
    move-result-object v12

    .line 185
    check-cast v12, Lu2;

    .line 186
    .line 187
    iget-object v12, v12, Lu2;->a:Lb5;

    .line 188
    .line 189
    iget-object v12, v12, Lb5;->a:Ljava/lang/String;

    .line 190
    .line 191
    invoke-static {v12, v10}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 192
    .line 193
    .line 194
    move-result v12

    .line 195
    if-eqz v12, :cond_6

    .line 196
    .line 197
    goto :goto_3

    .line 198
    :cond_7
    const-string p0, "Check failed."

    .line 199
    .line 200
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 201
    .line 202
    .line 203
    return-object v2

    .line 204
    :cond_8
    iget-object v6, p1, Lhp;->b:Lu2;

    .line 205
    .line 206
    iget-object v8, p1, Lhp;->c:Lku1;

    .line 207
    .line 208
    iput-object v1, v0, Llp;->W:Ljava/util/Iterator;

    .line 209
    .line 210
    iput-object p1, v0, Llp;->X:Lhp;

    .line 211
    .line 212
    iput v5, v0, Llp;->a0:I

    .line 213
    .line 214
    invoke-virtual {v6, v7, v8}, Lu2;->d(Lj83;Lku1;)Ln13;

    .line 215
    .line 216
    .line 217
    sget-object v6, Lq70;->W:Lq70;

    .line 218
    .line 219
    if-ne p2, v6, :cond_9

    .line 220
    .line 221
    return-object v6

    .line 222
    :cond_9
    :goto_4
    invoke-virtual {v4, p1}, Ljava/util/ArrayList;->remove(Ljava/lang/Object;)Z

    .line 223
    .line 224
    .line 225
    goto :goto_2

    .line 226
    :cond_a
    return-object p2
.end method

.method public final c(Ljava/util/ArrayList;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    :goto_0
    if-ge v1, v0, :cond_0

    .line 7
    .line 8
    invoke-virtual {p1, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object v2

    .line 12
    add-int/lit8 v1, v1, 0x1

    .line 13
    .line 14
    check-cast v2, Lhp;

    .line 15
    .line 16
    iget-object v3, v2, Lhp;->c:Lku1;

    .line 17
    .line 18
    invoke-virtual {v3}, Lku1;->b()Z

    .line 19
    .line 20
    .line 21
    iget-object v3, p0, Ltp;->h:Ljava/util/ArrayList;

    .line 22
    .line 23
    invoke-virtual {v3, v2}, Ljava/util/ArrayList;->remove(Ljava/lang/Object;)Z

    .line 24
    .line 25
    .line 26
    goto :goto_0

    .line 27
    :cond_0
    return-void
.end method

.method public final d(Ljava/lang/String;Ljava/util/List;Lvn;Lad0;Ln60;Ls60;)Ljava/lang/Object;
    .locals 7

    .line 1
    instance-of v0, p6, Lmp;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p6

    .line 6
    check-cast v0, Lmp;

    .line 7
    .line 8
    iget v1, v0, Lmp;->b0:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lmp;->b0:I

    .line 18
    .line 19
    :goto_0
    move-object v6, v0

    .line 20
    goto :goto_1

    .line 21
    :cond_0
    new-instance v0, Lmp;

    .line 22
    .line 23
    invoke-direct {v0, p0, p6}, Lmp;-><init>(Ltp;Ls60;)V

    .line 24
    .line 25
    .line 26
    goto :goto_0

    .line 27
    :goto_1
    iget-object p6, v6, Lmp;->Z:Ljava/lang/Object;

    .line 28
    .line 29
    sget-object v0, Lq70;->W:Lq70;

    .line 30
    .line 31
    iget v1, v6, Lmp;->b0:I

    .line 32
    .line 33
    const/4 v2, 0x1

    .line 34
    if-eqz v1, :cond_2

    .line 35
    .line 36
    if-ne v1, v2, :cond_1

    .line 37
    .line 38
    iget-object p5, v6, Lmp;->Y:Ln60;

    .line 39
    .line 40
    iget-object p2, v6, Lmp;->X:Ljava/util/List;

    .line 41
    .line 42
    iget-object p1, v6, Lmp;->W:Ljava/lang/String;

    .line 43
    .line 44
    invoke-static {p6}, Lpw3;->c(Ljava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    goto :goto_2

    .line 48
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 49
    .line 50
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 51
    .line 52
    .line 53
    const/4 p0, 0x0

    .line 54
    return-object p0

    .line 55
    :cond_2
    invoke-static {p6}, Lpw3;->c(Ljava/lang/Object;)V

    .line 56
    .line 57
    .line 58
    const-string p6, "CXCP"

    .line 59
    .line 60
    invoke-static {p1}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object v1

    .line 64
    const-string v3, "Opening "

    .line 65
    .line 66
    const-string v4, " with retries..."

    .line 67
    .line 68
    invoke-static {v3, v1, v4, p6}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 69
    .line 70
    .line 71
    iget-object p6, p0, Ltp;->d:Leq;

    .line 72
    .line 73
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 74
    .line 75
    .line 76
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 77
    .line 78
    .line 79
    iget-object v1, p6, Leq;->b:Ljava/lang/Object;

    .line 80
    .line 81
    monitor-enter v1

    .line 82
    :try_start_0
    iget-object v3, p6, Leq;->d:Ljava/util/LinkedHashSet;

    .line 83
    .line 84
    new-instance v4, Lws;

    .line 85
    .line 86
    invoke-direct {v4, p1}, Lws;-><init>(Ljava/lang/String;)V

    .line 87
    .line 88
    .line 89
    invoke-interface {v3, v4}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 90
    .line 91
    .line 92
    iget-object v3, p6, Leq;->c:Lcq;

    .line 93
    .line 94
    sget-object v4, Lcq;->W:Lcq;

    .line 95
    .line 96
    if-ne v3, v4, :cond_3

    .line 97
    .line 98
    sget-object v3, Lcq;->X:Lcq;

    .line 99
    .line 100
    iput-object v3, p6, Leq;->c:Lcq;

    .line 101
    .line 102
    const-string p6, "onCameraSystemStarting"
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 103
    .line 104
    :try_start_1
    invoke-static {p6}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 105
    .line 106
    .line 107
    :try_start_2
    invoke-static {}, Landroid/os/Trace;->endSection()V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 108
    .line 109
    .line 110
    :cond_3
    monitor-exit v1

    .line 111
    iget-object v1, p0, Ltp;->a:Lnf2;

    .line 112
    .line 113
    iget-object v3, p0, Ltp;->b:Lcp;

    .line 114
    .line 115
    iput-object p1, v6, Lmp;->W:Ljava/lang/String;

    .line 116
    .line 117
    iput-object p2, v6, Lmp;->X:Ljava/util/List;

    .line 118
    .line 119
    iput-object p5, v6, Lmp;->Y:Ln60;

    .line 120
    .line 121
    iput v2, v6, Lmp;->b0:I

    .line 122
    .line 123
    move-object v2, p1

    .line 124
    move-object v4, p3

    .line 125
    move-object v5, p4

    .line 126
    invoke-virtual/range {v1 .. v6}, Lnf2;->b(Ljava/lang/String;Lcp;Lkotlin/jvm/functions/Function1;Lad0;Ls60;)Ljava/lang/Object;

    .line 127
    .line 128
    .line 129
    move-result-object p6

    .line 130
    if-ne p6, v0, :cond_4

    .line 131
    .line 132
    return-object v0

    .line 133
    :cond_4
    move-object p1, v2

    .line 134
    :goto_2
    check-cast p6, Lxz1;

    .line 135
    .line 136
    iget-object p3, p6, Lxz1;->a:Lb5;

    .line 137
    .line 138
    if-nez p3, :cond_5

    .line 139
    .line 140
    iget-object p0, p0, Ltp;->d:Leq;

    .line 141
    .line 142
    invoke-virtual {p0, p1}, Leq;->a(Ljava/lang/String;)V

    .line 143
    .line 144
    .line 145
    new-instance p0, Lep;

    .line 146
    .line 147
    iget-object p1, p6, Lxz1;->b:Lbs;

    .line 148
    .line 149
    invoke-direct {p0, p1}, Lep;-><init>(Lbs;)V

    .line 150
    .line 151
    .line 152
    return-object p0

    .line 153
    :cond_5
    new-instance p4, Lfp;

    .line 154
    .line 155
    new-instance p6, Lu2;

    .line 156
    .line 157
    new-instance v0, Lws;

    .line 158
    .line 159
    invoke-direct {v0, p1}, Lws;-><init>(Ljava/lang/String;)V

    .line 160
    .line 161
    .line 162
    invoke-static {v0, p2}, Lp20;->J(Ljava/lang/Object;Ljava/util/Collection;)Ljava/util/ArrayList;

    .line 163
    .line 164
    .line 165
    move-result-object p1

    .line 166
    invoke-static {p1}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 167
    .line 168
    .line 169
    move-result-object p1

    .line 170
    new-instance p2, Lj;

    .line 171
    .line 172
    const/4 v0, 0x3

    .line 173
    invoke-direct {p2, p0, v0}, Lj;-><init>(Ljava/lang/Object;B)V

    .line 174
    .line 175
    .line 176
    invoke-direct {p6, p3, p1, p5, p2}, Lu2;-><init>(Lb5;Ljava/util/Set;Ln60;Lj;)V

    .line 177
    .line 178
    .line 179
    invoke-direct {p4, p6}, Lfp;-><init>(Lu2;)V

    .line 180
    .line 181
    .line 182
    return-object p4

    .line 183
    :catchall_0
    move-exception v0

    .line 184
    move-object p0, v0

    .line 185
    :try_start_3
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 186
    .line 187
    .line 188
    throw p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 189
    :catchall_1
    move-exception v0

    .line 190
    move-object p0, v0

    .line 191
    monitor-exit v1

    .line 192
    throw p0
.end method

.method public final e(Lmd2;Lq60;)Ljava/lang/Object;
    .locals 12

    .line 1
    instance-of v0, p2, Lnp;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Lnp;

    .line 7
    .line 8
    iget v1, v0, Lnp;->Z:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lnp;->Z:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lnp;

    .line 21
    .line 22
    invoke-direct {v0, p0, p2}, Lnp;-><init>(Ltp;Lq60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p2, v0, Lnp;->X:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lnp;->Z:I

    .line 28
    .line 29
    sget-object v2, Ln13;->a:Ln13;

    .line 30
    .line 31
    const/4 v3, 0x2

    .line 32
    const/4 v4, 0x1

    .line 33
    const/4 v5, 0x0

    .line 34
    sget-object v6, Lq70;->W:Lq70;

    .line 35
    .line 36
    if-eqz v1, :cond_3

    .line 37
    .line 38
    if-eq v1, v4, :cond_2

    .line 39
    .line 40
    if-ne v1, v3, :cond_1

    .line 41
    .line 42
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 43
    .line 44
    .line 45
    return-object v2

    .line 46
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 47
    .line 48
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 49
    .line 50
    .line 51
    return-object v5

    .line 52
    :cond_2
    iget-object p1, v0, Lnp;->W:Lmd2;

    .line 53
    .line 54
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 55
    .line 56
    .line 57
    goto :goto_2

    .line 58
    :cond_3
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 59
    .line 60
    .line 61
    iget-object p2, p1, Lmd2;->a:Lu2;

    .line 62
    .line 63
    iget-object v1, p2, Lu2;->a:Lb5;

    .line 64
    .line 65
    iget-object v1, v1, Lb5;->a:Ljava/lang/String;

    .line 66
    .line 67
    invoke-static {v1}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 68
    .line 69
    .line 70
    move-result-object v1

    .line 71
    const-string v7, "Camera2DeviceManagerImpl#processRequestClose("

    .line 72
    .line 73
    const-string v8, ")"

    .line 74
    .line 75
    const-string v9, "CXCP"

    .line 76
    .line 77
    invoke-static {v7, v1, v8, v9}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 78
    .line 79
    .line 80
    iget-object v1, p0, Ltp;->g:Ljava/util/LinkedHashSet;

    .line 81
    .line 82
    invoke-interface {v1, p2}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 83
    .line 84
    .line 85
    move-result v7

    .line 86
    if-eqz v7, :cond_4

    .line 87
    .line 88
    invoke-interface {v1, p2}, Ljava/util/Set;->remove(Ljava/lang/Object;)Z

    .line 89
    .line 90
    .line 91
    :cond_4
    new-instance v1, Ljava/util/ArrayList;

    .line 92
    .line 93
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 94
    .line 95
    .line 96
    iget-object v7, p0, Ltp;->h:Ljava/util/ArrayList;

    .line 97
    .line 98
    invoke-virtual {v7}, Ljava/util/ArrayList;->size()I

    .line 99
    .line 100
    .line 101
    move-result v8

    .line 102
    const/4 v9, 0x0

    .line 103
    :cond_5
    :goto_1
    if-ge v9, v8, :cond_6

    .line 104
    .line 105
    invoke-virtual {v7, v9}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 106
    .line 107
    .line 108
    move-result-object v10

    .line 109
    add-int/lit8 v9, v9, 0x1

    .line 110
    .line 111
    move-object v11, v10

    .line 112
    check-cast v11, Lhp;

    .line 113
    .line 114
    iget-object v11, v11, Lhp;->b:Lu2;

    .line 115
    .line 116
    if-ne v11, p2, :cond_5

    .line 117
    .line 118
    invoke-virtual {v1, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 119
    .line 120
    .line 121
    goto :goto_1

    .line 122
    :cond_6
    iput-object p1, v0, Lnp;->W:Lmd2;

    .line 123
    .line 124
    iput v4, v0, Lnp;->Z:I

    .line 125
    .line 126
    invoke-virtual {p0, v1}, Ltp;->c(Ljava/util/ArrayList;)V

    .line 127
    .line 128
    .line 129
    if-eq v2, v6, :cond_7

    .line 130
    .line 131
    :goto_2
    iget-object p0, p1, Lmd2;->a:Lu2;

    .line 132
    .line 133
    invoke-virtual {p0}, Lu2;->c()V

    .line 134
    .line 135
    .line 136
    iget-object p0, p1, Lmd2;->a:Lu2;

    .line 137
    .line 138
    iput-object v5, v0, Lnp;->W:Lmd2;

    .line 139
    .line 140
    iput v3, v0, Lnp;->Z:I

    .line 141
    .line 142
    invoke-virtual {p0, v0}, Lu2;->b(Lq60;)Ljava/lang/Object;

    .line 143
    .line 144
    .line 145
    move-result-object p0

    .line 146
    if-ne p0, v6, :cond_8

    .line 147
    .line 148
    :cond_7
    return-object v6

    .line 149
    :cond_8
    return-object v2
.end method

.method public final f(Lnd2;Lq60;)Ljava/lang/Object;
    .locals 7

    .line 1
    instance-of v0, p2, Lop;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Lop;

    .line 7
    .line 8
    iget v1, v0, Lop;->a0:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lop;->a0:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lop;

    .line 21
    .line 22
    invoke-direct {v0, p0, p2}, Lop;-><init>(Ltp;Lq60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p2, v0, Lop;->Y:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lop;->a0:I

    .line 28
    .line 29
    sget-object v2, Ln13;->a:Ln13;

    .line 30
    .line 31
    const/4 v3, 0x2

    .line 32
    const/4 v4, 0x1

    .line 33
    iget-object v5, p0, Ltp;->g:Ljava/util/LinkedHashSet;

    .line 34
    .line 35
    sget-object v6, Lq70;->W:Lq70;

    .line 36
    .line 37
    if-eqz v1, :cond_3

    .line 38
    .line 39
    if-eq v1, v4, :cond_2

    .line 40
    .line 41
    if-ne v1, v3, :cond_1

    .line 42
    .line 43
    iget-object p0, v0, Lop;->X:Ljava/util/Iterator;

    .line 44
    .line 45
    iget-object p1, v0, Lop;->W:Lnd2;

    .line 46
    .line 47
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 48
    .line 49
    .line 50
    goto :goto_3

    .line 51
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 52
    .line 53
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    const/4 p0, 0x0

    .line 57
    return-object p0

    .line 58
    :cond_2
    iget-object p1, v0, Lop;->W:Lnd2;

    .line 59
    .line 60
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 61
    .line 62
    .line 63
    goto :goto_1

    .line 64
    :cond_3
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 65
    .line 66
    .line 67
    const-string p2, "CXCP"

    .line 68
    .line 69
    const-string v1, "Camera2DeviceManagerImpl#processRequestCloseAll()"

    .line 70
    .line 71
    invoke-static {p2, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 72
    .line 73
    .line 74
    iput-object p1, v0, Lop;->W:Lnd2;

    .line 75
    .line 76
    iput v4, v0, Lop;->a0:I

    .line 77
    .line 78
    iget-object p2, p0, Ltp;->h:Ljava/util/ArrayList;

    .line 79
    .line 80
    invoke-virtual {p0, p2}, Ltp;->c(Ljava/util/ArrayList;)V

    .line 81
    .line 82
    .line 83
    if-eq v2, v6, :cond_6

    .line 84
    .line 85
    :goto_1
    invoke-interface {v5}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 86
    .line 87
    .line 88
    move-result-object p0

    .line 89
    :goto_2
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 90
    .line 91
    .line 92
    move-result p2

    .line 93
    if-eqz p2, :cond_4

    .line 94
    .line 95
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    move-result-object p2

    .line 99
    check-cast p2, Lu2;

    .line 100
    .line 101
    invoke-virtual {p2}, Lu2;->c()V

    .line 102
    .line 103
    .line 104
    goto :goto_2

    .line 105
    :cond_4
    invoke-interface {v5}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 106
    .line 107
    .line 108
    move-result-object p0

    .line 109
    :cond_5
    :goto_3
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 110
    .line 111
    .line 112
    move-result p2

    .line 113
    if-eqz p2, :cond_7

    .line 114
    .line 115
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 116
    .line 117
    .line 118
    move-result-object p2

    .line 119
    check-cast p2, Lu2;

    .line 120
    .line 121
    iput-object p1, v0, Lop;->W:Lnd2;

    .line 122
    .line 123
    iput-object p0, v0, Lop;->X:Ljava/util/Iterator;

    .line 124
    .line 125
    iput v3, v0, Lop;->a0:I

    .line 126
    .line 127
    invoke-virtual {p2, v0}, Lu2;->b(Lq60;)Ljava/lang/Object;

    .line 128
    .line 129
    .line 130
    move-result-object p2

    .line 131
    if-ne p2, v6, :cond_5

    .line 132
    .line 133
    :cond_6
    return-object v6

    .line 134
    :cond_7
    invoke-interface {v5}, Ljava/util/Set;->clear()V

    .line 135
    .line 136
    .line 137
    iget-object p0, p1, Lnd2;->a:Lp30;

    .line 138
    .line 139
    invoke-virtual {p0, v2}, Loh1;->T(Ljava/lang/Object;)Z

    .line 140
    .line 141
    .line 142
    return-object v2
.end method

.method public final g(Lod2;Lq60;)Ljava/lang/Object;
    .locals 12

    .line 1
    instance-of v0, p2, Lpp;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Lpp;

    .line 7
    .line 8
    iget v1, v0, Lpp;->a0:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lpp;->a0:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lpp;

    .line 21
    .line 22
    invoke-direct {v0, p0, p2}, Lpp;-><init>(Ltp;Lq60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p2, v0, Lpp;->Y:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lpp;->a0:I

    .line 28
    .line 29
    sget-object v2, Ln13;->a:Ln13;

    .line 30
    .line 31
    const/4 v3, 0x2

    .line 32
    const/4 v4, 0x1

    .line 33
    const/4 v5, 0x0

    .line 34
    sget-object v6, Lq70;->W:Lq70;

    .line 35
    .line 36
    if-eqz v1, :cond_3

    .line 37
    .line 38
    if-eq v1, v4, :cond_2

    .line 39
    .line 40
    if-ne v1, v3, :cond_1

    .line 41
    .line 42
    iget-object p0, v0, Lpp;->W:Lod2;

    .line 43
    .line 44
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    goto/16 :goto_4

    .line 48
    .line 49
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 50
    .line 51
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    return-object v5

    .line 55
    :cond_2
    iget-object p1, v0, Lpp;->X:Ljava/lang/String;

    .line 56
    .line 57
    iget-object v1, v0, Lpp;->W:Lod2;

    .line 58
    .line 59
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 60
    .line 61
    .line 62
    goto :goto_2

    .line 63
    :cond_3
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 64
    .line 65
    .line 66
    iget-object p2, p1, Lod2;->a:Ljava/lang/String;

    .line 67
    .line 68
    invoke-static {p2}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 69
    .line 70
    .line 71
    move-result-object v1

    .line 72
    new-instance v7, Ljava/lang/StringBuilder;

    .line 73
    .line 74
    const-string v8, "Camera2DeviceManagerImpl#processRequestCloseById("

    .line 75
    .line 76
    invoke-direct {v7, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 77
    .line 78
    .line 79
    invoke-virtual {v7, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 80
    .line 81
    .line 82
    const-string v1, ")"

    .line 83
    .line 84
    invoke-virtual {v7, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 85
    .line 86
    .line 87
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 88
    .line 89
    .line 90
    move-result-object v1

    .line 91
    const-string v7, "CXCP"

    .line 92
    .line 93
    invoke-static {v7, v1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 94
    .line 95
    .line 96
    new-instance v1, Ljava/util/ArrayList;

    .line 97
    .line 98
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 99
    .line 100
    .line 101
    iget-object v7, p0, Ltp;->h:Ljava/util/ArrayList;

    .line 102
    .line 103
    invoke-virtual {v7}, Ljava/util/ArrayList;->size()I

    .line 104
    .line 105
    .line 106
    move-result v8

    .line 107
    const/4 v9, 0x0

    .line 108
    :cond_4
    :goto_1
    if-ge v9, v8, :cond_5

    .line 109
    .line 110
    invoke-virtual {v7, v9}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 111
    .line 112
    .line 113
    move-result-object v10

    .line 114
    add-int/lit8 v9, v9, 0x1

    .line 115
    .line 116
    move-object v11, v10

    .line 117
    check-cast v11, Lhp;

    .line 118
    .line 119
    iget-object v11, v11, Lhp;->a:Lvd2;

    .line 120
    .line 121
    iget-object v11, v11, Lvd2;->a:Lj83;

    .line 122
    .line 123
    iget-object v11, v11, Lj83;->a:Ljava/lang/String;

    .line 124
    .line 125
    invoke-static {v11, p2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 126
    .line 127
    .line 128
    move-result v11

    .line 129
    if-eqz v11, :cond_4

    .line 130
    .line 131
    invoke-virtual {v1, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 132
    .line 133
    .line 134
    goto :goto_1

    .line 135
    :cond_5
    iput-object p1, v0, Lpp;->W:Lod2;

    .line 136
    .line 137
    iput-object p2, v0, Lpp;->X:Ljava/lang/String;

    .line 138
    .line 139
    iput v4, v0, Lpp;->a0:I

    .line 140
    .line 141
    invoke-virtual {p0, v1}, Ltp;->c(Ljava/util/ArrayList;)V

    .line 142
    .line 143
    .line 144
    if-eq v2, v6, :cond_8

    .line 145
    .line 146
    move-object v1, p1

    .line 147
    move-object p1, p2

    .line 148
    :goto_2
    iget-object p0, p0, Ltp;->g:Ljava/util/LinkedHashSet;

    .line 149
    .line 150
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 151
    .line 152
    .line 153
    move-result-object p2

    .line 154
    :cond_6
    invoke-interface {p2}, Ljava/util/Iterator;->hasNext()Z

    .line 155
    .line 156
    .line 157
    move-result v4

    .line 158
    if-eqz v4, :cond_7

    .line 159
    .line 160
    invoke-interface {p2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 161
    .line 162
    .line 163
    move-result-object v4

    .line 164
    move-object v7, v4

    .line 165
    check-cast v7, Lu2;

    .line 166
    .line 167
    iget-object v7, v7, Lu2;->a:Lb5;

    .line 168
    .line 169
    iget-object v7, v7, Lb5;->a:Ljava/lang/String;

    .line 170
    .line 171
    invoke-static {v7, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 172
    .line 173
    .line 174
    move-result v7

    .line 175
    if-eqz v7, :cond_6

    .line 176
    .line 177
    goto :goto_3

    .line 178
    :cond_7
    move-object v4, v5

    .line 179
    :goto_3
    check-cast v4, Lu2;

    .line 180
    .line 181
    if-eqz v4, :cond_a

    .line 182
    .line 183
    invoke-interface {p0, v4}, Ljava/util/Set;->remove(Ljava/lang/Object;)Z

    .line 184
    .line 185
    .line 186
    invoke-virtual {v4}, Lu2;->c()V

    .line 187
    .line 188
    .line 189
    iput-object v1, v0, Lpp;->W:Lod2;

    .line 190
    .line 191
    iput-object v5, v0, Lpp;->X:Ljava/lang/String;

    .line 192
    .line 193
    iput v3, v0, Lpp;->a0:I

    .line 194
    .line 195
    invoke-virtual {v4, v0}, Lu2;->b(Lq60;)Ljava/lang/Object;

    .line 196
    .line 197
    .line 198
    move-result-object p0

    .line 199
    if-ne p0, v6, :cond_9

    .line 200
    .line 201
    :cond_8
    return-object v6

    .line 202
    :cond_9
    move-object p0, v1

    .line 203
    :goto_4
    move-object v1, p0

    .line 204
    :cond_a
    iget-object p0, v1, Lod2;->b:Lp30;

    .line 205
    .line 206
    invoke-virtual {p0, v2}, Loh1;->T(Ljava/lang/Object;)Z

    .line 207
    .line 208
    .line 209
    return-object v2
.end method

.method public final h(Lvd2;Lad0;Lq60;)Ljava/lang/Object;
    .locals 12

    .line 1
    instance-of v0, p3, Lqp;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p3

    .line 6
    check-cast v0, Lqp;

    .line 7
    .line 8
    iget v1, v0, Lqp;->d0:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lqp;->d0:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lqp;

    .line 21
    .line 22
    invoke-direct {v0, p0, p3}, Lqp;-><init>(Ltp;Lq60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p3, v0, Lqp;->b0:Ljava/lang/Object;

    .line 26
    .line 27
    sget-object v1, Lq70;->W:Lq70;

    .line 28
    .line 29
    iget v2, v0, Lqp;->d0:I

    .line 30
    .line 31
    const/4 v3, 0x0

    .line 32
    const/4 v4, 0x0

    .line 33
    packed-switch v2, :pswitch_data_0

    .line 34
    .line 35
    .line 36
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 37
    .line 38
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 39
    .line 40
    .line 41
    return-object v4

    .line 42
    :pswitch_0
    iget-object p0, v0, Lqp;->a0:Ljava/util/Iterator;

    .line 43
    .line 44
    check-cast p0, Lkp;

    .line 45
    .line 46
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 47
    .line 48
    .line 49
    goto/16 :goto_e

    .line 50
    .line 51
    :pswitch_1
    iget-object p1, v0, Lqp;->a0:Ljava/util/Iterator;

    .line 52
    .line 53
    check-cast p1, Lkp;

    .line 54
    .line 55
    iget-object p1, v0, Lqp;->W:Lvd2;

    .line 56
    .line 57
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 58
    .line 59
    .line 60
    goto/16 :goto_c

    .line 61
    .line 62
    :pswitch_2
    iget-object p1, v0, Lqp;->Y:Ljava/lang/String;

    .line 63
    .line 64
    iget-object p2, v0, Lqp;->W:Lvd2;

    .line 65
    .line 66
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 67
    .line 68
    .line 69
    move-object v11, p2

    .line 70
    move-object p2, p1

    .line 71
    move-object p1, v11

    .line 72
    goto/16 :goto_9

    .line 73
    .line 74
    :pswitch_3
    iget-object p1, v0, Lqp;->a0:Ljava/util/Iterator;

    .line 75
    .line 76
    iget-object p2, v0, Lqp;->Y:Ljava/lang/String;

    .line 77
    .line 78
    iget-object v2, v0, Lqp;->X:Lad0;

    .line 79
    .line 80
    iget-object v5, v0, Lqp;->W:Lvd2;

    .line 81
    .line 82
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 83
    .line 84
    .line 85
    move-object p3, p2

    .line 86
    move-object p2, v2

    .line 87
    goto/16 :goto_6

    .line 88
    .line 89
    :pswitch_4
    iget-object p1, v0, Lqp;->Z:Ljava/util/ArrayList;

    .line 90
    .line 91
    iget-object p2, v0, Lqp;->Y:Ljava/lang/String;

    .line 92
    .line 93
    iget-object v2, v0, Lqp;->X:Lad0;

    .line 94
    .line 95
    iget-object v5, v0, Lqp;->W:Lvd2;

    .line 96
    .line 97
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 98
    .line 99
    .line 100
    move-object p3, p2

    .line 101
    move-object p2, v2

    .line 102
    goto/16 :goto_4

    .line 103
    .line 104
    :pswitch_5
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 105
    .line 106
    .line 107
    iget-object p3, p1, Lvd2;->a:Lj83;

    .line 108
    .line 109
    iget-object p3, p3, Lj83;->a:Ljava/lang/String;

    .line 110
    .line 111
    const-string v2, "CXCP"

    .line 112
    .line 113
    invoke-static {p3}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 114
    .line 115
    .line 116
    move-result-object v5

    .line 117
    const-string v6, "Camera2DeviceManagerImpl#processRequestOpen("

    .line 118
    .line 119
    const-string v7, ")"

    .line 120
    .line 121
    invoke-static {v6, v5, v7, v2}, Lc70;->v(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 122
    .line 123
    .line 124
    iget-object v2, p1, Lvd2;->b:Ljava/util/List;

    .line 125
    .line 126
    invoke-interface {v2}, Ljava/util/List;->isEmpty()Z

    .line 127
    .line 128
    .line 129
    move-result v2

    .line 130
    if-eqz v2, :cond_2

    .line 131
    .line 132
    iget-object v2, p0, Ltp;->g:Ljava/util/LinkedHashSet;

    .line 133
    .line 134
    new-instance v5, Ljava/util/ArrayList;

    .line 135
    .line 136
    invoke-direct {v5}, Ljava/util/ArrayList;-><init>()V

    .line 137
    .line 138
    .line 139
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 140
    .line 141
    .line 142
    move-result-object v2

    .line 143
    :cond_1
    :goto_1
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 144
    .line 145
    .line 146
    move-result v6

    .line 147
    if-eqz v6, :cond_5

    .line 148
    .line 149
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 150
    .line 151
    .line 152
    move-result-object v6

    .line 153
    move-object v7, v6

    .line 154
    check-cast v7, Lu2;

    .line 155
    .line 156
    iget-object v7, v7, Lu2;->a:Lb5;

    .line 157
    .line 158
    iget-object v7, v7, Lb5;->a:Ljava/lang/String;

    .line 159
    .line 160
    invoke-static {v7, p3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 161
    .line 162
    .line 163
    move-result v7

    .line 164
    if-nez v7, :cond_1

    .line 165
    .line 166
    invoke-virtual {v5, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 167
    .line 168
    .line 169
    goto :goto_1

    .line 170
    :cond_2
    iget-object v2, p1, Lvd2;->b:Ljava/util/List;

    .line 171
    .line 172
    iget-object v5, p1, Lvd2;->a:Lj83;

    .line 173
    .line 174
    iget-object v5, v5, Lj83;->a:Ljava/lang/String;

    .line 175
    .line 176
    new-instance v6, Lws;

    .line 177
    .line 178
    invoke-direct {v6, v5}, Lws;-><init>(Ljava/lang/String;)V

    .line 179
    .line 180
    .line 181
    invoke-static {v6, v2}, Lp20;->J(Ljava/lang/Object;Ljava/util/Collection;)Ljava/util/ArrayList;

    .line 182
    .line 183
    .line 184
    move-result-object v2

    .line 185
    invoke-static {v2}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 186
    .line 187
    .line 188
    move-result-object v2

    .line 189
    iget-object v5, p0, Ltp;->g:Ljava/util/LinkedHashSet;

    .line 190
    .line 191
    new-instance v6, Ljava/util/ArrayList;

    .line 192
    .line 193
    invoke-direct {v6}, Ljava/util/ArrayList;-><init>()V

    .line 194
    .line 195
    .line 196
    invoke-interface {v5}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 197
    .line 198
    .line 199
    move-result-object v5

    .line 200
    :cond_3
    :goto_2
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 201
    .line 202
    .line 203
    move-result v7

    .line 204
    if-eqz v7, :cond_4

    .line 205
    .line 206
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 207
    .line 208
    .line 209
    move-result-object v7

    .line 210
    move-object v8, v7

    .line 211
    check-cast v8, Lu2;

    .line 212
    .line 213
    iget-object v8, v8, Lu2;->b:Ljava/util/Set;

    .line 214
    .line 215
    invoke-virtual {v8, v2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 216
    .line 217
    .line 218
    move-result v8

    .line 219
    if-nez v8, :cond_3

    .line 220
    .line 221
    invoke-virtual {v6, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 222
    .line 223
    .line 224
    goto :goto_2

    .line 225
    :cond_4
    move-object v5, v6

    .line 226
    :cond_5
    invoke-interface {v5}, Ljava/util/Collection;->isEmpty()Z

    .line 227
    .line 228
    .line 229
    move-result v2

    .line 230
    if-nez v2, :cond_b

    .line 231
    .line 232
    iget-object v2, p0, Ltp;->g:Ljava/util/LinkedHashSet;

    .line 233
    .line 234
    invoke-interface {v2, v5}, Ljava/util/Set;->removeAll(Ljava/util/Collection;)Z

    .line 235
    .line 236
    .line 237
    iget-object v2, p0, Ltp;->h:Ljava/util/ArrayList;

    .line 238
    .line 239
    new-instance v6, Ljava/util/ArrayList;

    .line 240
    .line 241
    invoke-direct {v6}, Ljava/util/ArrayList;-><init>()V

    .line 242
    .line 243
    .line 244
    invoke-virtual {v2}, Ljava/util/ArrayList;->size()I

    .line 245
    .line 246
    .line 247
    move-result v7

    .line 248
    move v8, v3

    .line 249
    :cond_6
    :goto_3
    if-ge v8, v7, :cond_7

    .line 250
    .line 251
    invoke-virtual {v2, v8}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 252
    .line 253
    .line 254
    move-result-object v9

    .line 255
    add-int/lit8 v8, v8, 0x1

    .line 256
    .line 257
    move-object v10, v9

    .line 258
    check-cast v10, Lhp;

    .line 259
    .line 260
    iget-object v10, v10, Lhp;->b:Lu2;

    .line 261
    .line 262
    invoke-interface {v5, v10}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 263
    .line 264
    .line 265
    move-result v10

    .line 266
    if-eqz v10, :cond_6

    .line 267
    .line 268
    invoke-virtual {v6, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 269
    .line 270
    .line 271
    goto :goto_3

    .line 272
    :cond_7
    iput-object p1, v0, Lqp;->W:Lvd2;

    .line 273
    .line 274
    iput-object p2, v0, Lqp;->X:Lad0;

    .line 275
    .line 276
    iput-object p3, v0, Lqp;->Y:Ljava/lang/String;

    .line 277
    .line 278
    iput-object v5, v0, Lqp;->Z:Ljava/util/ArrayList;

    .line 279
    .line 280
    const/4 v2, 0x1

    .line 281
    iput v2, v0, Lqp;->d0:I

    .line 282
    .line 283
    invoke-virtual {p0, v6}, Ltp;->c(Ljava/util/ArrayList;)V

    .line 284
    .line 285
    .line 286
    sget-object v2, Ln13;->a:Ln13;

    .line 287
    .line 288
    if-eq v2, v1, :cond_13

    .line 289
    .line 290
    move-object v11, v5

    .line 291
    move-object v5, p1

    .line 292
    move-object p1, v11

    .line 293
    :goto_4
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 294
    .line 295
    .line 296
    move-result v2

    .line 297
    move v6, v3

    .line 298
    :goto_5
    if-ge v6, v2, :cond_8

    .line 299
    .line 300
    invoke-virtual {p1, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 301
    .line 302
    .line 303
    move-result-object v7

    .line 304
    add-int/lit8 v6, v6, 0x1

    .line 305
    .line 306
    check-cast v7, Lu2;

    .line 307
    .line 308
    invoke-virtual {v7}, Lu2;->c()V

    .line 309
    .line 310
    .line 311
    goto :goto_5

    .line 312
    :cond_8
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 313
    .line 314
    .line 315
    move-result-object p1

    .line 316
    :cond_9
    :goto_6
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 317
    .line 318
    .line 319
    move-result v2

    .line 320
    if-eqz v2, :cond_a

    .line 321
    .line 322
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 323
    .line 324
    .line 325
    move-result-object v2

    .line 326
    check-cast v2, Lu2;

    .line 327
    .line 328
    iput-object v5, v0, Lqp;->W:Lvd2;

    .line 329
    .line 330
    iput-object p2, v0, Lqp;->X:Lad0;

    .line 331
    .line 332
    iput-object p3, v0, Lqp;->Y:Ljava/lang/String;

    .line 333
    .line 334
    iput-object v4, v0, Lqp;->Z:Ljava/util/ArrayList;

    .line 335
    .line 336
    iput-object p1, v0, Lqp;->a0:Ljava/util/Iterator;

    .line 337
    .line 338
    const/4 v6, 0x2

    .line 339
    iput v6, v0, Lqp;->d0:I

    .line 340
    .line 341
    invoke-virtual {v2, v0}, Lu2;->b(Lq60;)Ljava/lang/Object;

    .line 342
    .line 343
    .line 344
    move-result-object v2

    .line 345
    if-ne v2, v1, :cond_9

    .line 346
    .line 347
    goto/16 :goto_d

    .line 348
    .line 349
    :cond_a
    :goto_7
    move-object p1, p3

    .line 350
    goto :goto_8

    .line 351
    :cond_b
    move-object v5, p1

    .line 352
    goto :goto_7

    .line 353
    :goto_8
    iget-object p3, p0, Ltp;->c:Lvp;

    .line 354
    .line 355
    iget-object v2, v5, Lvd2;->a:Lj83;

    .line 356
    .line 357
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 358
    .line 359
    .line 360
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 361
    .line 362
    .line 363
    iget-object v6, p3, Lvp;->b:Ljava/lang/Object;

    .line 364
    .line 365
    monitor-enter v6

    .line 366
    :try_start_0
    iget-object p3, p3, Lvp;->c:Ljava/util/LinkedHashMap;

    .line 367
    .line 368
    new-instance v7, Lws;

    .line 369
    .line 370
    invoke-direct {v7, p1}, Lws;-><init>(Ljava/lang/String;)V

    .line 371
    .line 372
    .line 373
    invoke-interface {p3, v7, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 374
    .line 375
    .line 376
    monitor-exit v6

    .line 377
    iput-object v5, v0, Lqp;->W:Lvd2;

    .line 378
    .line 379
    iput-object v4, v0, Lqp;->X:Lad0;

    .line 380
    .line 381
    iput-object p1, v0, Lqp;->Y:Ljava/lang/String;

    .line 382
    .line 383
    iput-object v4, v0, Lqp;->Z:Ljava/util/ArrayList;

    .line 384
    .line 385
    iput-object v4, v0, Lqp;->a0:Ljava/util/Iterator;

    .line 386
    .line 387
    const/4 p3, 0x3

    .line 388
    iput p3, v0, Lqp;->d0:I

    .line 389
    .line 390
    invoke-virtual {p0, p1, v5, p2, v0}, Ltp;->i(Ljava/lang/String;Lvd2;Lad0;Lq60;)Ljava/lang/Object;

    .line 391
    .line 392
    .line 393
    move-result-object p3

    .line 394
    if-eq p3, v1, :cond_13

    .line 395
    .line 396
    move-object p2, p1

    .line 397
    move-object p1, v5

    .line 398
    :goto_9
    check-cast p3, Lkp;

    .line 399
    .line 400
    instance-of v2, p3, Lip;

    .line 401
    .line 402
    if-eqz v2, :cond_d

    .line 403
    .line 404
    check-cast p3, Lip;

    .line 405
    .line 406
    iget-object p0, p3, Lip;->a:Lbs;

    .line 407
    .line 408
    if-eqz p0, :cond_c

    .line 409
    .line 410
    const/16 p1, 0xd

    .line 411
    .line 412
    iget p0, p0, Lbs;->a:I

    .line 413
    .line 414
    if-eq p0, p1, :cond_c

    .line 415
    .line 416
    const-string p0, "CXCP"

    .line 417
    .line 418
    invoke-static {p2}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 419
    .line 420
    .line 421
    move-result-object p1

    .line 422
    iget-object p2, p3, Lip;->a:Lbs;

    .line 423
    .line 424
    iget p2, p2, Lbs;->a:I

    .line 425
    .line 426
    invoke-static {p2}, Lbs;->a(I)Ljava/lang/String;

    .line 427
    .line 428
    .line 429
    move-result-object p2

    .line 430
    new-instance p3, Ljava/lang/StringBuilder;

    .line 431
    .line 432
    const-string v0, "Failed to retrieve active camera for "

    .line 433
    .line 434
    invoke-direct {p3, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 435
    .line 436
    .line 437
    invoke-virtual {p3, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 438
    .line 439
    .line 440
    const-string p1, ". Last camera error was "

    .line 441
    .line 442
    invoke-virtual {p3, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 443
    .line 444
    .line 445
    invoke-virtual {p3, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 446
    .line 447
    .line 448
    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 449
    .line 450
    .line 451
    move-result-object p1

    .line 452
    invoke-static {p0, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 453
    .line 454
    .line 455
    goto :goto_a

    .line 456
    :cond_c
    const-string p0, "CXCP"

    .line 457
    .line 458
    invoke-static {p2}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 459
    .line 460
    .line 461
    move-result-object p1

    .line 462
    new-instance p2, Ljava/lang/StringBuilder;

    .line 463
    .line 464
    const-string p3, "Failed to retrieve active camera for "

    .line 465
    .line 466
    invoke-direct {p2, p3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 467
    .line 468
    .line 469
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 470
    .line 471
    .line 472
    const-string p1, ". Camera might have been aborted or closed during opening."

    .line 473
    .line 474
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 475
    .line 476
    .line 477
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 478
    .line 479
    .line 480
    move-result-object p1

    .line 481
    invoke-static {p0, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 482
    .line 483
    .line 484
    :goto_a
    sget-object p0, Ln13;->a:Ln13;

    .line 485
    .line 486
    return-object p0

    .line 487
    :cond_d
    instance-of p2, p3, Ljp;

    .line 488
    .line 489
    if-eqz p2, :cond_15

    .line 490
    .line 491
    check-cast p3, Ljp;

    .line 492
    .line 493
    iget-object p2, p3, Ljp;->a:Lu2;

    .line 494
    .line 495
    iget-object p3, p3, Ljp;->b:Lku1;

    .line 496
    .line 497
    iget-object v2, p1, Lvd2;->b:Ljava/util/List;

    .line 498
    .line 499
    invoke-interface {v2}, Ljava/util/Collection;->isEmpty()Z

    .line 500
    .line 501
    .line 502
    move-result v2

    .line 503
    if-nez v2, :cond_12

    .line 504
    .line 505
    iget-object v2, p1, Lvd2;->b:Ljava/util/List;

    .line 506
    .line 507
    invoke-interface {v2}, Ljava/util/Collection;->isEmpty()Z

    .line 508
    .line 509
    .line 510
    move-result v5

    .line 511
    if-nez v5, :cond_11

    .line 512
    .line 513
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 514
    .line 515
    .line 516
    move-result-object v2

    .line 517
    :goto_b
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 518
    .line 519
    .line 520
    move-result v5

    .line 521
    if-eqz v5, :cond_11

    .line 522
    .line 523
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 524
    .line 525
    .line 526
    move-result-object v5

    .line 527
    check-cast v5, Lws;

    .line 528
    .line 529
    iget-object v5, v5, Lws;->a:Ljava/lang/String;

    .line 530
    .line 531
    iget-object v6, p0, Ltp;->h:Ljava/util/ArrayList;

    .line 532
    .line 533
    if-eqz v6, :cond_e

    .line 534
    .line 535
    invoke-virtual {v6}, Ljava/util/ArrayList;->isEmpty()Z

    .line 536
    .line 537
    .line 538
    move-result v7

    .line 539
    if-nez v7, :cond_10

    .line 540
    .line 541
    :cond_e
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    .line 542
    .line 543
    .line 544
    move-result v7

    .line 545
    move v8, v3

    .line 546
    :cond_f
    if-ge v8, v7, :cond_10

    .line 547
    .line 548
    invoke-virtual {v6, v8}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 549
    .line 550
    .line 551
    move-result-object v9

    .line 552
    add-int/lit8 v8, v8, 0x1

    .line 553
    .line 554
    check-cast v9, Lhp;

    .line 555
    .line 556
    iget-object v9, v9, Lhp;->b:Lu2;

    .line 557
    .line 558
    iget-object v9, v9, Lu2;->a:Lb5;

    .line 559
    .line 560
    iget-object v9, v9, Lb5;->a:Ljava/lang/String;

    .line 561
    .line 562
    invoke-static {v9, v5}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 563
    .line 564
    .line 565
    move-result v9

    .line 566
    if-eqz v9, :cond_f

    .line 567
    .line 568
    goto :goto_b

    .line 569
    :cond_10
    iget-object p0, p0, Ltp;->h:Ljava/util/ArrayList;

    .line 570
    .line 571
    new-instance v0, Lhp;

    .line 572
    .line 573
    invoke-direct {v0, p1, p2, p3}, Lhp;-><init>(Lvd2;Lu2;Lku1;)V

    .line 574
    .line 575
    .line 576
    invoke-virtual {p0, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 577
    .line 578
    .line 579
    sget-object p0, Ln13;->a:Ln13;

    .line 580
    .line 581
    return-object p0

    .line 582
    :cond_11
    iget-object v2, p1, Lvd2;->a:Lj83;

    .line 583
    .line 584
    iput-object p1, v0, Lqp;->W:Lvd2;

    .line 585
    .line 586
    iput-object v4, v0, Lqp;->X:Lad0;

    .line 587
    .line 588
    iput-object v4, v0, Lqp;->Y:Ljava/lang/String;

    .line 589
    .line 590
    iput-object v4, v0, Lqp;->Z:Ljava/util/ArrayList;

    .line 591
    .line 592
    iput-object v4, v0, Lqp;->a0:Ljava/util/Iterator;

    .line 593
    .line 594
    const/4 v3, 0x4

    .line 595
    iput v3, v0, Lqp;->d0:I

    .line 596
    .line 597
    invoke-virtual {p2, v2, p3}, Lu2;->d(Lj83;Lku1;)Ln13;

    .line 598
    .line 599
    .line 600
    sget-object p2, Ln13;->a:Ln13;

    .line 601
    .line 602
    if-eq p2, v1, :cond_13

    .line 603
    .line 604
    :goto_c
    iget-object p1, p1, Lvd2;->b:Ljava/util/List;

    .line 605
    .line 606
    invoke-static {p1}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 607
    .line 608
    .line 609
    move-result-object p1

    .line 610
    iput-object v4, v0, Lqp;->W:Lvd2;

    .line 611
    .line 612
    iput-object v4, v0, Lqp;->X:Lad0;

    .line 613
    .line 614
    iput-object v4, v0, Lqp;->Y:Ljava/lang/String;

    .line 615
    .line 616
    iput-object v4, v0, Lqp;->Z:Ljava/util/ArrayList;

    .line 617
    .line 618
    iput-object v4, v0, Lqp;->a0:Ljava/util/Iterator;

    .line 619
    .line 620
    const/4 p2, 0x5

    .line 621
    iput p2, v0, Lqp;->d0:I

    .line 622
    .line 623
    invoke-virtual {p0, p1, v0}, Ltp;->b(Ljava/util/Set;Lq60;)Ljava/lang/Object;

    .line 624
    .line 625
    .line 626
    move-result-object p0

    .line 627
    if-ne p0, v1, :cond_14

    .line 628
    .line 629
    goto :goto_d

    .line 630
    :cond_12
    iget-object p0, p1, Lvd2;->a:Lj83;

    .line 631
    .line 632
    iput-object v4, v0, Lqp;->W:Lvd2;

    .line 633
    .line 634
    iput-object v4, v0, Lqp;->X:Lad0;

    .line 635
    .line 636
    iput-object v4, v0, Lqp;->Y:Ljava/lang/String;

    .line 637
    .line 638
    iput-object v4, v0, Lqp;->Z:Ljava/util/ArrayList;

    .line 639
    .line 640
    iput-object v4, v0, Lqp;->a0:Ljava/util/Iterator;

    .line 641
    .line 642
    const/4 p1, 0x6

    .line 643
    iput p1, v0, Lqp;->d0:I

    .line 644
    .line 645
    invoke-virtual {p2, p0, p3}, Lu2;->d(Lj83;Lku1;)Ln13;

    .line 646
    .line 647
    .line 648
    sget-object p0, Ln13;->a:Ln13;

    .line 649
    .line 650
    if-ne p0, v1, :cond_14

    .line 651
    .line 652
    :cond_13
    :goto_d
    return-object v1

    .line 653
    :cond_14
    :goto_e
    sget-object p0, Ln13;->a:Ln13;

    .line 654
    .line 655
    return-object p0

    .line 656
    :cond_15
    const-string p0, "Check failed."

    .line 657
    .line 658
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 659
    .line 660
    .line 661
    return-object v4

    .line 662
    :catchall_0
    move-exception p0

    .line 663
    monitor-exit v6

    .line 664
    throw p0

    .line 665
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
        :pswitch_0
    .end packed-switch
.end method

.method public final i(Ljava/lang/String;Lvd2;Lad0;Lq60;)Ljava/lang/Object;
    .locals 14

    .line 1
    move-object/from16 v0, p4

    .line 2
    .line 3
    instance-of v1, v0, Lsp;

    .line 4
    .line 5
    if-eqz v1, :cond_0

    .line 6
    .line 7
    move-object v1, v0

    .line 8
    check-cast v1, Lsp;

    .line 9
    .line 10
    iget v2, v1, Lsp;->d0:I

    .line 11
    .line 12
    const/high16 v3, -0x80000000

    .line 13
    .line 14
    and-int v4, v2, v3

    .line 15
    .line 16
    if-eqz v4, :cond_0

    .line 17
    .line 18
    sub-int/2addr v2, v3

    .line 19
    iput v2, v1, Lsp;->d0:I

    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    new-instance v1, Lsp;

    .line 23
    .line 24
    invoke-direct {v1, p0, v0}, Lsp;-><init>(Ltp;Lq60;)V

    .line 25
    .line 26
    .line 27
    :goto_0
    iget-object v0, v1, Lsp;->b0:Ljava/lang/Object;

    .line 28
    .line 29
    iget v2, v1, Lsp;->d0:I

    .line 30
    .line 31
    const/4 v3, 0x2

    .line 32
    const/4 v4, 0x1

    .line 33
    iget-object v5, p0, Ltp;->g:Ljava/util/LinkedHashSet;

    .line 34
    .line 35
    const/4 v6, 0x0

    .line 36
    if-eqz v2, :cond_3

    .line 37
    .line 38
    if-eq v2, v4, :cond_2

    .line 39
    .line 40
    if-ne v2, v3, :cond_1

    .line 41
    .line 42
    iget-object p0, v1, Lsp;->a0:Lu2;

    .line 43
    .line 44
    check-cast p0, Lku1;

    .line 45
    .line 46
    iget-object p0, v1, Lsp;->Z:Ljava/util/Iterator;

    .line 47
    .line 48
    check-cast p0, Lu2;

    .line 49
    .line 50
    iget-object p0, v1, Lsp;->X:Lvd2;

    .line 51
    .line 52
    iget-object p1, v1, Lsp;->W:Ljava/lang/String;

    .line 53
    .line 54
    invoke-static {v0}, Lpw3;->c(Ljava/lang/Object;)V

    .line 55
    .line 56
    .line 57
    goto/16 :goto_3

    .line 58
    .line 59
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 60
    .line 61
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 62
    .line 63
    .line 64
    return-object v6

    .line 65
    :cond_2
    iget-object p1, v1, Lsp;->a0:Lu2;

    .line 66
    .line 67
    iget-object v2, v1, Lsp;->Z:Ljava/util/Iterator;

    .line 68
    .line 69
    iget-object v7, v1, Lsp;->Y:Lad0;

    .line 70
    .line 71
    iget-object v8, v1, Lsp;->X:Lvd2;

    .line 72
    .line 73
    iget-object v9, v1, Lsp;->W:Ljava/lang/String;

    .line 74
    .line 75
    invoke-static {v0}, Lpw3;->c(Ljava/lang/Object;)V

    .line 76
    .line 77
    .line 78
    move-object v13, v1

    .line 79
    move-object v11, v7

    .line 80
    goto :goto_2

    .line 81
    :cond_3
    invoke-static {v0}, Lpw3;->c(Ljava/lang/Object;)V

    .line 82
    .line 83
    .line 84
    invoke-interface {v5}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 85
    .line 86
    .line 87
    move-result-object v0

    .line 88
    move-object v8, p1

    .line 89
    move-object/from16 p1, p2

    .line 90
    .line 91
    move-object/from16 v11, p3

    .line 92
    .line 93
    move-object v2, v0

    .line 94
    move-object v13, v1

    .line 95
    :cond_4
    :goto_1
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 96
    .line 97
    .line 98
    move-result v0

    .line 99
    sget-object v1, Lq70;->W:Lq70;

    .line 100
    .line 101
    if-eqz v0, :cond_5

    .line 102
    .line 103
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 104
    .line 105
    .line 106
    move-result-object v0

    .line 107
    check-cast v0, Lu2;

    .line 108
    .line 109
    iget-object v7, v0, Lu2;->a:Lb5;

    .line 110
    .line 111
    iget-object v7, v7, Lb5;->a:Ljava/lang/String;

    .line 112
    .line 113
    invoke-static {v7, v8}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 114
    .line 115
    .line 116
    move-result v7

    .line 117
    if-eqz v7, :cond_4

    .line 118
    .line 119
    invoke-virtual {v0}, Lu2;->a()Lku1;

    .line 120
    .line 121
    .line 122
    move-result-object v7

    .line 123
    if-nez v7, :cond_6

    .line 124
    .line 125
    invoke-virtual {v0}, Lu2;->c()V

    .line 126
    .line 127
    .line 128
    iput-object v8, v13, Lsp;->W:Ljava/lang/String;

    .line 129
    .line 130
    iput-object p1, v13, Lsp;->X:Lvd2;

    .line 131
    .line 132
    iput-object v11, v13, Lsp;->Y:Lad0;

    .line 133
    .line 134
    iput-object v2, v13, Lsp;->Z:Ljava/util/Iterator;

    .line 135
    .line 136
    iput-object v0, v13, Lsp;->a0:Lu2;

    .line 137
    .line 138
    iput v4, v13, Lsp;->d0:I

    .line 139
    .line 140
    invoke-virtual {v0, v13}, Lu2;->b(Lq60;)Ljava/lang/Object;

    .line 141
    .line 142
    .line 143
    move-result-object v7

    .line 144
    if-eq v7, v1, :cond_7

    .line 145
    .line 146
    move-object v9, v8

    .line 147
    move-object v8, p1

    .line 148
    move-object p1, v0

    .line 149
    :goto_2
    invoke-interface {v5, p1}, Ljava/util/Set;->remove(Ljava/lang/Object;)Z

    .line 150
    .line 151
    .line 152
    move-object p1, v8

    .line 153
    move-object v8, v9

    .line 154
    goto :goto_1

    .line 155
    :cond_5
    move-object v0, v6

    .line 156
    move-object v7, v0

    .line 157
    :cond_6
    if-nez v0, :cond_c

    .line 158
    .line 159
    iget-object v9, p1, Lvd2;->b:Ljava/util/List;

    .line 160
    .line 161
    iget-object v10, p1, Lvd2;->d:Lvn;

    .line 162
    .line 163
    iput-object v8, v13, Lsp;->W:Ljava/lang/String;

    .line 164
    .line 165
    iput-object p1, v13, Lsp;->X:Lvd2;

    .line 166
    .line 167
    iput-object v6, v13, Lsp;->Y:Lad0;

    .line 168
    .line 169
    iput-object v6, v13, Lsp;->Z:Ljava/util/Iterator;

    .line 170
    .line 171
    iput-object v6, v13, Lsp;->a0:Lu2;

    .line 172
    .line 173
    iput v3, v13, Lsp;->d0:I

    .line 174
    .line 175
    iget-object v12, p0, Ltp;->e:Ln60;

    .line 176
    .line 177
    move-object v7, p0

    .line 178
    invoke-virtual/range {v7 .. v13}, Ltp;->d(Ljava/lang/String;Ljava/util/List;Lvn;Lad0;Ln60;Ls60;)Ljava/lang/Object;

    .line 179
    .line 180
    .line 181
    move-result-object v0

    .line 182
    if-ne v0, v1, :cond_8

    .line 183
    .line 184
    :cond_7
    return-object v1

    .line 185
    :cond_8
    move-object p0, p1

    .line 186
    move-object p1, v8

    .line 187
    :goto_3
    check-cast v0, Lgp;

    .line 188
    .line 189
    instance-of v1, v0, Lfp;

    .line 190
    .line 191
    const-string v2, "PruningCameraDeviceManager: Failed to open "

    .line 192
    .line 193
    const-string v3, "CXCP"

    .line 194
    .line 195
    if-eqz v1, :cond_a

    .line 196
    .line 197
    check-cast v0, Lfp;

    .line 198
    .line 199
    iget-object v0, v0, Lfp;->a:Lu2;

    .line 200
    .line 201
    invoke-virtual {v0}, Lu2;->a()Lku1;

    .line 202
    .line 203
    .line 204
    move-result-object v7

    .line 205
    if-eqz v7, :cond_9

    .line 206
    .line 207
    invoke-static {p1}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 208
    .line 209
    .line 210
    move-result-object p0

    .line 211
    new-instance p1, Ljava/lang/StringBuilder;

    .line 212
    .line 213
    const-string v1, "PruningCameraDeviceManager: "

    .line 214
    .line 215
    invoke-direct {p1, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 216
    .line 217
    .line 218
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 219
    .line 220
    .line 221
    const-string p0, " opened successfully"

    .line 222
    .line 223
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 224
    .line 225
    .line 226
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 227
    .line 228
    .line 229
    move-result-object p0

    .line 230
    invoke-static {v3, p0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 231
    .line 232
    .line 233
    invoke-interface {v5, v0}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 234
    .line 235
    .line 236
    goto :goto_4

    .line 237
    :cond_9
    invoke-static {p1}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 238
    .line 239
    .line 240
    move-result-object p1

    .line 241
    new-instance v0, Ljava/lang/StringBuilder;

    .line 242
    .line 243
    invoke-direct {v0, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 244
    .line 245
    .line 246
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 247
    .line 248
    .line 249
    const-string p1, ": Camera may have been closed (possibly due to an error) immediately after opening"

    .line 250
    .line 251
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 252
    .line 253
    .line 254
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 255
    .line 256
    .line 257
    move-result-object p1

    .line 258
    invoke-static {v3, p1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 259
    .line 260
    .line 261
    iget-object p0, p0, Lvd2;->a:Lj83;

    .line 262
    .line 263
    invoke-virtual {p0, v6}, Lj83;->a(Lbs;)V

    .line 264
    .line 265
    .line 266
    new-instance p0, Lip;

    .line 267
    .line 268
    invoke-direct {p0, v6}, Lip;-><init>(Lbs;)V

    .line 269
    .line 270
    .line 271
    return-object p0

    .line 272
    :cond_a
    instance-of v1, v0, Lep;

    .line 273
    .line 274
    if-eqz v1, :cond_b

    .line 275
    .line 276
    invoke-static {p1}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 277
    .line 278
    .line 279
    move-result-object p1

    .line 280
    invoke-virtual {v2, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 281
    .line 282
    .line 283
    move-result-object p1

    .line 284
    invoke-static {v3, p1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 285
    .line 286
    .line 287
    iget-object p0, p0, Lvd2;->a:Lj83;

    .line 288
    .line 289
    check-cast v0, Lep;

    .line 290
    .line 291
    iget-object p1, v0, Lep;->a:Lbs;

    .line 292
    .line 293
    invoke-virtual {p0, p1}, Lj83;->a(Lbs;)V

    .line 294
    .line 295
    .line 296
    new-instance p0, Lip;

    .line 297
    .line 298
    invoke-direct {p0, p1}, Lip;-><init>(Lbs;)V

    .line 299
    .line 300
    .line 301
    return-object p0

    .line 302
    :cond_b
    invoke-static {}, Lw41;->a()V

    .line 303
    .line 304
    .line 305
    return-object v6

    .line 306
    :cond_c
    :goto_4
    new-instance p0, Ljp;

    .line 307
    .line 308
    if-eqz v7, :cond_d

    .line 309
    .line 310
    invoke-direct {p0, v0, v7}, Ljp;-><init>(Lu2;Lku1;)V

    .line 311
    .line 312
    .line 313
    return-object p0

    .line 314
    :cond_d
    const-string p0, "Required value was null."

    .line 315
    .line 316
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 317
    .line 318
    .line 319
    return-object v6
.end method
