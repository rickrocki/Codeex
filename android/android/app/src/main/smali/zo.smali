.class public final Lzo;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final n:J

.field public static final synthetic o:I


# instance fields
.field public final a:Ljavax/inject/Provider;

.field public final b:Lzp;

.field public final c:Lbx2;

.field public final d:Lvp;

.field public final e:Ljavax/inject/Provider;

.field public final f:Ln60;

.field public final g:Ljava/lang/Object;

.field public h:Ljava/util/ArrayList;

.field public final i:Ljava/util/LinkedHashMap;

.field public final j:Ljava/util/LinkedHashMap;

.field public final k:I

.field public final l:Lcb2;

.field public final m:Lxt2;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    sget-object v0, Lti0;->X:La24;

    .line 2
    .line 3
    const/16 v0, 0x12c

    .line 4
    .line 5
    sget-object v1, Lwi0;->Y:Lwi0;

    .line 6
    .line 7
    invoke-static {v0, v1}, Lrz3;->f(ILwi0;)J

    .line 8
    .line 9
    .line 10
    move-result-wide v0

    .line 11
    sput-wide v0, Lzo;->n:J

    .line 12
    .line 13
    return-void
.end method

.method public constructor <init>(Ljavax/inject/Provider;Lzp;Lbx2;Landroid/content/Context;Landroid/content/pm/PackageManager;Lvp;Ljavax/inject/Provider;Ldu;Lzg1;)V
    .locals 4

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
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 23
    .line 24
    .line 25
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 26
    .line 27
    .line 28
    iput-object p1, p0, Lzo;->a:Ljavax/inject/Provider;

    .line 29
    .line 30
    iput-object p2, p0, Lzo;->b:Lzp;

    .line 31
    .line 32
    iput-object p3, p0, Lzo;->c:Lbx2;

    .line 33
    .line 34
    iput-object p6, p0, Lzo;->d:Lvp;

    .line 35
    .line 36
    iput-object p7, p0, Lzo;->e:Ljavax/inject/Provider;

    .line 37
    .line 38
    new-instance p1, Lir2;

    .line 39
    .line 40
    invoke-direct {p1, p9}, Lbh1;-><init>(Lzg1;)V

    .line 41
    .line 42
    .line 43
    iget-object p2, p3, Lbx2;->e:Li70;

    .line 44
    .line 45
    invoke-static {p1, p2}, Lqy3;->e(Le70;Lg70;)Lg70;

    .line 46
    .line 47
    .line 48
    move-result-object p1

    .line 49
    new-instance p2, Ll70;

    .line 50
    .line 51
    const-string p3, "Camera2DeviceCache"

    .line 52
    .line 53
    invoke-direct {p2, p3}, Ll70;-><init>(Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    invoke-interface {p1, p2}, Lg70;->E(Lg70;)Lg70;

    .line 57
    .line 58
    .line 59
    move-result-object p1

    .line 60
    invoke-static {p1}, Lyy3;->a(Lg70;)Ln60;

    .line 61
    .line 62
    .line 63
    move-result-object p1

    .line 64
    iput-object p1, p0, Lzo;->f:Ln60;

    .line 65
    .line 66
    new-instance p2, Ljava/lang/Object;

    .line 67
    .line 68
    invoke-direct {p2}, Ljava/lang/Object;-><init>()V

    .line 69
    .line 70
    .line 71
    iput-object p2, p0, Lzo;->g:Ljava/lang/Object;

    .line 72
    .line 73
    new-instance p2, Ljava/util/LinkedHashMap;

    .line 74
    .line 75
    invoke-direct {p2}, Ljava/util/LinkedHashMap;-><init>()V

    .line 76
    .line 77
    .line 78
    iput-object p2, p0, Lzo;->i:Ljava/util/LinkedHashMap;

    .line 79
    .line 80
    new-instance p2, Ljava/util/LinkedHashMap;

    .line 81
    .line 82
    invoke-direct {p2}, Ljava/util/LinkedHashMap;-><init>()V

    .line 83
    .line 84
    .line 85
    iput-object p2, p0, Lzo;->j:Ljava/util/LinkedHashMap;

    .line 86
    .line 87
    const-string p2, "android.hardware.camera"

    .line 88
    .line 89
    invoke-virtual {p5, p2}, Landroid/content/pm/PackageManager;->hasSystemFeature(Ljava/lang/String;)Z

    .line 90
    .line 91
    .line 92
    move-result p2

    .line 93
    const-string p3, "android.hardware.camera.front"

    .line 94
    .line 95
    invoke-virtual {p5, p3}, Landroid/content/pm/PackageManager;->hasSystemFeature(Ljava/lang/String;)Z

    .line 96
    .line 97
    .line 98
    move-result p3

    .line 99
    if-eqz p3, :cond_0

    .line 100
    .line 101
    add-int/lit8 p2, p2, 0x1

    .line 102
    .line 103
    :cond_0
    iput p2, p0, Lzo;->k:I

    .line 104
    .line 105
    new-instance p3, Ljava/lang/StringBuilder;

    .line 106
    .line 107
    const-string p4, "Camera2DeviceCache: Expected minimum camera count = "

    .line 108
    .line 109
    invoke-direct {p3, p4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 110
    .line 111
    .line 112
    invoke-virtual {p3, p2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 113
    .line 114
    .line 115
    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 116
    .line 117
    .line 118
    move-result-object p2

    .line 119
    const-string p3, "CXCP"

    .line 120
    .line 121
    invoke-static {p3, p2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 122
    .line 123
    .line 124
    new-instance p2, Lm6;

    .line 125
    .line 126
    const/4 p3, 0x5

    .line 127
    invoke-direct {p2, p0, p3}, Lm6;-><init>(Ljava/lang/Object;B)V

    .line 128
    .line 129
    .line 130
    sget-object p3, Lbu;->X:Lbu;

    .line 131
    .line 132
    invoke-virtual {p8, p3, p2}, Ldu;->a(Lbu;Ljava/lang/Runnable;)V

    .line 133
    .line 134
    .line 135
    new-instance p2, Lmn;

    .line 136
    .line 137
    const/4 p3, 0x2

    .line 138
    const/4 p8, 0x0

    .line 139
    invoke-direct {p2, p0, p8, p3}, Lmn;-><init>(Ljava/lang/Object;Lq60;B)V

    .line 140
    .line 141
    .line 142
    new-instance p3, Lbn;

    .line 143
    .line 144
    sget-object p4, Ltk0;->W:Ltk0;

    .line 145
    .line 146
    const/4 p5, -0x2

    .line 147
    sget-object p6, Lyk;->W:Lyk;

    .line 148
    .line 149
    invoke-direct {p3, p2, p4, p5, p6}, Lbn;-><init>(Lkotlin/jvm/functions/Function2;Lg70;ILyk;)V

    .line 150
    .line 151
    .line 152
    invoke-static {p3}, Lzu1;->b(Lit0;)Lit0;

    .line 153
    .line 154
    .line 155
    move-result-object p2

    .line 156
    move p3, p5

    .line 157
    new-instance p5, Lko2;

    .line 158
    .line 159
    invoke-direct {p5}, Ljava/lang/Object;-><init>()V

    .line 160
    .line 161
    .line 162
    sget-object p7, La00;->j:Lzz;

    .line 163
    .line 164
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 165
    .line 166
    .line 167
    sget p7, Lzz;->b:I

    .line 168
    .line 169
    const/4 p9, 0x1

    .line 170
    if-lt p9, p7, :cond_1

    .line 171
    .line 172
    move p7, p9

    .line 173
    :cond_1
    sub-int/2addr p7, p9

    .line 174
    instance-of v0, p2, Lb00;

    .line 175
    .line 176
    if-eqz v0, :cond_5

    .line 177
    .line 178
    move-object v0, p2

    .line 179
    check-cast v0, Lb00;

    .line 180
    .line 181
    iget-object v1, v0, Lb00;->Y:Lyk;

    .line 182
    .line 183
    invoke-virtual {v0}, Lb00;->c()Lit0;

    .line 184
    .line 185
    .line 186
    move-result-object v2

    .line 187
    if-eqz v2, :cond_5

    .line 188
    .line 189
    new-instance p2, Lbc;

    .line 190
    .line 191
    iget p4, v0, Lb00;->X:I

    .line 192
    .line 193
    const/4 v3, -0x3

    .line 194
    if-eq p4, v3, :cond_2

    .line 195
    .line 196
    if-eq p4, p3, :cond_2

    .line 197
    .line 198
    if-eqz p4, :cond_2

    .line 199
    .line 200
    move p7, p4

    .line 201
    goto :goto_0

    .line 202
    :cond_2
    const/4 p3, 0x0

    .line 203
    if-ne v1, p6, :cond_3

    .line 204
    .line 205
    if-nez p4, :cond_4

    .line 206
    .line 207
    :cond_3
    move p7, p3

    .line 208
    :cond_4
    :goto_0
    iget-object p3, v0, Lb00;->W:Lg70;

    .line 209
    .line 210
    invoke-direct {p2, p7, v1, p3, v2}, Lbc;-><init>(ILyk;Lg70;Lit0;)V

    .line 211
    .line 212
    .line 213
    goto :goto_1

    .line 214
    :cond_5
    new-instance p3, Lbc;

    .line 215
    .line 216
    invoke-direct {p3, p7, p6, p4, p2}, Lbc;-><init>(ILyk;Lg70;Lit0;)V

    .line 217
    .line 218
    .line 219
    move-object p2, p3

    .line 220
    :goto_1
    iget-object p3, p2, Lbc;->Y:Ljava/lang/Object;

    .line 221
    .line 222
    check-cast p3, Lyk;

    .line 223
    .line 224
    iget p4, p2, Lbc;->W:I

    .line 225
    .line 226
    invoke-static {p9, p4, p3}, Lvi3;->b(IILyk;)Lgl2;

    .line 227
    .line 228
    .line 229
    move-result-object p7

    .line 230
    iget-object p3, p2, Lbc;->Z:Ljava/lang/Object;

    .line 231
    .line 232
    check-cast p3, Lg70;

    .line 233
    .line 234
    iget-object p2, p2, Lbc;->X:Ljava/lang/Object;

    .line 235
    .line 236
    move-object p6, p2

    .line 237
    check-cast p6, Lit0;

    .line 238
    .line 239
    sget-object p2, Lul2;->a:Lgw1;

    .line 240
    .line 241
    invoke-virtual {p5, p2}, Lko2;->equals(Ljava/lang/Object;)Z

    .line 242
    .line 243
    .line 244
    move-result p2

    .line 245
    if-eqz p2, :cond_6

    .line 246
    .line 247
    sget-object p2, Ls70;->W:Ls70;

    .line 248
    .line 249
    goto :goto_2

    .line 250
    :cond_6
    sget-object p2, Ls70;->Z:Ls70;

    .line 251
    .line 252
    :goto_2
    new-instance p4, Ljn;

    .line 253
    .line 254
    const/4 p9, 0x2

    .line 255
    invoke-direct/range {p4 .. p9}, Ljn;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Lq60;B)V

    .line 256
    .line 257
    .line 258
    invoke-static {p1, p3, p2, p4}, Lwv3;->b(Lp70;Lg70;Ls70;Lkotlin/jvm/functions/Function2;)Lgo2;

    .line 259
    .line 260
    .line 261
    new-instance p1, Lcb2;

    .line 262
    .line 263
    invoke-direct {p1, p7}, Lcb2;-><init>(Lgl2;)V

    .line 264
    .line 265
    .line 266
    iput-object p1, p0, Lzo;->l:Lcb2;

    .line 267
    .line 268
    new-instance p1, Lia;

    .line 269
    .line 270
    const/4 p2, 0x4

    .line 271
    invoke-direct {p1, p0, p2}, Lia;-><init>(Ljava/lang/Object;B)V

    .line 272
    .line 273
    .line 274
    new-instance p2, Lxt2;

    .line 275
    .line 276
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 277
    .line 278
    .line 279
    iput-object p2, p0, Lzo;->m:Lxt2;

    .line 280
    .line 281
    return-void
.end method

.method public static f(Lj62;Ljava/util/ArrayList;)V
    .locals 1

    .line 1
    invoke-static {p0, p1}, Lby3;->b(Lsj2;Ljava/lang/Object;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    instance-of p0, p0, Lj00;

    .line 6
    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    new-instance p0, Ljava/lang/StringBuilder;

    .line 10
    .line 11
    const-string v0, "Failed to send camera ID list: "

    .line 12
    .line 13
    invoke-direct {p0, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    const-string p1, "!"

    .line 20
    .line 21
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    const-string p1, "CXCP"

    .line 29
    .line 30
    invoke-static {p1, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 31
    .line 32
    .line 33
    :cond_0
    return-void
.end method


# virtual methods
.method public final a(Ljava/lang/String;Ls60;)Ljava/lang/Object;
    .locals 10

    .line 1
    instance-of v0, p2, Luo;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Luo;

    .line 7
    .line 8
    iget v1, v0, Luo;->a0:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Luo;->a0:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Luo;

    .line 21
    .line 22
    invoke-direct {v0, p0, p2}, Luo;-><init>(Lzo;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p2, v0, Luo;->Y:Ljava/lang/Object;

    .line 26
    .line 27
    sget-object v1, Lq70;->W:Lq70;

    .line 28
    .line 29
    iget v2, v0, Luo;->a0:I

    .line 30
    .line 31
    const/4 v3, 0x0

    .line 32
    const/4 v4, 0x1

    .line 33
    if-eqz v2, :cond_2

    .line 34
    .line 35
    if-ne v2, v4, :cond_1

    .line 36
    .line 37
    iget-object p1, v0, Luo;->X:Lad0;

    .line 38
    .line 39
    iget-object v0, v0, Luo;->W:Ljava/lang/String;

    .line 40
    .line 41
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 42
    .line 43
    .line 44
    move-object v2, p1

    .line 45
    move-object p1, v0

    .line 46
    goto :goto_1

    .line 47
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 48
    .line 49
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    return-object v3

    .line 53
    :cond_2
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 54
    .line 55
    .line 56
    sget p2, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 57
    .line 58
    const/16 v2, 0x23

    .line 59
    .line 60
    if-ge p2, v2, :cond_3

    .line 61
    .line 62
    return-object v3

    .line 63
    :cond_3
    iget-object p2, p0, Lzo;->g:Ljava/lang/Object;

    .line 64
    .line 65
    monitor-enter p2

    .line 66
    :try_start_0
    iget-object v2, p0, Lzo;->i:Ljava/util/LinkedHashMap;

    .line 67
    .line 68
    new-instance v5, Lws;

    .line 69
    .line 70
    invoke-direct {v5, p1}, Lws;-><init>(Ljava/lang/String;)V

    .line 71
    .line 72
    .line 73
    invoke-virtual {v2, v5}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 74
    .line 75
    .line 76
    move-result-object v6

    .line 77
    if-nez v6, :cond_4

    .line 78
    .line 79
    iget-object v6, p0, Lzo;->f:Ln60;

    .line 80
    .line 81
    iget-object v7, p0, Lzo;->c:Lbx2;

    .line 82
    .line 83
    iget-object v7, v7, Lbx2;->d:Li70;

    .line 84
    .line 85
    new-instance v8, Lvo;

    .line 86
    .line 87
    const/4 v9, 0x0

    .line 88
    invoke-direct {v8, p1, p0, v3, v9}, Lvo;-><init>(Ljava/lang/String;Lzo;Lq60;B)V

    .line 89
    .line 90
    .line 91
    const/4 v3, 0x2

    .line 92
    invoke-static {v6, v7, v8, v3}, Lwv3;->a(Lp70;Lg70;Lkotlin/jvm/functions/Function2;I)Lbd0;

    .line 93
    .line 94
    .line 95
    move-result-object v6

    .line 96
    invoke-interface {v2, v5, v6}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 97
    .line 98
    .line 99
    :cond_4
    move-object v2, v6

    .line 100
    check-cast v2, Lad0;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 101
    .line 102
    monitor-exit p2

    .line 103
    iput-object p1, v0, Luo;->W:Ljava/lang/String;

    .line 104
    .line 105
    iput-object v2, v0, Luo;->X:Lad0;

    .line 106
    .line 107
    iput v4, v0, Luo;->a0:I

    .line 108
    .line 109
    invoke-interface {v2, v0}, Lad0;->K(Lq60;)Ljava/lang/Object;

    .line 110
    .line 111
    .line 112
    move-result-object p2

    .line 113
    if-ne p2, v1, :cond_5

    .line 114
    .line 115
    return-object v1

    .line 116
    :cond_5
    :goto_1
    check-cast p2, Lxr;

    .line 117
    .line 118
    if-nez p2, :cond_6

    .line 119
    .line 120
    const-string v0, "CXCP"

    .line 121
    .line 122
    invoke-static {p1}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 123
    .line 124
    .line 125
    move-result-object v1

    .line 126
    const-string v3, "Removing null CameraDeviceSetupCompat from cache for "

    .line 127
    .line 128
    invoke-virtual {v3, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 129
    .line 130
    .line 131
    move-result-object v1

    .line 132
    invoke-static {v0, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 133
    .line 134
    .line 135
    iget-object v0, p0, Lzo;->g:Ljava/lang/Object;

    .line 136
    .line 137
    monitor-enter v0

    .line 138
    :try_start_1
    iget-object p0, p0, Lzo;->i:Ljava/util/LinkedHashMap;

    .line 139
    .line 140
    new-instance v1, Lws;

    .line 141
    .line 142
    invoke-direct {v1, p1}, Lws;-><init>(Ljava/lang/String;)V

    .line 143
    .line 144
    .line 145
    invoke-interface {p0, v1, v2}, Ljava/util/Map;->remove(Ljava/lang/Object;Ljava/lang/Object;)Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 146
    .line 147
    .line 148
    monitor-exit v0

    .line 149
    return-object p2

    .line 150
    :catchall_0
    move-exception p0

    .line 151
    monitor-exit v0

    .line 152
    throw p0

    .line 153
    :cond_6
    return-object p2

    .line 154
    :catchall_1
    move-exception p0

    .line 155
    monitor-exit p2

    .line 156
    throw p0
.end method

.method public final b(Ljava/lang/String;Ls60;)Ljava/lang/Object;
    .locals 9

    .line 1
    instance-of v0, p2, Lwo;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Lwo;

    .line 7
    .line 8
    iget v1, v0, Lwo;->a0:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lwo;->a0:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lwo;

    .line 21
    .line 22
    invoke-direct {v0, p0, p2}, Lwo;-><init>(Lzo;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p2, v0, Lwo;->Y:Ljava/lang/Object;

    .line 26
    .line 27
    sget-object v1, Lq70;->W:Lq70;

    .line 28
    .line 29
    iget v2, v0, Lwo;->a0:I

    .line 30
    .line 31
    const/4 v3, 0x0

    .line 32
    const/4 v4, 0x1

    .line 33
    if-eqz v2, :cond_2

    .line 34
    .line 35
    if-ne v2, v4, :cond_1

    .line 36
    .line 37
    iget-object p1, v0, Lwo;->X:Lad0;

    .line 38
    .line 39
    iget-object v0, v0, Lwo;->W:Ljava/lang/String;

    .line 40
    .line 41
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 42
    .line 43
    .line 44
    move-object v2, p1

    .line 45
    move-object p1, v0

    .line 46
    goto :goto_1

    .line 47
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 48
    .line 49
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    return-object v3

    .line 53
    :cond_2
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 54
    .line 55
    .line 56
    iget-object p2, p0, Lzo;->g:Ljava/lang/Object;

    .line 57
    .line 58
    monitor-enter p2

    .line 59
    :try_start_0
    iget-object v2, p0, Lzo;->j:Ljava/util/LinkedHashMap;

    .line 60
    .line 61
    new-instance v5, Lws;

    .line 62
    .line 63
    invoke-direct {v5, p1}, Lws;-><init>(Ljava/lang/String;)V

    .line 64
    .line 65
    .line 66
    invoke-virtual {v2, v5}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    move-result-object v6

    .line 70
    if-nez v6, :cond_3

    .line 71
    .line 72
    iget-object v6, p0, Lzo;->f:Ln60;

    .line 73
    .line 74
    iget-object v7, p0, Lzo;->c:Lbx2;

    .line 75
    .line 76
    iget-object v7, v7, Lbx2;->d:Li70;

    .line 77
    .line 78
    new-instance v8, Lvo;

    .line 79
    .line 80
    invoke-direct {v8, p1, p0, v3, v4}, Lvo;-><init>(Ljava/lang/String;Lzo;Lq60;B)V

    .line 81
    .line 82
    .line 83
    const/4 v3, 0x2

    .line 84
    invoke-static {v6, v7, v8, v3}, Lwv3;->a(Lp70;Lg70;Lkotlin/jvm/functions/Function2;I)Lbd0;

    .line 85
    .line 86
    .line 87
    move-result-object v6

    .line 88
    invoke-interface {v2, v5, v6}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 89
    .line 90
    .line 91
    :cond_3
    move-object v2, v6

    .line 92
    check-cast v2, Lad0;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 93
    .line 94
    monitor-exit p2

    .line 95
    iput-object p1, v0, Lwo;->W:Ljava/lang/String;

    .line 96
    .line 97
    iput-object v2, v0, Lwo;->X:Lad0;

    .line 98
    .line 99
    iput v4, v0, Lwo;->a0:I

    .line 100
    .line 101
    invoke-interface {v2, v0}, Lad0;->K(Lq60;)Ljava/lang/Object;

    .line 102
    .line 103
    .line 104
    move-result-object p2

    .line 105
    if-ne p2, v1, :cond_4

    .line 106
    .line 107
    return-object v1

    .line 108
    :cond_4
    :goto_1
    check-cast p2, Lup;

    .line 109
    .line 110
    if-nez p2, :cond_5

    .line 111
    .line 112
    const-string v0, "CXCP"

    .line 113
    .line 114
    invoke-static {p1}, Lws;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 115
    .line 116
    .line 117
    move-result-object v1

    .line 118
    const-string v3, "Removing null camera2DeviceSetupWrapper from cache for "

    .line 119
    .line 120
    invoke-virtual {v3, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 121
    .line 122
    .line 123
    move-result-object v1

    .line 124
    invoke-static {v0, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 125
    .line 126
    .line 127
    iget-object v0, p0, Lzo;->g:Ljava/lang/Object;

    .line 128
    .line 129
    monitor-enter v0

    .line 130
    :try_start_1
    iget-object p0, p0, Lzo;->j:Ljava/util/LinkedHashMap;

    .line 131
    .line 132
    new-instance v1, Lws;

    .line 133
    .line 134
    invoke-direct {v1, p1}, Lws;-><init>(Ljava/lang/String;)V

    .line 135
    .line 136
    .line 137
    invoke-interface {p0, v1, v2}, Ljava/util/Map;->remove(Ljava/lang/Object;Ljava/lang/Object;)Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 138
    .line 139
    .line 140
    monitor-exit v0

    .line 141
    return-object p2

    .line 142
    :catchall_0
    move-exception p0

    .line 143
    monitor-exit v0

    .line 144
    throw p0

    .line 145
    :cond_5
    return-object p2

    .line 146
    :catchall_1
    move-exception p0

    .line 147
    monitor-exit p2

    .line 148
    throw p0
.end method

.method public final c(Ljava/lang/String;Ls60;)Ljava/lang/Object;
    .locals 4

    .line 1
    instance-of v0, p2, Lxo;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    move-object v0, p2

    .line 6
    check-cast v0, Lxo;

    .line 7
    .line 8
    iget v1, v0, Lxo;->Y:I

    .line 9
    .line 10
    const/high16 v2, -0x80000000

    .line 11
    .line 12
    and-int v3, v1, v2

    .line 13
    .line 14
    if-eqz v3, :cond_0

    .line 15
    .line 16
    sub-int/2addr v1, v2

    .line 17
    iput v1, v0, Lxo;->Y:I

    .line 18
    .line 19
    goto :goto_0

    .line 20
    :cond_0
    new-instance v0, Lxo;

    .line 21
    .line 22
    invoke-direct {v0, p0, p2}, Lxo;-><init>(Lzo;Ls60;)V

    .line 23
    .line 24
    .line 25
    :goto_0
    iget-object p2, v0, Lxo;->W:Ljava/lang/Object;

    .line 26
    .line 27
    iget v1, v0, Lxo;->Y:I

    .line 28
    .line 29
    const/4 v2, 0x1

    .line 30
    if-eqz v1, :cond_2

    .line 31
    .line 32
    if-ne v1, v2, :cond_1

    .line 33
    .line 34
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 35
    .line 36
    .line 37
    goto :goto_1

    .line 38
    :cond_1
    const-string p0, "call to \'resume\' before \'invoke\' with coroutine"

    .line 39
    .line 40
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 41
    .line 42
    .line 43
    const/4 p0, 0x0

    .line 44
    return-object p0

    .line 45
    :cond_2
    invoke-static {p2}, Lpw3;->c(Ljava/lang/Object;)V

    .line 46
    .line 47
    .line 48
    iput v2, v0, Lxo;->Y:I

    .line 49
    .line 50
    iget-object p0, p0, Lzo;->b:Lzp;

    .line 51
    .line 52
    invoke-virtual {p0, p1, v0}, Lzp;->e(Ljava/lang/String;Ls60;)Ljava/lang/Object;

    .line 53
    .line 54
    .line 55
    move-result-object p2

    .line 56
    sget-object p0, Lq70;->W:Lq70;

    .line 57
    .line 58
    if-ne p2, p0, :cond_3

    .line 59
    .line 60
    return-object p0

    .line 61
    :cond_3
    :goto_1
    check-cast p2, Lot;

    .line 62
    .line 63
    sget-object p0, Landroid/hardware/camera2/CameraCharacteristics;->LENS_FACING:Landroid/hardware/camera2/CameraCharacteristics$Key;

    .line 64
    .line 65
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 66
    .line 67
    .line 68
    check-cast p2, Lio;

    .line 69
    .line 70
    invoke-virtual {p2, p0}, Lio;->i(Landroid/hardware/camera2/CameraCharacteristics$Key;)Ljava/lang/Object;

    .line 71
    .line 72
    .line 73
    move-result-object p0

    .line 74
    check-cast p0, Ljava/lang/Integer;

    .line 75
    .line 76
    if-eqz p0, :cond_4

    .line 77
    .line 78
    invoke-virtual {p0}, Ljava/lang/Integer;->intValue()I

    .line 79
    .line 80
    .line 81
    move-result p0

    .line 82
    const/4 p1, 0x2

    .line 83
    if-eq p0, p1, :cond_5

    .line 84
    .line 85
    :cond_4
    const/4 v2, 0x0

    .line 86
    :cond_5
    invoke-static {v2}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 87
    .line 88
    .line 89
    move-result-object p0

    .line 90
    return-object p0
.end method

.method public final d(Lj62;Ljava/lang/String;Z)V
    .locals 4

    .line 1
    iget-object v0, p0, Lzo;->g:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object v1, p0, Lzo;->h:Ljava/util/ArrayList;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 5
    .line 6
    monitor-exit v0

    .line 7
    const/4 v0, 0x0

    .line 8
    const/4 v2, 0x1

    .line 9
    const/4 v3, 0x0

    .line 10
    if-ne p3, v2, :cond_2

    .line 11
    .line 12
    if-eqz v1, :cond_1

    .line 13
    .line 14
    invoke-virtual {v1}, Ljava/util/ArrayList;->isEmpty()Z

    .line 15
    .line 16
    .line 17
    move-result p3

    .line 18
    if-nez p3, :cond_1

    .line 19
    .line 20
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 21
    .line 22
    .line 23
    move-result p3

    .line 24
    :cond_0
    if-ge v0, p3, :cond_1

    .line 25
    .line 26
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object v2

    .line 30
    add-int/lit8 v0, v0, 0x1

    .line 31
    .line 32
    check-cast v2, Lws;

    .line 33
    .line 34
    iget-object v2, v2, Lws;->a:Ljava/lang/String;

    .line 35
    .line 36
    invoke-static {v2, p2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 37
    .line 38
    .line 39
    move-result v2

    .line 40
    if-eqz v2, :cond_0

    .line 41
    .line 42
    goto :goto_0

    .line 43
    :cond_1
    const-string p3, "CXCP"

    .line 44
    .line 45
    new-instance v0, Ljava/lang/StringBuilder;

    .line 46
    .line 47
    const-string v2, "New camera "

    .line 48
    .line 49
    invoke-direct {v0, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 53
    .line 54
    .line 55
    const-string p2, " detected"

    .line 56
    .line 57
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 58
    .line 59
    .line 60
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object p2

    .line 64
    invoke-static {p3, p2}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 65
    .line 66
    .line 67
    invoke-virtual {p0}, Lzo;->e()Ljava/util/ArrayList;

    .line 68
    .line 69
    .line 70
    move-result-object v3

    .line 71
    goto :goto_0

    .line 72
    :cond_2
    if-nez p3, :cond_9

    .line 73
    .line 74
    if-eqz v1, :cond_4

    .line 75
    .line 76
    invoke-virtual {v1}, Ljava/util/ArrayList;->isEmpty()Z

    .line 77
    .line 78
    .line 79
    move-result p3

    .line 80
    if-nez p3, :cond_5

    .line 81
    .line 82
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 83
    .line 84
    .line 85
    move-result p3

    .line 86
    :cond_3
    if-ge v0, p3, :cond_5

    .line 87
    .line 88
    invoke-virtual {v1, v0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 89
    .line 90
    .line 91
    move-result-object v2

    .line 92
    add-int/lit8 v0, v0, 0x1

    .line 93
    .line 94
    check-cast v2, Lws;

    .line 95
    .line 96
    iget-object v2, v2, Lws;->a:Ljava/lang/String;

    .line 97
    .line 98
    invoke-static {v2, p2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 99
    .line 100
    .line 101
    move-result v2

    .line 102
    if-eqz v2, :cond_3

    .line 103
    .line 104
    :cond_4
    const-string p3, "CXCP"

    .line 105
    .line 106
    new-instance v0, Ljava/lang/StringBuilder;

    .line 107
    .line 108
    const-string v2, "Unavailable camera "

    .line 109
    .line 110
    invoke-direct {v0, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 111
    .line 112
    .line 113
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 114
    .line 115
    .line 116
    const-string p2, " detected"

    .line 117
    .line 118
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 119
    .line 120
    .line 121
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 122
    .line 123
    .line 124
    move-result-object p2

    .line 125
    invoke-static {p3, p2}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 126
    .line 127
    .line 128
    invoke-virtual {p0}, Lzo;->e()Ljava/util/ArrayList;

    .line 129
    .line 130
    .line 131
    move-result-object v3

    .line 132
    :cond_5
    :goto_0
    if-eqz v3, :cond_7

    .line 133
    .line 134
    invoke-interface {v3}, Ljava/util/List;->size()I

    .line 135
    .line 136
    .line 137
    move-result p2

    .line 138
    iget p0, p0, Lzo;->k:I

    .line 139
    .line 140
    if-ge p2, p0, :cond_6

    .line 141
    .line 142
    if-nez v1, :cond_7

    .line 143
    .line 144
    :cond_6
    move-object v1, v3

    .line 145
    :cond_7
    if-eqz v1, :cond_8

    .line 146
    .line 147
    invoke-static {p1, v1}, Lzo;->f(Lj62;Ljava/util/ArrayList;)V

    .line 148
    .line 149
    .line 150
    :cond_8
    return-void

    .line 151
    :cond_9
    invoke-static {}, Lw41;->a()V

    .line 152
    .line 153
    .line 154
    return-void

    .line 155
    :catchall_0
    move-exception p0

    .line 156
    monitor-exit v0

    .line 157
    throw p0
.end method

.method public final e()Ljava/util/ArrayList;
    .locals 6

    .line 1
    iget-object v0, p0, Lzo;->a:Ljavax/inject/Provider;

    .line 2
    .line 3
    invoke-interface {v0}, Ljavax/inject/Provider;->get()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, Landroid/hardware/camera2/CameraManager;

    .line 8
    .line 9
    const/4 v1, 0x0

    .line 10
    :try_start_0
    invoke-virtual {v0}, Landroid/hardware/camera2/CameraManager;->getCameraIdList()[Ljava/lang/String;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;
    :try_end_0
    .catch Landroid/hardware/camera2/CameraAccessException; {:try_start_0 .. :try_end_0} :catch_2
    .catch Ljava/lang/ArrayIndexOutOfBoundsException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/NullPointerException; {:try_start_0 .. :try_end_0} :catch_0

    .line 15
    .line 16
    .line 17
    new-instance v1, Ljava/util/ArrayList;

    .line 18
    .line 19
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 20
    .line 21
    .line 22
    array-length v2, v0

    .line 23
    const/4 v3, 0x0

    .line 24
    :goto_0
    if-ge v3, v2, :cond_0

    .line 25
    .line 26
    aget-object v4, v0, v3

    .line 27
    .line 28
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    invoke-static {v4}, Lws;->a(Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    new-instance v5, Lws;

    .line 35
    .line 36
    invoke-direct {v5, v4}, Lws;-><init>(Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    invoke-virtual {v1, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 40
    .line 41
    .line 42
    add-int/lit8 v3, v3, 0x1

    .line 43
    .line 44
    goto :goto_0

    .line 45
    :cond_0
    invoke-interface {v1}, Ljava/util/List;->size()I

    .line 46
    .line 47
    .line 48
    move-result v0

    .line 49
    iget v2, p0, Lzo;->k:I

    .line 50
    .line 51
    if-lt v0, v2, :cond_1

    .line 52
    .line 53
    iget-object v0, p0, Lzo;->g:Ljava/lang/Object;

    .line 54
    .line 55
    monitor-enter v0

    .line 56
    :try_start_1
    iput-object v1, p0, Lzo;->h:Ljava/util/ArrayList;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 57
    .line 58
    monitor-exit v0

    .line 59
    const-string p0, "CXCP"

    .line 60
    .line 61
    new-instance v0, Ljava/lang/StringBuilder;

    .line 62
    .line 63
    const-string v2, "Loaded CameraIdList "

    .line 64
    .line 65
    invoke-direct {v0, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 66
    .line 67
    .line 68
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 69
    .line 70
    .line 71
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object v0

    .line 75
    invoke-static {p0, v0}, Landroid/util/Log;->i(Ljava/lang/String;Ljava/lang/String;)I

    .line 76
    .line 77
    .line 78
    return-object v1

    .line 79
    :catchall_0
    move-exception p0

    .line 80
    monitor-exit v0

    .line 81
    throw p0

    .line 82
    :cond_1
    const-string p0, "CXCP"

    .line 83
    .line 84
    new-instance v0, Ljava/lang/StringBuilder;

    .line 85
    .line 86
    const-string v2, "Failed to query camera ID list: Invalid list returned: "

    .line 87
    .line 88
    invoke-direct {v0, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 89
    .line 90
    .line 91
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 92
    .line 93
    .line 94
    const-string v2, "."

    .line 95
    .line 96
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 97
    .line 98
    .line 99
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object v0

    .line 103
    invoke-static {p0, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 104
    .line 105
    .line 106
    return-object v1

    .line 107
    :catch_0
    move-exception p0

    .line 108
    const-string v0, "CXCP"

    .line 109
    .line 110
    const-string v2, "Failed to query CameraManager#getCameraIdList!Null was returned by framework."

    .line 111
    .line 112
    invoke-static {v0, v2, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 113
    .line 114
    .line 115
    return-object v1

    .line 116
    :catch_1
    move-exception p0

    .line 117
    const-string v0, "CXCP"

    .line 118
    .line 119
    const-string v2, "Failed to query CameraManager#getCameraIdList!Unexpected ArrayIndexOutOfBoundsException thrown by framework."

    .line 120
    .line 121
    invoke-static {v0, v2, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 122
    .line 123
    .line 124
    return-object v1

    .line 125
    :catch_2
    move-exception p0

    .line 126
    const-string v0, "CXCP"

    .line 127
    .line 128
    const-string v2, "Failed to query CameraManager#getCameraIdList!"

    .line 129
    .line 130
    invoke-static {v0, v2, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 131
    .line 132
    .line 133
    return-object v1
.end method
