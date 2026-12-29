.class public final Lw90;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public W:Ljava/lang/Object;

.field public X:Ljava/io/Serializable;

.field public Y:Ljava/lang/Object;

.field public Z:Ljava/lang/Object;

.field public a0:Ljava/util/Iterator;

.field public b0:I

.field public c0:B

.field public final synthetic d0:Lma0;

.field public final synthetic e0:Lpe;


# direct methods
.method public constructor <init>(Lma0;Lpe;Lq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lw90;->d0:Lma0;

    .line 2
    .line 3
    iput-object p2, p0, Lw90;->e0:Lpe;

    .line 4
    .line 5
    const/4 p1, 0x1

    .line 6
    invoke-direct {p0, p1, p3}, Lht2;-><init>(ILq60;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 2

    .line 1
    new-instance v0, Lw90;

    .line 2
    .line 3
    iget-object v1, p0, Lw90;->d0:Lma0;

    .line 4
    .line 5
    iget-object p0, p0, Lw90;->e0:Lpe;

    .line 6
    .line 7
    invoke-direct {v0, v1, p0, p1}, Lw90;-><init>(Lma0;Lpe;Lq60;)V

    .line 8
    .line 9
    .line 10
    return-object v0
.end method

.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Lq60;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lw90;->create(Lq60;)Lq60;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lw90;

    .line 8
    .line 9
    sget-object p1, Ln13;->a:Ln13;

    .line 10
    .line 11
    invoke-virtual {p0, p1}, Lw90;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 14

    .line 1
    iget-byte v0, p0, Lw90;->c0:B

    .line 2
    .line 3
    iget-object v1, p0, Lw90;->e0:Lpe;

    .line 4
    .line 5
    const/4 v2, 0x4

    .line 6
    const/4 v3, 0x3

    .line 7
    const/4 v4, 0x2

    .line 8
    iget-object v5, p0, Lw90;->d0:Lma0;

    .line 9
    .line 10
    const/4 v6, 0x1

    .line 11
    const/4 v7, 0x0

    .line 12
    sget-object v8, Lq70;->W:Lq70;

    .line 13
    .line 14
    if-eqz v0, :cond_4

    .line 15
    .line 16
    if-eq v0, v6, :cond_3

    .line 17
    .line 18
    if-eq v0, v4, :cond_2

    .line 19
    .line 20
    if-eq v0, v3, :cond_1

    .line 21
    .line 22
    if-ne v0, v2, :cond_0

    .line 23
    .line 24
    iget v0, p0, Lw90;->b0:I

    .line 25
    .line 26
    iget-object p0, p0, Lw90;->W:Ljava/lang/Object;

    .line 27
    .line 28
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 29
    .line 30
    .line 31
    goto/16 :goto_6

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
    return-object v7

    .line 39
    :cond_1
    iget-object v0, p0, Lw90;->Y:Ljava/lang/Object;

    .line 40
    .line 41
    check-cast v0, Lhu1;

    .line 42
    .line 43
    iget-object v1, p0, Lw90;->X:Ljava/io/Serializable;

    .line 44
    .line 45
    check-cast v1, Lpc2;

    .line 46
    .line 47
    iget-object v3, p0, Lw90;->W:Ljava/lang/Object;

    .line 48
    .line 49
    check-cast v3, Lmc2;

    .line 50
    .line 51
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 52
    .line 53
    .line 54
    goto/16 :goto_3

    .line 55
    .line 56
    :cond_2
    iget-object v0, p0, Lw90;->a0:Ljava/util/Iterator;

    .line 57
    .line 58
    iget-object v9, p0, Lw90;->Z:Ljava/lang/Object;

    .line 59
    .line 60
    check-cast v9, Lv90;

    .line 61
    .line 62
    iget-object v10, p0, Lw90;->Y:Ljava/lang/Object;

    .line 63
    .line 64
    check-cast v10, Lpc2;

    .line 65
    .line 66
    iget-object v11, p0, Lw90;->X:Ljava/io/Serializable;

    .line 67
    .line 68
    check-cast v11, Lmc2;

    .line 69
    .line 70
    iget-object v12, p0, Lw90;->W:Ljava/lang/Object;

    .line 71
    .line 72
    check-cast v12, Lhu1;

    .line 73
    .line 74
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 75
    .line 76
    .line 77
    goto :goto_1

    .line 78
    :cond_3
    iget-object v0, p0, Lw90;->Z:Ljava/lang/Object;

    .line 79
    .line 80
    check-cast v0, Lpc2;

    .line 81
    .line 82
    iget-object v9, p0, Lw90;->Y:Ljava/lang/Object;

    .line 83
    .line 84
    check-cast v9, Lpc2;

    .line 85
    .line 86
    iget-object v10, p0, Lw90;->X:Ljava/io/Serializable;

    .line 87
    .line 88
    check-cast v10, Lmc2;

    .line 89
    .line 90
    iget-object v11, p0, Lw90;->W:Ljava/lang/Object;

    .line 91
    .line 92
    check-cast v11, Lhu1;

    .line 93
    .line 94
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 95
    .line 96
    .line 97
    goto :goto_0

    .line 98
    :cond_4
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 99
    .line 100
    .line 101
    new-instance v11, Lju1;

    .line 102
    .line 103
    invoke-direct {v11}, Lju1;-><init>()V

    .line 104
    .line 105
    .line 106
    new-instance v10, Lmc2;

    .line 107
    .line 108
    invoke-direct {v10}, Ljava/lang/Object;-><init>()V

    .line 109
    .line 110
    .line 111
    new-instance v0, Lpc2;

    .line 112
    .line 113
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 114
    .line 115
    .line 116
    iput-object v11, p0, Lw90;->W:Ljava/lang/Object;

    .line 117
    .line 118
    iput-object v10, p0, Lw90;->X:Ljava/io/Serializable;

    .line 119
    .line 120
    iput-object v0, p0, Lw90;->Y:Ljava/lang/Object;

    .line 121
    .line 122
    iput-object v0, p0, Lw90;->Z:Ljava/lang/Object;

    .line 123
    .line 124
    iput-byte v6, p0, Lw90;->c0:B

    .line 125
    .line 126
    invoke-virtual {v5, v6, p0}, Lma0;->h(ZLs60;)Ljava/lang/Object;

    .line 127
    .line 128
    .line 129
    move-result-object p1

    .line 130
    if-eq p1, v8, :cond_9

    .line 131
    .line 132
    move-object v9, v0

    .line 133
    :goto_0
    check-cast p1, Ll90;

    .line 134
    .line 135
    iget-object p1, p1, Ll90;->b:Ljava/lang/Object;

    .line 136
    .line 137
    iput-object p1, v0, Lpc2;->W:Ljava/lang/Object;

    .line 138
    .line 139
    new-instance p1, Lv90;

    .line 140
    .line 141
    invoke-direct {p1, v11, v10, v9, v5}, Lv90;-><init>(Lhu1;Lmc2;Lpc2;Lma0;)V

    .line 142
    .line 143
    .line 144
    iget-object v0, v1, Lpe;->Y:Ljava/lang/Object;

    .line 145
    .line 146
    check-cast v0, Ljava/util/List;

    .line 147
    .line 148
    if-eqz v0, :cond_7

    .line 149
    .line 150
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 151
    .line 152
    .line 153
    move-result-object v0

    .line 154
    move-object v12, v11

    .line 155
    move-object v11, v10

    .line 156
    move-object v10, v9

    .line 157
    move-object v9, p1

    .line 158
    :cond_5
    :goto_1
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 159
    .line 160
    .line 161
    move-result p1

    .line 162
    if-eqz p1, :cond_6

    .line 163
    .line 164
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 165
    .line 166
    .line 167
    move-result-object p1

    .line 168
    check-cast p1, Lkotlin/jvm/functions/Function2;

    .line 169
    .line 170
    iput-object v12, p0, Lw90;->W:Ljava/lang/Object;

    .line 171
    .line 172
    iput-object v11, p0, Lw90;->X:Ljava/io/Serializable;

    .line 173
    .line 174
    iput-object v10, p0, Lw90;->Y:Ljava/lang/Object;

    .line 175
    .line 176
    iput-object v9, p0, Lw90;->Z:Ljava/lang/Object;

    .line 177
    .line 178
    iput-object v0, p0, Lw90;->a0:Ljava/util/Iterator;

    .line 179
    .line 180
    iput-byte v4, p0, Lw90;->c0:B

    .line 181
    .line 182
    invoke-interface {p1, v9, p0}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 183
    .line 184
    .line 185
    move-result-object p1

    .line 186
    if-ne p1, v8, :cond_5

    .line 187
    .line 188
    goto :goto_5

    .line 189
    :cond_6
    move-object v9, v10

    .line 190
    move-object v10, v11

    .line 191
    move-object v0, v12

    .line 192
    goto :goto_2

    .line 193
    :cond_7
    move-object v0, v11

    .line 194
    :goto_2
    iput-object v7, v1, Lpe;->Y:Ljava/lang/Object;

    .line 195
    .line 196
    iput-object v10, p0, Lw90;->W:Ljava/lang/Object;

    .line 197
    .line 198
    iput-object v9, p0, Lw90;->X:Ljava/io/Serializable;

    .line 199
    .line 200
    iput-object v0, p0, Lw90;->Y:Ljava/lang/Object;

    .line 201
    .line 202
    iput-object v7, p0, Lw90;->Z:Ljava/lang/Object;

    .line 203
    .line 204
    iput-object v7, p0, Lw90;->a0:Ljava/util/Iterator;

    .line 205
    .line 206
    iput-byte v3, p0, Lw90;->c0:B

    .line 207
    .line 208
    invoke-interface {v0, p0}, Lhu1;->a(Lq60;)Ljava/lang/Object;

    .line 209
    .line 210
    .line 211
    move-result-object p1

    .line 212
    if-eq p1, v8, :cond_9

    .line 213
    .line 214
    move-object v1, v9

    .line 215
    move-object v3, v10

    .line 216
    :goto_3
    :try_start_0
    iput-boolean v6, v3, Lmc2;->W:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 217
    .line 218
    invoke-interface {v0, v7}, Lhu1;->b(Ljava/lang/Object;)V

    .line 219
    .line 220
    .line 221
    iget-object p1, v1, Lpc2;->W:Ljava/lang/Object;

    .line 222
    .line 223
    if-eqz p1, :cond_8

    .line 224
    .line 225
    invoke-virtual {p1}, Ljava/lang/Object;->hashCode()I

    .line 226
    .line 227
    .line 228
    move-result v0

    .line 229
    goto :goto_4

    .line 230
    :cond_8
    const/4 v0, 0x0

    .line 231
    :goto_4
    invoke-virtual {v5}, Lma0;->c()Lan2;

    .line 232
    .line 233
    .line 234
    move-result-object v1

    .line 235
    iput-object p1, p0, Lw90;->W:Ljava/lang/Object;

    .line 236
    .line 237
    iput-object v7, p0, Lw90;->X:Ljava/io/Serializable;

    .line 238
    .line 239
    iput-object v7, p0, Lw90;->Y:Ljava/lang/Object;

    .line 240
    .line 241
    iput v0, p0, Lw90;->b0:I

    .line 242
    .line 243
    iput-byte v2, p0, Lw90;->c0:B

    .line 244
    .line 245
    invoke-virtual {v1}, Lan2;->a()Ljava/lang/Integer;

    .line 246
    .line 247
    .line 248
    move-result-object p0

    .line 249
    if-ne p0, v8, :cond_a

    .line 250
    .line 251
    :cond_9
    :goto_5
    return-object v8

    .line 252
    :cond_a
    move-object v13, p1

    .line 253
    move-object p1, p0

    .line 254
    move-object p0, v13

    .line 255
    :goto_6
    check-cast p1, Ljava/lang/Number;

    .line 256
    .line 257
    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    .line 258
    .line 259
    .line 260
    move-result p1

    .line 261
    new-instance v1, Ll90;

    .line 262
    .line 263
    invoke-direct {v1, p0, v0, p1}, Ll90;-><init>(Ljava/lang/Object;II)V

    .line 264
    .line 265
    .line 266
    return-object v1

    .line 267
    :catchall_0
    move-exception p0

    .line 268
    invoke-interface {v0, v7}, Lhu1;->b(Ljava/lang/Object;)V

    .line 269
    .line 270
    .line 271
    throw p0
.end method
