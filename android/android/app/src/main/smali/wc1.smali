.class public final Lwc1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static q:Lwc1;

.field public static r:Ltc1;


# instance fields
.field public final a:Ltk2;

.field public final b:Lvc1;

.field public final c:La93;

.field public final d:Lrf0;

.field public e:Lno1;

.field public f:Ltl0;

.field public g:Ltl0;

.field public h:Lno1;

.field public i:Ltl0;

.field public j:Lxb0;

.field public k:Lpt1;

.field public l:Lk62;

.field public m:Ln62;

.field public n:Ldb;

.field public o:Lg8;

.field public p:Lcom/facebook/fresco/animation/factory/AnimatedFactoryV2Impl;


# direct methods
.method public constructor <init>(Lvc1;)V
    .locals 3

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    invoke-static {}, Lqy0;->c()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lwc1;->b:Lvc1;

    .line 8
    .line 9
    iget-object v0, p1, Lvc1;->t:Lmm;

    .line 10
    .line 11
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    new-instance v1, Ltk2;

    .line 15
    .line 16
    iget-object v2, p1, Lvc1;->g:Lpe;

    .line 17
    .line 18
    iget-object v2, v2, Lpe;->Z:Ljava/lang/Object;

    .line 19
    .line 20
    check-cast v2, Ljava/util/concurrent/ExecutorService;

    .line 21
    .line 22
    invoke-direct {v1, v2}, Ltk2;-><init>(Ljava/util/concurrent/ExecutorService;)V

    .line 23
    .line 24
    .line 25
    iput-object v1, p0, Lwc1;->a:Ltk2;

    .line 26
    .line 27
    new-instance v1, La93;

    .line 28
    .line 29
    iget-object v2, p1, Lvc1;->v:Liw1;

    .line 30
    .line 31
    invoke-direct {v1, v2}, La93;-><init>(Liw1;)V

    .line 32
    .line 33
    .line 34
    iput-object v1, p0, Lwc1;->c:La93;

    .line 35
    .line 36
    invoke-static {}, Lqy0;->c()V

    .line 37
    .line 38
    .line 39
    iget-object p1, p1, Lvc1;->e:Lrf0;

    .line 40
    .line 41
    iput-object p1, p0, Lwc1;->d:Lrf0;

    .line 42
    .line 43
    iget-boolean p0, v0, Lmm;->a:Z

    .line 44
    .line 45
    if-eqz p0, :cond_0

    .line 46
    .line 47
    sget-object p0, Lkc1;->d:Lkotlin/Lazy;

    .line 48
    .line 49
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    check-cast p0, Lkc1;

    .line 54
    .line 55
    const/4 p1, 0x1

    .line 56
    iput-boolean p1, p0, Lkc1;->c:Z

    .line 57
    .line 58
    :cond_0
    return-void
.end method

.method public static declared-synchronized f(Lvc1;)V
    .locals 4

    .line 1
    const-class v0, Lwc1;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    sget-object v1, Lwc1;->q:Lwc1;

    .line 5
    .line 6
    if-eqz v1, :cond_0

    .line 7
    .line 8
    const-string v1, "ImagePipelineFactory has already been initialized! `ImagePipelineFactory.initialize(...)` should only be called once to avoid unexpected behavior."

    .line 9
    .line 10
    sget-object v2, Lgq0;->a:Lgw1;

    .line 11
    .line 12
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    const/4 v2, 0x6

    .line 16
    invoke-static {v2}, Lgw1;->g(I)Z

    .line 17
    .line 18
    .line 19
    move-result v3

    .line 20
    if-eqz v3, :cond_0

    .line 21
    .line 22
    invoke-virtual {v0}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v3

    .line 26
    invoke-static {v3, v2, v1}, Lgw1;->i(Ljava/lang/String;ILjava/lang/String;)V

    .line 27
    .line 28
    .line 29
    :cond_0
    new-instance v1, Lwc1;

    .line 30
    .line 31
    invoke-direct {v1, p0}, Lwc1;-><init>(Lvc1;)V

    .line 32
    .line 33
    .line 34
    sput-object v1, Lwc1;->q:Lwc1;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 35
    .line 36
    monitor-exit v0

    .line 37
    return-void

    .line 38
    :goto_0
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 39
    throw p0

    .line 40
    :catchall_0
    move-exception p0

    .line 41
    goto :goto_0
