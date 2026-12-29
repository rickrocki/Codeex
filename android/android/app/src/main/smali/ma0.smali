.class public final Lma0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lr90;


# instance fields
.field public final a:Lnr0;

.field public final b:Lp70;

.field public final c:Leo2;

.field public final d:Lju1;

.field public e:I

.field public f:Lgo2;

.field public final g:Lna0;

.field public final h:Lpe;

.field public final i:Lxt2;

.field public final j:Lxt2;

.field public final k:Lpe;


# direct methods
.method public constructor <init>(Lnr0;Ljava/util/List;La24;Lp70;)V
    .locals 3

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lma0;->a:Lnr0;

    .line 5
    .line 6
    iput-object p4, p0, Lma0;->b:Lp70;

    .line 7
    .line 8
    new-instance p1, Ljn;

    .line 9
    .line 10
    const/4 p3, 0x0

    .line 11
    const/4 v0, 0x1

    .line 12
    invoke-direct {p1, p0, p3, v0}, Ljn;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 13
    .line 14
    .line 15
    new-instance v1, Leo2;

    .line 16
    .line 17
    const/16 v2, 0x18

    .line 18
    .line 19
    invoke-direct {v1, p1, v2}, Leo2;-><init>(Ljava/lang/Object;B)V

    .line 20
    .line 21
    .line 22
    iput-object v1, p0, Lma0;->c:Leo2;

    .line 23
    .line 24
    new-instance p1, Lju1;

    .line 25
    .line 26
    invoke-direct {p1}, Lju1;-><init>()V

    .line 27
    .line 28
    .line 29
    iput-object p1, p0, Lma0;->d:Lju1;

    .line 30
    .line 31
    new-instance p1, Lna0;

    .line 32
    .line 33
    invoke-direct {p1}, Lna0;-><init>()V

    .line 34
    .line 35
    .line 36
    iput-object p1, p0, Lma0;->g:Lna0;

    .line 37
    .line 38
    new-instance p1, Lpe;

    .line 39
    .line 40
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 41
    .line 42
    .line 43
    iput-object p0, p1, Lpe;->Z:Ljava/lang/Object;

    .line 44
    .line 45
    new-instance v1, Lju1;

    .line 46
    .line 47
    invoke-direct {v1}, Lju1;-><init>()V

    .line 48
    .line 49
    .line 50
    iput-object v1, p1, Lpe;->W:Ljava/lang/Object;

    .line 51
    .line 52
    new-instance v1, Lp30;

    .line 53
    .line 54
    invoke-direct {v1}, Lp30;-><init>()V

    .line 55
    .line 56
    .line 57
    iput-object v1, p1, Lpe;->X:Ljava/lang/Object;

    .line 58
    .line 59
    invoke-static {p2}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 60
    .line 61
    .line 62
    move-result-object p2

    .line 63
    iput-object p2, p1, Lpe;->Y:Ljava/lang/Object;

    .line 64
    .line 65
    iput-object p1, p0, Lma0;->h:Lpe;

    .line 66
    .line 67
    new-instance p1, Ls90;

    .line 68
    .line 69
    const/4 p2, 0x0

    .line 70
    invoke-direct {p1, p0, p2}, Ls90;-><init>(Lma0;B)V

    .line 71
    .line 72
    .line 73
    new-instance p2, Lxt2;

    .line 74
    .line 75
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 76
    .line 77
    .line 78
    iput-object p2, p0, Lma0;->i:Lxt2;

    .line 79
    .line 80
    new-instance p1, Ls90;

    .line 81
    .line 82
    invoke-direct {p1, p0, v0}, Ls90;-><init>(Lma0;B)V

    .line 83
    .line 84
    .line 85
    new-instance p2, Lxt2;

    .line 86
    .line 87
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 88
    .line 89
    .line 90
    iput-object p2, p0, Lma0;->j:Lxt2;

    .line 91
    .line 92
    new-instance p1, Lpe;

    .line 93
    .line 94
    new-instance p2, Lj;

    .line 95
    .line 96
    const/16 v0, 0xa

    .line 97
    .line 98
    invoke-direct {p2, p0, v0}, Lj;-><init>(Ljava/lang/Object;B)V

    .line 99
    .line 100
    .line 101
    new-instance v1, Ld30;

    .line 102
    .line 103
    const/4 v2, 0x5

    .line 104
    invoke-direct {v1, v2}, Ld30;-><init>(B)V

    .line 105
    .line 106
    .line 107
    new-instance v2, Lmn;

    .line 108
    .line 109
    invoke-direct {v2, p0, p3, v0}, Lmn;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 110
    .line 111
    .line 112
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 113
    .line 114
    .line 115
    iput-object p4, p1, Lpe;->W:Ljava/lang/Object;

    .line 116
    .line 117
    iput-object v2, p1, Lpe;->X:Ljava/lang/Object;

    .line 118
    .line 119
    const v0, 0x7fffffff

    .line 120
    .line 121
    .line 122
    const/4 v2, 0x6

    .line 123
    invoke-static {v0, p3, p3, v2}, Lsq2;->a(ILyk;Lkotlin/jvm/functions/Function1;I)Lkl;

    .line 124
    .line 125
    .line 126
    move-result-object p3

    .line 127
    iput-object p3, p1, Lpe;->Y:Ljava/lang/Object;

    .line 128
    .line 129
    new-instance p3, Lnu0;

    .line 130
    .line 131
    const/4 v0, 0x4

    .line 132
    invoke-direct {p3, v0}, Lnu0;-><init>(B)V

    .line 133
    .line 134
    .line 135
    iput-object p3, p1, Lpe;->Z:Ljava/lang/Object;

    .line 136
    .line 137
    invoke-interface {p4}, Lp70;->f()Lg70;

    .line 138
    .line 139
    .line 140
    move-result-object p3

    .line 141
    sget-object p4, La24;->Z:La24;

    .line 142
    .line 143
    invoke-interface {p3, p4}, Lg70;->J(Lf70;)Le70;

    .line 144
    .line 145
    .line 146
    move-result-object p3

    .line 147
    check-cast p3, Lzg1;

    .line 148
    .line 149
    if-eqz p3, :cond_0

    .line 150
    .line 151
    new-instance p4, Lzk1;

    .line 152
    .line 153
    const/4 v0, 0x2

    .line 154
    invoke-direct {p4, p2, p1, v1, v0}, Lzk1;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 155
    .line 156
    .line 157
    invoke-interface {p3, p4}, Lzg1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;

    .line 158
    .line 159
    .line 160
    :cond_0
    iput-object p1, p0, Lma0;->k:Lpe;

    .line 161
    .line 162
    return-void
