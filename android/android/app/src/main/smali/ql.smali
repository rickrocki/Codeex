.class public final synthetic Lql;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcz1;
.implements Leh1;
.implements Lbt2;
.implements Leb1;
.implements Lhd1;
.implements Lcom/facebook/react/devsupport/inspector/TracingStateListener;
.implements Lcom/facebook/react/runtime/BridgelessAtomicRef$Provider;
.implements Lcom/facebook/react/devsupport/interfaces/PackagerStatusCallback;
.implements Ldn;
.implements Lot2;
.implements Lmb;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Ljava/lang/Object;

.field public final synthetic Y:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ldl0;Lrl;Ltm2;)V
    .locals 0

    .line 1
    const/4 p3, 0x0

    .line 2
    iput-byte p3, p0, Lql;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lql;->X:Ljava/lang/Object;

    .line 8
    .line 9
    iput-object p2, p0, Lql;->Y:Ljava/lang/Object;

    .line 10
    .line 11
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 12
    iput-byte p3, p0, Lql;->W:B

    iput-object p1, p0, Lql;->X:Ljava/lang/Object;

    iput-object p2, p0, Lql;->Y:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public final a(Lvf;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lql;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lvc0;

    .line 4
    .line 5
    iget-object p0, p0, Lql;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p0, Lct2;

    .line 8
    .line 9
    iget-object p0, p0, Lct2;->c:Lzi0;

    .line 10
    .line 11
    invoke-virtual {p0}, Lzi0;->a()Z

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    if-eqz p0, :cond_0

    .line 16
    .line 17
    iget-boolean p0, p1, Lvf;->d:Z

    .line 18
    .line 19
    if-eqz p0, :cond_0

    .line 20
    .line 21
    sget-object p0, La01;->Y:La01;

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    sget-object p0, La01;->X:La01;

    .line 25
    .line 26
    :goto_0
    iget-object p1, v0, Lvc0;->a:Lyz1;

    .line 27
    .line 28
    iget-object v0, p1, Lyz1;->a:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 29
    .line 30
    const/4 v1, 0x1

    .line 31
    invoke-static {v0, v1}, Ld01;->d(Ljava/util/concurrent/atomic/AtomicBoolean;Z)V

    .line 32
    .line 33
    .line 34
    iget-object v0, p1, Lyz1;->c:Ljava/lang/Thread;

    .line 35
    .line 36
    invoke-static {v0}, Ld01;->c(Ljava/lang/Thread;)V

    .line 37
    .line 38
    .line 39
    iget-object v0, p1, Lyz1;->l:La01;

    .line 40
    .line 41
    if-eq v0, p0, :cond_1

    .line 42
    .line 43
    iput-object p0, p1, Lyz1;->l:La01;

    .line 44
    .line 45
    iget p0, p1, Lyz1;->m:I

    .line 46
    .line 47
    invoke-virtual {p1, p0}, Lyz1;->k(I)V

    .line 48
    .line 49
    .line 50
    :cond_1
    return-void
.end method

.method public final apply(Ljava/lang/Object;)Lom1;
    .locals 5

    .line 1
    iget-object v0, p0, Lql;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lt3;

    .line 4
    .line 5
    iget-object p0, p0, Lql;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p0, Ljava/util/ArrayList;

    .line 8
    .line 9
    check-cast p1, Ljava/lang/Void;

    .line 10
    .line 11
    iget-object p1, v0, Lt3;->d:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast p1, Lnu0;

    .line 14
    .line 15
    const/4 v0, 0x0

    .line 16
    invoke-virtual {p0, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    check-cast v1, Lix;

    .line 21
    .line 22
    iget-object v1, v1, Lix;->b:Li02;

    .line 23
    .line 24
    sget-object v2, Lix;->g:Lce;

    .line 25
    .line 26
    const/16 v3, 0x64

    .line 27
    .line 28
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 29
    .line 30
    .line 31
    move-result-object v3

    .line 32
    invoke-virtual {v1, v2, v3}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    move-result-object v1

    .line 36
    check-cast v1, Ljava/lang/Integer;

    .line 37
    .line 38
    invoke-static {v1}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 42
    .line 43
    .line 44
    move-result v1

    .line 45
    invoke-virtual {p0, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    check-cast p0, Lix;

    .line 50
    .line 51
    iget-object p0, p0, Lix;->b:Li02;

    .line 52
    .line 53
    sget-object v2, Lix;->f:Lce;

    .line 54
    .line 55
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 56
    .line 57
    .line 58
    move-result-object v0

    .line 59
    invoke-virtual {p0, v2, v0}, Li02;->b(Lce;Ljava/lang/Object;)Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    move-result-object p0

    .line 63
    check-cast p0, Ljava/lang/Integer;

    .line 64
    .line 65
    invoke-static {p0}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 69
    .line 70
    .line 71
    move-result p0

    .line 72
    iget-object p1, p1, Lnu0;->X:Ljava/lang/Object;

    .line 73
    .line 74
    check-cast p1, Lgq2;

    .line 75
    .line 76
    iget-object p1, p1, Lgq2;->z:Lpe;

    .line 77
    .line 78
    if-eqz p1, :cond_0

    .line 79
    .line 80
    iget-object p1, p1, Lpe;->X:Ljava/lang/Object;

    .line 81
    .line 82
    check-cast p1, Lvc0;

    .line 83
    .line 84
    const-string v0, "DefaultSurfaceProcessor#snapshot"

    .line 85
    .line 86
    new-instance v2, Lcn;

    .line 87
    .line 88
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 89
    .line 90
    .line 91
    new-instance v3, Lhe2;

    .line 92
    .line 93
    invoke-direct {v3}, Ljava/lang/Object;-><init>()V

    .line 94
    .line 95
    .line 96
    iput-object v3, v2, Lcn;->c:Lhe2;

    .line 97
    .line 98
    new-instance v3, Lfn;

    .line 99
    .line 100
    invoke-direct {v3, v2}, Lfn;-><init>(Lcn;)V

    .line 101
    .line 102
    .line 103
    iput-object v3, v2, Lcn;->b:Lfn;

    .line 104
    .line 105
    const-class v4, Lc70;

    .line 106
    .line 107
    iput-object v4, v2, Lcn;->a:Ljava/lang/Object;

    .line 108
    .line 109
    :try_start_0
    new-instance v4, Lee;

    .line 110
    .line 111
    invoke-direct {v4, v1, p0, v2}, Lee;-><init>(IILcn;)V

    .line 112
    .line 113
    .line 114
    new-instance p0, Lv5;

    .line 115
    .line 116
    const/16 v1, 0x12

    .line 117
    .line 118
    invoke-direct {p0, p1, v4, v1}, Lv5;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 119
    .line 120
    .line 121
    new-instance v1, Lm6;

    .line 122
    .line 123
    const/16 v4, 0xf

    .line 124
    .line 125
    invoke-direct {v1, v2, v4}, Lm6;-><init>(Ljava/lang/Object;B)V

    .line 126
    .line 127
    .line 128
    invoke-virtual {p1, p0, v1}, Lvc0;->b(Ljava/lang/Runnable;Ljava/lang/Runnable;)V

    .line 129
    .line 130
    .line 131
    iput-object v0, v2, Lcn;->a:Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 132
    .line 133
    goto :goto_0

    .line 134
    :catch_0
    move-exception p0

    .line 135
    invoke-virtual {v3, p0}, Lfn;->b(Ljava/lang/Throwable;)Z

    .line 136
    .line 137
    .line 138
    :goto_0
    invoke-static {v3}, Lxf2;->f(Lom1;)Lom1;

    .line 139
    .line 140
    .line 141
    move-result-object p0

    .line 142
    return-object p0

    .line 143
    :cond_0
    new-instance p0, Ljava/lang/Exception;

    .line 144
    .line 145
    const-string p1, "Failed to take picture: pipeline is not ready."

    .line 146
    .line 147
    invoke-direct {p0, p1}, Ljava/lang/Exception;-><init>(Ljava/lang/String;)V

    .line 148
    .line 149
    .line 150
    new-instance p1, Lud1;

    .line 151
    .line 152
    const/4 v0, 0x1

    .line 153
    invoke-direct {p1, p0, v0}, Lud1;-><init>(Ljava/lang/Object;B)V

    .line 154
    .line 155
    .line 156
    return-object p1
.end method

.method public final b(Lid1;)V
    .locals 1

    .line 1
    iget-byte p1, p0, Lql;->W:B

    .line 2
    .line 3
    iget-object v0, p0, Lql;->Y:Ljava/lang/Object;

    .line 4
    .line 5
    iget-object p0, p0, Lql;->X:Ljava/lang/Object;

    .line 6
    .line 7
    packed-switch p1, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    check-cast p0, Lbh2;

    .line 11
    .line 12
    check-cast v0, Lhd1;

    .line 13
    .line 14
    invoke-interface {v0, p0}, Lhd1;->b(Lid1;)V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    :pswitch_0
    check-cast p0, Ltl0;

    .line 19
    .line 20
    check-cast v0, Lhd1;

    .line 21
    .line 22
    invoke-interface {v0, p0}, Lhd1;->b(Lid1;)V

    .line 23
    .line 24
    .line 25
    return-void

    .line 26
    nop

    .line 27
    :pswitch_data_0
    .packed-switch 0x8
        :pswitch_0
    .end packed-switch
.end method

.method public final e(Ldl0;I)V
    .locals 27

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    iget-object v2, v0, Lql;->X:Ljava/lang/Object;

    .line 6
    .line 7
    move-object v3, v2

    .line 8
    check-cast v3, Lcb0;

    .line 9
    .line 10
    iget-object v0, v0, Lql;->Y:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast v0, Ldb0;

    .line 13
    .line 14
    if-eqz v1, :cond_16

    .line 15
    .line 16
    iget-object v2, v3, Lcb0;->c:Li62;

    .line 17
    .line 18
    check-cast v2, Lth;

    .line 19
    .line 20
    iget-object v4, v2, Lth;->a:Lld1;

    .line 21
    .line 22
    const-string v5, "image_format"

    .line 23
    .line 24
    invoke-virtual {v1}, Ldl0;->z()V

    .line 25
    .line 26
    .line 27
    iget-object v6, v1, Ldl0;->X:Ljc1;

    .line 28
    .line 29
    iget-object v6, v6, Ljc1;->a:Ljava/lang/String;

    .line 30
    .line 31
    invoke-virtual {v2, v6, v5}, Lth;->h(Ljava/lang/Object;Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {v4}, Lld1;->getSourceUri()Landroid/net/Uri;

    .line 35
    .line 36
    .line 37
    move-result-object v2

    .line 38
    invoke-virtual {v2}, Landroid/net/Uri;->toString()Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object v2

    .line 42
    iput-object v2, v1, Ldl0;->g0:Ljava/lang/String;

    .line 43
    .line 44
    invoke-virtual {v4}, Lld1;->getDownsampleOverride()Lhh0;

    .line 45
    .line 46
    .line 47
    move-result-object v2

    .line 48
    if-nez v2, :cond_0

    .line 49
    .line 50
    iget-object v2, v0, Ldb0;->e:Lhh0;

    .line 51
    .line 52
    :cond_0
    and-int/lit8 v5, p2, 0x10

    .line 53
    .line 54
    const/16 v6, 0x10

    .line 55
    .line 56
    const/4 v14, 0x1

    .line 57
    if-ne v5, v6, :cond_1

    .line 58
    .line 59
    move v5, v14

    .line 60
    goto :goto_0

    .line 61
    :cond_1
    const/4 v5, 0x0

    .line 62
    :goto_0
    sget-object v6, Lhh0;->W:Lhh0;

    .line 63
    .line 64
    if-eq v2, v6, :cond_2

    .line 65
    .line 66
    sget-object v6, Lhh0;->X:Lhh0;

    .line 67
    .line 68
    if-ne v2, v6, :cond_4

    .line 69
    .line 70
    if-nez v5, :cond_4

    .line 71
    .line 72
    :cond_2
    iget-boolean v0, v0, Ldb0;->f:Z

    .line 73
    .line 74
    if-nez v0, :cond_3

    .line 75
    .line 76
    invoke-virtual {v4}, Lld1;->getSourceUri()Landroid/net/Uri;

    .line 77
    .line 78
    .line 79
    move-result-object v0

    .line 80
    invoke-static {v0}, Li23;->d(Landroid/net/Uri;)Z

    .line 81
    .line 82
    .line 83
    move-result v0

    .line 84
    if-nez v0, :cond_4

    .line 85
    .line 86
    :cond_3
    invoke-virtual {v4}, Lld1;->getRotationOptions()Leg2;

    .line 87
    .line 88
    .line 89
    move-result-object v0

    .line 90
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 91
    .line 92
    .line 93
    invoke-virtual {v4}, Lld1;->getResizeOptions()Lce2;

    .line 94
    .line 95
    .line 96
    move-result-object v2

    .line 97
    const/16 v4, 0x800

    .line 98
    .line 99
    invoke-static {v0, v2, v1, v4}, Lpz3;->a(Leg2;Lce2;Ldl0;I)I

    .line 100
    .line 101
    .line 102
    move-result v0

    .line 103
    iput v0, v1, Ldl0;->c0:I

    .line 104
    .line 105
    :cond_4
    iget-object v0, v3, Lcb0;->c:Li62;

    .line 106
    .line 107
    check-cast v0, Lth;

    .line 108
    .line 109
    iget-object v0, v0, Lth;->l:Lvc1;

    .line 110
    .line 111
    iget-object v0, v0, Lvc1;->t:Lmm;

    .line 112
    .line 113
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 114
    .line 115
    .line 116
    iget v0, v3, Lcb0;->i:I

    .line 117
    .line 118
    iget-boolean v2, v3, Lcb0;->g:Z

    .line 119
    .line 120
    if-nez v2, :cond_16

    .line 121
    .line 122
    invoke-static {v1}, Ldl0;->x(Ldl0;)Z

    .line 123
    .line 124
    .line 125
    move-result v2

    .line 126
    if-eqz v2, :cond_16

    .line 127
    .line 128
    and-int/lit8 v2, p2, 0x4

    .line 129
    .line 130
    const/4 v4, 0x4

    .line 131
    if-eq v2, v4, :cond_9

    .line 132
    .line 133
    and-int/lit8 v5, p2, 0x1

    .line 134
    .line 135
    if-eq v5, v14, :cond_7

    .line 136
    .line 137
    monitor-enter v3

    .line 138
    :try_start_0
    iget-boolean v5, v3, Lcb0;->j:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_5

    .line 139
    .line 140
    monitor-exit v3

    .line 141
    if-nez v5, :cond_6

    .line 142
    .line 143
    iget-object v5, v3, Lcb0;->c:Li62;

    .line 144
    .line 145
    check-cast v5, Lth;

    .line 146
    .line 147
    iget-object v5, v5, Lth;->l:Lvc1;

    .line 148
    .line 149
    iget-object v5, v5, Lvc1;->t:Lmm;

    .line 150
    .line 151
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 152
    .line 153
    .line 154
    monitor-enter v3

    .line 155
    :try_start_1
    iget-boolean v5, v3, Lcb0;->j:Z

    .line 156
    .line 157
    if-nez v5, :cond_5

    .line 158
    .line 159
    iget-boolean v5, v3, Lcb0;->g:Z

    .line 160
    .line 161
    if-nez v5, :cond_5

    .line 162
    .line 163
    iget-boolean v5, v3, Lcb0;->k:Z

    .line 164
    .line 165
    if-nez v5, :cond_5

    .line 166
    .line 167
    iput-boolean v14, v3, Lcb0;->j:Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 168
    .line 169
    :cond_5
    monitor-exit v3

    .line 170
    goto :goto_1

    .line 171
    :catchall_0
    move-exception v0

    .line 172
    monitor-exit v3

    .line 173
    throw v0

    .line 174
    :cond_6
    :goto_1
    monitor-enter v3

    .line 175
    monitor-exit v3

    .line 176
    :cond_7
    monitor-enter v3

    .line 177
    :try_start_2
    iget-boolean v5, v3, Lcb0;->k:Z
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_4

    .line 178
    .line 179
    if-eqz v5, :cond_8

    .line 180
    .line 181
    monitor-exit v3

    .line 182
    goto :goto_2

    .line 183
    :cond_8
    monitor-exit v3

    .line 184
    :cond_9
    :goto_2
    const-string v5, "x"

    .line 185
    .line 186
    iget-object v6, v3, Lcb0;->f:Lgc1;

    .line 187
    .line 188
    const-string v15, "DecodeProducer"

    .line 189
    .line 190
    iget-object v7, v3, Lcb0;->e:Lxf1;

    .line 191
    .line 192
    iget-object v8, v3, Lcb0;->c:Li62;

    .line 193
    .line 194
    invoke-virtual {v1}, Ldl0;->z()V

    .line 195
    .line 196
    .line 197
    iget-object v9, v1, Ldl0;->X:Ljc1;

    .line 198
    .line 199
    sget-object v10, Lzb0;->a:Ljc1;

    .line 200
    .line 201
    if-eq v9, v10, :cond_a

    .line 202
    .line 203
    and-int/lit8 v9, p2, 0x1

    .line 204
    .line 205
    if-ne v9, v14, :cond_16

    .line 206
    .line 207
    :cond_a
    invoke-virtual {v1}, Ldl0;->z()V

    .line 208
    .line 209
    .line 210
    iget-object v9, v1, Ldl0;->X:Ljc1;

    .line 211
    .line 212
    sget-object v10, Lzb0;->c:Ljc1;

    .line 213
    .line 214
    invoke-static {v9, v10}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 215
    .line 216
    .line 217
    move-result v9

    .line 218
    const/4 v10, 0x0

    .line 219
    if-eqz v9, :cond_b

    .line 220
    .line 221
    invoke-virtual {v1}, Ldl0;->z()V

    .line 222
    .line 223
    .line 224
    iget v9, v1, Ldl0;->a0:I

    .line 225
    .line 226
    int-to-long v11, v9

    .line 227
    invoke-virtual {v1}, Ldl0;->z()V

    .line 228
    .line 229
    .line 230
    iget v9, v1, Ldl0;->b0:I

    .line 231
    .line 232
    int-to-long v13, v9

    .line 233
    iget-object v9, v6, Lgc1;->a:Landroid/graphics/Bitmap$Config;

    .line 234
    .line 235
    invoke-static {v9}, Lcom/facebook/imageutils/BitmapUtil;->getPixelSizeForBitmapConfig(Landroid/graphics/Bitmap$Config;)I

    .line 236
    .line 237
    .line 238
    move-result v9

    .line 239
    mul-long/2addr v11, v13

    .line 240
    int-to-long v13, v9

    .line 241
    mul-long/2addr v11, v13

    .line 242
    const-wide/32 v13, 0x6400000

    .line 243
    .line 244
    .line 245
    cmp-long v9, v11, v13

    .line 246
    .line 247
    if-lez v9, :cond_b

    .line 248
    .line 249
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 250
    .line 251
    invoke-virtual {v1}, Ldl0;->z()V

    .line 252
    .line 253
    .line 254
    iget v2, v1, Ldl0;->a0:I

    .line 255
    .line 256
    invoke-virtual {v1}, Ldl0;->z()V

    .line 257
    .line 258
    .line 259
    iget v1, v1, Ldl0;->b0:I

    .line 260
    .line 261
    iget-object v4, v6, Lgc1;->a:Landroid/graphics/Bitmap$Config;

    .line 262
    .line 263
    const-string v5, "Image is too big to attempt decoding: w = "

    .line 264
    .line 265
    const-string v6, ", h = "

    .line 266
    .line 267
    const-string v9, ", pixel config = "

    .line 268
    .line 269
    invoke-static {v5, v6, v2, v1, v9}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 270
    .line 271
    .line 272
    move-result-object v1

    .line 273
    invoke-virtual {v1, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 274
    .line 275
    .line 276
    const-string v2, ", max bitmap size = 104857600"

    .line 277
    .line 278
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 279
    .line 280
    .line 281
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 282
    .line 283
    .line 284
    move-result-object v1

    .line 285
    invoke-direct {v0, v1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 286
    .line 287
    .line 288
    invoke-virtual {v7, v8, v15, v0, v10}, Lxf1;->d(Li62;Ljava/lang/String;Ljava/lang/Throwable;Ljava/util/Map;)V

    .line 289
    .line 290
    .line 291
    invoke-virtual {v3, v0}, Lcb0;->m(Ljava/lang/Throwable;)V

    .line 292
    .line 293
    .line 294
    return-void

    .line 295
    :cond_b
    invoke-virtual {v1}, Ldl0;->z()V

    .line 296
    .line 297
    .line 298
    iget-object v6, v1, Ldl0;->X:Ljc1;

    .line 299
    .line 300
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 301
    .line 302
    .line 303
    iget-object v9, v6, Ljc1;->a:Ljava/lang/String;

    .line 304
    .line 305
    invoke-virtual {v1}, Ldl0;->z()V

    .line 306
    .line 307
    .line 308
    iget v6, v1, Ldl0;->a0:I

    .line 309
    .line 310
    invoke-virtual {v1}, Ldl0;->z()V

    .line 311
    .line 312
    .line 313
    iget v11, v1, Ldl0;->b0:I

    .line 314
    .line 315
    new-instance v12, Ljava/lang/StringBuilder;

    .line 316
    .line 317
    invoke-direct {v12}, Ljava/lang/StringBuilder;-><init>()V

    .line 318
    .line 319
    .line 320
    invoke-virtual {v12, v6}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 321
    .line 322
    .line 323
    invoke-virtual {v12, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 324
    .line 325
    .line 326
    invoke-virtual {v12, v11}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 327
    .line 328
    .line 329
    invoke-virtual {v12}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 330
    .line 331
    .line 332
    move-result-object v6

    .line 333
    iget v11, v1, Ldl0;->c0:I

    .line 334
    .line 335
    invoke-static {v11}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 336
    .line 337
    .line 338
    move-result-object v12

    .line 339
    and-int/lit8 v11, p2, 0x1

    .line 340
    .line 341
    const/4 v13, 0x1

    .line 342
    if-ne v11, v13, :cond_c

    .line 343
    .line 344
    const/4 v13, 0x1

    .line 345
    goto :goto_3

    .line 346
    :cond_c
    const/4 v13, 0x0

    .line 347
    :goto_3
    if-eqz v13, :cond_d

    .line 348
    .line 349
    and-int/lit8 v11, p2, 0x8

    .line 350
    .line 351
    const/16 v14, 0x8

    .line 352
    .line 353
    if-eq v11, v14, :cond_d

    .line 354
    .line 355
    const/4 v11, 0x1

    .line 356
    goto :goto_4

    .line 357
    :cond_d
    const/4 v11, 0x0

    .line 358
    :goto_4
    if-ne v2, v4, :cond_e

    .line 359
    .line 360
    const/4 v2, 0x1

    .line 361
    goto :goto_5

    .line 362
    :cond_e
    const/4 v2, 0x0

    .line 363
    :goto_5
    move-object v4, v8

    .line 364
    check-cast v4, Lth;

    .line 365
    .line 366
    iget-object v4, v4, Lth;->a:Lld1;

    .line 367
    .line 368
    invoke-virtual {v4}, Lld1;->getResizeOptions()Lce2;

    .line 369
    .line 370
    .line 371
    move-result-object v4

    .line 372
    if-eqz v4, :cond_f

    .line 373
    .line 374
    iget v14, v4, Lce2;->a:I

    .line 375
    .line 376
    iget v4, v4, Lce2;->b:I

    .line 377
    .line 378
    new-instance v10, Ljava/lang/StringBuilder;

    .line 379
    .line 380
    invoke-direct {v10}, Ljava/lang/StringBuilder;-><init>()V

    .line 381
    .line 382
    .line 383
    invoke-virtual {v10, v14}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 384
    .line 385
    .line 386
    invoke-virtual {v10, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 387
    .line 388
    .line 389
    invoke-virtual {v10, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 390
    .line 391
    .line 392
    invoke-virtual {v10}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 393
    .line 394
    .line 395
    move-result-object v4

    .line 396
    goto :goto_6

    .line 397
    :cond_f
    const-string v4, "unknown"

    .line 398
    .line 399
    :goto_6
    :try_start_3
    iget-object v5, v3, Lcb0;->h:Lfh1;

    .line 400
    .line 401
    monitor-enter v5
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_3

    .line 402
    move-object v14, v9

    .line 403
    :try_start_4
    iget-wide v9, v5, Lfh1;->i:J

    .line 404
    .line 405
    move-wide/from16 v17, v9

    .line 406
    .line 407
    iget-wide v9, v5, Lfh1;->h:J
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 408
    .line 409
    sub-long v9, v17, v9

    .line 410
    .line 411
    :try_start_5
    monitor-exit v5

    .line 412
    move-object v5, v8

    .line 413
    check-cast v5, Lth;

    .line 414
    .line 415
    iget-object v5, v5, Lth;->a:Lld1;

    .line 416
    .line 417
    invoke-virtual {v5}, Lld1;->getSourceUri()Landroid/net/Uri;

    .line 418
    .line 419
    .line 420
    move-result-object v5

    .line 421
    invoke-virtual {v5}, Landroid/net/Uri;->toString()Ljava/lang/String;

    .line 422
    .line 423
    .line 424
    move-result-object v5

    .line 425
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 426
    .line 427
    .line 428
    if-nez v11, :cond_10

    .line 429
    .line 430
    if-nez v2, :cond_10

    .line 431
    .line 432
    invoke-virtual {v3, v1}, Lcb0;->k(Ldl0;)I

    .line 433
    .line 434
    .line 435
    move-result v17

    .line 436
    goto :goto_7

    .line 437
    :cond_10
    invoke-virtual {v1}, Ldl0;->p()I

    .line 438
    .line 439
    .line 440
    move-result v17

    .line 441
    :goto_7
    move/from16 v18, v2

    .line 442
    .line 443
    move/from16 v2, v17

    .line 444
    .line 445
    if-nez v11, :cond_11

    .line 446
    .line 447
    if-nez v18, :cond_11

    .line 448
    .line 449
    invoke-virtual {v3}, Lcb0;->l()Lce1;

    .line 450
    .line 451
    .line 452
    move-result-object v11

    .line 453
    goto :goto_8

    .line 454
    :cond_11
    sget-object v11, Lce1;->d:Lce1;

    .line 455
    .line 456
    :goto_8
    invoke-virtual {v7, v8, v15}, Lxf1;->j(Li62;Ljava/lang/String;)V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_3

    .line 457
    .line 458
    .line 459
    :try_start_6
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_6
    .catch Lya0; {:try_start_6 .. :try_end_6} :catch_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_5
    .catchall {:try_start_6 .. :try_end_6} :catchall_3

    .line 460
    .line 461
    .line 462
    move-object/from16 v17, v4

    .line 463
    .line 464
    :try_start_7
    iget-object v4, v3, Lcb0;->l:Ldb0;

    .line 465
    .line 466
    iget-object v4, v4, Ldb0;->c:Lxb0;
    :try_end_7
    .catch Lya0; {:try_start_7 .. :try_end_7} :catch_4
    .catch Ljava/lang/Exception; {:try_start_7 .. :try_end_7} :catch_3
    .catchall {:try_start_7 .. :try_end_7} :catchall_3

    .line 467
    .line 468
    move-object/from16 v18, v6

    .line 469
    .line 470
    :try_start_8
    iget-object v6, v3, Lcb0;->f:Lgc1;

    .line 471
    .line 472
    invoke-virtual {v4, v1, v2, v11, v6}, Lxb0;->a(Ldl0;ILce1;Lgc1;)Lu10;

    .line 473
    .line 474
    .line 475
    move-result-object v4
    :try_end_8
    .catch Lya0; {:try_start_8 .. :try_end_8} :catch_2
    .catch Ljava/lang/Exception; {:try_start_8 .. :try_end_8} :catch_1
    .catchall {:try_start_8 .. :try_end_8} :catchall_3

    .line 476
    :try_start_9
    iget v2, v1, Ldl0;->c0:I
    :try_end_9
    .catch Ljava/lang/Exception; {:try_start_9 .. :try_end_9} :catch_0
    .catchall {:try_start_9 .. :try_end_9} :catchall_3

    .line 477
    .line 478
    const/4 v5, 0x1

    .line 479
    if-eq v2, v5, :cond_12

    .line 480
    .line 481
    or-int/lit8 v2, p2, 0x10

    .line 482
    .line 483
    :goto_9
    move-wide v5, v9

    .line 484
    move-object v9, v14

    .line 485
    move-object/from16 v10, v18

    .line 486
    .line 487
    move-object v14, v8

    .line 488
    move v8, v13

    .line 489
    move-object v13, v7

    .line 490
    move-object v7, v11

    .line 491
    move-object/from16 v11, v17

    .line 492
    .line 493
    goto :goto_a

    .line 494
    :cond_12
    move/from16 v2, p2

    .line 495
    .line 496
    goto :goto_9

    .line 497
    :goto_a
    :try_start_a
    invoke-virtual/range {v3 .. v12}, Lcb0;->j(Lu10;JLce1;ZLjava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Lbe1;

    .line 498
    .line 499
    .line 500
    move-result-object v5

    .line 501
    invoke-virtual {v13, v14, v15, v5}, Lxf1;->a(Li62;Ljava/lang/String;Ljava/util/Map;)V

    .line 502
    .line 503
    .line 504
    invoke-virtual {v3, v1, v4, v0}, Lcb0;->o(Ldl0;Lu10;I)V

    .line 505
    .line 506
    .line 507
    iget-object v0, v3, Lcb0;->l:Ldb0;

    .line 508
    .line 509
    iget-object v0, v0, Ldb0;->h:La93;

    .line 510
    .line 511
    iget-object v0, v0, La93;->X:Ljava/lang/Object;

    .line 512
    .line 513
    move-object/from16 v22, v0

    .line 514
    .line 515
    check-cast v22, Leo2;

    .line 516
    .line 517
    const/16 v23, 0x0

    .line 518
    .line 519
    if-nez v4, :cond_13

    .line 520
    .line 521
    move-object/from16 v4, v23

    .line 522
    .line 523
    goto :goto_b

    .line 524
    :cond_13
    sget-object v21, Lx10;->a0:Lhw1;

    .line 525
    .line 526
    invoke-virtual/range {v22 .. v22}, Leo2;->i()V

    .line 527
    .line 528
    .line 529
    new-instance v19, Lkb0;

    .line 530
    .line 531
    const/16 v24, 0x1

    .line 532
    .line 533
    move-object/from16 v20, v4

    .line 534
    .line 535
    invoke-direct/range {v19 .. v24}, Lx10;-><init>(Ljava/lang/Object;Lke2;Lw10;Ljava/lang/Throwable;Z)V
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_3

    .line 536
    .line 537
    .line 538
    move-object/from16 v4, v19

    .line 539
    .line 540
    :goto_b
    and-int/lit8 v0, v2, 0x1

    .line 541
    .line 542
    const/4 v13, 0x1

    .line 543
    if-eq v0, v13, :cond_14

    .line 544
    .line 545
    const/4 v13, 0x0

    .line 546
    :cond_14
    :try_start_b
    invoke-virtual {v3, v13}, Lcb0;->n(Z)V

    .line 547
    .line 548
    .line 549
    iget-object v0, v3, Lqd0;->b:Ly50;

    .line 550
    .line 551
    check-cast v0, Ldh;

    .line 552
    .line 553
    invoke-virtual {v0, v2, v4}, Ldh;->e(ILjava/lang/Object;)V
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_1

    .line 554
    .line 555
    .line 556
    :try_start_c
    invoke-static {v4}, Lx10;->j(Lx10;)V
    :try_end_c
    .catchall {:try_start_c .. :try_end_c} :catchall_3

    .line 557
    .line 558
    .line 559
    invoke-virtual {v1}, Ldl0;->close()V

    .line 560
    .line 561
    .line 562
    return-void

    .line 563
    :catchall_1
    move-exception v0

    .line 564
    :try_start_d
    invoke-static {v4}, Lx10;->j(Lx10;)V

    .line 565
    .line 566
    .line 567
    throw v0
    :try_end_d
    .catchall {:try_start_d .. :try_end_d} :catchall_3

    .line 568
    :catch_0
    move-exception v0

    .line 569
    move v2, v13

    .line 570
    move-object v13, v7

    .line 571
    move-wide v6, v9

    .line 572
    move-object v9, v14

    .line 573
    move-object v14, v8

    .line 574
    move v8, v2

    .line 575
    move-object v2, v11

    .line 576
    move-object/from16 v11, v17

    .line 577
    .line 578
    move-object/from16 v10, v18

    .line 579
    .line 580
    move-object/from16 p0, v2

    .line 581
    .line 582
    move-wide/from16 v18, v6

    .line 583
    .line 584
    goto/16 :goto_12

    .line 585
    .line 586
    :catch_1
    move-exception v0

    .line 587
    move v2, v13

    .line 588
    move-object v13, v7

    .line 589
    move-wide v6, v9

    .line 590
    move-object v9, v14

    .line 591
    move-object v14, v8

    .line 592
    move v8, v2

    .line 593
    move-object v2, v11

    .line 594
    move-object/from16 v11, v17

    .line 595
    .line 596
    move-object/from16 v10, v18

    .line 597
    .line 598
    goto :goto_c

    .line 599
    :catch_2
    move-exception v0

    .line 600
    move v2, v13

    .line 601
    move-object v13, v7

    .line 602
    move-wide v6, v9

    .line 603
    move-object v9, v14

    .line 604
    move-object v14, v8

    .line 605
    move v8, v2

    .line 606
    move-object v2, v11

    .line 607
    move-object/from16 v11, v17

    .line 608
    .line 609
    move-object/from16 v10, v18

    .line 610
    .line 611
    goto :goto_11

    .line 612
    :catch_3
    move-exception v0

    .line 613
    move-object v2, v11

    .line 614
    move-object/from16 v11, v17

    .line 615
    .line 616
    goto :goto_f

    .line 617
    :goto_c
    move-object/from16 p0, v2

    .line 618
    .line 619
    :goto_d
    move-wide/from16 v18, v6

    .line 620
    .line 621
    :goto_e
    const/4 v4, 0x0

    .line 622
    goto/16 :goto_12

    .line 623
    .line 624
    :catch_4
    move-exception v0

    .line 625
    move-object v2, v11

    .line 626
    move-object/from16 v11, v17

    .line 627
    .line 628
    goto :goto_10

    .line 629
    :catch_5
    move-exception v0

    .line 630
    move-object v2, v11

    .line 631
    move-object v11, v4

    .line 632
    :goto_f
    move-wide/from16 v25, v9

    .line 633
    .line 634
    move-object v10, v6

    .line 635
    move-object v9, v14

    .line 636
    move-object v14, v8

    .line 637
    move v8, v13

    .line 638
    move-object v13, v7

    .line 639
    move-wide/from16 v6, v25

    .line 640
    .line 641
    goto :goto_c

    .line 642
    :catch_6
    move-exception v0

    .line 643
    move-object v2, v11

    .line 644
    move-object v11, v4

    .line 645
    :goto_10
    move-wide/from16 v25, v9

    .line 646
    .line 647
    move-object v10, v6

    .line 648
    move-object v9, v14

    .line 649
    move-object v14, v8

    .line 650
    move v8, v13

    .line 651
    move-object v13, v7

    .line 652
    move-wide/from16 v6, v25

    .line 653
    .line 654
    :goto_11
    :try_start_e
    iget-object v4, v0, Lya0;->W:Ldl0;

    .line 655
    .line 656
    move-object/from16 v16, v0

    .line 657
    .line 658
    iget-object v0, v3, Lcb0;->d:Ljava/lang/String;

    .line 659
    .line 660
    const-string v1, "%s, {uri: %s, firstEncodedBytes: %s, length: %d}"
    :try_end_e
    .catch Ljava/lang/Exception; {:try_start_e .. :try_end_e} :catch_9
    .catchall {:try_start_e .. :try_end_e} :catchall_3

    .line 661
    .line 662
    move-object/from16 p0, v2

    .line 663
    .line 664
    :try_start_f
    invoke-virtual/range {v16 .. v16}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 665
    .line 666
    .line 667
    move-result-object v2

    .line 668
    move-object/from16 v17, v4

    .line 669
    .line 670
    invoke-virtual/range {v17 .. v17}, Ldl0;->j()Ljava/lang/String;

    .line 671
    .line 672
    .line 673
    move-result-object v4

    .line 674
    invoke-virtual/range {v17 .. v17}, Ldl0;->p()I

    .line 675
    .line 676
    .line 677
    move-result v17
    :try_end_f
    .catch Ljava/lang/Exception; {:try_start_f .. :try_end_f} :catch_8
    .catchall {:try_start_f .. :try_end_f} :catchall_3

    .line 678
    move-wide/from16 v18, v6

    .line 679
    .line 680
    :try_start_10
    invoke-static/range {v17 .. v17}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 681
    .line 682
    .line 683
    move-result-object v6

    .line 684
    sget-object v7, Lgq0;->a:Lgw1;

    .line 685
    .line 686
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 687
    .line 688
    .line 689
    const/4 v7, 0x3

    .line 690
    invoke-static {v7}, Lgw1;->g(I)Z

    .line 691
    .line 692
    .line 693
    move-result v17

    .line 694
    if-eqz v17, :cond_15

    .line 695
    .line 696
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 697
    .line 698
    .line 699
    filled-new-array {v2, v5, v4, v6}, [Ljava/lang/Object;

    .line 700
    .line 701
    .line 702
    move-result-object v2

    .line 703
    invoke-static {v1, v2}, Lgq0;->k(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 704
    .line 705
    .line 706
    move-result-object v1

    .line 707
    invoke-static {v0, v7, v1}, Lgw1;->i(Ljava/lang/String;ILjava/lang/String;)V

    .line 708
    .line 709
    .line 710
    :cond_15
    throw v16
    :try_end_10
    .catch Ljava/lang/Exception; {:try_start_10 .. :try_end_10} :catch_7
    .catchall {:try_start_10 .. :try_end_10} :catchall_3

    .line 711
    :catch_7
    move-exception v0

    .line 712
    goto :goto_e

    .line 713
    :catch_8
    move-exception v0

    .line 714
    goto :goto_d

    .line 715
    :catch_9
    move-exception v0

    .line 716
    goto :goto_c

    .line 717
    :goto_12
    :try_start_11
    invoke-virtual/range {p0 .. p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 718
    .line 719
    .line 720
    move-object/from16 v7, p0

    .line 721
    .line 722
    move-wide/from16 v5, v18

    .line 723
    .line 724
    invoke-virtual/range {v3 .. v12}, Lcb0;->j(Lu10;JLce1;ZLjava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Lbe1;

    .line 725
    .line 726
    .line 727
    move-result-object v1

    .line 728
    invoke-virtual {v13, v14, v15, v0, v1}, Lxf1;->d(Li62;Ljava/lang/String;Ljava/lang/Throwable;Ljava/util/Map;)V

    .line 729
    .line 730
    .line 731
    invoke-virtual {v3, v0}, Lcb0;->m(Ljava/lang/Throwable;)V
    :try_end_11
    .catchall {:try_start_11 .. :try_end_11} :catchall_3

    .line 732
    .line 733
    .line 734
    invoke-virtual/range {p1 .. p1}, Ldl0;->close()V

    .line 735
    .line 736
    .line 737
    return-void

    .line 738
    :goto_13
    :try_start_12
    monitor-exit v5
    :try_end_12
    .catchall {:try_start_12 .. :try_end_12} :catchall_2

    .line 739
    :try_start_13
    throw v0
    :try_end_13
    .catchall {:try_start_13 .. :try_end_13} :catchall_3

    .line 740
    :catchall_2
    move-exception v0

    .line 741
    goto :goto_13

    .line 742
    :catchall_3
    move-exception v0

    .line 743
    invoke-virtual/range {p1 .. p1}, Ldl0;->close()V

    .line 744
    .line 745
    .line 746
    throw v0

    .line 747
    :goto_14
    :try_start_14
    monitor-exit v3
    :try_end_14
    .catchall {:try_start_14 .. :try_end_14} :catchall_4

    .line 748
    throw v0

    .line 749
    :catchall_4
    move-exception v0

    .line 750
    goto :goto_14

    .line 751
    :goto_15
    :try_start_15
    monitor-exit v3
    :try_end_15
    .catchall {:try_start_15 .. :try_end_15} :catchall_5

    .line 752
    throw v0

    .line 753
    :catchall_5
    move-exception v0

    .line 754
    goto :goto_15

    .line 755
    :cond_16
    return-void
.end method

.method public final g(Lad1;)V
    .locals 5

    .line 1
    iget-byte v0, p0, Lql;->W:B

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x1

    .line 5
    iget-object v3, p0, Lql;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    iget-object p0, p0, Lql;->X:Ljava/lang/Object;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    check-cast p0, La71;

    .line 13
    .line 14
    check-cast v3, Lkotlin/jvm/functions/Function1;

    .line 15
    .line 16
    invoke-static {p1}, Lnu1;->a(Lcd1;)Lcom/margelo/nitro/camera/CameraOrientation;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    iget-object p0, p0, La71;->b0:Lcom/margelo/nitro/camera/MirrorMode;

    .line 21
    .line 22
    sget-object v4, Lcom/margelo/nitro/camera/MirrorMode;->ON:Lcom/margelo/nitro/camera/MirrorMode;

    .line 23
    .line 24
    if-ne p0, v4, :cond_0

    .line 25
    .line 26
    move v1, v2

    .line 27
    :cond_0
    new-instance p0, Lx61;

    .line 28
    .line 29
    invoke-direct {p0, p1, v0, v1}, Lx61;-><init>(Lad1;Lcom/margelo/nitro/camera/CameraOrientation;Z)V

    .line 30
    .line 31
    .line 32
    invoke-interface {v3, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    return-void

    .line 36
    :pswitch_0
    check-cast p0, Lt61;

    .line 37
    .line 38
    check-cast v3, Lkotlin/jvm/functions/Function1;

    .line 39
    .line 40
    invoke-static {p1}, Lnu1;->a(Lcd1;)Lcom/margelo/nitro/camera/CameraOrientation;

    .line 41
    .line 42
    .line 43
    move-result-object v0

    .line 44
    iget-object p0, p0, Lt61;->b0:Lcom/margelo/nitro/camera/MirrorMode;

    .line 45
    .line 46
    sget-object v4, Lcom/margelo/nitro/camera/MirrorMode;->ON:Lcom/margelo/nitro/camera/MirrorMode;

    .line 47
    .line 48
    if-ne p0, v4, :cond_1

    .line 49
    .line 50
    move v1, v2

    .line 51
    :cond_1
    new-instance p0, Lq61;

    .line 52
    .line 53
    invoke-direct {p0, p1, v0, v1}, Lq61;-><init>(Lad1;Lcom/margelo/nitro/camera/CameraOrientation;Z)V

    .line 54
    .line 55
    .line 56
    invoke-interface {v3, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 57
    .line 58
    .line 59
    return-void

    .line 60
    nop

    .line 61
    :pswitch_data_0
    .packed-switch 0x6
        :pswitch_0
    .end packed-switch
.end method

.method public final get()Ljava/lang/Object;
    .locals 1

    .line 1
    iget-object v0, p0, Lql;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lcom/facebook/react/runtime/ReactHostImpl;

    .line 4
    .line 5
    iget-object p0, p0, Lql;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p0, Ljava/lang/String;

    .line 8
    .line 9
    invoke-static {v0, p0}, Lcom/facebook/react/runtime/ReactHostImpl;->j(Lcom/facebook/react/runtime/ReactHostImpl;Ljava/lang/String;)Lcom/facebook/react/runtime/BridgelessReactContext;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public final onComplete(Ljv2;)V
    .locals 2

    .line 1
    iget-byte v0, p0, Lql;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lql;->Y:Ljava/lang/Object;

    .line 4
    .line 5
    iget-object p0, p0, Lql;->X:Ljava/lang/Object;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    check-cast p0, Lad1;

    .line 11
    .line 12
    check-cast v1, Lh51;

    .line 13
    .line 14
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    invoke-virtual {p0}, Lov0;->close()V

    .line 18
    .line 19
    .line 20
    iget-object p0, v1, Lh51;->d0:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 21
    .line 22
    const/4 p1, 0x0

    .line 23
    invoke-virtual {p0, p1}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 24
    .line 25
    .line 26
    return-void

    .line 27
    :pswitch_0
    check-cast p0, Lcom/facebook/react/bridge/Promise;

    .line 28
    .line 29
    check-cast v1, Lcom/dsh/mobile/DSHGoogleAuthModule;

    .line 30
    .line 31
    invoke-static {p0, v1, p1}, Lcom/dsh/mobile/DSHGoogleAuthModule;->a(Lcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/DSHGoogleAuthModule;Ljv2;)V

    .line 32
    .line 33
    .line 34
    return-void

    .line 35
    :pswitch_data_0
    .packed-switch 0x2
        :pswitch_0
    .end packed-switch
.end method

.method public final onPackagerStatusFetched(Z)V
    .locals 1

    .line 1
    iget-object v0, p0, Lql;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lcom/facebook/react/runtime/ReactHostImpl;

    .line 4
    .line 5
    iget-object p0, p0, Lql;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p0, Lcom/facebook/react/runtime/internal/bolts/TaskCompletionSource;

    .line 8
    .line 9
    invoke-static {v0, p0, p1}, Lcom/facebook/react/runtime/ReactHostImpl;->d(Lcom/facebook/react/runtime/ReactHostImpl;Lcom/facebook/react/runtime/internal/bolts/TaskCompletionSource;Z)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public final onStateChanged(Lcom/facebook/react/devsupport/inspector/TracingState;Z)V
    .locals 1

    .line 1
    iget-object v0, p0, Lql;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lcom/facebook/react/runtime/ReactHostImpl;

    .line 4
    .line 5
    iget-object p0, p0, Lql;->Y:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast p0, Lcom/facebook/react/runtime/ReactHostInspectorTarget;

    .line 8
    .line 9
    invoke-static {v0, p0, p1, p2}, Lcom/facebook/react/runtime/ReactHostImpl;->D(Lcom/facebook/react/runtime/ReactHostImpl;Lcom/facebook/react/runtime/ReactHostInspectorTarget;Lcom/facebook/react/devsupport/inspector/TracingState;Z)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public final s(Lcn;)Ljava/lang/Object;
    .locals 8

    .line 1
    iget-byte v0, p0, Lql;->W:B

    .line 2
    .line 3
    const/4 v1, 0x3

    .line 4
    iget-object v2, p0, Lql;->Y:Ljava/lang/Object;

    .line 5
    .line 6
    iget-object p0, p0, Lql;->X:Ljava/lang/Object;

    .line 7
    .line 8
    packed-switch v0, :pswitch_data_0

    .line 9
    .line 10
    .line 11
    :pswitch_0
    check-cast p0, Lqw2;

    .line 12
    .line 13
    check-cast v2, Landroid/view/Surface;

    .line 14
    .line 15
    const-string v0, "TextureViewImpl"

    .line 16
    .line 17
    const-string v3, "Surface set on Preview."

    .line 18
    .line 19
    invoke-static {v0, v3}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    iget-object v0, p0, Lqw2;->h:Lct2;

    .line 23
    .line 24
    invoke-static {}, Lif0;->a()Lif0;

    .line 25
    .line 26
    .line 27
    move-result-object v3

    .line 28
    new-instance v4, Lwb2;

    .line 29
    .line 30
    invoke-direct {v4, p1, v1}, Lwb2;-><init>(Ljava/lang/Object;B)V

    .line 31
    .line 32
    .line 33
    invoke-virtual {v0, v2, v3, v4}, Lct2;->a(Landroid/view/Surface;Ljava/util/concurrent/Executor;Lz50;)V

    .line 34
    .line 35
    .line 36
    new-instance p1, Ljava/lang/StringBuilder;

    .line 37
    .line 38
    const-string v0, "provideSurface[request="

    .line 39
    .line 40
    invoke-direct {p1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 41
    .line 42
    .line 43
    iget-object p0, p0, Lqw2;->h:Lct2;

    .line 44
    .line 45
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    const-string p0, " surface="

    .line 49
    .line 50
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 51
    .line 52
    .line 53
    invoke-virtual {p1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 54
    .line 55
    .line 56
    const-string p0, "]"

    .line 57
    .line 58
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 59
    .line 60
    .line 61
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object p0

    .line 65
    return-object p0

    .line 66
    :pswitch_1
    check-cast p0, Lct2;

    .line 67
    .line 68
    check-cast v2, Ljava/util/concurrent/atomic/AtomicReference;

    .line 69
    .line 70
    invoke-virtual {v2, p1}, Ljava/util/concurrent/atomic/AtomicReference;->set(Ljava/lang/Object;)V

    .line 71
    .line 72
    .line 73
    new-instance p1, Ljava/lang/StringBuilder;

    .line 74
    .line 75
    const-string v0, "SurfaceRequest-surface-recreation("

    .line 76
    .line 77
    invoke-direct {p1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 78
    .line 79
    .line 80
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 81
    .line 82
    .line 83
    move-result p0

    .line 84
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 85
    .line 86
    .line 87
    const-string p0, ")"

    .line 88
    .line 89
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 90
    .line 91
    .line 92
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 93
    .line 94
    .line 95
    move-result-object p0

    .line 96
    return-object p0

    .line 97
    :pswitch_2
    check-cast p0, Ldc2;

    .line 98
    .line 99
    check-cast v2, Lhf;

    .line 100
    .line 101
    new-instance v0, Lew;

    .line 102
    .line 103
    invoke-direct {v0, p0, p1, v1}, Lew;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 104
    .line 105
    .line 106
    iget-object v1, p0, Ldc2;->I:Lqc;

    .line 107
    .line 108
    iget-object v3, p0, Ldc2;->d:Lzj2;

    .line 109
    .line 110
    new-instance v4, Ltl0;

    .line 111
    .line 112
    const/16 v5, 0x1b

    .line 113
    .line 114
    const/4 v6, 0x0

    .line 115
    invoke-direct {v4, p0, v0, v5, v6}, Ltl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;BZ)V

    .line 116
    .line 117
    .line 118
    iget-object v5, v1, Lqc;->a:Lzj2;

    .line 119
    .line 120
    new-instance v6, Lh;

    .line 121
    .line 122
    const/4 v7, 0x1

    .line 123
    invoke-direct {v6, v1, v3, v4, v7}, Lh;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 124
    .line 125
    .line 126
    invoke-virtual {v5, v6}, Lzj2;->execute(Ljava/lang/Runnable;)V

    .line 127
    .line 128
    .line 129
    iget-object v1, p0, Ldc2;->L:Lbm0;

    .line 130
    .line 131
    new-instance v4, Lpe;

    .line 132
    .line 133
    invoke-direct {v4}, Ljava/lang/Object;-><init>()V

    .line 134
    .line 135
    .line 136
    iput-object p0, v4, Lpe;->Z:Ljava/lang/Object;

    .line 137
    .line 138
    iput-object p1, v4, Lpe;->W:Ljava/lang/Object;

    .line 139
    .line 140
    iput-object v0, v4, Lpe;->X:Ljava/lang/Object;

    .line 141
    .line 142
    iput-object v2, v4, Lpe;->Y:Ljava/lang/Object;

    .line 143
    .line 144
    invoke-virtual {v1, v4, v3}, Lbm0;->j(Lkl0;Lzj2;)V

    .line 145
    .line 146
    .line 147
    const-string p0, "audioEncodingFuture"

    .line 148
    .line 149
    return-object p0

    .line 150
    nop

    .line 151
    :pswitch_data_0
    .packed-switch 0xc
        :pswitch_2
        :pswitch_0
        :pswitch_1
    .end packed-switch
.end method
