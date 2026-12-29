.class public final Lr12;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lf92;
.implements Lq32;


# instance fields
.field public final a:Lkotlin/jvm/functions/Function2;

.field public final b:Lrr2;

.field public final c:Ljava/util/concurrent/atomic/AtomicInteger;

.field public d:Lty2;


# direct methods
.method public constructor <init>(Lkotlin/jvm/functions/Function2;Lrr2;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lr12;->a:Lkotlin/jvm/functions/Function2;

    .line 8
    .line 9
    iput-object p2, p0, Lr12;->b:Lrr2;

    .line 10
    .line 11
    new-instance p1, Ljava/util/concurrent/atomic/AtomicInteger;

    .line 12
    .line 13
    const/4 p2, 0x0

    .line 14
    invoke-direct {p1, p2}, Ljava/util/concurrent/atomic/AtomicInteger;-><init>(I)V

    .line 15
    .line 16
    .line 17
    iput-object p1, p0, Lr12;->c:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 18
    .line 19
    return-void
.end method


# virtual methods
.method public final a(Ljava/lang/String;Lkotlin/jvm/functions/Function1;Ls60;)Ljava/lang/Object;
    .locals 11

    .line 1
    instance-of v0, p3, Lq12;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p3

    .line 6
    check-cast v0, Lq12;

    .line 7
    .line 8
    iget v1, v0, Lq12;->a0:I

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
    iput v1, v0, Lq12;->a0:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lq12;

    .line 21
    .line 22
    invoke-direct {v0, p0, p3}, Lq12;-><init>(Lr12;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p3, v0, Lq12;->Y:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lq12;->a0:I

    .line 28
    .line 29
    const/4 v2, 0x2

    .line 30
    const/4 v3, 0x1

    .line 31
    sget-object v4, Lq70;->W:Lq70;

    .line 32
    .line 33
    if-eqz v1, :cond_4

    .line 34
    .line 35
    if-eq v1, v3, :cond_2

    .line 36
    .line 37
    if-ne v1, v2, :cond_1

    .line 38
    .line 39
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 40
    .line 41
    .line 42
    return-object p3

    .line 43
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 44
    .line 45
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    const/4 p0, 0x0

    .line 49
    return-object p0

    .line 50
    :cond_2
    iget-object p2, v0, Lq12;->X:Lkotlin/jvm/functions/Function1;

    .line 51
    .line 52
    iget-object p1, v0, Lq12;->W:Ljava/lang/String;

    .line 53
    .line 54
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 55
    .line 56
    .line 57
    :cond_3
    move-object v7, p1

    .line 58
    move-object v8, p2

    .line 59
    goto :goto_1

    .line 60
    :cond_4
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 61
    .line 62
    .line 63
    iput-object p1, v0, Lq12;->W:Ljava/lang/String;

    .line 64
    .line 65
    iput-object p2, v0, Lq12;->X:Lkotlin/jvm/functions/Function1;

    .line 66
    .line 67
    iput v3, v0, Lq12;->a0:I

    .line 68
    .line 69
    invoke-virtual {p0, v0}, Lr12;->c(Lq60;)Ljava/lang/Boolean;

    .line 70
    .line 71
    .line 72
    move-result-object p3

    .line 73
    if-ne p3, v4, :cond_3

    .line 74
    .line 75
    goto :goto_2

    .line 76
    :goto_1
    check-cast p3, Ljava/lang/Boolean;

    .line 77
    .line 78
    invoke-virtual {p3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 79
    .line 80
    .line 81
    move-result p1

    .line 82
    const/4 v9, 0x0

    .line 83
    if-eqz p1, :cond_6

    .line 84
    .line 85
    new-instance v5, Llv;

    .line 86
    .line 87
    const/4 v10, 0x3

    .line 88
    move-object v6, p0

    .line 89
    invoke-direct/range {v5 .. v10}, Llv;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 90
    .line 91
    .line 92
    iput-object v9, v0, Lq12;->W:Ljava/lang/String;

    .line 93
    .line 94
    iput-object v9, v0, Lq12;->X:Lkotlin/jvm/functions/Function1;

    .line 95
    .line 96
    iput v2, v0, Lq12;->a0:I

    .line 97
    .line 98
    iget-object p0, v6, Lr12;->a:Lkotlin/jvm/functions/Function2;

    .line 99
    .line 100
    invoke-interface {p0, v5, v0}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 101
    .line 102
    .line 103
    move-result-object p0

    .line 104
    if-ne p0, v4, :cond_5

    .line 105
    .line 106
    :goto_2
    return-object v4

    .line 107
    :cond_5
    return-object p0

    .line 108
    :cond_6
    move-object v6, p0

    .line 109
    iget-object p0, v6, Lr12;->b:Lrr2;

    .line 110
    .line 111
    invoke-virtual {p0, v7}, Lrr2;->d(Ljava/lang/String;)Lzr2;

    .line 112
    .line 113
    .line 114
    move-result-object p0

    .line 115
    :try_start_0
    invoke-interface {v8, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 116
    .line 117
    .line 118
    move-result-object p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 119
    invoke-static {p0, v9}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 120
    .line 121
    .line 122
    return-object p1

    .line 123
    :catchall_0
    move-exception v0

    .line 124
    move-object p1, v0

    .line 125
    :try_start_1
    throw p1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 126
    :catchall_1
    move-exception v0

    .line 127
    move-object p2, v0

    .line 128
    invoke-static {p0, p1}, Ljv3;->b(Ljava/lang/AutoCloseable;Ljava/lang/Throwable;)V

    .line 129
    .line 130
    .line 131
    throw p2
.end method

.method public final b()Lrr2;
    .locals 0

    .line 1
    iget-object p0, p0, Lr12;->b:Lrr2;

    .line 2
    .line 3
    return-object p0
.end method

.method public final c(Lq60;)Ljava/lang/Boolean;
    .locals 0

    .line 1
    iget-object p1, p0, Lr12;->d:Lty2;

    .line 2
    .line 3
    if-nez p1, :cond_0

    .line 4
    .line 5
    iget-object p0, p0, Lr12;->b:Lrr2;

    .line 6
    .line 7
    iget-object p0, p0, Lrr2;->W:Lhy0;

    .line 8
    .line 9
    invoke-virtual {p0}, Lhy0;->j()Z

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    if-nez p0, :cond_0

    .line 14
    .line 15
    const/4 p0, 0x0

    .line 16
    goto :goto_0

    .line 17
    :cond_0
    const/4 p0, 0x1

    .line 18
    :goto_0
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0
.end method

.method public final d(Lty2;Lkotlin/jvm/functions/Function2;Ls60;)Ljava/lang/Object;
    .locals 7

    .line 1
    instance-of v0, p3, Lp12;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p3

    .line 6
    check-cast v0, Lp12;

    .line 7
    .line 8
    iget v1, v0, Lp12;->Z:I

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
    iput v1, v0, Lp12;->Z:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lp12;

    .line 21
    .line 22
    invoke-direct {v0, p0, p3}, Lp12;-><init>(Lr12;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p3, v0, Lp12;->X:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lp12;->Z:I

    .line 28
    .line 29
    const-string v2, "ROLLBACK TRANSACTION"

    .line 30
    .line 31
    const/4 v3, 0x0

    .line 32
    iget-object v4, p0, Lr12;->c:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 33
    .line 34
    const/4 v5, 0x1

    .line 35
    iget-object v6, p0, Lr12;->b:Lrr2;

    .line 36
    .line 37
    if-eqz v1, :cond_2

    .line 38
    .line 39
    if-ne v1, v5, :cond_1

    .line 40
    .line 41
    iget-boolean v5, v0, Lp12;->W:Z

    .line 42
    .line 43
    :try_start_0
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 44
    .line 45
    .line 46
    goto :goto_2

    .line 47
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 48
    .line 49
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    return-object v3

    .line 53
    :cond_2
    invoke-static {p3}, Lpw3;->c(Ljava/lang/Object;)V

    .line 54
    .line 55
    .line 56
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 57
    .line 58
    .line 59
    move-result p3

    .line 60
    if-eqz p3, :cond_5

    .line 61
    .line 62
    if-eq p3, v5, :cond_4

    .line 63
    .line 64
    const/4 v1, 0x2

    .line 65
    if-ne p3, v1, :cond_3

    .line 66
    .line 67
    const-string p3, "BEGIN EXCLUSIVE TRANSACTION"

    .line 68
    .line 69
    invoke-static {v6, p3}, Lqw3;->a(Lrr2;Ljava/lang/String;)V

    .line 70
    .line 71
    .line 72
    goto :goto_1

    .line 73
    :cond_3
    invoke-static {}, Lw41;->a()V

    .line 74
    .line 75
    .line 76
    return-object v3

    .line 77
    :cond_4
    const-string p3, "BEGIN IMMEDIATE TRANSACTION"

    .line 78
    .line 79
    invoke-static {v6, p3}, Lqw3;->a(Lrr2;Ljava/lang/String;)V

    .line 80
    .line 81
    .line 82
    goto :goto_1

    .line 83
    :cond_5
    const-string p3, "BEGIN DEFERRED TRANSACTION"

    .line 84
    .line 85
    invoke-static {v6, p3}, Lqw3;->a(Lrr2;Ljava/lang/String;)V

    .line 86
    .line 87
    .line 88
    :goto_1
    invoke-virtual {v4}, Ljava/util/concurrent/atomic/AtomicInteger;->incrementAndGet()I

    .line 89
    .line 90
    .line 91
    move-result p3

    .line 92
    if-lez p3, :cond_6

    .line 93
    .line 94
    iput-object p1, p0, Lr12;->d:Lty2;

    .line 95
    .line 96
    :cond_6
    :try_start_1
    new-instance p1, Lo12;

    .line 97
    .line 98
    invoke-direct {p1, p0}, Lo12;-><init>(Lr12;)V

    .line 99
    .line 100
    .line 101
    iput-boolean v5, v0, Lp12;->W:Z

    .line 102
    .line 103
    iput v5, v0, Lp12;->Z:I

    .line 104
    .line 105
    invoke-interface {p2, p1, v0}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 106
    .line 107
    .line 108
    move-result-object p3
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 109
    sget-object p1, Lq70;->W:Lq70;

    .line 110
    .line 111
    if-ne p3, p1, :cond_7

    .line 112
    .line 113
    return-object p1

    .line 114
    :cond_7
    :goto_2
    invoke-virtual {v4}, Ljava/util/concurrent/atomic/AtomicInteger;->decrementAndGet()I

    .line 115
    .line 116
    .line 117
    move-result p1

    .line 118
    if-nez p1, :cond_8

    .line 119
    .line 120
    iput-object v3, p0, Lr12;->d:Lty2;

    .line 121
    .line 122
    :cond_8
    if-eqz v5, :cond_9

    .line 123
    .line 124
    const-string p0, "END TRANSACTION"

    .line 125
    .line 126
    invoke-static {v6, p0}, Lqw3;->a(Lrr2;Ljava/lang/String;)V

    .line 127
    .line 128
    .line 129
    return-object p3

    .line 130
    :cond_9
    invoke-static {v6, v2}, Lqw3;->a(Lrr2;Ljava/lang/String;)V

    .line 131
    .line 132
    .line 133
    return-object p3

    .line 134
    :catchall_0
    move-exception p1

    .line 135
    :try_start_2
    throw p1
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 136
    :catchall_1
    move-exception p2

    .line 137
    :try_start_3
    invoke-virtual {v4}, Ljava/util/concurrent/atomic/AtomicInteger;->decrementAndGet()I

    .line 138
    .line 139
    .line 140
    move-result p3

    .line 141
    if-nez p3, :cond_a

    .line 142
    .line 143
    iput-object v3, p0, Lr12;->d:Lty2;

    .line 144
    .line 145
    :cond_a
    invoke-static {v6, v2}, Lqw3;->a(Lrr2;Ljava/lang/String;)V
    :try_end_3
    .catch Landroid/database/SQLException; {:try_start_3 .. :try_end_3} :catch_0

    .line 146
    .line 147
    .line 148
    goto :goto_3

    .line 149
    :catch_0
    move-exception p0

    .line 150
    invoke-static {p1, p0}, Li04;->a(Ljava/lang/Throwable;Ljava/lang/Throwable;)V

    .line 151
    .line 152
    .line 153
    :goto_3
    throw p2
.end method

.method public final e(Lty2;Lkotlin/jvm/functions/Function2;Lht2;)Ljava/lang/Object;
    .locals 6

    .line 1
    new-instance v0, Lm51;

    .line 2
    .line 3
    const/4 v4, 0x0

    .line 4
    const/4 v5, 0x3

    .line 5
    move-object v1, p0

    .line 6
    move-object v2, p1

    .line 7
    move-object v3, p2

    .line 8
    invoke-direct/range {v0 .. v5}, Lm51;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 9
    .line 10
    .line 11
    iget-object p0, v1, Lr12;->a:Lkotlin/jvm/functions/Function2;

    .line 12
    .line 13
    invoke-interface {p0, v0, p3}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method
