.class public final Lht;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public X:Z

.field public final synthetic Y:Ljt;


# direct methods
.method public synthetic constructor <init>(Ljt;Lq60;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lht;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lht;->Y:Ljt;

    .line 4
    .line 5
    const/4 p1, 0x2

    .line 6
    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 1

    .line 1
    iget-byte p1, p0, Lht;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lht;->Y:Ljt;

    .line 4
    .line 5
    packed-switch p1, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    new-instance p1, Lht;

    .line 9
    .line 10
    const/4 v0, 0x1

    .line 11
    invoke-direct {p1, p0, p2, v0}, Lht;-><init>(Ljt;Lq60;B)V

    .line 12
    .line 13
    .line 14
    return-object p1

    .line 15
    :pswitch_0
    new-instance p1, Lht;

    .line 16
    .line 17
    const/4 v0, 0x0

    .line 18
    invoke-direct {p1, p0, p2, v0}, Lht;-><init>(Ljt;Lq60;B)V

    .line 19
    .line 20
    .line 21
    return-object p1

    .line 22
    nop

    .line 23
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lht;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    check-cast p1, Lp70;

    .line 6
    .line 7
    check-cast p2, Lq60;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    invoke-virtual {p0, p1, p2}, Lht;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Lht;

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Lht;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :pswitch_0
    invoke-virtual {p0, p1, p2}, Lht;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    check-cast p0, Lht;

    .line 28
    .line 29
    invoke-virtual {p0, v1}, Lht;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    return-object p0

    .line 34
    nop

    .line 35
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 7

    .line 1
    iget-byte v0, p0, Lht;->W:B

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    const/4 v2, 0x0

    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    iget-object v0, p0, Lht;->Y:Ljt;

    .line 9
    .line 10
    sget-object v3, Lq70;->W:Lq70;

    .line 11
    .line 12
    iget-boolean v4, p0, Lht;->X:Z

    .line 13
    .line 14
    if-eqz v4, :cond_1

    .line 15
    .line 16
    if-ne v4, v1, :cond_0

    .line 17
    .line 18
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 19
    .line 20
    .line 21
    goto :goto_0

    .line 22
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 23
    .line 24
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    goto :goto_1

    .line 28
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 29
    .line 30
    .line 31
    iget-object p1, v0, Ljt;->W:Ls33;

    .line 32
    .line 33
    iput-boolean v1, p0, Lht;->X:Z

    .line 34
    .line 35
    invoke-virtual {p1, p0}, Ls33;->f(Lht2;)Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    if-ne p0, v3, :cond_2

    .line 40
    .line 41
    move-object v2, v3

    .line 42
    goto :goto_1

    .line 43
    :cond_2
    :goto_0
    iget-object p0, v0, Ljt;->Z:Ly33;

    .line 44
    .line 45
    iget-object p0, p0, Ly33;->a:Ln60;

    .line 46
    .line 47
    invoke-static {p0, v2}, Lyy3;->b(Lp70;Ljava/util/concurrent/CancellationException;)V

    .line 48
    .line 49
    .line 50
    sget-object v2, Ln13;->a:Ln13;

    .line 51
    .line 52
    :goto_1
    return-object v2

    .line 53
    :pswitch_0
    sget-object v0, Lq70;->W:Lq70;

    .line 54
    .line 55
    iget-boolean v3, p0, Lht;->X:Z

    .line 56
    .line 57
    if-eqz v3, :cond_4

    .line 58
    .line 59
    if-ne v3, v1, :cond_3

    .line 60
    .line 61
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 62
    .line 63
    .line 64
    goto :goto_2

    .line 65
    :cond_3
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 66
    .line 67
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 68
    .line 69
    .line 70
    goto :goto_3

    .line 71
    :cond_4
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 72
    .line 73
    .line 74
    iget-object p1, p0, Lht;->Y:Ljt;

    .line 75
    .line 76
    iget-object p1, p1, Ljt;->a0:Lev;

    .line 77
    .line 78
    new-instance v3, Lyd;

    .line 79
    .line 80
    const/16 v4, 0x8

    .line 81
    .line 82
    invoke-direct {v3, v4}, Lyd;-><init>(I)V

    .line 83
    .line 84
    .line 85
    iget-object v4, p1, Lev;->b:Ljava/lang/Object;

    .line 86
    .line 87
    monitor-enter v4

    .line 88
    :try_start_0
    iget-boolean v5, p1, Lev;->i:Z

    .line 89
    .line 90
    if-nez v5, :cond_6

    .line 91
    .line 92
    const-string v5, "CXCP"

    .line 93
    .line 94
    invoke-static {v5}, Lzi3;->f(Ljava/lang/String;)Z

    .line 95
    .line 96
    .line 97
    move-result v5

    .line 98
    if-eqz v5, :cond_5

    .line 99
    .line 100
    const-string v5, "CXCP"

    .line 101
    .line 102
    const-string v6, "Camera is removed, forcing state to CLOSED."

    .line 103
    .line 104
    invoke-static {v5, v6}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 105
    .line 106
    .line 107
    :cond_5
    iput-boolean v1, p1, Lev;->i:Z

    .line 108
    .line 109
    sget-object v5, Lft;->Y:Lft;

    .line 110
    .line 111
    iput-object v5, p1, Lev;->g:Lft;

    .line 112
    .line 113
    iput-object v3, p1, Lev;->h:Lyd;

    .line 114
    .line 115
    invoke-virtual {p1, v5, v3}, Lev;->c(Lft;Lyd;)V

    .line 116
    .line 117
    .line 118
    iput-object v2, p1, Lev;->e:Lrs;

    .line 119
    .line 120
    iput-object v2, p1, Lev;->f:Lrs;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 121
    .line 122
    :cond_6
    monitor-exit v4

    .line 123
    iget-object p1, p0, Lht;->Y:Ljt;

    .line 124
    .line 125
    iget-object p1, p1, Ljt;->W:Ls33;

    .line 126
    .line 127
    iput-boolean v1, p0, Lht;->X:Z

    .line 128
    .line 129
    invoke-virtual {p1, p0}, Ls33;->f(Lht2;)Ljava/lang/Object;

    .line 130
    .line 131
    .line 132
    move-result-object p0

    .line 133
    if-ne p0, v0, :cond_7

    .line 134
    .line 135
    move-object v2, v0

    .line 136
    goto :goto_3

    .line 137
    :cond_7
    :goto_2
    sget-object v2, Ln13;->a:Ln13;

    .line 138
    .line 139
    :goto_3
    return-object v2

    .line 140
    :catchall_0
    move-exception p0

    .line 141
    monitor-exit v4

    .line 142
    throw p0

    .line 143
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
