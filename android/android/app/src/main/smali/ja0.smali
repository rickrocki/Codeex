.class public final Lja0;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public X:B

.field public final synthetic Y:Lma0;

.field public Z:Ljava/lang/Object;

.field public final synthetic a0:Ljava/lang/Object;

.field public final synthetic b0:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Lma0;Lg70;Lkotlin/jvm/functions/Function2;Lq60;)V
    .locals 1

    const/4 v0, 0x1

    iput-byte v0, p0, Lja0;->W:B

    .line 15
    iput-object p1, p0, Lja0;->Y:Lma0;

    iput-object p2, p0, Lja0;->a0:Ljava/lang/Object;

    iput-object p3, p0, Lja0;->b0:Ljava/lang/Object;

    invoke-direct {p0, v0, p4}, Lht2;-><init>(ILq60;)V

    return-void
.end method

.method public constructor <init>(Lpc2;Lma0;Lnc2;Lq60;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-byte v0, p0, Lja0;->W:B

    .line 3
    .line 4
    iput-object p1, p0, Lja0;->a0:Ljava/lang/Object;

    .line 5
    .line 6
    iput-object p2, p0, Lja0;->Y:Lma0;

    .line 7
    .line 8
    iput-object p3, p0, Lja0;->b0:Ljava/lang/Object;

    .line 9
    .line 10
    const/4 p1, 0x1

    .line 11
    invoke-direct {p0, p1, p4}, Lht2;-><init>(ILq60;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 3

    .line 1
    iget-byte v0, p0, Lja0;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lja0;->b0:Ljava/lang/Object;

    .line 4
    .line 5
    iget-object v2, p0, Lja0;->a0:Ljava/lang/Object;

    .line 6
    .line 7
    iget-object p0, p0, Lja0;->Y:Lma0;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    new-instance v0, Lja0;

    .line 13
    .line 14
    check-cast v2, Lg70;

    .line 15
    .line 16
    check-cast v1, Lkotlin/jvm/functions/Function2;

    .line 17
    .line 18
    invoke-direct {v0, p0, v2, v1, p1}, Lja0;-><init>(Lma0;Lg70;Lkotlin/jvm/functions/Function2;Lq60;)V

    .line 19
    .line 20
    .line 21
    return-object v0

    .line 22
    :pswitch_0
    new-instance v0, Lja0;

    .line 23
    .line 24
    check-cast v2, Lpc2;

    .line 25
    .line 26
    check-cast v1, Lnc2;

    .line 27
    .line 28
    invoke-direct {v0, v2, p0, v1, p1}, Lja0;-><init>(Lpc2;Lma0;Lnc2;Lq60;)V

    .line 29
    .line 30
    .line 31
    return-object v0

    .line 32
    nop

    .line 33
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lja0;->W:B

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
    invoke-virtual {p0, p1}, Lja0;->create(Lq60;)Lq60;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    check-cast p0, Lja0;

    .line 15
    .line 16
    invoke-virtual {p0, v1}, Lja0;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0

    .line 21
    :pswitch_0
    invoke-virtual {p0, p1}, Lja0;->create(Lq60;)Lq60;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    check-cast p0, Lja0;

    .line 26
    .line 27
    invoke-virtual {p0, v1}, Lja0;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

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
    .locals 10

    .line 1
    iget-byte v0, p0, Lja0;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lja0;->b0:Ljava/lang/Object;

    .line 4
    .line 5
    iget-object v2, p0, Lja0;->a0:Ljava/lang/Object;

    .line 6
    .line 7
    const-string v3, "call to \'resume\' before \'invoke\' with coroutine"

    .line 8
    .line 9
    sget-object v4, Lq70;->W:Lq70;

    .line 10
    .line 11
    const/4 v5, 0x1

    .line 12
    const/4 v6, 0x2

    .line 13
    const/4 v7, 0x3

    .line 14
    iget-object v8, p0, Lja0;->Y:Lma0;

    .line 15
    .line 16
    const/4 v9, 0x0

    .line 17
    packed-switch v0, :pswitch_data_0

    .line 18
    .line 19
    .line 20
    iget-byte v0, p0, Lja0;->X:B

    .line 21
    .line 22
    if-eqz v0, :cond_3

    .line 23
    .line 24
    if-eq v0, v5, :cond_2

    .line 25
    .line 26
    if-eq v0, v6, :cond_1

    .line 27
    .line 28
    if-ne v0, v7, :cond_0

    .line 29
    .line 30
    iget-object v4, p0, Lja0;->Z:Ljava/lang/Object;

    .line 31
    .line 32
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 33
    .line 34
    .line 35
    goto :goto_4

    .line 36
    :cond_0
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    :goto_0
    move-object v4, v9

    .line 40
    goto :goto_4

    .line 41
    :cond_1
    iget-object v0, p0, Lja0;->Z:Ljava/lang/Object;

    .line 42
    .line 43
    check-cast v0, Ll90;

    .line 44
    .line 45
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 46
    .line 47
    .line 48
    goto :goto_2

    .line 49
    :cond_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 50
    .line 51
    .line 52
    goto :goto_1

    .line 53
    :cond_3
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 54
    .line 55
    .line 56
    iput-byte v5, p0, Lja0;->X:B

    .line 57
    .line 58
    invoke-virtual {v8, v5, p0}, Lma0;->h(ZLs60;)Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    move-result-object p1

    .line 62
    if-eq p1, v4, :cond_7

    .line 63
    .line 64
    :goto_1
    move-object v0, p1

    .line 65
    check-cast v0, Ll90;

    .line 66
    .line 67
    check-cast v2, Lg70;

    .line 68
    .line 69
    new-instance p1, Lmn;

    .line 70
    .line 71
    check-cast v1, Lkotlin/jvm/functions/Function2;

    .line 72
    .line 73
    const/16 v3, 0x9

    .line 74
    .line 75
    invoke-direct {p1, v1, v0, v9, v3}, Lmn;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 76
    .line 77
    .line 78
    iput-object v0, p0, Lja0;->Z:Ljava/lang/Object;

    .line 79
    .line 80
    iput-byte v6, p0, Lja0;->X:B

    .line 81
    .line 82
    invoke-static {v2, p1, p0}, Lwv3;->d(Lg70;Lkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 83
    .line 84
    .line 85
    move-result-object p1

    .line 86
    if-eq p1, v4, :cond_7

    .line 87
    .line 88
    :goto_2
    iget-object v1, v0, Ll90;->b:Ljava/lang/Object;

    .line 89
    .line 90
    if-eqz v1, :cond_4

    .line 91
    .line 92
    invoke-virtual {v1}, Ljava/lang/Object;->hashCode()I

    .line 93
    .line 94
    .line 95
    move-result v1

    .line 96
    goto :goto_3

    .line 97
    :cond_4
    const/4 v1, 0x0

    .line 98
    :goto_3
    iget v2, v0, Ll90;->c:I

    .line 99
    .line 100
    if-ne v1, v2, :cond_6

    .line 101
    .line 102
    iget-object v0, v0, Ll90;->b:Ljava/lang/Object;

    .line 103
    .line 104
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 105
    .line 106
    .line 107
    move-result v0

    .line 108
    if-nez v0, :cond_5

    .line 109
    .line 110
    iput-object p1, p0, Lja0;->Z:Ljava/lang/Object;

    .line 111
    .line 112
    iput-byte v7, p0, Lja0;->X:B

    .line 113
    .line 114
    invoke-virtual {v8, p1, v5, p0}, Lma0;->i(Ljava/lang/Object;ZLs60;)Ljava/lang/Object;

    .line 115
    .line 116
    .line 117
    move-result-object p0

    .line 118
    if-eq p0, v4, :cond_7

    .line 119
    .line 120
    :cond_5
    move-object v4, p1

    .line 121
    goto :goto_4

    .line 122
    :cond_6
    const-string p0, "Data in DataStore was mutated but DataStore is only compatible with Immutable types."

    .line 123
    .line 124
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 125
    .line 126
    .line 127
    goto :goto_0

    .line 128
    :cond_7
    :goto_4
    return-object v4

    .line 129
    :pswitch_0
    check-cast v1, Lnc2;

    .line 130
    .line 131
    check-cast v2, Lpc2;

    .line 132
    .line 133
    iget-byte v0, p0, Lja0;->X:B

    .line 134
    .line 135
    if-eqz v0, :cond_b

    .line 136
    .line 137
    if-eq v0, v5, :cond_a

    .line 138
    .line 139
    if-eq v0, v6, :cond_9

    .line 140
    .line 141
    if-ne v0, v7, :cond_8

    .line 142
    .line 143
    iget-object p0, p0, Lja0;->Z:Ljava/lang/Object;

    .line 144
    .line 145
    check-cast p0, Ljava/io/Serializable;

    .line 146
    .line 147
    move-object v1, p0

    .line 148
    check-cast v1, Lnc2;

    .line 149
    .line 150
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 151
    .line 152
    .line 153
    goto :goto_7

    .line 154
    :cond_8
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 155
    .line 156
    .line 157
    move-object v4, v9

    .line 158
    goto :goto_9

    .line 159
    :cond_9
    iget-object v0, p0, Lja0;->Z:Ljava/lang/Object;

    .line 160
    .line 161
    check-cast v0, Ljava/io/Serializable;

    .line 162
    .line 163
    check-cast v0, Lnc2;

    .line 164
    .line 165
    :try_start_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catch Lu70; {:try_start_0 .. :try_end_0} :catch_0

    .line 166
    .line 167
    .line 168
    goto :goto_6

    .line 169
    :cond_a
    iget-object v0, p0, Lja0;->Z:Ljava/lang/Object;

    .line 170
    .line 171
    check-cast v0, Ljava/io/Serializable;

    .line 172
    .line 173
    check-cast v0, Lpc2;

    .line 174
    .line 175
    :try_start_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_1
    .catch Lu70; {:try_start_1 .. :try_end_1} :catch_0

    .line 176
    .line 177
    .line 178
    goto :goto_5

    .line 179
    :cond_b
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 180
    .line 181
    .line 182
    :try_start_2
    iput-object v2, p0, Lja0;->Z:Ljava/lang/Object;

    .line 183
    .line 184
    iput-byte v5, p0, Lja0;->X:B

    .line 185
    .line 186
    iget-object p1, v8, Lma0;->i:Lxt2;

    .line 187
    .line 188
    invoke-virtual {p1}, Lxt2;->getValue()Ljava/lang/Object;

    .line 189
    .line 190
    .line 191
    move-result-object p1

    .line 192
    check-cast p1, Lqr0;

    .line 193
    .line 194
    new-instance v0, Lx90;

    .line 195
    .line 196
    invoke-direct {v0, v7, v9}, Lx90;-><init>(ILq60;)V

    .line 197
    .line 198
    .line 199
    invoke-virtual {p1, v0, p0}, Lqr0;->a(Lx90;Ls60;)Ljava/lang/Object;

    .line 200
    .line 201
    .line 202
    move-result-object p1

    .line 203
    if-eq p1, v4, :cond_c

    .line 204
    .line 205
    move-object v0, v2

    .line 206
    :goto_5
    iput-object p1, v0, Lpc2;->W:Ljava/lang/Object;

    .line 207
    .line 208
    invoke-virtual {v8}, Lma0;->c()Lan2;

    .line 209
    .line 210
    .line 211
    move-result-object p1

    .line 212
    iput-object v1, p0, Lja0;->Z:Ljava/lang/Object;

    .line 213
    .line 214
    iput-byte v6, p0, Lja0;->X:B

    .line 215
    .line 216
    invoke-virtual {p1}, Lan2;->a()Ljava/lang/Integer;

    .line 217
    .line 218
    .line 219
    move-result-object p1

    .line 220
    if-eq p1, v4, :cond_c

    .line 221
    .line 222
    move-object v0, v1

    .line 223
    :goto_6
    check-cast p1, Ljava/lang/Number;

    .line 224
    .line 225
    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    .line 226
    .line 227
    .line 228
    move-result p1

    .line 229
    iput p1, v0, Lnc2;->W:I
    :try_end_2
    .catch Lu70; {:try_start_2 .. :try_end_2} :catch_0

    .line 230
    .line 231
    goto :goto_8

    .line 232
    :catch_0
    iget-object p1, v2, Lpc2;->W:Ljava/lang/Object;

    .line 233
    .line 234
    iput-object v1, p0, Lja0;->Z:Ljava/lang/Object;

    .line 235
    .line 236
    iput-byte v7, p0, Lja0;->X:B

    .line 237
    .line 238
    invoke-virtual {v8, p1, v5, p0}, Lma0;->i(Ljava/lang/Object;ZLs60;)Ljava/lang/Object;

    .line 239
    .line 240
    .line 241
    move-result-object p1

    .line 242
    if-eq p1, v4, :cond_c

    .line 243
    .line 244
    :goto_7
    check-cast p1, Ljava/lang/Number;

    .line 245
    .line 246
    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    .line 247
    .line 248
    .line 249
    move-result p0

    .line 250
    iput p0, v1, Lnc2;->W:I

    .line 251
    .line 252
    :goto_8
    sget-object v4, Ln13;->a:Ln13;

    .line 253
    .line 254
    :cond_c
    :goto_9
    return-object v4

    .line 255
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
