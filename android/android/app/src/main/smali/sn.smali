.class public final Lsn;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/AutoCloseable;


# instance fields
.field public final W:Ln60;

.field public final X:Ljava/util/concurrent/CopyOnWriteArrayList;


# direct methods
.method public constructor <init>(Lpe;Ljava/lang/String;)V
    .locals 8

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p1, Lpe;->X:Ljava/lang/Object;

    .line 5
    .line 6
    check-cast v0, Lbx2;

    .line 7
    .line 8
    iget-object v0, v0, Lbx2;->d:Li70;

    .line 9
    .line 10
    iget-object v1, p1, Lpe;->Y:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast v1, Lzg1;

    .line 13
    .line 14
    new-instance v2, Lir2;

    .line 15
    .line 16
    invoke-direct {v2, v1}, Lbh1;-><init>(Lzg1;)V

    .line 17
    .line 18
    .line 19
    invoke-static {v0, v2}, Lqy3;->e(Le70;Lg70;)Lg70;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    invoke-static {v0}, Lyy3;->a(Lg70;)Ln60;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    iput-object v0, p0, Lsn;->W:Ln60;

    .line 28
    .line 29
    new-instance v1, Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 30
    .line 31
    invoke-direct {v1}, Ljava/util/concurrent/CopyOnWriteArrayList;-><init>()V

    .line 32
    .line 33
    .line 34
    iput-object v1, p0, Lsn;->X:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 35
    .line 36
    new-instance v2, Lon;

    .line 37
    .line 38
    const/4 v7, 0x0

    .line 39
    const/4 v6, 0x0

    .line 40
    move-object v5, p0

    .line 41
    move-object v3, p1

    .line 42
    move-object v4, p2

    .line 43
    invoke-direct/range {v2 .. v7}, Lon;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 44
    .line 45
    .line 46
    const/4 p0, 0x3

    .line 47
    invoke-static {v0, v6, v6, v2, p0}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 48
    .line 49
    .line 50
    return-void
.end method


