.class public final Landroidx/lifecycle/a;
.super Lyk1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public a:Lpq0;

.field public b:Lxk1;

.field public final c:Ljava/lang/ref/WeakReference;

.field public d:I

.field public e:Z

.field public f:Z

.field public final g:Ljava/util/ArrayList;


# direct methods
.method public constructor <init>(Ljl1;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/util/concurrent/atomic/AtomicReference;

    .line 5
    .line 6
    new-instance v0, Lpq0;

    .line 7
    .line 8
    invoke-direct {v0}, Lpq0;-><init>()V

    .line 9
    .line 10
    .line 11
    iput-object v0, p0, Landroidx/lifecycle/a;->a:Lpq0;

    .line 12
    .line 13
    sget-object v0, Lxk1;->X:Lxk1;

    .line 14
    .line 15
    iput-object v0, p0, Landroidx/lifecycle/a;->b:Lxk1;

    .line 16
    .line 17
    new-instance v0, Ljava/util/ArrayList;

    .line 18
    .line 19
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 20
    .line 21
    .line 22
    iput-object v0, p0, Landroidx/lifecycle/a;->g:Ljava/util/ArrayList;

    .line 23
    .line 24
    new-instance v0, Ljava/lang/ref/WeakReference;

    .line 25
    .line 26
    invoke-direct {v0, p1}, Ljava/lang/ref/WeakReference;-><init>(Ljava/lang/Object;)V

    .line 27
    .line 28
    .line 29
    iput-object v0, p0, Landroidx/lifecycle/a;->c:Ljava/lang/ref/WeakReference;

    .line 30
    .line 31
    return-void
.end method


# virtual methods
.method public final a(Lil1;)V
    .locals 9

    .line 1
    const-string v0, "addObserver"

    .line 2
    .line 3
    invoke-virtual {p0, v0}, Landroidx/lifecycle/a;->d(Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Landroidx/lifecycle/a;->b:Lxk1;

    .line 7
    .line 8
    sget-object v1, Lxk1;->W:Lxk1;

    .line 9
    .line 10
    if-eq v0, v1, :cond_0

    .line 11
    .line 12
    sget-object v1, Lxk1;->X:Lxk1;

    .line 13
    .line 14
    :cond_0
    new-instance v0, Lkl1;

    .line 15
    .line 16
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 17
    .line 18
    .line 19
    sget-object v2, Lll1;->a:Ljava/util/HashMap;

    .line 20
    .line 21
    instance-of v2, p1, Lgl1;

    .line 22
    .line 23
    instance-of v3, p1, Lbc0;

    .line 24
    .line 25
    const/4 v4, 0x2

    .line 26
    const/4 v5, 0x0

    .line 27
    const/4 v6, 0x0

    .line 28
    const/4 v7, 0x1

    .line 29
    if-eqz v2, :cond_1

    .line 30
    .line 31
    if-eqz v3, :cond_1

    .line 32
    .line 33
    new-instance v2, Landroidx/lifecycle/DefaultLifecycleObserverAdapter;

    .line 34
    .line 35
    move-object v3, p1

    .line 36
    check-cast v3, Lbc0;

    .line 37
    .line 38
    move-object v8, p1

    .line 39
    check-cast v8, Lgl1;

    .line 40
    .line 41
    invoke-direct {v2, v3, v8}, Landroidx/lifecycle/DefaultLifecycleObserverAdapter;-><init>(Lbc0;Lgl1;)V

    .line 42
    .line 43
    .line 44
    goto :goto_0

    .line 45
    :cond_1
    if-eqz v3, :cond_2

    .line 46
    .line 47
    new-instance v2, Landroidx/lifecycle/DefaultLifecycleObserverAdapter;

    .line 48
    .line 49
    move-object v3, p1

    .line 50
    check-cast v3, Lbc0;

    .line 51
    .line 52
    invoke-direct {v2, v3, v5}, Landroidx/lifecycle/DefaultLifecycleObserverAdapter;-><init>(Lbc0;Lgl1;)V

    .line 53
    .line 54
    .line 55
    goto :goto_0

    .line 56
    :cond_2
    if-eqz v2, :cond_3

    .line 57
    .line 58
    move-object v2, p1

    .line 59
    check-cast v2, Lgl1;

    .line 60
    .line 61
    goto :goto_0

    .line 62
    :cond_3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 63
    .line 64
    .line 65
    move-result-object v2

    .line 66
    invoke-static {v2}, Lll1;->b(Ljava/lang/Class;)I

    .line 67
    .line 68
    .line 69
    move-result v3

    .line 70
    if-ne v3, v4, :cond_6

    .line 71
    .line 72
    sget-object v3, Lll1;->b:Ljava/util/HashMap;

    .line 73
    .line 74
    invoke-virtual {v3, v2}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 75
    .line 76
    .line 77
    move-result-object v2

    .line 78
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 79
    .line 80
    .line 81
    check-cast v2, Ljava/util/List;

    .line 82
    .line 83
    invoke-interface {v2}, Ljava/util/List;->size()I

    .line 84
    .line 85
    .line 86
    move-result v3

    .line 87
    if-eq v3, v7, :cond_5

    .line 88
    .line 89
    invoke-interface {v2}, Ljava/util/List;->size()I

    .line 90
    .line 91
    .line 92
    move-result v3

    .line 93
    new-array v8, v3, [Le01;

    .line 94
    .line 95
    if-gtz v3, :cond_4

    .line 96
    .line 97
    new-instance v2, Landroidx/lifecycle/CompositeGeneratedAdaptersObserver;

    .line 98
    .line 99
    invoke-direct {v2, v8}, Landroidx/lifecycle/CompositeGeneratedAdaptersObserver;-><init>([Le01;)V

    .line 100
    .line 101
    .line 102
    goto :goto_0

    .line 103
    :cond_4
    invoke-interface {v2, v6}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 104
    .line 105
    .line 106
    move-result-object p0

    .line 107
    check-cast p0, Ljava/lang/reflect/Constructor;

    .line 108
    .line 109
    invoke-static {p0, p1}, Lll1;->a(Ljava/lang/reflect/Constructor;Ljava/lang/Object;)V

    .line 110
    .line 111
    .line 112
    throw v5

    .line 113
    :cond_5
    invoke-interface {v2, v6}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 114
    .line 115
    .line 116
    move-result-object p0

    .line 117
    check-cast p0, Ljava/lang/reflect/Constructor;

    .line 118
    .line 119
    invoke-static {p0, p1}, Lll1;->a(Ljava/lang/reflect/Constructor;Ljava/lang/Object;)V

    .line 120
    .line 121
    .line 122
    throw v5

    .line 123
    :cond_6
    new-instance v2, Landroidx/lifecycle/ReflectiveGenericLifecycleObserver;

    .line 124
    .line 125
    invoke-direct {v2, p1}, Landroidx/lifecycle/ReflectiveGenericLifecycleObserver;-><init>(Ljava/lang/Object;)V

    .line 126
    .line 127
    .line 128
    :goto_0
    iput-object v2, v0, Lkl1;->b:Lgl1;

    .line 129
    .line 130
    iput-object v1, v0, Lkl1;->a:Lxk1;

    .line 131
    .line 132
    iget-object v1, p0, Landroidx/lifecycle/a;->a:Lpq0;

    .line 133
    .line 134
    invoke-virtual {v1, p1}, Lpq0;->a(Ljava/lang/Object;)Lhh2;

    .line 135
    .line 136
    .line 137
    move-result-object v2

    .line 138
    if-eqz v2, :cond_7

    .line 139
    .line 140
    iget-object v1, v2, Lhh2;->X:Ljava/lang/Object;

    .line 141
    .line 142
    goto :goto_2

    .line 143
    :cond_7
    iget-object v2, v1, Lpq0;->a0:Ljava/util/HashMap;

    .line 144
    .line 145
    new-instance v3, Lhh2;

    .line 146
    .line 147
    invoke-direct {v3, p1, v0}, Lhh2;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 148
    .line 149
    .line 150
    iget v8, v1, Lkh2;->Z:I

    .line 151
    .line 152
    add-int/2addr v8, v7

    .line 153
    iput v8, v1, Lkh2;->Z:I

    .line 154
    .line 155
    iget-object v8, v1, Lkh2;->X:Lhh2;

    .line 156
    .line 157
    if-nez v8, :cond_8

    .line 158
    .line 159
    iput-object v3, v1, Lkh2;->W:Lhh2;

    .line 160
    .line 161
    iput-object v3, v1, Lkh2;->X:Lhh2;

    .line 162
    .line 163
    goto :goto_1

    .line 164
    :cond_8
    iput-object v3, v8, Lhh2;->Y:Lhh2;

    .line 165
    .line 166
    iput-object v8, v3, Lhh2;->Z:Lhh2;

    .line 167
    .line 168
    iput-object v3, v1, Lkh2;->X:Lhh2;

    .line 169
    .line 170
    :goto_1
    invoke-virtual {v2, p1, v3}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 171
    .line 172
    .line 173
    move-object v1, v5

    .line 174
    :goto_2
    check-cast v1, Lkl1;

    .line 175
    .line 176
    if-nez v1, :cond_9

    .line 177
    .line 178
    iget-object v1, p0, Landroidx/lifecycle/a;->c:Ljava/lang/ref/WeakReference;

    .line 179
    .line 180
    invoke-virtual {v1}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 181
    .line 182
    .line 183
    move-result-object v1

    .line 184
    check-cast v1, Ljl1;

    .line 185
    .line 186
    if-nez v1, :cond_a

    .line 187
    .line 188
    :cond_9
    return-void

    .line 189
    :cond_a
    iget v2, p0, Landroidx/lifecycle/a;->d:I

    .line 190
    .line 191
    if-nez v2, :cond_b

    .line 192
    .line 193
    iget-boolean v2, p0, Landroidx/lifecycle/a;->e:Z

    .line 194
    .line 195
    if-eqz v2, :cond_c

    .line 196
    .line 197
    :cond_b
    move v6, v7

    .line 198
    :cond_c
    invoke-virtual {p0, p1}, Landroidx/lifecycle/a;->c(Lil1;)Lxk1;

    .line 199
    .line 200
    .line 201
    move-result-object v2

    .line 202
    iget v3, p0, Landroidx/lifecycle/a;->d:I

    .line 203
    .line 204
    add-int/2addr v3, v7

    .line 205
    iput v3, p0, Landroidx/lifecycle/a;->d:I

    .line 206
    .line 207
    :goto_3
    iget-object v3, v0, Lkl1;->a:Lxk1;

    .line 208
    .line 209
    invoke-virtual {v3, v2}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 210
    .line 211
    .line 212
    move-result v2

    .line 213
    if-gez v2, :cond_11

    .line 214
    .line 215
    iget-object v2, p0, Landroidx/lifecycle/a;->a:Lpq0;

    .line 216
    .line 217
    iget-object v2, v2, Lpq0;->a0:Ljava/util/HashMap;

    .line 218
    .line 219
    invoke-virtual {v2, p1}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 220
    .line 221
    .line 222
    move-result v2

    .line 223
    if-eqz v2, :cond_11

    .line 224
    .line 225
    iget-object v2, v0, Lkl1;->a:Lxk1;

    .line 226
    .line 227
    iget-object v3, p0, Landroidx/lifecycle/a;->g:Ljava/util/ArrayList;

    .line 228
    .line 229
    invoke-virtual {v3, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 230
    .line 231
    .line 232
    sget-object v2, Lwk1;->Companion:Luk1;

    .line 233
    .line 234
    iget-object v8, v0, Lkl1;->a:Lxk1;

    .line 235
    .line 236
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 237
    .line 238
    .line 239
    invoke-virtual {v8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 240
    .line 241
    .line 242
    invoke-virtual {v8}, Ljava/lang/Enum;->ordinal()I

    .line 243
    .line 244
    .line 245
    move-result v2

    .line 246
    if-eq v2, v7, :cond_f

    .line 247
    .line 248
    if-eq v2, v4, :cond_e

    .line 249
    .line 250
    const/4 v8, 0x3

    .line 251
    if-eq v2, v8, :cond_d

    .line 252
    .line 253
    move-object v2, v5

    .line 254
    goto :goto_4

    .line 255
    :cond_d
    sget-object v2, Lwk1;->ON_RESUME:Lwk1;

    .line 256
    .line 257
    goto :goto_4

    .line 258
    :cond_e
    sget-object v2, Lwk1;->ON_START:Lwk1;

    .line 259
    .line 260
    goto :goto_4

    .line 261
    :cond_f
    sget-object v2, Lwk1;->ON_CREATE:Lwk1;

    .line 262
    .line 263
    :goto_4
    if-eqz v2, :cond_10

    .line 264
    .line 265
    invoke-virtual {v0, v1, v2}, Lkl1;->a(Ljl1;Lwk1;)V

    .line 266
    .line 267
    .line 268
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 269
    .line 270
    .line 271
    move-result v2

    .line 272
    sub-int/2addr v2, v7

    .line 273
    invoke-virtual {v3, v2}, Ljava/util/ArrayList;->remove(I)Ljava/lang/Object;

    .line 274
    .line 275
    .line 276
    invoke-virtual {p0, p1}, Landroidx/lifecycle/a;->c(Lil1;)Lxk1;

    .line 277
    .line 278
    .line 279
    move-result-object v2

    .line 280
    goto :goto_3

    .line 281
    :cond_10
    const-string p0, "no event up from "

    .line 282
    .line 283
    iget-object p1, v0, Lkl1;->a:Lxk1;

    .line 284
    .line 285
    invoke-static {p1, p0}, Lp42;->e(Ljava/lang/Object;Ljava/lang/String;)V

    .line 286
    .line 287
    .line 288
    return-void

    .line 289
    :cond_11
    if-nez v6, :cond_12

    .line 290
    .line 291
    invoke-virtual {p0}, Landroidx/lifecycle/a;->g()V

    .line 292
    .line 293
    .line 294
    :cond_12
    iget p1, p0, Landroidx/lifecycle/a;->d:I

    .line 295
    .line 296
    add-int/lit8 p1, p1, -0x1

    .line 297
    .line 298
    iput p1, p0, Landroidx/lifecycle/a;->d:I

    .line 299
    .line 300
    return-void
.end method

.method public final b(Lil1;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string v0, "removeObserver"

    .line 5
    .line 6
    invoke-virtual {p0, v0}, Landroidx/lifecycle/a;->d(Ljava/lang/String;)V

    .line 7
    .line 8
    .line 9
    iget-object p0, p0, Landroidx/lifecycle/a;->a:Lpq0;

    .line 10
    .line 11
    invoke-virtual {p0, p1}, Lpq0;->b(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public final c(Lil1;)Lxk1;
    .locals 3

    .line 1
    iget-object v0, p0, Landroidx/lifecycle/a;->a:Lpq0;

    .line 2
    .line 3
    iget-object v0, v0, Lpq0;->a0:Ljava/util/HashMap;

    .line 4
    .line 5
    invoke-virtual {v0, p1}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    const/4 v2, 0x0

    .line 10
    if-eqz v1, :cond_0

    .line 11
    .line 12
    invoke-virtual {v0, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    check-cast p1, Lhh2;

    .line 17
    .line 18
    iget-object p1, p1, Lhh2;->Z:Lhh2;

    .line 19
    .line 20
    goto :goto_0

    .line 21
    :cond_0
    move-object p1, v2

    .line 22
    :goto_0
    if-eqz p1, :cond_1

    .line 23
    .line 24
    iget-object p1, p1, Lhh2;->X:Ljava/lang/Object;

    .line 25
    .line 26
    check-cast p1, Lkl1;

    .line 27
    .line 28
    iget-object p1, p1, Lkl1;->a:Lxk1;

    .line 29
    .line 30
    goto :goto_1

    .line 31
    :cond_1
    move-object p1, v2

    .line 32
    :goto_1
    iget-object v0, p0, Landroidx/lifecycle/a;->g:Ljava/util/ArrayList;

    .line 33
    .line 34
    invoke-virtual {v0}, Ljava/util/ArrayList;->isEmpty()Z

    .line 35
    .line 36
    .line 37
    move-result v1

    .line 38
    if-nez v1, :cond_2

    .line 39
    .line 40
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 41
    .line 42
    .line 43
    move-result v1

    .line 44
    add-int/lit8 v1, v1, -0x1

    .line 45
    .line 46
    invoke-virtual {v0, v1}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object v0

    .line 50
    move-object v2, v0

    .line 51
    check-cast v2, Lxk1;

    .line 52
    .line 53
    :cond_2
    iget-object p0, p0, Landroidx/lifecycle/a;->b:Lxk1;

    .line 54
    .line 55
    if-eqz p1, :cond_3

    .line 56
    .line 57
    invoke-virtual {p1, p0}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 58
    .line 59
    .line 60
    move-result v0

    .line 61
    if-ltz v0, :cond_4

    .line 62
    .line 63
    :cond_3
    move-object p1, p0

    .line 64
    :cond_4
    if-eqz v2, :cond_5

    .line 65
    .line 66
    invoke-virtual {v2, p1}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 67
    .line 68
    .line 69
    move-result p0

    .line 70
    if-gez p0, :cond_5

    .line 71
    .line 72
    return-object v2

    .line 73
    :cond_5
    return-object p1
.end method

.method public final d(Ljava/lang/String;)V
    .locals 1

    .line 1
    invoke-static {}, Lma;->b()Lma;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    invoke-virtual {p0}, Landroid/os/Looper;->getThread()Ljava/lang/Thread;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    invoke-static {}, Ljava/lang/Thread;->currentThread()Ljava/lang/Thread;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    if-ne p0, v0, :cond_0

    .line 21
    .line 22
    return-void

    .line 23
    :cond_0
    const-string p0, "Method "

    .line 24
    .line 25
    const-string v0, " must be called on the main thread"

    .line 26
    .line 27
    invoke-static {p0, p1, v0}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    invoke-static {p0}, Lyt2;->b(Ljava/lang/Object;)V

    .line 32
    .line 33
    .line 34
    return-void
.end method

.method public final e(Lwk1;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-string v0, "handleLifecycleEvent"

    .line 5
    .line 6
    invoke-virtual {p0, v0}, Landroidx/lifecycle/a;->d(Ljava/lang/String;)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {p1}, Lwk1;->a()Lxk1;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    invoke-virtual {p0, p1}, Landroidx/lifecycle/a;->f(Lxk1;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public final f(Lxk1;)V
    .locals 3

    .line 1
    iget-object v0, p0, Landroidx/lifecycle/a;->b:Lxk1;

    .line 2
    .line 3
    if-eq v0, p1, :cond_1

    .line 4
    .line 5
    sget-object v1, Lxk1;->X:Lxk1;

    .line 6
    .line 7
    sget-object v2, Lxk1;->W:Lxk1;

    .line 8
    .line 9
    if-ne v0, v1, :cond_0

    .line 10
    .line 11
    if-ne p1, v2, :cond_0

    .line 12
    .line 13
    new-instance p1, Ljava/lang/StringBuilder;

    .line 14
    .line 15
    const-string v0, "no event down from "

    .line 16
    .line 17
    invoke-direct {p1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    iget-object v0, p0, Landroidx/lifecycle/a;->b:Lxk1;

    .line 21
    .line 22
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    iget-object p0, p0, Landroidx/lifecycle/a;->c:Ljava/lang/ref/WeakReference;

    .line 26
    .line 27
    invoke-virtual {p0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    const-string v0, " in component "

    .line 32
    .line 33
    invoke-virtual {p1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    new-instance p1, Ljava/lang/IllegalStateException;

    .line 44
    .line 45
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    invoke-direct {p1, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    throw p1

    .line 53
    :cond_0
    iput-object p1, p0, Landroidx/lifecycle/a;->b:Lxk1;

    .line 54
    .line 55
    iget-boolean p1, p0, Landroidx/lifecycle/a;->e:Z

    .line 56
    .line 57
    const/4 v0, 0x1

    .line 58
    if-nez p1, :cond_2

    .line 59
    .line 60
    iget p1, p0, Landroidx/lifecycle/a;->d:I

    .line 61
    .line 62
    if-nez p1, :cond_2

    .line 63
    .line 64
    iput-boolean v0, p0, Landroidx/lifecycle/a;->e:Z

    .line 65
    .line 66
    invoke-virtual {p0}, Landroidx/lifecycle/a;->g()V

    .line 67
    .line 68
    .line 69
    const/4 p1, 0x0

    .line 70
    iput-boolean p1, p0, Landroidx/lifecycle/a;->e:Z

    .line 71
    .line 72
    iget-object p1, p0, Landroidx/lifecycle/a;->b:Lxk1;

    .line 73
    .line 74
    if-ne p1, v2, :cond_1

    .line 75
    .line 76
    new-instance p1, Lpq0;

    .line 77
    .line 78
    invoke-direct {p1}, Lpq0;-><init>()V

    .line 79
    .line 80
    .line 81
    iput-object p1, p0, Landroidx/lifecycle/a;->a:Lpq0;

    .line 82
    .line 83
    :cond_1
    return-void

    .line 84
    :cond_2
    iput-boolean v0, p0, Landroidx/lifecycle/a;->f:Z

    .line 85
    .line 86
    return-void
.end method

.method public final g()V
    .locals 11

    .line 1
    iget-object v0, p0, Landroidx/lifecycle/a;->c:Ljava/lang/ref/WeakReference;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, Ljl1;

    .line 8
    .line 9
    if-eqz v0, :cond_e

    .line 10
    .line 11
    :cond_0
    iget-object v1, p0, Landroidx/lifecycle/a;->a:Lpq0;

    .line 12
    .line 13
    iget v2, v1, Lkh2;->Z:I

    .line 14
    .line 15
    const/4 v3, 0x0

    .line 16
    if-eqz v2, :cond_1

    .line 17
    .line 18
    iget-object v1, v1, Lkh2;->W:Lhh2;

    .line 19
    .line 20
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    iget-object v1, v1, Lhh2;->X:Ljava/lang/Object;

    .line 24
    .line 25
    check-cast v1, Lkl1;

    .line 26
    .line 27
    iget-object v1, v1, Lkl1;->a:Lxk1;

    .line 28
    .line 29
    iget-object v2, p0, Landroidx/lifecycle/a;->a:Lpq0;

    .line 30
    .line 31
    iget-object v2, v2, Lkh2;->X:Lhh2;

    .line 32
    .line 33
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 34
    .line 35
    .line 36
    iget-object v2, v2, Lhh2;->X:Ljava/lang/Object;

    .line 37
    .line 38
    check-cast v2, Lkl1;

    .line 39
    .line 40
    iget-object v2, v2, Lkl1;->a:Lxk1;

    .line 41
    .line 42
    if-ne v1, v2, :cond_2

    .line 43
    .line 44
    iget-object v1, p0, Landroidx/lifecycle/a;->b:Lxk1;

    .line 45
    .line 46
    if-ne v1, v2, :cond_2

    .line 47
    .line 48
    :cond_1
    iput-boolean v3, p0, Landroidx/lifecycle/a;->f:Z

    .line 49
    .line 50
    return-void

    .line 51
    :cond_2
    iput-boolean v3, p0, Landroidx/lifecycle/a;->f:Z

    .line 52
    .line 53
    iget-object v1, p0, Landroidx/lifecycle/a;->b:Lxk1;

    .line 54
    .line 55
    iget-object v2, p0, Landroidx/lifecycle/a;->a:Lpq0;

    .line 56
    .line 57
    iget-object v2, v2, Lkh2;->W:Lhh2;

    .line 58
    .line 59
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 60
    .line 61
    .line 62
    iget-object v2, v2, Lhh2;->X:Ljava/lang/Object;

    .line 63
    .line 64
    check-cast v2, Lkl1;

    .line 65
    .line 66
    iget-object v2, v2, Lkl1;->a:Lxk1;

    .line 67
    .line 68
    invoke-virtual {v1, v2}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 69
    .line 70
    .line 71
    move-result v1

    .line 72
    const/4 v2, 0x0

    .line 73
    const/4 v3, 0x3

    .line 74
    const/4 v4, 0x2

    .line 75
    const/4 v5, 0x1

    .line 76
    iget-object v6, p0, Landroidx/lifecycle/a;->g:Ljava/util/ArrayList;

    .line 77
    .line 78
    if-gez v1, :cond_8

    .line 79
    .line 80
    iget-object v1, p0, Landroidx/lifecycle/a;->a:Lpq0;

    .line 81
    .line 82
    new-instance v7, Lgh2;

    .line 83
    .line 84
    iget-object v8, v1, Lkh2;->X:Lhh2;

    .line 85
    .line 86
    iget-object v9, v1, Lkh2;->W:Lhh2;

    .line 87
    .line 88
    invoke-direct {v7, v8, v9, v5}, Lgh2;-><init>(Lhh2;Lhh2;B)V

    .line 89
    .line 90
    .line 91
    iget-object v1, v1, Lkh2;->Y:Ljava/util/WeakHashMap;

    .line 92
    .line 93
    sget-object v8, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 94
    .line 95
    invoke-virtual {v1, v7, v8}, Ljava/util/WeakHashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    :cond_3
    invoke-virtual {v7}, Lgh2;->hasNext()Z

    .line 99
    .line 100
    .line 101
    move-result v1

    .line 102
    if-eqz v1, :cond_8

    .line 103
    .line 104
    iget-boolean v1, p0, Landroidx/lifecycle/a;->f:Z

    .line 105
    .line 106
    if-nez v1, :cond_8

    .line 107
    .line 108
    invoke-virtual {v7}, Lgh2;->next()Ljava/lang/Object;

    .line 109
    .line 110
    .line 111
    move-result-object v1

    .line 112
    check-cast v1, Ljava/util/Map$Entry;

    .line 113
    .line 114
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 115
    .line 116
    .line 117
    invoke-interface {v1}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 118
    .line 119
    .line 120
    move-result-object v8

    .line 121
    check-cast v8, Lil1;

    .line 122
    .line 123
    invoke-interface {v1}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 124
    .line 125
    .line 126
    move-result-object v1

    .line 127
    check-cast v1, Lkl1;

    .line 128
    .line 129
    :goto_0
    iget-object v9, v1, Lkl1;->a:Lxk1;

    .line 130
    .line 131
    iget-object v10, p0, Landroidx/lifecycle/a;->b:Lxk1;

    .line 132
    .line 133
    invoke-virtual {v9, v10}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 134
    .line 135
    .line 136
    move-result v9

    .line 137
    if-lez v9, :cond_3

    .line 138
    .line 139
    iget-boolean v9, p0, Landroidx/lifecycle/a;->f:Z

    .line 140
    .line 141
    if-nez v9, :cond_3

    .line 142
    .line 143
    iget-object v9, p0, Landroidx/lifecycle/a;->a:Lpq0;

    .line 144
    .line 145
    iget-object v9, v9, Lpq0;->a0:Ljava/util/HashMap;

    .line 146
    .line 147
    invoke-virtual {v9, v8}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 148
    .line 149
    .line 150
    move-result v9

    .line 151
    if-eqz v9, :cond_3

    .line 152
    .line 153
    sget-object v9, Lwk1;->Companion:Luk1;

    .line 154
    .line 155
    iget-object v10, v1, Lkl1;->a:Lxk1;

    .line 156
    .line 157
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 158
    .line 159
    .line 160
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 161
    .line 162
    .line 163
    invoke-virtual {v10}, Ljava/lang/Enum;->ordinal()I

    .line 164
    .line 165
    .line 166
    move-result v9

    .line 167
    if-eq v9, v4, :cond_6

    .line 168
    .line 169
    if-eq v9, v3, :cond_5

    .line 170
    .line 171
    const/4 v10, 0x4

    .line 172
    if-eq v9, v10, :cond_4

    .line 173
    .line 174
    move-object v9, v2

    .line 175
    goto :goto_1

    .line 176
    :cond_4
    sget-object v9, Lwk1;->ON_PAUSE:Lwk1;

    .line 177
    .line 178
    goto :goto_1

    .line 179
    :cond_5
    sget-object v9, Lwk1;->ON_STOP:Lwk1;

    .line 180
    .line 181
    goto :goto_1

    .line 182
    :cond_6
    sget-object v9, Lwk1;->ON_DESTROY:Lwk1;

    .line 183
    .line 184
    :goto_1
    if-eqz v9, :cond_7

    .line 185
    .line 186
    invoke-virtual {v9}, Lwk1;->a()Lxk1;

    .line 187
    .line 188
    .line 189
    move-result-object v10

    .line 190
    invoke-virtual {v6, v10}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 191
    .line 192
    .line 193
    invoke-virtual {v1, v0, v9}, Lkl1;->a(Ljl1;Lwk1;)V

    .line 194
    .line 195
    .line 196
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    .line 197
    .line 198
    .line 199
    move-result v9

    .line 200
    sub-int/2addr v9, v5

    .line 201
    invoke-virtual {v6, v9}, Ljava/util/ArrayList;->remove(I)Ljava/lang/Object;

    .line 202
    .line 203
    .line 204
    goto :goto_0

    .line 205
    :cond_7
    const-string p0, "no event down from "

    .line 206
    .line 207
    iget-object v0, v1, Lkl1;->a:Lxk1;

    .line 208
    .line 209
    invoke-static {v0, p0}, Lp42;->e(Ljava/lang/Object;Ljava/lang/String;)V

    .line 210
    .line 211
    .line 212
    return-void

    .line 213
    :cond_8
    iget-object v1, p0, Landroidx/lifecycle/a;->a:Lpq0;

    .line 214
    .line 215
    iget-object v1, v1, Lkh2;->X:Lhh2;

    .line 216
    .line 217
    iget-boolean v7, p0, Landroidx/lifecycle/a;->f:Z

    .line 218
    .line 219
    if-nez v7, :cond_0

    .line 220
    .line 221
    if-eqz v1, :cond_0

    .line 222
    .line 223
    iget-object v7, p0, Landroidx/lifecycle/a;->b:Lxk1;

    .line 224
    .line 225
    iget-object v1, v1, Lhh2;->X:Ljava/lang/Object;

    .line 226
    .line 227
    check-cast v1, Lkl1;

    .line 228
    .line 229
    iget-object v1, v1, Lkl1;->a:Lxk1;

    .line 230
    .line 231
    invoke-virtual {v7, v1}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 232
    .line 233
    .line 234
    move-result v1

    .line 235
    if-lez v1, :cond_0

    .line 236
    .line 237
    iget-object v1, p0, Landroidx/lifecycle/a;->a:Lpq0;

    .line 238
    .line 239
    new-instance v7, Lih2;

    .line 240
    .line 241
    invoke-direct {v7, v1}, Lih2;-><init>(Lkh2;)V

    .line 242
    .line 243
    .line 244
    iget-object v1, v1, Lkh2;->Y:Ljava/util/WeakHashMap;

    .line 245
    .line 246
    sget-object v8, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 247
    .line 248
    invoke-virtual {v1, v7, v8}, Ljava/util/WeakHashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 249
    .line 250
    .line 251
    :cond_9
    invoke-virtual {v7}, Lih2;->hasNext()Z

    .line 252
    .line 253
    .line 254
    move-result v1

    .line 255
    if-eqz v1, :cond_0

    .line 256
    .line 257
    iget-boolean v1, p0, Landroidx/lifecycle/a;->f:Z

    .line 258
    .line 259
    if-nez v1, :cond_0

    .line 260
    .line 261
    invoke-virtual {v7}, Lih2;->next()Ljava/lang/Object;

    .line 262
    .line 263
    .line 264
    move-result-object v1

    .line 265
    check-cast v1, Ljava/util/Map$Entry;

    .line 266
    .line 267
    invoke-interface {v1}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 268
    .line 269
    .line 270
    move-result-object v8

    .line 271
    check-cast v8, Lil1;

    .line 272
    .line 273
    invoke-interface {v1}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 274
    .line 275
    .line 276
    move-result-object v1

    .line 277
    check-cast v1, Lkl1;

    .line 278
    .line 279
    :goto_2
    iget-object v9, v1, Lkl1;->a:Lxk1;

    .line 280
    .line 281
    iget-object v10, p0, Landroidx/lifecycle/a;->b:Lxk1;

    .line 282
    .line 283
    invoke-virtual {v9, v10}, Ljava/lang/Enum;->compareTo(Ljava/lang/Enum;)I

    .line 284
    .line 285
    .line 286
    move-result v9

    .line 287
    if-gez v9, :cond_9

    .line 288
    .line 289
    iget-boolean v9, p0, Landroidx/lifecycle/a;->f:Z

    .line 290
    .line 291
    if-nez v9, :cond_9

    .line 292
    .line 293
    iget-object v9, p0, Landroidx/lifecycle/a;->a:Lpq0;

    .line 294
    .line 295
    iget-object v9, v9, Lpq0;->a0:Ljava/util/HashMap;

    .line 296
    .line 297
    invoke-virtual {v9, v8}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 298
    .line 299
    .line 300
    move-result v9

    .line 301
    if-eqz v9, :cond_9

    .line 302
    .line 303
    iget-object v9, v1, Lkl1;->a:Lxk1;

    .line 304
    .line 305
    invoke-virtual {v6, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 306
    .line 307
    .line 308
    sget-object v9, Lwk1;->Companion:Luk1;

    .line 309
    .line 310
    iget-object v10, v1, Lkl1;->a:Lxk1;

    .line 311
    .line 312
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 313
    .line 314
    .line 315
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 316
    .line 317
    .line 318
    invoke-virtual {v10}, Ljava/lang/Enum;->ordinal()I

    .line 319
    .line 320
    .line 321
    move-result v9

    .line 322
    if-eq v9, v5, :cond_c

    .line 323
    .line 324
    if-eq v9, v4, :cond_b

    .line 325
    .line 326
    if-eq v9, v3, :cond_a

    .line 327
    .line 328
    move-object v9, v2

    .line 329
    goto :goto_3

    .line 330
    :cond_a
    sget-object v9, Lwk1;->ON_RESUME:Lwk1;

    .line 331
    .line 332
    goto :goto_3

    .line 333
    :cond_b
    sget-object v9, Lwk1;->ON_START:Lwk1;

    .line 334
    .line 335
    goto :goto_3

    .line 336
    :cond_c
    sget-object v9, Lwk1;->ON_CREATE:Lwk1;

    .line 337
    .line 338
    :goto_3
    if-eqz v9, :cond_d

    .line 339
    .line 340
    invoke-virtual {v1, v0, v9}, Lkl1;->a(Ljl1;Lwk1;)V

    .line 341
    .line 342
    .line 343
    invoke-virtual {v6}, Ljava/util/ArrayList;->size()I

    .line 344
    .line 345
    .line 346
    move-result v9

    .line 347
    sub-int/2addr v9, v5

    .line 348
    invoke-virtual {v6, v9}, Ljava/util/ArrayList;->remove(I)Ljava/lang/Object;

    .line 349
    .line 350
    .line 351
    goto :goto_2

    .line 352
    :cond_d
    const-string p0, "no event up from "

    .line 353
    .line 354
    iget-object v0, v1, Lkl1;->a:Lxk1;

    .line 355
    .line 356
    invoke-static {v0, p0}, Lp42;->e(Ljava/lang/Object;Ljava/lang/String;)V

    .line 357
    .line 358
    .line 359
    return-void

    .line 360
    :cond_e
    const-string p0, "LifecycleOwner of this LifecycleRegistry is already garbage collected. It is too late to change lifecycle state."

    .line 361
    .line 362
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 363
    .line 364
    .line 365
    return-void
.end method
