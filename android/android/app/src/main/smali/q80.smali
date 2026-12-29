.class public final Lq80;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public X:Z

.field public final synthetic Y:Ljava/lang/Object;

.field public final synthetic Z:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V
    .locals 0

    .line 15
    iput-byte p4, p0, Lq80;->W:B

    iput-object p1, p0, Lq80;->Y:Ljava/lang/Object;

    iput-object p2, p0, Lq80;->Z:Ljava/lang/Object;

    const/4 p1, 0x1

    invoke-direct {p0, p1, p3}, Lht2;-><init>(ILq60;)V

    return-void
.end method

.method public constructor <init>(Lq61;Lcom/margelo/nitro/camera/CameraOrientation;ZLq60;)V
    .locals 1

    .line 1
    const/4 v0, 0x2

    .line 2
    iput-byte v0, p0, Lq80;->W:B

    .line 3
    .line 4
    iput-object p1, p0, Lq80;->Y:Ljava/lang/Object;

    .line 5
    .line 6
    iput-object p2, p0, Lq80;->Z:Ljava/lang/Object;

    .line 7
    .line 8
    iput-boolean p3, p0, Lq80;->X:Z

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
    iget-byte v0, p0, Lq80;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lq80;->Z:Ljava/lang/Object;

    .line 4
    .line 5
    iget-object v2, p0, Lq80;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    new-instance p0, Lq80;

    .line 11
    .line 12
    check-cast v2, Le33;

    .line 13
    .line 14
    check-cast v1, Ljava/util/List;

    .line 15
    .line 16
    const/4 v0, 0x6

    .line 17
    invoke-direct {p0, v2, v1, p1, v0}, Lq80;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 18
    .line 19
    .line 20
    return-object p0

    .line 21
    :pswitch_0
    new-instance p0, Lq80;

    .line 22
    .line 23
    check-cast v2, Ljp2;

    .line 24
    .line 25
    check-cast v1, Ljava/util/ArrayList;

    .line 26
    .line 27
    const/4 v0, 0x5

    .line 28
    invoke-direct {p0, v2, v1, p1, v0}, Lq80;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 29
    .line 30
    .line 31
    return-object p0

    .line 32
    :pswitch_1
    new-instance p0, Lq80;

    .line 33
    .line 34
    check-cast v2, Lkp2;

    .line 35
    .line 36
    check-cast v1, Ljava/util/ArrayList;

    .line 37
    .line 38
    const/4 v0, 0x4

    .line 39
    invoke-direct {p0, v2, v1, p1, v0}, Lq80;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 40
    .line 41
    .line 42
    return-object p0

    .line 43
    :pswitch_2
    new-instance p0, Lq80;

    .line 44
    .line 45
    check-cast v2, Lrl2;

    .line 46
    .line 47
    check-cast v1, Ljava/util/ArrayList;

    .line 48
    .line 49
    const/4 v0, 0x3

    .line 50
    invoke-direct {p0, v2, v1, p1, v0}, Lq80;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 51
    .line 52
    .line 53
    return-object p0

    .line 54
    :pswitch_3
    new-instance v0, Lq80;

    .line 55
    .line 56
    check-cast v2, Lq61;

    .line 57
    .line 58
    check-cast v1, Lcom/margelo/nitro/camera/CameraOrientation;

    .line 59
    .line 60
    iget-boolean p0, p0, Lq80;->X:Z

    .line 61
    .line 62
    invoke-direct {v0, v2, v1, p0, p1}, Lq80;-><init>(Lq61;Lcom/margelo/nitro/camera/CameraOrientation;ZLq60;)V

    .line 63
    .line 64
    .line 65
    return-object v0

    .line 66
    :pswitch_4
    new-instance p0, Lq80;

    .line 67
    .line 68
    check-cast v2, Le51;

    .line 69
    .line 70
    check-cast v1, Lcom/google/mlkit/vision/common/InputImage;

    .line 71
    .line 72
    const/4 v0, 0x1

    .line 73
    invoke-direct {p0, v2, v1, p1, v0}, Lq80;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 74
    .line 75
    .line 76
    return-object p0

    .line 77
    :pswitch_5
    new-instance p0, Lq80;

    .line 78
    .line 79
    check-cast v2, Lwf2;

    .line 80
    .line 81
    check-cast v1, Lkotlin/jvm/functions/Function1;

    .line 82
    .line 83
    const/4 v0, 0x0

    .line 84
    invoke-direct {p0, v2, v1, p1, v0}, Lq80;-><init>(Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 85
    .line 86
    .line 87
    return-object p0

    .line 88
    nop

    .line 89
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lq80;->W:B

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
    invoke-virtual {p0, p1}, Lq80;->create(Lq60;)Lq60;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    check-cast p0, Lq80;

    .line 15
    .line 16
    invoke-virtual {p0, v1}, Lq80;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0

    .line 21
    :pswitch_0
    invoke-virtual {p0, p1}, Lq80;->create(Lq60;)Lq60;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    check-cast p0, Lq80;

    .line 26
    .line 27
    invoke-virtual {p0, v1}, Lq80;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    return-object p0

    .line 32
    :pswitch_1
    invoke-virtual {p0, p1}, Lq80;->create(Lq60;)Lq60;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    check-cast p0, Lq80;

    .line 37
    .line 38
    invoke-virtual {p0, v1}, Lq80;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0

    .line 43
    :pswitch_2
    invoke-virtual {p0, p1}, Lq80;->create(Lq60;)Lq60;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    check-cast p0, Lq80;

    .line 48
    .line 49
    invoke-virtual {p0, v1}, Lq80;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    return-object p0

    .line 54
    :pswitch_3
    invoke-virtual {p0, p1}, Lq80;->create(Lq60;)Lq60;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    check-cast p0, Lq80;

    .line 59
    .line 60
    invoke-virtual {p0, v1}, Lq80;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    const/4 p0, 0x0

    .line 64
    throw p0

    .line 65
    :pswitch_4
    invoke-virtual {p0, p1}, Lq80;->create(Lq60;)Lq60;

    .line 66
    .line 67
    .line 68
    move-result-object p0

    .line 69
    check-cast p0, Lq80;

    .line 70
    .line 71
    invoke-virtual {p0, v1}, Lq80;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    return-object p0

    .line 76
    :pswitch_5
    invoke-virtual {p0, p1}, Lq80;->create(Lq60;)Lq60;

    .line 77
    .line 78
    .line 79
    move-result-object p0

    .line 80
    check-cast p0, Lq80;

    .line 81
    .line 82
    invoke-virtual {p0, v1}, Lq80;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 83
    .line 84
    .line 85
    move-result-object p0

    .line 86
    return-object p0

    .line 87
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 10

    .line 1
    iget-byte v0, p0, Lq80;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    const-string v3, "call to \'resume\' before \'invoke\' with coroutine"

    .line 7
    .line 8
    sget-object v4, Lq70;->W:Lq70;

    .line 9
    .line 10
    const/4 v5, 0x1

    .line 11
    iget-object v6, p0, Lq80;->Z:Ljava/lang/Object;

    .line 12
    .line 13
    iget-object v7, p0, Lq80;->Y:Ljava/lang/Object;

    .line 14
    .line 15
    const/4 v8, 0x0

    .line 16
    packed-switch v0, :pswitch_data_0

    .line 17
    .line 18
    .line 19
    check-cast v7, Le33;

    .line 20
    .line 21
    iget-object v0, v7, Le33;->k:Ljava/util/LinkedHashMap;

    .line 22
    .line 23
    check-cast v6, Ljava/util/List;

    .line 24
    .line 25
    iget-boolean v1, p0, Lq80;->X:Z

    .line 26
    .line 27
    if-eqz v1, :cond_1

    .line 28
    .line 29
    if-ne v1, v5, :cond_0

    .line 30
    .line 31
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 32
    .line 33
    .line 34
    goto/16 :goto_1

    .line 35
    .line 36
    :cond_0
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    move-object p1, v8

    .line 40
    goto/16 :goto_1

    .line 41
    .line 42
    :cond_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 43
    .line 44
    .line 45
    const-string p1, "CXCP"

    .line 46
    .line 47
    invoke-static {p1}, Lzi3;->f(Ljava/lang/String;)Z

    .line 48
    .line 49
    .line 50
    move-result v1

    .line 51
    sget-object v3, Lu23;->X:Lu23;

    .line 52
    .line 53
    if-eqz v1, :cond_2

    .line 54
    .line 55
    new-instance v1, Ljava/lang/StringBuilder;

    .line 56
    .line 57
    const-string v9, "UseCaseCameraRequestControlImpl#removeParametersAsync: ["

    .line 58
    .line 59
    invoke-direct {v1, v9}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 60
    .line 61
    .line 62
    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 63
    .line 64
    .line 65
    const-string v9, "] keys = "

    .line 66
    .line 67
    invoke-virtual {v1, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 68
    .line 69
    .line 70
    invoke-virtual {v1, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 71
    .line 72
    .line 73
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 74
    .line 75
    .line 76
    move-result-object v1

    .line 77
    invoke-static {p1, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 78
    .line 79
    .line 80
    :cond_2
    invoke-virtual {v0, v3}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 81
    .line 82
    .line 83
    move-result-object p1

    .line 84
    if-nez p1, :cond_3

    .line 85
    .line 86
    new-instance p1, Lx23;

    .line 87
    .line 88
    const/16 v1, 0xf

    .line 89
    .line 90
    invoke-direct {p1, v8, v1}, Lx23;-><init>(Lwd2;I)V

    .line 91
    .line 92
    .line 93
    invoke-interface {v0, v3, p1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 94
    .line 95
    .line 96
    :cond_3
    check-cast p1, Lx23;

    .line 97
    .line 98
    new-instance v1, Lxp;

    .line 99
    .line 100
    invoke-direct {v1, v2}, Lxp;-><init>(B)V

    .line 101
    .line 102
    .line 103
    iget-object v2, p1, Lx23;->a:Lxp;

    .line 104
    .line 105
    iget-object v2, v2, Lxp;->X:Lcu1;

    .line 106
    .line 107
    invoke-virtual {v1, v2}, Lxp;->c(Lb50;)V

    .line 108
    .line 109
    .line 110
    invoke-interface {v6}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 111
    .line 112
    .line 113
    move-result-object v2

    .line 114
    :goto_0
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 115
    .line 116
    .line 117
    move-result v6

    .line 118
    if-eqz v6, :cond_4

    .line 119
    .line 120
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 121
    .line 122
    .line 123
    move-result-object v6

    .line 124
    check-cast v6, Landroid/hardware/camera2/CaptureRequest$Key;

    .line 125
    .line 126
    invoke-static {v6}, Llw3;->a(Landroid/hardware/camera2/CaptureRequest$Key;)Lce;

    .line 127
    .line 128
    .line 129
    move-result-object v6

    .line 130
    iget-object v9, v1, Lxp;->X:Lcu1;

    .line 131
    .line 132
    invoke-virtual {v9, v6}, Lcu1;->p(Lce;)V

    .line 133
    .line 134
    .line 135
    goto :goto_0

    .line 136
    :cond_4
    iget-object v2, p1, Lx23;->b:Ljava/util/Map;

    .line 137
    .line 138
    invoke-static {v2}, Lfp1;->l(Ljava/util/Map;)Ljava/util/LinkedHashMap;

    .line 139
    .line 140
    .line 141
    move-result-object v2

    .line 142
    iget-object v6, p1, Lx23;->c:Ljava/util/Set;

    .line 143
    .line 144
    invoke-static {v6}, Lp20;->Z(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 145
    .line 146
    .line 147
    move-result-object v6

    .line 148
    iget-object p1, p1, Lx23;->d:Lwd2;

    .line 149
    .line 150
    new-instance v9, Lx23;

    .line 151
    .line 152
    invoke-direct {v9, v1, v2, v6, p1}, Lx23;-><init>(Lxp;Ljava/util/Map;Ljava/util/Set;Lwd2;)V

    .line 153
    .line 154
    .line 155
    invoke-interface {v0, v3, v9}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 156
    .line 157
    .line 158
    iget-object p1, v7, Le33;->k:Ljava/util/LinkedHashMap;

    .line 159
    .line 160
    invoke-static {p1}, Le33;->n(Ljava/util/LinkedHashMap;)Lx23;

    .line 161
    .line 162
    .line 163
    move-result-object p1

    .line 164
    iput-boolean v5, p0, Lq80;->X:Z

    .line 165
    .line 166
    invoke-virtual {v7, p1, v8, p0}, Le33;->q(Lx23;Ljava/util/LinkedHashSet;Ls60;)Ljava/lang/Object;

    .line 167
    .line 168
    .line 169
    move-result-object p1

    .line 170
    if-ne p1, v4, :cond_5

    .line 171
    .line 172
    move-object p1, v4

    .line 173
    :cond_5
    :goto_1
    return-object p1

    .line 174
    :pswitch_0
    iget-boolean v0, p0, Lq80;->X:Z

    .line 175
    .line 176
    if-eqz v0, :cond_7

    .line 177
    .line 178
    if-ne v0, v5, :cond_6

    .line 179
    .line 180
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 181
    .line 182
    .line 183
    goto :goto_2

    .line 184
    :cond_6
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 185
    .line 186
    .line 187
    move-object p1, v8

    .line 188
    goto :goto_2

    .line 189
    :cond_7
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 190
    .line 191
    .line 192
    check-cast v7, Ljp2;

    .line 193
    .line 194
    check-cast v6, Ljava/util/ArrayList;

    .line 195
    .line 196
    iput-boolean v5, p0, Lq80;->X:Z

    .line 197
    .line 198
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 199
    .line 200
    .line 201
    invoke-static {v7, v6, p0}, Ljp2;->b(Ljp2;Ljava/util/ArrayList;Ls60;)Ljava/lang/Object;

    .line 202
    .line 203
    .line 204
    move-result-object p1

    .line 205
    if-ne p1, v4, :cond_8

    .line 206
    .line 207
    move-object p1, v4

    .line 208
    :cond_8
    :goto_2
    return-object p1

    .line 209
    :pswitch_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 210
    .line 211
    .line 212
    iget-boolean p1, p0, Lq80;->X:Z

    .line 213
    .line 214
    if-eqz p1, :cond_9

    .line 215
    .line 216
    if-eq p1, v5, :cond_a

    .line 217
    .line 218
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 219
    .line 220
    .line 221
    move-object v1, v8

    .line 222
    goto :goto_3

    .line 223
    :cond_9
    check-cast v7, Lkp2;

    .line 224
    .line 225
    check-cast v6, Ljava/util/ArrayList;

    .line 226
    .line 227
    iput-boolean v5, p0, Lq80;->X:Z

    .line 228
    .line 229
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 230
    .line 231
    .line 232
    invoke-static {v7, v6, p0}, Lkp2;->b(Lkp2;Ljava/util/ArrayList;Ls60;)Ljava/lang/Object;

    .line 233
    .line 234
    .line 235
    move-result-object p0

    .line 236
    if-ne p0, v4, :cond_a

    .line 237
    .line 238
    move-object v1, v4

    .line 239
    :cond_a
    :goto_3
    return-object v1

    .line 240
    :pswitch_2
    iget-boolean v0, p0, Lq80;->X:Z

    .line 241
    .line 242
    if-eqz v0, :cond_c

    .line 243
    .line 244
    if-ne v0, v5, :cond_b

    .line 245
    .line 246
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 247
    .line 248
    .line 249
    goto :goto_4

    .line 250
    :cond_b
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 251
    .line 252
    .line 253
    move-object v1, v8

    .line 254
    goto :goto_4

    .line 255
    :cond_c
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 256
    .line 257
    .line 258
    check-cast v7, Lrl2;

    .line 259
    .line 260
    iget-object p1, v7, Lrl2;->a:Ljp2;

    .line 261
    .line 262
    check-cast v6, Ljava/util/ArrayList;

    .line 263
    .line 264
    iput-boolean v5, p0, Lq80;->X:Z

    .line 265
    .line 266
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 267
    .line 268
    .line 269
    new-instance v0, Ljava/lang/StringBuilder;

    .line 270
    .line 271
    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    .line 272
    .line 273
    .line 274
    const-string v3, "DELETE FROM entries WHERE `key` in ("

    .line 275
    .line 276
    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 277
    .line 278
    .line 279
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    .line 280
    .line 281
    .line 282
    move-result v3

    .line 283
    invoke-static {v3, v0}, Lyx3;->a(ILjava/lang/StringBuilder;)V

    .line 284
    .line 285
    .line 286
    const-string v3, ")"

    .line 287
    .line 288
    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 289
    .line 290
    .line 291
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 292
    .line 293
    .line 294
    move-result-object v0

    .line 295
    iget-object p1, p1, Ljp2;->a:Lwf2;

    .line 296
    .line 297
    new-instance v3, Lhp2;

    .line 298
    .line 299
    const/4 v7, 0x2

    .line 300
    invoke-direct {v3, v0, v6, v7}, Lhp2;-><init>(Ljava/lang/String;Ljava/util/ArrayList;B)V

    .line 301
    .line 302
    .line 303
    invoke-static {p0, p1, v3, v2, v5}, Lbz3;->h(Lq60;Lwf2;Lkotlin/jvm/functions/Function1;ZZ)Ljava/lang/Object;

    .line 304
    .line 305
    .line 306
    move-result-object p0

    .line 307
    if-eq p0, v4, :cond_d

    .line 308
    .line 309
    move-object p0, v1

    .line 310
    :cond_d
    if-ne p0, v4, :cond_e

    .line 311
    .line 312
    move-object v1, v4

    .line 313
    :cond_e
    :goto_4
    return-object v1

    .line 314
    :pswitch_3
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 315
    .line 316
    .line 317
    check-cast v7, Lq61;

    .line 318
    .line 319
    check-cast v6, Lcom/margelo/nitro/camera/CameraOrientation;

    .line 320
    .line 321
    iget-boolean p0, p0, Lq80;->X:Z

    .line 322
    .line 323
    invoke-virtual {v7, v6, p0}, Lq61;->rotate(Lcom/margelo/nitro/camera/CameraOrientation;Z)Lcom/margelo/nitro/camera/HybridDepthSpec;

    .line 324
    .line 325
    .line 326
    throw v8

    .line 327
    :pswitch_4
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 328
    .line 329
    .line 330
    iget-boolean v0, p0, Lq80;->X:Z

    .line 331
    .line 332
    if-eqz v0, :cond_f

    .line 333
    .line 334
    if-eq v0, v5, :cond_10

    .line 335
    .line 336
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 337
    .line 338
    .line 339
    move-object v4, v8

    .line 340
    goto :goto_6

    .line 341
    :cond_f
    check-cast v7, Le51;

    .line 342
    .line 343
    iget-object p1, v7, Le51;->W:Lcom/google/mlkit/vision/barcode/BarcodeScanner;

    .line 344
    .line 345
    check-cast v6, Lcom/google/mlkit/vision/common/InputImage;

    .line 346
    .line 347
    invoke-interface {p1, v6}, Lcom/google/mlkit/vision/barcode/BarcodeScanner;->process(Lcom/google/mlkit/vision/common/InputImage;)Ljv2;

    .line 348
    .line 349
    .line 350
    move-result-object p1

    .line 351
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 352
    .line 353
    .line 354
    iput-boolean v5, p0, Lq80;->X:Z

    .line 355
    .line 356
    new-instance v0, Lzw;

    .line 357
    .line 358
    invoke-static {p0}, Lvh3;->b(Lq60;)Lq60;

    .line 359
    .line 360
    .line 361
    move-result-object p0

    .line 362
    invoke-direct {v0, v5, p0}, Lzw;-><init>(ILq60;)V

    .line 363
    .line 364
    .line 365
    invoke-virtual {v0}, Lzw;->t()V

    .line 366
    .line 367
    .line 368
    new-instance p0, La93;

    .line 369
    .line 370
    const/16 v1, 0x1d

    .line 371
    .line 372
    invoke-direct {p0, v0, v1}, La93;-><init>(Ljava/lang/Object;B)V

    .line 373
    .line 374
    .line 375
    check-cast p1, Lf24;

    .line 376
    .line 377
    new-instance v1, Ldq3;

    .line 378
    .line 379
    sget-object v3, Laj3;->a:Lla;

    .line 380
    .line 381
    invoke-direct {v1, v3, p0}, Ldq3;-><init>(Ljava/util/concurrent/Executor;Lcz1;)V

    .line 382
    .line 383
    .line 384
    iget-object p0, p1, Lf24;->b:Lw5;

    .line 385
    .line 386
    invoke-virtual {p0, v1}, Lw5;->m(Luz3;)V

    .line 387
    .line 388
    .line 389
    invoke-virtual {p1}, Lf24;->n()V

    .line 390
    .line 391
    .line 392
    invoke-virtual {v0}, Lzw;->r()Ljava/lang/Object;

    .line 393
    .line 394
    .line 395
    move-result-object p1

    .line 396
    if-eq p1, v4, :cond_12

    .line 397
    .line 398
    :cond_10
    check-cast p1, Ljava/util/List;

    .line 399
    .line 400
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 401
    .line 402
    .line 403
    new-instance p0, Ljava/util/ArrayList;

    .line 404
    .line 405
    const/16 v0, 0xa

    .line 406
    .line 407
    invoke-static {p1, v0}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 408
    .line 409
    .line 410
    move-result v0

    .line 411
    invoke-direct {p0, v0}, Ljava/util/ArrayList;-><init>(I)V

    .line 412
    .line 413
    .line 414
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 415
    .line 416
    .line 417
    move-result-object p1

    .line 418
    :goto_5
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 419
    .line 420
    .line 421
    move-result v0

    .line 422
    if-eqz v0, :cond_11

    .line 423
    .line 424
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 425
    .line 426
    .line 427
    move-result-object v0

    .line 428
    check-cast v0, Lcom/google/mlkit/vision/barcode/common/Barcode;

    .line 429
    .line 430
    new-instance v1, Ld51;

    .line 431
    .line 432
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 433
    .line 434
    .line 435
    invoke-direct {v1, v0}, Ld51;-><init>(Lcom/google/mlkit/vision/barcode/common/Barcode;)V

    .line 436
    .line 437
    .line 438
    invoke-virtual {p0, v1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 439
    .line 440
    .line 441
    goto :goto_5

    .line 442
    :cond_11
    new-array p1, v2, [Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeSpec;

    .line 443
    .line 444
    invoke-virtual {p0, p1}, Ljava/util/ArrayList;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 445
    .line 446
    .line 447
    move-result-object v4

    .line 448
    :cond_12
    :goto_6
    return-object v4

    .line 449
    :pswitch_5
    iget-boolean v0, p0, Lq80;->X:Z

    .line 450
    .line 451
    if-eqz v0, :cond_14

    .line 452
    .line 453
    if-ne v0, v5, :cond_13

    .line 454
    .line 455
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 456
    .line 457
    .line 458
    goto :goto_7

    .line 459
    :cond_13
    invoke-static {v3}, Lyt2;->d(Ljava/lang/String;)V

    .line 460
    .line 461
    .line 462
    move-object p1, v8

    .line 463
    goto :goto_7

    .line 464
    :cond_14
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 465
    .line 466
    .line 467
    check-cast v7, Lwf2;

    .line 468
    .line 469
    check-cast v6, Lkotlin/jvm/functions/Function1;

    .line 470
    .line 471
    new-instance p1, Lp80;

    .line 472
    .line 473
    invoke-direct {p1, v7, v8, v6, v2}, Lp80;-><init>(Lwf2;Lq60;Lkotlin/jvm/functions/Function1;B)V

    .line 474
    .line 475
    .line 476
    iput-boolean v5, p0, Lq80;->X:Z

    .line 477
    .line 478
    invoke-virtual {v7, v2, p1, p0}, Lwf2;->k(ZLkotlin/jvm/functions/Function2;Lq60;)Ljava/lang/Object;

    .line 479
    .line 480
    .line 481
    move-result-object p1

    .line 482
    if-ne p1, v4, :cond_15

    .line 483
    .line 484
    move-object p1, v4

    .line 485
    :cond_15
    :goto_7
    return-object p1

    .line 486
    nop

    .line 487
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
