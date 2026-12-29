.class public final Lyo;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public X:B

.field public Y:I

.field public final synthetic Z:Ljava/lang/Object;

.field public final synthetic a0:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Ljava/util/List;Lq60;Luy;I)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-byte v0, p0, Lyo;->W:B

    .line 3
    .line 4
    iput-object p1, p0, Lyo;->Z:Ljava/lang/Object;

    .line 5
    .line 6
    iput-object p3, p0, Lyo;->a0:Ljava/lang/Object;

    .line 7
    .line 8
    iput p4, p0, Lyo;->Y:I

    .line 9
    .line 10
    const/4 p1, 0x2

    .line 11
    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public constructor <init>(Lzo;Ljava/lang/String;Lq60;)V
    .locals 1

    const/4 v0, 0x0

    iput-byte v0, p0, Lyo;->W:B

    .line 15
    iput-object p1, p0, Lyo;->Z:Ljava/lang/Object;

    iput-object p2, p0, Lyo;->a0:Ljava/lang/Object;

    const/4 p1, 0x2

    invoke-direct {p0, p1, p3}, Lht2;-><init>(ILq60;)V

    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 2

    .line 1
    iget-byte p1, p0, Lyo;->W:B

    .line 2
    .line 3
    iget-object v0, p0, Lyo;->a0:Ljava/lang/Object;

    .line 4
    .line 5
    iget-object v1, p0, Lyo;->Z:Ljava/lang/Object;

    .line 6
    .line 7
    packed-switch p1, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    new-instance p1, Lyo;

    .line 11
    .line 12
    check-cast v1, Ljava/util/List;

    .line 13
    .line 14
    check-cast v0, Luy;

    .line 15
    .line 16
    iget p0, p0, Lyo;->Y:I

    .line 17
    .line 18
    invoke-direct {p1, v1, p2, v0, p0}, Lyo;-><init>(Ljava/util/List;Lq60;Luy;I)V

    .line 19
    .line 20
    .line 21
    return-object p1

    .line 22
    :pswitch_0
    new-instance p0, Lyo;

    .line 23
    .line 24
    check-cast v1, Lzo;

    .line 25
    .line 26
    check-cast v0, Ljava/lang/String;

    .line 27
    .line 28
    invoke-direct {p0, v1, v0, p2}, Lyo;-><init>(Lzo;Ljava/lang/String;Lq60;)V

    .line 29
    .line 30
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

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lyo;->W:B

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
    invoke-virtual {p0, p1, p2}, Lyo;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Lyo;

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Lyo;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :pswitch_0
    invoke-virtual {p0, p1, p2}, Lyo;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    check-cast p0, Lyo;

    .line 28
    .line 29
    invoke-virtual {p0, v1}, Lyo;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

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
    .locals 10

    .line 1
    iget-byte v0, p0, Lyo;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    iget-object v2, p0, Lyo;->a0:Ljava/lang/Object;

    .line 6
    .line 7
    iget-object v3, p0, Lyo;->Z:Ljava/lang/Object;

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
    const-string v7, "CXCP"

    .line 15
    .line 16
    const/4 v8, 0x1

    .line 17
    const/4 v9, 0x2

    .line 18
    packed-switch v0, :pswitch_data_0

    .line 19
    .line 20
    .line 21
    iget-byte v0, p0, Lyo;->X:B

    .line 22
    .line 23
    if-eqz v0, :cond_2

    .line 24
    .line 25
    if-eq v0, v8, :cond_1

    .line 26
    .line 27
    if-ne v0, v9, :cond_0

    .line 28
    .line 29
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 30
    .line 31
    .line 32
    goto :goto_1

    .line 33
    :cond_0
    invoke-static {v5}, Lyt2;->d(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    move-object v1, v4

    .line 37
    goto :goto_1

    .line 38
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 39
    .line 40
    .line 41
    goto :goto_0

    .line 42
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 43
    .line 44
    .line 45
    invoke-static {v7}, Lzi3;->f(Ljava/lang/String;)Z

    .line 46
    .line 47
    .line 48
    move-result p1

    .line 49
    if-eqz p1, :cond_3

    .line 50
    .line 51
    const-string p1, "CapturePipeline#List<PipelineTask>.invoke: Waiting for POST_CAPTURE signal"

    .line 52
    .line 53
    invoke-static {v7, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 54
    .line 55
    .line 56
    :cond_3
    check-cast v3, Ljava/util/List;

    .line 57
    .line 58
    iput-byte v8, p0, Lyo;->X:B

    .line 59
    .line 60
    invoke-static {v3, p0}, Llv3;->h(Ljava/util/Collection;Lq60;)Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    move-result-object p1

    .line 64
    if-eq p1, v6, :cond_5

    .line 65
    .line 66
    :goto_0
    invoke-static {v7}, Lzi3;->f(Ljava/lang/String;)Z

    .line 67
    .line 68
    .line 69
    move-result p1

    .line 70
    if-eqz p1, :cond_4

    .line 71
    .line 72
    const-string p1, "CapturePipeline#List<PipelineTask>.invoke: Waiting for POST_CAPTURE signal done"

    .line 73
    .line 74
    invoke-static {v7, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 75
    .line 76
    .line 77
    :cond_4
    check-cast v2, Luy;

    .line 78
    .line 79
    iget p1, p0, Lyo;->Y:I

    .line 80
    .line 81
    iput-byte v9, p0, Lyo;->X:B

    .line 82
    .line 83
    invoke-virtual {v2, p1, p0}, Luy;->i(ILs60;)Ljava/lang/Object;

    .line 84
    .line 85
    .line 86
    move-result-object p0

    .line 87
    if-ne p0, v6, :cond_6

    .line 88
    .line 89
    :cond_5
    move-object v1, v6

    .line 90
    :cond_6
    :goto_1
    return-object v1

    .line 91
    :pswitch_0
    check-cast v3, Lzo;

    .line 92
    .line 93
    check-cast v2, Ljava/lang/String;

    .line 94
    .line 95
    iget-byte v0, p0, Lyo;->X:B

    .line 96
    .line 97
    if-eqz v0, :cond_9

    .line 98
    .line 99
    if-eq v0, v8, :cond_8

    .line 100
    .line 101
    if-ne v0, v9, :cond_7

    .line 102
    .line 103
    iget v0, p0, Lyo;->Y:I

    .line 104
    .line 105
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 106
    .line 107
    .line 108
    goto/16 :goto_4

    .line 109
    .line 110
    :cond_7
    invoke-static {v5}, Lyt2;->d(Ljava/lang/String;)V

    .line 111
    .line 112
    .line 113
    move-object v1, v4

    .line 114
    goto/16 :goto_5

    .line 115
    .line 116
    :cond_8
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 117
    .line 118
    .line 119
    goto :goto_2

    .line 120
    :cond_9
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 121
    .line 122
    .line 123
    iput-byte v8, p0, Lyo;->X:B

    .line 124
    .line 125
    sget p1, Lzo;->o:I

    .line 126
    .line 127
    invoke-virtual {v3, v2, p0}, Lzo;->c(Ljava/lang/String;Ls60;)Ljava/lang/Object;

    .line 128
    .line 129
    .line 130
    move-result-object p1

    .line 131
    if-eq p1, v6, :cond_b

    .line 132
    .line 133
    :goto_2
    check-cast p1, Ljava/lang/Boolean;

    .line 134
    .line 135
    invoke-virtual {p1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 136
    .line 137
    .line 138
    move-result p1

    .line 139
    if-eqz p1, :cond_d

    .line 140
    .line 141
    invoke-static {v2}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 142
    .line 143
    .line 144
    move-result-object p1

    .line 145
    const-string v0, "Critical camera error occurred on external "

    .line 146
    .line 147
    invoke-virtual {v0, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 148
    .line 149
    .line 150
    move-result-object p1

    .line 151
    invoke-static {v7, p1}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 152
    .line 153
    .line 154
    sget p1, Lzo;->o:I

    .line 155
    .line 156
    invoke-virtual {v3}, Lzo;->e()Ljava/util/ArrayList;

    .line 157
    .line 158
    .line 159
    move-result-object p1

    .line 160
    move v0, v8

    .line 161
    :goto_3
    const/4 v4, 0x4

    .line 162
    if-ge v0, v4, :cond_d

    .line 163
    .line 164
    if-eqz p1, :cond_a

    .line 165
    .line 166
    new-instance v4, Lws;

    .line 167
    .line 168
    invoke-direct {v4, v2}, Lws;-><init>(Ljava/lang/String;)V

    .line 169
    .line 170
    .line 171
    invoke-interface {p1, v4}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 172
    .line 173
    .line 174
    move-result p1

    .line 175
    if-nez p1, :cond_a

    .line 176
    .line 177
    invoke-static {v2}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 178
    .line 179
    .line 180
    move-result-object p0

    .line 181
    new-instance p1, Ljava/lang/StringBuilder;

    .line 182
    .line 183
    const-string v0, "External "

    .line 184
    .line 185
    invoke-direct {p1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 186
    .line 187
    .line 188
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 189
    .line 190
    .line 191
    const-string p0, " was removed"

    .line 192
    .line 193
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 194
    .line 195
    .line 196
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 197
    .line 198
    .line 199
    move-result-object p0

    .line 200
    invoke-static {v7, p0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 201
    .line 202
    .line 203
    goto :goto_5

    .line 204
    :cond_a
    sget-wide v4, Lzo;->n:J

    .line 205
    .line 206
    iput v0, p0, Lyo;->Y:I

    .line 207
    .line 208
    iput-byte v9, p0, Lyo;->X:B

    .line 209
    .line 210
    invoke-static {v4, v5, p0}, Lhz3;->b(JLht2;)Ljava/lang/Object;

    .line 211
    .line 212
    .line 213
    move-result-object p1

    .line 214
    if-ne p1, v6, :cond_c

    .line 215
    .line 216
    :cond_b
    move-object v1, v6

    .line 217
    goto :goto_5

    .line 218
    :cond_c
    :goto_4
    sget p1, Lzo;->o:I

    .line 219
    .line 220
    invoke-virtual {v3}, Lzo;->e()Ljava/util/ArrayList;

    .line 221
    .line 222
    .line 223
    move-result-object p1

    .line 224
    add-int/2addr v0, v8

    .line 225
    goto :goto_3

    .line 226
    :cond_d
    :goto_5
    return-object v1

    .line 227
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
