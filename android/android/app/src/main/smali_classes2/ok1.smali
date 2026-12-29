.class public final Lok1;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public X:Z

.field public final synthetic Y:Lqk1;

.field public final synthetic Z:Lcom/facebook/react/bridge/Promise;


# direct methods
.method public synthetic constructor <init>(Lqk1;Lcom/facebook/react/bridge/Promise;Lq60;B)V
    .locals 0

    .line 1
    iput-byte p4, p0, Lok1;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lok1;->Y:Lqk1;

    .line 4
    .line 5
    iput-object p2, p0, Lok1;->Z:Lcom/facebook/react/bridge/Promise;

    .line 6
    .line 7
    const/4 p1, 0x2

    .line 8
    invoke-direct {p0, p1, p3}, Lht2;-><init>(ILq60;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 2

    .line 1
    iget-byte p1, p0, Lok1;->W:B

    .line 2
    .line 3
    iget-object v0, p0, Lok1;->Z:Lcom/facebook/react/bridge/Promise;

    .line 4
    .line 5
    iget-object p0, p0, Lok1;->Y:Lqk1;

    .line 6
    .line 7
    packed-switch p1, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    new-instance p1, Lok1;

    .line 11
    .line 12
    const/4 v1, 0x1

    .line 13
    invoke-direct {p1, p0, v0, p2, v1}, Lok1;-><init>(Lqk1;Lcom/facebook/react/bridge/Promise;Lq60;B)V

    .line 14
    .line 15
    .line 16
    return-object p1

    .line 17
    :pswitch_0
    new-instance p1, Lok1;

    .line 18
    .line 19
    const/4 v1, 0x0

    .line 20
    invoke-direct {p1, p0, v0, p2, v1}, Lok1;-><init>(Lqk1;Lcom/facebook/react/bridge/Promise;Lq60;B)V

    .line 21
    .line 22
    .line 23
    return-object p1

    .line 24
    nop

    .line 25
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lok1;->W:B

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
    invoke-virtual {p0, p1, p2}, Lok1;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Lok1;

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Lok1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :pswitch_0
    invoke-virtual {p0, p1, p2}, Lok1;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    check-cast p0, Lok1;

    .line 28
    .line 29
    invoke-virtual {p0, v1}, Lok1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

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
    .locals 8

    .line 1
    iget-byte v0, p0, Lok1;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    iget-object v2, p0, Lok1;->Z:Lcom/facebook/react/bridge/Promise;

    .line 6
    .line 7
    iget-object v3, p0, Lok1;->Y:Lqk1;

    .line 8
    .line 9
    const-string v4, "call to \'resume\' before \'invoke\' with coroutine"

    .line 10
    .line 11
    sget-object v5, Lq70;->W:Lq70;

    .line 12
    .line 13
    const/4 v6, 0x1

    .line 14
    const/4 v7, 0x0

    .line 15
    packed-switch v0, :pswitch_data_0

    .line 16
    .line 17
    .line 18
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 19
    .line 20
    .line 21
    iget-boolean v0, p0, Lok1;->X:Z

    .line 22
    .line 23
    if-eqz v0, :cond_0

    .line 24
    .line 25
    if-eq v0, v6, :cond_1

    .line 26
    .line 27
    invoke-static {v4}, Lyt2;->d(Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    move-object v1, v7

    .line 31
    goto :goto_1

    .line 32
    :cond_0
    iget-object p1, v3, Lqk1;->X:La93;

    .line 33
    .line 34
    iput-boolean v6, p0, Lok1;->X:Z

    .line 35
    .line 36
    iget-object p1, p1, La93;->X:Ljava/lang/Object;

    .line 37
    .line 38
    check-cast p1, Lkp2;

    .line 39
    .line 40
    iget-object p1, p1, Lkp2;->a:Lwf2;

    .line 41
    .line 42
    new-instance v0, Lbb2;

    .line 43
    .line 44
    const/4 v3, 0x7

    .line 45
    invoke-direct {v0, v3}, Lbb2;-><init>(B)V

    .line 46
    .line 47
    .line 48
    invoke-static {p0, p1, v0, v6, v6}, Lbz3;->h(Lq60;Lwf2;Lkotlin/jvm/functions/Function1;ZZ)Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    move-result-object p1

    .line 52
    if-ne p1, v5, :cond_1

    .line 53
    .line 54
    move-object v1, v5

    .line 55
    goto :goto_1

    .line 56
    :cond_1
    check-cast p1, Ljava/util/List;

    .line 57
    .line 58
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createArray()Lcom/facebook/react/bridge/WritableArray;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 63
    .line 64
    .line 65
    move-result-object p1

    .line 66
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 67
    .line 68
    .line 69
    move-result v0

    .line 70
    if-eqz v0, :cond_2

    .line 71
    .line 72
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 73
    .line 74
    .line 75
    move-result-object v0

    .line 76
    check-cast v0, Ljava/lang/String;

    .line 77
    .line 78
    invoke-interface {p0, v0}, Lcom/facebook/react/bridge/WritableArray;->pushString(Ljava/lang/String;)V

    .line 79
    .line 80
    .line 81
    goto :goto_0

    .line 82
    :cond_2
    invoke-interface {v2, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 83
    .line 84
    .line 85
    :goto_1
    return-object v1

    .line 86
    :pswitch_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 87
    .line 88
    .line 89
    iget-boolean p1, p0, Lok1;->X:Z

    .line 90
    .line 91
    if-eqz p1, :cond_3

    .line 92
    .line 93
    if-eq p1, v6, :cond_6

    .line 94
    .line 95
    invoke-static {v4}, Lyt2;->d(Ljava/lang/String;)V

    .line 96
    .line 97
    .line 98
    move-object v1, v7

    .line 99
    goto :goto_2

    .line 100
    :cond_3
    iget-object p1, v3, Lqk1;->X:La93;

    .line 101
    .line 102
    iput-boolean v6, p0, Lok1;->X:Z

    .line 103
    .line 104
    iget-object p1, p1, La93;->X:Ljava/lang/Object;

    .line 105
    .line 106
    check-cast p1, Lkp2;

    .line 107
    .line 108
    iget-object p1, p1, Lkp2;->a:Lwf2;

    .line 109
    .line 110
    new-instance v0, Lbb2;

    .line 111
    .line 112
    const/16 v3, 0x9

    .line 113
    .line 114
    invoke-direct {v0, v3}, Lbb2;-><init>(B)V

    .line 115
    .line 116
    .line 117
    const/4 v3, 0x0

    .line 118
    invoke-static {p0, p1, v0, v3, v6}, Lbz3;->h(Lq60;Lwf2;Lkotlin/jvm/functions/Function1;ZZ)Ljava/lang/Object;

    .line 119
    .line 120
    .line 121
    move-result-object p0

    .line 122
    if-eq p0, v5, :cond_4

    .line 123
    .line 124
    move-object p0, v1

    .line 125
    :cond_4
    if-eq p0, v5, :cond_5

    .line 126
    .line 127
    move-object p0, v1

    .line 128
    :cond_5
    if-ne p0, v5, :cond_6

    .line 129
    .line 130
    move-object v1, v5

    .line 131
    goto :goto_2

    .line 132
    :cond_6
    invoke-interface {v2, v7}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 133
    .line 134
    .line 135
    :goto_2
    return-object v1

    .line 136
    nop

    .line 137
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