.end method


# virtual methods
.method public final a()Lw70;
    .locals 4

    .line 1
    iget-object v0, p0, Lwc1;->b:Lvc1;

    .line 2
    .line 3
    iget-object v1, v0, Lvc1;->t:Lmm;

    .line 4
    .line 5
    iget-object v2, p0, Lwc1;->e:Lno1;

    .line 6
    .line 7
    if-nez v2, :cond_0

    .line 8
    .line 9
    iget-object v2, v0, Lvc1;->w:Lgw1;

    .line 10
    .line 11
    iget-object v3, v0, Lvc1;->a:Lhb0;

    .line 12
    .line 13
    iget-object v0, v0, Lvc1;->k:Lhw1;

    .line 14
    .line 15
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    new-instance v1, Lfw1;

    .line 25
    .line 26
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 27
    .line 28
    .line 29
    new-instance v2, Lno1;

    .line 30
    .line 31
    invoke-direct {v2, v1, v3}, Lno1;-><init>(Lm43;Ljr2;)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    iput-object v2, p0, Lwc1;->e:Lno1;

    .line 38
    .line 39
    :cond_0
    return-object v2
.end method

.method public final b()Ltl0;
    .locals 5

    .line 1
    iget-object v0, p0, Lwc1;->i:Ltl0;

    .line 2
    .line 3
    if-nez v0, :cond_1

    .line 4
    .line 5
    iget-object v0, p0, Lwc1;->h:Lno1;

    .line 6
    .line 7
    iget-object v1, p0, Lwc1;->b:Lvc1;

    .line 8
    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    iget-object v0, v1, Lvc1;->f:Lq90;

    .line 12
    .line 13
    iget-object v2, v1, Lvc1;->k:Lhw1;

    .line 14
    .line 15
    new-instance v3, Lhw1;

    .line 16
    .line 17
    const/16 v4, 0xd

    .line 18
    .line 19
    invoke-direct {v3, v4}, Lhw1;-><init>(B)V

    .line 20
    .line 21
    .line 22
    new-instance v4, Lno1;

    .line 23
    .line 24
    invoke-direct {v4, v3, v0}, Lno1;-><init>(Lm43;Ljr2;)V

    .line 25
    .line 26
    .line 27
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 28
    .line 29
    .line 30
    iput-object v4, p0, Lwc1;->h:Lno1;

    .line 31
    .line 32
    move-object v0, v4

    .line 33
    :cond_0
    iget-object v1, v1, Lvc1;->h:Lgw1;

    .line 34
    .line 35
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    new-instance v2, Lnu0;

    .line 39
    .line 40
    const/16 v3, 0xc

    .line 41
    .line 42
    invoke-direct {v2, v1, v3}, Lnu0;-><init>(Ljava/lang/Object;B)V

    .line 43
    .line 44
    .line 45
    new-instance v1, Ltl0;

    .line 46
    .line 47
    const/16 v3, 0xe

    .line 48
    .line 49
    invoke-direct {v1, v0, v2, v3}, Ltl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 50
    .line 51
    .line 52
    iput-object v1, p0, Lwc1;->i:Ltl0;

    .line 53
    .line 54
    return-object v1

    .line 55
    :cond_1
    return-object v0
.end method

