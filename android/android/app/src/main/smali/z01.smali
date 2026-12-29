.class public abstract Lz01;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Landroid/content/Context;

.field public final b:Ljava/lang/String;

.field public final c:Lmj3;

.field public final d:Lv6;

.field public final e:Lh7;

.field public final f:Landroid/os/Looper;

.field public final g:I

.field public final h:Lyd3;

.field public final i:Lhw1;

.field public final j:Le11;


# direct methods
.method public constructor <init>(Landroid/content/Context;Landroid/app/Activity;Lmj3;Lv6;Ly01;)V
    .locals 3

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const-string v0, "Null context is not permitted."

    .line 5
    .line 6
    invoke-static {p1, v0}, Lmv3;->g(Ljava/lang/Object;Ljava/lang/String;)V

    .line 7
    .line 8
    .line 9
    const-string v0, "Api must not be null."

    .line 10
    .line 11
    invoke-static {p3, v0}, Lmv3;->g(Ljava/lang/Object;Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    const-string v0, "Settings must not be null; use Settings.DEFAULT_SETTINGS instead."

    .line 15
    .line 16
    invoke-static {p5, v0}, Lmv3;->g(Ljava/lang/Object;Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    invoke-virtual {p1}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    const-string v1, "The provided context did not have an application context."

    .line 24
    .line 25
    invoke-static {v0, v1}, Lmv3;->g(Ljava/lang/Object;Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    iput-object v0, p0, Lz01;->a:Landroid/content/Context;

    .line 29
    .line 30
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 31
    .line 32
    const/16 v2, 0x1e

    .line 33
    .line 34
    if-lt v1, v2, :cond_0

    .line 35
    .line 36
    invoke-static {p1}, Lx0;->q(Landroid/content/Context;)Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object p1

    .line 40
    goto :goto_0

    .line 41
    :cond_0
    const/4 p1, 0x0

    .line 42
    :goto_0
    iput-object p1, p0, Lz01;->b:Ljava/lang/String;

    .line 43
    .line 44
    iput-object p3, p0, Lz01;->c:Lmj3;

    .line 45
    .line 46
    iput-object p4, p0, Lz01;->d:Lv6;

    .line 47
    .line 48
    iget-object v1, p5, Ly01;->b:Landroid/os/Looper;

    .line 49
    .line 50
    iput-object v1, p0, Lz01;->f:Landroid/os/Looper;

    .line 51
    .line 52
    new-instance v1, Lh7;

    .line 53
    .line 54
    invoke-direct {v1, p3, p4, p1}, Lh7;-><init>(Lmj3;Lv6;Ljava/lang/String;)V

    .line 55
    .line 56
    .line 57
    iput-object v1, p0, Lz01;->e:Lh7;

    .line 58
    .line 59
    new-instance p1, Lyd3;

    .line 60
    .line 61
    invoke-direct {p1, p0}, Lyd3;-><init>(Lz01;)V

    .line 62
    .line 63
    .line 64
    iput-object p1, p0, Lz01;->h:Lyd3;

    .line 65
    .line 66
    invoke-static {v0}, Le11;->f(Landroid/content/Context;)Le11;

    .line 67
    .line 68
    .line 69
    move-result-object p1

    .line 70
    iput-object p1, p0, Lz01;->j:Le11;

    .line 71
    .line 72
    iget-object p3, p1, Le11;->h:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 73
    .line 74
    invoke-virtual {p3}, Ljava/util/concurrent/atomic/AtomicInteger;->getAndIncrement()I

    .line 75
    .line 76
    .line 77
    move-result p3

    .line 78
    iput p3, p0, Lz01;->g:I

    .line 79
    .line 80
    iget-object p3, p5, Ly01;->a:Lhw1;

    .line 81
    .line 82
    iput-object p3, p0, Lz01;->i:Lhw1;

    .line 83
    .line 84
    if-eqz p2, :cond_a

    .line 85
    .line 86
    instance-of p3, p2, Lcom/google/android/gms/common/api/GoogleApiActivity;

    .line 87
    .line 88
    if-nez p3, :cond_a

    .line 89
    .line 90
    invoke-static {}, Landroid/os/Looper;->myLooper()Landroid/os/Looper;

    .line 91
    .line 92
    .line 93
    move-result-object p3

    .line 94
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 95
    .line 96
    .line 97
    move-result-object p4

    .line 98
    if-ne p3, p4, :cond_a

    .line 99
    .line 100
    instance-of p3, p2, Landroidx/fragment/app/r;

    .line 101
    .line 102
    if-eqz p3, :cond_4

    .line 103
    .line 104
    check-cast p2, Landroidx/fragment/app/r;

    .line 105
    .line 106
    const-string p3, "SLifecycleFragmentImpl"

    .line 107
    .line 108
    sget-object p4, Lck3;->X:Ljava/util/WeakHashMap;

    .line 109
    .line 110
    invoke-virtual {p4, p2}, Ljava/util/WeakHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 111
    .line 112
    .line 113
    move-result-object p5

    .line 114
    check-cast p5, Ljava/lang/ref/WeakReference;

    .line 115
    .line 116
    if-eqz p5, :cond_1

    .line 117
    .line 118
    invoke-virtual {p5}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 119
    .line 120
    .line 121
    move-result-object p5

    .line 122
    check-cast p5, Lck3;

    .line 123
    .line 124
    if-nez p5, :cond_8

    .line 125
    .line 126
    :cond_1
    :try_start_0
    invoke-virtual {p2}, Landroidx/fragment/app/r;->getSupportFragmentManager()Landroidx/fragment/app/x;

    .line 127
    .line 128
    .line 129
    move-result-object p5

    .line 130
    invoke-virtual {p5, p3}, Landroidx/fragment/app/x;->D(Ljava/lang/String;)Landroidx/fragment/app/Fragment;

    .line 131
    .line 132
    .line 133
    move-result-object p5

    .line 134
    check-cast p5, Lck3;
    :try_end_0
    .catch Ljava/lang/ClassCastException; {:try_start_0 .. :try_end_0} :catch_0

    .line 135
    .line 136
    if-eqz p5, :cond_2

    .line 137
    .line 138
    invoke-virtual {p5}, Landroidx/fragment/app/Fragment;->isRemoving()Z

    .line 139
    .line 140
    .line 141
    move-result v0

    .line 142
    if-eqz v0, :cond_3

    .line 143
    .line 144
    :cond_2
    new-instance p5, Lck3;

    .line 145
    .line 146
    invoke-direct {p5}, Lck3;-><init>()V

    .line 147
    .line 148
    .line 149
    invoke-virtual {p2}, Landroidx/fragment/app/r;->getSupportFragmentManager()Landroidx/fragment/app/x;

    .line 150
    .line 151
    .line 152
    move-result-object v0

    .line 153
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 154
    .line 155
    .line 156
    new-instance v2, Landroidx/fragment/app/a;

    .line 157
    .line 158
    invoke-direct {v2, v0}, Landroidx/fragment/app/a;-><init>(Landroidx/fragment/app/x;)V

    .line 159
    .line 160
    .line 161
    const/4 v0, 0x0

    .line 162
    invoke-virtual {v2, v0, p5, p3}, Landroidx/fragment/app/a;->c(ILandroidx/fragment/app/Fragment;Ljava/lang/String;)V

    .line 163
    .line 164
    .line 165
    const/4 p3, 0x1

    .line 166
    invoke-virtual {v2, p3, p3}, Landroidx/fragment/app/a;->f(ZZ)I

    .line 167
    .line 168
    .line 169
    :cond_3
    new-instance p3, Ljava/lang/ref/WeakReference;

    .line 170
    .line 171
    invoke-direct {p3, p5}, Ljava/lang/ref/WeakReference;-><init>(Ljava/lang/Object;)V

    .line 172
    .line 173
    .line 174
    invoke-virtual {p4, p2, p3}, Ljava/util/WeakHashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 175
    .line 176
    .line 177
    goto :goto_1

    .line 178
    :catch_0
    move-exception p0

    .line 179
    new-instance p1, Ljava/lang/IllegalStateException;

    .line 180
    .line 181
    const-string p2, "Fragment with tag SLifecycleFragmentImpl is not a SupportLifecycleFragmentImpl"

    .line 182
    .line 183
    invoke-direct {p1, p2, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 184
    .line 185
    .line 186
    throw p1

    .line 187
    :cond_4
    const-string p3, "LifecycleFragmentImpl"

    .line 188
    .line 189
    sget-object p4, Leg3;->X:Ljava/util/WeakHashMap;

    .line 190
    .line 191
    invoke-virtual {p4, p2}, Ljava/util/WeakHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 192
    .line 193
    .line 194
    move-result-object p5

    .line 195
    check-cast p5, Ljava/lang/ref/WeakReference;

    .line 196
    .line 197
    if-eqz p5, :cond_5

    .line 198
    .line 199
    invoke-virtual {p5}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 200
    .line 201
    .line 202
    move-result-object p5

    .line 203
    check-cast p5, Leg3;

    .line 204
    .line 205
    if-nez p5, :cond_8

    .line 206
    .line 207
    :cond_5
    :try_start_1
    invoke-virtual {p2}, Landroid/app/Activity;->getFragmentManager()Landroid/app/FragmentManager;

    .line 208
    .line 209
    .line 210
    move-result-object p5

    .line 211
    invoke-virtual {p5, p3}, Landroid/app/FragmentManager;->findFragmentByTag(Ljava/lang/String;)Landroid/app/Fragment;

    .line 212
    .line 213
    .line 214
    move-result-object p5

    .line 215
    check-cast p5, Leg3;
    :try_end_1
    .catch Ljava/lang/ClassCastException; {:try_start_1 .. :try_end_1} :catch_1

    .line 216
    .line 217
    if-eqz p5, :cond_6

    .line 218
    .line 219
    invoke-virtual {p5}, Landroid/app/Fragment;->isRemoving()Z

    .line 220
    .line 221
    .line 222
    move-result v0

    .line 223
    if-eqz v0, :cond_7

    .line 224
    .line 225
    :cond_6
    new-instance p5, Leg3;

    .line 226
    .line 227
    invoke-direct {p5}, Leg3;-><init>()V

    .line 228
    .line 229
    .line 230
    invoke-virtual {p2}, Landroid/app/Activity;->getFragmentManager()Landroid/app/FragmentManager;

    .line 231
    .line 232
    .line 233
    move-result-object v0

    .line 234
    invoke-virtual {v0}, Landroid/app/FragmentManager;->beginTransaction()Landroid/app/FragmentTransaction;

    .line 235
    .line 236
    .line 237
    move-result-object v0

    .line 238
    invoke-virtual {v0, p5, p3}, Landroid/app/FragmentTransaction;->add(Landroid/app/Fragment;Ljava/lang/String;)Landroid/app/FragmentTransaction;

    .line 239
    .line 240
    .line 241
    move-result-object p3

    .line 242
    invoke-virtual {p3}, Landroid/app/FragmentTransaction;->commitAllowingStateLoss()I

    .line 243
    .line 244
    .line 245
    :cond_7
    new-instance p3, Ljava/lang/ref/WeakReference;

    .line 246
    .line 247
    invoke-direct {p3, p5}, Ljava/lang/ref/WeakReference;-><init>(Ljava/lang/Object;)V

    .line 248
    .line 249
    .line 250
    invoke-virtual {p4, p2, p3}, Ljava/util/WeakHashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 251
    .line 252
    .line 253
    :cond_8
    :goto_1
    invoke-interface {p5}, Lhl1;->a()Lsd3;

    .line 254
    .line 255
    .line 256
    move-result-object p2

    .line 257
    if-nez p2, :cond_9

    .line 258
    .line 259
    new-instance p2, Lsd3;

    .line 260
    .line 261
    sget-object p3, La11;->c:Ljava/lang/Object;

    .line 262
    .line 263
    invoke-direct {p2, p5, p1}, Lsd3;-><init>(Lhl1;Le11;)V

    .line 264
    .line 265
    .line 266
    :cond_9
    iget-object p3, p2, Lsd3;->b0:Lab;

    .line 267
    .line 268
    invoke-virtual {p3, v1}, Lab;->add(Ljava/lang/Object;)Z

    .line 269
    .line 270
    .line 271
    invoke-virtual {p1, p2}, Le11;->a(Lsd3;)V

    .line 272
    .line 273
    .line 274
    goto :goto_2

    .line 275
    :catch_1
    move-exception p0

    .line 276
    new-instance p1, Ljava/lang/IllegalStateException;

    .line 277
    .line 278
    const-string p2, "Fragment with tag LifecycleFragmentImpl is not a LifecycleFragmentImpl"

    .line 279
    .line 280
    invoke-direct {p1, p2, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 281
    .line 282
    .line 283
    throw p1

    .line 284
    :cond_a
    :goto_2
    iget-object p1, p1, Le11;->n:Lhf3;

    .line 285
    .line 286
    const/4 p2, 0x7

    .line 287
    invoke-virtual {p1, p2, p0}, Landroid/os/Handler;->obtainMessage(ILjava/lang/Object;)Landroid/os/Message;

    .line 288
    .line 289
    .line 290
    move-result-object p0

    .line 291
    invoke-virtual {p1, p0}, Landroid/os/Handler;->sendMessage(Landroid/os/Message;)Z

    .line 292
    .line 293
    .line 294
    return-void
.end method


# virtual methods
.method public final a()Lag3;
    .locals 4

    .line 1
    new-instance v0, Lag3;

    .line 2
    .line 3
    const/4 v1, 0x5

    .line 4
    const/4 v2, 0x0

    .line 5
    invoke-direct {v0, v1, v2}, Lag3;-><init>(BZ)V

    .line 6
    .line 7
    .line 8
    sget-object v1, Ljava/util/Collections;->EMPTY_SET:Ljava/util/Set;

    .line 9
    .line 10
    iget-object v3, v0, Lag3;->X:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast v3, Lab;

    .line 13
    .line 14
    if-nez v3, :cond_0

    .line 15
    .line 16
    new-instance v3, Lab;

    .line 17
    .line 18
    invoke-direct {v3, v2}, Lab;-><init>(I)V

    .line 19
    .line 20
    .line 21
    iput-object v3, v0, Lag3;->X:Ljava/lang/Object;

    .line 22
    .line 23
    :cond_0
    invoke-virtual {v3, v1}, Lab;->addAll(Ljava/util/Collection;)Z

    .line 24
    .line 25
    .line 26
    iget-object p0, p0, Lz01;->a:Landroid/content/Context;

    .line 27
    .line 28
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    move-result-object v1

    .line 32
    invoke-virtual {v1}, Ljava/lang/Class;->getName()Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object v1

    .line 36
    iput-object v1, v0, Lag3;->Z:Ljava/lang/Object;

    .line 37
    .line 38
    invoke-virtual {p0}, Landroid/content/Context;->getPackageName()Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    iput-object p0, v0, Lag3;->Y:Ljava/lang/Object;

    .line 43
    .line 44
    return-object v0
.end method

.method public final b(ILyf3;)V
    .locals 2

    .line 1
    iget-boolean v0, p2, Lcom/google/android/gms/common/api/internal/BasePendingResult;->i:Z

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    sget-object v0, Lcom/google/android/gms/common/api/internal/BasePendingResult;->j:Lra0;

    .line 7
    .line 8
    invoke-virtual {v0}, Ljava/lang/ThreadLocal;->get()Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    check-cast v0, Ljava/lang/Boolean;

    .line 13
    .line 14
    invoke-virtual {v0}, Ljava/lang/Boolean;->booleanValue()Z

    .line 15
    .line 16
    .line 17
    move-result v0

    .line 18
    if-nez v0, :cond_0

    .line 19
    .line 20
    const/4 v1, 0x0

    .line 21
    :cond_0
    iput-boolean v1, p2, Lcom/google/android/gms/common/api/internal/BasePendingResult;->i:Z

    .line 22
    .line 23
    iget-object v0, p0, Lz01;->j:Le11;

    .line 24
    .line 25
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    new-instance v1, Lle3;

    .line 29
    .line 30
    invoke-direct {v1, p1, p2}, Lle3;-><init>(ILyf3;)V

    .line 31
    .line 32
    .line 33
    iget-object p1, v0, Le11;->i:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 34
    .line 35
    new-instance p2, Lfe3;

    .line 36
    .line 37
    invoke-virtual {p1}, Ljava/util/concurrent/atomic/AtomicInteger;->get()I

    .line 38
    .line 39
    .line 40
    move-result p1

    .line 41
    invoke-direct {p2, v1, p1, p0}, Lfe3;-><init>(Lxe3;ILz01;)V

    .line 42
    .line 43
    .line 44
    iget-object p0, v0, Le11;->n:Lhf3;

    .line 45
    .line 46
    const/4 p1, 0x4

    .line 47
    invoke-virtual {p0, p1, p2}, Landroid/os/Handler;->obtainMessage(ILjava/lang/Object;)Landroid/os/Message;

    .line 48
    .line 49
    .line 50
    move-result-object p1

    .line 51
    invoke-virtual {p0, p1}, Landroid/os/Handler;->sendMessage(Landroid/os/Message;)Z

    .line 52
    .line 53
    .line 54
    return-void
.end method

.method public final c(ILnv2;)Lf24;
    .locals 10

    .line 1
    new-instance v0, Lov2;

    .line 2
    .line 3
    invoke-direct {v0}, Lov2;-><init>()V

    .line 4
    .line 5
    .line 6
    iget-object v1, p0, Lz01;->i:Lhw1;

    .line 7
    .line 8
    iget-object v3, p0, Lz01;->j:Le11;

    .line 9
    .line 10
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    iget-short v4, p2, Lnv2;->c:S

    .line 14
    .line 15
    if-eqz v4, :cond_4

    .line 16
    .line 17
    iget-object v5, p0, Lz01;->e:Lh7;

    .line 18
    .line 19
    invoke-virtual {v3}, Le11;->b()Z

    .line 20
    .line 21
    .line 22
    move-result v2

    .line 23
    if-eqz v2, :cond_1

    .line 24
    .line 25
    invoke-static {}, Lcg2;->H()Lcg2;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    iget-object v2, v2, Lcg2;->X:Ljava/lang/Object;

    .line 30
    .line 31
    check-cast v2, Ldg2;

    .line 32
    .line 33
    const/4 v6, 0x1

    .line 34
    if-eqz v2, :cond_2

    .line 35
    .line 36
    iget-boolean v7, v2, Ldg2;->X:Z

    .line 37
    .line 38
    if-eqz v7, :cond_1

    .line 39
    .line 40
    iget-boolean v2, v2, Ldg2;->Y:Z

    .line 41
    .line 42
    iget-object v7, v3, Le11;->j:Ljava/util/concurrent/ConcurrentHashMap;

    .line 43
    .line 44
    invoke-virtual {v7, v5}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object v7

    .line 48
    check-cast v7, Lwd3;

    .line 49
    .line 50
    if-eqz v7, :cond_0

    .line 51
    .line 52
    iget-object v8, v7, Lwd3;->e:Lw6;

    .line 53
    .line 54
    instance-of v9, v8, Lcom/google/android/gms/common/internal/a;

    .line 55
    .line 56
    if-eqz v9, :cond_1

    .line 57
    .line 58
    check-cast v8, Lcom/google/android/gms/common/internal/a;

    .line 59
    .line 60
    iget-object v9, v8, Lcom/google/android/gms/common/internal/a;->u:Lzt3;

    .line 61
    .line 62
    if-eqz v9, :cond_0

    .line 63
    .line 64
    invoke-virtual {v8}, Lcom/google/android/gms/common/internal/a;->c()Z

    .line 65
    .line 66
    .line 67
    move-result v9

    .line 68
    if-nez v9, :cond_0

    .line 69
    .line 70
    invoke-static {v7, v8, v4}, Lde3;->a(Lwd3;Lcom/google/android/gms/common/internal/a;I)Ln50;

    .line 71
    .line 72
    .line 73
    move-result-object v2

    .line 74
    if-eqz v2, :cond_1

    .line 75
    .line 76
    iget v8, v7, Lwd3;->o:I

    .line 77
    .line 78
    add-int/2addr v8, v6

    .line 79
    iput v8, v7, Lwd3;->o:I

    .line 80
    .line 81
    iget-boolean v6, v2, Ln50;->Y:Z

    .line 82
    .line 83
    goto :goto_0

    .line 84
    :cond_0
    move v6, v2

    .line 85
    goto :goto_0

    .line 86
    :cond_1
    const/4 v2, 0x0

    .line 87
    goto :goto_2

    .line 88
    :cond_2
    :goto_0
    new-instance v2, Lde3;

    .line 89
    .line 90
    if-eqz v6, :cond_3

    .line 91
    .line 92
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 93
    .line 94
    .line 95
    move-result-wide v6

    .line 96
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtime()J

    .line 97
    .line 98
    .line 99
    move-result-wide v8

    .line 100
    goto :goto_1

    .line 101
    :cond_3
    const-wide/16 v6, 0x0

    .line 102
    .line 103
    move-wide v8, v6

    .line 104
    :goto_1
    invoke-direct/range {v2 .. v9}, Lde3;-><init>(Le11;ILh7;JJ)V

    .line 105
    .line 106
    .line 107
    :goto_2
    if-eqz v2, :cond_4

    .line 108
    .line 109
    iget-object v4, v0, Lov2;->a:Lf24;

    .line 110
    .line 111
    iget-object v5, v3, Le11;->n:Lhf3;

    .line 112
    .line 113
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 114
    .line 115
    .line 116
    new-instance v6, Ln31;

    .line 117
    .line 118
    invoke-direct {v6, v5}, Ln31;-><init>(Lhf3;)V

    .line 119
    .line 120
    .line 121
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 122
    .line 123
    .line 124
    new-instance v5, Ldq3;

    .line 125
    .line 126
    invoke-direct {v5, v6, v2}, Ldq3;-><init>(Ljava/util/concurrent/Executor;Lcz1;)V

    .line 127
    .line 128
    .line 129
    iget-object v2, v4, Lf24;->b:Lw5;

    .line 130
    .line 131
    invoke-virtual {v2, v5}, Lw5;->m(Luz3;)V

    .line 132
    .line 133
    .line 134
    invoke-virtual {v4}, Lf24;->n()V

    .line 135
    .line 136
    .line 137
    :cond_4
    new-instance v2, Lpe3;

    .line 138
    .line 139
    invoke-direct {v2, p1, p2, v0, v1}, Lpe3;-><init>(ILnv2;Lov2;Lhw1;)V

    .line 140
    .line 141
    .line 142
    iget-object p1, v3, Le11;->i:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 143
    .line 144
    new-instance p2, Lfe3;

    .line 145
    .line 146
    invoke-virtual {p1}, Ljava/util/concurrent/atomic/AtomicInteger;->get()I

    .line 147
    .line 148
    .line 149
    move-result p1

    .line 150
    invoke-direct {p2, v2, p1, p0}, Lfe3;-><init>(Lxe3;ILz01;)V

    .line 151
    .line 152
    .line 153
    iget-object p0, v3, Le11;->n:Lhf3;

    .line 154
    .line 155
    const/4 p1, 0x4

    .line 156
    invoke-virtual {p0, p1, p2}, Landroid/os/Handler;->obtainMessage(ILjava/lang/Object;)Landroid/os/Message;

    .line 157
    .line 158
    .line 159
    move-result-object p1

    .line 160
    invoke-virtual {p0, p1}, Landroid/os/Handler;->sendMessage(Landroid/os/Message;)Z

    .line 161
    .line 162
    .line 163
    iget-object p0, v0, Lov2;->a:Lf24;

    .line 164
    .line 165
    return-object p0
.end method
