.class public final Lt80;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public W:Lty2;

.field public X:B

.field public synthetic Y:Ljava/lang/Object;

.field public final synthetic Z:Z

.field public final synthetic a0:Z

.field public final synthetic b0:Lwf2;

.field public final synthetic c0:Lkotlin/jvm/functions/Function1;


# direct methods
.method public constructor <init>(Lq60;Lwf2;Lkotlin/jvm/functions/Function1;ZZ)V
    .locals 0

    .line 1
    iput-boolean p4, p0, Lt80;->Z:Z

    .line 2
    .line 3
    iput-boolean p5, p0, Lt80;->a0:Z

    .line 4
    .line 5
    iput-object p2, p0, Lt80;->b0:Lwf2;

    .line 6
    .line 7
    iput-object p3, p0, Lt80;->c0:Lkotlin/jvm/functions/Function1;

    .line 8
    .line 9
    const/4 p2, 0x2

    .line 10
    invoke-direct {p0, p2, p1}, Lht2;-><init>(ILq60;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 6

    .line 1
    new-instance v0, Lt80;

    .line 2
    .line 3
    iget-object v2, p0, Lt80;->b0:Lwf2;

    .line 4
    .line 5
    iget-object v3, p0, Lt80;->c0:Lkotlin/jvm/functions/Function1;

    .line 6
    .line 7
    iget-boolean v4, p0, Lt80;->Z:Z

    .line 8
    .line 9
    iget-boolean v5, p0, Lt80;->a0:Z

    .line 10
    .line 11
    move-object v1, p2

    .line 12
    invoke-direct/range {v0 .. v5}, Lt80;-><init>(Lq60;Lwf2;Lkotlin/jvm/functions/Function1;ZZ)V

    .line 13
    .line 14
    .line 15
    iput-object p1, v0, Lt80;->Y:Ljava/lang/Object;

    .line 16
    .line 17
    return-object v0
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Lr12;

    .line 2
    .line 3
    check-cast p2, Lq60;

    .line 4
    .line 5
    invoke-virtual {p0, p1, p2}, Lt80;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Lt80;

    .line 10
    .line 11
    sget-object p1, Ln13;->a:Ln13;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lt80;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 11

    .line 1
    iget-byte v0, p0, Lt80;->X:B

    .line 2
    .line 3
    iget-object v1, p0, Lt80;->c0:Lkotlin/jvm/functions/Function1;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    iget-object v3, p0, Lt80;->b0:Lwf2;

    .line 7
    .line 8
    iget-boolean v4, p0, Lt80;->a0:Z

    .line 9
    .line 10
    const/4 v5, 0x4

    .line 11
    const/4 v6, 0x3

    .line 12
    const/4 v7, 0x2

    .line 13
    const/4 v8, 0x1

    .line 14
    sget-object v9, Lq70;->W:Lq70;

    .line 15
    .line 16
    if-eqz v0, :cond_4

    .line 17
    .line 18
    if-eq v0, v8, :cond_3

    .line 19
    .line 20
    if-eq v0, v7, :cond_2

    .line 21
    .line 22
    if-eq v0, v6, :cond_1

    .line 23
    .line 24
    if-ne v0, v5, :cond_0

    .line 25
    .line 26
    iget-object p0, p0, Lt80;->Y:Ljava/lang/Object;

    .line 27
    .line 28
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 29
    .line 30
    .line 31
    goto/16 :goto_5

    .line 32
    .line 33
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 34
    .line 35
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    return-object v2

    .line 39
    :cond_1
    iget-object v0, p0, Lt80;->Y:Ljava/lang/Object;

    .line 40
    .line 41
    check-cast v0, Lr12;

    .line 42
    .line 43
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 44
    .line 45
    .line 46
    goto/16 :goto_4

    .line 47
    .line 48
    :cond_2
    iget-object v0, p0, Lt80;->W:Lty2;

    .line 49
    .line 50
    iget-object v7, p0, Lt80;->Y:Ljava/lang/Object;

    .line 51
    .line 52
    check-cast v7, Lr12;

    .line 53
    .line 54
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 55
    .line 56
    .line 57
    goto :goto_2

    .line 58
    :cond_3
    iget-object v0, p0, Lt80;->W:Lty2;

    .line 59
    .line 60
    iget-object v8, p0, Lt80;->Y:Ljava/lang/Object;

    .line 61
    .line 62
    check-cast v8, Lr12;

    .line 63
    .line 64
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 65
    .line 66
    .line 67
    goto :goto_1

    .line 68
    :cond_4
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 69
    .line 70
    .line 71
    iget-object p1, p0, Lt80;->Y:Ljava/lang/Object;

    .line 72
    .line 73
    check-cast p1, Lr12;

    .line 74
    .line 75
    iget-boolean v0, p0, Lt80;->Z:Z

    .line 76
    .line 77
    if-eqz v0, :cond_d

    .line 78
    .line 79
    if-eqz v4, :cond_5

    .line 80
    .line 81
    sget-object v0, Lty2;->W:Lty2;

    .line 82
    .line 83
    goto :goto_0

    .line 84
    :cond_5
    sget-object v0, Lty2;->X:Lty2;

    .line 85
    .line 86
    :goto_0
    if-nez v4, :cond_8

    .line 87
    .line 88
    iput-object p1, p0, Lt80;->Y:Ljava/lang/Object;

    .line 89
    .line 90
    iput-object v0, p0, Lt80;->W:Lty2;

    .line 91
    .line 92
    iput-byte v8, p0, Lt80;->X:B

    .line 93
    .line 94
    invoke-virtual {p1, p0}, Lr12;->c(Lq60;)Ljava/lang/Boolean;

    .line 95
    .line 96
    .line 97
    move-result-object v8

    .line 98
    if-eq v8, v9, :cond_9

    .line 99
    .line 100
    move-object v10, v8

    .line 101
    move-object v8, p1

    .line 102
    move-object p1, v10

    .line 103
    :goto_1
    check-cast p1, Ljava/lang/Boolean;

    .line 104
    .line 105
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 106
    .line 107
    .line 108
    move-result p1

    .line 109
    if-nez p1, :cond_7

    .line 110
    .line 111
    invoke-virtual {v3}, Lwf2;->d()Lhg1;

    .line 112
    .line 113
    .line 114
    move-result-object p1

    .line 115
    iput-object v8, p0, Lt80;->Y:Ljava/lang/Object;

    .line 116
    .line 117
    iput-object v0, p0, Lt80;->W:Lty2;

    .line 118
    .line 119
    iput-byte v7, p0, Lt80;->X:B

    .line 120
    .line 121
    iget-object p1, p1, Lhg1;->b:Lxz2;

    .line 122
    .line 123
    invoke-virtual {p1, p0}, Lxz2;->g(Ls60;)Ljava/lang/Object;

    .line 124
    .line 125
    .line 126
    move-result-object p1

    .line 127
    if-eq p1, v9, :cond_6

    .line 128
    .line 129
    sget-object p1, Ln13;->a:Ln13;

    .line 130
    .line 131
    :cond_6
    if-eq p1, v9, :cond_9

    .line 132
    .line 133
    move-object v7, v8

    .line 134
    :goto_2
    move-object p1, v0

    .line 135
    move-object v0, v7

    .line 136
    goto :goto_3

    .line 137
    :cond_7
    move-object p1, v0

    .line 138
    move-object v0, v8

    .line 139
    goto :goto_3

    .line 140
    :cond_8
    move-object v10, v0

    .line 141
    move-object v0, p1

    .line 142
    move-object p1, v10

    .line 143
    :goto_3
    new-instance v7, Llc;

    .line 144
    .line 145
    invoke-direct {v7, v1, v2}, Llc;-><init>(Lkotlin/jvm/functions/Function1;Lq60;)V

    .line 146
    .line 147
    .line 148
    iput-object v0, p0, Lt80;->Y:Ljava/lang/Object;

    .line 149
    .line 150
    iput-object v2, p0, Lt80;->W:Lty2;

    .line 151
    .line 152
    iput-byte v6, p0, Lt80;->X:B

    .line 153
    .line 154
    invoke-virtual {v0, p1, v7, p0}, Lr12;->e(Lty2;Lkotlin/jvm/functions/Function2;Lht2;)Ljava/lang/Object;

    .line 155
    .line 156
    .line 157
    move-result-object p1

    .line 158
    if-eq p1, v9, :cond_9

    .line 159
    .line 160
    :goto_4
    if-nez v4, :cond_c

    .line 161
    .line 162
    iput-object p1, p0, Lt80;->Y:Ljava/lang/Object;

    .line 163
    .line 164
    iput-byte v5, p0, Lt80;->X:B

    .line 165
    .line 166
    invoke-virtual {v0, p0}, Lr12;->c(Lq60;)Ljava/lang/Boolean;

    .line 167
    .line 168
    .line 169
    move-result-object p0

    .line 170
    if-ne p0, v9, :cond_a

    .line 171
    .line 172
    :cond_9
    return-object v9

    .line 173
    :cond_a
    move-object v10, p1

    .line 174
    move-object p1, p0

    .line 175
    move-object p0, v10

    .line 176
    :goto_5
    check-cast p1, Ljava/lang/Boolean;

    .line 177
    .line 178
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 179
    .line 180
    .line 181
    move-result p1

    .line 182
    if-nez p1, :cond_b

    .line 183
    .line 184
    invoke-virtual {v3}, Lwf2;->d()Lhg1;

    .line 185
    .line 186
    .line 187
    move-result-object p1

    .line 188
    invoke-virtual {p1}, Lhg1;->a()V

    .line 189
    .line 190
    .line 191
    :cond_b
    return-object p0

    .line 192
    :cond_c
    return-object p1

    .line 193
    :cond_d
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 194
    .line 195
    .line 196
    check-cast p1, Lf92;

    .line 197
    .line 198
    invoke-interface {p1}, Lf92;->b()Lrr2;

    .line 199
    .line 200
    .line 201
    move-result-object p0

    .line 202
    invoke-interface {v1, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 203
    .line 204
    .line 205
    move-result-object p0

    .line 206
    return-object p0
.end method
