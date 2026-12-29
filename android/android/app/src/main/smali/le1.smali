.class public final Lle1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Loa0;


# instance fields
.field public final a:I

.field public final synthetic b:Lme1;


# direct methods
.method public constructor <init>(Lme1;I)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lle1;->b:Lme1;

    .line 5
    .line 6
    iput p2, p0, Lle1;->a:I

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final onCancellation(Lp90;)V
    .locals 0

    .line 1
    return-void
.end method

.method public final onFailure(Lp90;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lle1;->b:Lme1;

    .line 2
    .line 3
    iget p0, p0, Lle1;->a:I

    .line 4
    .line 5
    invoke-virtual {v0, p0, p1}, Lme1;->q(ILp90;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final onNewResult(Lp90;)V
    .locals 4

    .line 1
    invoke-interface {p1}, Lp90;->a()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_7

    .line 6
    .line 7
    iget-object v0, p0, Lle1;->b:Lme1;

    .line 8
    .line 9
    iget p0, p0, Lle1;->a:I

    .line 10
    .line 11
    check-cast p1, Lo;

    .line 12
    .line 13
    invoke-virtual {p1}, Lo;->f()Z

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    monitor-enter v0

    .line 18
    :try_start_0
    iget v2, v0, Lme1;->i:I

    .line 19
    .line 20
    invoke-virtual {v0, p0}, Lme1;->o(I)Lp90;

    .line 21
    .line 22
    .line 23
    move-result-object v3

    .line 24
    if-ne p1, v3, :cond_3

    .line 25
    .line 26
    iget v3, v0, Lme1;->i:I

    .line 27
    .line 28
    if-eq p0, v3, :cond_3

    .line 29
    .line 30
    invoke-virtual {v0}, Lme1;->p()Lp90;

    .line 31
    .line 32
    .line 33
    move-result-object v3

    .line 34
    if-eqz v3, :cond_1

    .line 35
    .line 36
    if-eqz v1, :cond_0

    .line 37
    .line 38
    iget v1, v0, Lme1;->i:I

    .line 39
    .line 40
    if-lt p0, v1, :cond_1

    .line 41
    .line 42
    :cond_0
    move v1, v2

    .line 43
    goto :goto_0

    .line 44
    :cond_1
    iput p0, v0, Lme1;->i:I

    .line 45
    .line 46
    move v1, p0

    .line 47
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 48
    :goto_1
    if-le v2, v1, :cond_4

    .line 49
    .line 50
    invoke-virtual {v0, v2}, Lme1;->n(I)Lp90;

    .line 51
    .line 52
    .line 53
    move-result-object v3

    .line 54
    if-eqz v3, :cond_2

    .line 55
    .line 56
    invoke-interface {v3}, Lp90;->close()Z

    .line 57
    .line 58
    .line 59
    :cond_2
    add-int/lit8 v2, v2, -0x1

    .line 60
    .line 61
    goto :goto_1

    .line 62
    :cond_3
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 63
    :cond_4
    invoke-virtual {v0}, Lme1;->p()Lp90;

    .line 64
    .line 65
    .line 66
    move-result-object v1

    .line 67
    if-ne p1, v1, :cond_6

    .line 68
    .line 69
    if-nez p0, :cond_5

    .line 70
    .line 71
    invoke-virtual {p1}, Lo;->f()Z

    .line 72
    .line 73
    .line 74
    move-result p0

    .line 75
    if-eqz p0, :cond_5

    .line 76
    .line 77
    const/4 p0, 0x1

    .line 78
    goto :goto_2

    .line 79
    :cond_5
    const/4 p0, 0x0

    .line 80
    :goto_2
    iget-object p1, p1, Lo;->a:Ljava/util/HashMap;

    .line 81
    .line 82
    const/4 v1, 0x0

    .line 83
    invoke-virtual {v0, v1, p0, p1}, Lo;->j(Ljava/lang/Object;ZLjava/util/HashMap;)Z

    .line 84
    .line 85
    .line 86
    :cond_6
    iget-object p0, v0, Lme1;->k:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 87
    .line 88
    invoke-virtual {p0}, Ljava/util/concurrent/atomic/AtomicInteger;->incrementAndGet()I

    .line 89
    .line 90
    .line 91
    move-result p0

    .line 92
    iget p1, v0, Lme1;->j:I

    .line 93
    .line 94
    if-ne p0, p1, :cond_8

    .line 95
    .line 96
    iget-object p0, v0, Lme1;->l:Ljava/lang/Throwable;

    .line 97
    .line 98
    if-eqz p0, :cond_8

    .line 99
    .line 100
    iget-object p1, v0, Lme1;->m:Ljava/util/HashMap;

    .line 101
    .line 102
    invoke-virtual {v0, p0, p1}, Lo;->h(Ljava/lang/Throwable;Ljava/util/HashMap;)Z

    .line 103
    .line 104
    .line 105
    return-void

    .line 106
    :goto_3
    :try_start_2
    monitor-exit v0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 107
    throw p0

    .line 108
    :catchall_0
    move-exception p0

    .line 109
    goto :goto_3

    .line 110
    :cond_7
    move-object v0, p1

    .line 111
    check-cast v0, Lo;

    .line 112
    .line 113
    invoke-virtual {v0}, Lo;->f()Z

    .line 114
    .line 115
    .line 116
    move-result v0

    .line 117
    if-eqz v0, :cond_8

    .line 118
    .line 119
    iget-object v0, p0, Lle1;->b:Lme1;

    .line 120
    .line 121
    iget p0, p0, Lle1;->a:I

    .line 122
    .line 123
    invoke-virtual {v0, p0, p1}, Lme1;->q(ILp90;)V

    .line 124
    .line 125
    .line 126
    :cond_8
    return-void
.end method

.method public final onProgressUpdate(Lp90;)V
    .locals 1

    .line 1
    iget v0, p0, Lle1;->a:I

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    check-cast p1, Lo;

    .line 6
    .line 7
    invoke-virtual {p1}, Lo;->d()F

    .line 8
    .line 9
    .line 10
    move-result p1

    .line 11
    iget-object p0, p0, Lle1;->b:Lme1;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lo;->i(F)V

    .line 14
    .line 15
    .line 16
    :cond_0
    return-void
.end method