# virtual methods
.method public final close()V
    .locals 1

    .line 1
    iget-object p0, p0, Lsn;->W:Ln60;

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    invoke-static {p0, v0}, Lyy3;->b(Lp70;Ljava/util/concurrent/CancellationException;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public final d(JLs60;Lad0;)Ljava/lang/Object;
    .locals 16

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p3

    .line 4
    .line 5
    instance-of v2, v1, Lpn;

    .line 6
    .line 7
    if-eqz v2, :cond_0

    .line 8
    .line 9
    move-object v2, v1

    .line 10
    check-cast v2, Lpn;

    .line 11
    .line 12
    iget v3, v2, Lpn;->Z:I

    .line 13
    .line 14
    const/high16 v4, -0x80000000

    .line 15
    .line 16
    and-int v5, v3, v4

    .line 17
    .line 18
    if-eqz v5, :cond_0

    .line 19
    .line 20
    sub-int/2addr v3, v4

    .line 21
    iput v3, v2, Lpn;->Z:I

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    new-instance v2, Lpn;

    .line 25
    .line 26
    invoke-direct {v2, v0, v1}, Lpn;-><init>(Lsn;Ls60;)V

    .line 27
    .line 28
    .line 29
    :goto_0
    iget-object v1, v2, Lpn;->X:Ljava/lang/Object;

    .line 30
    .line 31
    iget v3, v2, Lpn;->Z:I

    .line 32
    .line 33
    iget-object v0, v0, Lsn;->X:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 34
    .line 35
    const/4 v4, 0x1

    .line 36
    const/4 v5, 0x0

    .line 37
    if-eqz v3, :cond_2

    .line 38
    .line 39
    if-ne v3, v4, :cond_1

    .line 40
    .line 41
    iget-object v2, v2, Lpn;->W:Lp30;

    .line 42
    .line 43
    invoke-static {v1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 44
    .line 45
    .line 46
    goto :goto_1

    .line 47
    :cond_1
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 48
    .line 49
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    return-object v5

    .line 53
    :cond_2
    invoke-static {v1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 54
    .line 55
    .line 56
    new-instance v1, Lp30;

    .line 57
    .line 58
    invoke-direct {v1}, Lp30;-><init>()V

    .line 59
    .line 60
    .line 61
    invoke-virtual {v0, v1}, Ljava/util/concurrent/CopyOnWriteArrayList;->add(Ljava/lang/Object;)Z

    .line 62
    .line 63
    .line 64
    new-instance v7, Lkj2;

    .line 65
    .line 66
    invoke-interface {v2}, Lq60;->getContext()Lg70;

    .line 67
    .line 68
    .line 69
    move-result-object v3

    .line 70
    invoke-direct {v7, v3}, Lkj2;-><init>(Lg70;)V

    .line 71
    .line 72
    .line 73
    invoke-virtual {v1}, Loh1;->G()Lpe;

    .line 74
    .line 75
    .line 76
    move-result-object v3

    .line 77
    new-instance v6, Lqn;

    .line 78
    .line 79
    const/4 v8, 0x2

    .line 80
    const/4 v14, 0x0

    .line 81
    invoke-direct {v6, v8, v5, v14}, Lqn;-><init>(ILq60;B)V

    .line 82
    .line 83
    .line 84
    invoke-virtual {v7, v3, v6}, Lkj2;->f(Lpe;Lkotlin/jvm/functions/Function2;)V

    .line 85
    .line 86
    .line 87
    move-object/from16 v3, p4

    .line 88
    .line 89
    check-cast v3, Loh1;

    .line 90
    .line 91
    invoke-virtual {v3}, Loh1;->F()Ltl0;

    .line 92
    .line 93
    .line 94
    move-result-object v3

    .line 95
    new-instance v6, Lrn;

    .line 96
    .line 97
    invoke-direct {v6, v4, v5, v14}, Lrn;-><init>(ILq60;B)V

    .line 98
    .line 99
    .line 100
    invoke-virtual {v7, v3, v6}, Lkj2;->g(Ltl0;Lkotlin/jvm/functions/Function1;)V

    .line 101
    .line 102
    .line 103
    new-instance v12, Lrn;

    .line 104
    .line 105
    invoke-direct {v12, v4, v5, v4}, Lrn;-><init>(ILq60;B)V

    .line 106
    .line 107
    .line 108
    invoke-static/range {p1 .. p2}, Lhz3;->e(J)J

    .line 109
    .line 110
    .line 111
    move-result-wide v5

    .line 112
    new-instance v8, Lmz1;

    .line 113
    .line 114
    invoke-direct {v8, v5, v6}, Lmz1;-><init>(J)V

    .line 115
    .line 116
    .line 117
    sget-object v9, Llz1;->W:Llz1;

    .line 118
    .line 119
    const/4 v3, 0x3

    .line 120
    invoke-static {v3, v9}, Lc03;->c(ILjava/lang/Object;)V

    .line 121
    .line 122
    .line 123
    new-instance v6, Lij2;

    .line 124
    .line 125
    sget-object v11, Lri3;->e:Lou0;

    .line 126
    .line 127
    sget-object v10, Llj2;->W:Llj2;

    .line 128
    .line 129
    const/4 v13, 0x0

    .line 130
    invoke-direct/range {v6 .. v13}, Lij2;-><init>(Lkj2;Ljava/lang/Object;Lkotlin/jvm/functions/Function3;Lkotlin/jvm/functions/Function3;Ljava/lang/Object;Lht2;Ldl;)V

    .line 131
    .line 132
    .line 133
    invoke-virtual {v7, v6, v14}, Lkj2;->h(Lij2;Z)V

    .line 134
    .line 135
    .line 136
    iput-object v1, v2, Lpn;->W:Lp30;

    .line 137
    .line 138
    iput v4, v2, Lpn;->Z:I

    .line 139
    .line 140
    invoke-static {v7, v2}, Lkj2;->c(Lkj2;Ls60;)Ljava/lang/Object;

    .line 141
    .line 142
    .line 143
    move-result-object v2

    .line 144
    sget-object v3, Lq70;->W:Lq70;

    .line 145
    .line 146
    if-ne v2, v3, :cond_3

    .line 147
    .line 148
    return-object v3

    .line 149
    :cond_3
    move-object v15, v2

    .line 150
    move-object v2, v1

    .line 151
    move-object v1, v15

    .line 152
    :goto_1
    check-cast v1, Ljava/lang/Boolean;

    .line 153
    .line 154
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 155
    .line 156
    .line 157
    invoke-virtual {v0, v2}, Ljava/util/concurrent/CopyOnWriteArrayList;->remove(Ljava/lang/Object;)Z

    .line 158
    .line 159
    .line 160
    return-object v1
.end method
