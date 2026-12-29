.class public final Lfz;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public X:Z

.field public final synthetic Y:J

.field public synthetic Z:Ljava/lang/Object;

.field public final synthetic a0:Ljava/lang/Object;


# direct methods
.method public constructor <init>(JLhz;Lq60;)V
    .locals 1

    const/4 v0, 0x0

    iput-byte v0, p0, Lfz;->W:B

    .line 15
    iput-wide p1, p0, Lfz;->Y:J

    iput-object p3, p0, Lfz;->a0:Ljava/lang/Object;

    const/4 p1, 0x2

    invoke-direct {p0, p1, p4}, Lht2;-><init>(ILq60;)V

    return-void
.end method

.method public constructor <init>(Lbx2;Lkotlin/jvm/functions/Function1;JLq60;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-byte v0, p0, Lfz;->W:B

    .line 3
    .line 4
    iput-object p1, p0, Lfz;->Z:Ljava/lang/Object;

    .line 5
    .line 6
    iput-object p2, p0, Lfz;->a0:Ljava/lang/Object;

    .line 7
    .line 8
    iput-wide p3, p0, Lfz;->Y:J

    .line 9
    .line 10
    const/4 p1, 0x2

    .line 11
    invoke-direct {p0, p1, p5}, Lht2;-><init>(ILq60;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 8

    .line 1
    iget-byte v0, p0, Lfz;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lfz;->a0:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    new-instance v2, Lfz;

    .line 9
    .line 10
    iget-object p1, p0, Lfz;->Z:Ljava/lang/Object;

    .line 11
    .line 12
    move-object v3, p1

    .line 13
    check-cast v3, Lbx2;

    .line 14
    .line 15
    move-object v4, v1

    .line 16
    check-cast v4, Lkotlin/jvm/functions/Function1;

    .line 17
    .line 18
    iget-wide v5, p0, Lfz;->Y:J

    .line 19
    .line 20
    move-object v7, p2

    .line 21
    invoke-direct/range {v2 .. v7}, Lfz;-><init>(Lbx2;Lkotlin/jvm/functions/Function1;JLq60;)V

    .line 22
    .line 23
    .line 24
    return-object v2

    .line 25
    :pswitch_0
    move-object v7, p2

    .line 26
    new-instance p2, Lfz;

    .line 27
    .line 28
    iget-wide v2, p0, Lfz;->Y:J

    .line 29
    .line 30
    check-cast v1, Lhz;

    .line 31
    .line 32
    invoke-direct {p2, v2, v3, v1, v7}, Lfz;-><init>(JLhz;Lq60;)V

    .line 33
    .line 34
    .line 35
    iput-object p1, p2, Lfz;->Z:Ljava/lang/Object;

    .line 36
    .line 37
    return-object p2

    .line 38
    nop

    .line 39
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lfz;->W:B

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
    invoke-virtual {p0, p1, p2}, Lfz;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Lfz;

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Lfz;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :pswitch_0
    invoke-virtual {p0, p1, p2}, Lfz;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    check-cast p0, Lfz;

    .line 28
    .line 29
    invoke-virtual {p0, v1}, Lfz;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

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
    iget-byte v0, p0, Lfz;->W:B

    .line 2
    .line 3
    iget-wide v1, p0, Lfz;->Y:J

    .line 4
    .line 5
    iget-object v3, p0, Lfz;->a0:Ljava/lang/Object;

    .line 6
    .line 7
    const-string v4, "call to \'resume\' before \'invoke\' with coroutine"

    .line 8
    .line 9
    sget-object v5, Lq70;->W:Lq70;

    .line 10
    .line 11
    const/4 v6, 0x1

    .line 12
    const/4 v7, 0x0

    .line 13
    packed-switch v0, :pswitch_data_0

    .line 14
    .line 15
    .line 16
    iget-boolean v0, p0, Lfz;->X:Z

    .line 17
    .line 18
    if-eqz v0, :cond_1

    .line 19
    .line 20
    if-ne v0, v6, :cond_0

    .line 21
    .line 22
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 23
    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_0
    invoke-static {v4}, Lyt2;->d(Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    move-object p1, v7

    .line 30
    goto :goto_0

    .line 31
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 32
    .line 33
    .line 34
    iget-object p1, p0, Lfz;->Z:Ljava/lang/Object;

    .line 35
    .line 36
    check-cast p1, Lbx2;

    .line 37
    .line 38
    iget-object v0, p1, Lbx2;->d:Li70;

    .line 39
    .line 40
    check-cast v3, Lkotlin/jvm/functions/Function1;

    .line 41
    .line 42
    iget-object p1, p1, Lbx2;->b:Ln60;

    .line 43
    .line 44
    new-instance v4, Lt2;

    .line 45
    .line 46
    const/16 v8, 0xb

    .line 47
    .line 48
    invoke-direct {v4, v3, v7, v8}, Lt2;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 49
    .line 50
    .line 51
    const/4 v3, 0x2

    .line 52
    invoke-static {p1, v0, v4, v3}, Lwv3;->a(Lp70;Lg70;Lkotlin/jvm/functions/Function2;I)Lbd0;

    .line 53
    .line 54
    .line 55
    move-result-object p1

    .line 56
    new-instance v0, Lt2;

    .line 57
    .line 58
    const/16 v3, 0xc

    .line 59
    .line 60
    invoke-direct {v0, p1, v7, v3}, Lt2;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 61
    .line 62
    .line 63
    iput-boolean v6, p0, Lfz;->X:Z

    .line 64
    .line 65
    invoke-static {v1, v2}, Lhz3;->e(J)J

    .line 66
    .line 67
    .line 68
    move-result-wide v1

    .line 69
    invoke-static {v1, v2, v0, p0}, Lvy3;->d(JLkotlin/jvm/functions/Function2;Ls60;)Ljava/lang/Object;

    .line 70
    .line 71
    .line 72
    move-result-object p1

    .line 73
    if-ne p1, v5, :cond_2

    .line 74
    .line 75
    move-object p1, v5

    .line 76
    :cond_2
    :goto_0
    return-object p1

    .line 77
    :pswitch_0
    iget-object v0, p0, Lfz;->Z:Ljava/lang/Object;

    .line 78
    .line 79
    check-cast v0, Lp70;

    .line 80
    .line 81
    iget-boolean v8, p0, Lfz;->X:Z

    .line 82
    .line 83
    if-eqz v8, :cond_4

    .line 84
    .line 85
    if-ne v8, v6, :cond_3

    .line 86
    .line 87
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 88
    .line 89
    .line 90
    goto :goto_1

    .line 91
    :cond_3
    invoke-static {v4}, Lyt2;->d(Ljava/lang/String;)V

    .line 92
    .line 93
    .line 94
    move-object v5, v7

    .line 95
    goto :goto_2

    .line 96
    :cond_4
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 97
    .line 98
    .line 99
    invoke-static {v1, v2}, Lti0;->i(J)Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object p1

    .line 103
    new-instance v4, Ljava/lang/StringBuilder;

    .line 104
    .line 105
    const-string v8, "Finalizing "

    .line 106
    .line 107
    invoke-direct {v4, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 108
    .line 109
    .line 110
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 111
    .line 112
    .line 113
    const-string v0, " in "

    .line 114
    .line 115
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 116
    .line 117
    .line 118
    invoke-virtual {v4, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 119
    .line 120
    .line 121
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 122
    .line 123
    .line 124
    move-result-object p1

    .line 125
    const-string v0, "CXCP"

    .line 126
    .line 127
    invoke-static {v0, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 128
    .line 129
    .line 130
    iput-object v7, p0, Lfz;->Z:Ljava/lang/Object;

    .line 131
    .line 132
    iput-boolean v6, p0, Lfz;->X:Z

    .line 133
    .line 134
    invoke-static {v1, v2, p0}, Lhz3;->b(JLht2;)Ljava/lang/Object;

    .line 135
    .line 136
    .line 137
    move-result-object p0

    .line 138
    if-eq p0, v5, :cond_5

    .line 139
    .line 140
    :goto_1
    check-cast v3, Lhz;

    .line 141
    .line 142
    sget p0, Lhz;->D:I

    .line 143
    .line 144
    sget-object p0, Lti0;->X:La24;

    .line 145
    .line 146
    const/4 p0, 0x0

    .line 147
    sget-object p1, Lwi0;->Y:Lwi0;

    .line 148
    .line 149
    invoke-static {p0, p1}, Lrz3;->f(ILwi0;)J

    .line 150
    .line 151
    .line 152
    move-result-wide p0

    .line 153
    invoke-virtual {v3, p0, p1}, Lhz;->m(J)V

    .line 154
    .line 155
    .line 156
    sget-object v5, Ln13;->a:Ln13;

    .line 157
    .line 158
    :cond_5
    :goto_2
    return-object v5

    .line 159
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
