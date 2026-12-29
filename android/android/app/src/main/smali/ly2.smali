.class public final Lly2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lp23;


# instance fields
.field public final W:Loo2;

.field public X:Lv23;

.field public final Y:Z

.field public Z:Lky2;

.field public final a0:Lbu1;

.field public final b0:Z

.field public final c0:I

.field public final d0:I

.field public final e0:Lbu1;

.field public f0:Lp30;

.field public g0:Lp30;


# direct methods
.method public constructor <init>(Lxt;Loo2;Ly33;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p2, p0, Lly2;->W:Loo2;

    .line 14
    .line 15
    invoke-static {p1}, Ly04;->a(Lxt;)Z

    .line 16
    .line 17
    .line 18
    move-result p2

    .line 19
    iput-boolean p2, p0, Lly2;->Y:Z

    .line 20
    .line 21
    new-instance p2, Lbu1;

    .line 22
    .line 23
    const/4 p3, 0x0

    .line 24
    invoke-static {p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 25
    .line 26
    .line 27
    move-result-object p3

    .line 28
    invoke-direct {p2, p3}, Landroidx/lifecycle/b;-><init>(Ljava/lang/Object;)V

    .line 29
    .line 30
    .line 31
    iput-object p2, p0, Lly2;->a0:Lbu1;

    .line 32
    .line 33
    sget-object p2, Lot;->i:Lnt;

    .line 34
    .line 35
    iget-object p1, p1, Lxt;->b:Lot;

    .line 36
    .line 37
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    invoke-static {p1}, Lnt;->f(Lot;)Z

    .line 41
    .line 42
    .line 43
    move-result p2

    .line 44
    iput-boolean p2, p0, Lly2;->b0:Z

    .line 45
    .line 46
    sget p2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 47
    .line 48
    const/16 p3, 0x23

    .line 49
    .line 50
    const/4 v0, 0x1

    .line 51
    if-lt p2, p3, :cond_0

    .line 52
    .line 53
    invoke-static {}, Lb7;->b()Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 54
    .line 55
    .line 56
    move-result-object p2

    .line 57
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 58
    .line 59
    .line 60
    move-object p3, p1

    .line 61
    check-cast p3, Lio;

    .line 62
    .line 63
    invoke-virtual {p3, p2}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object p2

    .line 67
    check-cast p2, Ljava/lang/Integer;

    .line 68
    .line 69
    if-eqz p2, :cond_0

    .line 70
    .line 71
    invoke-virtual {p2}, Ljava/lang/Integer;->intValue()I

    .line 72
    .line 73
    .line 74
    move-result v0

    .line 75
    :cond_0
    iput v0, p0, Lly2;->c0:I

    .line 76
    .line 77
    invoke-static {p1}, Lnt;->b(Lot;)I

    .line 78
    .line 79
    .line 80
    move-result p1

    .line 81
    iput p1, p0, Lly2;->d0:I

    .line 82
    .line 83
    new-instance p1, Lbu1;

    .line 84
    .line 85
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 86
    .line 87
    .line 88
    move-result-object p2

    .line 89
    invoke-direct {p1, p2}, Landroidx/lifecycle/b;-><init>(Ljava/lang/Object;)V

    .line 90
    .line 91
    .line 92
    iput-object p1, p0, Lly2;->e0:Lbu1;

    .line 93
    .line 94
    return-void
.end method

.method public static a(Lly2;ZI)Lp30;
    .locals 1

    .line 1
    and-int/lit8 p2, p2, 0x2

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-eqz p2, :cond_0

    .line 5
    .line 6
    const/4 p2, 0x1

    .line 7
    goto :goto_0

    .line 8
    :cond_0
    move p2, v0

    .line 9
    :goto_0
    invoke-virtual {p0, p1, p2, v0}, Lly2;->c(IZZ)Lp30;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public static synthetic d(Lly2;II)Lp30;
    .locals 1

    .line 1
    and-int/lit8 p2, p2, 0x4

    .line 2
    .line 3
    const/4 v0, 0x1

    .line 4
    if-eqz p2, :cond_0

    .line 5
    .line 6
    const/4 p2, 0x0

    .line 7
    goto :goto_0

    .line 8
    :cond_0
    move p2, v0

    .line 9
    :goto_0
    invoke-virtual {p0, p1, v0, p2}, Lly2;->c(IZZ)Lp30;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method


# virtual methods
.method public final b(Lv23;)V
    .locals 1

    .line 1
    iput-object p1, p0, Lly2;->X:Lv23;

    .line 2
    .line 3
    iget-object p1, p0, Lly2;->Z:Lky2;

    .line 4
    .line 5
    if-eqz p1, :cond_2

    .line 6
    .line 7
    iget-object p1, p0, Lly2;->a0:Lbu1;

    .line 8
    .line 9
    invoke-virtual {p1}, Landroidx/lifecycle/b;->d()Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    check-cast p1, Ljava/lang/Integer;

    .line 14
    .line 15
    if-eqz p1, :cond_0

    .line 16
    .line 17
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 18
    .line 19
    .line 20
    move-result p1

    .line 21
    const/4 v0, 0x1

    .line 22
    if-eq p1, v0, :cond_1

    .line 23
    .line 24
    :cond_0
    const/4 v0, 0x0

    .line 25
    :cond_1
    const/4 p1, 0x4

    .line 26
    invoke-static {p0, v0, p1}, Lly2;->a(Lly2;ZI)Lp30;

    .line 27
    .line 28
    .line 29
    :cond_2
    return-void
.end method

.method public final c(IZZ)Lp30;
    .locals 6

    .line 1
    const-string v0, "CXCP"

    .line 2
    .line 3
    invoke-static {v0}, Lzi3;->f(Ljava/lang/String;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    const-string v0, "CXCP"

    .line 10
    .line 11
    new-instance v1, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-string v2, "TorchMode(value="

    .line 14
    .line 15
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v1, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    const-string v2, ")"

    .line 22
    .line 23
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 24
    .line 25
    .line 26
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object v1

    .line 30
    const-string v2, "TorchControl#setTorchAsync: torch mode = "

    .line 31
    .line 32
    invoke-virtual {v2, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object v1

    .line 36
    invoke-static {v0, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 37
    .line 38
    .line 39
    :cond_0
    new-instance v0, Lp30;

    .line 40
    .line 41
    invoke-direct {v0}, Lp30;-><init>()V

    .line 42
    .line 43
    .line 44
    if-nez p3, :cond_1

    .line 45
    .line 46
    iget-boolean p3, p0, Lly2;->Y:Z

    .line 47
    .line 48
    if-nez p3, :cond_1

    .line 49
    .line 50
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 51
    .line 52
    const-string p1, "No flash unit"

    .line 53
    .line 54
    invoke-direct {p0, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 55
    .line 56
    .line 57
    invoke-virtual {v0, p0}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 58
    .line 59
    .line 60
    return-object v0

    .line 61
    :cond_1
    iget-object p3, p0, Lly2;->X:Lv23;

    .line 62
    .line 63
    if-eqz p3, :cond_f

    .line 64
    .line 65
    new-instance v1, Lky2;

    .line 66
    .line 67
    invoke-direct {v1, p1}, Lky2;-><init>(I)V

    .line 68
    .line 69
    .line 70
    iput-object v1, p0, Lly2;->Z:Lky2;

    .line 71
    .line 72
    const/4 v1, 0x0

    .line 73
    const/4 v2, 0x1

    .line 74
    if-ne p1, v2, :cond_2

    .line 75
    .line 76
    move v3, v2

    .line 77
    goto :goto_0

    .line 78
    :cond_2
    move v3, v1

    .line 79
    :goto_0
    iget-object v4, p0, Lly2;->a0:Lbu1;

    .line 80
    .line 81
    invoke-static {}, Lny3;->b()Z

    .line 82
    .line 83
    .line 84
    move-result v5

    .line 85
    if-eqz v5, :cond_3

    .line 86
    .line 87
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 88
    .line 89
    .line 90
    move-result-object v3

    .line 91
    invoke-virtual {v4, v3}, Landroidx/lifecycle/b;->j(Ljava/lang/Object;)V

    .line 92
    .line 93
    .line 94
    goto :goto_1

    .line 95
    :cond_3
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 96
    .line 97
    .line 98
    move-result-object v3

    .line 99
    invoke-virtual {v4, v3}, Lbu1;->k(Ljava/lang/Object;)V

    .line 100
    .line 101
    .line 102
    :goto_1
    iget-object v3, p0, Lly2;->f0:Lp30;

    .line 103
    .line 104
    const/4 v4, 0x0

    .line 105
    if-eqz p2, :cond_5

    .line 106
    .line 107
    if-eqz v3, :cond_4

    .line 108
    .line 109
    const-string p2, "There is a new enableTorch being set"

    .line 110
    .line 111
    invoke-static {v3, p2}, Lc70;->q(Lp30;Ljava/lang/String;)V

    .line 112
    .line 113
    .line 114
    :cond_4
    iput-object v4, p0, Lly2;->f0:Lp30;

    .line 115
    .line 116
    goto :goto_2

    .line 117
    :cond_5
    if-eqz v3, :cond_6

    .line 118
    .line 119
    invoke-static {v0, v3}, Lpy3;->e(Lad0;Lp30;)V

    .line 120
    .line 121
    .line 122
    :cond_6
    :goto_2
    iput-object v0, p0, Lly2;->f0:Lp30;

    .line 123
    .line 124
    iget-object p2, p0, Lly2;->W:Loo2;

    .line 125
    .line 126
    if-nez p1, :cond_7

    .line 127
    .line 128
    move v3, v2

    .line 129
    goto :goto_3

    .line 130
    :cond_7
    move v3, v1

    .line 131
    :goto_3
    if-nez v3, :cond_8

    .line 132
    .line 133
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 134
    .line 135
    .line 136
    move-result-object v4

    .line 137
    :cond_8
    iget-object v3, p2, Loo2;->Z:Ljava/lang/Object;

    .line 138
    .line 139
    monitor-enter v3

    .line 140
    :try_start_0
    iput-object v4, p2, Loo2;->g0:Ljava/lang/Integer;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 141
    .line 142
    monitor-exit v3

    .line 143
    invoke-virtual {p2}, Loo2;->f()Lp30;

    .line 144
    .line 145
    .line 146
    sget-object p2, Lb4;->b:Ljava/util/List;

    .line 147
    .line 148
    iget-object p2, p0, Lly2;->W:Loo2;

    .line 149
    .line 150
    invoke-virtual {p2}, Loo2;->e()I

    .line 151
    .line 152
    .line 153
    move-result p2

    .line 154
    invoke-static {p2}, Lwj3;->b(I)Lb4;

    .line 155
    .line 156
    .line 157
    move-result-object p2

    .line 158
    if-eqz p2, :cond_9

    .line 159
    .line 160
    iget-byte p2, p2, Lb4;->a:B

    .line 161
    .line 162
    goto :goto_4

    .line 163
    :cond_9
    invoke-static {}, Lzi3;->j()Z

    .line 164
    .line 165
    .line 166
    move-result p2

    .line 167
    if-eqz p2, :cond_a

    .line 168
    .line 169
    const-string p2, "CXCP"

    .line 170
    .line 171
    iget-object v3, p0, Lly2;->W:Loo2;

    .line 172
    .line 173
    invoke-virtual {v3}, Loo2;->e()I

    .line 174
    .line 175
    .line 176
    move-result v3

    .line 177
    new-instance v4, Ljava/lang/StringBuilder;

    .line 178
    .line 179
    const-string v5, "TorchControl#setTorchAsync: Failed to convert ae mode of value "

    .line 180
    .line 181
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 182
    .line 183
    .line 184
    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 185
    .line 186
    .line 187
    const-string v3, " with AeMode.fromIntOrNull, fallback to AeMode.ON"

    .line 188
    .line 189
    invoke-virtual {v4, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 190
    .line 191
    .line 192
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 193
    .line 194
    .line 195
    move-result-object v3

    .line 196
    invoke-static {p2, v3}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 197
    .line 198
    .line 199
    :cond_a
    move p2, v2

    .line 200
    :goto_4
    if-nez p1, :cond_b

    .line 201
    .line 202
    move v1, v2

    .line 203
    :cond_b
    if-nez v1, :cond_e

    .line 204
    .line 205
    if-ne p1, v2, :cond_c

    .line 206
    .line 207
    iget-object p1, p0, Lly2;->e0:Lbu1;

    .line 208
    .line 209
    invoke-virtual {p1}, Landroidx/lifecycle/b;->d()Ljava/lang/Object;

    .line 210
    .line 211
    .line 212
    move-result-object p1

    .line 213
    check-cast p1, Ljava/lang/Integer;

    .line 214
    .line 215
    if-eqz p1, :cond_d

    .line 216
    .line 217
    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    .line 218
    .line 219
    .line 220
    move-result p1

    .line 221
    invoke-virtual {p0, p1}, Lly2;->e(I)Lp30;

    .line 222
    .line 223
    .line 224
    goto :goto_5

    .line 225
    :cond_c
    iget p1, p0, Lly2;->c0:I

    .line 226
    .line 227
    invoke-virtual {p0, p1}, Lly2;->e(I)Lp30;

    .line 228
    .line 229
    .line 230
    :cond_d
    :goto_5
    invoke-interface {p3}, Lv23;->a()Lad0;

    .line 231
    .line 232
    .line 233
    move-result-object p0

    .line 234
    goto :goto_6

    .line 235
    :cond_e
    invoke-interface {p3, p2}, Lv23;->g(I)Lad0;

    .line 236
    .line 237
    .line 238
    move-result-object p0

    .line 239
    :goto_6
    new-instance p1, Ldp;

    .line 240
    .line 241
    const/4 p2, 0x4

    .line 242
    invoke-direct {p1, v0, p2}, Ldp;-><init>(Lp30;B)V

    .line 243
    .line 244
    .line 245
    check-cast p0, Loh1;

    .line 246
    .line 247
    invoke-virtual {p0, p1}, Loh1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;

    .line 248
    .line 249
    .line 250
    return-object v0

    .line 251
    :catchall_0
    move-exception p0

    .line 252
    monitor-exit v3

    .line 253
    throw p0

    .line 254
    :cond_f
    const-string p0, "Camera is not active."

    .line 255
    .line 256
    invoke-static {v0, p0}, Lc70;->q(Lp30;Ljava/lang/String;)V

    .line 257
    .line 258
    .line 259
    return-object v0
.end method

.method public final e(I)Lp30;
    .locals 3

    .line 1
    new-instance v0, Lp30;

    .line 2
    .line 3
    invoke-direct {v0}, Lp30;-><init>()V

    .line 4
    .line 5
    .line 6
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 7
    .line 8
    const/16 v2, 0x23

    .line 9
    .line 10
    if-lt v1, v2, :cond_3

    .line 11
    .line 12
    iget-boolean v1, p0, Lly2;->b0:Z

    .line 13
    .line 14
    if-eqz v1, :cond_3

    .line 15
    .line 16
    iget-object v1, p0, Lly2;->g0:Lp30;

    .line 17
    .line 18
    if-eqz v1, :cond_1

    .line 19
    .line 20
    if-eqz v1, :cond_0

    .line 21
    .line 22
    const-string v2, "There is a new torch strength being set"

    .line 23
    .line 24
    invoke-static {v1, v2}, Lc70;->q(Lp30;Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    :cond_0
    const/4 v1, 0x0

    .line 28
    iput-object v1, p0, Lly2;->g0:Lp30;

    .line 29
    .line 30
    :cond_1
    iput-object v0, p0, Lly2;->g0:Lp30;

    .line 31
    .line 32
    new-instance v1, Lk92;

    .line 33
    .line 34
    const/16 v2, 0xa

    .line 35
    .line 36
    invoke-direct {v1, p0, v2}, Lk92;-><init>(Ljava/lang/Object;B)V

    .line 37
    .line 38
    .line 39
    invoke-virtual {v0, v1}, Loh1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;

    .line 40
    .line 41
    .line 42
    new-instance v1, Ljava/util/LinkedHashMap;

    .line 43
    .line 44
    invoke-direct {v1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 45
    .line 46
    .line 47
    invoke-static {}, Lb7;->e()Landroid/hardware/camera2/CaptureRequest$Key;

    .line 48
    .line 49
    .line 50
    move-result-object v2

    .line 51
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 52
    .line 53
    .line 54
    move-result-object p1

    .line 55
    invoke-interface {v1, v2, p1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 56
    .line 57
    .line 58
    iget-object p0, p0, Lly2;->X:Lv23;

    .line 59
    .line 60
    if-eqz p0, :cond_2

    .line 61
    .line 62
    sget-object p1, Lt23;->b:La50;

    .line 63
    .line 64
    invoke-interface {p0, v1, p1}, Lv23;->j(Ljava/util/Map;La50;)Lad0;

    .line 65
    .line 66
    .line 67
    move-result-object p0

    .line 68
    if-eqz p0, :cond_2

    .line 69
    .line 70
    new-instance p1, Ldp;

    .line 71
    .line 72
    const/4 v1, 0x3

    .line 73
    invoke-direct {p1, v0, v1}, Ldp;-><init>(Lp30;B)V

    .line 74
    .line 75
    .line 76
    check-cast p0, Loh1;

    .line 77
    .line 78
    invoke-virtual {p0, p1}, Loh1;->D(Lkotlin/jvm/functions/Function1;)Lpg0;

    .line 79
    .line 80
    .line 81
    return-object v0

    .line 82
    :cond_2
    const-string p0, "Camera is not active."

    .line 83
    .line 84
    invoke-static {v0, p0}, Lc70;->q(Lp30;Ljava/lang/String;)V

    .line 85
    .line 86
    .line 87
    return-object v0

    .line 88
    :cond_3
    new-instance p0, Ljava/lang/UnsupportedOperationException;

    .line 89
    .line 90
    const-string p1, "Configuring torch strength is not supported on the device."

    .line 91
    .line 92
    invoke-direct {p0, p1}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;)V

    .line 93
    .line 94
    .line 95
    invoke-virtual {v0, p0}, Lp30;->g0(Ljava/lang/Throwable;)Z

    .line 96
    .line 97
    .line 98
    return-object v0
.end method

.method public final reset()V
    .locals 5

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 3
    .line 4
    .line 5
    move-result-object v1

    .line 6
    iget-object v2, p0, Lly2;->f0:Lp30;

    .line 7
    .line 8
    if-eqz v2, :cond_0

    .line 9
    .line 10
    const-string v3, "There is a new enableTorch being set"

    .line 11
    .line 12
    invoke-static {v2, v3}, Lc70;->q(Lp30;Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    :cond_0
    const/4 v2, 0x0

    .line 16
    iput-object v2, p0, Lly2;->f0:Lp30;

    .line 17
    .line 18
    iget-object v3, p0, Lly2;->g0:Lp30;

    .line 19
    .line 20
    if-eqz v3, :cond_1

    .line 21
    .line 22
    const-string v4, "There is a new torch strength being set"

    .line 23
    .line 24
    invoke-static {v3, v4}, Lc70;->q(Lp30;Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    :cond_1
    iput-object v2, p0, Lly2;->g0:Lp30;

    .line 28
    .line 29
    iget-object v3, p0, Lly2;->Z:Lky2;

    .line 30
    .line 31
    if-eqz v3, :cond_3

    .line 32
    .line 33
    new-instance v3, Lky2;

    .line 34
    .line 35
    invoke-direct {v3, v0}, Lky2;-><init>(I)V

    .line 36
    .line 37
    .line 38
    iput-object v3, p0, Lly2;->Z:Lky2;

    .line 39
    .line 40
    invoke-static {}, Lny3;->b()Z

    .line 41
    .line 42
    .line 43
    move-result v3

    .line 44
    iget-object v4, p0, Lly2;->a0:Lbu1;

    .line 45
    .line 46
    if-eqz v3, :cond_2

    .line 47
    .line 48
    invoke-virtual {v4, v1}, Landroidx/lifecycle/b;->j(Ljava/lang/Object;)V

    .line 49
    .line 50
    .line 51
    goto :goto_0

    .line 52
    :cond_2
    invoke-virtual {v4, v1}, Lbu1;->k(Ljava/lang/Object;)V

    .line 53
    .line 54
    .line 55
    :goto_0
    const/4 v1, 0x6

    .line 56
    invoke-static {p0, v0, v1}, Lly2;->a(Lly2;ZI)Lp30;

    .line 57
    .line 58
    .line 59
    iput-object v2, p0, Lly2;->Z:Lky2;

    .line 60
    .line 61
    :cond_3
    return-void
.end method
