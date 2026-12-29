.class public abstract Lbz3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance p0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 5
    .line 6
    return-void
.end method

.method public static e([Lcv0;I)Lcv0;
    .locals 10

    .line 1
    and-int/lit8 v0, p1, 0x1

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    const/16 v0, 0x190

    .line 6
    .line 7
    goto :goto_0

    .line 8
    :cond_0
    const/16 v0, 0x2bc

    .line 9
    .line 10
    :goto_0
    and-int/lit8 p1, p1, 0x2

    .line 11
    .line 12
    const/4 v1, 0x0

    .line 13
    const/4 v2, 0x1

    .line 14
    if-eqz p1, :cond_1

    .line 15
    .line 16
    move p1, v2

    .line 17
    goto :goto_1

    .line 18
    :cond_1
    move p1, v1

    .line 19
    :goto_1
    array-length v3, p0

    .line 20
    const/4 v4, 0x0

    .line 21
    const v5, 0x7fffffff

    .line 22
    .line 23
    .line 24
    move v6, v1

    .line 25
    :goto_2
    if-ge v6, v3, :cond_5

    .line 26
    .line 27
    aget-object v7, p0, v6

    .line 28
    .line 29
    iget v8, v7, Lcv0;->c:I

    .line 30
    .line 31
    sub-int/2addr v8, v0

    .line 32
    invoke-static {v8}, Ljava/lang/Math;->abs(I)I

    .line 33
    .line 34
    .line 35
    move-result v8

    .line 36
    shl-int/2addr v8, v2

    .line 37
    iget-boolean v9, v7, Lcv0;->d:Z

    .line 38
    .line 39
    if-ne v9, p1, :cond_2

    .line 40
    .line 41
    move v9, v1

    .line 42
    goto :goto_3

    .line 43
    :cond_2
    move v9, v2

    .line 44
    :goto_3
    add-int/2addr v8, v9

    .line 45
    if-eqz v4, :cond_3

    .line 46
    .line 47
    if-le v5, v8, :cond_4

    .line 48
    .line 49
    :cond_3
    move-object v4, v7

    .line 50
    move v5, v8

    .line 51
    :cond_4
    add-int/lit8 v6, v6, 0x1

    .line 52
    .line 53
    goto :goto_2

    .line 54
    :cond_5
    return-object v4
.end method

.method public static final f(Lwf2;ZLq60;)Lg70;
    .locals 3

    .line 1
    invoke-interface {p2}, Lq60;->getContext()Lg70;

    .line 2
    .line 3
    .line 4
    move-result-object p2

    .line 5
    sget-object v0, Lsy2;->X:Lgw1;

    .line 6
    .line 7
    invoke-interface {p2, v0}, Lg70;->J(Lf70;)Le70;

    .line 8
    .line 9
    .line 10
    move-result-object p2

    .line 11
    check-cast p2, Lsy2;

    .line 12
    .line 13
    const/4 v0, 0x0

    .line 14
    if-eqz p2, :cond_0

    .line 15
    .line 16
    iget-object p2, p2, Lsy2;->W:Li70;

    .line 17
    .line 18
    goto :goto_0

    .line 19
    :cond_0
    move-object p2, v0

    .line 20
    :goto_0
    invoke-virtual {p0}, Lwf2;->g()Z

    .line 21
    .line 22
    .line 23
    move-result v1

    .line 24
    const-string v2, "coroutineScope"

    .line 25
    .line 26
    if-eqz v1, :cond_6

    .line 27
    .line 28
    if-eqz p2, :cond_2

    .line 29
    .line 30
    iget-object p0, p0, Lwf2;->a:Ln60;

    .line 31
    .line 32
    if-eqz p0, :cond_1

    .line 33
    .line 34
    iget-object p0, p0, Ln60;->W:Lg70;

    .line 35
    .line 36
    invoke-interface {p0, p2}, Lg70;->E(Lg70;)Lg70;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    return-object p0

    .line 41
    :cond_1
    invoke-static {v2}, Lag1;->j(Ljava/lang/String;)V

    .line 42
    .line 43
    .line 44
    throw v0

    .line 45
    :cond_2
    if-eqz p1, :cond_4

    .line 46
    .line 47
    iget-object p0, p0, Lwf2;->b:Lg70;

    .line 48
    .line 49
    if-eqz p0, :cond_3

    .line 50
    .line 51
    return-object p0

    .line 52
    :cond_3
    const-string p0, "transactionContext"

    .line 53
    .line 54
    invoke-static {p0}, Lag1;->j(Ljava/lang/String;)V

    .line 55
    .line 56
    .line 57
    throw v0

    .line 58
    :cond_4
    iget-object p0, p0, Lwf2;->a:Ln60;

    .line 59
    .line 60
    if-eqz p0, :cond_5

    .line 61
    .line 62
    iget-object p0, p0, Ln60;->W:Lg70;

    .line 63
    .line 64
    return-object p0

    .line 65
    :cond_5
    invoke-static {v2}, Lag1;->j(Ljava/lang/String;)V

    .line 66
    .line 67
    .line 68
    throw v0

    .line 69
    :cond_6
    iget-object p0, p0, Lwf2;->a:Ln60;

    .line 70
    .line 71
    if-eqz p0, :cond_8

    .line 72
    .line 73
    iget-object p0, p0, Ln60;->W:Lg70;

    .line 74
    .line 75
    if-nez p2, :cond_7

    .line 76
    .line 77
    sget-object p2, Ltk0;->W:Ltk0;

    .line 78
    .line 79
    :cond_7
    invoke-interface {p0, p2}, Lg70;->E(Lg70;)Lg70;

    .line 80
    .line 81
    .line 82
    move-result-object p0

    .line 83
    return-object p0

    .line 84
    :cond_8
    invoke-static {v2}, Lag1;->j(Ljava/lang/String;)V

    .line 85
    .line 86
    .line 87
    throw v0
.end method

.method public static final g(Lwf2;Lkotlin/jvm/functions/Function1;Ls60;)Ljava/lang/Object;
    .locals 8

    .line 1
    instance-of v0, p2, Ln80;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Ln80;

    .line 7
    .line 8
    iget v1, v0, Ln80;->Z:I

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
    iput v1, v0, Ln80;->Z:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Ln80;

    .line 21
    .line 22
    invoke-direct {v0, p2}, Ls60;-><init>(Lq60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p2, v0, Ln80;->Y:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Ln80;->Z:I

    .line 28
    .line 29
    const/4 v2, 0x4

    .line 30
    const/4 v3, 0x3

    .line 31
    const/4 v4, 0x2

    .line 32
    const/4 v5, 0x1

    .line 33
    const/4 v6, 0x0

    .line 34
    sget-object v7, Lq70;->W:Lq70;

    .line 35
    .line 36
    if-eqz v1, :cond_3

    .line 37
    .line 38
    if-eq v1, v5, :cond_2

    .line 39
    .line 40
    if-eq v1, v4, :cond_2

    .line 41
    .line 42
    if-eq v1, v3, :cond_1

    .line 43
    .line 44
    if-eq v1, v2, :cond_2

    .line 45
    .line 46
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 47
    .line 48
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 49
    .line 50
    .line 51
    return-object v6

    .line 52
    :cond_1
    iget-object p0, v0, Ln80;->X:Lht2;

    .line 53
    .line 54
    move-object p1, p0

    .line 55
    check-cast p1, Lkotlin/jvm/functions/Function1;

    .line 56
    .line 57
    iget-object p0, v0, Ln80;->W:Lwf2;

    .line 58
    .line 59
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 60
    .line 61
    .line 62
    goto :goto_1

    .line 63
    :cond_2
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 64
    .line 65
    .line 66
    return-object p2

    .line 67
    :cond_3
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 68
    .line 69
    .line 70
    invoke-virtual {p0}, Lwf2;->g()Z

    .line 71
    .line 72
    .line 73
    move-result p2

    .line 74
    const/4 v1, 0x0

    .line 75
    if-eqz p2, :cond_4

    .line 76
    .line 77
    new-instance p2, Lq80;

    .line 78
    .line 79
    invoke-direct {p2, p0, p1, v6, v1}, Lq80;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 80
    .line 81
    .line 82
    iput v5, v0, Ln80;->Z:I

    .line 83
    .line 84
    invoke-static {v0, p0, p2}, Lxf2;->i(Lq60;Lwf2;Lkotlin/jvm/functions/Function1;)Ljava/lang/Object;

    .line 85
    .line 86
    .line 87
    move-result-object p0

    .line 88
    if-eq p0, v7, :cond_6

    .line 89
    .line 90
    return-object p0

    .line 91
    :cond_4
    invoke-virtual {p0}, Lwf2;->g()Z

    .line 92
    .line 93
    .line 94
    move-result p2

    .line 95
    if-eqz p2, :cond_5

    .line 96
    .line 97
    invoke-virtual {p0}, Lwf2;->j()Z

    .line 98
    .line 99
    .line 100
    move-result p2

    .line 101
    if-eqz p2, :cond_5

    .line 102
    .line 103
    invoke-virtual {p0}, Lwf2;->h()Z

    .line 104
    .line 105
    .line 106
    move-result p2

    .line 107
    if-eqz p2, :cond_5

    .line 108
    .line 109
    new-instance p2, Lp80;

    .line 110
    .line 111
    invoke-direct {p2, p0, v6, p1, v5}, Lp80;-><init>(Lwf2;Lq60;Lkotlin/jvm/functions/Function1;B)V

    .line 112
    .line 113
    .line 114
    iput v4, v0, Ln80;->Z:I

    .line 115
    .line 116
    invoke-virtual {p0, v1, p2, v0}, Lwf2;->k(ZLkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 117
    .line 118
    .line 119
    move-result-object p0

    .line 120
    if-eq p0, v7, :cond_6

    .line 121
    .line 122
    return-object p0

    .line 123
    :cond_5
    iput-object p0, v0, Ln80;->W:Lwf2;

    .line 124
    .line 125
    move-object p2, p1

    .line 126
    check-cast p2, Lht2;

    .line 127
    .line 128
    iput-object p2, v0, Ln80;->X:Lht2;

    .line 129
    .line 130
    iput v3, v0, Ln80;->Z:I

    .line 131
    .line 132
    invoke-static {p0, v5, v0}, Lbz3;->f(Lwf2;ZLq60;)Lg70;

    .line 133
    .line 134
    .line 135
    move-result-object p2

    .line 136
    if-eq p2, v7, :cond_6

    .line 137
    .line 138
    :goto_1
    check-cast p2, Lg70;

    .line 139
    .line 140
    new-instance v1, Lmn;

    .line 141
    .line 142
    invoke-direct {v1, v6, p0, p1}, Lmn;-><init>(Lq60;Lwf2;Lkotlin/jvm/functions/Function1;)V

    .line 143
    .line 144
    .line 145
    iput-object v6, v0, Ln80;->W:Lwf2;

    .line 146
    .line 147
    iput-object v6, v0, Ln80;->X:Lht2;

    .line 148
    .line 149
    iput v2, v0, Ln80;->Z:I

    .line 150
    .line 151
    invoke-static {p2, v1, v0}, Lwv3;->d(Lg70;Lkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 152
    .line 153
    .line 154
    move-result-object p0

    .line 155
    if-ne p0, v7, :cond_7

    .line 156
    .line 157
    :cond_6
    return-object v7

    .line 158
    :cond_7
    return-object p0
.end method

.method public static final h(Lq60;Lwf2;Lkotlin/jvm/functions/Function1;ZZ)Ljava/lang/Object;
    .locals 14

    .line 1
    instance-of v0, p0, Ls80;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p0

    .line 6
    check-cast v0, Ls80;

    .line 7
    .line 8
    iget v1, v0, Ls80;->b0:I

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
    iput v1, v0, Ls80;->b0:I

    .line 18
    .line 19
    :goto_0
    move-object p0, v0

    .line 20
    goto :goto_1

    .line 21
    :cond_0
    new-instance v0, Ls80;

    .line 22
    .line 23
    invoke-direct {v0, p0}, Ls60;-><init>(Lq60;)V

    .line 24
    .line 25
    .line 26
    goto :goto_0

    .line 27
    :goto_1
    iget-object v0, p0, Ls80;->a0:Ljava/lang/Object;

    .line 28
    .line 29
    iget v1, p0, Ls80;->b0:I

    .line 30
    .line 31
    const/4 v2, 0x0

    .line 32
    const/4 v3, 0x3

    .line 33
    const/4 v4, 0x2

    .line 34
    const/4 v6, 0x1

    .line 35
    sget-object v7, Lq70;->W:Lq70;

    .line 36
    .line 37
    if-eqz v1, :cond_3

    .line 38
    .line 39
    if-eq v1, v6, :cond_2

    .line 40
    .line 41
    if-eq v1, v4, :cond_1

    .line 42
    .line 43
    if-eq v1, v3, :cond_2

    .line 44
    .line 45
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 46
    .line 47
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    return-object v2

    .line 51
    :cond_1
    iget-boolean v1, p0, Ls80;->Z:Z

    .line 52
    .line 53
    iget-boolean v4, p0, Ls80;->Y:Z

    .line 54
    .line 55
    iget-object v5, p0, Ls80;->X:Lkotlin/jvm/functions/Function1;

    .line 56
    .line 57
    iget-object v6, p0, Ls80;->W:Lwf2;

    .line 58
    .line 59
    invoke-static {v0}, Lpw3;->c(Ljava/lang/Object;)V

    .line 60
    .line 61
    .line 62
    move v12, v4

    .line 63
    move-object v11, v5

    .line 64
    move-object v10, v6

    .line 65
    :goto_2
    move v13, v1

    .line 66
    goto :goto_3

    .line 67
    :cond_2
    invoke-static {v0}, Lpw3;->c(Ljava/lang/Object;)V

    .line 68
    .line 69
    .line 70
    return-object v0

    .line 71
    :cond_3
    invoke-static {v0}, Lpw3;->c(Ljava/lang/Object;)V

    .line 72
    .line 73
    .line 74
    invoke-virtual {p1}, Lwf2;->g()Z

    .line 75
    .line 76
    .line 77
    move-result v0

    .line 78
    if-eqz v0, :cond_4

    .line 79
    .line 80
    invoke-virtual {p1}, Lwf2;->j()Z

    .line 81
    .line 82
    .line 83
    move-result v0

    .line 84
    if-eqz v0, :cond_4

    .line 85
    .line 86
    invoke-virtual {p1}, Lwf2;->h()Z

    .line 87
    .line 88
    .line 89
    move-result v0

    .line 90
    if-eqz v0, :cond_4

    .line 91
    .line 92
    new-instance v0, Lt80;

    .line 93
    .line 94
    const/4 v1, 0x0

    .line 95
    move-object v2, p1

    .line 96
    move-object/from16 v3, p2

    .line 97
    .line 98
    move/from16 v5, p3

    .line 99
    .line 100
    move/from16 v4, p4

    .line 101
    .line 102
    invoke-direct/range {v0 .. v5}, Lt80;-><init>(Lq60;Lwf2;Lkotlin/jvm/functions/Function1;ZZ)V

    .line 103
    .line 104
    .line 105
    move-object v1, v0

    .line 106
    iput v6, p0, Ls80;->b0:I

    .line 107
    .line 108
    invoke-virtual {p1, v5, v1, p0}, Lwf2;->k(ZLkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 109
    .line 110
    .line 111
    move-result-object p0

    .line 112
    if-eq p0, v7, :cond_5

    .line 113
    .line 114
    return-object p0

    .line 115
    :cond_4
    move/from16 v5, p3

    .line 116
    .line 117
    move/from16 v1, p4

    .line 118
    .line 119
    iput-object p1, p0, Ls80;->W:Lwf2;

    .line 120
    .line 121
    move-object/from16 v6, p2

    .line 122
    .line 123
    iput-object v6, p0, Ls80;->X:Lkotlin/jvm/functions/Function1;

    .line 124
    .line 125
    iput-boolean v5, p0, Ls80;->Y:Z

    .line 126
    .line 127
    iput-boolean v1, p0, Ls80;->Z:Z

    .line 128
    .line 129
    iput v4, p0, Ls80;->b0:I

    .line 130
    .line 131
    invoke-static {p1, v1, p0}, Lbz3;->f(Lwf2;ZLq60;)Lg70;

    .line 132
    .line 133
    .line 134
    move-result-object v4

    .line 135
    if-eq v4, v7, :cond_5

    .line 136
    .line 137
    move-object v10, p1

    .line 138
    move-object v0, v4

    .line 139
    move v12, v5

    .line 140
    move-object v11, v6

    .line 141
    goto :goto_2

    .line 142
    :goto_3
    check-cast v0, Lg70;

    .line 143
    .line 144
    new-instance v8, Lr80;

    .line 145
    .line 146
    const/4 v9, 0x0

    .line 147
    invoke-direct/range {v8 .. v13}, Lr80;-><init>(Lq60;Lwf2;Lkotlin/jvm/functions/Function1;ZZ)V

    .line 148
    .line 149
    .line 150
    iput-object v2, p0, Ls80;->W:Lwf2;

    .line 151
    .line 152
    iput-object v2, p0, Ls80;->X:Lkotlin/jvm/functions/Function1;

    .line 153
    .line 154
    iput v3, p0, Ls80;->b0:I

    .line 155
    .line 156
    invoke-static {v0, v8, p0}, Lwv3;->d(Lg70;Lkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 157
    .line 158
    .line 159
    move-result-object p0

    .line 160
    if-ne p0, v7, :cond_6

    .line 161
    .line 162
    :cond_5
    return-object v7

    .line 163
    :cond_6
    return-object p0
.end method

.method public static final i(Ljava/io/File;)I
    .locals 7

    .line 1
    new-instance v0, Ljava/io/FileInputStream;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Ljava/io/FileInputStream;-><init>(Ljava/io/File;)V

    .line 4
    .line 5
    .line 6
    invoke-virtual {v0}, Ljava/io/FileInputStream;->getChannel()Ljava/nio/channels/FileChannel;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    const/4 p0, 0x4

    .line 11
    :try_start_0
    invoke-static {p0}, Ljava/nio/ByteBuffer;->allocate(I)Ljava/nio/ByteBuffer;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    const-wide/16 v4, 0x4

    .line 16
    .line 17
    const/4 v6, 0x1

    .line 18
    const-wide/16 v2, 0x3c

    .line 19
    .line 20
    invoke-virtual/range {v1 .. v6}, Ljava/nio/channels/FileChannel;->tryLock(JJZ)Ljava/nio/channels/FileLock;

    .line 21
    .line 22
    .line 23
    const-wide/16 v2, 0x3c

    .line 24
    .line 25
    invoke-virtual {v1, v2, v3}, Ljava/nio/channels/FileChannel;->position(J)Ljava/nio/channels/FileChannel;

    .line 26
    .line 27
    .line 28
    invoke-virtual {v1, v0}, Ljava/nio/channels/FileChannel;->read(Ljava/nio/ByteBuffer;)I

    .line 29
    .line 30
    .line 31
    move-result v2

    .line 32
    if-ne v2, p0, :cond_0

    .line 33
    .line 34
    invoke-virtual {v0}, Ljava/nio/ByteBuffer;->rewind()Ljava/nio/Buffer;

    .line 35
    .line 36
    .line 37
    invoke-virtual {v0}, Ljava/nio/ByteBuffer;->getInt()I

    .line 38
    .line 39
    .line 40
    move-result p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 41
    invoke-interface {v1}, Ljava/io/Closeable;->close()V

    .line 42
    .line 43
    .line 44
    return p0

    .line 45
    :cond_0
    :try_start_1
    new-instance p0, Ljava/io/IOException;

    .line 46
    .line 47
    const-string v0, "Bad database header, unable to read 4 bytes at offset 60"

    .line 48
    .line 49
    invoke-direct {p0, v0}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    throw p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 53
    :catchall_0
    move-exception v0

    .line 54
    move-object p0, v0

    .line 55
    :try_start_2
    throw p0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 56
    :catchall_1
    move-exception v0

    .line 57
    invoke-static {v1, p0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 58
    .line 59
    .line 60
    throw v0
.end method


# virtual methods
.method public abstract a(Landroid/content/Context;Lzu0;Landroid/content/res/Resources;I)Landroid/graphics/Typeface;
.end method

.method public abstract b(Landroid/content/Context;[Lcv0;I)Landroid/graphics/Typeface;
.end method

.method public c(Landroid/content/Context;Ljava/util/List;I)Landroid/graphics/Typeface;
    .locals 0

    .line 1
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 2
    .line 3
    const-string p1, "createFromFontInfoWithFallback must only be called on API 29+"

    .line 4
    .line 5
    invoke-direct {p0, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    throw p0
.end method

.method public d(Landroid/content/Context;Landroid/content/res/Resources;ILjava/lang/String;I)Landroid/graphics/Typeface;
    .locals 0

    .line 1
    invoke-static {p1}, Lcz3;->c(Landroid/content/Context;)Ljava/io/File;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const/4 p1, 0x0

    .line 6
    if-nez p0, :cond_0

    .line 7
    .line 8
    return-object p1

    .line 9
    :cond_0
    :try_start_0
    invoke-static {p0, p2, p3}, Lcz3;->a(Ljava/io/File;Landroid/content/res/Resources;I)Z

    .line 10
    .line 11
    .line 12
    move-result p2

    .line 13
    if-eqz p2, :cond_1

    .line 14
    .line 15
    invoke-virtual {p0}, Ljava/io/File;->getPath()Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p2

    .line 19
    invoke-static {p2}, Landroid/graphics/Typeface;->createFromFile(Ljava/lang/String;)Landroid/graphics/Typeface;

    .line 20
    .line 21
    .line 22
    move-result-object p1
    :try_end_0
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 23
    goto :goto_0

    .line 24
    :catchall_0
    move-exception p1

    .line 25
    invoke-virtual {p0}, Ljava/io/File;->delete()Z

    .line 26
    .line 27
    .line 28
    throw p1

    .line 29
    :catch_0
    :cond_1
    :goto_0
    invoke-virtual {p0}, Ljava/io/File;->delete()Z

    .line 30
    .line 31
    .line 32
    return-object p1
.end method
