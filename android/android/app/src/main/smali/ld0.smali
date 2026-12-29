.class public final Lld0;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public X:Z

.field public synthetic Y:Ljava/lang/Object;

.field public final synthetic Z:Ljava/lang/Object;

.field public final synthetic a0:Ljava/lang/Object;

.field public final synthetic b0:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Lnd0;Lq60;Ljava/util/List;Ljava/util/List;Ljava/util/List;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-byte v0, p0, Lld0;->W:B

    .line 3
    .line 4
    iput-object p1, p0, Lld0;->Y:Ljava/lang/Object;

    .line 5
    .line 6
    iput-object p3, p0, Lld0;->Z:Ljava/lang/Object;

    .line 7
    .line 8
    iput-object p4, p0, Lld0;->a0:Ljava/lang/Object;

    .line 9
    .line 10
    iput-object p5, p0, Lld0;->b0:Ljava/lang/Object;

    .line 11
    .line 12
    const/4 p1, 0x2

    .line 13
    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public constructor <init>(Lwf2;Lzw;Lo80;Lq60;)V
    .locals 1

    const/4 v0, 0x1

    iput-byte v0, p0, Lld0;->W:B

    .line 17
    iput-object p1, p0, Lld0;->Z:Ljava/lang/Object;

    iput-object p2, p0, Lld0;->a0:Ljava/lang/Object;

    iput-object p3, p0, Lld0;->b0:Ljava/lang/Object;

    const/4 p1, 0x2

    invoke-direct {p0, p1, p4}, Lht2;-><init>(ILq60;)V

    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 10

    .line 1
    iget-byte v0, p0, Lld0;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lld0;->b0:Ljava/lang/Object;

    .line 4
    .line 5
    iget-object v2, p0, Lld0;->a0:Ljava/lang/Object;

    .line 6
    .line 7
    iget-object v3, p0, Lld0;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    new-instance p0, Lld0;

    .line 13
    .line 14
    check-cast v3, Lwf2;

    .line 15
    .line 16
    check-cast v2, Lzw;

    .line 17
    .line 18
    check-cast v1, Lo80;

    .line 19
    .line 20
    invoke-direct {p0, v3, v2, v1, p2}, Lld0;-><init>(Lwf2;Lzw;Lo80;Lq60;)V

    .line 21
    .line 22
    .line 23
    iput-object p1, p0, Lld0;->Y:Ljava/lang/Object;

    .line 24
    .line 25
    return-object p0

    .line 26
    :pswitch_0
    new-instance v4, Lld0;

    .line 27
    .line 28
    iget-object p0, p0, Lld0;->Y:Ljava/lang/Object;

    .line 29
    .line 30
    move-object v5, p0

    .line 31
    check-cast v5, Lnd0;

    .line 32
    .line 33
    move-object v7, v3

    .line 34
    check-cast v7, Ljava/util/List;

    .line 35
    .line 36
    move-object v8, v2

    .line 37
    check-cast v8, Ljava/util/List;

    .line 38
    .line 39
    move-object v9, v1

    .line 40
    check-cast v9, Ljava/util/List;

    .line 41
    .line 42
    move-object v6, p2

    .line 43
    invoke-direct/range {v4 .. v9}, Lld0;-><init>(Lnd0;Lq60;Ljava/util/List;Ljava/util/List;Ljava/util/List;)V

    .line 44
    .line 45
    .line 46
    return-object v4

    .line 47
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lld0;->W:B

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
    invoke-virtual {p0, p1, p2}, Lld0;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Lld0;

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Lld0;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :pswitch_0
    invoke-virtual {p0, p1, p2}, Lld0;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    check-cast p0, Lld0;

    .line 28
    .line 29
    invoke-virtual {p0, v1}, Lld0;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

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
    iget-byte v0, p0, Lld0;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lld0;->b0:Ljava/lang/Object;

    .line 4
    .line 5
    iget-object v2, p0, Lld0;->a0:Ljava/lang/Object;

    .line 6
    .line 7
    iget-object v3, p0, Lld0;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    const/4 v4, 0x0

    .line 10
    const-string v5, "call to \'resume\' before \'invoke\' with coroutine"

    .line 11
    .line 12
    sget-object v6, Lq70;->W:Lq70;

    .line 13
    .line 14
    const/4 v7, 0x1

    .line 15
    packed-switch v0, :pswitch_data_0

    .line 16
    .line 17
    .line 18
    iget-boolean v0, p0, Lld0;->X:Z

    .line 19
    .line 20
    if-eqz v0, :cond_1

    .line 21
    .line 22
    if-ne v0, v7, :cond_0

    .line 23
    .line 24
    iget-object p0, p0, Lld0;->Y:Ljava/lang/Object;

    .line 25
    .line 26
    check-cast p0, Lq60;

    .line 27
    .line 28
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 29
    .line 30
    .line 31
    goto :goto_0

    .line 32
    :cond_0
    invoke-static {v5}, Lyt2;->d(Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    goto :goto_1

    .line 36
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 37
    .line 38
    .line 39
    iget-object p1, p0, Lld0;->Y:Ljava/lang/Object;

    .line 40
    .line 41
    check-cast p1, Lp70;

    .line 42
    .line 43
    invoke-interface {p1}, Lp70;->f()Lg70;

    .line 44
    .line 45
    .line 46
    move-result-object p1

    .line 47
    sget-object v0, Lhw1;->Z:Lhw1;

    .line 48
    .line 49
    invoke-interface {p1, v0}, Lg70;->J(Lf70;)Le70;

    .line 50
    .line 51
    .line 52
    move-result-object p1

    .line 53
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 54
    .line 55
    .line 56
    check-cast p1, Li70;

    .line 57
    .line 58
    check-cast v3, Lwf2;

    .line 59
    .line 60
    new-instance v0, Lsy2;

    .line 61
    .line 62
    invoke-direct {v0, p1}, Lsy2;-><init>(Li70;)V

    .line 63
    .line 64
    .line 65
    check-cast p1, Lm;

    .line 66
    .line 67
    invoke-static {p1, v0}, Lqy3;->e(Le70;Lg70;)Lg70;

    .line 68
    .line 69
    .line 70
    move-result-object p1

    .line 71
    iget-object v0, v3, Lwf2;->h:Ljava/lang/ThreadLocal;

    .line 72
    .line 73
    new-instance v3, Lww2;

    .line 74
    .line 75
    invoke-direct {v3, p1, v0}, Lww2;-><init>(Ljava/lang/Object;Ljava/lang/ThreadLocal;)V

    .line 76
    .line 77
    .line 78
    invoke-interface {p1, v3}, Lg70;->E(Lg70;)Lg70;

    .line 79
    .line 80
    .line 81
    move-result-object p1

    .line 82
    move-object v0, v2

    .line 83
    check-cast v0, Lzw;

    .line 84
    .line 85
    check-cast v1, Lo80;

    .line 86
    .line 87
    iput-object v0, p0, Lld0;->Y:Ljava/lang/Object;

    .line 88
    .line 89
    iput-boolean v7, p0, Lld0;->X:Z

    .line 90
    .line 91
    invoke-static {p1, v1, p0}, Lwv3;->d(Lg70;Lkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 92
    .line 93
    .line 94
    move-result-object p1

    .line 95
    if-ne p1, v6, :cond_2

    .line 96
    .line 97
    move-object v4, v6

    .line 98
    goto :goto_1

    .line 99
    :cond_2
    move-object p0, v0

    .line 100
    :goto_0
    invoke-interface {p0, p1}, Lq60;->resumeWith(Ljava/lang/Object;)V

    .line 101
    .line 102
    .line 103
    sget-object v4, Ln13;->a:Ln13;

    .line 104
    .line 105
    :goto_1
    return-object v4

    .line 106
    :pswitch_0
    iget-boolean v0, p0, Lld0;->X:Z

    .line 107
    .line 108
    if-eqz v0, :cond_4

    .line 109
    .line 110
    if-ne v0, v7, :cond_3

    .line 111
    .line 112
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 113
    .line 114
    .line 115
    goto :goto_2

    .line 116
    :cond_3
    invoke-static {v5}, Lyt2;->d(Ljava/lang/String;)V

    .line 117
    .line 118
    .line 119
    move-object p1, v4

    .line 120
    goto :goto_2

    .line 121
    :cond_4
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 122
    .line 123
    .line 124
    iget-object p1, p0, Lld0;->Y:Ljava/lang/Object;

    .line 125
    .line 126
    check-cast p1, Lnd0;

    .line 127
    .line 128
    invoke-virtual {p1}, Lnd0;->m()Le33;

    .line 129
    .line 130
    .line 131
    move-result-object p1

    .line 132
    check-cast v3, Ljava/util/List;

    .line 133
    .line 134
    check-cast v2, Ljava/util/List;

    .line 135
    .line 136
    check-cast v1, Ljava/util/List;

    .line 137
    .line 138
    invoke-virtual {p1, v3, v2, v1}, Le33;->b(Ljava/util/List;Ljava/util/List;Ljava/util/List;)Lad0;

    .line 139
    .line 140
    .line 141
    move-result-object p1

    .line 142
    iput-boolean v7, p0, Lld0;->X:Z

    .line 143
    .line 144
    check-cast p1, Lp30;

    .line 145
    .line 146
    invoke-virtual {p1, p0}, Loh1;->m(Lq60;)Ljava/lang/Object;

    .line 147
    .line 148
    .line 149
    move-result-object p1

    .line 150
    if-ne p1, v6, :cond_5

    .line 151
    .line 152
    move-object p1, v6

    .line 153
    :cond_5
    :goto_2
    return-object p1

    .line 154
    nop

    .line 155
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