.end method


# virtual methods
.method public final a(Lkotlin/jvm/functions/Function2;Lht2;)Ljava/lang/Object;
    .locals 4

    .line 1
    invoke-interface {p2}, Lq60;->getContext()Lg70;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    sget-object v1, Lhw1;->i0:Lhw1;

    .line 6
    .line 7
    invoke-interface {v0, v1}, Lg70;->J(Lf70;)Le70;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    check-cast v0, Lg23;

    .line 12
    .line 13
    if-eqz v0, :cond_0

    .line 14
    .line 15
    invoke-virtual {v0, p0}, Lg23;->a(Lma0;)V

    .line 16
    .line 17
    .line 18
    :cond_0
    new-instance v1, Lg23;

    .line 19
    .line 20
    invoke-direct {v1, v0, p0}, Lg23;-><init>(Lg23;Lma0;)V

    .line 21
    .line 22
    .line 23
    new-instance v0, Lon;

    .line 24
    .line 25
    const/4 v2, 0x0

    .line 26
    const/4 v3, 0x4

    .line 27
    invoke-direct {v0, p0, p1, v2, v3}, Lon;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 28
    .line 29
    .line 30
    invoke-static {v1, v0, p2}, Lwv3;->d(Lg70;Lkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    return-object p0
.end method

.method public final b(Ls60;)Ljava/lang/Object;
    .locals 4

    .line 1
    instance-of v0, p1, Laa0;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p1

    .line 6
    check-cast v0, Laa0;

    .line 7
    .line 8
    iget v1, v0, Laa0;->Z:I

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
    iput v1, v0, Laa0;->Z:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Laa0;

    .line 21
    .line 22
    invoke-direct {v0, p0, p1}, Laa0;-><init>(Lma0;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p1, v0, Laa0;->X:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Laa0;->Z:I

    .line 28
    .line 29
    const/4 v2, 0x1

    .line 30
    const/4 v3, 0x0

    .line 31
    if-eqz v1, :cond_2

    .line 32
    .line 33
    if-ne v1, v2, :cond_1

    .line 34
    .line 35
    iget-object v0, v0, Laa0;->W:Lju1;

    .line 36
    .line 37
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 38
    .line 39
    .line 40
    goto :goto_1

    .line 41
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 42
    .line 43
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 44
    .line 45
    .line 46
    return-object v3

    .line 47
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 48
    .line 49
    .line 50
    iget-object p1, p0, Lma0;->d:Lju1;

    .line 51
    .line 52
    iput-object p1, v0, Laa0;->W:Lju1;

    .line 53
    .line 54
    iput v2, v0, Laa0;->Z:I

    .line 55
    .line 56
    invoke-virtual {p1, v0}, Lju1;->a(Lq60;)Ljava/lang/Object;

    .line 57
    .line 58
    .line 59
    move-result-object v0

    .line 60
    sget-object v1, Lq70;->W:Lq70;

    .line 61
    .line 62
    if-ne v0, v1, :cond_3

    .line 63
    .line 64
    return-object v1

    .line 65
    :cond_3
    move-object v0, p1

    .line 66
    :goto_1
    :try_start_0
    iget p1, p0, Lma0;->e:I

    .line 67
    .line 68
    add-int/lit8 p1, p1, -0x1

    .line 69
    .line 70
    iput p1, p0, Lma0;->e:I

    .line 71
    .line 72
    if-nez p1, :cond_5

    .line 73
    .line 74
    iget-object p1, p0, Lma0;->f:Lgo2;

    .line 75
    .line 76
    if-eqz p1, :cond_4

    .line 77
    .line 78
    invoke-virtual {p1, v3}, Loh1;->e(Ljava/util/concurrent/CancellationException;)V

    .line 79
    .line 80
    .line 81
    :cond_4
    iput-object v3, p0, Lma0;->f:Lgo2;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 82
    .line 83
    :cond_5
    invoke-interface {v0, v3}, Lhu1;->b(Ljava/lang/Object;)V

    .line 84
    .line 85
    .line 86
    sget-object p0, Ln13;->a:Ln13;

    .line 87
    .line 88
    return-object p0

    .line 89
    :catchall_0
    move-exception p0

    .line 90
    invoke-interface {v0, v3}, Lhu1;->b(Ljava/lang/Object;)V

    .line 91
    .line 92
    .line 93
    throw p0
.end method

.method public final c()Lan2;
    .locals 0

    .line 1
    iget-object p0, p0, Lma0;->j:Lxt2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lan2;

    .line 8
    .line 9
    return-object p0
.end method

.method public final d(Lvr1;Ls60;)Ljava/lang/Object;
    .locals 6

    .line 1
    instance-of v0, p2, Lba0;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Lba0;

    .line 7
    .line 8
    iget v1, v0, Lba0;->Z:I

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
    iput v1, v0, Lba0;->Z:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lba0;

    .line 21
    .line 22
    invoke-direct {v0, p0, p2}, Lba0;-><init>(Lma0;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p2, v0, Lba0;->X:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lba0;->Z:I

    .line 28
    .line 29
    const/4 v2, 0x0

    .line 30
    const/4 v3, 0x1

    .line 31
    if-eqz v1, :cond_2

    .line 32
    .line 33
    if-ne v1, v3, :cond_1

    .line 34
    .line 35
    iget-object p0, v0, Lba0;->W:Lp30;

    .line 36
    .line 37
    :try_start_0
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 38
    .line 39
    .line 40
    goto :goto_2

    .line 41
    :catchall_0
    move-exception p1

    .line 42
    goto :goto_1

    .line 43
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 44
    .line 45
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    return-object v2

    .line 49
    :cond_2
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 50
    .line 51
    .line 52
    iget-object p2, p1, Lvr1;->b:Lp30;

    .line 53
    .line 54
    :try_start_1
    iget-object v1, p1, Lvr1;->d:Lg70;

    .line 55
    .line 56
    invoke-interface {v0}, Lq60;->getContext()Lg70;

    .line 57
    .line 58
    .line 59
    move-result-object v4

    .line 60
    invoke-interface {v1, v4}, Lg70;->E(Lg70;)Lg70;

    .line 61
    .line 62
    .line 63
    move-result-object v1

    .line 64
    new-instance v4, Lwy;

    .line 65
    .line 66
    invoke-direct {v4, p0, p1, v2, v3}, Lwy;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 67
    .line 68
    .line 69
    iput-object p2, v0, Lba0;->W:Lp30;

    .line 70
    .line 71
    iput v3, v0, Lba0;->Z:I

    .line 72
    .line 73
    invoke-static {v1, v4, v0}, Lwv3;->d(Lg70;Lkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 74
    .line 75
    .line 76
    move-result-object p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 77
    sget-object p1, Lq70;->W:Lq70;

    .line 78
    .line 79
    if-ne p0, p1, :cond_3

    .line 80
    .line 81
    return-object p1

    .line 82
    :cond_3
    move-object v5, p2

    .line 83
    move-object p2, p0

    .line 84
    move-object p0, v5

    .line 85
    goto :goto_2

    .line 86
    :catchall_1
    move-exception p1

    .line 87
    move-object p0, p2

    .line 88
    :goto_1
    new-instance p2, Lye2;

    .line 89
    .line 90
    invoke-direct {p2, p1}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 91
    .line 92
    .line 93
    :goto_2
    invoke-static {p2}, Lze2;->a(Ljava/lang/Object;)Ljava/lang/Throwable;

    .line 94
    .line 95
    .line 96
    move-result-object p1

    .line 97
    if-nez p1, :cond_4

    .line 98
    .line 99
    invoke-virtual {p0, p2}, Loh1;->T(Ljava/lang/Object;)Z

    .line 100
    .line 101
    .line 102
    goto :goto_3

    .line 103
    :cond_4
    invoke-virtual {p0, p1}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 104
    .line 105
    .line 106
    :goto_3
    sget-object p0, Ln13;->a:Ln13;

    .line 107
    .line 108
    return-object p0
.end method

.method public final e(Ls60;)Ljava/lang/Object;
    .locals 4

    .line 1
    instance-of v0, p1, Lca0;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p1

    .line 6
    check-cast v0, Lca0;

    .line 7
    .line 8
    iget v1, v0, Lca0;->Z:I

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
    iput v1, v0, Lca0;->Z:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lca0;

    .line 21
    .line 22
    invoke-direct {v0, p0, p1}, Lca0;-><init>(Lma0;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p1, v0, Lca0;->X:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lca0;->Z:I

    .line 28
    .line 29
    const/4 v2, 0x1

    .line 30
    const/4 v3, 0x0

    .line 31
    if-eqz v1, :cond_2

    .line 32
    .line 33
    if-ne v1, v2, :cond_1

    .line 34
    .line 35
    iget-object v0, v0, Lca0;->W:Lju1;

    .line 36
    .line 37
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 38
    .line 39
    .line 40
    goto :goto_1

    .line 41
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 42
    .line 43
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 44
    .line 45
    .line 46
    return-object v3

    .line 47
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 48
    .line 49
    .line 50
    iget-object p1, p0, Lma0;->d:Lju1;

    .line 51
    .line 52
    iput-object p1, v0, Lca0;->W:Lju1;

    .line 53
    .line 54
    iput v2, v0, Lca0;->Z:I

    .line 55
    .line 56
    invoke-virtual {p1, v0}, Lju1;->a(Lq60;)Ljava/lang/Object;

    .line 57
    .line 58
    .line 59
    move-result-object v0

    .line 60
    sget-object v1, Lq70;->W:Lq70;

    .line 61
    .line 62
    if-ne v0, v1, :cond_3

    .line 63
    .line 64
    return-object v1

    .line 65
    :cond_3
    move-object v0, p1

    .line 66
    :goto_1
    :try_start_0
    iget p1, p0, Lma0;->e:I

    .line 67
    .line 68
    add-int/2addr p1, v2

    .line 69
    iput p1, p0, Lma0;->e:I

    .line 70
    .line 71
    if-ne p1, v2, :cond_4

    .line 72
    .line 73
    iget-object p1, p0, Lma0;->b:Lp70;

    .line 74
    .line 75
    new-instance v1, Lda0;

    .line 76
    .line 77
    const/4 v2, 0x0

    .line 78
    invoke-direct {v1, p0, v3, v2}, Lda0;-><init>(Lma0;Lq60;B)V

    .line 79
    .line 80
    .line 81
    const/4 v2, 0x3

    .line 82
    invoke-static {p1, v3, v3, v1, v2}, Lwv3;->c(Lp70;Lm;Ls70;Lkotlin/jvm/functions/Function2;I)Lgo2;

    .line 83
    .line 84
    .line 85
    move-result-object p1

    .line 86
    iput-object p1, p0, Lma0;->f:Lgo2;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 87
    .line 88
    :cond_4
    invoke-interface {v0, v3}, Lhu1;->b(Ljava/lang/Object;)V

    .line 89
    .line 90
    .line 91
    sget-object p0, Ln13;->a:Ln13;

    .line 92
    .line 93
    return-object p0

    .line 94
    :catchall_0
    move-exception p0

    .line 95
    invoke-interface {v0, v3}, Lhu1;->b(Ljava/lang/Object;)V

    .line 96
    .line 97
    .line 98
    throw p0
.end method

.method public final f(Ls60;)Ljava/lang/Object;
    .locals 6

    .line 1
    instance-of v0, p1, Lea0;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p1

    .line 6
    check-cast v0, Lea0;

    .line 7
    .line 8
    iget v1, v0, Lea0;->Z:I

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
    iput v1, v0, Lea0;->Z:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lea0;

    .line 21
    .line 22
    invoke-direct {v0, p0, p1}, Lea0;-><init>(Lma0;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p1, v0, Lea0;->X:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lea0;->Z:I

    .line 28
    .line 29
    const/4 v2, 0x2

    .line 30
    const/4 v3, 0x1

    .line 31
    sget-object v4, Lq70;->W:Lq70;

    .line 32
    .line 33
    if-eqz v1, :cond_3

    .line 34
    .line 35
    if-eq v1, v3, :cond_2

    .line 36
    .line 37
    if-ne v1, v2, :cond_1

    .line 38
    .line 39
    iget v0, v0, Lea0;->W:I

    .line 40
    .line 41
    :try_start_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 42
    .line 43
    .line 44
    goto :goto_2

    .line 45
    :catchall_0
    move-exception p1

    .line 46
    goto :goto_3

    .line 47
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 48
    .line 49
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    const/4 p0, 0x0

    .line 53
    return-object p0

    .line 54
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 55
    .line 56
    .line 57
    goto :goto_1

    .line 58
    :cond_3
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 59
    .line 60
    .line 61
    invoke-virtual {p0}, Lma0;->c()Lan2;

    .line 62
    .line 63
    .line 64
    move-result-object p1

    .line 65
    iput v3, v0, Lea0;->Z:I

    .line 66
    .line 67
    invoke-virtual {p1}, Lan2;->a()Ljava/lang/Integer;

    .line 68
    .line 69
    .line 70
    move-result-object p1

    .line 71
    if-eq p1, v4, :cond_4

    .line 72
    .line 73
    :goto_1
    check-cast p1, Ljava/lang/Number;

    .line 74
    .line 75
    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    .line 76
    .line 77
    .line 78
    move-result p1

    .line 79
    :try_start_1
    iget-object v1, p0, Lma0;->h:Lpe;

    .line 80
    .line 81
    iput p1, v0, Lea0;->W:I

    .line 82
    .line 83
    iput v2, v0, Lea0;->Z:I

    .line 84
    .line 85
    invoke-virtual {v1, v0}, Lpe;->q(Ls60;)Ljava/lang/Object;

    .line 86
    .line 87
    .line 88
    move-result-object p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 89
    if-ne p0, v4, :cond_5

    .line 90
    .line 91
    :cond_4
    return-object v4

    .line 92
    :cond_5
    :goto_2
    sget-object p0, Ln13;->a:Ln13;

    .line 93
    .line 94
    return-object p0

    .line 95
    :catchall_1
    move-exception v0

    .line 96
    move-object v5, v0

    .line 97
    move v0, p1

    .line 98
    move-object p1, v5

    .line 99
    :goto_3
    new-instance v1, Lxa2;

    .line 100
    .line 101
    invoke-direct {v1, v0, p1}, Lxa2;-><init>(ILjava/lang/Throwable;)V

    .line 102
    .line 103
    .line 104
    iget-object p0, p0, Lma0;->g:Lna0;

    .line 105
    .line 106
    invoke-virtual {p0, v1}, Lna0;->b(Lpo2;)V

    .line 107
    .line 108
    .line 109
    throw p1
.end method

.method public final g(ZLq60;)Ljava/lang/Object;
    .locals 9

    .line 1
    instance-of v0, p2, Lfa0;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Lfa0;

    .line 7
    .line 8
    iget v1, v0, Lfa0;->a0:I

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
    iput v1, v0, Lfa0;->a0:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lfa0;

    .line 21
    .line 22
    invoke-direct {v0, p0, p2}, Lfa0;-><init>(Lma0;Lq60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p2, v0, Lfa0;->Y:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lfa0;->a0:I

    .line 28
    .line 29
    iget-object v2, p0, Lma0;->g:Lna0;

    .line 30
    .line 31
    const/4 v3, 0x3

    .line 32
    const/4 v4, 0x2

    .line 33
    const/4 v5, 0x1

    .line 34
    const/4 v6, 0x0

    .line 35
    sget-object v7, Lq70;->W:Lq70;

    .line 36
    .line 37
    if-eqz v1, :cond_4

    .line 38
    .line 39
    if-eq v1, v5, :cond_3

    .line 40
    .line 41
    if-eq v1, v4, :cond_2

    .line 42
    .line 43
    if-ne v1, v3, :cond_1

    .line 44
    .line 45
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 46
    .line 47
    .line 48
    goto/16 :goto_4

    .line 49
    .line 50
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 51
    .line 52
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 53
    .line 54
    .line 55
    return-object v6

    .line 56
    :cond_2
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 57
    .line 58
    .line 59
    goto :goto_3

    .line 60
    :cond_3
    iget-boolean p1, v0, Lfa0;->W:Z

    .line 61
    .line 62
    iget-object v1, v0, Lfa0;->X:Lpo2;

    .line 63
    .line 64
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 65
    .line 66
    .line 67
    goto :goto_1

    .line 68
    :cond_4
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 69
    .line 70
    .line 71
    invoke-virtual {v2}, Lna0;->a()Lpo2;

    .line 72
    .line 73
    .line 74
    move-result-object v1

    .line 75
    instance-of p2, v1, Lh13;

    .line 76
    .line 77
    if-nez p2, :cond_b

    .line 78
    .line 79
    invoke-virtual {p0}, Lma0;->c()Lan2;

    .line 80
    .line 81
    .line 82
    move-result-object p2

    .line 83
    iput-object v1, v0, Lfa0;->X:Lpo2;

    .line 84
    .line 85
    iput-boolean p1, v0, Lfa0;->W:Z

    .line 86
    .line 87
    iput v5, v0, Lfa0;->a0:I

    .line 88
    .line 89
    invoke-virtual {p2}, Lan2;->a()Ljava/lang/Integer;

    .line 90
    .line 91
    .line 92
    move-result-object p2

    .line 93
    if-eq p2, v7, :cond_8

    .line 94
    .line 95
    :goto_1
    check-cast p2, Ljava/lang/Number;

    .line 96
    .line 97
    invoke-virtual {p2}, Ljava/lang/Number;->intValue()I

    .line 98
    .line 99
    .line 100
    move-result p2

    .line 101
    instance-of v5, v1, Ll90;

    .line 102
    .line 103
    if-eqz v5, :cond_5

    .line 104
    .line 105
    move-object v8, v1

    .line 106
    check-cast v8, Ll90;

    .line 107
    .line 108
    iget v8, v8, Lpo2;->a:I

    .line 109
    .line 110
    goto :goto_2

    .line 111
    :cond_5
    const/4 v8, -0x1

    .line 112
    :goto_2
    if-eqz v5, :cond_6

    .line 113
    .line 114
    if-ne p2, v8, :cond_6

    .line 115
    .line 116
    return-object v1

    .line 117
    :cond_6
    const/4 p2, 0x0

    .line 118
    if-eqz p1, :cond_7

    .line 119
    .line 120
    invoke-virtual {p0}, Lma0;->c()Lan2;

    .line 121
    .line 122
    .line 123
    move-result-object p1

    .line 124
    new-instance v1, Lga0;

    .line 125
    .line 126
    invoke-direct {v1, p0, v6, p2}, Lga0;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 127
    .line 128
    .line 129
    iput-object v6, v0, Lfa0;->X:Lpo2;

    .line 130
    .line 131
    iput v4, v0, Lfa0;->a0:I

    .line 132
    .line 133
    invoke-virtual {p1, v1, v0}, Lan2;->b(Lkotlin/jvm/functions/Function1;Lq60;)Ljava/lang/Object;

    .line 134
    .line 135
    .line 136
    move-result-object p2

    .line 137
    if-eq p2, v7, :cond_8

    .line 138
    .line 139
    :goto_3
    check-cast p2, Li12;

    .line 140
    .line 141
    goto :goto_5

    .line 142
    :cond_7
    invoke-virtual {p0}, Lma0;->c()Lan2;

    .line 143
    .line 144
    .line 145
    move-result-object p1

    .line 146
    new-instance v1, Lha0;

    .line 147
    .line 148
    invoke-direct {v1, p0, v8, v6, p2}, Lha0;-><init>(Lma0;ILq60;B)V

    .line 149
    .line 150
    .line 151
    iput-object v6, v0, Lfa0;->X:Lpo2;

    .line 152
    .line 153
    iput v3, v0, Lfa0;->a0:I

    .line 154
    .line 155
    invoke-virtual {p1, v1, v0}, Lan2;->c(Lkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 156
    .line 157
    .line 158
    move-result-object p2

    .line 159
    if-ne p2, v7, :cond_9

    .line 160
    .line 161
    :cond_8
    return-object v7

    .line 162
    :cond_9
    :goto_4
    check-cast p2, Li12;

    .line 163
    .line 164
    :goto_5
    iget-object p0, p2, Li12;->W:Ljava/lang/Object;

    .line 165
    .line 166
    check-cast p0, Lpo2;

    .line 167
    .line 168
    iget-object p1, p2, Li12;->X:Ljava/lang/Object;

    .line 169
    .line 170
    check-cast p1, Ljava/lang/Boolean;

    .line 171
    .line 172
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 173
    .line 174
    .line 175
    move-result p1

    .line 176
    if-eqz p1, :cond_a

    .line 177
    .line 178
    invoke-virtual {v2, p0}, Lna0;->b(Lpo2;)V

    .line 179
    .line 180
    .line 181
    :cond_a
    return-object p0

    .line 182
    :cond_b
    const-string p0, "This is a bug in DataStore. Please file a bug at: https://issuetracker.google.com/issues/new?component=907884&template=1466542"

    .line 183
    .line 184
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 185
    .line 186
    .line 187
    return-object v6
.end method

.method public final getData()Lit0;
    .locals 0

    .line 1
    iget-object p0, p0, Lma0;->c:Leo2;

    .line 2
    .line 3
    return-object p0
.end method

.method public final h(ZLs60;)Ljava/lang/Object;
    .locals 9

    .line 1
    instance-of v0, p2, Lia0;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Lia0;

    .line 7
    .line 8
    iget v1, v0, Lia0;->d0:I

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
    iput v1, v0, Lia0;->d0:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lia0;

    .line 21
    .line 22
    invoke-direct {v0, p0, p2}, Lia0;-><init>(Lma0;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p2, v0, Lia0;->b0:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lia0;->d0:I

    .line 28
    .line 29
    const/4 v2, 0x1

    .line 30
    const/4 v3, 0x3

    .line 31
    const/4 v4, 0x0

    .line 32
    const/4 v5, 0x0

    .line 33
    sget-object v6, Lq70;->W:Lq70;

    .line 34
    .line 35
    packed-switch v1, :pswitch_data_0

    .line 36
    .line 37
    .line 38
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 39
    .line 40
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 41
    .line 42
    .line 43
    return-object v5

    .line 44
    :pswitch_0
    iget-object p0, v0, Lia0;->Z:Ljava/io/Serializable;

    .line 45
    .line 46
    check-cast p0, Lnc2;

    .line 47
    .line 48
    iget-object p1, v0, Lia0;->Y:Lpc2;

    .line 49
    .line 50
    iget-object v0, v0, Lia0;->X:Ljava/lang/Object;

    .line 51
    .line 52
    check-cast v0, Lu70;

    .line 53
    .line 54
    :try_start_0
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 55
    .line 56
    .line 57
    goto :goto_2

    .line 58
    :catchall_0
    move-exception p0

    .line 59
    goto :goto_4

    .line 60
    :pswitch_1
    iget-boolean p1, v0, Lia0;->W:Z

    .line 61
    .line 62
    iget-object v1, v0, Lia0;->Z:Ljava/io/Serializable;

    .line 63
    .line 64
    check-cast v1, Lpc2;

    .line 65
    .line 66
    iget-object v2, v0, Lia0;->Y:Lpc2;

    .line 67
    .line 68
    iget-object v7, v0, Lia0;->X:Ljava/lang/Object;

    .line 69
    .line 70
    check-cast v7, Lu70;

    .line 71
    .line 72
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 73
    .line 74
    .line 75
    iput-object p2, v1, Lpc2;->W:Ljava/lang/Object;

    .line 76
    .line 77
    new-instance p2, Lnc2;

    .line 78
    .line 79
    invoke-direct {p2}, Ljava/lang/Object;-><init>()V

    .line 80
    .line 81
    .line 82
    :try_start_1
    new-instance v1, Lja0;

    .line 83
    .line 84
    invoke-direct {v1, v2, p0, p2, v5}, Lja0;-><init>(Lpc2;Lma0;Lnc2;Lq60;)V

    .line 85
    .line 86
    .line 87
    iput-object v7, v0, Lia0;->X:Ljava/lang/Object;

    .line 88
    .line 89
    iput-object v2, v0, Lia0;->Y:Lpc2;

    .line 90
    .line 91
    iput-object p2, v0, Lia0;->Z:Ljava/io/Serializable;

    .line 92
    .line 93
    const/4 v8, 0x6

    .line 94
    iput v8, v0, Lia0;->d0:I

    .line 95
    .line 96
    if-eqz p1, :cond_1

    .line 97
    .line 98
    invoke-virtual {v1, v0}, Lja0;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 99
    .line 100
    .line 101
    move-result-object p0

    .line 102
    goto :goto_1

    .line 103
    :cond_1
    invoke-virtual {p0}, Lma0;->c()Lan2;

    .line 104
    .line 105
    .line 106
    move-result-object p0

    .line 107
    new-instance p1, Lpo;

    .line 108
    .line 109
    invoke-direct {p1, v1, v5, v3}, Lpo;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 110
    .line 111
    .line 112
    invoke-virtual {p0, p1, v0}, Lan2;->b(Lkotlin/jvm/functions/Function1;Lq60;)Ljava/lang/Object;

    .line 113
    .line 114
    .line 115
    move-result-object p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 116
    :goto_1
    if-eq p0, v6, :cond_5

    .line 117
    .line 118
    move-object p0, p2

    .line 119
    move-object p1, v2

    .line 120
    :goto_2
    new-instance p2, Ll90;

    .line 121
    .line 122
    iget-object p1, p1, Lpc2;->W:Ljava/lang/Object;

    .line 123
    .line 124
    if-eqz p1, :cond_2

    .line 125
    .line 126
    invoke-virtual {p1}, Ljava/lang/Object;->hashCode()I

    .line 127
    .line 128
    .line 129
    move-result v4

    .line 130
    :cond_2
    iget p0, p0, Lnc2;->W:I

    .line 131
    .line 132
    invoke-direct {p2, p1, v4, p0}, Ll90;-><init>(Ljava/lang/Object;II)V

    .line 133
    .line 134
    .line 135
    return-object p2

    .line 136
    :goto_3
    move-object v0, v7

    .line 137
    goto :goto_4

    .line 138
    :catchall_1
    move-exception p0

    .line 139
    goto :goto_3

    .line 140
    :goto_4
    invoke-static {v0, p0}, Li04;->a(Ljava/lang/Throwable;Ljava/lang/Throwable;)V

    .line 141
    .line 142
    .line 143
    throw v0

    .line 144
    :pswitch_2
    iget-boolean p1, v0, Lia0;->W:Z

    .line 145
    .line 146
    :try_start_2
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_2
    .catch Lu70; {:try_start_2 .. :try_end_2} :catch_0

    .line 147
    .line 148
    .line 149
    goto/16 :goto_8

    .line 150
    .line 151
    :pswitch_3
    iget-boolean p1, v0, Lia0;->W:Z

    .line 152
    .line 153
    :try_start_3
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_3
    .catch Lu70; {:try_start_3 .. :try_end_3} :catch_0

    .line 154
    .line 155
    .line 156
    goto :goto_7

    .line 157
    :pswitch_4
    iget p0, v0, Lia0;->a0:I

    .line 158
    .line 159
    iget-boolean p1, v0, Lia0;->W:Z

    .line 160
    .line 161
    iget-object v1, v0, Lia0;->X:Ljava/lang/Object;

    .line 162
    .line 163
    :try_start_4
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_4
    .catch Lu70; {:try_start_4 .. :try_end_4} :catch_0

    .line 164
    .line 165
    .line 166
    goto :goto_6

    .line 167
    :pswitch_5
    iget-boolean p1, v0, Lia0;->W:Z

    .line 168
    .line 169
    :try_start_5
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_5
    .catch Lu70; {:try_start_5 .. :try_end_5} :catch_0

    .line 170
    .line 171
    .line 172
    goto :goto_5

    .line 173
    :pswitch_6
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 174
    .line 175
    .line 176
    if-eqz p1, :cond_4

    .line 177
    .line 178
    :try_start_6
    iput-boolean p1, v0, Lia0;->W:Z

    .line 179
    .line 180
    iput v2, v0, Lia0;->d0:I

    .line 181
    .line 182
    iget-object p2, p0, Lma0;->i:Lxt2;

    .line 183
    .line 184
    invoke-virtual {p2}, Lxt2;->getValue()Ljava/lang/Object;

    .line 185
    .line 186
    .line 187
    move-result-object p2

    .line 188
    check-cast p2, Lqr0;

    .line 189
    .line 190
    new-instance v1, Lx90;

    .line 191
    .line 192
    invoke-direct {v1, v3, v5}, Lx90;-><init>(ILq60;)V

    .line 193
    .line 194
    .line 195
    invoke-virtual {p2, v1, v0}, Lqr0;->a(Lx90;Ls60;)Ljava/lang/Object;

    .line 196
    .line 197
    .line 198
    move-result-object p2

    .line 199
    if-eq p2, v6, :cond_5

    .line 200
    .line 201
    :goto_5
    if-eqz p2, :cond_3

    .line 202
    .line 203
    invoke-virtual {p2}, Ljava/lang/Object;->hashCode()I

    .line 204
    .line 205
    .line 206
    move-result v4

    .line 207
    :cond_3
    invoke-virtual {p0}, Lma0;->c()Lan2;

    .line 208
    .line 209
    .line 210
    move-result-object p0

    .line 211
    iput-object p2, v0, Lia0;->X:Ljava/lang/Object;

    .line 212
    .line 213
    iput-boolean p1, v0, Lia0;->W:Z

    .line 214
    .line 215
    iput v4, v0, Lia0;->a0:I

    .line 216
    .line 217
    const/4 v1, 0x2

    .line 218
    iput v1, v0, Lia0;->d0:I

    .line 219
    .line 220
    invoke-virtual {p0}, Lan2;->a()Ljava/lang/Integer;

    .line 221
    .line 222
    .line 223
    move-result-object p0

    .line 224
    if-eq p0, v6, :cond_5

    .line 225
    .line 226
    move-object v1, p2

    .line 227
    move-object p2, p0

    .line 228
    move p0, v4

    .line 229
    :goto_6
    check-cast p2, Ljava/lang/Number;

    .line 230
    .line 231
    invoke-virtual {p2}, Ljava/lang/Number;->intValue()I

    .line 232
    .line 233
    .line 234
    move-result p2

    .line 235
    new-instance v2, Ll90;

    .line 236
    .line 237
    invoke-direct {v2, v1, p0, p2}, Ll90;-><init>(Ljava/lang/Object;II)V

    .line 238
    .line 239
    .line 240
    return-object v2

    .line 241
    :cond_4
    invoke-virtual {p0}, Lma0;->c()Lan2;

    .line 242
    .line 243
    .line 244
    move-result-object p2

    .line 245
    iput-boolean p1, v0, Lia0;->W:Z

    .line 246
    .line 247
    iput v3, v0, Lia0;->d0:I

    .line 248
    .line 249
    invoke-virtual {p2}, Lan2;->a()Ljava/lang/Integer;

    .line 250
    .line 251
    .line 252
    move-result-object p2

    .line 253
    if-eq p2, v6, :cond_5

    .line 254
    .line 255
    :goto_7
    check-cast p2, Ljava/lang/Number;

    .line 256
    .line 257
    invoke-virtual {p2}, Ljava/lang/Number;->intValue()I

    .line 258
    .line 259
    .line 260
    move-result p2

    .line 261
    invoke-virtual {p0}, Lma0;->c()Lan2;

    .line 262
    .line 263
    .line 264
    move-result-object v1

    .line 265
    new-instance v3, Lha0;

    .line 266
    .line 267
    invoke-direct {v3, p0, p2, v5, v2}, Lha0;-><init>(Lma0;ILq60;B)V

    .line 268
    .line 269
    .line 270
    iput-boolean p1, v0, Lia0;->W:Z

    .line 271
    .line 272
    const/4 p0, 0x4

    .line 273
    iput p0, v0, Lia0;->d0:I

    .line 274
    .line 275
    invoke-virtual {v1, v3, v0}, Lan2;->c(Lkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 276
    .line 277
    .line 278
    move-result-object p2

    .line 279
    if-ne p2, v6, :cond_6

    .line 280
    .line 281
    :cond_5
    return-object v6

    .line 282
    :cond_6
    :goto_8
    check-cast p2, Ll90;
    :try_end_6
    .catch Lu70; {:try_start_6 .. :try_end_6} :catch_0

    .line 283
    .line 284
    return-object p2

    .line 285
    :catch_0
    move-exception p0

    .line 286
    new-instance p2, Lpc2;

    .line 287
    .line 288
    invoke-direct {p2}, Ljava/lang/Object;-><init>()V

    .line 289
    .line 290
    .line 291
    iput-object p0, v0, Lia0;->X:Ljava/lang/Object;

    .line 292
    .line 293
    iput-object p2, v0, Lia0;->Y:Lpc2;

    .line 294
    .line 295
    iput-object p2, v0, Lia0;->Z:Ljava/io/Serializable;

    .line 296
    .line 297
    iput-boolean p1, v0, Lia0;->W:Z

    .line 298
    .line 299
    const/4 p1, 0x5

    .line 300
    iput p1, v0, Lia0;->d0:I

    .line 301
    .line 302
    throw p0

    .line 303
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final i(Ljava/lang/Object;ZLs60;)Ljava/lang/Object;
    .locals 9

    .line 1
    instance-of v0, p3, Lka0;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p3

    .line 6
    check-cast v0, Lka0;

    .line 7
    .line 8
    iget v1, v0, Lka0;->Z:I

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
    iput v1, v0, Lka0;->Z:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lka0;

    .line 21
    .line 22
    invoke-direct {v0, p0, p3}, Lka0;-><init>(Lma0;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p3, v0, Lka0;->X:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lka0;->Z:I

    .line 28
    .line 29
    const/4 v2, 0x1

    .line 30
    if-eqz v1, :cond_2

    .line 31
    .line 32
    if-ne v1, v2, :cond_1

    .line 33
    .line 34
    iget-object p0, v0, Lka0;->W:Lnc2;

    .line 35
    .line 36
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 37
    .line 38
    .line 39
    goto :goto_1

    .line 40
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 41
    .line 42
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 43
    .line 44
    .line 45
    const/4 p0, 0x0

    .line 46
    return-object p0

    .line 47
    :cond_2
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 48
    .line 49
    .line 50
    new-instance v4, Lnc2;

    .line 51
    .line 52
    invoke-direct {v4}, Ljava/lang/Object;-><init>()V

    .line 53
    .line 54
    .line 55
    iget-object p3, p0, Lma0;->i:Lxt2;

    .line 56
    .line 57
    invoke-virtual {p3}, Lxt2;->getValue()Ljava/lang/Object;

    .line 58
    .line 59
    .line 60
    move-result-object p3

    .line 61
    check-cast p3, Lqr0;

    .line 62
    .line 63
    new-instance v3, Lla0;

    .line 64
    .line 65
    const/4 v8, 0x0

    .line 66
    move-object v5, p0

    .line 67
    move-object v6, p1

    .line 68
    move v7, p2

    .line 69
    invoke-direct/range {v3 .. v8}, Lla0;-><init>(Lnc2;Lma0;Ljava/lang/Object;ZLq60;)V

    .line 70
    .line 71
    .line 72
    iput-object v4, v0, Lka0;->W:Lnc2;

    .line 73
    .line 74
    iput v2, v0, Lka0;->Z:I

    .line 75
    .line 76
    invoke-virtual {p3, v3, v0}, Lqr0;->b(Lla0;Ls60;)Ljava/lang/Object;

    .line 77
    .line 78
    .line 79
    move-result-object p0

    .line 80
    sget-object p1, Lq70;->W:Lq70;

    .line 81
    .line 82
    if-ne p0, p1, :cond_3

    .line 83
    .line 84
    return-object p1

    .line 85
    :cond_3
    move-object p0, v4

    .line 86
    :goto_1
    iget p0, p0, Lnc2;->W:I

    .line 87
    .line 88
    new-instance p1, Ljava/lang/Integer;

    .line 89
    .line 90
    invoke-direct {p1, p0}, Ljava/lang/Integer;-><init>(I)V

    .line 91
    .line 92
    .line 93
    return-object p1
.end method
