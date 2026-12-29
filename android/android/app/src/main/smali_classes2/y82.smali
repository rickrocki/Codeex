.class public final Ly82;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public X:Z

.field public final synthetic Y:La92;

.field public final synthetic Z:Lcom/facebook/react/bridge/Promise;


# direct methods
.method public synthetic constructor <init>(La92;Lcom/facebook/react/bridge/Promise;Lq60;B)V
    .locals 0

    .line 1
    iput-byte p4, p0, Ly82;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Ly82;->Y:La92;

    .line 4
    .line 5
    iput-object p2, p0, Ly82;->Z:Lcom/facebook/react/bridge/Promise;

    .line 6
    .line 7
    const/4 p1, 0x1

    .line 8
    invoke-direct {p0, p1, p3}, Lht2;-><init>(ILq60;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 3

    .line 1
    iget-byte v0, p0, Ly82;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Ly82;->Z:Lcom/facebook/react/bridge/Promise;

    .line 4
    .line 5
    iget-object p0, p0, Ly82;->Y:La92;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    new-instance v0, Ly82;

    .line 11
    .line 12
    const/4 v2, 0x1

    .line 13
    invoke-direct {v0, p0, v1, p1, v2}, Ly82;-><init>(La92;Lcom/facebook/react/bridge/Promise;Lq60;B)V

    .line 14
    .line 15
    .line 16
    return-object v0

    .line 17
    :pswitch_0
    new-instance v0, Ly82;

    .line 18
    .line 19
    const/4 v2, 0x0

    .line 20
    invoke-direct {v0, p0, v1, p1, v2}, Ly82;-><init>(La92;Lcom/facebook/react/bridge/Promise;Lq60;B)V

    .line 21
    .line 22
    .line 23
    return-object v0

    .line 24
    nop

    .line 25
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Ly82;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    check-cast p1, Lq60;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-virtual {p0, p1}, Ly82;->create(Lq60;)Lq60;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    check-cast p0, Ly82;

    .line 15
    .line 16
    invoke-virtual {p0, v1}, Ly82;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0

    .line 21
    :pswitch_0
    invoke-virtual {p0, p1}, Ly82;->create(Lq60;)Lq60;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    check-cast p0, Ly82;

    .line 26
    .line 27
    invoke-virtual {p0, v1}, Ly82;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    return-object p0

    .line 32
    nop

    .line 33
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 8

    .line 1
    iget-byte v0, p0, Ly82;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Ly82;->Z:Lcom/facebook/react/bridge/Promise;

    .line 4
    .line 5
    iget-object v2, p0, Ly82;->Y:La92;

    .line 6
    .line 7
    const-string v3, "call to \'resume\' before \'invoke\' with coroutine"

    .line 8
    .line 9
    sget-object v4, Lq70;->W:Lq70;

    .line 10
    .line 11
    sget-object v5, Ln13;->a:Ln13;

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
    iget-boolean p1, p0, Ly82;->X:Z

    .line 22
    .line 23
    if-eqz p1, :cond_0

    .line 24
    .line 25
    if-eq p1, v6, :cond_2

    .line 26
    .line 27
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    move-object v4, v7

    .line 31
    goto :goto_0

    .line 32
    :cond_0
    iget-object p1, v2, La92;->a:Lrl2;

    .line 33
    .line 34
    iput-boolean v6, p0, Ly82;->X:Z

    .line 35
    .line 36
    iget-object v0, p1, Lrl2;->b:Lzn1;

    .line 37
    .line 38
    new-instance v2, Lpl2;

    .line 39
    .line 40
    const/4 v3, 0x0

    .line 41
    invoke-direct {v2, p1, v7, v3}, Lpl2;-><init>(Lrl2;Lq60;B)V

    .line 42
    .line 43
    .line 44
    invoke-static {v0, v2, p0}, Lux3;->a(Lzn1;Lkotlin/jvm/functions/Function1;Lq60;)Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object p0

    .line 48
    if-eq p0, v4, :cond_1

    .line 49
    .line 50
    move-object p0, v5

    .line 51
    :cond_1
    if-eq p0, v4, :cond_3

    .line 52
    .line 53
    :cond_2
    invoke-interface {v1, v7}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 54
    .line 55
    .line 56
    move-object v4, v5

    .line 57
    :cond_3
    :goto_0
    return-object v4

    .line 58
    :pswitch_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 59
    .line 60
    .line 61
    iget-boolean v0, p0, Ly82;->X:Z

    .line 62
    .line 63
    if-eqz v0, :cond_4

    .line 64
    .line 65
    if-eq v0, v6, :cond_5

    .line 66
    .line 67
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 68
    .line 69
    .line 70
    move-object v4, v7

    .line 71
    goto :goto_2

    .line 72
    :cond_4
    iget-object p1, v2, La92;->a:Lrl2;

    .line 73
    .line 74
    iput-boolean v6, p0, Ly82;->X:Z

    .line 75
    .line 76
    iget-object v0, p1, Lrl2;->b:Lzn1;

    .line 77
    .line 78
    new-instance v2, Lpl2;

    .line 79
    .line 80
    invoke-direct {v2, p1, v7, v6}, Lpl2;-><init>(Lrl2;Lq60;B)V

    .line 81
    .line 82
    .line 83
    invoke-static {v0, v2, p0}, Lux3;->a(Lzn1;Lkotlin/jvm/functions/Function1;Lq60;)Ljava/lang/Object;

    .line 84
    .line 85
    .line 86
    move-result-object p1

    .line 87
    if-eq p1, v4, :cond_7

    .line 88
    .line 89
    :cond_5
    check-cast p1, Ljava/util/List;

    .line 90
    .line 91
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 92
    .line 93
    .line 94
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createArray()Lcom/facebook/react/bridge/WritableArray;

    .line 95
    .line 96
    .line 97
    move-result-object p0

    .line 98
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 99
    .line 100
    .line 101
    move-result-object p1

    .line 102
    :goto_1
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 103
    .line 104
    .line 105
    move-result v0

    .line 106
    if-eqz v0, :cond_6

    .line 107
    .line 108
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 109
    .line 110
    .line 111
    move-result-object v0

    .line 112
    check-cast v0, Ljava/lang/String;

    .line 113
    .line 114
    invoke-interface {p0, v0}, Lcom/facebook/react/bridge/WritableArray;->pushString(Ljava/lang/String;)V

    .line 115
    .line 116
    .line 117
    goto :goto_1

    .line 118
    :cond_6
    invoke-interface {v1, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 119
    .line 120
    .line 121
    move-object v4, v5

    .line 122
    :cond_7
    :goto_2
    return-object v4

    .line 123
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
