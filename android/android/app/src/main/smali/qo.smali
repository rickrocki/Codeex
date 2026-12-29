.class public final Lqo;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final m:J


# instance fields
.field public final a:Lbr;

.field public final b:Lbx2;

.field public final c:Ljava/util/Map;

.field public final d:Ljava/util/Map;

.field public final e:Laq2;

.field public final f:Lnq2;

.field public final g:Z

.field public final h:I

.field public final i:Ljava/lang/Object;

.field public j:Z

.field public k:Loo;

.field public final l:Lx5;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    sget-object v0, Lti0;->X:La24;

    .line 2
    .line 3
    const/4 v0, 0x2

    .line 4
    sget-object v1, Lwi0;->Z:Lwi0;

    .line 5
    .line 6
    invoke-static {v0, v1}, Lrz3;->f(ILwi0;)J

    .line 7
    .line 8
    .line 9
    move-result-wide v0

    .line 10
    sput-wide v0, Lqo;->m:J

    .line 11
    .line 12
    return-void
.end method

.method public constructor <init>(Lbr;Lbx2;Ljava/util/Map;Ljava/util/Map;Laq2;Lnq2;Z)V
    .locals 1

    .line 1
    const-string v0, "CXCP"

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 19
    .line 20
    .line 21
    iput-object p1, p0, Lqo;->a:Lbr;

    .line 22
    .line 23
    iput-object p2, p0, Lqo;->b:Lbx2;

    .line 24
    .line 25
    iput-object p3, p0, Lqo;->c:Ljava/util/Map;

    .line 26
    .line 27
    iput-object p4, p0, Lqo;->d:Ljava/util/Map;

    .line 28
    .line 29
    iput-object p5, p0, Lqo;->e:Laq2;

    .line 30
    .line 31
    iput-object p6, p0, Lqo;->f:Lnq2;

    .line 32
    .line 33
    iput-boolean p7, p0, Lqo;->g:Z

    .line 34
    .line 35
    sget-object p3, Lro;->a:Lwb;

    .line 36
    .line 37
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    sget-object p4, Lwb;->b:Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;

    .line 41
    .line 42
    invoke-virtual {p4, p3}, Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;->incrementAndGet(Ljava/lang/Object;)I

    .line 43
    .line 44
    .line 45
    move-result p3

    .line 46
    iput p3, p0, Lqo;->h:I

    .line 47
    .line 48
    new-instance p3, Ljava/lang/Object;

    .line 49
    .line 50
    invoke-direct {p3}, Ljava/lang/Object;-><init>()V

    .line 51
    .line 52
    .line 53
    iput-object p3, p0, Lqo;->i:Ljava/lang/Object;

    .line 54
    .line 55
    iget-object p3, p5, Laq2;->c0:Ljava/util/List;

    .line 56
    .line 57
    invoke-interface {p3}, Ljava/util/Collection;->isEmpty()Z

    .line 58
    .line 59
    .line 60
    move-result p4

    .line 61
    const/4 p5, 0x0

    .line 62
    if-nez p4, :cond_1

    .line 63
    .line 64
    invoke-static {p3}, Lp20;->y(Ljava/util/List;)Ljava/lang/Object;

    .line 65
    .line 66
    .line 67
    move-result-object p3

    .line 68
    check-cast p3, Lxp2;

    .line 69
    .line 70
    invoke-interface {p1}, Lbr;->getInputSurface()Landroid/view/Surface;

    .line 71
    .line 72
    .line 73
    move-result-object p1

    .line 74
    if-eqz p1, :cond_0

    .line 75
    .line 76
    :try_start_0
    iget p4, p3, Lxp2;->a:I

    .line 77
    .line 78
    iget p3, p3, Lxp2;->b:I

    .line 79
    .line 80
    new-instance p6, Lwp2;

    .line 81
    .line 82
    invoke-direct {p6, p3}, Lwp2;-><init>(I)V

    .line 83
    .line 84
    .line 85
    invoke-virtual {p2}, Lbx2;->a()Landroid/os/Handler;

    .line 86
    .line 87
    .line 88
    move-result-object p2

    .line 89
    invoke-static {p1, p4, p6, p2}, Lyj3;->a(Landroid/view/Surface;ILwp2;Landroid/os/Handler;)Lx5;

    .line 90
    .line 91
    .line 92
    move-result-object p5
    :try_end_0
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_0

    .line 93
    goto :goto_0

    .line 94
    :catch_0
    move-exception p1

    .line 95
    iget-object p2, p0, Lqo;->a:Lbr;

    .line 96
    .line 97
    new-instance p3, Ljava/lang/StringBuilder;

    .line 98
    .line 99
    const-string p4, "Failed to create ImageWriter for session "

    .line 100
    .line 101
    invoke-direct {p3, p4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 102
    .line 103
    .line 104
    invoke-virtual {p3, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 105
    .line 106
    .line 107
    const-string p2, "! Reprocessing will not be supported!"

    .line 108
    .line 109
    invoke-virtual {p3, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 110
    .line 111
    .line 112
    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 113
    .line 114
    .line 115
    move-result-object p2

    .line 116
    invoke-static {v0, p2, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 117
    .line 118
    .line 119
    :goto_0
    if-eqz p5, :cond_1

    .line 120
    .line 121
    iget-object p1, p0, Lqo;->a:Lbr;

    .line 122
    .line 123
    new-instance p2, Ljava/lang/StringBuilder;

    .line 124
    .line 125
    const-string p3, "Created ImageWriter "

    .line 126
    .line 127
    invoke-direct {p2, p3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 128
    .line 129
    .line 130
    invoke-virtual {p2, p5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 131
    .line 132
    .line 133
    const-string p3, " for session "

    .line 134
    .line 135
    invoke-virtual {p2, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 136
    .line 137
    .line 138
    invoke-virtual {p2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 139
    .line 140
    .line 141
    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 142
    .line 143
    .line 144
    move-result-object p1

    .line 145
    invoke-static {v0, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 146
    .line 147
    .line 148
    goto :goto_1

    .line 149
    :cond_0
    const-string p0, "inputSurface is required to create instance of imageWriter."

    .line 150
    .line 151
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 152
    .line 153
    .line 154
    throw p5

    .line 155
    :cond_1
    :goto_1
    iput-object p5, p0, Lqo;->l:Lx5;

    .line 156
    .line 157
    return-void
.end method


# virtual methods
.method public final a(Loo;)V
    .locals 5

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "Waiting for the last repeating request sequence: "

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
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    const-string v1, "CXCP"

    .line 16
    .line 17
    invoke-static {v1, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 18
    .line 19
    .line 20
    new-instance v0, Lpo;

    .line 21
    .line 22
    const/4 v2, 0x0

    .line 23
    const/4 v3, 0x0

    .line 24
    invoke-direct {v0, p1, v2, v3}, Lpo;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 25
    .line 26
    .line 27
    iget-object v2, p0, Lqo;->b:Lbx2;

    .line 28
    .line 29
    sget-wide v3, Lqo;->m:J

    .line 30
    .line 31
    invoke-virtual {v2, v3, v4, v0}, Lbx2;->b(JLkotlin/jvm/functions/Function1;)Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    check-cast v0, Ln13;

    .line 36
    .line 37
    if-nez v0, :cond_0

    .line 38
    .line 39
    new-instance v0, Ljava/lang/StringBuilder;

    .line 40
    .line 41
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 42
    .line 43
    .line 44
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    const-string p0, "#close: awaitStarted on last repeating request timed out, lastSingleRepeatingRequestSequence = "

    .line 48
    .line 49
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 50
    .line 51
    .line 52
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 53
    .line 54
    .line 55
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object p0

    .line 59
    invoke-static {v1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 60
    .line 61
    .line 62
    :cond_0
    return-void
.end method

.method public final b(ZLjava/util/List;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Lcg2;Ljava/util/ArrayList;)Loo;
    .locals 29

    move-object/from16 v1, p0

    .line 1
    invoke-virtual/range {p4 .. p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual/range {p5 .. p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    new-instance v13, Ljava/util/ArrayList;

    invoke-interface/range {p2 .. p2}, Ljava/util/List;->size()I

    move-result v0

    invoke-direct {v13, v0}, Ljava/util/ArrayList;-><init>(I)V

    .line 3
    new-instance v14, Ljava/util/ArrayList;

    invoke-interface/range {p2 .. p2}, Ljava/util/List;->size()I

    move-result v0

    invoke-direct {v14, v0}, Ljava/util/ArrayList;-><init>(I)V

    .line 4
    new-instance v15, Landroid/util/ArrayMap;

    invoke-direct {v15}, Landroid/util/ArrayMap;-><init>()V

    .line 5
    new-instance v2, Landroid/util/ArrayMap;

    invoke-direct {v2}, Landroid/util/ArrayMap;-><init>()V

    .line 6
    new-instance v8, Landroid/util/ArrayMap;

    invoke-direct {v8}, Landroid/util/ArrayMap;-><init>()V

    .line 7
    iget-object v0, v1, Lqo;->a:Lbr;

    .line 8
    const-string v3, "."

    const-string v4, "CXCP"

    iget-object v7, v1, Lqo;->e:Laq2;

    invoke-interface/range {p2 .. p2}, Ljava/util/Collection;->isEmpty()Z

    move-result v9

    const/16 v16, 0x0

    if-nez v9, :cond_38

    .line 9
    instance-of v0, v0, Lu4;

    const/16 v17, 0x1

    if-eqz v0, :cond_13

    .line 10
    invoke-interface/range {p2 .. p2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    move-result-object v0

    move-object/from16 v9, v16

    move-object v10, v9

    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    move-result v21

    if-eqz v21, :cond_13

    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v21

    move-object/from16 v11, v21

    check-cast v11, Lhd2;

    .line 11
    iget-object v12, v11, Lhd2;->a:Ljava/util/List;

    if-eqz v12, :cond_0

    .line 12
    invoke-interface {v12}, Ljava/util/Collection;->isEmpty()Z

    move-result v21

    if-nez v21, :cond_6

    .line 13
    :cond_0
    invoke-interface {v12}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    move-result-object v12

    :goto_1
    invoke-interface {v12}, Ljava/util/Iterator;->hasNext()Z

    move-result v21

    if-eqz v21, :cond_6

    invoke-interface {v12}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v21

    move-object/from16 v24, v0

    move-object/from16 v0, v21

    check-cast v0, Lbq2;

    .line 14
    iget v0, v0, Lbq2;->a:I

    .line 15
    iget-object v0, v7, Laq2;->e0:Ljava/util/ArrayList;

    if-eqz v0, :cond_1

    .line 16
    invoke-virtual {v0}, Ljava/util/ArrayList;->isEmpty()Z

    move-result v21

    if-eqz v21, :cond_1

    move-object/from16 v21, v12

    move-object/from16 v25, v13

    goto :goto_5

    :cond_1
    move-object/from16 v21, v12

    .line 17
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    move-result v12

    move-object/from16 v25, v13

    const/4 v13, 0x0

    :goto_2
    if-ge v13, v12, :cond_5

    invoke-virtual {v0, v13}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v26

    add-int/lit8 v13, v13, 0x1

    move-object/from16 v27, v0

    move-object/from16 v0, v26

    check-cast v0, Lzp2;

    move/from16 v26, v12

    .line 18
    iget-object v12, v0, Lzp2;->h:La12;

    iget-object v0, v0, Lzp2;->j:Lb12;

    move/from16 v28, v13

    if-nez v12, :cond_2

    const/4 v12, 0x0

    goto :goto_3

    .line 19
    :cond_2
    iget-wide v12, v12, La12;->a:J

    const-wide/16 v5, 0x1

    .line 20
    invoke-static {v12, v13, v5, v6}, La12;->a(JJ)Z

    move-result v12

    :goto_3
    if-nez v12, :cond_4

    if-nez v0, :cond_3

    const/4 v5, 0x0

    goto :goto_4

    .line 21
    :cond_3
    iget-wide v5, v0, Lb12;->a:J

    const-wide/16 v12, 0x0

    .line 22
    invoke-static {v5, v6, v12, v13}, Lb12;->a(JJ)Z

    move-result v5

    :goto_4
    if-nez v5, :cond_4

    if-eqz v0, :cond_4

    move/from16 v12, v26

    move-object/from16 v0, v27

    move/from16 v13, v28

    goto :goto_2

    :cond_4
    move/from16 v0, v17

    goto :goto_6

    :cond_5
    :goto_5
    move-object/from16 v12, v21

    move-object/from16 v0, v24

    move-object/from16 v13, v25

    goto :goto_1

    :cond_6
    move-object/from16 v24, v0

    move-object/from16 v25, v13

    const/4 v0, 0x0

    .line 23
    :goto_6
    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    move-result-object v0

    if-eqz v10, :cond_7

    .line 24
    invoke-virtual {v10, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    move-result v5

    if-nez v5, :cond_7

    .line 25
    new-instance v5, Ljava/lang/StringBuilder;

    const-string v6, "The previous high speed request and the current high speed request must both have a preview stream use case or hint. Previous request contains preview stream use case or hint: "

    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v5, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    const-string v6, ". Current request contains preview stream use case or hint: "

    invoke-virtual {v5, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v5, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v5

    .line 26
    invoke-static {v4, v5}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 27
    :cond_7
    iget-object v5, v11, Lhd2;->a:Ljava/util/List;

    if-eqz v5, :cond_8

    .line 28
    invoke-interface {v5}, Ljava/util/Collection;->isEmpty()Z

    move-result v6

    if-nez v6, :cond_e

    .line 29
    :cond_8
    invoke-interface {v5}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    move-result-object v5

    :goto_7
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    move-result v6

    if-eqz v6, :cond_e

    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v6

    check-cast v6, Lbq2;

    .line 30
    iget v6, v6, Lbq2;->a:I

    .line 31
    iget-object v6, v7, Laq2;->e0:Ljava/util/ArrayList;

    if-eqz v6, :cond_9

    .line 32
    invoke-virtual {v6}, Ljava/util/ArrayList;->isEmpty()Z

    move-result v10

    if-nez v10, :cond_d

    .line 33
    :cond_9
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    move-result v10

    const/4 v11, 0x0

    :goto_8
    if-ge v11, v10, :cond_d

    invoke-virtual {v6, v11}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v12

    add-int/lit8 v11, v11, 0x1

    check-cast v12, Lzp2;

    .line 34
    iget-object v13, v12, Lzp2;->h:La12;

    move-object/from16 v21, v5

    move-object/from16 v26, v6

    if-nez v13, :cond_a

    move v13, v10

    move/from16 v27, v11

    const/4 v5, 0x0

    goto :goto_9

    .line 35
    :cond_a
    iget-wide v5, v13, La12;->a:J

    move v13, v10

    move/from16 v27, v11

    const-wide/16 v10, 0x3

    .line 36
    invoke-static {v5, v6, v10, v11}, La12;->a(JJ)Z

    move-result v5

    :goto_9
    if-nez v5, :cond_c

    .line 37
    iget-object v5, v12, Lzp2;->j:Lb12;

    if-nez v5, :cond_b

    const/4 v5, 0x0

    goto :goto_a

    .line 38
    :cond_b
    iget-wide v5, v5, Lb12;->a:J

    const-wide/16 v10, 0x1

    .line 39
    invoke-static {v5, v6, v10, v11}, Lb12;->a(JJ)Z

    move-result v5

    :goto_a
    if-nez v5, :cond_c

    move v10, v13

    move-object/from16 v5, v21

    move-object/from16 v6, v26

    move/from16 v11, v27

    goto :goto_8

    :cond_c
    move/from16 v5, v17

    goto :goto_b

    :cond_d
    move-object/from16 v21, v5

    move-object/from16 v5, v21

    goto :goto_7

    :cond_e
    const/4 v5, 0x0

    .line 40
    :goto_b
    invoke-static {v5}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    move-result-object v5

    if-eqz v9, :cond_f

    .line 41
    invoke-virtual {v9, v5}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    move-result v6

    if-nez v6, :cond_f

    .line 42
    new-instance v6, Ljava/lang/StringBuilder;

    const-string v10, "The previous high speed request and the current high speed request do not have the same video stream use case. Previous request contains video stream use case: "

    invoke-direct {v6, v10}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v6, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    const-string v9, ". Current request contains video stream use case: "

    invoke-virtual {v6, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v6, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v6, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v6}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v6

    .line 43
    invoke-static {v4, v6}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 44
    :cond_f
    iget-object v6, v7, Laq2;->e0:Ljava/util/ArrayList;

    if-eqz v6, :cond_10

    .line 45
    invoke-virtual {v6}, Ljava/util/ArrayList;->isEmpty()Z

    move-result v9

    if-nez v9, :cond_12

    .line 46
    :cond_10
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    move-result v9

    const/4 v10, 0x0

    :cond_11
    if-ge v10, v9, :cond_12

    invoke-virtual {v6, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v11

    add-int/lit8 v10, v10, 0x1

    check-cast v11, Lzp2;

    .line 47
    invoke-virtual {v11}, Lzp2;->a()Z

    move-result v11

    if-nez v11, :cond_11

    .line 48
    iget-object v0, v7, Laq2;->e0:Ljava/util/ArrayList;

    .line 49
    new-instance v1, Ljava/lang/StringBuilder;

    const-string v2, "HIGH_SPEED CameraGraph must only contain Preview and/or Video streams. Configured outputs are "

    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    .line 50
    invoke-static {v4, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    return-object v16

    :cond_12
    move-object v10, v0

    move-object v9, v5

    move-object/from16 v0, v24

    move-object/from16 v13, v25

    goto/16 :goto_0

    :cond_13
    move-object/from16 v25, v13

    .line 51
    const-string v0, "Required value was null."

    invoke-interface/range {p2 .. p2}, Ljava/util/Collection;->isEmpty()Z

    move-result v3

    if-nez v3, :cond_37

    .line 52
    invoke-interface/range {p2 .. p2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    move-result-object v3

    :cond_14
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    move-result v4

    if-eqz v4, :cond_1b

    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v4

    check-cast v4, Lhd2;

    .line 53
    iget-object v5, v4, Lhd2;->a:Ljava/util/List;

    .line 54
    invoke-interface {v5}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    move-result-object v5

    const/4 v6, 0x0

    :cond_15
    :goto_c
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    move-result v7

    if-eqz v7, :cond_19

    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v7

    check-cast v7, Lbq2;

    .line 55
    iget v9, v7, Lbq2;->a:I

    .line 56
    invoke-virtual {v8, v7}, Landroid/util/ArrayMap;->containsKey(Ljava/lang/Object;)Z

    move-result v10

    if-nez v10, :cond_17

    .line 57
    iget-object v10, v1, Lqo;->c:Ljava/util/Map;

    invoke-interface {v10, v7}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v10

    check-cast v10, Landroid/view/Surface;

    if-eqz v10, :cond_15

    .line 58
    invoke-virtual {v15, v10, v7}, Landroid/util/ArrayMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 59
    invoke-virtual {v8, v7, v10}, Landroid/util/ArrayMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 60
    iget-object v6, v1, Lqo;->e:Laq2;

    invoke-virtual {v6, v9}, Laq2;->d(I)Lxv;

    move-result-object v6

    if-eqz v6, :cond_18

    .line 61
    iget-object v6, v6, Lxv;->b:Ljava/util/ArrayList;

    .line 62
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    move-result v7

    const/4 v9, 0x0

    :goto_d
    if-ge v9, v7, :cond_17

    invoke-virtual {v6, v9}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v10

    add-int/lit8 v9, v9, 0x1

    check-cast v10, Lzp2;

    .line 63
    iget-object v11, v1, Lqo;->d:Ljava/util/Map;

    .line 64
    iget v12, v10, Lzp2;->a:I

    .line 65
    new-instance v13, Lp02;

    invoke-direct {v13, v12}, Lp02;-><init>(I)V

    .line 66
    invoke-interface {v11, v13}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v11

    if-eqz v11, :cond_16

    check-cast v11, Landroid/view/Surface;

    .line 67
    iget v10, v10, Lzp2;->a:I

    .line 68
    new-instance v12, Lp02;

    invoke-direct {v12, v10}, Lp02;-><init>(I)V

    .line 69
    invoke-virtual {v2, v11, v12}, Landroid/util/ArrayMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    goto :goto_d

    .line 70
    :cond_16
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    return-object v16

    :cond_17
    move/from16 v6, v17

    goto :goto_c

    .line 71
    :cond_18
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    return-object v16

    :cond_19
    if-nez v6, :cond_1a

    .line 72
    const-string v0, "CXCP"

    .line 73
    new-instance v1, Ljava/lang/StringBuilder;

    const-string v2, "  Failed to bind any surfaces for "

    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v1, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    const-string v2, "!"

    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v1

    .line 74
    invoke-static {v0, v1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    return-object v16

    :cond_1a
    if-nez v6, :cond_14

    .line 75
    const-string v0, "Check failed."

    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    return-object v16

    .line 76
    :cond_1b
    invoke-interface/range {p2 .. p2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    move-result-object v13

    :goto_e
    invoke-interface {v13}, Ljava/util/Iterator;->hasNext()Z

    move-result v0

    if-eqz v0, :cond_35

    invoke-interface {v13}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v0

    move-object v10, v0

    check-cast v10, Lhd2;

    .line 77
    const-string v0, "CXCP"

    .line 78
    new-instance v3, Ljava/lang/StringBuilder;

    const-string v4, "Building CaptureRequest for "

    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v3, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v3

    .line 79
    invoke-static {v0, v3}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 80
    iget-object v0, v10, Lhd2;->e:Lwd2;

    if-eqz v0, :cond_1c

    .line 81
    iget v0, v0, Lwd2;->a:I

    goto :goto_f

    :cond_1c
    move/from16 v0, v17

    .line 82
    :goto_f
    const-string v3, "!"

    const-string v4, "CXCP"

    iget-object v5, v1, Lqo;->a:Lbr;

    iget-object v6, v10, Lhd2;->f:Lff1;

    if-eqz v6, :cond_1e

    .line 83
    iget-object v7, v6, Lff1;->b:Lsx0;

    .line 84
    const-class v9, Landroid/hardware/camera2/TotalCaptureResult;

    invoke-interface {v7, v9}, Le23;->c(Ljava/lang/Class;)Ljava/lang/Object;

    move-result-object v7

    .line 85
    check-cast v7, Landroid/hardware/camera2/TotalCaptureResult;

    if-eqz v7, :cond_1d

    .line 86
    invoke-interface {v5}, Lbr;->V()Lzr;

    move-result-object v5

    invoke-interface {v5, v7}, Lzr;->D(Landroid/hardware/camera2/TotalCaptureResult;)Landroid/hardware/camera2/CaptureRequest$Builder;

    move-result-object v5

    goto :goto_10

    .line 87
    :cond_1d
    iget-object v0, v6, Lff1;->b:Lsx0;

    .line 88
    const-string v1, "Failed to unwrap FrameInfo "

    const-string v2, " as TotalCaptureResult"

    .line 89
    invoke-static {v0, v2, v1}, Lp42;->d(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/String;)V

    return-object v16

    .line 90
    :cond_1e
    invoke-interface {v5}, Lbr;->V()Lzr;

    move-result-object v5

    invoke-interface {v5, v0}, Lzr;->T(I)Landroid/hardware/camera2/CaptureRequest$Builder;

    move-result-object v5

    :goto_10
    if-nez v5, :cond_20

    if-eqz v6, :cond_1f

    .line 91
    iget-object v0, v6, Lff1;->b:Lsx0;

    .line 92
    new-instance v5, Ljava/lang/StringBuilder;

    const-string v6, "Failed to create a ReprocessingCaptureRequest.Builder from "

    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v5, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    .line 93
    invoke-static {v4, v0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    goto :goto_11

    .line 94
    :cond_1f
    invoke-static {v0}, Lwd2;->b(I)Ljava/lang/String;

    move-result-object v0

    new-instance v5, Ljava/lang/StringBuilder;

    const-string v6, "Failed to create a CaptureRequest.Builder from "

    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v5, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v5, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    .line 95
    invoke-static {v4, v0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    :goto_11
    move-object/from16 v5, v16

    :cond_20
    if-eqz v5, :cond_36

    .line 96
    sget-object v0, Lzt;->b:Lds1;

    move-object/from16 v7, p5

    .line 97
    invoke-interface {v7, v0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v3

    move-object/from16 v4, p3

    if-nez v3, :cond_21

    .line 98
    invoke-interface {v4, v0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v3

    .line 99
    :cond_21
    invoke-virtual {v5, v3}, Landroid/hardware/camera2/CaptureRequest$Builder;->setTag(Ljava/lang/Object;)V

    .line 100
    iget-object v0, v10, Lhd2;->a:Ljava/util/List;

    .line 101
    invoke-interface {v0}, Ljava/util/Collection;->size()I

    move-result v0

    const/4 v3, 0x0

    const/4 v6, 0x0

    :goto_12
    if-ge v3, v0, :cond_23

    .line 102
    iget-object v9, v10, Lhd2;->a:Ljava/util/List;

    .line 103
    invoke-interface {v9, v3}, Ljava/util/List;->get(I)Ljava/lang/Object;

    move-result-object v9

    invoke-virtual {v8, v9}, Landroid/util/ArrayMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v9

    check-cast v9, Landroid/view/Surface;

    if-eqz v9, :cond_22

    .line 104
    invoke-virtual {v5, v9}, Landroid/hardware/camera2/CaptureRequest$Builder;->addTarget(Landroid/view/Surface;)V

    move/from16 v6, v17

    :cond_22
    add-int/lit8 v3, v3, 0x1

    goto :goto_12

    :cond_23
    if-eqz v6, :cond_34

    .line 105
    iget-object v0, v10, Lhd2;->f:Lff1;

    if-eqz v0, :cond_27

    .line 106
    iget-object v3, v1, Lqo;->l:Lx5;

    if-nez v3, :cond_24

    .line 107
    const-string v0, "CXCP"

    .line 108
    const-string v1, "Failed to queue request to ImageWriter - No ImageWriter available!"

    .line 109
    invoke-static {v0, v1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    goto/16 :goto_1f

    .line 110
    :cond_24
    iget-object v3, v0, Lff1;->a:Lr5;

    .line 111
    iget-object v6, v1, Lqo;->i:Ljava/lang/Object;

    monitor-enter v6

    .line 112
    :try_start_0
    iget-boolean v0, v1, Lqo;->j:Z

    if-eqz v0, :cond_25

    .line 113
    const-string v0, "CXCP"

    .line 114
    iget-object v2, v1, Lqo;->l:Lx5;

    .line 115
    new-instance v4, Ljava/lang/StringBuilder;

    invoke-direct {v4}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v4, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    const-string v1, " disconnected. "

    invoke-virtual {v4, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    const-string v1, " can\'t be queued to "

    invoke-virtual {v4, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v1

    .line 116
    invoke-static {v0, v1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 117
    monitor-exit v6

    goto/16 :goto_1f

    :cond_25
    monitor-exit v6

    .line 118
    const-string v0, "CXCP"

    .line 119
    iget-object v6, v1, Lqo;->l:Lx5;

    .line 120
    new-instance v9, Ljava/lang/StringBuilder;

    const-string v11, "Queuing image "

    invoke-direct {v9, v11}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v9, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    const-string v11, " for reprocessing to ImageWriter "

    invoke-virtual {v9, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v9, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v9}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v6

    .line 121
    invoke-static {v0, v6}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 122
    iget-object v6, v1, Lqo;->l:Lx5;

    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 123
    const-string v9, "CXCP"

    const-string v0, "Failed to unwrap image wrapper "

    .line 124
    :try_start_1
    const-class v11, Landroid/media/Image;

    invoke-virtual {v3, v11}, Lr5;->c(Ljava/lang/Class;)Ljava/lang/Object;

    move-result-object v11

    .line 125
    check-cast v11, Landroid/media/Image;

    if-nez v11, :cond_26

    .line 126
    new-instance v2, Ljava/lang/StringBuilder;

    invoke-direct {v2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    .line 127
    invoke-static {v9, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    goto :goto_13

    .line 128
    :cond_26
    iget-object v0, v6, Lx5;->W:Landroid/media/ImageWriter;

    invoke-virtual {v0, v11}, Landroid/media/ImageWriter;->queueInputImage(Landroid/media/Image;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 129
    iget-object v0, v10, Lhd2;->b:Ljava/util/Map;

    .line 130
    invoke-static {v5, v0}, Llw3;->d(Landroid/hardware/camera2/CaptureRequest$Builder;Ljava/util/Map;)V

    goto/16 :goto_15

    :catchall_0
    move-exception v0

    .line 131
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    move-result-object v0

    .line 132
    new-instance v2, Ljava/lang/StringBuilder;

    const-string v4, "Failed to queue image to "

    invoke-direct {v2, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v2, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    const-string v4, " due to error "

    invoke-virtual {v2, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v0, ". Ignoring failure and closing "

    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    .line 133
    invoke-static {v9, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 134
    invoke-virtual {v3}, Lr5;->close()V

    .line 135
    :goto_13
    const-string v0, "CXCP"

    .line 136
    iget-object v1, v1, Lqo;->l:Lx5;

    .line 137
    new-instance v2, Ljava/lang/StringBuilder;

    const-string v4, "Failed to queue image "

    invoke-direct {v2, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    const-string v3, " for reprocessing to ImageWriter "

    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v1

    .line 138
    invoke-static {v0, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    goto/16 :goto_1f

    :catchall_1
    move-exception v0

    .line 139
    monitor-exit v6

    throw v0

    .line 140
    :cond_27
    invoke-static {v5, v4}, Llw3;->d(Landroid/hardware/camera2/CaptureRequest$Builder;Ljava/util/Map;)V

    move-object/from16 v6, p4

    .line 141
    invoke-static {v5, v6}, Llw3;->d(Landroid/hardware/camera2/CaptureRequest$Builder;Ljava/util/Map;)V

    .line 142
    iget-object v0, v10, Lhd2;->b:Ljava/util/Map;

    .line 143
    invoke-static {v5, v0}, Llw3;->d(Landroid/hardware/camera2/CaptureRequest$Builder;Ljava/util/Map;)V

    .line 144
    new-instance v0, Ljava/util/LinkedHashMap;

    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 145
    invoke-interface {v7}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    move-result-object v3

    invoke-interface {v3}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    move-result-object v3

    :cond_28
    :goto_14
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    move-result v9

    if-eqz v9, :cond_2a

    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v9

    check-cast v9, Ljava/util/Map$Entry;

    .line 146
    invoke-interface {v9}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    move-result-object v11

    .line 147
    instance-of v12, v11, Landroid/hardware/camera2/CaptureRequest$Key;

    if-eqz v12, :cond_29

    sget-object v12, Lur;->h:Ltr;

    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 148
    sget-object v12, Ltr;->b:Ljava/util/Set;

    .line 149
    invoke-interface {v12, v11}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    move-result v12

    if-eqz v12, :cond_29

    .line 150
    invoke-interface {v4, v11}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    move-result v12

    if-nez v12, :cond_28

    .line 151
    invoke-interface {v6, v11}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    move-result v12

    if-nez v12, :cond_28

    .line 152
    iget-object v12, v10, Lhd2;->b:Ljava/util/Map;

    .line 153
    invoke-interface {v12, v11}, Ljava/util/Map;->containsKey(Ljava/lang/Object;)Z

    move-result v11

    if-nez v11, :cond_28

    .line 154
    :cond_29
    invoke-interface {v9}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    move-result-object v11

    invoke-interface {v9}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    move-result-object v9

    invoke-virtual {v0, v11, v9}, Ljava/util/AbstractMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    goto :goto_14

    .line 155
    :cond_2a
    invoke-static {v5, v0}, Llw3;->d(Landroid/hardware/camera2/CaptureRequest$Builder;Ljava/util/Map;)V

    .line 156
    :goto_15
    sget-object v0, Lro;->c:Lxb;

    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 157
    sget-object v3, Lxb;->b:Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;

    invoke-virtual {v3, v0}, Ljava/util/concurrent/atomic/AtomicLongFieldUpdater;->incrementAndGet(Ljava/lang/Object;)J

    move-result-wide v11

    .line 158
    invoke-virtual {v5}, Landroid/hardware/camera2/CaptureRequest$Builder;->build()Landroid/hardware/camera2/CaptureRequest;

    move-result-object v0

    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 159
    iget-object v3, v1, Lqo;->a:Lbr;

    instance-of v5, v3, Lu4;

    if-eqz v5, :cond_33

    .line 160
    check-cast v3, Lu4;

    .line 161
    const-string v5, "Failed to createHighSpeedRequestList from "

    iget-object v9, v3, Lt4;->W:Lv4;

    move-object/from16 v21, v2

    const-string v2, "CXCP"

    .line 162
    :try_start_2
    const-string v24, "CXCP#createHighSpeedRequestList"
    :try_end_2
    .catch Ljava/lang/IllegalStateException; {:try_start_2 .. :try_end_2} :catch_2
    .catch Ljava/lang/IllegalArgumentException; {:try_start_2 .. :try_end_2} :catch_1
    .catch Ljava/lang/UnsupportedOperationException; {:try_start_2 .. :try_end_2} :catch_0

    .line 163
    :try_start_3
    invoke-static/range {v24 .. v24}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 164
    iget-object v3, v3, Lu4;->a0:Landroid/hardware/camera2/CameraConstrainedHighSpeedCaptureSession;

    .line 165
    invoke-virtual {v3, v0}, Landroid/hardware/camera2/CameraConstrainedHighSpeedCaptureSession;->createHighSpeedRequestList(Landroid/hardware/camera2/CaptureRequest;)Ljava/util/List;

    move-result-object v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 166
    :try_start_4
    invoke-static {}, Landroid/os/Trace;->endSection()V

    goto :goto_17

    :catchall_2
    move-exception v0

    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 167
    throw v0
    :try_end_4
    .catch Ljava/lang/IllegalStateException; {:try_start_4 .. :try_end_4} :catch_2
    .catch Ljava/lang/IllegalArgumentException; {:try_start_4 .. :try_end_4} :catch_1
    .catch Ljava/lang/UnsupportedOperationException; {:try_start_4 .. :try_end_4} :catch_0

    .line 168
    :catch_0
    new-instance v0, Ljava/lang/StringBuilder;

    invoke-direct {v0, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v0, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    const-string v3, " because the output surface was not available."

    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    .line 169
    invoke-static {v2, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    goto :goto_16

    .line 170
    :catch_1
    new-instance v0, Ljava/lang/StringBuilder;

    invoke-direct {v0, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v0, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    const-string v3, " because the output surface was destroyed before calling createHighSpeedRequestList."

    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    .line 171
    invoke-static {v2, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    goto :goto_16

    .line 172
    :catch_2
    new-instance v0, Ljava/lang/StringBuilder;

    const-string v3, "Failed to createHighSpeedRequestList. "

    invoke-direct {v0, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    invoke-virtual {v0, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    const-string v3, " may be closed."

    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    .line 173
    invoke-static {v2, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    :goto_16
    move-object/from16 v0, v16

    :goto_17
    if-eqz v0, :cond_36

    .line 174
    iget-object v2, v10, Lhd2;->a:Ljava/util/List;

    if-eqz v2, :cond_2b

    .line 175
    invoke-interface {v2}, Ljava/util/Collection;->isEmpty()Z

    move-result v3

    if-nez v3, :cond_32

    .line 176
    :cond_2b
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    move-result-object v2

    :goto_18
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    move-result v3

    if-eqz v3, :cond_32

    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v3

    check-cast v3, Lbq2;

    .line 177
    iget v3, v3, Lbq2;->a:I

    .line 178
    iget-object v3, v1, Lqo;->e:Laq2;

    .line 179
    iget-object v3, v3, Laq2;->e0:Ljava/util/ArrayList;

    if-eqz v3, :cond_2c

    .line 180
    invoke-virtual {v3}, Ljava/util/ArrayList;->isEmpty()Z

    move-result v5

    if-nez v5, :cond_31

    .line 181
    :cond_2c
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    move-result v5

    const/4 v9, 0x0

    :goto_19
    if-ge v9, v5, :cond_31

    invoke-virtual {v3, v9}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    move-result-object v24

    add-int/lit8 v9, v9, 0x1

    move-object/from16 p2, v2

    move-object/from16 v2, v24

    check-cast v2, Lzp2;

    move-object/from16 v24, v3

    .line 182
    iget-object v3, v2, Lzp2;->h:La12;

    if-nez v3, :cond_2d

    move/from16 v26, v5

    const/4 v3, 0x0

    goto :goto_1a

    .line 183
    :cond_2d
    iget-wide v3, v3, La12;->a:J

    move/from16 v26, v5

    const-wide/16 v5, 0x3

    .line 184
    invoke-static {v3, v4, v5, v6}, La12;->a(JJ)Z

    move-result v3

    :goto_1a
    if-nez v3, :cond_2f

    .line 185
    iget-object v2, v2, Lzp2;->j:Lb12;

    if-nez v2, :cond_2e

    const/4 v2, 0x0

    goto :goto_1b

    .line 186
    :cond_2e
    iget-wide v2, v2, Lb12;->a:J

    const-wide/16 v5, 0x1

    .line 187
    invoke-static {v2, v3, v5, v6}, Lb12;->a(JJ)Z

    move-result v2

    :goto_1b
    if-nez v2, :cond_2f

    move-object/from16 v2, p2

    move-object/from16 v3, v24

    move/from16 v5, v26

    goto :goto_19

    .line 188
    :cond_2f
    invoke-interface {v0}, Ljava/util/Collection;->size()I

    move-result v2

    const/4 v3, 0x0

    :goto_1c
    if-ge v3, v2, :cond_30

    move v4, v2

    .line 189
    new-instance v2, Lbq;

    .line 190
    iget-object v9, v1, Lqo;->a:Lbr;

    .line 191
    invoke-interface {v0, v3}, Ljava/util/List;->get(I)Ljava/lang/Object;

    move-result-object v22

    check-cast v22, Landroid/hardware/camera2/CaptureRequest;

    move/from16 v18, v4

    move-object/from16 v19, v13

    move-object/from16 v20, v15

    move-object/from16 v4, v22

    move-object/from16 v5, p3

    move-object/from16 v6, p4

    move v13, v3

    move-object v3, v9

    move/from16 v9, p1

    .line 192
    invoke-direct/range {v2 .. v12}, Lbq;-><init>(Lbr;Landroid/hardware/camera2/CaptureRequest;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Landroid/util/ArrayMap;ZLhd2;J)V

    .line 193
    invoke-interface {v0, v13}, Ljava/util/List;->get(I)Ljava/lang/Object;

    move-result-object v3

    invoke-virtual {v14, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    move-object/from16 v3, v25

    .line 194
    invoke-virtual {v3, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    add-int/lit8 v2, v13, 0x1

    move-object/from16 v7, p5

    move-object/from16 v13, v19

    move-object/from16 v15, v20

    move v3, v2

    move/from16 v2, v18

    goto :goto_1c

    :cond_30
    move-object/from16 v20, v15

    :goto_1d
    move-object/from16 v15, v20

    move-object/from16 v2, v21

    goto/16 :goto_e

    :cond_31
    move-object/from16 p2, v2

    move-object/from16 v19, v13

    move-object/from16 v20, v15

    move-object/from16 v3, v25

    move-object/from16 v2, p2

    move-object/from16 v7, p5

    move-object/from16 v25, v3

    move-object/from16 v13, v19

    move-object/from16 v15, v20

    goto/16 :goto_18

    :cond_32
    move-object/from16 v19, v13

    move-object/from16 v20, v15

    move-object/from16 v3, v25

    const/4 v15, 0x0

    .line 195
    new-instance v2, Lbq;

    move-object/from16 v25, v3

    .line 196
    iget-object v3, v1, Lqo;->a:Lbr;

    .line 197
    invoke-interface {v0, v15}, Ljava/util/List;->get(I)Ljava/lang/Object;

    move-result-object v4

    check-cast v4, Landroid/hardware/camera2/CaptureRequest;

    move/from16 v9, p1

    move-object/from16 v5, p3

    move-object/from16 v6, p4

    move-object/from16 v7, p5

    move-object/from16 v13, v25

    .line 198
    invoke-direct/range {v2 .. v12}, Lbq;-><init>(Lbr;Landroid/hardware/camera2/CaptureRequest;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Landroid/util/ArrayMap;ZLhd2;J)V

    .line 199
    invoke-interface {v0, v15}, Ljava/util/List;->get(I)Ljava/lang/Object;

    move-result-object v0

    invoke-virtual {v14, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 200
    invoke-virtual {v13, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    :goto_1e
    move-object/from16 v13, v19

    goto :goto_1d

    :cond_33
    move-object/from16 v21, v2

    move-object/from16 v19, v13

    move-object/from16 v20, v15

    move-object/from16 v13, v25

    .line 201
    new-instance v2, Lbq;

    move/from16 v9, p1

    move-object/from16 v5, p3

    move-object/from16 v6, p4

    move-object/from16 v7, p5

    move-object v4, v0

    .line 202
    invoke-direct/range {v2 .. v12}, Lbq;-><init>(Lbr;Landroid/hardware/camera2/CaptureRequest;Ljava/util/Map;Ljava/util/Map;Ljava/util/Map;Landroid/util/ArrayMap;ZLhd2;J)V

    .line 203
    invoke-virtual {v14, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 204
    invoke-virtual {v13, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    goto :goto_1e

    .line 205
    :cond_34
    const-string v0, "Check failed."

    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    return-object v16

    :cond_35
    move-object/from16 v21, v2

    move-object/from16 v20, v15

    move-object/from16 v13, v25

    .line 206
    new-instance v0, Loo;

    .line 207
    iget-object v2, v1, Lqo;->a:Lbr;

    invoke-interface {v2}, Lbr;->V()Lzr;

    move-result-object v2

    invoke-interface {v2}, Lzr;->z()Ljava/lang/String;

    move-result-object v2

    .line 208
    iget-object v9, v1, Lqo;->e:Laq2;

    .line 209
    iget-object v10, v1, Lqo;->f:Lnq2;

    move-object/from16 v6, p6

    move-object/from16 v5, p7

    move-object v1, v2

    move-object v4, v13

    move-object v3, v14

    move-object/from16 v7, v20

    move-object/from16 v8, v21

    move/from16 v2, p1

    .line 210
    invoke-direct/range {v0 .. v10}, Loo;-><init>(Ljava/lang/String;ZLjava/util/ArrayList;Ljava/util/ArrayList;Ljava/util/ArrayList;Lcg2;Landroid/util/ArrayMap;Landroid/util/ArrayMap;Laq2;Lnq2;)V

    move-object/from16 v16, v0

    :cond_36
    :goto_1f
    return-object v16

    .line 211
    :cond_37
    const-string v0, "build(...) should never be called with an empty request list!"

    .line 212
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    return-object v16

    .line 213
    :cond_38
    const-string v0, "build(...) should never be called with an empty request list!"

    .line 214
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    return-object v16
.end method

.method public final c()V
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 7
    .line 8
    .line 9
    const-string v1, "#disconnect"

    .line 10
    .line 11
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 12
    .line 13
    .line 14
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    :try_start_0
    invoke-static {v0}, Landroid/os/Trace;->beginSection(Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    iget-object v0, p0, Lqo;->i:Ljava/lang/Object;

    .line 22
    .line 23
    monitor-enter v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 24
    :try_start_1
    iget-boolean v1, p0, Lqo;->j:Z

    .line 25
    .line 26
    if-nez v1, :cond_2

    .line 27
    .line 28
    const/4 v1, 0x1

    .line 29
    iput-boolean v1, p0, Lqo;->j:Z

    .line 30
    .line 31
    iget-object v1, p0, Lqo;->l:Lx5;

    .line 32
    .line 33
    if-eqz v1, :cond_0

    .line 34
    .line 35
    invoke-static {v1}, Lc70;->t(Ljava/lang/Object;)V

    .line 36
    .line 37
    .line 38
    :cond_0
    iget-object v1, p0, Lqo;->a:Lbr;

    .line 39
    .line 40
    invoke-interface {v1}, Lbr;->getInputSurface()Landroid/view/Surface;

    .line 41
    .line 42
    .line 43
    move-result-object v1

    .line 44
    if-eqz v1, :cond_1

    .line 45
    .line 46
    invoke-virtual {v1}, Landroid/view/Surface;->release()V

    .line 47
    .line 48
    .line 49
    :cond_1
    iget-object v1, p0, Lqo;->k:Loo;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 50
    .line 51
    goto :goto_0

    .line 52
    :cond_2
    const/4 v1, 0x0

    .line 53
    :goto_0
    :try_start_2
    monitor-exit v0

    .line 54
    iget-boolean v0, p0, Lqo;->g:Z

    .line 55
    .line 56
    if-eqz v0, :cond_3

    .line 57
    .line 58
    if-eqz v1, :cond_3

    .line 59
    .line 60
    invoke-virtual {p0, v1}, Lqo;->a(Loo;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 61
    .line 62
    .line 63
    :cond_3
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 64
    .line 65
    .line 66
    return-void

    .line 67
    :catchall_0
    move-exception p0

    .line 68
    :try_start_3
    monitor-exit v0

    .line 69
    throw p0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 70
    :catchall_1
    move-exception p0

    .line 71
    invoke-static {}, Landroid/os/Trace;->endSection()V

    .line 72
    .line 73
    .line 74
    throw p0
.end method

.method public final d(Loo;)Ljava/lang/Integer;
    .locals 4

    .line 1
    iget-object v0, p0, Lqo;->i:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-boolean v1, p0, Lqo;->j:Z

    .line 5
    .line 6
    if-eqz v1, :cond_0

    .line 7
    .line 8
    const-string v1, "CXCP"

    .line 9
    .line 10
    new-instance v2, Ljava/lang/StringBuilder;

    .line 11
    .line 12
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 13
    .line 14
    .line 15
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    const-string p0, " disconnected. "

    .line 19
    .line 20
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    invoke-virtual {v2, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    const-string p0, " won\'t be submitted"

    .line 27
    .line 28
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    invoke-static {v1, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 36
    .line 37
    .line 38
    monitor-exit v0

    .line 39
    const/4 p0, 0x0

    .line 40
    return-object p0

    .line 41
    :cond_0
    :try_start_1
    iget-object v1, p1, Loo;->c:Ljava/util/ArrayList;

    .line 42
    .line 43
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 44
    .line 45
    .line 46
    move-result v1

    .line 47
    const/4 v2, 0x1

    .line 48
    if-ne v1, v2, :cond_3

    .line 49
    .line 50
    iget-object v1, p0, Lqo;->a:Lbr;

    .line 51
    .line 52
    instance-of v2, v1, Lu4;

    .line 53
    .line 54
    if-nez v2, :cond_3

    .line 55
    .line 56
    iget-boolean v2, p1, Loo;->b:Z

    .line 57
    .line 58
    const/4 v3, 0x0

    .line 59
    if-eqz v2, :cond_2

    .line 60
    .line 61
    iget-boolean v2, p0, Lqo;->g:Z

    .line 62
    .line 63
    if-eqz v2, :cond_1

    .line 64
    .line 65
    iput-object p1, p0, Lqo;->k:Loo;

    .line 66
    .line 67
    :cond_1
    iget-object p0, p1, Loo;->c:Ljava/util/ArrayList;

    .line 68
    .line 69
    invoke-virtual {p0, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 70
    .line 71
    .line 72
    move-result-object p0

    .line 73
    check-cast p0, Landroid/hardware/camera2/CaptureRequest;

    .line 74
    .line 75
    invoke-interface {v1, p0, p1}, Lbr;->A0(Landroid/hardware/camera2/CaptureRequest;Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;)Ljava/lang/Integer;

    .line 76
    .line 77
    .line 78
    move-result-object p0

    .line 79
    goto :goto_0

    .line 80
    :cond_2
    iget-object p0, p1, Loo;->c:Ljava/util/ArrayList;

    .line 81
    .line 82
    invoke-virtual {p0, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 83
    .line 84
    .line 85
    move-result-object p0

    .line 86
    check-cast p0, Landroid/hardware/camera2/CaptureRequest;

    .line 87
    .line 88
    invoke-interface {v1, p0, p1}, Lbr;->C(Landroid/hardware/camera2/CaptureRequest;Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;)Ljava/lang/Integer;

    .line 89
    .line 90
    .line 91
    move-result-object p0

    .line 92
    goto :goto_0

    .line 93
    :cond_3
    iget-boolean v1, p1, Loo;->b:Z

    .line 94
    .line 95
    iget-object p0, p0, Lqo;->a:Lbr;

    .line 96
    .line 97
    iget-object v2, p1, Loo;->c:Ljava/util/ArrayList;

    .line 98
    .line 99
    if-eqz v1, :cond_4

    .line 100
    .line 101
    invoke-interface {p0, v2, p1}, Lbr;->w0(Ljava/util/ArrayList;Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;)Ljava/lang/Integer;

    .line 102
    .line 103
    .line 104
    move-result-object p0

    .line 105
    goto :goto_0

    .line 106
    :cond_4
    invoke-interface {p0, v2, p1}, Lbr;->D0(Ljava/util/ArrayList;Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;)Ljava/lang/Integer;

    .line 107
    .line 108
    .line 109
    move-result-object p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 110
    :goto_0
    monitor-exit v0

    .line 111
    return-object p0

    .line 112
    :catchall_0
    move-exception p0

    .line 113
    monitor-exit v0

    .line 114
    throw p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 1

    .line 1
    iget p0, p0, Lqo;->h:I

    .line 2
    .line 3
    const-string v0, "Camera2CaptureSequenceProcessor-"

    .line 4
    .line 5
    invoke-static {p0, v0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method
