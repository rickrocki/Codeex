.class public final Lay;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public X:Lcn;

.field public Y:B

.field public final synthetic Z:Lcn;

.field public final synthetic a0:Luy;

.field public final synthetic b0:I

.field public final synthetic c0:I


# direct methods
.method public synthetic constructor <init>(Lcn;Lq60;Luy;IIB)V
    .locals 0

    .line 1
    iput-byte p6, p0, Lay;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lay;->Z:Lcn;

    .line 4
    .line 5
    iput-object p3, p0, Lay;->a0:Luy;

    .line 6
    .line 7
    iput p4, p0, Lay;->b0:I

    .line 8
    .line 9
    iput p5, p0, Lay;->c0:I

    .line 10
    .line 11
    const/4 p1, 0x2

    .line 12
    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    .line 13
    .line 14
    .line 15
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 8

    .line 1
    iget-byte p1, p0, Lay;->W:B

    .line 2
    .line 3
    packed-switch p1, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    new-instance v0, Lay;

    .line 7
    .line 8
    iget v5, p0, Lay;->c0:I

    .line 9
    .line 10
    const/4 v6, 0x1

    .line 11
    iget-object v1, p0, Lay;->Z:Lcn;

    .line 12
    .line 13
    iget-object v3, p0, Lay;->a0:Luy;

    .line 14
    .line 15
    iget v4, p0, Lay;->b0:I

    .line 16
    .line 17
    move-object v2, p2

    .line 18
    invoke-direct/range {v0 .. v6}, Lay;-><init>(Lcn;Lq60;Luy;IIB)V

    .line 19
    .line 20
    .line 21
    return-object v0

    .line 22
    :pswitch_0
    move-object v2, p2

    .line 23
    new-instance v1, Lay;

    .line 24
    .line 25
    iget v6, p0, Lay;->c0:I

    .line 26
    .line 27
    const/4 v7, 0x0

    .line 28
    move-object v3, v2

    .line 29
    iget-object v2, p0, Lay;->Z:Lcn;

    .line 30
    .line 31
    iget-object v4, p0, Lay;->a0:Luy;

    .line 32
    .line 33
    iget v5, p0, Lay;->b0:I

    .line 34
    .line 35
    invoke-direct/range {v1 .. v7}, Lay;-><init>(Lcn;Lq60;Luy;IIB)V

    .line 36
    .line 37
    .line 38
    return-object v1

    .line 39
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lay;->W:B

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
    invoke-virtual {p0, p1, p2}, Lay;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Lay;

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Lay;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :pswitch_0
    invoke-virtual {p0, p1, p2}, Lay;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    check-cast p0, Lay;

    .line 28
    .line 29
    invoke-virtual {p0, v1}, Lay;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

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
    .locals 12

    .line 1
    iget-byte v0, p0, Lay;->W:B

    .line 2
    .line 3
    sget-object v7, Ln13;->a:Ln13;

    .line 4
    .line 5
    iget-object v8, p0, Lay;->Z:Lcn;

    .line 6
    .line 7
    const-string v1, "call to \'resume\' before \'invoke\' with coroutine"

    .line 8
    .line 9
    sget-object v9, Lq70;->W:Lq70;

    .line 10
    .line 11
    const/4 v2, 0x1

    .line 12
    const/4 v10, 0x2

    .line 13
    const/4 v11, 0x0

    .line 14
    packed-switch v0, :pswitch_data_0

    .line 15
    .line 16
    .line 17
    iget-byte v0, p0, Lay;->Y:B

    .line 18
    .line 19
    if-eqz v0, :cond_2

    .line 20
    .line 21
    if-eq v0, v2, :cond_1

    .line 22
    .line 23
    if-ne v0, v10, :cond_0

    .line 24
    .line 25
    iget-object v0, p0, Lay;->X:Lcn;

    .line 26
    .line 27
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 28
    .line 29
    .line 30
    goto :goto_1

    .line 31
    :cond_0
    invoke-static {v1}, Lyt2;->d(Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    move-object v7, v11

    .line 35
    goto :goto_2

    .line 36
    :cond_1
    iget-object v8, p0, Lay;->X:Lcn;

    .line 37
    .line 38
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 39
    .line 40
    .line 41
    move-object v0, p1

    .line 42
    goto :goto_0

    .line 43
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 44
    .line 45
    .line 46
    sget-object v0, Lux;->W:Lux;

    .line 47
    .line 48
    invoke-static {v0}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 49
    .line 50
    .line 51
    move-result-object v1

    .line 52
    iput-object v8, p0, Lay;->X:Lcn;

    .line 53
    .line 54
    iput-byte v2, p0, Lay;->Y:B

    .line 55
    .line 56
    iget-object v0, p0, Lay;->a0:Luy;

    .line 57
    .line 58
    iget v2, p0, Lay;->b0:I

    .line 59
    .line 60
    iget v3, p0, Lay;->c0:I

    .line 61
    .line 62
    const/4 v4, 0x1

    .line 63
    const/4 v5, 0x0

    .line 64
    move-object v6, p0

    .line 65
    invoke-virtual/range {v0 .. v6}, Luy;->h(Ljava/util/List;IIILtx;Ls60;)Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    move-result-object v0

    .line 69
    if-eq v0, v9, :cond_3

    .line 70
    .line 71
    :goto_0
    check-cast v0, Ljava/util/Collection;

    .line 72
    .line 73
    iput-object v8, p0, Lay;->X:Lcn;

    .line 74
    .line 75
    iput-byte v10, p0, Lay;->Y:B

    .line 76
    .line 77
    invoke-static {v0, p0}, Llv3;->h(Ljava/util/Collection;Lq60;)Ljava/lang/Object;

    .line 78
    .line 79
    .line 80
    move-result-object v0

    .line 81
    if-ne v0, v9, :cond_4

    .line 82
    .line 83
    :cond_3
    move-object v7, v9

    .line 84
    goto :goto_2

    .line 85
    :cond_4
    move-object v0, v8

    .line 86
    :goto_1
    invoke-virtual {v0, v11}, Lcn;->b(Ljava/lang/Object;)Z

    .line 87
    .line 88
    .line 89
    :goto_2
    return-object v7

    .line 90
    :pswitch_0
    iget-byte v0, p0, Lay;->Y:B

    .line 91
    .line 92
    if-eqz v0, :cond_7

    .line 93
    .line 94
    if-eq v0, v2, :cond_6

    .line 95
    .line 96
    if-ne v0, v10, :cond_5

    .line 97
    .line 98
    iget-object v0, p0, Lay;->X:Lcn;

    .line 99
    .line 100
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 101
    .line 102
    .line 103
    goto :goto_4

    .line 104
    :cond_5
    invoke-static {v1}, Lyt2;->d(Ljava/lang/String;)V

    .line 105
    .line 106
    .line 107
    move-object v7, v11

    .line 108
    goto :goto_5

    .line 109
    :cond_6
    iget-object v8, p0, Lay;->X:Lcn;

    .line 110
    .line 111
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 112
    .line 113
    .line 114
    move-object v0, p1

    .line 115
    goto :goto_3

    .line 116
    :cond_7
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 117
    .line 118
    .line 119
    sget-object v0, Lux;->Y:Lux;

    .line 120
    .line 121
    invoke-static {v0}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 122
    .line 123
    .line 124
    move-result-object v1

    .line 125
    iput-object v8, p0, Lay;->X:Lcn;

    .line 126
    .line 127
    iput-byte v2, p0, Lay;->Y:B

    .line 128
    .line 129
    iget-object v0, p0, Lay;->a0:Luy;

    .line 130
    .line 131
    iget v2, p0, Lay;->b0:I

    .line 132
    .line 133
    iget v3, p0, Lay;->c0:I

    .line 134
    .line 135
    const/4 v4, 0x1

    .line 136
    const/4 v5, 0x0

    .line 137
    move-object v6, p0

    .line 138
    invoke-virtual/range {v0 .. v6}, Luy;->h(Ljava/util/List;IIILtx;Ls60;)Ljava/lang/Object;

    .line 139
    .line 140
    .line 141
    move-result-object v0

    .line 142
    if-eq v0, v9, :cond_8

    .line 143
    .line 144
    :goto_3
    check-cast v0, Ljava/util/Collection;

    .line 145
    .line 146
    iput-object v8, p0, Lay;->X:Lcn;

    .line 147
    .line 148
    iput-byte v10, p0, Lay;->Y:B

    .line 149
    .line 150
    invoke-static {v0, p0}, Llv3;->h(Ljava/util/Collection;Lq60;)Ljava/lang/Object;

    .line 151
    .line 152
    .line 153
    move-result-object v0

    .line 154
    if-ne v0, v9, :cond_9

    .line 155
    .line 156
    :cond_8
    move-object v7, v9

    .line 157
    goto :goto_5

    .line 158
    :cond_9
    move-object v0, v8

    .line 159
    :goto_4
    invoke-virtual {v0, v11}, Lcn;->b(Ljava/lang/Object;)Z

    .line 160
    .line 161
    .line 162
    :goto_5
    return-object v7

    .line 163
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
