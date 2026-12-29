.class public final Lap2;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public W:Lzo2;

.field public X:Lv23;

.field public Y:Ljava/lang/Object;

.field public Z:Ldp2;

.field public a0:B

.field public final synthetic b0:Ljava/util/ArrayList;

.field public final synthetic c0:I

.field public final synthetic d0:I

.field public final synthetic e0:Lp30;

.field public final synthetic f0:Ldp2;


# direct methods
.method public constructor <init>(Ljava/util/ArrayList;IILp30;Ldp2;Lq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lap2;->b0:Ljava/util/ArrayList;

    .line 2
    .line 3
    iput p2, p0, Lap2;->c0:I

    .line 4
    .line 5
    iput p3, p0, Lap2;->d0:I

    .line 6
    .line 7
    iput-object p4, p0, Lap2;->e0:Lp30;

    .line 8
    .line 9
    iput-object p5, p0, Lap2;->f0:Ldp2;

    .line 10
    .line 11
    const/4 p1, 0x2

    .line 12
    invoke-direct {p0, p1, p6}, Lht2;-><init>(ILq60;)V

    .line 13
    .line 14
    .line 15
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 7

    .line 1
    new-instance v0, Lap2;

    .line 2
    .line 3
    iget-object v4, p0, Lap2;->e0:Lp30;

    .line 4
    .line 5
    iget-object v5, p0, Lap2;->f0:Ldp2;

    .line 6
    .line 7
    iget-object v1, p0, Lap2;->b0:Ljava/util/ArrayList;

    .line 8
    .line 9
    iget v2, p0, Lap2;->c0:I

    .line 10
    .line 11
    iget v3, p0, Lap2;->d0:I

    .line 12
    .line 13
    move-object v6, p2

    .line 14
    invoke-direct/range {v0 .. v6}, Lap2;-><init>(Ljava/util/ArrayList;IILp30;Ldp2;Lq60;)V

    .line 15
    .line 16
    .line 17
    return-object v0
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Lp70;

    .line 2
    .line 3
    check-cast p2, Lq60;

    .line 4
    .line 5
    invoke-virtual {p0, p1, p2}, Lap2;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    check-cast p0, Lap2;

    .line 10
    .line 11
    sget-object p1, Ln13;->a:Ln13;

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lap2;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 12

    .line 1
    iget-byte v0, p0, Lap2;->a0:B

    .line 2
    .line 3
    const-string v1, "Required value was null."

    .line 4
    .line 5
    const/4 v2, 0x3

    .line 6
    const/4 v3, 0x2

    .line 7
    const/4 v4, 0x1

    .line 8
    iget-object v5, p0, Lap2;->f0:Ldp2;

    .line 9
    .line 10
    const/4 v6, 0x0

    .line 11
    sget-object v7, Lq70;->W:Lq70;

    .line 12
    .line 13
    if-eqz v0, :cond_3

    .line 14
    .line 15
    if-eq v0, v4, :cond_2

    .line 16
    .line 17
    if-eq v0, v3, :cond_1

    .line 18
    .line 19
    if-ne v0, v2, :cond_0

    .line 20
    .line 21
    iget-object v5, p0, Lap2;->Z:Ldp2;

    .line 22
    .line 23
    iget-object v0, p0, Lap2;->Y:Ljava/lang/Object;

    .line 24
    .line 25
    check-cast v0, Lhu1;

    .line 26
    .line 27
    iget-object p0, p0, Lap2;->W:Lzo2;

    .line 28
    .line 29
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 30
    .line 31
    .line 32
    goto/16 :goto_2

    .line 33
    .line 34
    :cond_0
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 35
    .line 36
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    return-object v6

    .line 40
    :cond_1
    iget-object v0, p0, Lap2;->Y:Ljava/lang/Object;

    .line 41
    .line 42
    move-object v5, v0

    .line 43
    check-cast v5, Ldp2;

    .line 44
    .line 45
    iget-object v0, p0, Lap2;->X:Lv23;

    .line 46
    .line 47
    iget-object p0, p0, Lap2;->W:Lzo2;

    .line 48
    .line 49
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 50
    .line 51
    .line 52
    goto :goto_1

    .line 53
    :cond_2
    iget-object v0, p0, Lap2;->X:Lv23;

    .line 54
    .line 55
    iget-object v4, p0, Lap2;->W:Lzo2;

    .line 56
    .line 57
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 58
    .line 59
    .line 60
    move-object v11, v4

    .line 61
    move-object v4, p1

    .line 62
    move-object p1, v11

    .line 63
    goto :goto_0

    .line 64
    :cond_3
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 65
    .line 66
    .line 67
    new-instance p1, Lzo2;

    .line 68
    .line 69
    iget v0, p0, Lap2;->d0:I

    .line 70
    .line 71
    iget-object v8, p0, Lap2;->e0:Lp30;

    .line 72
    .line 73
    iget-object v9, p0, Lap2;->b0:Ljava/util/ArrayList;

    .line 74
    .line 75
    iget v10, p0, Lap2;->c0:I

    .line 76
    .line 77
    invoke-direct {p1, v9, v10, v0, v8}, Lzo2;-><init>(Ljava/util/ArrayList;IILp30;)V

    .line 78
    .line 79
    .line 80
    iget-object v0, v5, Ldp2;->Z:Lv23;

    .line 81
    .line 82
    if-eqz v0, :cond_6

    .line 83
    .line 84
    iput-object p1, p0, Lap2;->W:Lzo2;

    .line 85
    .line 86
    iput-object v0, p0, Lap2;->X:Lv23;

    .line 87
    .line 88
    iput-byte v4, p0, Lap2;->a0:B

    .line 89
    .line 90
    invoke-interface {v0, p0}, Lv23;->c(Lht2;)Ljava/lang/Object;

    .line 91
    .line 92
    .line 93
    move-result-object v4

    .line 94
    if-eq v4, v7, :cond_7

    .line 95
    .line 96
    :goto_0
    check-cast v4, Ljava/lang/Boolean;

    .line 97
    .line 98
    invoke-virtual {v4}, Ljava/lang/Boolean;->booleanValue()Z

    .line 99
    .line 100
    .line 101
    move-result v4

    .line 102
    if-eqz v4, :cond_6

    .line 103
    .line 104
    if-eqz v0, :cond_5

    .line 105
    .line 106
    iput-object p1, p0, Lap2;->W:Lzo2;

    .line 107
    .line 108
    iput-object v0, p0, Lap2;->X:Lv23;

    .line 109
    .line 110
    iput-object v5, p0, Lap2;->Y:Ljava/lang/Object;

    .line 111
    .line 112
    iput-byte v3, p0, Lap2;->a0:B

    .line 113
    .line 114
    invoke-virtual {v5, p1, v0, p0}, Ldp2;->a(Lzo2;Lv23;Ls60;)Ljava/lang/Object;

    .line 115
    .line 116
    .line 117
    move-result-object p0

    .line 118
    if-eq p0, v7, :cond_7

    .line 119
    .line 120
    move-object v11, p1

    .line 121
    move-object p1, p0

    .line 122
    move-object p0, v11

    .line 123
    :goto_1
    check-cast p1, Lad0;

    .line 124
    .line 125
    if-eqz v0, :cond_4

    .line 126
    .line 127
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 128
    .line 129
    .line 130
    new-instance v1, Lyo2;

    .line 131
    .line 132
    invoke-direct {v1, v5, p1, p0, v0}, Lyo2;-><init>(Ldp2;Lad0;Lzo2;Lv23;)V

    .line 133
    .line 134
    .line 135
    check-cast p1, Loh1;

    .line 136
    .line 137
    invoke-virtual {p1, v1}, Loh1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;

    .line 138
    .line 139
    .line 140
    goto :goto_3

    .line 141
    :cond_4
    invoke-static {v1}, Lkk;->h(Ljava/lang/String;)V

    .line 142
    .line 143
    .line 144
    return-object v6

    .line 145
    :cond_5
    invoke-static {v1}, Lkk;->h(Ljava/lang/String;)V

    .line 146
    .line 147
    .line 148
    return-object v6

    .line 149
    :cond_6
    iget-object v0, v5, Ldp2;->Y:Lju1;

    .line 150
    .line 151
    iput-object p1, p0, Lap2;->W:Lzo2;

    .line 152
    .line 153
    iput-object v6, p0, Lap2;->X:Lv23;

    .line 154
    .line 155
    iput-object v0, p0, Lap2;->Y:Ljava/lang/Object;

    .line 156
    .line 157
    iput-object v5, p0, Lap2;->Z:Ldp2;

    .line 158
    .line 159
    iput-byte v2, p0, Lap2;->a0:B

    .line 160
    .line 161
    invoke-virtual {v0, p0}, Lju1;->a(Lq60;)Ljava/lang/Object;

    .line 162
    .line 163
    .line 164
    move-result-object p0

    .line 165
    if-ne p0, v7, :cond_8

    .line 166
    .line 167
    :cond_7
    return-object v7

    .line 168
    :cond_8
    move-object p0, p1

    .line 169
    :goto_2
    :try_start_0
    iget-object p1, v5, Ldp2;->a0:Ljava/util/LinkedList;

    .line 170
    .line 171
    invoke-virtual {p1, p0}, Ljava/util/LinkedList;->add(Ljava/lang/Object;)Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 172
    .line 173
    .line 174
    invoke-interface {v0, v6}, Lhu1;->b(Ljava/lang/Object;)V

    .line 175
    .line 176
    .line 177
    const-string p1, "CXCP"

    .line 178
    .line 179
    invoke-static {p1}, Lzi3;->f(Ljava/lang/String;)Z

    .line 180
    .line 181
    .line 182
    move-result v0

    .line 183
    if-eqz v0, :cond_9

    .line 184
    .line 185
    new-instance v0, Ljava/lang/StringBuilder;

    .line 186
    .line 187
    const-string v1, "StillCaptureRequestControl: useCaseCamera is null, "

    .line 188
    .line 189
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 190
    .line 191
    .line 192
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 193
    .line 194
    .line 195
    const-string p0, " will be retried with a future UseCaseCamera"

    .line 196
    .line 197
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 198
    .line 199
    .line 200
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 201
    .line 202
    .line 203
    move-result-object p0

    .line 204
    invoke-static {p1, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 205
    .line 206
    .line 207
    :cond_9
    :goto_3
    sget-object p0, Ln13;->a:Ln13;

    .line 208
    .line 209
    return-object p0

    .line 210
    :catchall_0
    move-exception p0

    .line 211
    invoke-interface {v0, v6}, Lhu1;->b(Ljava/lang/Object;)V

    .line 212
    .line 213
    .line 214
    throw p0
.end method
