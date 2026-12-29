.class public final Lzn;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public W:Z

.field public final synthetic X:J

.field public final synthetic Y:Lao;


# direct methods
.method public constructor <init>(JLao;Lq60;)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lzn;->X:J

    .line 2
    .line 3
    iput-object p3, p0, Lzn;->Y:Lao;

    .line 4
    .line 5
    const/4 p1, 0x2

    .line 6
    invoke-direct {p0, p1, p4}, Lht2;-><init>(ILq60;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 2

    .line 1
    new-instance p1, Lzn;

    .line 2
    .line 3
    iget-wide v0, p0, Lzn;->X:J

    .line 4
    .line 5
    iget-object p0, p0, Lzn;->Y:Lao;

    .line 6
    .line 7
    invoke-direct {p1, v0, v1, p0, p2}, Lzn;-><init>(JLao;Lq60;)V

    .line 8
    .line 9
    .line 10
    return-object p1
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Lp70;

    .line 2
    .line 3
    check-cast p2, Lq60;

    .line 4
    .line 5
    invoke-virtual {p0, p1, p2}, Lzn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Lzn;

    .line 10
    .line 11
    sget-object p1, Ln13;->a:Ln13;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lzn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 6

    .line 1
    const-string v0, "Restarting "

    .line 2
    .line 3
    sget-object v1, Lq70;->W:Lq70;

    .line 4
    .line 5
    iget-boolean v2, p0, Lzn;->W:Z

    .line 6
    .line 7
    const/4 v3, 0x1

    .line 8
    if-eqz v2, :cond_1

    .line 9
    .line 10
    if-ne v2, v3, :cond_0

    .line 11
    .line 12
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 13
    .line 14
    .line 15
    goto :goto_0

    .line 16
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 17
    .line 18
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    const/4 p0, 0x0

    .line 22
    return-object p0

    .line 23
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 24
    .line 25
    .line 26
    iget-wide v4, p0, Lzn;->X:J

    .line 27
    .line 28
    iput-boolean v3, p0, Lzn;->W:Z

    .line 29
    .line 30
    invoke-static {v4, v5, p0}, Lhz3;->b(JLht2;)Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object p1

    .line 34
    if-ne p1, v1, :cond_2

    .line 35
    .line 36
    return-object v1

    .line 37
    :cond_2
    :goto_0
    iget-object p0, p0, Lzn;->Y:Lao;

    .line 38
    .line 39
    iget-object p1, p0, Lao;->r:Ljava/lang/Object;

    .line 40
    .line 41
    monitor-enter p1

    .line 42
    :try_start_0
    invoke-virtual {p0}, Lao;->c()Z

    .line 43
    .line 44
    .line 45
    move-result v1

    .line 46
    if-nez v1, :cond_3

    .line 47
    .line 48
    iget-object v1, p0, Lao;->t:Lgx3;

    .line 49
    .line 50
    sget-object v2, Lrr;->g:Lrr;

    .line 51
    .line 52
    invoke-virtual {v1, v2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 53
    .line 54
    .line 55
    move-result v1

    .line 56
    if-nez v1, :cond_3

    .line 57
    .line 58
    iget-object v1, p0, Lao;->t:Lgx3;

    .line 59
    .line 60
    sget-object v2, Lrr;->f:Lrr;

    .line 61
    .line 62
    invoke-virtual {v1, v2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 63
    .line 64
    .line 65
    move-result v1

    .line 66
    if-nez v1, :cond_3

    .line 67
    .line 68
    const-string v1, "CXCP"

    .line 69
    .line 70
    new-instance v2, Ljava/lang/StringBuilder;

    .line 71
    .line 72
    invoke-direct {v2, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 73
    .line 74
    .line 75
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 76
    .line 77
    .line 78
    const-string v0, "..."

    .line 79
    .line 80
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 81
    .line 82
    .line 83
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 84
    .line 85
    .line 86
    move-result-object v0

    .line 87
    invoke-static {v1, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 88
    .line 89
    .line 90
    iget-object v0, p0, Lao;->m:Lus2;

    .line 91
    .line 92
    invoke-virtual {v0}, Lus2;->e()V

    .line 93
    .line 94
    .line 95
    invoke-virtual {p0}, Lao;->f()V

    .line 96
    .line 97
    .line 98
    invoke-virtual {p0}, Lao;->e()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 99
    .line 100
    .line 101
    :cond_3
    monitor-exit p1

    .line 102
    sget-object p0, Ln13;->a:Ln13;

    .line 103
    .line 104
    return-object p0

    .line 105
    :catchall_0
    move-exception p0

    .line 106
    monitor-exit p1

    .line 107
    throw p0
.end method
