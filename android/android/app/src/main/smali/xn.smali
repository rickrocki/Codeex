.class public final Lxn;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public X:Z

.field public final synthetic Y:Lao;


# direct methods
.method public synthetic constructor <init>(Lao;Lq60;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lxn;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lxn;->Y:Lao;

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
    iget-byte p1, p0, Lxn;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lxn;->Y:Lao;

    .line 4
    .line 5
    packed-switch p1, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    new-instance p1, Lxn;

    .line 9
    .line 10
    const/4 v0, 0x2

    .line 11
    invoke-direct {p1, p0, p2, v0}, Lxn;-><init>(Lao;Lq60;B)V

    .line 12
    .line 13
    .line 14
    return-object p1

    .line 15
    :pswitch_0
    new-instance p1, Lxn;

    .line 16
    .line 17
    const/4 v0, 0x1

    .line 18
    invoke-direct {p1, p0, p2, v0}, Lxn;-><init>(Lao;Lq60;B)V

    .line 19
    .line 20
    .line 21
    return-object p1

    .line 22
    :pswitch_1
    new-instance p1, Lxn;

    .line 23
    .line 24
    const/4 v0, 0x0

    .line 25
    invoke-direct {p1, p0, p2, v0}, Lxn;-><init>(Lao;Lq60;B)V

    .line 26
    .line 27
    .line 28
    return-object p1

    .line 29
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 3

    .line 1
    iget-byte v0, p0, Lxn;->W:B

    .line 2
    .line 3
    sget-object v1, Lq70;->W:Lq70;

    .line 4
    .line 5
    sget-object v2, Ln13;->a:Ln13;

    .line 6
    .line 7
    check-cast p1, Lp70;

    .line 8
    .line 9
    check-cast p2, Lq60;

    .line 10
    .line 11
    packed-switch v0, :pswitch_data_0

    .line 12
    .line 13
    .line 14
    invoke-virtual {p0, p1, p2}, Lxn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    check-cast p0, Lxn;

    .line 19
    .line 20
    invoke-virtual {p0, v2}, Lxn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    return-object p0

    .line 25
    :pswitch_0
    invoke-virtual {p0, p1, p2}, Lxn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    check-cast p0, Lxn;

    .line 30
    .line 31
    invoke-virtual {p0, v2}, Lxn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    return-object v1

    .line 35
    :pswitch_1
    invoke-virtual {p0, p1, p2}, Lxn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    check-cast p0, Lxn;

    .line 40
    .line 41
    invoke-virtual {p0, v2}, Lxn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    return-object v1

    .line 45
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 6

    .line 1
    iget-byte v0, p0, Lxn;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x1

    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    sget-object v0, Lq70;->W:Lq70;

    .line 9
    .line 10
    iget-boolean v3, p0, Lxn;->X:Z

    .line 11
    .line 12
    if-eqz v3, :cond_1

    .line 13
    .line 14
    if-ne v3, v2, :cond_0

    .line 15
    .line 16
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 17
    .line 18
    .line 19
    goto :goto_1

    .line 20
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 21
    .line 22
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 23
    .line 24
    .line 25
    goto :goto_2

    .line 26
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 27
    .line 28
    .line 29
    iget-object p1, p0, Lxn;->Y:Lao;

    .line 30
    .line 31
    iput-boolean v2, p0, Lxn;->X:Z

    .line 32
    .line 33
    sget v1, Lao;->I:I

    .line 34
    .line 35
    new-instance v1, Lpc2;

    .line 36
    .line 37
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 38
    .line 39
    .line 40
    iget-object v3, p1, Lao;->r:Ljava/lang/Object;

    .line 41
    .line 42
    monitor-enter v3

    .line 43
    :try_start_0
    iget-object v4, p1, Lao;->A:Lj83;

    .line 44
    .line 45
    iget-object v5, p1, Lao;->B:Lhz;

    .line 46
    .line 47
    iput-object v5, v1, Lpc2;->W:Ljava/lang/Object;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 48
    .line 49
    monitor-exit v3

    .line 50
    if-eqz v4, :cond_2

    .line 51
    .line 52
    if-eqz v5, :cond_2

    .line 53
    .line 54
    iget-object v3, v4, Lj83;->i:Lit0;

    .line 55
    .line 56
    new-instance v4, Lnn;

    .line 57
    .line 58
    invoke-direct {v4, v1, p1, v2}, Lnn;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 59
    .line 60
    .line 61
    invoke-interface {v3, v4, p0}, Lit0;->f(Ljt0;Lq60;)Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    move-result-object p0

    .line 65
    if-eq p0, v0, :cond_3

    .line 66
    .line 67
    sget-object p0, Ln13;->a:Ln13;

    .line 68
    .line 69
    goto :goto_0

    .line 70
    :cond_2
    sget-object p0, Ln13;->a:Ln13;

    .line 71
    .line 72
    :cond_3
    :goto_0
    if-ne p0, v0, :cond_4

    .line 73
    .line 74
    move-object v1, v0

    .line 75
    goto :goto_2

    .line 76
    :cond_4
    :goto_1
    sget-object v1, Ln13;->a:Ln13;

    .line 77
    .line 78
    :goto_2
    return-object v1

    .line 79
    :catchall_0
    move-exception p0

    .line 80
    monitor-exit v3

    .line 81
    throw p0

    .line 82
    :pswitch_0
    sget-object v0, Lq70;->W:Lq70;

    .line 83
    .line 84
    iget-boolean v3, p0, Lxn;->X:Z

    .line 85
    .line 86
    if-eqz v3, :cond_6

    .line 87
    .line 88
    if-eq v3, v2, :cond_5

    .line 89
    .line 90
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 91
    .line 92
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 93
    .line 94
    .line 95
    goto :goto_3

    .line 96
    :cond_5
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 97
    .line 98
    .line 99
    new-instance p0, Lqh;

    .line 100
    .line 101
    invoke-direct {p0}, Ljava/lang/RuntimeException;-><init>()V

    .line 102
    .line 103
    .line 104
    throw p0

    .line 105
    :cond_6
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 106
    .line 107
    .line 108
    iget-object p1, p0, Lxn;->Y:Lao;

    .line 109
    .line 110
    iget-object v1, p1, Lao;->j:Llo;

    .line 111
    .line 112
    iget-object v1, v1, Llo;->e0:Lcb2;

    .line 113
    .line 114
    new-instance v3, Lwn;

    .line 115
    .line 116
    invoke-direct {v3, p1, v2}, Lwn;-><init>(Lao;B)V

    .line 117
    .line 118
    .line 119
    iput-boolean v2, p0, Lxn;->X:Z

    .line 120
    .line 121
    iget-object p1, v1, Lcb2;->W:Lgl2;

    .line 122
    .line 123
    invoke-virtual {p1, v3, p0}, Lgl2;->f(Ljt0;Lq60;)Ljava/lang/Object;

    .line 124
    .line 125
    .line 126
    move-object v1, v0

    .line 127
    :goto_3
    return-object v1

    .line 128
    :pswitch_1
    sget-object v0, Lq70;->W:Lq70;

    .line 129
    .line 130
    iget-boolean v3, p0, Lxn;->X:Z

    .line 131
    .line 132
    if-eqz v3, :cond_8

    .line 133
    .line 134
    if-eq v3, v2, :cond_7

    .line 135
    .line 136
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 137
    .line 138
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 139
    .line 140
    .line 141
    goto :goto_4

    .line 142
    :cond_7
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 143
    .line 144
    .line 145
    new-instance p0, Lqh;

    .line 146
    .line 147
    invoke-direct {p0}, Ljava/lang/RuntimeException;-><init>()V

    .line 148
    .line 149
    .line 150
    throw p0

    .line 151
    :cond_8
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 152
    .line 153
    .line 154
    iget-object p1, p0, Lxn;->Y:Lao;

    .line 155
    .line 156
    iget-object v1, p1, Lao;->j:Llo;

    .line 157
    .line 158
    iget-object v1, v1, Llo;->c0:Ldb2;

    .line 159
    .line 160
    new-instance v3, Lwn;

    .line 161
    .line 162
    const/4 v4, 0x0

    .line 163
    invoke-direct {v3, p1, v4}, Lwn;-><init>(Lao;B)V

    .line 164
    .line 165
    .line 166
    iput-boolean v2, p0, Lxn;->X:Z

    .line 167
    .line 168
    iget-object p1, v1, Ldb2;->W:Lso2;

    .line 169
    .line 170
    invoke-virtual {p1, v3, p0}, Lso2;->f(Ljt0;Lq60;)Ljava/lang/Object;

    .line 171
    .line 172
    .line 173
    move-object v1, v0

    .line 174
    :goto_4
    return-object v1

    .line 175
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
