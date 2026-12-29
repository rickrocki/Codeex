.class public final Lm51;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public X:Z

.field public final synthetic Y:Ljava/lang/Object;

.field public Z:Ljava/lang/Object;

.field public final synthetic a0:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;Lcom/margelo/nitro/core/HybridObject;Lq60;B)V
    .locals 0

    .line 14
    iput-byte p4, p0, Lm51;->W:B

    iput-object p1, p0, Lm51;->a0:Ljava/lang/Object;

    iput-object p2, p0, Lm51;->Y:Ljava/lang/Object;

    const/4 p1, 0x1

    invoke-direct {p0, p1, p3}, Lht2;-><init>(ILq60;)V

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V
    .locals 0

    .line 1
    iput-byte p5, p0, Lm51;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lm51;->Z:Ljava/lang/Object;

    .line 4
    .line 5
    iput-object p2, p0, Lm51;->a0:Ljava/lang/Object;

    .line 6
    .line 7
    iput-object p3, p0, Lm51;->Y:Ljava/lang/Object;

    .line 8
    .line 9
    const/4 p1, 0x1

    .line 10
    invoke-direct {p0, p1, p4}, Lht2;-><init>(ILq60;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 10

    .line 1
    iget-byte v0, p0, Lm51;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lm51;->Y:Ljava/lang/Object;

    .line 4
    .line 5
    iget-object v2, p0, Lm51;->a0:Ljava/lang/Object;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    new-instance v3, Lm51;

    .line 11
    .line 12
    iget-object p0, p0, Lm51;->Z:Ljava/lang/Object;

    .line 13
    .line 14
    move-object v4, p0

    .line 15
    check-cast v4, Lyp;

    .line 16
    .line 17
    move-object v5, v2

    .line 18
    check-cast v5, Le33;

    .line 19
    .line 20
    move-object v6, v1

    .line 21
    check-cast v6, Ljava/util/Map;

    .line 22
    .line 23
    const/4 v8, 0x5

    .line 24
    move-object v7, p1

    .line 25
    invoke-direct/range {v3 .. v8}, Lm51;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 26
    .line 27
    .line 28
    return-object v3

    .line 29
    :pswitch_0
    move-object v8, p1

    .line 30
    new-instance v4, Lm51;

    .line 31
    .line 32
    iget-object p0, p0, Lm51;->Z:Ljava/lang/Object;

    .line 33
    .line 34
    move-object v5, p0

    .line 35
    check-cast v5, Le33;

    .line 36
    .line 37
    move-object v6, v2

    .line 38
    check-cast v6, Ljava/util/Map;

    .line 39
    .line 40
    move-object v7, v1

    .line 41
    check-cast v7, La50;

    .line 42
    .line 43
    const/4 v9, 0x4

    .line 44
    invoke-direct/range {v4 .. v9}, Lm51;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 45
    .line 46
    .line 47
    return-object v4

    .line 48
    :pswitch_1
    move-object v8, p1

    .line 49
    new-instance v4, Lm51;

    .line 50
    .line 51
    iget-object p0, p0, Lm51;->Z:Ljava/lang/Object;

    .line 52
    .line 53
    move-object v5, p0

    .line 54
    check-cast v5, Lr12;

    .line 55
    .line 56
    move-object v6, v2

    .line 57
    check-cast v6, Lty2;

    .line 58
    .line 59
    move-object v7, v1

    .line 60
    check-cast v7, Lkotlin/jvm/functions/Function2;

    .line 61
    .line 62
    const/4 v9, 0x3

    .line 63
    invoke-direct/range {v4 .. v9}, Lm51;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 64
    .line 65
    .line 66
    return-object v4

    .line 67
    :pswitch_2
    move-object v8, p1

    .line 68
    new-instance p0, Lm51;

    .line 69
    .line 70
    check-cast v2, Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;

    .line 71
    .line 72
    check-cast v1, Lcom/margelo/nitro/camera/c;

    .line 73
    .line 74
    const/4 p1, 0x2

    .line 75
    invoke-direct {p0, v2, v1, v8, p1}, Lm51;-><init>(Ljava/lang/Object;Lcom/margelo/nitro/core/HybridObject;Lq60;B)V

    .line 76
    .line 77
    .line 78
    return-object p0

    .line 79
    :pswitch_3
    move-object v8, p1

    .line 80
    new-instance v4, Lm51;

    .line 81
    .line 82
    iget-object p0, p0, Lm51;->Z:Ljava/lang/Object;

    .line 83
    .line 84
    move-object v5, p0

    .line 85
    check-cast v5, Lcom/margelo/nitro/camera/HybridMeteringPointSpec;

    .line 86
    .line 87
    move-object v6, v2

    .line 88
    check-cast v6, Lcom/margelo/nitro/camera/FocusOptions;

    .line 89
    .line 90
    move-object v7, v1

    .line 91
    check-cast v7, Lr51;

    .line 92
    .line 93
    const/4 v9, 0x1

    .line 94
    invoke-direct/range {v4 .. v9}, Lm51;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 95
    .line 96
    .line 97
    return-object v4

    .line 98
    :pswitch_4
    move-object v8, p1

    .line 99
    new-instance p0, Lm51;

    .line 100
    .line 101
    check-cast v2, Lcom/margelo/nitro/camera/CameraControllerConfiguration;

    .line 102
    .line 103
    check-cast v1, Lr51;

    .line 104
    .line 105
    const/4 p1, 0x0

    .line 106
    invoke-direct {p0, v2, v1, v8, p1}, Lm51;-><init>(Ljava/lang/Object;Lcom/margelo/nitro/core/HybridObject;Lq60;B)V

    .line 107
    .line 108
    .line 109
    return-object p0

    .line 110
    nop

    .line 111
    :pswitch_data_0
    .packed-switch 0x0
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
    iget-byte v0, p0, Lm51;->W:B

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
    invoke-virtual {p0, p1}, Lm51;->create(Lq60;)Lq60;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    check-cast p0, Lm51;

    .line 15
    .line 16
    invoke-virtual {p0, v1}, Lm51;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0

    .line 21
    :pswitch_0
    invoke-virtual {p0, p1}, Lm51;->create(Lq60;)Lq60;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    check-cast p0, Lm51;

    .line 26
    .line 27
    invoke-virtual {p0, v1}, Lm51;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    return-object p0

    .line 32
    :pswitch_1
    invoke-virtual {p0, p1}, Lm51;->create(Lq60;)Lq60;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    check-cast p0, Lm51;

    .line 37
    .line 38
    invoke-virtual {p0, v1}, Lm51;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0

    .line 43
    :pswitch_2
    invoke-virtual {p0, p1}, Lm51;->create(Lq60;)Lq60;

    .line 44
    .line 45
    .line 46
    move-result-object p0

    .line 47
    check-cast p0, Lm51;

    .line 48
    .line 49
    invoke-virtual {p0, v1}, Lm51;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    return-object p0

    .line 54
    :pswitch_3
    invoke-virtual {p0, p1}, Lm51;->create(Lq60;)Lq60;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    check-cast p0, Lm51;

    .line 59
    .line 60
    invoke-virtual {p0, v1}, Lm51;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    move-result-object p0

    .line 64
    return-object p0

    .line 65
    :pswitch_4
    invoke-virtual {p0, p1}, Lm51;->create(Lq60;)Lq60;

    .line 66
    .line 67
    .line 68
    move-result-object p0

    .line 69
    check-cast p0, Lm51;

    .line 70
    .line 71
    invoke-virtual {p0, v1}, Lm51;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    return-object p0

    .line 76
    nop

    .line 77
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-byte v1, v0, Lm51;->W:B

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    const/4 v3, 0x1

    .line 7
    const/4 v4, 0x0

    .line 8
    packed-switch v1, :pswitch_data_0

    .line 9
    .line 10
    .line 11
    iget-object v1, v0, Lm51;->a0:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast v1, Le33;

    .line 14
    .line 15
    const-string v5, "CXCP"

    .line 16
    .line 17
    iget-object v6, v0, Lm51;->Z:Ljava/lang/Object;

    .line 18
    .line 19
    check-cast v6, Lyp;

    .line 20
    .line 21
    sget-object v7, Lq70;->W:Lq70;

    .line 22
    .line 23
    iget-boolean v8, v0, Lm51;->X:Z

    .line 24
    .line 25
    if-eqz v8, :cond_1

    .line 26
    .line 27
    if-ne v8, v3, :cond_0

    .line 28
    .line 29
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 30
    .line 31
    .line 32
    move-object/from16 v0, p1

    .line 33
    .line 34
    goto/16 :goto_3

    .line 35
    .line 36
    :cond_0
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 37
    .line 38
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 39
    .line 40
    .line 41
    move-object v0, v4

    .line 42
    goto/16 :goto_3

    .line 43
    .line 44
    :cond_1
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    invoke-static {v5}, Lzi3;->f(Ljava/lang/String;)Z

    .line 48
    .line 49
    .line 50
    move-result v8

    .line 51
    if-eqz v8, :cond_2

    .line 52
    .line 53
    const-string v8, "UseCaseCameraRequestControlImpl#updateCamera2ConfigAsync"

    .line 54
    .line 55
    invoke-static {v5, v8}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 56
    .line 57
    .line 58
    :cond_2
    new-instance v5, Lyp;

    .line 59
    .line 60
    const/16 v8, 0x8

    .line 61
    .line 62
    invoke-direct {v5, v6, v8}, Lcg2;-><init>(Ljava/lang/Object;B)V

    .line 63
    .line 64
    .line 65
    new-instance v8, Ljava/util/LinkedHashSet;

    .line 66
    .line 67
    invoke-direct {v8}, Ljava/util/LinkedHashSet;-><init>()V

    .line 68
    .line 69
    .line 70
    invoke-static {v5}, Lyp;->V(Lyp;)Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;

    .line 71
    .line 72
    .line 73
    move-result-object v9

    .line 74
    if-eqz v9, :cond_4

    .line 75
    .line 76
    new-instance v10, Lgw;

    .line 77
    .line 78
    invoke-direct {v10, v9}, Lgw;-><init>(Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;)V

    .line 79
    .line 80
    .line 81
    invoke-static {v10}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 82
    .line 83
    .line 84
    move-result-object v9

    .line 85
    invoke-static {}, Lif0;->a()Lif0;

    .line 86
    .line 87
    .line 88
    move-result-object v10

    .line 89
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 90
    .line 91
    .line 92
    new-instance v11, Lpq;

    .line 93
    .line 94
    invoke-direct {v11}, Lpq;-><init>()V

    .line 95
    .line 96
    .line 97
    invoke-interface {v9}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 98
    .line 99
    .line 100
    move-result-object v9

    .line 101
    :goto_0
    invoke-interface {v9}, Ljava/util/Iterator;->hasNext()Z

    .line 102
    .line 103
    .line 104
    move-result v12

    .line 105
    if-eqz v12, :cond_3

    .line 106
    .line 107
    invoke-interface {v9}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 108
    .line 109
    .line 110
    move-result-object v12

    .line 111
    check-cast v12, Lqq;

    .line 112
    .line 113
    invoke-virtual {v11, v12, v10}, Lpq;->a(Lqq;Ljava/util/concurrent/Executor;)V

    .line 114
    .line 115
    .line 116
    goto :goto_0

    .line 117
    :cond_3
    invoke-interface {v8, v11}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 118
    .line 119
    .line 120
    :cond_4
    invoke-static {v5}, Lyp;->W(Lyp;)Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;

    .line 121
    .line 122
    .line 123
    move-result-object v9

    .line 124
    if-eqz v9, :cond_6

    .line 125
    .line 126
    new-instance v10, Lgw;

    .line 127
    .line 128
    invoke-direct {v10, v9}, Lgw;-><init>(Landroid/hardware/camera2/CameraCaptureSession$CaptureCallback;)V

    .line 129
    .line 130
    .line 131
    invoke-static {v10}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 132
    .line 133
    .line 134
    move-result-object v9

    .line 135
    invoke-static {}, Lif0;->a()Lif0;

    .line 136
    .line 137
    .line 138
    move-result-object v10

    .line 139
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 140
    .line 141
    .line 142
    new-instance v11, Lpq;

    .line 143
    .line 144
    invoke-direct {v11}, Lpq;-><init>()V

    .line 145
    .line 146
    .line 147
    invoke-interface {v9}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 148
    .line 149
    .line 150
    move-result-object v9

    .line 151
    :goto_1
    invoke-interface {v9}, Ljava/util/Iterator;->hasNext()Z

    .line 152
    .line 153
    .line 154
    move-result v12

    .line 155
    if-eqz v12, :cond_5

    .line 156
    .line 157
    invoke-interface {v9}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 158
    .line 159
    .line 160
    move-result-object v12

    .line 161
    check-cast v12, Lqq;

    .line 162
    .line 163
    invoke-virtual {v11, v12, v10}, Lpq;->a(Lqq;Ljava/util/concurrent/Executor;)V

    .line 164
    .line 165
    .line 166
    goto :goto_1

    .line 167
    :cond_5
    invoke-interface {v8, v11}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 168
    .line 169
    .line 170
    :cond_6
    sget-object v9, Lyp;->f0:Lce;

    .line 171
    .line 172
    invoke-interface {v6, v9}, Lb50;->h(Lce;)Z

    .line 173
    .line 174
    .line 175
    move-result v9

    .line 176
    if-eqz v9, :cond_7

    .line 177
    .line 178
    const/4 v9, -0x1

    .line 179
    invoke-virtual {v5, v9}, Lyp;->U(I)I

    .line 180
    .line 181
    .line 182
    move-result v5

    .line 183
    new-instance v9, Lwd2;

    .line 184
    .line 185
    invoke-direct {v9, v5}, Lwd2;-><init>(I)V

    .line 186
    .line 187
    .line 188
    goto :goto_2

    .line 189
    :cond_7
    move-object v9, v4

    .line 190
    :goto_2
    iget-object v5, v1, Le33;->k:Ljava/util/LinkedHashMap;

    .line 191
    .line 192
    sget-object v10, Lu23;->Y:Lu23;

    .line 193
    .line 194
    new-instance v11, Lx23;

    .line 195
    .line 196
    sget-object v12, Le33;->l:Lp30;

    .line 197
    .line 198
    new-instance v12, Lxp;

    .line 199
    .line 200
    invoke-direct {v12, v2}, Lxp;-><init>(B)V

    .line 201
    .line 202
    .line 203
    invoke-virtual {v12, v6}, Lxp;->c(Lb50;)V

    .line 204
    .line 205
    .line 206
    iget-object v2, v0, Lm51;->Y:Ljava/lang/Object;

    .line 207
    .line 208
    check-cast v2, Ljava/util/Map;

    .line 209
    .line 210
    new-instance v6, Ljava/util/LinkedHashMap;

    .line 211
    .line 212
    invoke-direct {v6, v2}, Ljava/util/LinkedHashMap;-><init>(Ljava/util/Map;)V

    .line 213
    .line 214
    .line 215
    invoke-direct {v11, v12, v6, v8, v9}, Lx23;-><init>(Lxp;Ljava/util/Map;Ljava/util/Set;Lwd2;)V

    .line 216
    .line 217
    .line 218
    invoke-interface {v5, v10, v11}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 219
    .line 220
    .line 221
    iget-object v2, v1, Le33;->k:Ljava/util/LinkedHashMap;

    .line 222
    .line 223
    invoke-static {v2}, Le33;->n(Ljava/util/LinkedHashMap;)Lx23;

    .line 224
    .line 225
    .line 226
    move-result-object v2

    .line 227
    iput-boolean v3, v0, Lm51;->X:Z

    .line 228
    .line 229
    invoke-virtual {v1, v2, v4, v0}, Le33;->q(Lx23;Ljava/util/LinkedHashSet;Ls60;)Ljava/lang/Object;

    .line 230
    .line 231
    .line 232
    move-result-object v0

    .line 233
    if-ne v0, v7, :cond_8

    .line 234
    .line 235
    move-object v0, v7

    .line 236
    :cond_8
    :goto_3
    return-object v0

    .line 237
    :pswitch_0
    sget-object v1, Lq70;->W:Lq70;

    .line 238
    .line 239
    iget-boolean v2, v0, Lm51;->X:Z

    .line 240
    .line 241
    if-eqz v2, :cond_a

    .line 242
    .line 243
    if-ne v2, v3, :cond_9

    .line 244
    .line 245
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 246
    .line 247
    .line 248
    move-object/from16 v0, p1

    .line 249
    .line 250
    goto :goto_4

    .line 251
    :cond_9
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 252
    .line 253
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 254
    .line 255
    .line 256
    move-object v0, v4

    .line 257
    goto :goto_4

    .line 258
    :cond_a
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 259
    .line 260
    .line 261
    iget-object v2, v0, Lm51;->Z:Ljava/lang/Object;

    .line 262
    .line 263
    check-cast v2, Le33;

    .line 264
    .line 265
    iget-object v4, v0, Lm51;->a0:Ljava/lang/Object;

    .line 266
    .line 267
    check-cast v4, Ljava/util/Map;

    .line 268
    .line 269
    iget-object v5, v0, Lm51;->Y:Ljava/lang/Object;

    .line 270
    .line 271
    check-cast v5, La50;

    .line 272
    .line 273
    iput-boolean v3, v0, Lm51;->X:Z

    .line 274
    .line 275
    sget-object v3, Le33;->l:Lp30;

    .line 276
    .line 277
    invoke-virtual {v2, v4, v5, v0}, Le33;->p(Ljava/util/Map;La50;Lht2;)Ljava/lang/Object;

    .line 278
    .line 279
    .line 280
    move-result-object v0

    .line 281
    if-ne v0, v1, :cond_b

    .line 282
    .line 283
    move-object v0, v1

    .line 284
    :cond_b
    :goto_4
    return-object v0

    .line 285
    :pswitch_1
    sget-object v1, Lq70;->W:Lq70;

    .line 286
    .line 287
    iget-boolean v2, v0, Lm51;->X:Z

    .line 288
    .line 289
    if-eqz v2, :cond_d

    .line 290
    .line 291
    if-ne v2, v3, :cond_c

    .line 292
    .line 293
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 294
    .line 295
    .line 296
    move-object/from16 v0, p1

    .line 297
    .line 298
    goto :goto_5

    .line 299
    :cond_c
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 300
    .line 301
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 302
    .line 303
    .line 304
    move-object v0, v4

    .line 305
    goto :goto_5

    .line 306
    :cond_d
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 307
    .line 308
    .line 309
    iget-object v2, v0, Lm51;->Z:Ljava/lang/Object;

    .line 310
    .line 311
    check-cast v2, Lr12;

    .line 312
    .line 313
    iget-object v4, v0, Lm51;->a0:Ljava/lang/Object;

    .line 314
    .line 315
    check-cast v4, Lty2;

    .line 316
    .line 317
    iget-object v5, v0, Lm51;->Y:Ljava/lang/Object;

    .line 318
    .line 319
    check-cast v5, Lkotlin/jvm/functions/Function2;

    .line 320
    .line 321
    iput-boolean v3, v0, Lm51;->X:Z

    .line 322
    .line 323
    invoke-virtual {v2, v4, v5, v0}, Lr12;->d(Lty2;Lkotlin/jvm/functions/Function2;Ls60;)Ljava/lang/Object;

    .line 324
    .line 325
    .line 326
    move-result-object v0

    .line 327
    if-ne v0, v1, :cond_e

    .line 328
    .line 329
    move-object v0, v1

    .line 330
    :cond_e
    :goto_5
    return-object v0

    .line 331
    :pswitch_2
    sget-object v1, Lq70;->W:Lq70;

    .line 332
    .line 333
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 334
    .line 335
    .line 336
    iget-boolean v5, v0, Lm51;->X:Z

    .line 337
    .line 338
    if-eqz v5, :cond_10

    .line 339
    .line 340
    if-ne v5, v3, :cond_f

    .line 341
    .line 342
    iget-object v0, v0, Lm51;->Z:Ljava/lang/Object;

    .line 343
    .line 344
    check-cast v0, Lzs;

    .line 345
    .line 346
    move-object v5, v0

    .line 347
    move-object/from16 v0, p1

    .line 348
    .line 349
    goto/16 :goto_8

    .line 350
    .line 351
    :cond_f
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 352
    .line 353
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 354
    .line 355
    .line 356
    goto/16 :goto_c

    .line 357
    .line 358
    :cond_10
    iget-object v5, v0, Lm51;->a0:Ljava/lang/Object;

    .line 359
    .line 360
    check-cast v5, Lcom/margelo/nitro/camera/HybridCameraDeviceSpec;

    .line 361
    .line 362
    instance-of v6, v5, Lsu1;

    .line 363
    .line 364
    if-eqz v6, :cond_11

    .line 365
    .line 366
    check-cast v5, Lsu1;

    .line 367
    .line 368
    goto :goto_6

    .line 369
    :cond_11
    move-object v5, v4

    .line 370
    :goto_6
    if-eqz v5, :cond_1c

    .line 371
    .line 372
    invoke-interface {v5}, Lsu1;->a()Lzs;

    .line 373
    .line 374
    .line 375
    move-result-object v5

    .line 376
    sget-object v6, Lcom/margelo/nitro/NitroModules;->Companion:Lcw1;

    .line 377
    .line 378
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 379
    .line 380
    .line 381
    invoke-static {}, Lcom/margelo/nitro/NitroModules;->access$getApplicationContext$cp()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 382
    .line 383
    .line 384
    move-result-object v6

    .line 385
    if-eqz v6, :cond_1b

    .line 386
    .line 387
    iget-object v4, v0, Lm51;->Y:Ljava/lang/Object;

    .line 388
    .line 389
    check-cast v4, Lcom/margelo/nitro/camera/c;

    .line 390
    .line 391
    iget-object v4, v4, Lcom/margelo/nitro/camera/c;->W:Lu52;

    .line 392
    .line 393
    iput-object v5, v0, Lm51;->Z:Ljava/lang/Object;

    .line 394
    .line 395
    iput-boolean v3, v0, Lm51;->X:Z

    .line 396
    .line 397
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 398
    .line 399
    .line 400
    sget-object v7, Lyp0;->c:Ljava/lang/Object;

    .line 401
    .line 402
    monitor-enter v7

    .line 403
    :try_start_0
    invoke-static {v6}, Lp60;->a(Landroid/content/Context;)Landroid/content/Context;

    .line 404
    .line 405
    .line 406
    sget v6, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 407
    .line 408
    const/16 v8, 0x21

    .line 409
    .line 410
    if-ge v6, v8, :cond_13

    .line 411
    .line 412
    sget-object v6, Lxp0;->X:Lxp0;

    .line 413
    .line 414
    monitor-enter v7
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 415
    :try_start_1
    sget-object v8, Lyp0;->e:Lyp0;

    .line 416
    .line 417
    if-nez v8, :cond_12

    .line 418
    .line 419
    new-instance v8, Lyp0;

    .line 420
    .line 421
    invoke-direct {v8, v6, v4}, Lyp0;-><init>(Lxp0;Lru;)V

    .line 422
    .line 423
    .line 424
    sput-object v8, Lyp0;->e:Lyp0;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 425
    .line 426
    :cond_12
    :try_start_2
    monitor-exit v7

    .line 427
    invoke-static {v8}, Lxf2;->e(Ljava/lang/Object;)Lud1;

    .line 428
    .line 429
    .line 430
    move-result-object v4

    .line 431
    goto :goto_7

    .line 432
    :catchall_0
    move-exception v0

    .line 433
    monitor-exit v7

    .line 434
    throw v0

    .line 435
    :cond_13
    sget-object v6, Lyp0;->d:Lfn;

    .line 436
    .line 437
    if-nez v6, :cond_14

    .line 438
    .line 439
    new-instance v6, Lb70;

    .line 440
    .line 441
    const/16 v8, 0x9

    .line 442
    .line 443
    invoke-direct {v6, v4, v8}, Lb70;-><init>(Ljava/lang/Object;B)V

    .line 444
    .line 445
    .line 446
    invoke-static {v6}, Lkw3;->a(Ldn;)Lfn;

    .line 447
    .line 448
    .line 449
    move-result-object v4

    .line 450
    sput-object v4, Lyp0;->d:Lfn;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 451
    .line 452
    goto :goto_7

    .line 453
    :cond_14
    move-object v4, v6

    .line 454
    :goto_7
    monitor-exit v7

    .line 455
    invoke-static {v4, v0}, Lti3;->a(Lom1;Lht2;)Ljava/lang/Object;

    .line 456
    .line 457
    .line 458
    move-result-object v0

    .line 459
    if-ne v0, v1, :cond_15

    .line 460
    .line 461
    move-object v4, v1

    .line 462
    goto/16 :goto_c

    .line 463
    .line 464
    :cond_15
    :goto_8
    check-cast v0, Lyp0;

    .line 465
    .line 466
    sget-object v1, Lcom/margelo/nitro/camera/c;->Y:[Ljava/lang/Integer;

    .line 467
    .line 468
    new-instance v4, Ljava/util/ArrayList;

    .line 469
    .line 470
    invoke-direct {v4}, Ljava/util/ArrayList;-><init>()V

    .line 471
    .line 472
    .line 473
    move v6, v2

    .line 474
    :goto_9
    const/4 v7, 0x5

    .line 475
    if-ge v6, v7, :cond_19

    .line 476
    .line 477
    aget-object v7, v1, v6

    .line 478
    .line 479
    invoke-virtual {v7}, Ljava/lang/Number;->intValue()I

    .line 480
    .line 481
    .line 482
    move-result v8

    .line 483
    invoke-interface {v5}, Lzs;->j()Lyu;

    .line 484
    .line 485
    .line 486
    move-result-object v9

    .line 487
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 488
    .line 489
    .line 490
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 491
    .line 492
    .line 493
    if-nez v8, :cond_16

    .line 494
    .line 495
    move v8, v3

    .line 496
    goto :goto_a

    .line 497
    :cond_16
    iget-object v10, v0, Lyp0;->a:Lxp0;

    .line 498
    .line 499
    sget-object v11, Lxp0;->W:Lxp0;

    .line 500
    .line 501
    if-eq v10, v11, :cond_17

    .line 502
    .line 503
    move v8, v2

    .line 504
    goto :goto_a

    .line 505
    :cond_17
    iget-object v10, v0, Lyp0;->b:Lmj3;

    .line 506
    .line 507
    invoke-static {v9}, Lag3;->L(Lyu;)Lag3;

    .line 508
    .line 509
    .line 510
    move-result-object v9

    .line 511
    invoke-static {v8}, Lmj3;->p(I)Lip0;

    .line 512
    .line 513
    .line 514
    move-result-object v8

    .line 515
    iget-object v11, v9, Lag3;->X:Ljava/lang/Object;

    .line 516
    .line 517
    check-cast v11, Ljava/util/LinkedHashSet;

    .line 518
    .line 519
    invoke-virtual {v11, v8}, Ljava/util/AbstractCollection;->add(Ljava/lang/Object;)Z

    .line 520
    .line 521
    .line 522
    invoke-virtual {v9}, Lag3;->G()Lyu;

    .line 523
    .line 524
    .line 525
    move-result-object v8

    .line 526
    iget-object v9, v10, Lmj3;->Y:Ljava/lang/Object;

    .line 527
    .line 528
    check-cast v9, Lru;

    .line 529
    .line 530
    invoke-interface {v9}, Lru;->a()Ljava/util/ArrayList;

    .line 531
    .line 532
    .line 533
    move-result-object v9

    .line 534
    invoke-virtual {v8, v9}, Lyu;->a(Ljava/util/List;)Ljava/util/List;

    .line 535
    .line 536
    .line 537
    move-result-object v8

    .line 538
    invoke-interface {v8}, Ljava/util/List;->isEmpty()Z

    .line 539
    .line 540
    .line 541
    move-result v8

    .line 542
    xor-int/2addr v8, v3

    .line 543
    :goto_a
    if-eqz v8, :cond_18

    .line 544
    .line 545
    invoke-virtual {v4, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 546
    .line 547
    .line 548
    :cond_18
    add-int/lit8 v6, v6, 0x1

    .line 549
    .line 550
    goto :goto_9

    .line 551
    :cond_19
    invoke-virtual {v4}, Ljava/util/ArrayList;->size()I

    .line 552
    .line 553
    .line 554
    move-result v1

    .line 555
    new-array v3, v1, [Lcom/margelo/nitro/camera/HybridCameraExtensionSpec;

    .line 556
    .line 557
    :goto_b
    if-ge v2, v1, :cond_1a

    .line 558
    .line 559
    invoke-virtual {v4, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 560
    .line 561
    .line 562
    move-result-object v6

    .line 563
    check-cast v6, Ljava/lang/Number;

    .line 564
    .line 565
    invoke-virtual {v6}, Ljava/lang/Number;->intValue()I

    .line 566
    .line 567
    .line 568
    move-result v6

    .line 569
    new-instance v7, Lz51;

    .line 570
    .line 571
    invoke-direct {v7, v5, v0, v6}, Lz51;-><init>(Lzs;Lyp0;I)V

    .line 572
    .line 573
    .line 574
    aput-object v7, v3, v2

    .line 575
    .line 576
    add-int/lit8 v2, v2, 0x1

    .line 577
    .line 578
    goto :goto_b

    .line 579
    :cond_1a
    move-object v4, v3

    .line 580
    goto :goto_c

    .line 581
    :catchall_1
    move-exception v0

    .line 582
    monitor-exit v7

    .line 583
    throw v0

    .line 584
    :cond_1b
    const-string v0, "No ApplicationContext set!"

    .line 585
    .line 586
    invoke-static {v0}, Lw41;->d(Ljava/lang/String;)V

    .line 587
    .line 588
    .line 589
    goto :goto_c

    .line 590
    :cond_1c
    const-string v0, "Camera is not an instance of `NativeCameraDevice`!"

    .line 591
    .line 592
    invoke-static {v0}, Lw41;->d(Ljava/lang/String;)V

    .line 593
    .line 594
    .line 595
    :goto_c
    return-object v4

    .line 596
    :pswitch_3
    iget-object v1, v0, Lm51;->Y:Ljava/lang/Object;

    .line 597
    .line 598
    check-cast v1, Lr51;

    .line 599
    .line 600
    iget-object v1, v1, Lr51;->W:Lfq;

    .line 601
    .line 602
    iget-object v5, v0, Lm51;->a0:Ljava/lang/Object;

    .line 603
    .line 604
    check-cast v5, Lcom/margelo/nitro/camera/FocusOptions;

    .line 605
    .line 606
    sget-object v6, Lq70;->W:Lq70;

    .line 607
    .line 608
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 609
    .line 610
    .line 611
    iget-boolean v7, v0, Lm51;->X:Z

    .line 612
    .line 613
    if-eqz v7, :cond_1d

    .line 614
    .line 615
    if-eq v7, v3, :cond_2f

    .line 616
    .line 617
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 618
    .line 619
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 620
    .line 621
    .line 622
    goto/16 :goto_15

    .line 623
    .line 624
    :cond_1d
    iget-object v7, v0, Lm51;->Z:Ljava/lang/Object;

    .line 625
    .line 626
    check-cast v7, Lcom/margelo/nitro/camera/HybridMeteringPointSpec;

    .line 627
    .line 628
    instance-of v8, v7, Lf81;

    .line 629
    .line 630
    if-eqz v8, :cond_1e

    .line 631
    .line 632
    check-cast v7, Lf81;

    .line 633
    .line 634
    goto :goto_d

    .line 635
    :cond_1e
    move-object v7, v4

    .line 636
    :goto_d
    if-eqz v7, :cond_32

    .line 637
    .line 638
    iget-object v7, v7, Lf81;->Z:Lns1;

    .line 639
    .line 640
    invoke-virtual {v5}, Lcom/margelo/nitro/camera/FocusOptions;->getModes()[Lcom/margelo/nitro/camera/MeteringMode;

    .line 641
    .line 642
    .line 643
    move-result-object v8

    .line 644
    const/4 v9, 0x4

    .line 645
    const/4 v10, 0x2

    .line 646
    const/4 v11, 0x3

    .line 647
    if-nez v8, :cond_24

    .line 648
    .line 649
    sget-object v8, Lcom/margelo/nitro/camera/MeteringMode;->AE:Lcom/margelo/nitro/camera/MeteringMode;

    .line 650
    .line 651
    sget-object v12, Lcom/margelo/nitro/camera/MeteringMode;->AF:Lcom/margelo/nitro/camera/MeteringMode;

    .line 652
    .line 653
    sget-object v13, Lcom/margelo/nitro/camera/MeteringMode;->AWB:Lcom/margelo/nitro/camera/MeteringMode;

    .line 654
    .line 655
    filled-new-array {v8, v12, v13}, [Lcom/margelo/nitro/camera/MeteringMode;

    .line 656
    .line 657
    .line 658
    move-result-object v8

    .line 659
    new-instance v12, Ljava/util/ArrayList;

    .line 660
    .line 661
    invoke-direct {v12}, Ljava/util/ArrayList;-><init>()V

    .line 662
    .line 663
    .line 664
    move v13, v2

    .line 665
    :goto_e
    if-ge v13, v11, :cond_23

    .line 666
    .line 667
    aget-object v14, v8, v13

    .line 668
    .line 669
    new-instance v15, Leu0;

    .line 670
    .line 671
    invoke-virtual {v14}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 672
    .line 673
    .line 674
    sget-object v16, Lms1;->a:[I

    .line 675
    .line 676
    invoke-virtual {v14}, Ljava/lang/Enum;->ordinal()I

    .line 677
    .line 678
    .line 679
    move-result v17

    .line 680
    move-object/from16 v18, v4

    .line 681
    .line 682
    aget v4, v16, v17

    .line 683
    .line 684
    if-eq v4, v3, :cond_21

    .line 685
    .line 686
    if-eq v4, v10, :cond_20

    .line 687
    .line 688
    if-ne v4, v11, :cond_1f

    .line 689
    .line 690
    move v4, v9

    .line 691
    goto :goto_f

    .line 692
    :cond_1f
    invoke-static {v14}, Loy3;->c(Ljava/lang/Object;)V

    .line 693
    .line 694
    .line 695
    throw v18

    .line 696
    :cond_20
    move v4, v3

    .line 697
    goto :goto_f

    .line 698
    :cond_21
    move v4, v10

    .line 699
    :goto_f
    invoke-direct {v15, v7, v4}, Leu0;-><init>(Lns1;I)V

    .line 700
    .line 701
    .line 702
    new-instance v4, Leu0;

    .line 703
    .line 704
    invoke-direct {v4, v15}, Leu0;-><init>(Leu0;)V

    .line 705
    .line 706
    .line 707
    invoke-interface {v1}, Lfq;->a()Lzs;

    .line 708
    .line 709
    .line 710
    move-result-object v15

    .line 711
    invoke-interface {v15, v4}, Lzs;->y(Leu0;)Z

    .line 712
    .line 713
    .line 714
    move-result v4

    .line 715
    if-eqz v4, :cond_22

    .line 716
    .line 717
    invoke-virtual {v12, v14}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 718
    .line 719
    .line 720
    :cond_22
    add-int/lit8 v13, v13, 0x1

    .line 721
    .line 722
    move-object/from16 v4, v18

    .line 723
    .line 724
    goto :goto_e

    .line 725
    :cond_23
    move-object/from16 v18, v4

    .line 726
    .line 727
    new-array v4, v2, [Lcom/margelo/nitro/camera/MeteringMode;

    .line 728
    .line 729
    invoke-virtual {v12, v4}, Ljava/util/ArrayList;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 730
    .line 731
    .line 732
    move-result-object v4

    .line 733
    move-object v8, v4

    .line 734
    check-cast v8, [Lcom/margelo/nitro/camera/MeteringMode;

    .line 735
    .line 736
    goto :goto_10

    .line 737
    :cond_24
    move-object/from16 v18, v4

    .line 738
    .line 739
    :goto_10
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 740
    .line 741
    .line 742
    array-length v4, v8

    .line 743
    if-eqz v4, :cond_31

    .line 744
    .line 745
    array-length v4, v8

    .line 746
    move v12, v2

    .line 747
    move v13, v12

    .line 748
    :goto_11
    if-ge v12, v4, :cond_28

    .line 749
    .line 750
    aget-object v14, v8, v12

    .line 751
    .line 752
    invoke-virtual {v14}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 753
    .line 754
    .line 755
    sget-object v15, Lms1;->a:[I

    .line 756
    .line 757
    invoke-virtual {v14}, Ljava/lang/Enum;->ordinal()I

    .line 758
    .line 759
    .line 760
    move-result v16

    .line 761
    aget v15, v15, v16

    .line 762
    .line 763
    if-eq v15, v3, :cond_27

    .line 764
    .line 765
    if-eq v15, v10, :cond_26

    .line 766
    .line 767
    if-ne v15, v11, :cond_25

    .line 768
    .line 769
    move v14, v9

    .line 770
    goto :goto_12

    .line 771
    :cond_25
    invoke-static {v14}, Loy3;->c(Ljava/lang/Object;)V

    .line 772
    .line 773
    .line 774
    throw v18

    .line 775
    :cond_26
    move v14, v3

    .line 776
    goto :goto_12

    .line 777
    :cond_27
    move v14, v10

    .line 778
    :goto_12
    or-int/2addr v13, v14

    .line 779
    add-int/lit8 v12, v12, 0x1

    .line 780
    .line 781
    goto :goto_11

    .line 782
    :cond_28
    invoke-virtual {v5}, Lcom/margelo/nitro/camera/FocusOptions;->getAdaptiveness()Lcom/margelo/nitro/camera/SceneAdaptiveness;

    .line 783
    .line 784
    .line 785
    move-result-object v4

    .line 786
    if-nez v4, :cond_29

    .line 787
    .line 788
    sget-object v4, Lcom/margelo/nitro/camera/SceneAdaptiveness;->CONTINUOUS:Lcom/margelo/nitro/camera/SceneAdaptiveness;

    .line 789
    .line 790
    :cond_29
    invoke-virtual {v5}, Lcom/margelo/nitro/camera/FocusOptions;->getAutoResetAfter()Lcom/margelo/nitro/camera/Variant_NullType_Double;

    .line 791
    .line 792
    .line 793
    move-result-object v5

    .line 794
    if-nez v5, :cond_2a

    .line 795
    .line 796
    sget-object v5, Lcom/margelo/nitro/camera/Variant_NullType_Double;->a:Lcom/margelo/nitro/camera/e;

    .line 797
    .line 798
    const-wide/high16 v8, 0x4014000000000000L    # 5.0

    .line 799
    .line 800
    invoke-virtual {v5, v8, v9}, Lcom/margelo/nitro/camera/e;->create(D)Lcom/margelo/nitro/camera/Variant_NullType_Double;

    .line 801
    .line 802
    .line 803
    move-result-object v5

    .line 804
    :cond_2a
    new-instance v8, Leu0;

    .line 805
    .line 806
    invoke-direct {v8, v7, v13}, Leu0;-><init>(Lns1;I)V

    .line 807
    .line 808
    .line 809
    sget-object v7, Lo51;->a:[I

    .line 810
    .line 811
    invoke-virtual {v4}, Ljava/lang/Enum;->ordinal()I

    .line 812
    .line 813
    .line 814
    move-result v9

    .line 815
    aget v7, v7, v9

    .line 816
    .line 817
    if-eq v7, v3, :cond_2c

    .line 818
    .line 819
    if-ne v7, v10, :cond_2b

    .line 820
    .line 821
    invoke-virtual {v8, v2}, Leu0;->a(I)V

    .line 822
    .line 823
    .line 824
    goto :goto_13

    .line 825
    :cond_2b
    invoke-static {v4}, Loy3;->c(Ljava/lang/Object;)V

    .line 826
    .line 827
    .line 828
    throw v18

    .line 829
    :cond_2c
    invoke-virtual {v8, v13}, Leu0;->a(I)V

    .line 830
    .line 831
    .line 832
    :goto_13
    instance-of v4, v5, Lcom/margelo/nitro/camera/Variant_NullType_Double$First;

    .line 833
    .line 834
    if-eqz v4, :cond_2d

    .line 835
    .line 836
    const-wide/16 v4, 0x0

    .line 837
    .line 838
    iput-wide v4, v8, Leu0;->a:J

    .line 839
    .line 840
    goto :goto_14

    .line 841
    :cond_2d
    instance-of v4, v5, Lcom/margelo/nitro/camera/Variant_NullType_Double$Second;

    .line 842
    .line 843
    if-eqz v4, :cond_30

    .line 844
    .line 845
    check-cast v5, Lcom/margelo/nitro/camera/Variant_NullType_Double$Second;

    .line 846
    .line 847
    invoke-virtual {v5}, Lcom/margelo/nitro/camera/Variant_NullType_Double$Second;->a()D

    .line 848
    .line 849
    .line 850
    move-result-wide v4

    .line 851
    double-to-long v4, v4

    .line 852
    sget-object v7, Ljava/util/concurrent/TimeUnit;->SECONDS:Ljava/util/concurrent/TimeUnit;

    .line 853
    .line 854
    const-wide/16 v9, 0x1

    .line 855
    .line 856
    cmp-long v9, v4, v9

    .line 857
    .line 858
    if-ltz v9, :cond_2e

    .line 859
    .line 860
    move v2, v3

    .line 861
    :cond_2e
    const-string v9, "autoCancelDuration must be at least 1"

    .line 862
    .line 863
    invoke-static {v9, v2}, Lsv3;->a(Ljava/lang/String;Z)V

    .line 864
    .line 865
    .line 866
    invoke-virtual {v7, v4, v5}, Ljava/util/concurrent/TimeUnit;->toMillis(J)J

    .line 867
    .line 868
    .line 869
    move-result-wide v4

    .line 870
    iput-wide v4, v8, Leu0;->a:J

    .line 871
    .line 872
    :goto_14
    invoke-interface {v1}, Lfq;->b()Lpr;

    .line 873
    .line 874
    .line 875
    move-result-object v1

    .line 876
    new-instance v2, Leu0;

    .line 877
    .line 878
    invoke-direct {v2, v8}, Leu0;-><init>(Leu0;)V

    .line 879
    .line 880
    .line 881
    invoke-interface {v1, v2}, Lpr;->p(Leu0;)Lom1;

    .line 882
    .line 883
    .line 884
    move-result-object v1

    .line 885
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 886
    .line 887
    .line 888
    iput-boolean v3, v0, Lm51;->X:Z

    .line 889
    .line 890
    invoke-static {v1, v0}, Lzz1;->a(Lom1;Lht2;)Ljava/lang/Object;

    .line 891
    .line 892
    .line 893
    move-result-object v0

    .line 894
    if-ne v0, v6, :cond_2f

    .line 895
    .line 896
    move-object v4, v6

    .line 897
    goto :goto_15

    .line 898
    :cond_2f
    sget-object v4, Ln13;->a:Ln13;

    .line 899
    .line 900
    goto :goto_15

    .line 901
    :cond_30
    invoke-static {v5}, Loy3;->c(Ljava/lang/Object;)V

    .line 902
    .line 903
    .line 904
    throw v18

    .line 905
    :cond_31
    const-string v0, "MeteringModes cannot be empty!"

    .line 906
    .line 907
    invoke-static {v0}, Lw41;->d(Ljava/lang/String;)V

    .line 908
    .line 909
    .line 910
    move-object/from16 v4, v18

    .line 911
    .line 912
    goto :goto_15

    .line 913
    :cond_32
    const-string v0, "Point is not of type `HybridMeteringPoint`!"

    .line 914
    .line 915
    invoke-static {v0}, Lw41;->d(Ljava/lang/String;)V

    .line 916
    .line 917
    .line 918
    :goto_15
    return-object v4

    .line 919
    :pswitch_4
    move-object/from16 v18, v4

    .line 920
    .line 921
    iget-object v1, v0, Lm51;->a0:Ljava/lang/Object;

    .line 922
    .line 923
    check-cast v1, Lcom/margelo/nitro/camera/CameraControllerConfiguration;

    .line 924
    .line 925
    sget-object v2, Lq70;->W:Lq70;

    .line 926
    .line 927
    invoke-static/range {p1 .. p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 928
    .line 929
    .line 930
    iget-boolean v4, v0, Lm51;->X:Z

    .line 931
    .line 932
    if-eqz v4, :cond_34

    .line 933
    .line 934
    if-ne v4, v3, :cond_33

    .line 935
    .line 936
    iget-object v1, v0, Lm51;->Z:Ljava/lang/Object;

    .line 937
    .line 938
    check-cast v1, Ljava/util/Iterator;

    .line 939
    .line 940
    goto :goto_16

    .line 941
    :cond_33
    const-string v0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 942
    .line 943
    invoke-static {v0}, Lyt2;->d(Ljava/lang/String;)V

    .line 944
    .line 945
    .line 946
    move-object/from16 v4, v18

    .line 947
    .line 948
    goto :goto_17

    .line 949
    :cond_34
    new-instance v4, Ljava/util/ArrayList;

    .line 950
    .line 951
    invoke-direct {v4}, Ljava/util/ArrayList;-><init>()V

    .line 952
    .line 953
    .line 954
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->getEnableLowLightBoost()Ljava/lang/Boolean;

    .line 955
    .line 956
    .line 957
    move-result-object v5

    .line 958
    if-eqz v5, :cond_35

    .line 959
    .line 960
    iget-object v5, v0, Lm51;->Y:Ljava/lang/Object;

    .line 961
    .line 962
    check-cast v5, Lr51;

    .line 963
    .line 964
    iget-object v5, v5, Lr51;->W:Lfq;

    .line 965
    .line 966
    invoke-interface {v5}, Lfq;->b()Lpr;

    .line 967
    .line 968
    .line 969
    move-result-object v5

    .line 970
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->getEnableLowLightBoost()Ljava/lang/Boolean;

    .line 971
    .line 972
    .line 973
    move-result-object v6

    .line 974
    invoke-virtual {v6}, Ljava/lang/Boolean;->booleanValue()Z

    .line 975
    .line 976
    .line 977
    move-result v6

    .line 978
    invoke-interface {v5, v6}, Lpr;->l(Z)Lom1;

    .line 979
    .line 980
    .line 981
    move-result-object v5

    .line 982
    invoke-virtual {v4, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 983
    .line 984
    .line 985
    :cond_35
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->getEnableSmoothAutoFocus()Ljava/lang/Boolean;

    .line 986
    .line 987
    .line 988
    invoke-virtual {v1}, Lcom/margelo/nitro/camera/CameraControllerConfiguration;->getEnableDistortionCorrection()Ljava/lang/Boolean;

    .line 989
    .line 990
    .line 991
    invoke-virtual {v4}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 992
    .line 993
    .line 994
    move-result-object v1

    .line 995
    :cond_36
    :goto_16
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 996
    .line 997
    .line 998
    move-result v4

    .line 999
    if-eqz v4, :cond_37

    .line 1000
    .line 1001
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 1002
    .line 1003
    .line 1004
    move-result-object v4

    .line 1005
    check-cast v4, Lom1;

    .line 1006
    .line 1007
    iput-object v1, v0, Lm51;->Z:Ljava/lang/Object;

    .line 1008
    .line 1009
    iput-boolean v3, v0, Lm51;->X:Z

    .line 1010
    .line 1011
    invoke-static {v4, v0}, Lzz1;->a(Lom1;Lht2;)Ljava/lang/Object;

    .line 1012
    .line 1013
    .line 1014
    move-result-object v4

    .line 1015
    if-ne v4, v2, :cond_36

    .line 1016
    .line 1017
    move-object v4, v2

    .line 1018
    goto :goto_17

    .line 1019
    :cond_37
    sget-object v4, Ln13;->a:Ln13;

    .line 1020
    .line 1021
    :goto_17
    return-object v4

    .line 1022
    nop

    .line 1023
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
