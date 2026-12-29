.class public final Lda0;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public X:B

.field public final synthetic Y:Lma0;


# direct methods
.method public synthetic constructor <init>(Lma0;Lq60;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lda0;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lda0;->Y:Lma0;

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
    iget-byte p1, p0, Lda0;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lda0;->Y:Lma0;

    .line 4
    .line 5
    packed-switch p1, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    new-instance p1, Lda0;

    .line 9
    .line 10
    const/4 v0, 0x1

    .line 11
    invoke-direct {p1, p0, p2, v0}, Lda0;-><init>(Lma0;Lq60;B)V

    .line 12
    .line 13
    .line 14
    return-object p1

    .line 15
    :pswitch_0
    new-instance p1, Lda0;

    .line 16
    .line 17
    const/4 v0, 0x0

    .line 18
    invoke-direct {p1, p0, p2, v0}, Lda0;-><init>(Lma0;Lq60;B)V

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
    iget-byte v0, p0, Lda0;->W:B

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
    invoke-virtual {p0, p1, p2}, Lda0;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Lda0;

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Lda0;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :pswitch_0
    invoke-virtual {p0, p1, p2}, Lda0;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    check-cast p0, Lda0;

    .line 28
    .line 29
    invoke-virtual {p0, v1}, Lda0;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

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
    .locals 9

    .line 1
    iget-byte v0, p0, Lda0;->W:B

    .line 2
    .line 3
    const/4 v1, -0x1

    .line 4
    const/4 v2, 0x0

    .line 5
    const-string v3, "call to \'resume\' before \'invoke\' with coroutine"

    .line 6
    .line 7
    sget-object v4, Lq70;->W:Lq70;

    .line 8
    .line 9
    iget-object v5, p0, Lda0;->Y:Lma0;

    .line 10
    .line 11
    const/4 v6, 0x2

    .line 12
    const/4 v7, 0x1

    .line 13
    packed-switch v0, :pswitch_data_0

    .line 14
    .line 15
    .line 16
    iget-object v0, v5, Lma0;->g:Lna0;

    .line 17
    .line 18
    iget-byte v8, p0, Lda0;->X:B

    .line 19
    .line 20
    if-eqz v8, :cond_2

    .line 21
    .line 22
    if-eq v8, v7, :cond_1

    .line 23
    .line 24
    if-ne v8, v6, :cond_0

    .line 25
    .line 26
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 27
    .line 28
    .line 29
    goto :goto_1

    .line 30
    :cond_0
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    goto :goto_2

    .line 34
    :cond_1
    :try_start_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 35
    .line 36
    .line 37
    goto :goto_0

    .line 38
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {v0}, Lna0;->a()Lpo2;

    .line 42
    .line 43
    .line 44
    move-result-object p1

    .line 45
    instance-of p1, p1, Ljs0;

    .line 46
    .line 47
    if-eqz p1, :cond_3

    .line 48
    .line 49
    invoke-virtual {v0}, Lna0;->a()Lpo2;

    .line 50
    .line 51
    .line 52
    move-result-object v2

    .line 53
    goto :goto_2

    .line 54
    :cond_3
    :try_start_1
    iput-byte v7, p0, Lda0;->X:B

    .line 55
    .line 56
    invoke-virtual {v5, p0}, Lma0;->f(Ls60;)Ljava/lang/Object;

    .line 57
    .line 58
    .line 59
    move-result-object p1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 60
    if-eq p1, v4, :cond_4

    .line 61
    .line 62
    :goto_0
    iput-byte v6, p0, Lda0;->X:B

    .line 63
    .line 64
    const/4 p1, 0x0

    .line 65
    invoke-virtual {v5, p1, p0}, Lma0;->g(ZLq60;)Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    move-result-object p1

    .line 69
    if-ne p1, v4, :cond_5

    .line 70
    .line 71
    :cond_4
    move-object v2, v4

    .line 72
    goto :goto_2

    .line 73
    :cond_5
    :goto_1
    move-object v2, p1

    .line 74
    check-cast v2, Lpo2;

    .line 75
    .line 76
    goto :goto_2

    .line 77
    :catchall_0
    move-exception p0

    .line 78
    new-instance v2, Lxa2;

    .line 79
    .line 80
    invoke-direct {v2, v1, p0}, Lxa2;-><init>(ILjava/lang/Throwable;)V

    .line 81
    .line 82
    .line 83
    :goto_2
    return-object v2

    .line 84
    :pswitch_0
    iget-byte v0, p0, Lda0;->X:B

    .line 85
    .line 86
    sget-object v8, Ln13;->a:Ln13;

    .line 87
    .line 88
    if-eqz v0, :cond_9

    .line 89
    .line 90
    if-eq v0, v7, :cond_8

    .line 91
    .line 92
    if-ne v0, v6, :cond_7

    .line 93
    .line 94
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 95
    .line 96
    .line 97
    :cond_6
    move-object v2, v8

    .line 98
    goto :goto_4

    .line 99
    :cond_7
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 100
    .line 101
    .line 102
    goto :goto_4

    .line 103
    :cond_8
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 104
    .line 105
    .line 106
    goto :goto_3

    .line 107
    :cond_9
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 108
    .line 109
    .line 110
    iget-object p1, v5, Lma0;->h:Lpe;

    .line 111
    .line 112
    iput-byte v7, p0, Lda0;->X:B

    .line 113
    .line 114
    iget-object p1, p1, Lpe;->X:Ljava/lang/Object;

    .line 115
    .line 116
    check-cast p1, Lp30;

    .line 117
    .line 118
    invoke-virtual {p1, p0}, Loh1;->m(Lq60;)Ljava/lang/Object;

    .line 119
    .line 120
    .line 121
    move-result-object p1

    .line 122
    if-eq p1, v4, :cond_a

    .line 123
    .line 124
    move-object p1, v8

    .line 125
    :cond_a
    if-eq p1, v4, :cond_b

    .line 126
    .line 127
    :goto_3
    invoke-virtual {v5}, Lma0;->c()Lan2;

    .line 128
    .line 129
    .line 130
    move-result-object p1

    .line 131
    iget-object p1, p1, Lan2;->c:Leo2;

    .line 132
    .line 133
    invoke-static {p1, v1}, La14;->a(Lit0;I)Lit0;

    .line 134
    .line 135
    .line 136
    move-result-object p1

    .line 137
    new-instance v0, Lko;

    .line 138
    .line 139
    invoke-direct {v0, v5, v7}, Lko;-><init>(Ljava/lang/Object;B)V

    .line 140
    .line 141
    .line 142
    iput-byte v6, p0, Lda0;->X:B

    .line 143
    .line 144
    invoke-interface {p1, v0, p0}, Lit0;->f(Ljt0;Lq60;)Ljava/lang/Object;

    .line 145
    .line 146
    .line 147
    move-result-object p0

    .line 148
    if-ne p0, v4, :cond_6

    .line 149
    .line 150
    :cond_b
    move-object v2, v4

    .line 151
    :goto_4
    return-object v2

    .line 152
    nop

    .line 153
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