.method public final c()Ltc1;
    .locals 25

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    sget-object v0, Lwc1;->r:Ltc1;

    .line 4
    .line 5
    if-nez v0, :cond_9

    .line 6
    .line 7
    new-instance v2, Ltc1;

    .line 8
    .line 9
    iget-object v12, v1, Lwc1;->b:Lvc1;

    .line 10
    .line 11
    iget-object v3, v12, Lvc1;->t:Lmm;

    .line 12
    .line 13
    iget-object v4, v12, Lvc1;->c:Landroid/content/Context;

    .line 14
    .line 15
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    iget-object v0, v1, Lwc1;->m:Ln62;

    .line 19
    .line 20
    iget-object v7, v1, Lwc1;->a:Ltk2;

    .line 21
    .line 22
    iget-object v8, v1, Lwc1;->d:Lrf0;

    .line 23
    .line 24
    if-nez v0, :cond_6

    .line 25
    .line 26
    new-instance v19, Ln62;

    .line 27
    .line 28
    invoke-virtual {v4}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    invoke-virtual {v0}, Landroid/content/Context;->getContentResolver()Landroid/content/ContentResolver;

    .line 33
    .line 34
    .line 35
    move-result-object v20

    .line 36
    iget-object v0, v1, Lwc1;->l:Lk62;

    .line 37
    .line 38
    if-nez v0, :cond_4

    .line 39
    .line 40
    iget-object v9, v12, Lvc1;->m:Lcl1;

    .line 41
    .line 42
    iget-object v0, v9, Lcl1;->d0:Ljava/lang/Object;

    .line 43
    .line 44
    check-cast v0, Lxt2;

    .line 45
    .line 46
    invoke-virtual {v0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object v0

    .line 50
    move-object v10, v0

    .line 51
    check-cast v10, Ll01;

    .line 52
    .line 53
    iget-object v0, v1, Lwc1;->j:Lxb0;

    .line 54
    .line 55
    if-nez v0, :cond_1

    .line 56
    .line 57
    iget-boolean v0, v3, Lmm;->a:Z

    .line 58
    .line 59
    if-eqz v0, :cond_0

    .line 60
    .line 61
    new-instance v0, Lic3;

    .line 62
    .line 63
    invoke-virtual {v4}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 64
    .line 65
    .line 66
    move-result-object v11

    .line 67
    invoke-virtual {v11}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 68
    .line 69
    .line 70
    move-result-object v11

    .line 71
    invoke-direct {v0, v11}, Lic3;-><init>(Landroid/content/res/Resources;)V

    .line 72
    .line 73
    .line 74
    :goto_0
    move-object v11, v0

    .line 75
    goto :goto_1

    .line 76
    :cond_0
    const/4 v0, 0x0

    .line 77
    goto :goto_0

    .line 78
    :goto_1
    new-instance v13, Ljava/util/HashMap;

    .line 79
    .line 80
    invoke-direct {v13}, Ljava/util/HashMap;-><init>()V

    .line 81
    .line 82
    .line 83
    const-class v14, Lwc1;

    .line 84
    .line 85
    sget-object v15, Ljava/lang/Boolean;->TYPE:Ljava/lang/Class;

    .line 86
    .line 87
    const-class v5, Ly22;

    .line 88
    .line 89
    iget-object v6, v12, Lvc1;->t:Lmm;

    .line 90
    .line 91
    :try_start_0
    const-class v0, Lv01;
    :try_end_0
    .catch Ljava/lang/ClassNotFoundException; {:try_start_0 .. :try_end_0} :catch_6
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_5

    .line 92
    .line 93
    move-object/from16 v24, v2

    .line 94
    .line 95
    :try_start_1
    filled-new-array {v5, v15, v15, v15}, [Ljava/lang/Class;

    .line 96
    .line 97
    .line 98
    move-result-object v2

    .line 99
    invoke-virtual {v0, v2}, Ljava/lang/Class;->getConstructor([Ljava/lang/Class;)Ljava/lang/reflect/Constructor;

    .line 100
    .line 101
    .line 102
    move-result-object v0

    .line 103
    invoke-virtual {v1}, Lwc1;->d()Ly22;

    .line 104
    .line 105
    .line 106
    move-result-object v2

    .line 107
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_1
    .catch Ljava/lang/ClassNotFoundException; {:try_start_1 .. :try_end_1} :catch_4
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_3

    .line 108
    .line 109
    .line 110
    move-object/from16 v18, v3

    .line 111
    .line 112
    :try_start_2
    sget-object v3, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;
    :try_end_2
    .catch Ljava/lang/ClassNotFoundException; {:try_start_2 .. :try_end_2} :catch_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_1

    .line 113
    .line 114
    move-object/from16 v21, v4

    .line 115
    .line 116
    :try_start_3
    sget-object v4, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 117
    .line 118
    filled-new-array {v2, v3, v3, v4}, [Ljava/lang/Object;

    .line 119
    .line 120
    .line 121
    move-result-object v2

    .line 122
    invoke-virtual {v0, v2}, Ljava/lang/reflect/Constructor;->newInstance([Ljava/lang/Object;)Ljava/lang/Object;

    .line 123
    .line 124
    .line 125
    move-result-object v0

    .line 126
    check-cast v0, Lhc1;

    .line 127
    .line 128
    sget-object v2, Lzb0;->c:Ljc1;

    .line 129
    .line 130
    invoke-virtual {v13, v2, v0}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_3
    .catch Ljava/lang/ClassNotFoundException; {:try_start_3 .. :try_end_3} :catch_7
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_0

    .line 131
    .line 132
    .line 133
    goto :goto_7

    .line 134
    :catch_0
    move-exception v0

    .line 135
    goto :goto_6

    .line 136
    :catch_1
    move-exception v0

    .line 137
    :goto_2
    move-object/from16 v21, v4

    .line 138
    .line 139
    goto :goto_6

    .line 140
    :catch_2
    :goto_3
    move-object/from16 v21, v4

    .line 141
    .line 142
    goto :goto_7

    .line 143
    :catch_3
    move-exception v0

    .line 144
    :goto_4
    move-object/from16 v18, v3

    .line 145
    .line 146
    goto :goto_2

    .line 147
    :catch_4
    :goto_5
    move-object/from16 v18, v3

    .line 148
    .line 149
    goto :goto_3

    .line 150
    :catch_5
    move-exception v0

    .line 151
    move-object/from16 v24, v2

    .line 152
    .line 153
    goto :goto_4

    .line 154
    :goto_6
    const-string v2, "Failed to instantiate GIF decoder via reflection"

    .line 155
    .line 156
    invoke-static {v14, v2, v0}, Lgq0;->t(Ljava/lang/Class;Ljava/lang/String;Ljava/lang/Exception;)V

    .line 157
    .line 158
    .line 159
    goto :goto_7

    .line 160
    :catch_6
    move-object/from16 v24, v2

    .line 161
    .line 162
    goto :goto_5

    .line 163
    :catch_7
    :goto_7
    :try_start_4
    const-string v0, "com.facebook.animated.webp.WebPImageDecoder"

    .line 164
    .line 165
    invoke-static {v0}, Ljava/lang/Class;->forName(Ljava/lang/String;)Ljava/lang/Class;

    .line 166
    .line 167
    .line 168
    move-result-object v0

    .line 169
    filled-new-array {v5, v15, v15, v15}, [Ljava/lang/Class;

    .line 170
    .line 171
    .line 172
    move-result-object v2

    .line 173
    invoke-virtual {v0, v2}, Ljava/lang/Class;->getConstructor([Ljava/lang/Class;)Ljava/lang/reflect/Constructor;

    .line 174
    .line 175
    .line 176
    move-result-object v0

    .line 177
    invoke-virtual {v1}, Lwc1;->d()Ly22;

    .line 178
    .line 179
    .line 180
    move-result-object v2

    .line 181
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 182
    .line 183
    .line 184
    sget-object v3, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 185
    .line 186
    sget-object v4, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 187
    .line 188
    filled-new-array {v2, v3, v3, v4}, [Ljava/lang/Object;

    .line 189
    .line 190
    .line 191
    move-result-object v2

    .line 192
    invoke-virtual {v0, v2}, Ljava/lang/reflect/Constructor;->newInstance([Ljava/lang/Object;)Ljava/lang/Object;

    .line 193
    .line 194
    .line 195
    move-result-object v0

    .line 196
    check-cast v0, Lhc1;

    .line 197
    .line 198
    sget-object v2, Lzb0;->j:Ljc1;

    .line 199
    .line 200
    invoke-virtual {v13, v2, v0}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_4
    .catch Ljava/lang/ClassNotFoundException; {:try_start_4 .. :try_end_4} :catch_9
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_8

    .line 201
    .line 202
    .line 203
    goto :goto_8

    .line 204
    :catch_8
    move-exception v0

    .line 205
    const-string v2, "Failed to instantiate WebP decoder via reflection"

    .line 206
    .line 207
    invoke-static {v14, v2, v0}, Lgq0;->t(Ljava/lang/Class;Ljava/lang/String;Ljava/lang/Exception;)V

    .line 208
    .line 209
    .line 210
    :catch_9
    :goto_8
    new-instance v0, Lxb0;

    .line 211
    .line 212
    invoke-virtual {v1}, Lwc1;->e()Lz22;

    .line 213
    .line 214
    .line 215
    move-result-object v2

    .line 216
    invoke-direct {v0, v11, v2, v13}, Lxb0;-><init>(Lic3;Lz22;Ljava/util/HashMap;)V

    .line 217
    .line 218
    .line 219
    iput-object v0, v1, Lwc1;->j:Lxb0;

    .line 220
    .line 221
    :goto_9
    move-object v6, v0

    .line 222
    move-object v2, v7

    .line 223
    goto :goto_a

    .line 224
    :cond_1
    move-object/from16 v24, v2

    .line 225
    .line 226
    move-object/from16 v18, v3

    .line 227
    .line 228
    move-object/from16 v21, v4

    .line 229
    .line 230
    goto :goto_9

    .line 231
    :goto_a
    iget-object v7, v12, Lvc1;->n:La93;

    .line 232
    .line 233
    move-object v14, v8

    .line 234
    iget-object v8, v12, Lvc1;->d:Lhh0;

    .line 235
    .line 236
    iget-boolean v0, v12, Lvc1;->r:Z

    .line 237
    .line 238
    move-object v5, v10

    .line 239
    iget-object v10, v12, Lvc1;->g:Lpe;

    .line 240
    .line 241
    const/4 v3, 0x0

    .line 242
    invoke-virtual {v9, v3}, Lcl1;->j(I)Ltl0;

    .line 243
    .line 244
    .line 245
    move-result-object v11

    .line 246
    iget-object v3, v9, Lcl1;->c0:Ljava/lang/Object;

    .line 247
    .line 248
    check-cast v3, Lxt2;

    .line 249
    .line 250
    invoke-virtual {v3}, Lxt2;->getValue()Ljava/lang/Object;

    .line 251
    .line 252
    .line 253
    move-result-object v3

    .line 254
    check-cast v3, Lp32;

    .line 255
    .line 256
    iget-object v4, v1, Lwc1;->g:Ltl0;

    .line 257
    .line 258
    if-nez v4, :cond_3

    .line 259
    .line 260
    iget-object v4, v12, Lvc1;->t:Lmm;

    .line 261
    .line 262
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 263
    .line 264
    .line 265
    iget-object v4, v1, Lwc1;->f:Ltl0;

    .line 266
    .line 267
    if-nez v4, :cond_2

    .line 268
    .line 269
    invoke-virtual {v1}, Lwc1;->a()Lw70;

    .line 270
    .line 271
    .line 272
    move-result-object v4

    .line 273
    iget-object v9, v12, Lvc1;->h:Lgw1;

    .line 274
    .line 275
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 276
    .line 277
    .line 278
    new-instance v13, Lcg2;

    .line 279
    .line 280
    const/16 v15, 0x14

    .line 281
    .line 282
    invoke-direct {v13, v9, v15}, Lcg2;-><init>(Ljava/lang/Object;B)V

    .line 283
    .line 284
    .line 285
    new-instance v9, Ltl0;

    .line 286
    .line 287
    const/16 v15, 0xe

    .line 288
    .line 289
    invoke-direct {v9, v4, v13, v15}, Ltl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 290
    .line 291
    .line 292
    iput-object v9, v1, Lwc1;->f:Ltl0;

    .line 293
    .line 294
    move-object v4, v9

    .line 295
    :cond_2
    iput-object v4, v1, Lwc1;->g:Ltl0;

    .line 296
    .line 297
    :cond_3
    invoke-virtual {v1}, Lwc1;->b()Ltl0;

    .line 298
    .line 299
    .line 300
    move-result-object v13

    .line 301
    iget-object v15, v12, Lvc1;->b:Ljb0;

    .line 302
    .line 303
    invoke-virtual {v1}, Lwc1;->d()Ly22;

    .line 304
    .line 305
    .line 306
    move-result-object v16

    .line 307
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 308
    .line 309
    .line 310
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 311
    .line 312
    .line 313
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 314
    .line 315
    .line 316
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 317
    .line 318
    .line 319
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 320
    .line 321
    .line 322
    invoke-virtual {v14}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 323
    .line 324
    .line 325
    invoke-virtual {v15}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 326
    .line 327
    .line 328
    new-instance v3, Lk62;

    .line 329
    .line 330
    iget-object v9, v1, Lwc1;->c:La93;

    .line 331
    .line 332
    move-object/from16 v17, v21

    .line 333
    .line 334
    move-object/from16 v21, v2

    .line 335
    .line 336
    move-object/from16 v2, v18

    .line 337
    .line 338
    move-object/from16 v18, v12

    .line 339
    .line 340
    move-object v12, v4

    .line 341
    move-object/from16 v4, v17

    .line 342
    .line 343
    move-object/from16 v17, v9

    .line 344
    .line 345
    move v9, v0

    .line 346
    invoke-direct/range {v3 .. v18}, Lk62;-><init>(Landroid/content/Context;Ll01;Lxb0;La93;Lhh0;ZLpe;Ltl0;Ljq1;Ltl0;Lrf0;Ljb0;Ly22;La93;Lvc1;)V

    .line 347
    .line 348
    .line 349
    move-object v8, v14

    .line 350
    move-object/from16 v12, v18

    .line 351
    .line 352
    iput-object v3, v1, Lwc1;->l:Lk62;

    .line 353
    .line 354
    move-object v15, v3

    .line 355
    goto :goto_b

    .line 356
    :cond_4
    move-object/from16 v24, v2

    .line 357
    .line 358
    move-object v2, v3

    .line 359
    move-object/from16 v21, v7

    .line 360
    .line 361
    move-object v15, v0

    .line 362
    :goto_b
    iget-object v0, v12, Lvc1;->l:Lnh;

    .line 363
    .line 364
    iget-boolean v3, v12, Lvc1;->r:Z

    .line 365
    .line 366
    iget-object v4, v12, Lvc1;->d:Lhh0;

    .line 367
    .line 368
    iget-boolean v5, v12, Lvc1;->u:Z

    .line 369
    .line 370
    iget-object v6, v1, Lwc1;->k:Lpt1;

    .line 371
    .line 372
    if-nez v6, :cond_5

    .line 373
    .line 374
    new-instance v6, Lpt1;

    .line 375
    .line 376
    invoke-direct {v6}, Ljava/lang/Object;-><init>()V

    .line 377
    .line 378
    .line 379
    iput-object v6, v1, Lwc1;->k:Lpt1;

    .line 380
    .line 381
    :cond_5
    iget-object v7, v12, Lvc1;->q:Lyk0;

    .line 382
    .line 383
    iget-object v9, v2, Lmm;->c:Ljava/lang/Object;

    .line 384
    .line 385
    move-object/from16 v23, v9

    .line 386
    .line 387
    check-cast v23, Lhb0;

    .line 388
    .line 389
    move-object/from16 v16, v0

    .line 390
    .line 391
    move/from16 v17, v3

    .line 392
    .line 393
    move-object/from16 v22, v7

    .line 394
    .line 395
    move-object/from16 v13, v19

    .line 396
    .line 397
    move-object/from16 v14, v20

    .line 398
    .line 399
    move-object/from16 v18, v21

    .line 400
    .line 401
    move-object/from16 v19, v4

    .line 402
    .line 403
    move/from16 v20, v5

    .line 404
    .line 405
    move-object/from16 v21, v6

    .line 406
    .line 407
    invoke-direct/range {v13 .. v23}, Ln62;-><init>(Landroid/content/ContentResolver;Lk62;Lnh;ZLtk2;Lhh0;ZLpt1;Ljava/util/Set;Lhb0;)V

    .line 408
    .line 409
    .line 410
    iput-object v13, v1, Lwc1;->m:Ln62;

    .line 411
    .line 412
    move-object v0, v13

    .line 413
    goto :goto_c

    .line 414
    :cond_6
    move-object/from16 v24, v2

    .line 415
    .line 416
    move-object v2, v3

    .line 417
    move-object/from16 v18, v7

    .line 418
    .line 419
    :goto_c
    iget-object v3, v12, Lvc1;->o:Ljava/util/Set;

    .line 420
    .line 421
    iget-object v4, v12, Lvc1;->p:Lyk0;

    .line 422
    .line 423
    iget-object v5, v12, Lvc1;->i:Lq90;

    .line 424
    .line 425
    iget-object v6, v1, Lwc1;->g:Ltl0;

    .line 426
    .line 427
    if-nez v6, :cond_8

    .line 428
    .line 429
    iget-object v6, v12, Lvc1;->t:Lmm;

    .line 430
    .line 431
    invoke-virtual {v6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 432
    .line 433
    .line 434
    iget-object v6, v1, Lwc1;->f:Ltl0;

    .line 435
    .line 436
    if-nez v6, :cond_7

    .line 437
    .line 438
    invoke-virtual {v1}, Lwc1;->a()Lw70;

    .line 439
    .line 440
    .line 441
    move-result-object v6

    .line 442
    iget-object v7, v12, Lvc1;->h:Lgw1;

    .line 443
    .line 444
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 445
    .line 446
    .line 447
    new-instance v9, Lcg2;

    .line 448
    .line 449
    const/16 v15, 0x14

    .line 450
    .line 451
    invoke-direct {v9, v7, v15}, Lcg2;-><init>(Ljava/lang/Object;B)V

    .line 452
    .line 453
    .line 454
    new-instance v7, Ltl0;

    .line 455
    .line 456
    const/16 v15, 0xe

    .line 457
    .line 458
    invoke-direct {v7, v6, v9, v15}, Ltl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 459
    .line 460
    .line 461
    iput-object v7, v1, Lwc1;->f:Ltl0;

    .line 462
    .line 463
    move-object v6, v7

    .line 464
    :cond_7
    iput-object v6, v1, Lwc1;->g:Ltl0;

    .line 465
    .line 466
    :cond_8
    invoke-virtual {v1}, Lwc1;->b()Ltl0;

    .line 467
    .line 468
    .line 469
    move-result-object v7

    .line 470
    iget-object v9, v12, Lvc1;->b:Ljb0;

    .line 471
    .line 472
    iget-object v1, v2, Lmm;->b:Ljava/lang/Object;

    .line 473
    .line 474
    move-object v11, v1

    .line 475
    check-cast v11, Lhb0;

    .line 476
    .line 477
    move-object v2, v0

    .line 478
    move-object/from16 v10, v18

    .line 479
    .line 480
    move-object/from16 v1, v24

    .line 481
    .line 482
    invoke-direct/range {v1 .. v12}, Ltc1;-><init>(Ln62;Ljava/util/Set;Ljava/util/Set;Lq90;Ljq1;Ltl0;Lrf0;Ljb0;Ltk2;Lhb0;Lvc1;)V

    .line 483
    .line 484
    .line 485
    sput-object v1, Lwc1;->r:Ltc1;

    .line 486
    .line 487
    return-object v1

    .line 488
    :cond_9
    return-object v0
.end method

.method public final d()Ly22;
    .locals 4

    .line 1
    iget-object v0, p0, Lwc1;->n:Ldb;

    .line 2
    .line 3
    if-nez v0, :cond_1

    .line 4
    .line 5
    iget-object v0, p0, Lwc1;->b:Lvc1;

    .line 6
    .line 7
    iget-object v0, v0, Lvc1;->m:Lcl1;

    .line 8
    .line 9
    invoke-virtual {p0}, Lwc1;->e()Lz22;

    .line 10
    .line 11
    .line 12
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 16
    .line 17
    const/16 v2, 0x1f

    .line 18
    .line 19
    iget-object v3, p0, Lwc1;->c:La93;

    .line 20
    .line 21
    if-lt v1, v2, :cond_0

    .line 22
    .line 23
    new-instance v1, Lz6;

    .line 24
    .line 25
    invoke-virtual {v0}, Lcl1;->e()Lgj;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 30
    .line 31
    .line 32
    invoke-direct {v1, v0, v3}, Ldb;-><init>(Lgj;La93;)V

    .line 33
    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_0
    new-instance v1, Ldb;

    .line 37
    .line 38
    invoke-virtual {v0}, Lcl1;->e()Lgj;

    .line 39
    .line 40
    .line 41
    move-result-object v0

    .line 42
    invoke-direct {v1, v0, v3}, Ldb;-><init>(Lgj;La93;)V

    .line 43
    .line 44
    .line 45
    :goto_0
    iput-object v1, p0, Lwc1;->n:Ldb;

    .line 46
    .line 47
    return-object v1

    .line 48
    :cond_1
    return-object v0
.end method

.method public final e()Lz22;
    .locals 7

    .line 1
    iget-object v0, p0, Lwc1;->b:Lvc1;

    .line 2
    .line 3
    iget-object v1, v0, Lvc1;->t:Lmm;

    .line 4
    .line 5
    iget-object v2, p0, Lwc1;->o:Lg8;

    .line 6
    .line 7
    if-nez v2, :cond_1

    .line 8
    .line 9
    iget-object v0, v0, Lvc1;->m:Lcl1;

    .line 10
    .line 11
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    iget-object v1, v1, Lmm;->e:Ljava/lang/Object;

    .line 15
    .line 16
    check-cast v1, Lfw1;

    .line 17
    .line 18
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 25
    .line 26
    const/16 v3, 0x1a

    .line 27
    .line 28
    if-lt v2, v3, :cond_0

    .line 29
    .line 30
    invoke-static {v0}, Lgv3;->a(Lcl1;)Lr32;

    .line 31
    .line 32
    .line 33
    move-result-object v2

    .line 34
    new-instance v3, Lcd0;

    .line 35
    .line 36
    invoke-virtual {v0}, Lcl1;->e()Lgj;

    .line 37
    .line 38
    .line 39
    move-result-object v4

    .line 40
    new-instance v5, La32;

    .line 41
    .line 42
    const/4 v6, 0x0

    .line 43
    invoke-direct {v5, v6}, La32;-><init>(B)V

    .line 44
    .line 45
    .line 46
    invoke-direct {v3, v2, v1, v4, v5}, Lcd0;-><init>(Lr32;Lfw1;Lgj;Lkotlin/jvm/functions/Function3;)V

    .line 47
    .line 48
    .line 49
    new-instance v2, Leb;

    .line 50
    .line 51
    invoke-virtual {v0}, Lcl1;->e()Lgj;

    .line 52
    .line 53
    .line 54
    move-result-object v0

    .line 55
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 56
    .line 57
    .line 58
    invoke-direct {v2, v0, v1, v3}, Lg8;-><init>(Lgj;Lfw1;Lcd0;)V

    .line 59
    .line 60
    .line 61
    goto :goto_0

    .line 62
    :cond_0
    invoke-static {v0}, Lgv3;->a(Lcl1;)Lr32;

    .line 63
    .line 64
    .line 65
    move-result-object v2

    .line 66
    new-instance v3, Lcd0;

    .line 67
    .line 68
    invoke-virtual {v0}, Lcl1;->e()Lgj;

    .line 69
    .line 70
    .line 71
    move-result-object v4

    .line 72
    new-instance v5, La32;

    .line 73
    .line 74
    const/4 v6, 0x1

    .line 75
    invoke-direct {v5, v6}, La32;-><init>(B)V

    .line 76
    .line 77
    .line 78
    invoke-direct {v3, v2, v1, v4, v5}, Lcd0;-><init>(Lr32;Lfw1;Lgj;Lkotlin/jvm/functions/Function3;)V

    .line 79
    .line 80
    .line 81
    new-instance v2, Leb;

    .line 82
    .line 83
    invoke-virtual {v0}, Lcl1;->e()Lgj;

    .line 84
    .line 85
    .line 86
    move-result-object v0

    .line 87
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 88
    .line 89
    .line 90
    invoke-direct {v2, v0, v1, v3}, Lg8;-><init>(Lgj;Lfw1;Lcd0;)V

    .line 91
    .line 92
    .line 93
    :goto_0
    iput-object v2, p0, Lwc1;->o:Lg8;

    .line 94
    .line 95
    :cond_1
    return-object v2
.end method
