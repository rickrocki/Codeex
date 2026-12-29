.class public final Lpk1;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public X:Z

.field public final synthetic Y:Lcom/facebook/react/bridge/ReadableArray;

.field public final synthetic Z:Lqk1;

.field public final synthetic a0:Lcom/facebook/react/bridge/Promise;


# direct methods
.method public synthetic constructor <init>(Lcom/facebook/react/bridge/ReadableArray;Lqk1;Lcom/facebook/react/bridge/Promise;Lq60;B)V
    .locals 0

    .line 14
    iput-byte p5, p0, Lpk1;->W:B

    iput-object p1, p0, Lpk1;->Y:Lcom/facebook/react/bridge/ReadableArray;

    iput-object p2, p0, Lpk1;->Z:Lqk1;

    iput-object p3, p0, Lpk1;->a0:Lcom/facebook/react/bridge/Promise;

    const/4 p1, 0x2

    invoke-direct {p0, p1, p4}, Lht2;-><init>(ILq60;)V

    return-void
.end method

.method public synthetic constructor <init>(Lqk1;Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;Lq60;B)V
    .locals 0

    .line 1
    iput-byte p5, p0, Lpk1;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lpk1;->Z:Lqk1;

    .line 4
    .line 5
    iput-object p2, p0, Lpk1;->Y:Lcom/facebook/react/bridge/ReadableArray;

    .line 6
    .line 7
    iput-object p3, p0, Lpk1;->a0:Lcom/facebook/react/bridge/Promise;

    .line 8
    .line 9
    const/4 p1, 0x2

    .line 10
    invoke-direct {p0, p1, p4}, Lht2;-><init>(ILq60;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 7

    .line 1
    iget-byte p1, p0, Lpk1;->W:B

    .line 2
    .line 3
    packed-switch p1, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    new-instance v0, Lpk1;

    .line 7
    .line 8
    iget-object v3, p0, Lpk1;->a0:Lcom/facebook/react/bridge/Promise;

    .line 9
    .line 10
    const/4 v5, 0x3

    .line 11
    iget-object v1, p0, Lpk1;->Y:Lcom/facebook/react/bridge/ReadableArray;

    .line 12
    .line 13
    iget-object v2, p0, Lpk1;->Z:Lqk1;

    .line 14
    .line 15
    move-object v4, p2

    .line 16
    invoke-direct/range {v0 .. v5}, Lpk1;-><init>(Lcom/facebook/react/bridge/ReadableArray;Lqk1;Lcom/facebook/react/bridge/Promise;Lq60;B)V

    .line 17
    .line 18
    .line 19
    return-object v0

    .line 20
    :pswitch_0
    move-object v5, p2

    .line 21
    new-instance v1, Lpk1;

    .line 22
    .line 23
    iget-object v4, p0, Lpk1;->a0:Lcom/facebook/react/bridge/Promise;

    .line 24
    .line 25
    const/4 v6, 0x2

    .line 26
    iget-object v2, p0, Lpk1;->Z:Lqk1;

    .line 27
    .line 28
    iget-object v3, p0, Lpk1;->Y:Lcom/facebook/react/bridge/ReadableArray;

    .line 29
    .line 30
    invoke-direct/range {v1 .. v6}, Lpk1;-><init>(Lqk1;Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;Lq60;B)V

    .line 31
    .line 32
    .line 33
    return-object v1

    .line 34
    :pswitch_1
    move-object v5, p2

    .line 35
    new-instance v1, Lpk1;

    .line 36
    .line 37
    iget-object v4, p0, Lpk1;->a0:Lcom/facebook/react/bridge/Promise;

    .line 38
    .line 39
    const/4 v6, 0x1

    .line 40
    iget-object v2, p0, Lpk1;->Y:Lcom/facebook/react/bridge/ReadableArray;

    .line 41
    .line 42
    iget-object v3, p0, Lpk1;->Z:Lqk1;

    .line 43
    .line 44
    invoke-direct/range {v1 .. v6}, Lpk1;-><init>(Lcom/facebook/react/bridge/ReadableArray;Lqk1;Lcom/facebook/react/bridge/Promise;Lq60;B)V

    .line 45
    .line 46
    .line 47
    return-object v1

    .line 48
    :pswitch_2
    move-object v5, p2

    .line 49
    new-instance v1, Lpk1;

    .line 50
    .line 51
    iget-object v4, p0, Lpk1;->a0:Lcom/facebook/react/bridge/Promise;

    .line 52
    .line 53
    const/4 v6, 0x0

    .line 54
    iget-object v2, p0, Lpk1;->Z:Lqk1;

    .line 55
    .line 56
    iget-object v3, p0, Lpk1;->Y:Lcom/facebook/react/bridge/ReadableArray;

    .line 57
    .line 58
    invoke-direct/range {v1 .. v6}, Lpk1;-><init>(Lqk1;Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/Promise;Lq60;B)V

    .line 59
    .line 60
    .line 61
    return-object v1

    .line 62
    nop

    .line 63
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lpk1;->W:B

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
    invoke-virtual {p0, p1, p2}, Lpk1;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Lpk1;

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Lpk1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :pswitch_0
    invoke-virtual {p0, p1, p2}, Lpk1;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    check-cast p0, Lpk1;

    .line 28
    .line 29
    invoke-virtual {p0, v1}, Lpk1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    return-object p0

    .line 34
    :pswitch_1
    invoke-virtual {p0, p1, p2}, Lpk1;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    check-cast p0, Lpk1;

    .line 39
    .line 40
    invoke-virtual {p0, v1}, Lpk1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    return-object p0

    .line 45
    :pswitch_2
    invoke-virtual {p0, p1, p2}, Lpk1;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    check-cast p0, Lpk1;

    .line 50
    .line 51
    invoke-virtual {p0, v1}, Lpk1;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    return-object p0

    .line 56
    nop

    .line 57
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 9

    .line 1
    iget-byte v0, p0, Lpk1;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lpk1;->a0:Lcom/facebook/react/bridge/Promise;

    .line 4
    .line 5
    iget-object v2, p0, Lpk1;->Z:Lqk1;

    .line 6
    .line 7
    iget-object v3, p0, Lpk1;->Y:Lcom/facebook/react/bridge/ReadableArray;

    .line 8
    .line 9
    const-string v4, "call to \'resume\' before \'invoke\' with coroutine"

    .line 10
    .line 11
    sget-object v5, Lq70;->W:Lq70;

    .line 12
    .line 13
    sget-object v6, Ln13;->a:Ln13;

    .line 14
    .line 15
    const/4 v7, 0x1

    .line 16
    const/4 v8, 0x0

    .line 17
    packed-switch v0, :pswitch_data_0

    .line 18
    .line 19
    .line 20
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 21
    .line 22
    .line 23
    iget-boolean p1, p0, Lpk1;->X:Z

    .line 24
    .line 25
    if-eqz p1, :cond_0

    .line 26
    .line 27
    if-eq p1, v7, :cond_2

    .line 28
    .line 29
    invoke-static {v4}, Lyt2;->d(Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    move-object v5, v8

    .line 33
    goto :goto_0

    .line 34
    :cond_0
    invoke-static {v3}, Lki3;->e(Lcom/facebook/react/bridge/ReadableArray;)Ljava/util/ArrayList;

    .line 35
    .line 36
    .line 37
    move-result-object p1

    .line 38
    iget-object v0, v2, Lqk1;->X:La93;

    .line 39
    .line 40
    iput-boolean v7, p0, Lpk1;->X:Z

    .line 41
    .line 42
    iget-object v0, v0, La93;->X:Ljava/lang/Object;

    .line 43
    .line 44
    check-cast v0, Lkp2;

    .line 45
    .line 46
    invoke-virtual {v0, p1, p0}, Lkp2;->c(Ljava/util/ArrayList;Ls60;)Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object p0

    .line 50
    if-eq p0, v5, :cond_1

    .line 51
    .line 52
    move-object p0, v6

    .line 53
    :cond_1
    if-eq p0, v5, :cond_3

    .line 54
    .line 55
    :cond_2
    invoke-interface {v1, v8}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 56
    .line 57
    .line 58
    move-object v5, v6

    .line 59
    :cond_3
    :goto_0
    return-object v5

    .line 60
    :pswitch_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 61
    .line 62
    .line 63
    iget-boolean p1, p0, Lpk1;->X:Z

    .line 64
    .line 65
    if-eqz p1, :cond_4

    .line 66
    .line 67
    if-eq p1, v7, :cond_7

    .line 68
    .line 69
    invoke-static {v4}, Lyt2;->d(Ljava/lang/String;)V

    .line 70
    .line 71
    .line 72
    move-object v5, v8

    .line 73
    goto :goto_1

    .line 74
    :cond_4
    iget-object p1, v2, Lqk1;->X:La93;

    .line 75
    .line 76
    invoke-static {v3}, Lki3;->f(Lcom/facebook/react/bridge/ReadableArray;)Ljava/util/ArrayList;

    .line 77
    .line 78
    .line 79
    move-result-object v0

    .line 80
    iput-boolean v7, p0, Lpk1;->X:Z

    .line 81
    .line 82
    iget-object p1, p1, La93;->X:Ljava/lang/Object;

    .line 83
    .line 84
    check-cast p1, Lkp2;

    .line 85
    .line 86
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 87
    .line 88
    .line 89
    new-instance v2, Ljava/lang/StringBuilder;

    .line 90
    .line 91
    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    .line 92
    .line 93
    .line 94
    const-string v3, "DELETE FROM Storage WHERE `key` in ("

    .line 95
    .line 96
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 97
    .line 98
    .line 99
    invoke-interface {v0}, Ljava/util/List;->size()I

    .line 100
    .line 101
    .line 102
    move-result v3

    .line 103
    invoke-static {v3, v2}, Lyx3;->a(ILjava/lang/StringBuilder;)V

    .line 104
    .line 105
    .line 106
    const-string v3, ")"

    .line 107
    .line 108
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 109
    .line 110
    .line 111
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 112
    .line 113
    .line 114
    move-result-object v2

    .line 115
    iget-object p1, p1, Lkp2;->a:Lwf2;

    .line 116
    .line 117
    new-instance v3, Lhp2;

    .line 118
    .line 119
    invoke-direct {v3, v2, v0, v7}, Lhp2;-><init>(Ljava/lang/String;Ljava/util/ArrayList;B)V

    .line 120
    .line 121
    .line 122
    const/4 v0, 0x0

    .line 123
    invoke-static {p0, p1, v3, v0, v7}, Lbz3;->h(Lq60;Lwf2;Lkotlin/jvm/functions/Function1;ZZ)Ljava/lang/Object;

    .line 124
    .line 125
    .line 126
    move-result-object p0

    .line 127
    if-eq p0, v5, :cond_5

    .line 128
    .line 129
    move-object p0, v6

    .line 130
    :cond_5
    if-eq p0, v5, :cond_6

    .line 131
    .line 132
    move-object p0, v6

    .line 133
    :cond_6
    if-eq p0, v5, :cond_8

    .line 134
    .line 135
    :cond_7
    invoke-interface {v1, v8}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 136
    .line 137
    .line 138
    move-object v5, v6

    .line 139
    :cond_8
    :goto_1
    return-object v5

    .line 140
    :pswitch_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 141
    .line 142
    .line 143
    iget-boolean p1, p0, Lpk1;->X:Z

    .line 144
    .line 145
    if-eqz p1, :cond_9

    .line 146
    .line 147
    if-eq p1, v7, :cond_c

    .line 148
    .line 149
    invoke-static {v4}, Lyt2;->d(Ljava/lang/String;)V

    .line 150
    .line 151
    .line 152
    move-object v5, v8

    .line 153
    goto :goto_2

    .line 154
    :cond_9
    invoke-static {v3}, Lki3;->e(Lcom/facebook/react/bridge/ReadableArray;)Ljava/util/ArrayList;

    .line 155
    .line 156
    .line 157
    move-result-object p1

    .line 158
    iget-object v0, v2, Lqk1;->X:La93;

    .line 159
    .line 160
    iput-boolean v7, p0, Lpk1;->X:Z

    .line 161
    .line 162
    iget-object v0, v0, La93;->X:Ljava/lang/Object;

    .line 163
    .line 164
    check-cast v0, Lkp2;

    .line 165
    .line 166
    iget-object v2, v0, Lkp2;->a:Lwf2;

    .line 167
    .line 168
    new-instance v3, Lq80;

    .line 169
    .line 170
    const/4 v4, 0x4

    .line 171
    invoke-direct {v3, v0, p1, v8, v4}, Lq80;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 172
    .line 173
    .line 174
    invoke-static {v2, v3, p0}, Lbz3;->g(Lwf2;Lkotlin/jvm/functions/Function1;Ls60;)Ljava/lang/Object;

    .line 175
    .line 176
    .line 177
    move-result-object p0

    .line 178
    if-eq p0, v5, :cond_a

    .line 179
    .line 180
    move-object p0, v6

    .line 181
    :cond_a
    if-eq p0, v5, :cond_b

    .line 182
    .line 183
    move-object p0, v6

    .line 184
    :cond_b
    if-eq p0, v5, :cond_d

    .line 185
    .line 186
    :cond_c
    invoke-interface {v1, v8}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 187
    .line 188
    .line 189
    move-object v5, v6

    .line 190
    :cond_d
    :goto_2
    return-object v5

    .line 191
    :pswitch_2
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 192
    .line 193
    .line 194
    iget-boolean v0, p0, Lpk1;->X:Z

    .line 195
    .line 196
    if-eqz v0, :cond_e

    .line 197
    .line 198
    if-eq v0, v7, :cond_f

    .line 199
    .line 200
    invoke-static {v4}, Lyt2;->d(Ljava/lang/String;)V

    .line 201
    .line 202
    .line 203
    move-object v5, v8

    .line 204
    goto :goto_4

    .line 205
    :cond_e
    iget-object p1, v2, Lqk1;->X:La93;

    .line 206
    .line 207
    invoke-static {v3}, Lki3;->f(Lcom/facebook/react/bridge/ReadableArray;)Ljava/util/ArrayList;

    .line 208
    .line 209
    .line 210
    move-result-object v0

    .line 211
    iput-boolean v7, p0, Lpk1;->X:Z

    .line 212
    .line 213
    invoke-virtual {p1, v0, p0}, La93;->o(Ljava/util/ArrayList;Ls60;)Ljava/lang/Object;

    .line 214
    .line 215
    .line 216
    move-result-object p1

    .line 217
    if-eq p1, v5, :cond_11

    .line 218
    .line 219
    :cond_f
    check-cast p1, Ljava/util/List;

    .line 220
    .line 221
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 222
    .line 223
    .line 224
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createArray()Lcom/facebook/react/bridge/WritableArray;

    .line 225
    .line 226
    .line 227
    move-result-object p0

    .line 228
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 229
    .line 230
    .line 231
    move-result-object p1

    .line 232
    :goto_3
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 233
    .line 234
    .line 235
    move-result v0

    .line 236
    if-eqz v0, :cond_10

    .line 237
    .line 238
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 239
    .line 240
    .line 241
    move-result-object v0

    .line 242
    check-cast v0, Lin0;

    .line 243
    .line 244
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createArray()Lcom/facebook/react/bridge/WritableArray;

    .line 245
    .line 246
    .line 247
    move-result-object v2

    .line 248
    iget-object v3, v0, Lin0;->a:Ljava/lang/String;

    .line 249
    .line 250
    invoke-interface {v2, v3}, Lcom/facebook/react/bridge/WritableArray;->pushString(Ljava/lang/String;)V

    .line 251
    .line 252
    .line 253
    iget-object v0, v0, Lin0;->b:Ljava/lang/String;

    .line 254
    .line 255
    invoke-interface {v2, v0}, Lcom/facebook/react/bridge/WritableArray;->pushString(Ljava/lang/String;)V

    .line 256
    .line 257
    .line 258
    invoke-interface {p0, v2}, Lcom/facebook/react/bridge/WritableArray;->pushArray(Lcom/facebook/react/bridge/ReadableArray;)V

    .line 259
    .line 260
    .line 261
    goto :goto_3

    .line 262
    :cond_10
    invoke-interface {v1, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 263
    .line 264
    .line 265
    move-object v5, v6

    .line 266
    :cond_11
    :goto_4
    return-object v5

    .line 267
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
