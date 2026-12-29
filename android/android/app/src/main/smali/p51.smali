.class public final Lp51;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public X:Z

.field public final synthetic Y:Lr51;

.field public final synthetic Z:D


# direct methods
.method public synthetic constructor <init>(Lr51;DLq60;B)V
    .locals 0

    .line 1
    iput-byte p5, p0, Lp51;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lp51;->Y:Lr51;

    .line 4
    .line 5
    iput-wide p2, p0, Lp51;->Z:D

    .line 6
    .line 7
    const/4 p1, 0x1

    .line 8
    invoke-direct {p0, p1, p4}, Lht2;-><init>(ILq60;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 8

    .line 1
    iget-byte v0, p0, Lp51;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    new-instance v1, Lp51;

    .line 7
    .line 8
    iget-wide v3, p0, Lp51;->Z:D

    .line 9
    .line 10
    const/4 v6, 0x1

    .line 11
    iget-object v2, p0, Lp51;->Y:Lr51;

    .line 12
    .line 13
    move-object v5, p1

    .line 14
    invoke-direct/range {v1 .. v6}, Lp51;-><init>(Lr51;DLq60;B)V

    .line 15
    .line 16
    .line 17
    return-object v1

    .line 18
    :pswitch_0
    move-object v5, p1

    .line 19
    new-instance v2, Lp51;

    .line 20
    .line 21
    move-object v6, v5

    .line 22
    iget-wide v4, p0, Lp51;->Z:D

    .line 23
    .line 24
    const/4 v7, 0x0

    .line 25
    iget-object v3, p0, Lp51;->Y:Lr51;

    .line 26
    .line 27
    invoke-direct/range {v2 .. v7}, Lp51;-><init>(Lr51;DLq60;B)V

    .line 28
    .line 29
    .line 30
    return-object v2

    .line 31
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lp51;->W:B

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
    invoke-virtual {p0, p1}, Lp51;->create(Lq60;)Lq60;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    check-cast p0, Lp51;

    .line 15
    .line 16
    invoke-virtual {p0, v1}, Lp51;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0

    .line 21
    :pswitch_0
    invoke-virtual {p0, p1}, Lp51;->create(Lq60;)Lq60;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    check-cast p0, Lp51;

    .line 26
    .line 27
    invoke-virtual {p0, v1}, Lp51;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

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
    .locals 9

    .line 1
    iget-byte v0, p0, Lp51;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    iget-wide v2, p0, Lp51;->Z:D

    .line 6
    .line 7
    const/4 v4, 0x0

    .line 8
    const-string v5, "call to \'resume\' before \'invoke\' with coroutine"

    .line 9
    .line 10
    sget-object v6, Lq70;->W:Lq70;

    .line 11
    .line 12
    const/4 v7, 0x1

    .line 13
    iget-object v8, p0, Lp51;->Y:Lr51;

    .line 14
    .line 15
    packed-switch v0, :pswitch_data_0

    .line 16
    .line 17
    .line 18
    iget-object v0, v8, Lr51;->W:Lfq;

    .line 19
    .line 20
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 21
    .line 22
    .line 23
    iget-boolean p1, p0, Lp51;->X:Z

    .line 24
    .line 25
    if-eqz p1, :cond_0

    .line 26
    .line 27
    if-eq p1, v7, :cond_3

    .line 28
    .line 29
    invoke-static {v5}, Lyt2;->d(Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    move-object v1, v4

    .line 33
    goto :goto_0

    .line 34
    :cond_0
    invoke-interface {v0}, Lfq;->a()Lzs;

    .line 35
    .line 36
    .line 37
    move-result-object p1

    .line 38
    invoke-interface {p1}, Lzs;->v0()Landroidx/lifecycle/b;

    .line 39
    .line 40
    .line 41
    move-result-object p1

    .line 42
    invoke-virtual {p1}, Landroidx/lifecycle/b;->d()Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object p1

    .line 46
    check-cast p1, Lgd3;

    .line 47
    .line 48
    double-to-float v2, v2

    .line 49
    if-eqz p1, :cond_2

    .line 50
    .line 51
    invoke-virtual {p1}, Lgd3;->d()F

    .line 52
    .line 53
    .line 54
    move-result v3

    .line 55
    cmpg-float v3, v2, v3

    .line 56
    .line 57
    if-ltz v3, :cond_1

    .line 58
    .line 59
    invoke-virtual {p1}, Lgd3;->c()F

    .line 60
    .line 61
    .line 62
    move-result v3

    .line 63
    cmpl-float v3, v2, v3

    .line 64
    .line 65
    if-lez v3, :cond_2

    .line 66
    .line 67
    :cond_1
    new-instance p0, Ljava/lang/Error;

    .line 68
    .line 69
    invoke-virtual {p1}, Lgd3;->d()F

    .line 70
    .line 71
    .line 72
    move-result v0

    .line 73
    invoke-virtual {p1}, Lgd3;->c()F

    .line 74
    .line 75
    .line 76
    move-result p1

    .line 77
    new-instance v1, Ljava/lang/StringBuilder;

    .line 78
    .line 79
    const-string v3, "`zoom` is out of range! Expected value within "

    .line 80
    .line 81
    invoke-direct {v1, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 82
    .line 83
    .line 84
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 85
    .line 86
    .line 87
    const-string v0, "..."

    .line 88
    .line 89
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 90
    .line 91
    .line 92
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 93
    .line 94
    .line 95
    const-string p1, ", received "

    .line 96
    .line 97
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 98
    .line 99
    .line 100
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 101
    .line 102
    .line 103
    const-string p1, "."

    .line 104
    .line 105
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 106
    .line 107
    .line 108
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 109
    .line 110
    .line 111
    move-result-object p1

    .line 112
    invoke-direct {p0, p1}, Ljava/lang/Error;-><init>(Ljava/lang/String;)V

    .line 113
    .line 114
    .line 115
    throw p0

    .line 116
    :cond_2
    invoke-interface {v0}, Lfq;->b()Lpr;

    .line 117
    .line 118
    .line 119
    move-result-object p1

    .line 120
    invoke-interface {p1, v2}, Lpr;->f(F)Lom1;

    .line 121
    .line 122
    .line 123
    move-result-object p1

    .line 124
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 125
    .line 126
    .line 127
    iput-boolean v7, p0, Lp51;->X:Z

    .line 128
    .line 129
    invoke-static {p1, p0}, Lzz1;->a(Lom1;Lht2;)Ljava/lang/Object;

    .line 130
    .line 131
    .line 132
    move-result-object p0

    .line 133
    if-ne p0, v6, :cond_3

    .line 134
    .line 135
    move-object v1, v6

    .line 136
    :cond_3
    :goto_0
    return-object v1

    .line 137
    :pswitch_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 138
    .line 139
    .line 140
    iget-boolean p1, p0, Lp51;->X:Z

    .line 141
    .line 142
    if-eqz p1, :cond_4

    .line 143
    .line 144
    if-eq p1, v7, :cond_5

    .line 145
    .line 146
    invoke-static {v5}, Lyt2;->d(Ljava/lang/String;)V

    .line 147
    .line 148
    .line 149
    move-object v1, v4

    .line 150
    goto :goto_1

    .line 151
    :cond_4
    iget-object p1, v8, Lr51;->W:Lfq;

    .line 152
    .line 153
    invoke-interface {p1}, Lfq;->b()Lpr;

    .line 154
    .line 155
    .line 156
    move-result-object p1

    .line 157
    double-to-int v0, v2

    .line 158
    invoke-interface {p1, v0}, Lpr;->n(I)Lom1;

    .line 159
    .line 160
    .line 161
    move-result-object p1

    .line 162
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 163
    .line 164
    .line 165
    iput-boolean v7, p0, Lp51;->X:Z

    .line 166
    .line 167
    invoke-static {p1, p0}, Lzz1;->a(Lom1;Lht2;)Ljava/lang/Object;

    .line 168
    .line 169
    .line 170
    move-result-object p0

    .line 171
    if-ne p0, v6, :cond_5

    .line 172
    .line 173
    move-object v1, v6

    .line 174
    :cond_5
    :goto_1
    return-object v1

    .line 175
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
