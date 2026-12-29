.class public final Lmn;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public X:Z

.field public Y:Ljava/lang/Object;

.field public final synthetic Z:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V
    .locals 0

    .line 16
    iput-byte p4, p0, Lmn;->W:B

    iput-object p1, p0, Lmn;->Y:Ljava/lang/Object;

    iput-object p2, p0, Lmn;->Z:Ljava/lang/Object;

    const/4 p1, 0x2

    invoke-direct {p0, p1, p3}, Lht2;-><init>(ILq60;)V

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Lq60;B)V
    .locals 0

    .line 15
    iput-byte p3, p0, Lmn;->W:B

    iput-object p1, p0, Lmn;->Z:Ljava/lang/Object;

    const/4 p1, 0x2

    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    return-void
.end method

.method public constructor <init>(Lnd0;Lq60;Ljava/util/List;)V
    .locals 1

    .line 1
    const/16 v0, 0xb

    .line 2
    .line 3
    iput-byte v0, p0, Lmn;->W:B

    .line 4
    .line 5
    iput-object p1, p0, Lmn;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    iput-object p3, p0, Lmn;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    const/4 p1, 0x2

    .line 10
    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public constructor <init>(Lq60;Lwf2;Lkotlin/jvm/functions/Function1;)V
    .locals 1

    const/4 v0, 0x7

    iput-byte v0, p0, Lmn;->W:B

    .line 14
    iput-object p2, p0, Lmn;->Y:Ljava/lang/Object;

    iput-object p3, p0, Lmn;->Z:Ljava/lang/Object;

    const/4 p2, 0x2

    invoke-direct {p0, p2, p1}, Lht2;-><init>(ILq60;)V

    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 2

    .line 1
    iget-byte v0, p0, Lmn;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lmn;->Z:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    new-instance p1, Lmn;

    .line 9
    .line 10
    iget-object p0, p0, Lmn;->Y:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast p0, Lit0;

    .line 13
    .line 14
    check-cast v1, Lj83;

    .line 15
    .line 16
    const/16 v0, 0x16

    .line 17
    .line 18
    invoke-direct {p1, p0, v1, p2, v0}, Lmn;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 19
    .line 20
    .line 21
    return-object p1

    .line 22
    :pswitch_0
    new-instance p1, Lmn;

    .line 23
    .line 24
    iget-object p0, p0, Lmn;->Y:Ljava/lang/Object;

    .line 25
    .line 26
    check-cast p0, Ly23;

    .line 27
    .line 28
    check-cast v1, Ljava/util/ArrayList;

    .line 29
    .line 30
    const/16 v0, 0x15

    .line 31
    .line 32
    invoke-direct {p1, p0, v1, p2, v0}, Lmn;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 33
    .line 34
    .line 35
    return-object p1

    .line 36
    :pswitch_1
    new-instance p1, Lmn;

    .line 37
    .line 38
    iget-object p0, p0, Lmn;->Y:Ljava/lang/Object;

    .line 39
    .line 40
    check-cast p0, Lkotlin/jvm/functions/Function1;

    .line 41
    .line 42
    check-cast v1, Lp30;

    .line 43
    .line 44
    const/16 v0, 0x14

    .line 45
    .line 46
    invoke-direct {p1, p0, v1, p2, v0}, Lmn;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 47
    .line 48
    .line 49
    return-object p1

    .line 50
    :pswitch_2
    new-instance p0, Lmn;

    .line 51
    .line 52
    check-cast v1, Ljt0;

    .line 53
    .line 54
    const/16 v0, 0x13

    .line 55
    .line 56
    invoke-direct {p0, v1, p2, v0}, Lmn;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 57
    .line 58
    .line 59
    iput-object p1, p0, Lmn;->Y:Ljava/lang/Object;

    .line 60
    .line 61
    return-object p0

    .line 62
    :pswitch_3
    new-instance p1, Lmn;

    .line 63
    .line 64
    iget-object p0, p0, Lmn;->Y:Ljava/lang/Object;

    .line 65
    .line 66
    check-cast p0, Lxz2;

    .line 67
    .line 68
    check-cast v1, Lz3;

    .line 69
    .line 70
    const/16 v0, 0x12

    .line 71
    .line 72
    invoke-direct {p1, p0, v1, p2, v0}, Lmn;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 73
    .line 74
    .line 75
    return-object p1

    .line 76
    :pswitch_4
    new-instance p0, Lmn;

    .line 77
    .line 78
    check-cast v1, Lxz2;

    .line 79
    .line 80
    const/16 v0, 0x11

    .line 81
    .line 82
    invoke-direct {p0, v1, p2, v0}, Lmn;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 83
    .line 84
    .line 85
    iput-object p1, p0, Lmn;->Y:Ljava/lang/Object;

    .line 86
    .line 87
    return-object p0

    .line 88
    :pswitch_5
    new-instance p1, Lmn;

    .line 89
    .line 90
    iget-object p0, p0, Lmn;->Y:Ljava/lang/Object;

    .line 91
    .line 92
    check-cast p0, Ljava/util/List;

    .line 93
    .line 94
    check-cast v1, Lzo2;

    .line 95
    .line 96
    const/16 v0, 0x10

    .line 97
    .line 98
    invoke-direct {p1, p0, v1, p2, v0}, Lmn;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 99
    .line 100
    .line 101
    return-object p1

    .line 102
    :pswitch_6
    new-instance p1, Lmn;

    .line 103
    .line 104
    iget-object p0, p0, Lmn;->Y:Ljava/lang/Object;

    .line 105
    .line 106
    check-cast p0, Lkotlin/jvm/functions/Function1;

    .line 107
    .line 108
    check-cast v1, Lcom/facebook/react/bridge/Promise;

    .line 109
    .line 110
    const/16 v0, 0xf

    .line 111
    .line 112
    invoke-direct {p1, p0, v1, p2, v0}, Lmn;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 113
    .line 114
    .line 115
    return-object p1

    .line 116
    :pswitch_7
    new-instance p1, Lmn;

    .line 117
    .line 118
    iget-object p0, p0, Lmn;->Y:Ljava/lang/Object;

    .line 119
    .line 120
    check-cast p0, Lkotlin/jvm/functions/Function1;

    .line 121
    .line 122
    check-cast v1, Lcom/margelo/nitro/core/Promise;

    .line 123
    .line 124
    const/16 v0, 0xe

    .line 125
    .line 126
    invoke-direct {p1, p0, v1, p2, v0}, Lmn;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 127
    .line 128
    .line 129
    return-object p1

    .line 130
    :pswitch_8
    new-instance p1, Lmn;

    .line 131
    .line 132
    iget-object p0, p0, Lmn;->Y:Ljava/lang/Object;

    .line 133
    .line 134
    check-cast p0, Lkotlin/jvm/functions/Function2;

    .line 135
    .line 136
    check-cast v1, Lr12;

    .line 137
    .line 138
    const/16 v0, 0xd

    .line 139
    .line 140
    invoke-direct {p1, p0, v1, p2, v0}, Lmn;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 141
    .line 142
    .line 143
    return-object p1

    .line 144
    :pswitch_9
    new-instance p1, Lmn;

    .line 145
    .line 146
    iget-object p0, p0, Lmn;->Y:Ljava/lang/Object;

    .line 147
    .line 148
    check-cast p0, Lag3;

    .line 149
    .line 150
    check-cast v1, Lx11;

    .line 151
    .line 152
    const/16 v0, 0xc

    .line 153
    .line 154
    invoke-direct {p1, p0, v1, p2, v0}, Lmn;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 155
    .line 156
    .line 157
    return-object p1

    .line 158
    :pswitch_a
    new-instance p1, Lmn;

    .line 159
    .line 160
    iget-object p0, p0, Lmn;->Y:Ljava/lang/Object;

    .line 161
    .line 162
    check-cast p0, Lnd0;

    .line 163
    .line 164
    check-cast v1, Ljava/util/List;

    .line 165
    .line 166
    invoke-direct {p1, p0, p2, v1}, Lmn;-><init>(Lnd0;Lq60;Ljava/util/List;)V

    .line 167
    .line 168
    .line 169
    return-object p1

    .line 170
    :pswitch_b
    new-instance p0, Lmn;

    .line 171
    .line 172
    check-cast v1, Lma0;

    .line 173
    .line 174
    const/16 v0, 0xa

    .line 175
    .line 176
    invoke-direct {p0, v1, p2, v0}, Lmn;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 177
    .line 178
    .line 179
    iput-object p1, p0, Lmn;->Y:Ljava/lang/Object;

    .line 180
    .line 181
    return-object p0

    .line 182
    :pswitch_c
    new-instance p1, Lmn;

    .line 183
    .line 184
    iget-object p0, p0, Lmn;->Y:Ljava/lang/Object;

    .line 185
    .line 186
    check-cast p0, Lkotlin/jvm/functions/Function2;

    .line 187
    .line 188
    check-cast v1, Ll90;

    .line 189
    .line 190
    const/16 v0, 0x9

    .line 191
    .line 192
    invoke-direct {p1, p0, v1, p2, v0}, Lmn;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 193
    .line 194
    .line 195
    return-object p1

    .line 196
    :pswitch_d
    new-instance p0, Lmn;

    .line 197
    .line 198
    check-cast v1, Ljava/util/List;

    .line 199
    .line 200
    const/16 v0, 0x8

    .line 201
    .line 202
    invoke-direct {p0, v1, p2, v0}, Lmn;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 203
    .line 204
    .line 205
    iput-object p1, p0, Lmn;->Y:Ljava/lang/Object;

    .line 206
    .line 207
    return-object p0

    .line 208
    :pswitch_e
    new-instance p1, Lmn;

    .line 209
    .line 210
    iget-object p0, p0, Lmn;->Y:Ljava/lang/Object;

    .line 211
    .line 212
    check-cast p0, Lwf2;

    .line 213
    .line 214
    check-cast v1, Lkotlin/jvm/functions/Function1;

    .line 215
    .line 216
    invoke-direct {p1, p2, p0, v1}, Lmn;-><init>(Lq60;Lwf2;Lkotlin/jvm/functions/Function1;)V

    .line 217
    .line 218
    .line 219
    return-object p1

    .line 220
    :pswitch_f
    new-instance p0, Lmn;

    .line 221
    .line 222
    check-cast v1, Lc00;

    .line 223
    .line 224
    const/4 v0, 0x6

    .line 225
    invoke-direct {p0, v1, p2, v0}, Lmn;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 226
    .line 227
    .line 228
    iput-object p1, p0, Lmn;->Y:Ljava/lang/Object;

    .line 229
    .line 230
    return-object p0

    .line 231
    :pswitch_10
    new-instance p0, Lmn;

    .line 232
    .line 233
    check-cast v1, Lb00;

    .line 234
    .line 235
    const/4 v0, 0x5

    .line 236
    invoke-direct {p0, v1, p2, v0}, Lmn;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 237
    .line 238
    .line 239
    iput-object p1, p0, Lmn;->Y:Ljava/lang/Object;

    .line 240
    .line 241
    return-object p0

    .line 242
    :pswitch_11
    new-instance p1, Lmn;

    .line 243
    .line 244
    iget-object p0, p0, Lmn;->Y:Ljava/lang/Object;

    .line 245
    .line 246
    check-cast p0, Lef2;

    .line 247
    .line 248
    check-cast v1, Luy;

    .line 249
    .line 250
    const/4 v0, 0x4

    .line 251
    invoke-direct {p1, p0, v1, p2, v0}, Lmn;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 252
    .line 253
    .line 254
    return-object p1

    .line 255
    :pswitch_12
    new-instance p0, Lmn;

    .line 256
    .line 257
    check-cast v1, Lgu;

    .line 258
    .line 259
    const/4 p1, 0x3

    .line 260
    invoke-direct {p0, v1, p2, p1}, Lmn;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 261
    .line 262
    .line 263
    return-object p0

    .line 264
    :pswitch_13
    new-instance p0, Lmn;

    .line 265
    .line 266
    check-cast v1, Lzo;

    .line 267
    .line 268
    const/4 v0, 0x2

    .line 269
    invoke-direct {p0, v1, p2, v0}, Lmn;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 270
    .line 271
    .line 272
    iput-object p1, p0, Lmn;->Y:Ljava/lang/Object;

    .line 273
    .line 274
    return-object p0

    .line 275
    :pswitch_14
    new-instance p0, Lmn;

    .line 276
    .line 277
    check-cast v1, Llo;

    .line 278
    .line 279
    const/4 v0, 0x1

    .line 280
    invoke-direct {p0, v1, p2, v0}, Lmn;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 281
    .line 282
    .line 283
    iput-object p1, p0, Lmn;->Y:Ljava/lang/Object;

    .line 284
    .line 285
    return-object p0

    .line 286
    :pswitch_15
    new-instance p0, Lmn;

    .line 287
    .line 288
    check-cast v1, Lpe;

    .line 289
    .line 290
    const/4 v0, 0x0

    .line 291
    invoke-direct {p0, v1, p2, v0}, Lmn;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 292
    .line 293
    .line 294
    iput-object p1, p0, Lmn;->Y:Ljava/lang/Object;

    .line 295
    .line 296
    return-object p0

    .line 297
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_15
        :pswitch_14
        :pswitch_13
        :pswitch_12
        :pswitch_11
        :pswitch_10
        :pswitch_f
        :pswitch_e
        :pswitch_d
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lmn;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p1, Lp70;

    .line 9
    .line 10
    check-cast p2, Lq60;

    .line 11
    .line 12
    invoke-virtual {p0, p1, p2}, Lmn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Lmn;

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Lmn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :pswitch_0
    check-cast p1, Lp70;

    .line 24
    .line 25
    check-cast p2, Lq60;

    .line 26
    .line 27
    invoke-virtual {p0, p1, p2}, Lmn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    check-cast p0, Lmn;

    .line 32
    .line 33
    invoke-virtual {p0, v1}, Lmn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    return-object p0

    .line 38
    :pswitch_1
    check-cast p1, Lp70;

    .line 39
    .line 40
    check-cast p2, Lq60;

    .line 41
    .line 42
    invoke-virtual {p0, p1, p2}, Lmn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    check-cast p0, Lmn;

    .line 47
    .line 48
    invoke-virtual {p0, v1}, Lmn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0

    .line 53
    :pswitch_2
    check-cast p2, Lq60;

    .line 54
    .line 55
    invoke-virtual {p0, p1, p2}, Lmn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 56
    .line 57
    .line 58
    move-result-object p0

    .line 59
    check-cast p0, Lmn;

    .line 60
    .line 61
    invoke-virtual {p0, v1}, Lmn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    move-result-object p0

    .line 65
    return-object p0

    .line 66
    :pswitch_3
    check-cast p1, Lp70;

    .line 67
    .line 68
    check-cast p2, Lq60;

    .line 69
    .line 70
    invoke-virtual {p0, p1, p2}, Lmn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 71
    .line 72
    .line 73
    move-result-object p0

    .line 74
    check-cast p0, Lmn;

    .line 75
    .line 76
    invoke-virtual {p0, v1}, Lmn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 77
    .line 78
    .line 79
    move-result-object p0

    .line 80
    return-object p0

    .line 81
    :pswitch_4
    check-cast p1, Lo12;

    .line 82
    .line 83
    check-cast p2, Lq60;

    .line 84
    .line 85
    invoke-virtual {p0, p1, p2}, Lmn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 86
    .line 87
    .line 88
    move-result-object p0

    .line 89
    check-cast p0, Lmn;

    .line 90
    .line 91
    invoke-virtual {p0, v1}, Lmn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 92
    .line 93
    .line 94
    move-result-object p0

    .line 95
    return-object p0

    .line 96
    :pswitch_5
    check-cast p1, Lp70;

    .line 97
    .line 98
    check-cast p2, Lq60;

    .line 99
    .line 100
    invoke-virtual {p0, p1, p2}, Lmn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 101
    .line 102
    .line 103
    move-result-object p0

    .line 104
    check-cast p0, Lmn;

    .line 105
    .line 106
    invoke-virtual {p0, v1}, Lmn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 107
    .line 108
    .line 109
    move-result-object p0

    .line 110
    return-object p0

    .line 111
    :pswitch_6
    check-cast p1, Lp70;

    .line 112
    .line 113
    check-cast p2, Lq60;

    .line 114
    .line 115
    invoke-virtual {p0, p1, p2}, Lmn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 116
    .line 117
    .line 118
    move-result-object p0

    .line 119
    check-cast p0, Lmn;

    .line 120
    .line 121
    invoke-virtual {p0, v1}, Lmn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 122
    .line 123
    .line 124
    move-result-object p0

    .line 125
    return-object p0

    .line 126
    :pswitch_7
    check-cast p1, Lp70;

    .line 127
    .line 128
    check-cast p2, Lq60;

    .line 129
    .line 130
    invoke-virtual {p0, p1, p2}, Lmn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 131
    .line 132
    .line 133
    move-result-object p0

    .line 134
    check-cast p0, Lmn;

    .line 135
    .line 136
    invoke-virtual {p0, v1}, Lmn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 137
    .line 138
    .line 139
    move-result-object p0

    .line 140
    return-object p0

    .line 141
    :pswitch_8
    check-cast p1, Lp70;

    .line 142
    .line 143
    check-cast p2, Lq60;

    .line 144
    .line 145
    invoke-virtual {p0, p1, p2}, Lmn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 146
    .line 147
    .line 148
    move-result-object p0

    .line 149
    check-cast p0, Lmn;

    .line 150
    .line 151
    invoke-virtual {p0, v1}, Lmn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 152
    .line 153
    .line 154
    move-result-object p0

    .line 155
    return-object p0

    .line 156
    :pswitch_9
    check-cast p1, Lp70;

    .line 157
    .line 158
    check-cast p2, Lq60;

    .line 159
    .line 160
    invoke-virtual {p0, p1, p2}, Lmn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 161
    .line 162
    .line 163
    move-result-object p0

    .line 164
    check-cast p0, Lmn;

    .line 165
    .line 166
    invoke-virtual {p0, v1}, Lmn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 167
    .line 168
    .line 169
    move-result-object p0

    .line 170
    return-object p0

    .line 171
    :pswitch_a
    check-cast p1, Lp70;

    .line 172
    .line 173
    check-cast p2, Lq60;

    .line 174
    .line 175
    invoke-virtual {p0, p1, p2}, Lmn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 176
    .line 177
    .line 178
    move-result-object p0

    .line 179
    check-cast p0, Lmn;

    .line 180
    .line 181
    invoke-virtual {p0, v1}, Lmn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 182
    .line 183
    .line 184
    move-result-object p0

    .line 185
    return-object p0

    .line 186
    :pswitch_b
    check-cast p1, Lvr1;

    .line 187
    .line 188
    check-cast p2, Lq60;

    .line 189
    .line 190
    invoke-virtual {p0, p1, p2}, Lmn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 191
    .line 192
    .line 193
    move-result-object p0

    .line 194
    check-cast p0, Lmn;

    .line 195
    .line 196
    invoke-virtual {p0, v1}, Lmn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 197
    .line 198
    .line 199
    move-result-object p0

    .line 200
    return-object p0

    .line 201
    :pswitch_c
    check-cast p1, Lp70;

    .line 202
    .line 203
    check-cast p2, Lq60;

    .line 204
    .line 205
    invoke-virtual {p0, p1, p2}, Lmn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 206
    .line 207
    .line 208
    move-result-object p0

    .line 209
    check-cast p0, Lmn;

    .line 210
    .line 211
    invoke-virtual {p0, v1}, Lmn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 212
    .line 213
    .line 214
    move-result-object p0

    .line 215
    return-object p0

    .line 216
    :pswitch_d
    check-cast p1, Lv90;

    .line 217
    .line 218
    check-cast p2, Lq60;

    .line 219
    .line 220
    invoke-virtual {p0, p1, p2}, Lmn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 221
    .line 222
    .line 223
    move-result-object p0

    .line 224
    check-cast p0, Lmn;

    .line 225
    .line 226
    invoke-virtual {p0, v1}, Lmn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 227
    .line 228
    .line 229
    move-result-object p0

    .line 230
    return-object p0

    .line 231
    :pswitch_e
    check-cast p1, Lp70;

    .line 232
    .line 233
    check-cast p2, Lq60;

    .line 234
    .line 235
    invoke-virtual {p0, p1, p2}, Lmn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 236
    .line 237
    .line 238
    move-result-object p0

    .line 239
    check-cast p0, Lmn;

    .line 240
    .line 241
    invoke-virtual {p0, v1}, Lmn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 242
    .line 243
    .line 244
    move-result-object p0

    .line 245
    return-object p0

    .line 246
    :pswitch_f
    check-cast p1, Ljt0;

    .line 247
    .line 248
    check-cast p2, Lq60;

    .line 249
    .line 250
    invoke-virtual {p0, p1, p2}, Lmn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 251
    .line 252
    .line 253
    move-result-object p0

    .line 254
    check-cast p0, Lmn;

    .line 255
    .line 256
    invoke-virtual {p0, v1}, Lmn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 257
    .line 258
    .line 259
    move-result-object p0

    .line 260
    return-object p0

    .line 261
    :pswitch_10
    check-cast p1, Lj62;

    .line 262
    .line 263
    check-cast p2, Lq60;

    .line 264
    .line 265
    invoke-virtual {p0, p1, p2}, Lmn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 266
    .line 267
    .line 268
    move-result-object p0

    .line 269
    check-cast p0, Lmn;

    .line 270
    .line 271
    invoke-virtual {p0, v1}, Lmn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 272
    .line 273
    .line 274
    move-result-object p0

    .line 275
    return-object p0

    .line 276
    :pswitch_11
    check-cast p1, Lp70;

    .line 277
    .line 278
    check-cast p2, Lq60;

    .line 279
    .line 280
    invoke-virtual {p0, p1, p2}, Lmn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 281
    .line 282
    .line 283
    move-result-object p0

    .line 284
    check-cast p0, Lmn;

    .line 285
    .line 286
    invoke-virtual {p0, v1}, Lmn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 287
    .line 288
    .line 289
    move-result-object p0

    .line 290
    return-object p0

    .line 291
    :pswitch_12
    check-cast p1, Lp70;

    .line 292
    .line 293
    check-cast p2, Lq60;

    .line 294
    .line 295
    invoke-virtual {p0, p1, p2}, Lmn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 296
    .line 297
    .line 298
    move-result-object p0

    .line 299
    check-cast p0, Lmn;

    .line 300
    .line 301
    invoke-virtual {p0, v1}, Lmn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 302
    .line 303
    .line 304
    move-result-object p0

    .line 305
    return-object p0

    .line 306
    :pswitch_13
    check-cast p1, Lj62;

    .line 307
    .line 308
    check-cast p2, Lq60;

    .line 309
    .line 310
    invoke-virtual {p0, p1, p2}, Lmn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 311
    .line 312
    .line 313
    move-result-object p0

    .line 314
    check-cast p0, Lmn;

    .line 315
    .line 316
    invoke-virtual {p0, v1}, Lmn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 317
    .line 318
    .line 319
    move-result-object p0

    .line 320
    return-object p0

    .line 321
    :pswitch_14
    check-cast p1, Lj62;

    .line 322
    .line 323
    check-cast p2, Lq60;

    .line 324
    .line 325
    invoke-virtual {p0, p1, p2}, Lmn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 326
    .line 327
    .line 328
    move-result-object p0

    .line 329
    check-cast p0, Lmn;

    .line 330
    .line 331
    invoke-virtual {p0, v1}, Lmn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 332
    .line 333
    .line 334
    move-result-object p0

    .line 335
    return-object p0

    .line 336
    :pswitch_15
    check-cast p1, Lj62;

    .line 337
    .line 338
    check-cast p2, Lq60;

    .line 339
    .line 340
    invoke-virtual {p0, p1, p2}, Lmn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 341
    .line 342
    .line 343
    move-result-object p0

    .line 344
    check-cast p0, Lmn;

    .line 345
    .line 346
    invoke-virtual {p0, v1}, Lmn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 347
    .line 348
    .line 349
    move-result-object p0

    .line 350
    return-object p0

    .line 351
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_15
        :pswitch_14
        :pswitch_13
        :pswitch_12
        :pswitch_11
        :pswitch_10
        :pswitch_f
        :pswitch_e
        :pswitch_d
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 20

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    iget-byte v0, v1, Lmn;->W:B

    .line 4
    .line 5
    const/16 v2, 0x1c

    .line 6
    .line 7
    const/4 v3, 0x3

    .line 8
    const/4 v4, 0x2

    .line 9
    const/4 v5, 0x0

    .line 10
    const/4 v6, 0x1

    .line 11
    const/4 v7, 0x0

    .line 12
    packed-switch v0, :pswitch_data_0

    .line 13
    .line 14
    .line 15
    sget-object v0, Lq70;->W:Lq70;

    .line 16
    .line 17
    iget-boolean v2, v1, Lmn;->X:Z

    .line 18
    .line 19
    if-eqz v2, :cond_1

    .line 20
    .line 21
    if-ne v2, v6, :cond_0

    .line 22
    .line 23
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 24
    .line 25
    .line 26
    goto :goto_0

    .line 27
    :cond_0
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 28
    .line 29
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 30
    .line 31
    .line 32
    goto :goto_1

    .line 33
    :cond_1
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 34
    .line 35
    .line 36
    iget-object v2, v1, Lmn;->Y:Ljava/lang/Object;

    .line 37
    .line 38
    check-cast v2, Lit0;

    .line 39
    .line 40
    new-instance v4, Lko;

    .line 41
    .line 42
    iget-object v5, v1, Lmn;->Z:Ljava/lang/Object;

    .line 43
    .line 44
    check-cast v5, Lj83;

    .line 45
    .line 46
    invoke-direct {v4, v5, v3}, Lko;-><init>(Ljava/lang/Object;B)V

    .line 47
    .line 48
    .line 49
    iput-boolean v6, v1, Lmn;->X:Z

    .line 50
    .line 51
    invoke-interface {v2, v4, v1}, Lit0;->f(Ljt0;Lq60;)Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    move-result-object v1

    .line 55
    if-ne v1, v0, :cond_2

    .line 56
    .line 57
    move-object v7, v0

    .line 58
    goto :goto_1

    .line 59
    :cond_2
    :goto_0
    sget-object v7, Ln13;->a:Ln13;

    .line 60
    .line 61
    :goto_1
    return-object v7

    .line 62
    :pswitch_0
    sget-object v0, Lq70;->W:Lq70;

    .line 63
    .line 64
    iget-boolean v2, v1, Lmn;->X:Z

    .line 65
    .line 66
    if-eqz v2, :cond_4

    .line 67
    .line 68
    if-ne v2, v6, :cond_3

    .line 69
    .line 70
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 71
    .line 72
    .line 73
    move-object/from16 v2, p1

    .line 74
    .line 75
    goto :goto_2

    .line 76
    :cond_3
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 77
    .line 78
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 79
    .line 80
    .line 81
    goto :goto_4

    .line 82
    :cond_4
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 83
    .line 84
    .line 85
    iget-object v2, v1, Lmn;->Y:Ljava/lang/Object;

    .line 86
    .line 87
    check-cast v2, Ly23;

    .line 88
    .line 89
    iput-boolean v6, v1, Lmn;->X:Z

    .line 90
    .line 91
    invoke-virtual {v2, v1}, Ly23;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 92
    .line 93
    .line 94
    move-result-object v2

    .line 95
    if-ne v2, v0, :cond_5

    .line 96
    .line 97
    move-object v7, v0

    .line 98
    goto :goto_4

    .line 99
    :cond_5
    :goto_2
    check-cast v2, Ljava/lang/Iterable;

    .line 100
    .line 101
    iget-object v0, v1, Lmn;->Z:Ljava/lang/Object;

    .line 102
    .line 103
    check-cast v0, Ljava/util/ArrayList;

    .line 104
    .line 105
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 106
    .line 107
    .line 108
    move-result-object v1

    .line 109
    :goto_3
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 110
    .line 111
    .line 112
    move-result v2

    .line 113
    if-eqz v2, :cond_7

    .line 114
    .line 115
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 116
    .line 117
    .line 118
    move-result-object v2

    .line 119
    add-int/lit8 v3, v5, 0x1

    .line 120
    .line 121
    if-ltz v5, :cond_6

    .line 122
    .line 123
    check-cast v2, Lad0;

    .line 124
    .line 125
    invoke-virtual {v0, v5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 126
    .line 127
    .line 128
    move-result-object v4

    .line 129
    check-cast v4, Lp30;

    .line 130
    .line 131
    invoke-static {v2, v4}, Lpy3;->e(Lad0;Lp30;)V

    .line 132
    .line 133
    .line 134
    move v5, v3

    .line 135
    goto :goto_3

    .line 136
    :cond_6
    invoke-static {}, Lq20;->l()V

    .line 137
    .line 138
    .line 139
    throw v7

    .line 140
    :cond_7
    sget-object v7, Ln13;->a:Ln13;

    .line 141
    .line 142
    :goto_4
    return-object v7

    .line 143
    :pswitch_1
    sget-object v0, Lq70;->W:Lq70;

    .line 144
    .line 145
    iget-boolean v2, v1, Lmn;->X:Z

    .line 146
    .line 147
    if-eqz v2, :cond_9

    .line 148
    .line 149
    if-ne v2, v6, :cond_8

    .line 150
    .line 151
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 152
    .line 153
    .line 154
    move-object/from16 v2, p1

    .line 155
    .line 156
    goto :goto_5

    .line 157
    :cond_8
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 158
    .line 159
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 160
    .line 161
    .line 162
    goto :goto_6

    .line 163
    :cond_9
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 164
    .line 165
    .line 166
    iget-object v2, v1, Lmn;->Y:Ljava/lang/Object;

    .line 167
    .line 168
    check-cast v2, Lkotlin/jvm/functions/Function1;

    .line 169
    .line 170
    iput-boolean v6, v1, Lmn;->X:Z

    .line 171
    .line 172
    invoke-interface {v2, v1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 173
    .line 174
    .line 175
    move-result-object v2

    .line 176
    if-ne v2, v0, :cond_a

    .line 177
    .line 178
    move-object v7, v0

    .line 179
    goto :goto_6

    .line 180
    :cond_a
    :goto_5
    check-cast v2, Lad0;

    .line 181
    .line 182
    iget-object v0, v1, Lmn;->Z:Ljava/lang/Object;

    .line 183
    .line 184
    check-cast v0, Lp30;

    .line 185
    .line 186
    invoke-static {v2, v0}, Lpy3;->e(Lad0;Lp30;)V

    .line 187
    .line 188
    .line 189
    sget-object v7, Ln13;->a:Ln13;

    .line 190
    .line 191
    :goto_6
    return-object v7

    .line 192
    :pswitch_2
    sget-object v0, Lq70;->W:Lq70;

    .line 193
    .line 194
    iget-boolean v2, v1, Lmn;->X:Z

    .line 195
    .line 196
    if-eqz v2, :cond_c

    .line 197
    .line 198
    if-ne v2, v6, :cond_b

    .line 199
    .line 200
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 201
    .line 202
    .line 203
    goto :goto_7

    .line 204
    :cond_b
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 205
    .line 206
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 207
    .line 208
    .line 209
    goto :goto_8

    .line 210
    :cond_c
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 211
    .line 212
    .line 213
    iget-object v2, v1, Lmn;->Y:Ljava/lang/Object;

    .line 214
    .line 215
    iget-object v3, v1, Lmn;->Z:Ljava/lang/Object;

    .line 216
    .line 217
    check-cast v3, Ljt0;

    .line 218
    .line 219
    iput-boolean v6, v1, Lmn;->X:Z

    .line 220
    .line 221
    invoke-interface {v3, v2, v1}, Ljt0;->emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;

    .line 222
    .line 223
    .line 224
    move-result-object v1

    .line 225
    if-ne v1, v0, :cond_d

    .line 226
    .line 227
    move-object v7, v0

    .line 228
    goto :goto_8

    .line 229
    :cond_d
    :goto_7
    sget-object v7, Ln13;->a:Ln13;

    .line 230
    .line 231
    :goto_8
    return-object v7

    .line 232
    :pswitch_3
    iget-object v0, v1, Lmn;->Z:Ljava/lang/Object;

    .line 233
    .line 234
    move-object v2, v0

    .line 235
    check-cast v2, Lz3;

    .line 236
    .line 237
    sget-object v0, Lq70;->W:Lq70;

    .line 238
    .line 239
    iget-boolean v3, v1, Lmn;->X:Z

    .line 240
    .line 241
    if-eqz v3, :cond_f

    .line 242
    .line 243
    if-ne v3, v6, :cond_e

    .line 244
    .line 245
    :try_start_0
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 246
    .line 247
    .line 248
    move-object/from16 v1, p1

    .line 249
    .line 250
    goto :goto_9

    .line 251
    :cond_e
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 252
    .line 253
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 254
    .line 255
    .line 256
    goto :goto_a

    .line 257
    :cond_f
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 258
    .line 259
    .line 260
    :try_start_1
    iget-object v3, v1, Lmn;->Y:Ljava/lang/Object;

    .line 261
    .line 262
    check-cast v3, Lxz2;

    .line 263
    .line 264
    iput-boolean v6, v1, Lmn;->X:Z

    .line 265
    .line 266
    invoke-virtual {v3, v1}, Lxz2;->b(Ls60;)Ljava/lang/Object;

    .line 267
    .line 268
    .line 269
    move-result-object v1

    .line 270
    if-ne v1, v0, :cond_10

    .line 271
    .line 272
    move-object v7, v0

    .line 273
    goto :goto_a

    .line 274
    :cond_10
    :goto_9
    check-cast v1, Ljava/util/Set;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 275
    .line 276
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 277
    .line 278
    .line 279
    sget-object v7, Ln13;->a:Ln13;

    .line 280
    .line 281
    :goto_a
    return-object v7

    .line 282
    :catchall_0
    move-exception v0

    .line 283
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 284
    .line 285
    .line 286
    throw v0

    .line 287
    :pswitch_4
    sget-object v0, Lq70;->W:Lq70;

    .line 288
    .line 289
    iget-boolean v2, v1, Lmn;->X:Z

    .line 290
    .line 291
    if-eqz v2, :cond_12

    .line 292
    .line 293
    if-ne v2, v6, :cond_11

    .line 294
    .line 295
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 296
    .line 297
    .line 298
    move-object/from16 v0, p1

    .line 299
    .line 300
    goto :goto_b

    .line 301
    :cond_11
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 302
    .line 303
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 304
    .line 305
    .line 306
    move-object v0, v7

    .line 307
    goto :goto_b

    .line 308
    :cond_12
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 309
    .line 310
    .line 311
    iget-object v2, v1, Lmn;->Y:Ljava/lang/Object;

    .line 312
    .line 313
    check-cast v2, Lo12;

    .line 314
    .line 315
    iget-object v3, v1, Lmn;->Z:Ljava/lang/Object;

    .line 316
    .line 317
    check-cast v3, Lxz2;

    .line 318
    .line 319
    iput-boolean v6, v1, Lmn;->X:Z

    .line 320
    .line 321
    invoke-virtual {v3, v2, v1}, Lxz2;->a(Lq32;Ls60;)Ljava/lang/Object;

    .line 322
    .line 323
    .line 324
    move-result-object v1

    .line 325
    if-eq v1, v0, :cond_13

    .line 326
    .line 327
    move-object v0, v1

    .line 328
    :cond_13
    :goto_b
    return-object v0

    .line 329
    :pswitch_5
    const-string v0, "StillCaptureRequestControl: Waiting for deferred list from "

    .line 330
    .line 331
    iget-object v2, v1, Lmn;->Z:Ljava/lang/Object;

    .line 332
    .line 333
    check-cast v2, Lzo2;

    .line 334
    .line 335
    const-string v3, "CXCP"

    .line 336
    .line 337
    sget-object v4, Lq70;->W:Lq70;

    .line 338
    .line 339
    iget-boolean v5, v1, Lmn;->X:Z

    .line 340
    .line 341
    if-eqz v5, :cond_15

    .line 342
    .line 343
    if-ne v5, v6, :cond_14

    .line 344
    .line 345
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 346
    .line 347
    .line 348
    move-object/from16 v1, p1

    .line 349
    .line 350
    goto :goto_c

    .line 351
    :cond_14
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 352
    .line 353
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 354
    .line 355
    .line 356
    goto :goto_d

    .line 357
    :cond_15
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 358
    .line 359
    .line 360
    invoke-static {v3}, Lzi3;->f(Ljava/lang/String;)Z

    .line 361
    .line 362
    .line 363
    move-result v5

    .line 364
    if-eqz v5, :cond_16

    .line 365
    .line 366
    new-instance v5, Ljava/lang/StringBuilder;

    .line 367
    .line 368
    invoke-direct {v5, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 369
    .line 370
    .line 371
    invoke-virtual {v5, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 372
    .line 373
    .line 374
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 375
    .line 376
    .line 377
    move-result-object v5

    .line 378
    invoke-static {v3, v5}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 379
    .line 380
    .line 381
    :cond_16
    iget-object v5, v1, Lmn;->Y:Ljava/lang/Object;

    .line 382
    .line 383
    check-cast v5, Ljava/util/List;

    .line 384
    .line 385
    iput-boolean v6, v1, Lmn;->X:Z

    .line 386
    .line 387
    invoke-static {v5, v1}, Llv3;->a(Ljava/util/Collection;Ls60;)Ljava/lang/Object;

    .line 388
    .line 389
    .line 390
    move-result-object v1

    .line 391
    if-ne v1, v4, :cond_17

    .line 392
    .line 393
    move-object v7, v4

    .line 394
    goto :goto_d

    .line 395
    :cond_17
    :goto_c
    move-object v4, v1

    .line 396
    check-cast v4, Ljava/util/List;

    .line 397
    .line 398
    invoke-static {v3}, Lzi3;->f(Ljava/lang/String;)Z

    .line 399
    .line 400
    .line 401
    move-result v4

    .line 402
    if-eqz v4, :cond_18

    .line 403
    .line 404
    new-instance v4, Ljava/lang/StringBuilder;

    .line 405
    .line 406
    invoke-direct {v4, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 407
    .line 408
    .line 409
    invoke-virtual {v4, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 410
    .line 411
    .line 412
    const-string v0, " done"

    .line 413
    .line 414
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 415
    .line 416
    .line 417
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 418
    .line 419
    .line 420
    move-result-object v0

    .line 421
    invoke-static {v3, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 422
    .line 423
    .line 424
    :cond_18
    move-object v7, v1

    .line 425
    :goto_d
    return-object v7

    .line 426
    :pswitch_6
    const-string v2, "type"

    .line 427
    .line 428
    sget-object v0, Lq70;->W:Lq70;

    .line 429
    .line 430
    iget-boolean v3, v1, Lmn;->X:Z

    .line 431
    .line 432
    if-eqz v3, :cond_1a

    .line 433
    .line 434
    if-ne v3, v6, :cond_19

    .line 435
    .line 436
    :try_start_2
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_2
    .catch Ljava/util/concurrent/CancellationException; {:try_start_2 .. :try_end_2} :catch_1
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0

    .line 437
    .line 438
    .line 439
    goto :goto_f

    .line 440
    :cond_19
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 441
    .line 442
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 443
    .line 444
    .line 445
    goto :goto_10

    .line 446
    :cond_1a
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 447
    .line 448
    .line 449
    :try_start_3
    iget-object v3, v1, Lmn;->Y:Ljava/lang/Object;

    .line 450
    .line 451
    check-cast v3, Lkotlin/jvm/functions/Function1;

    .line 452
    .line 453
    iput-boolean v6, v1, Lmn;->X:Z

    .line 454
    .line 455
    invoke-interface {v3, v1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 456
    .line 457
    .line 458
    move-result-object v1
    :try_end_3
    .catch Ljava/util/concurrent/CancellationException; {:try_start_3 .. :try_end_3} :catch_1
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_0

    .line 459
    if-ne v1, v0, :cond_1d

    .line 460
    .line 461
    move-object v7, v0

    .line 462
    goto :goto_10

    .line 463
    :catch_0
    move-exception v0

    .line 464
    instance-of v3, v0, Lpp2;

    .line 465
    .line 466
    if-eqz v3, :cond_1c

    .line 467
    .line 468
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 469
    .line 470
    .line 471
    move-result-object v7

    .line 472
    instance-of v3, v0, Lop2;

    .line 473
    .line 474
    if-eqz v3, :cond_1b

    .line 475
    .line 476
    const-string v3, "SqliteException"

    .line 477
    .line 478
    invoke-interface {v7, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 479
    .line 480
    .line 481
    goto :goto_e

    .line 482
    :cond_1b
    const-string v3, "OtherException"

    .line 483
    .line 484
    invoke-interface {v7, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 485
    .line 486
    .line 487
    :cond_1c
    :goto_e
    iget-object v1, v1, Lmn;->Z:Ljava/lang/Object;

    .line 488
    .line 489
    check-cast v1, Lcom/facebook/react/bridge/Promise;

    .line 490
    .line 491
    const-string v2, "AsyncStorageError"

    .line 492
    .line 493
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 494
    .line 495
    .line 496
    move-result-object v3

    .line 497
    invoke-interface {v1, v2, v3, v0, v7}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;Lcom/facebook/react/bridge/WritableMap;)V

    .line 498
    .line 499
    .line 500
    :cond_1d
    :goto_f
    sget-object v7, Ln13;->a:Ln13;

    .line 501
    .line 502
    :goto_10
    return-object v7

    .line 503
    :catch_1
    move-exception v0

    .line 504
    throw v0

    .line 505
    :pswitch_7
    iget-object v0, v1, Lmn;->Z:Ljava/lang/Object;

    .line 506
    .line 507
    move-object v2, v0

    .line 508
    check-cast v2, Lcom/margelo/nitro/core/Promise;

    .line 509
    .line 510
    sget-object v0, Lq70;->W:Lq70;

    .line 511
    .line 512
    iget-boolean v3, v1, Lmn;->X:Z

    .line 513
    .line 514
    if-eqz v3, :cond_1f

    .line 515
    .line 516
    if-ne v3, v6, :cond_1e

    .line 517
    .line 518
    :try_start_4
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 519
    .line 520
    .line 521
    move-object/from16 v1, p1

    .line 522
    .line 523
    goto :goto_11

    .line 524
    :cond_1e
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 525
    .line 526
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 527
    .line 528
    .line 529
    goto :goto_13

    .line 530
    :cond_1f
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 531
    .line 532
    .line 533
    :try_start_5
    iget-object v3, v1, Lmn;->Y:Ljava/lang/Object;

    .line 534
    .line 535
    check-cast v3, Lkotlin/jvm/functions/Function1;

    .line 536
    .line 537
    iput-boolean v6, v1, Lmn;->X:Z

    .line 538
    .line 539
    invoke-interface {v3, v1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 540
    .line 541
    .line 542
    move-result-object v1

    .line 543
    if-ne v1, v0, :cond_20

    .line 544
    .line 545
    move-object v7, v0

    .line 546
    goto :goto_13

    .line 547
    :cond_20
    :goto_11
    invoke-virtual {v2, v1}, Lcom/margelo/nitro/core/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 548
    .line 549
    .line 550
    goto :goto_12

    .line 551
    :catchall_1
    move-exception v0

    .line 552
    invoke-virtual {v2, v0}, Lcom/margelo/nitro/core/Promise;->reject(Ljava/lang/Throwable;)V

    .line 553
    .line 554
    .line 555
    :goto_12
    sget-object v7, Ln13;->a:Ln13;

    .line 556
    .line 557
    :goto_13
    return-object v7

    .line 558
    :pswitch_8
    sget-object v0, Lq70;->W:Lq70;

    .line 559
    .line 560
    iget-boolean v2, v1, Lmn;->X:Z

    .line 561
    .line 562
    if-eqz v2, :cond_22

    .line 563
    .line 564
    if-ne v2, v6, :cond_21

    .line 565
    .line 566
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 567
    .line 568
    .line 569
    move-object/from16 v0, p1

    .line 570
    .line 571
    goto :goto_14

    .line 572
    :cond_21
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 573
    .line 574
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 575
    .line 576
    .line 577
    move-object v0, v7

    .line 578
    goto :goto_14

    .line 579
    :cond_22
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 580
    .line 581
    .line 582
    iget-object v2, v1, Lmn;->Y:Ljava/lang/Object;

    .line 583
    .line 584
    check-cast v2, Lkotlin/jvm/functions/Function2;

    .line 585
    .line 586
    iget-object v3, v1, Lmn;->Z:Ljava/lang/Object;

    .line 587
    .line 588
    check-cast v3, Lr12;

    .line 589
    .line 590
    iput-boolean v6, v1, Lmn;->X:Z

    .line 591
    .line 592
    invoke-interface {v2, v3, v1}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 593
    .line 594
    .line 595
    move-result-object v1

    .line 596
    if-eq v1, v0, :cond_23

    .line 597
    .line 598
    move-object v0, v1

    .line 599
    :cond_23
    :goto_14
    return-object v0

    .line 600
    :pswitch_9
    sget-object v0, Lq70;->W:Lq70;

    .line 601
    .line 602
    iget-boolean v2, v1, Lmn;->X:Z

    .line 603
    .line 604
    if-eqz v2, :cond_25

    .line 605
    .line 606
    if-ne v2, v6, :cond_24

    .line 607
    .line 608
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 609
    .line 610
    .line 611
    move-object/from16 v2, p1

    .line 612
    .line 613
    goto :goto_15

    .line 614
    :cond_24
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 615
    .line 616
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 617
    .line 618
    .line 619
    goto/16 :goto_19

    .line 620
    .line 621
    :cond_25
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 622
    .line 623
    .line 624
    iget-object v2, v1, Lmn;->Y:Ljava/lang/Object;

    .line 625
    .line 626
    check-cast v2, Lag3;

    .line 627
    .line 628
    iget-object v2, v2, Lag3;->Y:Ljava/lang/Object;

    .line 629
    .line 630
    check-cast v2, Lyt;

    .line 631
    .line 632
    iget-object v3, v1, Lmn;->Z:Ljava/lang/Object;

    .line 633
    .line 634
    check-cast v3, Lx11;

    .line 635
    .line 636
    iget-object v3, v3, Lx11;->a:Ljs;

    .line 637
    .line 638
    iput-boolean v6, v1, Lmn;->X:Z

    .line 639
    .line 640
    iget-object v8, v2, Lyt;->c:Ljava/lang/Object;

    .line 641
    .line 642
    monitor-enter v8

    .line 643
    :try_start_6
    iget-boolean v9, v2, Lyt;->d:Z

    .line 644
    .line 645
    if-nez v9, :cond_2e

    .line 646
    .line 647
    iget-object v2, v2, Lyt;->a:Lh90;

    .line 648
    .line 649
    iget-object v2, v2, Lh90;->x:Ld72;

    .line 650
    .line 651
    invoke-interface {v2}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 652
    .line 653
    .line 654
    move-result-object v2

    .line 655
    check-cast v2, Lhq;

    .line 656
    .line 657
    iget-object v2, v2, Lhq;->d:Lkn;
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_2

    .line 658
    .line 659
    monitor-exit v8

    .line 660
    if-eqz v2, :cond_2d

    .line 661
    .line 662
    invoke-virtual {v2, v3, v1}, Lkn;->a(Ljs;Ls60;)Ljava/lang/Object;

    .line 663
    .line 664
    .line 665
    move-result-object v2

    .line 666
    if-ne v2, v0, :cond_26

    .line 667
    .line 668
    move-object v7, v0

    .line 669
    goto/16 :goto_19

    .line 670
    .line 671
    :cond_26
    :goto_15
    iget-object v0, v1, Lmn;->Z:Ljava/lang/Object;

    .line 672
    .line 673
    check-cast v0, Lx11;

    .line 674
    .line 675
    check-cast v2, Lc50;

    .line 676
    .line 677
    iget v1, v2, Lc50;->a:I

    .line 678
    .line 679
    const-string v3, "CXCP"

    .line 680
    .line 681
    invoke-static {v3}, Lzi3;->f(Ljava/lang/String;)Z

    .line 682
    .line 683
    .line 684
    move-result v3

    .line 685
    if-eqz v3, :cond_2b

    .line 686
    .line 687
    const-string v3, "CXCP"

    .line 688
    .line 689
    iget-object v7, v0, Lx11;->a:Ljs;

    .line 690
    .line 691
    iget-object v7, v7, Ljs;->b:Ljava/util/List;

    .line 692
    .line 693
    new-instance v8, Ljava/util/ArrayList;

    .line 694
    .line 695
    const/16 v9, 0xa

    .line 696
    .line 697
    invoke-static {v7, v9}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 698
    .line 699
    .line 700
    move-result v10

    .line 701
    invoke-direct {v8, v10}, Ljava/util/ArrayList;-><init>(I)V

    .line 702
    .line 703
    .line 704
    invoke-interface {v7}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 705
    .line 706
    .line 707
    move-result-object v7

    .line 708
    :goto_16
    invoke-interface {v7}, Ljava/util/Iterator;->hasNext()Z

    .line 709
    .line 710
    .line 711
    move-result v10

    .line 712
    if-eqz v10, :cond_28

    .line 713
    .line 714
    invoke-interface {v7}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 715
    .line 716
    .line 717
    move-result-object v10

    .line 718
    check-cast v10, Lwv;

    .line 719
    .line 720
    iget-object v10, v10, Lwv;->a:Ljava/util/List;

    .line 721
    .line 722
    new-instance v11, Ljava/util/ArrayList;

    .line 723
    .line 724
    invoke-static {v10, v9}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 725
    .line 726
    .line 727
    move-result v12

    .line 728
    invoke-direct {v11, v12}, Ljava/util/ArrayList;-><init>(I)V

    .line 729
    .line 730
    .line 731
    invoke-interface {v10}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 732
    .line 733
    .line 734
    move-result-object v10

    .line 735
    :goto_17
    invoke-interface {v10}, Ljava/util/Iterator;->hasNext()Z

    .line 736
    .line 737
    .line 738
    move-result v12

    .line 739
    if-eqz v12, :cond_27

    .line 740
    .line 741
    invoke-interface {v10}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 742
    .line 743
    .line 744
    move-result-object v12

    .line 745
    check-cast v12, Lw02;

    .line 746
    .line 747
    iget-object v13, v12, Lw02;->a:Landroid/util/Size;

    .line 748
    .line 749
    iget v14, v12, Lw02;->b:I

    .line 750
    .line 751
    invoke-static {v14}, Lwp2;->a(I)Ljava/lang/String;

    .line 752
    .line 753
    .line 754
    move-result-object v14

    .line 755
    iget-object v12, v12, Lw02;->f:Lx02;

    .line 756
    .line 757
    new-instance v15, Ljava/lang/StringBuilder;

    .line 758
    .line 759
    const-string v9, "size="

    .line 760
    .line 761
    invoke-direct {v15, v9}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 762
    .line 763
    .line 764
    invoke-virtual {v15, v13}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 765
    .line 766
    .line 767
    const-string v9, ", format="

    .line 768
    .line 769
    invoke-virtual {v15, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 770
    .line 771
    .line 772
    invoke-virtual {v15, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 773
    .line 774
    .line 775
    const-string v9, ", dynamicRangeProfile"

    .line 776
    .line 777
    invoke-virtual {v15, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 778
    .line 779
    .line 780
    invoke-virtual {v15, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 781
    .line 782
    .line 783
    invoke-virtual {v15}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 784
    .line 785
    .line 786
    move-result-object v9

    .line 787
    invoke-virtual {v11, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 788
    .line 789
    .line 790
    goto :goto_17

    .line 791
    :cond_27
    invoke-virtual {v8, v11}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 792
    .line 793
    .line 794
    const/16 v9, 0xa

    .line 795
    .line 796
    goto :goto_16

    .line 797
    :cond_28
    if-ne v1, v6, :cond_29

    .line 798
    .line 799
    const-string v1, "SUPPORTED"

    .line 800
    .line 801
    goto :goto_18

    .line 802
    :cond_29
    if-ne v1, v4, :cond_2a

    .line 803
    .line 804
    const-string v1, "UNSUPPORTED"

    .line 805
    .line 806
    goto :goto_18

    .line 807
    :cond_2a
    const-string v1, "UNKNOWN"

    .line 808
    .line 809
    :goto_18
    iget-object v0, v0, Lx11;->a:Ljs;

    .line 810
    .line 811
    iget-object v0, v0, Ljs;->g:Ljava/util/Map;

    .line 812
    .line 813
    new-instance v4, Ljava/lang/StringBuilder;

    .line 814
    .line 815
    const-string v7, "FeatureCombinationQueryImpl#isSupported: result = "

    .line 816
    .line 817
    invoke-direct {v4, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 818
    .line 819
    .line 820
    invoke-virtual {v4, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 821
    .line 822
    .line 823
    const-string v1, " for sessionParameters = "

    .line 824
    .line 825
    invoke-virtual {v4, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 826
    .line 827
    .line 828
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 829
    .line 830
    .line 831
    const-string v0, " and streams = "

    .line 832
    .line 833
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 834
    .line 835
    .line 836
    invoke-virtual {v4, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 837
    .line 838
    .line 839
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 840
    .line 841
    .line 842
    move-result-object v0

    .line 843
    invoke-static {v3, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 844
    .line 845
    .line 846
    :cond_2b
    iget v0, v2, Lc50;->a:I

    .line 847
    .line 848
    if-ne v0, v6, :cond_2c

    .line 849
    .line 850
    move v5, v6

    .line 851
    :cond_2c
    invoke-static {v5}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 852
    .line 853
    .line 854
    move-result-object v7

    .line 855
    goto :goto_19

    .line 856
    :cond_2d
    const-string v0, "Required value was null."

    .line 857
    .line 858
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 859
    .line 860
    .line 861
    :goto_19
    return-object v7

    .line 862
    :cond_2e
    :try_start_7
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 863
    .line 864
    const-string v1, "Check failed."

    .line 865
    .line 866
    invoke-direct {v0, v1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 867
    .line 868
    .line 869
    throw v0
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_2

    .line 870
    :catchall_2
    move-exception v0

    .line 871
    monitor-exit v8

    .line 872
    throw v0

    .line 873
    :pswitch_a
    sget-object v0, Lq70;->W:Lq70;

    .line 874
    .line 875
    iget-boolean v2, v1, Lmn;->X:Z

    .line 876
    .line 877
    if-eqz v2, :cond_30

    .line 878
    .line 879
    if-ne v2, v6, :cond_2f

    .line 880
    .line 881
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 882
    .line 883
    .line 884
    move-object/from16 v0, p1

    .line 885
    .line 886
    goto :goto_1a

    .line 887
    :cond_2f
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 888
    .line 889
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 890
    .line 891
    .line 892
    move-object v0, v7

    .line 893
    goto :goto_1a

    .line 894
    :cond_30
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 895
    .line 896
    .line 897
    iget-object v2, v1, Lmn;->Y:Ljava/lang/Object;

    .line 898
    .line 899
    check-cast v2, Lnd0;

    .line 900
    .line 901
    invoke-virtual {v2}, Lnd0;->m()Le33;

    .line 902
    .line 903
    .line 904
    move-result-object v2

    .line 905
    iget-object v3, v1, Lmn;->Z:Ljava/lang/Object;

    .line 906
    .line 907
    check-cast v3, Ljava/util/List;

    .line 908
    .line 909
    invoke-virtual {v2, v3}, Le33;->h(Ljava/util/List;)Lad0;

    .line 910
    .line 911
    .line 912
    move-result-object v2

    .line 913
    iput-boolean v6, v1, Lmn;->X:Z

    .line 914
    .line 915
    check-cast v2, Lp30;

    .line 916
    .line 917
    invoke-virtual {v2, v1}, Loh1;->m(Lq60;)Ljava/lang/Object;

    .line 918
    .line 919
    .line 920
    move-result-object v1

    .line 921
    if-eq v1, v0, :cond_31

    .line 922
    .line 923
    move-object v0, v1

    .line 924
    :cond_31
    :goto_1a
    return-object v0

    .line 925
    :pswitch_b
    sget-object v0, Lq70;->W:Lq70;

    .line 926
    .line 927
    iget-boolean v2, v1, Lmn;->X:Z

    .line 928
    .line 929
    if-eqz v2, :cond_33

    .line 930
    .line 931
    if-ne v2, v6, :cond_32

    .line 932
    .line 933
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 934
    .line 935
    .line 936
    goto :goto_1b

    .line 937
    :cond_32
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 938
    .line 939
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 940
    .line 941
    .line 942
    goto :goto_1c

    .line 943
    :cond_33
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 944
    .line 945
    .line 946
    iget-object v2, v1, Lmn;->Y:Ljava/lang/Object;

    .line 947
    .line 948
    check-cast v2, Lvr1;

    .line 949
    .line 950
    iget-object v3, v1, Lmn;->Z:Ljava/lang/Object;

    .line 951
    .line 952
    check-cast v3, Lma0;

    .line 953
    .line 954
    iput-boolean v6, v1, Lmn;->X:Z

    .line 955
    .line 956
    invoke-virtual {v3, v2, v1}, Lma0;->d(Lvr1;Ls60;)Ljava/lang/Object;

    .line 957
    .line 958
    .line 959
    move-result-object v1

    .line 960
    if-ne v1, v0, :cond_34

    .line 961
    .line 962
    move-object v7, v0

    .line 963
    goto :goto_1c

    .line 964
    :cond_34
    :goto_1b
    sget-object v7, Ln13;->a:Ln13;

    .line 965
    .line 966
    :goto_1c
    return-object v7

    .line 967
    :pswitch_c
    sget-object v0, Lq70;->W:Lq70;

    .line 968
    .line 969
    iget-boolean v2, v1, Lmn;->X:Z

    .line 970
    .line 971
    if-eqz v2, :cond_36

    .line 972
    .line 973
    if-ne v2, v6, :cond_35

    .line 974
    .line 975
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 976
    .line 977
    .line 978
    move-object/from16 v0, p1

    .line 979
    .line 980
    goto :goto_1d

    .line 981
    :cond_35
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 982
    .line 983
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 984
    .line 985
    .line 986
    move-object v0, v7

    .line 987
    goto :goto_1d

    .line 988
    :cond_36
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 989
    .line 990
    .line 991
    iget-object v2, v1, Lmn;->Y:Ljava/lang/Object;

    .line 992
    .line 993
    check-cast v2, Lkotlin/jvm/functions/Function2;

    .line 994
    .line 995
    iget-object v3, v1, Lmn;->Z:Ljava/lang/Object;

    .line 996
    .line 997
    check-cast v3, Ll90;

    .line 998
    .line 999
    iget-object v3, v3, Ll90;->b:Ljava/lang/Object;

    .line 1000
    .line 1001
    iput-boolean v6, v1, Lmn;->X:Z

    .line 1002
    .line 1003
    invoke-interface {v2, v3, v1}, Lkotlin/jvm/functions/Function2;->invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 1004
    .line 1005
    .line 1006
    move-result-object v1

    .line 1007
    if-eq v1, v0, :cond_37

    .line 1008
    .line 1009
    move-object v0, v1

    .line 1010
    :cond_37
    :goto_1d
    return-object v0

    .line 1011
    :pswitch_d
    sget-object v0, Lq70;->W:Lq70;

    .line 1012
    .line 1013
    iget-boolean v2, v1, Lmn;->X:Z

    .line 1014
    .line 1015
    if-eqz v2, :cond_39

    .line 1016
    .line 1017
    if-ne v2, v6, :cond_38

    .line 1018
    .line 1019
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 1020
    .line 1021
    .line 1022
    goto :goto_1e

    .line 1023
    :cond_38
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 1024
    .line 1025
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 1026
    .line 1027
    .line 1028
    goto :goto_1f

    .line 1029
    :cond_39
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 1030
    .line 1031
    .line 1032
    iget-object v2, v1, Lmn;->Y:Ljava/lang/Object;

    .line 1033
    .line 1034
    check-cast v2, Lv90;

    .line 1035
    .line 1036
    sget-object v3, Lqg1;->b:Lhw1;

    .line 1037
    .line 1038
    iget-object v4, v1, Lmn;->Z:Ljava/lang/Object;

    .line 1039
    .line 1040
    check-cast v4, Ljava/util/List;

    .line 1041
    .line 1042
    iput-boolean v6, v1, Lmn;->X:Z

    .line 1043
    .line 1044
    invoke-virtual {v3, v4, v2, v1}, Lhw1;->j(Ljava/util/List;Lv90;Ls60;)Ljava/lang/Object;

    .line 1045
    .line 1046
    .line 1047
    move-result-object v1

    .line 1048
    if-ne v1, v0, :cond_3a

    .line 1049
    .line 1050
    move-object v7, v0

    .line 1051
    goto :goto_1f

    .line 1052
    :cond_3a
    :goto_1e
    sget-object v7, Ln13;->a:Ln13;

    .line 1053
    .line 1054
    :goto_1f
    return-object v7

    .line 1055
    :pswitch_e
    sget-object v0, Lq70;->W:Lq70;

    .line 1056
    .line 1057
    iget-boolean v2, v1, Lmn;->X:Z

    .line 1058
    .line 1059
    if-eqz v2, :cond_3c

    .line 1060
    .line 1061
    if-ne v2, v6, :cond_3b

    .line 1062
    .line 1063
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 1064
    .line 1065
    .line 1066
    move-object/from16 v0, p1

    .line 1067
    .line 1068
    goto :goto_20

    .line 1069
    :cond_3b
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 1070
    .line 1071
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 1072
    .line 1073
    .line 1074
    move-object v0, v7

    .line 1075
    goto :goto_20

    .line 1076
    :cond_3c
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 1077
    .line 1078
    .line 1079
    iget-object v2, v1, Lmn;->Y:Ljava/lang/Object;

    .line 1080
    .line 1081
    check-cast v2, Lwf2;

    .line 1082
    .line 1083
    new-instance v3, Lp80;

    .line 1084
    .line 1085
    iget-object v4, v1, Lmn;->Z:Ljava/lang/Object;

    .line 1086
    .line 1087
    check-cast v4, Lkotlin/jvm/functions/Function1;

    .line 1088
    .line 1089
    invoke-direct {v3, v2, v7, v4, v6}, Lp80;-><init>(Lwf2;Lq60;Lkotlin/jvm/functions/Function1;B)V

    .line 1090
    .line 1091
    .line 1092
    iput-boolean v6, v1, Lmn;->X:Z

    .line 1093
    .line 1094
    invoke-virtual {v2, v5, v3, v1}, Lwf2;->k(ZLkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 1095
    .line 1096
    .line 1097
    move-result-object v1

    .line 1098
    if-eq v1, v0, :cond_3d

    .line 1099
    .line 1100
    move-object v0, v1

    .line 1101
    :cond_3d
    :goto_20
    return-object v0

    .line 1102
    :pswitch_f
    sget-object v0, Lq70;->W:Lq70;

    .line 1103
    .line 1104
    iget-boolean v2, v1, Lmn;->X:Z

    .line 1105
    .line 1106
    if-eqz v2, :cond_3f

    .line 1107
    .line 1108
    if-ne v2, v6, :cond_3e

    .line 1109
    .line 1110
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 1111
    .line 1112
    .line 1113
    goto :goto_21

    .line 1114
    :cond_3e
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 1115
    .line 1116
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 1117
    .line 1118
    .line 1119
    goto :goto_22

    .line 1120
    :cond_3f
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 1121
    .line 1122
    .line 1123
    iget-object v2, v1, Lmn;->Y:Ljava/lang/Object;

    .line 1124
    .line 1125
    check-cast v2, Ljt0;

    .line 1126
    .line 1127
    iget-object v3, v1, Lmn;->Z:Ljava/lang/Object;

    .line 1128
    .line 1129
    check-cast v3, Lc00;

    .line 1130
    .line 1131
    iput-boolean v6, v1, Lmn;->X:Z

    .line 1132
    .line 1133
    invoke-virtual {v3, v2, v1}, Lc00;->d(Ljt0;Lq60;)Ljava/lang/Object;

    .line 1134
    .line 1135
    .line 1136
    move-result-object v1

    .line 1137
    if-ne v1, v0, :cond_40

    .line 1138
    .line 1139
    move-object v7, v0

    .line 1140
    goto :goto_22

    .line 1141
    :cond_40
    :goto_21
    sget-object v7, Ln13;->a:Ln13;

    .line 1142
    .line 1143
    :goto_22
    return-object v7

    .line 1144
    :pswitch_10
    sget-object v0, Lq70;->W:Lq70;

    .line 1145
    .line 1146
    iget-boolean v2, v1, Lmn;->X:Z

    .line 1147
    .line 1148
    if-eqz v2, :cond_42

    .line 1149
    .line 1150
    if-ne v2, v6, :cond_41

    .line 1151
    .line 1152
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 1153
    .line 1154
    .line 1155
    goto :goto_23

    .line 1156
    :cond_41
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 1157
    .line 1158
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 1159
    .line 1160
    .line 1161
    goto :goto_24

    .line 1162
    :cond_42
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 1163
    .line 1164
    .line 1165
    iget-object v2, v1, Lmn;->Y:Ljava/lang/Object;

    .line 1166
    .line 1167
    check-cast v2, Lj62;

    .line 1168
    .line 1169
    iget-object v3, v1, Lmn;->Z:Ljava/lang/Object;

    .line 1170
    .line 1171
    check-cast v3, Lb00;

    .line 1172
    .line 1173
    iput-boolean v6, v1, Lmn;->X:Z

    .line 1174
    .line 1175
    invoke-virtual {v3, v2, v1}, Lb00;->a(Lj62;Lq60;)Ljava/lang/Object;

    .line 1176
    .line 1177
    .line 1178
    move-result-object v1

    .line 1179
    if-ne v1, v0, :cond_43

    .line 1180
    .line 1181
    move-object v7, v0

    .line 1182
    goto :goto_24

    .line 1183
    :cond_43
    :goto_23
    sget-object v7, Ln13;->a:Ln13;

    .line 1184
    .line 1185
    :goto_24
    return-object v7

    .line 1186
    :pswitch_11
    iget-object v0, v1, Lmn;->Y:Ljava/lang/Object;

    .line 1187
    .line 1188
    check-cast v0, Lef2;

    .line 1189
    .line 1190
    sget-object v2, Lq70;->W:Lq70;

    .line 1191
    .line 1192
    iget-boolean v3, v1, Lmn;->X:Z

    .line 1193
    .line 1194
    if-eqz v3, :cond_45

    .line 1195
    .line 1196
    if-ne v3, v6, :cond_44

    .line 1197
    .line 1198
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 1199
    .line 1200
    .line 1201
    goto :goto_25

    .line 1202
    :cond_44
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 1203
    .line 1204
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 1205
    .line 1206
    .line 1207
    goto :goto_26

    .line 1208
    :cond_45
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 1209
    .line 1210
    .line 1211
    iget-object v3, v0, Lef2;->Y:Lp30;

    .line 1212
    .line 1213
    iput-boolean v6, v1, Lmn;->X:Z

    .line 1214
    .line 1215
    invoke-virtual {v3, v1}, Loh1;->p(Lq60;)Ljava/lang/Object;

    .line 1216
    .line 1217
    .line 1218
    move-result-object v3

    .line 1219
    if-ne v3, v2, :cond_46

    .line 1220
    .line 1221
    move-object v7, v2

    .line 1222
    goto :goto_26

    .line 1223
    :cond_46
    :goto_25
    iget-object v1, v1, Lmn;->Z:Ljava/lang/Object;

    .line 1224
    .line 1225
    check-cast v1, Luy;

    .line 1226
    .line 1227
    iget-object v1, v1, Luy;->f:Lm30;

    .line 1228
    .line 1229
    invoke-virtual {v1, v0}, Lm30;->b(Lfd2;)V

    .line 1230
    .line 1231
    .line 1232
    sget-object v7, Ln13;->a:Ln13;

    .line 1233
    .line 1234
    :goto_26
    return-object v7

    .line 1235
    :pswitch_12
    sget-object v0, Lq70;->W:Lq70;

    .line 1236
    .line 1237
    iget-boolean v2, v1, Lmn;->X:Z

    .line 1238
    .line 1239
    if-eqz v2, :cond_48

    .line 1240
    .line 1241
    if-ne v2, v6, :cond_47

    .line 1242
    .line 1243
    iget-object v2, v1, Lmn;->Y:Ljava/lang/Object;

    .line 1244
    .line 1245
    check-cast v2, Lgl;

    .line 1246
    .line 1247
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 1248
    .line 1249
    .line 1250
    move-object/from16 v3, p1

    .line 1251
    .line 1252
    goto :goto_28

    .line 1253
    :cond_47
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 1254
    .line 1255
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 1256
    .line 1257
    .line 1258
    goto/16 :goto_30

    .line 1259
    .line 1260
    :cond_48
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 1261
    .line 1262
    .line 1263
    iget-object v2, v1, Lmn;->Z:Ljava/lang/Object;

    .line 1264
    .line 1265
    check-cast v2, Lgu;

    .line 1266
    .line 1267
    iget-object v2, v2, Lgu;->d:Lkl;

    .line 1268
    .line 1269
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1270
    .line 1271
    .line 1272
    new-instance v3, Lgl;

    .line 1273
    .line 1274
    invoke-direct {v3, v2}, Lgl;-><init>(Lkl;)V

    .line 1275
    .line 1276
    .line 1277
    move-object v2, v3

    .line 1278
    :goto_27
    iput-object v2, v1, Lmn;->Y:Ljava/lang/Object;

    .line 1279
    .line 1280
    iput-boolean v6, v1, Lmn;->X:Z

    .line 1281
    .line 1282
    invoke-virtual {v2, v1}, Lgl;->b(Ls60;)Ljava/lang/Object;

    .line 1283
    .line 1284
    .line 1285
    move-result-object v3

    .line 1286
    if-ne v3, v0, :cond_49

    .line 1287
    .line 1288
    move-object v7, v0

    .line 1289
    goto/16 :goto_30

    .line 1290
    .line 1291
    :cond_49
    :goto_28
    check-cast v3, Ljava/lang/Boolean;

    .line 1292
    .line 1293
    invoke-virtual {v3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 1294
    .line 1295
    .line 1296
    move-result v3

    .line 1297
    if-eqz v3, :cond_5a

    .line 1298
    .line 1299
    invoke-virtual {v2}, Lgl;->c()Ljava/lang/Object;

    .line 1300
    .line 1301
    .line 1302
    iget-object v3, v1, Lmn;->Z:Ljava/lang/Object;

    .line 1303
    .line 1304
    check-cast v3, Lgu;

    .line 1305
    .line 1306
    iget-object v3, v3, Lgu;->c:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 1307
    .line 1308
    invoke-virtual {v3}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 1309
    .line 1310
    .line 1311
    move-result-object v3

    .line 1312
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1313
    .line 1314
    .line 1315
    :cond_4a
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 1316
    .line 1317
    .line 1318
    move-result v8

    .line 1319
    if-eqz v8, :cond_4d

    .line 1320
    .line 1321
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 1322
    .line 1323
    .line 1324
    move-result-object v8

    .line 1325
    check-cast v8, Lqx0;

    .line 1326
    .line 1327
    iget-object v9, v8, Lqx0;->X:Lnx0;

    .line 1328
    .line 1329
    invoke-virtual {v9}, Lnx0;->d()Ljava/util/ArrayList;

    .line 1330
    .line 1331
    .line 1332
    move-result-object v9

    .line 1333
    iget-object v8, v8, Lqx0;->b0:Lxo1;

    .line 1334
    .line 1335
    invoke-virtual {v8}, Lxo1;->entrySet()Ljava/util/Set;

    .line 1336
    .line 1337
    .line 1338
    move-result-object v8

    .line 1339
    check-cast v8, Lyo1;

    .line 1340
    .line 1341
    invoke-virtual {v8}, Lyo1;->iterator()Ljava/util/Iterator;

    .line 1342
    .line 1343
    .line 1344
    move-result-object v8

    .line 1345
    move-object v10, v8

    .line 1346
    check-cast v10, Lwo1;

    .line 1347
    .line 1348
    invoke-virtual {v10}, Lwo1;->hasNext()Z

    .line 1349
    .line 1350
    .line 1351
    move-result v10

    .line 1352
    if-eqz v10, :cond_4a

    .line 1353
    .line 1354
    check-cast v8, Luo1;

    .line 1355
    .line 1356
    invoke-virtual {v8}, Luo1;->next()Ljava/lang/Object;

    .line 1357
    .line 1358
    .line 1359
    move-result-object v0

    .line 1360
    check-cast v0, Ljava/util/Map$Entry;

    .line 1361
    .line 1362
    invoke-interface {v0}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 1363
    .line 1364
    .line 1365
    move-result-object v1

    .line 1366
    check-cast v1, Lbq2;

    .line 1367
    .line 1368
    iget v2, v1, Lbq2;->a:I

    .line 1369
    .line 1370
    invoke-interface {v0}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 1371
    .line 1372
    .line 1373
    move-result-object v0

    .line 1374
    check-cast v0, Lfd1;

    .line 1375
    .line 1376
    invoke-virtual {v9}, Ljava/util/ArrayList;->isEmpty()Z

    .line 1377
    .line 1378
    .line 1379
    move-result v2

    .line 1380
    if-nez v2, :cond_4c

    .line 1381
    .line 1382
    invoke-virtual {v9}, Ljava/util/ArrayList;->size()I

    .line 1383
    .line 1384
    .line 1385
    move-result v2

    .line 1386
    move v3, v5

    .line 1387
    :cond_4b
    if-ge v3, v2, :cond_4c

    .line 1388
    .line 1389
    invoke-virtual {v9, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1390
    .line 1391
    .line 1392
    move-result-object v4

    .line 1393
    add-int/lit8 v3, v3, 0x1

    .line 1394
    .line 1395
    check-cast v4, Lhd2;

    .line 1396
    .line 1397
    iget-object v4, v4, Lhd2;->a:Ljava/util/List;

    .line 1398
    .line 1399
    invoke-interface {v4, v1}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 1400
    .line 1401
    .line 1402
    move-result v4

    .line 1403
    if-eqz v4, :cond_4b

    .line 1404
    .line 1405
    add-int/lit8 v5, v5, 0x1

    .line 1406
    .line 1407
    if-gez v5, :cond_4b

    .line 1408
    .line 1409
    invoke-static {}, Lq20;->k()V

    .line 1410
    .line 1411
    .line 1412
    throw v7

    .line 1413
    :cond_4c
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1414
    .line 1415
    .line 1416
    throw v7

    .line 1417
    :cond_4d
    iget-object v3, v1, Lmn;->Z:Ljava/lang/Object;

    .line 1418
    .line 1419
    check-cast v3, Lgu;

    .line 1420
    .line 1421
    iget-object v3, v3, Lgu;->c:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 1422
    .line 1423
    invoke-virtual {v3}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 1424
    .line 1425
    .line 1426
    move-result-object v3

    .line 1427
    const-wide/16 v10, 0x0

    .line 1428
    .line 1429
    :goto_29
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 1430
    .line 1431
    .line 1432
    move-result v12

    .line 1433
    if-eqz v12, :cond_55

    .line 1434
    .line 1435
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 1436
    .line 1437
    .line 1438
    move-result-object v12

    .line 1439
    check-cast v12, Lqx0;

    .line 1440
    .line 1441
    iget-object v13, v12, Lqx0;->X:Lnx0;

    .line 1442
    .line 1443
    invoke-virtual {v13}, Lnx0;->d()Ljava/util/ArrayList;

    .line 1444
    .line 1445
    .line 1446
    move-result-object v13

    .line 1447
    invoke-virtual {v13}, Ljava/util/ArrayList;->size()I

    .line 1448
    .line 1449
    .line 1450
    move-result v14

    .line 1451
    const-wide/16 v15, 0x0

    .line 1452
    .line 1453
    :cond_4e
    if-ge v5, v14, :cond_52

    .line 1454
    .line 1455
    invoke-virtual {v13, v5}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 1456
    .line 1457
    .line 1458
    move-result-object v17

    .line 1459
    add-int/lit8 v5, v5, 0x1

    .line 1460
    .line 1461
    move-object/from16 v8, v17

    .line 1462
    .line 1463
    check-cast v8, Lhd2;

    .line 1464
    .line 1465
    iget-object v8, v8, Lhd2;->a:Ljava/util/List;

    .line 1466
    .line 1467
    invoke-interface {v8}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 1468
    .line 1469
    .line 1470
    move-result-object v8

    .line 1471
    :cond_4f
    :goto_2a
    invoke-interface {v8}, Ljava/util/Iterator;->hasNext()Z

    .line 1472
    .line 1473
    .line 1474
    move-result v9

    .line 1475
    if-eqz v9, :cond_4e

    .line 1476
    .line 1477
    invoke-interface {v8}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 1478
    .line 1479
    .line 1480
    move-result-object v9

    .line 1481
    check-cast v9, Lbq2;

    .line 1482
    .line 1483
    iget v7, v9, Lbq2;->a:I

    .line 1484
    .line 1485
    iget-object v6, v12, Lqx0;->W:Laq2;

    .line 1486
    .line 1487
    invoke-virtual {v6, v7}, Laq2;->d(I)Lxv;

    .line 1488
    .line 1489
    .line 1490
    move-result-object v6

    .line 1491
    if-eqz v6, :cond_50

    .line 1492
    .line 1493
    iget-object v6, v6, Lxv;->b:Ljava/util/ArrayList;

    .line 1494
    .line 1495
    invoke-virtual {v6}, Ljava/util/ArrayList;->isEmpty()Z

    .line 1496
    .line 1497
    .line 1498
    move-result v7

    .line 1499
    if-eqz v7, :cond_51

    .line 1500
    .line 1501
    :cond_50
    const/4 v6, 0x0

    .line 1502
    goto :goto_2b

    .line 1503
    :cond_51
    iget-object v7, v12, Lqx0;->b0:Lxo1;

    .line 1504
    .line 1505
    invoke-virtual {v7, v9}, Lxo1;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 1506
    .line 1507
    .line 1508
    move-result-object v7

    .line 1509
    check-cast v7, Lfd1;

    .line 1510
    .line 1511
    invoke-static {v6}, Lp20;->y(Ljava/util/List;)Ljava/lang/Object;

    .line 1512
    .line 1513
    .line 1514
    move-result-object v6

    .line 1515
    check-cast v6, Lzp2;

    .line 1516
    .line 1517
    :goto_2b
    if-eqz v6, :cond_4f

    .line 1518
    .line 1519
    iget-object v7, v6, Lzp2;->b:Landroid/util/Size;

    .line 1520
    .line 1521
    iget v6, v6, Lzp2;->c:I

    .line 1522
    .line 1523
    invoke-virtual {v7}, Landroid/util/Size;->getWidth()I

    .line 1524
    .line 1525
    .line 1526
    move-result v9

    .line 1527
    invoke-virtual {v7}, Landroid/util/Size;->getHeight()I

    .line 1528
    .line 1529
    .line 1530
    move-result v7

    .line 1531
    invoke-static {v6, v9, v7}, Lag1;->f(III)J

    .line 1532
    .line 1533
    .line 1534
    move-result-wide v6

    .line 1535
    add-long/2addr v15, v6

    .line 1536
    goto :goto_2a

    .line 1537
    :cond_52
    const-wide/16 v18, 0x0

    .line 1538
    .line 1539
    iget-object v5, v12, Lqx0;->d0:Lxb;

    .line 1540
    .line 1541
    iget-wide v5, v5, Lxb;->a:J

    .line 1542
    .line 1543
    cmp-long v5, v5, v18

    .line 1544
    .line 1545
    if-lez v5, :cond_53

    .line 1546
    .line 1547
    iget-object v5, v12, Lqx0;->d0:Lxb;

    .line 1548
    .line 1549
    iget-wide v5, v5, Lxb;->a:J

    .line 1550
    .line 1551
    const-wide/16 v7, 0x3

    .line 1552
    .line 1553
    mul-long/2addr v5, v7

    .line 1554
    iget-object v7, v12, Lqx0;->d0:Lxb;

    .line 1555
    .line 1556
    iget-wide v7, v7, Lxb;->a:J

    .line 1557
    .line 1558
    cmp-long v9, v7, v18

    .line 1559
    .line 1560
    if-lez v9, :cond_54

    .line 1561
    .line 1562
    iget-object v9, v12, Lqx0;->Y:Loq1;

    .line 1563
    .line 1564
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1565
    .line 1566
    .line 1567
    const-wide v13, 0x3fffffffffffffffL    # 1.9999999999999998

    .line 1568
    .line 1569
    .line 1570
    .line 1571
    .line 1572
    div-long/2addr v13, v7

    .line 1573
    long-to-int v7, v13

    .line 1574
    iget v8, v12, Lqx0;->g0:I

    .line 1575
    .line 1576
    invoke-static {v7, v4, v8}, Lhw3;->c(III)I

    .line 1577
    .line 1578
    .line 1579
    move-result v7

    .line 1580
    iget-object v8, v12, Lqx0;->d0:Lxb;

    .line 1581
    .line 1582
    iget-wide v8, v8, Lxb;->a:J

    .line 1583
    .line 1584
    int-to-long v12, v7

    .line 1585
    mul-long/2addr v8, v12

    .line 1586
    add-long/2addr v15, v5

    .line 1587
    add-long/2addr v15, v8

    .line 1588
    :cond_53
    add-long/2addr v10, v15

    .line 1589
    const/4 v5, 0x0

    .line 1590
    goto/16 :goto_29

    .line 1591
    .line 1592
    :cond_54
    const-string v0, "Check failed."

    .line 1593
    .line 1594
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 1595
    .line 1596
    .line 1597
    :goto_2c
    const/4 v7, 0x0

    .line 1598
    goto/16 :goto_30

    .line 1599
    .line 1600
    :cond_55
    const-wide/16 v18, 0x0

    .line 1601
    .line 1602
    cmp-long v3, v10, v18

    .line 1603
    .line 1604
    if-lez v3, :cond_59

    .line 1605
    .line 1606
    iget-object v3, v1, Lmn;->Z:Ljava/lang/Object;

    .line 1607
    .line 1608
    check-cast v3, Lgu;

    .line 1609
    .line 1610
    iget-object v3, v3, Lgu;->a:Loq1;

    .line 1611
    .line 1612
    iget-object v3, v3, Loq1;->a:Lso2;

    .line 1613
    .line 1614
    invoke-virtual {v3}, Lso2;->h()Ljava/lang/Object;

    .line 1615
    .line 1616
    .line 1617
    move-result-object v3

    .line 1618
    check-cast v3, Ljava/lang/Number;

    .line 1619
    .line 1620
    invoke-virtual {v3}, Ljava/lang/Number;->longValue()J

    .line 1621
    .line 1622
    .line 1623
    move-result-wide v5

    .line 1624
    const-wide v7, 0x7fffffffffffffffL

    .line 1625
    .line 1626
    .line 1627
    .line 1628
    .line 1629
    sub-long v5, v7, v5

    .line 1630
    .line 1631
    cmp-long v3, v5, v10

    .line 1632
    .line 1633
    if-gez v3, :cond_59

    .line 1634
    .line 1635
    iget-object v3, v1, Lmn;->Z:Ljava/lang/Object;

    .line 1636
    .line 1637
    check-cast v3, Lgu;

    .line 1638
    .line 1639
    iget-object v5, v3, Lgu;->a:Loq1;

    .line 1640
    .line 1641
    iget-object v5, v5, Loq1;->a:Lso2;

    .line 1642
    .line 1643
    invoke-virtual {v5}, Lso2;->h()Ljava/lang/Object;

    .line 1644
    .line 1645
    .line 1646
    move-result-object v5

    .line 1647
    check-cast v5, Ljava/lang/Number;

    .line 1648
    .line 1649
    invoke-virtual {v5}, Ljava/lang/Number;->longValue()J

    .line 1650
    .line 1651
    .line 1652
    move-result-wide v5

    .line 1653
    sub-long/2addr v7, v5

    .line 1654
    cmp-long v5, v7, v10

    .line 1655
    .line 1656
    if-gez v5, :cond_59

    .line 1657
    .line 1658
    iget-object v5, v3, Lgu;->c:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 1659
    .line 1660
    invoke-virtual {v5}, Ljava/util/concurrent/CopyOnWriteArrayList;->size()I

    .line 1661
    .line 1662
    .line 1663
    move-result v5

    .line 1664
    if-eqz v5, :cond_59

    .line 1665
    .line 1666
    iget-object v6, v3, Lgu;->f:Lyb;

    .line 1667
    .line 1668
    iget-object v6, v6, Lyb;->a:Ljava/lang/Object;

    .line 1669
    .line 1670
    check-cast v6, Lqx0;

    .line 1671
    .line 1672
    const/4 v7, 0x0

    .line 1673
    :goto_2d
    if-ge v7, v5, :cond_57

    .line 1674
    .line 1675
    iget-object v8, v3, Lgu;->e:Lwb;

    .line 1676
    .line 1677
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1678
    .line 1679
    .line 1680
    sget-object v9, Lwb;->b:Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;

    .line 1681
    .line 1682
    invoke-virtual {v9, v8}, Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;->getAndIncrement(Ljava/lang/Object;)I

    .line 1683
    .line 1684
    .line 1685
    move-result v8

    .line 1686
    iget-object v9, v3, Lgu;->c:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 1687
    .line 1688
    invoke-static {v9, v8, v5}, Lqx3;->b(Ljava/util/concurrent/CopyOnWriteArrayList;II)Ljava/lang/Object;

    .line 1689
    .line 1690
    .line 1691
    move-result-object v8

    .line 1692
    check-cast v8, Lqx0;

    .line 1693
    .line 1694
    if-eqz v8, :cond_56

    .line 1695
    .line 1696
    if-eq v8, v6, :cond_56

    .line 1697
    .line 1698
    iget-object v9, v8, Lqx0;->e0:Lwb;

    .line 1699
    .line 1700
    iget-object v8, v8, Lqx0;->c0:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 1701
    .line 1702
    invoke-virtual {v8}, Ljava/util/concurrent/CopyOnWriteArrayList;->size()I

    .line 1703
    .line 1704
    .line 1705
    move-result v10

    .line 1706
    if-eqz v10, :cond_56

    .line 1707
    .line 1708
    const/4 v11, 0x0

    .line 1709
    :goto_2e
    if-ge v11, v10, :cond_56

    .line 1710
    .line 1711
    sget-object v12, Lwb;->b:Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;

    .line 1712
    .line 1713
    invoke-virtual {v12, v9}, Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;->getAndIncrement(Ljava/lang/Object;)I

    .line 1714
    .line 1715
    .line 1716
    move-result v12

    .line 1717
    invoke-static {v8, v12, v10}, Lqx3;->b(Ljava/util/concurrent/CopyOnWriteArrayList;II)Ljava/lang/Object;

    .line 1718
    .line 1719
    .line 1720
    move-result-object v12

    .line 1721
    if-nez v12, :cond_58

    .line 1722
    .line 1723
    add-int/lit8 v11, v11, 0x1

    .line 1724
    .line 1725
    goto :goto_2e

    .line 1726
    :cond_56
    add-int/lit8 v7, v7, 0x1

    .line 1727
    .line 1728
    goto :goto_2d

    .line 1729
    :cond_57
    if-eqz v6, :cond_59

    .line 1730
    .line 1731
    iget-object v3, v3, Lgu;->c:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 1732
    .line 1733
    invoke-virtual {v3, v6}, Ljava/util/concurrent/CopyOnWriteArrayList;->contains(Ljava/lang/Object;)Z

    .line 1734
    .line 1735
    .line 1736
    move-result v3

    .line 1737
    if-eqz v3, :cond_59

    .line 1738
    .line 1739
    iget-object v3, v6, Lqx0;->e0:Lwb;

    .line 1740
    .line 1741
    iget-object v5, v6, Lqx0;->c0:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 1742
    .line 1743
    invoke-virtual {v5}, Ljava/util/concurrent/CopyOnWriteArrayList;->size()I

    .line 1744
    .line 1745
    .line 1746
    move-result v6

    .line 1747
    if-eqz v6, :cond_59

    .line 1748
    .line 1749
    const/4 v7, 0x0

    .line 1750
    :goto_2f
    if-ge v7, v6, :cond_59

    .line 1751
    .line 1752
    sget-object v8, Lwb;->b:Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;

    .line 1753
    .line 1754
    invoke-virtual {v8, v3}, Ljava/util/concurrent/atomic/AtomicIntegerFieldUpdater;->getAndIncrement(Ljava/lang/Object;)I

    .line 1755
    .line 1756
    .line 1757
    move-result v8

    .line 1758
    invoke-static {v5, v8, v6}, Lqx3;->b(Ljava/util/concurrent/CopyOnWriteArrayList;II)Ljava/lang/Object;

    .line 1759
    .line 1760
    .line 1761
    move-result-object v8

    .line 1762
    if-nez v8, :cond_58

    .line 1763
    .line 1764
    add-int/lit8 v7, v7, 0x1

    .line 1765
    .line 1766
    goto :goto_2f

    .line 1767
    :cond_58
    invoke-static {}, Lkk;->a()V

    .line 1768
    .line 1769
    .line 1770
    goto/16 :goto_2c

    .line 1771
    .line 1772
    :cond_59
    const/4 v5, 0x0

    .line 1773
    const/4 v6, 0x1

    .line 1774
    const/4 v7, 0x0

    .line 1775
    goto/16 :goto_27

    .line 1776
    .line 1777
    :cond_5a
    sget-object v7, Ln13;->a:Ln13;

    .line 1778
    .line 1779
    :goto_30
    return-object v7

    .line 1780
    :pswitch_13
    iget-object v0, v1, Lmn;->Y:Ljava/lang/Object;

    .line 1781
    .line 1782
    check-cast v0, Lj62;

    .line 1783
    .line 1784
    sget-object v2, Lq70;->W:Lq70;

    .line 1785
    .line 1786
    iget-boolean v4, v1, Lmn;->X:Z

    .line 1787
    .line 1788
    if-eqz v4, :cond_5c

    .line 1789
    .line 1790
    const/4 v5, 0x1

    .line 1791
    if-ne v4, v5, :cond_5b

    .line 1792
    .line 1793
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 1794
    .line 1795
    .line 1796
    goto :goto_32

    .line 1797
    :cond_5b
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 1798
    .line 1799
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 1800
    .line 1801
    .line 1802
    const/4 v7, 0x0

    .line 1803
    goto :goto_33

    .line 1804
    :cond_5c
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 1805
    .line 1806
    .line 1807
    new-instance v4, Ljo;

    .line 1808
    .line 1809
    iget-object v5, v1, Lmn;->Z:Ljava/lang/Object;

    .line 1810
    .line 1811
    check-cast v5, Lzo;

    .line 1812
    .line 1813
    invoke-direct {v4, v5, v0}, Ljo;-><init>(Lzo;Lj62;)V

    .line 1814
    .line 1815
    .line 1816
    iget-object v5, v1, Lmn;->Z:Ljava/lang/Object;

    .line 1817
    .line 1818
    check-cast v5, Lzo;

    .line 1819
    .line 1820
    iget-object v5, v5, Lzo;->a:Ljavax/inject/Provider;

    .line 1821
    .line 1822
    invoke-interface {v5}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 1823
    .line 1824
    .line 1825
    move-result-object v5

    .line 1826
    check-cast v5, Landroid/hardware/camera2/CameraManager;

    .line 1827
    .line 1828
    iget-object v6, v1, Lmn;->Z:Ljava/lang/Object;

    .line 1829
    .line 1830
    check-cast v6, Lzo;

    .line 1831
    .line 1832
    iget-object v6, v6, Lzo;->c:Lbx2;

    .line 1833
    .line 1834
    invoke-virtual {v6}, Lbx2;->a()Landroid/os/Handler;

    .line 1835
    .line 1836
    .line 1837
    move-result-object v6

    .line 1838
    invoke-virtual {v5, v4, v6}, Landroid/hardware/camera2/CameraManager;->registerAvailabilityCallback(Landroid/hardware/camera2/CameraManager$AvailabilityCallback;Landroid/os/Handler;)V

    .line 1839
    .line 1840
    .line 1841
    iget-object v6, v1, Lmn;->Z:Ljava/lang/Object;

    .line 1842
    .line 1843
    check-cast v6, Lzo;

    .line 1844
    .line 1845
    iget-object v7, v6, Lzo;->g:Ljava/lang/Object;

    .line 1846
    .line 1847
    monitor-enter v7

    .line 1848
    :try_start_8
    iget-object v6, v6, Lzo;->h:Ljava/util/ArrayList;
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_3

    .line 1849
    .line 1850
    monitor-exit v7

    .line 1851
    iget-object v7, v1, Lmn;->Z:Ljava/lang/Object;

    .line 1852
    .line 1853
    check-cast v7, Lzo;

    .line 1854
    .line 1855
    if-eqz v6, :cond_5d

    .line 1856
    .line 1857
    invoke-static {v0, v6}, Lzo;->f(Lj62;Ljava/util/ArrayList;)V

    .line 1858
    .line 1859
    .line 1860
    goto :goto_31

    .line 1861
    :cond_5d
    invoke-virtual {v7}, Lzo;->e()Ljava/util/ArrayList;

    .line 1862
    .line 1863
    .line 1864
    move-result-object v6

    .line 1865
    if-eqz v6, :cond_5e

    .line 1866
    .line 1867
    invoke-static {v0, v6}, Lzo;->f(Lj62;Ljava/util/ArrayList;)V

    .line 1868
    .line 1869
    .line 1870
    :cond_5e
    :goto_31
    new-instance v6, Lr2;

    .line 1871
    .line 1872
    invoke-direct {v6, v5, v4, v3}, Lr2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 1873
    .line 1874
    .line 1875
    const/4 v3, 0x0

    .line 1876
    iput-object v3, v1, Lmn;->Y:Ljava/lang/Object;

    .line 1877
    .line 1878
    const/4 v5, 0x1

    .line 1879
    iput-boolean v5, v1, Lmn;->X:Z

    .line 1880
    .line 1881
    invoke-static {v0, v6, v1}, Lxv3;->a(Lj62;Lsy0;Ls60;)Ljava/lang/Object;

    .line 1882
    .line 1883
    .line 1884
    move-result-object v0

    .line 1885
    if-ne v0, v2, :cond_5f

    .line 1886
    .line 1887
    move-object v7, v2

    .line 1888
    goto :goto_33

    .line 1889
    :cond_5f
    :goto_32
    sget-object v7, Ln13;->a:Ln13;

    .line 1890
    .line 1891
    :goto_33
    return-object v7

    .line 1892
    :catchall_3
    move-exception v0

    .line 1893
    monitor-exit v7

    .line 1894
    throw v0

    .line 1895
    :pswitch_14
    iget-object v0, v1, Lmn;->Z:Ljava/lang/Object;

    .line 1896
    .line 1897
    check-cast v0, Llo;

    .line 1898
    .line 1899
    iget-object v3, v0, Llo;->W:Lbx2;

    .line 1900
    .line 1901
    iget-object v5, v1, Lmn;->Y:Ljava/lang/Object;

    .line 1902
    .line 1903
    check-cast v5, Lj62;

    .line 1904
    .line 1905
    sget-object v6, Lq70;->W:Lq70;

    .line 1906
    .line 1907
    iget-boolean v7, v1, Lmn;->X:Z

    .line 1908
    .line 1909
    if-eqz v7, :cond_61

    .line 1910
    .line 1911
    const/4 v8, 0x1

    .line 1912
    if-ne v7, v8, :cond_60

    .line 1913
    .line 1914
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 1915
    .line 1916
    .line 1917
    goto :goto_35

    .line 1918
    :cond_60
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 1919
    .line 1920
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 1921
    .line 1922
    .line 1923
    const/4 v7, 0x0

    .line 1924
    goto :goto_36

    .line 1925
    :cond_61
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 1926
    .line 1927
    .line 1928
    new-instance v7, Ljo;

    .line 1929
    .line 1930
    invoke-direct {v7, v5, v0}, Ljo;-><init>(Lj62;Llo;)V

    .line 1931
    .line 1932
    .line 1933
    sget v8, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 1934
    .line 1935
    iget-object v9, v0, Llo;->Y:Landroid/hardware/camera2/CameraManager;

    .line 1936
    .line 1937
    if-lt v8, v2, :cond_62

    .line 1938
    .line 1939
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1940
    .line 1941
    .line 1942
    iget-object v2, v3, Lbx2;->g:Lxt2;

    .line 1943
    .line 1944
    invoke-virtual {v2}, Lxt2;->getValue()Ljava/lang/Object;

    .line 1945
    .line 1946
    .line 1947
    move-result-object v2

    .line 1948
    check-cast v2, Ljava/util/concurrent/Executor;

    .line 1949
    .line 1950
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 1951
    .line 1952
    .line 1953
    invoke-static {v9, v2, v7}, Lv0;->l(Landroid/hardware/camera2/CameraManager;Ljava/util/concurrent/Executor;Landroid/hardware/camera2/CameraManager$AvailabilityCallback;)V

    .line 1954
    .line 1955
    .line 1956
    goto :goto_34

    .line 1957
    :cond_62
    invoke-virtual {v3}, Lbx2;->a()Landroid/os/Handler;

    .line 1958
    .line 1959
    .line 1960
    move-result-object v2

    .line 1961
    invoke-virtual {v9, v7, v2}, Landroid/hardware/camera2/CameraManager;->registerAvailabilityCallback(Landroid/hardware/camera2/CameraManager$AvailabilityCallback;Landroid/os/Handler;)V

    .line 1962
    .line 1963
    .line 1964
    :goto_34
    new-instance v2, Lr2;

    .line 1965
    .line 1966
    invoke-direct {v2, v0, v7, v4}, Lr2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 1967
    .line 1968
    .line 1969
    const/4 v3, 0x0

    .line 1970
    iput-object v3, v1, Lmn;->Y:Ljava/lang/Object;

    .line 1971
    .line 1972
    const/4 v8, 0x1

    .line 1973
    iput-boolean v8, v1, Lmn;->X:Z

    .line 1974
    .line 1975
    invoke-static {v5, v2, v1}, Lxv3;->a(Lj62;Lsy0;Ls60;)Ljava/lang/Object;

    .line 1976
    .line 1977
    .line 1978
    move-result-object v0

    .line 1979
    if-ne v0, v6, :cond_63

    .line 1980
    .line 1981
    move-object v7, v6

    .line 1982
    goto :goto_36

    .line 1983
    :cond_63
    :goto_35
    sget-object v7, Ln13;->a:Ln13;

    .line 1984
    .line 1985
    :goto_36
    return-object v7

    .line 1986
    :pswitch_15
    iget-object v0, v1, Lmn;->Z:Ljava/lang/Object;

    .line 1987
    .line 1988
    check-cast v0, Lpe;

    .line 1989
    .line 1990
    iget-object v3, v0, Lpe;->X:Ljava/lang/Object;

    .line 1991
    .line 1992
    check-cast v3, Lbx2;

    .line 1993
    .line 1994
    iget-object v4, v1, Lmn;->Y:Ljava/lang/Object;

    .line 1995
    .line 1996
    check-cast v4, Lj62;

    .line 1997
    .line 1998
    sget-object v5, Lq70;->W:Lq70;

    .line 1999
    .line 2000
    iget-boolean v6, v1, Lmn;->X:Z

    .line 2001
    .line 2002
    if-eqz v6, :cond_65

    .line 2003
    .line 2004
    const/4 v8, 0x1

    .line 2005
    if-ne v6, v8, :cond_64

    .line 2006
    .line 2007
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 2008
    .line 2009
    .line 2010
    goto :goto_38

    .line 2011
    :cond_64
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 2012
    .line 2013
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 2014
    .line 2015
    .line 2016
    const/4 v7, 0x0

    .line 2017
    goto :goto_39

    .line 2018
    :cond_65
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 2019
    .line 2020
    .line 2021
    new-instance v6, Lln;

    .line 2022
    .line 2023
    invoke-direct {v6, v4}, Lln;-><init>(Lj62;)V

    .line 2024
    .line 2025
    .line 2026
    iget-object v0, v0, Lpe;->W:Ljava/lang/Object;

    .line 2027
    .line 2028
    check-cast v0, Ljavax/inject/Provider;

    .line 2029
    .line 2030
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 2031
    .line 2032
    .line 2033
    move-result-object v0

    .line 2034
    check-cast v0, Landroid/hardware/camera2/CameraManager;

    .line 2035
    .line 2036
    sget v7, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2037
    .line 2038
    if-lt v7, v2, :cond_66

    .line 2039
    .line 2040
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2041
    .line 2042
    .line 2043
    iget-object v2, v3, Lbx2;->g:Lxt2;

    .line 2044
    .line 2045
    invoke-virtual {v2}, Lxt2;->getValue()Ljava/lang/Object;

    .line 2046
    .line 2047
    .line 2048
    move-result-object v2

    .line 2049
    check-cast v2, Ljava/util/concurrent/Executor;

    .line 2050
    .line 2051
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2052
    .line 2053
    .line 2054
    invoke-static {v0, v2, v6}, Lv0;->l(Landroid/hardware/camera2/CameraManager;Ljava/util/concurrent/Executor;Landroid/hardware/camera2/CameraManager$AvailabilityCallback;)V

    .line 2055
    .line 2056
    .line 2057
    goto :goto_37

    .line 2058
    :cond_66
    invoke-virtual {v3}, Lbx2;->a()Landroid/os/Handler;

    .line 2059
    .line 2060
    .line 2061
    move-result-object v2

    .line 2062
    invoke-virtual {v0, v6, v2}, Landroid/hardware/camera2/CameraManager;->registerAvailabilityCallback(Landroid/hardware/camera2/CameraManager$AvailabilityCallback;Landroid/os/Handler;)V

    .line 2063
    .line 2064
    .line 2065
    :goto_37
    new-instance v2, Lr2;

    .line 2066
    .line 2067
    const/4 v8, 0x1

    .line 2068
    invoke-direct {v2, v0, v6, v8}, Lr2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 2069
    .line 2070
    .line 2071
    const/4 v3, 0x0

    .line 2072
    iput-object v3, v1, Lmn;->Y:Ljava/lang/Object;

    .line 2073
    .line 2074
    iput-boolean v8, v1, Lmn;->X:Z

    .line 2075
    .line 2076
    invoke-static {v4, v2, v1}, Lxv3;->a(Lj62;Lsy0;Ls60;)Ljava/lang/Object;

    .line 2077
    .line 2078
    .line 2079
    move-result-object v0

    .line 2080
    if-ne v0, v5, :cond_67

    .line 2081
    .line 2082
    move-object v7, v5

    .line 2083
    goto :goto_39

    .line 2084
    :cond_67
    :goto_38
    sget-object v7, Ln13;->a:Ln13;

    .line 2085
    .line 2086
    :goto_39
    return-object v7

    .line 2087
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_15
        :pswitch_14
        :pswitch_13
        :pswitch_12
        :pswitch_11
        :pswitch_10
        :pswitch_f
        :pswitch_e
        :pswitch_d
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
