.class public final Ljn;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public X:B

.field public Y:Ljava/lang/Object;

.field public Z:Ljava/lang/Object;

.field public final synthetic a0:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V
    .locals 0

    .line 1
    iput-byte p5, p0, Ljn;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Ljn;->Y:Ljava/lang/Object;

    .line 4
    .line 5
    iput-object p2, p0, Ljn;->Z:Ljava/lang/Object;

    .line 6
    .line 7
    iput-object p3, p0, Ljn;->a0:Ljava/lang/Object;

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

.method public synthetic constructor <init>(Ljava/lang/Object;Lq60;B)V
    .locals 0

    .line 14
    iput-byte p3, p0, Ljn;->W:B

    iput-object p1, p0, Ljn;->a0:Ljava/lang/Object;

    const/4 p1, 0x2

    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 9

    .line 1
    iget-byte v0, p0, Ljn;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Ljn;->a0:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    new-instance v2, Ljn;

    .line 9
    .line 10
    iget-object p1, p0, Ljn;->Y:Ljava/lang/Object;

    .line 11
    .line 12
    move-object v3, p1

    .line 13
    check-cast v3, Le33;

    .line 14
    .line 15
    iget-object p0, p0, Ljn;->Z:Ljava/lang/Object;

    .line 16
    .line 17
    move-object v4, p0

    .line 18
    check-cast v4, Ljava/util/Map;

    .line 19
    .line 20
    move-object v5, v1

    .line 21
    check-cast v5, La50;

    .line 22
    .line 23
    const/4 v7, 0x4

    .line 24
    move-object v6, p2

    .line 25
    invoke-direct/range {v2 .. v7}, Ljn;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 26
    .line 27
    .line 28
    return-object v2

    .line 29
    :pswitch_0
    move-object v6, p2

    .line 30
    new-instance p0, Ljn;

    .line 31
    .line 32
    check-cast v1, Lxz2;

    .line 33
    .line 34
    const/4 p2, 0x3

    .line 35
    invoke-direct {p0, v1, v6, p2}, Ljn;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 36
    .line 37
    .line 38
    iput-object p1, p0, Ljn;->Z:Ljava/lang/Object;

    .line 39
    .line 40
    return-object p0

    .line 41
    :pswitch_1
    move-object v6, p2

    .line 42
    new-instance v3, Ljn;

    .line 43
    .line 44
    iget-object p1, p0, Ljn;->Y:Ljava/lang/Object;

    .line 45
    .line 46
    move-object v4, p1

    .line 47
    check-cast v4, Lko2;

    .line 48
    .line 49
    iget-object p0, p0, Ljn;->Z:Ljava/lang/Object;

    .line 50
    .line 51
    move-object v5, p0

    .line 52
    check-cast v5, Lit0;

    .line 53
    .line 54
    check-cast v1, Lgl2;

    .line 55
    .line 56
    const/4 v8, 0x2

    .line 57
    move-object v7, v6

    .line 58
    move-object v6, v1

    .line 59
    invoke-direct/range {v3 .. v8}, Ljn;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 60
    .line 61
    .line 62
    return-object v3

    .line 63
    :pswitch_2
    move-object v6, p2

    .line 64
    new-instance p0, Ljn;

    .line 65
    .line 66
    check-cast v1, Lma0;

    .line 67
    .line 68
    const/4 p2, 0x1

    .line 69
    invoke-direct {p0, v1, v6, p2}, Ljn;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 70
    .line 71
    .line 72
    iput-object p1, p0, Ljn;->Z:Ljava/lang/Object;

    .line 73
    .line 74
    return-object p0

    .line 75
    :pswitch_3
    move-object v6, p2

    .line 76
    new-instance p0, Ljn;

    .line 77
    .line 78
    check-cast v1, Lkn;

    .line 79
    .line 80
    const/4 p1, 0x0

    .line 81
    invoke-direct {p0, v1, v6, p1}, Ljn;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 82
    .line 83
    .line 84
    return-object p0

    .line 85
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Ljn;->W:B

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
    invoke-virtual {p0, p1, p2}, Ljn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Ljn;

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Ljn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0

    .line 23
    :pswitch_0
    check-cast p1, Lr12;

    .line 24
    .line 25
    check-cast p2, Lq60;

    .line 26
    .line 27
    invoke-virtual {p0, p1, p2}, Ljn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    check-cast p0, Ljn;

    .line 32
    .line 33
    invoke-virtual {p0, v1}, Ljn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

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
    invoke-virtual {p0, p1, p2}, Ljn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    check-cast p0, Ljn;

    .line 47
    .line 48
    invoke-virtual {p0, v1}, Ljn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0

    .line 53
    :pswitch_2
    check-cast p1, Ljt0;

    .line 54
    .line 55
    check-cast p2, Lq60;

    .line 56
    .line 57
    invoke-virtual {p0, p1, p2}, Ljn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    check-cast p0, Ljn;

    .line 62
    .line 63
    invoke-virtual {p0, v1}, Ljn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    return-object p0

    .line 68
    :pswitch_3
    check-cast p1, Lp70;

    .line 69
    .line 70
    check-cast p2, Lq60;

    .line 71
    .line 72
    invoke-virtual {p0, p1, p2}, Ljn;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 73
    .line 74
    .line 75
    move-result-object p0

    .line 76
    check-cast p0, Ljn;

    .line 77
    .line 78
    invoke-virtual {p0, v1}, Ljn;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 79
    .line 80
    .line 81
    move-result-object p0

    .line 82
    return-object p0

    .line 83
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 24

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-byte v1, v0, Ljn;->W:B

    .line 4
    .line 5
    const/4 v2, 0x5

    .line 6
    const/4 v3, 0x4

    .line 7
    const/4 v4, 0x0

    .line 8
    const/4 v5, 0x3

    .line 9
    const/4 v6, 0x6

    .line 10
    const/4 v7, 0x2

    .line 11
    const/4 v8, 0x1

    .line 12
    const/4 v9, 0x0

    .line 13
    packed-switch v1, :pswitch_data_0

    .line 14
    .line 15
    .line 16
    sget-object v1, Lq70;->W:Lq70;

    .line 17
    .line 18
    iget-byte v2, v0, Ljn;->X:B

    .line 19
    .line 20
    if-eqz v2, :cond_2

    .line 21
    .line 22
    if-eq v2, v8, :cond_1

    .line 23
    .line 24
    if-ne v2, v7, :cond_0

    .line 25
    .line 26
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 27
    .line 28
    .line 29
    goto :goto_1

    .line 30
    :cond_0
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 31
    .line 32
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    goto :goto_2

    .line 36
    :cond_1
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 37
    .line 38
    .line 39
    move-object/from16 v2, p1

    .line 40
    .line 41
    goto :goto_0

    .line 42
    :cond_2
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 43
    .line 44
    .line 45
    iget-object v2, v0, Ljn;->Y:Ljava/lang/Object;

    .line 46
    .line 47
    check-cast v2, Le33;

    .line 48
    .line 49
    iget-object v3, v0, Ljn;->Z:Ljava/lang/Object;

    .line 50
    .line 51
    check-cast v3, Ljava/util/Map;

    .line 52
    .line 53
    iget-object v4, v0, Ljn;->a0:Ljava/lang/Object;

    .line 54
    .line 55
    check-cast v4, La50;

    .line 56
    .line 57
    iput-byte v8, v0, Ljn;->X:B

    .line 58
    .line 59
    sget-object v5, Le33;->l:Lp30;

    .line 60
    .line 61
    invoke-virtual {v2, v3, v4, v0}, Le33;->p(Ljava/util/Map;La50;Lht2;)Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    move-result-object v2

    .line 65
    if-eq v2, v1, :cond_3

    .line 66
    .line 67
    :goto_0
    check-cast v2, Lad0;

    .line 68
    .line 69
    iput-byte v7, v0, Ljn;->X:B

    .line 70
    .line 71
    invoke-interface {v2, v0}, Lad0;->K(Lq60;)Ljava/lang/Object;

    .line 72
    .line 73
    .line 74
    move-result-object v0

    .line 75
    if-ne v0, v1, :cond_4

    .line 76
    .line 77
    :cond_3
    move-object v9, v1

    .line 78
    goto :goto_2

    .line 79
    :cond_4
    :goto_1
    sget-object v9, Ln13;->a:Ln13;

    .line 80
    .line 81
    :goto_2
    return-object v9

    .line 82
    :pswitch_0
    sget-object v1, Ln13;->a:Ln13;

    .line 83
    .line 84
    sget-object v2, Lq70;->W:Lq70;

    .line 85
    .line 86
    iget-byte v3, v0, Ljn;->X:B

    .line 87
    .line 88
    if-eqz v3, :cond_7

    .line 89
    .line 90
    if-eq v3, v8, :cond_6

    .line 91
    .line 92
    if-ne v3, v7, :cond_5

    .line 93
    .line 94
    iget-object v2, v0, Ljn;->Y:Ljava/lang/Object;

    .line 95
    .line 96
    check-cast v2, Ljava/util/concurrent/locks/ReentrantLock;

    .line 97
    .line 98
    iget-object v0, v0, Ljn;->Z:Ljava/lang/Object;

    .line 99
    .line 100
    move-object v3, v0

    .line 101
    check-cast v3, Llx1;

    .line 102
    .line 103
    :try_start_0
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 104
    .line 105
    .line 106
    goto/16 :goto_9

    .line 107
    .line 108
    :catchall_0
    move-exception v0

    .line 109
    goto/16 :goto_a

    .line 110
    .line 111
    :cond_5
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 112
    .line 113
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 114
    .line 115
    .line 116
    goto/16 :goto_c

    .line 117
    .line 118
    :cond_6
    iget-object v3, v0, Ljn;->Z:Ljava/lang/Object;

    .line 119
    .line 120
    check-cast v3, Lr12;

    .line 121
    .line 122
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 123
    .line 124
    .line 125
    move-object/from16 v5, p1

    .line 126
    .line 127
    goto :goto_3

    .line 128
    :cond_7
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 129
    .line 130
    .line 131
    iget-object v3, v0, Ljn;->Z:Ljava/lang/Object;

    .line 132
    .line 133
    check-cast v3, Lr12;

    .line 134
    .line 135
    iput-object v3, v0, Ljn;->Z:Ljava/lang/Object;

    .line 136
    .line 137
    iput-byte v8, v0, Ljn;->X:B

    .line 138
    .line 139
    invoke-virtual {v3, v0}, Lr12;->c(Lq60;)Ljava/lang/Boolean;

    .line 140
    .line 141
    .line 142
    move-result-object v5

    .line 143
    if-eq v5, v2, :cond_f

    .line 144
    .line 145
    :goto_3
    check-cast v5, Ljava/lang/Boolean;

    .line 146
    .line 147
    invoke-virtual {v5}, Ljava/lang/Boolean;->booleanValue()Z

    .line 148
    .line 149
    .line 150
    move-result v5

    .line 151
    if-eqz v5, :cond_8

    .line 152
    .line 153
    :goto_4
    move-object v9, v1

    .line 154
    goto/16 :goto_c

    .line 155
    .line 156
    :cond_8
    iget-object v5, v0, Ljn;->a0:Ljava/lang/Object;

    .line 157
    .line 158
    check-cast v5, Lxz2;

    .line 159
    .line 160
    iget-object v6, v5, Lxz2;->d0:Ljava/lang/Object;

    .line 161
    .line 162
    check-cast v6, Llx1;

    .line 163
    .line 164
    iget-object v10, v6, Llx1;->e:Ljava/util/concurrent/locks/ReentrantLock;

    .line 165
    .line 166
    invoke-virtual {v10}, Ljava/util/concurrent/locks/ReentrantLock;->lock()V

    .line 167
    .line 168
    .line 169
    :try_start_1
    iget-object v11, v6, Llx1;->a:Ljava/util/concurrent/locks/ReentrantLock;

    .line 170
    .line 171
    invoke-virtual {v11}, Ljava/util/concurrent/locks/ReentrantLock;->lock()V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_4

    .line 172
    .line 173
    .line 174
    :try_start_2
    iget-boolean v12, v6, Llx1;->d:Z

    .line 175
    .line 176
    if-eqz v12, :cond_d

    .line 177
    .line 178
    iput-boolean v4, v6, Llx1;->d:Z

    .line 179
    .line 180
    iget-object v12, v6, Llx1;->b:[J

    .line 181
    .line 182
    array-length v12, v12

    .line 183
    new-array v13, v12, [Lkx1;

    .line 184
    .line 185
    move v14, v4

    .line 186
    move v15, v14

    .line 187
    :goto_5
    if-ge v14, v12, :cond_c

    .line 188
    .line 189
    iget-object v4, v6, Llx1;->b:[J

    .line 190
    .line 191
    aget-wide v16, v4, v14

    .line 192
    .line 193
    const-wide/16 v18, 0x0

    .line 194
    .line 195
    cmp-long v4, v16, v18

    .line 196
    .line 197
    if-lez v4, :cond_9

    .line 198
    .line 199
    move v4, v8

    .line 200
    goto :goto_6

    .line 201
    :cond_9
    const/4 v4, 0x0

    .line 202
    :goto_6
    iget-object v8, v6, Llx1;->c:[Z

    .line 203
    .line 204
    aget-boolean v7, v8, v14

    .line 205
    .line 206
    if-eq v4, v7, :cond_b

    .line 207
    .line 208
    aput-boolean v4, v8, v14

    .line 209
    .line 210
    if-eqz v4, :cond_a

    .line 211
    .line 212
    sget-object v4, Lkx1;->X:Lkx1;

    .line 213
    .line 214
    goto :goto_7

    .line 215
    :cond_a
    sget-object v4, Lkx1;->Y:Lkx1;

    .line 216
    .line 217
    :goto_7
    const/4 v15, 0x1

    .line 218
    goto :goto_8

    .line 219
    :cond_b
    sget-object v4, Lkx1;->W:Lkx1;

    .line 220
    .line 221
    :goto_8
    aput-object v4, v13, v14
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_3

    .line 222
    .line 223
    add-int/lit8 v14, v14, 0x1

    .line 224
    .line 225
    const/4 v8, 0x1

    .line 226
    goto :goto_5

    .line 227
    :cond_c
    if-nez v15, :cond_e

    .line 228
    .line 229
    :cond_d
    move-object v13, v9

    .line 230
    :cond_e
    :try_start_3
    invoke-virtual {v11}, Ljava/util/concurrent/locks/ReentrantLock;->unlock()V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_4

    .line 231
    .line 232
    .line 233
    if-eqz v13, :cond_11

    .line 234
    .line 235
    :try_start_4
    array-length v4, v13

    .line 236
    if-eqz v4, :cond_11

    .line 237
    .line 238
    sget-object v4, Lty2;->X:Lty2;

    .line 239
    .line 240
    new-instance v7, Lwz2;

    .line 241
    .line 242
    invoke-direct {v7, v13, v5, v3, v9}, Lwz2;-><init>([Lkx1;Lxz2;Lr12;Lq60;)V

    .line 243
    .line 244
    .line 245
    iput-object v6, v0, Ljn;->Z:Ljava/lang/Object;

    .line 246
    .line 247
    iput-object v10, v0, Ljn;->Y:Ljava/lang/Object;

    .line 248
    .line 249
    const/4 v5, 0x2

    .line 250
    iput-byte v5, v0, Ljn;->X:B

    .line 251
    .line 252
    invoke-virtual {v3, v4, v7, v0}, Lr12;->e(Lty2;Lkotlin/jvm/functions/Function2;Lht2;)Ljava/lang/Object;

    .line 253
    .line 254
    .line 255
    move-result-object v0
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 256
    if-ne v0, v2, :cond_10

    .line 257
    .line 258
    :cond_f
    move-object v9, v2

    .line 259
    goto :goto_c

    .line 260
    :cond_10
    move-object v3, v6

    .line 261
    move-object v2, v10

    .line 262
    :goto_9
    move-object v10, v2

    .line 263
    move-object v6, v3

    .line 264
    goto :goto_b

    .line 265
    :catchall_1
    move-exception v0

    .line 266
    move-object v3, v6

    .line 267
    move-object v2, v10

    .line 268
    :goto_a
    :try_start_5
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 269
    .line 270
    .line 271
    throw v0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 272
    :catchall_2
    move-exception v0

    .line 273
    move-object v10, v2

    .line 274
    goto :goto_d

    .line 275
    :cond_11
    :goto_b
    :try_start_6
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_4

    .line 276
    .line 277
    .line 278
    invoke-virtual {v10}, Ljava/util/concurrent/locks/ReentrantLock;->unlock()V

    .line 279
    .line 280
    .line 281
    goto :goto_4

    .line 282
    :goto_c
    return-object v9

    .line 283
    :catchall_3
    move-exception v0

    .line 284
    :try_start_7
    invoke-virtual {v11}, Ljava/util/concurrent/locks/ReentrantLock;->unlock()V

    .line 285
    .line 286
    .line 287
    throw v0
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_4

    .line 288
    :catchall_4
    move-exception v0

    .line 289
    :goto_d
    invoke-virtual {v10}, Ljava/util/concurrent/locks/ReentrantLock;->unlock()V

    .line 290
    .line 291
    .line 292
    throw v0

    .line 293
    :pswitch_1
    sget-object v1, Ln13;->a:Ln13;

    .line 294
    .line 295
    iget-object v4, v0, Ljn;->Z:Ljava/lang/Object;

    .line 296
    .line 297
    check-cast v4, Lit0;

    .line 298
    .line 299
    iget-object v7, v0, Ljn;->a0:Ljava/lang/Object;

    .line 300
    .line 301
    check-cast v7, Lgl2;

    .line 302
    .line 303
    sget-object v8, Lq70;->W:Lq70;

    .line 304
    .line 305
    iget-byte v10, v0, Ljn;->X:B

    .line 306
    .line 307
    if-eqz v10, :cond_15

    .line 308
    .line 309
    const/4 v11, 0x1

    .line 310
    if-eq v10, v11, :cond_13

    .line 311
    .line 312
    const/4 v2, 0x2

    .line 313
    if-eq v10, v2, :cond_12

    .line 314
    .line 315
    if-eq v10, v5, :cond_13

    .line 316
    .line 317
    if-eq v10, v3, :cond_13

    .line 318
    .line 319
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 320
    .line 321
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 322
    .line 323
    .line 324
    goto/16 :goto_10

    .line 325
    .line 326
    :cond_12
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 327
    .line 328
    .line 329
    goto :goto_e

    .line 330
    :cond_13
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 331
    .line 332
    .line 333
    :cond_14
    move-object v9, v1

    .line 334
    goto/16 :goto_10

    .line 335
    .line 336
    :cond_15
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 337
    .line 338
    .line 339
    iget-object v10, v0, Ljn;->Y:Ljava/lang/Object;

    .line 340
    .line 341
    check-cast v10, Lko2;

    .line 342
    .line 343
    sget-object v11, Lul2;->a:Lgw1;

    .line 344
    .line 345
    if-ne v10, v11, :cond_16

    .line 346
    .line 347
    const/4 v11, 0x1

    .line 348
    iput-byte v11, v0, Ljn;->X:B

    .line 349
    .line 350
    invoke-interface {v4, v7, v0}, Lit0;->f(Ljt0;Lq60;)Ljava/lang/Object;

    .line 351
    .line 352
    .line 353
    move-result-object v0

    .line 354
    if-ne v0, v8, :cond_14

    .line 355
    .line 356
    goto/16 :goto_f

    .line 357
    .line 358
    :cond_16
    sget-object v11, Lul2;->b:Lhw1;

    .line 359
    .line 360
    if-ne v10, v11, :cond_17

    .line 361
    .line 362
    invoke-virtual {v7}, Lp0;->e()Ler2;

    .line 363
    .line 364
    .line 365
    move-result-object v2

    .line 366
    new-instance v3, Lbu0;

    .line 367
    .line 368
    const/4 v6, 0x2

    .line 369
    invoke-direct {v3, v6, v9}, Lht2;-><init>(ILq60;)V

    .line 370
    .line 371
    .line 372
    iput-byte v6, v0, Ljn;->X:B

    .line 373
    .line 374
    invoke-static {v2, v3, v0}, Ld14;->b(Lit0;Lkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 375
    .line 376
    .line 377
    move-result-object v2

    .line 378
    if-eq v2, v8, :cond_1a

    .line 379
    .line 380
    :goto_e
    iput-byte v5, v0, Ljn;->X:B

    .line 381
    .line 382
    invoke-interface {v4, v7, v0}, Lit0;->f(Ljt0;Lq60;)Ljava/lang/Object;

    .line 383
    .line 384
    .line 385
    move-result-object v0

    .line 386
    if-ne v0, v8, :cond_14

    .line 387
    .line 388
    goto :goto_f

    .line 389
    :cond_17
    invoke-virtual {v7}, Lp0;->e()Ler2;

    .line 390
    .line 391
    .line 392
    move-result-object v12

    .line 393
    new-instance v11, Ljo2;

    .line 394
    .line 395
    invoke-direct {v11, v10, v9}, Ljo2;-><init>(Lko2;Lq60;)V

    .line 396
    .line 397
    .line 398
    sget v5, Lxt0;->a:I

    .line 399
    .line 400
    new-instance v10, Lh00;

    .line 401
    .line 402
    sget-object v21, Ltk0;->W:Ltk0;

    .line 403
    .line 404
    sget-object v15, Lyk;->W:Lyk;

    .line 405
    .line 406
    const/4 v14, -0x2

    .line 407
    move-object/from16 v13, v21

    .line 408
    .line 409
    invoke-direct/range {v10 .. v15}, Lh00;-><init>(Lkotlin/jvm/functions/Function3;Lit0;Lg70;ILyk;)V

    .line 410
    .line 411
    .line 412
    new-instance v5, Ls2;

    .line 413
    .line 414
    const/4 v11, 0x2

    .line 415
    invoke-direct {v5, v11, v9, v2}, Ls2;-><init>(ILq60;B)V

    .line 416
    .line 417
    .line 418
    new-instance v2, Ltl0;

    .line 419
    .line 420
    invoke-direct {v2, v10, v5, v6}, Ltl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 421
    .line 422
    .line 423
    invoke-static {v2}, Lzu1;->b(Lit0;)Lit0;

    .line 424
    .line 425
    .line 426
    move-result-object v2

    .line 427
    invoke-static {v2}, Lzu1;->b(Lit0;)Lit0;

    .line 428
    .line 429
    .line 430
    move-result-object v20

    .line 431
    new-instance v2, Lon;

    .line 432
    .line 433
    invoke-direct {v2, v4, v7, v9, v6}, Lon;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 434
    .line 435
    .line 436
    iput-byte v3, v0, Ljn;->X:B

    .line 437
    .line 438
    new-instance v3, Lwt0;

    .line 439
    .line 440
    invoke-direct {v3, v2, v9}, Lwt0;-><init>(Lon;Lq60;)V

    .line 441
    .line 442
    .line 443
    new-instance v18, Lh00;

    .line 444
    .line 445
    const/16 v22, -0x2

    .line 446
    .line 447
    move-object/from16 v19, v3

    .line 448
    .line 449
    move-object/from16 v23, v15

    .line 450
    .line 451
    invoke-direct/range {v18 .. v23}, Lh00;-><init>(Lkotlin/jvm/functions/Function3;Lit0;Lg70;ILyk;)V

    .line 452
    .line 453
    .line 454
    move-object/from16 v2, v18

    .line 455
    .line 456
    const/4 v3, 0x0

    .line 457
    invoke-static {v2, v3}, La14;->a(Lit0;I)Lit0;

    .line 458
    .line 459
    .line 460
    move-result-object v2

    .line 461
    sget-object v3, Lpw1;->W:Lpw1;

    .line 462
    .line 463
    invoke-interface {v2, v3, v0}, Lit0;->f(Ljt0;Lq60;)Ljava/lang/Object;

    .line 464
    .line 465
    .line 466
    move-result-object v0

    .line 467
    if-eq v0, v8, :cond_18

    .line 468
    .line 469
    move-object v0, v1

    .line 470
    :cond_18
    if-eq v0, v8, :cond_19

    .line 471
    .line 472
    move-object v0, v1

    .line 473
    :cond_19
    if-ne v0, v8, :cond_14

    .line 474
    .line 475
    :cond_1a
    :goto_f
    move-object v9, v8

    .line 476
    :goto_10
    return-object v9

    .line 477
    :pswitch_2
    const-string v1, "This is a bug in DataStore. Please file a bug at: https://issuetracker.google.com/issues/new?component=907884&template=1466542"

    .line 478
    .line 479
    sget-object v4, Ln13;->a:Ln13;

    .line 480
    .line 481
    iget-object v7, v0, Ljn;->a0:Ljava/lang/Object;

    .line 482
    .line 483
    check-cast v7, Lma0;

    .line 484
    .line 485
    sget-object v8, Lq70;->W:Lq70;

    .line 486
    .line 487
    iget-byte v10, v0, Ljn;->X:B

    .line 488
    .line 489
    if-eqz v10, :cond_1f

    .line 490
    .line 491
    const/4 v11, 0x1

    .line 492
    if-eq v10, v11, :cond_1e

    .line 493
    .line 494
    const/4 v11, 0x2

    .line 495
    if-eq v10, v11, :cond_1d

    .line 496
    .line 497
    if-ne v10, v5, :cond_1c

    .line 498
    .line 499
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 500
    .line 501
    .line 502
    :cond_1b
    move-object v9, v4

    .line 503
    goto/16 :goto_13

    .line 504
    .line 505
    :cond_1c
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 506
    .line 507
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 508
    .line 509
    .line 510
    goto/16 :goto_13

    .line 511
    .line 512
    :cond_1d
    iget-object v1, v0, Ljn;->Y:Ljava/lang/Object;

    .line 513
    .line 514
    check-cast v1, Ll90;

    .line 515
    .line 516
    iget-object v10, v0, Ljn;->Z:Ljava/lang/Object;

    .line 517
    .line 518
    check-cast v10, Ljt0;

    .line 519
    .line 520
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 521
    .line 522
    .line 523
    goto :goto_12

    .line 524
    :cond_1e
    iget-object v10, v0, Ljn;->Z:Ljava/lang/Object;

    .line 525
    .line 526
    check-cast v10, Ljt0;

    .line 527
    .line 528
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 529
    .line 530
    .line 531
    move-object/from16 v11, p1

    .line 532
    .line 533
    goto :goto_11

    .line 534
    :cond_1f
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 535
    .line 536
    .line 537
    iget-object v10, v0, Ljn;->Z:Ljava/lang/Object;

    .line 538
    .line 539
    check-cast v10, Ljt0;

    .line 540
    .line 541
    iput-object v10, v0, Ljn;->Z:Ljava/lang/Object;

    .line 542
    .line 543
    const/4 v11, 0x1

    .line 544
    iput-byte v11, v0, Ljn;->X:B

    .line 545
    .line 546
    iget-object v12, v7, Lma0;->b:Lp70;

    .line 547
    .line 548
    invoke-interface {v12}, Lp70;->f()Lg70;

    .line 549
    .line 550
    .line 551
    move-result-object v12

    .line 552
    new-instance v13, Lda0;

    .line 553
    .line 554
    invoke-direct {v13, v7, v9, v11}, Lda0;-><init>(Lma0;Lq60;B)V

    .line 555
    .line 556
    .line 557
    invoke-static {v12, v13, v0}, Lwv3;->d(Lg70;Lkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 558
    .line 559
    .line 560
    move-result-object v11

    .line 561
    if-eq v11, v8, :cond_21

    .line 562
    .line 563
    :goto_11
    check-cast v11, Lpo2;

    .line 564
    .line 565
    instance-of v12, v11, Ll90;

    .line 566
    .line 567
    if-eqz v12, :cond_23

    .line 568
    .line 569
    move-object v1, v11

    .line 570
    check-cast v1, Ll90;

    .line 571
    .line 572
    iget-object v12, v1, Ll90;->b:Ljava/lang/Object;

    .line 573
    .line 574
    iput-object v10, v0, Ljn;->Z:Ljava/lang/Object;

    .line 575
    .line 576
    iput-object v1, v0, Ljn;->Y:Ljava/lang/Object;

    .line 577
    .line 578
    const/4 v1, 0x2

    .line 579
    iput-byte v1, v0, Ljn;->X:B

    .line 580
    .line 581
    invoke-interface {v10, v12, v0}, Ljt0;->emit(Ljava/lang/Object;Lq60;)Ljava/lang/Object;

    .line 582
    .line 583
    .line 584
    move-result-object v1

    .line 585
    if-eq v1, v8, :cond_21

    .line 586
    .line 587
    move-object v1, v11

    .line 588
    :goto_12
    iget-object v11, v7, Lma0;->g:Lna0;

    .line 589
    .line 590
    iget-object v11, v11, Lna0;->a:Lso2;

    .line 591
    .line 592
    new-instance v12, Lt2;

    .line 593
    .line 594
    invoke-direct {v12, v7, v9, v6}, Lt2;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 595
    .line 596
    .line 597
    new-instance v13, Ltl0;

    .line 598
    .line 599
    invoke-direct {v13, v12, v11, v3}, Ltl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 600
    .line 601
    .line 602
    new-instance v3, Ls2;

    .line 603
    .line 604
    const/4 v11, 0x2

    .line 605
    invoke-direct {v3, v11, v9, v5}, Ls2;-><init>(ILq60;B)V

    .line 606
    .line 607
    .line 608
    new-instance v11, Ltl0;

    .line 609
    .line 610
    const/4 v12, 0x7

    .line 611
    invoke-direct {v11, v13, v3, v12}, Ltl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 612
    .line 613
    .line 614
    new-instance v3, Llc;

    .line 615
    .line 616
    check-cast v1, Ll90;

    .line 617
    .line 618
    invoke-direct {v3, v1, v9, v2}, Llc;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 619
    .line 620
    .line 621
    new-instance v1, Ltl0;

    .line 622
    .line 623
    invoke-direct {v1, v11, v3, v6}, Ltl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 624
    .line 625
    .line 626
    new-instance v2, La93;

    .line 627
    .line 628
    const/16 v3, 0xb

    .line 629
    .line 630
    invoke-direct {v2, v1, v3}, La93;-><init>(Ljava/lang/Object;B)V

    .line 631
    .line 632
    .line 633
    new-instance v1, Lx90;

    .line 634
    .line 635
    invoke-direct {v1, v7, v9}, Lx90;-><init>(Lma0;Lq60;)V

    .line 636
    .line 637
    .line 638
    new-instance v3, Lnt0;

    .line 639
    .line 640
    invoke-direct {v3, v2, v1}, Lnt0;-><init>(La93;Lx90;)V

    .line 641
    .line 642
    .line 643
    iput-object v9, v0, Ljn;->Z:Ljava/lang/Object;

    .line 644
    .line 645
    iput-object v9, v0, Ljn;->Y:Ljava/lang/Object;

    .line 646
    .line 647
    iput-byte v5, v0, Ljn;->X:B

    .line 648
    .line 649
    instance-of v1, v10, Lfx2;

    .line 650
    .line 651
    if-nez v1, :cond_22

    .line 652
    .line 653
    invoke-virtual {v3, v10, v0}, Lnt0;->f(Ljt0;Lq60;)Ljava/lang/Object;

    .line 654
    .line 655
    .line 656
    move-result-object v0

    .line 657
    if-eq v0, v8, :cond_20

    .line 658
    .line 659
    move-object v0, v4

    .line 660
    :cond_20
    if-ne v0, v8, :cond_1b

    .line 661
    .line 662
    :cond_21
    move-object v9, v8

    .line 663
    goto :goto_13

    .line 664
    :cond_22
    check-cast v10, Lfx2;

    .line 665
    .line 666
    iget-object v0, v10, Lfx2;->W:Ljava/lang/Throwable;

    .line 667
    .line 668
    throw v0

    .line 669
    :cond_23
    instance-of v0, v11, Lh13;

    .line 670
    .line 671
    if-nez v0, :cond_26

    .line 672
    .line 673
    instance-of v0, v11, Lxa2;

    .line 674
    .line 675
    if-nez v0, :cond_25

    .line 676
    .line 677
    instance-of v0, v11, Ljs0;

    .line 678
    .line 679
    if-nez v0, :cond_1b

    .line 680
    .line 681
    instance-of v0, v11, Lkw1;

    .line 682
    .line 683
    if-eqz v0, :cond_24

    .line 684
    .line 685
    invoke-static {v1}, Lyt2;->d(Ljava/lang/String;)V

    .line 686
    .line 687
    .line 688
    goto :goto_13

    .line 689
    :cond_24
    invoke-static {}, Lw41;->a()V

    .line 690
    .line 691
    .line 692
    goto :goto_13

    .line 693
    :cond_25
    check-cast v11, Lxa2;

    .line 694
    .line 695
    iget-object v0, v11, Lxa2;->b:Ljava/lang/Throwable;

    .line 696
    .line 697
    throw v0

    .line 698
    :cond_26
    invoke-static {v1}, Lyt2;->d(Ljava/lang/String;)V

    .line 699
    .line 700
    .line 701
    :goto_13
    return-object v9

    .line 702
    :pswitch_3
    sget-object v1, Lq70;->W:Lq70;

    .line 703
    .line 704
    iget-byte v2, v0, Ljn;->X:B

    .line 705
    .line 706
    if-eqz v2, :cond_29

    .line 707
    .line 708
    const/4 v11, 0x1

    .line 709
    if-eq v2, v11, :cond_28

    .line 710
    .line 711
    const/4 v11, 0x2

    .line 712
    if-ne v2, v11, :cond_27

    .line 713
    .line 714
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 715
    .line 716
    .line 717
    goto/16 :goto_16

    .line 718
    .line 719
    :cond_27
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 720
    .line 721
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 722
    .line 723
    .line 724
    goto/16 :goto_17

    .line 725
    .line 726
    :cond_28
    iget-object v2, v0, Ljn;->Z:Ljava/lang/Object;

    .line 727
    .line 728
    check-cast v2, Lao;

    .line 729
    .line 730
    iget-object v3, v0, Ljn;->Y:Ljava/lang/Object;

    .line 731
    .line 732
    check-cast v3, Ljava/util/Iterator;

    .line 733
    .line 734
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 735
    .line 736
    .line 737
    move-object/from16 v4, p1

    .line 738
    .line 739
    goto :goto_15

    .line 740
    :cond_29
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 741
    .line 742
    .line 743
    iget-object v2, v0, Ljn;->a0:Ljava/lang/Object;

    .line 744
    .line 745
    check-cast v2, Lkn;

    .line 746
    .line 747
    iget-object v3, v2, Lkn;->f:Ljava/lang/Object;

    .line 748
    .line 749
    monitor-enter v3

    .line 750
    :try_start_8
    iget-object v2, v2, Lkn;->g:Ljava/util/LinkedHashSet;
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_5

    .line 751
    .line 752
    monitor-exit v3

    .line 753
    invoke-interface {v2}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 754
    .line 755
    .line 756
    move-result-object v2

    .line 757
    move-object v3, v2

    .line 758
    :cond_2a
    :goto_14
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 759
    .line 760
    .line 761
    move-result v2

    .line 762
    if-eqz v2, :cond_2b

    .line 763
    .line 764
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 765
    .line 766
    .line 767
    move-result-object v2

    .line 768
    check-cast v2, Lao;

    .line 769
    .line 770
    const-string v4, "CXCP"

    .line 771
    .line 772
    new-instance v5, Ljava/lang/StringBuilder;

    .line 773
    .line 774
    const-string v6, "Camera2Backend#shutdownAsync: Awaiting closure from "

    .line 775
    .line 776
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 777
    .line 778
    .line 779
    invoke-virtual {v5, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 780
    .line 781
    .line 782
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 783
    .line 784
    .line 785
    move-result-object v5

    .line 786
    invoke-static {v4, v5}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 787
    .line 788
    .line 789
    iput-object v3, v0, Ljn;->Y:Ljava/lang/Object;

    .line 790
    .line 791
    iput-object v2, v0, Ljn;->Z:Ljava/lang/Object;

    .line 792
    .line 793
    const/4 v11, 0x1

    .line 794
    iput-byte v11, v0, Ljn;->X:B

    .line 795
    .line 796
    invoke-virtual {v2, v0}, Lao;->a(Ls60;)Ljava/lang/Object;

    .line 797
    .line 798
    .line 799
    move-result-object v4

    .line 800
    if-eq v4, v1, :cond_2d

    .line 801
    .line 802
    :goto_15
    check-cast v4, Ljava/lang/Boolean;

    .line 803
    .line 804
    invoke-virtual {v4}, Ljava/lang/Boolean;->booleanValue()Z

    .line 805
    .line 806
    .line 807
    move-result v4

    .line 808
    if-nez v4, :cond_2a

    .line 809
    .line 810
    const-string v4, "CXCP"

    .line 811
    .line 812
    new-instance v5, Ljava/lang/StringBuilder;

    .line 813
    .line 814
    const-string v6, "Failed to await closure from "

    .line 815
    .line 816
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 817
    .line 818
    .line 819
    invoke-virtual {v5, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 820
    .line 821
    .line 822
    const-string v2, "!"

    .line 823
    .line 824
    invoke-virtual {v5, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 825
    .line 826
    .line 827
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 828
    .line 829
    .line 830
    move-result-object v2

    .line 831
    invoke-static {v4, v2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 832
    .line 833
    .line 834
    goto :goto_14

    .line 835
    :cond_2b
    const-string v2, "CXCP"

    .line 836
    .line 837
    const-string v3, "Camera2Backend#shutdownAsync: Closing all cameras (if any)"

    .line 838
    .line 839
    invoke-static {v2, v3}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 840
    .line 841
    .line 842
    iget-object v2, v0, Ljn;->a0:Ljava/lang/Object;

    .line 843
    .line 844
    check-cast v2, Lkn;

    .line 845
    .line 846
    iget-object v2, v2, Lkn;->d:Ltp;

    .line 847
    .line 848
    sget-object v3, Ln13;->a:Ln13;

    .line 849
    .line 850
    iget-object v4, v2, Ltp;->a:Lnf2;

    .line 851
    .line 852
    iget-object v4, v4, Lnf2;->a:Lpv;

    .line 853
    .line 854
    iget-object v4, v4, Lpv;->i:Lp30;

    .line 855
    .line 856
    invoke-virtual {v4, v3}, Loh1;->T(Ljava/lang/Object;)Z

    .line 857
    .line 858
    .line 859
    new-instance v4, Lnd2;

    .line 860
    .line 861
    invoke-direct {v4}, Lnd2;-><init>()V

    .line 862
    .line 863
    .line 864
    iget-object v5, v4, Lnd2;->a:Lp30;

    .line 865
    .line 866
    iget-object v2, v2, Ltp;->f:Ll8;

    .line 867
    .line 868
    iget-object v2, v2, Ll8;->a0:Ljava/lang/Object;

    .line 869
    .line 870
    check-cast v2, Lkl;

    .line 871
    .line 872
    invoke-interface {v2, v4}, Lsj2;->g(Ljava/lang/Object;)Ljava/lang/Object;

    .line 873
    .line 874
    .line 875
    move-result-object v2

    .line 876
    instance-of v2, v2, Lj00;

    .line 877
    .line 878
    if-eqz v2, :cond_2c

    .line 879
    .line 880
    const-string v2, "CXCP"

    .line 881
    .line 882
    const-string v4, "Camera close all request failed!"

    .line 883
    .line 884
    invoke-static {v2, v4}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 885
    .line 886
    .line 887
    invoke-virtual {v5, v3}, Loh1;->T(Ljava/lang/Object;)Z

    .line 888
    .line 889
    .line 890
    :cond_2c
    iput-object v9, v0, Ljn;->Y:Ljava/lang/Object;

    .line 891
    .line 892
    iput-object v9, v0, Ljn;->Z:Ljava/lang/Object;

    .line 893
    .line 894
    const/4 v11, 0x2

    .line 895
    iput-byte v11, v0, Ljn;->X:B

    .line 896
    .line 897
    invoke-virtual {v5, v0}, Loh1;->m(Lq60;)Ljava/lang/Object;

    .line 898
    .line 899
    .line 900
    move-result-object v0

    .line 901
    if-ne v0, v1, :cond_2e

    .line 902
    .line 903
    :cond_2d
    move-object v9, v1

    .line 904
    goto :goto_17

    .line 905
    :cond_2e
    :goto_16
    sget-object v9, Ln13;->a:Ln13;

    .line 906
    .line 907
    :goto_17
    return-object v9

    .line 908
    :catchall_5
    move-exception v0

    .line 909
    monitor-exit v3

    .line 910
    throw v0

    .line 911
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
